import type { Bi, Lesson, LessonBlock, Module } from "../types";
import { bi, ex, lesson, q, quiz, w } from "./build";
export { varyAnswers } from "./japanese-common";

/*
 * Compact builders for the French courses for Mongolian speakers. Same lesson shape as every other course.
 *
 * Reading guide (Mongolian Cyrillic, a rough aid, not exact pronunciation), used the same way in every French file:
 *   ө = the French e in le, je and eu in deux · ү = French u (lips rounded, tongue forward) · у = ou
 *   ан / он / эн written at the end of a syllable = a nasal vowel (an/en, on, in/un): the н itself is not pronounced
 *   р = the French r, made at the back of the throat · ж = j and g before e/i · ш = ch · нь = gn · уа = oi
 * Final consonants that are not pronounced are simply left out of the guide.
 */

/** A titled text block: English title, Mongolian title, English body, Mongolian body. */
export const T = (enTitle: string, mnTitle: string, en: string, mn: string): LessonBlock => ({ type: "text", title: bi(enTitle, mnTitle), body: bi(en, mn) });
/** A note block. */
export const N = (en: string, mn: string): LessonBlock => ({ type: "note", body: bi(en, mn) });

/** Vocabulary: [French, reading guide, English meaning, Mongolian meaning]. */
export type V = [string, string, string, string];
/** Example: [French sentence, reading guide, English translation, Mongolian translation]. */
export type E = [string, string, string, string];
/** Quiz question: [English prompt, Mongolian prompt, options, index of the right answer]. An option is one string
 *  (French, or the same in both languages) or [English, Mongolian]. Write the right answer first: varyAnswers moves it. */
export type Qn = [string, string, (string | [string, string])[], number];

const opt = (o: string | [string, string]): Bi => (typeof o === "string" ? bi(o, o) : bi(o[0], o[1]));

export function FL(
  slug: string,
  title: [string, string],
  summary: [string, string],
  minutes: number,
  blocks: LessonBlock[],
  vocab: V[],
  examples: E[],
  questions: Qn[],
  free = false,
): Lesson {
  const l = lesson(slug, bi(...title), bi(...summary), {
    minutes,
    free,
    blocks,
    vocabulary: vocab.map((v) => w(...v)),
    examples: examples.map(([fr, reading, en, mn]) => ({ ...ex(fr, reading, mn), en, meaning: bi(en, mn) })),
    quiz: quiz(questions.map(([en, mn, options, answer], i) => q(`q${i + 1}`, bi(en, mn), options.map(opt), answer))),
  });
  return l;
}

export const mod = (number: number, slug: string, title: [string, string], summary: [string, string], lessons: Lesson[]): Module => ({
  slug,
  number,
  title: bi(...title),
  summary: bi(...summary),
  lessons,
});
