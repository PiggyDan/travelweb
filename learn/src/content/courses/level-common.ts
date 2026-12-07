import type { Bi, CategorySlug, Course, Module, Price, Subject } from "../types";
import { bi } from "./build";

/**
 * B1–C2 courses. Each level is ten written modules; the course is created unpublished ("in-development",
 * no price) and is published with its price only once every lesson is written. New levels have no free
 * lesson: everything unlocks after payment (owner decision 2026-12-04).
 */

const LEVEL_NAME: Record<"B1" | "B2" | "C1" | "C2", Bi> = {
  B1: bi("Intermediate", "Дунд шат"),
  B2: bi("Upper intermediate", "Ахисан дунд шат"),
  C1: bi("Advanced", "Ахисан шат"),
  C2: bi("Mastery", "Төгс эзэмшил"),
};

export function levelCourse(o: {
  slug: string;
  category: CategorySlug;
  subject?: Subject;
  level: "B1" | "B2" | "C1" | "C2";
  /** Language name, e.g. bi("German", "Герман"). */
  language: Bi;
  subtitle: Bi;
  description: Bi;
  outcomes: Bi[];
  image: string;
  imageAlt: Bi;
  modules: Module[];
  /** Set once the owner prices the level: the course is then published and sold. */
  price?: Price;
}): Course {
  const name = LEVEL_NAME[o.level];
  return {
    slug: o.slug,
    category: o.category,
    subject: o.subject,
    level: o.level,
    status: o.price ? "published" : "in-development",
    review: "draft",
    featured: false,
    title: bi(`${o.language.en} — ${name.en} ${o.level}`, `${o.language.mn} хэлний ${name.mn.toLowerCase()} — ${o.level}`),
    subtitle: o.subtitle,
    description: o.description,
    image: o.image,
    imageAlt: o.imageAlt,
    teachingLanguages: o.subject && o.subject !== "mn" ? ["mn", "en"] : ["en", "mn"],
    instructor: null,
    outcomes: o.outcomes,
    price: o.price ?? null,
    modules: o.modules.map((m, i) => ({ ...m, number: i + 1, lessons: m.lessons.map((l) => ({ ...l, free: false })) })),
  };
}
