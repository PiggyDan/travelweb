import { bi } from "./build";
import { levelCourse } from "./level-common";
import { frenchLevelModules } from "./french-level-helper";
import { frenchB1Part1 } from "./french-b1-part1";
import { frenchB1Part2 } from "./french-b1-part2";
import { frenchB1Part3 } from "./french-b1-part3";
import { frenchB1Part4 } from "./french-b1-part4";
import { frenchB1Part5 } from "./french-b1-part5";

/* French — Intermediate B1. DRAFT CONTENT, not yet reviewed by a qualified French teacher. */

export const frenchB1 = levelCourse({
  slug: "french-intermediate-b1",
  // Owner's price: $25 per French level (authoritative server price in backend/app/learn_catalog.py).
  price: { usd: 25, mnt: 87000 },
  category: "french",
  subject: "fr",
  level: "B1",
  language: bi("French", "Франц"),
  subtitle: bi(
    "Tell stories, give and defend opinions, talk about work, travel and the future.",
    "Түүх ярих, санал бодлоо илэрхийлж хамгаалах, ажил, аялал, ирээдүйн тухай ярих.",
  ),
  description: bi(
    "An intermediate French course for Mongolian speakers, in ten modules of five lessons. Master the imparfait and the passé composé together, the plus-que-parfait, the futur simple and the conditional with si clauses; join ideas with qui, que, où and dont, double pronouns and connectors of cause, opposition, time and purpose. Practise CVs and interviews, travel problems and complaints, the environment, the news, technology and health, with longer conversations and readings, and finish with a B1 assessment. All explanations are in English and Mongolian.",
    "Монгол хэлтэй хүмүүст зориулсан франц хэлний дунд шатны, тус бүр таван хичээлтэй арван модультай сургалт. Imparfait ба passé composé-г хамтад нь, plus-que-parfait, futur simple, si өгүүлбэртэй нөхцөлт хэвийг эзэмшинэ; qui, que, où, dont, хос төлөөний үг, шалтгаан, эсрэгцүүлэл, цаг, зорилгын холбоосоор санаагаа холбоно. CV, ярилцлага, аяллын бэрхшээл ба гомдол, байгаль орчин, мэдээ, технологи, эрүүл мэндийн сэдвээр урт яриа, уншлагаар дадлага хийж, B1 шалгалтаар төгсөнө. Бүх тайлбар англи, монгол хэлээр.",
  ),
  outcomes: [
    bi("Tell a story in the past, choosing between imparfait, passé composé and plus-que-parfait", "Imparfait, passé composé, plus-que-parfait-ийг сонгон өнгөрсөн түүх ярих"),
    bi("Express plans, hypotheses and polite requests with the future and the conditional", "Ирээдүй цаг, нөхцөлт хэвээр төлөвлөгөө, таамаглал, эелдэг хүсэлт илэрхийлэх"),
    bi("Give and justify an opinion and build a short argument with connectors", "Санал бодлоо илэрхийлж үндэслэн, холбоосоор богино үндэслэл бүтээх"),
    bi("Handle a job interview, professional emails and travel problems in French", "Ажлын ярилцлага, ажлын имэйл, аяллын бэрхшээлийг франц хэлээр шийдвэрлэх"),
  ],
  image: "/images/french/art-caillebotte-rain.jpg",
  imageAlt: bi("Gustave Caillebotte, Paris Street; Rainy Day (1877)", "Гюстав Кайбот, «Парисын гудамж, бороотой өдөр» (1877)"),
  modules: frenchLevelModules("B1", [frenchB1Part1, frenchB1Part2, frenchB1Part3, frenchB1Part4, frenchB1Part5]),
});
