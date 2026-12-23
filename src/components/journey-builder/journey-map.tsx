"use client";

import type { FeatureCollection } from "geojson";
import type { FilterSpecification, GeoJSONSource, Map as MapLibreMap, MapLayerMouseEvent, VectorTileSource } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { ExternalLink, TrafficCone } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { MONGOLIA_BORDER, MONGOLIA_STRIPES } from "@/data/mongolia-border";
import { MONGOLIA_OUTLINE } from "@/data/mongolia-outline";
import { MAP_STYLE_URL, MONGOLIA_BOUNDS, ROUTE_ATTRIBUTION, TERRAIN, TRAFFIC, TRAFFIC_REFRESH_MS } from "@/lib/map-config";
import { PICKUP } from "@/data/rental-pickup";
import { cn } from "@/lib/utils";
import type { JourneyPlace, PlanLeg, Stop, VehicleClass } from "@/types/journey";
import { useTx } from "@/components/providers/preferences-provider";
import { DriveController, INITIAL_STATUS, type DriveStatus, type MapView } from "./drive/drive-controller";
import { DrivePanel } from "./drive/drive-panel";
import { useDrive, usePickup, useRoads, type PickupRoad } from "./drive/use-drive";

/**
 * The Journey Builder map. MapLibre GL with 3D terrain when WebGL is available; otherwise (or if the
 * basemap fails to load) a simplified SVG map that still lets you pick places. Route lines say what
 * they are: dashed = calculated estimate, solid = verified by our drivers, dotted grey = no known road
 * route (drawn as a straight connector, never presented as a road).
 *
 * With two or more stops a vehicle can be played along the route (./drive): it follows the road
 * coordinates and nothing else, so a leg without them isn't driven.
 */

/** The page colour (sand-100): fills everything outside Mongolia. */
const MASK = "#f3eadb";
/** The Mongolian flag: red, blue, red. */
const FLAG = { red: "#c4272f", blue: "#015197" };

const C = { copper: "#b7793f", copperDeep: "#8c582a", sky: "#2e4b6d", grey: "#6b6962", red: "#b42318", amber: "#c2410c", gold: "#e8a33d", ink: "#0b1522" };

/** Traffic speeds, fastest first: the value in the tiles, its colour and its name in the legend. */
const FLOW = [["low", "#2f9e57", "Flowing"], ["moderate", "#f2a81d", "Busy"], ["heavy", "#e0452c", "Slow"], ["severe", "#8a1420", "Jammed"]] as const;

interface Props {
  places: JourneyPlace[];
  stops: Stop[];
  legs: PlanLeg[];
  selected: string | null;
  onSelect: (slug: string) => void;
  name: (slug: string) => string;
  nights: (n: number) => string;
  /** Goes up by one each time the traveller asks, elsewhere on the page, to watch the drive. */
  playRequest: number;
  /** The vehicle that drives the route. */
  vehicle: VehicleClass;
  /** The traveller rents the vehicle: the drive starts where it is collected. */
  rental: boolean;
  className?: string;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function placesFC(places: JourneyPlace[], stops: Stop[], selected: string | null): FeatureCollection {
  const inJourney = new Set(stops.map((s) => s.slug));
  return {
    type: "FeatureCollection",
    features: places.map((p) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [p.lon, p.lat] },
      properties: { slug: p.slug, name: p.name, inJourney: inJourney.has(p.slug), selected: p.slug === selected },
    })),
  };
}

function stopsFC(places: JourneyPlace[], stops: Stop[]): FeatureCollection {
  const bySlug = new Map(places.map((p) => [p.slug, p]));
  const numbers = new Map<string, number[]>();
  stops.forEach((s, i) => numbers.set(s.slug, [...(numbers.get(s.slug) ?? []), i + 1]));
  return {
    type: "FeatureCollection",
    features: [...numbers.entries()].flatMap(([slug, n]) => {
      const p = bySlug.get(slug);
      return p
        ? [{ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: [p.lon, p.lat] }, properties: { slug, label: n.join("·") } }]
        : [];
    }),
  };
}

const pickupFC = (pickup: PickupRoad | null | undefined): FeatureCollection => ({
  type: "FeatureCollection",
  features: pickup ? [{ type: "Feature", geometry: { type: "Point", coordinates: [PICKUP.lon, PICKUP.lat] }, properties: { name: PICKUP.name } }] : [],
});

function routesFC(places: JourneyPlace[], legs: PlanLeg[], pickup: PickupRoad | null | undefined): FeatureCollection {
  const bySlug = new Map(places.map((p) => [p.slug, p]));
  return {
    type: "FeatureCollection",
    features: [
      ...(pickup ? [{ type: "Feature" as const, geometry: { type: "LineString" as const, coordinates: pickup.coords }, properties: { basis: "calculated", difficulty: "unknown" } }] : []),
      ...legs.flatMap((leg) => {
      const a = bySlug.get(leg.fromSlug);
      const b = bySlug.get(leg.toSlug);
      if (!a || !b) return [];
      let coords = leg.geometry;
      if (coords && coords.length > 1) {
        // Stored once per pair; orient it from this leg's start.
        const [x0, y0] = coords[0];
        if (Math.hypot(x0 - a.lon, y0 - a.lat) > Math.hypot(x0 - b.lon, y0 - b.lat)) coords = [...coords].reverse();
      } else {
        coords = null;
      }
      return [
        {
          type: "Feature" as const,
          geometry: { type: "LineString" as const, coordinates: coords ?? [[a.lon, a.lat], [b.lon, b.lat]] },
          properties: { basis: coords ? leg.basis : "unknown", difficulty: leg.difficulty },
        },
      ];
      }),
    ],
  };
}

export function JourneyMap({ places, stops, legs: planLegs, selected, onSelect, name, nights, playRequest, vehicle, rental, className }: Props) {
  const tx = useTx();
  const legs = useRoads(places, planLegs);
  const pickup = usePickup(rental ? (stops[0]?.slug ?? null) : null);
  const { drive, key: driveKey } = useDrive(stops, legs, pickup);
  const controllerRef = useRef<DriveController | null>(null);
  const progressRef = useRef<((km: number) => void) | null>(null);
  const [status, setStatus] = useState<DriveStatus>(INITIAL_STATUS);
  const [notice, setNotice] = useState<string | null>(null);
  const [traffic, setTraffic] = useState(false);
  const bySlug = useMemo(() => new Map(places.map((p) => [p.slug, p])), [places]);
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [mode, setMode] = useState<"loading" | "map" | "fallback">("loading");
  const [view, setView] = useState<MapView>(TERRAIN ? "3d" : "2d");
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  });

  const pFC = useMemo(() => placesFC(places, stops, selected), [places, stops, selected]);
  const sFC = useMemo(() => stopsFC(places, stops), [places, stops]);
  const rFC = useMemo(() => routesFC(places, legs, pickup), [places, legs, pickup]);
  const kFC = useMemo(() => pickupFC(pickup), [pickup]);
  const data = useRef({ pFC, sFC, rFC, kFC });
  useEffect(() => {
    data.current = { pFC, sFC, rFC, kFC };
  });

  function changeView(next: MapView) {
    const map = mapRef.current;
    if (!map || next === view) return;
    // While the camera follows the vehicle it settles into the new angle itself.
    const following = status.playing && status.camera === "follow";
    if (TERRAIN) map.setTerrain(next === "3d" ? { source: "jb-dem", exaggeration: 1.4 } : null);
    if (!following) map.easeTo(next === "3d" ? { pitch: 45, duration: 600 } : { pitch: 0, bearing: 0, duration: 600 });
    controllerRef.current?.setView(next);
    setView(next);
  }
  const changeViewRef = useRef(changeView);
  useEffect(() => {
    changeViewRef.current = changeView;
  });

  /** Shows or hides the live traffic; without our own traffic tiles, opens Google's at the same spot. */
  function toggleTraffic() {
    const map = mapRef.current;
    if (!map) return;
    if (TRAFFIC) {
      setTraffic(!traffic);
      // Streets are too small to see from far out. A moving vehicle keeps its own camera.
      const start = bySlug.get(stops[0]?.slug ?? "ulaanbaatar");
      if (!traffic && !status.playing && map.getZoom() < 9 && start) {
        controllerRef.current?.setCamera("free");
        map.easeTo({ center: [start.lon, start.lat], zoom: 12, duration: 1400 });
      }
      return;
    }
    const first = bySlug.get(stops[0]?.slug ?? "ulaanbaatar");
    const close = map.getZoom() >= 9 || !first;
    const { lat, lng } = close ? map.getCenter() : { lat: first.lat, lng: first.lon };
    const zoom = close ? Math.round(map.getZoom()) + 1 : 12;
    window.open(`https://www.google.com/maps/@?api=1&map_action=map&center=${lat.toFixed(5)}%2C${lng.toFixed(5)}&zoom=${zoom}&layer=traffic`, "_blank", "noopener");
  }

  const vehicleRef = useRef(vehicle);
  useEffect(() => {
    vehicleRef.current = vehicle;
    controllerRef.current?.setVehicle(vehicle);
  }, [vehicle]);

  // Create the map once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!hasWebGL()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- WebGL can only be detected in the browser
      setMode("fallback");
      return;
    }
    let cancelled = false;
    let map: MapLibreMap | null = null;
    (async () => {
      try {
        const maplibre = await import("maplibre-gl");
        if (cancelled) return;
        maplibre.setWorkerUrl(`/vendor/maplibre-gl-worker-${maplibre.getVersion()}.mjs`);
        const mobile = window.matchMedia("(max-width: 1023px)").matches;
        map = new maplibre.Map({
          container,
          style: MAP_STYLE_URL,
          bounds: MONGOLIA_BOUNDS,
          fitBoundsOptions: { padding: mobile ? 12 : 40 },
          maxBounds: [
            [80, 37],
            [127, 56],
          ],
          maxPitch: 70,
          attributionControl: false,
          // Smooth edges for the 3D vehicle; dense phone screens don't need (or want to pay for) it.
          canvasContextAttributes: { antialias: window.devicePixelRatio < 2 },
        });
        map.addControl(new maplibre.AttributionControl({ compact: true, customAttribution: ROUTE_ATTRIBUTION }), "bottom-right");
        map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "top-right");
        mapRef.current = map;
        map.getCanvas().setAttribute("aria-label", "Map of Mongolia with the places you can add to your journey");

        map.on("load", () => {
          if (!map || cancelled) return;
          installLayers(map, data.current);
          const Marker = maplibre.Marker;
          controllerRef.current = new DriveController(
            map,
            (element) => new Marker({ element, rotationAlignment: "map", pitchAlignment: "map", subpixelPositioning: true }),
            vehicleRef.current,
            {
              onStatus: setStatus,
              onProgress: (km) => progressRef.current?.(km),
              onTooSlow: () => {
                changeViewRef.current("2d");
                setNotice("Switched to the 2D map for smoother playback on this device.");
              },
            },
          );
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) controllerRef.current.setCamera("free");
          setMode("map");
        });
        map.on("error", (event) => {
          if (map && !map.isStyleLoaded() && !("sourceId" in event)) setMode("fallback");
        });
        const pick = (e: MapLayerMouseEvent) => {
          const slug = e.features?.[0]?.properties?.slug as string | undefined;
          if (slug) onSelectRef.current(slug);
        };
        for (const layer of ["jb-places", "jb-stops"]) {
          map.on("click", layer, pick);
          map.on("mouseenter", layer, () => map && (map.getCanvas().style.cursor = "pointer"));
          map.on("mouseleave", layer, () => map && (map.getCanvas().style.cursor = ""));
        }
      } catch {
        if (!cancelled) setMode("fallback");
      }
    })();
    return () => {
      cancelled = true;
      controllerRef.current?.destroy();
      controllerRef.current = null;
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  // Push data changes into the sources.
  useEffect(() => {
    const map = mapRef.current;
    if (mode !== "map" || !map) return;
    (map.getSource("jb-place-points") as GeoJSONSource | undefined)?.setData(pFC);
    (map.getSource("jb-stop-points") as GeoJSONSource | undefined)?.setData(sFC);
    (map.getSource("jb-routes") as GeoJSONSource | undefined)?.setData(rFC);
    (map.getSource("jb-pickup") as GeoJSONSource | undefined)?.setData(kFC);
  }, [mode, pFC, sFC, rFC, kFC]);

  // Live traffic, fetched only while it is switched on and kept fresh.
  useEffect(() => {
    const map = mapRef.current;
    if (mode !== "map" || !map || !TRAFFIC || !traffic) return;
    addTraffic(map, TRAFFIC);
    const tiles = TRAFFIC.tiles;
    const timer = window.setInterval(() => {
      if (!document.hidden) (map.getSource("jb-traffic") as VectorTileSource | undefined)?.setTiles(tiles());
    }, TRAFFIC_REFRESH_MS);
    return () => {
      window.clearInterval(timer);
      // The whole map may already be gone when the page closes.
      if (mapRef.current !== map) return;
      map.removeLayer("jb-traffic");
      map.removeSource("jb-traffic");
    };
  }, [mode, traffic]);

  // Frame the journey (or all of Mongolia) whenever the set of stops changes.
  const stopKey = `${pickup ? "pickup," : ""}${stops.map((s) => s.slug).join(",")}`;
  useEffect(() => {
    const map = mapRef.current;
    if (mode !== "map" || !map) return;
    const pts = [...kFC.features, ...sFC.features].map((f) => (f.geometry as GeoJSON.Point).coordinates as [number, number]);
    const pad = window.matchMedia("(max-width: 1023px)").matches ? 40 : 80;
    if (pts.length >= 2) {
      // The playback panel covers the foot of the map.
      const padding = { top: pad, left: pad, right: pad, bottom: pad + 150 };
      const lons = pts.map((p) => p[0]);
      const lats = pts.map((p) => p[1]);
      map.fitBounds([[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]], { padding, maxZoom: 7.5, duration: 800, pitch: map.getPitch() });
    } else {
      map.fitBounds(MONGOLIA_BOUNDS, { padding: pad / 4, duration: 0, pitch: map.getPitch() });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reframe only when the places in the journey change
  }, [mode, stopKey]);

  // Fly to a selected place.
  useEffect(() => {
    const map = mapRef.current;
    const p = places.find((x) => x.slug === selected);
    if (mode !== "map" || !map || !p) return;
    controllerRef.current?.setCamera("free");
    map.easeTo({ center: [p.lon, p.lat], zoom: Math.max(map.getZoom(), 6), duration: 900 });
  }, [mode, selected, places]);

  // The vehicle's route: kept in step with the plan, and started over when the stops change.
  useEffect(() => {
    if (mode === "map") controllerRef.current?.setDrive(drive, driveKey);
  }, [mode, drive, driveKey]);

  // "Watch the drive" pressed in the planner: play as soon as there is a map and a route.
  const played = useRef(0);
  const ready = mode === "map" && Boolean(drive?.legs.length);
  useEffect(() => {
    if (!ready || playRequest === played.current) return;
    played.current = playRequest;
    controllerRef.current?.replay();
  }, [ready, playRequest]);

  // Ring the stop the vehicle has reached.
  const reached = status.started && drive?.legs.length ? drive.legs[Math.min(status.leg, drive.legs.length - 1)] : null;
  const active = reached ? (status.arrived ? reached.toSlug : null) : null;
  useEffect(() => {
    const map = mapRef.current;
    if (mode !== "map" || !map) return;
    for (const layer of ["jb-stop-active", "jb-stop-active-label"]) map.setFilter(layer, ["==", ["get", "slug"], active ?? ""]);
    map.setFilter("jb-place-labels", ["!=", ["get", "slug"], active ?? ""]);
  }, [mode, active]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 6000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <div className={cn("overflow-hidden bg-sand-100", className ?? "relative")}>
      <div ref={containerRef} className={cn("absolute inset-0 h-full w-full", mode === "fallback" && "hidden")} />
      {mode === "fallback" && <FallbackMap places={places} stops={stops} selected={selected} onSelect={onSelect} />}
      {mode === "loading" && (
        <p className="absolute inset-0 grid place-items-center text-sm text-charcoal-600" role="status">
          Loading map…
        </p>
      )}
      {mode === "map" && TERRAIN && (
        <div role="group" aria-label={tx("Map view")} className="absolute left-3 top-3 flex rounded-full bg-white/95 p-1 shadow-md">
          {(["2d", "3d"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => changeView(v)}
              className={cn("min-h-9 rounded-full px-3.5 text-xs font-semibold", view === v ? "bg-sky-950 text-felt-100" : "text-sky-950 hover:bg-sand-100")}
            >
              {v === "2d" ? tx("2D map") : tx("3D terrain")}
            </button>
          ))}
        </div>
      )}
      {mode === "map" && (
        <button
          type="button"
          onClick={toggleTraffic}
          aria-pressed={TRAFFIC ? traffic : undefined}
          title={TRAFFIC ? undefined : tx("Opens Google Maps with live traffic")}
          className={cn("absolute top-3 flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold shadow-md", traffic ? "bg-sky-950 text-felt-100" : "bg-white/95 text-sky-950 hover:bg-sand-100", TERRAIN ? "left-[11.75rem]" : "left-3")}
        >
          {tx("Live traffic")}
          {TRAFFIC ? <TrafficCone className="size-4" aria-hidden="true" /> : <ExternalLink className="size-3.5" aria-hidden="true" />}
        </button>
      )}
      {mode === "map" && (
        <div className={cn("pointer-events-none absolute left-3 top-16 flex flex-col items-start gap-2", !ready && "lg:bottom-8 lg:top-auto")}>
          {traffic && <TrafficKey />}
          <Legend raised={ready} />
        </div>
      )}
      {ready && drive && (
        <DrivePanel
          key={driveKey}
          drive={drive}
          status={status}
          stops={stops}
          places={bySlug}
          name={name}
          nights={nights}
          progressRef={progressRef}
          notice={notice && tx(notice)}
          longCredits={traffic}
          onPlay={() => controllerRef.current?.play()}
          onPause={() => controllerRef.current?.pause()}
          onReplay={() => controllerRef.current?.replay()}
          onSpeed={(speed) => controllerRef.current?.setSpeed(speed)}
          onCamera={(camera) => controllerRef.current?.setCamera(camera)}
          onSeek={(km) => controllerRef.current?.seek(km)}
        />
      )}
    </div>
  );
}

/** What the traffic colours mean, with the logo Mapbox requires beside its data. */
function TrafficKey() {
  const tx = useTx();
  return (
    <div className="flex max-w-[calc(100vw-5rem)] flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl bg-white/95 px-3 py-2 text-[0.6875rem] leading-4 text-charcoal-700 shadow-md">
      {FLOW.map(([level, colour, label]) => (
        <span key={level} className="flex items-center gap-1">
          <span aria-hidden="true" className="h-1.5 w-3 rounded-full" style={{ background: colour }} />
          {tx(label)}
        </span>
      ))}
      <a href="https://www.mapbox.com/" target="_blank" rel="noopener" className="pointer-events-auto shrink-0 rounded-md bg-sky-950 px-1.5 py-1">
        <Image src="/images/journey/mapbox-logo.svg" alt="Mapbox" width={65} height={17} unoptimized />
      </a>
    </div>
  );
}

/** `raised`: the playback panel has the foot of the map, so the legend stays at the top. */
function Legend({ raised }: { raised: boolean }) {
  const tx = useTx();
  return (
    <div className={cn("rounded-xl bg-white/95 px-3 py-2 text-[0.6875rem] leading-5 text-charcoal-700 shadow-md", raised && "hidden sm:block")}>
      {raised && (
        <p className="flex items-center gap-2">
          <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.ink} strokeWidth="6" /><line x1="0" y1="3" x2="28" y2="3" stroke={C.gold} strokeWidth="4" /></svg>
          {tx("Driven in this preview")}
        </p>
      )}
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.copper} strokeWidth="3" strokeDasharray="6 4" /></svg>
        {tx("Calculated estimate")}
      </p>
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.copper} strokeWidth="3" /></svg>
        {tx("Verified by our drivers")}
      </p>
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.red} strokeWidth="3" /></svg>
        {tx("Marked difficult / hazardous")}
      </p>
      <p className="flex items-center gap-2">
        <svg width="28" height="6" aria-hidden="true"><line x1="0" y1="3" x2="28" y2="3" stroke={C.grey} strokeWidth="2" strokeDasharray="1 4" strokeLinecap="round" /></svg>
        {tx("No known road route")}
      </p>
    </div>
  );
}

/** Simplified map for browsers without WebGL (or when the basemap can't load). */
function FallbackMap({ places, stops, selected, onSelect }: Pick<Props, "places" | "stops" | "selected" | "onSelect">) {
  const { width, height, bounds, lonScale, path } = MONGOLIA_OUTLINE;
  const k = width / ((bounds.east - bounds.west) * lonScale);
  const xy = (p: { lat: number; lon: number }) => [(p.lon - bounds.west) * lonScale * k, (bounds.north - p.lat) * k] as const;
  const bySlug = new Map(places.map((p) => [p.slug, p]));
  const line = stops.map((s) => bySlug.get(s.slug)).filter((p): p is JourneyPlace => Boolean(p)).map((p) => xy(p).join(",")).join(" ");
  const inJourney = new Set(stops.map((s) => s.slug));
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
      <svg viewBox={`-20 -20 ${width + 40} ${height + 40}`} className="h-auto max-h-full w-full" role="img" aria-label="Simplified map of Mongolia">
        <defs>
          <linearGradient id="jb-flag-fill" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={FLAG.red} /><stop offset="0.3333" stopColor={FLAG.red} />
            <stop offset="0.3333" stopColor={FLAG.blue} /><stop offset="0.6667" stopColor={FLAG.blue} />
            <stop offset="0.6667" stopColor={FLAG.red} /><stop offset="1" stopColor={FLAG.red} />
          </linearGradient>
        </defs>
        <path d={path} fill="url(#jb-flag-fill)" fillOpacity="0.85" stroke="#8c582a" strokeWidth="2" />
        {line && <polyline points={line} fill="none" stroke={C.grey} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />}
        {places.map((p) => {
          const [x, y] = xy(p);
          return (
            <g key={p.slug}>
              <circle
                cx={x}
                cy={y}
                r={p.slug === selected ? 11 : 7}
                fill={inJourney.has(p.slug) ? C.copper : "#fff"}
                stroke={inJourney.has(p.slug) ? "#fff" : "#1a1a19"}
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => onSelect(p.slug)}
              >
                <title>{p.name}</title>
              </circle>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-center text-xs text-charcoal-600">
        Simplified map: your browser can&apos;t show the 3D map. Lines here are schematic, not roads.
      </p>
    </div>
  );
}

/** Coloured by speed, each direction beside its own side of the road: over the route, under the vehicle's trail. */
function addTraffic(map: MapLibreMap, { tiles, attribution }: NonNullable<typeof TRAFFIC>) {
  map.addSource("jb-traffic", { type: "vector", tiles: tiles(), minzoom: 6, maxzoom: 16, attribution });
  map.addLayer({
    id: "jb-traffic", type: "line", source: "jb-traffic", "source-layer": "traffic", minzoom: 6,
    layout: { "line-join": "round", "line-cap": "round" },
    paint: {
      "line-color": ["match", ["get", "congestion"], ...FLOW.flatMap(([level, colour]) => [level, colour]), "rgba(0,0,0,0)"] as unknown as string,
      "line-width": ["interpolate", ["linear"], ["zoom"], 8, 1.2, 12, 2.4, 16, 5],
      "line-offset": ["interpolate", ["linear"], ["zoom"], 8, 0.8, 12, 2.2, 16, 6],
    },
  }, "jb-driven-casing");
}

/** Streets and buildings strong enough to read as a road map close in; the basemap's own are very pale. */
function streetDetail(map: MapLibreMap) {
  const colours: [RegExp, string][] = [
    [/^(road|bridge)_(motorway|trunk_primary)(_link)?_casing$/, "#c9822b"],
    [/^(road|bridge)_(motorway|trunk_primary)(_link)?$/, "#ffc65c"],
    [/^(road|bridge)_(secondary_tertiary|link)_casing$/, "#cf9f52"],
    [/^(road|bridge)_(secondary_tertiary|link)$/, "#ffe39a"],
    [/^(road|bridge)_(minor|street|service_track)_casing$/, "#aaa49a"],
  ];
  for (const { id, type } of map.getStyle().layers) {
    const colour = type === "line" && colours.find(([pattern]) => pattern.test(id))?.[1];
    if (colour) map.setPaintProperty(id, "line-color", colour);
  }
  if (map.getLayer("building-3d")) {
    map.setLayerZoomRange("building-3d", 13, 24);
    map.setPaintProperty("building-3d", "fill-extrusion-color", "#d9d3c8");
    map.setPaintProperty("building-3d", "fill-extrusion-opacity", 0.85);
  }
}

function installLayers(map: MapLibreMap, data: Record<"pFC" | "sFC" | "rFC" | "kFC", FeatureCollection>) {
  if (TERRAIN) {
    map.addSource("jb-dem", { type: "raster-dem", ...TERRAIN });
    map.addSource("jb-dem-hs", { type: "raster-dem", ...TERRAIN });
    const firstSymbol = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
    // Closer in, the land takes its colours from its height: Gobi sand, steppe, forest slopes, rock, snow.
    map.addLayer(
      {
        id: "jb-land", type: "color-relief", source: "jb-dem-hs", minzoom: 5.5,
        paint: {
          "color-relief-opacity": ["interpolate", ["linear"], ["zoom"], 5.5, 0, 8, 0.62, 11, 0.62, 13.5, 0] as unknown as number,
          "color-relief-color": ["interpolate", ["linear"], ["elevation"],
            500, "#d9bf8c", 1000, "#cdb67f", 1300, "#b3ae72", 1700, "#94a064", 2200, "#7c8a5a", 2700, "#93866a", 3300, "#b3a796", 3800, "#f4f1ec"],
        },
      },
      map.getStyle().layers.find((l) => l.type === "line")?.id ?? firstSymbol,
    );
    map.addLayer(
      { id: "jb-hillshade", type: "hillshade", source: "jb-dem-hs", 
        paint: { "hillshade-exaggeration": ["interpolate", ["linear"], ["zoom"], 11, 0.6, 14, 0.2], "hillshade-shadow-color": "#3a3328" } },
      // Under the roads, so they stay crisp.
      map.getStyle().layers.find((l) => "source-layer" in l && l["source-layer"] === "transportation")?.id ?? firstSymbol,
    );
    map.setTerrain({ source: "jb-dem", exaggeration: 1.4 });
    map.easeTo({ pitch: 45, duration: 0 });
  }
  streetDetail(map);
  // Show Mongolia only: everything outside the border is covered, and the basemap's country names hidden.
  for (const layer of map.getStyle().layers) {
    if (layer.type === "symbol" && /country/i.test(layer.id)) map.setLayoutProperty(layer.id, "visibility", "none");
  }
  map.addSource("jb-mongolia", { type: "geojson", data: {
    type: "Feature", properties: {},
    geometry: { type: "Polygon", coordinates: [[[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]], MONGOLIA_BORDER] },
  } });
  map.addLayer({ id: "jb-outside", type: "fill", source: "jb-mongolia", paint: { "fill-color": MASK, "fill-opacity": 1 } });
  // A thick, dark edge just below the border, so the country reads as a raised slab.
  map.addLayer({ id: "jb-slab", type: "line", source: "jb-mongolia", layout: { "line-join": "round" },
    paint: { "line-color": "#3d1214", "line-width": 7, "line-opacity": 0.55, "line-translate": [0, 6], "line-blur": 1 } });
  // The country in the flag's colours, translucent so the 3D terrain and hillshade show through.
  map.addSource("jb-flag", { type: "geojson", data: {
    type: "FeatureCollection",
    features: MONGOLIA_STRIPES.map((ring, i) => ({
      type: "Feature", properties: { color: i === 1 ? FLAG.blue : FLAG.red },
      geometry: { type: "Polygon", coordinates: [ring] },
    })),
  } });
  map.addLayer({ id: "jb-flag", type: "fill", source: "jb-flag",
    paint: { "fill-color": ["get", "color"] as unknown as string, // The flag belongs to the whole-country view; closer in, the land itself shows.
      "fill-opacity": ["interpolate", ["linear"], ["zoom"], 5.5, 0.42, 8, 0], "fill-antialias": false } });
  map.addLayer({ id: "jb-border-glow", type: "line", source: "jb-mongolia",
    layout: { "line-join": "round" }, paint: { "line-color": "#1a1a19", "line-width": 9, "line-opacity": 0.18, "line-blur": 4 } });
  map.addLayer({ id: "jb-border", type: "line", source: "jb-mongolia",
    layout: { "line-join": "round" }, paint: { "line-color": "#f6e7c1", "line-width": 2.5 } });
  map.addSource("jb-routes", { type: "geojson", data: data.rFC });
  map.addSource("jb-place-points", { type: "geojson", data: data.pFC });
  map.addSource("jb-stop-points", { type: "geojson", data: data.sFC });
  const color = ["match", ["get", "difficulty"], "hazardous", C.red, "difficult", C.amber, C.copper] as unknown as string;
  map.addLayer({ id: "jb-route-casing", type: "line", source: "jb-routes", filter: ["!=", ["get", "basis"], "unknown"],
    layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#fff", "line-width": 6, "line-opacity": 0.8 } });
  map.addLayer({ id: "jb-route-verified", type: "line", source: "jb-routes", filter: ["==", ["get", "basis"], "verified"],
    layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": color, "line-width": 3.5 } });
  map.addLayer({ id: "jb-route-calculated", type: "line", source: "jb-routes", filter: ["==", ["get", "basis"], "calculated"],
    layout: { "line-join": "round" }, paint: { "line-color": color, "line-width": 3.5, "line-dasharray": [2, 1.5] } });
  map.addLayer({ id: "jb-route-unknown", type: "line", source: "jb-routes", filter: ["==", ["get", "basis"], "unknown"],
    layout: { "line-cap": "round" }, paint: { "line-color": C.grey, "line-width": 2, "line-dasharray": [0.2, 2.2] } });
  // The road behind the vehicle: finished legs, and the current one up to the vehicle.
  for (const id of ["jb-driven", "jb-driving"]) {
    map.addSource(id, { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    const layout = { "line-join": "round", "line-cap": "round" } as const;
    map.addLayer({ id: `${id}-casing`, type: "line", source: id, layout, paint: { "line-color": C.ink, "line-width": 7, "line-opacity": 0.75 } });
    map.addLayer({ id, type: "line", source: id, layout, paint: { "line-color": C.gold, "line-width": 4.5 } });
  }
  map.addLayer({ id: "jb-places", type: "circle", source: "jb-place-points", paint: {
    "circle-radius": ["case", ["get", "selected"], 9, ["get", "inJourney"], 6, 5],
    "circle-color": ["case", ["get", "inJourney"], C.copper, "#ffffff"],
    "circle-stroke-color": ["case", ["get", "inJourney"], "#ffffff", "#1a1a19"],
    "circle-stroke-width": ["case", ["get", "selected"], 3, 1.5],
  } });
  map.addLayer({ id: "jb-place-labels", type: "symbol", source: "jb-place-points", layout: {
    "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 12, "text-offset": [0, 1.1],
    "text-anchor": "top", "text-optional": true, "text-max-width": 9,
  }, paint: { "text-color": "#1a1a19", "text-halo-color": "#fff", "text-halo-width": 1.4 }, minzoom: 5 });
  map.addLayer({ id: "jb-stops", type: "circle", source: "jb-stop-points", paint: {
    "circle-radius": 11, "circle-color": C.copperDeep, "circle-stroke-color": "#fff", "circle-stroke-width": 2 } });
  map.addLayer({ id: "jb-stop-labels", type: "symbol", source: "jb-stop-points", layout: {
    "text-field": ["get", "label"], "text-font": ["Noto Sans Bold"], "text-size": 11, "text-allow-overlap": true,
  }, paint: { "text-color": "#fff" } });
  // Where a rented vehicle is collected.
  map.addSource("jb-pickup", { type: "geojson", data: data.kFC });
  map.addLayer({ id: "jb-pickup", type: "circle", source: "jb-pickup", paint: {
    "circle-radius": 7, "circle-color": C.ink, "circle-stroke-color": C.gold, "circle-stroke-width": 3 } });
  map.addLayer({ id: "jb-pickup-label", type: "symbol", source: "jb-pickup", minzoom: 7, layout: {
    "text-field": ["get", "name"], "text-font": ["Noto Sans Bold"], "text-size": 12, "text-offset": [0, 1.2], "text-anchor": "top", "text-max-width": 12,
  }, paint: { "text-color": C.ink, "text-halo-color": "#fff", "text-halo-width": 1.6 } });
  const none = ["==", ["get", "slug"], ""] as unknown as FilterSpecification;
  map.addLayer({ id: "jb-stop-active", type: "circle", source: "jb-stop-points", filter: none, paint: {
    "circle-radius": 19, "circle-color": C.gold, "circle-opacity": 0.22, "circle-stroke-color": C.gold, "circle-stroke-width": 3 } }, "jb-stops");
  map.addLayer({ id: "jb-stop-active-label", type: "symbol", source: "jb-place-points", filter: none, layout: {
    "text-field": ["get", "name"], "text-font": ["Noto Sans Bold"], "text-size": 15, "text-offset": [0, -3.6], "text-anchor": "bottom",
    "text-allow-overlap": true, "text-max-width": 12,
  }, paint: { "text-color": C.ink, "text-halo-color": "#fff", "text-halo-width": 2 } });
}
