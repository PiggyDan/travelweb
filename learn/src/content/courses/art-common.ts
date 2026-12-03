import type { Bi, CategorySlug, Course, Lesson, Subject } from "../types";

/**
 * The art courses (one per world language, $30 / 104,000₮, like Mongolian Music). DRAFT CONTENT for Mongolian speakers:
 * famous works, the words to talk about them, and links to Mongolia where there are real ones.
 * Pictures are public domain or CC0 reproductions from Wikimedia Commons.
 */
export function artCourse(cfg: {
  slug: string;
  category: CategorySlug;
  subject: Subject;
  title: Bi;
  subtitle: Bi;
  description: Bi;
  image: string;
  imageAlt: Bi;
  outcomes: Bi[];
  modules: [{ slug: string; title: Bi; summary: Bi; lessons: Lesson[] }, { slug: string; title: Bi; summary: Bi; lessons: Lesson[] }];
}): Course {
  return {
    slug: cfg.slug,
    category: cfg.category,
    subject: cfg.subject,
    level: "Intro",
    status: "published",
    review: "draft",
    featured: false,
    title: cfg.title,
    subtitle: cfg.subtitle,
    description: cfg.description,
    image: cfg.image,
    imageAlt: cfg.imageAlt,
    teachingLanguages: ["mn", "en"],
    instructor: null,
    outcomes: cfg.outcomes,
    price: { usd: 30, mnt: 104000 },
    modules: cfg.modules.map((m, i) => ({ ...m, number: i + 1 })),
  };
}
