import type { Bi } from "./types";

/**
 * Learn & Win campaign wording (English source, Mongolian translation).
 *
 * The coming-soon page text (eyebrow to browse) was approved by the owner on 2026-12-14. It has NOT
 * had a legal review. It is shown only once the owner approves the "announcement_wording" gate and moves
 * the campaign to ANNOUNCEMENT_ONLY (the API keeps the page a 404 until then). It makes no prize,
 * partner, budget or date promises. The tracker and entry wording below is NOT approved.
 */
export const CAMPAIGN_SLUG = "learn-and-win-2027";

export const copy = {
  eyebrow: { en: "Steppeum Learn & Win 2027", mn: "Steppeum Learn & Win 2027" },
  comingSoon: { en: "Coming soon", mn: "Тун удахгүй" },
  headline: {
    en: "Learn a language. Discover Mongolia.",
    mn: "Хэл сур. Монголыг нээ.",
  },
  lead: {
    en: "We are preparing an international language-learning campaign that rewards learning achievement, creativity and cultural curiosity.",
    mn: "Бид суралцах амжилт, бүтээлч сэтгэлгээ, соёлын сониуч занг урамшуулах олон улсын хэл сурах аян бэлтгэж байна.",
  },
  notOpen: {
    en: "The campaign is not open yet. No entries, payments or videos are being accepted, and no purchase made now counts towards it.",
    mn: "Аян хараахан нээгдээгүй байна. Одоогоор оролцох хүсэлт, төлбөр, видео хүлээн авахгүй бөгөөд одоо хийсэн худалдан авалт тооцогдохгүй.",
  },
  details: {
    en: "Dates, eligibility, prizes and the official rules will be published on this page once they are final.",
    mn: "Хугацаа, оролцох нөхцөл, шагнал болон албан ёсны дүрмийг эцэслэн баталсны дараа энэ хуудсанд нийтэлнэ.",
  },
  draftPreview: {
    en: "LOCAL PREVIEW: this campaign is in DRAFT. This page is not public and nothing here is approved.",
    mn: "ДОТООД УРЬДЧИЛСАН ХАРАГДАЦ: энэ аян НООРОГ төлөвтэй. Энэ хуудас нийтэд нээлттэй биш бөгөөд юу ч батлагдаагүй.",
  },
  datesTbd: { en: "Dates to be announced", mn: "Хугацааг дараа зарлана" },
  browse: { en: "Browse language courses", mn: "Хэлний сургалтууд үзэх" },
  // Student tracker
  trackerTitle: { en: "Learn & Win", mn: "Learn & Win" },
  trackerIntro: {
    en: "Every requirement below is checked on our servers. You qualify only when all of them are verified.",
    mn: "Доорх бүх шаардлагыг манай сервер шалгана. Бүгд баталгаажсан үед л та тэнцэнэ.",
  },
  campaignStatus: { en: "Campaign status", mn: "Аяны төлөв" },
  notEntered: { en: "You haven't entered this campaign.", mn: "Та энэ аянд бүртгүүлээгүй байна." },
  entriesClosed: { en: "Entries are not being accepted at the moment.", mn: "Одоогоор бүртгэл хүлээн авахгүй байна." },
  enterTitle: { en: "Enter the campaign", mn: "Аянд бүртгүүлэх" },
  country: { en: "Country of residence", mn: "Оршин суугаа улс" },
  dob: { en: "Date of birth", mn: "Төрсөн огноо" },
  enter: { en: "Enter", mn: "Бүртгүүлэх" },
  consentParticipation: { en: "I want to take part in this campaign.", mn: "Би энэ аянд оролцохыг хүсэж байна." },
  consentRules: { en: "I have read and accept the official rules.", mn: "Би албан ёсны дүрмийг уншиж, зөвшөөрч байна." },
  consentPrivacy: { en: "I accept the campaign privacy notice.", mn: "Би аяны нууцлалын мэдэгдлийг зөвшөөрч байна." },
  consentVideo: {
    en: "I allow the campaign judges to review my video.",
    mn: "Миний видеог аяны шүүгчид үзэж үнэлэхийг зөвшөөрч байна.",
  },
  consentPublicity: {
    en: "Optional: if I win, Steppeum may publish my first name, country and video. I can withdraw this at any time.",
    mn: "Сонголтоор: хэрэв би ялвал Steppeum миний нэр, улс, видеог нийтэлж болно. Би үүнийг хүссэн үедээ цуцалж болно.",
  },
  stepPurchase: { en: "Eligible purchase", mn: "Шаардлага хангах худалдан авалт" },
  stepProgress: { en: "Course progress (for your information)", mn: "Сургалтын явц (мэдээллийн чанартай)" },
  progressNote: {
    en: "Lesson completion is shown to help you plan. Your knowledge is verified by the final exam.",
    mn: "Хичээлийн явцыг төлөвлөхөд тань туслах зорилгоор харуулж байна. Таны мэдлэгийг эцсийн шалгалтаар баталгаажуулна.",
  },
  stepExam: { en: "Final exam (pass mark {pct}%)", mn: "Эцсийн шалгалт (тэнцэх оноо {pct}%)" },
  stepVideo: { en: "Video ({min}–{max} seconds)", mn: "Видео ({min}–{max} секунд)" },
  stepConsents: { en: "Consents", mn: "Зөвшөөрлүүд" },
  qualified: { en: "All requirements verified.", mn: "Бүх шаардлага баталгаажлаа." },
  notQualified: { en: "Not qualified yet.", mn: "Хараахан тэнцээгүй." },
  attempts: { en: "Attempts used: {used} of {max}", mn: "Ашигласан оролдлого: {used} / {max}" },
  best: { en: "Best score: {score} / {max}", mn: "Хамгийн өндөр оноо: {score} / {max}" },
  deadline: { en: "Deadline", mn: "Эцсийн хугацаа" },
  tbd: { en: "to be announced", mn: "дараа зарлана" },
  examComingSoon: {
    en: "The exam and video upload open here when the learning period starts.",
    mn: "Суралцах хугацаа эхлэхэд шалгалт болон видео илгээх хэсэг энд нээгдэнэ.",
  },
} satisfies Record<string, Bi>;

export const stateLabel: Record<string, Bi> = {
  not_started: { en: "Not started", mn: "Эхлээгүй" },
  in_progress: { en: "In progress", mn: "Явагдаж байна" },
  completed: { en: "Completed", mn: "Дууссан" },
  under_review: { en: "Under review", mn: "Хянагдаж байна" },
  rejected: { en: "Not accepted", mn: "Хүлээн зөвшөөрөгдөөгүй" },
  expired: { en: "Expired", mn: "Хугацаа дууссан" },
};

export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
}

/** A UTC instant shown in the campaign's own time zone, e.g. "15 Feb 2027, 23:59 (Ulaanbaatar)". */
export function campaignTime(iso: string | null, timeZone: string, locale: "en" | "mn"): string | null {
  if (!iso) return null;
  const formatted = new Intl.DateTimeFormat(locale === "mn" ? "mn-MN" : "en-GB", {
    timeZone, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(new Date(iso));
  const city = timeZone.split("/").pop()?.replace(/_/g, " ");
  return `${formatted} (${city})`;
}
