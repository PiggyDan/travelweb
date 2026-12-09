import { bi } from "./build";
import { levelCourse } from "./level-common";
import { koreanB1Part1 } from "./korean-b1-part1";
import { koreanB1Part2 } from "./korean-b1-part2";

/* Korean — Intermediate B1 (around TOPIK II level 3), for Mongolian speakers. To be checked by a Korean teacher. */
export const koreanB1 = levelCourse({
  slug: "korean-intermediate-b1",
  // Owner's price (2026-12-08): $25 per language level; all Korean levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "korean",
  subject: "ko",
  level: "B1",
  language: bi("Korean", "Солонгос"),
  subtitle: bi("Talk about experiences, give reasons, report what others said and speak politely, around TOPIK II level 3.", "Туршлагаа ярих, шалтгаан тайлбарлах, бусдын хэлснийг дамжуулах, эелдэг ярих. TOPIK II 3-р түвшинд ойролцоо."),
  description: bi(
    "Ten modules for learners who finished Korean A2. You build on everyday Korean with the grammar of the intermediate level: describing nouns, reasons and time, guessing, plans, reported speech, honorific and humble forms, casual speech, and polite requests. Every lesson has explanations in English and Mongolian, vocabulary with a reading guide in Mongolian Cyrillic, examples and a short quiz, and every module ends with a dialogue or reading. The course closes with a review and a ten-question assessment.",
    "Солонгос хэлний A2-г дуусгасан суралцагчдад зориулсан арван модуль. Өдөр тутмын солонгос хэл дээрээ дунд шатны дүрмийг нэмнэ: нэр үгийн тодотгол, шалтгаан ба цаг, таамаглал, төлөвлөгөө, шууд бус яриа, хүндэтгэл ба даруу хэлбэр, дотно яриа, эелдэг хүсэлт. Хичээл бүр англи, монгол хэлээр тайлбартай, монгол кирилл дуудлагын зөвлөмжтэй үгсийн сан, жишээ өгүүлбэр, богино шалгалттай бөгөөд модуль бүр харилцан яриа эсвэл унших эхээр төгснө. Төгсгөлд нь давтлага болон арван асуулттай шалгалт байна.",
  ),
  outcomes: [
    bi("Talk about experiences and memories and describe nouns with -는 / -(으)ㄴ / -(으)ㄹ", "Туршлага, дурсамжаа ярьж, нэр үгийг -는 / -(으)ㄴ / -(으)ㄹ-ээр тодотгох"),
    bi("Give reasons and explain time order with -(으)니까, -기 때문에, -는 동안, -기 전에", "-(으)니까, -기 때문에, -는 동안, -기 전에-гээр шалтгаан, цагийн дарааллыг тайлбарлах"),
    bi("Report statements, questions, suggestions and commands (-다고, -냐고, -자고, -(으)라고)", "Өгүүлбэр, асуулт, санал, захиалгыг дамжуулах (-다고, -냐고, -자고, -(으)라고)"),
    bi("Use honorific, humble and casual speech correctly with different people", "Өөр өөр хүнтэй хүндэтгэл, даруу, дотно хэлбэрийг зөв хэрэглэх"),
    bi("Handle everyday problems and make polite requests and complaints", "Өдөр тутмын асуудлыг шийдэж, эелдэг хүсэлт, гомдол гаргах"),
  ],
  image: "/images/korean/seoul-han-river.jpg",
  imageAlt: bi("Seoul and the Han River", "Сөүл ба Хан мөрөн"),
  modules: [...koreanB1Part1, ...koreanB1Part2],
});
