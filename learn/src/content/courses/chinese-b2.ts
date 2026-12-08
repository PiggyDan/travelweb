import { bi } from "./build";
import { levelCourse } from "./level-common";
import { chineseB2Part1 } from "./chinese-b2-part1";
import { chineseB2Part2 } from "./chinese-b2-part2";

/* Chinese (Mandarin) — Upper intermediate B2, for Mongolian speakers. */
export const chineseB2 = levelCourse({
  slug: "chinese-upper-intermediate-b2",
  // Owner\'s price (2026-12-08): $25 per Chinese level; all levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "chinese",
  subject: "zh",
  level: "B2",
  language: bi("Chinese", "Хятад"),
  subtitle: bi(
    "Formal written style, 成语, advanced connectors and debate, for news, work and society (around HSK 4–5).",
    "Бичгийн албан хэв маяг, 成语, ахисан холбоос үгс, маргаан: мэдээ, ажил, нийгмийн сэдвээр (HSK 4–5 орчим).",
  ),
  description: bi(
    "Ten modules for learners who can already hold a conversation in Chinese. You will link complex ideas with 只要…就, 只有…才, 不仅…还, 与其…不如 and 即使…也, read headlines and news written with 将, 已, 为 and 于, use causatives and formal passives, and learn 成语 and 歇后语 with their stories. Topics include relationships, work, health, cities, money, the environment, the media and Chinese culture compared with Mongolia. Every explanation is in English and Mongolian, with pinyin, examples, dialogues, an HSK-style essay and a final assessment.",
    "Хятадаар ярилцаж чаддаг суралцагчдад зориулсан арван модуль. 只要…就, 只有…才, 不仅…还, 与其…不如, 即使…也-гээр нарийн санааг холбох, 将, 已, 为, 于-тэй гарчиг, мэдээ унших, үйлдүүлэх болон албан идэвхгүй хэвийг хэрэглэх, 成语, 歇后语-г түүхтэй нь сурна. Харилцаа, ажил, эрүүл мэнд, хот, мөнгө, байгаль орчин, хэвлэл мэдээлэл, Монголтой харьцуулсан Хятадын соёлын сэдвийг хамарна. Тайлбар бүр англи, монгол хэлээр, пиньинь, жишээ, харилцан яриа, HSK хэв маягийн эсээ, эцсийн үнэлгээтэй.",
  ),
  outcomes: [
    bi("Join complex ideas with conditional, concessive and contrastive connectors", "Нөхцөл, буулт, эсрэгцлийн холбоос үгсээр нарийн санааг холбох"),
    bi("Read headlines and short news texts in formal written Chinese", "Албан бичгийн хятад хэлээрх гарчиг, богино мэдээ унших"),
    bi("Use causatives (使, 令, 让) and formal passives (受到, 遭到)", "Үйлдүүлэх (使, 令, 让), албан идэвхгүй хэв (受到, 遭到)-ийг хэрэглэх"),
    bi("Understand and use common 成语 and 歇后语", "Түгээмэл 成语, 歇后语-г ойлгож хэрэглэх"),
    bi("Give opinions, argue a point and write an HSK-style essay", "Санал бодлоо илэрхийлэх, маргах, HSK хэв маягийн эсээ бичих"),
  ],
  image: "/images/chinese/forbidden-city.jpg",
  imageAlt: bi("The Forbidden City in Beijing", "Бээжингийн Хориотой хот"),
  modules: [...chineseB2Part1, ...chineseB2Part2],
});
