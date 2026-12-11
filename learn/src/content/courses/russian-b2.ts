import { bi } from "./build";
import { levelCourse } from "./level-common";
import { russianB2Part1 } from "./russian-b2-part1";
import { russianB2Part2 } from "./russian-b2-part2";

/* Russian — Upper intermediate B2 (ТРКИ-2 level), for Mongolian speakers. To be checked by a Russian teacher. */
export const russianB2 = levelCourse({
  slug: "russian-upper-intermediate-b2",
  // Owner's price (2026-12-08): $25 per language level; all Russian levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "russian",
  subject: "ru",
  level: "B2",
  language: bi("Russian", "Орос"),
  subtitle: bi(
    "Read the news, argue at work and write formally: participles, verbal adverbs and complex sentences.",
    "Мэдээ уншиж, ажил дээрээ маргаж, албан бичиг бичих: причастие, деепричастие, нийлмэл өгүүлбэр.",
  ),
  description: bi(
    "An upper-intermediate Russian course (ТРКИ-2 level) for Mongolian speakers, with explanations in English and Mongolian. Ten modules cover personality and relationships, work and career, science and health, city and society, money and the economy, and more, ending with a full B2 review and test. You master participles and verbal adverbs, passive and impersonal sentences, concessive, purpose and conditional clauses, and numerals in every case, and you practise formal writing and speaking.",
    "Монгол хэлтэй хүмүүст зориулсан орос хэлний ахисан дунд шатны (ТРКИ-2 түвшин) сургалт, тайлбарыг англи, монгол хэлээр өгнө. Арван бүлэгт зан чанар ба харилцаа, ажил ба карьер, шинжлэх ухаан ба эрүүл мэнд, хот ба нийгэм, мөнгө ба эдийн засаг зэрэг сэдвийг судалж, B2 давтлага, шалгалтаар төгсөнө. Причастие, деепричастие, үйлдүүлэх хэв, хүний биегүй өгүүлбэр, зөрүүцэл, зорилго, нөхцөлийн өгүүлбэр, бүх тийн ялгал дахь тоон нэрийг эзэмшиж, албан бичиг, ярианы дадлага хийнэ.",
  ),
  outcomes: [
    bi("Use active and passive participles and participial phrases", "Үйлдэгч, үйлдүүлэгч причастие, причастын оборот хэрэглэх"),
    bi("Write with verbal adverbs (деепричастия) in a formal style", "Деепричастиег албан хэв маягаар бичихэд ашиглах"),
    bi("Build concessive, purpose and conditional sentences", "Зөрүүцэл, зорилго, нөхцөлийн нийлмэл өгүүлбэр зохиох"),
    bi("Read science, economy and news texts and discuss statistics", "Шинжлэх ухаан, эдийн засаг, мэдээний бичвэр уншиж, статистик ярилцах"),
    bi("Write formal letters and give a structured spoken argument", "Албан захидал бичиж, бүтэцтэй үндэслэл ярих"),
  ],
  image: "/images/russian/palace-square.jpg",
  imageAlt: bi("Palace Square in Saint Petersburg", "Санкт-Петербургийн Ордны талбай"),
  modules: [...russianB2Part1, ...russianB2Part2],
});
