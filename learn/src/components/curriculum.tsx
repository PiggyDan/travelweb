import { ChevronDown, Lock, PlayCircle } from "lucide-react";
import Link from "next/link";
import type { Course, Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { href, t } from "@/lib/i18n";
import { formatDuration } from "@/lib/utils";

/** Modules as native <details>, so it's keyboard- and screen-reader-friendly with no script. */
export function Curriculum({ course, locale }: { course: Course; locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
      {course.modules.map((module, i) => (
        <li key={module.slug}>
          <details className="group" open={i < 2}>
            <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 hover:bg-paper/60 [&::-webkit-details-marker]:hidden">
              <span className="w-8 shrink-0 font-display text-xl text-ochre tabular-nums">{String(module.number).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{t(module.title, locale)}</span>
                <span className="mt-0.5 block text-sm text-ink-3">
                  {module.lessons.length} {d.course.lessons}
                </span>
              </span>
              <ChevronDown className="size-4 shrink-0 text-ink-3 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <ul className="border-t border-line bg-paper/40 py-2">
              {module.lessons.map((lesson) => {
                const planned = lesson.status === "planned";
                const content = (
                  <>
                    {lesson.free ? <PlayCircle className="size-4 shrink-0 text-accent" aria-hidden /> : <Lock className="size-4 shrink-0 text-ink-3" aria-hidden />}
                    <span className={planned ? "flex-1 text-ink-3" : "flex-1 text-ink"}>{t(lesson.title, locale)}</span>
                    {planned ? (
                      <span className="chip bg-paper-2 text-ink-3">{d.course.planned}</span>
                    ) : lesson.free ? (
                      <span className="chip bg-accent-soft text-accent">{d.course.free}</span>
                    ) : null}
                    <span className="w-16 shrink-0 text-right text-xs text-ink-3 tabular-nums">{formatDuration(lesson.minutes, d.course)}</span>
                  </>
                );
                return (
                  <li key={lesson.slug}>
                    {planned ? (
                      <div className="flex items-center gap-3 px-5 py-2.5 pl-[4.25rem] text-sm">{content}</div>
                    ) : (
                      <Link href={href(locale, `/learn/${course.slug}/${lesson.slug}`)} className="flex items-center gap-3 px-5 py-2.5 pl-[4.25rem] text-sm hover:bg-paper-2/60">
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  );
}
