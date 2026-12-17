import { bi } from "./build";
import { japaneseB1Part1 } from "./japanese-b1-part1";
import { japaneseB1Part2 } from "./japanese-b1-part2";
import { japaneseB1Part3 } from "./japanese-b1-part3";
import { japaneseB1Part4 } from "./japanese-b1-part4";
import { japaneseB1Part5 } from "./japanese-b1-part5";
import { varyAnswers } from "./japanese-common";
import { levelCourse } from "./level-common";

/* Japanese — Intermediate B1 (about JLPT N3), for Mongolian speakers. To be checked by a Japanese teacher. */
export const japaneseB1 = levelCourse({
  slug: "japanese-intermediate-b1",
  // Owner's price (2026-12-08): $25 per language level; all Japanese levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "japanese",
  subject: "ja",
  level: "B1",
  language: bi("Japanese", "Япон"),
  subtitle: bi(
    "Casual speech, conditionals, the passive and causative, keigo at work, and explaining Mongolia in Japanese — up to about JLPT N3.",
    "Энгийн яриа, нөхцөлт хэлбэр, үйлдэгдэх ба үйлдүүлэх хэв, ажлын кэйго, Монголыг япон хэлээр тайлбарлах — JLPT N3 орчим хүртэл.",
  ),
  description: bi(
    "An intermediate Japanese course (about JLPT N3) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover casual speech and online chat, the four conditionals, the passive, causative and causative-passive, keigo for phone calls, e-mails and meetings, giving opinions and guesses, working in Japan (job hunting, visas, rights, care work), easy news and Japanese society, Japan–Mongolia relations and sumo, guiding Japanese tourists, and traditional culture from shrines to folk tales. The course ends with a grammar map, reading and dialogue review and a B1 test.",
    "Монгол хэлтэй хүмүүст зориулсан япон хэлний дунд шатны (JLPT N3 орчим) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт энгийн яриа ба онлайн чат, дөрвөн нөхцөлт хэлбэр, үйлдэгдэх, үйлдүүлэх, үйлдүүлэх-үйлдэгдэх хэв, утас, цахим захидал, хурлын кэйго, санал ба таамаг илэрхийлэх, Японд ажиллах (ажил хайх, виз, эрх, асаргаа), хялбар мэдээ ба Японы нийгэм, Япон-Монголын харилцаа ба сүмо, япон жуулчин хөтлөх, бунхнаас ардын үлгэр хүртэлх уламжлалт соёлыг судална. Дүрмийн зураглал, уншлага, ярианы давтлага, B1 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Switch between casual and polite Japanese with the right people", "Зөв хүнтэй энгийн ба хүндэтгэлийн япон хэлийг сольж хэрэглэх"),
    bi("Use conditionals, the passive and the causative naturally", "Нөхцөлт хэлбэр, үйлдэгдэх, үйлдүүлэх хэвийг байгалийн жамаар хэрэглэх"),
    bi("Handle business phone calls, e-mails and meetings in keigo", "Ажлын утас, цахим захидал, хурлыг кэйгогоор зохицуулах"),
    bi("Read easy news and explain Mongolia to Japanese people", "Хялбар мэдээ уншиж, Монголыг японуудад тайлбарлах"),
    bi("Understand Japanese workplace rules and traditional culture", "Японы ажлын байрны дүрэм, уламжлалт соёлыг ойлгох"),
  ],
  image: "/images/japanese/himeji-castle.jpg",
  imageAlt: bi("Himeji Castle", "Химэжи шилтгээн"),
  modules: varyAnswers([...japaneseB1Part1, ...japaneseB1Part2, ...japaneseB1Part3, ...japaneseB1Part4, ...japaneseB1Part5]),
});
