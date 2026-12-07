import { bi } from "./build";
import { levelCourse } from "./level-common";
import { mongolianB1Part1 } from "./mongolian-b1-part1";
import { mongolianB1Part2 } from "./mongolian-b1-part2";

/*
 * Mongolian — B1 (Intermediate). DRAFT, unpublished: ten modules written; must be checked by a qualified
 * Mongolian teacher before publication.
 */
export const mongolianB1 = levelCourse({
  slug: "mongolian-intermediate-b1",
  category: "language",
  level: "B1",
  language: bi("Mongolian", "Монгол"),
  subtitle: bi(
    "Tell stories, report what you hear and handle formal and everyday Mongolian with confidence.",
    "Түүх ярьж, сонссоноо дамжуулж, албан болон өдөр тутмын монгол хэлийг итгэлтэй хэрэглэ.",
  ),
  description: bi(
    "Mongolian B1 takes you from basic survival Mongolian to independent use. Across ten modules you learn to tell life stories, describe travel and the countryside, speak about work, health, nature, media, technology, education and customs, and use participles, converbs, passive and causative forms, reported speech and modal particles. Every lesson is explained in English and Mongolian, with vocabulary, examples and short quizzes, and the course ends with a final assessment.",
    "Монгол хэлний B1 түвшин нь суурь түвшнээс бие даан хэрэглэх чадварт хүргэнэ. Арван бүлэгт амьдралын түүх, аялал, хөдөө, ажил, эрүүл мэнд, байгаль, мэдээ, технологи, боловсрол, заншлын сэдвээр ярьж, үйлт нэр, нөхцөлт үйл, үйлийн төлөв, дамжуулсан яриа, сул үгсийг эзэмшинэ. Хичээл бүр англи, монгол хэлээр тайлбарласан бөгөөд үгсийн сан, жишээ, богино тест, төгсгөлд эцсийн шалгалттай.",
  ),
  outcomes: [
    bi("Tell your life story and describe experiences with participles and converbs.", "Үйлт нэр, нөхцөлт үйлээр амьдралын түүх, туршлагаа ярих."),
    bi("Report what others said or what you heard with гэж and гэнэ.", "Бусдын хэлсэн, сонссоныг гэж, гэнэ-ээр дамжуулах."),
    bi("Use passive and causative forms in health, technology and work contexts.", "Эрүүл мэнд, технологи, ажлын хүрээнд үйлийн болон хүргэх төлвийг хэрэглэх."),
    bi("Choose the right register and honorific words in customs and etiquette.", "Заншил, ёс зүйд тохирох хэлний хэв шинж, хүндэтгэлийн үг сонгох."),
    bi("Understand and use common Mongolian proverbs.", "Монгол зүйр цэцэн үгийг ойлгож, хэрэглэх."),
  ],
  image: "/images/riders-steppe.jpg",
  imageAlt: bi("Riders on the steppe", "Тал нутгийн морьтнууд"),
  // Owner's price (2026-12-07): $40 per Mongolian level; all levels together $200.
  price: { usd: 40, mnt: 138000 },
  modules: [...mongolianB1Part1, ...mongolianB1Part2],
});
