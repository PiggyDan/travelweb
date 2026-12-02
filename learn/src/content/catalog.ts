import "server-only";
import { englishA1 } from "./courses/english-a1-part3";
import { englishCulture } from "./courses/english-culture";
import { englishHistory } from "./courses/english-history";
import { historyIntroduction } from "./courses/history-introduction";
import { lifeInTheGer } from "./courses/life-in-the-ger";
import { mongolianA1 } from "./courses/mongolian-a1";
import { mongolianMusic } from "./courses/mongolian-music";
import { traditionalScript } from "./courses/traditional-script";
import { CATEGORIES } from "./categories";
import type { CourseOutline } from "./outline";
import type { Bi, Category, CategorySlug, Course, Lesson, Module } from "./types";

export { CATEGORIES };

export const COURSES: Course[] = [mongolianA1, traditionalScript, historyIntroduction, lifeInTheGer, mongolianMusic, englishA1, englishCulture, englishHistory];

export interface Bundle {
  slug: string;
  title: Bi;
  body: Bi;
  cta: Bi;
  price: { usd: number; mnt?: number };
  includes: string[];
  image: string;
}

/** Course bundles. The backend (app/learn_catalog.py) holds the real price and unlocks each course. */
export const BUNDLES: Bundle[] = [
  {
    slug: "all-courses",
    title: { en: "All courses", mn: "Бүх сургалт" },
    body: { en: "Every paid Mongolian course in one payment, with lifetime access to each.", mn: "Монголын бүх төлбөртэй сургалт нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all courses", mn: "Бүх сургалтыг авах" },
    // ₮345,000 ≈ $100 at the rate the single-course tögrög prices use (about ₮3,460 per $).
    price: { usd: 100, mnt: 345000 },
    includes: ["mongolian-for-beginners-a1", "traditional-script-first-steps", "life-in-the-ger", "mongolian-music-and-arts"],
    image: "/images/riders-steppe.jpg",
  },
  {
    slug: "english-starter",
    title: { en: "English starter pack", mn: "Англи хэлний багц" },
    body: { en: "English for Beginners and the culture course together, with lifetime access. The history course is free.", mn: "Англи хэлний анхан шат болон соёлын сургалт хамтдаа, хугацаагүй эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get the English pack", mn: "Англи хэлний багц авах" },
    // Owner's choice (2026-12-02): $39 + $15 separately, $49 together.
    price: { usd: 49, mnt: 169000 },
    includes: ["english-for-beginners-a1", "english-speaking-world-culture"],
    image: "/images/english/london-thames.jpg",
  },
];

/** The original all-courses bundle. */
export const BUNDLE = BUNDLES[0]!;

export function getBundle(slug: string): Bundle | undefined {
  return BUNDLES.find((b) => b.slug === slug);
}

export function bundleCourses(bundle: Bundle = BUNDLE): Course[] {
  return bundle.includes.map((slug) => COURSES.find((c) => c.slug === slug)!).filter(Boolean);
}

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function coursesIn(category: CategorySlug): Course[] {
  return COURSES.filter((c) => c.category === category);
}

/** All lessons of a course in reading order, with their module. */
export function flatLessons(course: Course): { module: Module; lesson: Lesson }[] {
  return course.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
}

export function findLesson(course: Course, lessonSlug: string) {
  const all = flatLessons(course);
  const index = all.findIndex((x) => x.lesson.slug === lessonSlug);
  if (index === -1) return null;
  return { ...all[index]!, previous: all[index - 1] ?? null, next: all[index + 1] ?? null, index, total: all.length };
}

export function lessonCount(course: Course) {
  return flatLessons(course).length;
}

export function writtenLessonCount(course: Course) {
  return flatLessons(course).filter((x) => x.lesson.status === "draft").length;
}

export function courseMinutes(course: Course) {
  return flatLessons(course).reduce((sum, x) => sum + x.lesson.minutes, 0);
}

/** Free lessons across every published course. */
export function freeLessons() {
  return COURSES.filter((c) => c.status === "published").flatMap((course) =>
    flatLessons(course)
      .filter((x) => x.lesson.free && x.lesson.status === "draft")
      .map((x) => ({ course, ...x })),
  );
}

/**
 * What client components may receive: titles, summaries and access flags, never lesson bodies,
 * vocabulary or quiz answers. Paid lesson content only ever leaves the server for enrolled students.
 */
export function toOutline(course: Course): CourseOutline {
  const { modules, ...rest } = course;
  return {
    ...rest,
    modules: modules.map((m) => ({
      slug: m.slug,
      number: m.number,
      title: m.title,
      summary: m.summary,
      lessons: m.lessons.map((l) => ({ slug: l.slug, title: l.title, summary: l.summary, minutes: l.minutes, free: l.free, status: l.status })),
    })),
  };
}
