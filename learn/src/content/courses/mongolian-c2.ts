import { bi } from "./build";
import { levelCourse } from "./level-common";
import { mongolianC2Part1 } from "./mongolian-c2-part1";
import { mongolianC2Part2 } from "./mongolian-c2-part2";

/*
 * Mongolian — C2 (Mastery). DRAFT: ten modules written; must be checked by a qualified Mongolian teacher.
 */
export const mongolianC2 = levelCourse({
  slug: "mongolian-mastery-c2",
  category: "language",
  level: "C2",
  language: bi("Mongolian", "Монгол"),
  subtitle: bi(
    "Master the nuance, idiom and culture of Mongolian: honorifics, proverbs, poetry, history, diplomacy and translation.",
    "Монгол хэлний нарийн утга, хэлц, соёлыг төгс эзэмш: хүндэтгэл, зүйр үг, яруу найраг, түүх, дипломат ёс, орчуулга.",
  ),
  description: bi(
    "Mongolian C2 is the summit of the course. Across ten modules you master connotation and the honorific system, idioms and colour symbolism, proverbs, riddles, blessings and praise poems, the long song, khöömii and modern poetry, Mongolian history through its sources, dialects and the wider Mongolian world, diplomatic language and negotiation, humour and irony, and translation and interpreting. Every lesson is explained in English and Mongolian, with vocabulary, examples and quizzes, and the course ends with a capstone speech and a final assessment.",
    "Монгол хэлний C2 түвшин бол хөтөлбөрийн оргил. Арван бүлэгт утгын өнгө, хүндэтгэлийн тогтолцоо, хэлц, өнгөний бэлгэдэл, зүйр цэцэн үг, оньсого, ерөөл, магтаал, уртын дуу, хөөмий, орчин үеийн яруу найраг, сурвалжаар дамжсан Монголын түүх, аялгуу, монгол ертөнц, дипломат хэл, хэлэлцээ, хошин шог, ёг, орчуулга, хэлмэрчлэлийг эзэмшинэ. Хичээл бүр англи, монгол хэлээр тайлбарласан бөгөөд үгсийн сан, жишээ, тест, төгсгөлд илтгэл, эцсийн шалгалттай.",
  ),
  outcomes: [
    bi("Choose words by connotation and use honorific, humble and euphemistic speech correctly.", "Үгийг утгын өнгөөр нь сонгож, хүндэтгэлийн, даруу, зөөлрүүлсэн хэллэгийг зөв хэрэглэх."),
    bi("Understand and use idioms, proverbs, blessings and praise poems naturally.", "Хэлц, зүйр үг, ерөөл, магтаалыг ойлгож, зохистой хэрэглэх."),
    bi("Read poetry and historical sources and discuss contested history.", "Яруу найраг, түүхийн сурвалж уншиж, маргаантай түүхийг хэлэлцэх."),
    bi("Recognise dialects, irony and diplomatic subtext.", "Аялгуу, ёг, дипломат далд утгыг таних."),
    bi("Translate and interpret between Mongolian and English with cultural accuracy.", "Монгол, англи хэлний хооронд соёлын нарийвчлалтай орчуулж, хэлмэрчлэх."),
  ],
  image: "/images/naadam-musicians.jpg",
  imageAlt: bi("Musicians at Naadam", "Наадмын хөгжимчид"),
  // Owner's price (2026-12-07): $40 per Mongolian level; all levels together $150.
  price: { usd: 40, mnt: 138000 },
  modules: [...mongolianC2Part1, ...mongolianC2Part2],
});
