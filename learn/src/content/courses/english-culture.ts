import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/*
 * The English-Speaking World: Culture and Customs. Written for Mongolian speakers.
 * DRAFT CONTENT: customs vary by country, region and person; the lessons describe what is common,
 * not rules everyone follows.
 */

const englishSpeakingWorld: Lesson = lesson(
  "the-english-speaking-world",
  bi("The English-speaking world", "Англи хэлтэй ертөнц"),
  bi("Six main countries, many accents, one language.", "Зургаан гол орон, олон аялга, нэг хэл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "English is the main language of six large countries: the United Kingdom (England, Scotland, Wales and Northern Ireland), Ireland, the United States, Canada, Australia and New Zealand. It is also an official language in India, Singapore, the Philippines, South Africa, Nigeria and many other countries.\n\nEach place has its own accent and some of its own words. A British person says flat, lift and holiday; an American says apartment, elevator and vacation. Both are correct, and everyone understands both.",
          "Англи хэл бол зургаан том орны үндсэн хэл: Их Британи (Англи, Шотланд, Уэльс, Хойд Ирланд), Ирланд, АНУ, Канад, Австрали, Шинэ Зеланд. Мөн Энэтхэг, Сингапур, Филиппин, Өмнөд Африк, Нигери зэрэг олон орны албан ёсны хэл.\n\nГазар бүр өөрийн аялга, зарим өөрийн үгтэй. Британи хүн flat, lift, holiday гэдэг бол Америк хүн apartment, elevator, vacation гэнэ. Хоёулаа зөв бөгөөд хүн бүр хоёуланг нь ойлгоно.",
        ),
      ),
      image("/images/english/trafalgar-square.jpg", bi("Trafalgar Square in London", "Лондонгийн Трафальгарын талбай"), bi("Trafalgar Square, London. Photo: Wikimedia Commons, CC0.", "Лондонгийн Трафальгарын талбай. Зураг: Wikimedia Commons, CC0.")),
      note(
        bi(
          "Don't call everyone English: a person from Scotland is Scottish, from Wales Welsh, and from the USA American.",
          "Бүх хүнийг англи хүн гэж болохгүй: Шотландаас ирсэн хүн Scottish, Уэльсээс Welsh, АНУ-аас American.",
        ),
      ),
    ],
    vocabulary: [
      w("British", "бритиш", "from the United Kingdom", "Их Британийн"),
      w("American", "амэрикэн", "from the USA", "Америкийн"),
      w("accent", "эксэнт", "accent", "аялга"),
      w("flat / apartment", "флэт / эпартмэнт", "flat (UK) / apartment (US)", "орон сууц"),
      w("lift / elevator", "лифт / элэвэйтэр", "lift (UK) / elevator (US)", "цахилгаан шат"),
    ],
    quiz: quiz([
      q("ew1", bi("A person from Scotland is…", "Шотландаас ирсэн хүн бол…"), [bi("Scottish", "Scottish"), bi("English", "English"), bi("American", "American")], 0),
      q("ew2", bi("“Elevator” is the American word for…", "“Elevator” бол Америкийн … гэсэн үг"), [bi("lift", "lift"), bi("flat", "flat"), bi("holiday", "holiday")], 0),
    ]),
  },
);

const politeness: Lesson = lesson(
  "politeness-and-small-talk",
  bi("Politeness and small talk", "Эелдэг байдал ба жижиг яриа"),
  bi("Queues, personal space, first names and talking about the weather.", "Дараалал, хувийн орон зай, нэрээр дуудах, цаг агаарын тухай яриа."),
  {
    minutes: 12,
    blocks: [
      text(
        bi("Queues and personal space", "Дараалал ба хувийн орон зай"),
        bi(
          "In Britain, Ireland, North America and Australia, people wait in a line (a queue) at bus stops, shops and banks, and pushing in is very rude. People also stand about an arm's length apart when talking, and don't usually touch strangers.",
          "Их Британи, Ирланд, Хойд Америк, Австралид хүмүүс автобусны буудал, дэлгүүр, банкинд эгнээ (queue) үүсгэн хүлээдэг бөгөөд дараалал зөрчих нь маш бүдүүлэг. Ярилцахдаа ойролцоогоор нэг гарын зайтай зогсдог, танихгүй хүнд ихэвчлэн хүрдэггүй.",
        ),
      ),
      text(
        bi("Small talk", "Жижиг яриа"),
        bi(
          "Small talk is a short, light conversation with people you don't know well: about the weather, the weekend, sport or travel. It's friendly, not nosy. Questions about age, salary, weight, religion or why you aren't married are too personal for a first meeting.\n\nMany English speakers use first names quickly, even with a boss or teacher at university. Wait until they say Call me John, or follow what others do.",
          "Жижиг яриа (small talk) бол сайн танихгүй хүнтэйгээ цаг агаар, амралтын өдөр, спорт, аяллын тухай хийдэг богино, хөнгөн яриа. Энэ нь найрсаг байдлын илрэл, сониуч зан биш. Нас, цалин, жин, шашин, яагаад гэрлээгүй зэргийг анх уулзахад асуух нь хэтэрхий хувийн.\n\nАнгли хэлтэй олон хүн дарга, их сургуулийн багшаа ч нэрээр нь хурдан дууддаг. Тэд Call me John гэж хэлэх хүртэл хүлээх, эсвэл бусдыг дагаарай.",
        ),
      ),
      note(
        bi(
          "In Mongolia it is normal to ask “How old are you?” early. In English-speaking countries, avoid it with adults you've just met.",
          "Монголд «Хэдэн настай вэ?» гэж эрт асуух нь хэвийн. Англи хэлтэй оронд саяхан танилцсан насанд хүрсэн хүнээс асуухаас зайлсхийгээрэй.",
        ),
      ),
    ],
    vocabulary: [
      w("queue", "кью", "a line of people waiting", "дараалал"),
      w("rude", "рүүд", "rude", "бүдүүлэг"),
      w("polite", "полайт", "polite", "эелдэг"),
      w("small talk", "смоол тоок", "short friendly conversation", "жижиг яриа"),
      w("personal", "пөрсэнэл", "personal, private", "хувийн"),
    ],
    examples: [
      ex("Lovely weather today, isn't it?", "лавли вэзэр тудэй, изнт ит?", "Өнөөдөр цаг агаар сайхан байна, тийм үү?"),
      ex("Did you have a nice weekend?", "дид ю хэв э найс вийкэнд?", "Амралтын өдрүүдээ сайхан өнгөрүүлэв үү?"),
    ],
    quiz: quiz([
      q("po1", bi("A good small-talk question for someone you just met:", "Саяхан танилцсан хүнд тохирох жижиг ярианы асуулт:"), [bi("Did you have a nice weekend?", "Did you have a nice weekend?"), bi("How much do you earn?", "How much do you earn?"), bi("Why aren't you married?", "Why aren't you married?")], 0),
      q("po2", bi("Pushing into a queue is…", "Дараалал зөрчих нь…"), [bi("very rude", "маш бүдүүлэг"), bi("normal", "хэвийн"), bi("polite", "эелдэг")], 0),
    ]),
  },
);

const holidays: Lesson = lesson(
  "holidays-and-celebrations",
  bi("Holidays and celebrations", "Баяр ёслол"),
  bi("Christmas, New Year, Thanksgiving, Halloween and birthdays.", "Христийн мэндэлсний баяр, шинэ жил, Талархлын өдөр, Хэллоуин, төрсөн өдөр."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Christmas (25 December) is the biggest family holiday in most English-speaking countries: families decorate a tree, give presents and share a big meal. People say Merry Christmas!\n\nNew Year's Eve (31 December) is a night of parties and fireworks: Happy New Year!\n\nIn the USA, Thanksgiving (the fourth Thursday of November) is a family dinner with roast turkey, to give thanks for the year. Canada has its own Thanksgiving in October.\n\nHalloween (31 October) is popular with children: they dress up in costumes and go from house to house saying Trick or treat! to get sweets.\n\nBirthdays are celebrated with a cake, candles and the song Happy Birthday to You.",
          "Christmas буюу Христийн мэндэлсний баяр (12-р сарын 25) нь ихэнх англи хэлтэй оронд хамгийн том гэр бүлийн баяр: гэр бүлүүд гацуур чимэглэж, бэлэг өгч, хамтдаа том зоог барьдаг. Merry Christmas! гэж мэндэлнэ.\n\nШинэ жилийн өмнөх шөнө (12-р сарын 31) үдэшлэг, салют буудуулдаг: Happy New Year!\n\nАНУ-д Thanksgiving буюу Талархлын өдөр (11-р сарын дөрөв дэх Пүрэв) гэр бүлээрээ цацагт хяруул шарж идэн, оны турш тохиолдсон сайн сайхны төлөө талархдаг. Канадад 10-р сард тэмдэглэдэг.\n\nHalloween (10-р сарын 31) хүүхдүүдийн дуртай баяр: хувцас өмсөж хувирч, айлаар орж Trick or treat! гэж чихэр гуйдаг.\n\nТөрсөн өдрийг бялуу, лаа, Happy Birthday to You дуугаар тэмдэглэдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("Christmas", "крисмас", "Christmas", "Христийн мэндэлсний баяр"),
      w("present", "прэзэнт", "present, gift", "бэлэг"),
      w("Happy New Year", "хэпи нью иэр", "Happy New Year", "Шинэ оны мэнд"),
      w("Thanksgiving", "сэнксгивинг", "Thanksgiving", "Талархлын өдөр"),
      w("birthday", "бөрсдэй", "birthday", "төрсөн өдөр"),
      w("celebrate", "сэлэбрэйт", "celebrate", "тэмдэглэх"),
    ],
    examples: [
      ex("Merry Christmas and Happy New Year!", "мэри крисмас энд хэпи нью иэр!", "Зул сарын баярын болон Шинэ оны мэнд хүргэе!"),
      ex("Happy birthday! How old are you today?", "хэпи бөрсдэй! хау оулд ар ю тудэй?", "Төрсөн өдрийн мэнд! Өнөөдөр хэдэн нас хүрч байна? (хүүхдээс)"),
    ],
    quiz: quiz([
      q("ho1", bi("When is Christmas Day?", "Христийн мэндэлсний баяр хэзээ вэ?"), [bi("25 December", "12-р сарын 25"), bi("31 October", "10-р сарын 31"), bi("1 January", "1-р сарын 1")], 0),
      q("ho2", bi("Thanksgiving dinner in the USA usually has…", "АНУ-ын Талархлын өдрийн зоогт ихэвчлэн…"), [bi("roast turkey", "шарсан цацагт хяруул"), bi("buuz", "бууз"), bi("sushi", "суши")], 0),
      q("ho3", bi("Children say “Trick or treat!” at…", "Хүүхдүүд “Trick or treat!” гэж … үеэр хэлдэг"), [bi("Halloween", "Хэллоуин"), bi("Christmas", "Христийн мэндэлсний баяр"), bi("New Year", "Шинэ жил")], 0),
    ]),
  },
);

const foodManners: Lesson = lesson(
  "food-tea-and-tipping",
  bi("Food, tea and tipping", "Хоол, цай, цайны мөнгө"),
  bi("Typical meals, British tea and when to leave a tip.", "Ердийн хоол, Британийн цай, хэзээ цайны мөнгө үлдээх вэ."),
  {
    minutes: 12,
    blocks: [
      image("/images/english/cream-tea.jpg", bi("Tea with scones, cream and jam", "Скон, цөцгий, чанамалтай цай"), bi("A British cream tea: tea with scones, cream and jam. Photo: Wikimedia Commons, CC0.", "Британийн «cream tea»: скон, цөцгий, чанамалтай цай. Зураг: Wikimedia Commons, CC0.")),
      text(
        bi("Meals and tea", "Хоол ба цай"),
        bi(
          "A traditional full breakfast in Britain and Ireland has eggs, bacon, sausages, beans and toast, though most people eat cereal or toast on weekdays. Fish and chips is a famous British dish; in America, burgers, barbecue and pancakes are classics.\n\nThe British drink a lot of tea, usually black tea with a little milk. Many Mongolians feel at home here: it is a cousin of our milk tea, but without salt!",
          "Британи, Ирландын уламжлалт бүтэн өглөөний цайнд өндөг, гахайн утсан мах, хиам, шош, шарсан талх ордог ч ажлын өдрүүдэд ихэнх хүн үр тариа эсвэл шарсан талх иддэг. Fish and chips (загас, шарсан төмс) бол Британийн алдартай хоол; Америкт бургер, шарсан мах, пэнкейк сонгодог.\n\nБританичууд их цай уудаг, ихэвчлэн хар цайнд бага зэрэг сүү хийдэг. Монголчууд үүнд дасахад амархан: манай сүүтэй цайтай төстэй, гэхдээ давсгүй!",
        ),
      ),
      text(
        bi("Tipping", "Цайны мөнгө"),
        bi(
          "In the USA and Canada, tipping in restaurants is expected: about 15–20% of the bill, because waiters' pay depends on it. In Britain and Ireland, around 10% is common if service isn't already included. In Australia and New Zealand tipping is optional.\n\nAt the table, wait until everyone has food before you start eating, and keep your elbows off the table in formal meals.",
          "АНУ, Канадад ресторанд цайны мөнгө өгөх нь заавал гэж болно: тооцооны 15–20% орчим, учир нь зөөгчийн цалин үүнээс хамаардаг. Британи, Ирландад үйлчилгээний хөлс оруулаагүй бол 10% орчим өгөх нь түгээмэл. Австрали, Шинэ Зеландад сайн дурын.\n\nШирээнд бүгдэд хоол ирэх хүртэл хүлээгээд эхлээрэй, албан ёсны зоогийн үеэр тохойгоо ширээн дээр тавихгүй байгаарай.",
        ),
      ),
    ],
    vocabulary: [
      w("tip", "тип", "tip (extra money for service)", "цайны мөнгө"),
      w("fish and chips", "фиш энд чипс", "fish and chips", "загас, шарсан төмс"),
      w("a cup of tea", "э кап ов тий", "a cup of tea", "аяга цай"),
      w("service", "сөрвис", "service", "үйлчилгээ"),
    ],
    examples: [
      ex("Would you like a cup of tea?", "вуд ю лайк э кап ов тий?", "Аяга цай уух уу?"),
      ex("Is service included?", "из сөрвис инклүүдид?", "Үйлчилгээний хөлс орсон уу?"),
    ],
    quiz: quiz([
      q("fm1", bi("In a US restaurant, a normal tip is about…", "АНУ-ын ресторанд ердийн цайны мөнгө…"), [bi("15–20%", "15–20%"), bi("0%", "0%"), bi("50%", "50%")], 0),
      q("fm2", bi("British people usually drink tea…", "Британичууд цайгаа ихэвчлэн…"), [bi("with a little milk", "бага зэрэг сүүтэй"), bi("with salt", "давстай"), bi("only cold", "зөвхөн хүйтнээр")], 0),
    ]),
  },
);

const studyAndWork: Lesson = lesson(
  "study-work-and-daily-life",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("Being on time, at school and at work, and living abroad.", "Цаг баримтлах, сургууль, ажил, гадаадад амьдрах."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Being on time matters. For classes, interviews and meetings, arrive a few minutes early; if you'll be late, send a message. For a party at someone's home, arriving 10–15 minutes late is fine.\n\nAt university, students are expected to speak in class, ask questions and give their own opinion. Copying someone else's work (plagiarism) is treated very seriously.\n\nAt work, people often say what they think directly but politely: I'm not sure that's right. Could we try another way? Saying thank you and please to colleagues of every level is normal.",
          "Цаг баримтлах нь чухал. Хичээл, ярилцлага, уулзалтад хэдэн минут эрт ирээрэй; хоцрох бол мессеж бичээрэй. Хэн нэгний гэрт болох үдэшлэгт 10–15 минут хоцорч очих нь зүгээр.\n\nИх сургуульд оюутнууд хичээл дээр ярьж, асуулт асууж, өөрийн санаа бодлоо илэрхийлэх ёстой. Бусдын бүтээлийг хуулах (plagiarism) нь маш ноцтой зөрчил.\n\nАжил дээр хүмүүс бодлоо шууд гэхдээ эелдгээр хэлдэг: I'm not sure that's right. Could we try another way? Бүх түвшний хамт олондоо please, thank you гэх нь хэвийн.",
        ),
      ),
      note(
        bi(
          "Moving abroad to study or work? Keep copies of your passport and visa, and learn the emergency number: 999 in the UK, 911 in the USA and Canada, 000 in Australia.",
          "Гадаадад сурах, ажиллахаар явах уу? Паспорт, визнийхээ хуулбарыг хадгалж, яаралтай тусламжийн дугаарыг цээжлээрэй: Их Британид 999, АНУ, Канадад 911, Австралид 000.",
        ),
      ),
    ],
    vocabulary: [
      w("on time", "он тайм", "on time", "цагтаа"),
      w("late", "лэйт", "late", "хоцорсон"),
      w("interview", "интэрвью", "interview", "ярилцлага"),
      w("colleague", "колийг", "colleague", "хамтран ажиллагч"),
      w("opinion", "опиньон", "opinion", "санал бодол"),
      w("emergency", "имөржэнси", "emergency", "яаралтай тусламж"),
    ],
    examples: [
      ex("Sorry, I'm running ten minutes late.", "сори, айм ранинг тэн минитс лэйт.", "Уучлаарай, би арван минут хоцорч байна."),
      ex("In my opinion, this is a good idea.", "ин май опиньон, зис из э гүд айдиа.", "Миний бодлоор энэ сайн санаа."),
    ],
    quiz: quiz([
      q("sw1", bi("For a job interview you should arrive…", "Ажлын ярилцлагад…"), [bi("a few minutes early", "хэдэн минут эрт ирэх"), bi("30 minutes late", "30 минут хоцорч ирэх"), bi("any time", "хүссэн үедээ ирэх")], 0),
      q("sw2", bi("The emergency number in the USA is…", "АНУ-ын яаралтай тусламжийн дугаар…"), [bi("911", "911"), bi("999", "999"), bi("103", "103")], 0),
    ]),
  },
);

const modules: Module[] = [
  { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("Who speaks English, and how to be polite.", "Хэн англиар ярьдаг, хэрхэн эелдэг байх вэ."), lessons: [englishSpeakingWorld, politeness] },
  { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Holidays, food, and life at school and work.", "Баяр, хоол, сургууль ба ажил дээрх амьдрал."), lessons: [holidays, foodManners, studyAndWork] },
];

export const englishCulture: Course = {
  slug: "english-speaking-world-culture",
  category: "english",
  subject: "en",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("The English-Speaking World: Culture and Customs", "Англи хэлтэй орнуудын соёл, ёс заншил"),
  subtitle: bi("Manners, holidays, food and daily life in Britain, America and beyond.", "Их Британи, Америк болон бусад орны ёс зүй, баяр, хоол, өдөр тутмын амьдрал."),
  description: bi(
    "What to know before you travel, study or work in an English-speaking country: who speaks English and where, queues and small talk, the big holidays, food, tea and tipping, and how people behave at school and at work. Short, practical lessons with the words and phrases you'll need.",
    "Англи хэлтэй оронд аялах, сурах, ажиллахаас өмнө мэдэх зүйлс: хаана, хэн англиар ярьдаг, дараалал ба жижиг яриа, том баярууд, хоол, цай, цайны мөнгө, сургууль болон ажил дээрх ёс зүй. Хэрэгтэй үг хэллэгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/english/cream-tea.jpg",
  imageAlt: bi("A British cream tea", "Британийн цай, скон"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Know the main English-speaking countries and their differences", "Англи хэлтэй гол орнууд, тэдгээрийн ялгааг мэдэх"),
    bi("Make polite small talk and avoid topics that are too personal", "Эелдэг жижиг яриа өрнүүлж, хэт хувийн сэдвээс зайлсхийх"),
    bi("Understand the main holidays and how they're celebrated", "Гол баярууд, тэдгээрийг хэрхэн тэмдэглэдгийг ойлгох"),
    bi("Know when and how much to tip, and what's expected at school and work", "Цайны мөнгө хэзээ, хэдийг өгөх, сургууль ба ажил дээр юу хүлээгддэгийг мэдэх"),
  ],
  // Owner's choice (2026-12-02): same price as Life in the Ger.
  price: { usd: 15, mnt: 52000 },
  modules,
};
