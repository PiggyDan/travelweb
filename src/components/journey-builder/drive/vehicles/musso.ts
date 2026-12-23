import { createKit, shell, slab, taper, type VehicleModel } from "./kit";

/** SUV: a white 2003-style Musso wagon with a bronze lower body, a familiar sight on Mongolian roads. */
export function createMusso(): VehicleModel {
  const { m, add, box, pod, tube, pane, both, addWheels, finish } = createKit(0xebe8e0, 0.09);
  const { paint, cladding, glass, trim, alloy, chrome, lamp, tail, amber } = m;

  // White upper body: low rounded nose, long bonnet rising to the windscreen.
  add(shell([
    [2.31, 0.76, 0.8, 0.6], [2.27, 0.79, 0.86, 0.71], [2.16, 0.83, 0.91, 0.8], [1.95, 0.87, 0.95, 0.86], [1.6, 0.92, 1.0, 0.895],
    [1.1, 0.98, 1.065, 0.91], [0.72, 1.03, 1.11, 0.915], [0.3, 1.05, 1.08, 0.92], [-0.6, 1.07, 1.09, 0.92], [-1.6, 1.08, 1.1, 0.915],
    [-2.08, 1.08, 1.09, 0.895], [-2.25, 1.06, 1.07, 0.86], [-2.29, 1.0, 1.02, 0.83],
  ], 0.5), paint);
  // Bronze-grey lower body running into both bumpers.
  add(shell([
    [2.38, 0.58, 0.6, 0.56], [2.34, 0.64, 0.66, 0.74], [2.2, 0.68, 0.69, 0.85], [1.9, 0.69, 0.7, 0.91], [1.2, 0.69, 0.7, 0.94],
    [-1.2, 0.69, 0.7, 0.94], [-1.95, 0.69, 0.7, 0.93], [-2.24, 0.68, 0.69, 0.9], [-2.36, 0.64, 0.66, 0.82], [-2.38, 0.58, 0.6, 0.76],
  ], 0.32), cladding);
  // Creases down the bonnet.
  both((z) => tube(paint, 0.018, [[0.75, 1.085, z * 0.5], [1.4, 1.015, z * 0.44], [2.1, 0.905, z * 0.33]]));

  // Cabin: dark glass all round, with painted pillars and roof over it.
  const Y0 = 1.04;
  const Y1 = 1.66;
  add(taper(slab([[0.84, Y0], [0.06, Y1], [-2.0, Y1], [-2.24, Y0]], 1.74, 0.04), Y0, Y1, 0.82), glass);
  add(taper(slab([[0.14, 1.62], [-0.04, 1.71], [-0.9, 1.745], [-1.95, 1.72], [-2.1, 1.62]], 1.5, 0.05), 1.62, 1.745, 0.93), paint);
  const pillar = (x0: number, x1: number, w: number, material = paint) =>
    add(taper(slab([[x0, Y0], [x0 + w, Y0], [x1 + w, Y1], [x1, Y1]], 1.77, 0.015), Y0, Y1, 0.825), material);
  pillar(0.8, 0.02, 0.08);
  pillar(-0.22, -0.28, 0.08, trim);
  pillar(-1.12, -1.14, 0.09);
  pillar(-2.25, -2.02, 0.2);
  // The pillars run right across; glass fronts cover them on the windscreen and rear window.
  pane([0.9, 1.08], [0.16, 1.62], 1.4);
  pane([-2.28, 1.08], [-2.07, 1.62], 1.36);
  // Tailgate spoiler and roof rails.
  add(slab([[-1.96, 1.69], [-2.26, 1.67], [-2.24, 1.72], [-1.96, 1.745]], 1.36, 0.015), paint);
  both((z) => tube(alloy, 0.02, [[-0.2, 1.72, z * 0.6], [-0.32, 1.8, z * 0.6], [-1.1, 1.82, z * 0.6], [-1.75, 1.79, z * 0.6], [-1.87, 1.71, z * 0.6]]));

  // Sides: door gaps, handles, mirrors, running boards and wide arches.
  both((z) => {
    for (const x of [0.74, -0.24, -1.12]) box(trim, 0.012, 0.34, 0.012, x, 0.87, z * 0.918);
    for (const x of [-0.08, -0.98]) box(trim, 0.15, 0.035, 0.02, x, 0.96, z * 0.922);
    box(cladding, 1.5, 0.05, 0.02, -0.12, 0.76, z * 0.93);
    pod(paint, 0.16, 0.19, 0.3, 0.6, 1.14, z * 1.0);
    box(trim, 1.6, 0.05, 0.2, -0.02, 0.33, z * 0.98);
  });

  // Face: oval grille, swept-back lamps, nudge bar.
  pod(chrome, 0.12, 0.23, 0.72, 2.26, 0.77, 0);
  pod(trim, 0.13, 0.19, 0.66, 2.275, 0.77, 0);
  for (const y of [0.735, 0.77, 0.805]) box(chrome, 0.02, 0.012, 0.52, 2.335, y, 0);
  both((z) => {
    pod(lamp, 0.24, 0.17, 0.4, 2.17, 0.765, z * 0.6).rotation.y = z * 0.42;
    pod(amber, 0.16, 0.12, 0.1, 2.05, 0.765, z * 0.815);
    pod(lamp, 0.08, 0.1, 0.16, 2.31, 0.46, z * 0.62);
    tube(alloy, 0.035, [[2.36, 0.36, z * 0.36], [2.5, 0.5, z * 0.36], [2.47, 0.72, z * 0.35]]);
  });
  tube(alloy, 0.035, [[2.3, 0.6, 0.78], [2.46, 0.6, 0.5], [2.5, 0.6, 0], [2.46, 0.6, -0.5], [2.3, 0.6, -0.78]]);
  box(trim, 0.04, 0.12, 1.0, 2.37, 0.44, 0);

  // Tail: wide wrap-round lamps either side of the number plate.
  both((z) => {
    box(tail, 0.22, 0.23, 0.42, -2.21, 0.86, z * 0.65);
    box(lamp, 0.02, 0.08, 0.36, -2.325, 0.82, z * 0.65);
    box(tail, 0.03, 0.06, 0.18, -2.385, 0.5, z * 0.6);
  });
  box(chrome, 0.03, 0.05, 0.62, -2.31, 0.96, 0);
  box(trim, 0.02, 0.13, 0.46, -2.305, 0.84, 0);

  addWheels({ radius: 0.38, axles: [1.42, -1.24], track: 0.83, side: 0.92, flare: cladding, flareSize: 0.05, spokes: 3 });
  return finish(4.7);
}
