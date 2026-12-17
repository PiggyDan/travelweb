import { bi } from "./build";
import { levelCourse } from "./level-common";
import { spanishB2Part1 } from "./spanish-b2-part1";
import { spanishB2Part2 } from "./spanish-b2-part2";

/* Spanish — Upper intermediate B2 (DELE B2 level), for Mongolian speakers. To be checked by a Spanish teacher. */
export const spanishB2 = levelCourse({
  slug: "spanish-upper-intermediate-b2",
  // Owner's price (2026-12-08): $25 per language level; all Spanish levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "spanish",
  subject: "es",
  level: "B2",
  language: bi("Spanish", "Испани"),
  subtitle: bi("Master the subjunctive and argue your point about society, culture and the environment", "Subjuntivo-г эзэмшиж, нийгэм, соёл, байгаль орчны талаар үзэл бодлоо хамгаал"),
  description: bi(
    "A ten-module upper-intermediate course for Mongolian speakers. You will use the imperfect and pluperfect subjunctive, unreal conditions, the compound future and conditional, the subjunctive in relative and concessive clauses, full reported speech, the passive and impersonal se, and write a DELE-style argumentative text. Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан арван модультай ахисан дунд шатны курс. Та imperfecto болон pluscuamperfecto de subjuntivo, бодит бус нөхцөл, нийлмэл ирээдүй ба condicional, харьяа болон concesiva өгүүлбэр дэх subjuntivo, бүрэн шууд бус яриа, идэвхгүй хэв ба se-тэй хувийн бус өгүүлбэр хэрэглэх, DELE маягийн үндэслэлтэй эссэ бичих чадвартай болно. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, шалгалттай.",
  ),
  outcomes: [
    bi("Use the imperfect and pluperfect subjunctive with confidence", "Imperfecto ба pluscuamperfecto de subjuntivo-г итгэлтэй хэрэглэх"),
    bi("Talk about unreal situations, regrets and probability in the past", "Бодит бус нөхцөл, харамсал, өнгөрсөн дэх магадлалын тухай ярих"),
    bi("Report what others said and use the passive and impersonal se", "Бусдын хэлснийг дамжуулах, идэвхгүй хэв ба se-тэй өгүүлбэр хэрэглэх"),
    bi("Connect ideas clearly with discourse markers and advanced periphrases", "Ярианы холбоос, нийлмэл хэллэгээр санаагаа тодорхой холбох"),
    bi("Write a structured opinion text at DELE B2 level", "DELE B2 түвшний бүтэцтэй үзэл бодлын бичвэр бичих"),
  ],
  image: "/images/spanish/plaza-de-espana.jpg",
  imageAlt: bi("Plaza de España in Seville", "Севильягийн Испанийн талбай"),
  modules: [...spanishB2Part1, ...spanishB2Part2],
});
