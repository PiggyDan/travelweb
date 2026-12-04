import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import { CATEGORIES, getCategory } from "@/content/catalog";
import { inCategory, isLanguageCategory } from "@/content/categories";
import { LevelLadder } from "@/components/level-ladder";
import { pricedCourses } from "@/lib/prices";
import { getDictionary } from "@/lib/dictionary";
import { LOCALES, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

/** /language, /culture, /history, /script, /arts. Only these five; anything else is a 404. */
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CATEGORIES.map((c) => ({ locale, category: c.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/[category]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const category = getCategory((await params).category);
  if (!category) return {};
  return { title: t(category.title, locale), description: t(category.description, locale), alternates: { canonical: `/${locale}/${category.slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/[locale]/[category]">) {
  const locale = await resolveLocale(params);
  const category = getCategory((await params).category);
  if (!category) notFound();
  const d = getDictionary(locale);
  const courses = (await pricedCourses()).filter((c) => inCategory(c, category.slug));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <Image src={category.image} alt={t(category.imageAlt, locale)} fill preload sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/50 to-transparent" aria-hidden />
        <div className="container-page py-24 md:py-32">
          <p className="text-xs font-bold tracking-[0.18em] text-paper/75 uppercase">{t(category.tagline, locale)}</p>
          <h1 className="display mt-4 max-w-2xl text-5xl md:text-6xl">{t(category.title, locale)}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">{t(category.description, locale)}</p>
        </div>
      </section>
      {(category.slug === "language" || isLanguageCategory(category.slug)) && <LevelLadder courses={courses} category={category.slug} locale={locale} />}
      <section className="container-page py-16">
        <h2 className="display text-3xl text-ink">{d.explore.title}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}
