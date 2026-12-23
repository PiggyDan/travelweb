import type { FeatureCollection } from "geojson";
import type { GeoJSONSource, Map as MapLibreMap, Marker } from "maplibre-gl";
import { drivenPart, headingAt, pointAt, positionAt, timeAtKm, turn, type Drive, type DrivePosition, type LonLat } from "@/lib/journey/drive";
import type { VehicleClass } from "@/types/journey";
import type { VehicleLayer } from "./vehicle-layer";

/**
 * Runs the vehicle along the route: one requestAnimationFrame loop that exists only while something is
 * moving, talks to MapLibre directly, and tells React about events (play, arrive, finish), not frames.
 */

export type MapView = "2d" | "3d";
export type CameraMode = "free" | "follow";
export type Speed = 1 | 2 | 4;

export interface DriveStatus {
  playing: boolean;
  /** The vehicle has left the start (playing, or moved with the slider). */
  started: boolean;
  finished: boolean;
  camera: CameraMode;
  speed: Speed;
  /** Position in `drive.legs`. */
  leg: number;
  /** Waiting at the end of that leg. */
  arrived: boolean;
}

export const INITIAL_STATUS: DriveStatus = { playing: false, started: false, finished: false, camera: "follow", speed: 1, leg: 0, arrived: false };

interface Options {
  onStatus: (status: DriveStatus) => void;
  onProgress: (km: number) => void;
  /** 3D is too slow on this device: the page should switch to 2D. */
  onTooSlow: () => void;
}

const EARTH_M = 40_075_016.686;
/** On-screen length of a mid-sized vehicle, CSS pixels, and how the others compare. */
const SIZE = { "2d": 60, "3d": 96 };
const RELATIVE: Record<VehicleClass, number> = { car: 0.94, suv: 1, "4x4": 1.06 };
const TRAIL_MS = 110;
const SLOW_FRAME_MS = 85;
const SLOW_FRAMES = 45;
const EMPTY: FeatureCollection = { type: "FeatureCollection", features: [] };
const line = (coordinates: LonLat[]): GeoJSON.Feature => ({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates } });
const approach = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

export class DriveController {
  private drive: Drive | null = null;
  private driveKey = "";
  private status = INITIAL_STATUS;
  private view: MapView = "3d";
  private vehicle: VehicleClass;
  private clock = 0;
  private frame = 0;
  private lastTs = 0;
  private lastTrail = 0;
  private trailLeg = -1;
  private slow = 0;
  private slowReported = false;

  private heading: number | null = null;
  private slope = 0;
  /** Terrain height last used under the vehicle. */
  private ground = 0;
  private lastPoint: LonLat | null = null;

  /** Follow camera: a slower heading, how far it has eased in, and the visitor's own adjustments to it. */
  private camHeading: number | null = null;
  private blend = 0;
  private own = { zoom: 0, pitch: 0, bearing: 0 };
  private gesture = false;
  /** Fingers or buttons down on the map, and when the last wheel turn has settled. */
  private readonly pointers = new Set<number>();
  private wheelUntil = 0;

  private layer: VehicleLayer | null = null;
  private layerState: "none" | "loading" | "ready" | "failed" = "none";
  private marker: Marker | null = null;
  private destroyed = false;

  constructor(
    private readonly map: MapLibreMap,
    private readonly makeMarker: (element: HTMLElement) => Marker,
    vehicle: VehicleClass,
    private readonly options: Options,
  ) {
    this.vehicle = vehicle;
    map.on("dragstart", this.onDragStart);
    map.on("zoomstart", this.onGesture);
    map.on("rotatestart", this.onGesture);
    map.on("pitchstart", this.onGesture);
    map.on("move", this.onMapMove);
    map.on("idle", this.onIdle);
    const surface = map.getCanvasContainer();
    surface.addEventListener("pointerdown", this.onPointerDown);
    surface.addEventListener("wheel", this.onWheel, { passive: true });
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("pointercancel", this.onPointerUp);
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    this.map.off("dragstart", this.onDragStart);
    this.map.off("zoomstart", this.onGesture);
    this.map.off("rotatestart", this.onGesture);
    this.map.off("pitchstart", this.onGesture);
    this.map.off("move", this.onMapMove);
    this.map.off("idle", this.onIdle);
    const surface = this.map.getCanvasContainer();
    surface.removeEventListener("pointerdown", this.onPointerDown);
    surface.removeEventListener("wheel", this.onWheel);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("pointercancel", this.onPointerUp);
    this.marker?.remove();
  }

  // --- Commands ---------------------------------------------------------------------------------------------

  /**
   * A new route, or null while there is none. `key` names the places in order: the same key means only the
   * line got more detailed, so the vehicle carries on from where it is; a different one starts again.
   */
  setDrive(drive: Drive | null, key: string) {
    const km = this.drive && this.drive.totalS ? positionAt(this.drive, this.clock).km : 0;
    const same = key === this.driveKey;
    this.drive = drive?.legs.length ? drive : null;
    this.driveKey = key;
    this.trailLeg = -1;
    this.lastPoint = null;
    if (!this.drive) {
      this.stopLoop();
      this.clock = 0;
      this.hide();
      this.set({ ...INITIAL_STATUS, camera: this.status.camera, speed: this.status.speed });
      return;
    }
    if (same) {
      this.clock = timeAtKm(this.drive, Math.min(km, this.drive.totalKm));
    } else {
      this.stopLoop();
      this.clock = 0;
      this.heading = this.camHeading = null;
      this.set({ ...INITIAL_STATUS, camera: this.status.camera, speed: this.status.speed });
    }
    this.draw(0);
  }

  setView(view: MapView) {
    this.view = view;
    this.slow = 0;
    this.own = { zoom: this.own.zoom, pitch: 0, bearing: 0 };
    this.draw(0);
  }

  /** Swaps the vehicle where it stands; a journey in progress carries on. */
  setVehicle(vehicle: VehicleClass) {
    if (vehicle === this.vehicle) return;
    this.vehicle = vehicle;
    this.layer?.setVehicle(vehicle);
    if (this.marker) this.marker.getElement().dataset.vehicle = vehicle;
    this.draw(0, false);
  }

  play() {
    if (!this.drive) return;
    if (this.status.finished) this.clock = 0;
    if (!this.status.started || this.status.finished) this.heading = this.camHeading = null;
    this.blend = 0;
    this.slow = 0;
    this.set({ playing: true, started: true, finished: false });
    this.startLoop();
  }

  pause() {
    this.stopLoop();
    this.set({ playing: false });
  }

  replay() {
    this.clock = 0;
    this.trailLeg = -1;
    this.heading = this.camHeading = null;
    this.set({ finished: false });
    this.play();
  }

  setSpeed(speed: Speed) {
    this.set({ speed });
  }

  setCamera(camera: CameraMode) {
    if (camera === this.status.camera) return;
    this.blend = 0;
    this.camHeading = null;
    this.own = { zoom: 0, pitch: 0, bearing: 0 };
    this.set({ camera });
    if (camera === "follow" && this.status.started && !this.status.playing && this.lastPoint) {
      this.map.easeTo({ center: this.lastPoint, zoom: this.followZoom(), duration: 900 });
    }
  }

  /** Moves the vehicle to a point of the journey; playback carries on from there if it was playing. */
  seek(km: number) {
    if (!this.drive) return;
    this.clock = timeAtKm(this.drive, Math.max(0, Math.min(this.drive.totalKm, km)));
    this.heading = null;
    this.trailLeg = -1;
    this.set({ started: true, finished: this.clock >= this.drive.totalS });
    if (this.status.finished && this.status.playing) this.pause();
    this.draw(0);
    if (this.status.camera === "follow" && !this.status.playing && this.lastPoint) this.map.jumpTo({ center: this.lastPoint });
  }

  // --- Loop -------------------------------------------------------------------------------------------------

  private startLoop() {
    cancelAnimationFrame(this.frame);
    this.lastTs = 0;
    this.frame = requestAnimationFrame(this.tick);
  }

  private stopLoop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private readonly tick = (ts: number) => {
    if (this.destroyed || !this.drive || !this.status.playing) return;
    this.frame = requestAnimationFrame(this.tick);
    // The map is behind the planner tab on phones: wait there rather than drive on unseen.
    if (!this.map.getContainer().clientWidth) {
      this.lastTs = 0;
      return;
    }
    const elapsed = this.lastTs ? ts - this.lastTs : 16;
    this.lastTs = ts;
    const dt = Math.min(elapsed, 100) / 1000;
    this.watchSpeed(elapsed);
    this.clock = Math.min(this.drive.totalS, this.clock + dt * this.status.speed);
    this.draw(dt);
    if (this.clock >= this.drive.totalS) {
      this.stopLoop();
      this.set({ playing: false, finished: true });
      if (this.status.camera === "follow") this.overview();
    }
  };

  /** Several seconds of very long frames in 3D: this device needs the lighter 2D view. */
  private watchSpeed(elapsed: number) {
    if (this.view !== "3d" || this.slowReported || elapsed > 1000) return;
    this.slow = elapsed > SLOW_FRAME_MS ? this.slow + 1 : Math.max(0, this.slow - 2);
    if (this.slow < SLOW_FRAMES) return;
    this.slowReported = true;
    this.options.onTooSlow();
  }

  private draw(dt: number, redrawTrail = true) {
    const { drive } = this;
    if (!drive) return;
    const pos = positionAt(drive, this.clock);
    const { path } = drive.legs[pos.leg];
    const point = pointAt(path, pos.along);
    const lengthM = this.vehiclePixels() * this.metresPerPixel(point[1]);

    const target = headingAt(path, pos.along, lengthM / 2000);
    this.heading = this.heading == null || !dt ? target : (this.heading + turn(this.heading, target) * approach(9, dt) + 360) % 360;

    // Distance rolled, in lengths of the (much enlarged) vehicle. A seek or a new leg doesn't roll.
    if (dt && this.lastPoint && this.layer) {
      const rolled = Math.hypot((point[0] - this.lastPoint[0]) * Math.cos((point[1] * Math.PI) / 180), point[1] - this.lastPoint[1]) * 111_195;
      this.layer.roll(Math.min(0.1, rolled / lengthM));
    }
    this.lastPoint = point;

    this.place(point, lengthM, dt);
    if (redrawTrail) this.trail(drive, pos);
    if (dt && this.status.camera === "follow") this.follow(point, dt);
    this.options.onProgress(pos.km);
    if (pos.leg !== this.status.leg || pos.arrived !== this.status.arrived) this.set({ leg: pos.leg, arrived: pos.arrived });
  }

  // --- Vehicle ----------------------------------------------------------------------------------------------

  private metresPerPixel(lat: number) {
    return (EARTH_M * Math.cos((lat * Math.PI) / 180)) / (512 * 2 ** this.map.getZoom());
  }

  private vehiclePixels() {
    // Smaller on the whole-country view, where a full-size car would hide the route.
    const f = Math.max(0, Math.min(1, (this.map.getZoom() - 4.5) / 3.5));
    return SIZE[this.view] * RELATIVE[this.vehicle] * (0.6 + 0.4 * f);
  }

  private place(point: LonLat, lengthM: number, dt: number) {
    const use3d = this.view === "3d" && this.layerState !== "failed";
    if (use3d) {
      this.marker?.remove();
      this.marker = null;
      if (this.layerState === "none") void this.loadLayer();
      if (!this.layer) return;
      const h = ((this.heading ?? 0) * Math.PI) / 180;
      const half = lengthM / 2 / 111_195;
      const ahead: LonLat = [(Math.sin(h) * half) / Math.cos((point[1] * Math.PI) / 180), Math.cos(h) * half];
      const at = (k: number) => this.map.queryTerrainElevation([point[0] + ahead[0] * k, point[1] + ahead[1] * k]) ?? 0;
      const [rear, mid, front] = [at(-0.6), at(0), at(0.6)];
      this.ground = mid;
      const slope = (Math.atan2(front - rear, lengthM * 0.6) * 180) / Math.PI;
      const wanted = Math.max(-14, Math.min(14, slope));
      this.slope += (wanted - this.slope) * (dt ? approach(5, dt) : 1);
      this.layer.pose = { lngLat: point, altitude: Math.max(mid, (rear + front) / 2), heading: this.heading ?? 0, pitch: this.slope, lengthM };
      this.map.triggerRepaint();
      return;
    }
    if (this.layer) this.layer.pose = null;
    if (!this.marker) {
      const el = document.createElement("div");
      el.className = "jb-vehicle-2d";
      el.dataset.vehicle = this.vehicle;
      this.marker = this.makeMarker(el).setLngLat(point).addTo(this.map);
    }
    const image = this.marker.getElement();
    image.style.setProperty("--jb-vehicle-size", `${this.vehiclePixels().toFixed(1)}px`);
    this.marker.setLngLat(point).setRotation(this.heading ?? 0);
  }

  private async loadLayer() {
    this.layerState = "loading";
    try {
      const { VehicleLayer } = await import("./vehicle-layer");
      if (this.destroyed) return;
      const layer = new VehicleLayer(this.vehicle);
      this.map.addLayer(layer);
      this.layer = layer;
      this.layerState = "ready";
    } catch {
      // No 3D vehicle (e.g. the chunk didn't load): the 2D one drives on the terrain instead.
      this.layerState = "failed";
    }
    if (!this.destroyed) this.draw(0);
  }

  private hide() {
    this.marker?.remove();
    this.marker = null;
    if (this.layer) this.layer.pose = null;
    (this.map.getSource("jb-driven") as GeoJSONSource | undefined)?.setData(EMPTY);
    (this.map.getSource("jb-driving") as GeoJSONSource | undefined)?.setData(EMPTY);
    this.map.triggerRepaint();
  }

  /** The gold line behind the vehicle. Finished legs are set once; only the current one is redrawn. */
  private trail(drive: Drive, pos: DrivePosition) {
    const now = performance.now();
    const newLeg = this.trailLeg !== pos.leg;
    if (newLeg) {
      this.trailLeg = pos.leg;
      (this.map.getSource("jb-driven") as GeoJSONSource | undefined)?.setData({
        type: "FeatureCollection",
        features: drive.legs.slice(0, pos.leg).map((l) => line(l.path.coords)),
      });
    }
    if (!newLeg && this.status.playing && now - this.lastTrail < TRAIL_MS && this.clock < drive.totalS) return;
    this.lastTrail = now;
    const { path } = drive.legs[pos.leg];
    // Drawn slightly ahead, under the bonnet, so it never trails behind the car between updates.
    const lead = this.status.playing ? positionAt(drive, this.clock + (TRAIL_MS / 1000) * this.status.speed) : pos;
    const along = lead.leg === pos.leg ? lead.along : path.lengthKm;
    (this.map.getSource("jb-driving") as GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features: along > 0 ? [line(drivenPart(path, along))] : [] });
  }

  // --- Camera -----------------------------------------------------------------------------------------------

  /** Close enough to see the land, far enough that the ground passes at a comfortable pace. */
  private followZoom() {
    const leg = this.drive!.legs[this.status.leg] ?? this.drive!.legs[0];
    const metresPerSecond = (leg.path.lengthKm / leg.moveS) * 1000;
    const lat = this.lastPoint?.[1] ?? 47;
    const zoom = Math.log2((EARTH_M * Math.cos((lat * Math.PI) / 180) * 95) / (512 * metresPerSecond));
    return Math.max(6.8, Math.min(13, zoom)) + this.own.zoom;
  }

  private follow(point: LonLat, dt: number) {
    const { map } = this;
    // Moving the camera cancels any gesture in progress, so hold still while the visitor may be making one.
    if (this.pointers.size || performance.now() < this.wheelUntil) return;
    if (this.gesture) {
      if (map.isMoving()) return;
      // The visitor zoomed, tilted or turned the map while following: keep following, their way.
      this.gesture = false;
      this.own.zoom = 0;
      this.own.zoom = map.getZoom() - this.followZoom();
      this.own.pitch = map.getPitch() - this.basePitch();
      this.own.bearing = turn(this.baseBearing(), map.getBearing());
    }
    this.blend = Math.min(1, this.blend + dt / 1.6);
    const target = this.heading ?? 0;
    if (this.camHeading == null) this.camHeading = target;
    // Turns gently: at most 28° a second, however sharp the bend.
    const step = turn(this.camHeading, target) * approach(0.8, dt);
    const most = 28 * dt;
    this.camHeading = (this.camHeading + Math.max(-most, Math.min(most, step)) + 360) % 360;

    const centre = map.getCenter();
    const kc = approach(6 * this.blend, dt);
    const kz = approach(1.7 * this.blend, dt);
    const bearing = this.baseBearing() + this.own.bearing;
    const pitch = Math.max(0, Math.min(map.getMaxPitch(), this.basePitch() + this.own.pitch));
    map.jumpTo({
      center: [centre.lng + (point[0] - centre.lng) * kc, centre.lat + (point[1] - centre.lat) * kc],
      zoom: map.getZoom() + (this.followZoom() - map.getZoom()) * kz,
      pitch: map.getPitch() + (pitch - map.getPitch()) * kz,
      bearing: map.getBearing() + turn(map.getBearing(), bearing) * approach(1.6 * this.blend, dt),
    });
  }

  private basePitch() {
    return this.view === "3d" ? 58 : 0;
  }

  /** 3D looks along the road; the 2D map stays north-up, as people read maps. */
  private baseBearing() {
    return this.view === "3d" ? (this.camHeading ?? 0) : 0;
  }

  private overview() {
    const coords = this.drive!.legs.flatMap((l) => l.path.coords);
    let [w, s, e, n] = [180, 90, -180, -90];
    for (const [x, y] of coords) {
      w = Math.min(w, x);
      e = Math.max(e, x);
      s = Math.min(s, y);
      n = Math.max(n, y);
    }
    const small = this.map.getContainer().clientWidth < 640;
    this.map.fitBounds([[w, s], [e, n]], {
      padding: small ? { top: 80, bottom: 250, left: 30, right: 30 } : { top: 80, bottom: 260, left: 70, right: 70 },
      maxZoom: 9, pitch: this.view === "3d" ? 45 : 0, bearing: 0, duration: 2200,
    });
  }

  private readonly onDragStart = (e: { originalEvent?: Event }) => {
    if (!e.originalEvent) return;
    // Two fingers are zooming or turning the map, which following allows; one is moving it somewhere else.
    const touches = (e.originalEvent as TouchEvent).touches?.length ?? 1;
    if (touches > 1) this.gesture = true;
    else if (this.status.playing) this.setCamera("free");
  };

  private readonly onGesture = (e: { originalEvent?: unknown }) => {
    if (e.originalEvent) this.gesture = true;
  };

  private readonly onPointerDown = (e: PointerEvent) => void this.pointers.add(e.pointerId);
  private readonly onPointerUp = (e: PointerEvent) => void this.pointers.delete(e.pointerId);
  private readonly onWheel = () => {
    this.gesture = true;
    this.wheelUntil = performance.now() + 250;
  };

  /** The vehicle keeps its on-screen size when the map moves without it (paused, or exploring). */
  private readonly onMapMove = () => {
    if (!this.status.playing) this.draw(0, false);
  };

  /** Terrain arrives after the map does: stand the parked vehicle on it once it has. */
  private readonly onIdle = () => {
    if (this.status.playing || !this.lastPoint || !this.layer?.pose) return;
    const ground = this.map.queryTerrainElevation(this.lastPoint) ?? 0;
    if (Math.abs(ground - this.ground) > 1) this.draw(0, false);
  };

  private set(patch: Partial<DriveStatus>) {
    const next = { ...this.status, ...patch };
    if ((Object.keys(next) as (keyof DriveStatus)[]).every((k) => next[k] === this.status[k])) return;
    this.status = next;
    this.options.onStatus(next);
  }
}
