import { bi } from "./build";
import { levelCourse } from "./level-common";
import { dutchB2Part1 } from "./dutch-b2-part1";
import { dutchB2Part2 } from "./dutch-b2-part2";

/* Dutch — Upper intermediate B2 (Staatsexamen NT2 programme II level), for Mongolian speakers. DRAFT, unpublished until reviewed by a Dutch teacher. */
export const dutchB2 = levelCourse({
  slug: "dutch-upper-intermediate-b2",
  category: "dutch",
  subject: "nl",
  level: "B2",
  language: bi("Dutch", "Голланд"),
  subtitle: bi("Discuss work, society and culture, and write formal Dutch", "Ажил, нийгэм, соёлын тухай хэлэлцэж, албан ёсны голланд хэлээр бичиж сур"),
  description: bi(
    "A ten-module upper-intermediate course for Mongolian speakers. You will use the passive in every tense, the irreal past, complex conjunctions and verb clusters, report what others say, understand idioms, and write a formal letter and an argumentative text (betoog). Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан арван модультай ахисан дунд шатны курс. Та бүх цагт идэвхгүй хэв, бодит бус өнгөрсөн цаг, нийлмэл холбоос, үйл үгийн бөөгнөрөл хэрэглэх, бусдын яриаг дамжуулах, хэлц үг ойлгох, албан захидал болон үндэслэлтэй эссэ (betoog) бичих чадвартай болно. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, шалгалттай.",
  ),
  outcomes: [
    bi("Use the passive in all tenses and with modal verbs", "Идэвхгүй хэвийг бүх цагт, модаль үйл үгтэй хэрэглэх"),
    bi("Talk about what could have happened with zou hebben / zou zijn", "zou hebben / zou zijn ашиглан болж болох байсан зүйлийн тухай ярих"),
    bi("Build complex sentences with nadat, tenzij, mits and verb clusters", "nadat, tenzij, mits болон үйл үгийн бөөгнөрөлтэй нийлмэл өгүүлбэр зохиох"),
    bi("Report statements and opinions accurately", "Бусдын хэлсэн үг, үзэл бодлыг үнэн зөв дамжуулах"),
    bi("Write a formal letter and a short argumentative text", "Албан захидал, богино үндэслэлтэй эссэ бичих"),
  ],
  image: "/images/dutch/tulips-monet.jpg",
  imageAlt: bi("Tulip fields in Holland, painted by Claude Monet", "Клод Монегийн зурсан Голландын алтанзулын талбай"),
  modules: [...dutchB2Part1, ...dutchB2Part2],
});
