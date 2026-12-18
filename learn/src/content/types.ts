/**
 * Steppeum Learn content model.
 *
 * Every learner-facing string is bilingual (`Bi`). This shape mirrors the planned database tables
 * (courses / modules / lessons / lesson_media / quizzes), so the files in this folder can become the
 * seed data once the course builder in the Business Hub is live.
 */

export type Locale = "en" | "mn";

/** A string in both platform languages. */
export interface Bi {
  en: string;
  mn: string;
}

export type CategorySlug = "language" | "culture" | "history" | "script" | "arts" | "english" | "chinese" | "korean" | "russian" | "german" | "japanese" | "spanish" | "french";

/** The language a course teaches or is about (BCP 47 code). Mongolian unless a course says otherwise. */
export type Subject = "mn" | "en" | "zh" | "ko" | "ru" | "de" | "ja" | "es" | "fr";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Intro";

/** Editorial state of the content itself (separate from whether a course is published). */
export type ReviewState = "draft" | "reviewed";

export interface Category {
  slug: CategorySlug;
  title: Bi;
  tagline: Bi;
  description: Bi;
  image: string;
  imageAlt: Bi;
}

export interface VocabularyItem {
  /** The word in the language being learned (Mongolian in the Mongolian courses, despite the name). */
  mn: string;
  /** Reading aid: Latin transliteration for Mongolian, a Cyrillic sound guide for English, and so on. */
  latin: string;
  en: string;
  /** Meaning in both platform languages; when set, shown instead of `en`. */
  meaning?: Bi;
  note?: Bi;
}

export interface ExampleSentence {
  /** The sentence in the language being learned. */
  mn: string;
  latin: string;
  en: string;
  /** Translation in both platform languages; when set, shown instead of `en`. */
  meaning?: Bi;
}

export interface Letter {
  letter: string;
  latin: string;
  hint?: Bi;
}

/** A word in the traditional Mongolian script, with its modern Cyrillic spelling and a reading aid. */
export interface ScriptWord {
  script: string;
  cyrillic: string;
  latin: string;
  meaning?: Bi;
}

export type LessonBlock =
  | { type: "text"; title?: Bi; body: Bi }
  | { type: "script"; title: Bi; items: ScriptWord[]; note?: Bi }
  /** Interactive: type a name, see it spelled letter by letter in the traditional script. */
  | { type: "nameWriter" }
  | { type: "note"; body: Bi }
  | { type: "image"; src: string; alt: Bi; caption?: Bi }
  | { type: "letters"; title: Bi; items: Letter[] };

/** A real recording or video. Only ever set when an actual file or link exists. */
export interface Media {
  /** "youtube": `url` is the video id, embedded with YouTube's privacy-enhanced player. */
  kind: "audio" | "video" | "youtube";
  url: string;
  title: Bi;
  /** Who made it and under what licence, shown under the player. */
  credit?: string;
  /** Where the credit links to (the source page). */
  source?: string;
}

export interface Resource {
  title: Bi;
  url: string;
  format: string;
}

export interface QuizQuestion {
  id: string;
  prompt: Bi;
  options: Bi[];
  /** Index into `options`. */
  answer: number;
  explanation?: Bi;
}

export interface Quiz {
  title: Bi;
  passPercent: number;
  questions: QuizQuestion[];
}

export interface Lesson {
  slug: string;
  title: Bi;
  summary: Bi;
  minutes: number;
  /** Free lessons are open to everyone; the rest need an enrollment. */
  free: boolean;
  /** "planned" lessons have a title in the curriculum but no content yet. */
  status: "draft" | "planned";
  blocks: LessonBlock[];
  vocabulary: VocabularyItem[];
  examples: ExampleSentence[];
  media: Media[];
  resources: Resource[];
  quiz?: Quiz;
}

export interface Module {
  slug: string;
  number: number;
  title: Bi;
  summary: Bi;
  lessons: Lesson[];
}

export interface Price {
  usd: number;
  mnt: number;
}

export interface Course {
  slug: string;
  category: CategorySlug;
  /** The language this course teaches or is about; defaults to Mongolian. */
  subject?: Subject;
  level: Level;
  /** "in-development" courses are announced in the catalogue but can't be enrolled in yet. */
  status: "published" | "in-development";
  review: ReviewState;
  featured: boolean;
  title: Bi;
  subtitle: Bi;
  description: Bi;
  image: string;
  imageAlt: Bi;
  /** Languages the course is taught in. */
  teachingLanguages: Locale[];
  /** null until a real instructor is confirmed; the page says so instead of inventing one. */
  instructor: { name: string; role: Bi; bio: Bi } | null;
  outcomes: Bi[];
  /** null while the course is being written. */
  price: Price | null;
  modules: Module[];
}
