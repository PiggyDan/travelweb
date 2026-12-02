import type { Course, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Spanish for Beginners — A1. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified Spanish teacher. Uses the Spanish of Spain as the base,
 * noting Latin American differences. The reading column is a guide in Mongolian Cyrillic (Spanish is read
 * almost exactly as written); "Listen" uses the device's Spanish voice.
 */

const whySpanish: Lesson = lesson(
  "why-learn-spanish",
  bi("Why learn Spanish?", "Яагаад испани хэл сурах вэ?"),
  bi("Twenty countries, half a billion speakers, and easy pronunciation.", "Хорин орон, хагас тэрбум хэлтэн, хялбар дуудлага."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Spanish (español) is the first language of about 500 million people, second only to Chinese. It is official in Spain and in 18 countries of Latin America, from Mexico to Argentina, and is spoken by tens of millions in the United States.\n\nFor Mongolian speakers, Spanish is one of the friendliest languages to start: it is read almost exactly as it is written, its vowels are the same five clear sounds as ours (а, э, и, о, у), and its rolled r is just like Mongolian р.",
          "Испани хэл (español) бол 500 орчим сая хүний эх хэл бөгөөд хятад хэлний дараа хоёрт ордог. Испани болон Мексикоос Аргентин хүртэлх Латин Америкийн 18 орны албан ёсны хэл, мөн АНУ-д хэдэн арван сая хүн ярьдаг.\n\nМонгол хэлтэй хүмүүст испани хэл бол эхлэхэд хамгийн ээлтэй хэлний нэг: бараг яг бичсэнээр нь уншдаг, эгшиг нь манайх шиг тод таван авиа (а, э, и, о, у), доргиурт r нь яг монгол р шиг.",
        ),
      ),
    ],
    vocabulary: [w("español", "эспаньол", "Spanish (language)", "испани хэл"), w("España", "эспанья", "Spain", "Испани улс"), w("Mongolia", "монголиа", "Mongolia", "Монгол Улс"), w("aprender", "апрэндэр", "to learn", "сурах")],
    quiz: quiz([
      q("ws1", bi("Spanish is official in Spain and…", "Испани хэл Испани болон… албан ёсны хэл"), [bi("18 Latin American countries", "Латин Америкийн 18 оронд"), bi("only Spain", "зөвхөн Испанид"), bi("China", "Хятадад")], 0),
      q("ws2", bi("The Spanish rolled r is like Mongolian…", "Испани доргиурт r нь монгол… шиг"), [bi("р", "р"), bi("л", "л"), bi("г", "г")], 0),
    ]),
  },
);

const soundsEs: Lesson = lesson(
  "spanish-pronunciation",
  bi("Pronunciation", "Дуудлага"),
  bi("Five vowels, ñ, ll, j, a silent h, and where the stress goes.", "Таван эгшиг, ñ, ll, j, дуугүй h, өргөлт хаана буудаг вэ."),
  {
    minutes: 13,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Spanish is read as written. The vowels a, e, i, o, u are always short and clear. A few letters to learn:\n\nh is silent: hola = “ола”.\nj (and g before e, i) is a strong х: jamón, gente.\nñ is нь: España, mañana.\nll and y are close to й or ж: llamo, yo.\nr is a light tap, rr (and r at the start of a word) a long roll: pero, perro.\nc before e, i and z sound like “с” (in Spain often like English th): cena, zapato.\nqu is к: queso.\n\nStress: words ending in a vowel, n or s are stressed on the second-to-last syllable (casa, hablan); others on the last (hablar, español). An accent mark shows exceptions: café, música.",
          "Испани хэлийг бичсэнээр нь уншина. a, e, i, o, u эгшгүүд үргэлж богино, тод. Сурах хэдэн үсэг:\n\nh дуудагдахгүй: hola = «ола».\nj (мөн e, i-ийн өмнөх g) нь хүчтэй х: jamón, gente.\nñ нь нь: España, mañana.\nll, y нь й эсвэл ж-д ойр: llamo, yo.\nr нь хөнгөн цохилт, rr (мөн үгийн эхний r) урт доргио: pero (гэвч), perro (нохой).\ne, i-ийн өмнөх c болон z нь «с» (Испанид ихэвчлэн англи th шиг): cena, zapato.\nqu нь к: queso.\n\nӨргөлт: эгшиг, n, s-ээр төгссөн үгэнд төгсгөлөөсөө хоёр дахь үе дээр (casa, hablan); бусад нь сүүлийн үе дээр (hablar, español). Өргөлтийн тэмдэг онцгой тохиолдлыг заана: café, música.",
        ),
      ),
    ],
    vocabulary: [w("hola", "ола", "hello", "сайн уу"), w("mañana", "маньяна", "tomorrow; morning", "маргааш; өглөө"), w("jamón", "хамон", "ham", "утсан гахайн мах"), w("perro", "пэрро", "dog", "нохой"), w("queso", "кэсо", "cheese", "бяслаг"), w("café", "кафэ", "coffee", "кофе")],
    quiz: quiz([
      q("se1", bi("How is “hola” read?", "“hola”-г хэрхэн унших вэ?"), [bi("ола", "ола"), bi("хола", "хола"), bi("холя", "холя")], 0),
      q("se2", bi("ñ sounds like…", "ñ нь… шиг"), [bi("нь", "нь"), bi("н", "н"), bi("нг", "нг")], 0),
      q("se3", bi("j in “jamón” is…", "“jamón” үгийн j нь…"), [bi("a strong х", "хүчтэй х"), bi("ж", "ж"), bi("й", "й")], 0),
    ]),
  },
);

const holaEs: Lesson = lesson(
  "hola-and-adios",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("Hola, buenos días, adiós, and tú or usted.", "Hola, buenos días, adiós, tú эсвэл usted."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Hola is hello for everyone. By time of day: Buenos días (good morning), Buenas tardes (good afternoon/evening), Buenas noches (good night, also as a greeting late in the evening). Goodbye: Adiós, Hasta luego (see you later), Hasta mañana (see you tomorrow).\n\nLike Mongolian та and чи, Spanish has usted (polite) and tú (friendly). In Spain people use tú very quickly; in much of Latin America usted is more common with strangers. How are you? — ¿Qué tal? or ¿Cómo estás? (friendly) / ¿Cómo está usted? (polite). Answer: Bien, gracias. ¿Y tú?\n\nNote the upside-down ¿ and ¡ at the start of questions and exclamations.",
          "Hola бол хэнд ч хэлэх сайн уу. Өдрийн цагаар: Buenos días (өглөөний мэнд), Buenas tardes (өдрийн/оройн мэнд), Buenas noches (сайхан амраарай, оройн мэндчилгээ ч болно). Баяртай: Adiós, Hasta luego (дараа уулзъя), Hasta mañana (маргааш уулзъя).\n\nМонгол та, чи шиг испани хэлэнд usted (хүндэтгэлийн), tú (дотно) бий. Испанид tú-г маш хурдан хэрэглэдэг; Латин Америкийн ихэнх оронд танихгүй хүнд usted илүү түгээмэл. Сайн уу? — ¿Qué tal? эсвэл ¿Cómo estás? (дотно) / ¿Cómo está usted? (хүндэтгэлтэй). Хариу: Bien, gracias. ¿Y tú?\n\nАсуулт, анхаарлын өгүүлбэрийн эхэнд урвуу ¿, ¡ тэмдэг тавидгийг анзаараарай.",
        ),
      ),
    ],
    vocabulary: [w("hola", "ола", "hello", "сайн уу"), w("buenos días", "буэнос диас", "good morning", "өглөөний мэнд"), w("buenas tardes", "буэнас тардэс", "good afternoon", "өдрийн мэнд"), w("adiós", "адиос", "goodbye", "баяртай"), w("hasta luego", "аста луэго", "see you later", "дараа уулзъя"), w("¿Qué tal?", "кэ таль?", "how's it going?", "юу байна?")],
    examples: [ex("¡Hola! ¿Cómo estás? — Bien, gracias. ¿Y tú?", "ола! комо эстас? — биэн, грасиас. и ту?", "Сайн уу! Сайн уу? — Сайн, баярлалаа. Чи сайн уу?")],
    quiz: quiz([
      q("he1", bi("The polite “you” is…", "Хүндэтгэлийн «та»…"), [bi("usted", "usted"), bi("tú", "tú")], 0),
      q("he2", bi("Hasta mañana means…", "Hasta mañana гэдэг нь…"), [bi("see you tomorrow", "маргааш уулзъя"), bi("good morning", "өглөөний мэнд"), bi("thank you", "баярлалаа")], 0),
    ]),
  },
);

const introduceEs: Lesson = lesson(
  "introducing-yourself-in-spanish",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("Me llamo…, soy de Mongolia.", "Me llamo…, soy de Mongolia."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "My name is: Me llamo Bat (“I call myself Bat”) or Soy Bat. Ask: ¿Cómo te llamas? (friendly) / ¿Cómo se llama usted? (polite).\n\nWhere from: Soy de Mongolia (I'm from Mongolia), Soy mongol (a man) / Soy mongola (a woman). Job: Soy estudiante, Soy médico / médica (doctor) — no article before a job.\n\nNice to meet you: Mucho gusto or Encantado (said by a man) / Encantada (by a woman).",
          "Намайг… гэдэг: Me llamo Бат («би өөрийгөө Бат гэж нэрлэдэг») эсвэл Soy Бат. Асуухдаа: ¿Cómo te llamas? (дотно) / ¿Cómo se llama usted? (хүндэтгэлтэй).\n\nХаанаас: Soy de Mongolia (би Монголоос), Soy mongol (эрэгтэй) / Soy mongola (эмэгтэй). Мэргэжил: Soy estudiante, Soy médico / médica (эмч) — мэргэжлийн өмнө артикль хэрэглэхгүй.\n\nТанилцсандаа баяртай байна: Mucho gusto эсвэл Encantado (эрэгтэй хүн) / Encantada (эмэгтэй хүн).",
        ),
      ),
    ],
    vocabulary: [w("me llamo", "мэ ямо", "my name is", "намайг … гэдэг"), w("soy de", "сой дэ", "I'm from", "би …-аас"), w("estudiante", "эстудиантэ", "student", "оюутан"), w("profesor / profesora", "профэсор / профэсора", "teacher (m / f)", "багш (эр / эм)"), w("mucho gusto", "мучо густо", "nice to meet you", "танилцсандаа баяртай байна")],
    examples: [ex("Hola, me llamo Anu. Soy de Mongolia.", "ола, мэ ямо ану. сой дэ монголиа.", "Сайн уу, намайг Ану гэдэг. Би Монголоос ирсэн."), ex("¿Cómo te llamas? — Me llamo Carlos. ¡Mucho gusto!", "комо тэ ямас? — мэ ямо карлос. мучо густо!", "Чамайг хэн гэдэг вэ? — Карлос. Танилцсандаа баяртай байна!")],
    quiz: quiz([
      q("ie1", bi("“I'm from Mongolia.”", "«Би Монголоос ирсэн.»"), [bi("Soy de Mongolia.", "Soy de Mongolia."), bi("Me llamo Mongolia.", "Me llamo Mongolia."), bi("Estoy Mongolia.", "Estoy Mongolia.")], 0),
      q("ie2", bi("A woman says “pleased to meet you”:", "Эмэгтэй хүн «танилцсандаа баяртай байна» гэхдээ:"), [bi("Encantada", "Encantada"), bi("Encantado", "Encantado")], 0),
    ]),
  },
);

const graciasEs: Lesson = lesson(
  "gracias-and-por-favor",
  bi("Gracias, por favor, perdón", "Gracias, por favor, perdón"),
  bi("Thank you, please, sorry, yes and no.", "Баярлалаа, гуйя, уучлаарай, тийм, үгүй."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "Gracias (thank you), Muchas gracias (thank you very much); the answer is De nada (you're welcome). Por favor is please: Un café, por favor.\n\nPerdón or Lo siento (I'm sorry); Perdone or Disculpe to get attention: Disculpe, ¿dónde está el baño? (excuse me, where is the toilet?). Yes is sí, no is no. “Not” goes before the verb: No entiendo (I don't understand), No hablo español muy bien.",
          "Gracias (баярлалаа), Muchas gracias (маш их баярлалаа); хариу нь De nada (зүгээр ээ). Por favor бол гуйя: Un café, por favor.\n\nPerdón эсвэл Lo siento (уучлаарай); анхаарал татахад Perdone эсвэл Disculpe: Disculpe, ¿dónde está el baño? (уучлаарай, бие засах газар хаана байдаг вэ?). Тийм нь sí, үгүй нь no. «-гүй»-г үйл үгийн өмнө тавина: No entiendo (би ойлгохгүй байна), No hablo español muy bien (би испаниар тийм ч сайн ярьдаггүй).",
        ),
      ),
    ],
    vocabulary: [w("gracias", "грасиас", "thank you", "баярлалаа"), w("de nada", "дэ нада", "you're welcome", "зүгээр ээ"), w("por favor", "пор фавор", "please", "гуйя"), w("lo siento", "ло сиэнто", "I'm sorry", "уучлаарай"), w("disculpe", "дискульпэ", "excuse me", "уучлаарай (анхаарал татах)"), w("sí / no", "си / но", "yes / no", "тийм / үгүй"), w("No entiendo", "но энтиэндо", "I don't understand", "ойлгохгүй байна")],
    quiz: quiz([
      q("gr1", bi("The answer to Gracias is…", "Gracias-ийн хариу…"), [bi("De nada", "De nada"), bi("Hola", "Hola"), bi("Adiós", "Adiós")], 0),
      q("gr2", bi("“I don't understand.”", "«Би ойлгохгүй байна.»"), [bi("No entiendo.", "No entiendo."), bi("Entiendo no.", "Entiendo no."), bi("Sí entiendo.", "Sí entiendo.")], 0),
    ]),
  },
);

const numbersEs: Lesson = lesson(
  "numbers-in-spanish",
  bi("Numbers and prices", "Тоо ба үнэ"),
  bi("Uno to cien, and ¿cuánto cuesta?", "Uno-гоос cien хүртэл, ¿cuánto cuesta?"),
  {
    minutes: 13,
    blocks: [
      {
        type: "letters",
        title: bi("Zero to twelve", "Тэгээс арван хоёр"),
        items: [
          { letter: "0 cero", latin: "сэро" },
          { letter: "1 uno", latin: "уно" },
          { letter: "2 dos", latin: "дос" },
          { letter: "3 tres", latin: "трэс" },
          { letter: "4 cuatro", latin: "куатро" },
          { letter: "5 cinco", latin: "синко" },
          { letter: "6 seis", latin: "сэйс" },
          { letter: "7 siete", latin: "сиэтэ" },
          { letter: "8 ocho", latin: "очо" },
          { letter: "9 nueve", latin: "нуэвэ" },
          { letter: "10 diez", latin: "диэс" },
          { letter: "11 once", latin: "онсэ" },
          { letter: "12 doce", latin: "досэ" },
        ],
      },
      text(
        null,
        bi(
          "13 trece, 14 catorce, 15 quince, then 16–19 dieciséis, diecisiete… Tens: veinte (20), treinta (30), cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien (100). From 31 join with y (and): treinta y uno (31), cuarenta y cinco (45). 21–29 are one word: veintiuno, veinticinco.\n\nPrice: ¿Cuánto cuesta? (how much is it?) — Cuesta diez euros. Age uses “to have”: Tengo veinticinco años (I'm 25, literally “I have 25 years”).",
          "13 trece, 14 catorce, 15 quince, дараа нь 16–19 dieciséis, diecisiete… Аравтууд: veinte (20), treinta (30), cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien (100). 31-ээс y (ба)-гаар холбоно: treinta y uno (31), cuarenta y cinco (45). 21–29 нэг үг: veintiuno, veinticinco.\n\nҮнэ: ¿Cuánto cuesta? (хэд вэ?) — Cuesta diez euros. Насанд «байх, -тай» үйл үгийг хэрэглэнэ: Tengo veinticinco años (би 25 настай, шууд утга нь «надад 25 жил бий»).",
        ),
      ),
    ],
    vocabulary: [w("veinte", "бэйнтэ", "twenty", "хорь"), w("cuarenta y cinco", "куарэнта и синко", "forty-five", "дөчин тав"), w("cien", "сиэн", "hundred", "зуу"), w("¿Cuánto cuesta?", "куанто куэста?", "how much is it?", "хэд вэ?"), w("tengo … años", "тэнго … аньос", "I am … years old", "би … настай")],
    examples: [ex("¿Cuánto cuesta? — Quince euros.", "куанто куэста? — кинсэ эурос.", "Хэд вэ? — Арван таван евро."), ex("Tengo veinte años.", "тэнго бэйнтэ аньос.", "Би хорин настай.")],
    quiz: quiz([
      q("ne1", bi("treinta y dos is…", "treinta y dos бол…"), [bi("32", "32"), bi("23", "23"), bi("302", "302")], 0),
      q("ne2", bi("“I'm 30 years old.”", "«Би 30 настай.»"), [bi("Tengo treinta años.", "Tengo treinta años."), bi("Soy treinta años.", "Soy treinta años."), bi("Estoy treinta.", "Estoy treinta.")], 0),
    ]),
  },
);

const timeEs: Lesson = lesson(
  "time-and-days-in-spanish",
  bi("Time, days and months", "Цаг, гараг, сар"),
  bi("¿Qué hora es?, y media, and the week.", "¿Qué hora es?, y media, долоо хоног."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "What time is it? — ¿Qué hora es? Answer: Es la una (1:00), Son las tres (3:00), Son las tres y diez (3:10), Son las tres y media (3:30 — here half really is after!), Son las cuatro menos cuarto (3:45).\n\nDays (small letters): lunes, martes, miércoles, jueves, viernes, sábado, domingo. Months: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.\n\nIn Spain the day runs late: lunch around 2 pm and dinner at 9 or 10 pm!",
          "Хэдэн цаг болж байна? — ¿Qué hora es? Хариу: Es la una (1:00), Son las tres (3:00), Son las tres y diez (3:10), Son las tres y media (3:30 — энд хагас нь үнэхээр дараа!), Son las cuatro menos cuarto (3:45).\n\nГарагууд (жижиг үсгээр): lunes (Даваа), martes (Мягмар), miércoles (Лхагва), jueves (Пүрэв), viernes (Баасан), sábado (Бямба), domingo (Ням). Сарууд: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.\n\nИспанид өдөр оройтдог: өдрийн хоол 14 цаг орчим, оройн хоол 21–22 цагт!",
        ),
      ),
    ],
    vocabulary: [w("¿Qué hora es?", "кэ ора эс?", "what time is it?", "хэдэн цаг болж байна?"), w("y media", "и мэдиа", "half past", "… хагас"), w("hoy", "ой", "today", "өнөөдөр"), w("mañana", "маньяна", "tomorrow", "маргааш"), w("lunes", "лунэс", "Monday", "Даваа"), w("fin de semana", "фин дэ сэмана", "weekend", "амралтын өдөр")],
    examples: [ex("Son las dos y media.", "сон лас дос и мэдиа.", "Хоёр цаг хагас болж байна."), ex("Hoy es viernes.", "ой эс биэрнэс.", "Өнөөдөр Баасан гараг.")],
    quiz: quiz([
      q("te1", bi("Son las cinco y media is…", "Son las cinco y media бол…"), [bi("5:30", "5:30"), bi("4:30", "4:30"), bi("5:15", "5:15")], 0),
      q("te2", bi("domingo is…", "domingo бол…"), [bi("Sunday", "Ням"), bi("Monday", "Даваа"), bi("Saturday", "Бямба")], 0),
    ]),
  },
);

const grammarEs: Lesson = lesson(
  "gender-ser-estar-and-verbs",
  bi("Gender, ser, estar and verbs", "Хүйс, ser, estar ба үйл үг"),
  bi("El and la, two ways to say “to be”, and hablo, hablas, habla.", "El ба la, «байх» гэх хоёр арга, hablo, hablas, habla."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Masculine and feminine", "Эр ба эм хүйс"),
        bi(
          "Spanish nouns are masculine or feminine. Most ending in -o are masculine (el libro, the book) and most ending in -a feminine (la casa, the house). “A” is un / una: un libro, una casa. Plural: los libros, las casas. Adjectives agree: un coche blanco, una casa blanca.",
          "Испани нэр үг эр эсвэл эм хүйстэй. -o-гоор төгссөн ихэнх нь эр (el libro, ном), -a-гаар төгссөн ихэнх нь эм (la casa, байшин). «Нэг» гэх нь un / una: un libro, una casa. Олон тоо: los libros, las casas. Тэмдэг нэр зохицно: un coche blanco (цагаан машин), una casa blanca (цагаан байшин).",
        ),
      ),
      text(
        bi("Ser and estar", "Ser ба estar"),
        bi(
          "Spanish has two verbs “to be”. Ser is for who or what something is, permanently: soy mongol, es médica, es de Madrid. Estar is for where something is and how you feel now: estoy en Madrid, estoy cansado (I'm tired), ¿cómo estás?\n\nser: soy, eres, es, somos, son. estar: estoy, estás, está, estamos, están.",
          "Испани хэлэнд «байх» гэх хоёр үйл үг бий. Ser нь хэн, юу болохыг, байнгын шинжийг: soy mongol (би монгол), es médica (тэр эмч), es de Madrid (тэр Мадридаас). Estar нь хаана байгаа, одоо ямар байгааг: estoy en Madrid (би Мадридад байна), estoy cansado (би ядарсан), ¿cómo estás? (сайн уу?).\n\nser: soy, eres, es, somos, son. estar: estoy, estás, está, estamos, están.",
        ),
      ),
      text(
        bi("Verbs change with the person", "Үйл үг хүнээсээ хамаарч хувирна"),
        bi(
          "Hablar (to speak): hablo, hablas, habla, hablamos, habláis, hablan. Because the ending shows the person, “I” and “you” are often left out: Hablo mongol (I speak Mongolian), ¿Hablas inglés? (do you speak English?).",
          "Hablar (ярих): hablo, hablas, habla, hablamos, habláis, hablan. Төгсгөл нь хүнийг заадаг тул «би», «чи»-г ихэвчлэн хэлдэггүй: Hablo mongol (би монголоор ярьдаг), ¿Hablas inglés? (чи англиар ярьдаг уу?).",
        ),
      ),
    ],
    vocabulary: [w("el libro", "эль либро", "the book", "ном"), w("la casa", "ла каса", "the house", "байшин"), w("ser", "сэр", "to be (identity)", "байх (мөн чанар)"), w("estar", "эстар", "to be (place, state)", "байх (байршил, байдал)"), w("hablar", "аблар", "to speak", "ярих"), w("cansado / cansada", "кансадо / кансада", "tired (m / f)", "ядарсан (эр / эм)")],
    examples: [ex("Soy de Mongolia, pero ahora estoy en Madrid.", "сой дэ монголиа, пэро аора эстой эн мадрид.", "Би Монголоос гаралтай, гэхдээ одоо Мадридад байна."), ex("¿Hablas español? — Un poco.", "аблас эспаньол? — ун поко.", "Чи испаниар ярьдаг уу? — Бага зэрэг.")],
    quiz: quiz([
      q("ge1", bi("“I'm in Madrid” uses…", "«Би Мадридад байна» гэхэд… хэрэглэнэ"), [bi("estar: estoy", "estar: estoy"), bi("ser: soy", "ser: soy")], 0),
      q("ge2", bi("Which is feminine?", "Аль нь эм хүйс вэ?"), [bi("la casa", "la casa"), bi("el libro", "el libro")], 0),
      q("ge3", bi("Nosotros ___ (hablar) mongol.", "Nosotros ___ (hablar) mongol."), [bi("hablamos", "hablamos"), bi("hablo", "hablo"), bi("hablan", "hablan")], 0),
    ]),
  },
);

const familyEs: Lesson = lesson(
  "family-in-spanish",
  bi("Family and “I have”", "Гэр бүл ба «надад бий»"),
  bi("Madre, padre, hermano, hermana and tengo.", "Madre, padre, hermano, hermana, tengo."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Family: la madre / mamá, el padre / papá, el hermano (brother), la hermana (sister), el abuelo / la abuela (grandfather / grandmother), el hijo / la hija (son / daughter). Los padres means parents; los hermanos brothers and sisters. Older is mayor, younger menor: mi hermano mayor.\n\nHave: tengo, tienes, tiene, tenemos, tienen. Tengo dos hermanos y una hermana. My is mi (plural mis): mi madre, mis padres.\n\nSpanish speakers have two surnames: the father's first, then the mother's (García López).",
          "Гэр бүл: la madre / mamá (ээж), el padre / papá (аав), el hermano (ах, эрэгтэй дүү), la hermana (эгч, эмэгтэй дүү), el abuelo / la abuela (өвөө / эмээ), el hijo / la hija (хүү / охин). Los padres нь эцэг эх; los hermanos нь ах эгч дүүс. Ах эгч нь mayor, дүү нь menor: mi hermano mayor (миний ах).\n\nБайх: tengo, tienes, tiene, tenemos, tienen. Tengo dos hermanos y una hermana (надад хоёр ах дүү, нэг эгч дүү бий). Миний нь mi (олон тоонд mis): mi madre, mis padres.\n\nИспани хэлтэн хоёр овогтой: эхлээд эцгийнх, дараа нь эхийнх (García López).",
        ),
      ),
    ],
    vocabulary: [w("la madre", "ла мадрэ", "mother", "ээж"), w("el padre", "эль падрэ", "father", "аав"), w("el hermano", "эль эрмано", "brother", "ах, эрэгтэй дүү"), w("la hermana", "ла эрмана", "sister", "эгч, эмэгтэй дүү"), w("los abuelos", "лос абуэлос", "grandparents", "өвөө эмээ"), w("la familia", "ла фамилиа", "family", "гэр бүл"), w("tengo", "тэнго", "I have", "надад бий")],
    examples: [ex("Tengo una hermana mayor.", "тэнго уна эрмана майор.", "Надад эгч бий."), ex("Mis padres viven en Ulán Bator.", "мис падрэс бивэн эн улан батор.", "Миний эцэг эх Улаанбаатарт амьдардаг.")],
    quiz: quiz([
      q("fe3", bi("“My older brother”", "«Миний ах»"), [bi("mi hermano mayor", "mi hermano mayor"), bi("mi hermana menor", "mi hermana menor"), bi("mis abuelos", "mis abuelos")], 0),
      q("fe4", bi("Los padres means…", "Los padres гэдэг нь…"), [bi("parents", "эцэг эх"), bi("fathers only", "зөвхөн аавууд"), bi("brothers", "ах дүүс")], 0),
    ]),
  },
);

const foodEs: Lesson = lesson(
  "food-and-shopping-in-spanish",
  bi("Food, tapas and shopping", "Хоол, тапас, дэлгүүр"),
  bi("Quisiera…, la cuenta, and the menú del día.", "Quisiera…, la cuenta, menú del día."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "To order: Quisiera un café (I would like a coffee) or simply Un café, por favor. For more: Para mí, la paella (for me, the paella). The bill: La cuenta, por favor. Tipping is small in Spain (round up or 5–10%), more expected in Mexico and the US.\n\nAt lunch many restaurants offer a menú del día: starter, main course, dessert and a drink at a fixed price. Tapas are small dishes shared with friends. Shopping: ¿Cuánto cuesta? Es muy caro (too expensive), barato (cheap). ¿Puedo pagar con tarjeta? (can I pay by card?).",
          "Захиалахдаа: Quisiera un café (нэг кофе авмаар байна) эсвэл зүгээр Un café, por favor. Нэмж хэлэхдээ: Para mí, la paella (надад паелья). Тооцоо: La cuenta, por favor. Испанид цайны мөнгө бага (дугуйлах эсвэл 5–10%), Мексик, АНУ-д илүү хүлээгддэг.\n\nӨдрийн цагаар олон ресторан menú del día санал болгодог: тогтмол үнээр зууш, үндсэн хоол, амттан, ундаа. Тапас бол найзуудтайгаа хуваалцдаг жижиг хоол. Дэлгүүрт: ¿Cuánto cuesta? Es muy caro (хэтэрхий үнэтэй), barato (хямд). ¿Puedo pagar con tarjeta? (картаар төлж болох уу?).",
        ),
      ),
    ],
    vocabulary: [w("quisiera", "кисиэра", "I would like", "би … авмаар байна"), w("la cuenta", "ла куэнта", "the bill", "тооцоо"), w("el agua", "эль агуа", "water", "ус"), w("el pan", "эль пан", "bread", "талх"), w("la carne", "ла карнэ", "meat", "мах"), w("rico / delicioso", "рико / дэлисиосо", "tasty", "амттай"), w("caro / barato", "каро / барато", "expensive / cheap", "үнэтэй / хямд")],
    examples: [ex("Quisiera un agua, por favor.", "кисиэра ун агуа, пор фавор.", "Нэг ус авмаар байна."), ex("La cuenta, por favor.", "ла куэнта, пор фавор.", "Тооцоо өгөөч.")],
    quiz: quiz([
      q("fe5", bi("“The bill, please.”", "«Тооцоо өгөөч.»"), [bi("La cuenta, por favor.", "La cuenta, por favor."), bi("¿Qué hora es?", "¿Qué hora es?"), bi("Me llamo cuenta.", "Me llamo cuenta.")], 0),
      q("fe6", bi("The menú del día is…", "Menú del día бол…"), [bi("a fixed-price lunch with several courses", "тогтмол үнэтэй хэд хэдэн хоолтой өдрийн хоол"), bi("the breakfast menu", "өглөөний цайны цэс"), bi("a kind of cheese", "бяслагны төрөл")], 0),
    ]),
  },
);

const dailyEs: Lesson = lesson(
  "daily-life-and-weather-in-spanish",
  bi("Daily life and weather", "Өдөр тутам, цаг агаар"),
  bi("Me levanto…, hace calor, llueve.", "Me levanto…, hace calor, llueve."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Routine: Me levanto a las siete (I get up at seven), Trabajo de nueve a cinco, Como a las dos (I have lunch at two), Me acuesto a las once (I go to bed at eleven).\n\nWeather often uses hace (it makes): Hace calor (it's hot), Hace frío (it's cold), Hace sol (it's sunny), Hace viento (it's windy). Llueve (it's raining), Nieva (it's snowing). Seasons: la primavera, el verano, el otoño, el invierno. South of the equator, in Argentina and Chile, summer is in December!",
          "Өдрийн хэвшил: Me levanto a las siete (би долоон цагт босдог), Trabajo de nueve a cinco (би есөөс тав хүртэл ажилладаг), Como a las dos (би хоёр цагт өдрийн хоол иддэг), Me acuesto a las once (би арван нэгэн цагт унтдаг).\n\nЦаг агаарт ихэвчлэн hace хэрэглэнэ: Hace calor (халуун), Hace frío (хүйтэн), Hace sol (нартай), Hace viento (салхитай). Llueve (бороо орж байна), Nieva (цас орж байна). Улирал: la primavera (хавар), el verano (зун), el otoño (намар), el invierno (өвөл). Экваторын өмнөд хэсэгт, Аргентин, Чилид зун 12-р сард болдог!",
        ),
      ),
    ],
    vocabulary: [w("levantarse", "лэвантарсэ", "to get up", "босох"), w("trabajar", "трабахар", "to work", "ажиллах"), w("hace calor", "асэ калор", "it's hot", "халуун"), w("hace frío", "асэ фрио", "it's cold", "хүйтэн"), w("llueve", "юэвэ", "it's raining", "бороо орж байна"), w("el invierno", "эль инвиэрно", "winter", "өвөл")],
    examples: [ex("En Mongolia hace mucho frío en invierno.", "эн монголиа асэ мучо фрио эн инвиэрно.", "Монголд өвөл маш хүйтэн байдаг.")],
    quiz: quiz([
      q("de6", bi("Hace calor means…", "Hace calor гэдэг нь…"), [bi("it's hot", "халуун"), bi("it's cold", "хүйтэн"), bi("it's raining", "бороо орж байна")], 0),
      q("de7", bi("In Argentina, December is…", "Аргентинд 12-р сар бол…"), [bi("summer", "зун"), bi("winter", "өвөл")], 0),
    ]),
  },
);

const travelEs: Lesson = lesson(
  "directions-and-transport-in-spanish",
  bi("Directions and transport", "Зам, тээвэр"),
  bi("¿Dónde está…?, izquierda, derecha, todo recto.", "¿Dónde está…?, izquierda, derecha, todo recto."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Where is…? — ¿Dónde está…? Disculpe, ¿dónde está la estación? You'll hear: todo recto (straight on), a la izquierda (to the left), a la derecha (to the right), cerca (near), lejos (far).\n\nTransport: en metro, en autobús, en tren, en taxi. Places: la estación (station), el aeropuerto (airport), el hotel (the h is silent!), la farmacia (pharmacy). In Spain, high-speed AVE trains link the big cities.",
          "…хаана байдаг вэ? — ¿Dónde está…? Disculpe, ¿dónde está la estación? (уучлаарай, буудал хаана байдаг вэ?). Ийм хариулт сонсоно: todo recto (чигээрээ), a la izquierda (зүүн тийш), a la derecha (баруун тийш), cerca (ойрхон), lejos (хол).\n\nТээвэр: en metro, en autobús, en tren (галт тэргээр), en taxi. Газрууд: la estación (буудал), el aeropuerto (нисэх буудал), el hotel (h дуудагдахгүй!), la farmacia (эмийн сан). Испанид өндөр хурдны AVE галт тэрэг том хотуудыг холбодог.",
        ),
      ),
    ],
    vocabulary: [w("¿Dónde está…?", "дондэ эста…?", "where is…?", "…хаана байдаг вэ?"), w("a la izquierda", "а ла искиэрда", "to the left", "зүүн тийш"), w("a la derecha", "а ла дэрэча", "to the right", "баруун тийш"), w("todo recto", "тодо рэкто", "straight on", "чигээрээ"), w("la estación", "ла эстасион", "station", "буудал"), w("el aeropuerto", "эль аэропуэрто", "airport", "нисэх буудал")],
    examples: [ex("Disculpe, ¿dónde está la farmacia? — Todo recto y a la derecha.", "дискульпэ, дондэ эста ла фармасиа? — тодо рэкто и а ла дэрэча.", "Уучлаарай, эмийн сан хаана байдаг вэ? — Чигээрээ яваад баруун тийш.")],
    quiz: quiz([
      q("tre1", bi("a la izquierda means…", "a la izquierda гэдэг нь…"), [bi("to the left", "зүүн тийш"), bi("to the right", "баруун тийш"), bi("straight on", "чигээрээ")], 0),
      q("tre2", bi("el aeropuerto is…", "el aeropuerto бол…"), [bi("the airport", "нисэх буудал"), bi("the station", "буудал"), bi("the hotel", "зочид буудал")], 0),
    ]),
  },
);

const reviewEs: Lesson = lesson(
  "spanish-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. Read as written: h is silent, j = х, ñ = нь, ll = й; five clear vowels.\n2. Nouns are masculine (el, -o) or feminine (la, -a); adjectives agree.\n3. Ser for who you are, estar for where and how you are.\n4. Verb endings show the person, so “I” is often dropped: hablo.\n5. Use usted to be polite, tú with friends; questions start with ¿.",
          "1. Бичсэнээр нь унш: h дуудагдахгүй, j = х, ñ = нь, ll = й; таван тод эгшиг.\n2. Нэр үг эр (el, -o) эсвэл эм (la, -a) хүйстэй; тэмдэг нэр зохицно.\n3. Хэн болохыг ser, хаана, ямар байгааг estar.\n4. Үйл үгийн төгсгөл хүнийг заадаг тул «би»-г ихэвчлэн хэлдэггүй: hablo.\n5. Хүндэтгэлтэй хандахад usted, найздаа tú; асуулт ¿-ээр эхэлнэ.",
        ),
      ),
      note(bi("Next step: the DELE A1 exam from the Instituto Cervantes is the official certificate of beginner Spanish.", "Дараагийн алхам: Сервантес институтын DELE A1 шалгалт бол анхан шатны испани хэлний албан ёсны гэрчилгээ.")),
    ],
  },
);

const assessmentEs: Lesson = lesson(
  "spanish-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно."))],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("ea13", bi("How is “hotel” read in Spanish?", "Испаниар “hotel”-ийг хэрхэн унших вэ?"), [bi("отэль", "отэль"), bi("хотэль", "хотэль"), bi("хоутэл", "хоутэл")], 0),
        q("ea14", bi("Buenas noches is said…", "Buenas noches-ийг… хэлнэ"), [bi("late in the evening or at night", "орой оройтож эсвэл шөнө"), bi("in the morning", "өглөө"), bi("at lunch", "өдрийн хоолны үеэр")], 0),
        q("ea15", bi("“My name is Bat.”", "«Намайг Бат гэдэг.»"), [bi("Me llamo Bat.", "Me llamo Bat."), bi("Yo llamo Bat.", "Yo llamo Bat."), bi("Estoy Bat.", "Estoy Bat.")], 0),
        q("ea16", bi("The answer to Gracias is…", "Gracias-ийн хариу…"), [bi("De nada", "De nada"), bi("Por favor", "Por favor"), bi("Lo siento", "Lo siento")], 0),
        q("ea17", bi("cuarenta y ocho is…", "cuarenta y ocho бол…"), [bi("48", "48"), bi("84", "84"), bi("40", "40")], 0),
        q("ea18", bi("Son las cuatro y media is…", "Son las cuatro y media бол…"), [bi("4:30", "4:30"), bi("3:30", "3:30"), bi("4:15", "4:15")], 0),
        q("ea19", bi("Which is masculine?", "Аль нь эр хүйс вэ?"), [bi("el libro", "el libro"), bi("la casa", "la casa"), bi("la familia", "la familia")], 0),
        q("ea20", bi("“I'm tired.”", "«Би ядарсан.»"), [bi("Estoy cansado.", "Estoy cansado."), bi("Soy cansado.", "Soy cansado."), bi("Tengo cansado.", "Tengo cansado.")], 0),
        q("ea21", bi("“I'm 25.”", "«Би 25 настай.»"), [bi("Tengo veinticinco años.", "Tengo veinticinco años."), bi("Soy veinticinco años.", "Soy veinticinco años."), bi("Estoy veinticinco.", "Estoy veinticinco.")], 0),
        q("ea22", bi("“The bill, please.”", "«Тооцоо өгөөч.»"), [bi("La cuenta, por favor.", "La cuenta, por favor."), bi("El agua, por favor.", "El agua, por favor."), bi("Mucho gusto.", "Mucho gusto.")], 0),
        q("ea23", bi("Hace frío means…", "Hace frío гэдэг нь…"), [bi("it's cold", "хүйтэн"), bi("it's hot", "халуун"), bi("it's windy", "салхитай")], 0),
        q("ea24", bi("a la derecha means…", "a la derecha гэдэг нь…"), [bi("to the right", "баруун тийш"), bi("to the left", "зүүн тийш"), bi("straight on", "чигээрээ")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to Spanish", "Испани хэлэнд тавтай морил"), summary: bi("Why Spanish, and how the course works.", "Яагаад испани хэл, сургалт хэрхэн явагдах вэ."), lessons: [whySpanish] },
  { slug: "pronunciation", number: 2, title: bi("Pronunciation", "Дуудлага"), summary: bi("Read any Spanish word.", "Ямар ч испани үг унших."), lessons: [soundsEs] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [holaEs, introduceEs, graciasEs] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Numbers, prices, time and dates.", "Тоо, үнэ, цаг, огноо."), lessons: [numbersEs, timeEs] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("Gender, ser, estar and verbs.", "Хүйс, ser, estar, үйл үг."), lessons: [grammarEs] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family and “I have”.", "Гэр бүл ба «надад бий»."), lessons: [familyEs] },
  { slug: "food-and-shopping", number: 7, title: bi("Food and Shopping", "Хоол ба дэлгүүр"), summary: bi("Restaurants, tapas and prices.", "Ресторан, тапас, үнэ."), lessons: [foodEs] },
  { slug: "daily-life", number: 8, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Routine and weather.", "Хэвшил ба цаг агаар."), lessons: [dailyEs] },
  { slug: "travel", number: 9, title: bi("Travel", "Аялал"), summary: bi("Directions and transport.", "Зам ба тээвэр."), lessons: [travelEs] },
  { slug: "final-assessment", number: 10, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review and the A1 assessment.", "Давтлага ба A1 шалгалт."), lessons: [reviewEs, assessmentEs] },
];

export const spanishA1: Course = {
  slug: "spanish-for-beginners-a1",
  category: "spanish",
  subject: "es",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Spanish for Beginners — A1", "Испани хэлний анхан шат — A1"),
  subtitle: bi("Easy pronunciation, everyday phrases, and ser and estar.", "Хялбар дуудлага, өдөр тутмын хэллэг, ser ба estar."),
  description: bi(
    "A first course in Spanish for Mongolian speakers. Spanish is read as it is written and its vowels and rolled r match ours, so you'll sound good fast. Learn greetings, numbers and time, gender, ser and estar and present-tense verbs, and handle family, food, daily life and travel, finishing with an A1 assessment. Every word has a reading guide and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан испани хэлний анхан шатны сургалт. Испани хэлийг бичсэнээр нь уншдаг бөгөөд эгшиг, доргиурт r нь манайхтай таарч байгаа тул та хурдан сайхан дуудаж чадна. Мэндчилгээ, тоо, цаг, хүйс, ser ба estar, одоо цагийн үйл үгийг сурч, гэр бүл, хоол, өдөр тутам, аялалд харилцаж сураад A1 шалгалтаар төгсөнө. Үг бүр дуудлагын заавартай бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/spanish/plaza-de-espana.jpg",
  imageAlt: bi("Plaza de España in Seville", "Севильягийн Испанийн талбай"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and pronounce Spanish correctly", "Испани үгийг зөв уншиж, дуудах"),
    bi("Greet people with tú and usted, and introduce yourself", "tú, usted-ийг зөв хэрэглэн мэндэлж, өөрийгөө танилцуулах"),
    bi("Use gender, ser, estar and present-tense verbs", "Хүйс, ser, estar, одоо цагийн үйл үгийг хэрэглэх"),
    bi("Order food, shop and travel in Spain or Latin America", "Испани, Латин Америкт хоол захиалах, дэлгүүр хэсэх, аялах"),
  ],
  price: { usd: 39, mnt: 135000 },
  modules,
};
