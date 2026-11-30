import type { Lesson } from "../types";
import { bi, commonsAudio, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian for Beginners — A1, modules 3–7 (the lessons written after the first release).
 * DRAFT CONTENT, same review status as the rest of the course. Transliterations are reading aids.
 */

export const stressAndRhythm: Lesson = lesson(
  "stress-and-rhythm",
  bi("Stress and rhythm", "Өргөлт ба хэмнэл"),
  bi("Where the weight of a word falls, and why short vowels seem to disappear.", "Үгийн өргөлт хаана буудаг, богино эгшиг яагаад алга болох мэт сонсогддог вэ."),
  {
    minutes: 12,
    blocks: [
      text(
        bi("Stress on the first syllable", "Эхний үеийн өргөлт"),
        bi(
          "In most Mongolian words the first syllable is the strongest. Long vowels and diphthongs (aa, oo, ai, ui…) are also always pronounced clearly and fully, wherever they are in the word.\n\nShort vowels after the first syllable are often said very quickly, or almost dropped. That's why байна (“is”) often sounds like “bain”, and сайн байна уу like “sain bain uu”.",
          "Ихэнх монгол үгэнд эхний үе нь хамгийн хүчтэй дуудагдана. Урт эгшиг, хос эгшиг (аа, оо, ай, уй…) үгийн хаана ч байсан тод, бүрэн дуудагдана.\n\nЭхний үеэс хойших богино эгшгийг ихэвчлэн маш хурдан хэлж эсвэл бараг гээдэг. Иймээс байна гэдэг үг «байн», сайн байна уу гэдэг нь «сайн байн уу» мэт сонсогддог.",
        ),
      ),
      note(
        bi(
          "Practise by clapping on the first syllable: ХО-ёр, ГУ-рав, МОН-гол. Then say the long vowels slowly: У-лаан-баа-тар.",
          "Эхний үе дээр алга ташиж дасгал хийгээрэй: ХО-ёр, ГУ-рав, МОН-гол. Дараа нь урт эгшгийг удаан хэлээрэй: У-лаан-баа-тар.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "байна", latin: "baina", en: "is / there is (often said “bain”)" },
      { mn: "Улаанбаатар", latin: "Ulaanbaatar", en: "Ulaanbaatar" },
      { mn: "сайхан", latin: "saikhan", en: "nice, beautiful" },
    ],
    examples: [{ mn: "Сайн байна уу?", latin: "Sain baina uu? (said “sain bain uu”)", en: "Hello, how are you?" }],
    quiz: quiz([
      q("sr1", bi("Which syllable is usually strongest?", "Ихэвчлэн аль үе хамгийн хүчтэй дуудагддаг вэ?"), [bi("The first", "Эхний"), bi("The last", "Сүүлийн"), bi("The middle", "Дундах")], 0),
      q("sr2", bi("How is байна often pronounced?", "Байна гэдгийг ихэвчлэн хэрхэн дууддаг вэ?"), [bi("“bain”", "«байн»"), bi("“bai-na-a”", "«бай-на-а»"), bi("“bna”", "«бна»")], 0),
    ]),
  },
);

export const tellingTheTime: Lesson = lesson(
  "telling-the-time",
  bi("Telling the time", "Цаг хэлэх"),
  bi("Ask the time, say hours and minutes, and the parts of the day.", "Цаг асуух, цаг минутыг хэлэх, өдрийн хэсгүүд."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "To ask the time, say Хэдэн цаг болж байна? (“How many hours is it becoming?”). Answer with the number + цаг: Гурван цаг болж байна — “It's three o'clock.” Numbers before цаг take their joining form: нэг → нэгэн, гурав → гурван, тав → таван, арав → арван.\n\nAdd minutes with минут: гурван цаг арван минут (3:10). Half past is хагас: гурван цаг хагас (3:30).",
          "Цаг асуухдаа Хэдэн цаг болж байна? гэнэ. Тоо + цаг гэж хариулна: Гурван цаг болж байна. Цагийн өмнөх тоо холбох хэлбэртээ орно: нэг → нэгэн, гурав → гурван, тав → таван, арав → арван.\n\nМинутыг минут гэж нэмнэ: гурван цаг арван минут (3:10). Хагас: гурван цаг хагас (3:30).",
        ),
      ),
    ],
    vocabulary: [
      { mn: "цаг", latin: "tsag", en: "hour; time; clock" },
      { mn: "минут", latin: "minut", en: "minute" },
      { mn: "хагас", latin: "khagas", en: "half" },
      { mn: "өглөө", latin: "öglöö", en: "morning" },
      { mn: "өдөр", latin: "ödör", en: "day, daytime" },
      { mn: "орой", latin: "oroi", en: "evening" },
      { mn: "шөнө", latin: "shönö", en: "night" },
    ],
    examples: [
      { mn: "Хэдэн цаг болж байна?", latin: "Kheden tsag bolj baina?", en: "What time is it?" },
      { mn: "Найман цаг хагас болж байна.", latin: "Naiman tsag khagas bolj baina.", en: "It's half past eight." },
      { mn: "Орой долоон цагт уулзъя.", latin: "Oroi doloon tsagt uulzya.", en: "Let's meet at seven in the evening." },
    ],
    quiz: quiz([
      q("tt1", bi("How do you ask “What time is it?”", "«Хэдэн цаг болж байна?» гэдэг нь юу гэсэн утгатай вэ?"), [bi("Хэдэн цаг болж байна?", "Хэдэн цаг болж байна?"), bi("Хаана байна?", "Хаана байна?"), bi("Хэд вэ?", "Хэд вэ?")], 0),
      q("tt2", bi("What is 5:30?", "5:30 гэж юу вэ?"), [bi("таван цаг хагас", "таван цаг хагас"), bi("тав хагас минут", "тав хагас минут"), bi("таван минут", "таван минут")], 0),
      q("tt3", bi("Which word means “evening”?", "Аль үг «evening» гэсэн утгатай вэ?"), [bi("орой", "орой"), bi("өглөө", "өглөө"), bi("шөнө", "шөнө")], 0),
    ]),
  },
);

export const daysOfTheWeek: Lesson = lesson(
  "days-of-the-week",
  bi("Days of the week", "Гарагууд"),
  bi("Monday to Sunday, today, yesterday and tomorrow.", "Даваагаас Ням хүртэл, өнөөдөр, өчигдөр, маргааш."),
  {
    minutes: 12,
    blocks: [
      {
        type: "letters",
        title: bi("The days", "Гарагууд"),
        items: [
          { letter: "Даваа", latin: "Davaa", hint: bi("Monday", "Даваа") },
          { letter: "Мягмар", latin: "Myagmar", hint: bi("Tuesday", "Мягмар") },
          { letter: "Лхагва", latin: "Lkhagva", hint: bi("Wednesday", "Лхагва") },
          { letter: "Пүрэв", latin: "Pürev", hint: bi("Thursday", "Пүрэв") },
          { letter: "Баасан", latin: "Baasan", hint: bi("Friday", "Баасан") },
          { letter: "Бямба", latin: "Byamba", hint: bi("Saturday", "Бямба") },
          { letter: "Ням", latin: "Nyam", hint: bi("Sunday", "Ням") },
        ],
      },
      text(
        null,
        bi(
          "The day names come from Tibetan and are also common personal names — you will meet people called Баасан or Ням. Add гараг (“day of the week”) to be clear: Даваа гараг, “Monday”.\n\nThere is also a numbered system: Monday is нэгдэх өдөр (“first day”), Saturday хагас сайн өдөр (“half good day”) and Sunday бүтэн сайн өдөр (“whole good day”).",
          "Гарагийн нэрс төвд хэлнээс гаралтай бөгөөд хүний нэр ч болдог — Баасан, Ням нэртэй хүмүүстэй таарна. Тодорхой болгохын тулд гараг гэж нэмнэ: Даваа гараг.\n\nМөн тоогоор нэрлэх арга бий: Даваа нь нэгдэх өдөр, Бямба нь хагас сайн өдөр, Ням нь бүтэн сайн өдөр.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "гараг", latin: "garag", en: "day of the week" },
      { mn: "өнөөдөр", latin: "önöödör", en: "today" },
      { mn: "өчигдөр", latin: "öchigdör", en: "yesterday" },
      { mn: "маргааш", latin: "margaash", en: "tomorrow" },
      { mn: "долоо хоног", latin: "doloo khonog", en: "week" },
    ],
    examples: [
      { mn: "Өнөөдөр ямар гараг вэ?", latin: "Önöödör yamar garag ve?", en: "What day is it today?" },
      { mn: "Өнөөдөр Баасан гараг.", latin: "Önöödör Baasan garag.", en: "Today is Friday." },
      { mn: "Маргааш бүтэн сайн өдөр.", latin: "Margaash büten sain ödör.", en: "Tomorrow is Sunday." },
    ],
    quiz: quiz([
      q("dw1", bi("Which day is Баасан?", "Баасан аль гараг вэ?"), [bi("Friday", "Баасан"), bi("Monday", "Даваа"), bi("Sunday", "Ням")], 0),
      q("dw2", bi("What does маргааш mean?", "Маргааш гэж юу вэ?"), [bi("Tomorrow", "Маргааш"), bi("Yesterday", "Өчигдөр"), bi("Today", "Өнөөдөр")], 0),
      q("dw3", bi("What is бүтэн сайн өдөр?", "Бүтэн сайн өдөр аль вэ?"), [bi("Sunday", "Ням"), bi("Saturday", "Бямба"), bi("Wednesday", "Лхагва")], 0),
    ]),
  },
);

export const myFamily: Lesson = lesson(
  "my-family",
  bi("My family", "Миний гэр бүл"),
  bi("Family members, how many you are, and saying your age.", "Гэр бүлийн гишүүд, хэдүүлээ вэ, насаа хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "Mongolian distinguishes older and younger siblings: ах is an older brother, эгч an older sister, and дүү a younger brother or sister. To say you have something, add -тай/-тэй/-той to the noun (the vowel follows vowel harmony): Би хоёр дүүтэй — “I have two younger siblings.”\n\nTo say how many people are in a family, use the -уулаа/-үүлээ form: Манай гэр бүл дөрвүүлээ — “There are four of us in my family.”",
          "Монгол хэлэнд ах дүүг ахмад, дүү гэж ялгадаг: ах, эгч, дүү. Ямар нэг зүйлтэйг хэлэхдээ нэр үгэнд -тай/-тэй/-той нөхцөл залгана (эгшиг нь эгшиг зохицох ёсоор): Би хоёр дүүтэй.\n\nГэр бүлийн хүний тоог -уулаа/-үүлээ хэлбэрээр хэлнэ: Манай гэр бүл дөрвүүлээ.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "ээж", latin: "eej", en: "mother" },
      { mn: "аав", latin: "aav", en: "father" },
      { mn: "ах", latin: "akh", en: "older brother" },
      { mn: "эгч", latin: "egch", en: "older sister" },
      { mn: "дүү", latin: "düü", en: "younger brother or sister" },
      { mn: "эмээ", latin: "emee", en: "grandmother" },
      { mn: "өвөө", latin: "övöö", en: "grandfather" },
      { mn: "хүү", latin: "khüü", en: "son, boy" },
      { mn: "охин", latin: "okhin", en: "daughter, girl" },
      { mn: "нас", latin: "nas", en: "age" },
    ],
    examples: [
      { mn: "Танай гэр бүл хэдүүлээ вэ?", latin: "Tanai ger bül khedüülee ve?", en: "How many are there in your family?" },
      { mn: "Манай гэр бүл тавуулаа.", latin: "Manai ger bül tavuulaa.", en: "There are five of us." },
      { mn: "Та хэдэн настай вэ? — Би хорин таван настай.", latin: "Ta kheden nastai ve? — Bi khorin tavan nastai.", en: "How old are you? — I'm twenty-five." },
    ],
    quiz: quiz([
      q("mf1", bi("What is эгч?", "Эгч гэж хэн бэ?"), [bi("Older sister", "Эгч"), bi("Younger sister", "Дүү"), bi("Mother", "Ээж")], 0),
      q("mf2", bi("How do you say “I have two younger siblings”?", "«I have two younger siblings»-ийг хэрхэн хэлэх вэ?"), [bi("Би хоёр дүүтэй.", "Би хоёр дүүтэй."), bi("Би хоёр дүү.", "Би хоёр дүү."), bi("Хоёр дүү байна уу?", "Хоёр дүү байна уу?")], 0),
      q("mf3", bi("How do you ask someone's age politely?", "Хүний насыг эелдгээр хэрхэн асуух вэ?"), [bi("Та хэдэн настай вэ?", "Та хэдэн настай вэ?"), bi("Хэдэн цаг вэ?", "Хэдэн цаг вэ?"), bi("Та хэн бэ?", "Та хэн бэ?")], 0),
    ]),
  },
);

export const describingPeople: Lesson = lesson(
  "describing-people",
  bi("Describing people", "Хүнийг тодорхойлох"),
  bi("Tall, young, kind: adjectives and how they sit in a sentence.", "Өндөр, залуу, эелдэг: тэмдэг нэр ба өгүүлбэр дэх байр."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Adjectives come before the noun, and they never change form: өндөр хүн (a tall person), өндөр байшин (a tall building). To describe someone, just put the adjective after the subject: Тэр өндөр — “He/She is tall.” Mongolian тэр means both he and she.\n\nTo be polite about age, say настай (“aged, elderly”) rather than хөгшин (“old”).",
          "Тэмдэг нэр нь нэр үгийн өмнө орж, хэлбэрээ өөрчилдөггүй: өндөр хүн, өндөр байшин. Хүнийг тодорхойлохдоо тэмдэг нэрийг өгүүлэгдэхүүний ард тавина: Тэр өндөр. Монгол хэлний тэр гэдэг үг эрэгтэй, эмэгтэй аль алинд хэрэглэгдэнэ.\n\nНасны тухай эелдэг ярихдаа хөгшин гэхийн оронд настай гэдэг.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "өндөр", latin: "öndör", en: "tall, high" },
      { mn: "намхан", latin: "namkhan", en: "short (height)" },
      { mn: "залуу", latin: "zaluu", en: "young" },
      { mn: "настай", latin: "nastai", en: "elderly (polite)" },
      { mn: "эелдэг", latin: "eeldeg", en: "kind, polite" },
      { mn: "ухаантай", latin: "ukhaantai", en: "clever" },
      { mn: "хөгжилтэй", latin: "khögjiltei", en: "fun, cheerful" },
      { mn: "сайхан", latin: "saikhan", en: "nice, good-looking" },
    ],
    examples: [
      { mn: "Миний ах өндөр, эелдэг хүн.", latin: "Minii akh öndör, eeldeg khün.", en: "My older brother is a tall, kind person." },
      { mn: "Тэр залуу, хөгжилтэй.", latin: "Ter zaluu, khögjiltei.", en: "She is young and cheerful." },
    ],
    quiz: quiz([
      q("dp1", bi("Where does an adjective go?", "Тэмдэг нэр хаана ордог вэ?"), [bi("Before the noun", "Нэр үгийн өмнө"), bi("After the noun", "Нэр үгийн ард"), bi("At the end of the sentence", "Өгүүлбэрийн төгсгөлд")], 0),
      q("dp2", bi("What does тэр mean?", "Тэр гэдэг үг юу гэсэн утгатай вэ?"), [bi("He or she", "Эрэгтэй ч, эмэгтэй ч"), bi("Only he", "Зөвхөн эрэгтэй"), bi("They", "Тэд")], 0),
    ]),
  },
);

export const mongolianDishes: Lesson = lesson(
  "mongolian-dishes",
  bi("Mongolian dishes", "Монгол хоол"),
  bi("Buuz, khuushuur, tsuivan and the drinks you'll be offered.", "Бууз, хуушуур, цуйван болон таныг дайлах ундаа."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Mongolian cooking is built on meat (mostly mutton and beef), flour and dairy. Some dishes you'll see everywhere: бууз, steamed dumplings, especially at Tsagaan Sar; хуушуур, fried meat pastries, the food of Naadam; цуйван, fried noodles with meat and vegetables; банш, small dumplings, often in soup; and хорхог, meat cooked with hot stones, made for special occasions in the countryside.",
          "Монгол хоол мах (ихэвчлэн хонь, үхрийн мах), гурил, цагаан идээнд тулгуурладаг. Хаа сайгүй тааралдах хоол: бууз — ялангуяа Цагаан сараар; хуушуур — наадмын хоол; цуйван — махтай, ногоотой хуурсан гоймон; банш — ихэвчлэн шөлтэй; хорхог — хөдөө баяр ёслолын үед халуун чулуугаар болгодог мах.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "бууз", latin: "buuz", en: "steamed dumplings" },
      { mn: "хуушуур", latin: "khuushuur", en: "fried meat pastries" },
      { mn: "цуйван", latin: "tsuivan", en: "fried noodles" },
      { mn: "банш", latin: "bansh", en: "small dumplings" },
      { mn: "шөл", latin: "shöl", en: "soup" },
      { mn: "мах", latin: "makh", en: "meat" },
      { mn: "ногоо", latin: "nogoo", en: "vegetables" },
      { mn: "сүүтэй цай", latin: "süütei tsai", en: "milk tea" },
    ],
    examples: [
      { mn: "Би буузанд их дуртай.", latin: "Bi buuzand ikh durtai.", en: "I really like buuz." },
      { mn: "Энэ амттай байна.", latin: "Ene amttai baina.", en: "This is delicious." },
    ],
    quiz: quiz([
      q("md1", bi("Which dish is fried meat pastries?", "Аль нь шарсан махан бялуу вэ?"), [bi("хуушуур", "хуушуур"), bi("бууз", "бууз"), bi("шөл", "шөл")], 0),
      q("md2", bi("How do you say “This is delicious”?", "«This is delicious»-ийг хэрхэн хэлэх вэ?"), [bi("Энэ амттай байна.", "Энэ амттай байна."), bi("Энэ хэд вэ?", "Энэ хэд вэ?"), bi("Энэ мах.", "Энэ мах.")], 0),
    ]),
  },
);

export const orderingFood: Lesson = lesson(
  "ordering-food",
  bi("Ordering food", "Хоол захиалах"),
  bi("Asking for the menu, ordering, special requests and the bill.", "Цэс авах, захиалах, тусгай хүсэлт, тооцоо."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Polite requests often end in -аарай/-ээрэй (“please do…”) or -аач/-ээч (a softer “could you…”): Цэс өгөөч — “Could I have the menu?” To order, say what you'll have with авъя (“let me take”): Би цуйван авъя.\n\nIf you don't eat meat, say Би мах иддэггүй — “I don't eat meat.” At the end: Тооцоо өгөөрэй — “The bill, please.”",
          "Эелдэг хүсэлт ихэвчлэн -аарай/-ээрэй эсвэл зөөлөн -аач/-ээч нөхцөлөөр төгсдөг: Цэс өгөөч. Захиалахдаа авъя гэнэ: Би цуйван авъя.\n\nМах иддэггүй бол Би мах иддэггүй гэж хэлээрэй. Төгсгөлд нь: Тооцоо өгөөрэй.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "цэс", latin: "tses", en: "menu" },
      { mn: "авъя", latin: "avya", en: "I'll have, let me take" },
      { mn: "ус", latin: "us", en: "water" },
      { mn: "тооцоо", latin: "tootsoo", en: "the bill" },
      { mn: "халбага", latin: "khalbaga", en: "spoon" },
    ],
    examples: [
      { mn: "Цэс өгөөч.", latin: "Tses ögööch.", en: "Could I have the menu?" },
      { mn: "Нэг сүүтэй цай, хоёр бууз авъя.", latin: "Neg süütei tsai, khoyor buuz avya.", en: "One milk tea and two buuz, please." },
      { mn: "Би мах иддэггүй.", latin: "Bi makh iddeggüi.", en: "I don't eat meat." },
      { mn: "Тооцоо өгөөрэй.", latin: "Tootsoo ögöörei.", en: "The bill, please." },
    ],
    media: [
      commonsAudio(
        "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b1/LL-Q9246_%28mon%29-Swoopless-%D1%80%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD.wav/LL-Q9246_%28mon%29-Swoopless-%D1%80%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD.wav.mp3",
        bi("ресторан (restaurant), said by a native speaker", "ресторан — уугуул хэлтний дуудлага"),
        "Swoopless · CC0 · Lingua Libre / Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:LL-Q9246_(mon)-Swoopless-%D1%80%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD.wav",
      ),
    ],
    quiz: quiz([
      q("of1", bi("How do you ask for the bill?", "Тооцоогоо хэрхэн асуух вэ?"), [bi("Тооцоо өгөөрэй.", "Тооцоо өгөөрэй."), bi("Цэс өгөөч.", "Цэс өгөөч."), bi("Ус авъя.", "Ус авъя.")], 0),
      q("of2", bi("What does Би мах иддэггүй mean?", "Би мах иддэггүй гэж юу гэсэн утгатай вэ?"), [bi("I don't eat meat", "Би мах иддэггүй"), bi("I like meat", "Би махад дуртай"), bi("Where is the meat?", "Мах хаана байна?")], 0),
    ]),
  },
);
