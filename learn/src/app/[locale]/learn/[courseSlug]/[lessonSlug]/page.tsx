import { ArrowLeft, ArrowRight, Clock, Lock, PenLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessonClips } from "@/lib/audio";
import { CompleteButton, GuestProgressNote, LessonContent, LessonOutline, LessonQuiz } from "@/components/lesson-player";
import { findLesson, getCourse, toOutline } from "@/content/catalog";
import { backendGet } from "@/lib/backend";
import { getDictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { pricedCourse } from "@/lib/prices";
import { formatDuration } from "@/lib/utils";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/learn/[courseSlug]/[lessonSlug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { courseSlug, lessonSlug } = await params;
  const course = getCourse(courseSlug);
  const found = course && findLesson(course, lessonSlug);
  if (!course || !found) return {};
  return {
    title: `${t(found.lesson.title, locale)} · ${t(course.title, locale)}`,
    description:
      locale === "mn"
        ? `${t(found.lesson.summary, locale)} ${t(course.title, locale)} сургалтын${found.lesson.free ? " үнэгүй" : ""} хичээл, Steppeum Learn.`
        : `${t(found.lesson.summary, locale)} A${found.lesson.free ? " free" : ""} lesson from ${t(course.title, locale)} on Steppeum Learn.`,
    // Locked and unfinished lessons have nothing for search engines to index.
    robots: found.lesson.free && found.lesson.status === "draft" ? undefined : { index: false },
    alternates: alternates(locale, `/learn/${course.slug}/${lessonSlug}`),
  };
}

export default async function LessonPage({ params }: PageProps<"/[locale]/learn/[courseSlug]/[lessonSlug]">) {
  const locale = await resolveLocale(params);
  const { courseSlug, lessonSlug } = await params;
  const course = await pricedCourse(courseSlug);
  // Unpublished courses (levels being written) open only in a local review copy (LEARN_PREVIEW=1, never on Vercel).
  const preview = process.env.LEARN_PREVIEW === "1" && process.env.VERCEL !== "1";
  if (!course || (course.status !== "published" && !preview)) notFound();
  const found = findLesson(course, lessonSlug);
  if (!found) notFound();
  const d = getDictionary(locale);
  const { lesson, module, previous, next, index, total } = found;

  // Access rule, enforced here on the server: free lessons are open to everyone; every other lesson
  // needs an enrollment, which only exists after staff have confirmed the payment. Locked lesson
  // content is never rendered or sent to the browser.
  const access = await backendGet<{ signedIn: boolean; enrolled: boolean }>(`/api/learn/access/${encodeURIComponent(course.slug)}`);
  const enrolled = Boolean(access.data?.enrolled);
  const signedIn = Boolean(access.data?.signedIn);
  // The local review copy opens every lesson, paid or not, so the owner can check everything.
  const locked = !lesson.free && !enrolled && !preview;
  const planned = lesson.status === "planned";
  const price = course.price ? formatPrice(course.price, locale) : null;

  const navLink = (target: typeof previous, dir: "prev" | "next") =>
    target && target.lesson.status !== "planned" ? (
      <Link
        href={href(locale, `/learn/${course.slug}/${target.lesson.slug}`)}
        className={`group flex max-w-[48%] flex-col rounded-2xl border border-line bg-card px-5 py-4 hover:border-line-2 ${dir === "next" ? "ml-auto items-end text-right" : ""}`}
      >
        <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-ink-3 uppercase">
          {dir === "prev" && <ArrowLeft className="size-3.5" aria-hidden />}
          {dir === "prev" ? d.lesson.previous : d.lesson.next}
          {dir === "next" && <ArrowRight className="size-3.5" aria-hidden />}
        </span>
        <span className="mt-1 text-sm font-semibold text-ink">{t(target.lesson.title, locale)}</span>
      </Link>
    ) : (
      <span />
    );

  return (
    <div className="container-page grid gap-12 py-10 lg:grid-cols-[17rem_1fr] lg:py-14">
      <aside className="order-last lg:order-first">
        <div className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:pr-2">
          <Link href={href(locale, `/courses/${course.slug}`)} className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            <ArrowLeft className="size-4" aria-hidden /> {d.lesson.back}
          </Link>
          <LessonOutline course={toOutline(course)} current={lesson.slug} enrolled={enrolled} />
        </div>
      </aside>

      <article className="min-w-0 max-w-3xl">
        <p className="text-sm text-ink-3">
          {d.course.module} {module.number} · {t(module.title, locale)}
        </p>
        <h1 className="display mt-3 text-4xl text-ink md:text-5xl">{t(lesson.title, locale)}</h1>
        <p lang={locale === "en" ? "mn" : "en"} className="mt-2 font-display text-lg text-ink-3">
          {t(lesson.title, locale === "en" ? "mn" : "en")}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-3">
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden /> {formatDuration(lesson.minutes, d.course)}
          </span>
          <span>
            {index + 1} {d.lesson.of} {total}
          </span>
          {lesson.free && <span className="chip bg-accent-soft text-accent">{d.course.free}</span>}
        </div>
        <p className="mt-6 text-lg leading-relaxed text-ink-2">{t(lesson.summary, locale)}</p>

        {planned ? (
          <div className="mt-10 rounded-[1.5rem] border border-dashed border-line-2 px-6 py-14 text-center">
            <PenLine className="mx-auto size-6 text-ink-3" aria-hidden />
            <h2 className="display mt-4 text-2xl text-ink">{d.lesson.plannedTitle}</h2>
            <p className="mx-auto mt-2 max-w-md text-ink-2">{d.lesson.plannedBody}</p>
          </div>
        ) : locked ? (
          <div className="mt-10 rounded-[1.5rem] border border-line bg-card px-6 py-12 text-center">
            <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-paper-2">
              <Lock className="size-5 text-ink-2" aria-hidden />
            </span>
            <h2 className="display mt-5 text-2xl text-ink">{d.lesson.locked}</h2>
            <p className="mx-auto mt-2 max-w-md text-ink-2">{d.lesson.lockedBody}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href={href(locale, `/checkout/${course.slug}`)} className="btn btn-primary">
                {d.course.enroll}
                {price ? ` · ${price.primary}` : ""}
              </Link>
              {signedIn ? (
                <Link href={href(locale, "/explore")} className="btn btn-secondary">
                  {d.nav.explore}
                </Link>
              ) : (
                <Link href={`${href(locale, "/login")}?next=${encodeURIComponent(href(locale, `/learn/${course.slug}/${lesson.slug}`))}`} className="btn btn-secondary">
                  {d.nav.signIn}
                </Link>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="mt-10">
              <LessonContent lesson={lesson} lang={course.subject ?? "mn"} clips={lessonClips(lesson, course.subject ?? "mn")} />
            </div>
            {lesson.quiz && (
              <div className="mt-12">
                <LessonQuiz quiz={lesson.quiz} courseSlug={course.slug} lessonSlug={lesson.slug} />
              </div>
            )}
            <div className="mt-10 flex flex-col items-center border-t border-line pt-10">
              <CompleteButton courseSlug={course.slug} lessonSlug={lesson.slug} />
              <GuestProgressNote />
            </div>
          </>
        )}

        <nav aria-label="Lessons" className="mt-10 flex gap-4">
          {navLink(previous, "prev")}
          {navLink(next, "next")}
        </nav>
      </article>
    </div>
  );
}
