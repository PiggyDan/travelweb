import { bi } from "./build";
import { levelCourse } from "./level-common";
import { frenchLevelModules } from "./french-level-helper";
import { frenchC2Part1 } from "./french-c2-part1";
import { frenchC2Part2 } from "./french-c2-part2";
import { frenchC2Part3 } from "./french-c2-part3";
import { frenchC2Part4 } from "./french-c2-part4";
import { frenchC2Part5 } from "./french-c2-part5";

/* French — Mastery C2. DRAFT CONTENT, not yet reviewed by a qualified French teacher. */

export const frenchC2 = levelCourse({
  slug: "french-mastery-c2",
  // Owner's price: $25 per French level (authoritative server price in backend/app/learn_catalog.py).
  price: { usd: 25, mnt: 87000 },
  category: "french",
  subject: "fr",
  level: "C2",
  language: bi("French", "Франц"),
  subtitle: bi(
    "Near-native comprehension, idioms, literary style and cultural nuance.",
    "Төрөлх хэлтэнтэй ойролцоо ойлголт, хэлц, уран зохиолын хэв маяг, соёлын нарийн ялгаа.",
  ),
  description: bi(
    "A mastery-level French course for Mongolian speakers, in ten modules of five lessons. Understand cultural allusions, wordplay, slang and verlan, humour and fast natural speech; master idioms and proverbs. Write with style — the passé simple, literary subjunctives, figures of style, rhythm and rewriting — and read La Fontaine, Baudelaire, Flaubert, Proust and Hugo with the method of the French literary commentary. Speak with eloquence, persuade, negotiate and mediate; work in legal, economic, scientific and diplomatic French; explore the norm and its debates (the Académie française, feminisation, inclusive writing, anglicisms, French around the world); discuss Montaigne, Descartes, Pascal, the Enlightenment and existentialism; and analyse cinema, chanson, comics, the press and the theatre. Finish with the final C2 assessment. All explanations are in English and Mongolian.",
    "Монгол хэлтэй хүмүүст зориулсан франц хэлний төгс эзэмшлийн, тус бүр таван хичээлтэй арван модультай сургалт. Соёлын сануулга, үгийн тоглоом, хар яриа ба верлан, хошигнол, хурдан байгалийн яриаг ойлгож; хэлц, зүйр үгийг эзэмшинэ. Хэв маягтай бичих — passé simple, уран зохиолын subjonctif, уран дүрслэл, хэмнэл, дахин бичих — мөн Ла Фонтен, Бодлер, Флобер, Пруст, Югог францын уран зохиолын тайлбарын аргаар унших. Уран илтгэж, ятгаж, хэлэлцээр хийж, зуучлах; хуулийн, эдийн засгийн, шинжлэх ухааны, дипломат франц хэлээр ажиллах; хэм хэмжээ ба түүний маргааныг (Францын академи, эмэгтэйлэх, хүртээмжтэй бичиг, англи үгс, дэлхийн франц хэл) судлах; Монтень, Декарт, Паскаль, Гэгээрэл, экзистенциализмын тухай ярилцах; кино, дуу, комикс, хэвлэл, театрыг шинжлэх. C2-ын эцсийн шалгалтаар төгсөнө. Бүх тайлбар англи, монгол хэлээр.",
  ),
  outcomes: [
    bi("Understand implicit references, humour, slang and fast natural speech", "Далд сануулга, хошигнол, хар яриа, хурдан байгалийн яриаг ойлгох"),
    bi("Use idioms naturally and adapt to any register or variety of French", "Хэлцийг байгалиар хэрэглэж, франц хэлний аливаа түвшин, хувилбарт зохицох"),
    bi("Read and comment on classic literary texts and write with style", "Сонгодог уран зохиолын эхийг уншиж, тайлбарлаж, хэв маягтай бичих"),
    bi("Speak, negotiate and mediate with professional and academic precision", "Мэргэжлийн ба эрдэм шинжилгээний нарийвчлалтайгаар ярих, хэлэлцээр хийх, зуучлах"),
  ],
  image: "/images/french/notre-dame.jpg",
  imageAlt: bi("Notre-Dame de Paris seen from the Seine", "Сена мөрнөөс харагдах Парисын Нотр-Дам"),
  modules: frenchLevelModules("C2", [frenchC2Part1, frenchC2Part2, frenchC2Part3, frenchC2Part4, frenchC2Part5]),
});
