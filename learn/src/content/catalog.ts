import "server-only";
import { chineseA1 } from "./courses/chinese-a1-part2";
import { chineseCulture, chineseHistory } from "./courses/chinese-culture-history";
import { japaneseA1 } from "./courses/japanese-a1";
import { japaneseA2 } from "./courses/japanese-a2";
import { japaneseB1 } from "./courses/japanese-b1";
import { japaneseB2 } from "./courses/japanese-b2";
import { japaneseC1 } from "./courses/japanese-c1";
import { japaneseC2 } from "./courses/japanese-c2";
import { japaneseCulture, japaneseHistory } from "./courses/japanese-culture-history";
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
import { mongolianA2 } from "./courses/mongolian-a2";
import { chineseA2 } from "./courses/chinese-a2";
import { englishA2 } from "./courses/english-a2";
import { germanA2 } from "./courses/german-a2";
import { koreanA2 } from "./courses/korean-a2";
import { russianA2 } from "./courses/russian-a2";
import { spanishA2 } from "./courses/spanish-a2";
import { spanishB1 } from "./courses/spanish-b1";
import { englishB1 } from "./courses/english-b1";
import { koreanB1 } from "./courses/korean-b1";
import { chineseB1 } from "./courses/chinese-b1";
import { chineseB2 } from "./courses/chinese-b2";
import { chineseC1 } from "./courses/chinese-c1";
import { chineseC2 } from "./courses/chinese-c2";
import { germanB1 } from "./courses/german-b1";
import { germanB2 } from "./courses/german-b2";
import { germanC1 } from "./courses/german-c1";
import { germanC2 } from "./courses/german-c2";
import { mongolianB1 } from "./courses/mongolian-b1";
import { mongolianB2 } from "./courses/mongolian-b2";
import { mongolianC1 } from "./courses/mongolian-c1";
import { mongolianC2 } from "./courses/mongolian-c2";
import { russianB1 } from "./courses/russian-b1";
import { russianB2 } from "./courses/russian-b2";
import { russianC1 } from "./courses/russian-c1";
import { russianC2 } from "./courses/russian-c2";
import { koreanB2 } from "./courses/korean-b2";
import { koreanC1 } from "./courses/korean-c1";
import { koreanC2 } from "./courses/korean-c2";
import { englishB2 } from "./courses/english-b2";
import { englishC1 } from "./courses/english-c1";
import { englishC2 } from "./courses/english-c2";
import { spanishB2 } from "./courses/spanish-b2";
import { spanishC1 } from "./courses/spanish-c1";
import { spanishC2 } from "./courses/spanish-c2";
import { chineseArt, englishArt, koreanArt, russianArt } from "./courses/art-courses-1";
import { germanArt, japaneseArt, spanishArt } from "./courses/art-courses-2";
import { frenchA1 } from "./courses/french-a1";
import { frenchA2 } from "./courses/french-a2";
import { frenchB1 } from "./courses/french-b1";
import { frenchB2 } from "./courses/french-b2";
import { frenchC1 } from "./courses/french-c1";
import { frenchC2 } from "./courses/french-c2";
import { frenchArt } from "./courses/french-art";
import { frenchCulture, frenchHistory } from "./courses/french-culture-history";
import { mongolianMusic } from "./courses/mongolian-music";
import { traditionalScript } from "./courses/traditional-script";
import { CATEGORIES, inCategory } from "./categories";
import type { CourseOutline } from "./outline";
import type { Bi, Category, CategorySlug, Course, Lesson, Module } from "./types";

export { CATEGORIES };

export const COURSES: Course[] = [mongolianA1, mongolianA2, mongolianB1, mongolianB2, mongolianC1, mongolianC2, traditionalScript, historyIntroduction, lifeInTheGer, mongolianMusic, englishA1, englishA2, englishB1, englishB2, englishC1, englishC2, englishCulture, englishHistory, englishArt,
  chineseA1, chineseA2, chineseB1, chineseB2, chineseC1, chineseC2, chineseCulture, chineseHistory, chineseArt, koreanA1, koreanA2, koreanB1, koreanB2, koreanC1, koreanC2, koreanCulture, koreanHistory, koreanArt, russianA1, russianA2, russianB1, russianB2, russianC1, russianC2, russianCulture, russianHistory, russianArt,
  germanA1, germanA2, germanB1, germanB2, germanC1, germanC2, germanCulture, germanHistory, germanArt, japaneseA1, japaneseA2, japaneseB1, japaneseB2, japaneseC1, japaneseC2, japaneseCulture, japaneseHistory, japaneseArt, spanishA1, spanishA2, spanishB1, spanishB2, spanishC1, spanishC2, spanishCulture, spanishHistory, spanishArt,
  frenchA1, frenchA2, frenchB1, frenchB2, frenchC1, frenchC2, frenchCulture, frenchHistory, frenchArt];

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
    slug: "mongolian-all-levels",
    title: { en: "Mongolian Languages", mn: "Монгол хэл, бүх түвшин" },
    body: { en: "Every Mongolian language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Монгол хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $150 separately, $130 together.
    price: { usd: 130, mnt: 450000 },
    includes: ["mongolian-for-beginners-a1", "mongolian-elementary-a2", "mongolian-intermediate-b1", "mongolian-upper-intermediate-b2", "mongolian-advanced-c1", "mongolian-mastery-c2"],
    image: "/images/naadam-ceremony.jpg",
  },
  {
    slug: "all-courses",
    title: { en: "Mongolian Courses", mn: "Монголын бүх сургалт" },
    body: { en: "Every paid Mongolian course in one payment, with lifetime access to each.", mn: "Монголын бүх төлбөртэй сургалт нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all courses", mn: "Бүх сургалтыг авах" },
    // Owner's price (2026-12-08): $80 (was $100). ₮ at about ₮3,460 per $.
    price: { usd: 80, mnt: 276000 },
    includes: ["mongolian-for-beginners-a1", "traditional-script-first-steps", "life-in-the-ger", "mongolian-music-and-arts", "mongolian-history-introduction"],
    image: "/images/riders-steppe.jpg",
  },
  {
    slug: "english-all-levels",
    title: { en: "English Languages", mn: "Англи хэл, бүх түвшин" },
    body: { en: "Every English language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Англи хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $150 separately, $130 together.
    price: { usd: 130, mnt: 450000 },
    includes: ["english-for-beginners-a1", "english-elementary-a2", "english-intermediate-b1", "english-upper-intermediate-b2", "english-advanced-c1", "english-mastery-c2"],
    image: "/images/english/london-thames.jpg",
  },
  {
    slug: "english-starter",
    title: { en: "All English courses", mn: "Англи хэлний бүх сургалт" },
    body: { en: "Every paid English course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Англи хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all English courses", mn: "Англи хэлний бүх сургалтыг авах" },
    // Owner's choice (2026-12-03), like the Mongolian pack: $25 + $15 + $30 + $15 = $85 separately, $80 together.
    price: { usd: 80, mnt: 276000 },
    includes: ["english-for-beginners-a1", "english-speaking-world-culture", "british-art-and-music", "story-of-english-introduction"],
    image: "/images/english/london-thames.jpg",
  },
  {
    slug: "chinese-all-levels",
    title: { en: "Chinese Languages", mn: "Хятад хэл, бүх түвшин" },
    body: { en: "Every Chinese language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Хятад хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $150 separately, $130 together.
    price: { usd: 130, mnt: 450000 },
    includes: ["chinese-for-beginners-a1", "chinese-elementary-a2", "chinese-intermediate-b1", "chinese-upper-intermediate-b2", "chinese-advanced-c1", "chinese-mastery-c2"],
    image: "/images/chinese/great-wall.jpg",
  },
  {
    slug: "chinese-starter",
    title: { en: "All Chinese courses", mn: "Хятад хэлний бүх сургалт" },
    body: { en: "Every paid Chinese course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Хятад хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all Chinese courses", mn: "Хятад хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["chinese-for-beginners-a1", "chinese-culture-and-customs", "chinese-art", "chinese-history-introduction"],
    image: "/images/chinese/hutong.jpg",
  },
  {
    slug: "korean-all-levels",
    title: { en: "Korean Languages", mn: "Солонгос хэл, бүх түвшин" },
    body: { en: "Every Korean language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Солонгос хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $150 separately, $130 together.
    price: { usd: 130, mnt: 450000 },
    includes: ["korean-for-beginners-a1", "korean-elementary-a2", "korean-intermediate-b1", "korean-upper-intermediate-b2", "korean-advanced-c1", "korean-mastery-c2"],
    image: "/images/korean/seoul-han-river.jpg",
  },
  {
    slug: "korean-starter",
    title: { en: "All Korean courses", mn: "Солонгос хэлний бүх сургалт" },
    body: { en: "Every paid Korean course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Солонгос хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all Korean courses", mn: "Солонгос хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["korean-for-beginners-a1", "korean-culture-and-customs", "korean-art", "korean-history-introduction"],
    image: "/images/korean/seoul-han-river.jpg",
  },
  {
    slug: "russian-all-levels",
    title: { en: "Russian Languages", mn: "Орос хэл, бүх түвшин" },
    body: { en: "Every Russian language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Орос хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $130 together (same as Korean and Chinese).
    price: { usd: 130, mnt: 450000 },
    includes: ["russian-for-beginners-a1", "russian-elementary-a2", "russian-intermediate-b1", "russian-upper-intermediate-b2", "russian-advanced-c1", "russian-mastery-c2"],
    image: "/images/russian/kremlin-river.jpg",
  },
  {
    slug: "russian-starter",
    title: { en: "All Russian courses", mn: "Орос хэлний бүх сургалт" },
    body: { en: "Every paid Russian course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Орос хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all Russian courses", mn: "Орос хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["russian-for-beginners-a1", "russian-culture-and-customs", "russian-art", "russian-history-introduction"],
    image: "/images/russian/kremlin-river.jpg",
  },
  {
    slug: "german-all-levels",
    title: { en: "German Languages", mn: "Герман хэл, бүх түвшин" },
    body: { en: "Every German language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Герман хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $130 together (same as Russian, Korean and Chinese).
    price: { usd: 130, mnt: 450000 },
    includes: ["german-for-beginners-a1", "german-elementary-a2", "german-intermediate-b1", "german-upper-intermediate-b2", "german-advanced-c1", "german-mastery-c2"],
    image: "/images/german/neuschwanstein-2.jpg",
  },
  {
    slug: "german-starter",
    title: { en: "All German courses", mn: "Герман хэлний бүх сургалт" },
    body: { en: "Every paid German course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Герман хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all German courses", mn: "Герман хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["german-for-beginners-a1", "german-culture-and-customs", "german-art-and-music", "german-history-introduction"],
    image: "/images/german/neuschwanstein.jpg",
  },
  {
    slug: "japanese-all-levels",
    title: { en: "Japanese Languages", mn: "Япон хэл, бүх түвшин" },
    body: { en: "Every Japanese language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Япон хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $130 together (same as German, Russian, Korean and Chinese).
    price: { usd: 130, mnt: 450000 },
    includes: ["japanese-for-beginners-a1", "japanese-elementary-a2", "japanese-intermediate-b1", "japanese-upper-intermediate-b2", "japanese-advanced-c1", "japanese-mastery-c2"],
    image: "/images/japanese/himeji-castle.jpg",
  },
  {
    slug: "japanese-starter",
    title: { en: "All Japanese courses", mn: "Япон хэлний бүх сургалт" },
    body: { en: "Every paid Japanese course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Япон хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all Japanese courses", mn: "Япон хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["japanese-for-beginners-a1", "japanese-culture-and-customs", "japanese-art", "japanese-history-introduction"],
    image: "/images/japanese/fuji-kawaguchi.jpg",
  },
  {
    slug: "spanish-all-levels",
    title: { en: "Spanish Languages", mn: "Испани хэл, бүх түвшин" },
    body: { en: "Every Spanish language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Испани хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Owner's price (2026-12-08): $25 per level, $130 together (same as German, Russian, Korean, Chinese and Japanese).
    price: { usd: 130, mnt: 450000 },
    includes: ["spanish-for-beginners-a1", "spanish-elementary-a2", "spanish-intermediate-b1", "spanish-upper-intermediate-b2", "spanish-advanced-c1", "spanish-mastery-c2"],
    image: "/images/spanish/alhambra.jpg",
  },
  {
    slug: "spanish-starter",
    title: { en: "All Spanish courses", mn: "Испани хэлний бүх сургалт" },
    body: { en: "Every paid Spanish course in one payment: the beginner, culture, art and history courses, with lifetime access to each.", mn: "Испани хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all Spanish courses", mn: "Испани хэлний бүх сургалтыг авах" },
    price: { usd: 80, mnt: 276000 },
    includes: ["spanish-for-beginners-a1", "spanish-culture-and-customs", "spanish-art", "spanish-history-introduction"],
    image: "/images/spanish/plaza-de-espana.jpg",
  },
  {
    slug: "french-all-levels",
    title: { en: "French Languages", mn: "Франц хэл, бүх түвшин" },
    body: { en: "Every French language level, A1 to C2, in one payment, with lifetime access to each.", mn: "Франц хэлний A1-ээс C2 хүртэлх бүх түвшин нэг төлбөрөөр, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all levels", mn: "Бүх түвшинг авах" },
    // Same level pack as every other language (owner's price): $25 per level, $130 together.
    price: { usd: 130, mnt: 450000 },
    includes: ["french-for-beginners-a1", "french-elementary-a2", "french-intermediate-b1", "french-upper-intermediate-b2", "french-advanced-c1", "french-mastery-c2"],
    image: "/images/french/paris-eiffel.jpg",
  },
  {
    slug: "french-starter",
    title: { en: "All French courses", mn: "Франц хэлний бүх сургалт" },
    body: { en: "Every paid French course in one payment: the beginner, culture, art and music, and history courses, with lifetime access to each.", mn: "Франц хэлний бүх төлбөртэй сургалт нэг төлбөрөөр: анхан шат, соёл, урлаг ба хөгжим, түүхийн сургалт, тус бүрд нь хугацаагүй хандах эрхтэй." },
    cta: { en: "Get all French courses", mn: "Франц хэлний бүх сургалтыг авах" },
    // Same as every language's starter pack (owner, 2026-12-03): $80.
    price: { usd: 80, mnt: 276000 },
    includes: ["french-for-beginners-a1", "french-culture-and-customs", "french-art-and-music", "french-history-introduction"],
    image: "/images/french/seine-eiffel.jpg",
  },
];

/** The original all-courses bundle. */
export const BUNDLE = BUNDLES.find((b) => b.slug === "all-courses")!;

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
