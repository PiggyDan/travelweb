"use client";

import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Subject } from "@/content/types";
import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";

/** Device voices for languages without a recording. Mongolian is left out: almost no device has one. */
const DEVICE_VOICE: Partial<Record<Subject, string>> = { en: "en-US", zh: "zh-CN", ko: "ko-KR", ru: "ru-RU", de: "de-DE", ja: "ja-JP", es: "es-ES", fr: "fr-FR" };
const noop = () => () => {};

/** One thing being spoken, so that starting a new one always stops the previous one. */
interface Playback {
  done: Promise<void>;
  stop: () => void;
  pause: () => void;
  resume: () => void;
}

let current: Playback | null = null;

/** Speaks `text`: the recorded file when there is one, otherwise the device's voice. Null if neither. */
function play(text: string, lang: Subject, src: string | undefined, rate: number): Playback | null {
  current?.stop();
  if (src) {
    const audio = new Audio(src);
    audio.playbackRate = rate;
    const done = new Promise<void>((resolve) => {
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
    });
    void audio.play().catch(() => audio.onerror?.(new Event("error")));
    current = { done, stop: () => (audio.pause(), audio.onended?.(new Event("ended"))), pause: () => audio.pause(), resume: () => void audio.play() };
    return current;
  }
  const voice = DEVICE_VOICE[lang];
  if (!voice || typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice;
  u.rate = 0.85 * rate;
  const done = new Promise<void>((resolve) => {
    u.onend = () => resolve();
    u.onerror = () => resolve();
  });
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  current = { done, stop: () => window.speechSynthesis.cancel(), pause: () => window.speechSynthesis.pause(), resume: () => window.speechSynthesis.resume() };
  return current;
}

function useCanSpeak(lang: Subject, hasRecording: boolean) {
  const device = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => false);
  return hasRecording || (device && !!DEVICE_VOICE[lang]);
}

/** A small "Listen" button for one word or sentence. Hidden when it can't be spoken. */
export function Listen({ text, lang, src, rate = 1 }: { text: string; lang: Subject; src?: string; rate?: number }) {
  const { d } = useLocale();
  if (!useCanSpeak(lang, !!src)) return null;
  return (
    <button
      type="button"
      onClick={() => play(text, lang, src, rate)}
      aria-label={`${d.lesson.listen}: ${text}`}
      title={d.lesson.listen}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-accent hover:bg-accent-soft"
    >
      <Volume2 className="size-4" aria-hidden />
    </button>
  );
}

/**
 * Plays a list of sentences one after another (a dialogue or the lesson's examples), with pause,
 * resume and replay. `onIndex` tells the list which sentence is being spoken, to highlight it.
 */
export function PlayAll({
  texts,
  lang,
  clips,
  rate,
  onIndex,
}: {
  texts: string[];
  lang: Subject;
  clips: Record<string, string>;
  rate: number;
  onIndex: (index: number | null) => void;
}) {
  const { d } = useLocale();
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const run = useRef(0);
  const canSpeak = useCanSpeak(lang, texts.some((t) => clips[t]));

  useEffect(() => () => void (run.current++, current?.stop()), []);

  async function start() {
    const id = ++run.current;
    setState("playing");
    for (let i = 0; i < texts.length; i++) {
      if (run.current !== id) return;
      onIndex(i);
      const p = play(texts[i]!, lang, clips[texts[i]!], rate);
      if (!p) continue;
      await p.done;
      await new Promise((r) => setTimeout(r, 600));
    }
    if (run.current === id) {
      setState("idle");
      onIndex(null);
    }
  }

  if (!canSpeak || texts.length < 2) return null;
  const button = "inline-flex items-center gap-2 rounded-full border border-line-2 px-4 py-2 text-sm text-ink hover:border-accent";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {state === "idle" && (
        <button type="button" onClick={start} className={button}>
          <Play className="size-4 text-accent" aria-hidden /> {d.lesson.playAll}
        </button>
      )}
      {state === "playing" && (
        <button type="button" onClick={() => (current?.pause(), setState("paused"))} className={button}>
          <Pause className="size-4 text-accent" aria-hidden /> {d.lesson.pause}
        </button>
      )}
      {state === "paused" && (
        <button type="button" onClick={() => (current?.resume(), setState("playing"))} className={button}>
          <Play className="size-4 text-accent" aria-hidden /> {d.lesson.resume}
        </button>
      )}
      {state !== "idle" && (
        <button type="button" onClick={() => (current?.stop(), void start())} className={button}>
          <RotateCcw className="size-4 text-accent" aria-hidden /> {d.lesson.replay}
        </button>
      )}
    </div>
  );
}

/** "Slow" switch for every recording on the page (0.75× speed). */
export function SlowToggle({ slow, onChange }: { slow: boolean; onChange: (slow: boolean) => void }) {
  const { d } = useLocale();
  return (
    <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-ink-2">
      <input type="checkbox" checked={slow} onChange={(e) => onChange(e.target.checked)} className={cn("size-4 accent-[var(--color-accent)]")} />
      {d.lesson.slow}
    </label>
  );
}
