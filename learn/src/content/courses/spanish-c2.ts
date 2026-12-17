import type { Module } from "../types";
import { bi } from "./build";
import { levelCourse } from "./level-common";
import { spanishC2Part1 } from "./spanish-c2-part1";
import { spanishC2Part2 } from "./spanish-c2-part2";
import { spanishC2Part3 } from "./spanish-c2-part3";
import { spanishC2Part4 } from "./spanish-c2-part4";
import { spanishC2Part5 } from "./spanish-c2-part5";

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
              const shift = (qCount++ * 3 + 1) % n;
              return { ...x, options: x.options.map((_, i) => x.options[(i - shift + n) % n]!), answer: (x.answer + shift) % n };
            }),
          },
        }
      : l,
  ),
});

/* Spanish — Mastery C2 (DELE C2), for Mongolian speakers. To be checked by a Spanish teacher. */
export const spanishC2 = levelCourse({
  slug: "spanish-mastery-c2",
  // Owner's price (2026-12-08): $25 per language level; all Spanish levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "spanish",
  subject: "es",
  level: "C2",
  language: bi("Spanish", "Испани"),
  subtitle: bi(
    "Spanish at the level of an educated native speaker: its history, its literature, rhetoric, the press, the law and translation.",
    "Боловсролтой төрөлх хэлтний түвшний испани хэл: түүх, уран зохиол, уран илтгэл, хэвлэл, хууль, орчуулга.",
  ),
  description: bi(
    "A mastery-level Spanish course (DELE C2) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the history of the language from Latin to the RAE, precision grammar (the future subjunctive, every use of se, focus and word order, punctuation and native speakers' errors), the Golden Age from the Lazarillo to Sor Juana, modern literature from Bécquer and Rubén Darío to today, rhetoric and great speeches, journalism and style guides, legal, economic and administrative Spanish, the languages of Spain and Latin America and the debate on inclusive language, and translation between Spanish and Mongolian, including literature, subtitling and humour. The course ends with the DELE C2, synthesis of sources, revising your own writing and a C2 test.",
    "Монгол хэлтэй хүмүүст зориулсан испани хэлний эзэмшлийн түвшний (DELE C2) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт латинаас RAE хүртэлх хэлний түүх, нарийвчилсан дүрэм (ирээдүй цагийн subjuntivo, se-гийн бүх хэрэглээ, онцлох ба үгийн дараалал, цэг тэмдэг, төрөлх хэлтний алдаа), «Ласарильо»-оос Сор Хуана хүртэлх Алтан зуун, Беккер, Рубен Дариогоос өнөөг хүртэлх орчин үеийн уран зохиол, уран илтгэл ба агуу илтгэлүүд, сэтгүүл зүй ба хэв маягийн гарын авлага, хууль, эдийн засаг, захиргааны испани хэл, Испани ба Латин Америкийн хэлнүүд, хүйсийн тэгш хэлний маргаан, мөн уран зохиол, хадмал, хошигнол зэрэг испани, монгол хэлний хоорондын орчуулгыг судална. DELE C2, эх сурвалж нэгтгэх, өөрийн бичвэрийг засах, C2 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Explain how Spanish developed from Latin and how its norm is set today", "Испани хэл латинаас хэрхэн үүссэн, өнөөдөр түүний хэм хэмжээг хэрхэн тогтоодгийг тайлбарлах"),
    bi("Use precision grammar, punctuation and word order like an educated native speaker", "Нарийн дүрэм, цэг тэмдэг, үгийн дараалал боловсролтой төрөлх хэлтэн шиг хэрэглэх"),
    bi("Read Golden Age and modern literature in the original", "Алтан зууны болон орчин үеийн уран зохиолыг эх хэлээр нь унших"),
    bi("Write speeches, columns, contracts and reports in the right register", "Илтгэл, нийтлэл, гэрээ, тайланг зөв хэв маягаар бичих"),
    bi("Translate between Spanish and Mongolian, including literature and humour", "Испани, монгол хэлний хооронд, тэр дундаа уран зохиол, хошигнолыг орчуулах"),
  ],
  image: "/images/spanish/art-meninas.jpg",
  imageAlt: bi("Las Meninas by Diego Velázquez", "Диего Веласкесийн «Менинас»"),
  modules: [...spanishC2Part1, ...spanishC2Part2, ...spanishC2Part3, ...spanishC2Part4, ...spanishC2Part5].map(varyAnswers),
});
