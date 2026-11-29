import type { Course, Lesson, Module } from "./types";

/** A course without lesson content: safe to pass to client components. Built by `toOutline`. */
export type LessonOutlineItem = Pick<Lesson, "slug" | "title" | "summary" | "minutes" | "free" | "status">;
export type ModuleOutline = Pick<Module, "slug" | "number" | "title" | "summary"> & { lessons: LessonOutlineItem[] };
export type CourseOutline = Omit<Course, "modules"> & { modules: ModuleOutline[] };

export function outlineLessons(course: CourseOutline) {
  return course.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
}
