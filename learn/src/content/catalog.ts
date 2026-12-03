import "server-only";
import { chineseA1 } from "./courses/chinese-a1-part2";
import { chineseCulture, chineseHistory } from "./courses/chinese-culture-history";
import { dutchA1 } from "./courses/dutch-a1";
import { dutchCulture, dutchHistory } from "./courses/dutch-culture-history";
import { englishA1 } from "./courses/english-a1-part3";
import { germanA1 } from "./courses/german-a1";
import { germanCulture, germanHistory } from "./courses/german-culture-history";
import { spanishA1 } from "./courses/spanish-a1";
import { spanishCulture, spanishHistory } from "./courses/spanish-culture-history";
import { koreanA1 } from "./courses/korean-a1";
import { koreanCulture, koreanHistory } from "./courses/korean-culture-history";
import { russianA1 } from "./courses/russian-a1";
import { russianCulture, russianHistory } from "./courses/russian-culture-history";
import { englishCulture } from "./courses/english-culture";
import { englishHistory } from "./courses/english-history";
import { historyIntroduction } from "./courses/history-introduction";
import { lifeInTheGer } from "./courses/life-in-the-ger";
import { mongolianA1 } from "./courses/mongolian-a1";
import { chineseArt, englishArt, koreanArt, russianArt } from "./courses/art-courses-1";
import { dutchArt, germanArt, spanishArt } from "./courses/art-courses-2";
import { mongolianMusic } from "./courses/mongolian-music";
import { traditionalScript } from "./courses/traditional-script";
import { CATEGORIES, inCategory } from "./categories";
import type { CourseOutline } from "./outline";
import type { Bi, Category, CategorySlug, Course, Lesson, Module } from "./types";

export { CATEGORIES };

export const COURSES: Course[] = [mongolianA1, traditionalScript, historyIntroduction, lifeInTheGer, mongolianMusic, englishA1, englishCulture, englishHistory, englishArt,
  chineseA1, chineseCulture, chineseHistory, chineseArt, koreanA1, koreanCulture, koreanHistory, koreanArt, russianA1, russianCulture, russianHistory, russianArt,
  germanA1, germanCulture, germanHistory, germanArt, dutchA1, dutchCulture, dutchHistory, dutchArt, spanishA1, spanishCulture, spanishHistory, spanishArt];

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
    title: { en: "All English courses", mn: "Англи хэлний бүх сургалт" },
    body: { en: "Every paid English course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Англи хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all English courses", mn: "Англи хэлний бүх сургалтыг авах" },
    // Owner's choice (2026-12-03), like the Mongolian pack: $39 + $15 + $30 = $84 separately, $80 together.
    price: { usd: 80, mnt: 276000 },
    includes: ["english-for-beginners-a1", "english-speaking-world-culture", "british-art-and-music"],
    image: "/images/english/london-thames.jpg",
  },
  {
    slug: "chinese-starter",
    title: { en: "All Chinese courses", mn: "Хятад хэлний бүх сургалт" },
    body: { en: "Every paid Chinese course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Хятад хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all Chinese courses", mn: "Хятад хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["chinese-for-beginners-a1", "chinese-culture-and-customs", "chinese-art"],
    image: "/images/chinese/hutong.jpg",
  },
  {
    slug: "korean-starter",
    title: { en: "All Korean courses", mn: "Солонгос хэлний бүх сургалт" },
    body: { en: "Every paid Korean course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Солонгос хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all Korean courses", mn: "Солонгос хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["korean-for-beginners-a1", "korean-culture-and-customs", "korean-art"],
    image: "/images/korean/seoul-han-river.jpg",
  },
  {
    slug: "russian-starter",
    title: { en: "All Russian courses", mn: "Орос хэлний бүх сургалт" },
    body: { en: "Every paid Russian course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Орос хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all Russian courses", mn: "Орос хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["russian-for-beginners-a1", "russian-culture-and-customs", "russian-art"],
    image: "/images/russian/kremlin-river.jpg",
  },
  {
    slug: "german-starter",
    title: { en: "All German courses", mn: "Герман хэлний бүх сургалт" },
    body: { en: "Every paid German course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Герман хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all German courses", mn: "Герман хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["german-for-beginners-a1", "german-culture-and-customs", "german-art-and-music"],
    image: "/images/german/neuschwanstein.jpg",
  },
  {
    slug: "dutch-starter",
    title: { en: "All Dutch courses", mn: "Голланд хэлний бүх сургалт" },
    body: { en: "Every paid Dutch course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Голланд хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all Dutch courses", mn: "Голланд хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["dutch-for-beginners-a1", "dutch-culture-and-customs", "dutch-art"],
    image: "/images/dutch/tulips-monet.jpg",
  },
  {
    slug: "spanish-starter",
    title: { en: "All Spanish courses", mn: "Испани хэлний бүх сургалт" },
    body: { en: "Every paid Spanish course in one payment: the beginner course, the culture course and the art course, with lifetime access to each. The history course is free.", mn: "Испани хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлагийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй. Түүхийн сургалт үнэгүй." },
    cta: { en: "Get all Spanish courses", mn: "Испани хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["spanish-for-beginners-a1", "spanish-culture-and-customs", "spanish-art"],
    image: "/images/spanish/plaza-de-espana.jpg",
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
  return COURSES.filter((c) => inCategory(c, category));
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
