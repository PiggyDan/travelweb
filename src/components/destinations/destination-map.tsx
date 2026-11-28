"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { LocaleLink } from "@/components/shared/locale-link";
import { MONGOLIA_OUTLINE } from "@/data/mongolia-outline";
import { format } from "@/i18n/format";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const { width, height, bounds, lonScale, path } = MONGOLIA_OUTLINE;
const scale = width / ((bounds.east - bounds.west) * lonScale);
const project = (lat: number, lon: number) => ({ x: (lon - bounds.west) * lonScale * scale, y: (bounds.north - lat) * scale });
const CAPITAL = project(47.92, 106.92);

export interface MapPoint {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  lat: number;
  lon: number;
  image: { src: string; alt: string };
}

/**
 * Interactive map of Mongolia: every destination is a pin; hovering, focusing
 * or tapping one previews it, and the preview links to the destination page.
 * The list beside the map offers the same choices for keyboard and screen readers.
 */
export function DestinationMap({ points, exploreTemplate, capitalLabel = "Ulaanbaatar" }: { points: MapPoint[]; exploreTemplate: string; capitalLabel?: string }) {
  const [active, setActive] = useState(points[0]?.slug ?? "");
  const current = points.find((p) => p.slug === active) ?? points[0];
  if (!current) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="relative lg:col-span-8">
        <svg viewBox={`-30 -30 ${width + 60} ${height + 60}`} className="h-auto w-full text-sky-200" aria-hidden>
          <defs>
            <radialGradient id="map-glow">
              <stop offset="0" stopColor="#e2b98c" stopOpacity="0.35" />
              <stop offset="1" stopColor="#e2b98c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d={path} fill="currentColor" fillOpacity={0.06} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} strokeLinejoin="round" />
          {points.map((point) => {
            const p = project(point.lat, point.lon);
            return (
              <line
                key={`line-${point.slug}`}
                x1={CAPITAL.x}
                y1={CAPITAL.y}
                x2={p.x}
                y2={p.y}
                stroke="#e2b98c"
                strokeOpacity={point.slug === active ? 0.8 : 0.12}
                strokeWidth={2}
                strokeDasharray="5 9"
                className="transition-[stroke-opacity] duration-500"
              />
            );
          })}
          <circle cx={CAPITAL.x} cy={CAPITAL.y} r={7} fill="none" stroke="currentColor" strokeWidth={2.5} />
          <text x={CAPITAL.x + 14} y={CAPITAL.y - 14} fill="currentColor" fillOpacity={0.6} fontSize={22} fontWeight={600} letterSpacing={2}>
            {capitalLabel.toUpperCase()}
          </text>
          {points.map((point) => {
            const p = project(point.lat, point.lon);
            const on = point.slug === active;
            return (
              <g key={point.slug} className="cursor-pointer" onMouseEnter={() => setActive(point.slug)} onClick={() => setActive(point.slug)}>
                <circle cx={p.x} cy={p.y} r={on ? 60 : 0} fill="url(#map-glow)" className="transition-all duration-500" />
                <circle cx={p.x} cy={p.y} r={24} fill="transparent" />
                <circle cx={p.x} cy={p.y} r={on ? 11 : 8} fill={on ? "#e2b98c" : "#fdfbf7"} fillOpacity={on ? 1 : 0.7} className="transition-all duration-300" />
                <text
                  x={p.x}
                  y={p.y + (p.y > height * 0.7 ? -26 : 40)}
                  textAnchor="middle"
                  fill={on ? "#fdfbf7" : "currentColor"}
                  fillOpacity={on ? 1 : 0.55}
                  fontSize={on ? 26 : 22}
                  className="transition-all duration-300 select-none"
                >
                  {point.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-4">
        <ul className="mb-8 flex flex-wrap gap-2 lg:hidden">
          {points.map((point) => (
            <li key={point.slug}>
              <button
                type="button"
                aria-pressed={point.slug === active}
                onClick={() => setActive(point.slug)}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-sm transition-colors",
                  point.slug === active ? "border-copper-300 bg-copper-300 text-sky-950" : "border-white/20 text-sky-100",
                )}
              >
                {point.name}
              </button>
            </li>
          ))}
        </ul>
        <AnimatePresence mode="wait">
          <motion.div key={current.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <Image src={current.image.src} alt={current.image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <p className="eyebrow mt-6 text-copper-300">{current.region}</p>
            <p className="mt-3 font-display text-4xl font-light">{current.name}</p>
            <p className="mt-3 leading-relaxed text-sky-200">{current.tagline}</p>
            <LocaleLink
              href={routes.destination(current.slug)}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-felt-50 px-5 text-[0.6875rem] font-semibold tracking-[0.16em] text-sky-950 uppercase hover:bg-white"
            >
              {format(exploreTemplate, { name: current.name })}
              <ArrowRight aria-hidden className="size-3.5" />
            </LocaleLink>
          </motion.div>
        </AnimatePresence>
        <ul className="sr-only">
          {points.map((point) => (
            <li key={point.slug}>
              <LocaleLink href={routes.destination(point.slug)}>{point.name}</LocaleLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
