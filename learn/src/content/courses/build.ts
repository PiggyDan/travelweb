import type { Bi, ExampleSentence, Lesson, LessonBlock, Media, Quiz, QuizQuestion, VocabularyItem } from "../types";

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
  opts: { minutes: number; free?: boolean; blocks: LessonBlock[]; vocabulary?: VocabularyItem[]; examples?: ExampleSentence[]; media?: Media[]; quiz?: Quiz },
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
    media: opts.media ?? [],
    resources: [],
    quiz: opts.quiz,
  };
}

/** A YouTube video, embedded with the privacy-enhanced player. Only verified, embeddable videos. */
export function youtube(id: string, title: Bi, channel: string): Media {
  return { kind: "youtube", url: id, title, credit: `Video: ${channel} · YouTube`, source: `https://www.youtube.com/watch?v=${id}` };
}

/** A freely licensed recording from Wikimedia Commons (`page` is its file page, which states the licence). */
export function commonsAudio(mp3: string, title: Bi, credit: string, page: string): Media {
  return { kind: "audio", url: mp3, title, credit, source: page };
}

/**
 * Courses that teach another language to Mongolian speakers: a word with a sound guide (in Mongolian
 * Cyrillic, a rough reading aid, not exact pronunciation), a short English gloss and its Mongolian meaning.
 */
export function w(word: string, reading: string, en: string, mn: string): VocabularyItem {
  return { mn: word, latin: reading, en, meaning: bi(en, mn) };
}

/** An example sentence in the language being learned, with its sound guide and Mongolian translation. */
export function ex(sentence: string, reading: string, mn: string): ExampleSentence {
  return { mn: sentence, latin: reading, en: mn, meaning: bi(mn, mn) };
}
