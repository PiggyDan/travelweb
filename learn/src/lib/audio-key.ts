import { createHash } from "node:crypto";
import type { Subject } from "@/content/types";

/**
 * The stable key of one spoken text: the language plus a hash of the exact text. When the text in a
 * lesson changes, its key changes, so the old recording is simply no longer used (it is "outdated")
 * and the generator records the new text. Same text in two lessons = one recording.
 */
export function audioKey(subject: Subject, text: string): string {
  const hash = createHash("sha256").update(`${subject}\n${text.normalize("NFC").trim()}`).digest("hex").slice(0, 20);
  return `${subject}/${hash}`;
}
