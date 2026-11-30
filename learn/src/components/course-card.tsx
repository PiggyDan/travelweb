import Image from "next/image";
import Link from "next/link";
import { lessonCount } from "@/content/catalog";
import type { Course, Locale } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";

export function CourseCard({ course, locale, priority = false }: { course: Course; locale: Locale; priority?: boolean }) {
  const d = getDictionary(locale);
  const soon = course.status === "in-development";
  const price = course.price ? formatPrice(course.price, locale) : null;
  return (
    <Link href={href(locale, `/courses/${course.slug}`)} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-line-2">
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
        <Image
          src={course.image}
          alt={t(course.imageAlt, locale)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          preload={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="chip absolute top-3 left-3 bg-card/95 text-ink">{course.level}</span>
        {soon && <span className="chip absolute top-3 right-3 bg-ink text-paper">{d.course.inDevelopment}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="display text-[1.35rem] text-ink">{t(course.title, locale)}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-2">{t(course.subtitle, locale)}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm">
          <span className="text-ink-3">{soon ? d.course.planned : `${course.modules.length} ${d.course.modules} · ${lessonCount(course)} ${d.course.lessons}`}</span>
          {price ? <span className="font-semibold text-ink">{price.primary}</span> : !soon && <span className="font-semibold text-accent">{d.course.free}</span>}
        </div>
      </div>
    </Link>
  );
}
