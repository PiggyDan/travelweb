import type { Bi, Course, Lesson, Module } from "../types";
import {
  daysOfTheWeek,
  describingPeople,
  mongolianDishes,
  myFamily,
  orderingFood,
  stressAndRhythm,
  tellingTheTime,
} from "./mongolian-a1-part2";
import {
  a1Assessment,
  caseEndings,
  coloursAndSizes,
  courseReview,
  gettingAround,
  howMuchIsIt,
  myDay,
  theWeather,
  visitingAGer,
  wordOrder,
} from "./mongolian-a1-part3";
import { commonsAudio } from "./build";

/*
 * Mongolian for Beginners — A1.
 *
 * DRAFT CONTENT. Written as a starting structure and has NOT been reviewed by a qualified Mongolian
 * language teacher. Every page that shows it carries a draft notice. Transliterations are reading aids,
 * not an official romanization standard. No audio exists yet: `media` stays empty until real
 * recordings by a native speaker are uploaded. Modules 3–12 continue in mongolian-a1-part2/part3.
 */

const bi = (en: string, mn: string): Bi => ({ en, mn });

const welcome: Lesson = {
  slug: "welcome-to-mongolia",
  title: bi("Welcome to Mongolia", "Монголд тавтай морил"),
  summary: bi(
    "Where Mongolian is spoken, what this course covers, and how to study with it.",
    "Монгол хэлээр хаана ярьдаг, энэ сургалт юуг хамардаг, хэрхэн суралцах тухай.",
  ),
  minutes: 8,
  free: true,
  status: "draft",
  blocks: [
    {
      type: "image",
      src: "/images/terelj-steppe.jpg",
      alt: bi("Open steppe under a wide sky in Terelj", "Тэрэлжийн уудам тал нутаг"),
      caption: bi("Terelj, east of Ulaanbaatar", "Улаанбаатарын зүүн талд орших Тэрэлж"),
    },
    {
      type: "text",
      title: bi("A language of the steppe and the city", "Тал нутаг ба хотын хэл"),
      body: bi(
        "Mongolian is the official language of Mongolia, a country of about three and a half million people. The standard language is based on the Khalkha dialect, spoken by most people in the country and taught in schools.\n\nIn this course you'll learn the Mongolian spoken in Ulaanbaatar and across the country today: how to read it, how to say it, and how to use it in everyday situations.",
        "Монгол хэл бол гурван сая хагас орчим хүн амтай Монгол Улсын албан ёсны хэл юм. Утга зохиолын хэл нь ихэнх хүн ярьдаг, сургуульд заадаг Халх аялгуунд суурилдаг.\n\nЭнэ сургалтаар та өнөөдөр Улаанбаатар болон орон даяар ярьдаг монгол хэлийг уншиж, дуудаж, өдөр тутмын нөхцөлд хэрэглэж сурна.",
      ),
    },
    {
      type: "text",
      title: bi("Two scripts", "Хоёр бичиг"),
      body: bi(
        "Everyday Mongolian in Mongolia is written in the Cyrillic alphabet, with two extra letters (Ө and Ү). The traditional Mongolian script, written in vertical columns, is still taught in schools and used in art, ceremony and official seals.\n\nThis course uses Cyrillic. The traditional script has its own course on Steppeum Learn.",
        "Монгол Улсад өдөр тутам монгол хэлийг кирилл үсгээр бичдэг бөгөөд үүнд Ө, Ү гэсэн хоёр нэмэлт үсэг бий. Босоо мөрөөр бичдэг уламжлалт монгол бичгийг сургуульд заасаар байгаа бөгөөд урлаг, ёслол, албан тамга тэмдэгт хэрэглэдэг.\n\nЭнэ сургалт кирилл үсгийг ашиглана. Монгол бичгийн тусдаа сургалт Steppeum Learn-д бий.",
      ),
    },
    {
      type: "note",
      body: bi(
        "How to study: each lesson has an explanation, key words, example sentences and a short quiz. Say every word out loud. When recordings are added, listen first, then repeat.",
        "Хэрхэн суралцах вэ: хичээл бүр тайлбар, гол үгс, жишээ өгүүлбэр, богино сорилтой. Үг бүрийг чангаар хэлж үзээрэй. Бичлэг нэмэгдсэний дараа эхлээд сонсоод, дараа нь давтаарай.",
      ),
    },
  ],
  vocabulary: [
    { mn: "Монгол", latin: "Mongol", en: "Mongolia; Mongolian" },
    { mn: "монгол хэл", latin: "mongol khel", en: "the Mongolian language" },
    { mn: "Улаанбаатар", latin: "Ulaanbaatar", en: "Ulaanbaatar (the capital)" },
    { mn: "тавтай морил", latin: "tavtai moril", en: "welcome" },
  ],
  examples: [
    { mn: "Монголд тавтай морил!", latin: "Mongold tavtai moril!", en: "Welcome to Mongolia!" },
    { mn: "Би монгол хэл сурч байна.", latin: "Bi mongol khel surch baina.", en: "I am learning Mongolian." },
  ],
  media: [
    commonsAudio(
      "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/LL-Q9246_%28mon%29-Swoopless-%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB.wav/LL-Q9246_%28mon%29-Swoopless-%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB.wav.mp3",
      bi("Монгол (Mongol), said by a native speaker", "Монгол — уугуул хэлтний дуудлага"),
      "Swoopless · CC0 · Lingua Libre / Wikimedia Commons",
      "https://commons.wikimedia.org/wiki/File:LL-Q9246_%28mon%29-Swoopless-%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB.wav",
    ),
    commonsAudio(
      "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/45/LL-Q9246_%28mon%29-Swoopless-%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB_%D0%A3%D0%BB%D1%81.wav/LL-Q9246_%28mon%29-Swoopless-%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB_%D0%A3%D0%BB%D1%81.wav.mp3",
      bi("Монгол Улс (Mongolia, the country)", "Монгол Улс — уугуул хэлтний дуудлага"),
      "Swoopless · CC0 · Lingua Libre / Wikimedia Commons",
      "https://commons.wikimedia.org/wiki/File:LL-Q9246_%28mon%29-Swoopless-%D0%9C%D0%BE%D0%BD%D0%B3%D0%BE%D0%BB_%D0%A3%D0%BB%D1%81.wav",
    ),
  ],
  resources: [],
  quiz: {
    title: bi("Check your understanding", "Ойлголтоо шалгаарай"),
    passPercent: 60,
    questions: [
      {
        id: "q1",
        prompt: bi("Which alphabet is used for everyday Mongolian in Mongolia?", "Монгол Улсад өдөр тутам монгол хэлийг ямар үсгээр бичдэг вэ?"),
        options: [bi("Latin", "Латин"), bi("Cyrillic", "Кирилл"), bi("Arabic", "Араб")],
        answer: 1,
      },
      {
        id: "q2",
        prompt: bi("What does “тавтай морил” mean?", "“Тавтай морил” гэдэг ямар утгатай вэ?"),
        options: [bi("Goodbye", "Баяртай"), bi("Thank you", "Баярлалаа"), bi("Welcome", "Тавтай морил")],
        answer: 2,
      },
      {
        id: "q3",
        prompt: bi("Which two letters does Mongolian Cyrillic add?", "Монгол кирилл үсэгт ямар хоёр үсэг нэмэгддэг вэ?"),
        options: [bi("Ө and Ү", "Ө ба Ү"), bi("Ъ and Ь", "Ъ ба Ь"), bi("Щ and Ё", "Щ ба Ё")],
        answer: 0,
      },
    ],
  },
};

const howWritten: Lesson = {
  slug: "how-mongolian-is-written",
  title: bi("How Mongolian is written", "Монгол хэлийг хэрхэн бичдэг вэ"),
  summary: bi(
    "Reading direction, capital letters and the shape of a Mongolian word.",
    "Унших чиглэл, том үсэг, монгол үгийн бүтэц.",
  ),
  minutes: 10,
  free: true,
  status: "draft",
  blocks: [
    {
      type: "text",
      title: bi("Left to right, like English", "Англи хэлний адил зүүнээс баруун тийш"),
      body: bi(
        "Cyrillic Mongolian is read left to right, in horizontal lines. Sentences start with a capital letter and end with a full stop or question mark, just as in English.\n\nNames of people and places start with a capital letter: Улаанбаатар, Болд. Names of languages and nationalities usually don't: монгол хэл, “the Mongolian language”.",
        "Кирилл үсгээр бичсэн монгол бичвэрийг хэвтээ мөрөөр зүүнээс баруун тийш уншдаг. Өгүүлбэр том үсгээр эхэлж, цэг эсвэл асуултын тэмдгээр төгсдөг.\n\nХүн, газрын нэрийг том үсгээр эхлүүлдэг: Улаанбаатар, Болд. Харин хэл, үндэстний нэрийг ихэвчлэн жижиг үсгээр бичдэг: монгол хэл.",
      ),
    },
    {
      type: "text",
      title: bi("Words grow at the end", "Үг төгсгөлөөрөө өргөждөг"),
      body: bi(
        "Mongolian builds meaning by adding endings to a word. Гэр means “ger, home”; гэрт means “at home”. You don't need to learn the endings yet: just notice that the beginning of a word stays the same while the end changes.",
        "Монгол хэлэнд үгийн төгсгөлд нөхцөл залгаж утгыг бүтээдэг. Гэр гэдэг нь “гэр, орон байр”, гэрт гэдэг нь “гэрт нь, гэртээ”. Одоохондоо нөхцөлүүдийг цээжлэх шаардлагагүй: үгийн эхлэл хэвээр үлдэж, төгсгөл нь өөрчлөгддөгийг анзаараарай.",
      ),
    },
    {
      type: "image",
      src: "/images/ger-terelj.jpg",
      alt: bi("A white ger on green grassland", "Ногоон талд буусан цагаан гэр"),
      caption: bi("Гэр (ger): the traditional felt dwelling, and the everyday word for home", "Гэр: уламжлалт эсгий орон байр, мөн “гэр орон” гэсэн өдөр тутмын үг"),
    },
  ],
  vocabulary: [
    { mn: "гэр", latin: "ger", en: "ger; home" },
    { mn: "гэрт", latin: "gert", en: "at home; in the ger" },
    { mn: "үг", latin: "üg", en: "word" },
    { mn: "үсэг", latin: "üseg", en: "letter (of the alphabet)" },
  ],
  examples: [
    { mn: "Би гэртээ байна.", latin: "Bi gertee baina.", en: "I am at home." },
    { mn: "Энэ үг юу гэсэн утгатай вэ?", latin: "Ene üg yuu gesen utgatai ve?", en: "What does this word mean?" },
  ],
  media: [],
  resources: [],
  quiz: {
    title: bi("Quick check", "Түргэн шалгалт"),
    passPercent: 60,
    questions: [
      {
        id: "q1",
        prompt: bi("In which direction is Cyrillic Mongolian read?", "Кирилл монгол бичвэрийг аль чиглэлд уншдаг вэ?"),
        options: [bi("Right to left", "Баруунаас зүүн тийш"), bi("Left to right", "Зүүнээс баруун тийш"), bi("Top to bottom", "Дээрээс доош")],
        answer: 1,
      },
      {
        id: "q2",
        prompt: bi("What does “гэр” mean?", "“Гэр” гэдэг юу гэсэн үг вэ?"),
        options: [bi("Horse", "Морь"), bi("Ger; home", "Гэр, орон байр"), bi("Word", "Үг")],
        answer: 1,
      },
    ],
  },
};

const alphabet: Lesson = {
  slug: "the-cyrillic-alphabet",
  title: bi("The Mongolian Cyrillic alphabet", "Монгол кирилл цагаан толгой"),
  summary: bi("All 35 letters, with an approximate sound for each.", "35 үсэг бүрийн ойролцоо дуудлагатай."),
  minutes: 15,
  free: true,
  status: "draft",
  blocks: [
    {
      type: "text",
      body: bi(
        "The Mongolian Cyrillic alphabet has 35 letters: the 33 letters of the Russian alphabet plus Ө and Ү. A few letters (К, Ф, Щ) appear mainly in words borrowed from other languages.\n\nThe sounds below are approximations for English speakers. Mongolian sounds are best learned by listening to a native speaker: recordings will be added to this lesson.",
        "Монгол кирилл цагаан толгой 35 үсэгтэй: орос цагаан толгойн 33 үсэг дээр Ө, Ү нэмэгдсэн. К, Ф, Щ зэрэг цөөн үсэг голдуу харь гаралтай үгэнд гардаг.\n\nДоорх дуудлага нь англи хэлтэй суралцагчдад зориулсан ойролцоо тайлбар юм. Монгол авиаг уугуул хэлтний дуудлагаас сонсож сурах нь хамгийн зөв: бичлэгийг энэ хичээлд нэмнэ.",
      ),
    },
    {
      type: "letters",
      title: bi("The 35 letters", "35 үсэг"),
      items: [
        { letter: "А а", latin: "a", hint: bi("as in “father”", "“father” дахь a") },
        { letter: "Б б", latin: "b" },
        { letter: "В в", latin: "v / w", hint: bi("softer than English v, close to w", "англи v-ээс зөөлөн, w-д ойр") },
        { letter: "Г г", latin: "g" },
        { letter: "Д д", latin: "d" },
        { letter: "Е е", latin: "ye / yö" },
        { letter: "Ё ё", latin: "yo" },
        { letter: "Ж ж", latin: "j", hint: bi("as in “jam”", "“jam” дахь j") },
        { letter: "З з", latin: "dz", hint: bi("as in “adze”", "“adze” дахь dz") },
        { letter: "И и", latin: "i", hint: bi("as in “machine”", "“machine” дахь i") },
        { letter: "Й й", latin: "i (short)" },
        { letter: "К к", latin: "k", hint: bi("mainly in loanwords", "голдуу харь гаралтай үгэнд") },
        { letter: "Л л", latin: "l", hint: bi("breathier than English l, often compared to Welsh “ll”", "англи l-ээс амьсгалтай, уэльс “ll”-тэй зүйрлэдэг") },
        { letter: "М м", latin: "m" },
        { letter: "Н н", latin: "n" },
        { letter: "О о", latin: "o", hint: bi("open, as in British “hot”", "британи “hot” дахь o") },
        { letter: "Ө ө", latin: "ö", hint: bi("rounded front vowel, not in English", "англи хэлэнд байхгүй эгшиг") },
        { letter: "П п", latin: "p" },
        { letter: "Р р", latin: "r", hint: bi("rolled or tapped", "төрөлхийн хэлээрээ эргүүлж дуудна") },
        { letter: "С с", latin: "s" },
        { letter: "Т т", latin: "t" },
        { letter: "У у", latin: "u", hint: bi("as in “put”", "“put” дахь u") },
        { letter: "Ү ү", latin: "ü", hint: bi("rounded front vowel, not in English", "англи хэлэнд байхгүй эгшиг") },
        { letter: "Ф ф", latin: "f", hint: bi("mainly in loanwords", "голдуу харь гаралтай үгэнд") },
        { letter: "Х х", latin: "kh", hint: bi("as in Scottish “loch”", "шотланд “loch” дахь ch") },
        { letter: "Ц ц", latin: "ts" },
        { letter: "Ч ч", latin: "ch" },
        { letter: "Ш ш", latin: "sh" },
        { letter: "Щ щ", latin: "shch", hint: bi("mainly in loanwords", "голдуу харь гаралтай үгэнд") },
        { letter: "Ъ ъ", latin: "—", hint: bi("hard sign, no sound of its own", "хатуугийн тэмдэг, өөрийн авиагүй") },
        { letter: "Ы ы", latin: "ii", hint: bi("a long “i” sound after back-vowel words", "эр үгэнд гарах урт “и” авиа") },
        { letter: "Ь ь", latin: "i (soft)", hint: bi("soft sign, softens the consonant before it", "зөөлний тэмдэг, өмнөх гийгүүлэгчийг зөөлрүүлнэ") },
        { letter: "Э э", latin: "e", hint: bi("as in “bed”", "“bed” дахь e") },
        { letter: "Ю ю", latin: "yu / yü" },
        { letter: "Я я", latin: "ya" },
      ],
    },
    {
      type: "note",
      body: bi(
        "Don't try to memorise all 35 today. Start with the seven vowels in the next lesson: they shape every Mongolian word.",
        "Өнөөдөр 35 үсгийг бүгдийг цээжлэх гэж бүү яар. Дараагийн хичээлийн долоон эгшгээс эхлээрэй: эдгээр нь монгол үг бүрийн хэлбэрийг тодорхойлдог.",
      ),
    },
  ],
  vocabulary: [
    { mn: "цагаан толгой", latin: "tsagaan tolgoi", en: "alphabet", note: bi("literally “white head”", "шууд утга нь “цагаан толгой”") },
    { mn: "эгшиг", latin: "egshig", en: "vowel" },
    { mn: "гийгүүлэгч", latin: "giiguulegch", en: "consonant" },
  ],
  examples: [{ mn: "Би цагаан толгой сурч байна.", latin: "Bi tsagaan tolgoi surch baina.", en: "I am learning the alphabet." }],
  media: [],
  resources: [],
  quiz: {
    title: bi("Letters check", "Үсгийн шалгалт"),
    passPercent: 60,
    questions: [
      {
        id: "q1",
        prompt: bi("How many letters does the Mongolian Cyrillic alphabet have?", "Монгол кирилл цагаан толгой хэдэн үсэгтэй вэ?"),
        options: [bi("26", "26"), bi("33", "33"), bi("35", "35")],
        answer: 2,
      },
      {
        id: "q2",
        prompt: bi("Which letter sounds like the “ch” in Scottish “loch”?", "Аль үсэг шотланд “loch” үгийн “ch”-тэй төстэй вэ?"),
        options: [bi("Х", "Х"), bi("Ч", "Ч"), bi("Ц", "Ц")],
        answer: 0,
      },
      {
        id: "q3",
        prompt: bi("What does “цагаан толгой” mean?", "“Цагаан толгой” гэдэг юу вэ?"),
        options: [bi("Vowel", "Эгшиг"), bi("Alphabet", "Цагаан толгой (үсгийн дараалал)"), bi("Word", "Үг")],
        answer: 1,
      },
    ],
  },
};

const vowels: Lesson = {
  slug: "vowels-and-vowel-harmony",
  title: bi("Vowels and vowel harmony", "Эгшиг ба эгшгийн зохицол"),
  summary: bi(
    "The seven vowels and the rule that groups them: one of the keys to Mongolian.",
    "Долоон эгшиг ба тэдгээрийг бүлэглэдэг зүй тогтол — монгол хэлний гол түлхүүрийн нэг.",
  ),
  minutes: 14,
  free: true,
  status: "draft",
  blocks: [
    {
      type: "letters",
      title: bi("The seven vowels", "Долоон эгшиг"),
      items: [
        { letter: "А", latin: "a", hint: bi("back vowel", "эр эгшиг") },
        { letter: "О", latin: "o", hint: bi("back vowel", "эр эгшиг") },
        { letter: "У", latin: "u", hint: bi("back vowel", "эр эгшиг") },
        { letter: "Э", latin: "e", hint: bi("front vowel", "эм эгшиг") },
        { letter: "Ө", latin: "ö", hint: bi("front vowel", "эм эгшиг") },
        { letter: "Ү", latin: "ü", hint: bi("front vowel", "эм эгшиг") },
        { letter: "И", latin: "i", hint: bi("neutral", "саармаг эгшиг") },
      ],
    },
    {
      type: "text",
      title: bi("Vowel harmony", "Эгшгийн зохицол"),
      body: bi(
        "Mongolian vowels fall into two groups. Back vowels (А, О, У) are traditionally called “masculine”; front vowels (Э, Ө, Ү) are called “feminine”. И is neutral and can appear with either group.\n\nA native Mongolian word normally uses vowels from only one group: сайн (good) has back vowels; гэр (home) and өдөр (day) have front vowels. Endings change their vowels to match the word: гэрт (at home) but байранд (in the building).\n\nYou'll meet this rule in every lesson. For now, practise sorting words by the vowels they contain.",
        "Монгол хэлний эгшиг хоёр бүлэгт хуваагддаг. А, О, У-г эр эгшиг, Э, Ө, Ү-г эм эгшиг гэдэг. И нь саармаг бөгөөд аль ч бүлэгтэй хамт орж болно.\n\nМонгол үг ихэвчлэн зөвхөн нэг бүлгийн эгшигтэй байдаг: сайн гэдэг эр үг; гэр, өдөр гэдэг эм үг. Нөхцөл нь үгийн эгшигтэй зохицож өөрчлөгддөг.\n\nЭнэ зүй тогтол хичээл бүрт гарна. Одоохондоо үгсийг эгшгээр нь ангилж дасгал хийгээрэй.",
      ),
    },
    {
      type: "note",
      body: bi(
        "Long vowels are written double: аа, ээ, оо, уу, өө, үү, as in аав (father) and ээж (mother). Hold a long vowel for about twice as long.",
        "Урт эгшгийг давхарлаж бичдэг: аа, ээ, оо, уу, өө, үү. Жишээ нь аав, ээж. Урт эгшгийг богино эгшгээс хоёр дахин удаан дуудна.",
      ),
    },
  ],
  vocabulary: [
    { mn: "сайн", latin: "sain", en: "good" },
    { mn: "морь", latin: "mori", en: "horse" },
    { mn: "ус", latin: "us", en: "water" },
    { mn: "гэр", latin: "ger", en: "ger; home" },
    { mn: "өдөр", latin: "ödör", en: "day" },
    { mn: "үнэ", latin: "üne", en: "price" },
    { mn: "аав", latin: "aav", en: "father" },
    { mn: "ээж", latin: "eej", en: "mother" },
  ],
  examples: [
    { mn: "Өнөөдөр сайн өдөр.", latin: "Önöödör sain ödör.", en: "Today is a good day." },
    { mn: "Энэ морь сайн.", latin: "Ene mori sain.", en: "This horse is good." },
  ],
  media: [],
  resources: [],
  quiz: {
    title: bi("Sort the vowels", "Эгшгийг ангил"),
    passPercent: 60,
    questions: [
      {
        id: "q1",
        prompt: bi("Which group are А, О and У in?", "А, О, У аль бүлэгт багтдаг вэ?"),
        options: [bi("Back (masculine) vowels", "Эр эгшиг"), bi("Front (feminine) vowels", "Эм эгшиг"), bi("Neutral", "Саармаг")],
        answer: 0,
      },
      {
        id: "q2",
        prompt: bi("Which vowel is neutral?", "Аль эгшиг саармаг вэ?"),
        options: [bi("Ү", "Ү"), bi("И", "И"), bi("О", "О")],
        answer: 1,
      },
      {
        id: "q3",
        prompt: bi("“өдөр” (day) uses which kind of vowels?", "“Өдөр” ямар эгшигтэй үг вэ?"),
        options: [bi("Back vowels", "Эр эгшиг"), bi("Front vowels", "Эм эгшиг")],
        answer: 1,
      },
      {
        id: "q4",
        prompt: bi("How is a long vowel written?", "Урт эгшгийг хэрхэн бичдэг вэ?"),
        options: [bi("With an accent", "Өргөлтийн тэмдгээр"), bi("With the letter doubled", "Давхарлаж"), bi("In capitals", "Том үсгээр")],
        answer: 1,
      },
    ],
  },
};

const newSounds: Lesson = {
  slug: "sounds-new-to-english-speakers",
  title: bi("Sounds new to English speakers", "Англи хэлтэнд шинэ авиа"),
  summary: bi("Х, Л, Ө, Ү and long vowels: the sounds that need the most practice.", "Х, Л, Ө, Ү ба урт эгшиг: хамгийн их дасгал шаарддаг авиа."),
  minutes: 12,
  free: false,
  status: "draft",
  blocks: [
    {
      type: "text",
      body: bi(
        "Most Mongolian consonants are close to English ones. A handful are not, and getting them right makes you much easier to understand.\n\nХ is made at the back of the mouth, like the “ch” in Scottish “loch” or German “Bach”. Л is breathier than English l: keep the tongue in the l position and let air flow past the sides. Ө and Ү are rounded vowels like German ö and ü: say “e” or “i” while rounding your lips.",
        "Монгол хэлний ихэнх гийгүүлэгч англи хэлнийхтэй ойролцоо. Харин цөөн хэдэн нь өөр бөгөөд тэдгээрийг зөв дуудах нь таныг ойлгоход ихээхэн тусална.\n\nХ авиаг амны арын хэсэгт гаргадаг. Л нь англи l-ээс илүү амьсгалтай: хэлээ l-ийн байрлалд байлгаад агаарыг хажуугаар нь гаргана. Ө, Ү нь уруулаа дугуйлж дууддаг эгшиг.",
      ),
    },
  ],
  vocabulary: [
    { mn: "хот", latin: "khot", en: "city" },
    { mn: "хүн", latin: "khün", en: "person" },
    { mn: "сүү", latin: "süü", en: "milk" },
    { mn: "нөхөр", latin: "nökhör", en: "husband; friend" },
  ],
  examples: [{ mn: "Улаанбаатар том хот.", latin: "Ulaanbaatar tom khot.", en: "Ulaanbaatar is a big city." }],
  media: [],
  resources: [],
};

const hello: Lesson = {
  slug: "hello-how-are-you",
  title: bi("Hello and how are you", "Мэндчилгээ"),
  summary: bi("The everyday greeting, its reply, and a casual version for friends.", "Өдөр тутмын мэндчилгээ, хариулт, найз нөхдийн хоорондох хувилбар."),
  minutes: 10,
  free: true,
  status: "draft",
  blocks: [
    {
      type: "image",
      src: "/images/nomads-moving.jpg",
      alt: bi("A herding family moving camp across the steppe", "Нүүдэллэж буй малчин айл"),
    },
    {
      type: "text",
      title: bi("Сайн байна уу?", "Сайн байна уу?"),
      body: bi(
        "The most common greeting is Сайн байна уу? It works as both “hello” and “how are you?”. The usual reply is Сайн, which means “good”, followed by the same question back: Сайн, та сайн байна уу?\n\nWith friends and people your own age you'll also hear the shorter Сайн уу?",
        "Хамгийн түгээмэл мэндчилгээ бол “Сайн байна уу?”. Энэ нь “сайн уу” болон “та яаж байна” гэсэн утгыг хоёуланг нь илэрхийлдэг. Ихэвчлэн “Сайн” гэж хариулаад “Та сайн байна уу?” гэж эргүүлэн асуудаг.\n\nНайз нөхөд, үе тэнгийнхний хооронд товч “Сайн уу?” гэж хэлдэг.",
      ),
    },
    {
      type: "note",
      body: bi(
        "Та is the polite “you”, for people older than you, strangers and anyone in a formal setting. Чи is the familiar “you”, for close friends, family and children. When in doubt, use Та.",
        "“Та” нь хүндэтгэлийн хэлбэр бөгөөд ахмад, танихгүй хүн, албан ёсны нөхцөлд хэрэглэнэ. “Чи” нь дотно найз, гэр бүл, хүүхдэд хэрэглэнэ. Эргэлзвэл “Та” гэж хэлээрэй.",
      ),
    },
  ],
  vocabulary: [
    { mn: "Сайн байна уу?", latin: "Sain baina uu?", en: "Hello / How are you? (polite)" },
    { mn: "Сайн уу?", latin: "Sain uu?", en: "Hi (casual)" },
    { mn: "Сайн", latin: "Sain", en: "Good (the usual reply)" },
    { mn: "та", latin: "ta", en: "you (polite)" },
    { mn: "чи", latin: "chi", en: "you (familiar)" },
    { mn: "Юу байна?", latin: "Yuu baina?", en: "What's new? (casual)" },
  ],
  examples: [
    { mn: "Сайн байна уу?", latin: "Sain baina uu?", en: "Hello, how are you?" },
    { mn: "Сайн, та сайн байна уу?", latin: "Sain, ta sain baina uu?", en: "Good, and how are you?" },
    { mn: "Сайн уу, Болд!", latin: "Sain uu, Bold!", en: "Hi, Bold!" },
  ],
  media: [],
  resources: [],
  quiz: {
    title: bi("Greetings check", "Мэндчилгээний шалгалт"),
    passPercent: 60,
    questions: [
      {
        id: "q1",
        prompt: bi("Someone says “Сайн байна уу?”. What's the usual reply?", "Хэн нэгэн “Сайн байна уу?” гэвэл ихэвчлэн юу гэж хариулдаг вэ?"),
        options: [bi("Баяртай", "Баяртай"), bi("Сайн, та сайн байна уу?", "Сайн, та сайн байна уу?"), bi("Уучлаарай", "Уучлаарай")],
        answer: 1,
      },
      {
        id: "q2",
        prompt: bi("Which “you” should you use with an older stranger?", "Ахмад, танихгүй хүнд ямар хэлбэр хэрэглэх вэ?"),
        options: [bi("Чи", "Чи"), bi("Та", "Та")],
        answer: 1,
        explanation: bi("Та is the polite form.", "“Та” бол хүндэтгэлийн хэлбэр."),
      },
      {
        id: "q3",
        prompt: bi("Which greeting is casual?", "Аль мэндчилгээ нь энгийн, дотно хэлбэр вэ?"),
        options: [bi("Сайн байна уу?", "Сайн байна уу?"), bi("Сайн уу?", "Сайн уу?")],
        answer: 1,
      },
    ],
  },
};

const introduce: Lesson = {
  slug: "introducing-yourself",
  title: bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  summary: bi("Say your name, ask someone theirs, and say where you're from.", "Нэрээ хэлэх, бусдын нэрийг асуух, хаанаас ирснээ хэлэх."),
  minutes: 12,
  free: false,
  status: "draft",
  blocks: [
    {
      type: "text",
      body: bi(
        "To ask someone's name politely, say Таны нэр хэн бэ? (literally “Your name is who?”). Answer with Миний нэр … (My name is …) or Намайг … гэдэг (I'm called …).\n\nTo say where you're from: Би Англиас ирсэн (I came from England). The ending -аас / -ээс means “from”, and its vowel follows vowel harmony.",
        "Хэн нэгний нэрийг эелдгээр асуухдаа “Таны нэр хэн бэ?” гэнэ. “Миний нэр …” эсвэл “Намайг … гэдэг” гэж хариулна.\n\nХаанаас ирснээ хэлэхдээ: “Би Англиас ирсэн”. “-аас / -ээс” нөхцөл нь “-аас” гэсэн утгатай бөгөөд эгшиг нь зохицлоор өөрчлөгддөг.",
      ),
    },
  ],
  vocabulary: [
    { mn: "Таны нэр хэн бэ?", latin: "Tany ner khen be?", en: "What is your name? (polite)" },
    { mn: "Миний нэр …", latin: "Minii ner …", en: "My name is …" },
    { mn: "Намайг … гэдэг.", latin: "Namaig … gedeg.", en: "I'm called …" },
    { mn: "Танилцсандаа баяртай байна.", latin: "Tanilstsandaa bayartai baina.", en: "Nice to meet you." },
    { mn: "Та хаанаас ирсэн бэ?", latin: "Ta khaanaas irsen be?", en: "Where are you from?" },
  ],
  examples: [
    { mn: "Миний нэр Сараа.", latin: "Minii ner Saraa.", en: "My name is Saraa." },
    { mn: "Би Англиас ирсэн.", latin: "Bi Angliias irsen.", en: "I'm from England." },
  ],
  media: [],
  resources: [],
};

const thanks: Lesson = {
  slug: "thank-you-sorry-goodbye",
  title: bi("Thank you, sorry, goodbye", "Баярлалаа, уучлаарай, баяртай"),
  summary: bi("The polite words you'll use every day.", "Өдөр бүр хэрэглэх эелдэг үгс."),
  minutes: 10,
  free: false,
  status: "draft",
  blocks: [
    {
      type: "text",
      body: bi(
        "Баярлалаа (thank you) is one of the most useful words you can learn. A common reply is Зүгээр, зүгээр (“it's fine, no problem”). Уучлаарай means both “sorry” and “excuse me”. To say goodbye, use Баяртай, or Дараа уулзъя (see you later).",
        "“Баярлалаа” бол хамгийн хэрэгтэй үгсийн нэг. Ихэвчлэн “Зүгээр, зүгээр” гэж хариулдаг. “Уучлаарай” нь уучлал гуйх, анхаарал татах хоёр утгатай. Салах ёс гүйцэтгэхдээ “Баяртай” эсвэл “Дараа уулзъя” гэнэ.",
      ),
    },
  ],
  vocabulary: [
    { mn: "Баярлалаа", latin: "Bayarlalaa", en: "Thank you" },
    { mn: "Зүгээр", latin: "Zügeer", en: "It's fine; no problem" },
    { mn: "Уучлаарай", latin: "Uuchlaarai", en: "Sorry; excuse me" },
    { mn: "Баяртай", latin: "Bayartai", en: "Goodbye" },
    { mn: "Дараа уулзъя", latin: "Daraa uulzya", en: "See you later" },
  ],
  examples: [
    { mn: "Баярлалаа! — Зүгээр, зүгээр.", latin: "Bayarlalaa! — Zügeer, zügeer.", en: "Thank you! — No problem." },
    { mn: "Баяртай, дараа уулзъя!", latin: "Bayartai, daraa uulzya!", en: "Goodbye, see you later!" },
  ],
  media: [
    commonsAudio(
      "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/44/LL-Q9246_%28mon%29-Swoopless-%D0%B1%D0%B0%D1%8F%D1%80%D0%BB%D0%B0%D0%BB%D0%B0%D0%B0.wav/LL-Q9246_%28mon%29-Swoopless-%D0%B1%D0%B0%D1%8F%D1%80%D0%BB%D0%B0%D0%BB%D0%B0%D0%B0.wav.mp3",
      bi("баярлалаа (thank you), said by a native speaker", "баярлалаа — уугуул хэлтний дуудлага"),
      "Swoopless · CC0 · Lingua Libre / Wikimedia Commons",
      "https://commons.wikimedia.org/wiki/File:LL-Q9246_%28mon%29-Swoopless-%D0%B1%D0%B0%D1%8F%D1%80%D0%BB%D0%B0%D0%BB%D0%B0%D0%B0.wav",
    ),
  ],
  resources: [],
};

const numbers: Lesson = {
  slug: "numbers-one-to-ten",
  title: bi("Numbers 1–10 and beyond", "1–10 хүртэлх тоо"),
  summary: bi("Count to ten, then build 11–20 and the round numbers.", "Арав хүртэл тоолж, 11–20 болон бүхэл тоонуудыг бүтээх."),
  minutes: 14,
  free: false,
  status: "draft",
  blocks: [
    {
      type: "letters",
      title: bi("One to ten", "Нэгээс арав"),
      items: [
        { letter: "1 нэг", latin: "neg" },
        { letter: "2 хоёр", latin: "khoyor" },
        { letter: "3 гурав", latin: "gurav" },
        { letter: "4 дөрөв", latin: "döröv" },
        { letter: "5 тав", latin: "tav" },
        { letter: "6 зургаа", latin: "zurgaa" },
        { letter: "7 долоо", latin: "doloo" },
        { letter: "8 найм", latin: "naim" },
        { letter: "9 ес", latin: "yes" },
        { letter: "10 арав", latin: "arav" },
      ],
    },
    {
      type: "text",
      body: bi(
        "From 11, numbers are built by joining words: арван нэг (11) is “ten one”. Notice that арав becomes арван when another number follows it. Some round numbers to learn: хорь (20), гуч (30), зуу (100), мянга (1,000).",
        "11-ээс эхлэн тоог үг нийлүүлж бүтээдэг: арван нэг. Араас нь тоо орвол “арав” нь “арван” болдгийг анзаараарай. Бүхэл тоо: хорь (20), гуч (30), зуу (100), мянга (1000).",
      ),
    },
  ],
  vocabulary: [
    { mn: "арван нэг", latin: "arvan neg", en: "eleven" },
    { mn: "хорь", latin: "khori", en: "twenty" },
    { mn: "гуч", latin: "guch", en: "thirty" },
    { mn: "зуу", latin: "zuu", en: "one hundred" },
    { mn: "мянга", latin: "myanga", en: "one thousand" },
    { mn: "тоо", latin: "too", en: "number" },
  ],
  examples: [{ mn: "Энэ хэд вэ? — Мянган төгрөг.", latin: "Ene khed ve? — Myangan tögrög.", en: "How much is this? — One thousand tögrög." }],
  media: [],
  resources: [],
};

const modules: Module[] = [
  {
    slug: "introduction-to-mongolia",
    number: 1,
    title: bi("Introduction to Mongolia", "Монгол орны танилцуулга"),
    summary: bi("The country, the language and how this course works.", "Улс орон, хэл, энэ сургалт хэрхэн явагдах тухай."),
    lessons: [welcome, howWritten],
  },
  {
    slug: "mongolian-alphabet",
    number: 2,
    title: bi("Mongolian Alphabet", "Монгол цагаан толгой"),
    summary: bi("All 35 Cyrillic letters and the vowel system.", "Кирилл 35 үсэг ба эгшгийн тогтолцоо."),
    lessons: [alphabet, vowels],
  },
  {
    slug: "pronunciation",
    number: 3,
    title: bi("Pronunciation", "Дуудлага"),
    summary: bi("The sounds that need the most practice, and long vowels.", "Хамгийн их дасгал шаарддаг авиа ба урт эгшиг."),
    lessons: [newSounds, stressAndRhythm],
  },
  {
    slug: "greetings",
    number: 4,
    title: bi("Greetings", "Мэндчилгээ"),
    summary: bi("Say hello, introduce yourself and be polite.", "Мэндлэх, өөрийгөө танилцуулах, эелдэг харилцах."),
    lessons: [hello, introduce, thanks],
  },
  {
    slug: "numbers-and-time",
    number: 5,
    title: bi("Numbers and Time", "Тоо ба цаг"),
    summary: bi("Count, tell the time and talk about days.", "Тоолох, цаг хэлэх, өдрүүдийн тухай ярих."),
    lessons: [numbers, tellingTheTime, daysOfTheWeek],
  },
  {
    slug: "people-and-family",
    number: 6,
    title: bi("People and Family", "Хүмүүс ба гэр бүл"),
    summary: bi("Family members, ages and describing people.", "Гэр бүлийн гишүүд, нас, хүнийг тодорхойлох."),
    lessons: [myFamily, describingPeople],
  },
  {
    slug: "food-and-restaurants",
    number: 7,
    title: bi("Food and Restaurants", "Хоол ба зоогийн газар"),
    summary: bi("Mongolian dishes, ordering and paying.", "Монгол хоол, захиалах, төлбөр төлөх."),
    lessons: [mongolianDishes, orderingFood],
  },
  {
    slug: "shopping",
    number: 8,
    title: bi("Shopping", "Дэлгүүр хэсэх"),
    summary: bi("Prices, sizes and colours at the market.", "Зах дээрх үнэ, хэмжээ, өнгө."),
    lessons: [howMuchIsIt, coloursAndSizes],
  },
  {
    slug: "daily-conversations",
    number: 9,
    title: bi("Daily Conversations", "Өдөр тутмын яриа"),
    summary: bi("Routines, weather and making plans.", "Өдөр тутмын хэвшил, цаг агаар, төлөвлөгөө гаргах."),
    lessons: [myDay, theWeather],
  },
  {
    slug: "travel-in-mongolia",
    number: 10,
    title: bi("Travel in Mongolia", "Монголоор аялах"),
    summary: bi("Directions, transport and staying with a herding family.", "Чиглэл, тээвэр, малчин айлд зочлох."),
    lessons: [gettingAround, visitingAGer],
  },
  {
    slug: "grammar-foundations",
    number: 11,
    title: bi("Grammar Foundations", "Дүрмийн үндэс"),
    summary: bi("Word order, case endings and the basic verb forms.", "Үгийн дараалал, тийн ялгал, үйл үгийн үндсэн хэлбэр."),
    lessons: [wordOrder, caseEndings],
  },
  {
    slug: "final-assessment",
    number: 12,
    title: bi("Final Assessment", "Төгсөлтийн шалгалт"),
    summary: bi("Review everything and take the A1 assessment.", "Бүгдийг давтаж, A1 шалгалт өгөх."),
    lessons: [courseReview, a1Assessment],
  },
];

export const mongolianA1: Course = {
  slug: "mongolian-for-beginners-a1",
  category: "language",
  level: "A1",
  status: "published",
  review: "draft",
  featured: true,
  title: bi("Mongolian for Beginners — A1", "Монгол хэлний анхан шат — A1"),
  subtitle: bi(
    "Read Cyrillic, say your first phrases and get by in everyday situations.",
    "Кирилл үсэг уншиж, анхны үг хэллэгээ хэлж, өдөр тутмын нөхцөлд харилцаж сурна.",
  ),
  description: bi(
    "A structured first course in Mongolian for complete beginners. Twelve modules take you from the alphabet and pronunciation to greetings, numbers, food, shopping and travel, finishing with an A1 assessment. Explanations are available in English and Mongolian.",
    "Монгол хэлийг тэгээс эхлэн сурч буй хүмүүст зориулсан бүтэцтэй анхан шатны сургалт. Арван хоёр бүлэг нь цагаан толгой, дуудлагаас эхлээд мэндчилгээ, тоо, хоол, дэлгүүр, аялал хүртэл хамарч, A1 шалгалтаар төгсөнө. Тайлбарыг англи, монгол хэлээр уншиж болно.",
  ),
  image: "/images/naadam-musicians.jpg",
  imageAlt: bi("Musicians in traditional dress at Naadam", "Наадмын үеэр уламжлалт хувцастай хөгжимчид"),
  teachingLanguages: ["en", "mn"],
  instructor: null,
  outcomes: [
    bi("Read and write all 35 letters of the Mongolian Cyrillic alphabet", "Монгол кирилл цагаан толгойн 35 үсгийг уншиж, бичих"),
    bi("Understand vowel harmony, the rule behind every Mongolian word", "Монгол үг бүрийн үндэс болох эгшгийн зохицлыг ойлгох"),
    bi("Greet people, introduce yourself and use polite expressions", "Мэндлэх, өөрийгөө танилцуулах, эелдэг үг хэллэг хэрэглэх"),
    bi("Count, ask prices and handle simple shopping and food situations", "Тоолох, үнэ асуух, дэлгүүр болон хоолны энгийн нөхцөлд харилцах"),
    bi("Hold short everyday conversations while travelling in Mongolia", "Монголоор аялахдаа өдөр тутмын богино яриа өрнүүлэх"),
  ],
  // Owner's price (2026-12-08): $25 per Mongolian level; all levels together $130.
  price: { usd: 25, mnt: 87000 },
  modules,
};
