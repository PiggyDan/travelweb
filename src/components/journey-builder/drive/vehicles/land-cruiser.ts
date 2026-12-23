import * as THREE from "three";
import { createKit, shell, slab, taper, type VehicleModel } from "./kit";

/** 4×4: a white Land Cruiser 80 with a snorkel and a loaded roof rack, as used on expeditions. */
export function createLandCruiser(): VehicleModel {
  const { m, body, add, box, tube, pane, both, addWheels, finish } = createKit(0xf0eee8, 0.05);
  const { paint, glass, trim, steel, chrome, lamp, tail, amber, canvas, leather } = m;

  // Upright, square-shouldered body with softened corners.
  add(shell([
    [2.33, 0.92, 0.95, 0.78], [2.29, 1.0, 1.03, 0.85], [2.15, 1.05, 1.09, 0.89], [1.6, 1.08, 1.15, 0.92], [1.0, 1.11, 1.19, 0.935],
    [0.6, 1.13, 1.17, 0.94], [-1.5, 1.15, 1.17, 0.94], [-2.2, 1.15, 1.17, 0.925], [-2.36, 1.12, 1.15, 0.89], [-2.4, 1.02, 1.06, 0.86],
  ], 0.42), paint);
  box(trim, 4.2, 0.2, 1.5, 0, 0.42, 0);

  const Y0 = 1.12;
  const Y1 = 1.76;
  add(taper(slab([[1.0, Y0], [0.46, Y1], [-2.2, Y1], [-2.36, Y0]], 1.76, 0.04), Y0, Y1, 0.87), glass);
  add(taper(slab([[0.54, 1.72], [0.36, 1.82], [-0.8, 1.85], [-2.1, 1.82], [-2.25, 1.72]], 1.62, 0.05), 1.72, 1.85, 0.94), paint);
  const pillar = (x0: number, x1: number, w: number) =>
    add(taper(slab([[x0, Y0], [x0 + w, Y0], [x1 + w, Y1], [x1, Y1]], 1.79, 0.015), Y0, Y1, 0.875), paint);
  pillar(0.95, 0.41, 0.08);
  pillar(-0.3, -0.34, 0.1);
  pillar(-1.26, -1.28, 0.12);
  pillar(-2.38, -2.24, 0.16);
  pane([1.04, 1.16], [0.55, 1.73], 1.46);
  // Twin back doors, each with its own window.
  both((z) => { pane([-2.4, 1.18], [-2.27, 1.7], 0.66).position.z = z * 0.36; });

  both((z) => {
    for (const x of [0.86, -0.26, -1.2]) box(trim, 0.012, 0.56, 0.012, x, 0.83, z * 0.938);
    for (const x of [-0.1, -1.04]) box(trim, 0.16, 0.04, 0.02, x, 1.03, z * 0.94);
    box(trim, 0.14, 0.2, 0.24, 0.8, 1.26, z * 1.04);
    box(steel, 1.5, 0.05, 0.18, 0.02, 0.36, z * 0.98);
    // Paired square headlamps with an indicator under them.
    box(trim, 0.1, 0.24, 0.5, 2.3, 0.86, z * 0.61);
    box(lamp, 0.1, 0.15, 0.21, 2.33, 0.87, z * 0.74);
    box(lamp, 0.1, 0.15, 0.19, 2.335, 0.87, z * 0.5);
    box(amber, 0.08, 0.06, 0.34, 2.31, 0.7, z * 0.64);
    // Tall tail lamps on the corners.
    box(tail, 0.08, 0.38, 0.17, -2.39, 0.88, z * 0.8);
    box(amber, 0.085, 0.08, 0.172, -2.392, 1.03, z * 0.8);
  });
  // Black grille and full-width bumpers.
  box(trim, 0.08, 0.24, 0.76, 2.33, 0.86, 0);
  for (const y of [0.79, 0.86, 0.93]) box(chrome, 0.02, 0.014, 0.7, 2.38, y, 0);
  add(slab([[2.18, 0.42], [2.44, 0.45], [2.47, 0.62], [2.18, 0.64]], 1.9, 0.05), trim);
  add(slab([[-2.2, 0.44], [-2.46, 0.46], [-2.48, 0.62], [-2.2, 0.64]], 1.88, 0.05), trim);
  box(chrome, 0.02, 0.05, 0.3, -2.42, 1.0, 0.1);

  // Snorkel up the windscreen pillar.
  tube(trim, 0.035, [[1.2, 1.12, 0.93], [1.0, 1.2, 0.95], [0.5, 1.8, 0.87], [0.48, 1.93, 0.86]]);
  box(trim, 0.13, 0.13, 0.1, 0.5, 1.95, 0.86);

  // Roof rack with the trip's luggage.
  const rack = new THREE.Group();
  rack.position.y = 1.96;
  body.add(rack);
  both((z) => box(steel, 2.4, 0.04, 0.04, -0.9, 0.08, z * 0.68, rack));
  for (const x of [0.3, -2.1]) box(steel, 0.04, 0.04, 1.4, x, 0.08, 0, rack);
  for (let i = 0; i < 9; i++) box(steel, 0.05, 0.025, 1.36, 0.18 - i * 0.275, -0.02, 0, rack);
  both((z) => { for (const x of [0.2, -0.9, -2]) box(steel, 0.04, 0.16, 0.04, x, -0.02, z * 0.68, rack); });
  const soft = (material: THREE.Material, w: number, h: number, d: number, x: number, z: number) =>
    add(slab([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], d, 0.07), material, x, 0, z, rack);
  soft(canvas, 0.95, 0.27, 1.0, -0.42, -0.08);
  soft(leather, 0.55, 0.22, 0.62, -1.28, 0.28);
  soft(trim, 0.6, 0.24, 0.5, -1.28, -0.34);
  for (const x of [-1.72, -1.94]) box(canvas, 0.17, 0.32, 0.44, x, 0.14, 0.35, rack);
  add(new THREE.CylinderGeometry(0.13, 0.13, 0.7, 16).rotateX(Math.PI / 2), leather, -1.82, 0.14, -0.28, rack);

  addWheels({ radius: 0.42, axles: [1.45, -1.4], track: 0.84, side: 0.94, flare: paint, flareSize: 0.035, spokes: 3 });
  return finish(4.95);
}
