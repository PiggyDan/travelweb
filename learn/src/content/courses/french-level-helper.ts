import type { Module } from "../types";
import { bi } from "./build";
import { varyAnswers } from "./french-common";

/** Rotates answer positions and names the level assessment's quiz (pass mark 70%). Shared by French B1–C2. */
export function frenchLevelModules(level: "B1" | "B2" | "C1" | "C2", parts: Module[][]): Module[] {
  const slug = `${level.toLowerCase()}-assessment`;
  return varyAnswers(parts.flat()).map((m) => ({
    ...m,
    lessons: m.lessons.map((l) =>
      l.slug === slug && l.quiz ? { ...l, quiz: { ...l.quiz, title: bi(`${level} assessment`, `${level} шалгалт`), passPercent: 70 } } : l,
    ),
  }));
}
