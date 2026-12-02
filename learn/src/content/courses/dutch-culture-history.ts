import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/* Dutch Culture and Customs (paid) and Dutch History: An Introduction (free). DRAFT CONTENT for Mongolian speakers. */

// ---------- Culture ----------

const nlGlance: Lesson = lesson(
  "the-netherlands-at-a-glance",
  bi("The Netherlands at a glance", "Нидерланд товчхон"),
  bi("A small, flat, crowded country built against the sea.", "Далайтай тэмцэж бүтээсэн жижиг, тэгш, хүн ам шигүү орон."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/dutch/amsterdam-canal.jpg", bi("Canal houses in Amsterdam", "Амстердамын сувгийн байшингууд"), bi("Canal houses, Amsterdam. Photo: Wikimedia Commons, CC0.", "Амстердамын сувгийн байшингууд. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "The Netherlands has about 18 million people in an area smaller than Khövsgöl province, one of the most crowded countries in Europe. Amsterdam is the capital, but the government sits in The Hague (Den Haag); Rotterdam has Europe's largest port.\n\nAbout a quarter of the land lies below sea level, protected by dikes, dunes and pumps (once windmills). The country is famous for tulips, cheese, bicycles, and painters like Rembrandt and Van Gogh.",
          "Нидерланд Хөвсгөл аймгаас жижиг нутаг дэвсгэрт 18 орчим сая хүн амтай, Европын хамгийн хүн ам шигүү орнуудын нэг. Нийслэл нь Амстердам ч засгийн газар нь Гаагт (Den Haag) байрладаг; Роттердамд Европын хамгийн том боомт бий.\n\nНутгийн дөрөвний нэг орчим нь далайн түвшнээс доор оршдог бөгөөд далан, элсэн манхан, насос (эрт үед салхин тээрэм)-оор хамгаалагддаг. Энэ орон алтанзул, бяслаг, дугуй, Рембрандт, Ван Гог зэрэг зураачдаараа алдартай.",
        ),
      ),
    ],
    vocabulary: [w("Amsterdam", "амстэрдам", "Amsterdam", "Амстердам"), w("de molen", "дэ моолэн", "windmill", "салхин тээрэм"), w("de dijk", "дэ дэйк", "dike", "далан"), w("de tulp", "дэ тюлп", "tulip", "алтанзул")],
    quiz: quiz([
      q("ng1", bi("Where does the Dutch government sit?", "Нидерландын засгийн газар хаана байрладаг вэ?"), [bi("The Hague", "Гааг"), bi("Amsterdam", "Амстердам"), bi("Rotterdam", "Роттердам")], 0),
      q("ng2", bi("How much of the Netherlands is below sea level?", "Нидерландын хэдий хэмжээ далайн түвшнээс доор вэ?"), [bi("about a quarter", "дөрөвний нэг орчим"), bi("none", "огт үгүй"), bi("all of it", "бүгд")], 0),
    ]),
  },
);

const directNl: Lesson = lesson(
  "dutch-directness",
  bi("Directness, planning and birthdays", "Шууд байдал, төлөвлөгөө, төрсөн өдөр"),
  bi("Doe normaal, the agenda and congratulating everyone.", "Doe normaal, хуваарь, хүн бүрт баяр хүргэх."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "The Dutch are known for being very direct: they say what they think, ask questions openly and expect the same from you. It isn't rude; it's honesty. Doe normaal (“just act normal”) sums up their dislike of showing off.\n\nLife is planned: friends book visits in their agenda weeks ahead, and dinner is early, around 6 pm. If you drop in, you may be offered coffee with one biscuit.\n\nAt a Dutch birthday party, guests sit in a circle and you congratulate not only the birthday person but also their family: Gefeliciteerd met je moeder! (congratulations on your mother!).",
          "Голландчууд маш шууд гэдгээрээ алдартай: бодсоноо хэлж, нээлттэй асууж, танаас ч мөн адил хүлээдэг. Энэ нь бүдүүлэг биш, шударга байдал. Doe normaal («зүгээр л хэвийн байгаарай») гэдэг нь онгирох дургүй зангаа илэрхийлдэг.\n\nАмьдрал төлөвлөгөөтэй: найз нөхөд хэдэн долоо хоногийн өмнөөс хуваарьтаа уулзалт товлодог бөгөөд оройн хоол эрт, 18 цаг орчимд. Гэнэт очвол нэг жигнэмэгтэй кофе санал болгож магадгүй.\n\nГолланд төрсөн өдрийн үдэшлэгт зочид дугуйран сууж, зөвхөн төрсөн өдөртэй хүнд биш, гэр бүлийнхэнд нь ч баяр хүргэдэг: Gefeliciteerd met je moeder! (ээжийнх нь төрсөн өдрийн баяр хүргэе!).",
        ),
      ),
    ],
    vocabulary: [w("direct", "дирэкт", "direct", "шууд"), w("de agenda", "дэ ахэнда", "diary, calendar", "хуваарь"), w("gefeliciteerd", "хэфэлиситээрт", "congratulations", "баяр хүргэе"), w("verjaardag", "фэрйаардах", "birthday", "төрсөн өдөр")],
    examples: [ex("Gefeliciteerd met je verjaardag!", "хэфэлиситээрт мэт йэ фэрйаардах!", "Төрсөн өдрийн мэнд хүргэе!")],
    quiz: quiz([
      q("dd6", bi("Dutch directness is usually…", "Голландчуудын шууд байдал ихэвчлэн…"), [bi("honesty, not rudeness", "бүдүүлэг биш, шударга байдал"), bi("anger", "уур"), bi("a joke", "хошигнол")], 0),
      q("dd7", bi("At a Dutch birthday you congratulate…", "Голланд төрсөн өдөрт… баяр хүргэдэг"), [bi("the person and their family", "тухайн хүн болон гэр бүлд нь"), bi("only the person", "зөвхөн тухайн хүнд"), bi("no one", "хэнд ч")], 0),
    ]),
  },
);

const holidaysNl: Lesson = lesson(
  "kings-day-and-sinterklaas",
  bi("King's Day and Sinterklaas", "Хааны өдөр ба Синтерклаас"),
  bi("Orange streets in April and presents on 5 December.", "Дөрөвдүгээр сарын улбар шар гудамж, 12-р сарын 5-ны бэлэг."),
  {
    minutes: 10,
    blocks: [
      image("/images/dutch/tulips-monet.jpg", bi("Tulip fields with a windmill", "Салхин тээрэмтэй алтанзулын талбай"), bi("Tulip Fields in Holland by Claude Monet (1886). Public domain.", "Клод Моне, «Голландын алтанзулын талбай» (1886). Нийтийн өмч.")),
      text(
        null,
        bi(
          "On King's Day (Koningsdag, 27 April) the whole country dresses in orange, the royal colour, and streets become huge flea markets and parties. In spring, the tulip fields bloom.\n\nThe children's favourite is Sinterklaas: on the evening of 5 December families exchange presents and funny poems, and eat ginger biscuits (pepernoten) and chocolate letters. Christmas follows, more quietly, with two days of holiday (25–26 December).",
          "Хааны өдөр (Koningsdag, 4-р сарын 27)-өөр бүх улс хааны өнгө болох улбар шар өнгийн хувцас өмсөж, гудамжууд асар том бүүргийн зах, үдэшлэг болон хувирдаг. Хавар алтанзулын талбай цэцэглэдэг.\n\nХүүхдүүдийн хамгийн дуртай баяр нь Синтерклаас: 12-р сарын 5-ны орой гэр бүлүүд бэлэг, хөгжилтэй шүлэг солилцож, цагаан гаатай жигнэмэг (pepernoten), шоколадан үсэг иддэг. Дараа нь Зул сар илүү нам гүм, хоёр өдрийн амралттай (12-р сарын 25–26) тэмдэглэгддэг.",
        ),
      ),
    ],
    vocabulary: [w("Koningsdag", "коонингсдах", "King's Day", "Хааны өдөр"), w("oranje", "оранйэ", "orange", "улбар шар"), w("Sinterklaas", "синтэрклаас", "Sinterklaas", "Синтерклаас"), w("Fijne feestdagen!", "фэйнэ фээстдахэн!", "Happy holidays!", "Баярын мэнд!")],
    quiz: quiz([
      q("hn3", bi("On King's Day people wear…", "Хааны өдрөөр хүмүүс… өмсдөг"), [bi("orange", "улбар шар"), bi("black", "хар"), bi("red and green", "улаан, ногоон")], 0),
      q("hn4", bi("Sinterklaas presents are given on…", "Синтерклаасын бэлгийг… өгдөг"), [bi("5 December", "12-р сарын 5-нд"), bi("27 April", "4-р сарын 27-нд"), bi("1 January", "1-р сарын 1-нд")], 0),
    ]),
  },
);

const foodNlCulture: Lesson = lesson(
  "dutch-food-and-cheese",
  bi("Cheese, bread and stroopwafels", "Бяслаг, талх, строопвафель"),
  bi("Simple lunches, famous cheeses and sweet treats.", "Энгийн өдрийн хоол, алдартай бяслаг, амттан."),
  {
    minutes: 10,
    blocks: [
      image("/images/dutch/gouda-cheese.jpg", bi("Cheeses carried by boat in Gouda", "Гауда хотод завиар зөөж буй бяслаг"), bi("A boat of cheeses in Gouda. Photo: Wikimedia Commons, CC0.", "Гауда хот дахь бяслагтай завь. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "Lunch is usually simple: bread with cheese, and for children often with chocolate sprinkles (hagelslag). Gouda and Edam cheeses are famous worldwide, and Gouda still has a traditional cheese market.\n\nTry stroopwafels (thin waffles with syrup), raw herring with onions at a fish stall, and in winter erwtensoep (thick pea soup). The Dutch also love Indonesian food, from their colonial history.",
          "Өдрийн хоол ихэвчлэн энгийн: бяслагтай талх, хүүхдүүдэд ихэвчлэн шоколадан цацмал (hagelslag)-тай. Гауда, Эдам бяслаг дэлхийд алдартай бөгөөд Гауда хотод уламжлалт бяслагны зах одоо ч бий.\n\nСтроопвафель (сироптой нимгэн вафль), загасны лангуунаас сонгинотой түүхий майга загас (haring), өвөл erwtensoep (өтгөн вандуйн шөл) амсаарай. Колоничлолын түүхийн улмаас голландчууд Индонезийн хоолонд ч их дуртай.",
        ),
      ),
    ],
    vocabulary: [w("de kaas", "дэ каас", "cheese", "бяслаг"), w("de stroopwafel", "дэ строопваафэл", "syrup waffle", "сироптой вафль"), w("hagelslag", "хаахэлслах", "chocolate sprinkles", "шоколадан цацмал"), w("Eet smakelijk!", "ээт смаакэлэк!", "enjoy your meal!", "сайхан хооллоорой!")],
    quiz: quiz([
      q("fc1", bi("Gouda is famous for…", "Гауда… -аараа алдартай"), [bi("cheese", "бяслаг"), bi("rice", "будаа"), bi("tea", "цай")], 0),
      q("fc2", bi("Hagelslag is…", "Hagelslag бол…"), [bi("chocolate sprinkles on bread", "талхан дээрх шоколадан цацмал"), bi("pea soup", "вандуйн шөл"), bi("a fish", "загас")], 0),
    ]),
  },
);

const lifeNl: Lesson = lesson(
  "study-work-and-daily-life-in-the-netherlands",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("English-taught degrees, the BSN and finding a room.", "Англиар заадаг хөтөлбөр, BSN, байр хайх."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "Dutch universities offer hundreds of bachelor's and master's programmes in English, and almost everyone in the Netherlands speaks English well. Still, learning Dutch makes friendships, part-time jobs and daily life much easier.\n\nAfter arriving, register at the town hall to receive your BSN (citizen service number), needed for work, a bank account and the doctor. Housing is hard to find, especially in Amsterdam and Utrecht: start looking early and beware of rental scams. A bike and a rain jacket are essential.",
          "Нидерландын их сургуулиуд англиар заадаг хэдэн зуун бакалавр, магистрын хөтөлбөр санал болгодог бөгөөд бараг хүн бүр англиар сайн ярьдаг. Гэсэн ч голланд хэл сурах нь нөхөрлөл, цагийн ажил, өдөр тутмын амьдралыг хамаагүй хялбар болгоно.\n\nИрснийхээ дараа хотын захиргаанд бүртгүүлж BSN (иргэний үйлчилгээний дугаар) аваарай; ажил, банкны данс, эмчид хэрэгтэй. Байр олоход хэцүү, ялангуяа Амстердам, Утрехтэд: эрт хайж эхэлж, түрээсийн луйвраас болгоомжлоорой. Дугуй, борооны хүрэм заавал хэрэгтэй.",
        ),
      ),
      note(bi("The emergency number in the Netherlands and the whole EU is 112.", "Нидерланд болон бүх ЕХ-ны яаралтай тусламжийн дугаар 112.")),
    ],
    vocabulary: [w("de universiteit", "дэ юнивэрситэйт", "university", "их сургууль"), w("de gemeente", "дэ хэмээнтэ", "town hall, municipality", "хотын захиргаа"), w("het werk", "хэт вэрк", "work", "ажил"), w("de kamer", "дэ каамэр", "room", "өрөө")],
    quiz: quiz([
      q("ln1", bi("The BSN is…", "BSN бол…"), [bi("your citizen service number", "иргэний үйлчилгээний дугаар"), bi("a type of bike", "дугуйн төрөл"), bi("a cheese", "бяслаг")], 0),
      q("ln2", bi("Many Dutch university programmes are taught in…", "Нидерландын олон их сургуулийн хөтөлбөрийг… заадаг"), [bi("English", "англиар"), bi("Mongolian", "монголоор"), bi("Russian", "оросоор")], 0),
    ]),
  },
);

export const dutchCulture: Course = {
  slug: "dutch-culture-and-customs",
  category: "dutch",
  subject: "nl",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Dutch Culture and Customs", "Нидерландын соёл, ёс заншил"),
  subtitle: bi("Directness, King's Day, cheese and daily life in the Netherlands.", "Шууд байдал, Хааны өдөр, бяслаг, Нидерландын өдөр тутмын амьдрал."),
  description: bi(
    "What to know before you study, work or travel in the Netherlands: a country built against the sea, Dutch directness and planning, King's Day and Sinterklaas, cheese, bread and stroopwafels, and practical daily life from the BSN to finding a room. Short, practical lessons with the words you'll need.",
    "Нидерландад суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: далайтай тэмцэж бүтээсэн орон, голландчуудын шууд байдал, төлөвлөгөө, Хааны өдөр ба Синтерклаас, бяслаг, талх, строопвафель, BSN-ээс байр хайх хүртэлх өдөр тутмын амьдрал. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/dutch/gouda-cheese.jpg",
  imageAlt: bi("Cheeses in Gouda", "Гауда хотын бяслаг"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Understand Dutch directness and planning", "Голландчуудын шууд байдал, төлөвлөлтийг ойлгох"),
    bi("Know King's Day, Sinterklaas and Dutch birthday customs", "Хааны өдөр, Синтерклаас, голланд төрсөн өдрийн ёсыг мэдэх"),
    bi("Know everyday Dutch food", "Өдөр тутмын голланд хоолыг мэдэх"),
    bi("Prepare for study and daily life in the Netherlands", "Нидерландад суралцах, амьдрахад бэлтгэх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("The country and Dutch directness.", "Улс орон ба голландчуудын шууд байдал."), lessons: [nlGlance, directNl] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Holidays, food and life in the Netherlands.", "Баяр, хоол, Нидерланд дахь амьдрал."), lessons: [holidaysNl, foodNlCulture, lifeNl] },
  ] satisfies Module[],
};

// ---------- History ----------

const waterNl: Lesson = lesson(
  "land-from-the-sea",
  bi("Land from the sea", "Далайгаас булаасан газар"),
  bi("Dikes, polders and windmills.", "Далан, польдер, салхин тээрэм."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Low Countries (“Netherlands” means “low lands”) were once marshes and river deltas. From the Middle Ages people built dikes, drained lakes with windmills and created new land called polders. There is a saying: “God created the world, but the Dutch created the Netherlands.”\n\nThis constant work against the water taught people to cooperate and compromise, which many say still shapes Dutch society: the “polder model” of reaching agreement together.",
          "Нам дор газар (Нидерланд гэдэг нь «нам дор газар» гэсэн утгатай) нэгэн цагт намаг, голын бэлчир байв. Дундад зуунаас хүмүүс далан барьж, салхин тээрмээр нуурыг шавхаж, польдер гэдэг шинэ газар бий болгожээ. «Бурхан дэлхийг бүтээсэн, харин голландчууд Нидерландыг бүтээсэн» гэсэн үг бий.\n\nУстай байнга тэмцсэн нь хүмүүсийг хамтран ажиллаж, тохиролцоход сургасан бөгөөд энэ нь Голландын нийгэмд одоо ч нөлөөлдөг гэж олон хүн үздэг: хамтдаа тохиролцоонд хүрэх «польдер загвар».",
        ),
      ),
    ],
    vocabulary: [w("de polder", "дэ польдэр", "polder (reclaimed land)", "польдер (шавхсан газар)"), w("de zee", "дэ зээ", "sea", "далай"), w("de geschiedenis", "дэ хэсхийдэнис", "history", "түүх")],
    quiz: quiz([
      q("wa1", bi("A polder is…", "Польдер бол…"), [bi("land won from water", "уснаас булааж авсан газар"), bi("a type of cheese", "бяслагны төрөл"), bi("a king", "хаан")], 0),
      q("wa2", bi("“Netherlands” means…", "«Нидерланд» гэдэг нь…"), [bi("low lands", "нам дор газар"), bi("high mountains", "өндөр уулс"), bi("cold sea", "хүйтэн далай")], 0),
    ]),
  },
);

const revoltNl: Lesson = lesson(
  "revolt-against-spain",
  bi("The revolt against Spain", "Испанийн эсрэг бослого"),
  bi("William of Orange and independence in 1648.", "Оранжийн Виллем ба 1648 оны тусгаар тогтнол."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In the 1500s the Low Countries belonged to the Spanish Habsburg king. Heavy taxes and the persecution of Protestants led to a revolt in 1568, led by William of Orange, “the father of the fatherland”. That's why orange is still the national colour.\n\nAfter eighty years of war, Spain recognised the independent Dutch Republic in 1648. The southern provinces stayed under Spain and later became Belgium.",
          "1500-аад онд Нам дор газар Испанийн Габсбургийн хаанд харьяалагдаж байв. Хүнд татвар, протестантуудыг хавчсан нь 1568 онд «эх орны эцэг» Оранжийн Виллемээр удирдуулсан бослогод хүргэжээ. Иймээс улбар шар одоо ч үндэсний өнгө хэвээр байна.\n\nНаян жилийн дайны дараа Испани 1648 онд тусгаар тогтносон Голландын Бүгд Найрамдах Улсыг хүлээн зөвшөөрсөн. Өмнөд мужууд Испанийн мэдэлд үлдэж, хожим Бельги болсон.",
        ),
      ),
    ],
    vocabulary: [w("de opstand", "дэ опстант", "revolt", "бослого"), w("de onafhankelijkheid", "дэ онафханкэлэкхэйт", "independence", "тусгаар тогтнол"), w("Willem van Oranje", "виллэм фан оранйэ", "William of Orange", "Оранжийн Виллем")],
    quiz: quiz([
      q("rv1", bi("Why is orange the Dutch national colour?", "Яагаад улбар шар нь Голландын үндэсний өнгө вэ?"), [bi("Because of William of Orange", "Оранжийн Виллемээс болж"), bi("Because of oranges grown there", "Тэнд жүрж ургадаг учраас"), bi("Because of tulips", "Алтанзулаас болж")], 0),
      q("rv2", bi("The Dutch Republic was recognised in…", "Голландын Бүгд Найрамдах Улсыг… онд хүлээн зөвшөөрсөн"), [bi("1648", "1648"), bi("1945", "1945"), bi("1500", "1500")], 0),
    ]),
  },
);

const goldenAge: Lesson = lesson(
  "the-golden-age",
  bi("The Golden Age", "Алтан үе"),
  bi("Ships, trade, Rembrandt and a world city.", "Хөлөг онгоц, худалдаа, Рембрандт, дэлхийн хот."),
  {
    minutes: 11,
    free: true,
    blocks: [
      image("/images/dutch/night-watch.jpg", bi("Rembrandt's Night Watch in the Rijksmuseum", "Рейксмузей дэх Рембрандтын «Шөнийн харуул»"), bi("The Night Watch by Rembrandt (1642), Rijksmuseum, Amsterdam. Public domain.", "Рембрандт, «Шөнийн харуул» (1642), Амстердамын Рейксмузей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "The 1600s were the Dutch Golden Age. The tiny republic became the world's leading trading nation: the Dutch East India Company (VOC), founded in 1602, was the first company to sell shares on a stock exchange. Amsterdam grew rich, built its famous canal rings and welcomed refugees and free thinkers from all over Europe.\n\nArt and science flowered: Rembrandt painted The Night Watch, Vermeer painted Girl with a Pearl Earring, and Antonie van Leeuwenhoek was the first to see bacteria through a microscope.",
          "1600-аад он бол Голландын алтан үе. Жижигхэн бүгд найрамдах улс дэлхийн тэргүүлэх худалдааны орон болсон: 1602 онд байгуулагдсан Голландын Зүүн Энэтхэгийн компани (VOC) хувьцаагаа хөрөнгийн биржид арилжсан анхны компани байв. Амстердам баяжиж, алдарт сувгийн цагиргуудаа барьж, Европын өнцөг булан бүрээс ирсэн дүрвэгсэд, чөлөөт сэтгэгчдийг хүлээн авчээ.\n\nУрлаг, шинжлэх ухаан цэцэглэсэн: Рембрандт «Шөнийн харуул», Вермеер «Сувдан ээмэгтэй охин»-ыг зурж, Антони ван Левенгук микроскопоор нянг анх харсан хүн болжээ.",
        ),
      ),
    ],
    vocabulary: [w("de Gouden Eeuw", "дэ хаудэн ээв", "the Golden Age", "Алтан үе"), w("het schip", "хэт схип", "ship", "хөлөг онгоц"), w("de schilder", "дэ схильдэр", "painter", "зураач")],
    quiz: quiz([
      q("ga13", bi("Who painted The Night Watch?", "«Шөнийн харуул»-ыг хэн зурсан бэ?"), [bi("Rembrandt", "Рембрандт"), bi("Van Gogh", "Ван Гог"), bi("Monet", "Моне")], 0),
      q("ga14", bi("The Dutch East India Company was founded in…", "Голландын Зүүн Энэтхэгийн компани… онд байгуулагдсан"), [bi("1602", "1602"), bi("1940", "1940"), bi("1800", "1800")], 0),
    ]),
  },
);

const coloniesNl: Lesson = lesson(
  "trade-and-colonies",
  bi("Trade and colonies", "Худалдаа ба колони"),
  bi("Indonesia, Suriname, New Amsterdam, and a painful legacy.", "Индонез, Суринам, Шинэ Амстердам, гашуун өв."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Dutch trade built an overseas empire: the islands of Indonesia, Suriname in South America, Caribbean islands, and for a time New Amsterdam in North America, which the English renamed New York in 1664. Dutch traders were also the only Europeans allowed to trade with Japan for two centuries.\n\nThis wealth had a dark side: forced labour and the Atlantic slave trade. Slavery was abolished in Dutch colonies only in 1863, and in 2022–2023 the Dutch government and king formally apologised. Indonesia became independent in 1945–1949, and Suriname in 1975.",
          "Голландын худалдаа далайн чанад дахь эзэнт гүрнийг бий болгосон: Индонезийн арлууд, Өмнөд Америкийн Суринам, Карибын арлууд, мөн хэсэг хугацаанд Хойд Америкийн Шинэ Амстердам, 1664 онд англичууд үүнийг Нью-Йорк гэж нэрлэжээ. Голланд худалдаачид мөн хоёр зууны турш Японтой худалдаа хийхийг зөвшөөрсөн цорын ганц европчууд байв.\n\nЭнэ баялаг харанхуй талтай: албадан хөдөлмөр, Атлантын боолын худалдаа. Голландын колониудад боолчлолыг зөвхөн 1863 онд халсан бөгөөд 2022–2023 онд Голландын засгийн газар, хаан албан ёсоор уучлалт гуйсан. Индонез 1945–1949 онд, Суринам 1975 онд тусгаар тогтносон.",
        ),
      ),
    ],
    vocabulary: [w("de handel", "дэ хандэл", "trade", "худалдаа"), w("de kolonie", "дэ колоний", "colony", "колони"), w("de slavernij", "дэ слаафэрнэй", "slavery", "боолчлол")],
    quiz: quiz([
      q("co1", bi("New Amsterdam is today called…", "Шинэ Амстердамыг одоо… гэдэг"), [bi("New York", "Нью-Йорк"), bi("Jakarta", "Жакарта"), bi("Amsterdam", "Амстердам")], 0),
      q("co2", bi("Which country was a Dutch colony?", "Аль улс Голландын колони байсан бэ?"), [bi("Indonesia", "Индонез"), bi("Mongolia", "Монгол"), bi("Russia", "Орос")], 0),
    ]),
  },
);

const twentiethNl: Lesson = lesson(
  "war-and-the-delta-works",
  bi("War, Anne Frank and the Delta Works", "Дайн, Анне Франк, Дельтагийн байгууламж"),
  bi("Occupation 1940–1945, and the great flood of 1953.", "1940–1945 оны эзлэлт, 1953 оны их үер."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Nazi Germany occupied the Netherlands from 1940 to 1945. Most of the country's Jews were deported and murdered; the diary of Anne Frank, a Jewish girl hiding in an Amsterdam canal house, became one of the most read books in the world. The last winter of the war was the “Hunger Winter”.\n\nIn 1953 a storm flood killed more than 1,800 people in the south-west. In response the Dutch built the Delta Works, giant dams and storm barriers that are among the greatest engineering projects in the world.",
          "Нацист Герман 1940–1945 онд Нидерландыг эзэлсэн. Тус улсын еврейчүүдийн ихэнхийг цөлж, хөнөөсөн; Амстердамын сувгийн байшинд нуугдаж байсан еврей охин Анне Франкийн өдрийн тэмдэглэл дэлхийн хамгийн их уншигдсан номын нэг болжээ. Дайны сүүлчийн өвлийг «Өлсгөлөнгийн өвөл» гэдэг.\n\n1953 онд шуургатай үер баруун өмнөд хэсэгт 1800 гаруй хүний амийг авчээ. Үүний хариуд голландчууд дэлхийн хамгийн том инженерийн төслүүдийн нэг болох асар том далан, шуурганы хаалт бүхий Дельтагийн байгууламжийг барьсан.",
        ),
      ),
    ],
    vocabulary: [w("de oorlog", "дэ оорлох", "war", "дайн"), w("de overstroming", "дэ оовэрстроминг", "flood", "үер"), w("het dagboek", "хэт дахбук", "diary", "өдрийн тэмдэглэл")],
    quiz: quiz([
      q("tw1", bi("Anne Frank's diary was written while she was…", "Анне Франк өдрийн тэмдэглэлээ… бичсэн"), [bi("hiding in Amsterdam", "Амстердамд нуугдаж байхдаа"), bi("travelling in Asia", "Азиар аялж байхдаа"), bi("at university", "их сургуульд байхдаа")], 0),
      q("tw2", bi("The Delta Works were built after…", "Дельтагийн байгууламжийг… дараа барьсан"), [bi("the 1953 flood", "1953 оны үерийн"), bi("the Golden Age", "Алтан үеийн"), bi("King's Day", "Хааны өдрийн")], 0),
    ]),
  },
);

const todayNl: Lesson = lesson(
  "the-netherlands-today",
  bi("The Netherlands today", "Өнөөгийн Нидерланд"),
  bi("A founding member of Europe and a home of international law.", "Европын үүсгэн байгуулагч гишүүн, олон улсын эрх зүйн төв."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Netherlands is a constitutional monarchy, a founding member of what became the European Union, and an international centre of justice: The Hague hosts the International Court of Justice and the International Criminal Court. It is known for tolerance, open debate, and world-leading farming technology and water engineering.\n\nFor Mongolians it offers excellent universities, especially in agriculture, water and engineering, and its experience with dairy farming and water management is useful for Mongolia's own development.",
          "Нидерланд бол үндсэн хуульт хаант засаглалтай, хожим Европын холбоо болсон байгууллагын үүсгэн байгуулагч гишүүн бөгөөд олон улсын шударга ёсны төв: Гаагт Олон улсын шүүх, Олон улсын эрүүгийн шүүх байрладаг. Хүлээцтэй байдал, нээлттэй хэлэлцүүлэг, дэлхийд тэргүүлэх хөдөө аж ахуйн технологи, усны инженерчлэлээрээ алдартай.\n\nМонголчуудад, ялангуяа хөдөө аж ахуй, ус, инженерийн чиглэлээр маш сайн их сургуулиуд санал болгодог бөгөөд сүүний аж ахуй, усны менежментийн туршлага нь Монголын хөгжилд ч хэрэгтэй.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with Dutch for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Голланд хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("de koning", "дэ коонинг", "king", "хаан"), w("Europa", "өйроопа", "Europe", "Европ"), w("het recht", "хэт рэхт", "law, justice", "эрх зүй")],
    quiz: quiz([
      q("tn5", bi("Which court is in The Hague?", "Гаагт ямар шүүх байдаг вэ?"), [bi("The International Court of Justice", "Олон улсын шүүх"), bi("No courts at all", "Огт шүүх байхгүй")], 0),
      q("tn6", bi("The Netherlands is a…", "Нидерланд бол…"), [bi("constitutional monarchy", "үндсэн хуульт хаант засаглалтай улс"), bi("republic with a president", "ерөнхийлөгчтэй бүгд найрамдах улс")], 0),
    ]),
  },
);

export const dutchHistory: Course = {
  slug: "dutch-history-introduction",
  category: "dutch",
  subject: "nl",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Dutch History: An Introduction", "Нидерландын түүхийн танилцуулга"),
  subtitle: bi("From land won from the sea to the Golden Age and today. Free.", "Далайгаас булаасан газраас Алтан үе, өнөөг хүртэл. Үнэгүй."),
  description: bi(
    "Six short lessons on Dutch history: building land against the sea, the revolt against Spain, the Golden Age of trade and art, colonies and their painful legacy, the Second World War and the Delta Works, and the Netherlands today. Every lesson is free.",
    "Нидерландын түүхийн зургаан богино хичээл: далайтай тэмцэж газар бүтээсэн нь, Испанийн эсрэг бослого, худалдаа, урлагийн Алтан үе, колони ба тэдгээрийн гашуун өв, Дэлхийн II дайн ба Дельтагийн байгууламж, өнөөгийн Нидерланд. Бүх хичээл үнэгүй.",
  ),
  image: "/images/dutch/night-watch.jpg",
  imageAlt: bi("Rembrandt's Night Watch", "Рембрандтын «Шөнийн харуул»"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Explain how the Dutch built their land against the sea", "Голландчууд далайтай тэмцэж газраа хэрхэн бүтээснийг тайлбарлах"),
    bi("Describe the Golden Age and its legacy", "Алтан үе ба түүний өвийг тайлбарлах"),
    bi("Place the main events of Dutch history on a timeline", "Нидерландын түүхийн гол үйл явдлыг цаг хугацааны дагуу байршуулах"),
  ],
  price: null,
  modules: [
    { slug: "making-the-netherlands", number: 1, title: bi("Making the Netherlands", "Нидерланд бүрэлдсэн нь"), summary: bi("Water, revolt and the Golden Age.", "Ус, бослого, Алтан үе."), lessons: [waterNl, revoltNl, goldenAge] },
    { slug: "empire-to-today", number: 2, title: bi("Empire to Today", "Эзэнт гүрнээс өнөөг хүртэл"), summary: bi("Colonies, war and the modern Netherlands.", "Колони, дайн, орчин үеийн Нидерланд."), lessons: [coloniesNl, twentiethNl, todayNl] },
  ] satisfies Module[],
};
