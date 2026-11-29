import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { freeLessons } from "@/content/catalog";
import { getDictionary } from "@/lib/dictionary";
import { href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { formatDuration } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/free-lessons">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return { title: getDictionary(locale).nav.free, alternates: { canonical: `/${locale}/free-lessons` } };
}

export default async function FreeLessonsPage({ params }: PageProps<"/[locale]/free-lessons">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const lessons = freeLessons();
  return (
    <>
      <PageIntro title={d.home.freeTitle} lead={d.home.freeBody} />
      <div className="container-page">
        <ul className="grid gap-4 md:grid-cols-2">
          {lessons.map(({ course, module, lesson }) => (
            <li key={`${course.slug}/${lesson.slug}`}>
              <Link href={href(locale, `/learn/${course.slug}/${lesson.slug}`)} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-2">
                <span className="text-xs font-semibold tracking-wide text-ink-3 uppercase">
                  {t(course.title, locale)} · {d.course.module} {module.number}
                </span>
                <span className="display mt-3 text-2xl text-ink">{t(lesson.title, locale)}</span>
                <span className="mt-2 text-sm leading-relaxed text-ink-2">{t(lesson.summary, locale)}</span>
                <span className="mt-auto flex items-center justify-between pt-5 text-sm">
                  <span className="text-ink-3">
                    {formatDuration(lesson.minutes, d.course)}
                    {lesson.quiz ? ` · ${d.lesson.quiz}` : ""}
                  </span>
                  <ArrowRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
