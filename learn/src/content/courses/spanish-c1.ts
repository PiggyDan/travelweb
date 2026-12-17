import type { Module } from "../types";
import { bi } from "./build";
import { levelCourse } from "./level-common";
import { spanishC1Part1 } from "./spanish-c1-part1";
import { spanishC1Part2 } from "./spanish-c1-part2";
import { spanishC1Part3 } from "./spanish-c1-part3";
import { spanishC1Part4 } from "./spanish-c1-part4";
import { spanishC1Part5 } from "./spanish-c1-part5";
import { spanishC1Part6 } from "./spanish-c1-part6";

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

/* Spanish — Advanced C1 (DELE C1), for Mongolian speakers. To be checked by a Spanish teacher. */
export const spanishC1 = levelCourse({
  slug: "spanish-advanced-c1",
  // Owner's price (2026-12-08): $25 per language level; all Spanish levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "spanish",
  subject: "es",
  level: "C1",
  language: bi("Spanish", "Испани"),
  subtitle: bi(
    "Understand every variety of Spanish, write like a professional and discuss politics, history, science and literature.",
    "Испани хэлний бүх хувилбарыг ойлгож, мэргэжлийн хүн шиг бичиж, улс төр, түүх, шинжлэх ухаан, уран зохиолын талаар хэлэлц.",
  ),
  description: bi(
    "An advanced Spanish course (DELE C1) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the varieties of Spanish, voseo and politeness, advanced grammar (the hard cases of the subjunctive, concession, complex conditions, formal relatives), academic and professional writing, society and politics, history and memory from al-Andalus to the Southern Cone, the city and its future, science, health and technology, Don Quixote, Machado, Lorca and the Latin American Boom, and idioms, proverbs and slang across countries. The course ends with mediation, an argumentative essay and a C1 test.",
    "Монгол хэлтэй хүмүүст зориулсан испани хэлний ахисан шатны (DELE C1) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт испани хэлний хувилбарууд, voseo ба эелдэг байдал, ахисан дүрэм (subjuntivo-гийн хэцүү тохиолдол, буулт, нийлмэл нөхцөл, албан харьцангуй үг), эрдэм шинжилгээ ба мэргэжлийн бичиг, нийгэм ба улс төр, Аль-Андалусаас Өмнөд Конус хүртэлх түүх ба ой санамж, хот ба түүний ирээдүй, шинжлэх ухаан, эрүүл мэнд ба технологи, Дон Кихот, Мачадо, Лорка ба Латин Америкийн «Бум», орон бүрийн хэлц, зүйр үг, ярианы үгийг судална. Зуучлал, үндэслэлтэй эссэ, C1 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Understand speakers from Spain and Latin America, including voseo", "Испани, Латин Америкийн, тэр дундаа voseo хэрэглэдэг хүмүүсийг ойлгох"),
    bi("Use the subjunctive, concession and complex conditions accurately", "Subjuntivo, буулт, нийлмэл нөхцөлийг нарийн хэрэглэх"),
    bi("Write formal letters, reports, reviews and argumentative essays", "Албан захидал, тайлан, шүүмж, үндэслэлтэй эссэ бичих"),
    bi("Discuss politics, history, science and literature with nuance", "Улс төр, түүх, шинжлэх ухаан, уран зохиолын талаар нарийн хэлэлцэх"),
    bi("Use idioms, proverbs and collocations naturally", "Хэлц, зүйр үг, тогтвортой хоршоог байгалийн жамаар хэрэглэх"),
  ],
  image: "/images/spanish/art-toledo.jpg",
  imageAlt: bi("View of Toledo by El Greco", "Эль Грекогийн «Толедо хотын дүр төрх»"),
  modules: [...spanishC1Part1, ...spanishC1Part3, ...spanishC1Part4, ...spanishC1Part2, ...spanishC1Part5, ...spanishC1Part6].map(varyAnswers),
});
