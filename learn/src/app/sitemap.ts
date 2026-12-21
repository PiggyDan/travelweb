import type { MetadataRoute } from "next";
import { CATEGORIES, COURSES, freeLessons } from "@/content/catalog";
import { GUIDES, guideLocales } from "@/content/guides";
import type { Locale } from "@/content/types";
import { LOCALES } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Indexable pages only: every URL here is canonical and has no noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, locales: readonly Locale[] = LOCALES, lastModified?: string) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      ...(lastModified && { lastModified }),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])),
          "x-default": `${site.url}/${locales.includes("en") ? "en" : locales[0]}${path}`,
        },
      },
    }));

  return [
    ...["", "/explore", "/pricing", "/about", "/faq", "/privacy", "/terms", "/languages", "/guides"].flatMap((p) => entry(p)),
    ...CATEGORIES.flatMap((c) => entry(`/${c.slug}`)),
    ...COURSES.filter((c) => c.status === "published").flatMap((c) => entry(`/courses/${c.slug}`)),
    ...GUIDES.flatMap((g) => entry(`/guides/${g.slug}`, guideLocales(g), g.published)),
    ...freeLessons().flatMap((x) => entry(`/learn/${x.course.slug}/${x.lesson.slug}`)),
  ];
}
