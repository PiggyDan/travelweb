import { bi } from "./build";
import { levelCourse } from "./level-common";
import { koreanB2Part1 } from "./korean-b2-part1";
import { koreanB2Part2 } from "./korean-b2-part2";

/* Korean — Upper intermediate B2 (around TOPIK II level 4), for Mongolian speakers. To be checked by a Korean teacher. */
export const koreanB2 = levelCourse({
  slug: "korean-upper-intermediate-b2",
  // Owner's price (2026-12-08): $25 per language level; all Korean levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "korean",
  subject: "ko",
  level: "B2",
  language: bi("Korean", "Солонгос"),
  subtitle: bi("Talk about memories, work and society, and read real Korean news", "Дурсамж, ажил, нийгмийн тухай ярьж, солонгос мэдээ уншиж сур"),
  description: bi(
    "A ten-module upper-intermediate course for Mongolian speakers. You will tell stories with retrospective endings, express regret and hypotheses, read news written in 한다체, use passive and causative verbs, and argue an opinion in TOPIK-style writing. Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан арван модультай ахисан дунд шатны курс. Та дурсамжийн нөхцөлөөр түүх ярих, харамсал, таамаглал илэрхийлэх, 한다체-ээр бичсэн мэдээ унших, үйлдэгдэх ба үйлдүүлэх үйл үг хэрэглэх, TOPIK-ийн маягаар үзэл бодлоо бичих чадвартай болно. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, шалгалттай.",
  ),
  outcomes: [
    bi("Tell stories and memories with -던, -더라고요 and -았/었던", "-던, -더라고요, -았/었던 ашиглан дурсамж, түүх ярих"),
    bi("Express regret, hypotheses and contrasts (-았/었더라면, -(으)ㄹ 뻔하다, -는 반면에)", "Харамсал, таамаглал, эсрэгцэл илэрхийлэх (-았/었더라면, -(으)ㄹ 뻔하다, -는 반면에)"),
    bi("Read news and formal texts written in 한다체", "한다체-ээр бичсэн мэдээ, албан бичвэр унших"),
    bi("Use passive and causative verbs correctly", "Үйлдэгдэх, үйлдүүлэх үйл үгийг зөв хэрэглэх"),
    bi("Write and defend an opinion in a TOPIK-style essay", "TOPIK маягийн эссэд үзэл бодлоо бичиж, хамгаалах"),
  ],
  image: "/images/korean/seoul-han-river.jpg",
  imageAlt: bi("Seoul and the Han River", "Сөүл ба Хан мөрөн"),
  modules: [...koreanB2Part1, ...koreanB2Part2],
});
