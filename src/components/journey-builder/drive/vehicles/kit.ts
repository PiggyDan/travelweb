import * as THREE from "three";

/**
 * Parts shared by the vehicles that drive the route. Each is built from shapes (no model files to download
 * or license, and no maker's badges). Metres; nose along +x, roof along +y, wheels on y = 0, centred.
 */

export interface VehicleModel {
  group: THREE.Group;
  length: number;
  /** Rolls the wheels by a distance in model metres. */
  roll(metres: number): void;
  dispose(): void;
}

type XY = [number, number];

/** A side-view outline given thickness across the car, centred, with softened edges. */
export function slab(outline: THREE.Shape | XY[], width: number, bevel: number): THREE.ExtrudeGeometry {
  const shape = Array.isArray(outline) ? new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))) : outline;
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 20,
  });
  g.translate(0, 0, -(width / 2 - bevel));
  return g;
}

/** Leans the sides of a cabin inwards towards the roof. */
export function taper(g: THREE.BufferGeometry, y0: number, y1: number, topScale: number) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const f = Math.max(0, Math.min(1, (p.getY(i) - y0) / (y1 - y0)));
    p.setZ(i, p.getZ(i) * (1 - f * (1 - topScale)));
  }
  g.computeVertexNormals();
  return g;
}

/** One slice across the body: position along the car, edge height, centre height and half width. */
type Station = [x: number, edge: number, top: number, half: number];

/** A smooth shell through slices of the body, so the nose and tail can round off in every direction. */
export function shell(stations: Station[], bottom: number): THREE.BufferGeometry {
  const half = ([, edge, top, w]: Station): XY[] => [
    [w * 0.93, bottom], [w * 0.99, bottom + (edge - bottom) * 0.25], [w, bottom + (edge - bottom) * 0.6], [w * 0.985, edge - 0.05],
    [w * 0.94, edge], [w * 0.8, edge + (top - edge) * 0.55], [w * 0.45, edge + (top - edge) * 0.93], [0, top],
  ];
  const position: number[] = [];
  const index: number[] = [];
  let n = 0;
  for (const st of stations) {
    const right = half(st);
    const ring = [...right, ...right.slice(0, -1).reverse().map(([z, y]): XY => [-z, y])];
    n = ring.length;
    for (const [z, y] of ring) position.push(st[0], y, z);
  }
  for (let i = 0; i < stations.length - 1; i++) {
    for (let j = 0; j < n; j++) {
      const [a, b, c, d] = [i * n + j, i * n + ((j + 1) % n), (i + 1) * n + j, (i + 1) * n + ((j + 1) % n)];
      index.push(a, c, b, b, c, d);
    }
  }
  for (const [start, flip] of [[0, false], [(stations.length - 1) * n, true]] as const) {
    for (let j = 1; j < n - 1; j++) index.push(start, ...(flip ? [start + j + 1, start + j] : [start + j, start + j + 1]));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

type Point = [number, number, number];

/** A model under construction: its materials, ways to add parts, and `finish`. `lift` raises the body. */
export function createKit(paintColor: number, lift = 0) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = lift;
  group.add(body);
  const std = (color: number, roughness: number, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide, ...extra });
  const m = {
    paint: std(paintColor, 0.28, 0.12),
    cladding: std(0x8d8374, 0.45, 0.35),
    glass: std(0x0e151d, 0.08, 0.5),
    trim: std(0x1d1e1f, 0.75),
    rubber: std(0x141414, 0.95),
    steel: std(0x3a3c3e, 0.5, 0.5),
    alloy: std(0xb9b6ae, 0.35, 0.75),
    chrome: std(0xd8dadb, 0.18, 0.9),
    canvas: std(0x6d6a4c, 0.95),
    leather: std(0x8c582a, 0.85),
    lamp: std(0x9fa9b0, 0.08, 0.6, { emissive: 0xfff1d0, emissiveIntensity: 0.12 }),
    tail: std(0xa3150f, 0.25, 0, { emissive: 0x8a0f0a, emissiveIntensity: 0.4 }),
    amber: std(0xd9791a, 0.4),
  };
  const add = (g: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = body) => {
    const mesh = new THREE.Mesh(g, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const box = (material: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, parent?: THREE.Object3D) =>
    add(new THREE.BoxGeometry(w, h, d), material, x, y, z, parent);
  /** An ellipsoid, for lamps, grilles and mirrors. */
  const pod = (material: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number) => {
    const mesh = add(new THREE.SphereGeometry(0.5, 24, 16), material, x, y, z);
    mesh.scale.set(w, h, d);
    return mesh;
  };
  const tube = (material: THREE.Material, r: number, points: Point[]) =>
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.2), 40, r, 8), material);
  /** A flat pane across the car between two points of its side view. */
  const pane = ([x0, y0]: XY, [x1, y1]: XY, width: number, material: THREE.Material = m.glass) => {
    const mesh = add(new THREE.BoxGeometry(Math.hypot(x1 - x0, y1 - y0), 0.02, width), material, (x0 + x1) / 2, (y0 + y1) / 2, 0);
    mesh.rotation.z = Math.atan2(y1 - y0, x1 - x0);
    return mesh;
  };
  const both = (f: (side: 1 | -1) => void) => {
    f(1);
    f(-1);
  };
  const wheels: THREE.Group[] = [];
  let radius = 0.4;
  /** Four wheels, each with the dark well behind it and a flare over it. */
  const addWheels = (o: { radius: number; axles: XY; track: number; side: number; flare: THREE.Material; flareSize: number; spokes: number; width?: number }) => {
    radius = o.radius;
    const k = o.radius / 0.42;
    const across = o.width ?? 1;
    const tyre = new THREE.LatheGeometry(
      [[0.25, -0.14], [0.37, -0.145], [0.41, -0.115], [0.42, -0.07], [0.42, 0.07], [0.41, 0.115], [0.37, 0.145], [0.25, 0.14]]
        .map(([r, y]) => new THREE.Vector2(r * k, y * across)), 32).rotateX(Math.PI / 2);
    const disc = new THREE.CylinderGeometry(0.27 * k, 0.27 * k, 0.2 * across, 24).rotateX(Math.PI / 2);
    const spoke = new THREE.BoxGeometry(0.47 * k, 0.09 * k, 0.25 * across);
    const hub = new THREE.CylinderGeometry(0.08 * k, 0.08 * k, 0.28 * across, 12).rotateX(Math.PI / 2);
    both((z) => {
      for (const x of o.axles) {
        add(new THREE.CylinderGeometry(o.radius + 0.07, o.radius + 0.07, 0.06, 32).rotateX(Math.PI / 2), m.trim, x, o.radius + 0.02, z * (o.side - 0.005));
        const flare = add(new THREE.TorusGeometry(o.radius + 0.075 + o.flareSize / 2, o.flareSize, 10, 28, Math.PI), o.flare, x, o.radius + 0.02, z * (o.side - 0.01));
        flare.scale.z = 1.7;
        const w = new THREE.Group();
        add(tyre, m.rubber, 0, 0, 0, w);
        add(disc, m.trim, 0, 0, 0, w);
        for (let i = 0; i < o.spokes; i++) add(spoke, m.alloy, 0, 0, 0, w).rotation.z = (i * Math.PI) / o.spokes;
        add(hub, m.alloy, 0, 0, 0, w);
        w.position.set(x, o.radius, z * o.track);
        group.add(w);
        wheels.push(w);
      }
    });
  };
  const finish = (length: number): VehicleModel => ({
    group,
    length,
    roll(metres) {
      for (const w of wheels) w.rotation.z = (w.rotation.z - metres / radius) % (Math.PI * 2);
    },
    dispose() {
      group.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      for (const material of Object.values(m)) material.dispose();
    },
  });
  return { m, body, add, box, pod, tube, pane, both, addWheels, finish };
}

/** A soft contact shadow under the car: a plane in the same axes as the model. */
export function createShadow(length: number): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.filter = "blur(13px)";
  ctx.fillStyle = "rgba(12,14,18,0.78)";
  ctx.beginPath();
  ctx.roundRect(38, 32, 180, 64, 20);
  ctx.fill();
  const texture = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(length * 1.42, length * 0.78).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  mesh.position.set(0, 0.02, 0);
  return mesh;
}

export function addLights(scene: THREE.Scene) {
  scene.add(new THREE.HemisphereLight(0xdfeaf7, 0x8d7a5c, 1.25));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.1);
  // Map axes: x east, y north, z up.
  sun.position.set(-0.6, 0.45, 0.9);
  scene.add(sun);
}
