import type { Course, Lesson, Module } from "../types";
import { bi, image, lesson, note, q, quiz, text, w } from "./build";

/*
 * The Story of English: An Introduction. Free course, written for Mongolian speakers.
 * DRAFT CONTENT: a short overview; dates are the commonly cited ones.
 */

const beginnings: Lesson = lesson(
  "where-english-came-from",
  bi("Where English came from", "Англи хэл хаанаас үүссэн бэ"),
  bi("Anglo-Saxon tribes and Old English.", "Англо-саксон овгууд ба эртний англи хэл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "About 1,600 years ago, after the Romans left Britain, Germanic tribes (the Angles, Saxons and Jutes) crossed the sea from what is now Germany and Denmark and settled there. Their languages mixed into what we call Old English. The word English comes from the Angles, and England means “land of the Angles”.\n\nOld English looked very different from today's English. The famous poem Beowulf was written in it. Yet many of our most basic words come from that time: man, woman, house, water, eat, drink, good.",
          "Ойролцоогоор 1600 жилийн өмнө Ромчууд Британийг орхисны дараа Герман овгууд (англи, саксон, ютууд) одоогийн Герман, Даниас тэнгис гатлан ирж суурьшжээ. Тэдний хэлнүүд холилдон эртний англи хэл (Old English) үүссэн. English гэдэг үг англи (Angles) овгоос гаралтай бөгөөд England нь «англичуудын нутаг» гэсэн утгатай.\n\nЭртний англи хэл өнөөгийнхөөс тэс өөр харагддаг байв. Алдарт «Беовульф» тууль энэ хэлээр бичигдсэн. Гэхдээ хамгийн энгийн олон үг тэр үеэс уламжилсан: man, woman, house, water, eat, drink, good.",
        ),
      ),
    ],
    vocabulary: [
      w("tribe", "трайб", "tribe", "овог аймаг"),
      w("Old English", "оулд инглиш", "Old English", "эртний англи хэл"),
      w("history", "хистори", "history", "түүх"),
    ],
    quiz: quiz([
      q("hb1", bi("The word “English” comes from…", "“English” гэдэг үг … -аас гаралтай"), [bi("the Angles", "англи (Angles) овог"), bi("the Romans", "Ромчууд"), bi("the French", "Францчууд")], 0),
      q("hb2", bi("Which famous poem is in Old English?", "Аль алдартай тууль эртний англи хэлээр бичигдсэн бэ?"), [bi("Beowulf", "Беовульф"), bi("Hamlet", "Гамлет"), bi("The Secret History", "Монголын нууц товчоо")], 0),
    ]),
  },
);

const vikingsNormans: Lesson = lesson(
  "vikings-and-normans",
  bi("Vikings and Normans", "Викингүүд ба норманчууд"),
  bi("Norse raiders, 1066 and thousands of French words.", "Скандинавын довтлогчид, 1066 он, мянга мянган франц үг."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "From the late 700s, Vikings from Scandinavia raided and then settled in much of England. Their Old Norse language gave English everyday words like sky, egg, window, knife and they.\n\nIn 1066 William of Normandy, from northern France, won the Battle of Hastings and became king. For about 300 years the rulers spoke French, while ordinary people spoke English. Thousands of French words entered English, especially for law, government and food: court, judge, government, beef, pork.\n\nThat's why English often has two words for one idea: a simple English one (ask, begin) and a more formal French one (enquire, commence).",
          "700-аад оны сүүлээс Скандинавын викингүүд Английн ихэнх нутгийг довтолж, дараа нь суурьшсан. Тэдний эртний норвег хэлнээс sky, egg, window, knife, they зэрэг өдөр тутмын үг англи хэлэнд орсон.\n\n1066 онд Хойд Францын Нормандын Уильям Хастингсийн тулалдаанд ялж хаан болов. Ойролцоогоор 300 жилийн турш захирагчид франц хэлээр, энгийн ард түмэн англиар ярьж байв. Хууль, засаг төр, хоолны зэрэг мянга мянган франц үг англи хэлэнд оржээ: court (шүүх), judge (шүүгч), government (засгийн газар), beef (үхрийн мах), pork (гахайн мах).\n\nТиймээс англи хэлэнд нэг санааг илэрхийлэх хоёр үг ихэвчлэн байдаг: энгийн англи үг (ask, begin) ба илүү албан ёсны франц үг (enquire, commence).",
        ),
      ),
      note(
        bi(
          "A fun pair: the animal is English (cow, pig) but the meat is French (beef, pork). The farmers spoke English; the lords who ate the meat spoke French.",
          "Сонирхолтой хос: амьтан нь англи үг (cow, pig), харин мах нь франц үг (beef, pork). Мал маллагчид англиар, мах иддэг ноёд францаар ярьдаг байжээ.",
        ),
      ),
    ],
    vocabulary: [
      w("king", "кинг", "king", "хаан"),
      w("battle", "бэтл", "battle", "тулалдаан"),
      w("beef", "бийф", "beef", "үхрийн мах"),
      w("pork", "порк", "pork", "гахайн мах"),
    ],
    quiz: quiz([
      q("vn1", bi("What happened in 1066?", "1066 онд юу болсон бэ?"), [bi("The Norman Conquest of England", "Норманчууд Английг эзэлсэн"), bi("The Romans left Britain", "Ромчууд Британийг орхисон"), bi("America became independent", "Америк тусгаар тогтносон")], 0),
      q("vn2", bi("“Beef” and “pork” came into English from…", "“Beef”, “pork” үгс аль хэлнээс орсон бэ?"), [bi("French", "Франц"), bi("Old Norse", "Эртний норвег"), bi("Latin", "Латин")], 0),
    ]),
  },
);

const shakespeare: Lesson = lesson(
  "printing-and-shakespeare",
  bi("Printing and Shakespeare", "Хэвлэх урлаг ба Шекспир"),
  bi("Books for everyone, and the writer who shaped the language.", "Хүн бүрт ном, хэлийг хэлбэржүүлсэн зохиолч."),
  {
    minutes: 11,
    free: true,
    blocks: [
      image("/images/english/shakespeare-wide.jpg", bi("Portrait of William Shakespeare", "Уильям Шекспирийн хөрөг"), bi("The Chandos portrait, thought to show Shakespeare. National Portrait Gallery, London; public domain.", "Шекспирийг дүрсэлсэн гэгддэг «Чандос» хөрөг. Лондонгийн Үндэсний хөргийн галерей; нийтийн өмч.")),
      text(
        null,
        bi(
          "In 1476 William Caxton set up the first printing press in England. Books became cheaper, more people learned to read, and spelling slowly became fixed, even though pronunciation kept changing. That's one reason English spelling is so irregular today.\n\nWilliam Shakespeare (1564–1616) wrote plays such as Romeo and Juliet, Hamlet and Macbeth. He used and popularised many words and expressions still used today, such as eyeball, lonely, break the ice and wild-goose chase.\n\nIn 1611 the King James Bible was published. Together with Shakespeare, it shaped the English of the next centuries, called Early Modern English.",
          "1476 онд Уильям Кэкстон Англид анхны хэвлэх машин байгуулжээ. Ном хямдарч, уншиж чаддаг хүн олширч, дуудлага өөрчлөгдсөөр байсан ч бичгийн дүрэм аажмаар тогтворжсон. Өнөөдөр англи үгийн бичлэг ийм дүрэмгүй байгаагийн нэг шалтгаан энэ.\n\nУильям Шекспир (1564–1616) «Ромео Жульетта», «Гамлет», «Макбет» зэрэг жүжиг бичсэн. Тэр eyeball, lonely, break the ice (мөс хагалах, яриа эхлүүлэх), wild-goose chase (хоосон хөөцөлдөөн) зэрэг одоо ч хэрэглэгддэг олон үг, хэллэгийг хэрэглэж, түгээн дэлгэрүүлсэн.\n\n1611 онд Хаан Жеймсийн Библи хэвлэгдсэн. Энэ нь Шекспирийн бүтээлүүдийн хамт дараагийн зуунуудын англи хэлийг (эрт үеийн орчин цагийн англи хэл) хэлбэржүүлжээ.",
        ),
      ),
    ],
    vocabulary: [
      w("printing press", "принтинг прэс", "printing press", "хэвлэх машин"),
      w("play", "плэй", "play (theatre)", "жүжиг"),
      w("writer", "райтэр", "writer", "зохиолч"),
      w("break the ice", "брэйк зи айс", "start a conversation with strangers", "яриа эхлүүлэх"),
    ],
    quiz: quiz([
      q("sh1", bi("Who wrote Romeo and Juliet?", "«Ромео Жульетта»-г хэн бичсэн бэ?"), [bi("William Shakespeare", "Уильям Шекспир"), bi("William Caxton", "Уильям Кэкстон"), bi("William of Normandy", "Нормандын Уильям")], 0),
      q("sh2", bi("One reason English spelling is irregular:", "Англи үгийн бичлэг дүрэмгүй байгаагийн нэг шалтгаан:"), [bi("Spelling was fixed by printing while pronunciation kept changing", "Хэвлэлээр бичлэг тогтворжсон ч дуудлага өөрчлөгдсөөр байсан"), bi("English has no alphabet", "Англи хэлэнд цагаан толгой байхгүй"), bi("Shakespeare banned spelling rules", "Шекспир бичгийн дүрмийг хориглосон")], 0),
    ]),
  },
);

const empire: Lesson = lesson(
  "empire-and-america",
  bi("Empire and America", "Эзэнт гүрэн ба Америк"),
  bi("How English spread across the world, and a new nation in 1776.", "Англи хэл дэлхий даяар хэрхэн түгсэн, 1776 оны шинэ улс."),
  {
    minutes: 11,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "From the 1600s, England (and from 1707, Great Britain) built colonies in North America, the Caribbean, India, Australia, Africa and Asia. At its largest, in the early 1900s, the British Empire ruled about a quarter of the world's land. English spread with it, often replacing or pushing aside local languages, and colonised peoples suffered greatly.\n\nThirteen colonies in North America declared independence on 4 July 1776 and became the United States. American English then developed its own spelling, pushed by Noah Webster's dictionary of 1828: color, center and program instead of the British colour, centre and programme.",
          "1600-аад оноос Англи (1707 оноос Их Британи) Хойд Америк, Карибын тэнгис, Энэтхэг, Австрали, Африк, Азид колони байгуулжээ. 1900-аад оны эхээр Британийн эзэнт гүрэн хамгийн том байхдаа дэлхийн хуурай газрын дөрөвний нэг орчмыг захирч байв. Англи хэл үүнтэй хамт түгэж, нутгийн хэлнүүдийг ихэвчлэн орлох эсвэл шахан зайлуулж, колоничлогдсон ард түмнүүд асар их зовлон амссан.\n\nХойд Америкийн арван гурван колони 1776 оны 7-р сарын 4-нд тусгаар тогтнолоо зарлаж, Америкийн Нэгдсэн Улс болжээ. Дараа нь Ноа Уэбстерийн 1828 оны толь бичгийн нөлөөгөөр Америкийн англи хэл өөрийн бичлэгтэй болсон: Британийн colour, centre, programme-ийн оронд color, center, program.",
        ),
      ),
    ],
    vocabulary: [
      w("empire", "эмпайр", "empire", "эзэнт гүрэн"),
      w("colony", "колони", "colony", "колони"),
      w("independence", "индипэндэнс", "independence", "тусгаар тогтнол"),
      w("dictionary", "дикшэнэри", "dictionary", "толь бичиг"),
    ],
    quiz: quiz([
      q("em1", bi("When did the United States declare independence?", "АНУ хэзээ тусгаар тогтнолоо зарласан бэ?"), [bi("1776", "1776"), bi("1066", "1066"), bi("1911", "1911")], 0),
      q("em2", bi("Which is the American spelling?", "Аль нь Америкийн бичлэг вэ?"), [bi("color", "color"), bi("colour", "colour")], 0),
    ]),
  },
);

const modernTimes: Lesson = lesson(
  "industry-and-the-modern-world",
  bi("Industry and the modern world", "Аж үйлдвэр ба орчин үе"),
  bi("Machines, two world wars and a new world order.", "Машин техник, хоёр дэлхийн дайн, дэлхийн шинэ дэг журам."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/english/trafalgar-1960s.jpg", bi("Trafalgar Square in the 1960s", "1960-аад оны Трафальгарын талбай"), bi("Trafalgar Square, London, in the 1960s. Photo: Wikimedia Commons, CC0.", "Лондонгийн Трафальгарын талбай, 1960-аад он. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "The Industrial Revolution began in Britain in the late 1700s: steam engines, factories and railways changed how people lived and worked, and many new English words appeared for new things: engine, railway, telegraph.\n\nIn the 20th century, Britain and the United States fought on the same side in both World Wars (1914–1918 and 1939–1945). After 1945 the United States became the world's leading economic power, and most British colonies became independent nations in the following decades, many keeping English as an official language.\n\nAmerican films, music, science and later computers carried English to every corner of the world.",
          "Аж үйлдвэрийн хувьсгал 1700-аад оны сүүлээр Британид эхэлсэн: уурын хөдөлгүүр, үйлдвэр, төмөр зам хүмүүсийн амьдрал, ажлыг өөрчилж, шинэ зүйлсэд зориулсан engine, railway, telegraph зэрэг олон шинэ үг бий болсон.\n\nXX зуунд Их Британи, АНУ хоёр дэлхийн дайнд (1914–1918, 1939–1945) хоёуланд нь нэг талд тулалдсан. 1945 оноос хойш АНУ дэлхийн тэргүүлэх эдийн засгийн гүрэн болж, Британийн ихэнх колони дараагийн хэдэн арван жилд тусгаар улс болон, олонх нь англи хэлийг албан ёсны хэлээр хадгалсан.\n\nАмерикийн кино, хөгжим, шинжлэх ухаан, хожим нь компьютер англи хэлийг дэлхийн өнцөг булан бүрт хүргэжээ.",
        ),
      ),
    ],
    vocabulary: [
      w("factory", "фэктори", "factory", "үйлдвэр"),
      w("railway", "рэйлвэй", "railway", "төмөр зам"),
      w("war", "уор", "war", "дайн"),
      w("century", "сэнчури", "century", "зуун"),
    ],
    quiz: quiz([
      q("mt1", bi("Where did the Industrial Revolution begin?", "Аж үйлдвэрийн хувьсгал хаана эхэлсэн бэ?"), [bi("Britain", "Британи"), bi("Australia", "Австрали"), bi("Canada", "Канад")], 0),
      q("mt2", bi("After 1945, most British colonies…", "1945 оноос хойш Британийн ихэнх колони…"), [bi("became independent", "тусгаар тогтносон"), bi("joined the USA", "АНУ-д нэгдсэн"), bi("stopped using English", "англи хэлээ хэрэглэхээ больсон")], 0),
    ]),
  },
);

const englishToday: Lesson = lesson(
  "english-today",
  bi("English today, and in Mongolia", "Өнөөгийн англи хэл ба Монгол"),
  bi("A world language, and how it came to Mongolian classrooms.", "Дэлхийн хэл, Монголын сургуульд хэрхэн нэвтэрсэн бэ."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Today far more people speak English as a second language than as a first. It is the main language of international flights, science, the internet and global business, and it keeps borrowing words from everywhere. Even Mongolian has given English a word: the ger is often called a yurt, from a Turkic word, but more and more travellers now say ger.\n\nIn Mongolia, Russian was the main foreign language for most of the 20th century. After the democratic changes of 1990, English quickly took its place: it is now taught in schools across the country, and young Mongolians use it to study abroad, work in tourism and business, and connect with the world.",
          "Өнөөдөр англиар эх хэлээрээ ярьдаг хүнээс хоёр дахь хэлээрээ ярьдаг хүн хамаагүй олон. Энэ нь олон улсын нислэг, шинжлэх ухаан, интернэт, дэлхийн бизнесийн гол хэл бөгөөд хаа сайгүй үг зээлсээр байна. Монгол хэл ч гэсэн англи хэлэнд үг өгсөн: гэрийг ихэвчлэн түрэг гаралтай yurt гэдэг ч ger гэж хэлэх аялагчид улам олширч байна.\n\nМонголд XX зууны ихэнх хугацаанд орос хэл гол гадаад хэл байв. 1990 оны ардчилсан өөрчлөлтийн дараа англи хэл хурдан орыг нь эзэлсэн: одоо улс орон даяар сургуульд заагддаг бөгөөд залуу монголчууд гадаадад суралцах, аялал жуулчлал, бизнест ажиллах, дэлхийтэй холбогдоход ашиглаж байна.",
        ),
      ),
      note(
        bi(
          "Ready to start speaking? Continue with English for Beginners — A1.",
          "Ярьж эхлэхэд бэлэн үү? «Англи хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.",
        ),
      ),
    ],
    vocabulary: [
      w("world", "вөрлд", "world", "дэлхий"),
      w("foreign language", "форин лэнгвиж", "foreign language", "гадаад хэл"),
      w("abroad", "эброод", "abroad", "гадаадад"),
    ],
    quiz: quiz([
      q("et1", bi("Before 1990, the main foreign language in Mongolia was…", "1990 оноос өмнө Монголд гол гадаад хэл нь…"), [bi("Russian", "Орос хэл"), bi("English", "Англи хэл"), bi("French", "Франц хэл")], 0),
      q("et2", bi("Today, most English speakers…", "Өнөөдөр англиар ярьдаг хүмүүсийн ихэнх нь…"), [bi("speak it as a second language", "хоёр дахь хэлээрээ ярьдаг"), bi("live in England", "Англид амьдардаг"), bi("speak no other language", "өөр хэл мэддэггүй")], 0),
    ]),
  },
);

const modules: Module[] = [
  { slug: "origins", number: 1, title: bi("Origins", "Үүсэл"), summary: bi("From Germanic tribes to Norman French.", "Герман овгуудаас Норманы франц хүртэл."), lessons: [beginnings, vikingsNormans, shakespeare] },
  { slug: "a-world-language", number: 2, title: bi("A World Language", "Дэлхийн хэл"), summary: bi("Empire, America, the modern world and Mongolia.", "Эзэнт гүрэн, Америк, орчин үе ба Монгол."), lessons: [empire, modernTimes, englishToday] },
];

export const englishHistory: Course = {
  slug: "story-of-english-introduction",
  category: "english",
  subject: "en",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("The Story of English: An Introduction", "Англи хэлний түүх: Танилцуулга"),
  subtitle: bi("From Anglo-Saxon tribes to a world language. Free.", "Англо-саксон овгуудаас дэлхийн хэл хүртэл. Үнэгүй."),
  description: bi(
    "Six short lessons on the history of the English language and the countries that speak it: the Anglo-Saxons, Vikings and Normans, Shakespeare and printing, the British Empire and American independence, the modern world, and how English came to Mongolia. Every lesson is free.",
    "Англи хэл болон түүгээр ярьдаг орнуудын түүхийн зургаан богино хичээл: англо-саксонууд, викингүүд ба норманчууд, Шекспир ба хэвлэх урлаг, Британийн эзэнт гүрэн ба Америкийн тусгаар тогтнол, орчин үе, англи хэл Монголд хэрхэн нэвтэрсэн. Бүх хичээл үнэгүй.",
  ),
  image: "/images/english/trafalgar-1960s.jpg",
  imageAlt: bi("Trafalgar Square, London, in the 1960s", "1960-аад оны Лондонгийн Трафальгарын талбай"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Explain where English came from and why it has so many French words", "Англи хэл хаанаас үүссэн, яагаад олон франц үгтэй болохыг тайлбарлах"),
    bi("Know Shakespeare and why English spelling is irregular", "Шекспир болон англи үгийн бичлэг яагаад дүрэмгүй болохыг мэдэх"),
    bi("Describe how English became a world language", "Англи хэл хэрхэн дэлхийн хэл болсныг тайлбарлах"),
  ],
  price: null,
  modules,
};
