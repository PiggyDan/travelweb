import { ArrowRight, Check, Clock, Lock } from "lucide-react";
import Link from "next/link";
import { lessonCount } from "@/content/catalog";
import { levelPath } from "@/content/levels";
import type { CategorySlug, Course, Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { href, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * The A1–C2 path of one language. Only a published course is a link; a level being written says
 * "In preparation", a level with no course yet says "Coming soon". Nothing is shown as ready before it is.
 */
export function LevelLadder({ courses, category, locale }: { courses: Course[]; category: CategorySlug; locale: Locale }) {
  const d = getDictionary(locale);
  const steps = levelPath(courses, category);
  return (
    <section aria-labelledby="level-path" className="container-page pt-16">
      <h2 id="level-path" className="display text-3xl text-ink">
        {d.languages.pathTitle}
      </h2>
      <p className="mt-3 max-w-2xl text-ink-2">{d.languages.pathLead}</p>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {steps.map((step) => {
          // In a local review copy (LEARN_PREVIEW=1, never on Vercel) levels in preparation open too.
          const preview = process.env.LEARN_PREVIEW === "1" && process.env.VERCEL !== "1";
          const open = (step.state === "available" || (preview && step.state === "in-preparation")) && step.course;
          const body = (
            <>
              <div className="flex items-center justify-between">
                <span className={cn("display text-3xl", open ? "text-accent" : "text-ink-3")}>{step.code}</span>
                {step.state === "available" ? (
                  <Check className="size-5 text-accent" aria-hidden />
                ) : step.state === "in-preparation" ? (
                  <Clock className="size-5 text-ink-3" aria-hidden />
                ) : (
                  <Lock className="size-5 text-ink-3" aria-hidden />
                )}
              </div>
              <p className="mt-3 font-semibold text-ink">{t(step.name, locale)}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{t(step.canDo, locale)}</p>
              <p className={cn("mt-auto pt-4 text-xs font-bold tracking-[0.14em] uppercase", open ? "text-accent" : "text-ink-3")}>
                {step.state === "available" ? (
                  <span className="inline-flex items-center gap-1.5">
                    {d.languages.available}
                    {step.course && ` · ${lessonCount(step.course)} ${d.course.lessons}`}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </span>
                ) : step.state === "in-preparation" ? (
                  d.languages.inPreparation
                ) : (
                  d.languages.comingSoon
                )}
              </p>
            </>
          );
          const box = "flex h-full flex-col rounded-2xl border p-5";
          return (
            <li key={step.code}>
              {open ? (
                <Link href={href(locale, `/courses/${step.course!.slug}`)} className={cn(box, "border-accent/40 bg-card transition-colors hover:border-accent")}>
                  {body}
                </Link>
              ) : (
                <div className={cn(box, "border-dashed border-line-2 bg-paper-2/40")} aria-disabled>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
