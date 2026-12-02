import type { Bi, Category } from "./types";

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
      "Long song, the morin khuur, throat singing and the crafts of the ger.",
      "Уртын дуу, морин хуур, хөөмий болон гэрийн гар урлал.",
    ),
    image: "/images/naadam-ceremony.jpg",
    imageAlt: bi("The Naadam opening ceremony", "Наадмын нээлтийн ёслол"),
  },
  {
    slug: "english",
    title: bi("English", "Англи хэл"),
    tagline: bi("Language, culture and history for beginners", "Анхан шатны хэл, соёл, түүх"),
    description: bi(
      "Start English from zero: the alphabet, everyday phrases and basic grammar, plus the customs and history of the English-speaking world.",
      "Англи хэлийг тэгээс эхлүүлээрэй: цагаан толгой, өдөр тутмын хэллэг, үндсэн дүрэм, мөн англи хэлтэй орнуудын ёс заншил, түүх.",
    ),
    image: "/images/english/trafalgar-square.jpg",
    imageAlt: bi("Trafalgar Square in London", "Лондонгийн Трафальгарын талбай"),
  },
];
