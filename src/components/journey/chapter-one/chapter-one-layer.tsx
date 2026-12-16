"use client";

import { type MotionValue, motion, useMotionValueEvent, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useT } from "@/components/providers/preferences-provider";
import { ORBIT_END } from "./scene";

const ChapterOneCanvas = dynamic(() => import("./chapter-one-canvas"), { ssr: false });

/** Chapter one spans this share of the pinned section; the cloud break and the welcome follow. */
export const CHAPTER_ONE_END = 0.8;
/** Where (as section progress) the act change from orbit to sky happens. */
const ACT_CHANGE = ORBIT_END * CHAPTER_ONE_END;

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * True from the visitor's first interaction: a mouse move, touch, wheel, key or scroll
 * (scroll also covers a restored scroll position on back-navigation). Until then the
 * poster — a still of the same opening frame — stands in, so nothing looks different,
 * but three.js, ~600 KB of code and textures, and the shader compile never compete with
 * the first paint, the headline or the search form. Visitors who leave without
 * interacting never download them at all.
 */
function useDeferredStart() {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const start = () => setStarted(true);
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
    for (const type of events) window.addEventListener(type, start, { once: true, passive: true });
    return () => {
      for (const type of events) window.removeEventListener(type, start);
    };
  }, []);
  return started;
}

/**
 * Stills of the 3D scene's first frame (rendered from the scene itself), so the swap to
 * the live canvas is seamless. Portrait screens get the taller framing the scene uses there.
 * To refresh them after changing the opening shot, screenshot the canvas at the top of the page.
 */
function OrbitPoster() {
  // Full-bleed above the fold, so likely the LCP element: fetch it first (it's 22–46 KB).
  const common = { alt: "", sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, width: 1600, height: 1000, src: "/images/journey/orbit-wide.webp" });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, width: 780, height: 1560, src: "/images/journey/orbit-tall.webp" });
  return (
    <picture>
      <source media="(orientation: landscape)" srcSet={wide} />
      <source srcSet={tall} />
      <img {...rest} alt="" className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

/**
 * Phones (and touch screens held upright) get the flight as a video recorded from this same scene,
 * scrubbed by the scroll position; everything else renders it live in WebGL.
 */
const VIDEO_QUERY = "(max-width: 767px), (pointer: coarse) and (orientation: portrait)";
const FLIGHT_VIDEO = "/video/flight-portrait.mp4";

/**
 * Recording mode (`?flight-record`), used only by the script that records the phone video and the
 * posters: the full-quality scene starts at once and its progress is set by `window.__flightQ`.
 */
function isRecording() {
  return typeof window !== "undefined" && new URLSearchParams(window.location.search).has("flight-record");
}

function subscribeVideoQuery(onChange: () => void) {
  const query = window.matchMedia(VIDEO_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** "video" or "live" on the client; null while server rendering, so the first render agrees with it. */
function usePlaybackMode(recording: boolean) {
  return useSyncExternalStore(
    subscribeVideoQuery,
    () => (!recording && window.matchMedia(VIDEO_QUERY).matches ? "video" : "live"),
    () => null,
  );
}

/** The phone version: the recorded flight, its frame following the scroll. */
function FlightVideo({ getProgress, onReady }: { getProgress: () => number; onReady: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let raf = 0;
    let ready = false;
    const onLoaded = () => {
      ready = true;
      onReady();
    };
    video.addEventListener("loadeddata", onLoaded);
    if (video.readyState >= 2) onLoaded();
    // A muted play-and-pause lets mobile Safari decode frames for seeking.
    void video
      .play()
      .then(() => video.pause())
      .catch(() => undefined);
    const tick = () => {
      if (ready && video.duration && !video.seeking && document.visibilityState === "visible") {
        const target = getProgress() * (video.duration - 0.04);
        if (Math.abs(video.currentTime - target) > 1 / 60) video.currentTime = target;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadeddata", onLoaded);
    };
  }, [getProgress, onReady]);
  return <video ref={ref} src={FLIGHT_VIDEO} muted playsInline preload="auto" aria-hidden className="absolute inset-0 size-full object-cover" />;
}

interface ChapterOneLayerProps {
  progress: MotionValue<number>;
  /** Shown instead when WebGL is unavailable (the previous 2D chapter). */
  fallback: ReactNode;
  /** Ends the chapter: the frame after which chapter two fully covers this layer. */
  handOver: number;
}

/**
 * Chapter one: the 3D flight to Mongolia, plus its typography and the mist
 * that hides the change from orbit to cloud level.
 */
export function ChapterOneLayer({ progress, fallback, handOver }: ChapterOneLayerProps) {
  const t = useT();
  const [webgl] = useState(() => (typeof window === "undefined" ? true : hasWebGL()));
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [recording] = useState(isRecording);
  const mode = usePlaybackMode(recording);
  const started = useDeferredStart() || recording;
  const markReady = useCallback(() => setReady(true), []);

  useMotionValueEvent(progress, "change", (p) => {
    const next = p < handOver + 0.01;
    setActive((current) => (current === next ? current : next));
  });

  const getProgress = useCallback(
    () => (recording ? ((window as { __flightQ?: number }).__flightQ ?? 0) : Math.min(1, progress.get() / CHAPTER_ONE_END)),
    [progress, recording],
  );
  const mist = useTransform(progress, [ACT_CHANGE - 0.05, ACT_CHANGE - 0.01, ACT_CHANGE + 0.01, ACT_CHANGE + 0.05], [0, 1, 1, 0]);
  const route = useTransform(progress, [0.08, 0.12, 0.2, 0.24], [0, 1, 1, 0]);

  if (!webgl) return <>{fallback}</>;

  return (
    <div className="absolute inset-0">
      {/* Poster while three.js and the textures load: a still of the scene's opening frame. */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#1d3a5f_0%,#0b1522_45%,#03060b_100%)]">
        <OrbitPoster />
      </div>
      <div className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ opacity: ready ? 1 : 0 }}>
        {started && active && mode === "live" && <ChapterOneCanvas getProgress={getProgress} active={active} full={recording} onReady={markReady} />}
        {started && mode === "video" && <FlightVideo getProgress={getProgress} onReady={markReady} />}
      </div>

      {/* Legibility for the header and captions. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-[#03060b]/35 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#03060b]/45 to-transparent" />

      <motion.div style={{ opacity: route }} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[11%] flex justify-center">
        <p className="flex items-center gap-4 text-[0.6875rem] font-semibold tracking-[0.28em] text-sky-100 uppercase">
          <span>{t.journey.opening.origin}</span>
          <span className="h-px w-16 bg-linear-to-r from-sky-200/0 via-copper-300 to-copper-300" />
          <span className="text-copper-300">{t.journey.opening.destination}</span>
        </p>
      </motion.div>

      {/* Descending through high haze from orbit to cloud level. */}
      <motion.div
        style={{ opacity: mist }}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,#fbf4ea_0%,#e9dccb_45%,#b9c6d6_100%)]"
      />
    </div>
  );
}
