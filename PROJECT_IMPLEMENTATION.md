# Learn Steppeum: academy, audio and video plan

Working file for the learn.steppeum.com expansion (A1–C2, audio, video, studio). Updated at the end of
every working session. Nothing here is "done" unless it says how it was tested.

Last update: 2026-12-04 (afternoon).

## 1. Audit (2026-12-04)

### Architecture as it is

| Part | What | Where it runs |
|---|---|---|
| learn.steppeum.com | Next.js 16 (App Router), `learn/` | Vercel project steppeum-learn, deployed with `npx vercel deploy --prod` from `learn/` |
| Backend | FastAPI + SQLAlchemy, `backend/` (shared with steppeum.com) | Vercel serverless (travelweb-j36z), deploys on push to main |
| Database | Postgres (Neon) | Tables created by `Base.metadata.create_all` at start-up. **No Alembic**: new tables are fine, changes to existing columns are not applied automatically |
| Admin | steppeum.com/admin (`src/app/admin/(panel)`), RBAC in `backend/app/rbac.py` (`<category>.<action>` permissions + per-person overrides) | Same Next.js site as steppeum.com |
| Payments | Polar (card, USD), manual bank transfer (USD/MNT from env vars), MNT price from the Bank of Mongolia daily rate (`backend/app/fx.py`) | Backend |
| Files | No object storage. Small binaries (avatars, receipts, shop images) are stored in Postgres `LargeBinary` columns | — |

### Content as it is

Course content is **TypeScript files** in `learn/src/content/courses/` (about 950 KB), typed by
`learn/src/content/types.ts`. Course prices and staff price overrides are in the backend
(`learn_catalog.py`, `catalog_prices`). Progress, enrollments and orders are in Postgres (`learn_*` tables).

33 courses, all `status: published`, all `review: draft` (not yet checked by a native-speaking teacher):

| Language | A1 course: modules / lessons written | Words | Example sentences | Other courses |
|---|---|---|---|---|
| Mongolian | 12 / 26 | 135 | 54 | script, history, life in the ger, music & arts |
| English | 11 / 23 | 159 | 48 | culture, history, art & music |
| Chinese | 11 / 16 | 104 | 24 | culture, history, art |
| Korean | 10 / 16 | 82 | 15 | culture, history, art |
| Russian | 10 / 14 | 79 | 17 | culture, history, art |
| German | 10 / 14 | 76 | 18 | culture, history, art & music |
| Dutch | 10 / 13 | 66 | 10 | culture, history, art |
| Spanish | 10 / 14 | 71 | 15 | culture, history, art |

Levels in the type: `A1 | A2 | B1 | Intro`. No A2–C2 content exists. No dialogues as a separate block type.

### Audio and media as they are

- "Listen" buttons used the device's own voice (Web Speech API). Mongolian had none (almost no device has a Mongolian voice).
- Real recordings: 20 `media` items (mostly credited Wikimedia/YouTube in the Mongolian culture courses).
- No generated audio, no storage, no job queue.

### Constraints that shape the plan

1. **Vercel serverless** cannot keep files or run long jobs. Bulk audio/video generation needs either
   a script run on a computer, or object storage (Cloudflare R2 / Vercel Blob) plus a queue.
2. **No migrations** (create_all only): new tables are safe; changing existing tables needs Alembic first.
3. **Content quality**: every existing course is still "draft". Generating 2,000–5,000 more lessons
   (48 levels × 8–12 modules × 5–10 lessons) without a native-speaker review step would put unchecked
   material in front of paying students. New levels must stay unpublished until reviewed.

## 2. Text-to-speech providers (checked 2026-12-04 on official pages)

| Provider | Mongolian | Free allowance | Commercial use | Notes |
|---|---|---|---|---|
| **Microsoft Azure AI Speech** | **Yes**: `mn-MN-YesuiNeural` (female), `mn-MN-BataaNeural` (male), listed in the TTS language table | **0.5 million neural characters / month** (F0) | Yes | All 8 languages. Paid price not shown on the pricing page when read. Phonemes/custom lexicon not supported for the mn-MN voices |
| ElevenLabs | Only in Eleven v3 / v4 models (not Multilingual v2) | 10k credits / month | **Free plan is non-commercial** | Paid from $6/month |
| Amazon Polly | **No** | — | — | Not usable for Mongolian |
| Google Cloud TTS | Not confirmed (pages too long to read fully) | Not obtained | — | Check before use |
| Browser (Web Speech API) | No (device-dependent) | Free | — | Kept as fallback for the other 7 languages |

Azure pronunciation assessment: the supported-locale list could not be read; **mn-MN is not confirmed**.
Do not offer Mongolian pronunciation scoring until it is tested with a real key.

**Cost of recording everything that exists today: 1,357 texts, 12,495 characters** = 2.5% of Azure's
free monthly allowance. Recording all of A1–C2 later would also stay far below it for words and sentences.

**Voices are "verified: docs" only** until `npm run audio -- --check-voices` passes with a real key.

## 3. Done

### 2026-12-04: Audio engine, step 1 (recorded words and sentences)

- `learn/src/content/voices.ts`: voice registry, Azure primary + alternate voice per language, with the source.
- `learn/src/lib/audio-key.ts`: key = language + SHA-256 of the exact text. A changed text gets a new key,
  so its old recording is no longer used (outdated) and only that text is recorded again.
- `learn/scripts/generate-audio.ts` (`npm run audio` in `learn/`):
  - dry run by default: per-language counts and characters, nothing sent;
  - `--check-voices`: asks Azure whether every registry voice exists;
  - `--generate`: records only missing texts, max 300 clips / 60,000 characters per run, 3 attempts on 429/5xx,
    stops after 5 failures; MP3 24 kHz 48 kbit/s mono into `learn/public/audio/<lang>/<hash>.mp3`;
  - `--prune`: removes recordings whose text is in no lesson any more;
  - " / " and "…" are spoken as short pauses.
- `learn/src/content/audio-manifest.json`: metadata per recording (file, provider, voice, locale, characters, bytes, date).
- `learn/src/components/audio.tsx`: Listen button (recording first, device voice second, hidden if neither),
  **Play all** for example sentences (one after another, current sentence highlighted, pause / resume / replay),
  **Slow** switch (0.75×) for every recording on the page. Only one thing plays at a time.
- Lesson page passes the lesson's recordings (`lessonClips`) to the player; a note says recordings use a
  computer voice (Microsoft Azure) until native-speaker recordings replace them.

Tested: typecheck, lint, production build; dry run (counts above); `--generate` without a key stops with a
clear message; in a browser, with a temporary local test recording (removed afterwards): Mongolian
words/sentences get Listen buttons, Play all plays the sentences in order with highlighting, pause and resume
work, the controls return to "Play all" at the end, no console errors.

**Not tested yet:** real Azure calls (no key yet). Nothing is recorded until the owner adds a key.

### 2026-12-04: Level ladder and Mongolian A2 (started)

- `Level` now includes B2, C1, C2. `learn/src/content/levels.ts`: the six CEFR levels with a plain "can do" line (en/mn).
- `learn/src/components/level-ladder.tsx`: on every language page (Mongolian + 7 languages), A1–C2 with
  Available (links to the course) / In preparation (course exists, unpublished) / Coming soon (no course yet).
- `learn/src/content/courses/mongolian-a2.ts` (`mongolian-elementary-a2`): status in-development, review draft,
  no price. 10 modules × 5 lessons. **Written: modules 1–2 (10 lessons)**: time words, past tense -сан and
  negative -аагүй, recent past -лаа, converb -аад and story words, weekend dialogue; future -на and -хгүй,
  wishes -маар байна, plans -х гэж байна, ability -ж чадна and permission -ж болох уу, invitation dialogue.
  Modules 3–10: titles and summaries only (planned).
- Unpublished courses can be read only in a local copy started with `LEARN_PREVIEW=1` (never on Vercel).

Tested: typecheck, lint; screenshots of the ladder on /en/language and /mn/english; the A2 past-tense
lesson opens in the local preview with no errors. **Needs a Mongolian teacher's review before publishing.**

### 2026-12-04 (evening): A2 for all 8 languages (module 1 each)

- `learn/src/content/courses/a2-common.ts`: shared A2 outline (modules 2–10, planned) and `a2Course()`.
- A2 courses, all unpublished (in-development, review draft, no price), module 1 "The past" fully written (5 lessons each):
  English (was/were, -ed, irregular + did), German (war/hatte, Perfekt with haben and sein), Spanish (pretérito
  -ar, -er/-ir, fui/hice/tuve), Russian (-л/-ла/-ли, aspect, ходил/ездил), Dutch (was/had, perfectum with
  hebben/zijn), Chinese (了, 没(有), 过), Korean (-았어요/-었어요, 안/못, -고). Each ends with a weekend dialogue.
- Mongolian A2 keeps modules 1–2 written (10 lessons). Total written A2 lessons: 45.
- Local preview (`LEARN_PREVIEW=1`): ladder boxes and course pages of unpublished levels open, with lesson links.
- Course pages: the Instructor box shows only when a real teacher is named.

Tested: typecheck, lint; in the local preview all 45 written A2 lessons open with content, no page errors;
in a normal production build A2 lessons return 404 and A1 still opens.

## 4. Next steps, in order

1. **Owner:** create a free Azure Speech resource (F0) and put `AZURE_SPEECH_KEY` / `AZURE_SPEECH_REGION`
   in `learn/.env.local` (never in chat, never committed). Then: `npm run audio -- --check-voices`,
   record one language with `--limit 20`, listen, then the rest. Commit the MP3s + manifest, deploy.
2. Mongolian review: a native speaker listens to the Mongolian clips; mark voices `verified: "api"`.
3. Content model for A2–C2: add levels to `Level`, a `dialogue` block (speaker + line, with audio),
   and course states draft / under review / published / unpublished. New levels start unpublished.
4. Language pages: A1–C2 ladder per language (available / in progress / coming soon / enrolled / completed).
5. Write A2 for one language first (proposal: Mongolian, then English), reviewed before publishing; then the rest.
6. Audio & Video Studio in the existing admin (needs object storage; Cloudflare R2 has a free tier but is a
   new service: **owner approval needed**). Until then, audio is generated by the script.
7. Deterministic lesson videos (Remotion/FFmpeg run locally, vocabulary and sentence videos with the recorded audio).
8. Pronunciation practice: only for languages where Azure pronunciation assessment is confirmed, with consent before
   any recording leaves the student's device.
9. Introduce Alembic before any change to existing tables.

## 5. Owner decisions (2026-12-04)

- Finish every level A1–C2 in all 8 languages; written in parallel by one helper per language, checked and tested before saving.
- A level is published and sold only when all its lessons are written (with the same "draft" notice as A1).
- Prices per language and level: A1 $39 (unchanged), A2 $49, B1 $59, B2 $69, C1 $79, C2 $79. Tögrög follows the daily Bank of Mongolia rate.
- New levels: no free lesson; everything unlocks after payment.
- Local review copy (LEARN_PREVIEW=1) opens every lesson of every course.

## 6. Approvals needed / open decisions

- Azure account and key (free tier; Azure asks for a card at sign-up).
- Object storage for the studio (Cloudflare R2 or Vercel Blob).
- Which language gets A2 first.
- Teacher review for existing "draft" courses.
