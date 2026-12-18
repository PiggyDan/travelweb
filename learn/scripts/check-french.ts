/* French-specific content test: the nine French courses exist with the owner's prices, every lesson is
   complete and bilingual, quizzes are valid, and reading guides are written in Cyrillic only.
   Run: node --conditions=react-server --import tsx scripts/check-french.ts */
import { BUNDLES, COURSES } from "../src/content/catalog";
import { CATEGORIES, LANGUAGE_SLUGS, inCategory } from "../src/content/categories";

let problems = 0;
const bad = (m: string) => {
  problems++;
  console.log(`  ✗ ${m}`);
};

// The catalogue the owner asked for (2026-12-18): six levels at $25, culture $15, history $15, art and music $30.
const EXPECTED: [slug: string, level: string, usd: number][] = [
  ["french-for-beginners-a1", "A1", 25],
  ["french-elementary-a2", "A2", 25],
  ["french-intermediate-b1", "B1", 25],
  ["french-upper-intermediate-b2", "B2", 25],
  ["french-advanced-c1", "C1", 25],
  ["french-mastery-c2", "C2", 25],
  ["french-culture-and-customs", "Intro", 15],
  ["french-history-introduction", "Intro", 15],
  ["french-art-and-music", "Intro", 30],
];

const cat = CATEGORIES.find((c) => c.slug === "french");
if (!cat) bad("no french category");
if (!LANGUAGE_SLUGS.includes("french")) bad("french is not in LANGUAGE_SLUGS");

const french = COURSES.filter((c) => c.category === "french");
const listed = COURSES.filter((c) => inCategory(c, "french"));
if (listed.length !== 9) bad(`the French page lists ${listed.length} courses, expected 9`);

for (const [slug, level, usd] of EXPECTED) {
  const c = french.find((x) => x.slug === slug);
  if (!c) {
    bad(`missing course ${slug}`);
    continue;
  }
  if (c.level !== level) bad(`${slug} level ${c.level}, expected ${level}`);
  if (c.status !== "published") bad(`${slug} is ${c.status}`);
  if (c.price?.usd !== usd) bad(`${slug} costs $${c.price?.usd}, expected $${usd}`);
  if (c.subject !== "fr") bad(`${slug} subject ${c.subject}`);
}

const latin = /[A-Za-z]/;
const empty = (b: { en: string; mn: string } | undefined) => !b || !b.en.trim() || !b.mn.trim();
let lessons = 0;
let questions = 0;
for (const c of french) {
  const all = c.modules.flatMap((m) => m.lessons);
  if (c.level !== "Intro" && c.level !== "A1" && (c.modules.length !== 10 || all.length !== 50)) bad(`${c.slug}: ${c.modules.length} modules, ${all.length} lessons (expected 10 / 50)`);
  for (const l of all) {
    lessons++;
    const where = `${c.slug}/${l.slug}`;
    if (!l.blocks.length) bad(`${where}: no content`);
    if (empty(l.title) || empty(l.summary)) bad(`${where}: title or summary missing a language`);
    for (const b of l.blocks) if ((b.type === "text" || b.type === "note") && empty(b.body)) bad(`${where}: a text block is missing a language`);
    const assessment = /assessment|test|exam/.test(l.slug);
    if (!assessment && l.vocabulary.length < 4) bad(`${where}: only ${l.vocabulary.length} words`);
    if (!assessment && l.examples.length < 2) bad(`${where}: only ${l.examples.length} examples`);
    for (const v of l.vocabulary) if (latin.test(v.latin)) bad(`${where}: Latin letters in reading guide “${v.latin}” (${v.mn})`);
    for (const e of l.examples) {
      if (latin.test(e.latin)) bad(`${where}: Latin letters in reading guide “${e.latin}”`);
      if (empty(e.meaning)) bad(`${where}: example without both translations: ${e.mn}`);
    }
    const qs = l.quiz?.questions ?? [];
    if (qs.length < 3) bad(`${where}: quiz has ${qs.length} questions`);
    for (const q of qs) {
      questions++;
      if (!(q.answer >= 0 && q.answer < q.options.length)) bad(`${where} ${q.id}: answer out of range`);
      if (new Set(q.options.map((o) => o.en)).size !== q.options.length) bad(`${where} ${q.id}: duplicate options`);
      if (empty(q.prompt)) bad(`${where} ${q.id}: prompt missing a language`);
    }
  }
}

for (const b of BUNDLES.filter((x) => x.slug.startsWith("french-"))) {
  for (const s of b.includes) if (!french.some((c) => c.slug === s)) bad(`bundle ${b.slug} includes unknown ${s}`);
}

console.log(`French: ${french.length} courses, ${lessons} lessons, ${questions} quiz questions.`);
console.log(problems ? `\n${problems} problem(s)` : "No problems.");
process.exit(problems ? 1 : 0);
