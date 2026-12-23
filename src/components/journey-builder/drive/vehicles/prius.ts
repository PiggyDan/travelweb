import { createKit, shell, slab, taper, type VehicleModel } from "./kit";

/** Regular car: a silver 2003–2009-style Prius, one long arch from nose to tail. */
export function createPrius(): VehicleModel {
  const { m, add, box, pod, tube, pane, both, addWheels, finish } = createKit(0xb4c0c8);
  const { paint, glass, trim, chrome, lamp, tail, amber } = m;

  add(shell([
    [2.21, 0.52, 0.54, 0.5], [2.17, 0.6, 0.63, 0.63], [2.05, 0.67, 0.72, 0.74], [1.8, 0.75, 0.82, 0.81], [1.45, 0.82, 0.92, 0.84],
    [1.12, 0.87, 0.99, 0.855], [0.5, 0.91, 0.97, 0.862], [-0.5, 0.95, 0.98, 0.862], [-1.4, 0.99, 1.02, 0.85], [-1.85, 1.01, 1.05, 0.82],
    [-2.1, 1.0, 1.04, 0.77], [-2.19, 0.9, 0.95, 0.73], [-2.22, 0.6, 0.64, 0.7],
  ], 0.2), paint);

  // The cabin's arch: long windscreen, highest over the front seats, then a slow fall to a high tail.
  const Y0 = 0.9;
  const Y1 = 1.46;
  const cabin = (outline: [number, number][], width: number, bevel: number) => taper(slab(outline, width, bevel), Y0, Y1, 0.74);
  add(cabin([[1.2, Y0], [0.36, 1.36], [-0.2, 1.42], [-0.85, 1.38], [-1.9, 1.08], [-2.02, Y0]], 1.6, 0.03), glass);
  add(cabin([[0.42, 1.32], [0.3, 1.39], [0.02, 1.455], [-0.3, 1.47], [-0.85, 1.43], [-1.3, 1.32], [-1.3, 1.27], [-0.8, 1.37], [-0.2, 1.41], [0.36, 1.33]], 1.63, 0.012), paint);
  add(cabin([[1.24, Y0], [1.1, Y0], [0.3, 1.35], [0.4, 1.37]], 1.63, 0.01), paint);
  add(cabin([[-0.3, Y0], [-0.22, Y0], [-0.26, 1.42], [-0.34, 1.42]], 1.62, 0.01), trim);
  add(cabin([[-1.45, 0.94], [-1.24, 0.94], [-1.2, 1.29], [-1.28, 1.29]], 1.62, 0.01), trim);
  add(cabin([[-1.62, 0.95], [-2.06, 0.95], [-1.94, 1.09], [-1.28, 1.325], [-1.24, 1.27]], 1.63, 0.012), paint);
  pane([1.24, 0.95], [0.44, 1.36], 1.28);
  // The tailgate's two windows, with the small spoiler between them.
  pane([-1.94, 1.115], [-1.32, 1.335], 1.14);
  pane([-2.12, 0.92], [-2.05, 1.05], 1.06);
  box(paint, 0.14, 0.03, 1.2, -2.02, 1.09, 0);

  both((z) => {
    for (const x of [0.86, -0.26, -1.18]) box(trim, 0.01, 0.46, 0.01, x, 0.66, z * 0.862);
    for (const x of [-0.08, -1.0]) box(chrome, 0.15, 0.035, 0.02, x, 0.86, z * 0.858);
    box(trim, 1.9, 0.05, 0.02, 0.05, 0.27, z * 0.86);
    pod(paint, 0.15, 0.15, 0.24, 0.72, 1.0, z * 0.93);
    // Tall triangular headlamps running back over the wings.
    const l = pod(lamp, 0.46, 0.15, 0.24, 1.96, 0.7, z * 0.63);
    l.rotation.set(0, z * 0.5, -0.38);
    pod(amber, 0.14, 0.07, 0.1, 1.84, 0.76, z * 0.735);
    pod(lamp, 0.06, 0.09, 0.12, 2.13, 0.36, z * 0.58);
    // Upright tail lamps beside the lower window.
    pod(tail, 0.16, 0.4, 0.17, -2.11, 0.84, z * 0.68);
    pod(lamp, 0.1, 0.1, 0.13, -2.17, 0.79, z * 0.685);
  });
  // Slim grille above a wide lower intake.
  tube(trim, 0.022, [[2.06, 0.62, 0.5], [2.19, 0.58, 0.25], [2.215, 0.57, 0], [2.19, 0.58, -0.25], [2.06, 0.62, -0.5]]);
  box(trim, 0.06, 0.11, 0.86, 2.19, 0.34, 0);
  box(trim, 0.03, 0.1, 0.44, -2.225, 0.72, 0);
  box(trim, 0.06, 0.12, 1.2, -2.2, 0.28, 0);

  addWheels({ radius: 0.31, axles: [1.33, -1.37], track: 0.8, side: 0.858, flare: paint, flareSize: 0.018, spokes: 3, width: 0.75 });
  return finish(4.45);
}
