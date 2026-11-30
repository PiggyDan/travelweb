import { Check, Clock, Globe2, Layers, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Curriculum } from "@/components/curriculum";
import { DraftNotice } from "@/components/draft-notice";
import { COURSES, courseMinutes, flatLessons, getCategory, getCourse, lessonCount, writtenLessonCount } from "@/content/catalog";
import { getDictionary } from "@/lib/dictionary";
import { LOCALES, formatPrice, href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { site } from "@/lib/site";
import { formatDuration } from "@/lib/utils";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => COURSES.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/courses/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const course = getCourse((await params).slug);
  if (!course) return {};
  return {
    title: t(course.title, locale),
    description: t(course.subtitle, locale),
    alternates: { canonical: `/${locale}/courses/${course.slug}`, languages: { en: `/en/courses/${course.slug}`, mn: `/mn/courses/${course.slug}` } },
    openGraph: { images: [{ url: course.image }] },
  };
}

export default async function CoursePage({ params }: PageProps<"/[locale]/courses/[slug]">) {
  const locale = await resolveLocale(params);
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const d = getDictionary(locale);
  const category = getCategory(course.category)!;
  const soon = course.status === "in-development";
  const price = course.price ? formatPrice(course.price, locale) : null;
  const firstFree = flatLessons(course).find((x) => x.lesson.free && x.lesson.status === "draft");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t(course.title, locale),
    description: t(course.description, locale),
    inLanguage: course.teachingLanguages,
    provider: { "@type": "Organization", name: "STEPPEUM", sameAs: site.mainSite },
    ...(course.price && { offers: { "@type": "Offer", price: course.price.usd, priceCurrency: "USD", category: "Paid" } }),
  };

  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
              <Link href={href(locale, "/explore")} className="hover:text-ink">
                {d.nav.explore}
              </Link>
              <span className="mx-2">/</span>
              <Link href={href(locale, `/${category.slug}`)} className="hover:text-ink">
                {t(category.title, locale)}
              </Link>
            </nav>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip bg-accent-soft text-accent">{course.level}</span>
              {soon && <span className="chip bg-ink text-paper">{d.course.inDevelopment}</span>}
            </div>
            <h1 className="display mt-4 text-4xl text-ink md:text-[3.3rem]">{t(course.title, locale)}</h1>
            <p lang={locale === "en" ? "mn" : "en"} className="mt-3 font-display text-xl text-ink-3">
              {t(course.title, locale === "en" ? "mn" : "en")}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">{t(course.subtitle, locale)}</p>
            {course.review === "draft" && !soon && <DraftNotice locale={locale} className="mt-7 max-w-xl" />}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-paper-2">
            <Image src={course.image} alt={t(course.imageAlt, locale)} fill preload sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-14">
          <section>
            <h2 className="display text-3xl text-ink">{d.course.about}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">{t(course.description, locale)}</p>
          </section>

          {soon ? (
            <p className="rounded-2xl border border-dashed border-line-2 px-6 py-12 text-center text-ink-2">{d.course.inDevelopmentBody}</p>
          ) : (
            <>
              <section>
                <h2 className="display text-3xl text-ink">{d.course.outcomes}</h2>
                <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {course.outcomes.map((o) => (
                    <li key={o.en} className="flex gap-3 text-ink-2">
                      <Check className="mt-1 size-4 shrink-0 text-good" aria-hidden />
                      <span>{t(o, locale)}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 className="display text-3xl text-ink">{d.course.curriculum}</h2>
                  <p className="text-sm text-ink-3">
                    {course.modules.length} {d.course.modules} · {lessonCount(course)} {d.course.lessons} · {writtenLessonCount(course)} {d.course.written}
                  </p>
                </div>
                <div className="mt-6">
                  <Curriculum course={course} locale={locale} />
                </div>
              </section>
            </>
          )}

          <section>
            <h2 className="display text-3xl text-ink">{d.course.instructor}</h2>
            <div className="mt-6 flex gap-5 rounded-2xl border border-line bg-card p-6">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-paper-2">
                <UserRound className="size-6 text-ink-3" aria-hidden />
              </span>
              {course.instructor ? (
                <div>
                  <p className="text-lg font-semibold text-ink">{course.instructor.name}</p>
                  <p className="text-sm text-ink-3">{t(course.instructor.role, locale)}</p>
                  <p className="mt-3 text-ink-2">{t(course.instructor.bio, locale)}</p>
                </div>
              ) : (
                <div>
                  <p className="text-lg font-semibold text-ink">{d.course.instructorTba}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{d.course.instructorTbaBody}</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Enrollment card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-card p-6">
            {price ? (
              <>
                <p className="text-sm text-ink-3">{d.course.price}</p>
                <p className="mt-1 font-display text-4xl text-ink">{price.primary}</p>
                <p className="text-sm text-ink-3">{price.secondary}</p>
                <p className="mt-2 text-xs text-ink-3">{d.course.oneTime}</p>
              </>
            ) : soon ? (
              <p className="font-display text-2xl text-ink">{d.course.inDevelopment}</p>
            ) : (
              <>
                <p className="font-display text-4xl text-ink">{d.course.free}</p>
                <p className="mt-2 text-xs text-ink-3">{d.course.freeCourse}</p>
              </>
            )}
            <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
              <Row icon={Layers} label={d.course.level} value={course.level} />
              {!soon && <Row icon={Clock} label={d.course.duration} value={formatDuration(courseMinutes(course), d.course)} />}
              {!soon && <Row icon={Layers} label={d.course.modules} value={`${course.modules.length} · ${lessonCount(course)} ${d.course.lessons}`} />}
              <Row icon={Globe2} label={d.course.taughtIn} value="English · Монгол" />
            </dl>
            {!soon && (
              <div className="mt-6 space-y-2.5">
                {price ? (
                  <Link href={href(locale, `/checkout/${course.slug}`)} className="btn btn-primary w-full">
                    {d.course.enroll}
                  </Link>
                ) : (
                  firstFree && (
                    <Link href={href(locale, `/learn/${course.slug}/${firstFree.lesson.slug}`)} className="btn btn-primary w-full">
                      {d.course.startCourse}
                    </Link>
                  )
                )}
                {price && firstFree && (
                  <Link href={href(locale, `/learn/${course.slug}/${firstFree.lesson.slug}`)} className="btn btn-secondary w-full">
                    {d.course.startFree}
                  </Link>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

function Row({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="size-4 text-ink-3" aria-hidden />
      <dt className="text-ink-3">{label}</dt>
      <dd className="ml-auto text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
