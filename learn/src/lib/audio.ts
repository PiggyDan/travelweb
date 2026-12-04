import "server-only";
import manifest from "@/content/audio-manifest.json";
import type { Lesson, Subject } from "@/content/types";
import { audioKey } from "./audio-key";

/** One generated recording, as written by scripts/generate-audio.ts. */
export interface AudioEntry {
  file: string;
  provider: string;
  voice: string;
  locale: string;
  chars: number;
  bytes: number;
  generatedAt: string;
}

const MANIFEST = manifest as Record<string, AudioEntry>;

/** Recorded audio for the words and example sentences of a lesson: text → public URL. */
export function lessonClips(lesson: Lesson, subject: Subject): Record<string, string> {
  const clips: Record<string, string> = {};
  for (const text of [...lesson.vocabulary.map((v) => v.mn), ...lesson.examples.map((e) => e.mn)]) {
    const entry = MANIFEST[audioKey(subject, text)];
    if (entry) clips[text] = entry.file;
  }
  return clips;
}
