import { bi } from "./build";
import { levelCourse } from "./level-common";
import { englishB1Part1 } from "./english-b1-part1";
import { englishB1Part2 } from "./english-b1-part2";

export const englishB1 = levelCourse({
  slug: "english-intermediate-b1",
  category: "english",
  subject: "en",
  level: "B1",
  language: bi("English", "Англи"),
  subtitle: bi("Talk about experiences, plans and opinions with confidence", "Туршлага, төлөвлөгөө, үзэл бодлоо итгэлтэйгээр ярьж сур"),
  description: bi(
    "A ten-module intermediate course for Mongolian speakers. You will tell stories about the past, use conditionals, the passive and reported speech, understand news and technology texts, and write clear opinions. Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a short quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан арван модультай дунд шатны курс. Та өнгөрсөн түүхээ ярих, нөхцөл өгүүлбэр, идэвхгүй хэв, шууд бус яриаг хэрэглэх, мэдээ болон технологийн бичвэр ойлгох, үзэл бодлоо тодорхой бичих чадвартай болно. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, богино шалгалттай.",
  ),
  outcomes: [
    bi("Tell stories and talk about experiences using past tenses and the present perfect", "Өнгөрсөн цагууд, present perfect ашиглан түүх, туршлагаа ярих"),
    bi("Use first and second conditionals, the passive and reported speech", "Нэгдүгээр, хоёрдугаар нөхцөл, идэвхгүй хэв, шууд бус яриаг хэрэглэх"),
    bi("Understand news, technology and everyday texts at B1 level", "B1 түвшний мэдээ, технологи, өдөр тутмын бичвэр ойлгох"),
    bi("Give and justify opinions, agree and disagree politely", "Үзэл бодлоо хэлж, үндэслэх, эелдэгээр зөвшөөрөх, эсэргүүцэх"),
    bi("Write a clear opinion paragraph and handle travel, work and study situations", "Үзэл бодлын эссэ бичих, аялал, ажил, сургуулийн нөхцөлд харилцах"),
  ],
  image: "/images/english/london-thames.jpg",
  imageAlt: bi("The Thames in London", "Лондон дахь Темза гол"),
  // Owner's price (2026-12-07): $30 per English level; all levels together $150.
  price: { usd: 30, mnt: 104000 },
  modules: [...englishB1Part1, ...englishB1Part2],
});
