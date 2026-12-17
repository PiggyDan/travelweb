import { bi } from "./build";
import { japaneseC2Part1 } from "./japanese-c2-part1";
import { japaneseC2Part2 } from "./japanese-c2-part2";
import { japaneseC2Part3 } from "./japanese-c2-part3";
import { japaneseC2Part4 } from "./japanese-c2-part4";
import { japaneseC2Part5 } from "./japanese-c2-part5";
import { varyAnswers } from "./japanese-common";
import { levelCourse } from "./level-common";

/* Japanese — Mastery C2, for Mongolian speakers. To be checked by a Japanese teacher. */
export const japaneseC2 = levelCourse({
  slug: "japanese-mastery-c2",
  // Owner's price (2026-12-08): $25 per language level; all Japanese levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "japanese",
  subject: "ja",
  level: "C2",
  language: bi("Japanese", "Япон"),
  subtitle: bi(
    "Read classical Japanese and Bashō, master keigo, work in legal and business Japanese, and translate literature between Japanese and Mongolian.",
    "Сонгодог япон хэл, Башёог уншиж, хүндэтгэлийн хэлийг төгс эзэмшиж, хууль, бизнесийн япон хэлээр ажиллаж, япон-монгол уран зохиол орчуул.",
  ),
  description: bi(
    "A mastery-level Japanese course for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover the history of written Japanese from kanbun and man'yōgana to script reform, classical grammar in depth, poetry from the Kokinshū to modern tanka, modern literature from Sōseki to today, philosophy and aesthetics from mono no aware to the Kyoto School, rhetoric and media writing, keigo mastery including formal letters and ceremonial language, legal, medical, economic, diplomatic and scientific Japanese, and literary translation from haiku and puns to subtitling and Mongolian into Japanese. The course ends with summary writing, critical reading, chairing a debate and a C2 test.",
    "Монгол хэлтэй хүмүүст зориулсан япон хэлний дээд түвшний сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт канбүн, маньёоганагаас бичгийн шинэчлэл хүртэлх япон бичгийн түүх, сонгодог дүрмийг гүнзгий, «Кокиншюү»-гээс орчин үеийн танка хүртэлх яруу найраг, Соосэкигээс өнөөг хүртэлх уран зохиол, моно но аварэгаас Киотогийн сургууль хүртэлх гүн ухаан ба гоо зүй, уран илтгэл ба хэвлэлийн бичвэр, албан захидал, ёслолын хэл зэрэг хүндэтгэлийн хэлийг төгс эзэмших, хууль, анагаах, эдийн засаг, дипломат, шинжлэх ухааны япон хэл, хайку, үгийн тоглоомоос хадмал, монголоос япон руу орчуулах хүртэлх уран зохиолын орчуулгыг судална. Хураангуй бичих, шүүмжлэлтэй унших, мэтгэлцээн удирдах, C2 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Read classical texts, waka and haiku with an understanding of their grammar", "Сонгодог бичвэр, вака, хайкуг дүрмийг нь ойлгон унших"),
    bi("Read modern Japanese literature in the original and discuss its aesthetics", "Орчин үеийн япон уран зохиолыг эхээр нь уншиж, гоо зүйг нь хэлэлцэх"),
    bi("Use every type of keigo correctly, in speech, letters and ceremonies", "Хүндэтгэлийн хэлний бүх төрлийг яриа, захидал, ёслолд зөв хэрэглэх"),
    bi("Work with legal, medical, economic, diplomatic and scientific Japanese", "Хууль, анагаах, эдийн засаг, дипломат, шинжлэх ухааны япон хэлээр ажиллах"),
    bi("Translate literature, humour and subtitles between Japanese and Mongolian", "Япон, монгол хэлний хооронд уран зохиол, хошигнол, хадмал орчуулах"),
  ],
  image: "/images/japanese/genji-emaki.jpg",
  imageAlt: bi("A scene from the Tale of Genji picture scroll", "«Гэнжийн туульс»-ийн хуйлмал зургийн нэгэн хэсэг"),
  modules: varyAnswers([...japaneseC2Part1, ...japaneseC2Part2, ...japaneseC2Part3, ...japaneseC2Part4, ...japaneseC2Part5]),
});
