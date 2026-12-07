import { bi } from "./build";
import { levelCourse } from "./level-common";
import { mongolianB2Part1 } from "./mongolian-b2-part1";
import { mongolianB2Part2 } from "./mongolian-b2-part2";

/*
 * Mongolian — B2 (Upper intermediate). DRAFT, unpublished: ten modules written; must be checked by a qualified
 * Mongolian teacher before publication.
 */
export const mongolianB2 = levelCourse({
  slug: "mongolian-upper-intermediate-b2",
  category: "language",
  level: "B2",
  language: bi("Mongolian", "Монгол"),
  subtitle: bi(
    "Discuss society, history, the news and the arts in fluent, well-judged Mongolian.",
    "Нийгэм, түүх, мэдээ, урлагийн тухай чөлөөтэй, оновчтой монголоор ярилц.",
  ),
  description: bi(
    "Mongolian B2 takes you from independent use to confident, nuanced Mongolian. Across ten modules you talk about character and relationships, work and the economy, history and heritage, the changing city, money, news and politics, the environment and herding life, literature and the arts, and debate. You learn relative and nominal clauses, formal register and honorific verbs, narrative and evidential past forms, concessive and causal constructions, hypotheticals, news style with passive and causative verbs, aspect verbs, word formation and modal particles. Every lesson is explained in English and Mongolian, with vocabulary, examples and short quizzes, and the course ends with a final assessment.",
    "Монгол хэлний B2 түвшин нь бие даан хэрэглэх чадвараас итгэлтэй, нарийн монгол хэлэнд хүргэнэ. Арван бүлэгт зан чанар, харилцаа, ажил, эдийн засаг, түүх, өв, өөрчлөгдөж буй хот, мөнгө, мэдээ, улс төр, байгаль орчин, малчин амьдрал, уран зохиол, урлаг, мэтгэлцээний сэдвээр ярилцана. Тодотгол ба нэрлэсэн өгүүлбэр, албан хэл ба хүндэтгэлийн үйл, өгүүллэх ба нотолгооны өнгөрсөн цаг, эсрэг ба шалтгааны бүтэц, бодитгүй нөхцөл, үйлдэгдэх ба үйлдүүлэх хэвтэй мэдээний хэл, туслах үйл, үг бүтээх дагавар, модаль бөөмсийг эзэмшинэ. Хичээл бүр англи, монгол хэлээр тайлбарласан бөгөөд үгсийн сан, жишээ, богино тест, төгсгөлд эцсийн шалгалттай.",
  ),
  outcomes: [
    bi("Describe people, society and change with relative clauses and nominalisation.", "Тодотгол өгүүлбэр, нэршүүлэлтээр хүн, нийгэм, өөрчлөлтийг тодорхойлох."),
    bi("Use formal register and honorific verbs at work and in official settings.", "Ажил болон албан орчинд албан хэл, хүндэтгэлийн үйлийг хэрэглэх."),
    bi("Tell history and report news with narrative, evidential, passive and causative forms.", "Өгүүллэх, нотолгооны, үйлдэгдэх, үйлдүүлэх хэлбэрээр түүх ярьж, мэдээ дамжуулах."),
    bi("Argue a point with conditionals, concessive constructions, connectors and modal particles.", "Нөхцөл, эсрэг бүтэц, холбоо үг, модаль бөөмсөөр санал бодлоо нотлох."),
    bi("Read and talk about Mongolian literature, the long song and proverbs.", "Монгол уран зохиол, уртын дуу, зүйр цэцэн үгийн тухай уншиж, ярилцах."),
  ],
  image: "/images/naadam-ceremony.jpg",
  imageAlt: bi("Naadam ceremony", "Наадмын ёслол"),
  // Owner's price (2026-12-07): $40 per Mongolian level; all levels together $200.
  price: { usd: 40, mnt: 138000 },
  modules: [...mongolianB2Part1, ...mongolianB2Part2],
});
