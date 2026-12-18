import { bi } from "./build";
import { levelCourse } from "./level-common";
import { frenchLevelModules } from "./french-level-helper";
import { frenchC1Part1 } from "./french-c1-part1";
import { frenchC1Part2 } from "./french-c1-part2";
import { frenchC1Part3 } from "./french-c1-part3";
import { frenchC1Part4 } from "./french-c1-part4";
import { frenchC1Part5 } from "./french-c1-part5";

/* French — Advanced C1. DRAFT CONTENT, not yet reviewed by a qualified French teacher. */

export const frenchC1 = levelCourse({
  slug: "french-advanced-c1",
  // Owner's price: $25 per French level (authoritative server price in backend/app/learn_catalog.py).
  price: { usd: 25, mnt: 87000 },
  category: "french",
  subject: "fr",
  level: "C1",
  language: bi("French", "Франц"),
  subtitle: bi(
    "Precise vocabulary, nuance, academic French, presentations and critical reading.",
    "Нарийн үгсийн сан, утгын нарийн ялгаа, эрдэм шинжилгээний франц хэл, илтгэл, шүүмжлэлтэй уншлага.",
  ),
  description: bi(
    "An advanced French course for Mongolian speakers, in ten modules of five lessons. Choose the precise word, master collocations and false friends, and express nuance, hedging, emphasis and irony. Use complex grammar — the past subjunctive, the ne explétif, inversion, participle agreement and causatives. Write academic French (dissertation, abstract, synthesis), formal letters and editorials; give presentations and handle questions; follow lectures, radio interviews, fast speech and regional accents; read critically, from popular science to Victor Hugo; and discuss French society — laïcité, la francophonie, politics, the social model and ecology. Finish with a C1 assessment. All explanations are in English and Mongolian.",
    "Монгол хэлтэй хүмүүст зориулсан франц хэлний ахисан шатны, тус бүр таван хичээлтэй арван модультай сургалт. Оновчтой үг сонгож, хэвшмэл хослол, хуурамч найзыг эзэмшиж, утгын нарийн ялгаа, зөөлрүүлэлт, онцлолт, егөөдлийг илэрхийлнэ. Нийлмэл дүрэм — өнгөрсөн subjonctif, ne explétif, урвуу дараалал, үйлт нэрийн зохицол, үйлдүүлэх хэв. Эрдэм шинжилгээний франц хэлээр (dissertation, хураангуй, синтез), албан захидал, редакцийн нийтлэл бичих; илтгэл тавьж, асуултад хариулах; лекц, радио ярилцлага, хурдан яриа, бүс нутгийн аялга ойлгох; шинжлэх ухааны танин мэдэхүйгээс Виктор Юго хүртэл шүүмжлэлтэй унших; Францын нийгмийн тухай — лаисите, франкофони, улс төр, нийгмийн загвар, экологи — ярилцах. C1 шалгалтаар төгсөнө. Бүх тайлбар англи, монгол хэлээр.",
  ),
  outcomes: [
    bi("Choose precise words and express fine shades of meaning", "Оновчтой үг сонгож, утгын нарийн ялгааг илэрхийлэх"),
    bi("Use the past subjunctive, inversion and other formal structures correctly", "Өнгөрсөн subjonctif, урвуу дараалал болон бусад албан бүтцийг зөв хэрэглэх"),
    bi("Write a synthesis, a dissertation, formal letters and an editorial", "Синтез, dissertation, албан захидал, редакцийн нийтлэл бичих"),
    bi("Follow lectures and debates and read texts critically", "Лекц, мэтгэлцээнийг дагаж, эхийг шүүмжлэлтэйгээр унших"),
  ],
  image: "/images/french/versailles-mirrors.jpg",
  imageAlt: bi("The Hall of Mirrors, Palace of Versailles", "Версалийн ордны Толин танхим"),
  modules: frenchLevelModules("C1", [frenchC1Part1, frenchC1Part2, frenchC1Part3, frenchC1Part4, frenchC1Part5]),
});
