import type { Course, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Russian for Beginners — A1. Written for Mongolian speakers, who already read Cyrillic.
 * DRAFT CONTENT, not yet reviewed by a qualified Russian teacher. The reading column repeats the word
 * with its stressed vowel marked (á), the one thing Cyrillic spelling doesn't show.
 */

const whyRussian: Lesson = lesson(
  "why-learn-russian",
  bi("Why learn Russian?", "Яагаад орос хэл сурах вэ?"),
  bi("Our northern neighbour, and the head start Cyrillic gives you.", "Хойд хөрш, кирилл үсгийн давуу тал."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "About 255 million people speak Russian: in Russia, Belarus, Kazakhstan, Kyrgyzstan and across the former Soviet countries. For most of the 20th century it was Mongolia's main foreign language, and many Mongolians still study, work and do business in Russia.\n\nYou already have a big head start: Mongolian uses the Cyrillic alphabet, which came from Russian in the 1940s. You can read Russian words on day one, and you already know hundreds of them: машина, автобус, магазин, больница, телевизор, школа.",
          "Орос, Беларусь, Казахстан, Киргиз болон хуучин Зөвлөлтийн орнуудад 255 орчим сая хүн оросоор ярьдаг. XX зууны ихэнх хугацаанд энэ нь Монголын гол гадаад хэл байсан бөгөөд олон монголчууд одоо ч Орост суралцаж, ажиллаж, бизнес эрхэлдэг.\n\nТа аль хэдийн том давуу талтай: монгол хэл 1940-өөд онд орос хэлнээс авсан кирилл үсгийг хэрэглэдэг. Та эхний өдрөөсөө орос үг уншиж чадах бөгөөд хэдэн зуун үгийг нь аль хэдийн мэднэ: машина, автобус, магазин, больница, телевизор, школа.",
        ),
      ),
      note(bi("The reading column shows each word with its stressed vowel marked: маши́на. Stress is the key to sounding Russian.", "Дуудлагын баганад үг бүрийн өргөлттэй эгшгийг тэмдэглэсэн: маши́на. Өргөлт бол оросоор зөв ярих түлхүүр.")),
    ],
    vocabulary: [w("русский язык", "ру́сский язы́к", "the Russian language", "орос хэл"), w("Россия", "Росси́я", "Russia", "Орос улс"), w("Монголия", "Монго́лия", "Mongolia", "Монгол Улс"), w("машина", "маши́на", "car", "машин")],
    quiz: quiz([
      q("wr1", bi("Why is Russian easier to start for Mongolians?", "Монголчуудад орос хэл эхлэхэд яагаад хялбар вэ?"), [bi("We already read Cyrillic", "Бид кирилл үсэг уншдаг"), bi("Russian has no grammar", "Орос хэлэнд дүрэм байхгүй"), bi("The words are the same as Mongolian", "Үгс нь монгол хэлтэй адилхан")], 0),
      q("wr2", bi("What does the reading column show?", "Дуудлагын багана юуг харуулдаг вэ?"), [bi("The stressed vowel", "Өргөлттэй эгшгийг"), bi("A translation", "Орчуулгыг"), bi("Latin letters", "Латин үсгийг")], 0),
    ]),
  },
);

const alphabetRu: Lesson = lesson(
  "russian-letters-and-stress",
  bi("Letters and stress", "Үсэг ба өргөлт"),
  bi("33 letters, the ones Mongolian uses differently, and why о can sound like а.", "33 үсэг, монголоос өөрөөр хэрэглэдэг үсгүүд, о яагаад а шиг сонсогддог вэ."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        bi("Two letters fewer", "Хоёр үсгээр цөөн"),
        bi(
          "The Russian alphabet has 33 letters; Mongolian has the same 33 plus Ө and Ү. Most letters sound the same, but a few deserve attention:\n\nЩ is a long soft ш: щи, борщ.\nЫ is like Mongolian ы, but appears in many more places: вы, мы, сыр.\nЬ (soft sign) softens the consonant before it: мать, день.\nЪ (hard sign) separates sounds: объявление.\nВ is a real в with the teeth on the lip (not like Mongolian в between vowels).\nЕ at the start of a word sounds “йэ”: ещё, есть.",
          "Орос цагаан толгой 33 үсэгтэй; монгол цагаан толгойд мөн тэр 33 дээр Ө, Ү нэмэгдэнэ. Ихэнх үсэг адилхан дуудагдах ч хэд хэдэн үсэгт анхаарах хэрэгтэй:\n\nЩ нь урт зөөлөн ш: щи, борщ.\nЫ монгол ы шиг ч илүү олон байрлалд гарна: вы, мы, сыр.\nЬ (зөөлний тэмдэг) өмнөх гийгүүлэгчийг зөөлрүүлнэ: мать, день.\nЪ (хатуугийн тэмдэг) авиаг тусгаарлана: объявление.\nВ нь дээд шүд доод уруулд хүрсэн жинхэнэ в (монгол хэлний эгшгийн хоорондох в шиг биш).\nЕ үгийн эхэнд «йэ» гэж дуудагдана: ещё, есть.",
        ),
      ),
      text(
        bi("Stress and the о that sounds like а", "Өргөлт ба а шиг сонсогдох о"),
        bi(
          "Each Russian word has one stressed syllable, and it can be anywhere. Only the stressed vowel is said fully. An unstressed О sounds like А: молоко́ is said “малако́”, хорошо́ “харашо́”, Москва́ “Масква́”. An unstressed Е or Я sounds close to И: сестра́ “систра́”.\n\nStress is not written in normal Russian texts, so always learn it with the word. In this course it is marked: молоко́.",
          "Орос үг бүр нэг өргөлттэй үетэй бөгөөд хаана ч байж болно. Зөвхөн өргөлттэй эгшиг бүрэн дуудагдана. Өргөлтгүй О нь А шиг сонсогдоно: молоко́ гэдгийг «малако́», хорошо́ гэдгийг «харашо́», Москва́ гэдгийг «Масква́» гэж хэлнэ. Өргөлтгүй Е, Я нь И-д ойр сонсогдоно: сестра́ «систра́».\n\nЭнгийн орос бичвэрт өргөлтийг тэмдэглэдэггүй тул үг бүрийг өргөлттэй нь хамт сураарай. Энэ сургалтад тэмдэглэсэн байгаа: молоко́.",
        ),
      ),
    ],
    vocabulary: [w("молоко", "молоко́ (малако́)", "milk", "сүү"), w("хорошо", "хорошо́ (харашо́)", "good, well", "сайн"), w("Москва", "Москва́ (Масква́)", "Moscow", "Москва"), w("борщ", "борщ", "borscht", "борш"), w("день", "день", "day", "өдөр"), w("мы", "мы", "we", "бид")],
    quiz: quiz([
      q("ar1", bi("How many letters are in the Russian alphabet?", "Орос цагаан толгой хэдэн үсэгтэй вэ?"), [bi("33", "33"), bi("35", "35"), bi("26", "26")], 0),
      q("ar2", bi("How is молоко́ pronounced?", "молоко́ гэдгийг хэрхэн дуудах вэ?"), [bi("малако́", "малако́"), bi("молоко", "молоко"), bi("мулуку", "мулуку")], 0),
      q("ar3", bi("Which letters does Russian NOT have?", "Орос хэлэнд аль үсэг байдаггүй вэ?"), [bi("Ө and Ү", "Ө ба Ү"), bi("Щ and Ъ", "Щ ба Ъ"), bi("Ы and Э", "Ы ба Э")], 0),
    ]),
  },
);

const helloRu: Lesson = lesson(
  "hello-and-goodbye-in-russian",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("Здравствуйте, привет, ты and вы.", "Здравствуйте, привет, ты ба вы."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Russian has polite and friendly forms, like Mongolian та and чи. Вы (polite or plural you) goes with Здравствуйте (hello) and До свидания (goodbye). Ты (friendly you) goes with Привет (hi) and Пока (bye).\n\nUse вы with strangers, older people, teachers and at work, until someone suggests ты. Time-of-day greetings work for everyone: Доброе утро (good morning), Добрый день (good afternoon), Добрый вечер (good evening).\n\nHow are you? — Как дела? (friendly) or Как у вас дела? (polite). Answer: Хорошо, спасибо (fine, thanks) or Нормально (okay).",
          "Монгол хэлний та, чи-тэй адил орос хэлэнд хүндэтгэлийн болон дотно хэлбэр бий. Вы (хүндэтгэлийн буюу олон тооны та) нь Здравствуйте (сайн байна уу), До свидания (баяртай)-тай хамт хэрэглэгдэнэ. Ты (дотно чи) нь Привет (сайн уу), Пока (баяртай)-тай хамт.\n\nТанихгүй хүн, ахмад хүн, багш, ажил дээр хэн нэгэн «ты» гэж ярихыг санал болгох хүртэл вы хэрэглээрэй. Өдрийн цагийн мэндчилгээг хэнд ч хэлж болно: Доброе утро (өглөөний мэнд), Добрый день (өдрийн мэнд), Добрый вечер (оройн мэнд).\n\nСайн уу? — Как дела? (дотно) эсвэл Как у вас дела? (хүндэтгэлтэй). Хариу: Хорошо, спасибо (сайн, баярлалаа) эсвэл Нормально (зүгээр).",
        ),
      ),
      note(bi("In Здравствуйте the first в is silent: say “здра́ствуйте”.", "Здравствуйте үгийн эхний в дуудагдахгүй: «здра́ствуйте» гэж хэлнэ.")),
    ],
    vocabulary: [w("здравствуйте", "здра́вствуйте", "hello (polite)", "сайн байна уу"), w("привет", "приве́т", "hi", "сайн уу"), w("до свидания", "до свида́ния", "goodbye", "баяртай"), w("пока", "пока́", "bye", "баяртай (дотно)"), w("доброе утро", "до́брое у́тро", "good morning", "өглөөний мэнд"), w("как дела", "как дела́", "how are you?", "сайн уу? юу байна?")],
    examples: [ex("Здравствуйте! Как у вас дела?", "Здра́вствуйте! Как у вас дела́?", "Сайн байна уу! Сайн уу?"), ex("Привет! Как дела? — Хорошо!", "Приве́т! Как дела́? — Хорошо́!", "Сайн уу! Юу байна? — Сайн!")],
    quiz: quiz([
      q("hr1", bi("You greet your teacher. You say…", "Багштайгаа мэндлэхдээ…"), [bi("Здравствуйте", "Здравствуйте"), bi("Привет", "Привет"), bi("Пока", "Пока")], 0),
      q("hr2", bi("Вы is like Mongolian…", "Вы нь монгол хэлний… шиг"), [bi("та", "та"), bi("чи", "чи"), bi("би", "би")], 0),
    ]),
  },
);

const introduceRu: Lesson = lesson(
  "introducing-yourself-in-russian",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("Меня зовут…, я из Монголии, and no word for “am”.", "Меня зовут…, я из Монголии, «байна» гэх үггүй."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "My name is: Меня зовут Бат (literally “me they call Bat”). Ask: Как вас зовут? (polite) / Как тебя зовут? (friendly).\n\nGood news: like Mongolian, Russian has no “am/is” in the present: Я студент (I [am a] student), Я монгол (I'm Mongolian; a woman says Я монголка). Where from: Я из Монголии (I'm from Mongolia), Я из Улан-Батора.\n\nNice to meet you: Очень приятно.",
          "Намайг… гэдэг: Меня зовут Бат (шууд утга нь «намайг Бат гэж дууддаг»). Асуухдаа: Как вас зовут? (хүндэтгэлтэй) / Как тебя зовут? (дотно).\n\nСайн мэдээ: монгол хэлтэй адил орос хэлэнд одоо цагт «байна» гэх үйл үг хэрэглэдэггүй: Я студент (би оюутан), Я монгол (би монгол; эмэгтэй хүн Я монголка гэнэ). Хаанаас: Я из Монголии (би Монголоос), Я из Улан-Батора.\n\nТанилцсандаа баяртай байна: Очень приятно.",
        ),
      ),
    ],
    vocabulary: [w("меня зовут", "меня́ зову́т", "my name is", "намайг … гэдэг"), w("я", "я", "I", "би"), w("студент / студентка", "студе́нт / студе́нтка", "student (m / f)", "оюутан (эр / эм)"), w("врач", "врач", "doctor", "эмч"), w("из Монголии", "из Монго́лии", "from Mongolia", "Монголоос"), w("очень приятно", "о́чень прия́тно", "nice to meet you", "танилцсандаа баяртай байна")],
    examples: [ex("Меня зовут Ану. Я из Монголии.", "Меня́ зову́т Ану́. Я из Монго́лии.", "Намайг Ану гэдэг. Би Монголоос ирсэн."), ex("Как вас зовут? — Иван. Очень приятно!", "Как вас зову́т? — Ива́н. О́чень прия́тно!", "Таныг хэн гэдэг вэ? — Иван. Танилцсандаа баяртай байна!")],
    quiz: quiz([
      q("ir1", bi("“I'm a student” in Russian:", "Оросоор «Би оюутан»:"), [bi("Я студент.", "Я студент."), bi("Я есть студент.", "Я есть студент."), bi("Студент меня.", "Студент меня.")], 0),
      q("ir2", bi("How do you ask a stranger's name?", "Танихгүй хүний нэрийг яаж асуух вэ?"), [bi("Как вас зовут?", "Как вас зовут?"), bi("Как дела?", "Как дела?"), bi("Где вы?", "Где вы?")], 0),
    ]),
  },
);

const thanksRu: Lesson = lesson(
  "please-thank-you-and-sorry-in-russian",
  bi("Please, thank you and sorry", "Гуйя, баярлалаа, уучлаарай"),
  bi("Спасибо, пожалуйста, извините, да and нет.", "Спасибо, пожалуйста, извините, да, нет."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Спасибо is thank you; Большое спасибо, thank you very much. Пожалуйста has two jobs: “please” in a request and “you're welcome” after thanks.\n\nИзвините means sorry and excuse me: Извините, где метро? (excuse me, where is the metro?). Yes is да, no is нет. Не before a verb makes it negative: я не знаю (I don't know).",
          "Спасибо бол баярлалаа; Большое спасибо, маш их баярлалаа. Пожалуйста хоёр үүрэгтэй: хүсэлтэд «гуйя», талархлын хариуд «зүгээр ээ».\n\nИзвините нь уучлаарай, мөн анхаарал татахад: Извините, где метро? (уучлаарай, метро хаана байдаг вэ?). Тийм нь да, үгүй нь нет. Үйл үгийн өмнө не тавибал үгүйсгэл болно: я не знаю (би мэдэхгүй).",
        ),
      ),
    ],
    vocabulary: [w("спасибо", "спаси́бо", "thank you", "баярлалаа"), w("пожалуйста", "пожа́луйста", "please; you're welcome", "гуйя; зүгээр ээ"), w("извините", "извини́те", "sorry, excuse me", "уучлаарай"), w("да", "да", "yes", "тийм"), w("нет", "нет", "no", "үгүй"), w("не знаю", "не зна́ю", "I don't know", "мэдэхгүй")],
    examples: [ex("Чай, пожалуйста. — Пожалуйста!", "Чай, пожа́луйста. — Пожа́луйста!", "Цай өгөөч. — Мэдээж! (Зүгээр ээ!)")],
    quiz: quiz([
      q("tr3", bi("The answer to спасибо is…", "спасибо-гийн хариу…"), [bi("пожалуйста", "пожалуйста"), bi("извините", "извините"), bi("привет", "привет")], 0),
      q("tr4", bi("“I don't know.”", "«Би мэдэхгүй.»"), [bi("Я не знаю.", "Я не знаю."), bi("Я знаю не.", "Я знаю не."), bi("Нет я знаю.", "Нет я знаю.")], 0),
    ]),
  },
);

const numbersRu: Lesson = lesson(
  "numbers-in-russian",
  bi("Numbers and prices", "Тоо ба үнэ"),
  bi("Zero to a hundred, and rubles.", "Тэгээс зуу хүртэл, рубль."),
  {
    minutes: 14,
    blocks: [
      {
        type: "letters",
        title: bi("Zero to ten", "Тэгээс арав"),
        items: [
          { letter: "0 ноль", latin: "ноль" },
          { letter: "1 один", latin: "оди́н" },
          { letter: "2 два", latin: "два" },
          { letter: "3 три", latin: "три" },
          { letter: "4 четыре", latin: "четы́ре" },
          { letter: "5 пять", latin: "пять" },
          { letter: "6 шесть", latin: "шесть" },
          { letter: "7 семь", latin: "семь" },
          { letter: "8 восемь", latin: "во́семь" },
          { letter: "9 девять", latin: "де́вять" },
          { letter: "10 десять", latin: "де́сять" },
        ],
      },
      text(
        null,
        bi(
          "11–19 end in -надцать: одиннадцать (11), двенадцать (12), пятнадцать (15). Tens: двадцать (20), тридцать (30), сорок (40), пятьдесят (50), шестьдесят, семьдесят, восемьдесят, девяносто, сто (100). Join them: двадцать пять (25).\n\nPrices: Сколько стоит? (how much does it cost?). The word рубль changes with the number: один рубль, два/три/четыре рубля, пять (and more) рублей. Same with years of age: мне двадцать один год, двадцать два года, двадцать пять лет.",
          "11–19 -надцать-аар төгсөнө: одиннадцать (11), двенадцать (12), пятнадцать (15). Аравтууд: двадцать (20), тридцать (30), сорок (40), пятьдесят (50), шестьдесят, семьдесят, восемьдесят, девяносто, сто (100). Нийлүүлбэл: двадцать пять (25).\n\nҮнэ: Сколько стоит? (хэд вэ?). Рубль гэдэг үг тооноос хамаарч хувирна: один рубль, два/три/четыре рубля, пять (ба түүнээс дээш) рублей. Насанд ч мөн адил: мне двадцать один год, двадцать два года, двадцать пять лет.",
        ),
      ),
    ],
    vocabulary: [w("двадцать", "два́дцать", "twenty", "хорь"), w("сорок", "со́рок", "forty", "дөч"), w("сто", "сто", "one hundred", "зуу"), w("сколько стоит", "ско́лько сто́ит", "how much is it?", "хэд вэ?"), w("рубль", "рубль", "ruble", "рубль"), w("лет / год", "лет / год", "years (of age)", "нас")],
    examples: [ex("Сколько стоит? — Сто рублей.", "Ско́лько сто́ит? — Сто рубле́й.", "Хэд вэ? — Зуун рубль."), ex("Мне двадцать пять лет.", "Мне два́дцать пять лет.", "Би хорин таван настай.")],
    quiz: quiz([
      q("nr1", bi("сорок is…", "сорок бол…"), [bi("40", "40"), bi("14", "14"), bi("4", "4")], 0),
      q("nr2", bi("5 rubles is…", "5 рубль…"), [bi("пять рублей", "пять рублей"), bi("пять рубль", "пять рубль"), bi("пять рубля", "пять рубля")], 0),
    ]),
  },
);

const timeRu: Lesson = lesson(
  "time-days-and-months-in-russian",
  bi("Time, days and months", "Цаг, гараг, сар"),
  bi("Который час?, the week and the months.", "Который час?, долоо хоног, сарууд."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "What time is it? — Который час? or Сколько времени? Answer: Сейчас три часа (it's three now). Like рубль, час changes: один час, два/три/четыре часа, пять часов. In speech Russians often use the 24-hour clock: в восемнадцать тридцать (at 18:30).\n\nDays: понедельник, вторник, среда, четверг, пятница, суббота, воскресенье. “On Monday” is в понедельник. Months have their own names, close to English: январь, февраль, март, апрель, май, июнь, июль, август, сентябрь, октябрь, ноябрь, декабрь. Days and months are written with small letters.",
          "Хэдэн цаг болж байна? — Который час? эсвэл Сколько времени? Хариу: Сейчас три часа (одоо гурван цаг). Рубль шиг час хувирна: один час, два/три/четыре часа, пять часов. Ярианд оросууд 24 цагийн системийг их хэрэглэдэг: в восемнадцать тридцать (18:30-д).\n\nГарагууд: понедельник (Даваа), вторник (Мягмар), среда (Лхагва), четверг (Пүрэв), пятница (Баасан), суббота (Бямба), воскресенье (Ням). «Даваа гарагт» нь в понедельник. Сарууд англи хэлтэй төстэй өөрийн нэртэй: январь, февраль, март, апрель, май, июнь, июль, август, сентябрь, октябрь, ноябрь, декабрь. Гараг, сарыг жижиг үсгээр бичнэ.",
        ),
      ),
    ],
    vocabulary: [w("который час", "кото́рый час", "what time is it?", "хэдэн цаг болж байна?"), w("сейчас", "сейча́с", "now", "одоо"), w("сегодня", "сего́дня", "today", "өнөөдөр"), w("завтра", "за́втра", "tomorrow", "маргааш"), w("понедельник", "понеде́льник", "Monday", "Даваа"), w("воскресенье", "воскресе́нье", "Sunday", "Ням"), w("июль", "ию́ль", "July", "7-р сар")],
    examples: [ex("Сегодня пятница.", "Сего́дня пя́тница.", "Өнөөдөр Баасан гараг."), ex("Который час? — Два часа.", "Кото́рый час? — Два часа́.", "Хэдэн цаг болж байна? — Хоёр цаг.")],
    quiz: quiz([
      q("tm3", bi("среда is…", "среда бол…"), [bi("Wednesday", "Лхагва"), bi("Tuesday", "Мягмар"), bi("Sunday", "Ням")], 0),
      q("tm4", bi("“Five o'clock” is…", "«Таван цаг»…"), [bi("пять часов", "пять часов"), bi("пять час", "пять час"), bi("пять часа", "пять часа")], 0),
    ]),
  },
);

const genderVerbs: Lesson = lesson(
  "gender-and-verbs",
  bi("Gender and verbs", "Хүйс ба үйл үг"),
  bi("Он, она, оно; and how verbs change: я читаю, ты читаешь.", "Он, она, оно; үйл үг хэрхэн хувирдаг вэ: я читаю, ты читаешь."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Every noun has a gender", "Нэр үг бүр хүйстэй"),
        bi(
          "Russian nouns are masculine, feminine or neuter, and you can usually tell from the ending:\nmasculine: ends in a consonant: стол (table), дом (house), брат\nfeminine: ends in -а or -я: мама, школа, неделя\nneuter: ends in -о or -е: окно (window), молоко, море\n\n“It” follows the gender: Где стол? — Он там. Где школа? — Она там. Adjectives agree too: новый дом, новая машина, новое окно.",
          "Орос нэр үг эр, эм, саармаг хүйстэй бөгөөд ихэвчлэн төгсгөлөөр нь мэдэж болно:\nэр хүйс: гийгүүлэгчээр төгсөнө: стол (ширээ), дом (байшин), брат\nэм хүйс: -а эсвэл -я-гаар төгсөнө: мама, школа, неделя\nсаармаг хүйс: -о эсвэл -е-ээр төгсөнө: окно (цонх), молоко, море\n\n«Тэр» гэдэг нь хүйсийг дагана: Где стол? — Он там. Где школа? — Она там. Тэмдэг нэр ч зохицно: новый дом, новая машина, новое окно.",
        ),
      ),
      text(
        bi("Verbs change with the person", "Үйл үг хүнээсээ хамаарч хувирна"),
        bi(
          "Unlike Mongolian, Russian verbs change with the person. Читать (to read): я читаю, ты читаешь, он/она читает, мы читаем, вы читаете, они читают. Many common verbs follow this pattern: знать (know), работать (work), понимать (understand), делать (do).\n\nWord order is flexible but usually like English: Я читаю книгу (I read a book).",
          "Монгол хэлнээс ялгаатай нь орос үйл үг хүнээсээ хамаарч хувирдаг. Читать (унших): я читаю, ты читаешь, он/она читает, мы читаем, вы читаете, они читают. Олон түгээмэл үйл үг энэ загвараар хувирна: знать (мэдэх), работать (ажиллах), понимать (ойлгох), делать (хийх).\n\nҮгийн дараалал уян хатан ч ихэвчлэн англи хэл шиг: Я читаю книгу (би ном уншиж байна).",
        ),
      ),
    ],
    vocabulary: [w("он / она / оно", "он / она́ / оно́", "he / she / it", "тэр (эр / эм / саармаг)"), w("читать", "чита́ть", "to read", "унших"), w("работать", "рабо́тать", "to work", "ажиллах"), w("понимать", "понима́ть", "to understand", "ойлгох"), w("новый", "но́вый", "new", "шинэ"), w("книга", "кни́га", "book", "ном")],
    examples: [ex("Я работаю в банке.", "Я рабо́таю в ба́нке.", "Би банкинд ажилладаг."), ex("Вы понимаете? — Да, понимаю.", "Вы понима́ете? — Да, понима́ю.", "Та ойлгож байна уу? — Тийм, ойлгож байна.")],
    quiz: quiz([
      q("gv1", bi("What gender is школа?", "школа ямар хүйстэй вэ?"), [bi("feminine", "эм"), bi("masculine", "эр"), bi("neuter", "саармаг")], 0),
      q("gv2", bi("Он ___ (читать).", "Он ___ (читать)."), [bi("читает", "читает"), bi("читаю", "читаю"), bi("читаем", "читаем")], 0),
      q("gv3", bi("A new car:", "Шинэ машин:"), [bi("новая машина", "новая машина"), bi("новый машина", "новый машина"), bi("новое машина", "новое машина")], 0),
    ]),
  },
);

const familyRu: Lesson = lesson(
  "family-in-russian",
  bi("Family and “I have”", "Гэр бүл ба «надад … бий»"),
  bi("Мама, папа, брат, сестра and у меня есть.", "Мама, папа, брат, сестра, у меня есть."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Russian doesn't separate older and younger: брат is any brother, сестра any sister; say старший брат (older brother) or младшая сестра (younger sister) if needed.\n\n“I have” is said like Mongolian “надад … бий”: У меня есть брат (at me there is a brother). The negative: У меня нет сестры (I have no sister).\n\nRussians have three names: first name, patronymic (from the father's name) and surname, e.g. Анна Ивановна Петрова. Use first name + patronymic to be polite: Анна Ивановна.",
          "Орос хэлэнд ах, дүүг ялгадаггүй: брат бол ах ч, дүү ч; сестра бол эгч ч, дүү ч; шаардлагатай бол старший брат (ах), младшая сестра (эмэгтэй дүү) гэнэ.\n\n«Надад … бий» гэдэгтэй яг адил хэлдэг: У меня есть брат (надад ах/дүү бий). Үгүйсгэл нь: У меня нет сестры (надад эгч/дүү байхгүй).\n\nОросууд нэр, эцгийн нэр (ааваас нь гаралтай), овог гэсэн гурван нэртэй, жишээ нь Анна Ивановна Петрова. Хүндэтгэлтэй хандахдаа нэр + эцгийн нэрийг хэрэглэнэ: Анна Ивановна.",
        ),
      ),
    ],
    vocabulary: [w("мама", "ма́ма", "mum", "ээж"), w("папа", "па́па", "dad", "аав"), w("брат", "брат", "brother", "ах, эрэгтэй дүү"), w("сестра", "сестра́", "sister", "эгч, эмэгтэй дүү"), w("бабушка", "ба́бушка", "grandmother", "эмээ"), w("дедушка", "де́душка", "grandfather", "өвөө"), w("семья", "семья́", "family", "гэр бүл"), w("у меня есть", "у меня́ есть", "I have", "надад … бий")],
    examples: [ex("У меня есть брат и сестра.", "У меня́ есть брат и сестра́.", "Надад ах дүү, эгч дүү бий."), ex("Моя мама — врач.", "Моя́ ма́ма — врач.", "Миний ээж эмч.")],
    quiz: quiz([
      q("fr1", bi("“I have a sister.”", "«Надад эгч бий.»"), [bi("У меня есть сестра.", "У меня есть сестра."), bi("Я есть сестра.", "Я есть сестра."), bi("Сестра у я.", "Сестра у я.")], 0),
      q("fr2", bi("A polite way to address Anna Ivanovna Petrova:", "Анна Ивановна Петроваг хүндэтгэлтэй дуудах нь:"), [bi("Анна Ивановна", "Анна Ивановна"), bi("Петрова!", "Петрова!"), bi("Аня", "Аня")], 0),
    ]),
  },
);

const foodRu: Lesson = lesson(
  "food-and-shopping-in-russian",
  bi("Food, cafés and shops", "Хоол, кафе, дэлгүүр"),
  bi("Я буду…, счёт, пожалуйста, and shopping words.", "Я буду…, счёт, пожалуйста, дэлгүүрийн үгс."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "In a café: Можно меню? (may I have the menu?). To order: Я буду борщ (I'll have borscht) or Мне, пожалуйста, чай (tea for me, please). At the end: Счёт, пожалуйста (the bill, please). A tip of about 10% is common in restaurants.\n\nShops: Сколько стоит? (how much?). Дорого (expensive), дёшево (cheap). Можно картой? (can I pay by card?). Many Russian words for food you already know: хлеб (bread), сыр (cheese), чай, суп, котлета.",
          "Кафед: Можно меню? (цэс авч болох уу?). Захиалахдаа: Я буду борщ (би борш авъя) эсвэл Мне, пожалуйста, чай (надад цай өгөөч). Төгсгөлд нь: Счёт, пожалуйста (тооцоо). Ресторанд 10% орчим цайны мөнгө өгөх нь түгээмэл.\n\nДэлгүүрт: Сколько стоит? (хэд вэ?). Дорого (үнэтэй), дёшево (хямд). Можно картой? (картаар төлж болох уу?). Хоолны олон орос үгийг та аль хэдийн мэднэ: хлеб (талх), сыр (бяслаг), чай, суп, котлета.",
        ),
      ),
    ],
    vocabulary: [w("меню", "меню́", "menu", "цэс"), w("я буду", "я бу́ду", "I'll have", "би … авъя"), w("счёт", "счёт", "the bill", "тооцоо"), w("хлеб", "хлеб", "bread", "талх"), w("вода", "вода́", "water", "ус"), w("мясо", "мя́со", "meat", "мах"), w("дорого", "до́рого", "expensive", "үнэтэй"), w("магазин", "магази́н", "shop", "дэлгүүр")],
    examples: [ex("Я буду борщ и чай.", "Я бу́ду борщ и чай.", "Би борш, цай авъя."), ex("Счёт, пожалуйста.", "Счёт, пожа́луйста.", "Тооцоо өгөөч.")],
    quiz: quiz([
      q("fr3", bi("To ask for the bill, say…", "Тооцоо гуйхдаа…"), [bi("Счёт, пожалуйста.", "Счёт, пожалуйста."), bi("Привет!", "Привет!"), bi("Я не знаю.", "Я не знаю.")], 0),
      q("fr4", bi("хлеб is…", "хлеб бол…"), [bi("bread", "талх"), bi("water", "ус"), bi("meat", "мах")], 0),
    ]),
  },
);

const dailyRu: Lesson = lesson(
  "daily-life-and-weather-in-russian",
  bi("Daily life and weather", "Өдөр тутам, цаг агаар"),
  bi("Routine and the famous Russian winter.", "Өдрийн хэвшил ба алдарт оросын өвөл."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Routine: Я встаю в семь (I get up at seven), Я иду на работу (I go to work), Я обедаю в час (I have lunch at one), Я ложусь спать в одиннадцать (I go to bed at eleven).\n\nWeather uses short words: холодно (it's cold), тепло (it's warm), жарко (hot), идёт снег (it's snowing), идёт дождь (it's raining). Seasons: зима, весна, лето, осень. Siberian winters are as cold as ours, so Mongolians feel at home!",
          "Өдрийн хэвшил: Я встаю в семь (би долоон цагт босдог), Я иду на работу (би ажилдаа явж байна), Я обедаю в час (би нэг цагт өдрийн хоол иддэг), Я ложусь спать в одиннадцать (би арван нэгэн цагт унтдаг).\n\nЦаг агаарыг богино үгээр хэлнэ: холодно (хүйтэн), тепло (дулаан), жарко (халуун), идёт снег (цас орж байна), идёт дождь (бороо орж байна). Улирал: зима (өвөл), весна (хавар), лето (зун), осень (намар). Сибирийн өвөл манайх шиг хүйтэн тул монголчууд гэртээ байгаа юм шиг санагдана!",
        ),
      ),
    ],
    vocabulary: [w("вставать", "встава́ть", "to get up", "босох"), w("работа", "рабо́та", "work", "ажил"), w("холодно", "хо́лодно", "it's cold", "хүйтэн"), w("тепло", "тепло́", "it's warm", "дулаан"), w("снег", "снег", "snow", "цас"), w("дождь", "дождь", "rain", "бороо"), w("зима", "зима́", "winter", "өвөл"), w("лето", "ле́то", "summer", "зун")],
    examples: [ex("Сегодня очень холодно, идёт снег.", "Сего́дня о́чень хо́лодно, идёт снег.", "Өнөөдөр маш хүйтэн, цас орж байна.")],
    quiz: quiz([
      q("dr3", bi("идёт дождь means…", "идёт дождь гэдэг нь…"), [bi("it's raining", "бороо орж байна"), bi("it's snowing", "цас орж байна"), bi("it's warm", "дулаан байна")], 0),
      q("dr4", bi("зима is…", "зима бол…"), [bi("winter", "өвөл"), bi("summer", "зун"), bi("autumn", "намар")], 0),
    ]),
  },
);

const travelRu: Lesson = lesson(
  "directions-and-transport-in-russian",
  bi("Directions and transport", "Зам, тээвэр"),
  bi("Где…?, налево, направо, the metro and the train.", "Где…?, налево, направо, метро, галт тэрэг."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Where is…? — Где…?: Где метро? Где вокзал? (where is the station?). You'll hear: прямо (straight on), налево (to the left), направо (to the right), рядом (nearby), далеко (far).\n\nTransport: на метро (by metro), на автобусе (by bus), на такси, на поезде (by train). The train from Ulaanbaatar to Irkutsk or Moscow is part of the Trans-Siberian railway. Useful places: аэропорт, гостиница (hotel), аптека (pharmacy), больница (hospital).",
          "…хаана байдаг вэ? — Где…?: Где метро? Где вокзал? (галт тэрэгний буудал хаана байдаг вэ?). Ийм хариулт сонсоно: прямо (чигээрээ), налево (зүүн тийш), направо (баруун тийш), рядом (ойрхон), далеко (хол).\n\nТээвэр: на метро (метрогоор), на автобусе (автобусаар), на такси, на поезде (галт тэргээр). Улаанбаатараас Эрхүү, Москва явдаг галт тэрэг Транссибирийн төмөр замын нэг хэсэг. Хэрэгтэй газрууд: аэропорт, гостиница (зочид буудал), аптека (эмийн сан), больница (эмнэлэг).",
        ),
      ),
    ],
    vocabulary: [w("где", "где", "where", "хаана"), w("прямо", "пря́мо", "straight on", "чигээрээ"), w("налево", "нале́во", "to the left", "зүүн тийш"), w("направо", "напра́во", "to the right", "баруун тийш"), w("вокзал", "вокза́л", "train station", "галт тэрэгний буудал"), w("поезд", "по́езд", "train", "галт тэрэг"), w("гостиница", "гости́ница", "hotel", "зочид буудал"), w("аптека", "апте́ка", "pharmacy", "эмийн сан")],
    examples: [ex("Извините, где вокзал? — Прямо и направо.", "Извини́те, где вокза́л? — Пря́мо и напра́во.", "Уучлаарай, галт тэрэгний буудал хаана байдаг вэ? — Чигээрээ яваад баруун тийш.")],
    quiz: quiz([
      q("tr5", bi("налево means…", "налево гэдэг нь…"), [bi("to the left", "зүүн тийш"), bi("to the right", "баруун тийш"), bi("straight on", "чигээрээ")], 0),
      q("tr6", bi("гостиница is…", "гостиница бол…"), [bi("a hotel", "зочид буудал"), bi("a hospital", "эмнэлэг"), bi("a station", "буудал")], 0),
    ]),
  },
);

const reviewRu: Lesson = lesson(
  "russian-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. Learn every word with its stress; unstressed о sounds like а.\n2. No “am/is” in the present: Я студент.\n3. Nouns have gender: consonant (m), -а/-я (f), -о/-е (n); adjectives agree.\n4. Verbs change with the person: я читаю, ты читаешь, он читает.\n5. Use вы with strangers and elders, and name + patronymic for respect.",
          "1. Үг бүрийг өргөлттэй нь сур; өргөлтгүй о нь а шиг сонсогдоно.\n2. Одоо цагт «байна» хэрэглэхгүй: Я студент.\n3. Нэр үг хүйстэй: гийгүүлэгч (эр), -а/-я (эм), -о/-е (саармаг); тэмдэг нэр зохицно.\n4. Үйл үг хүнээсээ хамаарч хувирна: я читаю, ты читаешь, он читает.\n5. Танихгүй, ахмад хүнд вы, хүндэтгэлд нэр + эцгийн нэр хэрэглэ.",
        ),
      ),
      note(bi("Next step: the TORFL (ТРКИ) exam's elementary level is the official proof of beginner Russian.", "Дараагийн алхам: ТРКИ шалгалтын анхан түвшин бол анхан шатны орос хэлний албан ёсны баталгаа.")),
    ],
  },
);

const assessmentRu: Lesson = lesson(
  "russian-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно."))],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("ra1", bi("хорошо́ is pronounced…", "хорошо́ гэдгийг… гэж дуудна"), [bi("харашо́", "харашо́"), bi("хорошо", "хорошо"), bi("хурушу", "хурушу")], 0),
        q("ra2", bi("The polite “hello” is…", "Хүндэтгэлийн «сайн байна уу»…"), [bi("Здравствуйте", "Здравствуйте"), bi("Привет", "Привет"), bi("Пока", "Пока")], 0),
        q("ra3", bi("“My name is Bat.”", "«Намайг Бат гэдэг.»"), [bi("Меня зовут Бат.", "Меня зовут Бат."), bi("Я зовут Бат.", "Я зовут Бат."), bi("Бат есть я.", "Бат есть я.")], 0),
        q("ra4", bi("пожалуйста can mean…", "пожалуйста гэдэг нь…"), [bi("please and you're welcome", "гуйя, зүгээр ээ"), bi("goodbye", "баяртай"), bi("sorry", "уучлаарай")], 0),
        q("ra5", bi("пятнадцать is…", "пятнадцать бол…"), [bi("15", "15"), bi("50", "50"), bi("5", "5")], 0),
        q("ra6", bi("воскресенье is…", "воскресенье бол…"), [bi("Sunday", "Ням"), bi("Monday", "Даваа"), bi("Saturday", "Бямба")], 0),
        q("ra7", bi("What gender is окно?", "окно ямар хүйстэй вэ?"), [bi("neuter", "саармаг"), bi("feminine", "эм"), bi("masculine", "эр")], 0),
        q("ra8", bi("Мы ___ (работать).", "Мы ___ (работать)."), [bi("работаем", "работаем"), bi("работаю", "работаю"), bi("работает", "работает")], 0),
        q("ra9", bi("“I have a brother.”", "«Надад ах бий.»"), [bi("У меня есть брат.", "У меня есть брат."), bi("Я есть брат.", "Я есть брат."), bi("Брат у я есть.", "Брат у я есть.")], 0),
        q("ra10", bi("To order borscht:", "Борш захиалахдаа:"), [bi("Я буду борщ.", "Я буду борщ."), bi("Где борщ?", "Где борщ?"), bi("Борщ, пока.", "Борщ, пока.")], 0),
        q("ra11", bi("холодно means…", "холодно гэдэг нь…"), [bi("it's cold", "хүйтэн"), bi("it's hot", "халуун"), bi("it's far", "хол")], 0),
        q("ra12", bi("направо means…", "направо гэдэг нь…"), [bi("to the right", "баруун тийш"), bi("to the left", "зүүн тийш"), bi("straight on", "чигээрээ")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to Russian", "Орос хэлэнд тавтай морил"), summary: bi("Why Russian, and the head start you already have.", "Яагаад орос хэл, таны давуу тал."), lessons: [whyRussian] },
  { slug: "letters-and-stress", number: 2, title: bi("Letters and Stress", "Үсэг ба өргөлт"), summary: bi("What's different from Mongolian Cyrillic.", "Монгол кириллээс юугаараа ялгаатай вэ."), lessons: [alphabetRu] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [helloRu, introduceRu, thanksRu] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Numbers, prices, time and dates.", "Тоо, үнэ, цаг, огноо."), lessons: [numbersRu, timeRu] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("Gender and verbs.", "Хүйс ба үйл үг."), lessons: [genderVerbs] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family, “I have” and Russian names.", "Гэр бүл, «надад бий», орос нэр."), lessons: [familyRu] },
  { slug: "food-and-shopping", number: 7, title: bi("Food and Shopping", "Хоол ба дэлгүүр"), summary: bi("Cafés, shops and prices.", "Кафе, дэлгүүр, үнэ."), lessons: [foodRu] },
  { slug: "daily-life", number: 8, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Routine and weather.", "Хэвшил ба цаг агаар."), lessons: [dailyRu] },
  { slug: "travel", number: 9, title: bi("Travel", "Аялал"), summary: bi("Directions, metro and trains.", "Зам, метро, галт тэрэг."), lessons: [travelRu] },
  { slug: "final-assessment", number: 10, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review and the A1 assessment.", "Давтлага ба A1 шалгалт."), lessons: [reviewRu, assessmentRu] },
];

export const russianA1: Course = {
  slug: "russian-for-beginners-a1",
  category: "russian",
  subject: "ru",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Russian for Beginners — A1", "Орос хэлний анхан шат — A1"),
  subtitle: bi("You already read Cyrillic: now learn stress, everyday phrases and basic grammar.", "Та кирилл уншдаг: одоо өргөлт, өдөр тутмын хэллэг, үндсэн дүрмээ сураарай."),
  description: bi(
    "A first course in Russian for Mongolian speakers, built on what you already know: the Cyrillic alphabet and hundreds of shared words. Learn stress and pronunciation, greetings, numbers and prices, gender and verbs, family, food, daily life and travel, finishing with an A1 assessment. Every word is marked with its stress and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан, таны аль хэдийн мэддэг кирилл үсэг болон хэдэн зуун нийтлэг үг дээр суурилсан орос хэлний анхан шатны сургалт. Өргөлт, дуудлага, мэндчилгээ, тоо, үнэ, хүйс, үйл үг, гэр бүл, хоол, өдөр тутам, аялалын тухай сурч, A1 шалгалтаар төгсөнө. Үг бүрийн өргөлтийг тэмдэглэсэн бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/russian/kremlin-river.jpg",
  imageAlt: bi("The Moscow Kremlin from the river", "Мөрнөөс харагдах Москвагийн Кремль"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Pronounce Russian with the right stress", "Орос үгийг зөв өргөлттэй дуудах"),
    bi("Greet people politely and introduce yourself", "Эелдгээр мэндэлж, өөрийгөө танилцуулах"),
    bi("Use noun gender and present-tense verbs", "Нэр үгийн хүйс, одоо цагийн үйл үгийг хэрэглэх"),
    bi("Order food, shop and get around a Russian city", "Хоол захиалах, дэлгүүр хэсэх, орос хотод зорчих"),
  ],
  // Owner's choice (2026-12-02): same price as the other beginner courses.
  price: { usd: 39, mnt: 135000 },
  modules,
};
