/**
 * Records the words and example sentences of every written lesson with a text-to-speech voice
 * (src/content/voices.ts) and saves them as MP3 files in public/audio/, listed in
 * src/content/audio-manifest.json. The lesson pages play these files; anything not recorded yet
 * keeps the device's own voice (or nothing, for Mongolian).
 *
 * Records only what is missing: a text that already has a recording is never sent again, and a
 * changed text gets a new key (src/lib/audio-key.ts), so only the changed sentence is re-recorded.
 *
 * Run from learn/:
 *   npm run audio                       dry run: what is missing, characters, nothing sent
 *   npm run audio -- --check-voices     ask Azure whether every voice in voices.ts exists
 *   npm run audio -- --generate         record what is missing (max 300 clips / 60,000 characters a run)
 *   npm run audio -- --generate --subject mn --limit 20
 *   npm run audio -- --prune            remove recordings whose text is no longer in any lesson
 *
 * Needs AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in the environment (never in a committed file).
 * Azure's free tier (F0) includes 0.5 million neural characters a month.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { COURSES } from "../src/content/catalog";
import type { Subject } from "../src/content/types";
import { VOICES, type Voice } from "../src/content/voices";
import { audioKey } from "../src/lib/audio-key";
import type { AudioEntry } from "../src/lib/audio";

const ROOT = join(__dirname, "..");
const MANIFEST_PATH = join(ROOT, "src/content/audio-manifest.json");
const FREE_CHARS_PER_MONTH = 500_000;

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const limit = Number(option("limit") ?? 300);
const maxChars = Number(option("max-chars") ?? 60_000);
const onlySubject = option("subject") as Subject | undefined;
const voiceChoice = flag("male") ? "alternate" : "primary";

interface Item {
  key: string;
  subject: Subject;
  text: string;
}

function collect(): Item[] {
  const items = new Map<string, Item>();
  for (const course of COURSES) {
    const subject = course.subject ?? "mn";
    if (onlySubject && subject !== onlySubject) continue;
    for (const lesson of course.modules.flatMap((m) => m.lessons)) {
      if (lesson.status !== "draft") continue; // "planned" lessons have no content yet
      for (const text of [...lesson.vocabulary.map((v) => v.mn), ...lesson.examples.map((e) => e.mn)]) {
        if (!text.trim()) continue;
        const key = audioKey(subject, text);
        items.set(key, { key, subject, text: text.normalize("NFC").trim() });
      }
    }
  }
  return [...items.values()];
}

const loadManifest = (): Record<string, AudioEntry> => JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
const saveManifest = (m: Record<string, AudioEntry>) => {
  const sorted = Object.fromEntries(Object.entries(m).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(sorted, null, 1)}\n`);
};
const filePath = (key: string) => join(ROOT, "public/audio", `${key}.mp3`);

function credentials() {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) {
    console.error("Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION first (Azure portal → your Speech resource → Keys and Endpoint).");
    process.exit(1);
  }
  return { key, region };
}

const escapeXml = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

/** How a text is spoken: "он / она" as two words with a pause, "Wo ist…?" with a pause for the gap. */
const spoken = (text: string) =>
  escapeXml(text)
    .replace(/\s*\/\s*/g, '<break time="350ms"/>')
    .replace(/\s*(…|\.\.\.)\s*/g, '<break time="600ms"/>');

async function synthesize(text: string, voice: Voice, auth: { key: string; region: string }): Promise<Buffer> {
  const ssml = `<speak version="1.0" xml:lang="${voice.locale}"><voice name="${voice.id}"><prosody rate="-5%">${spoken(text)}</prosody></voice></speak>`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://${auth.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": auth.key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "steppeum-learn-audio",
      },
      body: ssml,
    });
    if (res.ok) {
      const audio = Buffer.from(await res.arrayBuffer());
      if (audio.length < 500) throw new Error(`suspiciously small audio (${audio.length} bytes)`);
      return audio;
    }
    // 429 = too many requests, 5xx = Azure trouble: wait and retry, at most 3 times.
    if ((res.status === 429 || res.status >= 500) && attempt < 3) {
      await new Promise((r) => setTimeout(r, 2000 * attempt));
      continue;
    }
    throw new Error(`Azure answered ${res.status} ${res.statusText}`);
  }
}

async function checkVoices() {
  const auth = credentials();
  const res = await fetch(`https://${auth.region}.tts.speech.microsoft.com/cognitiveservices/voices/list`, {
    headers: { "Ocp-Apim-Subscription-Key": auth.key },
  });
  if (!res.ok) throw new Error(`Azure voice list: ${res.status} ${res.statusText}`);
  const available = new Set(((await res.json()) as { ShortName: string }[]).map((v) => v.ShortName));
  let missing = 0;
  for (const [subject, { primary, alternate }] of Object.entries(VOICES)) {
    for (const v of [primary, alternate].filter(Boolean) as Voice[]) {
      const ok = available.has(v.id);
      if (!ok) missing++;
      console.log(`${ok ? "OK     " : "MISSING"} ${subject}  ${v.id}`);
    }
  }
  if (missing) process.exit(1);
}

async function main() {
  if (flag("check-voices")) return checkVoices();

  const items = collect();
  const manifest = loadManifest();
  const wanted = new Set(items.map((i) => i.key));
  const missing = items.filter((i) => !manifest[i.key] || !existsSync(filePath(i.key)));
  const outdated = Object.keys(manifest).filter((k) => !wanted.has(k) && (!onlySubject || k.startsWith(`${onlySubject}/`)));

  const bySubject = new Map<Subject, { total: number; missing: number; chars: number }>();
  for (const i of items) {
    const row = bySubject.get(i.subject) ?? { total: 0, missing: 0, chars: 0 };
    row.total++;
    if (missing.includes(i)) {
      row.missing++;
      row.chars += i.text.length;
    }
    bySubject.set(i.subject, row);
  }
  console.log("language  texts  missing  characters to record");
  for (const [s, r] of bySubject) console.log(`${s.padEnd(9)} ${String(r.total).padEnd(6)} ${String(r.missing).padEnd(8)} ${r.chars}`);
  const totalChars = missing.reduce((n, i) => n + i.text.length, 0);
  console.log(`\n${missing.length} texts, ${totalChars} characters missing (Azure free tier: ${FREE_CHARS_PER_MONTH.toLocaleString("en")} a month).`);
  if (outdated.length) console.log(`${outdated.length} recordings no longer match any lesson text (run --prune to remove them).`);

  if (flag("prune")) {
    for (const k of outdated) {
      rmSync(filePath(k), { force: true });
      delete manifest[k];
    }
    saveManifest(manifest);
    console.log(`Removed ${outdated.length} outdated recordings.`);
    return;
  }
  if (!flag("generate")) {
    console.log("\nDry run: nothing was sent. Add --generate to record.");
    return;
  }

  const auth = credentials();
  let chars = 0;
  let done = 0;
  const failed: string[] = [];
  for (const item of missing) {
    if (done >= limit || chars + item.text.length > maxChars) break;
    const voice = VOICES[item.subject][voiceChoice] ?? VOICES[item.subject].primary;
    try {
      const audio = await synthesize(item.text, voice, auth);
      mkdirSync(dirname(filePath(item.key)), { recursive: true });
      writeFileSync(filePath(item.key), audio);
      manifest[item.key] = {
        file: `/audio/${item.key}.mp3`,
        provider: voice.provider,
        voice: voice.id,
        locale: voice.locale,
        chars: item.text.length,
        bytes: audio.length,
        generatedAt: new Date().toISOString(),
      };
      chars += item.text.length;
      done++;
      if (done % 20 === 0) {
        saveManifest(manifest);
        console.log(`  ${done} recorded…`);
      }
    } catch (e) {
      failed.push(`${item.subject} "${item.text}": ${(e as Error).message}`);
      if (failed.length >= 5) break; // something is wrong (key, region, quota): stop early
    }
  }
  saveManifest(manifest);
  console.log(`\nRecorded ${done} clips, ${chars} characters (Azure free tier: 500k a month).`);
  if (failed.length) {
    console.log(`${failed.length} failed:\n  ${failed.join("\n  ")}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
