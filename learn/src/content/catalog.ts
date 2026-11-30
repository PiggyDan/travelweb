import "server-only";
import { historyIntroduction } from "./courses/history-introduction";
import { lifeInTheGer } from "./courses/life-in-the-ger";
import { mongolianA1 } from "./courses/mongolian-a1";
import { mongolianMusic } from "./courses/mongolian-music";
import { traditionalScript } from "./courses/traditional-script";
import { CATEGORIES } from "./categories";
import type { CourseOutline } from "./outline";
import type { Bi, Category, CategorySlug, Course, Lesson, Module } from "./types";

export { CATEGORIES };

export const COURSES: Course[] = [mongolianA1, traditionalScript, historyIntroduction, lifeInTheGer, mongolianMusic];

/** Every paid course in one order. The backend (app/learn_catalog.py) holds the real price and unlocks each course. */
export const BUNDLE = {
  slug: "all-courses",
  title: { en: "All courses", mn: "Бүх сургалт" } satisfies Bi,
  price: { usd: 100 },
  includes: ["mongolian-for-beginners-a1", "traditional-script-first-steps", "life-in-the-ger", "mongolian-music-and-arts"],
  image: "/images/riders-steppe.jpg",
};

export function bundleCourses(): Course[] {
  return BUNDLE.includes.map((slug) => COURSES.find((c) => c.slug === slug)!).filter(Boolean);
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
