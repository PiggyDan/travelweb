import { bi } from "./build";
import { japaneseC1Part1 } from "./japanese-c1-part1";
import { japaneseC1Part2 } from "./japanese-c1-part2";
import { japaneseC1Part3 } from "./japanese-c1-part3";
import { japaneseC1Part4 } from "./japanese-c1-part4";
import { japaneseC1Part5 } from "./japanese-c1-part5";
import { varyAnswers } from "./japanese-common";
import { levelCourse } from "./level-common";

/* Japanese — Advanced C1 (about JLPT N1), for Mongolian speakers. To be checked by a Japanese teacher. */
export const japaneseC1 = levelCourse({
  slug: "japanese-advanced-c1",
  // Owner's price (2026-12-08): $25 per language level; all Japanese levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "japanese",
  subject: "ja",
  level: "C1",
  language: bi("Japanese", "Япон"),
  subtitle: bi(
    "Academic Japanese, N1 grammar, business and politics, history, classical literature, idioms, dialects and Japanese–Mongolian translation.",
    "Эрдэм шинжилгээний япон хэл, N1 дүрэм, бизнес ба улс төр, түүх, сонгодог уран зохиол, хэлц, аялга, япон-монгол орчуулга.",
  ),
  description: bi(
    "An advanced Japanese course (about JLPT N1) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover academic writing and presentations, N1 grammar, senior-level business from nemawashi to apology press conferences, Japan's political system, constitution and courts, history from the Meiji Restoration to the Japanese internees who helped build Ulaanbaatar, an introduction to classical literature (the Pillow Book, Hōjōki, the Heike and Bashō), four-character idioms and proverbs, dialects and sociolinguistics, and Japanese–Mongolian translation and interpreting. The course ends with an editorial reading, a seminar debate and a C1 test.",
    "Монгол хэлтэй хүмүүст зориулсан япон хэлний ахисан шатны (JLPT N1 орчим) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт эрдэм шинжилгээний бичвэр ба илтгэл, N1 дүрэм, нэмавашигаас уучлалын хэвлэлийн бага хурал хүртэлх дээд түвшний бизнес, Японы улс төрийн тогтолцоо, үндсэн хууль, шүүх, Мэйжийн сэргэлтээс Улаанбаатарыг барилцсан японы олзлогдогсод хүртэлх түүх, сонгодог уран зохиолын танилцуулга («Дэрний дэвтэр», «Хоожёоки», «Хэйкэ», Башёо), дөрвөн ханзат хэлц ба зүйр үг, аялга ба нийгмийн хэл шинжлэл, япон-монгол бичгийн болон аман орчуулгыг судална. Редакцийн нийтлэл унших, семинарын мэтгэлцээн, C1 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Write and present in academic Japanese", "Эрдэм шинжилгээний япон хэлээр бичиж, илтгэх"),
    bi("Use N1 grammar in formal speech and writing", "Албан яриа, бичгийн хэлэнд N1 дүрэм хэрэглэх"),
    bi("Follow and discuss politics, law, economics and history", "Улс төр, хууль, эдийн засаг, түүхийн талаар ойлгож хэлэлцэх"),
    bi("Read short classical texts and haiku with notes", "Тайлбартайгаар богино сонгодог бичвэр, хайку унших"),
    bi("Translate and interpret between Japanese and Mongolian", "Япон, монгол хэлний хооронд бичгээр болон амаар орчуулах"),
  ],
  image: "/images/japanese/art-sharaku.jpg",
  imageAlt: bi("Kabuki actor Ōtani Oniji III by Sharaku", "Шаракүгийн зурсан кабүки жүжигчин Оотани Онижи III"),
  modules: varyAnswers([...japaneseC1Part1, ...japaneseC1Part2, ...japaneseC1Part3, ...japaneseC1Part4, ...japaneseC1Part5]),
});
