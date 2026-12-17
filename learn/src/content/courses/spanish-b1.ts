import { bi } from "./build";
import { levelCourse } from "./level-common";
import { spanishB1Part1 } from "./spanish-b1-part1";
import { spanishB1Part2 } from "./spanish-b1-part2";

export const spanishB1 = levelCourse({
  slug: "spanish-intermediate-b1",
  // Owner's price (2026-12-08): $25 per language level; all Spanish levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "spanish",
  subject: "es",
  level: "B1",
  language: bi("Spanish", "Испани"),
  subtitle: bi("Tell stories, talk about the future, give opinions and solve everyday problems in Spanish.", "Түүх ярих, ирээдүйн тухай ярих, санал бодлоо хэлэх, өдөр тутмын асуудлыг испани хэлээр шийдэх."),
  description: bi(
    "An intermediate Spanish course for Mongolian speakers, aimed at the DELE B1 level. Ten modules take you through life stories and travel (imperfecto, indefinido, perfecto, pluscuamperfecto), the future and conditions, the present subjunctive for wishes, feelings and advice, health and commands, media and technology, reported speech, education and work, culture and society, double pronouns, por and para, and everyday problems. Every lesson has explanations in English and Mongolian, vocabulary with reading guides, examples and a short quiz, and the course ends with a B1 assessment.",
    "Монгол хэлтэй хүмүүст зориулсан испани хэлний дунд шатны сургалт, DELE B1 түвшинд чиглэсэн. Арван модулиар амьдралын түүх, аялал (imperfecto, indefinido, perfecto, pluscuamperfecto), ирээдүй ба нөхцөл, хүсэл мэдрэмж зөвлөгөөний presente de subjuntivo, эрүүл мэнд ба тушаах хэлбэр, хэвлэл мэдээлэл ба технологи, шууд бус яриа, боловсрол ба ажил, соёл ба нийгэм, хоёр төлөөний үг, por ба para, өдөр тутмын асуудлыг судална. Хичээл бүрт англи, монгол тайлбар, дуудлагын заавартай үгс, жишээ, богино тест байх бөгөөд курс B1 шалгалтаар төгснө.",
  ),
  outcomes: [
    bi("Tell stories and life events with the imperfecto, indefinido, perfecto and pluscuamperfecto.", "Imperfecto, indefinido, perfecto, pluscuamperfecto-оор түүх, амьдралын үйл явдал ярих."),
    bi("Talk about plans, predictions and conditions with the future, the conditional and si.", "Futuro, condicional, si-ээр төлөвлөгөө, таамаг, нөхцөлийн тухай ярих."),
    bi("Use the present subjunctive for wishes, feelings, advice, doubt and future time.", "Хүсэл, мэдрэмж, зөвлөгөө, эргэлзээ, ирээдүйн цагт presente de subjuntivo хэрэглэх."),
    bi("Report what others said and combine pronouns, relative clauses, por and para correctly.", "Бусдын хэлснийг дамжуулж, төлөөний үг, харьяа өгүүлбэр, por, para-г зөв хослуулах."),
    bi("Handle everyday problems, write a formal email and prepare for DELE B1.", "Өдөр тутмын асуудлыг шийдэж, албан имэйл бичиж, DELE B1-д бэлдэх."),
  ],
  image: "/images/spanish/plaza-de-espana.jpg",
  imageAlt: bi("Plaza de España in Seville", "Севильягийн Испанийн талбай"),
  modules: [...spanishB1Part1, ...spanishB1Part2],
});
