import { bi } from "./build";
import { levelCourse } from "./level-common";
import { russianB1Part1 } from "./russian-b1-part1";
import { russianB1Part2 } from "./russian-b1-part2";

/* Russian — B1 (Intermediate, ТРКИ-1 level). To be checked by a Russian teacher. */

export const russianB1 = levelCourse({
  slug: "russian-intermediate-b1",
  // Owner's price (2026-12-08): $25 per language level; all Russian levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "russian",
  subject: "ru",
  level: "B1",
  language: bi("Russian", "Орос"),
  subtitle: bi(
    "Tell stories, argue a point and handle real life in Russia: aspect, motion verbs, который and reported speech.",
    "Түүх ярьж, санал бодлоо хамгаалж, Орос дахь бодит амьдралд ойлголцоорой: төрөл, хөдөлгөөний үйл үг, который, шууд бус яриа.",
  ),
  description: bi(
    "An intermediate Russian course (ТРКИ-1 level) for Mongolian speakers, with explanations in English and Mongolian. Ten modules take you through life stories, travel, studying and working in Russia, health, nature, media, technology, culture and everyday problems. You learn aspect in depth, prefixed motion verbs, the plural cases, который clauses, reported speech, the conditional, participles and comparatives, then finish with review, reading, speaking and writing practice and a B1 assessment.",
    "Монгол хэлтэй хүмүүст зориулсан орос хэлний дунд шатны (ТРКИ-1 түвшин) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт намтар, аялал, Оросод суралцах, ажиллах, эрүүл мэнд, байгаль, хэвлэл мэдээлэл, технологи, соёл, өдөр тутмын асуудлыг судлана. Үйлийн төрөл, угтвартай хөдөлгөөний үйл үг, олон тооны тийн ялгал, который, шууд бус яриа, нөхцөл ёнгон, причастие, харьцуулах зэргийг сурч, давтлага, унших, ярих, бичих дадлага, B1 шалгалтаар төгсөнө.",
  ),
  outcomes: [
    bi("Tell a life story and events in the past using aspect correctly", "Үйлийн төрлийг зөв ашиглан намтар, өнгөрсөн явдлыг ярих"),
    bi("Use prefixed motion verbs to describe travel and directions", "Угтвартай хөдөлгөөний үйл үгээр аялал, зам чиглэлийг тайлбарлах"),
    bi("Build complex sentences with который, чтобы, если бы and reported speech", "Который, чтобы, если бы, шууд бус ярианы нийлмэл өгүүлбэр зохиох"),
    bi("Use the plural cases and numerals in everyday situations", "Олон тооны тийн ялгал, тоог өдөр тутмын нөхцөлд хэрэглэх"),
    bi("Read news articles and write formal and informal messages", "Мэдээний нийтлэл унших, албан ба албан бус захидал бичих"),
  ],
  image: "/images/russian/kremlin-river.jpg",
  imageAlt: bi("The Moscow Kremlin from the river", "Мөрнөөс харагдах Москвагийн Кремль"),
  modules: [...russianB1Part1, ...russianB1Part2],
});
