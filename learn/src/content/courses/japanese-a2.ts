import { bi } from "./build";
import { a2Course } from "./a2-common";
import { japaneseA2Part1 } from "./japanese-a2-part1";
import { japaneseA2Part2 } from "./japanese-a2-part2";
import { japaneseA2Part3 } from "./japanese-a2-part3";
import { japaneseA2Part4 } from "./japanese-a2-part4";
import { japaneseA2Part5 } from "./japanese-a2-part5";
import { varyAnswers } from "./japanese-common";

const modules = varyAnswers([...japaneseA2Part1, ...japaneseA2Part2, ...japaneseA2Part3, ...japaneseA2Part4, ...japaneseA2Part5]);

/* Japanese — Elementary A2 (about JLPT N4), for Mongolian speakers. To be checked by a Japanese teacher. */
export const japaneseA2 = a2Course({
  slug: "japanese-elementary-a2",
  // Owner's price (2026-12-08): $25 per language level; all Japanese levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "japanese",
  subject: "ja",
  language: bi("Japanese", "Япон"),
  subtitle: bi(
    "The past and the て-form, plans, shopping, health, travel, home, work, free time and Japanese celebrations — up to about JLPT N4.",
    "Өнгөрсөн цаг ба て хэлбэр, төлөвлөгөө, дэлгүүр, эрүүл мэнд, аялал, гэр орон, ажил, чөлөөт цаг, Японы баяр ёслол — JLPT N4 орчим хүртэл.",
  ),
  image: "/images/japanese/art-fuji-misaka.jpg",
  imageAlt: bi("Hokusai, Reflection in Lake at Misaka", "Хокүсай, «Мисака дахь нуурын тусгал»"),
  firstModule: modules[0]!,
  rest: modules.slice(1),
});
