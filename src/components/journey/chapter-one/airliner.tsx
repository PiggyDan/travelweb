"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * A procedurally modelled long-haul twin-jet (787-like proportions), in the
 * Steppeum Tour livery. Built entirely in code — no third-party model — so
 * it carries no licensing questions and weighs a few kilobytes.
 *
 * Model space: nose towards −Z, up +Y, right wing +X. Length ≈ 5.7 units,
 * span ≈ 6.0 units (1 unit ≈ 10 m).
 */

const LENGTH = 5.7;
const RADIUS = 0.29;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

/** Fuselage: a cylinder reshaped into nose, barrel and an upswept tail cone. */
function fuselageGeometry() {
  const geometry = new THREE.CylinderGeometry(RADIUS, RADIUS, LENGTH, 64, 120, false);
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    // t: 0 at the tail (y = +L/2 after rotation becomes +Z), 1 at the nose.
    const t = 1 - (v.y + LENGTH / 2) / LENGTH;
    let scale = 1;
    let lift = 0;
    if (t > 0.86) {
      // Nose: an ogive that closes smoothly, with a slight droop.
      const s = (t - 0.86) / 0.14;
      scale = Math.pow(Math.max(0, 1 - s * s), 0.55);
      lift = -0.16 * RADIUS * s * s;
    } else if (t < 0.26) {
      // Tail cone: tapers to a small exhaust and sweeps upward.
      const s = 1 - t / 0.26;
      scale = 0.16 + 0.84 * (1 - smoothstep(0, 1, s));
      lift = 0.62 * RADIUS * Math.pow(s, 1.6);
    }
    const r = Math.hypot(v.x, v.z);
    if (r > 0) {
      v.x *= scale;
      v.z *= scale;
    }
    // Cylinder +Z becomes −Y after rotateX(π/2); lift applies along −Z here.
    v.z -= lift;
    position.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.rotateX(Math.PI / 2); // length along Z; nose at −Z
  geometry.computeVertexNormals();
  return geometry;
}

/** A lifting surface from its planform outline (x = span, y = chord, aft positive), extruded to a thickness. */
function surfaceGeometry(outline: [number, number][], thickness: number, bevel: number) {
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 4,
  });
  geometry.translate(0, 0, -thickness / 2);
  // Outline lies in XY; turn it flat so chord runs along +Z and thickness along Y.
  geometry.rotateX(Math.PI / 2);
  // Shape the slab into a wing: thick at the root, thin at the tip, and an airfoil-like section
  // (fullest just behind the leading edge, a fine trailing edge).
  const box = new THREE.Box3().setFromBufferAttribute(geometry.attributes.position as THREE.BufferAttribute);
  const span = box.max.x || 1;
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const leading = (x: number) => {
    // Leading edge (smallest z) of the outline at span position x, interpolated along the outline's front edge.
    let best = Infinity;
    for (let i = 0; i < outline.length - 1; i++) {
      const [x0, z0] = outline[i]!;
      const [x1, z1] = outline[i + 1]!;
      if ((x - x0) * (x - x1) <= 0 && x1 !== x0) best = Math.min(best, z0 + ((x - x0) / (x1 - x0)) * (z1 - z0));
    }
    return best === Infinity ? 0 : best;
  };
  const trailing = (x: number) => {
    let best = -Infinity;
    for (let i = 0; i < outline.length - 1; i++) {
      const [x0, z0] = outline[i]!;
      const [x1, z1] = outline[i + 1]!;
      if ((x - x0) * (x - x1) <= 0 && x1 !== x0) best = Math.max(best, z0 + ((x - x0) / (x1 - x0)) * (z1 - z0));
    }
    return best === -Infinity ? 1 : best;
  };
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const s = Math.min(1, Math.max(0, x / span));
    const le = leading(x);
    const te = trailing(x);
    const c = te > le ? Math.min(1, Math.max(0, (z - le) / (te - le))) : 0.5;
    const section = 0.35 + 0.65 * Math.sin(Math.PI * Math.pow(c, 0.55)); // fullest near 30% chord
    const taper = 1 - 0.62 * s;
    position.setY(i, y * taper * section * 1.35);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const WING: [number, number][] = [
  [0, 0],
  [1.05, 0.48],
  [2.55, 1.18],
  [2.98, 1.52],
  [3.02, 1.6],
  [2.62, 1.5],
  [1.05, 1.18],
  [0.55, 1.32],
  [0, 1.42],
];

const STABILISER: [number, number][] = [
  [0, 0],
  [1.05, 0.62],
  [1.08, 0.78],
  [0.98, 0.8],
  [0, 0.68],
];

/** Vertical fin outline in (z aft, y up). */
const FIN: [number, number][] = [
  [0, 0],
  [0.72, 1.12],
  [1.05, 1.14],
  [1.12, 1.06],
  [1.08, 0],
];

/** The fin stands upright: outline in (aft, up), extruded sideways. */
function finGeometry() {
  const shape = new THREE.Shape(FIN.map(([x, y]) => new THREE.Vector2(x, y)));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.022, bevelSegments: 4 });
  geometry.translate(0, 0, -0.025);
  geometry.rotateY(-Math.PI / 2); // aft → +Z, thickness → X
  geometry.computeVertexNormals();
  return geometry;
}

function nacelleGeometry() {
  const points = [
    [0.13, -0.42],
    [0.165, -0.39],
    [0.178, -0.3],
    [0.176, 0.05],
    [0.15, 0.26],
    [0.1, 0.36],
    [0.08, 0.36],
  ].map(([r, z]) => new THREE.Vector2(r, z));
  const geometry = new THREE.LatheGeometry(points, 48);
  geometry.rotateX(Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
}

/** Livery painted onto the fuselage UVs: u wraps round (0 belly, 0.25 right, 0.5 crown, 0.75 left), v runs nose (0) → tail (1). */
function liveryTexture() {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  // Canvas y is flipped by the texture: canvas bottom = nose.
  const vy = (v: number) => h - v * h;

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, w, h);
  // Belly in a cool grey up to the waterline on both sides.
  const belly = ctx.createLinearGradient(0, 0, w, 0);
  belly.addColorStop(0, "#c5ced8");
  belly.addColorStop(0.14, "#c5ced8");
  belly.addColorStop(0.17, "#f4f6f8");
  belly.addColorStop(0.83, "#f4f6f8");
  belly.addColorStop(0.86, "#c5ced8");
  belly.addColorStop(1, "#c5ced8");
  ctx.fillStyle = belly;
  ctx.fillRect(0, 0, w, h);

  // Navy tail cone and a copper cheatline sweeping up the rear fuselage.
  const tail = ctx.createLinearGradient(0, vy(0.74), 0, vy(1));
  tail.addColorStop(0, "rgba(11,21,34,0)");
  tail.addColorStop(0.35, "rgba(11,21,34,0.95)");
  tail.addColorStop(1, "#0b1522");
  ctx.fillStyle = tail;
  ctx.fillRect(0, vy(1), w, vy(0.74) - vy(1));
  // Copper cheatline below the windows, rising into the navy tail on both sides.
  ctx.fillStyle = "#b7793f";
  for (const side of [0.25, 0.75]) {
    const dir = side === 0.25 ? -1 : 1; // towards the belly on each side
    const x = side * w;
    ctx.beginPath();
    ctx.moveTo(x + dir * 70, vy(0.14));
    ctx.lineTo(x + dir * 84, vy(0.14));
    ctx.lineTo(x + dir * 30, vy(0.82));
    ctx.lineTo(x + dir * 16, vy(0.82));
    ctx.closePath();
    ctx.fill();
  }

  // Passenger windows: two rows of rounded rectangles, with gaps for the doors.
  ctx.fillStyle = "#1c2836";
  for (const side of [0.25, 0.75]) {
    const x = side * w + (side === 0.25 ? 36 : -36);
    for (let v = 0.16; v < 0.74; v += 0.0085) {
      if (Math.abs(v - 0.22) < 0.008 || Math.abs(v - 0.42) < 0.008 || Math.abs(v - 0.6) < 0.008) continue;
      ctx.beginPath();
      ctx.roundRect(x - 7, vy(v) - 5, 14, 10, 4);
      ctx.fill();
    }
    // Doors.
    ctx.strokeStyle = "rgba(28,40,54,0.35)";
    ctx.lineWidth = 2;
    for (const v of [0.12, 0.22, 0.42, 0.6, 0.72]) ctx.strokeRect(x - 20, vy(v) - 22, 40, 50);
  }
  // Cockpit glazing wrapping round the nose.
  ctx.fillStyle = "#111a24";
  ctx.beginPath();
  ctx.moveTo(0.18 * w, vy(0.055));
  ctx.lineTo(0.82 * w, vy(0.055));
  ctx.lineTo(0.78 * w, vy(0.075));
  ctx.lineTo(0.22 * w, vy(0.075));
  ctx.closePath();
  ctx.fill();
  // Name on both sides, ahead of the wing.
  ctx.fillStyle = "#0b1522";
  ctx.font = "600 34px Georgia, serif";
  ctx.textAlign = "center";
  for (const side of [0.25, 0.75]) {
    ctx.save();
    ctx.translate(side * w + (side === 0.25 ? 120 : -120), vy(0.3));
    ctx.rotate(side === 0.25 ? -Math.PI / 2 : Math.PI / 2);
    ctx.fillText("S T E P P E U M", 0, 0);
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Height of the fuselage centre above the ground when standing on its gear. */
export const GEAR_HEIGHT = 0.78;

export function Airliner({ lightsOn = true, gear }: { lightsOn?: boolean; gear?: { current: number } }) {
  const gearGroup = useRef<THREE.Group>(null);
  const strobe = useRef<THREE.Mesh>(null);
  const beacon = useRef<THREE.Mesh>(null);

  const parts = useMemo(() => {
    const livery = liveryTexture();
    return {
      fuselage: fuselageGeometry(),
      wing: surfaceGeometry(WING, 0.07, 0.035),
      stabiliser: surfaceGeometry(STABILISER, 0.045, 0.02),
      fin: finGeometry(),
      nacelle: nacelleGeometry(),
      materials: {
        body: new THREE.MeshPhysicalMaterial({ map: livery, roughness: 0.32, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 }),
        wing: new THREE.MeshPhysicalMaterial({ color: "#d4dae2", roughness: 0.42, metalness: 0.35, clearcoat: 0.4 }),
        tail: new THREE.MeshPhysicalMaterial({ color: "#16294a", roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.1 }),
        copper: new THREE.MeshPhysicalMaterial({ color: "#b7793f", roughness: 0.3, metalness: 0.6, clearcoat: 1 }),
        nacelle: new THREE.MeshPhysicalMaterial({ color: "#eef1f4", roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.1 }),
        inlet: new THREE.MeshStandardMaterial({ color: "#0c0f13", roughness: 0.6, metalness: 0.7 }),
        spinner: new THREE.MeshStandardMaterial({ color: "#8d96a1", roughness: 0.3, metalness: 0.9 }),
      },
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    // Gear extension 0 → 1: struts swing down out of the belly.
    const g = gear?.current ?? 0;
    if (gearGroup.current) {
      gearGroup.current.visible = g > 0.01;
      gearGroup.current.scale.y = Math.max(0.01, g);
    }
    if (strobe.current) strobe.current.visible = lightsOn && t % 1.2 < 0.06;
    if (beacon.current) (beacon.current.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.65 * Math.max(0, Math.sin(t * 5));
  });

  const { materials: m } = parts;
  const wingRootZ = -0.72;
  const dihedral = THREE.MathUtils.degToRad(5.5);

  // Every part of the aircraft casts a shadow (only rendered during the landing).
  const root = useRef<THREE.Group>(null);
  useEffect(() => {
    root.current?.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) object.castShadow = true;
    });
  }, []);

  return (
    <group ref={root}>
      <mesh geometry={parts.fuselage} material={m.body} />

      {/* Wings, low on the fuselage, with dihedral. */}
      <group position={[0.18, -0.16, wingRootZ]} rotation={[0, 0, dihedral]}>
        <mesh geometry={parts.wing} material={m.wing} />
      </group>
      <group position={[-0.18, -0.16, wingRootZ]} rotation={[0, 0, -dihedral]} scale={[-1, 1, 1]}>
        <mesh geometry={parts.wing} material={m.wing} />
      </group>

      {/* Engines on pylons under each wing. */}
      {[1, -1].map((side) => (
        <group key={side} position={[side * 1.02, -0.42, wingRootZ - 0.02]}>
          <mesh geometry={parts.nacelle} material={m.nacelle} />
          <mesh position={[0, 0, -0.415]} rotation={[Math.PI / 2, 0, 0]} material={m.inlet}>
            <circleGeometry args={[0.13, 40]} />
          </mesh>
          <mesh position={[0, 0, -0.38]} rotation={[-Math.PI / 2, 0, 0]} material={m.spinner}>
            <coneGeometry args={[0.045, 0.1, 24]} />
          </mesh>
          <mesh position={[0, 0, 0.37]} rotation={[Math.PI / 2, 0, 0]} material={m.inlet}>
            <circleGeometry args={[0.08, 24]} />
          </mesh>
          <mesh position={[0, 0.17, 0.12]} material={m.wing}>
            <boxGeometry args={[0.05, 0.16, 0.6]} />
          </mesh>
          {/* Copper band round the nacelle lip. */}
          <mesh position={[0, 0, -0.3]} material={m.copper}>
            <torusGeometry args={[0.177, 0.006, 8, 48]} />
          </mesh>
        </group>
      ))}

      {/* Tailplane, on the upswept tail cone. */}
      <group position={[0.06, 0.1, 2.02]} rotation={[0, 0, THREE.MathUtils.degToRad(6)]}>
        <mesh geometry={parts.stabiliser} material={m.wing} />
      </group>
      <group position={[-0.06, 0.1, 2.02]} rotation={[0, 0, -THREE.MathUtils.degToRad(6)]} scale={[-1, 1, 1]}>
        <mesh geometry={parts.stabiliser} material={m.wing} />
      </group>
      {/* Fin: navy, with a copper leading edge stripe. */}
      <group position={[0, 0.2, 1.72]}>
        <mesh geometry={parts.fin} material={m.tail} />
      </group>

      {/* Landing gear: twin-axle main bogies under the wing roots, twin nose wheels. */}
      <group ref={gearGroup} position={[0, -0.18, 0]} visible={false}>
        {[0.62, -0.62].map((x) => (
          <group key={x} position={[x, 0, -0.32]}>
            <mesh position={[0, -0.2, 0]} material={m.spinner}>
              <cylinderGeometry args={[0.035, 0.035, 0.42, 12]} />
            </mesh>
            {[-0.13, 0.13].map((z) => (
              <group key={z} position={[0, -0.47, z]}>
                {[-0.07, 0.07].map((dx) => (
                  <mesh key={dx} position={[dx, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.inlet}>
                    <cylinderGeometry args={[0.13, 0.13, 0.09, 24]} />
                  </mesh>
                ))}
              </group>
            ))}
            <mesh position={[0, -0.47, 0]} material={m.spinner}>
              <boxGeometry args={[0.05, 0.05, 0.34]} />
            </mesh>
          </group>
        ))}
        <group position={[0, 0, -2.25]}>
          <mesh position={[0, -0.2, 0]} material={m.spinner}>
            <cylinderGeometry args={[0.028, 0.028, 0.42, 12]} />
          </mesh>
          {[-0.05, 0.05].map((dx) => (
            <mesh key={dx} position={[dx, -0.49, 0]} rotation={[0, 0, Math.PI / 2]} material={m.inlet}>
              <cylinderGeometry args={[0.1, 0.1, 0.07, 24]} />
            </mesh>
          ))}
        </group>
        {/* Landing lights on the gear struts. */}
        {lightsOn && (
          <mesh position={[0, -0.12, -2.22]}>
            <sphereGeometry args={[0.03, 10, 10]} />
            <meshBasicMaterial color="#fffbe6" toneMapped={false} />
          </mesh>
        )}
      </group>

      {/* Navigation lights: red to port, green to starboard, white tail; strobe and beacon. */}
      {lightsOn && (
        <>
          <mesh position={[-3.0, 0.1, wingRootZ + 1.58]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshBasicMaterial color="#ff3b30" toneMapped={false} />
          </mesh>
          <mesh position={[3.0, 0.1, wingRootZ + 1.58]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshBasicMaterial color="#34ff7a" toneMapped={false} />
          </mesh>
          <mesh ref={strobe} position={[0, 0.08, LENGTH / 2 + 0.02]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
          <mesh ref={beacon} position={[0, RADIUS + 0.01, -0.4]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshBasicMaterial color="#ff4433" transparent toneMapped={false} />
          </mesh>
        </>
      )}
    </group>
  );
}
