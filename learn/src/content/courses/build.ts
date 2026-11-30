import type { Bi, ExampleSentence, Lesson, LessonBlock, Quiz, QuizQuestion, VocabularyItem } from "../types";

/** Shorthand builders for course files. */
export const bi = (en: string, mn: string): Bi => ({ en, mn });

export const text = (title: Bi | null, body: Bi): LessonBlock => (title ? { type: "text", title, body } : { type: "text", body });
export const note = (body: Bi): LessonBlock => ({ type: "note", body });
export const image = (src: string, alt: Bi, caption?: Bi): LessonBlock => ({ type: "image", src, alt, caption });

export function q(id: string, prompt: Bi, options: Bi[], answer: number, explanation?: Bi): QuizQuestion {
  return { id, prompt, options, answer, explanation };
}

export function quiz(questions: QuizQuestion[], passPercent = 60): Quiz {
  return { title: bi("Check your understanding", "Ойлголтоо шалгах"), passPercent, questions };
}

export function lesson(
  slug: string,
  title: Bi,
  summary: Bi,
  opts: { minutes: number; free?: boolean; blocks: LessonBlock[]; vocabulary?: VocabularyItem[]; examples?: ExampleSentence[]; quiz?: Quiz },
): Lesson {
  return {
    slug,
    title,
    summary,
    minutes: opts.minutes,
    free: opts.free ?? false,
    status: "draft",
    blocks: opts.blocks,
    vocabulary: opts.vocabulary ?? [],
    examples: opts.examples ?? [],
    media: [],
    resources: [],
    quiz: opts.quiz,
  };
}
