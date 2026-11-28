"use client";

import { CalendarRange } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type RangePreset = "today" | "7d" | "30d" | "90d" | "custom";

export interface DateRange {
  preset: RangePreset;
  from: string;
  to: string;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

export function presetRange(preset: Exclude<RangePreset, "custom">): DateRange {
  const to = new Date();
  const days = { today: 1, "7d": 7, "30d": 30, "90d": 90 }[preset];
  const from = new Date(to.getTime() - (days - 1) * 86400000);
  return { preset, from: iso(from), to: iso(to) };
}

export function useDateRange(initial: Exclude<RangePreset, "custom"> = "30d") {
  return useState<DateRange>(() => presetRange(initial));
}

export function rangeQuery(range: DateRange): string {
  return `from=${range.from}&to=${range.to}`;
}

const PRESETS: { value: Exclude<RangePreset, "custom">; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
];

export function DateRangeFilter({ value, onChange }: { value: DateRange; onChange: (range: DateRange) => void }) {
  const [custom, setCustom] = useState(value.preset === "custom");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div role="group" aria-label="Date range" className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--hub-border)] bg-black/20 p-1">
        {PRESETS.map((p) => (
          <button
            key={p.value}
            type="button"
            aria-pressed={!custom && value.preset === p.value}
            onClick={() => {
              setCustom(false);
              onChange(presetRange(p.value));
            }}
            className={cn(
              "min-h-8 rounded-lg px-3 text-xs font-medium transition-colors",
              !custom && value.preset === p.value ? "bg-white/[0.1] text-white" : "text-[var(--hub-text-2)] hover:text-white",
            )}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={custom}
          onClick={() => {
            setCustom(true);
            onChange({ ...value, preset: "custom" });
          }}
          className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium", custom ? "bg-white/[0.1] text-white" : "text-[var(--hub-text-2)] hover:text-white")}
        >
          <CalendarRange aria-hidden className="size-3.5" /> Custom
        </button>
      </div>
      {custom && (
        <div className="flex items-center gap-2 text-xs text-[var(--hub-text-3)]">
          <label className="sr-only" htmlFor="range-from">From</label>
          <input id="range-from" type="date" value={value.from} max={value.to} onChange={(e) => e.target.value && onChange({ ...value, preset: "custom", from: e.target.value })} className="hub-input h-9 min-h-0 w-auto py-1 text-xs" />
          <span aria-hidden>→</span>
          <label className="sr-only" htmlFor="range-to">To</label>
          <input id="range-to" type="date" value={value.to} min={value.from} onChange={(e) => e.target.value && onChange({ ...value, preset: "custom", to: e.target.value })} className="hub-input h-9 min-h-0 w-auto py-1 text-xs" />
        </div>
      )}
    </div>
  );
}
