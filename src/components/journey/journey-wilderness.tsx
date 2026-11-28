"use client";

import { type MotionValue, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { usePreferences, useT } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { format } from "@/i18n/format";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/common";

type StopKey = keyof Dictionary["journey"]["wild"]["destinations"];

export interface WildStop {
  key: StopKey;
  slug: string;
  image: ImageAsset;
  /** Approximate road distance from Ulaanbaatar. */
  km: number;
}

/** How each landscape arrives: every one has its own reveal. */
const REVEALS: { from: string; to: string }[] = [
  // Terelj: rises up from the road, as the city drops away behind.
  { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  // Orkhon: an iris opening on the waterfall.
  { from: "circle(0% at 50% 55%)", to: "circle(120% at 50% 55%)" },
  // Gobi: a wind-swept wipe from the east.
  { from: "inset(0% 0% 0% 100%)", to: "inset(0% 0% 0% 0%)" },
  // Khuvsgul: opens from the horizon line, like still water.
  { from: "inset(50% 0% 50% 0%)", to: "inset(0% 0% 0% 0%)" },
  // Altai: a ridge line of peaks rising into frame.
  {
    from: "polygon(0% 100%, 0% 100%, 16% 100%, 31% 100%, 47% 100%, 63% 100%, 80% 100%, 100% 100%, 100% 100%)",
    to: "polygon(0% 100%, 0% -40%, 16% -10%, 31% -60%, 47% -5%, 63% -70%, 80% -20%, 100% -50%, 100% 100%)",
  },
];

const INTRO = 0.12;

/**
 * Chapter four: the drive out of the city, one landscape after another. A
 * pinned stage on every screen size; reduced-motion visitors get the stops as
 * a plain sequence of frames.
 */
export function JourneyWilderness({ stops, cityImage }: { stops: WildStop[]; cityImage: ImageAsset }) {
  const t = useT();
  const w = t.journey.wild;
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 });

  if (reduceMotion) {
    return (
      <section ref={ref} data-chapter="wild" aria-labelledby="wild-title" className="bg-sky-950 text-white">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:px-12">
          <p className="eyebrow text-copper-300">{w.eyebrow}</p>
          <h2 id="wild-title" className="mt-5 font-display text-5xl font-light sm:text-7xl">
            {w.title}
          </h2>
          <p className="mt-6 max-w-xl text-sky-100">{w.body}</p>
        </div>
        {stops.map((stop) => (
          <div key={stop.slug} className="relative isolate flex min-h-[80svh] items-end">
            <Image src={stop.image.src} alt={stop.image.alt} fill sizes="100vw" className="-z-10 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-sky-950/90 to-transparent" />
            <StopCaption stop={stop} />
          </div>
        ))}
      </section>
    );
  }

  const segment = (1 - INTRO) / stops.length;

  return (
    <section ref={ref} data-chapter="wild" data-header-overlay="clear" aria-labelledby="wild-title" className="relative bg-sky-950 text-white" style={{ height: `${120 + stops.length * 110}svh` }}>
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        <CityFadeOut image={cityImage} progress={progress} />
        {stops.map((stop, index) => (
          <StopFrame key={stop.slug} stop={stop} index={index} start={INTRO + index * segment} segment={segment} progress={progress} />
        ))}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-sky-950/85 via-sky-950/5 to-sky-950/35" />

        <IntroTitle progress={progress} />
        {stops.map((stop, index) => (
          <StopText
            key={stop.slug}
            stop={stop}
            start={INTRO + index * segment}
            segment={segment}
            last={index === stops.length - 1}
            progress={progress}
          />
        ))}
        <Road stops={stops} segment={segment} progress={progress} />
      </div>
    </section>
  );
}

/** The city, draining of colour and slipping out of focus as the road leaves it. */
function CityFadeOut({ image, progress }: { image: ImageAsset; progress: MotionValue<number> }) {
  const filter = useTransform(progress, [0, INTRO], ["grayscale(0) blur(0px) brightness(0.9)", "grayscale(1) blur(6px) brightness(0.5)"]);
  const scale = useTransform(progress, [0, INTRO + 0.05], [1.05, 1.25]);
  return (
    <motion.div style={{ filter, scale }} className="absolute inset-0 -z-10 will-change-transform">
      <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
    </motion.div>
  );
}

function IntroTitle({ progress }: { progress: MotionValue<number> }) {
  const t = useT();
  const w = t.journey.wild;
  const opacity = useTransform(progress, [0, 0.02, INTRO * 0.8, INTRO + 0.02], [0.4, 1, 1, 0]);
  const y = useTransform(progress, [0, INTRO + 0.02], [40, -60]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex items-center">
      {/* The city photo is still in colour as the title arrives: darken behind the copy. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-sky-950/55 lg:bg-transparent lg:bg-linear-to-r lg:from-sky-950/80 lg:via-sky-950/45 lg:to-transparent"
      />
      <div className="relative mx-auto w-full max-w-[90rem] px-5 [text-shadow:0_2px_24px_rgba(11,21,34,0.55)] sm:px-8 lg:px-12">
        <p className="eyebrow text-copper-300">{w.eyebrow}</p>
        <h2 id="wild-title" className="mt-5 max-w-4xl font-display text-5xl leading-[0.98] font-light tracking-tight text-balance sm:text-7xl lg:text-8xl">
          {w.title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-sky-100 sm:text-lg">{w.body}</p>
      </div>
    </motion.div>
  );
}

interface FrameProps {
  stop: WildStop;
  start: number;
  segment: number;
  progress: MotionValue<number>;
}

function StopFrame({ stop, index, start, segment, progress }: FrameProps & { index: number }) {
  const reveal = REVEALS[index % REVEALS.length]!;
  const enter = [start - segment * 0.05, start + segment * 0.32];
  const clipPath = useTransform(progress, enter, [reveal.from, reveal.to]);
  const scale = useTransform(progress, [start - segment * 0.15, start + segment * 1.1], [1.18, 1.02]);
  const x = useTransform(progress, [start, start + segment], index % 2 ? ["2%", "-2%"] : ["-2%", "2%"]);
  return (
    <motion.div style={{ clipPath }} className="absolute inset-0 will-change-[clip-path]">
      <motion.div style={{ scale, x }} className="absolute inset-0 will-change-transform">
        <Image src={stop.image.src} alt={stop.image.alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

function StopText({ stop, start, segment, last, progress }: FrameProps & { last: boolean }) {
  const inStart = start + segment * 0.22;
  const inEnd = start + segment * 0.4;
  const outStart = start + segment * 0.82;
  const outEnd = start + segment * 0.98;
  const opacity = useTransform(progress, last ? [inStart, inEnd] : [inStart, inEnd, outStart, outEnd], last ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, last ? [inStart, inEnd] : [inStart, inEnd, outStart, outEnd], last ? [50, 0] : [50, 0, 0, -40]);
  const pointerEvents = useTransform(progress, (v) => (v > inStart && (last || v < outEnd) ? "auto" : "none"));
  return (
    <motion.div style={{ opacity, y, pointerEvents }} className="absolute inset-x-0 bottom-28 sm:bottom-32">
      <StopCaption stop={stop} />
    </motion.div>
  );
}

function StopCaption({ stop }: { stop: WildStop }) {
  const { t, intlLocale } = usePreferences();
  const w = t.journey.wild;
  const copy = w.destinations[stop.key];
  return (
    <div className="mx-auto w-full max-w-[90rem] px-5 pb-10 sm:px-8 lg:px-12">
      <p className="eyebrow text-copper-300">≈ {format(w.kmFromCity, { km: new Intl.NumberFormat(intlLocale).format(stop.km) })}</p>
      <h3 className="mt-4 font-display text-6xl leading-[0.92] font-light tracking-tight sm:text-8xl lg:text-[8.5rem]">{copy.name}</h3>
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-md text-lg leading-relaxed text-sky-50/90">{copy.line}</p>
        <LocaleLink
          href={routes.destination(stop.slug)}
          className="group inline-flex min-h-12 items-center gap-3 self-start rounded-full border border-white/50 px-6 text-[0.6875rem] font-semibold tracking-[0.18em] uppercase transition-colors hover:border-white hover:bg-white/10 sm:self-auto"
        >
          {format(w.explore, { name: copy.name })}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </LocaleLink>
      </div>
    </div>
  );
}

/** The road out of the city: a line that draws with the scroll, one marker per landscape. */
function Road({ stops, segment, progress }: { stops: WildStop[]; segment: number; progress: MotionValue<number> }) {
  const t = useT();
  const fill = useTransform(progress, [INTRO, 1 - segment * 0.4], [0, 1]);
  const opacity = useTransform(progress, [INTRO - 0.04, INTRO], [0, 1]);
  return (
    <motion.div style={{ opacity }} aria-hidden className="absolute inset-x-0 bottom-0">
      {/* Right padding on phones leaves room for the chat button. */}
      <div className="mx-auto max-w-[90rem] pr-24 pb-8 pl-5 sm:px-8 lg:px-12">
        <div className="relative h-px bg-white/25">
          <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-copper-300" />
          {stops.map((stop, index) => (
            <RoadMarker key={stop.slug} index={index} count={stops.length} label={t.journey.wild.destinations[stop.key].name} start={INTRO + index * segment + segment * 0.25} progress={progress} />
          ))}
        </div>
        <div className="mt-8 flex justify-between text-[0.625rem] font-semibold tracking-[0.24em] text-white/60 uppercase">
          <span>Ulaanbaatar</span>
          {/* Wider screens label every marker, the last one included. */}
          <span className="sm:hidden">{t.journey.wild.destinations[stops[stops.length - 1]!.key].name}</span>
        </div>
      </div>
    </motion.div>
  );
}

function RoadMarker({ index, count, label, start, progress }: { index: number; count: number; label: string; start: number; progress: MotionValue<number> }) {
  const active = useTransform(progress, [start - 0.01, start], [0, 1]);
  const scale = useTransform(active, [0, 1], [0.6, 1]);
  const left = `${((index + 1) / (count + 0.4)) * 100}%`;
  return (
    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left }}>
      <motion.span style={{ scale }} className="block size-2.5 rounded-full border border-copper-300 bg-sky-950">
        <motion.span style={{ opacity: active }} className="block size-full rounded-full bg-copper-300" />
      </motion.span>
      <motion.span style={{ opacity: active }} className={cn("absolute top-4 left-1/2 hidden -translate-x-1/2 text-[0.625rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase sm:block")}>
        {label}
      </motion.span>
    </div>
  );
}
