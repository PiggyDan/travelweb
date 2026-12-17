import type { Module } from "../types";
import { bi } from "./build";
import { germanC2Part1 } from "./german-c2-part1";
import { germanC2Part2 } from "./german-c2-part2";
import { germanC2Part3 } from "./german-c2-part3";
import { germanC2Part4 } from "./german-c2-part4";
import { germanC2Part5 } from "./german-c2-part5";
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

/* German — Mastery C2 (Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom level), for Mongolian speakers. To be checked by a German teacher. */
export const germanC2 = levelCourse({
  slug: "german-mastery-c2",
  // Owner's price (2026-12-08): $25 per language level; all German levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "german",
  subject: "de",
  level: "C2",
  language: bi("German", "Герман"),
  subtitle: bi(
    "Read Goethe, Heine and Kafka in the original, speak like an orator, edit like a journalist and translate like a professional.",
    "Гёте, Гейне, Кафкаг эх хэлээр нь уншиж, уран илтгэгч шиг ярьж, сэтгүүлч шиг засварлаж, мэргэжлийн орчуулагч шиг орчуул.",
  ),
  description: bi(
    "A mastery-level German course (Goethe-Zertifikat C2) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the history of the language from Luther to the spelling reform and gender-fair German, poetry and prose in the original from Heine and Rilke to Galsan Tschinag, rhetoric and great German speeches, journalism and editing, key ideas of German philosophy from Kant to Habermas, legal, diplomatic and economic German, the finest points of grammar and punctuation, pronunciation, Kiezdeutsch, language change and Leichte Sprache, and the art of literary translation and subtitling. The course ends with writing, summarising, mediation, debate practice and a C2 test.",
    "Монгол хэлтэй хүмүүст зориулсан герман хэлний дээд түвшний (Goethe-Zertifikat C2) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт Лютерээс бичгийн дүрмийн шинэчлэл, хүйсийн тэгш хэл хүртэлх хэлний түүх, Гейне, Рилькеээс Галсан Чинаг хүртэлх яруу найраг, зохиолыг эх хэлээр нь, уран илтгэх урлаг, германы агуу илтгэлүүд, сэтгүүл зүй, редакторлол, Кантаас Хабермас хүртэлх германы философийн гол санаа, хууль, дипломат, эдийн засгийн герман хэл, хэл зүй, цэг таслалын нарийн ширийн, дуудлага, Kiezdeutsch, хэлний өөрчлөлт, хялбар хэл, уран зохиолын орчуулга, хадмалын урлагийг судална. Бичих, хураангуйлах, зуучлах, мэтгэлцээний дадлага, C2 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Read German poetry, classical and contemporary prose in the original and analyse its style", "Герман яруу найраг, сонгодог болон орчин үеийн зохиолыг эх хэлээр нь уншиж, хэв маягийг задлан шинжлэх"),
    bi("Give speeches, debate spontaneously and recognise manipulation", "Илтгэл тавьж, шууд мэтгэлцэж, хууран мэхлэлтийг таних"),
    bi("Write and edit articles, columns, legal, diplomatic and economic texts", "Нийтлэл, булан, хууль, дипломат, эдийн засгийн бичвэр бичиж, засварлах"),
    bi("Master commas, rare Konjunktiv forms, genitive government and standard pronunciation", "Таслал, Konjunktiv-ийн ховор хэлбэр, Genitiv удирдлага, стандарт дуудлагыг эзэмших"),
    bi("Translate literature, humour and subtitles between Mongolian and German", "Монгол, герман хэл хооронд уран зохиол, хошигнол, хадмал орчуулах"),
  ],
  image: "/images/german/art-wanderer.jpg",
  imageAlt: bi("Wanderer above the Sea of Fog by Caspar David Friedrich", "Каспар Давид Фридрихийн «Манантай далайн дээрх аянчин»"),
  modules: [...germanC2Part1, ...germanC2Part2, ...germanC2Part3, ...germanC2Part4, ...germanC2Part5].map(varyAnswers),
});
