import type { Module } from "../types";
import { bi } from "./build";
import { koreanC2Part1 } from "./korean-c2-part1";
import { koreanC2Part2 } from "./korean-c2-part2";
import { koreanC2Part3 } from "./korean-c2-part3";
import { koreanC2Part4 } from "./korean-c2-part4";
import { koreanC2Part5 } from "./korean-c2-part5";
import { levelCourse } from "./level-common";

/** Rotates each question's options so the right answer lands in varied positions. */
let qCount = 0;
const varyAnswers = (m: Module): Module => ({
  ...m,
  lessons: m.lessons.map((l) =>
    l.quiz
      ? {
          ...l,
          quiz: {
            ...l.quiz,
            questions: l.quiz.questions.map((x) => {
              const n = x.options.length;
              const shift = (qCount++ * 3 + 2) % n;
              return { ...x, options: x.options.map((_, i) => x.options[(i - shift + n) % n]!), answer: (x.answer + shift) % n };
            }),
          },
        }
      : l,
  ),
});


/* Korean — C2 (Mastery, TOPIK II level 6 and beyond), for Mongolian speakers. To be checked by a Korean teacher. */
export const koreanC2 = levelCourse({
  slug: "korean-mastery-c2",
  // Owner's price (2026-12-08): $25 per language level; all Korean levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "korean",
  subject: "ko",
  level: "C2",
  language: bi("Korean", "Солонгос"),
  subtitle: bi(
    "Hanja and idioms, classical texts, academic and diplomatic language, dialects, translation and the finest distinctions (TOPIK II level 6 and beyond).",
    "Ханз ба хэлц, сонгодог бичвэр, эрдэм шинжилгээ ба дипломат хэл, аялгуу, орчуулга, хамгийн нарийн ялгаа (TOPIK II-ийн 6-р түвшин ба түүнээс дээш).",
  ),
  description: bi(
    "Ten modules for learners who want to master Korean. You will decode Sino-Korean words through Hanja, use body idioms and puns, read the Hunminjeongeum preface, classical sijo and the Analects in Korean, write a thesis abstract and defend it, read headlines, editorials and internet slang, and understand Gyeongsang, Jeolla, Chungcheong, Jeju and North Korean speech. You will argue in formal debates, decode diplomatic statements, give speeches and toasts, speak appropriately at weddings and funerals, discuss Confucian values, 정, 눈치 and modern history, master the fine distinctions tested in TOPIK level 6, and translate and interpret between Mongolian and Korean. Every explanation is in English and Mongolian, with a Cyrillic reading guide, examples, readings and a final assessment.",
    "Солонгос хэлийг эзэмшихийг хүсэгчдэд зориулсан арван модуль. Та ханзаар дамжуулан ханз гаралтай үгийг тайлж, биеийн хэлц, үгийн тоглоом хэрэглэж, «Хүнминжонъым»-ий өмнөх үг, сонгодог сижо, «Лүнь юй»-г солонгосоор уншиж, дипломын ажлын хураангуй бичиж хамгаалж, гарчиг, редакцийн нийтлэл, интернетийн хэллэгийг уншиж, Кёнсан, Жолла, Чхунчхон, Жэжү, Хойд Солонгосын яриаг ойлгоно. Албан мэтгэлцээнд маргаж, дипломат мэдэгдлийг тайлж, илтгэл, хундага өргөх үг хэлж, хурим, оршуулгад зохих үг хэлж, Күнзийн үнэт зүйлс, 정, 눈치, орчин үеийн түүхийн тухай хэлэлцэж, TOPIK-ийн 6-р түвшинд шалгадаг нарийн ялгааг эзэмшиж, монгол, солонгос хооронд орчуулж, хэлмэрчилнэ. Тайлбар бүр англи, монгол хэлээр, кирилл дуудлага, жишээ, уншлага, эцсийн үнэлгээтэй.",
  ),
  outcomes: [
    bi("Decode Sino-Korean vocabulary through Hanja and use idioms, proverbs and wordplay", "Ханзаар ханз гаралтай үгийг тайлж, хэлц, зүйр үг, үгийн тоглоом хэрэглэх"),
    bi("Read classical texts, editorials, academic papers and diplomatic statements", "Сонгодог бичвэр, редакцийн нийтлэл, эрдэм шинжилгээний өгүүлэл, дипломат мэдэгдэл унших"),
    bi("Understand major dialects and North Korean Korean", "Гол аялгуу ба Хойд Солонгосын хэлийг ойлгох"),
    bi("Debate, give speeches and toasts, and speak appropriately on formal occasions", "Мэтгэлцэж, илтгэл, хундага өргөх үг хэлж, албан ёслолд зохих ёсоор ярих"),
    bi("Master TOPIK level 6 distinctions and translate between Mongolian and Korean", "TOPIK-ийн 6-р түвшний нарийн ялгааг эзэмшиж, монгол, солонгос хооронд орчуулах"),
  ],
  image: "/images/korean/donggwoldo.jpg",
  imageAlt: bi("Donggwoldo, a Joseon-era painting of the royal palaces", "Чосон үеийн ордны зураг Донгвольдо"),
  modules: [...koreanC2Part1, ...koreanC2Part2, ...koreanC2Part3, ...koreanC2Part4, ...koreanC2Part5].map(varyAnswers),
});
