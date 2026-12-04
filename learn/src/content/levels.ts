import type { Bi, CategorySlug, Course, Level } from "./types";

/** The six CEFR levels, from beginner to mastery, with what a learner can do at the end of each. */
export const CEFR: { code: Exclude<Level, "Intro">; name: Bi; canDo: Bi }[] = [
  {
    code: "A1",
    name: { en: "Beginner", mn: "Анхан шат" },
    canDo: { en: "Greet people, introduce yourself, ask simple questions and understand everyday words.", mn: "Мэндлэх, өөрийгөө танилцуулах, энгийн асуулт асуух, өдөр тутмын үгсийг ойлгох." },
  },
  {
    code: "A2",
    name: { en: "Elementary", mn: "Суурь шат" },
    canDo: { en: "Talk about your past and plans, shop, travel, and handle short everyday conversations.", mn: "Өнгөрсөн болон төлөвлөгөөнийхөө тухай ярих, дэлгүүр хэсэх, аялах, богино яриа өрнүүлэх." },
  },
  {
    code: "B1",
    name: { en: "Intermediate", mn: "Дунд шат" },
    canDo: { en: "Deal with most travel situations, describe experiences and give reasons for your opinions.", mn: "Аяллын ихэнх нөхцөлд харилцах, туршлагаа тайлбарлах, санаа бодлоо үндэслэлтэй хэлэх." },
  },
  {
    code: "B2",
    name: { en: "Upper intermediate", mn: "Ахисан дунд шат" },
    canDo: { en: "Follow the news and films, take part in discussions and write clear, detailed texts.", mn: "Мэдээ, кино ойлгох, хэлэлцүүлэгт оролцох, тодорхой дэлгэрэнгүй бичвэр бичих." },
  },
  {
    code: "C1",
    name: { en: "Advanced", mn: "Ахисан шат" },
    canDo: { en: "Use the language fluently for work and study, and understand long, demanding texts.", mn: "Ажил, сургуульд хэлээ чөлөөтэй хэрэглэх, урт, хүнд бичвэр ойлгох." },
  },
  {
    code: "C2",
    name: { en: "Mastery", mn: "Төгс эзэмшил" },
    canDo: { en: "Understand virtually everything you hear or read and express yourself precisely.", mn: "Сонссон, уншсан бараг бүхнийг ойлгож, санаагаа нарийн оновчтой илэрхийлэх." },
  },
];

export type LevelState = "available" | "in-preparation" | "coming-soon";

/** The A1–C2 path for one language page: which course teaches each level, and whether it is open. */
export function levelPath(courses: Course[], category: CategorySlug) {
  return CEFR.map((level) => {
    const course = courses.find((c) => c.category === category && c.level === level.code);
    const state: LevelState = !course ? "coming-soon" : course.status === "published" ? "available" : "in-preparation";
    return { ...level, course, state };
  });
}
