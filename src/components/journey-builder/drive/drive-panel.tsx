"use client";

import { LocateFixed, Move, Pause, Play, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type RefObject } from "react";
import { useTx } from "@/components/providers/preferences-provider";
import { format } from "@/i18n/format";
import { PICKUP } from "@/data/rental-pickup";
import type { Drive } from "@/lib/journey/drive";
import { cn } from "@/lib/utils";
import type { JourneyPlace, Stop } from "@/types/journey";
import type { CameraMode, DriveStatus, Speed } from "./drive-controller";

const SPEEDS: Speed[] = [1, 2, 4];
const km = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

interface Props {
  drive: Drive;
  status: DriveStatus;
  stops: Stop[];
  places: Map<string, JourneyPlace>;
  name: (slug: string) => string;
  nights: (n: number) => string;
  /** Called with the kilometres driven on every frame, without a React render. */
  progressRef: RefObject<((km: number) => void) | null>;
  notice: string | null;
  /** The map credits need another line. */
  longCredits: boolean;
  onPlay: () => void;
  onPause: () => void;
  onReplay: () => void;
  onSpeed: (speed: Speed) => void;
  onCamera: (camera: CameraMode) => void;
  onSeek: (km: number) => void;
}

export function DrivePanel({ drive, status, stops, places, name, nights, progressRef, notice, longCredits, onPlay, onPause, onReplay, onSpeed, onCamera, onSeek }: Props) {
  const tx = useTx();
  const slider = useRef<HTMLInputElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  /** Whether to carry on playing when the slider is let go. */
  const resume = useRef(false);
  const leg = drive.legs[Math.min(status.leg, drive.legs.length - 1)];
  const { started, arrived, finished, playing } = status;
  const total = drive.totalKm;
  const kmText = tx("{done} of {total} km");

  useEffect(() => {
    const show = (value: number) => {
      const text = format(kmText, { done: km.format(value), total: km.format(total) });
      if (counter.current && counter.current.textContent !== text) counter.current.textContent = text;
      const input = slider.current;
      if (!input) return;
      input.value = String(value);
      input.style.setProperty("--jb-progress", String(total ? value / total : 0));
      if (input.getAttribute("aria-valuetext") !== text) input.setAttribute("aria-valuetext", text);
    };
    progressRef.current = show;
    return () => {
      progressRef.current = null;
    };
  }, [progressRef, total, kmText]);

  // A native range steps by 1 km, too fine for the keyboard on a long journey.
  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    const step = { ArrowRight: 0.01, ArrowUp: 0.01, ArrowLeft: -0.01, ArrowDown: -0.01, PageUp: 0.1, PageDown: -0.1 }[e.key];
    if (!step) return;
    e.preventDefault();
    onSeek(Number(e.currentTarget.value) + step * total);
  }

  const pickup = drive.legs[0].index < 0 ? drive.legs[0] : null;
  const atStop = started && (arrived || finished);
  const stopNo = leg.index + (atStop ? 2 : 1);
  const heading = finished
    ? tx("Journey complete")
    : !started
      ? tx(pickup ? "Collect your vehicle and set off" : "Watch your journey")
      : arrived
        ? format(tx("Arrived at {place}"), { place: name(leg.toSlug) })
        : format(tx("Next stop: {place}"), { place: name(leg.toSlug) });

  const button = "grid size-11 shrink-0 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-300";
  const segment = (on: boolean) => cn("grid h-9 min-w-9 place-items-center rounded-full px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-copper-300",
    on ? "bg-copper-300 text-sky-950" : "text-felt-100/80 hover:text-white");

  return (
    // Clear of the map credits (up to three lines on a phone) and, below lg, the site's chat button.
    <div className={cn("pointer-events-none absolute inset-x-3 flex flex-col items-center gap-2 lg:bottom-16", longCredits ? "bottom-[6.75rem]" : "bottom-[5.25rem] min-[1440px]:bottom-9")}>
      {notice && <p role="status" className="rounded-full bg-sky-950/85 px-4 py-2 text-xs text-felt-100">{notice}</p>}
      {atStop && <StopCard key={stopNo} place={places.get(leg.toSlug)} title={name(leg.toSlug)} stop={stopNo} total={stops.length} stay={stops[stopNo - 1]?.nights} nights={nights} />}
      <section aria-label={tx("Journey playback")} className="pointer-events-auto w-full max-w-xl rounded-2xl bg-sky-950/85 px-4 pb-3 pt-3 text-felt-100 shadow-xl ring-1 ring-white/10 backdrop-blur-md">
        <div className="flex items-baseline justify-between gap-3">
          <p className="min-w-0 truncate font-display text-base leading-tight" aria-live="polite">{heading}</p>
          <span ref={counter} className="shrink-0 text-xs tabular-nums text-felt-100/75">
            {format(kmText, { done: "0", total: km.format(total) })}
          </span>
        </div>
        <div className="relative mt-1.5">
          <input
            ref={slider}
            type="range"
            min={0}
            max={total}
            step="any"
            defaultValue={0}
            aria-label={tx("Journey progress")}
            className="jb-drive-slider block w-full"
            onPointerDown={() => {
              resume.current = playing;
              if (playing) onPause();
            }}
            onPointerUp={() => {
              if (resume.current) onPlay();
              resume.current = false;
            }}
            onPointerCancel={() => (resume.current = false)}
            onChange={(e) => onSeek(Number(e.currentTarget.value))}
            onKeyDown={onKey}
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-2 top-1/2">
            {/* On a very long journey the marks would merge into a solid bar. */}
            {drive.legs.length <= 40 && [0, ...drive.legs.map((l) => (l.startKm + l.km) / total)].map((f, i) => (
              <span key={i} className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-felt-50 ring-1 ring-sky-950" style={{ left: `${f * 100}%` }} />
            ))}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 sm:gap-2">
          <button type="button" onClick={playing ? onPause : onPlay} aria-label={playing ? tx("Pause") : tx("Play")} className={cn(button, "bg-copper-300 text-sky-950 hover:bg-copper-400")}>
            {playing ? <Pause className="size-5" fill="currentColor" strokeWidth={0} aria-hidden="true" /> : <Play className="ml-0.5 size-5" fill="currentColor" strokeWidth={0} aria-hidden="true" />}
          </button>
          <button type="button" onClick={onReplay} aria-label={tx("Replay from the start")} title={tx("Replay from the start")} className={cn(button, "hover:bg-white/10")}>
            <RotateCcw className="size-[1.125rem]" aria-hidden="true" />
          </button>
          <div role="group" aria-label={tx("Playback speed")} className="flex rounded-full bg-white/10 p-0.5">
            {SPEEDS.map((s) => (
              <button key={s} type="button" aria-pressed={status.speed === s} onClick={() => onSpeed(s)} className={segment(status.speed === s)}>{s}×</button>
            ))}
          </div>
          <div role="group" aria-label={tx("Camera")} className="ml-auto flex rounded-full bg-white/10 p-0.5">
            {([["follow", LocateFixed, "Follow vehicle"], ["free", Move, "Explore freely"]] as const).map(([mode, Icon, label]) => (
              <button key={mode} type="button" aria-pressed={status.camera === mode} aria-label={tx(label)} title={tx(label)} onClick={() => onCamera(mode)} className={segment(status.camera === mode)}>
                <span className="flex items-center gap-1.5">
                  <Icon className="size-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{mode === "follow" ? tx("Follow") : tx("Free view")}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        {pickup && (
          <p className="mt-2 text-[0.6875rem] leading-4 text-felt-100/75">
            {format(tx("Starts with {km} km from the vehicle pick-up, {place}. The plan's distance and estimate begin at your first stop."), { km: km.format(pickup.km), place: PICKUP.name })}
          </p>
        )}
        {drive.skipped.map((s, i) => (
          <p key={i} className="mt-2 text-[0.6875rem] leading-4 text-felt-100/75">
            {format(tx("No mapped road between {from} and {to}, so that part isn't shown."), { from: name(s.fromSlug), to: name(s.toSlug) })}
          </p>
        ))}
      </section>
    </div>
  );
}

function StopCard({ place, title, stop, total, stay, nights }: {
  place: JourneyPlace | undefined;
  title: string;
  stop: number;
  total: number;
  stay: number | undefined;
  nights: (n: number) => string;
}) {
  const tx = useTx();
  return (
    <div className="jb-stop-card flex w-full max-w-sm overflow-hidden rounded-2xl bg-white/95 shadow-xl">
      {place?.photoSrc && (
        <div className="relative w-28 shrink-0 bg-sand-200">
          <Image src={place.photoSrc} alt={place.photoAlt ?? ""} fill sizes="7rem" className="object-cover" />
        </div>
      )}
      <div className="min-w-0 flex-1 px-4 py-3">
        <p className="text-[0.6875rem] font-semibold text-copper-700">
          {format(tx("Stop {stop} of {total}"), { stop, total })}
          {stay ? ` · ${nights(stay)}` : ""}
        </p>
        <p className="mt-0.5 font-display text-lg leading-tight text-sky-950">{title}</p>
        {place?.summary && <p lang="en" className="mt-1 line-clamp-2 text-xs leading-4 text-charcoal-700">{place.summary}</p>}
      </div>
    </div>
  );
}
