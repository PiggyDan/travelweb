import { bi } from "./build";
import { germanB2Part1 } from "./german-b2-part1";
import { germanB2Part2 } from "./german-b2-part2";
import { levelCourse } from "./level-common";

/* German — Upper intermediate B2 (Goethe-Zertifikat B2 level), for Mongolian speakers. To be checked by a German teacher. */
export const germanB2 = levelCourse({
  slug: "german-upper-intermediate-b2",
  // Owner's price (2026-12-08): $25 per language level; all German levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "german",
  subject: "de",
  level: "B2",
  language: bi("German", "Герман"),
  subtitle: bi(
    "Argue, report and write formally: Konjunktiv I and II of the past, the passive in every tense and complex connectors.",
    "Үндэслэлтэй маргаж, дам яриа дамжуулж, албан бичиг бичих: Konjunktiv I, өнгөрсөн цагийн Konjunktiv II, бүх цагийн үйлдэгдэх хэв, нарийн холбоос.",
  ),
  description: bi(
    "An upper-intermediate German course (Goethe-Zertifikat B2 level) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover personality and relationships, work and career, science and health, city and housing, money and consumption, media and opinion, environment and society, culture and history, and discussion and argumentation, ending with a full B2 review and assessment. You master Konjunktiv II of the past and Konjunktiv I for reported speech, the passive and its alternatives, participles used as adjectives, concessive and consecutive connectors and je … desto, and you practise the Erörterung, formal letters and structured speaking.",
    "Монгол хэлтэй хүмүүст зориулсан герман хэлний ахисан дунд шатны (Goethe-Zertifikat B2 түвшин) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт зан чанар ба харилцаа, ажил ба карьер, шинжлэх ухаан ба эрүүл мэнд, хот ба орон сууц, мөнгө ба хэрэглээ, хэвлэл мэдээлэл ба үзэл бодол, байгаль орчин ба нийгэм, соёл ба түүх, хэлэлцүүлэг ба аргументчиллыг судалж, B2 давтлага, шалгалтаар төгсөнө. Өнгөрсөн цагийн Konjunktiv II, дам ярианы Konjunktiv I, үйлдэгдэх хэв ба түүнийг орлох хэлбэр, тэмдэг нэр болсон причастие, зөрчил, үр дагаврын холбоос, je … desto-г эзэмшиж, Erörterung, албан захидал, бүтэцтэй ярианы дадлага хийнэ.",
  ),
  outcomes: [
    bi("Talk about what did not happen with Konjunktiv II of the past", "Болоогүй зүйлийн тухай өнгөрсөн цагийн Konjunktiv II-оор ярих"),
    bi("Report what others said with Konjunktiv I, as in the news", "Бусдын хэлснийг мэдээний адил Konjunktiv I-ээр дамжуулах"),
    bi("Use the passive in every tense and its alternatives", "Бүх цагт үйлдэгдэх хэв болон түүнийг орлох хэлбэрийг хэрэглэх"),
    bi("Build long sentences with concessive, consecutive and two-part connectors", "Зөрчил, үр дагавар, хоёр хэсэгт холбоосоор урт өгүүлбэр зохиох"),
    bi("Write an Erörterung and formal letters and argue in a discussion", "Erörterung, албан захидал бичиж, хэлэлцүүлэгт үндэслэлтэй маргах"),
  ],
  image: "/images/german/christmas-market.jpg",
  imageAlt: bi("A German Christmas market", "Германы Зул сарын үзэсгэлэн"),
  modules: [...germanB2Part1, ...germanB2Part2],
});
