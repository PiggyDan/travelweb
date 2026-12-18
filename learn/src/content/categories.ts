import type { Bi, Category, CategorySlug } from "./types";

const bi = (en: string, mn: string): Bi => ({ en, mn });

export const CATEGORIES: Category[] = [
  {
    slug: "language",
    title: bi("Mongolian Language", "Монгол хэл"),
    tagline: bi("Speak, read and understand", "Ярих, унших, ойлгох"),
    description: bi(
      "Structured courses in modern Mongolian, from your first greeting to everyday conversation.",
      "Анхны мэндчилгээнээс өдөр тутмын яриа хүртэлх орчин үеийн монгол хэлний бүтэцтэй сургалтууд.",
    ),
    image: "/images/city-view.jpg",
    imageAlt: bi("Ulaanbaatar seen from above", "Улаанбаатар хот дээрээс"),
  },
  {
    slug: "script",
    title: bi("Traditional Script", "Монгол бичиг"),
    tagline: bi("The vertical script", "Босоо бичиг"),
    description: bi(
      "Learn to read and write the traditional Mongolian script, written in vertical columns.",
      "Босоо мөрөөр бичдэг уламжлалт монгол бичгийг уншиж, бичиж сурах.",
    ),
    image: "/images/erdene-zuu-temple.jpg",
    imageAlt: bi("Erdene Zuu monastery in Kharkhorin", "Хархорин дахь Эрдэнэ Зуу хийд"),
  },
  {
    slug: "history",
    title: bi("History", "Түүх"),
    tagline: bi("From the steppe empires to today", "Эзэнт гүрнээс өнөөг хүртэл"),
    description: bi(
      "The people, places and turning points that shaped Mongolia.",
      "Монголыг бүтээсэн хүмүүс, газар нутаг, түүхэн эргэлтүүд.",
    ),
    image: "/images/khustai-clouds.jpg",
    imageAlt: bi("Clouds over the hills of Khustai", "Хустайн нурууны дээрх үүл"),
  },
  {
    slug: "culture",
    title: bi("Culture & Daily Life", "Соёл ба өдөр тутам"),
    tagline: bi("Customs, festivals and nomadic life", "Ёс заншил, баяр наадам, нүүдлийн амьдрал"),
    description: bi(
      "How Mongolians live, celebrate and welcome guests, in the countryside and the city.",
      "Монголчууд хөдөө, хотод хэрхэн амьдарч, баяр тэмдэглэж, зочноо угтдаг тухай.",
    ),
    image: "/images/riders-steppe.jpg",
    imageAlt: bi("Riders crossing the open steppe", "Тал нутгаар давхих морьтон"),
  },
  {
    slug: "arts",
    title: bi("Arts & Traditions", "Урлаг ба уламжлал"),
    tagline: bi("Music, craft and performance", "Хөгжим, гар урлал, тайз"),
    description: bi(
      "Long song, the morin khuur, throat singing and the crafts of the ger, and the art of Britain, China, Korea, Russia, Germany, Japan, Spain and France.",
      "Уртын дуу, морин хуур, хөөмий, гэрийн гар урлал, мөн Их Британи, Хятад, Солонгос, Орос, Герман, Япон, Испани, Францын урлаг.",
    ),
    image: "/images/naadam-ceremony.jpg",
    imageAlt: bi("The Naadam opening ceremony", "Наадмын нээлтийн ёслол"),
  },
  {
    slug: "english",
    title: bi("English", "Англи хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start English from zero: the alphabet, everyday phrases and basic grammar, plus the customs and history of the English-speaking world.",
      "Англи хэлийг тэгээс эхлүүлээрэй: цагаан толгой, өдөр тутмын хэллэг, үндсэн дүрэм, мөн англи хэлтэй орнуудын ёс заншил, түүх.",
    ),
    image: "/images/english/trafalgar-square.jpg",
    imageAlt: bi("Trafalgar Square in London", "Лондонгийн Трафальгарын талбай"),
  },
  {
    slug: "chinese",
    title: bi("Chinese", "Хятад хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start Mandarin Chinese from zero: pinyin and the four tones, your first characters and everyday phrases, plus Chinese customs and history.",
      "Хятад хэлийг тэгээс эхлүүлээрэй: пиньинь ба дөрвөн ая, анхны ханз, өдөр тутмын хэллэг, мөн Хятадын ёс заншил, түүх.",
    ),
    image: "/images/chinese/great-wall.jpg",
    imageAlt: bi("The Great Wall of China", "Хятадын цагаан хэрэм"),
  },
  {
    slug: "korean",
    title: bi("Korean", "Солонгос хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start Korean from zero: read Hangul in a few days, say your first phrases and learn the polite forms, plus Korean customs and history.",
      "Солонгос хэлийг тэгээс эхлүүлээрэй: хангылыг хэдхэн хоногт уншиж, анхны хэллэг, хүндэтгэлийн хэлбэрээ сурч, мөн Солонгосын ёс заншил, түүхтэй танилцаарай.",
    ),
    image: "/images/korean/bukchon.jpg",
    imageAlt: bi("Bukchon Hanok Village in Seoul", "Сөүлийн Бүкчон ханок тосгон"),
  },
  {
    slug: "russian",
    title: bi("Russian", "Орос хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start Russian from zero, with a head start: you already read Cyrillic. Everyday phrases, the basics of grammar, plus Russian customs and history.",
      "Орос хэлийг тэгээс эхлүүлээрэй, гэхдээ та кирилл үсэг аль хэдийн уншдаг тул давуу талтай. Өдөр тутмын хэллэг, дүрмийн үндэс, мөн Оросын ёс заншил, түүх.",
    ),
    image: "/images/russian/st-basil.jpg",
    imageAlt: bi("St Basil's Cathedral in Moscow", "Москвагийн Василий Блаженный сүм"),
  },
  {
    slug: "german",
    title: bi("German", "Герман хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start German from zero: pronunciation, everyday phrases and the basics of grammar, plus German customs and history.",
      "Герман хэлийг тэгээс эхлүүлээрэй: дуудлага, өдөр тутмын хэллэг, дүрмийн үндэс, мөн Германы ёс заншил, түүх.",
    ),
    image: "/images/german/neuschwanstein-2.jpg",
    imageAlt: bi("Neuschwanstein Castle in Bavaria", "Баварийн Нойшванштайн шилтгээн"),
  },
  {
    slug: "japanese",
    title: bi("Japanese", "Япон хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start Japanese from zero: hiragana, katakana and first kanji, everyday phrases and grammar that works like Mongolian, plus Japanese customs and history.",
      "Япон хэлийг тэгээс эхлүүлээрэй: хирагана, катакана, анхны ханз, өдөр тутмын хэллэг, монгол хэлтэй төстэй дүрэм, мөн Японы ёс заншил, түүх.",
    ),
    image: "/images/japanese/fuji-kawaguchi.jpg",
    imageAlt: bi("Mount Fuji from Lake Kawaguchi", "Кавагүчи нуураас харагдах Фүжи уул"),
  },
  {
    slug: "spanish",
    title: bi("Spanish", "Испани хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Start Spanish from zero: easy pronunciation, everyday phrases and basic grammar, plus the cultures and history of Spain and Latin America.",
      "Испани хэлийг тэгээс эхлүүлээрэй: хялбар дуудлага, өдөр тутмын хэллэг, үндсэн дүрэм, мөн Испани, Латин Америкийн соёл, түүх.",
    ),
    image: "/images/spanish/alhambra.jpg",
    imageAlt: bi("The Alhambra in Granada", "Гранадагийн Альгамбра"),
  },
  {
    slug: "french",
    title: bi("French", "Франц хэл"),
    tagline: bi("Language, culture, art and history for beginners", "Анхан шатны хэл, соёл, урлаг, түүх"),
    description: bi(
      "Discover the French language, culture and art.",
      "Франц хэл, соёл, урлагийг нээгээрэй.",
    ),
    image: "/images/french/paris-eiffel.jpg",
    imageAlt: bi("Paris and the Eiffel Tower seen from the Montparnasse Tower", "Монпарнасын цамхгаас харагдах Парис ба Эйфелийн цамхаг"),
  },
];

/** Courses in other languages (taught to Mongolian speakers); the rest are about Mongolia. */
export const LANGUAGE_SLUGS: CategorySlug[] = ["english", "chinese", "korean", "russian", "german", "japanese", "spanish", "french"];
export const isLanguageCategory = (slug: CategorySlug) => LANGUAGE_SLUGS.includes(slug);

/** Courses that also appear in a second category: each language's culture course under Culture,
 *  its history course under History, and its art course under Arts. */
const ALSO_IN: Record<string, CategorySlug> = {
  "english-speaking-world-culture": "culture",
  "chinese-culture-and-customs": "culture",
  "korean-culture-and-customs": "culture",
  "russian-culture-and-customs": "culture",
  "german-culture-and-customs": "culture",
  "japanese-culture-and-customs": "culture",
  "spanish-culture-and-customs": "culture",
  "french-culture-and-customs": "culture",
  "story-of-english-introduction": "history",
  "chinese-history-introduction": "history",
  "korean-history-introduction": "history",
  "russian-history-introduction": "history",
  "german-history-introduction": "history",
  "japanese-history-introduction": "history",
  "spanish-history-introduction": "history",
  "french-history-introduction": "history",
  "british-art-and-music": "arts",
  "chinese-art": "arts",
  "korean-art": "arts",
  "russian-art": "arts",
  "german-art-and-music": "arts",
  "japanese-art": "arts",
  "spanish-art": "arts",
  "french-art-and-music": "arts",
  // The Mongolian Language page shows the full Mongolian set, like each world language's page.
  "traditional-script-first-steps": "language",
  "mongolian-history-introduction": "language",
  "life-in-the-ger": "language",
  "mongolian-music-and-arts": "language",
};

/** Is this course listed under that category (its own, or the one it also appears in)? */
export function inCategory(course: { slug: string; category: CategorySlug }, category: string): boolean {
  return course.category === category || ALSO_IN[course.slug] === category;
}
