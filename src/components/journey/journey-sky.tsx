"use client";

import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Trophy } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BookingSearch } from "@/components/booking/booking-search";
import { useT } from "@/components/providers/preferences-provider";
import type { ImageAsset, SelectOption } from "@/types/common";
import { DESTINATION, GlobeRenderer, type GlobeDots, type GlobeFrame } from "./globe-renderer";
import { ChapterOneLayer } from "./chapter-one/chapter-one-layer";
import { SKY_END, TOUCHDOWN } from "./chapter-one/scene";
import { Plane } from "./plane";

interface JourneySkyProps {
  /** Cloudscape seen from above, for the cruise. */
  sky: ImageAsset;
  /** Behind "Welcome to Mongolia". */
  welcome: ImageAsset;
  destinations: SelectOption[];
  experiences: SelectOption[];
  /** Learn & Win badge above the headline, only while entries are open. */
  campaign?: CampaignBadge | null;
}

export interface CampaignBadge {
  href: string;
  label: string;
  /** Shorter label for phones. */
  shortLabel: string;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

/**
 * Chapter one (the 3D flight and landing) now ends at CH1 of the pinned
 * section. Chapter two's timings were authored against a section where it
 * started at 0.70; `ch2()` maps them so chapter two keeps exactly the same
 * scroll distance (the section grew from 720 to 1120 svh).
 */
const CH1 = 0.806;
/** Chapter-one moments, as section progress: start of the landing act, touchdown, and the closing message. */
const CH1_LANDING = SKY_END * CH1;
const CH1_TOUCHDOWN = (SKY_END + (1 - SKY_END) * TOUCHDOWN) * CH1;
const CH1_MESSAGE = [CH1 * 0.925, CH1 * 0.99] as const;
const ch2 = (old: number) => CH1 + (old - 0.7) * ((1 - CH1) / 0.3);

/** Scroll timeline, as shares of the pinned section. */
const T = {
  copyOut: [0.03, 0.1],
  rotate: [0.03, 0.34],
  arcs: [0.08, 0.34],
  glow: [0.26, 0.4],
  zoom: [0.34, 0.5],
  globeOut: [0.45, 0.52],
  skyIn: [0.43, 0.52],
  cloudBreak: [ch2(0.69), ch2(0.73)],
  welcome: [ch2(0.72), ch2(0.8)],
} as const;

/**
 * Opening of the home journey, pinned while it plays:
 * the world at night → flight paths converge on Ulaanbaatar → the camera dives
 * into Mongolia → flying over the clouds → the 3D landing → through the cloud deck →
 * "Welcome to Mongolia" at the Government Palace. Reduced-motion visitors get the opening and the
 * welcome as two still frames.
 */
export function JourneySky({ sky, welcome, destinations, experiences, campaign }: JourneySkyProps) {
  const t = useT();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  if (reduceMotion) {
    return (
      <section ref={ref} data-chapter="world" className="relative bg-sky-950 text-white">
        <div className="relative isolate flex min-h-svh items-center overflow-hidden">
          <Stars />
          <GlobeCanvas progress={null} />
          <OpeningCopy destinations={destinations} experiences={experiences} campaign={campaign} />
        </div>
        <div data-chapter="arrival" className="relative isolate flex min-h-[80svh] items-end overflow-hidden">
          <Image src={welcome.src} alt={welcome.alt} fill sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-sky-950 via-sky-950/30 to-transparent" />
          <WelcomeTitle />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      data-header-overlay="clear"
      aria-label={t.journey.opening.title}
      className="relative h-[960svh] bg-sky-950 text-white sm:h-[1120svh]"
    >
      {/* Chapter markers for the progress rail. */}
      <span data-chapter="world" aria-hidden className="absolute top-0 h-px w-px" />
      <span data-chapter="flight" aria-hidden className="absolute top-[24%] h-px w-px" />
      <span data-chapter="arrival" aria-hidden className="absolute top-[50%] h-px w-px" />

      <div className="sticky top-0 isolate h-svh overflow-hidden">
        <ChapterOneLayer
          progress={progress}
          handOver={T.cloudBreak[1]}
          fallback={
            <>
              <NightLayer progress={progress} />
              <SkyLayer sky={sky} progress={progress} />
            </>
          }
        />
        <ChapterOneCaptions progress={progress} />
        <LandedMessage progress={progress} />
        <CloudBreak progress={progress} />
        <WelcomeLayer welcome={welcome} progress={progress} />
        <FlightStatus progress={progress} />
        <OpeningLayer progress={progress} destinations={destinations} experiences={experiences} campaign={campaign} />
        <ScrollCue progress={progress} label={t.journey.opening.scroll} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Night & globe                                                                              */
/* ------------------------------------------------------------------------------------------ */

function NightLayer({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [...T.globeOut], [1, 0]);
  const t = useT();
  const labelOpacity = useTransform(progress, [0.14, 0.2, 0.36, 0.42], [0, 1, 1, 0]);
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <Stars />
      <GlobeCanvas progress={progress} />
      <motion.div
        style={{ opacity: labelOpacity }}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[12%] flex justify-center"
      >
        <p className="flex items-center gap-4 text-[0.6875rem] font-semibold tracking-[0.28em] text-sky-200 uppercase">
          <span>{t.journey.opening.origin}</span>
          <span className="h-px w-16 bg-linear-to-r from-sky-200/0 via-copper-300 to-copper-300" />
          <span className="text-copper-300">{t.journey.opening.destination}</span>
        </p>
      </motion.div>
    </motion.div>
  );
}

function Stars() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,#182b41_0%,#0b1522_60%,#070e17_100%)]"
    >
      <div className="journey-stars absolute inset-0 opacity-70" />
    </div>
  );
}

/** Canvas globe. With `progress` null it draws one still frame, centred on Mongolia. */
function GlobeCanvas({ progress }: { progress: MotionValue<number> | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<GlobeRenderer | null>(null);
  const frameRef = useRef(0);
  const idleRef = useRef(0);
  const [ready, setReady] = useState(false);

  const layoutRef = useRef<"wide" | "narrow">("wide");
  const frameFor = (p: number, idle: number): GlobeFrame => {
    const r = ease(range(p, ...T.rotate));
    const z = range(p, ...T.zoom);
    // Beside the headline at first (above it on phones), then centre stage.
    const away = 1 - ease(range(p, T.copyOut[0], T.rotate[0] + 0.12));
    return {
      offsetX: layoutRef.current === "wide" ? 0.2 * away : 0,
      offsetY: layoutRef.current === "narrow" ? -0.2 * away : 0,
      lon: 18 + idle + (DESTINATION[0] - 18 - idle) * r,
      lat: 18 + (DESTINATION[1] - 6 - 18) * r + 6 * z,
      zoom: 1 + 6.5 * z * z,
      arcs: ease(range(p, ...T.arcs)),
      glow: range(p, ...T.glow),
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const lite = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    const setLayout = () => {
      layoutRef.current = window.innerWidth >= 1024 ? "wide" : "narrow";
    };
    setLayout();

    void fetch("/geo/globe-dots.json")
      .then((response) => response.json() as Promise<GlobeDots>)
      .then((dots) => {
        if (cancelled) return;
        const renderer = new GlobeRenderer(canvas, dots, { lite });
        rendererRef.current = renderer;
        renderer.resize();
        renderer.draw(progress ? frameFor(progress.get(), 0) : { lon: DESTINATION[0], lat: 38, zoom: 1, arcs: 1, glow: 1 });
        setReady(true);
      })
      .catch(() => undefined);

    const onResize = () => {
      setLayout();
      const renderer = rendererRef.current;
      if (!renderer) return;
      renderer.resize();
      renderer.draw(progress ? frameFor(progress.get(), idleRef.current) : { lon: DESTINATION[0], lat: 38, zoom: 1, arcs: 1, glow: 1 });
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once; frames are driven below
  }, []);

  // A slow drift while the visitor is still at the top, so the world feels alive.
  useEffect(() => {
    if (!progress || !ready) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = progress.get();
      if (p < T.rotate[0] && document.visibilityState === "visible") {
        idleRef.current = (idleRef.current + (now - last) * 0.0016) % 360;
        rendererRef.current?.draw(frameFor(p, idleRef.current));
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, ready]);

  useEffect(() => {
    if (!progress) return;
    return progress.on("change", (p) => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = 0;
        rendererRef.current?.draw(frameFor(p, idleRef.current));
      });
    });
  }, [progress]);

  return (
    <>
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(95,127,163,0.28)_0%,rgba(95,127,163,0.08)_45%,transparent_70%)]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 h-full w-full transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Opening copy                                                                               */
/* ------------------------------------------------------------------------------------------ */

function OpeningLayer({
  progress,
  destinations,
  experiences,
  campaign,
}: {
  progress: MotionValue<number>;
  destinations: SelectOption[];
  experiences: SelectOption[];
  campaign?: CampaignBadge | null;
}) {
  const opacity = useTransform(progress, [...T.copyOut], [1, 0]);
  const y = useTransform(progress, [...T.copyOut], [0, -80]);
  const pointerEvents = useTransform(progress, (v) => (v < T.copyOut[0] + 0.02 ? "auto" : "none"));
  return (
    <motion.div style={{ opacity, y, pointerEvents }} className="absolute inset-0 flex items-end sm:items-center">
      {/* Keeps the headline and search legible over the bright planet and the aircraft. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#03060b]/85 via-[#03060b]/45 to-transparent lg:bg-linear-to-r lg:from-[#03060b]/70 lg:via-[#03060b]/30 lg:to-transparent"
      />
      <OpeningCopy destinations={destinations} experiences={experiences} campaign={campaign} />
    </motion.div>
  );
}

const rise = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/**
 * The headline is the page's LCP element: it is painted from the first frame (no
 * fade from zero opacity) and only rises and sharpens, so the browser counts it at once.
 */
const riseHeadline = {
  hidden: { opacity: 1, y: 28, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const } },
};

function OpeningCopy({
  destinations,
  experiences,
  campaign,
}: {
  destinations: SelectOption[];
  experiences: SelectOption[];
  campaign?: CampaignBadge | null;
}) {
  const t = useT();
  const o = t.journey.opening;
  return (
    <div className="relative mx-auto w-full max-w-[90rem] px-5 pt-28 pb-24 sm:px-8 sm:pb-0 lg:px-12">
      <div className="max-w-4xl">
        {campaign && (
          <motion.a
            href={campaign.href}
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-copper-300/60 bg-[#03060b]/55 px-4 py-2 text-sm font-medium text-copper-300 backdrop-blur-sm transition-colors hover:border-copper-300 hover:text-white"
          >
            <Trophy aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
            <span className="truncate sm:hidden">{campaign.shortLabel}</span>
            <span className="hidden truncate sm:inline">{campaign.label}</span>
            <span aria-hidden>→</span>
          </motion.a>
        )}
        {/* Hidden on phones, where it would repeat the logo directly above it. */}
        <motion.p variants={rise} initial="hidden" animate="visible" custom={0.2} className="eyebrow mb-5 hidden text-copper-300 sm:block">
          {o.eyebrow}
        </motion.p>
        <motion.h1
          variants={riseHeadline}
          initial="hidden"
          animate="visible"
          className="font-display text-[2.6rem] leading-[0.98] font-light tracking-tight text-balance sm:text-7xl lg:text-[5.75rem]"
        >
          {o.title}
        </motion.h1>
        <motion.p
          variants={rise}
          initial="hidden"
          animate="visible"
          custom={0.6}
          className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-sky-100/90 sm:mt-7 sm:text-lg"
        >
          {o.body}
        </motion.p>
      </div>
      <motion.div variants={rise} initial="hidden" animate="visible" custom={0.85} className="mt-7 max-w-4xl sm:mt-10">
        <BookingSearch destinations={destinations} experiences={experiences} />
      </motion.div>
    </div>
  );
}

function ScrollCue({ progress, label }: { progress: MotionValue<number>; label: string }) {
  const opacity = useTransform(progress, [0, 0.025], [1, 0]);
  return (
    <motion.div
      style={{ opacity }}
      aria-hidden
      className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.625rem] font-semibold tracking-[0.3em] text-white/70 uppercase lg:flex"
    >
      {label}
      <span className="relative block h-10 w-px overflow-hidden bg-white/20">
        <span className="absolute inset-0 animate-scroll-cue bg-white" />
      </span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Flight & descent                                                                           */
/* ------------------------------------------------------------------------------------------ */

/**
 * Cruise: a top-down chase camera over the clouds. Everything here hands over
 * to the landing behind the cloud break at ~0.72.
 */
function SkyLayer({ sky, progress }: { sky: ImageAsset; progress: MotionValue<number> }) {
  const t = useT();
  const opacity = useTransform(progress, [T.skyIn[0], T.skyIn[1], T.cloudBreak[1] - 0.01, T.cloudBreak[1]], [0, 1, 1, 0]);
  const photoY = useTransform(progress, [0.44, 0.73], ["0%", "-9%"]);
  const photoScale = useTransform(progress, [0.44, 0.73], [1.5, 1.28]);
  const cloudsX = useTransform(progress, [0.44, 0.73], ["4%", "-4%"]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y: photoY, scale: photoScale, x: cloudsX }} className="absolute inset-x-[-12%] top-0 h-[200%] origin-top will-change-transform">
        <Image src={sky.src} alt="" fill sizes="120vw" className="object-cover object-center" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-sky-900/60 via-sky-800/20 to-sky-900/40" />
      {/* Keeps the header, flight status and captions legible over bright cloud. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-sky-950/70 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-sky-950/60 to-transparent" />
      <PassingClouds progress={progress} />
      <PlaneCruise progress={progress} />
      <FlightLines progress={progress} lines={t.journey.flight.lines} />
    </motion.div>
  );
}

/** Soft cloud banks streaming past the camera, in two depths. */
function PassingClouds({ progress }: { progress: MotionValue<number> }) {
  const nearX = useTransform(progress, [0.46, 0.74], ["40%", "-140%"]);
  const nearY = useTransform(progress, [0.46, 0.74], ["-10%", "30%"]);
  const farX = useTransform(progress, [0.46, 0.74], ["70%", "-60%"]);
  const opacity = useTransform(progress, [0.46, 0.52], [0, 1]);
  return (
    <motion.div style={{ opacity }} aria-hidden className="pointer-events-none absolute inset-0">
      <motion.div style={{ x: farX }} className="absolute top-[8%] left-0 h-[40%] w-[90%] rounded-full bg-white/35 blur-3xl" />
      <motion.div style={{ x: nearX, y: nearY }} className="absolute top-[30%] left-[20%] h-[55%] w-[70%] rounded-full bg-white/70 blur-[70px]" />
    </motion.div>
  );
}

function PlaneCruise({ progress }: { progress: MotionValue<number> }) {
  // Enters from the lower left, settles, then banks down into the cloud deck.
  const x = useTransform(progress, [0.48, 0.58, 0.7, 0.74], ["-55vw", "-6vw", "2vw", "8vw"]);
  const y = useTransform(progress, [0.48, 0.58, 0.7, 0.74], ["40vh", "0vh", "-2vh", "10vh"]);
  const scale = useTransform(progress, [0.48, 0.7, 0.74], [1.1, 0.95, 0.75]);
  const rotate = useTransform(progress, [0.48, 0.6, 0.74], [58, 62, 72]);
  const opacity = useTransform(progress, [0.47, 0.5], [0, 1]);
  // The shadow on the cloud deck closes in as the aircraft starts its descent.
  const shadowX = useTransform(progress, [0.5, 0.74], [70, 34]);
  const shadowY = useTransform(progress, [0.5, 0.74], [80, 40]);

  return (
    <motion.div
      style={{ x, y, scale, opacity }}
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 size-[min(52vw,22rem)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.div style={{ x: shadowX, y: shadowY, rotate }} className="absolute inset-0 opacity-20 blur-[6px]">
        <Plane className="size-full brightness-0" />
      </motion.div>
      <motion.div style={{ rotate }} className="absolute inset-0">
        <div className="absolute top-[52%] left-[29%] h-[120%] w-[1.5px] origin-top bg-linear-to-b from-white/70 to-white/0" />
        <div className="absolute top-[52%] left-[70%] h-[120%] w-[1.5px] origin-top bg-linear-to-b from-white/70 to-white/0" />
        <Plane className="relative size-full drop-shadow-[0_12px_24px_rgba(11,21,34,0.35)]" />
      </motion.div>
    </motion.div>
  );
}

/** The close of chapter one: the aircraft has stopped on runway 29; the camera cranes up. */
function LandedMessage({ progress }: { progress: MotionValue<number> }) {
  const t = useT();
  const l = t.journey.landed;
  const [a, b] = CH1_MESSAGE;
  const opacity = useTransform(progress, [a, a + 0.012, b - 0.012, b], [0, 1, 1, 0]);
  const y = useTransform(progress, [a, b], [24, -12]);
  const second = useTransform(progress, [a + 0.01, a + 0.022, b - 0.012, b], [0, 1, 1, 0]);
  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-x-0 bottom-0">
      <div className="mx-auto w-full max-w-[90rem] px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <p className="eyebrow text-copper-300 [text-shadow:0_1px_12px_rgba(3,6,11,0.6)]">{l.eyebrow}</p>
        <p className="mt-4 font-display text-5xl leading-[0.95] font-light tracking-tight text-white [text-shadow:0_2px_30px_rgba(3,6,11,0.5)] sm:text-7xl lg:text-8xl">
          {l.title}
        </p>
        <motion.p style={{ opacity: second }} className="mt-4 font-display text-2xl font-light text-sky-50 italic [text-shadow:0_2px_20px_rgba(3,6,11,0.6)] sm:text-3xl">
          {l.subtitle}
        </motion.p>
      </div>
    </motion.div>
  );
}

/** Flight captions for the 3D chapter: above the clouds, over the Gobi, and the start of the descent. */
function ChapterOneCaptions({ progress }: { progress: MotionValue<number> }) {
  const t = useT();
  return <FlightLines progress={progress} lines={t.journey.flight.lines} starts={[0.266, 0.435, 0.5]} />;
}

function FlightLines({ progress, lines, starts = [0.51, 0.575, 0.64] }: { progress: MotionValue<number>; lines: string[]; starts?: number[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[14%] flex justify-center px-6 sm:bottom-[16%]">
      {lines.map((line, index) => (
        <FlightLine key={line} progress={progress} start={starts[index] ?? 0.51} text={line} />
      ))}
    </div>
  );
}

function FlightLine({ progress, start, text }: { progress: MotionValue<number>; start: number; text: string }) {
  const r = [start, start + 0.015, start + 0.05, start + 0.065];
  const opacity = useTransform(progress, r, [0, 1, 1, 0]);
  const y = useTransform(progress, r, [24, 0, 0, -24]);
  const filter = useTransform(progress, r, ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return (
    <motion.p
      style={{ opacity, y, filter }}
      className="absolute inset-x-6 mx-auto max-w-3xl text-center font-display text-3xl leading-tight font-light text-balance text-white [text-shadow:0_2px_24px_rgba(11,21,34,0.75),0_0_2px_rgba(11,21,34,0.4)] sm:text-5xl"
    >
      {text}
    </motion.p>
  );
}

/** A white-out as the aircraft drops through the cloud deck; it hides the change of camera. */
function CloudBreak({ progress }: { progress: MotionValue<number> }) {
  const [a, b] = T.cloudBreak;
  const opacity = useTransform(progress, [a, (a + b) / 2, b, b + 0.03], [0, 0.97, 0.97, 0]);
  return (
    <motion.div style={{ opacity }} aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,#ffffff_0%,#eef2f7_55%,#cfd8e3_100%)]" />
  );
}

function FlightStatus({ progress }: { progress: MotionValue<number> }) {
  const t = useT();
  const f = t.journey.flight;
  const opacity = useTransform(progress, [0.25, 0.28, CH1_MESSAGE[0] - 0.01, CH1_MESSAGE[0]], [0, 1, 1, 0]);
  const bar = useTransform(progress, [0.25, CH1_TOUCHDOWN], [0.05, 1]);
  const [phase, setPhase] = useState(0);
  useMotionValueEvent(progress, "change", (v) => {
    const next = v < CH1_LANDING ? 0 : v < CH1_TOUCHDOWN ? 1 : 2;
    setPhase((current) => (current === next ? current : next));
  });
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute top-24 left-5 w-56 [text-shadow:0_1px_10px_rgba(3,6,11,0.7)] sm:top-28 sm:left-8 lg:left-12"
    >
      <p className="eyebrow text-copper-300">{f.eyebrow}</p>
      <div className="mt-4 flex items-center justify-between text-[0.6875rem] font-semibold tracking-[0.2em] text-white/90 uppercase">
        <span>{[f.altitude, f.descending, f.landing][phase]}</span>
        <span>UBN</span>
      </div>
      <div className="mt-2 h-px w-full bg-white/25">
        <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-copper-300" />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Welcome                                                                                    */
/* ------------------------------------------------------------------------------------------ */

function WelcomeLayer({ welcome, progress }: { welcome: ImageAsset; progress: MotionValue<number> }) {
  const photoOpacity = useTransform(progress, [T.welcome[0], T.welcome[0] + 0.04], [0, 1]);
  const photoScale = useTransform(progress, [T.welcome[0], 1], [1.12, 1]);
  const opacity = useTransform(progress, [T.welcome[0] + 0.02, T.welcome[1]], [0, 1]);
  const y = useTransform(progress, [T.welcome[0] + 0.02, 1], [60, 0]);
  return (
    <>
      <motion.div style={{ opacity: photoOpacity }} className="absolute inset-0 overflow-hidden">
        <motion.div style={{ scale: photoScale }} className="absolute inset-0 will-change-transform">
          <Image src={welcome.src} alt={welcome.alt} fill sizes="100vw" className="object-cover object-[50%_40%]" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-sky-950 via-sky-950/45 to-sky-950/30" />
      </motion.div>
      <motion.div style={{ opacity, y }} className="absolute inset-0 flex items-end">
        <WelcomeTitle />
      </motion.div>
    </>
  );
}

function WelcomeTitle() {
  const t = useT();
  const a = t.journey.arrival;
  return (
    <div className="mx-auto w-full max-w-[90rem] px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
      <p className="eyebrow text-copper-300">{a.eyebrow}</p>
      <h2 className="mt-5 font-display text-6xl leading-[0.95] font-light tracking-tight sm:text-8xl lg:text-[9rem]">
        {a.title}
      </h2>
    </div>
  );
}
