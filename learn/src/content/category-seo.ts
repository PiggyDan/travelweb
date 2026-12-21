import type { Bi, CategorySlug, Locale } from "./types";
import { isLanguageCategory } from "./categories";

/**
 * Search-facing copy for each category page: the title people actually search for, an answer-first
 * introduction, and (for the Mongolian landing page) questions with factual answers. Prices are never
 * written here: pages fill them in from the live price list.
 */
interface CategorySeo {
  title: Bi;
  description: Bi;
  intro: Bi[];
  faq?: { q: Bi; a: Bi }[];
}

const bi = (en: string, mn: string): Bi => ({ en, mn });

const LANGUAGE_NAME: Record<string, Bi> = {
  english: bi("English", "Англи"),
  chinese: bi("Chinese", "Хятад"),
  korean: bi("Korean", "Солонгос"),
  russian: bi("Russian", "Орос"),
  german: bi("German", "Герман"),
  japanese: bi("Japanese", "Япон"),
  spanish: bi("Spanish", "Испани"),
  french: bi("French", "Франц"),
};

const SEO: Partial<Record<CategorySlug, CategorySeo>> = {
  language: {
    title: bi("Learn Mongolian Online: Courses from Beginner (A1) to Mastery (C2)", "Монгол хэл онлайнаар сурах: A1-ээс C2 хүртэл"),
    description: bi(
      "Learn Mongolian online with six structured levels, A1 to C2, explained in English. Read Cyrillic, speak everyday Mongolian and go on to fluency. Free first lessons.",
      "Монгол хэлийг A1-ээс C2 хүртэлх зургаан түвшинд онлайнаар сур. Тайлбар нь англи, монгол хэлээр. Эхний хичээлүүд үнэгүй.",
    ),
    intro: [
      bi(
        "Steppeum Learn teaches modern Mongolian (the Khalkha Mongolian spoken in Mongolia, written in Cyrillic) online, in six levels from complete beginner (A1) to mastery (C2). Every explanation is written in English, with Mongolian alongside, and every Mongolian word has a Latin reading guide.",
        "Steppeum Learn нь Монгол улсад ярьдаг, кириллээр бичдэг орчин үеийн монгол хэлийг (халх аялга) анхан шат (A1)-аас төгс эзэмшил (C2) хүртэлх зургаан түвшинд онлайнаар заадаг. Тайлбар бүр англи, монгол хэлээр, монгол үг бүр латин галиглалтай.",
      ),
      bi(
        "The courses are self-paced: lessons are short reading-and-practice units with vocabulary, example sentences and a quiz. Alongside the language levels there are short courses on the traditional Mongolian script, Mongolian history, life in the ger, and Mongolian music and arts.",
        "Сургалтууд өөрийн хурдаар үзэх зориулалттай: хичээл бүр үгсийн сан, жишээ өгүүлбэр, сорилтой богино хэсэг. Хэлний түвшнүүдээс гадна монгол бичиг, Монголын түүх, гэрийн амьдрал, монгол хөгжим, урлагийн богино сургалтууд бий.",
      ),
    ],
    faq: [
      {
        q: bi("Can I learn Mongolian online as a complete beginner?", "Огт мэдэхгүй хүн монгол хэлийг онлайнаар сурч болох уу?"),
        a: bi(
          "Yes. Mongolian for Beginners (A1) starts with the Cyrillic alphabet and pronunciation, then greetings, numbers, food, shopping and travel. It assumes no Mongolian at all, and its first lessons are free to read without an account.",
          "Тийм. \"Монгол хэл: анхан шат (A1)\" кирилл үсэг, дуудлагаас эхэлж мэндчилгээ, тоо, хоол, дэлгүүр, аялал руу ордог. Эхний хичээлүүд нь бүртгэлгүйгээр үнэгүй.",
        ),
      },
      {
        q: bi("Which alphabet does Mongolian use?", "Монгол хэл ямар үсэг хэрэглэдэг вэ?"),
        a: bi(
          "In Mongolia, everyday Mongolian is written in Cyrillic: the Russian alphabet plus two extra letters, Ө and Ү, 35 letters in all. The traditional vertical Mongolian script is also taught in schools and used in Inner Mongolia (China); Steppeum Learn has a separate introductory course on it.",
          "Монгол улсад өдөр тутам кирилл үсгээр бичдэг: орос цагаан толгой дээр Ө, Ү нэмсэн 35 үсэг. Босоо монгол бичгийг сургуульд заадаг, Өвөр Монголд хэрэглэдэг. Steppeum Learn-д монгол бичгийн тусдаа танилцуулга сургалт бий.",
        ),
      },
      {
        q: bi("How long does it take to learn Mongolian?", "Монгол хэл сурахад хэр удах вэ?"),
        a: bi(
          "It depends on your goal. Reading Cyrillic takes about a week. The US Foreign Service Institute, which trains diplomats full-time, has listed Mongolian among languages needing about 900 to 1,100 classroom hours to reach professional working proficiency. A1 basics for travel take far less.",
          "Зорилгоос хамаарна. Кирилл унших нь долоо хоног орчим. АНУ-ын Гадаад албаны хүрээлэн монгол хэлийг мэргэжлийн түвшинд хүрэхэд 900–1100 орчим анги танхимын цаг шаардлагатай хэлний тоонд оруулсан байдаг. Аяллын A1 мэдлэгт хамаагүй бага хугацаа орно.",
        ),
      },
      {
        q: bi("Are the lessons taught by a native speaker? Is there audio?", "Төрөлх хэлтэн заадаг уу? Дуу бичлэг бий юу?"),
        a: bi(
          "The courses are written by the Steppeum team; lessons not yet checked by a qualified teacher are labelled as drafts. There are no live classes. Mongolian words come with a Latin reading guide and pronunciation notes; recorded Mongolian audio is not available yet.",
          "Сургалтыг Steppeum-ийн баг бичсэн; мэргэжлийн багш хянаагүй хичээлийг \"Ноорог\" гэж тэмдэглэдэг. Шууд хичээл байхгүй. Монгол үг латин галиглал, дуудлагын тайлбартай; монгол дуу бичлэг хараахан байхгүй.",
        ),
      },
      {
        q: bi("Do I get a certificate?", "Гэрчилгээ олгох уу?"),
        a: bi(
          "No. The A1–C2 labels describe the level each course aims at; Steppeum Learn does not issue official certificates or CEFR accreditation.",
          "Үгүй. A1–C2 нь сургалт бүрийн зорилтот түвшин; Steppeum Learn албан ёсны гэрчилгээ, CEFR баталгаажуулалт олгодоггүй.",
        ),
      },
    ],
  },
  script: {
    title: bi("Learn the Traditional Mongolian Script (Mongol Bichig) Online", "Монгол бичиг онлайнаар сурах"),
    description: bi(
      "An introduction to the vertical Mongolian script: how it is written top to bottom, how letters change shape, and how to write your own name. Explained in English and Mongolian.",
      "Босоо монгол бичгийн танилцуулга: дээрээс доош бичих, үсгийн хэлбэр өөрчлөгдөх, өөрийн нэрээ бичих.",
    ),
    intro: [
      bi(
        "The traditional Mongolian script (Mongol bichig) is written in vertical columns, top to bottom, with the columns running left to right. It is still taught in Mongolia's schools and used daily in Inner Mongolia. This short course explains how it works and lets you write your own name in it.",
        "Монгол бичгийг дээрээс доош босоо мөрөөр, мөрүүдийг зүүнээс баруун тийш бичдэг. Монголын сургуульд заадаг, Өвөр Монголд өдөр тутам хэрэглэдэг. Энэ богино сургалт бичгийн зарчмыг тайлбарлаж, нэрээ монгол бичгээр бичиж сургана.",
      ),
    ],
  },
  history: {
    title: bi("Mongolian History Course Online: From the Steppe Empires to Today", "Монголын түүх онлайн сургалт"),
    description: bi(
      "A short online introduction to Mongolian history, explained in English and Mongolian, plus introductions to the history of eight other countries and languages.",
      "Монголын түүхийн онлайн танилцуулга, мөн найман орны түүхийн танилцуулга сургалт.",
    ),
    intro: [
      bi(
        "Short, self-paced history courses: Mongolian history from the early steppe peoples to the present, and introductions to the history of the English-speaking world, China, Korea, Russia, Germany, Japan, Spain and France.",
        "Өөрийн хурдаар үзэх богино түүхийн сургалтууд: эртний нүүдэлчдээс өнөөг хүртэлх Монголын түүх, мөн англи хэлт ертөнц, Хятад, Солонгос, Орос, Герман, Япон, Испани, Францын түүхийн танилцуулга.",
      ),
    ],
  },
  culture: {
    title: bi("Mongolian Culture and Daily Life: Online Course", "Монголын соёл, өдөр тутмын амьдрал: онлайн сургалт"),
    description: bi(
      "Learn how life in a Mongolian ger works, the customs guests should know, and the culture behind the language. Short online courses in English and Mongolian.",
      "Монгол гэрийн амьдрал, зочны ёс заншил, хэлний цаад соёлын тухай богино онлайн сургалт.",
    ),
    intro: [
      bi(
        "Short courses on culture and customs: life in the Mongolian ger and the etiquette a guest should know, plus the customs of the countries whose languages Steppeum Learn teaches.",
        "Соёл, ёс заншлын богино сургалтууд: монгол гэрийн амьдрал, зочны ёс, мөн Steppeum Learn-ийн заадаг хэлнүүдийн орны ёс заншил.",
      ),
    ],
  },
  arts: {
    title: bi("Mongolian Music and Arts: Online Course", "Монгол хөгжим, урлаг: онлайн сургалт"),
    description: bi(
      "An online introduction to Mongolian music and arts, including the morin khuur and throat singing, plus short art courses for eight other cultures.",
      "Морин хуур, хөөмий зэрэг монгол хөгжим, урлагийн онлайн танилцуулга.",
    ),
    intro: [
      bi(
        "Short courses on music and the arts: Mongolian music and traditional arts, and introductions to the art of the cultures behind the other languages taught here.",
        "Хөгжим, урлагийн богино сургалтууд: монгол хөгжим, уламжлалт урлаг, мөн бусад хэлний орны урлагийн танилцуулга.",
      ),
    ],
  },
};

export function categorySeo(slug: CategorySlug): CategorySeo | undefined {
  if (SEO[slug]) return SEO[slug];
  if (!isLanguageCategory(slug)) return undefined;
  const name = LANGUAGE_NAME[slug];
  return {
    title: bi(`${name.en} Courses for Mongolian Speakers, A1 to C2`, `${name.mn} хэл онлайнаар сурах: A1-ээс C2 хүртэл`),
    description: bi(
      `Online ${name.en} courses written for Mongolian speakers, from beginner (A1) to mastery (C2), with explanations in Mongolian and English. Free first lessons.`,
      `Монгол хэлтэй хүмүүст зориулсан ${name.mn} хэлний онлайн сургалт, анхан шат (A1)-аас төгс эзэмшил (C2) хүртэл. Тайлбар нь монгол, англи хэлээр. Эхний хичээлүүд үнэгүй.`,
    ),
    intro: [
      bi(
        `These ${name.en} courses are written for Mongolian speakers: they compare ${name.en} with Mongolian, and every explanation is available in both Mongolian and English. Six levels, A1 to C2, plus short courses on culture, history and art. If you are looking to learn Mongolian instead, see the Mongolian language courses.`,
        `${name.mn} хэлний эдгээр сургалтыг монгол хэлтэй хүмүүст зориулж бичсэн: ${name.mn} хэлийг монгол хэлтэй харьцуулж, тайлбар бүрийг монгол, англи хоёр хэлээр өгдөг. A1-ээс C2 хүртэл зургаан түвшин, мөн соёл, түүх, урлагийн богино сургалтууд.`,
      ),
    ],
  };
}

export const seoText = (value: Bi, locale: Locale) => value[locale] || value.en;
