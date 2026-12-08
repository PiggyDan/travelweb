import { bi } from "./build";
import { levelCourse } from "./level-common";
import { chineseB1Part1 } from "./chinese-b1-part1";
import { chineseB1Part2 } from "./chinese-b1-part2";

export const chineseB1 = levelCourse({
  slug: "chinese-intermediate-b1",
  // Owner\'s price (2026-12-08): $25 per Chinese level; all levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "chinese",
  subject: "zh",
  level: "B1",
  language: bi("Chinese", "Хятад"),
  subtitle: bi(
    "把 and 被, complements, comparisons and connectors for real life in China (around HSK 3–4).",
    "把, 被, нэмэлтүүд, харьцуулалт, холбоос үгс: Хятад дахь бодит амьдралд (HSK 3–4 орчим).",
  ),
  description: bi(
    "Ten modules for learners who already speak simple Chinese. You will build longer sentences with 把 and 被, result, directional, potential and degree complements, 比 comparisons and the connectors that join ideas (虽然…但是, 因为…所以, 不管…都). Topics range from travel, work and health to technology, education and Mongolian festivals. Every explanation is in English and Mongolian, with pinyin, examples, dialogues and a final assessment.",
    "Энгийн хятад хэлээр ярьдаг суралцагчдад зориулсан арван модуль. 把, 被, үр дүн, чиглэл, чадамж, зэргийн нэмэлт, 比-ийн харьцуулалт, санааг холбох үгс (虽然…但是, 因为…所以, 不管…都)-ээр урт өгүүлбэр бүтээнэ. Аялал, ажил, эрүүл мэндээс технологи, боловсрол, Монголын баяр хүртэл сэдвийг хамарна. Тайлбар бүр англи, монгол хэлээр, пиньинь, жишээ, харилцан яриа, төгсгөлийн шалгалттай.",
  ),
  outcomes: [
    bi("Build longer sentences with 把, 被 and the main complements", "把, 被 болон гол нэмэлтүүдээр урт өгүүлбэр бүтээх"),
    bi("Compare people, things and places with 比, 没有 and 一样", "Хүн, эд зүйл, газрыг 比, 没有, 一样-аар харьцуулах"),
    bi("Link ideas with 虽然…但是, 因为…所以, 如果…就 and 不管…都", "Санааг 虽然…但是, 因为…所以, 如果…就, 不管…都-ээр холбох"),
    bi("Handle travel, work, health and everyday problems in China", "Хятадад аялал, ажил, эрүүл мэнд, өдөр тутмын асуудлыг шийдэх"),
    bi("Read short texts and write a simple opinion essay", "Богино бичвэр унших, энгийн санал бичвэр бичих"),
  ],
  image: "/images/chinese/hutong.jpg",
  imageAlt: bi("A Beijing hutong", "Бээжингийн хутун гудамж"),
  modules: [...chineseB1Part1, ...chineseB1Part2],
});
