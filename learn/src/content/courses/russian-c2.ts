import type { Module } from "../types";
import { bi } from "./build";
import { levelCourse } from "./level-common";
import { russianC2Part1 } from "./russian-c2-part1";
import { russianC2Part2 } from "./russian-c2-part2";
import { russianC2Part3 } from "./russian-c2-part3";
import { russianC2Part4 } from "./russian-c2-part4";
import { russianC2Part5 } from "./russian-c2-part5";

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

/* Russian — Mastery C2 (ТРКИ-4 level), for Mongolian speakers. To be checked by a Russian teacher. */
export const russianC2 = levelCourse({
  slug: "russian-mastery-c2",
  // Owner's price (2026-12-08): $25 per language level; all Russian levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "russian",
  subject: "ru",
  level: "C2",
  language: bi("Russian", "Орос"),
  subtitle: bi(
    "Read the classics in the original, speak like an orator, edit like a journalist and translate like a professional.",
    "Сонгодог зохиолыг эх хэлээр нь уншиж, уран илтгэгч шиг ярьж, сэтгүүлч шиг засварлаж, мэргэжлийн орчуулагч шиг орчуул.",
  ),
  description: bi(
    "A mastery-level Russian course (ТРКИ-4) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the history and layers of the language (Church Slavonic, archaisms and words that came from the steppe), Gogol, Tolstoy and Bulgakov in the original, rhetoric and debate, journalism and editing, dialects, jargon and pronunciation norms, key Russian ideas from тоска to Eurasianism, diplomatic, legal and economic Russian, the finest points of grammar and punctuation, and the art of literary translation between Mongolian and Russian. The course ends with writing in three genres, a full debate and a C2 test.",
    "Монгол хэлтэй хүмүүст зориулсан орос хэлний дээд түвшний (ТРКИ-4) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт хэлний түүх, давхарга (сүмийн славян, архаизм, талаас ирсэн үгс), Гоголь, Толстой, Булгаковыг эх хэлээр нь, уран илтгэл, мэтгэлцээн, сэтгүүл зүй, редакторлол, аялга, мэргэжлийн хар яриа, дуудлагын хэм хэмжээ, тоскаас евразийн үзэл хүртэлх оросын гол санаа, дипломат, хууль, эдийн засгийн орос хэл, хэл зүй, цэг таслалын нарийн ширийн, монгол-орос уран зохиолын орчуулгын урлагийг судална. Гурван төрлөөр бичих, бүтэн мэтгэлцээн, C2 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Read classical and modern Russian literature in the original and analyse its style", "Сонгодог ба орчин үеийн орос уран зохиолыг эх хэлээр нь уншиж, хэв маягийг задлан шинжлэх"),
    bi("Give speeches, debate and recognise manipulation and euphemism", "Илтгэл тавьж, мэтгэлцэж, заль мэх, эвфемизмыг таних"),
    bi("Write and edit articles, columns, legal and diplomatic texts", "Нийтлэл, булан, хууль, дипломат бичвэр бичиж, засварлах"),
    bi("Master stress norms, punctuation, government and numerals", "Өргөлтийн хэм хэмжээ, цэг таслал, удирдлага, тоон нэрийг эзэмших"),
    bi("Translate literature, humour and subtitles between Mongolian and Russian", "Монгол, орос хэл хооронд уран зохиол, хошигнол, хадмал орчуулах"),
  ],
  image: "/images/russian/art-trinity.jpg",
  imageAlt: bi("Andrei Rublev's Trinity icon", "Андрей Рублёвын «Гурвал» дүрс"),
  modules: [...russianC2Part1, ...russianC2Part2, ...russianC2Part3, ...russianC2Part4, ...russianC2Part5].map(varyAnswers),
});
