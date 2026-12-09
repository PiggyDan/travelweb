import type { Module } from "../types";
import { bi } from "./build";
import { koreanC1Part1 } from "./korean-c1-part1";
import { koreanC1Part2 } from "./korean-c1-part2";
import { koreanC1Part3 } from "./korean-c1-part3";
import { koreanC1Part4 } from "./korean-c1-part4";
import { koreanC1Part5 } from "./korean-c1-part5";
import { koreanC1Part6 } from "./korean-c1-part6";
import { levelCourse } from "./level-common";

/** Rotates each question's options so the right answer lands in varied positions. */
let qCount = 0;
const varyAnswers = (m: Module): Module => ({
  ...m,
  lessons: m.lessons.map((l) =>
    l.quiz
      ? {
          ...l,
          quiz: {
            ...l.quiz,
            questions: l.quiz.questions.map((x) => {
              const n = x.options.length;
              const shift = (qCount++ * 3 + 2) % n;
              return { ...x, options: x.options.map((_, i) => x.options[(i - shift + n) % n]!), answer: (x.answer + shift) % n };
            }),
          },
        }
      : l,
  ),
});

/* Korean — C1 (Advanced, about TOPIK II level 5), for Mongolian speakers. To be checked by a Korean teacher. */
export const koreanC1 = levelCourse({
  slug: "korean-advanced-c1",
  // Owner's price (2026-12-08): $25 per language level; all Korean levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "korean",
  subject: "ko",
  level: "C1",
  language: bi("Korean", "Солонгос"),
  subtitle: bi(
    "Formal written Korean, advanced connectors and the language of work, law, science and literature (around TOPIK II level 5).",
    "Албан бичгийн солонгос хэл, ахисан холбоос, ажил, хууль, шинжлэх ухаан, уран зохиолын хэл (TOPIK II-ийн 5-р түвшин орчим).",
  ),
  description: bi(
    "Ten modules for learners who already speak Korean with confidence. You will learn careful speculation (듯하다, 모양이다), business emails and negotiation, the formal noun 바, advanced connectors (-(으)ㄹ뿐더러, -기는커녕, -는 한, -(으)ㄹ지언정), the language of notices, law and the news, and Sino-Korean word building. Topics include renting a home and foreign workers' rights, AI and privacy, climate policy, sijo, Kim Sowol and Yun Dongju, burnout and mental health, Goryeo and the Mongol Empire, proverbs and four-character idioms. Every explanation is in English and Mongolian, with a Cyrillic reading guide, examples, readings, a TOPIK II essay and speech guide, and a final assessment.",
    "Солонгосоор итгэлтэй ярьдаг суралцагчдад зориулсан арван модуль. Та болгоомжтой таамаглал (듯하다, 모양이다), бизнесийн и-мэйл ба хэлэлцээр, албан нэр үг 바, ахисан холбоос (-(으)ㄹ뿐더러, -기는커녕, -는 한, -(으)ㄹ지언정), зар, хууль, мэдээний хэл, ханз гаралтай үг бүтээхийг сурна. Байр түрээслэх ба гадаад ажилчдын эрх, хиймэл оюун ба нууцлал, уур амьсгалын бодлого, сижо, Ким Сово ба Юн Дунжү, ядрал ба сэтгэцийн эрүүл мэнд, Горёо ба Монголын эзэнт гүрэн, зүйр үг, дөрвөн ханзат хэлц зэрэг сэдвийг хамарна. Тайлбар бүр англи, монгол хэлээр, кирилл дуудлага, жишээ, уншлага, TOPIK II эсээ ба илтгэлийн заавар, эцсийн үнэлгээтэй.",
  ),
  outcomes: [
    bi("Read and write formal Korean: notices, emails, reports, contracts and news", "Албан солонгос бичвэр унших, бичих: зар, и-мэйл, тайлан, гэрээ, мэдээ"),
    bi("Build complex arguments with advanced connectors", "Ахисан холбоос үгсээр нарийн үндэслэл бүтээх"),
    bi("Negotiate, disagree politely and understand indirect refusals", "Хэлэлцээр хийх, эелдэгээр санал зөрөх, шууд бус татгалзлыг ойлгох"),
    bi("Discuss law, technology, health, the environment and Korea–Mongolia relations", "Хууль, технологи, эрүүл мэнд, байгаль орчин, Солонгос–Монголын харилцааны тухай ярилцах"),
    bi("Appreciate classical and modern poetry, and write TOPIK II essays and speeches", "Сонгодог ба орчин үеийн яруу найргийг ойлгож, TOPIK II эсээ, илтгэл бичих"),
  ],
  image: "/images/korean/bukchon.jpg",
  imageAlt: bi("Hanok houses in Bukchon, Seoul", "Сөүлийн Бүкчон дахь ханок байшингууд"),
  modules: [...koreanC1Part1, ...koreanC1Part3, ...koreanC1Part4, ...koreanC1Part2, ...koreanC1Part5, ...koreanC1Part6].map(varyAnswers),
});
