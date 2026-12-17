import { bi } from "./build";
import { levelCourse } from "./level-common";
import { germanB1Part1 } from "./german-b1-part1";
import { germanB1Part2 } from "./german-b1-part2";

export const germanB1 = levelCourse({
  slug: "german-intermediate-b1",
  // Owner's price (2026-12-08): $25 per language level; all German levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "german",
  subject: "de",
  level: "B1",
  language: bi("German", "Герман"),
  subtitle: bi(
    "Tell stories, give opinions, solve everyday problems and prepare for Goethe B1.",
    "Түүх ярих, санал бодлоо илэрхийлэх, өдөр тутмын асуудлыг шийдэх, Goethe B1-д бэлдэх.",
  ),
  description: bi(
    "An intermediate German course for Mongolian speakers, in ten modules. Learn the Präteritum and Plusquamperfekt, relative clauses, Konjunktiv II, the passive, the genitive, indirect questions, two-part connectors and verbs with prepositions. Practise travel, work, health, environment, media, education, culture and everyday offices, and finish with a B1 assessment. All explanations are in English and Mongolian.",
    "Монгол хэлтэй хүмүүст зориулсан герман хэлний дунд шатны арван бүлэгтэй сургалт. Präteritum, Plusquamperfekt, харьцангуй өгүүлбэр, Konjunktiv II, үйлдэгдэх хэв, Genitiv, шууд бус асуулт, хоёр хэсэгт холбоос, угтвартай үйл үгийг эзэмшинэ. Аялал, ажил, эрүүл мэнд, байгаль орчин, хэвлэл мэдээлэл, боловсрол, соёл, албан газартай харилцах дадлага хийж, B1 шалгалтаар төгсөнө. Бүх тайлбар англи, монгол хэлээр.",
  ),
  outcomes: [
    bi("Tell stories in the past with the Präteritum and Plusquamperfekt", "Präteritum, Plusquamperfekt ашиглан өнгөрсөн түүх ярих"),
    bi("Use relative clauses, subordinate clauses and indirect questions", "Харьцангуй, гишүүн өгүүлбэр, шууд бус асуултыг зөв хэрэглэх"),
    bi("Express wishes, advice and unreal conditions with Konjunktiv II", "Konjunktiv II-оор хүсэл, зөвлөгөө, бодит бус нөхцөл илэрхийлэх"),
    bi("Understand and use the passive, the genitive and the n-declension", "Үйлдэгдэх хэв, Genitiv, n-Deklination-ийг ойлгож хэрэглэх"),
    bi("Handle offices, complaints and formal e-mails in German", "Албан газар, гомдол, албан ёсны имэйлийг герман хэлээр шийдвэрлэх"),
  ],
  image: "/images/german/neuschwanstein.jpg",
  imageAlt: bi("Neuschwanstein Castle", "Нойшванштайн шилтгээн"),
  modules: [...germanB1Part1, ...germanB1Part2],
});
