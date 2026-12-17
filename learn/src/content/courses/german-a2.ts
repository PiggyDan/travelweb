import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { a2Course, mod } from "./a2-common";
import { germanA2Part2 } from "./german-a2-part2";
import { germanA2Part3 } from "./german-a2-part3";

/* German — A2, for Mongolian speakers. To be checked by a German teacher. */

const timeWords = lesson(
  "gestern-und-letzte-woche",
  bi("Gestern, letzte Woche, vor…", "Gestern, letzte Woche, vor…: өнгөрсөн цагийн үгс"),
  bi("The time words that go with the past.", "Өнгөрсөн цагтай хамт хэрэглэдэг үгс."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        bi("When?", "Хэзээ?"),
        bi(
          "gestern = yesterday, vorgestern = the day before yesterday, letzte Woche / letzten Monat / letztes Jahr = last week / month / year, vor + time = ago: vor zwei Tagen (two days ago). Remember: a time word at the start pushes the verb to second place: Gestern habe ich gearbeitet.",
          "gestern = өчигдөр, vorgestern = уржигдар, letzte Woche / letzten Monat / letztes Jahr = өнгөрсөн долоо хоног / сар / жил, vor + хугацаа = “… өмнө”: vor zwei Tagen (хоёр өдрийн өмнө). Санаарай: цагийн үг өгүүлбэрийн эхэнд орвол үйл үг хоёрдугаар байрандаа үлдэнэ: Gestern habe ich gearbeitet.",
        ),
      ),
    ],
    vocabulary: [
      w("gestern", "гэстэрн", "yesterday", "өчигдөр"),
      w("vorgestern", "форгэстэрн", "the day before yesterday", "уржигдар"),
      w("gestern Abend", "гэстэрн абэнт", "last night", "өчигдөр орой"),
      w("letzte Woche", "лэцтэ вохэ", "last week", "өнгөрсөн долоо хоног"),
      w("letztes Jahr", "лэцтэс яр", "last year", "өнгөрсөн жил"),
      w("vor zwei Tagen", "фор цвай тааген", "two days ago", "хоёр өдрийн өмнө"),
    ],
    examples: [
      ex("Gestern war ich zu Hause.", "гэстэрн вар их цу хаузэ", "Өчигдөр би гэртээ байсан."),
      ex("Letzte Woche war ich in Berlin.", "лэцтэ вохэ вар их ин бэрлин", "Өнгөрсөн долоо хоногт би Берлинд байсан."),
      ex("Vor zwei Tagen war es kalt.", "фор цвай тааген вар эс кальт", "Хоёр өдрийн өмнө хүйтэн байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Өчигдөр” in German is…", "“Өчигдөр” германаар…"), [bi("gestern", "gestern"), bi("morgen", "morgen"), bi("heute", "heute")], 0),
      q("q2", bi("“Хоёр өдрийн өмнө” is…", "“Хоёр өдрийн өмнө” нь…"), [bi("in zwei Tagen", "in zwei Tagen"), bi("vor zwei Tagen", "vor zwei Tagen"), bi("zwei Tage letzte", "zwei Tage letzte")], 1),
      q("q3", bi("Gestern ___ ich zu Hause.", "Gestern ___ ich zu Hause."), [bi("bin", "bin"), bi("ist", "ist"), bi("war", "war")], 2),
    ]),
  },
);

const warHatte = lesson(
  "war-und-hatte",
  bi("War and hatte", "War ба hatte"),
  bi("The past of sein (to be) and haben (to have).", "sein (байх), haben (байх, эзэмших)-ий өнгөрсөн цаг."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Two verbs in the simple past", "Энгийн өнгөрсөн цагийн хоёр үйл үг"),
        bi(
          "In speech, Germans use the simple past (Präteritum) mostly for sein and haben:\n\nsein: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren\nhaben: ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten",
          "Ярианд германчууд энгийн өнгөрсөн цагийг (Präteritum) голдуу sein, haben үйл үгэнд хэрэглэдэг:\n\nsein: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren\nhaben: ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten",
        ),
      ),
    ],
    vocabulary: [
      w("ich war", "их вар", "I was", "би … байсан"),
      w("wir waren", "вир варэн", "we were", "бид … байсан"),
      w("ich hatte", "их хаттэ", "I had", "надад … байсан"),
      w("keine Zeit", "кайнэ цайт", "no time", "завгүй, цаг байхгүй"),
      w("müde", "мюүдэ", "tired", "ядарсан"),
      w("krank", "кранк", "ill", "өвчтэй"),
    ],
    examples: [
      ex("Ich war gestern müde.", "их вар гэстэрн мюүдэ", "Би өчигдөр ядарсан байсан."),
      ex("Wir hatten keine Zeit.", "вир хаттэн кайнэ цайт", "Бидэнд цаг байгаагүй."),
      ex("Warst du krank?", "варст ду кранк?", "Чи өвчтэй байсан уу?"),
    ],
    quiz: quiz([
      q("q1", bi("wir ___ (sein)", "wir ___ (sein)"), [bi("waren", "waren"), bi("war", "war"), bi("wart", "wart")], 0),
      q("q2", bi("ich ___ (haben)", "ich ___ (haben)"), [bi("hattest", "hattest"), bi("hatte", "hatte"), bi("hatten", "hatten")], 1),
      q("q3", bi("“Чи өвчтэй байсан уу?” is…", "“Чи өвчтэй байсан уу?” нь…"), [bi("Du bist krank?", "Du bist krank?"), bi("Hast du krank?", "Hast du krank?"), bi("Warst du krank?", "Warst du krank?")], 2),
    ]),
  },
);

const perfektHaben = lesson(
  "das-perfekt-mit-haben",
  bi("The Perfekt with haben", "haben-тэй Perfekt цаг"),
  bi("The everyday spoken past: ich habe gearbeitet.", "Ярианы өнгөрсөн цаг: ich habe gearbeitet."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("haben + Partizip II at the end", "haben + Partizip II өгүүлбэрийн төгсгөлд"),
        bi(
          "To talk about the past, Germans mostly say haben (in second place) + the past participle at the END: Ich habe Fußball gespielt (I played football).\n\nRegular verbs: ge- + stem + -t: spielen → gespielt, machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet.\nCommon irregular ones end in -en: essen → gegessen, trinken → getrunken, sehen → gesehen, lesen → gelesen.",
          "Өнгөрсөн цагийг германчууд ихэвчлэн haben (хоёрдугаар байранд) + Partizip II (өгүүлбэрийн ТӨГСГӨЛД) гэж хэлдэг: Ich habe Fußball gespielt (Би хөл бөмбөг тоглосон).\n\nДүрмийн үйл үг: ge- + язгуур + -t: spielen → gespielt, machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet.\nТүгээмэл дүрмийн бус үйл үг -en-ээр төгсөнө: essen → gegessen, trinken → getrunken, sehen → gesehen, lesen → gelesen.",
        ),
      ),
      note(bi("Verbs ending in -ieren have no ge-: studieren → studiert, telefonieren → telefoniert.", "-ieren-ээр төгссөн үйл үгэнд ge- залгахгүй: studieren → studiert.")),
    ],
    vocabulary: [
      w("gespielt", "гэшпийлт", "played", "тоглосон"),
      w("gemacht", "гэмахт", "done, made", "хийсэн"),
      w("gekauft", "гэкауфт", "bought", "худалдаж авсан"),
      w("gearbeitet", "гэарбайтэт", "worked", "ажилласан"),
      w("gegessen", "гэгэсэн", "eaten", "идсэн"),
      w("gesehen", "гэзээн", "seen", "харсан, үзсэн"),
      w("gelesen", "гэлээзэн", "read", "уншсан"),
    ],
    examples: [
      ex("Ich habe ein Buch gelesen.", "их хаабэ айн бух гэлээзэн", "Би ном уншсан."),
      ex("Was hast du gestern gemacht?", "вас хаст ду гэстэрн гэмахт?", "Чи өчигдөр юу хийсэн бэ?"),
      ex("Wir haben Pizza gegessen.", "вир хаабэн пицца гэгэсэн", "Бид пицца идсэн."),
      ex("Sie hat einen Film gesehen.", "зи хат айнэн фильм гэзээн", "Тэр кино үзсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Partizip II of “kaufen”?", "“Kaufen”-ий Partizip II?"), [bi("gekauft", "gekauft"), bi("gekaufen", "gekaufen"), bi("kaufte", "kaufte")], 0),
      q("q2", bi("Where does the participle go?", "Partizip II хаана ордог вэ?"), [bi("Second place", "Хоёрдугаар байранд"), bi("At the end", "Төгсгөлд"), bi("At the start", "Эхэнд")], 1),
      q("q3", bi("Partizip II of “studieren”?", "“Studieren”-ий Partizip II?"), [bi("gestudiert", "gestudiert"), bi("gestudieren", "gestudieren"), bi("studiert", "studiert")], 2),
    ]),
  },
);

const perfektSein = lesson(
  "das-perfekt-mit-sein",
  bi("The Perfekt with sein", "sein-тэй Perfekt цаг"),
  bi("Verbs of movement and change: ich bin gefahren.", "Хөдөлгөөн, өөрчлөлтийн үйл үг: ich bin gefahren."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("When to use sein", "sein-ийг хэзээ хэрэглэх вэ"),
        bi(
          "Verbs of movement from A to B, and of change, use sein instead of haben: gehen → ich bin gegangen, fahren → ich bin gefahren, fliegen → ich bin geflogen, kommen → ich bin gekommen, aufstehen → ich bin aufgestanden. Also sein and bleiben: ich bin gewesen, ich bin geblieben.",
          "А-аас Б руу хөдлөх, өөрчлөгдөх утгатай үйл үг haben биш sein-тэй: gehen → ich bin gegangen (явсан), fahren → ich bin gefahren (машинаар явсан), fliegen → ich bin geflogen (ниссэн), kommen → ich bin gekommen (ирсэн), aufstehen → ich bin aufgestanden (боссон). Мөн sein, bleiben: ich bin gewesen, ich bin geblieben.",
        ),
      ),
    ],
    vocabulary: [
      w("gegangen", "гэгаңэн", "gone (on foot)", "явсан (явганаар)"),
      w("gefahren", "гэфаарэн", "gone (by vehicle)", "унаагаар явсан"),
      w("geflogen", "гэфлоогэн", "flown", "ниссэн"),
      w("gekommen", "гэкоммэн", "come", "ирсэн"),
      w("aufgestanden", "ауфгэштандэн", "got up", "боссон"),
      w("geblieben", "гэблийбэн", "stayed", "үлдсэн"),
    ],
    examples: [
      ex("Ich bin nach München gefahren.", "их бин нах мюнхэн гэфаарэн", "Би Мюнхен рүү явсан."),
      ex("Wir sind nach Ulaanbaatar geflogen.", "вир зинт нах улаанбаатар гэфлоогэн", "Бид Улаанбаатар руу ниссэн."),
      ex("Er ist zu Hause geblieben.", "эр ист цу хаузэ гэблийбэн", "Тэр гэртээ үлдсэн."),
      ex("Wann bist du aufgestanden?", "ван бист ду ауфгэштандэн?", "Чи хэзээ боссон бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich ___ nach Berlin gefahren.", "Ich ___ nach Berlin gefahren."), [bi("bin", "bin"), bi("habe", "habe"), bi("war", "war")], 0),
      q("q2", bi("Which verb takes haben?", "Аль үйл үг haben-тэй вэ?"), [bi("fliegen", "fliegen"), bi("essen", "essen"), bi("kommen", "kommen")], 1),
      q("q3", bi("Perfekt of “bleiben”: Er ist zu Hause…", "“Bleiben”-ий Perfekt: Er ist zu Hause…"), [bi("gebleibt", "gebleibt"), bi("bleibte", "bleibte"), bi("geblieben", "geblieben")], 2),
    ]),
  },
);

const weekend = lesson(
  "gespraech-mein-wochenende",
  bi("Conversation: my weekend", "Яриа: миний амралтын өдөр"),
  bi("Ask and tell what you did at the weekend.", "Амралтын өдрөөр юу хийснээ асууж, ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lena: Hallo Bat! Wie war dein Wochenende?\nBat: Super, danke! Ich bin mit Freunden nach Potsdam gefahren.\nLena: Toll! Was habt ihr gemacht?\nBat: Wir haben das Schloss besichtigt und im Park gegessen. Und du?\nLena: Ich bin zu Hause geblieben. Ich habe gelesen und abends einen Film gesehen.\nBat: Auch schön!",
          "Lena: Hallo Bat! Wie war dein Wochenende? (Амралтын өдөр чинь ямар байв?)\nBat: Super, danke! Ich bin mit Freunden nach Potsdam gefahren. (Найзуудтайгаа Потсдам руу явсан.)\nLena: Toll! Was habt ihr gemacht? (Гоё! Та нар юу хийсэн бэ?)\nBat: Wir haben das Schloss besichtigt und im Park gegessen. Und du? (Ордон үзэж, цэцэрлэгт хоол идсэн. Чи?)\nLena: Ich bin zu Hause geblieben. Ich habe gelesen und abends einen Film gesehen. (Гэртээ байсан. Ном уншаад орой кино үзсэн.)\nBat: Auch schön! (Бас гоё!)",
        ),
      ),
    ],
    vocabulary: [
      w("Wie war dein Wochenende?", "ви вар дайн вохэнэндэ?", "How was your weekend?", "Амралтын өдөр чинь ямар байв?"),
      w("mit Freunden", "мит фройндэн", "with friends", "найзуудтайгаа"),
      w("besichtigt", "бэзихтихт", "visited (sights)", "үзэж сонирхсон"),
      w("abends", "абэнтс", "in the evening", "орой"),
      w("toll", "толь", "great", "гоё, гайхалтай"),
      w("Und du?", "унт ду?", "And you?", "Чи яасан бэ?"),
    ],
    examples: [
      ex("Wie war dein Wochenende?", "ви вар дайн вохэнэндэ?", "Амралтын өдөр чинь ямар байв?"),
      ex("Ich bin mit Freunden nach Potsdam gefahren.", "их бин мит фройндэн нах потсдам гэфаарэн", "Би найзуудтайгаа Потсдам руу явсан."),
      ex("Was habt ihr gemacht?", "вас хабт ир гэмахт?", "Та нар юу хийсэн бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Where did Bat go?", "Бат хаашаа явсан бэ?"), [bi("Potsdam", "Потсдам"), bi("Munich", "Мюнхен"), bi("Nowhere", "Хаашаа ч")], 0),
      q("q2", bi("What did Lena do?", "Лена юу хийсэн бэ?"), [bi("Visited a palace", "Ордон үзсэн"), bi("Stayed home, read, watched a film", "Гэртээ байж, ном уншиж, кино үзсэн"), bi("Went to the park", "Цэцэрлэгт явсан")], 1),
      q("q3", bi("Why “ich bin gefahren”, not “habe”?", "Яагаад “habe” биш “bin gefahren” вэ?"), [bi("It's polite", "Эелдэг учраас"), bi("It's a question", "Асуулт учраас"), bi("fahren is movement", "fahren хөдөлгөөн заадаг")], 2),
    ]),
  },
);

export const germanA2 = a2Course({
  slug: "german-elementary-a2",
  // Owner's price (2026-12-08): $25 per language level; all German levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "german",
  subject: "de",
  language: bi("German", "Герман"),
  subtitle: bi("The Perfekt, plans and everyday situations in German-speaking countries.", "Perfekt цаг, төлөвлөгөө, герман хэлт орнуудын өдөр тутмын нөхцөл."),
  image: "/images/german/neuschwanstein.jpg",
  imageAlt: bi("Neuschwanstein Castle", "Нойшванштайн шилтгээн"),
  firstModule: mod(1, "die-vergangenheit", bi("The past", "Өнгөрсөн цаг"), bi("Time words, war / hatte, the Perfekt with haben and sein.", "Цагийн үгс, war/hatte, haben ба sein-тэй Perfekt."), [timeWords, warHatte, perfektHaben, perfektSein, weekend]),
  rest: [...germanA2Part2, ...germanA2Part3],
});
