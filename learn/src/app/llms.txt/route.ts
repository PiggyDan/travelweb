import { CATEGORIES } from "@/content/catalog";
import { guidesIn } from "@/content/guides";
import { formatPrice } from "@/lib/i18n";
import { pricedBundles, pricedCourses } from "@/lib/prices";
import { subjectName } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI tools that read it. It supplements the
 * HTML pages and sitemap, it doesn't replace them. Built from the course catalogue and live prices.
 */
export const revalidate = 3600;

export async function GET() {
  const courses = (await pricedCourses()).filter((c) => c.status === "published");
  const bundles = await pricedBundles();
  const u = (path: string) => `${site.url}/en${path}`;
  const price = (p: { usd: number } | null) => (p ? formatPrice(p, "en").usd : "free");

  const bySubject = new Map<string, typeof courses>();
  for (const c of courses) {
    const key = c.subject ?? "mn";
    bySubject.set(key, [...(bySubject.get(key) ?? []), c]);
  }

  const lines: string[] = [
    `# ${site.name}`,
    "",
    "> Online, self-paced courses in the Mongolian language (A1 to C2), the traditional Mongolian script, and Mongolian history, culture and arts, explained in English and Mongolian. Also A1–C2 courses in English, Chinese, Korean, Russian, German, Japanese, Spanish and French, written for Mongolian speakers.",
    "",
    `Run by Steppeum (${site.mainSite}), a Mongolia travel company. Contact: ${site.adminEmail}.`,
    "",
    "Key facts:",
    "- Mongolian courses: for learners anywhere; every explanation in English with Mongolian alongside; Latin reading guide for every Mongolian word. No recorded Mongolian audio yet.",
    "- Other-language courses: written for Mongolian speakers (they compare the language with Mongolian); explanations in Mongolian and English; a Listen button uses the device's voice.",
    "- One-time payment per course or pack, lifetime access, no subscription. Card (opens at once) or bank transfer. All sales are final.",
    "- Free first lessons in every A1 course and every introductory course; none in A2–C2.",
    "- No live classes, no tutors, no official certificates or CEFR accreditation. Lessons not yet reviewed by a qualified teacher are labelled as drafts.",
    "",
    "## Main pages",
    `- [Learn Mongolian online, A1–C2](${u("/language")}): the Mongolian language courses`,
    `- [All languages](${u("/languages")})`,
    `- [Explore all courses](${u("/explore")})`,
    `- [Pricing](${u("/pricing")})`,
    `- [FAQ](${u("/faq")})`,
    `- [About](${u("/about")})`,
    `- [Terms of Use](${u("/terms")}): prices in USD, card (Polar) or bank transfer, all sales final, lifetime access, no certificates`,
    `- [Privacy Policy](${u("/privacy")})`,
    `- [Guides](${u("/guides")})`,
    "",
  ];

  for (const [subject, list] of bySubject) {
    const forWhom = subject === "mn" ? "for learners anywhere, explained in English" : "for Mongolian speakers";
    lines.push(`## ${subjectName(subject as never, "en")} courses (${forWhom})`);
    for (const c of list) lines.push(`- [${c.title.en}](${u(`/courses/${c.slug}`)}): ${c.level === "Intro" ? "introductory course" : `level ${c.level}`}, ${price(c.price)}. ${c.subtitle.en}`);
    lines.push("");
  }

  lines.push("## Course packs");
  for (const b of bundles) lines.push(`- ${b.title.en}: ${price(b.price)}. ${b.body.en}`);
  lines.push("", "## Guides");
  for (const g of guidesIn("en")) lines.push(`- [${g.title.en}](${u(`/guides/${g.slug}`)}): ${g.description.en}`);
  lines.push("", "## Optional", ...CATEGORIES.map((c) => `- [${c.title.en}](${u(`/${c.slug}`)})`), "");

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
