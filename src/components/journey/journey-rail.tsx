"use client";

import { useEffect, useState } from "react";
import { useT } from "@/components/providers/preferences-provider";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/utils";

type Chapter = keyof Dictionary["journey"]["chapters"];
const ORDER: Chapter[] = ["world", "flight", "arrival", "city", "wild", "experiences", "begin"];

/**
 * Chapter index fixed to the left edge on large screens. The active chapter is
 * the last `[data-chapter]` marker above the middle of the viewport.
 */
export function JourneyRail() {
  const t = useT();
  const [active, setActive] = useState<Chapter | null>("world");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const markers = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
      const middle = window.innerHeight * 0.5;
      let current: Chapter | null = null;
      for (const marker of markers) {
        if (marker.getBoundingClientRect().top <= middle) current = marker.dataset.chapter as Chapter;
      }
      const end = document.querySelector("[data-journey-end]")?.getBoundingClientRect().top ?? Infinity;
      setVisible(end > middle && window.scrollY > window.innerHeight * 0.6);
      setActive(current ?? "world");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label={t.journey.progressLabel}
      className={cn(
        "pointer-events-none fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 mix-blend-difference transition-opacity duration-500 xl:block",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <ol className="space-y-3">
        {ORDER.map((chapter, index) => (
          <li key={chapter} aria-current={chapter === active ? "step" : undefined} className="flex items-center gap-3 text-white">
            <span className={cn("block h-px transition-all duration-500", chapter === active ? "w-6 bg-white" : "w-2.5 bg-white/50")} />
            <span
              className={cn(
                "hidden text-[0.625rem] font-semibold tracking-[0.22em] uppercase transition-opacity duration-500 min-[1680px]:inline",
                chapter === active ? "opacity-100" : "opacity-0",
              )}
            >
              {String(index + 1).padStart(2, "0")} · {t.journey.chapters[chapter]}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
