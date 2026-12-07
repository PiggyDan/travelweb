import type { Bi, Lesson, LessonBlock, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/**
 * Compact builders for the advanced (C1/C2) English lessons for Mongolian speakers.
 * Same lesson shape as every other course file; only shorter to write.
 */

export const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/** A titled text block: [English title, Mongolian title, English body, Mongolian body]. */
export const T = (enTitle: string, mnTitle: string, en: string, mn: string): LessonBlock => text(bi(enTitle, mnTitle), bi(en, mn));
/** A note block. */
export const N = (en: string, mn: string): LessonBlock => note(bi(en, mn));

/** Vocabulary: [word, reading in Cyrillic, English meaning, Mongolian meaning]. */
export type V = [string, string, string, string];
/** Example: [English sentence, reading in Cyrillic, Mongolian translation]. */
export type E = [string, string, string];
/** Quiz question: [English prompt, Mongolian prompt, English options, index of the right answer]. */
export type Qn = [string, string, string[], number];

export function L(slug: string, title: [string, string], summary: [string, string], minutes: number, blocks: LessonBlock[], vocab: V[], examples: E[], questions: Qn[]): Lesson {
  return lesson(slug, bi(...title), bi(...summary), {
    minutes,
    blocks,
    vocabulary: vocab.map((v) => w(...v)),
    examples: examples.map((e) => ex(...e)),
    quiz: quiz(questions.map(([en, mn, options, answer], i) => q(`q${i + 1}`, bi(en, mn), options.map((s) => bi(s, s)), answer))),
  });
}
