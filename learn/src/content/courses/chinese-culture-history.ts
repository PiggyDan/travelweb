import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/*
 * Chinese Culture and Customs (paid) and Chinese History: An Introduction (free).
 * DRAFT CONTENT for Mongolian speakers. Customs vary by region and generation.
 */

// ---------- Culture ----------

const chinaGlance: Lesson = lesson(
  "china-at-a-glance",
  bi("China at a glance", "Хятад товчхон"),
  bi("Our southern neighbour: people, regions and languages.", "Өмнөд хөрш: хүн ам, бүс нутаг, хэл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/chinese/great-wall.jpg", bi("The Great Wall near Beijing", "Бээжингийн ойролцоох цагаан хэрэм"), bi("The Great Wall of China. Photo: Wikimedia Commons, CC0.", "Хятадын цагаан хэрэм. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "China has about 1.4 billion people, the second-largest population in the world after India. The capital is Beijing (北京), the biggest city Shanghai (上海). Most people are Han Chinese, and the state recognises 55 other ethnic groups, including Mongols, Tibetans, Uyghurs and Manchus.\n\nMandarin is taught in every school, but people also speak regional languages such as Cantonese in Guangdong and Hong Kong. The north is cold and eats more wheat (noodles, dumplings); the south is warm and eats more rice.",
          "Хятад 1.4 тэрбум орчим хүн амтай, Энэтхэгийн дараа хүн амаараа дэлхийд хоёрт ордог. Нийслэл нь Бээжин (北京), хамгийн том хот нь Шанхай (上海). Хүн амын ихэнх нь хань үндэстэн, мөн монгол, түвд, уйгур, манж зэрэг өөр 55 үндэстэн ястныг төрөөс хүлээн зөвшөөрдөг.\n\nМандарин хэлийг бүх сургуульд заадаг ч Гуандун, Хонконгод кантон хэл зэрэг нутгийн хэлээр бас ярьдаг. Хойд хэсэг нь хүйтэн, гурилан хоол (гоймон, банш) их иддэг; өмнөд хэсэг нь дулаан, будаа их иддэг.",
        ),
      ),
    ],
    vocabulary: [w("北京", "běijīng", "Beijing", "Бээжин"), w("上海", "shànghǎi", "Shanghai", "Шанхай"), w("普通话", "pǔtōnghuà", "Mandarin", "мандарин хэл")],
    quiz: quiz([
      q("cg1", bi("The capital of China is…", "Хятадын нийслэл…"), [bi("Beijing", "Бээжин"), bi("Shanghai", "Шанхай"), bi("Hong Kong", "Хонконг")], 0),
      q("cg2", bi("Northern China eats more…", "Хойд Хятадад илүү их… иддэг"), [bi("wheat: noodles and dumplings", "гурилан хоол: гоймон, банш"), bi("rice", "будаа"), bi("fish only", "зөвхөн загас")], 0),
    ]),
  },
);

const faceAndGifts: Lesson = lesson(
  "face-respect-and-gifts",
  bi("Face, respect and gifts", "Нүүр царай, хүндлэл, бэлэг"),
  bi("面子, two hands, and the gifts to avoid.", "面子, хоёр гар, өгч болохгүй бэлэг."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "面子 (miànzi, “face”) is a person's dignity in front of others. Avoid criticising or embarrassing someone in public; disagree gently and in private. Praise is welcome, and people often answer modestly: 哪里哪里 (nǎli nǎli, “not at all”).\n\nGive and receive business cards, gifts and money with both hands, as Mongolians do with snuff bottles and gifts. Respect age and position: greet the most senior person first.\n\nGifts: fruit, tea, sweets or something from Mongolia are good choices. Avoid clocks (送钟 sounds like attending a funeral), and sets of four. A gift is often refused once or twice before it's accepted, and it's usually not opened in front of the giver.",
          "面子 (мяньз, «нүүр царай») бол бусдын өмнөх хүний нэр төр. Хүнийг олны өмнө шүүмжлэх, ичээхээс зайлсхийж, санал зөрвөл зөөлөн, ганцаарчлан хэлээрэй. Магтаалд дуртай бөгөөд ихэвчлэн даруухнаар 哪里哪里 (нали нали, «яалаа гэж») гэж хариулдаг.\n\nНэрийн хуудас, бэлэг, мөнгийг хоёр гараар өгч, авна, монголчууд хөөрөг, бэлэг өгдөгтэй адил. Нас, албан тушаалыг хүндэл: хамгийн ахмад хүнтэй эхэлж мэндэл.\n\nБэлэг: жимс, цай, чихэр эсвэл Монголоос авчирсан зүйл тохиромжтой. Цаг (送钟 «оршуулгад очих» гэдэгтэй ижил сонсогддог), дөрвөн ширхэгтэй зүйлсээс зайлсхий. Бэлгийг ихэвчлэн нэг хоёр удаа татгалзаад дараа нь хүлээн авдаг бөгөөд өгсөн хүний өмнө задалдаггүй.",
        ),
      ),
    ],
    vocabulary: [w("面子", "miànzi", "face, dignity", "нэр төр"), w("礼物", "lǐwù", "gift", "бэлэг"), w("哪里哪里", "nǎli nǎli", "not at all (modest reply)", "яалаа гэж (даруу хариу)")],
    examples: [ex("这是给你的礼物。", "zhè shì gěi nǐ de lǐwù.", "Энэ бол чамд өгөх бэлэг.")],
    quiz: quiz([
      q("fg1", bi("Which gift should you avoid?", "Ямар бэлэг өгөхөөс зайлсхийх вэ?"), [bi("a clock", "цаг"), bi("tea", "цай"), bi("fruit", "жимс")], 0),
      q("fg2", bi("You give a business card…", "Нэрийн хуудсыг…"), [bi("with both hands", "хоёр гараар өгнө"), bi("by throwing it on the table", "ширээн дээр шидэж өгнө"), bi("with the left hand only", "зөвхөн зүүн гараар өгнө")], 0),
    ]),
  },
);

const festivalsZh: Lesson = lesson(
  "chinese-festivals",
  bi("Festivals", "Баяр ёслол"),
  bi("Spring Festival, red envelopes, mooncakes and dragon boats.", "Хаврын баяр, улаан дугтуй, сарны боов, лууны завь."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "The Spring Festival (春节, Chūnjié) is the Chinese New Year, on the same lunar calendar as our Tsagaan Sar, so the dates are often close. Hundreds of millions travel home; families eat dumplings, set off fireworks, decorate doors with red paper and give children money in red envelopes (红包, hóngbāo). The greeting is 新年快乐 (xīnnián kuàilè, Happy New Year).\n\nThe Mid-Autumn Festival (中秋节) is a family night of moon-watching and mooncakes. The Dragon Boat Festival (端午节) has boat races and sticky-rice parcels (粽子). National Day on 1 October starts a week-long holiday.",
          "Хаврын баяр (春节, Чүньжэ) бол хятадын шинэ жил бөгөөд манай Цагаан сартай нэг сарны тооллоор тэмдэглэдэг тул огноо нь ихэвчлэн ойролцоо. Хэдэн зуун сая хүн нутаг буцдаг; гэр бүлүүд банш идэж, салют буудуулж, хаалгаа улаан цаасаар чимэглэж, хүүхдүүдэд улаан дугтуйтай мөнгө (红包, хунбао) өгдөг. Мэндчилгээ нь 新年快乐 (шиньнянь куайлэ, шинэ жилийн мэнд).\n\nНамрын дунд сарын баяр (中秋节) бол гэр бүлээрээ сар ширтэж, сарны боов иддэг үдэш. Лууны завины баяр (端午节) завины уралдаан, наалдамхай будаатай боодол (粽子)-той. 10-р сарын 1-ний Үндэсний баяраар долоо хоногийн амралт эхэлдэг.",
        ),
      ),
    ],
    vocabulary: [w("春节", "chūnjié", "Spring Festival", "Хаврын баяр"), w("红包", "hóngbāo", "red envelope", "улаан дугтуй"), w("新年快乐", "xīnnián kuàilè", "Happy New Year", "Шинэ жилийн мэнд"), w("月饼", "yuèbing", "mooncake", "сарны боов")],
    examples: [ex("春节快乐！", "chūnjié kuàilè!", "Хаврын баярын мэнд!")],
    quiz: quiz([
      q("fz1", bi("Children get money in…", "Хүүхдүүд мөнгийг… авдаг"), [bi("red envelopes", "улаан дугтуйгаар"), bi("white envelopes", "цагаан дугтуйгаар"), bi("boxes of four", "дөрвөн хайрцгаар")], 0),
      q("fz2", bi("Mooncakes are eaten at…", "Сарны боовыг… иддэг"), [bi("the Mid-Autumn Festival", "Намрын дунд сарын баяраар"), bi("National Day", "Үндэсний баяраар"), bi("the Dragon Boat Festival", "Лууны завины баяраар")], 0),
    ]),
  },
);

const tableZh: Lesson = lesson(
  "food-tea-and-table-manners",
  bi("Food, tea and the table", "Хоол, цай, ширээний ёс"),
  bi("Sharing dishes, chopsticks, toasts and tea.", "Хоол хуваалцах, савх, хундага өргөх, цай."),
  {
    minutes: 12,
    blocks: [
      image("/images/chinese/tea-1870s.jpg", bi("Men drinking tea in China, 1870s", "1870-аад оны Хятадад цай ууж буй эрчүүд"), bi("Taking tea in China, photographed by Lai Afong in the 1870s. Public domain.", "Хятадад цай ууж буй нь, 1870-аад онд Лай Афонгийн авсан зураг. Нийтийн өмч.")),
      text(
        null,
        bi(
          "At a Chinese meal, dishes are placed in the middle and everyone shares; often a round table turns. The host orders and usually pays, and friends may argue politely over who pays.\n\nChopsticks: never stand them upright in rice (it looks like incense at a funeral), and don't point them at people. A toast is 干杯 (gānbēi, “dry the cup”); hold your glass a little lower than an older person's when clinking.\n\nTea is drunk without milk or sugar: green, oolong, black (红茶, called “red tea” in Chinese) or jasmine. Tapping two fingers on the table thanks the person pouring.",
          "Хятад зоогийн үеэр хоолыг голд нь тавьж, бүгд хуваалцана; ихэвчлэн эргэдэг дугуй ширээтэй. Дайлагч захиалж, ихэвчлэн төлдөг бөгөөд найзууд хэн төлөх талаар эелдгээр маргалдах нь бий.\n\nСавх: будаанд хэзээ ч босоо хатгаж болохгүй (оршуулгын хүжийг санагдуулна), хүн рүү заахгүй. Хундага өргөхдөө 干杯 (ганьбэй, «аягаа хатаа») гэнэ; ахмад хүнтэй хундага тулгахдаа өөрийнхөө аягыг арай доогуур барина.\n\nЦайг сүү, элсэн чихэргүй уудаг: ногоон, улун, хар (хятадаар 红茶 «улаан цай»), жасмин цай. Цай хийж өгсөн хүнд хоёр хуруугаараа ширээ тогшиж талархдаг.",
        ),
      ),
    ],
    vocabulary: [w("筷子", "kuàizi", "chopsticks", "савх"), w("干杯", "gānbēi", "cheers!", "эрүүл мэндийн төлөө!"), w("绿茶", "lǜchá", "green tea", "ногоон цай"), w("请客", "qǐngkè", "to treat (pay for others)", "дайлах")],
    examples: [ex("今天我请客！", "jīntiān wǒ qǐngkè!", "Өнөөдөр би дайлъя!")],
    quiz: quiz([
      q("tz1", bi("Why not stand chopsticks upright in rice?", "Яагаад савхыг будаанд босоо хатгаж болохгүй вэ?"), [bi("It looks like funeral incense", "Оршуулгын хүжийг санагдуулдаг"), bi("They might break", "Хугарч магадгүй"), bi("It's a sign you want more", "Дахиад хүсч байгаагийн тэмдэг")], 0),
      q("tz2", bi("干杯 means…", "干杯 гэдэг нь…"), [bi("cheers!", "эрүүл мэндийн төлөө!"), bi("the bill", "тооцоо"), bi("goodbye", "баяртай")], 0),
    ]),
  },
);

const lifeZh: Lesson = lesson(
  "study-work-and-daily-life-in-china",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("Phone payments, studying in China and everyday habits.", "Утсаар төлөх, Хятадад суралцах, өдөр тутмын зуршил."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Daily life in Chinese cities runs on the phone: WeChat (微信) for messages and payments, Alipay (支付宝) for shopping, maps, taxis and food delivery. Set them up before you go; foreign cards can now be linked.\n\nMany Mongolians study in China, from Inner Mongolia to Beijing, often with Chinese government scholarships. Universities expect punctuality and respect for teachers; the HSK exam proves your level.\n\nEveryday habits: hot water is offered everywhere and is thought to be healthy; people take a lunchtime nap; trains are fast and busy, so book tickets early with your passport.",
          "Хятадын хотын өдөр тутмын амьдрал утсаар явагддаг: мессеж, төлбөрт WeChat (微信), дэлгүүр, газрын зураг, такси, хоол хүргэлтэд Alipay (支付宝). Явахаасаа өмнө суулгаарай; одоо гадаад картаа холбож болно.\n\nОлон монголчууд Өвөр Монголоос Бээжин хүртэл Хятадад, ихэвчлэн Хятадын засгийн газрын тэтгэлгээр суралцдаг. Их сургуулиуд цаг баримтлах, багшаа хүндлэхийг шаарддаг; HSK шалгалт таны түвшинг баталгаажуулна.\n\nӨдөр тутмын зуршил: хаа сайгүй халуун ус санал болгодог бөгөөд эрүүл мэндэд сайн гэж үздэг; үдийн цайны дараа унтдаг; галт тэрэг хурдан, хөл хөдөлгөөнтэй тул паспортоороо тасалбараа эрт захиалаарай.",
        ),
      ),
      note(bi("China's emergency numbers: 110 police, 120 ambulance, 119 fire.", "Хятадын яаралтай тусламжийн дугаар: 110 цагдаа, 120 түргэн тусламж, 119 гал.")),
    ],
    vocabulary: [w("微信", "wēixìn", "WeChat", "WeChat"), w("热水", "rèshuǐ", "hot water", "халуун ус"), w("留学生", "liúxuéshēng", "international student", "гадаад оюутан")],
    quiz: quiz([
      q("lz1", bi("Which app is used for messages and payments?", "Мессеж, төлбөрт аль аппыг хэрэглэдэг вэ?"), [bi("WeChat", "WeChat"), bi("A paper map", "Цаасан газрын зураг")], 0),
      q("lz2", bi("The exam that proves your Chinese level:", "Хятад хэлний түвшинг баталгаажуулдаг шалгалт:"), [bi("HSK", "HSK"), bi("IELTS", "IELTS"), bi("TOPIK", "TOPIK")], 0),
    ]),
  },
);

export const chineseCulture: Course = {
  slug: "chinese-culture-and-customs",
  category: "chinese",
  subject: "zh",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Chinese Culture and Customs", "Хятадын соёл, ёс заншил"),
  subtitle: bi("Face, gifts, festivals, food and daily life in China.", "Нүүр царай, бэлэг, баяр, хоол, Хятадын өдөр тутмын амьдрал."),
  description: bi(
    "What to know before you travel, study or work in China: regions and people, face and respect, gifts to give and avoid, the Spring Festival and other holidays, table manners and tea, and daily life with phone payments. Short, practical lessons with the words you'll need.",
    "Хятадад аялах, сурах, ажиллахаас өмнө мэдэх зүйлс: бүс нутаг, хүмүүс, нүүр царай ба хүндлэл, өгөх болон өгч болохгүй бэлэг, Хаврын баяр болон бусад баяр, ширээний ёс, цай, утсаар төлбөр хийдэг өдөр тутмын амьдрал. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/chinese/tea-1870s.jpg",
  imageAlt: bi("Taking tea in China, 1870s", "1870-аад оны Хятадад цай ууж буй нь"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Understand face and show respect the Chinese way", "Нүүр царайг ойлгож, хятад маягаар хүндлэл үзүүлэх"),
    bi("Choose good gifts and avoid the unlucky ones", "Тохиромжтой бэлэг сонгож, азгүй бэлгээс зайлсхийх"),
    bi("Know the main festivals and table manners", "Гол баярууд, ширээний ёсыг мэдэх"),
    bi("Be ready for daily life and study in China", "Хятадад амьдрах, суралцахад бэлэн байх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("China today, face and gifts.", "Өнөөгийн Хятад, нүүр царай, бэлэг."), lessons: [chinaGlance, faceAndGifts] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Festivals, food and life in China.", "Баяр, хоол, Хятад дахь амьдрал."), lessons: [festivalsZh, tableZh, lifeZh] },
  ] satisfies Module[],
};

// ---------- History ----------

const firstEmpire: Lesson = lesson(
  "the-first-emperor",
  bi("The first emperor", "Анхны эзэн хаан"),
  bi("Ancient dynasties, Confucius, and unification in 221 BC.", "Эртний гүрнүүд, Күнз, МЭӨ 221 оны нэгдэл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Chinese civilisation grew along the Yellow River more than 3,000 years ago. The Shang dynasty left the oldest Chinese writing, on bones used to tell the future. Later, Confucius (孔子, 551–479 BC) taught respect for parents, teachers and rulers, ideas that still shape Chinese life.\n\nIn 221 BC the king of Qin (秦) conquered his rivals and became the first emperor, Qin Shi Huang. He unified writing, money and measures, and joined older walls against the northern nomads. His tomb is guarded by the famous Terracotta Army. The name China probably comes from Qin.",
          "Хятадын соёл иргэншил 3000 гаруй жилийн өмнө Шар мөрний дагуу үүссэн. Шан улс мэргэлгээнд хэрэглэсэн яснууд дээр хамгийн эртний хятад бичгийг үлдээжээ. Хожим Күнз (孔子, МЭӨ 551–479) эцэг эх, багш, захирагчаа хүндлэхийг сургасан бөгөөд энэ үзэл одоо ч хятадын амьдралд нөлөөлдөг.\n\nМЭӨ 221 онд Чин (秦) улсын хаан өрсөлдөгчдөө байлдан дагуулж, анхны эзэн хаан Чин Ши Хуан болжээ. Тэрээр бичиг, мөнгө, хэмжүүрийг нэгтгэж, хойд зүгийн нүүдэлчдээс хамгаалах эртний хэрмүүдийг холбосон. Түүний булшийг алдарт Терракот арми хамгаалдаг. China гэдэг нэр Чин улсаас гаралтай байх магадлалтай.",
        ),
      ),
    ],
    vocabulary: [w("孔子", "kǒngzǐ", "Confucius", "Күнз"), w("长城", "chángchéng", "the Great Wall", "цагаан хэрэм"), w("皇帝", "huángdì", "emperor", "эзэн хаан")],
    quiz: quiz([
      q("fe1", bi("When was China first unified?", "Хятад анх хэзээ нэгдсэн бэ?"), [bi("221 BC", "МЭӨ 221"), bi("1271", "1271"), bi("1949", "1949")], 0),
      q("fe2", bi("Confucius taught…", "Күнз… сургасан"), [bi("respect for parents, teachers and rulers", "эцэг эх, багш, захирагчаа хүндлэх"), bi("how to build ships", "хөлөг онгоц хийх"), bi("pinyin", "пиньинь")], 0),
    ]),
  },
);

const hanSilk: Lesson = lesson(
  "han-and-the-silk-road",
  bi("The Han and the Silk Road", "Хань улс ба Торгоны зам"),
  bi("Paper, silk, and contact with the Xiongnu.", "Цаас, торго, Хүннүтэй харилцаа."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Han dynasty (206 BC – AD 220) was so important that most Chinese still call themselves Han people. In this time paper was invented, and trade routes, later called the Silk Road, carried Chinese silk west to Central Asia, Persia and Rome.\n\nThe Han's great rival was the Xiongnu (Хүннү), the steppe empire many Mongolians see as their early ancestors. The two fought, traded and made marriage alliances for centuries: the history of China and Mongolia has always been connected.",
          "Хань улс (МЭӨ 206 – МЭ 220) маш чухал байсан тул хятадуудын ихэнх нь өөрсдийгөө одоо ч хань хүн гэдэг. Энэ үед цаас зохион бүтээгдэж, хожим Торгоны зам гэж нэрлэгдсэн худалдааны замаар хятадын торго баруун зүгт Төв Ази, Перс, Ром хүртэл хүрч байв.\n\nХань улсын том өрсөлдөгч нь олон монголчуудын эртний өвөг дээдэс гэж үздэг Хүннү гүрэн байлаа. Хоёр тал олон зууны турш тулалдаж, худалдаа хийж, ураг барилдаж байсан: Хятад, Монголын түүх үргэлж холбоотой байсаар ирсэн.",
        ),
      ),
    ],
    vocabulary: [w("丝绸", "sīchóu", "silk", "торго"), w("纸", "zhǐ", "paper", "цаас"), w("匈奴", "xiōngnú", "Xiongnu", "Хүннү")],
    quiz: quiz([
      q("hs1", bi("What was invented in the Han dynasty?", "Хань улсын үед юу зохион бүтээгдсэн бэ?"), [bi("paper", "цаас"), bi("the telephone", "утас"), bi("the printing press with metal letters", "төмөр үсэгт хэвлэх машин")], 0),
      q("hs2", bi("The Han's great steppe rival was…", "Хань улсын тал нутгийн том өрсөлдөгч нь…"), [bi("the Xiongnu", "Хүннү"), bi("the Romans", "Ромчууд"), bi("the Japanese", "Японууд")], 0),
    ]),
  },
);

const tangSong: Lesson = lesson(
  "tang-song-and-inventions",
  bi("Tang, Song and great inventions", "Тан, Сүн ба агуу нээлтүүд"),
  bi("A golden age of poetry, printing, the compass and gunpowder.", "Яруу найраг, хэвлэл, луужин, дарьны алтан үе."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Tang dynasty (618–907) was a cosmopolitan golden age: its capital Chang'an (today Xi'an) welcomed traders from across Asia, and poets like Li Bai are still memorised by schoolchildren.\n\nUnder the Song dynasty (960–1279) China was the richest and most advanced country on earth. Four inventions are often named as China's gifts to the world: paper, printing, the compass and gunpowder. Paper money was used too.",
          "Тан улс (618–907) олон үндэстний алтан үе байлаа: нийслэл Чанъань (одоогийн Сиань) Азийн өнцөг булан бүрээс ирсэн худалдаачдыг угтаж, Ли Бай зэрэг яруу найрагчдын шүлгийг сурагчид одоо ч цээжилдэг.\n\nСүн улсын (960–1279) үед Хятад дэлхийн хамгийн баян, хөгжингүй орон байв. Хятадаас дэлхийд өгсөн дөрвөн нээлт гэж цаас, хэвлэл, луужин, дарийг нэрлэдэг. Цаасан мөнгө ч хэрэглэж байжээ.",
        ),
      ),
    ],
    vocabulary: [w("唐朝", "táng cháo", "Tang dynasty", "Тан улс"), w("指南针", "zhǐnánzhēn", "compass", "луужин"), w("火药", "huǒyào", "gunpowder", "дарь")],
    quiz: quiz([
      q("ts1", bi("Which is one of China's “four great inventions”?", "Хятадын «дөрвөн агуу нээлт»-ийн нэг нь аль вэ?"), [bi("the compass", "луужин"), bi("the steam engine", "уурын хөдөлгүүр"), bi("the bicycle", "унадаг дугуй")], 0),
      q("ts2", bi("Chang'an is today called…", "Чанъань хотыг одоо… гэдэг"), [bi("Xi'an", "Сиань"), bi("Beijing", "Бээжин"), bi("Shanghai", "Шанхай")], 0),
    ]),
  },
);

const yuanMing: Lesson = lesson(
  "yuan-and-ming",
  bi("The Yuan and the Ming", "Юань ба Мин улс"),
  bi("Khubilai Khan's China and the Forbidden City.", "Хубилай хааны Хятад ба Хориотой хот."),
  {
    minutes: 11,
    free: true,
    blocks: [
      image("/images/chinese/forbidden-city.jpg", bi("The Forbidden City in Beijing", "Бээжингийн Хориотой хот"), bi("The Forbidden City, Beijing. Photo: Wikimedia Commons, CC0.", "Бээжингийн Хориотой хот. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "In 1271 Khubilai Khan, grandson of Chinggis Khaan, founded the Yuan dynasty and by 1279 ruled all of China. His capital Khanbaliq (Daidu) is today's Beijing. Marco Polo described the Yuan court to amazed Europeans.\n\nIn 1368 the Ming dynasty drove the Yuan court back to the Mongolian steppe. The Ming built most of the Great Wall we see today and the Forbidden City in Beijing, and Admiral Zheng He sailed great fleets as far as Africa.",
          "1271 онд Чингис хааны ач Хубилай хаан Юань улсыг байгуулж, 1279 он гэхэд Хятадыг бүхэлд нь захирах болсон. Түүний нийслэл Хаанбалгас (Дайду) бол өнөөгийн Бээжин. Марко Поло Юань улсын ордныг европчуудад гайхшралтайгаар дүрсэлжээ.\n\n1368 онд Мин улс Юаний ордныг Монголын тал руу буцаан шахжээ. Өнөөдөр бидний хардаг цагаан хэрмийн ихэнхийг болон Бээжингийн Хориотой хотыг Мин улс барьсан бөгөөд адмирал Жэн Хэ том флотоор Африк хүртэл аялжээ.",
        ),
      ),
    ],
    vocabulary: [w("元朝", "yuán cháo", "Yuan dynasty", "Юань улс"), w("忽必烈", "hūbìliè", "Khubilai", "Хубилай"), w("故宫", "gùgōng", "the Forbidden City", "Хориотой хот")],
    quiz: quiz([
      q("ym1", bi("Who founded the Yuan dynasty?", "Юань улсыг хэн байгуулсан бэ?"), [bi("Khubilai Khan", "Хубилай хаан"), bi("Qin Shi Huang", "Чин Ши Хуан"), bi("Confucius", "Күнз")], 0),
      q("ym2", bi("Khanbaliq is today's…", "Хаанбалгас бол өнөөгийн…"), [bi("Beijing", "Бээжин"), bi("Xi'an", "Сиань"), bi("Hohhot", "Хөх хот")], 0),
    ]),
  },
);

const qingRepublic: Lesson = lesson(
  "qing-to-the-peoples-republic",
  bi("From the Qing to the People's Republic", "Чин улсаас БНХАУ хүртэл"),
  bi("The Manchu empire, 1911 and 1949.", "Манжийн эзэнт гүрэн, 1911, 1949."),
  {
    minutes: 11,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Qing dynasty (1644–1912) was founded by the Manchus, who also ruled Mongolia for about two centuries. In the 1800s China suffered wars with Western powers and Japan, and growing unrest.\n\nThe revolution of 1911 ended 2,000 years of emperors and created the Republic of China; the same year, Mongolia declared its independence under the Bogd Khaan. After decades of civil war and Japanese invasion, the Communist Party under Mao Zedong founded the People's Republic of China on 1 October 1949. The Republic of China continued on Taiwan.",
          "Чин улсыг (1644–1912) манжууд байгуулсан бөгөөд тэд Монголыг бас хоёр зуу орчим жил захирсан. 1800-аад онд Хятад барууны гүрнүүд, Японтой дайтаж, дотоод үймээн нэмэгдэж байв.\n\n1911 оны хувьсгал 2000 жилийн эзэн хаадын засаглалыг дуусгавар болгож, Бүгд Найрамдах Хятад Улсыг байгуулсан; мөн онд Монгол Богд хааны дор тусгаар тогтнолоо зарласан. Олон арван жилийн иргэний дайн, Японы түрэмгийллийн дараа Мао Зэдуны удирдсан Коммунист нам 1949 оны 10-р сарын 1-нд Бүгд Найрамдах Хятад Ард Улсыг байгуулжээ. Бүгд Найрамдах Хятад Улс Тайваньд үргэлжилсэн.",
        ),
      ),
    ],
    vocabulary: [w("清朝", "qīng cháo", "Qing dynasty", "Чин улс"), w("革命", "gémìng", "revolution", "хувьсгал"), w("共和国", "gònghéguó", "republic", "бүгд найрамдах улс")],
    quiz: quiz([
      q("qr1", bi("Who founded the Qing dynasty?", "Чин улсыг хэн байгуулсан бэ?"), [bi("The Manchus", "Манжууд"), bi("The Mongols", "Монголчууд"), bi("The Han", "Ханьчууд")], 0),
      q("qr2", bi("What happened in Mongolia in 1911?", "1911 онд Монголд юу болсон бэ?"), [bi("It declared independence", "Тусгаар тогтнолоо зарласан"), bi("It joined the Qing", "Чин улсад нэгдсэн"), bi("It became a republic of China", "Хятадын бүгд найрамдах улс болсон")], 0),
    ]),
  },
);

const modernChina: Lesson = lesson(
  "modern-china-and-mongolia",
  bi("Modern China and Mongolia", "Орчин үеийн Хятад ба Монгол"),
  bi("Reform since 1978, and our neighbour today.", "1978 оноос хойшх шинэчлэл, өнөөгийн хөрш."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "From 1978, under Deng Xiaoping, China opened its economy to markets and foreign investment. In four decades hundreds of millions of people left poverty, and China became the world's second-largest economy, the “workshop of the world”, with high-speed trains and huge cities.\n\nToday China is Mongolia's largest trading partner: much of our coal and copper goes south, and many goods come north through Zamyn-Üüd. Around four million Mongols live in Inner Mongolia, and thousands of young Mongolians study in China every year.",
          "1978 оноос Дэн Сяопины удирдлагаар Хятад эдийн засгаа зах зээл, гадаадын хөрөнгө оруулалтад нээжээ. Дөчин жилийн дотор хэдэн зуун сая хүн ядуурлаас гарч, Хятад өндөр хурдны галт тэрэг, асар том хотуудтай «дэлхийн үйлдвэр», эдийн засгаараа дэлхийд хоёрт орох орон болсон.\n\nӨнөөдөр Хятад бол Монголын хамгийн том худалдааны түнш: манай нүүрс, зэсийн ихэнх нь урагшаа гарч, олон бараа Замын-Үүдээр хойшоо ордог. Өвөр Монголд дөрвөн сая орчим монгол хүн амьдардаг бөгөөд жил бүр мянга мянган монгол залуус Хятадад суралцдаг.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with Chinese for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Хятад хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("改革开放", "gǎigé kāifàng", "reform and opening up", "шинэчлэл, нээлттэй бодлого"), w("内蒙古", "nèi měnggǔ", "Inner Mongolia", "Өвөр Монгол"), w("邻居", "línjū", "neighbour", "хөрш")],
    quiz: quiz([
      q("mc1", bi("China's market reforms began in…", "Хятадын зах зээлийн шинэчлэл… онд эхэлсэн"), [bi("1978", "1978"), bi("1911", "1911"), bi("1368", "1368")], 0),
      q("mc2", bi("Mongolia's largest trading partner today is…", "Өнөөдөр Монголын хамгийн том худалдааны түнш…"), [bi("China", "Хятад"), bi("Brazil", "Бразил"), bi("Egypt", "Египет")], 0),
    ]),
  },
);

export const chineseHistory: Course = {
  slug: "chinese-history-introduction",
  category: "chinese",
  subject: "zh",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Chinese History: An Introduction", "Хятадын түүхийн танилцуулга"),
  subtitle: bi("From the first emperor to modern China, and its links with Mongolia. Free.", "Анхны эзэн хаанаас орчин үеийн Хятад хүртэл, Монголтой холбогдох нь. Үнэгүй."),
  description: bi(
    "Six short lessons through more than two thousand years: the first emperor and Confucius, the Han and the Xiongnu, the Tang and Song golden ages, Khubilai Khan's Yuan and the Ming, the Qing and the revolutions of the 20th century, and China and Mongolia today. Every lesson is free.",
    "Хоёр мянга гаруй жилийг хамарсан зургаан богино хичээл: анхны эзэн хаан ба Күнз, Хань ба Хүннү, Тан, Сүн улсын алтан үе, Хубилай хааны Юань ба Мин, Чин улс ба XX зууны хувьсгалууд, өнөөгийн Хятад ба Монгол. Бүх хичээл үнэгүй.",
  ),
  image: "/images/chinese/forbidden-city.jpg",
  imageAlt: bi("The Forbidden City in Beijing", "Бээжингийн Хориотой хот"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Place China's main dynasties on a timeline", "Хятадын гол гүрнүүдийг цаг хугацааны дагуу байршуулах"),
    bi("Explain the long connection between China and the Mongolian steppe", "Хятад ба Монголын талын урт удаан холбоог тайлбарлах"),
    bi("Describe how modern China came to be", "Орчин үеийн Хятад хэрхэн бүрэлдсэнийг тайлбарлах"),
  ],
  price: null,
  modules: [
    { slug: "empires", number: 1, title: bi("Early Empires", "Эртний гүрнүүд"), summary: bi("The first emperor, the Han, Tang and Song.", "Анхны эзэн хаан, Хань, Тан, Сүн."), lessons: [firstEmpire, hanSilk, tangSong] },
    { slug: "to-modern-china", number: 2, title: bi("To Modern China", "Орчин үеийн Хятад руу"), summary: bi("Yuan, Ming, Qing and the 20th century.", "Юань, Мин, Чин ба XX зуун."), lessons: [yuanMing, qingRepublic, modernChina] },
  ] satisfies Module[],
};
