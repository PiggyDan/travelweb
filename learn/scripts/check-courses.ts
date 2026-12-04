/* Structural check of every course: module numbers, unique slugs, lesson content, quiz answers.
   Run: node --conditions=react-server --import tsx scripts/check-courses.ts [slug-filter] */
import { COURSES } from "../src/content/catalog";

const filter = process.argv[2];
let problems = 0;
const bad = (c: string, m: string) => {
  problems++;
  console.log(`  ✗ ${c}: ${m}`);
};

for (const c of COURSES) {
  if (filter && !c.slug.includes(filter)) continue;
  const lessons = c.modules.flatMap((m) => m.lessons);
  const written = lessons.filter((l) => (l.blocks?.length ?? 0) > 0);
  console.log(`${c.slug} [${c.level} ${c.status}] modules ${c.modules.length}, lessons ${written.length}/${lessons.length}`);
  const seenM = new Set<string>();
  c.modules.forEach((m, i) => {
    if (m.number !== i + 1) bad(c.slug, `module ${m.slug} number ${m.number} at position ${i + 1}`);
    if (seenM.has(m.slug)) bad(c.slug, `duplicate module slug ${m.slug}`);
    seenM.add(m.slug);
  });
  const seen = new Set<string>();
  for (const l of lessons) {
    if (seen.has(l.slug)) bad(c.slug, `duplicate lesson slug ${l.slug}`);
    seen.add(l.slug);
    if (!(l.blocks?.length ?? 0)) continue;
    const quiz = (l as any).quiz as { questions?: { options: unknown[]; answer: number }[] } | undefined;
    for (const [qi, q] of (quiz?.questions ?? []).entries()) {
      if (!(q.answer >= 0 && q.answer < q.options.length)) bad(c.slug, `${l.slug} q${qi + 1} answer ${q.answer} of ${q.options.length}`);
    }
  }
}
console.log(problems ? `\n${problems} problem(s)` : "\nNo problems.");
process.exit(problems ? 1 : 0);
