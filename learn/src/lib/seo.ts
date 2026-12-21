import type { Metadata } from "next";
import { flatLessons } from "@/content/catalog";
import type { Bi, Course, Locale, Subject } from "@/content/types";
import { LOCALES, formatPrice, t } from "./i18n";
import { site } from "./site";

/**
 * Search and AI-assistant metadata in one place: canonical + hreflang, Open Graph defaults, and
 * schema.org JSON-LD. Everything here is built from the course catalogue and real prices, never from
 * invented facts (no ratings, reviews, instructors, accreditation or student numbers).
 */

/** Canonical URL plus hreflang for every locale the page exists in, with English as x-default. */
export function alternates(locale: Locale, path: string, locales: readonly Locale[] = LOCALES): Metadata["alternates"] {
  const p = path === "/" ? "" : path;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, `/${l}${p}`]));
  languages["x-default"] = `/${locales.includes("en") ? "en" : locales[0]}${p}`;
  return { canonical: `/${locale}${p}`, languages };
}

/** Open Graph fields a page's own `openGraph` would otherwise drop (Next.js replaces the object, it doesn't merge). */
export function openGraph(locale: Locale, extra: NonNullable<Metadata["openGraph"]> = {}): Metadata["openGraph"] {
  return { siteName: site.name, type: "website", locale: locale === "mn" ? "mn_MN" : "en_US", images: [{ url: "/images/terelj-steppe.jpg" }], ...extra };
}

/** Serialised for a <script type="application/ld+json">, with "<" escaped so content can't close the tag. */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const abs = (path: string) => `${site.url}${path}`;

export const ORGANIZATION_ID = `${site.url}/#organization`;

export function organizationLd() {
  return {
    "@type": "EducationalOrganization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    alternateName: "STEPPEUM Learn",
    url: site.url,
    logo: abs("/steppeum-icon.png"),
    email: site.adminEmail,
    description:
      "Online courses in the Mongolian language (A1–C2), the traditional Mongolian script, and Mongolian history, culture and arts, taught in English and Mongolian; plus A1–C2 courses in English, Chinese, Korean, Russian, German, Japanese, Spanish and French written for Mongolian speakers.",
    parentOrganization: { "@type": "Organization", name: "STEPPEUM", url: site.mainSite },
    sameAs: [site.mainSite],
  };
}

export function websiteLd(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: abs(`/${locale}`),
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}

/** Wraps several JSON-LD nodes into one graph document. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

const SUBJECT_NAME: Record<Subject, Bi> = {
  mn: { en: "Mongolian", mn: "Монгол" },
  en: { en: "English", mn: "Англи" },
  zh: { en: "Chinese (Mandarin)", mn: "Хятад" },
  ko: { en: "Korean", mn: "Солонгос" },
  ru: { en: "Russian", mn: "Орос" },
  de: { en: "German", mn: "Герман" },
  ja: { en: "Japanese", mn: "Япон" },
  es: { en: "Spanish", mn: "Испани" },
  fr: { en: "French", mn: "Франц" },
};

export const subjectName = (subject: Subject | undefined, locale: Locale) => t(SUBJECT_NAME[subject ?? "mn"], locale);

/** Mongolian-subject courses are for learners anywhere; the other languages are written for Mongolian speakers. */
export const forMongolianSpeakers = (course: Course) => (course.subject ?? "mn") !== "mn";

const isLanguageLevel = (course: Course) => course.level !== "Intro";

const LEVEL_BEFORE: Record<string, string> = { A2: "A1", B1: "A2", B2: "B1", C1: "B2", C2: "C1" };

/** "Who is this course for", from the course's subject and level. */
export function courseAudience(course: Course, locale: Locale): string[] {
  const lang = subjectName(course.subject, locale);
  const mn = locale === "mn";
  const out: string[] = [];
  if (forMongolianSpeakers(course)) {
    out.push(
      mn
        ? `Энэ сургалтыг монгол хэлтэй хүмүүст зориулж бичсэн. Тайлбар нь монгол, англи хоёр хэлээр байгаа бөгөөд ${lang} хэлийг монгол хэлтэй харьцуулж тайлбарладаг.`
        : `Written for Mongolian speakers. Every explanation is available in both Mongolian and English, and the course often compares ${lang} with Mongolian. English speakers can follow it, but it was designed with Mongolian speakers in mind.`,
    );
  } else {
    out.push(
      mn
        ? "Монгол хэл, Монголын соёлыг сонирхсон дэлхийн хаана ч байгаа хүнд: аялагч, Монголд амьдарч буй гадаад иргэн, гадаадад өссөн монгол залуус, судлаач."
        : "For learners anywhere in the world: travellers, people living or working in Mongolia, heritage learners who grew up abroad, and anyone curious about Mongolia. Everything is explained in English (and Mongolian), so no Mongolian is needed to start.",
    );
  }
  if (isLanguageLevel(course)) {
    const before = LEVEL_BEFORE[course.level];
    out.push(
      before
        ? mn
          ? `Түвшин: ${course.level}. ${before} түвшнийг дүүргэсэн эсвэл түүнтэй адил мэдлэгтэй хүнд тохирно.`
          : `Level: ${course.level}. Best if you have finished ${before} or already know ${lang} at that level.`
        : mn
          ? "Түвшин: A1. Огт мэдэхгүй, тэгээс эхэлж буй хүнд."
          : `Level: A1. For complete beginners: no ${lang} needed.`,
    );
  } else {
    out.push(mn ? "Урьдчилсан мэдлэг шаардахгүй, богино танилцуулга сургалт." : "A short introductory course: no previous knowledge needed.");
  }
  return out;
}

/** Answers taken from how the platform actually works (prices, payment, access, free lessons, review status). */
export function courseFaq(course: Course, locale: Locale): { q: string; a: string }[] {
  const mn = locale === "mn";
  const lang = subjectName(course.subject, locale);
  const title = t(course.title, locale);
  const free = flatLessons(course).filter((x) => x.lesson.free && x.lesson.status === "draft").length;
  const price = course.price ? formatPrice(course.price, locale) : null;
  const faq: { q: string; a: string }[] = [];
  if (price) {
    faq.push({
      q: mn ? `${title} сургалт ямар үнэтэй вэ?` : `How much does ${title} cost?`,
      a: mn
        ? `${price.primary} (${price.usd}), нэг удаагийн төлбөр. Сургалтын бүх хичээл, сорилд хугацаагүй хандана. Сар бүрийн төлбөр байхгүй.`
        : `${price.usd}, paid once. You get lifetime access to every lesson and quiz in the course. There is no subscription.`,
    });
  }
  faq.push({
    q: mn ? "Ямар хэлээр заадаг вэ?" : "What language is the course taught in?",
    a: forMongolianSpeakers(course)
      ? mn
        ? `${lang} хэлийг монгол хэлтэй хүнд зориулж заадаг. Тайлбар бүр монгол, англи хоёр хэлээр байгаа тул аль нэгийг нь сонгоно.`
        : `It teaches ${lang} to Mongolian speakers. Every explanation is available in Mongolian and in English; you switch between them with the language selector.`
      : mn
        ? "Тайлбар бүр англи, монгол хоёр хэлээр байдаг."
        : "Every explanation is in English, with Mongolian alongside. Mongolian words come with a Latin reading guide.",
  });
  faq.push({
    q: mn ? "Үнэгүй үзэж болох уу?" : "Can I try it for free?",
    a:
      free > 0
        ? mn
          ? `Тийм. Энэ сургалтын ${free} хичээл бүртгэлгүйгээр үнэгүй нээлттэй.`
          : `Yes. ${free} ${free === 1 ? "lesson is" : "lessons are"} free to read without an account.`
        : mn
          ? "Энэ түвшинд үнэгүй хичээл байхгүй. Үнэгүй хичээлүүд A1 болон танилцуулга сургалтуудад бий."
          : "This level has no free lessons. Free lessons are available in the A1 and introductory courses, so you can see how the lessons work first.",
  });
  faq.push({
    q: mn ? "Хэрхэн төлөх вэ?" : "How do I enroll and pay?",
    a: mn
      ? "Бүртгэл үүсгээд картаар төлбөл сургалт шууд нээгдэнэ. Банкны шилжүүлгээр төлбөл Steppeum-ийн баг төлбөрийг баталгаажуулсны дараа нээгдэнэ. Худалдан авалт буцаагдахгүй."
      : "Create an account, then pay by card and the course opens straight away. You can also pay by bank transfer; the course unlocks once the Steppeum team confirms your payment. All sales are final.",
  });
  faq.push({
    q: mn ? "Сертификат олгох уу?" : "Do I get a certificate?",
    a: mn
      ? "Үгүй. Steppeum Learn албан ёсны гэрчилгээ, CEFR-ийн баталгаажуулалт олгодоггүй. A1–C2 түвшнийг зөвхөн хөтөлбөрийн чиглэл болгон ашигладаг."
      : "No. Steppeum Learn does not issue official certificates or CEFR accreditation. The A1–C2 labels describe the level each course aims at; they are not an exam result.",
  });
  faq.push({
    q: mn ? "Хичээлийг багш хянасан уу?" : "Who writes the lessons?",
    a: mn
      ? "Сургалтыг Steppeum-ийн баг бичсэн. Мэргэжлийн багш хянаагүй хичээлд \"Ноорог\" гэсэн тэмдэглэгээ байдаг."
      : "The Steppeum team writes the courses. Lessons that have not yet been checked by a qualified teacher are clearly labelled as drafts.",
  });
  return faq;
}

/** schema.org Course, matching what the course page shows. */
export function courseLd(course: Course, locale: Locale) {
  const url = abs(`/${locale}/courses/${course.slug}`);
  const subject = subjectName(course.subject, "en");
  const minutes = flatLessons(course).reduce((s, x) => s + x.lesson.minutes, 0);
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: t(course.title, locale),
    description: t(course.description, locale),
    url,
    image: abs(course.image),
    inLanguage: locale,
    availableLanguage: course.teachingLanguages,
    about: course.category === "script" ? "Traditional Mongolian script" : course.level === "Intro" ? t(course.title, "en") : `${subject} language`,
    ...(course.level !== "Intro" && { educationalLevel: `CEFR ${course.level} (target level, not a certificate)` }),
    teaches: course.outcomes.map((o) => t(o, locale)),
    isAccessibleForFree: !course.price,
    provider: { "@id": ORGANIZATION_ID, "@type": "EducationalOrganization", name: site.name, url: site.url },
    ...(course.price && {
      offers: {
        "@type": "Offer",
        category: "Paid",
        price: course.price.usd,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url,
      },
    }),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      // Self-paced: no schedule; the workload is the sum of the lesson times.
      courseWorkload: `PT${Math.max(1, Math.round(minutes / 60))}H`,
    },
    syllabusSections: course.modules.map((m) => ({ "@type": "Syllabus", name: t(m.title, locale), description: t(m.summary, locale) })),
  };
}
