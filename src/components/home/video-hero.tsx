"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LocaleLink } from "@/components/shared/locale-link";
import { buttonClasses } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

/**
 * The owner's 10-second STEPPEUM promotional film, re-encoded for the web (audio removed,
 * faststart). The default "clean" clip is the first 7.0 s: the footage only. From 7.2 s the
 * original carries an AI-rendered end card whose logo is a redrawn, bevelled copy of the
 * official emblem — not the official artwork — so it is kept out of the hero.
 */
const CLIPS = {
  clean: {
    desktop: [
      { src: "/videos/hero/steppeum-hero-1280.webm", type: 'video/webm; codecs="vp9"' },
      { src: "/videos/hero/steppeum-hero-1280.mp4", type: 'video/mp4; codecs="avc1.640028"' },
    ],
    mobile: [
      { src: "/videos/hero/steppeum-hero-854.webm", type: 'video/webm; codecs="vp9"' },
      { src: "/videos/hero/steppeum-hero-854.mp4", type: 'video/mp4; codecs="avc1.4d401f"' },
    ],
  },
} as const;

export const HERO_POSTER = "/videos/hero/steppeum-hero-poster.jpg";

export interface VideoHeroCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  primary: string;
  secondary: string;
  pause: string;
  play: string;
  posterAlt: string;
}

type Source = { src: string; type: string };

/**
 * Cinematic 16:9 video hero. Edge to edge; the headline sits over the film from `lg` up and
 * below it on phones and tablets, so the film is never cropped into a sliver.
 *
 * Performance: the poster is the LCP image (next/image, priority, preloaded) and reserves the
 * box (aspect-ratio, so no layout shift). The film's sources are attached only after hydration
 * and only when motion is allowed and the visitor has not asked to save data, so it never
 * competes with the first paint. It fades in on its first decoded frame, pauses when scrolled
 * out of view, and falls back to the poster when autoplay is refused (iOS Low Power Mode).
 */
export function VideoHero({
  copy,
  first = true,
}: {
  copy: VideoHeroCopy;
  /** First on the page: leave room for the header on phones/tablets. False when a section (the campaign) sits above. */
  first?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  /** "idle" until the film can run; then the visitor gets a discreet pause/play control (WCAG 2.2.2). */
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const userPaused = useRef(false);

  const tryPlay = useCallback(() => {
    videoRef.current?.play().catch(() => setState("paused"));
  }, []);

  // Attach the film once the device is known (it is not in the server HTML, so it never competes
  // with the first paint). Save-Data: poster only. Reduced motion: load the first frame, offer "Play".
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (saveData) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;

    video.replaceChildren(
      ...CLIPS.clean[small ? "mobile" : "desktop"].map((item: Source) => {
        const source = document.createElement("source");
        source.src = item.src;
        source.type = item.type;
        return source;
      }),
    );
    userPaused.current = reduce;
    video.preload = reduce ? "metadata" : "auto";
    video.load();
    if (!reduce) tryPlay();

    // Pause while the hero is off screen; resume on return.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPaused.current && video.paused) tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [tryPlay]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      tryPlay();
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      data-header-overlay="clear"
      aria-labelledby="hero-title"
      className="relative isolate bg-sky-950 text-white"
    >
      {/* The film: true 16:9 under the header on phones/tablets; full-bleed overlay from lg, capped at the viewport height. */}
      <div className={cn("relative", first && "pt-14 lg:pt-0")}>
        <div className="relative aspect-video w-full overflow-hidden lg:max-h-svh lg:min-h-[36rem]">
          <Image
            src={HERO_POSTER}
            alt={copy.posterAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay={false}
            preload="none"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden
            tabIndex={-1}
            width={1280}
            height={720}
            onPlaying={() => {
              setVisible(true);
              setState("playing");
            }}
            onPause={() => setState("paused")}
            onLoadedMetadata={() => {
              if (userPaused.current) setState("paused");
            }}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none",
              visible ? "opacity-100" : "opacity-0",
            )}
          >
            {/* Sources are attached on the client (see the effect above). */}
          </video>

          {/* Scrims: header legibility at the top; on lg, a soft left wash behind the copy and a fade into the band below. */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sky-950/55 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-sky-950/80 via-sky-950/35 to-transparent lg:block" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-sky-950/90 to-transparent lg:h-40" />

          {state !== "idle" && (
            <button
              type="button"
              onClick={toggle}
              aria-label={state === "playing" ? copy.pause : copy.play}
              className="absolute right-4 bottom-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-sky-950/40 text-white/85 backdrop-blur-sm transition-colors hover:bg-sky-950/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:right-8 lg:bottom-8"
            >
              {state === "playing" ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4 translate-x-px" />}
            </button>
          )}
        </div>
      </div>

      {/* One copy block (one h1): below the film on phones and tablets, over it from lg. */}
      <div className="pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center">
        <div className="pointer-events-auto mx-auto w-full max-w-[90rem] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-14 lg:px-12 lg:pt-0 lg:pb-[6%]">
          <HeroCopy copy={copy} />
        </div>
      </div>
    </section>
  );
}

function HeroCopy({ copy }: { copy: VideoHeroCopy }) {
  return (
    <div className="max-w-xl motion-safe:animate-hero-rise">
      <p className="eyebrow text-copper-300">{copy.eyebrow}</p>
      <h1 id="hero-title" className="mt-4 font-display font-light text-balance lg:mt-5">
        <span className="block text-[2.5rem] leading-[1] tracking-[0.04em] uppercase sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
          {copy.title}
        </span>
        <span className="mt-3 block text-2xl leading-tight text-copper-200 italic sm:text-3xl lg:mt-4 lg:text-[2.25rem]">
          {copy.subtitle}
        </span>
      </h1>
      <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-sky-100/90 sm:text-base lg:mt-6 lg:text-[1.0625rem]">
        {copy.body}
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-9">
        <LocaleLink href={routes.tours} className={buttonClasses("light", "lg", "gap-2")}>
          {copy.primary}
          <ArrowRight aria-hidden className="size-4" />
        </LocaleLink>
        <LocaleLink href={routes.buildTrip} className={buttonClasses("outline-light", "lg")}>
          {copy.secondary}
        </LocaleLink>
      </div>
    </div>
  );
}
