"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { Price } from "@/components/shared/price";
import { buttonClasses } from "@/components/ui/button";
import { format, plural } from "@/i18n/format";
import { BUDGET_OPTIONS } from "@/lib/planner-options";
import { routes } from "@/lib/routes";
import { monthToSeason } from "@/lib/seasons";
import { MonthSelect } from "@/components/forms/month-select";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/common";
import type { BudgetRange } from "@/types/inquiry";
import type { TourSummary, TourType } from "@/types/tour";

interface PlannerExperience extends SelectOption {
  tourSlugs: string[];
}

interface JourneyPlannerProps {
  tours: TourSummary[];
  destinations: SelectOption[];
  experiences: PlannerExperience[];
}

const BUDGET_CEILING: Record<BudgetRange, number> = {
  "under-2000": 2000,
  "2000-3500": 3500,
  "3500-5000": 5000,
  "5000-plus": Number.POSITIVE_INFINITY,
};

const STYLES: TourType[] = ["private", "group", "custom"];

/**
 * Chapter six: a compact planner that filters the real catalogue as you
 * choose, then hands over to the full tour list or the planner form, prefilled.
 */
export function JourneyPlanner({ tours, destinations, experiences }: JourneyPlannerProps) {
  const { t } = usePreferences();
  const p = t.journey.planner;
  const uid = useId();
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [travellers, setTravellers] = useState(2);
  const [budget, setBudget] = useState<BudgetRange | "">("");
  const [interests, setInterests] = useState<string[]>([]);
  const [style, setStyle] = useState<TourType | "">("");

  const matches = useMemo(() => {
    const season = month ? monthToSeason(month) : undefined;
    return tours
      .filter((tour) => !destination || tour.destinationSlugs.includes(destination))
      .filter((tour) => !season || tour.seasons.includes(season))
      .filter((tour) => tour.groupSize.max >= travellers)
      .filter((tour) => !budget || (tour.priceFrom !== null && tour.priceFrom.amount <= BUDGET_CEILING[budget]))
      .filter((tour) => !style || tour.type === style)
      .map((tour) => ({
        tour,
        score: interests.filter((slug) => experiences.find((e) => e.value === slug)?.tourSlugs.includes(tour.slug)).length,
      }))
      .filter(({ score }) => interests.length === 0 || score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ tour }) => tour);
  }, [tours, experiences, destination, month, travellers, budget, interests, style]);

  const toursQuery = new URLSearchParams();
  if (destination) toursQuery.set("destination", destination);
  if (month) toursQuery.set("season", monthToSeason(month));
  if (style) toursQuery.set("type", style);
  if (interests.length === 1) toursQuery.set("experience", interests[0]!);
  toursQuery.set("travellers", String(travellers));

  const plannerQuery = new URLSearchParams();
  if (destination) plannerQuery.set("destination", destination);
  if (month) plannerQuery.set("month", month);
  plannerQuery.set("adults", String(travellers));
  if (budget) plannerQuery.set("budget", budget);
  if (style) plannerQuery.set("style", style);
  if (interests.length) plannerQuery.set("interests", interests.join(","));

  const label = "mb-3 block text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-200 uppercase";
  const select =
    "min-h-12 w-full cursor-pointer appearance-none rounded-xl border border-white/15 bg-white/5 px-4 text-[0.9375rem] text-white [color-scheme:dark] hover:border-white/30 focus:border-copper-300 focus:outline-none";

  return (
    <section data-chapter="begin" data-header-overlay aria-labelledby="planner-title" className="relative overflow-hidden bg-sky-950 py-24 text-felt-50 sm:py-32">
      <div aria-hidden className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-[radial-gradient(circle,rgba(183,121,63,0.18),transparent_65%)]" />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="eyebrow text-copper-300">{p.eyebrow}</p>
          <h2 id="planner-title" className="mt-5 font-display text-5xl leading-[1] font-light tracking-tight text-balance sm:text-7xl">
            {p.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-sky-100">{p.body}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <form className="grid min-w-0 grid-cols-1 gap-7 sm:grid-cols-2 lg:col-span-7" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor={`${uid}-dest`} className={label}>
                {p.destination}
              </label>
              <select id={`${uid}-dest`} value={destination} onChange={(e) => setDestination(e.target.value)} className={select}>
                <option value="">{p.anyDestination}</option>
                {destinations.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-month`} className={label}>
                {p.dates}
              </label>
              <MonthSelect id={`${uid}-month`} value={month} onChange={setMonth} anyLabel={p.flexible} className={select} />
            </div>
            <div>
              <p id={`${uid}-who`} className={label}>
                {p.travellers}
              </p>
              <div role="group" aria-labelledby={`${uid}-who`} className="inline-flex min-h-12 items-center rounded-xl border border-white/15 bg-white/5">
                <button type="button" aria-label="−" onClick={() => setTravellers((n) => Math.max(1, n - 1))} className="inline-flex size-12 items-center justify-center rounded-xl hover:bg-white/10">
                  <Minus aria-hidden className="size-4" />
                </button>
                <output aria-live="polite" className="w-10 text-center font-display text-xl">
                  {travellers}
                </output>
                <button type="button" aria-label="+" onClick={() => setTravellers((n) => Math.min(16, n + 1))} className="inline-flex size-12 items-center justify-center rounded-xl hover:bg-white/10">
                  <Plus aria-hidden className="size-4" />
                </button>
              </div>
            </div>
            <div>
              <label htmlFor={`${uid}-budget`} className={label}>
                {p.budget}
              </label>
              <select id={`${uid}-budget`} value={budget} onChange={(e) => setBudget(e.target.value as BudgetRange | "")} className={select}>
                <option value="">{p.anyBudget}</option>
                {BUDGET_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {p.budgets[option.value]}
                  </option>
                ))}
              </select>
            </div>
            <fieldset className="sm:col-span-2">
              <legend className={label}>{p.interests}</legend>
              <div className="flex flex-wrap gap-2">
                {experiences.map((experience) => {
                  const on = interests.includes(experience.value);
                  return (
                    <button
                      key={experience.value}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setInterests((list) => (on ? list.filter((v) => v !== experience.value) : [...list, experience.value]))}
                      className={cn(
                        "min-h-10 rounded-full border px-4 text-sm transition-colors",
                        on ? "border-copper-300 bg-copper-300 text-sky-950" : "border-white/20 text-sky-100 hover:border-white/50",
                      )}
                    >
                      {experience.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <fieldset className="sm:col-span-2">
              <legend className={label}>{p.style}</legend>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={style === value}
                    onClick={() => setStyle((current) => (current === value ? "" : value))}
                    className={cn(
                      "min-h-10 rounded-full border px-5 text-sm transition-colors",
                      style === value ? "border-felt-50 bg-felt-50 text-sky-950" : "border-white/20 text-sky-100 hover:border-white/50",
                    )}
                  >
                    {p.styles[value]}
                  </button>
                ))}
              </div>
            </fieldset>
          </form>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <p aria-live="polite" className="font-display text-2xl font-light">
                {matches.length === 0 ? p.noMatch : matches.length === 1 ? p.match : format(p.matches, { count: matches.length })}
              </p>
              <ul className="mt-6 space-y-3">
                <AnimatePresence initial={false}>
                  {matches.slice(0, 3).map((tour) => (
                    <motion.li key={tour.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                      <LocaleLink href={routes.tour(tour.slug)} className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/5">
                        <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                          <Image src={tour.heroImage.src} alt="" fill sizes="80px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-xl">{tour.title}</span>
                          <span className="mt-1 block text-xs text-sky-300">
                            {plural(tour.durationDays, t.common.day, t.common.days)} · {tour.priceFrom ? <>{t.common.from} <Price usd={tour.priceFrom.amount} /></> : t.tour.catalog.requestQuote}
                          </span>
                        </span>
                        <ArrowRight aria-hidden className="size-4 shrink-0 text-copper-300 transition-transform group-hover:translate-x-1" />
                      </LocaleLink>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                {matches.length > 0 && (
                  <LocaleLink href={`${routes.tours}?${toursQuery.toString()}`} className={buttonClasses("light", "lg", "w-full")}>
                    {p.seeAll}
                  </LocaleLink>
                )}
                <LocaleLink href={`${routes.tripPlanner}?${plannerQuery.toString()}`} className={buttonClasses(matches.length > 0 ? "outline-light" : "light", "lg", "w-full")}>
                  {p.sendToPlanner}
                </LocaleLink>
              </div>
              <p className="mt-4 text-center text-xs text-sky-300">{p.sendNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
