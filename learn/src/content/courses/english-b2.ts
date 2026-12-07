import { bi } from "./build";
import { levelCourse } from "./level-common";
import { englishB2Part1 } from "./english-b2-part1";
import { englishB2Part2 } from "./english-b2-part2";

/* English — Upper intermediate B2, for Mongolian speakers. DRAFT, unpublished until reviewed by an English teacher. */
export const englishB2 = levelCourse({
  slug: "english-upper-intermediate-b2",
  category: "english",
  subject: "en",
  level: "B2",
  language: bi("English", "Англи"),
  subtitle: bi("Speak and write with nuance about work, science, society and the arts", "Ажил, шинжлэх ухаан, нийгэм, урлагийн тухай нарийн ярьж, бичиж сур"),
  description: bi(
    "A ten-module upper-intermediate course for Mongolian speakers. You will tell stories with narrative tenses, talk about the future and about regrets, use third and mixed conditionals, the advanced passive, reporting verbs, participle clauses and emphasis, and write a structured B2 essay. Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан арван модультай ахисан дунд шатны курс. Та өгүүлэмжийн цагуудаар түүх ярих, ирээдүй болон харамслын тухай ярих, гуравдугаар болон холимог нөхцөл, ахисан түвшний идэвхгүй хэв, дамжуулах үйл үг, үйлт нэрийн хэллэг, онцлох хэлбэр хэрэглэх, бүтэцтэй B2 эссэ бичих чадвартай болно. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, шалгалттай.",
  ),
  outcomes: [
    bi("Tell detailed stories with narrative tenses and future forms", "Өгүүлэмжийн цагууд, ирээдүйн хэлбэрээр дэлгэрэнгүй түүх ярих"),
    bi("Talk about regrets and imagined pasts with third and mixed conditionals, wish and modal perfects", "Гуравдугаар, холимог нөхцөл, wish, modal perfect ашиглан харамсал, төсөөллийн өнгөрснийг ярих"),
    bi("Use the advanced passive and reporting verbs accurately", "Ахисан түвшний идэвхгүй хэв, дамжуулах үйл үгийг зөв хэрэглэх"),
    bi("Add emphasis and flow with participle clauses, cleft sentences and inversion", "Үйлт нэрийн хэллэг, cleft өгүүлбэр, урвуу эрэмбээр онцолж, урсгалтай бичих"),
    bi("Write a clear, well-organised B2 opinion essay", "Тодорхой, сайн зохион байгуулалттай B2 үзэл бодлын эссэ бичих"),
  ],
  image: "/images/english/london-thames.jpg",
  imageAlt: bi("The Thames in London", "Лондон дахь Темза гол"),
  // Owner's price (2026-12-07): $30 per English level; all levels together $150.
  price: { usd: 30, mnt: 104000 },
  modules: [...englishB2Part1, ...englishB2Part2],
});
