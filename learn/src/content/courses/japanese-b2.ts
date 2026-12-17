import { bi } from "./build";
import { japaneseB2Part1 } from "./japanese-b2-part1";
import { japaneseB2Part2 } from "./japanese-b2-part2";
import { japaneseB2Part3 } from "./japanese-b2-part3";
import { japaneseB2Part4 } from "./japanese-b2-part4";
import { japaneseB2Part5 } from "./japanese-b2-part5";
import { varyAnswers } from "./japanese-common";
import { levelCourse } from "./level-common";

/* Japanese — Upper-intermediate B2 (about JLPT N2), for Mongolian speakers. To be checked by a Japanese teacher. */
export const japaneseB2 = levelCourse({
  slug: "japanese-upper-intermediate-b2",
  // Owner's price (2026-12-08): $25 per language level; all Japanese levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "japanese",
  subject: "ja",
  level: "B2",
  language: bi("Japanese", "Япон"),
  subtitle: bi(
    "N2 grammar, business Japanese, newspapers, discussion, Japanese society, modern literature and the culture behind the language.",
    "N2 дүрэм, бизнесийн япон хэл, сонин, хэлэлцүүлэг, Японы нийгэм, орчин үеийн уран зохиол, хэлний цаадах соёл.",
  ),
  description: bi(
    "An upper-intermediate Japanese course (about JLPT N2) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the nuance grammar of N2 (はず, わけ, べき, ことに なる…), connecting ideas in speech and writing, business keigo, formal letters, negotiation and apologies, kanji compounds and newspaper reading, polite disagreement and debate, Japanese society from overwork to diversity, modern literature from Sōseki to Murakami, science and the environment, and the mindset behind the language: honne and tatemae, reading the air, Kansai dialect and role language. The course ends with a review, a long reading and a B2 test.",
    "Монгол хэлтэй хүмүүст зориулсан япон хэлний дунд-ахисан шатны (JLPT N2 орчим) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт N2-ын нарийн өнгийн дүрэм (はず, わけ, べき, ことに なる…), яриа ба бичгээр санаа холбох, бизнесийн кэйго, албан захидал, хэлэлцээр ба уучлал, ханзын нийлмэл үг ба сонин унших, эелдэг санал зөрөлт ба мэтгэлцээн, хэт ачааллаас олон янз байдал хүртэлх Японы нийгэм, Сосэкигээс Мүраками хүртэлх орчин үеийн уран зохиол, шинжлэх ухаан ба байгаль орчин, хэлний цаадах сэтгэлгээ: хоннэ ба татэмаэ, агаар унших, Кансайн аялгуу, дүрийн хэлийг судална. Давтлага, урт уншлага, B2 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Express fine shades of meaning with N2 grammar", "N2 дүрмээр нарийн утгын өнгө аясыг илэрхийлэх"),
    bi("Write formal business letters and negotiate politely", "Албан бизнесийн захидал бичиж, эелдгээр хэлэлцээр хийх"),
    bi("Read newspaper articles and editorials", "Сонины нийтлэл, редакцийн нийтлэл унших"),
    bi("Discuss social issues and disagree without conflict", "Нийгмийн асуудлыг хэлэлцэж, зөрчилгүйгээр санал зөрөх"),
    bi("Read and talk about modern Japanese literature", "Японы орчин үеийн уран зохиолыг уншиж, ярилцах"),
  ],
  image: "/images/japanese/genji-emaki.jpg",
  imageAlt: bi("A scene from the Tale of Genji picture scroll", "«Гэнжийн тууж» зурган туужийн нэгэн хэсэг"),
  modules: varyAnswers([...japaneseB2Part1, ...japaneseB2Part2, ...japaneseB2Part3, ...japaneseB2Part4, ...japaneseB2Part5]),
});
