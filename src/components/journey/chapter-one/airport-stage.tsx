"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * The landing environment: Chinggis Khaan International Airport (UBN) in the
 * Khöshig Valley, ~50 km south of Ulaanbaatar — a broad, flat steppe valley
 * between rolling hills. Runway 11/29 is 3,600 m × 45 m; we land on 29.
 *
 * Scale: 1 unit = 10 m. The runway centreline runs along −Z from the runway 29
 * threshold at z = 0 to the far end at z = −360.
 */
export const RUNWAY = { length: 360, width: 4.5, threshold: 0, touchdown: -30 } as const;

/* ----------------------------------------------------------------------------------------- */
/* Deterministic value noise (CPU) for the terrain                                            */
/* ----------------------------------------------------------------------------------------- */

function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise2(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm2(x: number, y: number, octaves = 5) {
  let sum = 0;
  let amp = 0.5;
  let f = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise2(x * f, y * f);
    f *= 2.02;
    amp *= 0.5;
  }
  return sum;
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Terrain height: flat valley floor around the airfield, hills rising either side, higher ground far off. */
export function terrainHeight(x: number, z: number) {
  const side = Math.abs(x + 120 * Math.sin(z * 0.0009)); // the valley meanders gently
  const valley = smooth(260, 1400, side);
  const hills = valley * (70 + 160 * fbm2(x * 0.0011 + 4.1, z * 0.0011 - 2.3));
  const rolling = (fbm2(x * 0.004, z * 0.004) - 0.5) * 9 * smooth(60, 320, side);
  const distant = smooth(-1800, -5200, z) * 120 * fbm2(x * 0.0006, z * 0.0006 + 9);
  const airfield = 1 - smooth(70, 220, Math.abs(x)) * 1; // keep the airfield level
  const alongField = z < 900 && z > -700 ? 1 : 1 - smooth(0, 1, Math.min(Math.abs(z - 900), Math.abs(z + 700)) / 300);
  return (hills + rolling + distant) * (1 - airfield * alongField) - 0.05;
}

/* ----------------------------------------------------------------------------------------- */
/* Textures, drawn locally                                                                    */
/* ----------------------------------------------------------------------------------------- */

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

/** Fine grass / soil speckle, tiled across the steppe for detail near the camera. */
function grassTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.fillStyle = "#8a8a8a";
  ctx.fillRect(0, 0, 512, 512);
  const image = ctx.getImageData(0, 0, 512, 512);
  for (let i = 0; i < image.data.length; i += 4) {
    const px = (i / 4) % 512;
    const py = Math.floor(i / 4 / 512);
    const n = fbm2(px * 0.05, py * 0.05, 4) * 0.6 + hash2(px, py) * 0.4;
    const v = 150 + (n - 0.5) * 120;
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(c);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(260, 260);
  texture.anisotropy = 8;
  return texture;
}

/**
 * Runway 29/11 markings to ICAO pattern: piano-key threshold, designators,
 * aiming point, touchdown-zone bars, dashed centreline, edge lines — plus
 * rubber deposits in the touchdown zones.
 */
function runwayTexture() {
  const W = 128;
  const H = 8192;
  const [c, ctx] = canvas(W, H);
  const px = H / RUNWAY.length; // pixels per unit along the runway
  const at = (z: number) => H - z * px; // z measured from the 29 threshold (0) along the runway; canvas bottom = threshold
  const across = (units: number) => (units / RUNWAY.width) * W;

  // Asphalt with variation.
  ctx.fillStyle = "#3b3e42";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) {
    const shade = 50 + Math.floor(hash2(i, 3) * 30);
    ctx.fillStyle = `rgba(${shade},${shade + 2},${shade + 5},0.35)`;
    ctx.fillRect(hash2(i, 1) * W, hash2(i, 2) * H, 2, 6);
  }
  // Rubber deposits where wheels touch down (both ends).
  for (const [from, to] of [
    [22, 75],
    [285, 338],
  ]) {
    const g = ctx.createLinearGradient(0, at(from), 0, at(to));
    g.addColorStop(0, "rgba(15,15,16,0)");
    g.addColorStop(0.3, "rgba(15,15,16,0.55)");
    g.addColorStop(1, "rgba(15,15,16,0)");
    ctx.fillStyle = g;
    ctx.fillRect(across(0.9), at(to), across(2.7), at(from) - at(to));
  }

  ctx.fillStyle = "#e9e7e1";
  // Edge lines.
  ctx.fillRect(across(0.15), 0, across(0.09), H);
  ctx.fillRect(W - across(0.24), 0, across(0.09), H);
  // Centreline: 3 unit dashes, 2 unit gaps, between the designators.
  for (let z = 6.5; z < RUNWAY.length - 6.5; z += 5) ctx.fillRect(W / 2 - across(0.05), at(z + 3), across(0.1), 3 * px);
  // Threshold piano keys at both ends (16 stripes).
  for (const z0 of [0.6, RUNWAY.length - 3.6]) {
    for (let i = 0; i < 16; i++) {
      const x = across(0.35) + i * (across(3.8) / 16) + (i >= 8 ? across(0.25) : 0);
      ctx.fillRect(x, at(z0 + 3), across(0.15), 3 * px);
    }
  }
  // Aiming point and touchdown-zone bars from each end.
  const bars = (fromEnd: number, flip: boolean) => {
    const z = (d: number) => (flip ? RUNWAY.length - d : d);
    const pair = (d: number, length: number, inset: number, width: number) => {
      const [a, b] = flip ? [z(d + length), z(d)] : [z(d), z(d + length)];
      ctx.fillRect(across(inset), at(b), across(width), at(a) - at(b));
      ctx.fillRect(W - across(inset + width), at(b), across(width), at(a) - at(b));
    };
    pair(fromEnd + 30, 4.5, 1.05, 0.6); // aiming point
    for (const d of [15, 45, 60, 75]) pair(fromEnd + d, 2.2, 1.25, 0.32);
  };
  bars(0, false);
  bars(0, true);
  // Designators: "29" read from the approach end, "11" from the far end.
  const designator = (text: string, z: number, flip: boolean) => {
    ctx.save();
    ctx.translate(W / 2, at(z));
    if (flip) ctx.rotate(Math.PI);
    ctx.scale(1, (1.9 * px) / 40);
    ctx.font = "700 42px Helvetica, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };
  designator("29", 5.2, false);
  designator("11", RUNWAY.length - 5.2, true);

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

/** Soft round glow used for every airfield light. */
function glowTexture() {
  const [c, ctx] = canvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/* ----------------------------------------------------------------------------------------- */

function Terrain({ lite }: { lite: boolean }) {
  const { geometry, material } = useMemo(() => {
    const segments = lite ? 160 : 260;
    const g = new THREE.PlaneGeometry(14000, 14000, segments, segments);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0, -1500);
    const position = g.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(position.count * 3);
    const green = new THREE.Color("#7f8452");
    const gold = new THREE.Color("#ab9566");
    const dark = new THREE.Color("#5e5f3d");
    const soil = new THREE.Color("#9b8159");
    const col = new THREE.Color();
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const z = position.getZ(i);
      const h = terrainHeight(x, z);
      position.setY(i, h);
      const n = fbm2(x * 0.0025 + 7, z * 0.0025 - 3, 4);
      col.copy(green).lerp(gold, smooth(0.35, 0.65, n));
      const slope = Math.min(1, Math.abs(terrainHeight(x + 8, z) - h) / 8 + Math.abs(terrainHeight(x, z + 8) - h) / 8);
      col.lerp(dark, slope * 0.55);
      col.lerp(soil, smooth(0.62, 0.78, fbm2(x * 0.01, z * 0.01, 3)) * 0.35);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: grassTexture() });
    return { geometry: g, material: m };
  }, [lite]);
  return <mesh geometry={geometry} material={material} receiveShadow />;
}

function AirfieldLights({ glow }: { glow: THREE.Texture }) {
  const sets = useMemo(() => {
    const white: number[] = [];
    const green: number[] = [];
    const red: number[] = [];
    const approach: number[] = [];
    const half = RUNWAY.width / 2 + 0.25;
    for (let z = 0; z >= -RUNWAY.length; z -= 6) white.push(-half, 0.12, z, half, 0.12, z);
    for (let x = -half; x <= half; x += 0.55) {
      green.push(x, 0.12, 0.3);
      red.push(x, 0.12, -RUNWAY.length - 0.3);
    }
    // Approach lighting: centreline barrettes out to 900 m with a crossbar at 300 m.
    for (let z = 3; z <= 90; z += 3) for (const dx of [-0.35, 0, 0.35]) approach.push(dx, 0.25, z);
    for (let x = -5; x <= 5; x += 0.5) approach.push(x, 0.25, 30);
    // PAPI: four units left of the runway at the aiming point, two white over two red (on slope).
    const papi = [
      { x: -half - 1.5, color: "#ffffff" },
      { x: -half - 2.2, color: "#ffffff" },
      { x: -half - 2.9, color: "#ff3b30" },
      { x: -half - 3.6, color: "#ff3b30" },
    ];
    return { white, green, red, approach, papi };
  }, []);

  const points = (data: number[], color: string, size: number) => (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(data), 3]} />
      </bufferGeometry>
      <pointsMaterial map={glow} color={color} size={size} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </points>
  );

  return (
    <>
      {points(sets.white, "#ffe6bf", 0.45)}
      {points(sets.green, "#3dff8c", 0.45)}
      {points(sets.red, "#ff4a3d", 0.45)}
      {points(sets.approach, "#fff4d6", 0.6)}
      {sets.papi.map((light) => (
        <group key={light.x} position={[light.x, 0.2, RUNWAY.touchdown]}>
          <mesh>
            <boxGeometry args={[0.3, 0.2, 0.2]} />
            <meshStandardMaterial color="#2a2d31" />
          </mesh>
          <sprite position={[0, 0.05, 0.12]} scale={[1.1, 1.1, 1]}>
            <spriteMaterial map={glow} color={light.color} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
          </sprite>
        </group>
      ))}
    </>
  );
}

/** Terminal, apron, tower and taxiway on the north side of the runway. */
function Buildings() {
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#7d93a8", roughness: 0.08, metalness: 0.6, emissive: "#ffcf8a", emissiveIntensity: 0.18 }), []);
  const concrete = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8f8c85", roughness: 0.95 }), []);
  const roof = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9dde2", roughness: 0.35, metalness: 0.6 }), []);
  return (
    <group>
      {/* Parallel taxiway and two connectors. */}
      <mesh position={[16, 0.015, -180]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 340]} />
        <meshStandardMaterial color="#4a4c50" roughness={0.95} />
      </mesh>
      {[-60, -300].map((z) => (
        <mesh key={z} position={[8.5, 0.012, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[13, 2.3]} />
          <meshStandardMaterial color="#4a4c50" roughness={0.95} />
        </mesh>
      ))}
      {/* Apron. */}
      <mesh position={[38, 0.012, -185]} rotation={[-Math.PI / 2, 0, 0]} material={concrete}>
        <planeGeometry args={[40, 110]} />
      </mesh>
      {/* Terminal: a long, low glass hall with a gently curved metal roof. */}
      <group position={[66, 0, -185]}>
        <mesh position={[0, 1.4, 0]} material={glass}>
          <boxGeometry args={[12, 2.8, 70]} />
        </mesh>
        <mesh position={[0, 2.9, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.18]} material={roof}>
          <cylinderGeometry args={[7, 7, 72, 32, 1, false, -Math.PI / 2, Math.PI]} />
        </mesh>
        {/* Jet bridges. */}
        {[-20, -5, 10, 25].map((z) => (
          <mesh key={z} position={[-8, 1.3, z]} material={concrete}>
            <boxGeometry args={[6, 0.5, 0.5]} />
          </mesh>
        ))}
      </group>
      {/* Control tower. */}
      <group position={[46, 0, -95]}>
        <mesh position={[0, 3.2, 0]} material={concrete}>
          <cylinderGeometry args={[0.55, 0.75, 6.4, 24]} />
        </mesh>
        <mesh position={[0, 6.9, 0]} material={glass}>
          <cylinderGeometry args={[1.25, 1.0, 1.1, 24]} />
        </mesh>
        <mesh position={[0, 7.6, 0]} material={roof}>
          <cylinderGeometry args={[0.4, 1.35, 0.4, 24]} />
        </mesh>
      </group>
    </group>
  );
}

export function AirportStage({ lite }: { lite: boolean }) {
  const { runway, glow } = useMemo(() => ({ runway: runwayTexture(), glow: glowTexture() }), []);
  return (
    <>
      <Terrain lite={lite} />
      {/* Graded shoulders, then the runway itself. */}
      <mesh position={[0, 0.01, -RUNWAY.length / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[RUNWAY.width + 1.6, RUNWAY.length + 6]} />
        <meshStandardMaterial color="#7a7563" roughness={1} />
      </mesh>
      <mesh position={[0, 0.02, -RUNWAY.length / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[RUNWAY.width, RUNWAY.length]} />
        <meshStandardMaterial map={runway} roughness={0.85} metalness={0.05} />
      </mesh>
      <Buildings />
      <AirfieldLights glow={glow} />
    </>
  );
}

/** Puffs of tyre smoke at the touchdown point, driven by progress through the touchdown (0 → 1). */
export function TyreSmoke({ getPhase, glow }: { getPhase: () => number; glow?: THREE.Texture }) {
  const texture = useMemo(() => glow ?? glowTexture(), [glow]);
  const puffs = useMemo(
    () => [-0.62, 0.62].flatMap((x) => [0, 1, 2].map((i) => ({ x: x + (i - 1) * 0.08, z: RUNWAY.touchdown - 0.3 - i * 0.6, delay: i * 0.12 }))),
    [],
  );
  return (
    <>
      {puffs.map((puff, index) => (
        <SmokePuff key={index} {...puff} texture={texture} getPhase={getPhase} />
      ))}
    </>
  );
}


function SmokePuff({ x, z, delay, texture, getPhase }: { x: number; z: number; delay: number; texture: THREE.Texture; getPhase: () => number }) {
  const ref = useRef<THREE.Sprite>(null);
  useFrame(() => {
    const sprite = ref.current;
    if (!sprite) return;
    const t = (getPhase() - delay) / (1 - delay);
    const visible = t > 0 && t < 1;
    sprite.visible = visible;
    if (!visible) return;
    const s = 0.4 + t * 2.6;
    sprite.scale.set(s * 1.4, s, 1);
    sprite.position.set(x * (1 + t * 0.6), 0.2 + t * 0.7, z + t * 1.8);
    (sprite.material as THREE.SpriteMaterial).opacity = Math.sin(Math.min(1, t * 3) * Math.PI * 0.5) * (1 - t) * 0.8;
  });
  return (
    <sprite ref={ref} visible={false}>
      <spriteMaterial map={texture} color="#e9e6e1" transparent depthWrite={false} />
    </sprite>
  );
}
