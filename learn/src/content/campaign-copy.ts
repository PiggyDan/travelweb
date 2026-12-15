import type { Bi } from "./types";

/**
 * Learn & Win campaign wording (English source, Mongolian translation).
 *
 * The coming-soon page text (eyebrow to browse) was approved by the owner on 2026-12-14. It has NOT
 * had a legal review. It is shown only once the owner approves the "announcement_wording" gate and moves
 * the campaign to ANNOUNCEMENT_ONLY (the API keeps the page a 404 until then). It makes no prize,
 * partner, budget or date promises. The rest (how-to-qualify, opt-in, tracker, exam and video wording) was
 * written on the owner's 2026-12-14 launch instruction; it has not had a legal review either.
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
  leadLaunched: {
    en: "An international language-learning competition that rewards learning achievement, creativity and cultural curiosity. Learn a language, pass the final exam, send a short video, and three winners travel to Mongolia together.",
    mn: "Суралцах амжилт, бүтээлч сэтгэлгээ, соёлын сониуч занг урамшуулах олон улсын хэл сурах уралдаан. Хэл сурч, төгсөлтийн шалгалтаа өгч, богино видео илгээгээрэй. Гурван ялагч хамтдаа Монголд аялна.",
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
  // How it works (shown with the announcement; the official rules decide)
  howTitle: { en: "How to qualify", mn: "Хэрхэн тэнцэх вэ" },
  howNote: {
    en: "This is how the campaign is planned. The official rules, published here when entries open, are what count.",
    mn: "Аяныг ингэж зохион байгуулахаар төлөвлөж байна. Бүртгэл нээгдэхэд энд нийтлэх албан ёсны дүрэм л хүчинтэй.",
  },
  how1: {
    en: "Create a free Steppeum Learn account and enter the campaign from your dashboard while entries are open.",
    mn: "Steppeum Learn-д үнэгүй бүртгэл үүсгээд, бүртгэл нээлттэй үед хяналтын самбараасаа аянд бүртгүүлнэ.",
  },
  how2: {
    en: "Buy an eligible language course. Your payment must be verified by our team.",
    mn: "Шаардлага хангах хэлний сургалт худалдаж авна. Таны төлбөрийг манай баг баталгаажуулна.",
  },
  how3: {
    en: "Study, then pass the course's final exam online with at least {pct}%.",
    mn: "Суралцаад, сургалтын эцсийн шалгалтыг онлайнаар дор хаяж {pct}%-иар өгнө.",
  },
  how4: {
    en: "Upload a {min}–{max} second video in the language you learned, showing what you can do and what interests you about Mongolia.",
    mn: "Сурсан хэлээрээ {min}–{max} секундын видео бичиж, чадвар болон Монголын талаар сонирхсон зүйлээ харуулна.",
  },
  how5: {
    en: "A panel of judges scores the videos without seeing names. Winners are checked before any prize is awarded.",
    mn: "Шүүгчдийн баг видеог нэр харалгүйгээр үнэлнэ. Шагнал олгохоос өмнө ялагчдыг шалгана.",
  },
  skillNote: {
    en: "This is a skill competition. Winners are chosen by judges, never by chance.",
    mn: "Энэ бол ур чадварын уралдаан. Ялагчийг шүүгчид сонгоно, азаар биш.",
  },
  // Opt-in
  subscribeTitle: { en: "Get notified when entries open", mn: "Бүртгэл нээгдэхэд мэдэгдэл авах" },
  subscribeLead: {
    en: "Leave your email and we will send one confirmation message. You only get campaign news after you confirm.",
    mn: "И-мэйлээ үлдээвэл бид нэг баталгаажуулах захидал илгээнэ. Баталгаажуулсны дараа л аяны мэдээ авна.",
  },
  email: { en: "Email address", mn: "И-мэйл хаяг" },
  subscribeConsent: {
    en: "Email me news about STEPPEUM Learn & Win. I can unsubscribe at any time.",
    mn: "STEPPEUM Learn & Win-ийн мэдээг надад и-мэйлээр илгээнэ үү. Би хүссэн үедээ цуцалж болно.",
  },
  subscribe: { en: "Notify me", mn: "Надад мэдэгдэх" },
  subscribeSent: {
    en: "Thank you. Check your inbox and click the link to confirm.",
    mn: "Баярлалаа. И-мэйлээ шалгаж, холбоос дээр дарж баталгаажуулна уу.",
  },
  confirmTitle: { en: "Confirm your email", mn: "И-мэйлээ баталгаажуулах" },
  confirmButton: { en: "Yes, send me Learn & Win news", mn: "Тийм, Learn & Win-ийн мэдээ илгээнэ үү" },
  confirmed: {
    en: "You're on the list. We'll email you when entries open.",
    mn: "Та жагсаалтад орлоо. Бүртгэл нээгдэхэд бид и-мэйлээр мэдэгдэнэ.",
  },
  unsubscribeTitle: { en: "Unsubscribe", mn: "Захиалга цуцлах" },
  unsubscribeButton: { en: "Unsubscribe me", mn: "Захиалгаа цуцлах" },
  unsubscribed: {
    en: "You've been unsubscribed. You won't receive Learn & Win news.",
    mn: "Захиалга цуцлагдлаа. Танд Learn & Win-ийн мэдээ ирэхгүй.",
  },
  badLink: { en: "This link is missing or no longer valid.", mn: "Энэ холбоос дутуу эсвэл хүчингүй байна." },
  backToCampaign: { en: "Back to Learn & Win", mn: "Learn & Win руу буцах" },
  // Launched campaign
  open: { en: "Entries open", mn: "Бүртгэл нээлттэй" },
  enterCta: { en: "Enter now", mn: "Одоо бүртгүүлэх" },
  prizesTitle: { en: "Prizes", mn: "Шагнал" },
  prizePosition: { en: "Prize {n}", mn: "{n}-р шагнал" },
  includes: { en: "Includes", mn: "Багтсан" },
  excludes: { en: "Not included", mn: "Багтаагүй" },
  eligibleCountries: { en: "Eligible countries", mn: "Оролцох боломжтой улс" },
  eligibleCourses: { en: "Eligible courses", mn: "Шаардлага хангах сургалт" },
  rulesLink: { en: "Read the official rules", mn: "Албан ёсны дүрэм унших" },
  rulesTitle: { en: "Official rules", mn: "Албан ёсны дүрэм" },
  rulesVersion: { en: "Version {v}", mn: "Хувилбар {v}" },
  effective: { en: "Effective", mn: "Хүчин төгөлдөр болох" },
  keyDates: { en: "Key dates", mn: "Гол огноо" },
  dateEnrollEnd: { en: "Entries close", mn: "Бүртгэл хаагдах" },
  dateLearning: { en: "Exam deadline", mn: "Шалгалтын эцсийн хугацаа" },
  dateVideo: { en: "Video deadline", mn: "Видеоны эцсийн хугацаа" },
  dateWinners: { en: "Winners announced", mn: "Ялагчдыг зарлах" },
  winnersTitle: { en: "Winners", mn: "Ялагчид" },
  winnerAnon: { en: "Winner (name not published)", mn: "Ялагч (нэрийг нийтлээгүй)" },
  // Exam
  startExam: { en: "Start exam", mn: "Шалгалт эхлэх" },
  resumeExam: { en: "Continue exam", mn: "Шалгалт үргэлжлүүлэх" },
  examTimeLeft: { en: "Submit before {time}.", mn: "{time}-аас өмнө илгээнэ үү." },
  examSubmit: { en: "Submit answers", mn: "Хариулт илгээх" },
  examConfirm: {
    en: "Submit now? You can't change your answers afterwards.",
    mn: "Одоо илгээх үү? Дараа нь хариултаа өөрчлөх боломжгүй.",
  },
  examUnanswered: { en: "{n} questions unanswered.", mn: "{n} асуулт хариулаагүй." },
  examResult: { en: "Score: {score} / {max}", mn: "Оноо: {score} / {max}" },
  examPassed: { en: "Passed", mn: "Тэнцлээ" },
  examFailed: { en: "Not passed", mn: "Тэнцээгүй" },
  close: { en: "Close", mn: "Хаах" },
  // Video
  videoChoose: { en: "Choose an MP4 or MOV video", mn: "MP4 эсвэл MOV видео сонгоно уу" },
  videoUpload: { en: "Upload video", mn: "Видео илгээх" },
  videoUploading: { en: "Uploading… {pct}%", mn: "Илгээж байна… {pct}%" },
  videoChecking: { en: "Checking your video…", mn: "Видеог шалгаж байна…" },
  videoDone: { en: "Video received and checked.", mn: "Видео хүлээн авч, шалгагдлаа." },
  videoPrivate: {
    en: "Your video is stored privately. Only the campaign judges and our team can view it.",
    mn: "Таны видеог хаалттай хадгална. Зөвхөн аяны шүүгчид болон манай баг үзэх боломжтой.",
  },
  buyPack: { en: "Buy {pack} · {price}", mn: "{pack} авах · {price}" },
  buyNote: {
    en: "Pay by card to start your classes straight away, or by bank transfer (classes open once we confirm it).",
    mn: "Картаар төлбөл хичээл шууд нээгдэнэ; дансаар шилжүүлбэл бид баталгаажуулсны дараа нээгдэнэ.",
  },
  examNotReady: {
    en: "The final exam opens later in the campaign. Study your classes meanwhile; we will email you when it opens.",
    mn: "Эцсийн шалгалт кампанит ажлын явцад нээгдэнэ. Энэ хооронд хичээлээ үзээрэй; нээгдэхэд бид имэйлээр мэдэгдэнэ.",
  },
  startClasses: { en: "Go to my classes", mn: "Миний хичээл рүү очих" },
  seeOrders: { en: "See my orders", mn: "Миний захиалга харах" },
  videoNeedsPurchase: {
    en: "You can upload your video once your purchase is verified.",
    mn: "Худалдан авалт баталгаажсаны дараа видео илгээх боломжтой.",
  },
  prizeTeaser: {
    en: "Three eligible winners will receive a Mongolia group-tour prize package, subject to the published official rules, travel arrangements, and final prize verification.",
    mn: "Эрхтэй гурван ялагч Монголд аялах бүлгийн аяллын шагнал авна. Энэ нь нийтлэгдсэн албан ёсны дүрэм, аяллын зохион байгуулалт, шагналын эцсийн баталгаажуулалтаас хамаарна.",
  },
  prizeIncludes: {
    en: "The package is intended to include return economy flights, accommodation, a guided group tour, selected meals, cultural experiences and a Mongolian gift package.",
    mn: "Багцад хоёр талын эконом нислэг, байр, хөтөчтэй бүлгийн аялал, сонгосон хоол, соёлын арга хэмжээ, монгол бэлгийн багц багтахаар төлөвлөж байна.",
  },
  rewardTeaser: {
    en: "Every other qualified participant gets 20% off a course in another language.",
    mn: "Бусад эрх авсан оролцогч бүр өөр хэлний курсэд 20% хөнгөлөлт авна.",
  },
  plannedDates: { en: "Planned dates", mn: "Төлөвлөсөн огноо" },
  dateEnrollStart: { en: "Entries open", mn: "Бүртгэл нээгдэх" },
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
