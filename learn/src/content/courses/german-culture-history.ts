import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/* German Culture and Customs (paid) and German History: An Introduction (free). DRAFT CONTENT for Mongolian speakers. */

// ---------- Culture ----------

const germanyGlance: Lesson = lesson(
  "germany-at-a-glance",
  bi("The German-speaking countries", "Герман хэлтэй орнууд"),
  bi("Germany, Austria and Switzerland at a glance.", "Герман, Австри, Швейцарь товчхон."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Germany (Deutschland) has about 83 million people and 16 federal states, each with its own character; the capital is Berlin, and other big cities are Hamburg, Munich (München), Cologne (Köln) and Frankfurt. It is Europe's largest economy, famous for cars, machines and medicine.\n\nAustria (Österreich, capital Vienna) and much of Switzerland (Schweiz) also speak German, each with its own accent and words: a Viennese says Grüß Gott, a Swiss says Grüezi.",
          "Герман (Deutschland) 83 орчим сая хүн амтай, тус бүр өөрийн онцлогтой 16 холбооны мужтай; нийслэл нь Берлин, бусад том хотууд нь Гамбург, Мюнхен (München), Кёльн (Köln), Франкфурт. Энэ бол машин, техник, эм үйлдвэрлэлээрээ алдартай Европын хамгийн том эдийн засаг.\n\nАвстри (Österreich, нийслэл Вена), Швейцарийн (Schweiz) ихэнх хэсэг ч герман хэлээр ярьдаг бөгөөд тус бүр өөрийн аялга, үгтэй: венийн хүн Grüß Gott, швейцар хүн Grüezi гэж мэндэлдэг.",
        ),
      ),
    ],
    vocabulary: [w("Berlin", "бэрлийн", "Berlin", "Берлин"), w("Österreich", "өстэррайхь", "Austria", "Австри"), w("die Schweiz", "ди швайц", "Switzerland", "Швейцарь")],
    quiz: quiz([
      q("gg1", bi("The capital of Germany is…", "Германы нийслэл…"), [bi("Berlin", "Берлин"), bi("Vienna", "Вена"), bi("Munich", "Мюнхен")], 0),
      q("gg2", bi("Which country also speaks German?", "Аль орон бас герман хэлээр ярьдаг вэ?"), [bi("Austria", "Австри"), bi("Spain", "Испани"), bi("Norway", "Норвеги")], 0),
    ]),
  },
);

const rulesDe: Lesson = lesson(
  "punctuality-and-rules",
  bi("Punctuality, directness and quiet Sundays", "Цаг баримтлал, шууд байдал, нам гүм Ням гараг"),
  bi("Why being on time and following the rules matter.", "Цагтаа байх, дүрэм сахих яагаад чухал вэ."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Pünktlichkeit (punctuality) is taken seriously: arrive on time for appointments, classes and even dinner invitations, and call if you'll be late.\n\nGermans often speak directly: “That won't work” is honest, not rude. Use Sie and titles (Herr Müller, Frau Dr. Schmidt) until invited to say du.\n\nRules matter in daily life: on Sundays almost all shops are closed and people expect quiet (Ruhetag). Rubbish is carefully separated, and plastic bottles carry a deposit (Pfand) you get back at the supermarket. Don't cross at a red pedestrian light, even if the road is empty.",
          "Pünktlichkeit (цаг баримтлал)-ыг ноцтой авч үздэг: уулзалт, хичээл, тэр ч байтугай оройн зоогийн урилгад цагтаа ирж, хоцрох бол утасдаарай.\n\nГерманчууд ихэвчлэн шууд ярьдаг: «Ингэвэл болохгүй» гэдэг нь бүдүүлэг биш, шударга хэлж байгаа хэрэг. Du гэж ярихыг санал болгох хүртэл Sie болон цол хэргэм (Herr Müller, Frau Dr. Schmidt) хэрэглээрэй.\n\nӨдөр тутамд дүрэм чухал: Ням гарагт бараг бүх дэлгүүр хаалттай, хүмүүс нам гүмийг хүлээдэг (Ruhetag). Хогоо нарийн ангилдаг бөгөөд хуванцар савны барьцаа (Pfand)-г супермаркетад буцааж авдаг. Зам хоосон байсан ч явган хүний улаан гэрлээр гарахгүй.",
        ),
      ),
    ],
    vocabulary: [w("pünktlich", "пүнктлихь", "on time", "цагтаа"), w("Herr / Frau", "хэрр / фрау", "Mr / Mrs, Ms", "ноён / хатагтай"), w("der Sonntag", "дэр зоннтаг", "Sunday", "Ням гараг"), w("das Pfand", "дас пфант", "bottle deposit", "савны барьцаа")],
    examples: [ex("Entschuldigung, ich bin fünf Minuten zu spät.", "энтшулдигунг, ихь бин фүнф минүүтэн цу шпээт.", "Уучлаарай, би таван минут хоцорлоо.")],
    quiz: quiz([
      q("rd1", bi("On Sundays in Germany, most shops are…", "Германд Ням гарагт ихэнх дэлгүүр…"), [bi("closed", "хаалттай"), bi("open all night", "шөнөжин ажилладаг"), bi("half price", "хагас үнэтэй")], 0),
      q("rd2", bi("Pfand is…", "Pfand бол…"), [bi("a deposit on bottles", "савны барьцаа"), bi("a kind of bread", "талхны нэр"), bi("a holiday", "баяр")], 0),
    ]),
  },
);

const holidaysDe: Lesson = lesson(
  "german-holidays",
  bi("Christmas markets and other holidays", "Зул сарын үзэсгэлэн ба бусад баяр"),
  bi("Advent, Christmas, Easter, Carnival and Oktoberfest.", "Адвент, Зул сар, Улаан өндөгний баяр, Карнавал, Октоберфест."),
  {
    minutes: 11,
    blocks: [
      image("/images/german/christmas-market.jpg", bi("A Christmas market in Heidelberg", "Хайдельбергийн Зул сарын үзэсгэлэн худалдаа"), bi("Christmas market in Heidelberg. Photo: Wikimedia Commons, CC0.", "Хайдельбергийн Зул сарын үзэсгэлэн. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "In the four weeks of Advent before Christmas, towns fill with Christmas markets (Weihnachtsmärkte): wooden stalls, lights, gingerbread and hot spiced wine (Glühwein). Families celebrate on Christmas Eve (Heiligabend, 24 December) with a tree and presents: Frohe Weihnachten!\n\nAt Easter (Ostern) children hunt for painted eggs. Carnival (Karneval or Fasching) in February brings costumes and parades, especially in Cologne. Munich's Oktoberfest, from late September, is the world's biggest folk festival.",
          "Зул сарын өмнөх Адвентын дөрвөн долоо хоногт хотууд Зул сарын үзэсгэлэн худалдаа (Weihnachtsmärkte)-гаар дүүрдэг: модон лангуу, гэрэл, цагаан гаатай боов, халуун амтлагчтай дарс (Glühwein). Гэр бүлүүд Зул сарын өмнөх орой (Heiligabend, 12-р сарын 24) гацуур, бэлэгтэйгээр тэмдэглэдэг: Frohe Weihnachten!\n\nУлаан өндөгний баяр (Ostern)-аар хүүхдүүд будсан өндөг хайдаг. 2-р сард болох Карнавал (Karneval эсвэл Fasching) хувцаслалт, жагсаалтай, ялангуяа Кёльнд. Есдүгээр сарын сүүлээс эхэлдэг Мюнхений Октоберфест бол дэлхийн хамгийн том ардын наадам.",
        ),
      ),
    ],
    vocabulary: [w("Weihnachten", "вайнахтэн", "Christmas", "Зул сар"), w("Frohe Weihnachten!", "фроэ вайнахтэн!", "Merry Christmas!", "Зул сарын мэнд!"), w("Ostern", "оостэрн", "Easter", "Улаан өндөгний баяр"), w("Frohes neues Jahr!", "фроэс нойэс яар!", "Happy New Year!", "Шинэ оны мэнд!")],
    quiz: quiz([
      q("hd3", bi("Germans open Christmas presents on…", "Германчууд Зул сарын бэлгээ… задалдаг"), [bi("24 December (Christmas Eve)", "12-р сарын 24-нд (Зул сарын өмнөх орой)"), bi("1 January", "1-р сарын 1-нд"), bi("31 October", "10-р сарын 31-нд")], 0),
      q("hd4", bi("Oktoberfest is held in…", "Октоберфест… хотод болдог"), [bi("Munich", "Мюнхен"), bi("Berlin", "Берлин"), bi("Vienna", "Вена")], 0),
    ]),
  },
);

const foodDeCulture: Lesson = lesson(
  "german-food-and-coffee",
  bi("Bread, coffee and cake", "Талх, кофе, бялуу"),
  bi("Bakeries, Kaffee und Kuchen, and table manners.", "Талхны газар, Kaffee und Kuchen, ширээний ёс."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "Germany has hundreds of kinds of bread, and a typical breakfast is bread rolls with cheese, ham and jam. Dinner (Abendbrot, “evening bread”) is often cold: bread, cheese and sausage. Famous dishes include sausages (Wurst), schnitzel, potato salad and, in the south, pretzels.\n\nOn Sunday afternoons families meet for Kaffee und Kuchen (coffee and cake). Before eating, say Guten Appetit! When toasting, look the other person in the eye and say Prost!",
          "Германд хэдэн зуун төрлийн талх бий бөгөөд ердийн өглөөний цай нь бяслаг, хиам, чанамалтай жижиг талх. Оройн хоол (Abendbrot, «оройн талх») ихэвчлэн хүйтэн: талх, бяслаг, зайдас. Алдартай хоолонд зайдас (Wurst), шницель, төмсний салат, урд хэсэгт брецель ордог.\n\nНям гарагийн үдээс хойш гэр бүлүүд Kaffee und Kuchen (кофе, бялуу)-д цуглардаг. Хоол идэхийн өмнө Guten Appetit! гэнэ. Хундага тулгахдаа нөгөө хүний нүд рүү харж Prost! гэнэ.",
        ),
      ),
    ],
    vocabulary: [w("das Brötchen", "дас брөтхьен", "bread roll", "жижиг талх"), w("die Wurst", "ди вурст", "sausage", "зайдас"), w("der Kuchen", "дэр күүхэн", "cake", "бялуу"), w("Guten Appetit!", "гүтэн апэтиит!", "enjoy your meal!", "сайхан хооллоорой!"), w("Prost!", "проост!", "cheers!", "эрүүл мэндийн төлөө!")],
    quiz: quiz([
      q("fd3", bi("Kaffee und Kuchen is…", "Kaffee und Kuchen бол…"), [bi("afternoon coffee and cake", "үдээс хойшийн кофе, бялуу"), bi("a breakfast dish", "өглөөний хоол"), bi("a holiday", "баяр")], 0),
      q("fd4", bi("When toasting with Prost!, you…", "Prost! гэж хундага тулгахдаа…"), [bi("look the other person in the eye", "нөгөө хүний нүд рүү харна"), bi("look at the floor", "шал руу харна"), bi("close your eyes", "нүдээ анина")], 0),
    ]),
  },
);

const lifeDe: Lesson = lesson(
  "study-work-and-daily-life-in-germany",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("Free universities, the Anmeldung and working in Germany.", "Үнэгүй их сургууль, Anmeldung, Германд ажиллах."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Most public universities in Germany charge little or no tuition, even for foreign students, but you must show you can support yourself, usually with a blocked bank account (Sperrkonto), and prove your German or English level.\n\nAfter moving, you must register your address at the town hall within two weeks (Anmeldung); you'll need this paper for almost everything. Germany actively recruits nurses and skilled workers: qualifications must be officially recognised, and German at B1–B2 level is usually required.",
          "Германы ихэнх улсын их сургууль гадаад оюутнаас ч сургалтын төлбөр бага авдаг эсвэл огт авдаггүй ч та өөрийгөө тэжээх чадвартайгаа ихэвчлэн хаалттай данс (Sperrkonto)-аар баталж, герман эсвэл англи хэлний түвшингээ нотлох ёстой.\n\nНүүж ирснийхээ дараа хоёр долоо хоногийн дотор хотын захиргаанд хаягаа бүртгүүлэх (Anmeldung) шаардлагатай; энэ бичиг бараг бүх зүйлд хэрэг болно. Герман сувилагч, мэргэжилтэй ажилчдыг идэвхтэй урьдаг: мэргэжлийн үнэмлэх албан ёсоор хүлээн зөвшөөрөгдөх ёстой бөгөөд ихэвчлэн B1–B2 түвшний герман хэл шаардагддаг.",
        ),
      ),
      note(bi("Germany's emergency numbers: 112 (fire and ambulance), 110 (police).", "Германы яаралтай тусламжийн дугаар: 112 (гал, түргэн тусламж), 110 (цагдаа).")),
    ],
    vocabulary: [w("die Universität", "ди университээт", "university", "их сургууль"), w("die Anmeldung", "ди анмэльдунг", "address registration", "хаягийн бүртгэл"), w("die Arbeit", "ди арбайт", "work, job", "ажил"), w("das Visum", "дас виизум", "visa", "виз")],
    quiz: quiz([
      q("ld1", bi("The Anmeldung is…", "Anmeldung бол…"), [bi("registering your address", "хаягаа бүртгүүлэх"), bi("a university exam", "их сургуулийн шалгалт"), bi("a Christmas market", "Зул сарын үзэсгэлэн")], 0),
      q("ld2", bi("German public universities usually charge…", "Германы улсын их сургуулиуд ихэвчлэн…"), [bi("little or no tuition", "бага төлбөр авдаг эсвэл огт авдаггүй"), bi("very high fees", "маш өндөр төлбөр авдаг")], 0),
    ]),
  },
);

export const germanCulture: Course = {
  slug: "german-culture-and-customs",
  category: "german",
  subject: "de",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("German Culture and Customs", "Германы соёл, ёс заншил"),
  subtitle: bi("Punctuality, holidays, food and daily life in the German-speaking world.", "Цаг баримтлал, баяр, хоол, герман хэлтэй орнуудын өдөр тутам."),
  description: bi(
    "What to know before you study, work or travel in Germany, Austria or Switzerland: the countries and their people, punctuality, directness and quiet Sundays, Christmas markets and other holidays, bread, coffee and cake, and practical daily life from the Anmeldung to working as a nurse. Short, practical lessons with the words you'll need.",
    "Герман, Австри, Швейцарьт суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: улс орон, ард түмэн, цаг баримтлал, шууд байдал, нам гүм Ням гараг, Зул сарын үзэсгэлэн болон бусад баяр, талх, кофе, бялуу, Anmeldung-аас сувилагчаар ажиллах хүртэлх өдөр тутмын амьдрал. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/german/christmas-market.jpg",
  imageAlt: bi("A German Christmas market", "Германы Зул сарын үзэсгэлэн"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Know the German-speaking countries and their differences", "Герман хэлтэй орнууд, тэдгээрийн ялгааг мэдэх"),
    bi("Understand punctuality, directness and everyday rules", "Цаг баримтлал, шууд байдал, өдөр тутмын дүрмийг ойлгох"),
    bi("Know the main holidays and food customs", "Гол баярууд, хоолны ёсыг мэдэх"),
    bi("Prepare for study and work in Germany", "Германд суралцах, ажиллахад бэлтгэх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("The countries, punctuality and rules.", "Улс орнууд, цаг баримтлал, дүрэм."), lessons: [germanyGlance, rulesDe] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Holidays, food and life in Germany.", "Баяр, хоол, Герман дахь амьдрал."), lessons: [holidaysDe, foodDeCulture, lifeDe] },
  ] satisfies Module[],
};

// ---------- History ----------

const empireDe: Lesson = lesson(
  "tribes-and-the-holy-roman-empire",
  bi("Tribes and the Holy Roman Empire", "Овгууд ба Ариун Ромын эзэнт гүрэн"),
  bi("Germanic peoples, Charlemagne and a patchwork of states.", "Герман ард түмэн, Их Карл, жижиг улсуудын нөхөөс."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In Roman times, Germanic tribes lived east of the Rhine; in AD 9 they defeated three Roman legions in the Teutoburg Forest, and Rome never conquered the land. In 800 Charlemagne, king of the Franks, was crowned emperor, and in 962 Otto I founded what became the Holy Roman Empire.\n\nFor almost a thousand years, until 1806, “Germany” was not one country but hundreds of kingdoms, duchies and free cities under a weak emperor. That's why German regions still have strong identities and different dialects.",
          "Ромын үед Рейн мөрнөөс зүүн тийш Герман овгууд амьдарч байв; МЭ 9 онд тэд Тевтобургийн ойд Ромын гурван легионыг бут цохиж, Ром энэ нутгийг хэзээ ч эзэлж чадаагүй. 800 онд Франкийн хаан Их Карл эзэн хаан болж өргөмжлөгдөж, 962 онд I Оттон хожим Ариун Ромын эзэнт гүрэн болсон улсыг үүсгэн байгуулжээ.\n\nБараг мянган жилийн турш, 1806 он хүртэл «Герман» нэг улс биш, сул дорой эзэн хааны дор хэдэн зуун вант улс, гүнт улс, чөлөөт хотоос бүрдэж байв. Иймээс Германы бүс нутгууд одоо ч хүчтэй өвөрмөц онцлог, өөр өөр аялгатай.",
        ),
      ),
    ],
    vocabulary: [w("der Kaiser", "дэр кайзэр", "emperor", "эзэн хаан"), w("das Reich", "дас райхь", "empire, realm", "эзэнт гүрэн"), w("die Geschichte", "ди гэшихьтэ", "history", "түүх")],
    quiz: quiz([
      q("eh1", bi("Until 1806, Germany was…", "1806 он хүртэл Герман…"), [bi("hundreds of states under a weak emperor", "сул дорой эзэн хааны дор хэдэн зуун улс"), bi("one strong country", "нэг хүчирхэг улс"), bi("part of Rome", "Ромын нэг хэсэг")], 0),
      q("eh2", bi("Charlemagne was crowned emperor in…", "Их Карл… онд эзэн хаан болсон"), [bi("800", "800"), bi("1517", "1517"), bi("1871", "1871")], 0),
    ]),
  },
);

const lutherDe: Lesson = lesson(
  "printing-and-luther",
  bi("Gutenberg and Luther", "Гутенберг ба Лютер"),
  bi("The printing press and the Reformation.", "Хэвлэх машин ба Шинэчлэл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Around 1450 Johannes Gutenberg of Mainz invented printing with movable metal type in Europe; his Bible is one of the most famous books ever printed. Books became cheap, and ideas spread fast.\n\nIn 1517 the monk Martin Luther published 95 theses criticising the Church, starting the Protestant Reformation. He translated the Bible into German, helping to create a common written German understood across all the states. Religious wars followed, and Germany remained divided between Catholic and Protestant regions.",
          "1450 онд майнцын Иоганн Гутенберг Европт хөдөлгөөнт төмөр үсгээр хэвлэх аргыг зохион бүтээсэн; түүний Библи бол хамгийн алдартай хэвлэмэл номын нэг. Ном хямдарч, үзэл санаа хурдан тархах болсон.\n\n1517 онд лам Мартин Лютер Сүмийг шүүмжилсэн 95 тезис нийтэлж, Протестант шинэчлэлийг эхлүүлжээ. Тэр Библийг герман хэлэнд орчуулж, бүх улсад ойлгогдох нийтлэг бичгийн герман хэлийг бий болгоход тусалсан. Үүний дараа шашны дайн өрнөж, Герман католик, протестант бүс нутгуудад хуваагдсан хэвээр үлджээ.",
        ),
      ),
    ],
    vocabulary: [w("der Buchdruck", "дэр бүхдрук", "printing", "хэвлэл"), w("die Bibel", "ди биибэл", "the Bible", "Библи"), w("die Reformation", "ди рэформацион", "the Reformation", "Шинэчлэл")],
    quiz: quiz([
      q("lu1", bi("Who started the Reformation in 1517?", "1517 онд Шинэчлэлийг хэн эхлүүлсэн бэ?"), [bi("Martin Luther", "Мартин Лютер"), bi("Gutenberg", "Гутенберг"), bi("Bismarck", "Бисмарк")], 0),
      q("lu2", bi("Luther's German Bible helped create…", "Лютерийн герман Библи… бий болгоход тусалсан"), [bi("a common written German", "нийтлэг бичгийн герман хэл"), bi("the euro", "еврог"), bi("the Berlin Wall", "Берлиний ханыг")], 0),
    ]),
  },
);

const unificationDe: Lesson = lesson(
  "unification-1871",
  bi("Unification and industry", "Нэгдэл ба аж үйлдвэр"),
  bi("Bismarck, 1871, and a new industrial power.", "Бисмарк, 1871 он, шинэ аж үйлдвэрийн гүрэн."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/german/neuschwanstein-2.jpg", bi("Neuschwanstein Castle", "Нойшванштайн шилтгээн"), bi("Neuschwanstein, built from 1869 for King Ludwig II of Bavaria. Photo: Wikimedia Commons, CC0.", "Баварийн II Людвиг хаанд зориулж 1869 оноос барьсан Нойшванштайн. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "In the 1800s, Prussia, led by its chancellor Otto von Bismarck, united the German states through three short wars. In 1871 the German Empire was proclaimed, with the Prussian king as emperor (Kaiser).\n\nThe new Germany grew into an industrial and scientific giant: railways, steel, chemicals and inventions like the motor car (Benz, 1886). Bismarck also created the world's first national health insurance and pension system.",
          "1800-аад онд канцлер Отто фон Бисмаркаар удирдуулсан Прусс гурван богино дайнаар Германы улсуудыг нэгтгэсэн. 1871 онд Пруссын хааныг эзэн хаан (Kaiser) болгон Германы эзэнт гүрнийг тунхагласан.\n\nШинэ Герман аж үйлдвэр, шинжлэх ухааны аварга болон өсөж: төмөр зам, ган, химийн үйлдвэр, автомашин (Бенц, 1886) зэрэг шинэ бүтээлүүд гарчээ. Бисмарк мөн дэлхийн анхны үндэсний эрүүл мэндийн даатгал, тэтгэврийн тогтолцоог бий болгосон.",
        ),
      ),
    ],
    vocabulary: [w("die Einheit", "ди айнхайт", "unity", "нэгдэл"), w("der Kanzler", "дэр канцлэр", "chancellor", "канцлер"), w("das Auto", "дас ауто", "car", "машин")],
    quiz: quiz([
      q("un1", bi("Germany was first united in…", "Герман анх… онд нэгдсэн"), [bi("1871", "1871"), bi("1990", "1990"), bi("800", "800")], 0),
      q("un2", bi("Who led the unification?", "Нэгдлийг хэн удирдсан бэ?"), [bi("Otto von Bismarck", "Отто фон Бисмарк"), bi("Martin Luther", "Мартин Лютер"), bi("Charlemagne", "Их Карл")], 0),
    ]),
  },
);

const warsDe: Lesson = lesson(
  "the-world-wars",
  bi("Two world wars", "Хоёр дэлхийн дайн"),
  bi("1914–1918, the Nazi dictatorship and the Holocaust.", "1914–1918, нацист дарангуйлал, Холокост."),
  {
    minutes: 11,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Germany lost the First World War (1914–1918), and the emperor gave way to the democratic Weimar Republic. Economic crisis and anger helped Adolf Hitler and the Nazi party take power in 1933. They built a dictatorship, started the Second World War in 1939, and murdered six million Jews in the Holocaust, along with millions of others.\n\nGermany was defeated in 1945 and lay in ruins. Today Germans teach this history openly in schools and memorials, so that it is never repeated; denying the Holocaust is a crime there.",
          "Герман Дэлхийн I дайнд (1914–1918) ялагдаж, эзэн хааны засаглал ардчилсан Веймарын Бүгд Найрамдах Улсаар солигдсон. Эдийн засгийн хямрал, бухимдал 1933 онд Адольф Гитлер, нацист намыг засгийн эрхэнд гарахад тусалсан. Тэд дарангуйлал тогтоож, 1939 онд Дэлхийн II дайныг эхлүүлж, Холокостод зургаан сая еврей, мөн бусад сая сая хүнийг хөнөөсөн.\n\n1945 онд Герман ялагдаж, балгас болон хоцорчээ. Өнөөдөр германчууд энэ түүхийг дахин давтагдахгүйн тулд сургууль, дурсгалын газруудад нээлттэй заадаг; тэнд Холокостыг үгүйсгэх нь гэмт хэрэгт тооцогддог.",
        ),
      ),
    ],
    vocabulary: [w("der Krieg", "дэр криг", "war", "дайн"), w("der Frieden", "дэр фриидэн", "peace", "энх тайван"), w("die Erinnerung", "ди эриннэрунг", "remembrance, memory", "дурсамж")],
    quiz: quiz([
      q("wd1", bi("The Nazis took power in…", "Нацистууд… онд засгийн эрхэнд гарсан"), [bi("1933", "1933"), bi("1871", "1871"), bi("1961", "1961")], 0),
      q("wd2", bi("How do Germans treat this history today?", "Германчууд өнөөдөр энэ түүхэнд хэрхэн ханддаг вэ?"), [bi("They teach and remember it openly", "Нээлттэй зааж, дурсдаг"), bi("They never talk about it", "Хэзээ ч ярьдаггүй")], 0),
    ]),
  },
);

const wallDe: Lesson = lesson(
  "divided-germany-and-the-wall",
  bi("Divided Germany and the Wall", "Хуваагдсан Герман ба Хана"),
  bi("East and West, 1961, 1989 and reunification.", "Зүүн, Баруун, 1961, 1989, дахин нэгдэл."),
  {
    minutes: 11,
    free: true,
    blocks: [
      image("/images/german/berlin-wall-1989.jpg", bi("People on the Berlin Wall in November 1989", "1989 оны 11-р сард Берлиний хана дээр гарсан хүмүүс"), bi("The fall of the Berlin Wall, 10 November 1989. Photo: Wikimedia Commons, CC0.", "Берлиний хана нурсан нь, 1989 оны 11-р сарын 10. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "After 1945 Germany was split. In 1949 two states were founded: the democratic Federal Republic (West Germany) and the communist German Democratic Republic (East Germany, the GDR). In 1961 the GDR built the Berlin Wall to stop its people leaving.\n\nThe GDR and Mongolia were close partners: thousands of Mongolians studied and trained there, and many still speak German. On 9 November 1989, after peaceful protests, the Wall opened, and on 3 October 1990 Germany was reunited. That day is now the national holiday.",
          "1945 оноос хойш Герман хуваагдсан. 1949 онд ардчилсан Холбооны Бүгд Найрамдах Улс (Баруун Герман), коммунист Германы Ардчилсан Бүгд Найрамдах Улс (Зүүн Герман, ГДР) гэсэн хоёр улс байгуулагдсан. 1961 онд ГДР иргэдээ дүрвэхээс сэргийлж Берлиний ханыг барьжээ.\n\nГДР, Монгол хоёр ойр түншүүд байсан: мянга мянган монгол хүн тэнд суралцаж, мэргэжил эзэмшсэн бөгөөд олонх нь одоо ч герман хэлээр ярьдаг. 1989 оны 11-р сарын 9-нд тайван жагсаалын дараа хана нээгдэж, 1990 оны 10-р сарын 3-нд Герман дахин нэгдсэн. Энэ өдөр одоо үндэсний баяр болжээ.",
        ),
      ),
    ],
    vocabulary: [w("die Mauer", "ди мауэр", "wall", "хана"), w("die DDR", "ди дэ-дэ-эр", "East Germany (GDR)", "ГДР, Зүүн Герман"), w("die Wiedervereinigung", "ди видэрфэрайнигунг", "reunification", "дахин нэгдэл")],
    quiz: quiz([
      q("wl1", bi("The Berlin Wall fell in…", "Берлиний хана… онд нурсан"), [bi("1989", "1989"), bi("1961", "1961"), bi("1945", "1945")], 0),
      q("wl2", bi("Germany's national day, 3 October, marks…", "Германы үндэсний баяр 10-р сарын 3 бол…"), [bi("reunification in 1990", "1990 оны дахин нэгдэл"), bi("the end of the war", "дайны төгсгөл"), bi("Luther's theses", "Лютерийн тезис")], 0),
    ]),
  },
);

const todayDe: Lesson = lesson(
  "germany-and-mongolia-today",
  bi("Germany and Mongolia today", "Өнөөгийн Герман ба Монгол"),
  bi("A leading EU country and a long friendship.", "ЕХ-ны тэргүүлэх орон ба урт удаан нөхөрлөл."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Today Germany is a federal democracy at the heart of the European Union, and uses the euro. It has welcomed millions of immigrants and refugees, and needs skilled workers in health care, engineering and trades.\n\nGermany is one of Mongolia's important “third neighbours”: it supports education, mining and vocational training, and there is a German-Mongolian Institute for Resources and Technology near Ulaanbaatar. The generation of Mongolians who studied in the GDR built a lasting bridge, and young Mongolians are crossing it again today.",
          "Өнөөдөр Герман бол Европын холбооны төвд орших, еврог хэрэглэдэг холбооны ардчилсан улс. Тэр сая сая цагаач, дүрвэгсдийг хүлээн авсан бөгөөд эрүүл мэнд, инженер, гар урлалын салбарт мэргэжилтэй ажилчид хэрэгтэй байна.\n\nГерман бол Монголын чухал «гуравдагч хөрш»-ийн нэг: боловсрол, уул уурхай, мэргэжлийн сургалтыг дэмждэг бөгөөд Улаанбаатарын ойролцоо Монгол-Германы хамтарсан Ашигт малтмал, технологийн их сургууль бий. ГДР-т суралцсан үеийн монголчууд бат бөх гүүр тавьсан бөгөөд өнөөдөр залуу монголчууд түүгээр дахин гаталж байна.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with German for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Герман хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("die EU", "ди ээ-уу", "the European Union", "Европын холбоо"), w("die Freundschaft", "ди фройндшафт", "friendship", "нөхөрлөл"), w("die Ausbildung", "ди аусбильдунг", "vocational training", "мэргэжлийн сургалт")],
    quiz: quiz([
      q("td3", bi("Germany is one of Mongolia's…", "Герман бол Монголын…"), [bi("“third neighbours”", "«гуравдагч хөрш»"), bi("border neighbours", "хил залгаа хөрш")], 0),
      q("td4", bi("Germany's currency is…", "Германы мөнгөн тэмдэгт…"), [bi("the euro", "евро"), bi("the mark", "марк"), bi("the dollar", "доллар")], 0),
    ]),
  },
);

export const germanHistory: Course = {
  slug: "german-history-introduction",
  category: "german",
  subject: "de",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("German History: An Introduction", "Германы түүхийн танилцуулга"),
  subtitle: bi("From the Holy Roman Empire to the fall of the Wall, and Germany and Mongolia. Free.", "Ариун Ромын эзэнт гүрнээс Хана нурах хүртэл, Герман ба Монгол. Үнэгүй."),
  description: bi(
    "Six short lessons on German history: the Holy Roman Empire, Gutenberg and Luther, unification in 1871, the world wars and the Holocaust, divided Germany and the Berlin Wall, and Germany and Mongolia today. Every lesson is free.",
    "Германы түүхийн зургаан богино хичээл: Ариун Ромын эзэнт гүрэн, Гутенберг ба Лютер, 1871 оны нэгдэл, дэлхийн дайнууд ба Холокост, хуваагдсан Герман ба Берлиний хана, өнөөгийн Герман ба Монгол. Бүх хичээл үнэгүй.",
  ),
  image: "/images/german/berlin-wall-1989.jpg",
  imageAlt: bi("The fall of the Berlin Wall, 1989", "Берлиний хана нурсан нь, 1989"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Place the main periods of German history on a timeline", "Германы түүхийн гол үеүдийг цаг хугацааны дагуу байршуулах"),
    bi("Explain why Germany was divided and how it reunited", "Герман яагаад хуваагдаж, хэрхэн дахин нэгдсэнийг тайлбарлах"),
    bi("Describe the ties between Germany and Mongolia", "Герман ба Монголын харилцааг тайлбарлах"),
  ],
  price: null,
  modules: [
    { slug: "empire-to-unification", number: 1, title: bi("Empire to Unification", "Эзэнт гүрнээс нэгдэл хүртэл"), summary: bi("The Holy Roman Empire, Luther and 1871.", "Ариун Ромын эзэнт гүрэн, Лютер, 1871."), lessons: [empireDe, lutherDe, unificationDe] },
    { slug: "twentieth-century", number: 2, title: bi("The 20th Century and Today", "XX зуун ба өнөөдөр"), summary: bi("Wars, the Wall and Germany today.", "Дайн, Хана, өнөөгийн Герман."), lessons: [warsDe, wallDe, todayDe] },
  ] satisfies Module[],
};
