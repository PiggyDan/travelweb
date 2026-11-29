import type { MetadataRoute } from "next";
import { CATEGORIES, COURSES, freeLessons } from "@/content/catalog";
import { LOCALES } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/explore",
    "/free-lessons",
    "/pricing",
    "/about",
    ...CATEGORIES.map((c) => `/${c.slug}`),
    ...COURSES.map((c) => `/courses/${c.slug}`),
    ...freeLessons().map((x) => `/learn/${x.course.slug}/${x.lesson.slug}`),
  ];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${site.url}/${l}${path}`])) },
    })),
  );
}
