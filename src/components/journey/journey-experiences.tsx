"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useT } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/common";

type ExperienceKey = keyof Dictionary["journey"]["experiences"]["items"];

export interface JourneyExperience {
  slug: ExperienceKey;
  image: ImageAsset;
  tourCount: number;
}

function isKnown(slug: string, items: Dictionary["journey"]["experiences"]["items"]): slug is ExperienceKey {
  return slug in items;
}

/**
 * Chapter five: the experiences, as an index. Choosing one swaps the frame
 * beside it; both actions lead somewhere real (matching tours, or a request
 * form for that experience).
 */
export function JourneyExperiences({ experiences }: { experiences: { slug: string; image: ImageAsset; tourCount: number }[] }) {
  const t = useT();
  const x = t.journey.experiences;
  const items = experiences.filter((e): e is JourneyExperience => isKnown(e.slug, x.items));
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <section data-chapter="experiences" aria-labelledby="experiences-title" className="bg-felt-100 py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-copper-600">{x.eyebrow}</p>
          <h2 id="experiences-title" className="mt-5 font-display text-5xl leading-[1] font-light tracking-tight text-sky-950 sm:text-7xl">
            {x.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal-600">{x.body}</p>
        </Reveal>

        {/* Desktop: index + frame */}
        <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-12">
          <ol className="lg:col-span-5" role="tablist" aria-orientation="vertical" aria-label={x.title}>
            {items.map((item, index) => (
              // Presentational: the tablist owns the tabs directly (the <ol> keeps the visual list).
              <li key={item.slug} role="presentation" className="border-t border-sand-300 last:border-b">
                <button
                  type="button"
                  role="tab"
                  id={`exp-tab-${item.slug}`}
                  aria-selected={index === active}
                  aria-controls="exp-panel"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className="group flex w-full items-baseline gap-6 py-5 text-left"
                >
                  <span className={cn("w-8 shrink-0 font-sans text-xs tracking-[0.2em] transition-colors", index === active ? "text-copper-600" : "text-charcoal-500")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-display text-[2rem] leading-tight font-light transition-all duration-500",
                      index === active ? "translate-x-2 text-sky-950 italic" : "text-charcoal-500 group-hover:text-sky-950",
                    )}
                  >
                    {x.items[item.slug].title}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${current.slug}`} className="lg:col-span-7">
            <div className="sticky top-28">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-sky-950">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image src={current.image.src} alt={current.image.alt} fill sizes="55vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-sky-950/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-10 text-white">
                  <p className="max-w-md text-lg leading-relaxed">{x.items[current.slug].body}</p>
                  <ExperienceActions experience={current} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile and tablet: a swipeable strip */}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:hidden">
          {items.map((item) => (
            <li key={item.slug} className="relative w-[82%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-sky-950 text-white sm:w-[46%]">
              <div className="relative aspect-[4/5]">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 640px) 46vw, 82vw" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-sky-950 via-sky-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-3xl font-light">{x.items[item.slug].title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sky-100">{x.items[item.slug].body}</p>
                  <ExperienceActions experience={item} compact />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ExperienceActions({ experience, compact = false }: { experience: JourneyExperience; compact?: boolean }) {
  const t = useT();
  const x = t.journey.experiences;
  return (
    <div className={cn("flex flex-wrap gap-3", compact ? "mt-5" : "mt-8")}>
      {experience.tourCount > 0 && (
        <LocaleLink
          href={`${routes.tours}?experience=${experience.slug}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-felt-50 px-5 text-[0.6875rem] font-semibold tracking-[0.16em] text-sky-950 uppercase transition-colors hover:bg-white"
        >
          {x.findTours} <span className="opacity-60">({experience.tourCount})</span>
          <ArrowRight aria-hidden className="size-3.5" />
        </LocaleLink>
      )}
      <LocaleLink
        href={routes.book({ kind: "experience", item: experience.slug })}
        className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 text-[0.6875rem] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-white hover:bg-white/10"
      >
        {x.request}
      </LocaleLink>
    </div>
  );
}
