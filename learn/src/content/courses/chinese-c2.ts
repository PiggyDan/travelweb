import type { Module } from "../types";
import { bi } from "./build";
import { chineseC2Part1 } from "./chinese-c2-part1";
import { chineseC2Part2 } from "./chinese-c2-part2";
import { chineseC2Part3 } from "./chinese-c2-part3";
import { chineseC2Part4 } from "./chinese-c2-part4";
import { chineseC2Part5 } from "./chinese-c2-part5";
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
              const target = (qCount * 3 + Math.floor(qCount++ / 4)) % n;
              const shift = (target - x.answer + n) % n;
              return { ...x, options: x.options.map((_, i) => x.options[(i - shift + n) % n]!), answer: (x.answer + shift) % n };
            }),
          },
        }
      : l,
  ),
});

/* Chinese (Mandarin) — C2 (Mastery), for Mongolian speakers. To be checked by a Chinese teacher. */
export const chineseC2 = levelCourse({
  slug: "chinese-mastery-c2",
  // Owner\'s price (2026-12-08): $25 per Chinese level; all levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "chinese",
  subject: "zh",
  level: "C2",
  language: bi("Chinese", "Хятад"),
  subtitle: bi(
    "Idioms, classical Chinese, academic and diplomatic language, regional varieties and the finest distinctions (HSK 6 and beyond).",
    "Хэвшмэл хэллэг, сонгодог хятад хэл, эрдэм шинжилгээ ба дипломат хэл, бүс нутгийн аялгуу, хамгийн нарийн ялгаа (HSK 6 ба түүнээс дээш).",
  ),
  description: bi(
    "Ten modules for learners who want to master Chinese. You will study chengyu and xiehouyu in depth, read the Analects, the Daodejing and Tang poems, write academic abstracts and defend a thesis, decode editorials and internet slang, explore Putonghua, Cantonese and the dialects, and argue in formal debates. You will learn diplomatic language, banquet toasts and ceremony speeches, discuss the Yuan dynasty and the Tea Road through Mongolia, and train the fine distinctions tested in HSK 6: near-synonyms, measure words, focus and faulty sentences. Every explanation is in English and Mongolian, with pinyin, examples, readings, translation practice and a final assessment.",
    "Хятад хэлийг эзэмшихийг хүсэгчдэд зориулсан арван модуль. Та чэнъюй, шиэхоуюйг гүнзгий судалж, Лүнь юй, Дао Дэ Жин, Тан улсын шүлгийг уншиж, эрдэм шинжилгээний хураангуй бичиж, дипломын ажил хамгаалж, редакцийн нийтлэл, интернэтийн хэллэгийг тайлж, путунхуа, кантон хэл, аялгуунуудыг судалж, албан мэтгэлцээнд маргана. Дипломат хэл, хүлээн авалтын хундага өргөх үг, ёслолын илтгэл сурч, Юань гүрэн, Монголоор дамжсан Цайны замын тухай хэлэлцэж, HSK 6-д шалгадаг нарийн ялгааг (ойролцоо үгс, тооны нэр дагавар, онцлох бүтэц, алдаатай өгүүлбэр) дадлагажуулна. Тайлбар бүр англи, монгол хэлээр, пиньинь, жишээ, уншлага, орчуулгын дадлага, эцсийн үнэлгээтэй.",
  ),
  outcomes: [
    bi("Use chengyu, xiehouyu and classical patterns accurately", "Чэнъюй, шиэхоуюй, сонгодог хэв маягийг оновчтой хэрэглэх"),
    bi("Read classical texts, editorials and academic writing", "Сонгодог бичвэр, редакцийн нийтлэл, эрдэм шинжилгээний бичвэр унших"),
    bi("Write abstracts, summaries and translations between Mongolian and Chinese", "Хураангуй, товчлол бичих, монгол-хятад хооронд орчуулах"),
    bi("Speak in debates, ceremonies, banquets and presentations", "Мэтгэлцээн, ёслол, хүлээн авалт, илтгэлд үг хэлэх"),
    bi("Master the fine distinctions of HSK 6: near-synonyms, measure words, focus and faulty sentences", "HSK 6-ын нарийн ялгааг эзэмших: ойролцоо үг, тооны нэр дагавар, онцлох бүтэц, алдаатай өгүүлбэр"),
  ],
  image: "/images/chinese/tea-1870s.jpg",
  imageAlt: bi("Tea merchants in China in the 1870s", "1870-аад оны Хятадын цайны худалдаачид"),
  modules: [...chineseC2Part1, ...chineseC2Part2, ...chineseC2Part3, ...chineseC2Part4, ...chineseC2Part5].map(varyAnswers),
});
