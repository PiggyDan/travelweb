"use client";
/* eslint-disable react-hooks/immutability -- three.js cameras, lights, uniforms and textures are mutated imperatively inside useFrame, the standard react-three-fiber pattern. */

import { Cloud, Clouds, Environment, Lightformer, Sky, Stars, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Airliner } from "./airliner";

/**
 * Chapter one, in two acts sharing one camera rig:
 *
 *  1. ORBIT — high above the real Earth (NASA Blue Marble), the camera rides
 *     behind the aircraft along a great circle from Central Asia towards
 *     Mongolia, descending as it flies out of night into a low sun.
 *  2. SKY — golden hour above a sea of cloud. Chase, profile and high shots;
 *     the cloud thins over the Gobi (real Sentinel-2 imagery) and the aircraft
 *     sinks into the lower cloud layer, where the DOM's cloud break takes over.
 *
 * `q` is chapter-local progress, 0 → 1. The DOM covers the act change with mist.
 */
export const ORBIT_END = 0.5;

const R = 1000;
const RAD = Math.PI / 180;
const dirOf = (lon: number, lat: number) =>
  new THREE.Vector3(Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.sin(lat * RAD), -Math.cos(lat * RAD) * Math.sin(lon * RAD));

const ROUTE_START = dirOf(52, 38); // over the Caspian and Central Asia
const ROUTE_END = dirOf(101, 46.5); // central Mongolia
const SUN_ORBIT = dirOf(150, 22).normalize(); // morning sun ahead, over the Pacific: the route is in daylight, the terminator ahead glows
const SUN_SKY = new THREE.Vector3(-0.55, 0.12, -1).normalize();

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = THREE.MathUtils.lerp;

function slerp(a: THREE.Vector3, b: THREE.Vector3, t: number, out: THREE.Vector3) {
  const omega = Math.acos(THREE.MathUtils.clamp(a.dot(b), -1, 1));
  const s = Math.sin(omega) || 1;
  return out.copy(a).multiplyScalar(Math.sin((1 - t) * omega) / s).addScaledVector(b, Math.sin(t * omega) / s);
}

/* ------------------------------------------------------------------------------------------ */

interface SceneProps {
  getProgress: () => number;
  lite: boolean;
}

export function ChapterOneScene({ getProgress, lite }: SceneProps) {
  const orbit = useRef<THREE.Group>(null);
  const skyGroup = useRef<THREE.Group>(null);
  const plane = useRef<THREE.Group>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const { camera, scene, size } = useThree();

  const fog = useMemo(() => new THREE.Fog("#e4d3bf", 700, 4200), []);
  const skyDome = useRef<THREE.Group>(null);
  const tmp = useMemo(
    () => ({ s: new THREE.Vector3(), s2: new THREE.Vector3(), f: new THREE.Vector3(), r: new THREE.Vector3(), look: new THREE.Vector3(), m: new THREE.Matrix4(), q: new THREE.Quaternion(), roll: new THREE.Quaternion() }),
    [],
  );
  const skyPath = useMemo(
    () => ({
      offsets: new THREE.CatmullRomCurve3([
        new THREE.Vector3(-7, 4, 15),
        new THREE.Vector3(-11.5, 3, 8),
        new THREE.Vector3(-15.5, 2.2, 0.5),
        new THREE.Vector3(-7, 8.5, 13),
        new THREE.Vector3(2.5, 24, 20),
        new THREE.Vector3(0.5, 6.5, 15),
      ]),
    }),
    [],
  );

  useFrame(({ clock }) => {
    const q = getProgress();
    const portrait = size.height > size.width;
    const cam = camera as THREE.PerspectiveCamera;
    const wantFov = portrait ? 58 : 38;
    if (Math.abs(cam.fov - wantFov) > 0.01) {
      cam.fov = wantFov;
      cam.updateProjectionMatrix();
    }
    const time = clock.elapsedTime;
    const inOrbit = q < ORBIT_END;
    if (orbit.current) orbit.current.visible = inOrbit;
    if (skyGroup.current) skyGroup.current.visible = !inOrbit;
    if (skyDome.current) skyDome.current.visible = !inOrbit;
    scene.fog = inOrbit ? null : fog;

    if (inOrbit) {
      // ---- Act 1: above the Earth -------------------------------------------------------------
      const t = ease(clamp01(q / ORBIT_END));
      const { s, s2, f, r, look } = tmp;
      slerp(ROUTE_START, ROUTE_END, t, s);
      slerp(ROUTE_START, ROUTE_END, Math.min(1, t + 0.002), s2);
      f.copy(s2).sub(s).normalize();
      if (f.lengthSq() < 0.5) f.set(0, 0, -1);
      f.addScaledVector(s, -f.dot(s)).normalize(); // tangent to the surface
      r.crossVectors(f, s).normalize();
      const altitude = R * (0.55 * (1 - t) ** 1.7 + 0.05);
      // Frame the horizon from its true dip angle: the planet fills the lower part of the frame.
      const dip = Math.acos(R / (R + altitude));
      const pitch = dip + lerp(-4, 3, t) * RAD;

      cam.position.copy(s).multiplyScalar(R + altitude).addScaledVector(f, -altitude * 0.3);
      cam.up.copy(s);
      look.copy(cam.position).addScaledVector(f, Math.cos(pitch)).addScaledVector(s, -Math.sin(pitch));
      cam.lookAt(look);

      if (plane.current) {
        // Ahead of the camera along its line of sight, a little below centre and off to the right.
        const distance = portrait ? 21 : 17;
        const view = tmp.s2.copy(look).sub(cam.position).normalize();
        const camUp = new THREE.Vector3().crossVectors(r, view).normalize();
        // While the headline and search are on screen the aircraft keeps clear of them:
        // in the right-hand third on wide screens, below the frame on phones (it climbs
        // into view as the copy fades). `away` runs 1 → 0 with the copy's fade-out.
        const away = 1 - ease(clamp01((q - 0.025) / 0.09));
        const halfHeight = distance * Math.tan((wantFov / 2) * RAD);
        const aspect = size.width / Math.max(1, size.height);
        const right = portrait ? 0 : lerp(2.4, aspect > 1.2 ? halfHeight * aspect * 0.62 : 2.4, away);
        const drop = portrait ? away * (halfHeight + 6) : 0;
        plane.current.position
          .copy(cam.position)
          .addScaledVector(view, distance)
          .addScaledVector(camUp, -1.1 - drop + 0.25 * Math.sin(time * 0.4))
          .addScaledVector(r, right);
        tmp.m.makeBasis(r, s, f.clone().negate());
        tmp.q.setFromRotationMatrix(tmp.m);
        // Heading a little to the right of the camera's line, so it crosses the frame towards the horizon.
        tmp.roll.setFromEuler(new THREE.Euler(0.05, -0.62, Math.sin(time * 0.5) * 0.035 - 0.16));
        plane.current.quaternion.copy(tmp.q).multiply(tmp.roll);
        plane.current.scale.setScalar(1);
      }
      if (sun.current) {
        sun.current.position.copy(SUN_ORBIT).multiplyScalar(5000);
        sun.current.intensity = 2.4;
        sun.current.color.set("#fff1dc");
      }
      if (hemi.current) hemi.current.intensity = 0.18;
    } else {
      // ---- Act 2: above the clouds ------------------------------------------------------------
      const u = clamp01((q - ORBIT_END) / (1 - ORBIT_END));
      const z = 380 - 1100 * u;
      const y = u < 0.45 ? 11 : u < 0.8 ? lerp(11, 3, (u - 0.45) / 0.35) : lerp(3, -64, ease((u - 0.8) / 0.2));
      const bank = u > 0.45 && u < 0.72 ? Math.sin(((u - 0.45) / 0.27) * Math.PI) * 0.16 : 0;
      const pitchDown = u > 0.8 ? -0.08 * Math.sin(((u - 0.8) / 0.2) * Math.PI) : 0;

      if (plane.current) {
        plane.current.position.set(Math.sin(time * 0.35) * 0.4, y + Math.sin(time * 0.6) * 0.25, z);
        plane.current.rotation.set(pitchDown, 0, -bank + Math.sin(time * 0.5) * 0.02);
      }
      const offset = skyPath.offsets.getPoint(u).multiplyScalar(portrait ? 1.35 : 1);
      cam.up.set(0, 1, 0);
      cam.position.set(offset.x, y + offset.y, z + offset.z);
      const lookDown = u > 0.66 ? lerp(0, 9, Math.sin(clamp01((u - 0.66) / 0.3) * Math.PI)) : 0;
      // On tall screens aim at the aircraft itself rather than ahead of it, so it stays in the narrow frame.
      cam.lookAt(0, y - 1.6 - lookDown, z - (portrait ? 0.5 : 4) - lookDown * 0.8);

      if (sun.current) {
        sun.current.position.copy(SUN_SKY).multiplyScalar(4000).add(new THREE.Vector3(0, 0, z));
        sun.current.target.position.set(0, 0, z);
        sun.current.target.updateMatrixWorld();
        sun.current.intensity = 3.4;
        sun.current.color.set("#ffd2a1");
      }
      if (hemi.current) hemi.current.intensity = 1.6;
    }
  });

  return (
    <>
      <directionalLight ref={sun} intensity={3} />
      {/* Soft fill from behind the camera, so the aircraft never reads as a dark silhouette against the sun. */}
      <FillLight />
      <hemisphereLight ref={hemi} args={["#bcd3f2", "#d0a67a", 0.4]} />
      {/* Studio reflections for the paint and metal, generated locally (no HDR download). */}
      <Environment resolution={lite ? 64 : 128} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#fff3e2" position={[-6, 4, -8]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={0.9} color="#a9c6ef" position={[0, 8, 4]} rotation-x={Math.PI / 2} scale={[20, 20, 1]} />
        <Lightformer form="rect" intensity={0.5} color="#e7b98c" position={[6, -4, 2]} scale={[12, 3, 1]} />
      </Environment>

      <group ref={plane}>
        <Airliner />
      </group>

      <group ref={skyDome} visible={false}>
        <Sky distance={45000} sunPosition={SUN_SKY.clone().multiplyScalar(1000).toArray()} turbidity={2.6} rayleigh={2.6} mieCoefficient={0.004} mieDirectionalG={0.9} />
      </group>

      <group ref={orbit}>
        <EarthStage lite={lite} />
      </group>
      <group ref={skyGroup} visible={false}>
        <SkyStage lite={lite} />
      </group>
    </>
  );
}

/** A gentle key from just above and behind the camera, following it. */
function FillLight() {
  const light = useRef<THREE.DirectionalLight>(null);
  const { camera } = useThree();
  useFrame(() => {
    const l = light.current;
    if (!l) return;
    l.position.copy(camera.position).addScaledVector(camera.up, 6);
    l.target.position.copy(camera.position).addScaledVector(camera.getWorldDirection(new THREE.Vector3()), 20);
    l.target.updateMatrixWorld();
  });
  return <directionalLight ref={light} intensity={1.1} color="#dfe8f5" />;
}

/* ------------------------------------------------------------------------------------------ */
/* Act 1: Earth                                                                               */
/* ------------------------------------------------------------------------------------------ */

const noise = /* glsl */ `
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 6; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
`;

/** The sharp regional image (NASA Blue Marble NG via GIBS) covers this box, in degrees. */
const REGION = { lon: [30, 135], lat: [20, 65] } as const;
/** Top of the atmosphere shell (~100 km on this 1000-unit Earth). */
const ATMOSPHERE = R * 1.016;

/**
 * The Earth: the global Blue Marble, blended into a far sharper image of the route (Central Asia
 * to Mongolia), lit by the sun with a soft terminator, city lights on the night side and a sun glint
 * on open water. The atmosphere is integrated along each view ray, so it reads as a thin glowing limb
 * from orbit and as haze towards the horizon.
 */
function EarthStage({ lite }: { lite: boolean }) {
  const [globe, region, night] = useTexture([
    lite ? "/textures/earth-2048.jpg" : "/textures/earth-3600.jpg",
    "/textures/earth-asia-5120.webp",
    "/textures/earth-night-2048.webp",
  ]);
  for (const texture of [globe, region, night]) {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
  }
  const cloudMaterial = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({ uSun: { value: SUN_ORBIT.clone() }, uTime: { value: 0 } }), []);
  const earthUniforms = useMemo(
    () => ({
      uSun: uniforms.uSun,
      uGlobe: { value: globe },
      uRegion: { value: region },
      uNight: { value: night },
      uRegionBox: { value: new THREE.Vector4(REGION.lon[0], REGION.lon[1], REGION.lat[0], REGION.lat[1]) },
    }),
    [uniforms, globe, region, night],
  );
  const atmosphereUniforms = useMemo(() => ({ uSun: uniforms.uSun, uR: { value: R }, uRa: { value: ATMOSPHERE } }), [uniforms]);
  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <>
      <Stars radius={6000} depth={800} count={lite ? 2500 : 6000} factor={60} saturation={0} fade />
      <mesh>
        <sphereGeometry args={[R, lite ? 128 : 256, lite ? 96 : 192]} />
        <shaderMaterial
          uniforms={earthUniforms}
          vertexShader={/* glsl */ `
            varying vec2 vUv; varying vec3 vPos; varying vec3 vWorld;
            void main() {
              vUv = uv; vPos = position;
              vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz;
              gl_Position = projectionMatrix * viewMatrix * w;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform sampler2D uGlobe, uRegion, uNight; uniform vec3 uSun; uniform vec4 uRegionBox;
            varying vec2 vUv; varying vec3 vPos; varying vec3 vWorld;
            const float PI = 3.14159265;
            void main() {
              vec3 n = normalize(vPos);
              float lat = degrees(asin(n.y));
              float lon = degrees(atan(-n.z, n.x));
              vec3 day = texture2D(uGlobe, vUv).rgb;
              vec2 ruv = vec2((lon - uRegionBox.x) / (uRegionBox.y - uRegionBox.x), (lat - uRegionBox.z) / (uRegionBox.w - uRegionBox.z));
              vec2 edge = min(ruv, 1.0 - ruv);
              float inRegion = smoothstep(0.0, 0.04, min(edge.x, edge.y));
              if (inRegion > 0.0) day = mix(day, texture2D(uRegion, ruv).rgb, inRegion);

              float ndl = dot(n, uSun);
              float lit = smoothstep(-0.12, 0.35, ndl);
              // Open water: dark and blue in the Blue Marble.
              float water = smoothstep(0.02, -0.03, max(day.r, day.g) - day.b * 0.85) * smoothstep(0.22, 0.08, max(day.r, day.g));
              vec3 view = normalize(cameraPosition - vWorld);
              vec3 halfway = normalize(uSun + view);
              float glint = pow(max(dot(n, halfway), 0.0), 90.0) * water * lit * 2.2;
              float dusk = exp(-pow(ndl * 4.0, 2.0));
              vec3 sunColor = mix(vec3(1.0, 0.97, 0.92), vec3(1.0, 0.62, 0.35), dusk);
              vec3 color = day * sunColor * (lit * (0.25 + 0.95 * clamp(ndl + 0.1, 0.0, 1.0))) + glint * sunColor;
              // City lights on the night side (warm sodium), fading in through the terminator.
              vec3 lights = texture2D(uNight, vUv).rgb;
              float glow = smoothstep(0.18, 0.55, dot(lights, vec3(0.3, 0.5, 0.2)));
              color += vec3(1.0, 0.72, 0.38) * glow * (1.0 - smoothstep(-0.18, 0.05, ndl)) * 1.4;
              // A faint blue cast on the dark side so it never goes flat black.
              color += vec3(0.008, 0.014, 0.03) * (1.0 - lit);
              gl_FragColor = vec4(color, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `}
        />
      </mesh>
      {/* Weather: a drifting cloud shell, lit by the same sun. */}
      <mesh>
        <sphereGeometry args={[R * 1.006, lite ? 96 : 160, lite ? 64 : 120]} />
        <shaderMaterial
          ref={cloudMaterial}
          transparent
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            varying vec3 vPos; varying vec3 vNormal;
            void main() { vPos = position; vNormal = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
          `}
          fragmentShader={
            noise +
            /* glsl */ `
            uniform vec3 uSun; uniform float uTime; varying vec3 vPos; varying vec3 vNormal;
            void main() {
              vec3 p = normalize(vPos) * 4.2 + vec3(uTime * 0.004, 0.0, 0.0);
              float n = fbm(p + fbm(p * 1.7) * 0.6);
              float cover = smoothstep(0.58, 0.8, n);
              float ndl = dot(vNormal, uSun);
              float light = smoothstep(-0.1, 0.4, ndl);
              float dusk = exp(-pow(ndl * 4.0, 2.0));
              vec3 color = mix(vec3(0.03, 0.04, 0.07), mix(vec3(1.0, 0.98, 0.95), vec3(1.0, 0.7, 0.48), dusk), light);
              gl_FragColor = vec4(color, cover * 0.7);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `
          }
        />
      </mesh>
      {/* Atmosphere, integrated along the view ray: a thin bright limb, haze towards the horizon, warm at the terminator. */}
      <mesh>
        <sphereGeometry args={[ATMOSPHERE, 160, 120]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={atmosphereUniforms}
          vertexShader={/* glsl */ `
            varying vec3 vWorld;
            void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
          `}
          fragmentShader={/* glsl */ `
            uniform vec3 uSun; uniform float uR, uRa; varying vec3 vWorld;
            vec2 hit(vec3 o, vec3 d, float r) {
              float b = dot(o, d); float c = dot(o, o) - r * r; float h = b * b - c;
              if (h < 0.0) return vec2(1e9, -1e9);
              h = sqrt(h); return vec2(-b - h, -b + h);
            }
            void main() {
              vec3 o = cameraPosition; vec3 d = normalize(vWorld - o);
              vec2 a = hit(o, d, uRa);
              float t0 = max(a.x, 0.0); float t1 = a.y;
              vec2 g = hit(o, d, uR);
              float ground = 0.0;
              if (g.x > 0.0) { t1 = min(t1, g.x); ground = 1.0; }
              float len = max(t1 - t0, 0.0);
              float maxLen = 2.0 * sqrt(uRa * uRa - uR * uR);
              float depth = clamp(len / maxLen, 0.0, 1.0);
              vec3 mid = normalize(o + d * (t0 + t1) * 0.5);
              float ndl = dot(mid, uSun);
              float sunlit = smoothstep(-0.25, 0.2, ndl);
              float dusk = exp(-pow(ndl * 3.5, 2.0));
              float forward = pow(max(dot(d, uSun), 0.0), 6.0);
              vec3 rayleigh = vec3(0.22, 0.48, 1.0);
              vec3 color = mix(rayleigh, vec3(1.0, 0.55, 0.28), dusk * 0.75) * (1.0 + forward * 1.5);
              // Over the ground the haze stays light, so the surface keeps its contrast.
              float strength = pow(depth, 1.35) * mix(2.4, 0.9, ground) * sunlit;
              gl_FragColor = vec4(color * strength, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `}
        />
      </mesh>
    </>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Act 2: above the clouds                                                                    */
/* ------------------------------------------------------------------------------------------ */

/**
 * A cumulus puff sprite, drawn locally so nothing is fetched from a CDN: dozens of small soft lobes
 * (a cauliflower top, shaded slightly darker towards the base) inside a smooth falloff, so no sprite
 * ever shows a hard disc or a bright core.
 */
function useCloudSprite() {
  return useMemo(() => {
    if (typeof document === "undefined") return "";
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const random = seeded(11);
    for (let i = 0; i < 90; i++) {
      // Lobes cluster towards the centre and the upper half (the sunlit tops).
      const angle = random() * Math.PI * 2;
      const distance = Math.pow(random(), 0.7) * size * 0.3;
      const cx = size / 2 + Math.cos(angle) * distance;
      const cy = size / 2 + Math.sin(angle) * distance * 0.7 - size * 0.04;
      const radius = size * (0.05 + random() * 0.09);
      const shade = Math.round(236 + (1 - (cy / size)) * 19);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      g.addColorStop(0, `rgba(${shade},${shade},${Math.min(255, shade + 4)},0.16)`);
      g.addColorStop(1, `rgba(${shade},${shade},${shade},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    // Fade everything towards the sprite's edge.
    ctx.globalCompositeOperation = "destination-in";
    const mask = ctx.createRadialGradient(size / 2, size / 2, size * 0.18, size / 2, size / 2, size * 0.5);
    mask.addColorStop(0, "rgba(0,0,0,1)");
    mask.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, size, size);
    return canvas.toDataURL("image/png");
  }, []);
}

/** Deterministic pseudo-random, so the cloudscape is identical on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}


/**
 * A continuous cloud deck seen from above: layered noise for coverage, its
 * gradient as relief lit by the low sun, and distance haze matching the fog.
 * Coverage falls away beyond `clearFrom` (z), opening up the Gobi below.
 */
function CloudDeck({ y, scale, coverage, clearFrom, opacity, time }: { y: number; scale: number; coverage: number; clearFrom: number; opacity: number; time: { value: number } }) {
  const uniforms = useMemo(
    () => ({
      uTime: time,
      uScale: { value: scale },
      uCoverage: { value: coverage },
      uClearFrom: { value: clearFrom },
      uOpacity: { value: opacity },
      uSun: { value: SUN_SKY.clone() },
      uFog: { value: new THREE.Color("#e9d9c6") },
    }),
    [time, scale, coverage, clearFrom, opacity],
  );
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, -200]} renderOrder={-1}>
      <planeGeometry args={[9000, 9000, 1, 1]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          varying vec3 vWorld;
          void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
        `}
        fragmentShader={
          noise +
          /* glsl */ `
          uniform float uTime, uScale, uCoverage, uClearFrom, uOpacity; uniform vec3 uSun, uFog; varying vec3 vWorld;
          float field(vec2 p) {
            vec3 q = vec3(p * uScale, uTime * 0.012);
            return fbm(q + vec3(fbm(q * 0.6 + 3.1), fbm(q * 0.6 - 1.7), 0.0) * 0.9);
          }
          void main() {
            vec2 p = vWorld.xz + vec2(uTime * 2.0, 0.0);
            float n = field(p);
            float e = 1.5 / uScale * 0.02;
            vec2 grad = vec2(field(p + vec2(e, 0.0)) - n, field(p + vec2(0.0, e)) - n) / e;
            // Thins out beyond clearFrom (further along the flight, more negative z).
            float thin = smoothstep(uClearFrom, uClearFrom - 260.0, vWorld.z);
            float cover = smoothstep(uCoverage + thin * 0.22, uCoverage + 0.16 + thin * 0.22, n);
            vec3 normal = normalize(vec3(-grad.x * 0.012, 1.0, -grad.y * 0.012));
            float lit = clamp(dot(normal, normalize(vec3(uSun.x, max(uSun.y, 0.12), uSun.z))) * 0.9 + 0.35, 0.0, 1.3);
            float depth = smoothstep(0.0, 0.35, n - uCoverage);
            vec3 shade = mix(vec3(0.62, 0.66, 0.76), vec3(1.0, 0.96, 0.9), lit) * mix(0.82, 1.06, depth);
            // Warm rim where the low sun grazes the tops.
            shade += vec3(0.18, 0.09, 0.0) * pow(clamp(dot(normal.xz, normalize(uSun.xz)), 0.0, 1.0), 3.0) * 0.6;
            float dist = length(vWorld - cameraPosition);
            float haze = smoothstep(500.0, 3200.0, dist);
            vec3 color = mix(shade, uFog, haze);
            // Authored in display (sRGB) colour: convert to linear so the tone mapper and the
            // output encoding (with or without the post-processing pass) reproduce it faithfully.
            gl_FragColor = vec4(pow(color, vec3(2.2)), cover * uOpacity * (1.0 - haze * 0.25));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `
        }
      />
    </mesh>
  );
}

function SkyStage({ lite }: { lite: boolean }) {
  const sprite = useCloudSprite();
  const gobi = useTexture(lite ? "/textures/gobi-1024.jpg" : "/textures/gobi-2048.jpg");
  gobi.colorSpace = THREE.SRGBColorSpace;
  gobi.anisotropy = 8;

  const segments = lite ? 3 : 5;
  const time = useMemo(() => ({ value: 0 }), []);
  useFrame(({ clock }) => {
    time.value = clock.elapsedTime;
  });
  const puffs = useMemo(() => {
    const random = seeded(7);
    const list: { position: [number, number, number]; bounds: [number, number, number]; volume: number; seed: number; opacity: number }[] = [];
    const step = lite ? 170 : 120;
    // The sea of cloud: dense until z ≈ −420, where it breaks up over the Gobi.
    for (let z = 560; z > -420; z -= step) {
      for (let x = -560; x <= 560; x += step) {
        if (Math.abs(x) < 26 && z < 420 && z > -400 && random() < 0.6) continue; // keep the flight path mostly clear
        list.push({
          position: [x + (random() - 0.5) * step * 0.8, -3 - random() * 4, z + (random() - 0.5) * step * 0.8],
          bounds: [step * 0.45, 5 + random() * 4, step * 0.45],
          volume: step * 0.3,
          seed: Math.floor(random() * 1000),
          opacity: 0.95,
        });
      }
    }
    // A few broken wisps over the desert.
    for (let i = 0; i < (lite ? 6 : 12); i++) {
      list.push({
        position: [(random() - 0.5) * 900, -20 - random() * 60, -460 - random() * 200],
        bounds: [60, 6, 50],
        volume: 40,
        seed: Math.floor(random() * 1000),
        opacity: 0.6,
      });
    }
    // The cloud bank the aircraft descends into at the end of the chapter.
    for (let i = 0; i < (lite ? 5 : 9); i++) {
      list.push({
        position: [(random() - 0.5) * 140, -70 + random() * 50, -700 - random() * 70],
        bounds: [70, 30, 50],
        volume: 70,
        seed: Math.floor(random() * 1000),
        opacity: 1,
      });
    }
    return list;
  }, [lite]);

  return (
    <>
      {sprite && (
        <Clouds texture={sprite} limit={puffs.length * segments + 8} material={THREE.MeshBasicMaterial}>
          {puffs.map((puff, index) => (
            <Cloud
              key={index}
              seed={puff.seed}
              position={puff.position}
              bounds={puff.bounds}
              volume={puff.volume}
              segments={segments}
              opacity={puff.opacity}
              fade={18}
              growth={4}
              speed={0.08}
              color="#fffaf3"
            />
          ))}
        </Clouds>
      )}
      {/* The Gobi, from orbit: Khongoryn Els in Sentinel-2 true colour, far below the cloud deck. */}
      <CloudDeck y={-8} scale={0.0042} coverage={0.42} clearFrom={-300} opacity={0.98} time={time} />
      <CloudDeck y={-60} scale={0.0026} coverage={0.5} clearFrom={-520} opacity={0.75} time={time} />
      {/* Base ground in the desert's own tone, so the satellite scene has no visible edge in the haze. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -522, -650]}>
        <planeGeometry args={[30000, 30000]} />
        <meshLambertMaterial color="#8c6c4e" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0.35]} position={[0, -520, -650]}>
        <planeGeometry args={[4600, 3220]} />
        <meshLambertMaterial map={gobi} />
      </mesh>
    </>
  );
}
