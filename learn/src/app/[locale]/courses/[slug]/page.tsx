import { Check, Clock, Globe2, Layers, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import { COURSES, courseMinutes, flatLessons, getCategory, getCourse, lessonCount } from "@/content/catalog";
import { inCategory } from "@/content/categories";
import { getDictionary } from "@/lib/dictionary";
import { LOCALES, formatPrice, href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { pricedCourses } from "@/lib/prices";
import { alternates, breadcrumbLd, courseAudience, courseFaq, courseLd, faqLd, graph, ldJson, openGraph, subjectName } from "@/lib/seo";
import { formatDuration } from "@/lib/utils";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => COURSES.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/courses/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const course = getCourse((await params).slug);
  if (!course) return {};
  const lang = subjectName(course.subject, locale);
  const n = lessonCount(course);
  const facts =
    locale === "mn"
      ? ` ${course.modules.length} бүлэг, ${n} хичээл, онлайн, өөрийн хурдаар.`
      : ` ${course.modules.length} modules, ${n} lessons, online and self-paced.`;
  const audience =
    (course.subject ?? "mn") === "mn" ? "" : locale === "mn" ? " Монгол хэлтэй хүмүүст зориулсан." : ` ${lang} for Mongolian speakers.`;
  return {
    title: locale === "mn" ? `${t(course.title, locale)} — онлайн сургалт` : `${t(course.title, locale)} — Online Course`,
    description: `${t(course.subtitle, locale)}${audience}${facts}`,
    alternates: alternates(locale, `/courses/${course.slug}`),
    openGraph: openGraph(locale, { images: [{ url: course.image }] }),
  };
}

export default async function CoursePage({ params }: PageProps<"/[locale]/courses/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const all = await pricedCourses();
  const course = all.find((c) => c.slug === slug);
  if (!course) notFound();
  const d = getDictionary(locale);
  const category = getCategory(course.category)!;
  const unpublished = course.status === "in-development";
  // A local review copy (LEARN_PREVIEW=1, never on Vercel) shows unpublished courses with their lessons.
  const soon = unpublished && !(process.env.LEARN_PREVIEW === "1" && process.env.VERCEL !== "1");
  const price = course.price ? formatPrice(course.price, locale) : null;
  const firstFree = flatLessons(course).find((x) => x.lesson.free && x.lesson.status === "draft");

  const mn = locale === "mn";
  const faq = courseFaq(course, locale);
  const levelOrder = ["Intro", "A1", "A2", "B1", "B2", "C1", "C2"];
  // Related: the neighbouring levels and companion courses in the same language or subject.
  const related = all
    .filter((c) => c.slug !== course.slug && c.status === "published" && inCategory(c, category.slug))
    .sort((a, b) => Math.abs(levelOrder.indexOf(a.level) - levelOrder.indexOf(course.level)) - Math.abs(levelOrder.indexOf(b.level) - levelOrder.indexOf(course.level)))
    .slice(0, 3);
  const jsonLd = graph(
    courseLd(course, locale),
    breadcrumbLd([
      { name: d.nav.explore, path: `/${locale}/explore` },
      { name: t(category.title, locale), path: `/${locale}/${category.slug}` },
      { name: t(course.title, locale), path: `/${locale}/courses/${course.slug}` },
    ]),
    faqLd(faq),
  );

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
              {unpublished && <span className="chip bg-ink text-paper">{d.course.inDevelopment}</span>}
            </div>
            <h1 className="display mt-4 text-4xl text-ink md:text-[3.3rem]">{t(course.title, locale)}</h1>
            <p lang={locale === "en" ? "mn" : "en"} className="mt-3 font-display text-xl text-ink-3">
              {t(course.title, locale === "en" ? "mn" : "en")}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">{t(course.subtitle, locale)}</p>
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
              {/* The lesson-by-lesson curriculum is hidden on course pages (owner, 2026-12-08); only the module outline is shown. */}
              <section>
                <h2 className="display text-3xl text-ink">{mn ? "Хэнд зориулсан бэ" : "Who this course is for"}</h2>
                <div className="mt-4 max-w-2xl space-y-3 text-lg leading-relaxed text-ink-2">
                  {courseAudience(course, locale).map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </section>
              <section>
                <h2 className="display text-3xl text-ink">{mn ? "Сургалтын бүтэц" : "Course structure"}</h2>
                <p className="mt-3 text-ink-3">
                  {mn
                    ? `${course.modules.length} бүлэг, ${lessonCount(course)} хичээл. Онлайн, өөрийн хурдаар.`
                    : `${course.modules.length} modules, ${lessonCount(course)} lessons. Online and self-paced: start any time.`}
                </p>
                <ol className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card">
                  {course.modules.map((m) => (
                    <li key={m.slug} className="flex gap-4 px-5 py-4">
                      <span className="w-6 shrink-0 font-display text-lg text-ink-3">{m.number}</span>
                      <div className="min-w-0">
                        <p className="font-semibold text-ink">{t(m.title, locale)}</p>
                        <p className="mt-1 text-sm text-ink-2">{t(m.summary, locale)}</p>
                      </div>
                      <span className="ml-auto shrink-0 text-sm text-ink-3">
                        {m.lessons.length} {d.course.lessons}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          )}

          <section>
            <h2 className="display text-3xl text-ink">{mn ? "Түгээмэл асуулт" : "Frequently asked questions"}</h2>
            <dl className="mt-6 space-y-6">
              {faq.map((x) => (
                <div key={x.q}>
                  <dt className="font-semibold text-ink">{x.q}</dt>
                  <dd className="mt-1.5 max-w-2xl leading-relaxed text-ink-2">{x.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Shown only once a real teacher is confirmed (course.instructor). */}
          {course.instructor && (
            <section>
              <h2 className="display text-3xl text-ink">{d.course.instructor}</h2>
              <div className="mt-6 flex gap-5 rounded-2xl border border-line bg-card p-6">
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-paper-2">
                  <UserRound className="size-6 text-ink-3" aria-hidden />
                </span>
                <div>
                  <p className="text-lg font-semibold text-ink">{course.instructor.name}</p>
                  <p className="text-sm text-ink-3">{t(course.instructor.role, locale)}</p>
                  <p className="mt-3 text-ink-2">{t(course.instructor.bio, locale)}</p>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Enrollment card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-card p-6">
            {price ? (
              <>
                <p className="text-sm text-ink-3">{d.course.price}</p>
                <p className="mt-1 font-display text-4xl text-ink">{price.primary}</p>
                <p className="mt-2 text-xs text-ink-3">{d.course.oneTime}</p>
              </>
            ) : unpublished ? (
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
              <Row icon={Globe2} label={d.course.taughtIn} value={course.teachingLanguages.map((l) => (l === "en" ? "English" : "Монгол")).join(" · ")} />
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
      {related.length > 0 && (
        <section className="container-page pb-20">
          <h2 className="display text-3xl text-ink">{mn ? "Холбоотой сургалтууд" : "Related courses"}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.slug} course={c} locale={locale} />
            ))}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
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
