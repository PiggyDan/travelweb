import { Check, Landmark } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { CATEGORIES, LANGUAGE_SLUGS } from "@/content/categories";
import { CEFR } from "@/content/levels";
import type { Bi, Course } from "@/content/types";

import { getDictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { pricedBundles, pricedCourses } from "@/lib/prices";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: getDictionary(locale).nav.pricing,
    alternates: { canonical: `/${locale}/pricing` },
  };
}

const LEVEL_ORDER = CEFR.map((l) => l.code as string);

/** Paid courses grouped by language: Mongolian first (language, script, culture, arts, history), then each world language. */
function groupByLanguage(
  courses: Course[],
): { key: string; title: Bi; courses: Course[] }[] {
  const groups = [
    {
      key: "mongolian",
      title: { en: "Mongolian", mn: "Монгол" } as Bi,
      match: (c: Course) => !LANGUAGE_SLUGS.includes(c.category),
    },
    ...LANGUAGE_SLUGS.map((slug) => ({
      key: slug,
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
    .map((g) => ({
      key: g.key,
      title: g.title,
      courses: courses.filter(g.match).sort((a, b) => rank(a) - rank(b)),
    }))
    .filter((g) => g.courses.length > 0);
}

/** The language tab a pack belongs to: the language of its courses, Mongolian for everything else. */
function bundleLanguage(courses: Course[]): string {
  const lang = courses
    .map((c) => c.category)
    .find((c) => LANGUAGE_SLUGS.includes(c));
  return lang ?? "mongolian";
}

/** Short row label: the level name for A1–C2 courses, the full title for the others. */
function rowLabel(course: Course, locale: "en" | "mn") {
  const level = CEFR.find((l) => l.code === course.level);
  return level ? t(level.name, locale) : t(course.title, locale);
}

export default async function PricingPage({
  params,
  searchParams,
}: PageProps<"/[locale]/pricing">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const [courses, allBundles, query] = await Promise.all([
    pricedCourses(),
    pricedBundles(),
    searchParams,
  ]);
  const paid = courses.filter((c) => c.status === "published" && c.price);
  const groups = groupByLanguage(paid);
  // The language picked in the tabs (?lang=…); Mongolian by default.
  const wanted = typeof query.lang === "string" ? query.lang : "mongolian";
  const group = groups.find((g) => g.key === wanted) ?? groups[0];
  const bundles = allBundles.filter(
    (b) => bundleLanguage(b.courses) === group.key,
  );
  const levels = group.courses.filter((c) => LEVEL_ORDER.includes(c.level));
  const others = group.courses.filter((c) => !LEVEL_ORDER.includes(c.level));

  return (
    <>
      <PageIntro title={d.pricing.title} lead={d.pricing.lead} />
      <div className="container-page">
        <nav
          aria-label={d.pricing.chooseLanguage}
          className="-mx-4 overflow-x-auto px-4 pb-1"
        >
          <ul className="flex w-max gap-2">
            {groups.map((g) => {
              const active = g.key === group.key;
              return (
                <li key={g.key}>
                  <Link
                    href={`${href(locale, "/pricing")}?lang=${g.key}`}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-card text-ink hover:border-ink"
                    }`}
                  >
                    {t(g.title, locale)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {bundles.length > 0 && (
          <section aria-labelledby="packs" className="mt-10">
            <div className="max-w-2xl">
              <h2
                id="packs"
                className="font-display text-2xl text-ink md:text-3xl"
              >
                {d.pricing.packsTitle}
              </h2>
              <p className="mt-2 text-ink-2">{d.pricing.packsLead}</p>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {bundles.map((bundle) => {
                // Saving in the currency shown: tögrög on the Mongolian site when the bundle has a tögrög price.
                const mnt =
                  locale === "mn" &&
                  bundle.price.mnt &&
                  bundle.courses.every((c) => c.price?.mnt);
                const separately = bundle.courses.reduce(
                  (sum, c) => sum + ((mnt ? c.price?.mnt : c.price?.usd) ?? 0),
                  0,
                );
                const own = (mnt ? bundle.price.mnt : bundle.price.usd) ?? 0;
                const saving =
                  separately > own
                    ? formatPrice(
                        mnt
                          ? { usd: 0, mnt: separately - own }
                          : { usd: separately - own },
                        locale,
                      ).primary
                    : null;
                return (
                  <div
                    key={bundle.slug}
                    className="flex flex-col rounded-2xl border border-line bg-ink p-7 text-paper"
                  >
                    <h3 className="text-lg font-semibold">
                      {t(bundle.title, locale)}
                    </h3>
                    <p className="mt-4 font-display text-5xl">
                      {formatPrice(bundle.price, locale).primary}
                    </p>
                    {saving && (
                      <p className="mt-2 text-sm text-paper/75">
                        {d.pricing.bundleSave.replace("{amount}", saving)}
                      </p>
                    )}
                    <p className="mt-4 text-sm leading-relaxed text-paper/85">
                      {t(bundle.body, locale)}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-paper/15 pt-5 text-sm">
                      {bundle.courses.map((course) => (
                        <li key={course.slug} className="flex gap-2">
                          <Check
                            className="mt-0.5 size-4 shrink-0"
                            aria-hidden
                          />{" "}
                          {t(course.title, locale)}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <Link
                        href={href(locale, `/checkout/${bundle.slug}`)}
                        className="btn w-full bg-paper text-ink hover:bg-paper-2"
                      >
                        {t(bundle.cta, locale)}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section aria-labelledby="single" className="mt-14">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2
                id="single"
                className="font-display text-2xl text-ink md:text-3xl"
              >
                {d.pricing.singleTitle}
              </h2>
              <p className="mt-2 text-ink-2">{d.pricing.singleLead}</p>
            </div>
            <p className="flex items-center gap-2 text-sm text-ink-2">
              <Check className="size-4 text-good" aria-hidden />{" "}
              {d.course.oneTime}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-card p-6">
            <GroupHeader
              title={t(group.title, locale)}
              count={d.pricing.coursesCount.replace(
                "{n}",
                String(group.courses.length),
              )}
            />
            <div className="grid gap-x-10 md:grid-cols-2">
              <CourseRows courses={levels} locale={locale} />
              <CourseRows courses={others} locale={locale} />
            </div>
          </div>
        </section>

        <section className="mt-12 flex gap-5 rounded-2xl border border-line bg-paper-2/60 p-6 md:p-8">
          <Landmark className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
          <div>
            <h2 className="text-lg font-semibold text-ink">
              {d.pricing.payment}
            </h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">
              {d.pricing.paymentBody}
            </p>
            <p className="mt-2 max-w-3xl text-sm text-ink-3">
              {d.pricing.rateNote}
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

function GroupHeader({ title, count }: { title: string; count: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      <span className="text-xs text-ink-3">{count}</span>
    </div>
  );
}

function CourseRows({
  courses,
  locale,
}: {
  courses: Course[];
  locale: "en" | "mn";
}) {
  return (
    <ul className="divide-y divide-line/70">
      {courses.map((course) => {
        const isLevel = LEVEL_ORDER.includes(course.level);
        return (
          <li key={course.slug}>
            <Link
              href={href(locale, `/courses/${course.slug}`)}
              className="group flex items-center gap-3 py-2.5 text-sm"
              title={t(course.title, locale)}
            >
              {isLevel && (
                <span className="inline-flex w-9 shrink-0 justify-center rounded-md bg-paper-2 py-0.5 text-xs font-semibold text-ink">
                  {course.level}
                </span>
              )}
              <span className="min-w-0 flex-1 leading-snug text-ink group-hover:underline">
                {rowLabel(course, locale)}
              </span>
              <span className="shrink-0 font-medium tabular-nums text-ink">
                {formatPrice(course.price!, locale).primary}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
