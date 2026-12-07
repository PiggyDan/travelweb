import { bi } from "./build";
import { englishC1Part1 } from "./english-c1-part1";
import { englishC1Part2 } from "./english-c1-part2";
import { englishC1Part3 } from "./english-c1-part3";
import { englishC1Part4 } from "./english-c1-part4";
import { englishC1Part5 } from "./english-c1-part5";
import { levelCourse } from "./level-common";

/* English — C1 (Advanced), for Mongolian speakers. Ten modules; to be checked by an English teacher. */
export const englishC1 = levelCourse({
  slug: "english-advanced-c1",
  category: "english",
  subject: "en",
  level: "C1",
  language: bi("English", "Англи"),
  subtitle: bi("Use English fluently and precisely for study, work and public life", "Сурлага, ажил, нийгмийн амьдралд англи хэлийг чөлөөтэй, нарийн хэрэглэ"),
  description: bi(
    "A ten-module advanced course for Mongolian speakers. You will discuss communication, science, law, health, the media, cities, psychology, the economy and literature, and learn the grammar of formal and academic English: nominalisation, the impersonal passive, formal obligation and conditions, advanced relative and participle clauses, reporting verbs, inversion, the subjunctive, ellipsis and hedging. You will write complaints, reviews, essays, CVs, cover letters, summaries and abstracts, and the course ends with a final assessment and writing task. Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан арван модультай ахисан шатны курс. Та харилцаа, шинжлэх ухаан, хууль, эрүүл мэнд, хэвлэл мэдээлэл, хот, сэтгэл судлал, эдийн засаг, уран зохиолын тухай ярилцаж, албан болон эрдэм шинжилгээний англи хэлний дүрэм сурна: нэрлэлт, хүн тодорхойгүй идэвхгүй хэв, албан үүрэг ба нөхцөл, ахисан харьцангуй өгүүлбэр, үйлт нэрийн хэллэг, дамжуулах үйл үг, урвуу эрэмбэ, subjunctive, орхил, болгоомжлол. Гомдол, шүүмж, эссэ, анкет, хүсэлт захидал, хураангуй, товч агуулга бичих бөгөөд курс эцсийн шалгалт, бичгийн даалгавраар төгсөнө. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, шалгалттай.",
  ),
  outcomes: [
    bi("Read and discuss texts on science, law, health, economics and the media", "Шинжлэх ухаан, хууль, эрүүл мэнд, эдийн засаг, хэвлэл мэдээллийн бичвэр уншиж ярилцах"),
    bi("Write in a formal, concise style with nominalisation, the passive and hedging", "Нэрлэлт, идэвхгүй хэв, болгоомжлол ашиглан албан, товч хэв маягаар бичих"),
    bi("Argue, persuade and negotiate diplomatically", "Дипломат байдлаар маргах, итгүүлэх, тохиролцох"),
    bi("Analyse literature and write a review", "Уран зохиолыг задлан шинжилж, шүүмж бичих"),
    bi("Write essays, complaints, CVs, cover letters, summaries and abstracts", "Эссэ, гомдол, анкет, хүсэлт захидал, хураангуй, товч агуулга бичих"),
  ],
  image: "/images/english/london-thames.jpg",
  imageAlt: bi("The Thames in London", "Лондон дахь Темза гол"),
  // Owner's price (2026-12-07): $30 per English level; all levels together $150.
  price: { usd: 30, mnt: 104000 },
  modules: [...englishC1Part1, ...englishC1Part3, ...englishC1Part4, ...englishC1Part2, ...englishC1Part5],
});
