"use client";

/**
 * Hub charts: hand-built SVG/HTML, no chart library (small bundle). Following the dataviz method:
 * one series per chart (the title names it, so no legend), one hue validated for the dark surface,
 * 2px lines, recessive grid, hover crosshair + tooltip, and a table view for every chart.
 */

import { Table2 } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Breakdown, Point } from "@/types/hub";
import { label as humanize } from "./ui";

function niceMax(value: number): number {
  if (value <= 0) return 1;
  const exp = 10 ** Math.floor(Math.log10(value));
  const n = value / exp;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * exp;
}

const dayLabel = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export function TimeSeriesChart({
  points,
  title,
  color = "var(--hub-series-1)",
  format = (v) => String(v),
  height = 220,
  kind = "area",
}: {
  points: Point[];
  title: string;
  color?: string;
  format?: (value: number) => string;
  height?: number;
  kind?: "area" | "bars";
}) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const ref = useRef<SVGSVGElement>(null);
  const gradientId = useId();
  const width = 640;
  const pad = { top: 12, right: 12, bottom: 26, left: 44 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(0, ...points.map((p) => p.value)));
  const total = points.reduce((sum, p) => sum + p.value, 0);
  const x = (i: number) => pad.left + (points.length <= 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = (v: number) => pad.top + innerH - (v / max) * innerH;

  const path = useMemo(() => points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(""), [points, max]); // eslint-disable-line react-hooks/exhaustive-deps
  const area = points.length ? `${path}L${x(points.length - 1)},${pad.top + innerH}L${x(0)},${pad.top + innerH}Z` : "";
  const ticks = [0, max / 2, max];
  const labelEvery = Math.max(1, Math.ceil(points.length / 6));
  const barW = Math.max(2, Math.min(18, innerW / Math.max(points.length, 1) - 2));

  function onMove(event: React.PointerEvent<SVGSVGElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || points.length === 0) return;
    const px = ((event.clientX - rect.left) / rect.width) * width;
    const i = Math.round(((px - pad.left) / innerW) * (points.length - 1));
    setHover(Math.min(points.length - 1, Math.max(0, i)));
  }

  const active = hover !== null ? points[hover] : null;

  return (
    <figure className="relative">
      <figcaption className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs text-[var(--hub-text-3)]">
          {title}: <span className="font-semibold text-[var(--hub-text)]">{format(total)}</span> in period
        </span>
        <button
          type="button"
          onClick={() => setTable((t) => !t)}
          aria-pressed={table}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[0.7rem] text-[var(--hub-text-3)] hover:bg-white/5 hover:text-white"
        >
          <Table2 aria-hidden className="size-3.5" /> {table ? "Chart" : "Table"}
        </button>
      </figcaption>
      {table ? (
        <div className="hub-scroll max-h-64 overflow-y-auto rounded-xl border border-[var(--hub-border)]">
          <table className="w-full text-sm">
            <caption className="sr-only">{title} by day</caption>
            <thead>
              <tr className="text-left text-[0.68rem] tracking-wider text-[var(--hub-text-3)] uppercase">
                <th scope="col" className="px-3 py-2">Day</th>
                <th scope="col" className="px-3 py-2 text-right">{title}</th>
              </tr>
            </thead>
            <tbody>
              {points.map((p) => (
                <tr key={p.day} className="border-t border-[var(--hub-border)]">
                  <td className="px-3 py-1.5 text-[var(--hub-text-2)]">{dayLabel(p.day)}</td>
                  <td className="px-3 py-1.5 text-right text-[var(--hub-text)] tabular-nums">{format(p.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="relative">
          <svg
            ref={ref}
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full touch-none"
            role="img"
            aria-label={`${title} per day, total ${format(total)}. Use the Table button for exact values.`}
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.32" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </linearGradient>
            </defs>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} stroke="rgba(148,170,214,0.10)" strokeDasharray={t ? "3 4" : undefined} />
                <text x={pad.left - 8} y={y(t) + 4} textAnchor="end" fontSize="10" fill="var(--hub-text-3)">
                  {format(t)}
                </text>
              </g>
            ))}
            {points.map((p, i) =>
              i % labelEvery === 0 || i === points.length - 1 ? (
                <text key={p.day} x={x(i)} y={height - 6} textAnchor="middle" fontSize="10" fill="var(--hub-text-3)">
                  {dayLabel(p.day)}
                </text>
              ) : null,
            )}
            {kind === "area" ? (
              <>
                <path d={area} fill={`url(#${gradientId})`} />
                <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              </>
            ) : (
              points.map((p, i) => {
                const h = Math.max(p.value ? 2 : 0, pad.top + innerH - y(p.value));
                return (
                  <rect
                    key={p.day}
                    x={x(i) - barW / 2}
                    y={pad.top + innerH - h}
                    width={barW}
                    height={h}
                    rx={Math.min(4, barW / 2)}
                    fill={color}
                    opacity={hover === null || hover === i ? 1 : 0.45}
                  />
                );
              })
            )}
            {active && hover !== null && (
              <g>
                <line x1={x(hover)} x2={x(hover)} y1={pad.top} y2={pad.top + innerH} stroke="rgba(232,236,245,0.35)" />
                {kind === "area" && <circle cx={x(hover)} cy={y(active.value)} r="4.5" fill={color} stroke="var(--hub-chart-surface)" strokeWidth="2" />}
              </g>
            )}
          </svg>
          {active && hover !== null && (
            <div
              className="glass glass-strong pointer-events-none absolute top-1 z-10 -translate-x-1/2 rounded-lg px-3 py-2 text-xs whitespace-nowrap"
              style={{ left: `${(x(hover) / width) * 100}%` }}
            >
              <p className="text-[var(--hub-text-3)]">{dayLabel(active.day)}</p>
              <p className="font-semibold text-white tabular-nums">{format(active.value)}</p>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}

/** Horizontal bars for a breakdown (ranked categories). Labels and values are always visible. */
export function BarList({ items, color = "var(--hub-series-1)", format = (v) => String(v), empty = "No data in this period." }: { items: Breakdown[]; color?: string; format?: (v: number) => string; empty?: string }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  if (items.length === 0 || items.every((i) => i.value === 0)) return <p className="py-6 text-center text-sm text-[var(--hub-text-3)]">{empty}</p>;
  return (
    <ul className="space-y-2.5">
      {[...items]
        .sort((a, b) => b.value - a.value)
        .map((item) => (
          <li key={item.label} className="group" title={`${humanize(item.label)}: ${format(item.value)}`}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-xs">
              <span className="truncate text-[var(--hub-text-2)] group-hover:text-white">{humanize(item.label)}</span>
              <span className="font-semibold text-[var(--hub-text)] tabular-nums">{format(item.value)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
              <div className={cn("h-full rounded-full transition-[width] duration-500")} style={{ width: `${(item.value / max) * 100}%`, background: color }} />
            </div>
          </li>
        ))}
    </ul>
  );
}
