import "server-only";
import { mongolianA1 } from "./courses/mongolian-a1";
import { CATEGORIES } from "./categories";
import type { CourseOutline } from "./outline";
import type { Bi, Category, CategorySlug, Course, Lesson, Module } from "./types";

const bi = (en: string, mn: string): Bi => ({ en, mn });

export { CATEGORIES };


/** Courses being written. They appear in the catalogue as "in development" with no price or lessons. */
function inDevelopment(slug: string, category: CategorySlug, title: Bi, subtitle: Bi, image: string, imageAlt: Bi): Course {
  return {
    slug,
    category,
    level: "Intro",
    status: "in-development",
    review: "draft",
    featured: false,
    title,
    subtitle,
    description: subtitle,
    image,
    imageAlt,
    teachingLanguages: ["en", "mn"],
    instructor: null,
    outcomes: [],
    price: null,
    modules: [],
  };
}

export const COURSES: Course[] = [
  mongolianA1,
  inDevelopment(
    "traditional-script-first-steps",
    "script",
    bi("Traditional Mongolian Script: First Steps", "Монгол бичгийн анхны алхам"),
    bi("The letters, their shapes in a word, and reading your first vertical lines.", "Үсэг, үгийн доторх хэлбэр, анхны босоо мөрөө унших."),
    "/images/erdene-zuu-temple.jpg",
    bi("Erdene Zuu monastery", "Эрдэнэ Зуу хийд"),
  ),
  inDevelopment(
    "mongolian-history-introduction",
    "history",
    bi("Mongolian History: An Introduction", "Монголын түүхийн танилцуулга"),
    bi("A clear overview of Mongolian history, from the early steppe peoples to the present.", "Эртний нүүдэлчдээс өнөөг хүртэлх Монголын түүхийн тойм."),
    "/images/eagle-hunter.jpg",
    bi("An eagle hunter in the Altai", "Алтайн бүргэдчин"),
  ),
  inDevelopment(
    "life-in-the-ger",
    "culture",
    bi("Life in the Ger: Customs and Etiquette", "Гэрийн ёс заншил"),
    bi("What to do, and what not to do, as a guest in a Mongolian home.", "Монгол айлд зочлохдоо баримтлах ёс жаяг."),
    "/images/ger-terelj.jpg",
    bi("A ger on the steppe", "Тал дахь гэр"),
  ),
  inDevelopment(
    "mongolian-music-and-arts",
    "arts",
    bi("Mongolian Music and Arts: An Introduction", "Монголын хөгжим, урлагийн танилцуулга"),
    bi("Long song, morin khuur and khöömei: how they sound and what they mean.", "Уртын дуу, морин хуур, хөөмий: тэдгээрийн уянга ба утга."),
    "/images/naadam-musicians.jpg",
    bi("Musicians at Naadam", "Наадмын хөгжимчид"),
  ),
];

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
