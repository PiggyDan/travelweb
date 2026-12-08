import { Check } from "lucide-react";
import Link from "next/link";
import { CATEGORIES, LANGUAGE_SLUGS } from "@/content/categories";
import { CEFR } from "@/content/levels";
import type { Bi, Course, Locale } from "@/content/types";
import type { Dictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";
import type { pricedBundles } from "@/lib/prices";

/* Building blocks of the pricing page. Every language uses the same components; nothing here is per-language. */

export type PricedBundle = Awaited<ReturnType<typeof pricedBundles>>[number];
export interface LanguageGroup {
  key: string;
  title: Bi;
  courses: Course[];
}

const LEVEL_ORDER = CEFR.map((l) => l.code as string);
const isLevel = (c: Course) => LEVEL_ORDER.includes(c.level);

/** Paid courses grouped by language: Mongolian first (language, script, culture, arts, history), then each world language that has paid courses. */
export function groupByLanguage(courses: Course[]): LanguageGroup[] {
  const groups = [
    { key: "mongolian", title: { en: "Mongolian", mn: "Монгол" } as Bi, match: (c: Course) => !LANGUAGE_SLUGS.includes(c.category) },
    ...LANGUAGE_SLUGS.map((slug) => ({
      key: slug as string,
      title: CATEGORIES.find((c) => c.slug === slug)!.title,
      match: (c: Course) => c.category === slug,
    })),
  ];
  // Levels A1 → C2 first, then the other courses in catalogue order.
  const rank = (c: Course) => {
    const i = LEVEL_ORDER.indexOf(c.level);
    return i === -1 ? LEVEL_ORDER.length : i;
  };
  return groups
    .map((g) => ({ key: g.key, title: g.title, courses: courses.filter(g.match).sort((a, b) => rank(a) - rank(b)) }))
    .filter((g) => g.courses.length > 0);
}

/** The language a pack belongs to: the language of its courses, Mongolian for everything else. */
export function bundleLanguage(bundle: PricedBundle): string {
  return bundle.courses.map((c) => c.category as string).find((c) => (LANGUAGE_SLUGS as string[]).includes(c)) ?? "mongolian";
}

/**
 * What a pack saves against buying its courses one by one, in the currency shown (tögrög on the Mongolian
 * site when every price has a tögrög amount). Null when it saves nothing: then no discount is advertised.
 */
export function packSaving(bundle: PricedBundle, locale: Locale): { amount: number; share: number; label: string } | null {
  const mnt = locale === "mn" && Boolean(bundle.price.mnt) && bundle.courses.every((c) => c.price?.mnt);
  const separately = bundle.courses.reduce((sum, c) => sum + ((mnt ? c.price?.mnt : c.price?.usd) ?? 0), 0);
  const own = (mnt ? bundle.price.mnt : bundle.price.usd) ?? 0;
  if (!(separately > own) || own <= 0) return null;
  const amount = separately - own;
  return {
    amount,
    share: amount / separately,
    label: formatPrice(mnt ? { usd: 0, mnt: amount } : { usd: amount }, locale).primary,
  };
}

/** Tabs: "All courses" plus one per language that has paid courses. Links, so it works without script and can be shared. */
export function LanguageFilter({
  groups,
  active,
  locale,
  d,
}: {
  groups: LanguageGroup[];
  active: string;
  locale: Locale;
  d: Dictionary;
}) {
  const tabs = [{ key: "all", label: d.pricing.allTab }, ...groups.map((g) => ({ key: g.key, label: t(g.title, locale) }))];
  return (
    <nav aria-label={d.pricing.chooseLanguage}>
      <ul className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const on = tab.key === active;
          return (
            <li key={tab.key}>
              <Link
                href={`${href(locale, "/pricing")}?lang=${tab.key}`}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
                  on ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-2 hover:border-ink hover:text-ink"
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** One dark pack card: language, name, price, saving, what's inside and the cream purchase button. */
export function PackCard({
  bundle,
  language,
  highlight,
  locale,
  d,
}: {
  bundle: PricedBundle;
  language: string;
  highlight: boolean;
  locale: Locale;
  d: Dictionary;
}) {
  const saving = packSaving(bundle, locale);
  return (
    <article
      className={`flex flex-col rounded-2xl bg-ink p-7 text-paper md:p-8 ${highlight ? "ring-2 ring-ochre ring-offset-4 ring-offset-paper" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.7rem] font-bold tracking-[0.18em] text-paper/60 uppercase">{language}</p>
        {highlight && <span className="rounded-full bg-paper px-2.5 py-0.5 text-[0.7rem] font-bold tracking-wide text-ink uppercase">{d.pricing.bestValue}</span>}
      </div>
      <h3 className="mt-3 font-display text-2xl leading-tight">{t(bundle.title, locale)}</h3>
      <p className="mt-5 font-display text-5xl leading-none tabular-nums">{formatPrice(bundle.price, locale).primary}</p>
      <p className="mt-3 text-sm text-paper/70">
        {saving ? d.pricing.bundleSave.replace("{amount}", saving.label) : d.pricing.includesCount.replace("{n}", String(bundle.courses.length))}
      </p>
      <p className="mt-5 text-sm leading-relaxed text-paper/85">{t(bundle.body, locale)}</p>
      <ul className="mt-6 space-y-2.5 border-t border-paper/15 pt-6 text-sm">
        {bundle.courses.map((course) => (
          <li key={course.slug} className="flex gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-[#9cc5a4]" aria-hidden />
            <span className="min-w-0">{t(course.title, locale)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <Link href={href(locale, `/checkout/${bundle.slug}`)} className="btn w-full bg-paper text-ink hover:bg-paper-2">
          {t(bundle.cta, locale)}
        </Link>
        <p className="mt-3 text-center text-xs text-paper/55">{d.course.oneTime}</p>
      </div>
    </article>
  );
}

/** A language's single courses as a light panel: heading, count, then compact price rows. */
export function LanguageCourses({
  group,
  wide,
  locale,
  d,
}: {
  group: LanguageGroup;
  /** Two columns (levels | other courses) when the panel has the full width. */
  wide: boolean;
  locale: Locale;
  d: Dictionary;
}) {
  const levels = group.courses.filter(isLevel);
  const others = group.courses.filter((c) => !isLevel(c));
  return (
    <section className="rounded-2xl border border-line bg-card p-6 md:p-7">
      <div className="flex items-baseline justify-between gap-3 border-b border-line pb-4">
        <h3 className="font-display text-2xl text-ink">{t(group.title, locale)}</h3>
        <span className="shrink-0 text-xs text-ink-3">{d.pricing.coursesCount.replace("{n}", String(group.courses.length))}</span>
      </div>
      <div className={wide ? "grid gap-x-10 md:grid-cols-2" : ""}>
        {levels.length > 0 && <CourseRows courses={levels} locale={locale} />}
        {others.length > 0 && <CourseRows courses={others} locale={locale} />}
      </div>
    </section>
  );
}

function CourseRows({ courses, locale }: { courses: Course[]; locale: Locale }) {
  return (
    <ul className="divide-y divide-line/70">
      {courses.map((course) => (
        <CourseRow key={course.slug} course={course} locale={locale} />
      ))}
    </ul>
  );
}

/** Level badge, name (the level's name for A1–C2, the course title otherwise) and price; links to the course page. */
function CourseRow({ course, locale }: { course: Course; locale: Locale }) {
  const level = CEFR.find((l) => l.code === course.level);
  return (
    <li>
      <Link href={href(locale, `/courses/${course.slug}`)} className="group flex min-h-11 items-center gap-3 py-2.5 text-sm" title={t(course.title, locale)}>
        {level && (
          <span className="inline-flex w-9 shrink-0 justify-center rounded-md border border-line bg-paper py-0.5 text-xs font-semibold text-ink">{course.level}</span>
        )}
        <span className="min-w-0 flex-1 leading-snug text-ink group-hover:underline">{level ? t(level.name, locale) : t(course.title, locale)}</span>
        <span className="shrink-0 font-display text-base text-ink tabular-nums">{formatPrice(course.price!, locale).primary}</span>
      </Link>
    </li>
  );
}
