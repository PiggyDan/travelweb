"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { ChapterOneScene } from "./scene";

interface ChapterOneCanvasProps {
  /** Chapter-local progress, 0 → 1, read every frame. */
  getProgress: () => number;
  /** Render frames only while the chapter is on screen. */
  active: boolean;
  /** Full quality whatever the screen (used when recording the phone video). */
  full?: boolean;
  onReady?: () => void;
}

/**
 * WebGL stage for chapter one. Loaded with `next/dynamic` (client only), so
 * three.js never touches the server bundle or the first paint.
 * Phones get lighter textures, fewer clouds and a lower pixel ratio; desktops also get a light
 * cinematic finish (bloom on the sun glint and lights, a soft vignette, filmic tone mapping).
 *
 * Frames are drawn on demand (see `FrameDriver`), not 60 times a second: a
 * still page costs nothing, which keeps phones cool and the page responsive.
 */
export default function ChapterOneCanvas({ getProgress, active, full = false, onReady }: ChapterOneCanvasProps) {
  const [lite] = useState(() => !full && window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);

  return (
    <Canvas

      frameloop={active ? "demand" : "never"}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 38, near: 0.3, far: 60000, position: [0, 0, 20] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.setClearColor("#03060b");
      }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <ChapterOneScene getProgress={getProgress} lite={lite} />
        <ReadySignal onReady={onReady} />
      </Suspense>
      {!lite && (
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.15} intensity={0.5} radius={0.7} />
          <Vignette offset={0.28} darkness={0.5} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
      <FrameDriver getProgress={getProgress} ambientFps={lite ? 20 : 30} />
    </Canvas>
  );
}

/**
 * Requests a frame whenever the scroll position moves, at full rate. When the page is
 * still, it keeps the ambient motion (drifting clouds, the aircraft's gentle sway, its
 * beacon) going at a lower rate — and only once the visitor has interacted, so the page
 * is quiet while it loads.
 */
function FrameDriver({ getProgress, ambientFps }: { getProgress: () => number; ambientFps: number }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    let raf = 0;
    let lastProgress = Number.NaN;
    let lastFrame = 0;
    let engaged = false;
    const interval = 1000 / ambientFps;
    const engage = () => {
      engaged = true;
    };
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
    for (const type of events) window.addEventListener(type, engage, { once: true, passive: true });

    const tick = (now: number) => {
      const p = getProgress();
      if (p !== lastProgress) {
        lastProgress = p;
        lastFrame = now;
        invalidate();
      } else if (engaged && document.visibilityState === "visible" && now - lastFrame >= interval) {
        lastFrame = now;
        invalidate();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      for (const type of events) window.removeEventListener(type, engage);
    };
  }, [getProgress, ambientFps, invalidate]);

  return null;
}

/** Rendered once Suspense resolves (textures loaded), so the DOM can fade the canvas in. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  useState(() => {
    queueMicrotask(() => onReady?.());
    return null;
  });
  return null;
}
