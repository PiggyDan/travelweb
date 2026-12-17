import type { Module } from "../types";
import { bi } from "./build";
import { germanC1Part1 } from "./german-c1-part1";
import { germanC1Part2 } from "./german-c1-part2";
import { germanC1Part3 } from "./german-c1-part3";
import { germanC1Part4 } from "./german-c1-part4";
import { germanC1Part5 } from "./german-c1-part5";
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

/* German — Advanced C1 (Goethe-Zertifikat C1 level), for Mongolian speakers. To be checked by a German teacher. */
export const germanC1 = levelCourse({
  slug: "german-advanced-c1",
  // Owner's price (2026-12-08): $25 per language level; all German levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "german",
  subject: "de",
  level: "C1",
  language: bi("German", "Герман"),
  subtitle: bi(
    "Choose the right register, write academic and business German, read the classics and prepare for Goethe C1.",
    "Зөв хэв маягаа сонгож, эрдэм шинжилгээ, бизнесийн герман хэлээр бичиж, сонгодог зохиол уншиж, Goethe C1-д бэлдэх.",
  ),
  description: bi(
    "An advanced German course (Goethe-Zertifikat C1 level) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover registers and nominal style, the finer points of grammar, modal particles and conversation strategies, academic German, work and business, politics and society, twentieth-century history and the GDR–Mongolia connection, the great writers from Goethe to Kafka and Brecht, idioms, Austrian and Swiss German, and translation between Mongolian and German. The course ends with exam training for writing and speaking, a grammar review and a C1 test.",
    "Монгол хэлтэй хүмүүст зориулсан герман хэлний ахисан шатны (Goethe-Zertifikat C1 түвшин) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт хэв маягийн түвшин ба нэрийн хэв, хэл зүйн нарийн ширийн, сул үг ба ярианы арга барил, эрдэм шинжилгээний герман хэл, ажил ба бизнес, улс төр ба нийгэм, XX зууны түүх ба БНАГУ-Монголын холбоо, Гётеэс Кафка, Брехт хүртэлх агуу зохиолчид, хэвшмэл хэллэг, Австри, Швейцарийн герман хэл, монгол-герман орчуулгыг судална. Бичих, ярих шалгалтын бэлтгэл, хэл зүйн давтлага, C1 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Choose the right register: colloquial, standard, academic or official", "Зөв хэв маягийг сонгох: ярианы, стандарт, эрдэм шинжилгээний, албан"),
    bi("Use nominal style, participle phrases and passive alternatives in writing", "Бичгэдээ нэрийн хэв, причастын хэллэг, үйлдэгдэх хэвийн хувилбарыг хэрэглэх"),
    bi("Write academic texts, business letters and a C1 argumentative essay", "Эрдэм шинжилгээний бичвэр, бизнесийн захидал, C1 үндэслэлтэй эссэ бичих"),
    bi("Discuss history, politics, the economy and literature in depth", "Түүх, улс төр, эдийн засаг, уран зохиолыг гүнзгий хэлэлцэх"),
    bi("Understand particles, idioms, irony and the varieties of German", "Сул үг, хэвшмэл хэллэг, ёгт, герман хэлний хувилбаруудыг ойлгох"),
  ],
  image: "/images/german/berlin-wall-1989.jpg",
  imageAlt: bi("The fall of the Berlin Wall, 1989", "Берлиний хана нурсан нь, 1989"),
  modules: [...germanC1Part1, ...germanC1Part2, ...germanC1Part3, ...germanC1Part4, ...germanC1Part5].map(varyAnswers),
});
