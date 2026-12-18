import { bi } from "./build";
import { levelCourse } from "./level-common";
import { frenchLevelModules } from "./french-level-helper";
import { frenchB2Part1 } from "./french-b2-part1";
import { frenchB2Part2 } from "./french-b2-part2";
import { frenchB2Part3 } from "./french-b2-part3";
import { frenchB2Part4 } from "./french-b2-part4";
import { frenchB2Part5 } from "./french-b2-part5";

/* French — Upper Intermediate B2. DRAFT CONTENT, not yet reviewed by a qualified French teacher. */

export const frenchB2 = levelCourse({
  slug: "french-upper-intermediate-b2",
  // Owner's price: $25 per French level (authoritative server price in backend/app/learn_catalog.py).
  price: { usd: 25, mnt: 87000 },
  category: "french",
  subject: "fr",
  level: "B2",
  language: bi("French", "Франц"),
  subtitle: bi(
    "The subjunctive, complex sentences, debates, the media and professional French.",
    "Subjonctif, нийлмэл өгүүлбэр, мэтгэлцээн, хэвлэл мэдээлэл, мэргэжлийн франц хэл.",
  ),
  description: bi(
    "An upper-intermediate French course for Mongolian speakers, in ten modules of five lessons. Build solid foundations in the subjunctive, the past conditional and all si clauses, the futur antérieur, the passive and reported speech; write complex sentences with concession, conditions, participles and nominalisation. Communicate at work — formal letters, meetings, negotiation and presentations — move between formal and informal French, debate, understand radio, press and cinema, and write essays, reports and reviews. Finish with a B2 assessment. All explanations are in English and Mongolian.",
    "Монгол хэлтэй хүмүүст зориулсан франц хэлний дунд-ахисан шатны, тус бүр таван хичээлтэй арван модультай сургалт. Subjonctif, өнгөрсөн нөхцөлт ба бүх si өгүүлбэр, futur antérieur, үйлдэгдэх хэв, шууд бус ярианы бат суурь тавина; буулт, нөхцөл, үйлт нэр, нэршүүлэлттэй нийлмэл өгүүлбэр бичнэ. Ажлын харилцаа — албан захидал, хурал, хэлэлцээр, илтгэл; албан ба дотно хэлний хооронд шилжих, мэтгэлцэх, радио, хэвлэл, кино ойлгох, эссэ, тайлан, шүүмж бичих. B2 шалгалтаар төгсөнө. Бүх тайлбар англи, монгол хэлээр.",
  ),
  outcomes: [
    bi("Use the subjunctive correctly after will, emotion, doubt and conjunctions", "Хүсэл, мэдрэмж, эргэлзээ, холбоосын дараа subjonctif-ийг зөв хэрэглэх"),
    bi("Express regrets and hypotheses with all three si clauses and the past conditional", "Гурван төрлийн si өгүүлбэр, өнгөрсөн нөхцөлтөөр харамсал, таамаглал илэрхийлэх"),
    bi("Take part in meetings, negotiations and debates, and write formal letters and essays", "Хурал, хэлэлцээр, мэтгэлцээнд оролцож, албан захидал, эссэ бичих"),
    bi("Understand radio news, press articles and films, and adapt your register", "Радио мэдээ, хэвлэлийн нийтлэл, кино ойлгож, хэлний түвшнээ тохируулах"),
  ],
  image: "/images/french/art-seurat-jatte.jpg",
  imageAlt: bi("Georges Seurat, A Sunday on La Grande Jatte (1884–1886)", "Жорж Сёра, «Гранд Жатт арал дээрх ням гарагийн үдээс хойш» (1884–1886)"),
  modules: frenchLevelModules("B2", [frenchB2Part1, frenchB2Part2, frenchB2Part3, frenchB2Part4, frenchB2Part5]),
});
