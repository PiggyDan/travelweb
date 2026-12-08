import type { Module } from "../types";
import { bi } from "./build";
import { chineseC1Part1 } from "./chinese-c1-part1";
import { chineseC1Part2 } from "./chinese-c1-part2";
import { chineseC1Part3 } from "./chinese-c1-part3";
import { chineseC1Part4 } from "./chinese-c1-part4";
import { chineseC1Part5 } from "./chinese-c1-part5";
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

/* Chinese (Mandarin) — C1 (Advanced), for Mongolian speakers. To be checked by a Chinese teacher. */
export const chineseC1 = levelCourse({
  slug: "chinese-advanced-c1",
  // Owner\'s price (2026-12-08): $25 per Chinese level; all levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "chinese",
  subject: "zh",
  level: "C1",
  language: bi("Chinese", "Хятад"),
  subtitle: bi(
    "Formal written Chinese, advanced connectors and the language of work, law, science and literature (around HSK 5–6).",
    "Албан бичгийн хятад хэл, ахисан холбоос үгс, ажил, хууль, шинжлэх ухаан, уран зохиолын хэл (HSK 5–6 орчим).",
  ),
  description: bi(
    "Ten modules for learners who already speak Chinese with confidence. You will learn formal written Chinese (若, 均, 予以, 鉴于, 所, 其), advanced connectors (固然, 尚且…何况, 一旦, 除非, 以致, 与其说…不如说) and the tone words that change a sentence's attitude. Topics include business emails and negotiation, data and reports, technology and privacy, contracts and rental law, mental health, Li Bai and Lu Xun, Mongolia–China trade and desertification in the Gobi. Every explanation is in English and Mongolian, with pinyin, examples, readings, dialogues, an essay and speech guide, and a final assessment.",
    "Хятадаар итгэлтэй ярьдаг суралцагчдад зориулсан арван модуль. Та албан бичгийн хятад хэл (若, 均, 予以, 鉴于, 所, 其), ахисан холбоос үгс (固然, 尚且…何况, 一旦, 除非, 以致, 与其说…不如说), өгүүлбэрийн хандлагыг өөрчилдөг өнгө аясын үгсийг сурна. Бизнесийн и-мэйл ба хэлэлцээр, тоо баримт ба тайлан, технологи ба нууцлал, гэрээ ба түрээсийн хууль, сэтгэцийн эрүүл мэнд, Ли Бай ба Лу Шүнь, Монгол-Хятадын худалдаа, Говийн цөлжилт зэрэг сэдвийг хамарна. Тайлбар бүр англи, монгол хэлээр, пиньинь, жишээ, уншлага, харилцан яриа, эсээ ба илтгэлийн заавар, эцсийн үнэлгээтэй.",
  ),
  outcomes: [
    bi("Read and write formal Chinese: notices, emails, reports and contracts", "Албан хятад бичвэр унших, бичих: зар, и-мэйл, тайлан, гэрээ"),
    bi("Build complex arguments with advanced connectors", "Ахисан холбоос үгсээр нарийн үндэслэл бүтээх"),
    bi("Negotiate, disagree politely and understand indirect refusals", "Хэлэлцээр хийх, эелдэгээр санал зөрөх, шууд бус татгалзлыг ойлгох"),
    bi("Discuss technology, law, health, the economy and the environment", "Технологи, хууль, эрүүл мэнд, эдийн засаг, байгаль орчны тухай ярилцах"),
    bi("Appreciate classical poetry and modern literature, and write essays and speeches", "Сонгодог яруу найраг, орчин үеийн уран зохиолыг ойлгож, эсээ, илтгэл бичих"),
  ],
  image: "/images/chinese/great-wall.jpg",
  imageAlt: bi("The Great Wall of China", "Хятадын цагаан хэрэм"),
  modules: [...chineseC1Part1, ...chineseC1Part2, ...chineseC1Part3, ...chineseC1Part4, ...chineseC1Part5].map(varyAnswers),
});
