import type { CustomLayerInterface, CustomRenderMethodInput, Map as MapLibreMap } from "maplibre-gl";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { VehicleClass } from "@/types/journey";
import { VEHICLES } from "./vehicles";
import { addLights, createShadow, type VehicleModel } from "./vehicles/kit";

/** Where and how the vehicle stands, in map terms. */
export interface VehiclePose {
  lngLat: [number, number];
  /** Metres above sea level, including the map's terrain exaggeration. */
  altitude: number;
  /** Compass bearing, degrees. */
  heading: number;
  /** Nose up, degrees. */
  pitch: number;
  /** Length on the ground in metres: far larger than life, so it reads at map scale. */
  lengthM: number;
}

const EARTH_M = 40_075_016.686;

/** Draws the 3D vehicle inside the map's own WebGL scene, so it shares the terrain's camera exactly. */
export class VehicleLayer implements CustomLayerInterface {
  readonly id = "jb-vehicle";
  readonly type = "custom" as const;
  readonly renderingMode = "3d" as const;
  pose: VehiclePose | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private environment: THREE.WebGLRenderTarget | null = null;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.Camera();
  private readonly turntable = new THREE.Group();
  private readonly tilt = new THREE.Group();
  private readonly upright = new THREE.Group();
  private vehicle: VehicleModel | null = null;
  private shadow: ReturnType<typeof createShadow> | null = null;
  private readonly projection = new THREE.Matrix4();
  private readonly model = new THREE.Matrix4();

  constructor(kind: VehicleClass) {
    // The model is y-up; the map scene is z-up (x east, y north).
    this.upright.rotation.x = Math.PI / 2;
    this.tilt.add(this.upright);
    this.setVehicle(kind);
    this.turntable.add(this.tilt);
    this.scene.add(this.turntable);
    addLights(this.scene);
  }

  onAdd(map: MapLibreMap, gl: WebGL2RenderingContext) {
    this.renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true });
    this.renderer.autoClear = false;
  }

  setVehicle(kind: VehicleClass) {
    this.disposeVehicle();
    this.vehicle = VEHICLES[kind]();
    this.shadow = createShadow(this.vehicle.length);
    this.upright.add(this.vehicle.group, this.shadow);
  }

  /** Rolls the wheels by a share of the vehicle's own length. */
  roll(lengths: number) {
    this.vehicle?.roll(lengths * this.vehicle.length);
  }

  render = (gl: WebGL2RenderingContext, { defaultProjectionData }: CustomRenderMethodInput) => {
    const { renderer, pose } = this;
    if (!renderer || !pose || !this.vehicle) return;
    if (!this.environment) {
      // Reflections for the paint and glass. Made here because the map resets its GL state after this call.
      const viewport = gl.getParameter(gl.VIEWPORT) as Int32Array;
      renderer.resetState();
      const pmrem = new THREE.PMREMGenerator(renderer);
      this.environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
      pmrem.dispose();
      this.scene.environment = this.environment.texture;
      this.scene.environmentIntensity = 0.55;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(viewport[0], viewport[1], viewport[2], viewport[3]);
    }

    const [lon, lat] = pose.lngLat;
    const phi = (lat * Math.PI) / 180;
    const perMetre = 1 / (EARTH_M * Math.cos(phi));
    const x = (lon + 180) / 360;
    const y = 0.5 - Math.log(Math.tan(Math.PI / 4 + phi / 2)) / (2 * Math.PI);
    const s = (perMetre * pose.lengthM) / this.vehicle.length;

    this.turntable.rotation.z = ((90 - pose.heading) * Math.PI) / 180;
    this.tilt.rotation.y = (-pose.pitch * Math.PI) / 180;
    // The scale goes in the camera matrix: the mercator world has y pointing south.
    this.model.makeTranslation(x, y, pose.altitude * perMetre).scale(new THREE.Vector3(s, -s, s));
    this.projection.fromArray(defaultProjectionData.mainMatrix as unknown as number[]);
    this.camera.projectionMatrix.multiplyMatrices(this.projection, this.model);
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();

    renderer.resetState();
    // Drawn over the terrain: at map scale, hills would otherwise swallow the wheels.
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    renderer.render(this.scene, this.camera);
  };

  onRemove() {
    this.disposeVehicle();
    this.environment?.dispose();
    this.renderer?.dispose();
    this.renderer = null;
  }

  private disposeVehicle() {
    this.vehicle?.dispose();
    this.shadow?.geometry.dispose();
    this.shadow?.material.map?.dispose();
    this.shadow?.material.dispose();
    this.upright.clear();
    this.vehicle = this.shadow = null;
  }
}
