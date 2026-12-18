"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, inCategory } from "@/content/categories";
import { outlineLessons, type CourseOutline } from "@/content/outline";
import type { Bi, Subject } from "@/content/types";
import { formatPrice, href, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";

type Filter = { q: string; category: string; level: string; language: string; status: string };
const EMPTY: Filter = { q: "", category: "all", level: "all", language: "all", status: "all" };

/** The language a course is about. Courses with no subject are about Mongolia, so they count as Mongolian. */
const SUBJECTS: { value: Subject; label: Bi }[] = [
  { value: "mn", label: { en: "Mongolian", mn: "Монгол" } },
  { value: "en", label: { en: "English", mn: "Англи" } },
  { value: "zh", label: { en: "Chinese", mn: "Хятад" } },
  { value: "ko", label: { en: "Korean", mn: "Солонгос" } },
  { value: "ru", label: { en: "Russian", mn: "Орос" } },
  { value: "de", label: { en: "German", mn: "Герман" } },
  { value: "ja", label: { en: "Japanese", mn: "Япон" } },
  { value: "es", label: { en: "Spanish", mn: "Испани" } },
  { value: "fr", label: { en: "French", mn: "Франц" } },
];

export function ExploreBrowser({ courses, initialCategory = "all" }: { courses: CourseOutline[]; initialCategory?: string }) {
  const { locale, d } = useLocale();
  const [filter, setFilter] = useState<Filter>({ ...EMPTY, category: initialCategory });
  const set = (patch: Partial<Filter>) => setFilter((f) => ({ ...f, ...patch }));

  const levels = useMemo(() => Array.from(new Set(courses.map((c) => c.level))), [courses]);
  const results = useMemo(() => {
    const q = filter.q.trim().toLowerCase();
    return courses.filter((c) => {
      if (filter.category !== "all" && !inCategory(c, filter.category)) return false;
      if (filter.level !== "all" && c.level !== filter.level) return false;
      if (filter.language !== "all" && (c.subject ?? "mn") !== filter.language) return false;
      if (filter.status === "available" && c.status !== "published") return false;
      if (filter.status === "soon" && c.status !== "in-development") return false;
      if (!q) return true;
      return [c.title.en, c.title.mn, c.subtitle.en, c.subtitle.mn].some((s) => s.toLowerCase().includes(q));
    });
  }, [courses, filter]);
  const dirty = JSON.stringify(filter) !== JSON.stringify(EMPTY);

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_1fr]">
      <aside aria-label="Filters" className="space-y-7">
        <label className="relative block">
          <span className="sr-only">{d.explore.search}</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-3" aria-hidden />
          <input type="search" className="field pl-10" placeholder={d.explore.search} value={filter.q} onChange={(e) => set({ q: e.target.value })} />
        </label>
        <FilterGroup
          label={d.explore.category}
          value={filter.category}
          onChange={(category) => set({ category })}
          options={[{ value: "all", label: d.explore.all }, ...CATEGORIES.map((c) => ({ value: c.slug, label: t(c.title, locale) }))]}
        />
        <FilterGroup label={d.explore.level} value={filter.level} onChange={(level) => set({ level })} options={[{ value: "all", label: d.explore.all }, ...levels.map((l) => ({ value: l, label: l }))]} />
        <FilterGroup
          label={d.explore.language}
          value={filter.language}
          onChange={(language) => set({ language })}
          options={[{ value: "all", label: d.explore.all }, ...SUBJECTS.map((x) => ({ value: x.value, label: t(x.label, locale) }))]}
        />
        <FilterGroup
          label={d.explore.status}
          value={filter.status}
          onChange={(status) => set({ status })}
          options={[
            { value: "all", label: d.explore.all },
            { value: "available", label: d.explore.available },
            { value: "soon", label: d.explore.soon },
          ]}
        />
        {dirty && (
          <button type="button" onClick={() => setFilter(EMPTY)} className="text-sm font-semibold text-accent hover:underline">
            {d.explore.reset}
          </button>
        )}
      </aside>

      <div>
        <p className="text-sm text-ink-3" aria-live="polite">
          {results.length} {d.explore.results}
        </p>
        {results.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-line-2 px-6 py-16 text-center text-ink-3">{d.explore.none}</p>
        ) : (
          <ul className="mt-5 space-y-4">
            {results.map((course) => {
              const price = course.price ? formatPrice(course.price, locale) : null;
              const soon = course.status === "in-development";
              return (
                <li key={course.slug}>
                  <Link href={href(locale, `/courses/${course.slug}`)} className="group grid overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-line-2 sm:grid-cols-[14rem_1fr]">
                    <div className="relative aspect-[16/10] bg-paper-2 sm:aspect-auto">
                      <Image src={course.image} alt={t(course.imageAlt, locale)} fill sizes="(min-width: 640px) 14rem, 100vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip bg-paper-2 text-ink-2">{t(CATEGORIES.find((c) => c.slug === course.category)!.title, locale)}</span>
                        <span className="chip bg-accent-soft text-accent">{course.level}</span>
                        {soon && <span className="chip bg-ink text-paper">{d.course.inDevelopment}</span>}
                      </div>
                      <h2 className="display mt-3 text-2xl text-ink">{t(course.title, locale)}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">{t(course.subtitle, locale)}</p>
                      <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                        <span className="text-ink-3">{soon ? d.course.planned : `${course.modules.length} ${d.course.modules} · ${outlineLessons(course).length} ${d.course.lessons} · EN / МН`}</span>
                        {price ? <span className="font-semibold text-ink">{price.primary}</span> : !soon && <span className="font-semibold text-accent">{d.course.free}</span>}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="text-xs font-bold tracking-[0.14em] text-ink-3 uppercase">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn("rounded-full px-3 py-1.5 text-sm transition-colors", value === o.value ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink")}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
