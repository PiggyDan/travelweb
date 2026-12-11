import type { Module } from "../types";
import { bi } from "./build";
import { levelCourse } from "./level-common";
import { russianC1Part1 } from "./russian-c1-part1";
import { russianC1Part2 } from "./russian-c1-part2";
import { russianC1Part3 } from "./russian-c1-part3";
import { russianC1Part4 } from "./russian-c1-part4";
import { russianC1Part5 } from "./russian-c1-part5";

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

/* Russian — Advanced C1 (ТРКИ-3 level), for Mongolian speakers. To be checked by a Russian teacher. */
export const russianC1 = levelCourse({
  slug: "russian-advanced-c1",
  // Owner's price (2026-12-08): $25 per language level; all Russian levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "russian",
  subject: "ru",
  level: "C1",
  language: bi("Russian", "Орос"),
  subtitle: bi(
    "Switch between styles, write academic and business Russian, read the classics and translate from Mongolian.",
    "Хэв маягаа сольж, эрдэм шинжилгээ, бизнесийн орос хэлээр бичиж, сонгодог зохиол уншиж, монголоос орчуулах.",
  ),
  description: bi(
    "An advanced Russian course (ТРКИ-3 level) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the functional styles of Russian, the fine points of aspect, prefixes and paronyms, academic and business writing, law, twentieth-century history and Russia–Mongolia relations, the great writers from Pushkin to Chekhov, idioms, slang and humour, science and the environment, and translation and interpreting between Mongolian and Russian. The course ends with an essay, speaking practice and a C1 test.",
    "Монгол хэлтэй хүмүүст зориулсан орос хэлний ахисан шатны (ТРКИ-3 түвшин) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт орос хэлний үүргийн хэв маяг, үйлийн төрлийн нарийн утга, угтвар, пароним, эрдэм шинжилгээ, бизнесийн бичиг, хууль, XX зууны түүх, Орос-Монголын харилцаа, Пушкинаас Чехов хүртэлх агуу зохиолчид, хэвшмэл хэллэг, хар яриа, хошигнол, шинжлэх ухаан, байгаль орчин, монгол-орос орчуулга, аман орчуулгыг судална. Эссэ, ярианы дадлага, C1 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Choose the right style: colloquial, academic, official or journalistic", "Зөв хэв маягийг сонгох: ярианы, эрдэм шинжилгээний, албан, сэтгүүл зүйн"),
    bi("Write abstracts, essays, business letters and read contracts", "Хураангуй, эссэ, бизнесийн захидал бичиж, гэрээ унших"),
    bi("Discuss history, society, science and literature in depth", "Түүх, нийгэм, шинжлэх ухаан, уран зохиолыг гүнзгий хэлэлцэх"),
    bi("Understand idioms, proverbs, slang, irony and quotes from films and books", "Хэвшмэл хэллэг, зүйр үг, хар яриа, ёгт, кино, номын ишлэлийг ойлгох"),
    bi("Translate and interpret between Mongolian and Russian", "Монгол, орос хэл хооронд бичгийн болон аман орчуулга хийх"),
  ],
  image: "/images/russian/st-basil.jpg",
  imageAlt: bi("Saint Basil's Cathedral in Moscow", "Москва дахь Гэгээн Василийн сүм"),
  modules: [...russianC1Part1, ...russianC1Part2, ...russianC1Part3, ...russianC1Part4, ...russianC1Part5].map(varyAnswers),
});
