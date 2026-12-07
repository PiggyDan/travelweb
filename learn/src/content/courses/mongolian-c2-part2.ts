import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — C2 (Mastery), modules 6–10.
 *
 * DRAFT CONTENT: must be checked by a qualified Mongolian teacher.
 */

const v = (mn: string, latin: string, en: string): VocabularyItem => ({ mn, latin, en });
const ex = (mn: string, latin: string, en: string) => ({ mn, latin, en });

const T = (te: string, tm: string, be: string, bm: string): LessonBlock => text(bi(te, tm), bi(be, bm));
const N = (e: string, m: string): LessonBlock => note(bi(e, m));
const Q = (id: string, pe: string, pm: string, opts: string[], answer: number, ee?: string, em?: string): QuizQuestion =>
  q(id, bi(pe, pm), opts.map((o) => bi(o, o)), answer, ee && em ? bi(ee, em) : undefined);

const L = (
  slug: string,
  te: string,
  tm: string,
  se: string,
  sm: string,
  minutes: number,
  blocks: LessonBlock[],
  vocabulary: VocabularyItem[],
  examples: { mn: string; latin: string; en: string }[],
  qs: QuizQuestion[],
): Lesson => lesson(slug, bi(te, tm), bi(se, sm), { minutes, blocks, vocabulary, examples, quiz: quiz(qs) });

const mod = (number: number, slug: string, title: [string, string], summary: [string, string], lessons: Lesson[]): Module => ({
  slug,
  number,
  title: bi(title[0], title[1]),
  summary: bi(summary[0], summary[1]),
  lessons,
});

/* ───────────── Module 6: Dialects and the Mongolian world ───────────── */

const dialectMap = L(
  "c2-dialect-map",
  "The Mongolic languages and dialects",
  "Монгол хэлний аялгуу ба монгол хэлнүүд",
  "Khalkha, Oirat, Buryat, Inner Mongolian and Kalmyk: a map of variation.",
  "Халх, Ойрад, Буриад, Өвөр Монгол, Халимаг: ялгааны зураглал.",
  22,
  [
    T(
      "One family, many voices",
      "Нэг овог, олон дуу хоолой",
      "Mongolian is spoken far beyond Mongolia. The standard language of Mongolia is based on the Халх аялгуу (Khalkha dialect). Western Mongolia is home to Ойрад (Oirat) groups such as Дөрвөд, Торгууд, Өөлд, Захчин and Урианхай. Across the Russian border live the Буриад (Buryats, around Lake Baikal) and, far to the west on the Volga, the Халимаг (Kalmyks), descendants of Oirats who migrated in the seventeenth century. Several million Mongols live in Өвөр Монгол (the Inner Mongolia Autonomous Region of China), whose standard is based on the Цахар (Chakhar) dialect.\n\nLinguists debate whether Buryat and Kalmyk are separate languages or dialects; terms: хэл (language), аялгуу (dialect), нутгийн аялга (local speech), утга зохиолын хэл (standard literary language).",
      "Монгол хэлээр Монгол Улсаас хол газар ч ярьдаг. Монгол Улсын утга зохиолын хэл Халх аялгуунд суурилдаг. Баруун Монголд Дөрвөд, Торгууд, Өөлд, Захчин, Урианхай зэрэг Ойрад ястан амьдардаг. Оросын хилийн цаана Байгаль нуурын орчимд Буриад, баруун тийш Ижил мөрний хөвөөнд XVII зуунд нүүдэллэсэн Ойрадын үр сад Халимагууд амьдардаг. Хятадын Өвөр Монголын өөртөө засах оронд хэдэн сая монгол хүн амьдардаг бөгөөд тэндхийн утга зохиолын хэл Цахар аялгуунд суурилдаг.\n\nБуриад, халимаг нь тусдаа хэл үү, аялгуу юу гэдгийг хэл шинжээчид маргадаг. Нэр томьёо: хэл, аялгуу, нутгийн аялга, утга зохиолын хэл.",
    ),
    T(
      "Hearing the difference",
      "Ялгааг сонсох",
      "Differences are mostly in sounds and words, rarely in grammar. Some examples: Khalkha distinguishes ч/ц and ж/з in a way some other dialects do not; Buryat often has һ where Khalkha has с (Buryat һайн for сайн); Inner Mongolian speech has more Chinese loans, Buryat more Russian ones. Vocabulary also varies: Inner Mongolians may say утас for telephone like Khalkha, but use different terms for many modern things. A C2 learner recognises an accent and adapts without judging: Аялгууны ялгаа бол баялаг, алдаа биш. (Dialect difference is a richness, not a mistake.)",
      "Ялгаа ихэвчлэн авиа, үгэнд байдаг, дүрэмд ховор. Жишээ: Халх аялгуу ч/ц, ж/з-г бусад зарим аялгуунаас өөрөөр ялгадаг; буриад хэлэнд халхын с-ийн оронд ихэвчлэн һ гардаг (сайн → һайн); Өвөр Монголын ярианд хятад, буриадад орос үг илүү. C2 түвшний хүн аялгууг таньж, шүүмжлэлгүйгээр дасан зохицно: Аялгууны ялгаа бол баялаг, алдаа биш.",
    ),
  ],
  [
    v("аялгуу", "ayalguu", "dialect"),
    v("Халх", "Khalkh", "Khalkha"),
    v("Ойрад", "Oirad", "Oirat"),
    v("Буриад", "Buriad", "Buryat"),
    v("Халимаг", "Khalimag", "Kalmyk"),
    v("Өвөр Монгол", "Övör Mongol", "Inner Mongolia"),
    v("утга зохиолын хэл", "utga zokhioliin khel", "standard literary language"),
    v("хэл шинжээч", "khel shinjeech", "linguist"),
  ],
  [
    ex("Монгол Улсын утга зохиолын хэл Халх аялгуунд суурилдаг.", "Mongol Ulsiin utga zokhioliin khel Khalkh ayalguund suurildag.", "The standard language of Mongolia is based on the Khalkha dialect."),
    ex("Халимагууд Ижил мөрний хөвөөнд амьдардаг.", "Khalimaguud Ijil mörnii khövöönd am'dardag.", "The Kalmyks live on the banks of the Volga."),
    ex("Буриадууд “сайн”-г “һайн” гэж дууддаг.", "Buriaduud “sain”-g “hain” gej duuddag.", "Buryats pronounce “sain” as “hain”."),
    ex("Аялгууны ялгаа бол баялаг, алдаа биш.", "Ayalguunii yalgaa bol bayalag, aldaa bish.", "Dialect difference is a richness, not a mistake."),
  ],
  [
    Q("q1", "The standard language of Mongolia is based on…", "Монгол Улсын утга зохиолын хэл аль аялгуунд суурилдаг вэ?", ["Khalkha", "Chakhar", "Buryat"], 0),
    Q("q2", "Where do the Kalmyks live?", "Халимагууд хаана амьдардаг вэ?", ["on the Volga in Russia", "in Inner Mongolia", "in Khovd only"], 0),
    Q("q3", "Buryat һайн corresponds to Khalkha…", "Буриадын “һайн” халхын аль үг вэ?", ["сайн", "хайн", "шайн"], 0),
    Q("q4", "“Dialect” is…", "“Dialect” гэдэг нь…", ["аялгуу", "аялгуун хөгжим", "хэл шинжээч"], 0),
  ],
);

const clearScript = L(
  "c2-oirat-clear-script",
  "The Oirats and the Clear Script",
  "Ойрадууд ба Тод бичиг",
  "Western Mongolian history, culture and the Тод бичиг of 1648.",
  "Баруун Монголын түүх, соёл, 1648 оны Тод бичиг.",
  21,
  [
    T(
      "Western Mongolia",
      "Баруун Монгол",
      "The Oirats formed powerful states, including the Zungar (Зүүнгар) Khanate, which fell to the Qing in the 1750s. In 1648 the Oirat scholar and monk Зая бандида Намхайжамц created the Тод бичиг (Clear Script), adapting the Mongolian script so that it wrote Oirat sounds more precisely. It was used for translations of Buddhist texts and is still studied in western Mongolia and Kalmykia. Western Mongolian culture is known for the epic tradition (тууль), the Altai and the biy dance (бий биелгээ, UNESCO 2009).",
      "Ойрадууд хүчирхэг улс байгуулж байсан бөгөөд үүний нэг Зүүнгарын хаант улс 1750-иад онд Чин улсад мөхсөн. 1648 онд Ойрадын эрдэмтэн, лам Зая бандида Намхайжамц монгол бичгийг ойрад авиаг илүү нарийн тэмдэглэхээр боловсронгуй болгож Тод бичгийг зохиожээ. Үүгээр бурхны шашны ном орчуулсан бөгөөд одоо ч Баруун Монгол, Халимагт судалдаг. Баруун Монголын соёл тууль, Алтай, бий биелгээ (ЮНЕСКО, 2009)-гээр алдартай.",
    ),
    T(
      "The epic tradition",
      "Туулийн уламжлал",
      "A тууль (heroic epic) such as Жангар is performed by a туульч (epic singer), sometimes over several nights, accompanied by the товшуур (a two-stringed plucked lute). Epics tell of a hero (баатар), his horse, monsters (мангас) and an ideal land. Typical epic language: repeated formulas, long lists of epithets and exaggeration: Есөн шөнө, есөн өдөр тулалдав. (They fought nine nights and nine days.)",
      "Жангар зэрэг баатарлаг туулийг туульч заримдаа хэд хэдэн шөнө товшуур тоглон хайлдаг. Тууль баатар, түүний морь, мангас, тэгш сайхан орны тухай өгүүлнэ. Туулийн хэл: давтагдах томьёо, урт тодотгол, хэтрүүлэл: Есөн шөнө, есөн өдөр тулалдав.",
    ),
  ],
  [
    v("Тод бичиг", "Tod bichig", "Clear Script"),
    v("тууль", "tuuli", "heroic epic"),
    v("туульч", "tuul'ch", "epic singer"),
    v("товшуур", "tovshuur", "two-stringed lute"),
    v("мангас", "mangas", "monster"),
    v("бий биелгээ", "bii bielgee", "biy dance of western Mongolia"),
    v("хайлах", "khailakh", "to perform an epic, chant"),
  ],
  [
    ex("Тод бичгийг 1648 онд зохиосон.", "Tod bichgiig 1648 ond zokhioson.", "The Clear Script was created in 1648."),
    ex("Туульч Жангарыг гурван шөнө хайлав.", "Tuul'ch Jangariig gurvan shönö khailav.", "The epic singer performed Jangar for three nights."),
    ex("Баатар мангастай есөн өдөр тулалдав.", "Baatar mangastai yesön ödör tulaldav.", "The hero fought the monster for nine days."),
    ex("Бий биелгээ ЮНЕСКО-гийн өвд бүртгэгдсэн.", "Bii bielgee YUNESKO-giin övd bürtgegdsen.", "The biy dance is registered as UNESCO heritage."),
  ],
  [
    Q("q1", "Who created the Clear Script?", "Тод бичгийг хэн зохиосон бэ?", ["Зая бандида Намхайжамц", "Занабазар", "Чингис хаан"], 0),
    Q("q2", "In what year?", "Хэдэн онд?", ["1648", "1206", "1911"], 0),
    Q("q3", "Жангар is…", "Жангар бол…", ["an Oirat heroic epic", "a mountain", "a dance"], 0),
    Q("q4", "“To perform an epic” is…", "“To perform an epic” гэдэг нь…", ["хайлах", "бүжиглэх", "уншиж өгөх"], 0),
  ],
);

const innerMongolia = L(
  "c2-inner-mongolia-buryatia",
  "Inner Mongolia and Buryatia",
  "Өвөр Монгол ба Буриад",
  "Language and culture of Mongols in China and Russia.",
  "Хятад, Орос дахь монголчуудын хэл, соёл.",
  21,
  [
    T(
      "Inner Mongolia",
      "Өвөр Монгол",
      "In Inner Mongolia the traditional vertical script (худам монгол бичиг) is the main written form of Mongolian, used on signs, in schools and in publishing, while Chinese dominates public life. Speech includes many Chinese loans, and Inner Mongolian Mongolian has developed its own terms for modern ideas. Mongolian-language education there has been a sensitive political topic in recent years. A Khalkha speaker can follow everyday conversation, but reading requires the vertical script.",
      "Өвөр Монголд уламжлалт худам монгол бичиг монгол хэлний гол бичиг бөгөөд хаяг, сургууль, хэвлэлд хэрэглэгддэг; олон нийтийн амьдралд хятад хэл давамгайлна. Ярианд хятад зээлдэх үг олон, шинэ ойлголтод өөрийн нэр томьёо бий болгосон. Сүүлийн жилүүдэд тэндхийн монгол хэлний боловсрол улс төрийн эмзэг сэдэв болсон. Халх хэлтэн өдөр тутмын яриаг ойлгох боловч унших бол босоо бичиг шаардлагатай.",
    ),
    T(
      "Buryatia",
      "Буриад",
      "The Republic of Buryatia is part of the Russian Federation; its capital is Улаан-Үд (Ulan-Ude). Buryat is written in Cyrillic with the extra letters һ, ү and ө. Russian is now the everyday language of many Buryats, and efforts to revive Buryat are ongoing. Buryats also live in Mongolia, mainly in the north-east (Dornod, Khentii, Selenge) and celebrate the Altargana festival. Buryat culture shares Tsagaan Sar, Buddhism and shamanic traditions with Mongolia.",
      "Буриад Улс ОХУ-ын бүрэлдэхүүнд багтдаг; нийслэл нь Улаан-Үд. Буриад хэлийг кирилл үсгээр һ, ү, ө нэмэлт үсэгтэй бичдэг. Олон буриад өдөр тутамдаа орос хэлээр ярьдаг бөгөөд буриад хэлийг сэргээх хүчин чармайлт үргэлжилж байна. Монголд ч буриадууд, гол төлөв зүүн хойд аймгуудад (Дорнод, Хэнтий, Сэлэнгэ) амьдарч, Алтарган наадам тэмдэглэдэг.",
    ),
  ],
  [
    v("өөртөө засах орон", "öörtöö zasakh oron", "autonomous region"),
    v("бүгд найрамдах улс", "bügd nairamdakh uls", "republic"),
    v("сэргээх", "sergeekh", "to revive"),
    v("эмзэг", "emzeg", "sensitive"),
    v("хүчин чармайлт", "khüchin charmailt", "effort"),
    v("үндэстэн", "ündesten", "nation, ethnic group"),
  ],
  [
    ex("Өвөр Монголд худам монгол бичгээр хаяг бичдэг.", "Övör Mongold khudam mongol bichgeer khayag bichdeg.", "In Inner Mongolia signs are written in the vertical Mongolian script."),
    ex("Буриадын нийслэл Улаан-Үд хот.", "Buriadiin niislel Ulaan-Üd khot.", "The capital of Buryatia is Ulan-Ude."),
    ex("Буриад хэлийг сэргээх хүчин чармайлт гаргаж байна.", "Buriad kheliig sergeekh khüchin charmailt gargaj baina.", "Efforts are being made to revive the Buryat language."),
    ex("Монголын буриадууд Алтарган наадмыг тэмдэглэдэг.", "Mongoliin buriaduud Altargan naadmiig temdegledeg.", "The Buryats of Mongolia celebrate the Altargana festival."),
  ],
  [
    Q("q1", "Which script is mainly used for Mongolian in Inner Mongolia?", "Өвөр Монголд монгол хэлийг ямар бичгээр голчлон бичдэг вэ?", ["the vertical Mongolian script", "Cyrillic", "Latin"], 0),
    Q("q2", "The capital of Buryatia is…", "Буриадын нийслэл…", ["Улаан-Үд", "Хөх хот", "Элст"], 0),
    Q("q3", "Which extra letter does Buryat Cyrillic use?", "Буриад кирилл ямар нэмэлт үсэг хэрэглэдэг вэ?", ["һ", "щ", "ё"], 0),
    Q("q4", "“Autonomous region” is…", "“Autonomous region” гэдэг нь…", ["өөртөө засах орон", "бүгд найрамдах улс", "аймаг"], 0),
  ],
);

const urbanSpeech = L(
  "c2-ulaanbaatar-speech",
  "Ulaanbaatar speech and youth language",
  "Улаанбаатарын яриа ба залуучуудын хэл",
  "Fast colloquial speech, contractions and modern slang.",
  "Хурдан ярианы хэл, товчлол, орчин үеийн хар үг.",
  21,
  [
    T(
      "Fast speech",
      "Хурдан яриа",
      "Native speakers in the city shorten words heavily. Юу байна? → Юу байн? Мэдэхгүй байна → Мэдэхгүй ээ / Мэдэхгүй. Хийчихсэн → хийчисэн. Яах вэ? → Яахав? Тэгээд → Тэгээд, тэгэхээр → тэхээр. The completive -чих- (do completely, just do) is everywhere: Идчихье! (Let's just eat!) Явчихлаа. (I'm off.) Understanding these forms is essential for films, social media and casual talk; in formal writing you use full forms.",
      "Хотын төрөлх хэлтэн үгийг их товчилдог. Юу байна? → Юу байн? Мэдэхгүй байна → Мэдэхгүй ээ. Хийчихсэн → хийчисэн. Яах вэ? → Яахав? Тэгэхээр → тэхээр. -чих- нөхцөл хаа сайгүй: Идчихье! Явчихлаа. Кино, олон нийтийн сүлжээ, энгийн яриаг ойлгоход эдгээр хэлбэр чухал; албан бичигт бүтэн хэлбэрийг хэрэглэнэ.",
    ),
    T(
      "Youth words",
      "Залуучуудын үгс",
      "Common in youth speech: гоё (cool, nice), ёстой (really, totally: Ёстой гоё!), хөөх (wow), за за (okay, okay), зүгээрээ (no problem), English loans like ок, сорри, лайк дарах (to like a post), пост, стори, чат, and шууд (straight away; “definitely”). Exaggerating intensifiers: аймаар (terribly: аймаар гоё = incredibly nice), үхтлээ (to death: үхтлээ ядарлаа). Slang changes quickly; recognise it, and use it only with friends.",
      "Залуучуудын ярианд түгээмэл: гоё, ёстой (Ёстой гоё!), хөөх, за за, зүгээрээ, англи зээлдэх үг: ок, сорри, лайк дарах, пост, стори, чат, шууд. Хэтрүүлсэн эрчимжүүлэгч: аймаар (аймаар гоё), үхтлээ (үхтлээ ядарлаа). Хар үг хурдан өөрчлөгддөг; таньж мэдэж, зөвхөн найз нөхөдтэйгөө хэрэглэ.",
    ),
  ],
  [
    v("гоё", "goyo", "cool, nice"),
    v("ёстой", "yostoi", "really, totally"),
    v("аймаар", "aimaar", "terribly, incredibly"),
    v("үхтлээ", "ükhtlee", "to death, extremely"),
    v("лайк дарах", "laik darakh", "to like (a post)"),
    v("хар үг", "khar üg", "slang"),
    v("товчлох", "tovchlokh", "to shorten"),
  ],
  [
    ex("Ёстой гоё кино байлаа!", "Yostoi goyo kino bailaa!", "It was a really cool film!"),
    ex("Өнөөдөр үхтлээ ядарлаа.", "Önöödör ükhtlee yadarlaa.", "I'm dead tired today."),
    ex("За за, одоо явчихъя.", "Za za, odoo yavchikhya.", "Okay, okay, let's just go now."),
    ex("Миний постонд лайк дараарай.", "Minii postond laik daraarai.", "Like my post."),
  ],
  [
    Q("q1", "Аймаар гоё means…", "“Аймаар гоё” гэдэг нь…", ["incredibly nice", "terribly ugly", "a little scary"], 0),
    Q("q2", "Тэгэхээр is often shortened to…", "“Тэгэхээр” ихэвчлэн юу болж товчлогддог вэ?", ["тэхээр", "тэгээд", "тэр"], 0),
    Q("q3", "Where should you use slang?", "Хар үгийг хаана хэрэглэх вэ?", ["with friends, informally", "in official letters", "in a job interview"], 0),
    Q("q4", "“Slang” in Mongolian is…", "“Slang” гэдэг нь…", ["хар үг", "хэлц үг", "зүйр үг"], 0),
  ],
);

const diaspora = L(
  "c2-mongols-abroad",
  "Mongols abroad and heritage language",
  "Гадаад дахь монголчууд ба өв хэл",
  "Diaspora communities, bilingual children and keeping the language alive.",
  "Цагаач монголчууд, хоёр хэлтэй хүүхэд, хэлээ хадгалах.",
  20,
  [
    T(
      "The diaspora",
      "Цагаачид",
      "Since the 1990s tens of thousands of Mongolians have moved abroad to study and work, especially to South Korea, the United States, Japan, Germany, the Czech Republic and the United Kingdom. Words: цагаач (emigrant), гадаадад амьдрах (to live abroad), эх орондоо буцах (to return home), хоёр хэлтэй (bilingual), өв хэл (heritage language), эх хэлний сургууль (mother-tongue school). Many communities run weekend Mongolian schools so that children keep speaking and reading Mongolian.",
      "1990-ээд оноос хойш олон арван мянган монгол хүн суралцах, ажиллахаар гадаадад, ялангуяа Солонгос, АНУ, Япон, Герман, Чех, Их Британид шилжсэн. Үгс: цагаач, гадаадад амьдрах, эх орондоо буцах, хоёр хэлтэй, өв хэл, эх хэлний сургууль. Олон нийгэмлэг хүүхдүүд монголоор ярьж, уншдаг байхын тулд амралтын өдрийн монгол сургууль ажиллуулдаг.",
    ),
    T(
      "Language mixing",
      "Хэл холих",
      "Bilingual speakers mix languages (хэл холих), for example Mongolian grammar with foreign nouns: Би өнөөдөр meeting-тэй. Linguists see this as a natural skill, though purists dislike it. Parents' advice: Гэртээ зөвхөн монголоор ярь. (Speak only Mongolian at home.) Монгол ном уншиж өг. (Read Mongolian books aloud.) Эмээ өвөөтэйгээ видео дуудлагаар ярь. (Talk to your grandparents by video call.)",
      "Хоёр хэлтэй хүмүүс хэл хольдог, жишээ нь монгол дүрэмд гадаад нэр хэрэглэх: Би өнөөдөр meeting-тэй. Хэл шинжээчид үүнийг байгалийн чадвар гэж үздэг ч хэлний цэвэр байдлыг эрхэмлэгчид дургүй. Эцэг эхийн зөвлөгөө: Гэртээ зөвхөн монголоор ярь. Монгол ном уншиж өг. Эмээ өвөөтэйгээ видео дуудлагаар ярь.",
    ),
  ],
  [
    v("цагаач", "tsagaach", "emigrant"),
    v("хоёр хэлтэй", "khoyor kheltei", "bilingual"),
    v("өв хэл", "öv khel", "heritage language"),
    v("хэл холих", "khel kholikh", "to mix languages"),
    v("нийгэмлэг", "niigemleg", "community, association"),
    v("эх орон", "ekh oron", "homeland"),
  ],
  [
    ex("Солонгост олон монгол цагаач амьдардаг.", "Solongost olon mongol tsagaach am'dardag.", "Many Mongolian emigrants live in Korea."),
    ex("Манай хүүхдүүд хоёр хэлтэй өсөж байна.", "Manai khüükhdüüd khoyor kheltei ösöj baina.", "Our children are growing up bilingual."),
    ex("Амралтын өдөр эх хэлний сургуульд явдаг.", "Amraltiin ödör ekh khelnii surguul'd yavdag.", "At weekends they go to the mother-tongue school."),
    ex("Тэр хэдэн жилийн дараа эх орондоо буцсан.", "Ter kheden jiliin daraa ekh orondoo butssan.", "After several years he returned to his homeland."),
  ],
  [
    Q("q1", "“Bilingual” is…", "“Bilingual” гэдэг нь…", ["хоёр хэлтэй", "хэл холих", "өв хэл"], 0),
    Q("q2", "Which country has one of the largest Mongolian communities abroad?", "Аль улсад гадаад дахь хамгийн том монгол нийгэмлэгийн нэг байдаг вэ?", ["South Korea", "Brazil", "Egypt"], 0),
    Q("q3", "How do linguists usually see language mixing?", "Хэл шинжээчид хэл холихыг ихэвчлэн хэрхэн үздэг вэ?", ["as a natural bilingual skill", "as a disease", "as impossible"], 0),
    Q("q4", "“Heritage language” is…", "“Heritage language” гэдэг нь…", ["өв хэл", "гадаад хэл", "албан хэл"], 0),
  ],
);

const module6 = mod(
  6,
  "dialects-and-the-mongolian-world",
  ["Dialects and the Mongolian world", "Аялгуу ба монгол ертөнц"],
  ["Mongolic languages and dialects, the Oirats, Inner Mongolia and Buryatia, city speech and the diaspora.", "Монгол хэлнүүд ба аялгуу, Ойрад, Өвөр Монгол, Буриад, хотын яриа, цагаачид."],
  [dialectMap, clearScript, innerMongolia, urbanSpeech, diaspora],
);

/* ───────────── Module 7: Diplomacy and negotiation ───────────── */

const foreignPolicy = L(
  "c2-third-neighbour",
  "Foreign policy and the third neighbour",
  "Гадаад бодлого ба гуравдагч хөрш",
  "Mongolia between Russia and China, and the language of foreign policy.",
  "Орос, Хятадын дунд орших Монгол, гадаад бодлогын хэл.",
  22,
  [
    T(
      "Between two neighbours",
      "Хоёр хөршийн дунд",
      "Mongolia borders only Russia and China. Its foreign policy aims at balanced relations with both (хоёр хөрштэйгөө тэнцвэртэй харилцаа) while developing ties with democratic partners such as the United States, Japan, South Korea, the EU countries and India: the гуравдагч хөршийн бодлого (third neighbour policy). Mongolia also declared itself a nuclear-weapon-free zone (цөмийн зэвсэггүй бүс) in 1992 and contributes to UN peacekeeping (энхийг сахиулах ажиллагаа).",
      "Монгол Улс зөвхөн Орос, Хятадтай хиллэдэг. Гадаад бодлого нь хоёр хөрштэйгөө тэнцвэртэй харилцаа тогтоохын зэрэгцээ АНУ, Япон, Өмнөд Солонгос, ЕХ-ны орнууд, Энэтхэг зэрэг ардчилсан түнштэй харилцаа хөгжүүлэх, өөрөөр хэлбэл гуравдагч хөршийн бодлогод чиглэдэг. Мөн 1992 онд цөмийн зэвсэггүй бүс гэдгээ тунхагласан бөгөөд НҮБ-ын энхийг сахиулах ажиллагаанд оролцдог.",
    ),
    T(
      "Diplomatic vocabulary",
      "Дипломат үгс",
      "Гадаад харилцааны яам (Ministry of Foreign Affairs), элчин сайд (ambassador), элчин сайдын яам (embassy), консул, айлчлал (visit), төрийн айлчлал (state visit), албан ёсны айлчлал (official visit), хэлэлцээ (talks), хэлэлцээр (agreement), санамж бичиг (memorandum), хамтын ажиллагаа (cooperation), харилцан ашигтай (mutually beneficial), стратегийн түншлэл (strategic partnership).",
      "Гадаад харилцааны яам, элчин сайд, элчин сайдын яам, консул, айлчлал, төрийн айлчлал, албан ёсны айлчлал, хэлэлцээ, хэлэлцээр, санамж бичиг, хамтын ажиллагаа, харилцан ашигтай, стратегийн түншлэл.",
    ),
  ],
  [
    v("гуравдагч хөрш", "guravdagch khörsh", "third neighbour"),
    v("элчин сайд", "elchin said", "ambassador"),
    v("айлчлал", "ailchlal", "visit (official)"),
    v("хэлэлцээ", "kheleltsee", "talks, negotiations"),
    v("санамж бичиг", "sanamj bichig", "memorandum"),
    v("харилцан ашигтай", "khariltsan ashigtai", "mutually beneficial"),
    v("түншлэл", "tünshlel", "partnership"),
    v("энхийг сахиулах", "enkhiig sakhiulakh", "peacekeeping"),
  ],
  [
    ex("Ерөнхийлөгч Япон улсад төрийн айлчлал хийв.", "Yerönkhiilögch Yapon ulsad töriin ailchlal khiiv.", "The President made a state visit to Japan."),
    ex("Хоёр тал хамтын ажиллагааны санамж бичигт гарын үсэг зурав.", "Khoyor tal khamtiin ajillagaanii sanamj bichigt gariin üseg zurav.", "The two sides signed a memorandum of cooperation."),
    ex("Монгол Улс хоёр хөрштэйгөө тэнцвэртэй харилцааг эрхэмлэдэг.", "Mongol Uls khoyor khörshteigöö tentsvertei khariltsaag erkhemledeg.", "Mongolia values balanced relations with its two neighbours."),
    ex("Монгол цэргүүд энхийг сахиулах ажиллагаанд оролцдог.", "Mongol tsergüüd enkhiig sakhiulakh ajillagaand oroltsdog.", "Mongolian soldiers take part in peacekeeping operations."),
  ],
  [
    Q("q1", "What is the “third neighbour” policy?", "“Гуравдагч хөрш”-ийн бодлого гэж юу вэ?", ["ties with partners beyond Russia and China", "a new border", "a third language"], 0),
    Q("q2", "“Ambassador” is…", "“Ambassador” гэдэг нь…", ["элчин сайд", "консул", "сайд"], 0),
    Q("q3", "“Mutually beneficial” is…", "“Mutually beneficial” гэдэг нь…", ["харилцан ашигтай", "нэг талын", "тэнцвэргүй"], 0),
    Q("q4", "In what year did Mongolia declare itself a nuclear-weapon-free zone?", "Монгол хэдэн онд цөмийн зэвсэггүй бүс гэдгээ тунхагласан бэ?", ["1992", "1961", "2010"], 0),
  ],
);

const diplomaticSoftening = L(
  "c2-diplomatic-language",
  "Diplomatic language: saying no without saying no",
  "Дипломат хэл: “үгүй” гэлгүйгээр татгалзах",
  "Indirectness, careful agreement and the art of the non-committal answer.",
  "Шууд бус байдал, болгоомжтой зөвшөөрөл, тодорхой бус хариулт.",
  22,
  [
    T(
      "Graded responses",
      "Шатлалтай хариулт",
      "Diplomats rarely say yes or no directly. Agreement: Бид энэ саналыг бүрэн дэмжиж байна. (We fully support this proposal.) Partial: Бид зарчмын хувьд дэмжиж байна. (We support it in principle: there are conditions.) Delay: Энэ асуудлыг нарийвчлан судлах шаардлагатай. (This issue requires detailed study: not yet.) Refusal: Одоогийн нөхцөлд боломжгүй гэж үзэж байна. (We consider it not possible under current conditions.) Concern: Бид санаа зовнилоо илэрхийлж байна. (We express our concern.)",
      "Дипломатчид “тийм”, “үгүй” гэж шууд хэлэх нь ховор. Зөвшөөрөл: Бид энэ саналыг бүрэн дэмжиж байна. Хэсэгчилсэн: Бид зарчмын хувьд дэмжиж байна. Хойшлуулах: Энэ асуудлыг нарийвчлан судлах шаардлагатай. Татгалзах: Одоогийн нөхцөлд боломжгүй гэж үзэж байна. Санаа зовнил: Бид санаа зовнилоо илэрхийлж байна.",
    ),
    T(
      "Reading between the lines",
      "Далд утгыг унших",
      "A joint statement that says талууд санал бодлоо илэн далангүй солилцов (the sides exchanged views frankly) usually means they disagreed. Харилцан ойлголцлын уур амьсгалд (in an atmosphere of mutual understanding) means it went well. Цаашид хамтран ажиллахаар тохиролцов (agreed to continue cooperating) may mean nothing concrete was decided. A C2 reader decodes this subtext (далд утга).",
      "Хамтарсан мэдэгдэлд “талууд санал бодлоо илэн далангүй солилцов” гэвэл ихэвчлэн санал зөрсөн гэсэн үг. “Харилцан ойлголцлын уур амьсгалд” гэвэл сайн болсон. “Цаашид хамтран ажиллахаар тохиролцов” гэвэл тодорхой шийдвэр гараагүй байж болно. C2 түвшний уншигч энэ далд утгыг тайлна.",
    ),
  ],
  [
    v("зарчмын хувьд", "zarchmiin khuvid", "in principle"),
    v("нарийвчлан", "nariivchlan", "in detail"),
    v("санаа зовнил", "sanaa zovnil", "concern"),
    v("илэн далангүй", "ilen dalangüi", "frankly, openly"),
    v("харилцан ойлголцол", "khariltsan oilgoltsol", "mutual understanding"),
    v("хамтарсан мэдэгдэл", "khamtarsan medegdel", "joint statement"),
    v("далд утга", "dald utga", "subtext"),
  ],
  [
    ex("Бид энэ саналыг зарчмын хувьд дэмжиж байна.", "Bid ene sanaliig zarchmiin khuvid demjij baina.", "We support this proposal in principle."),
    ex("Талууд санал бодлоо илэн далангүй солилцов.", "Taluud sanal bodloo ilen dalangüi soliltsov.", "The sides exchanged views frankly."),
    ex("Уулзалт харилцан ойлголцлын уур амьсгалд өрнөв.", "Uulzalt khariltsan oilgoltsliin uur am'sgald örnöv.", "The meeting took place in an atmosphere of mutual understanding."),
    ex("Одоогийн нөхцөлд боломжгүй гэж үзэж байна.", "Odoogiin nökhtsöld bolomjgüi gej üzej baina.", "We consider it not possible under current conditions."),
  ],
  [
    Q("q1", "“We support it in principle” often signals…", "“Зарчмын хувьд дэмжиж байна” ихэвчлэн юуг илтгэх вэ?", ["support with conditions", "full, unconditional support", "refusal"], 0),
    Q("q2", "“Exchanged views frankly” usually means…", "“Санал бодлоо илэн далангүй солилцов” ихэвчлэн…", ["there was disagreement", "everything was agreed", "the meeting was cancelled"], 0),
    Q("q3", "“Subtext” is…", "“Subtext” гэдэг нь…", ["далд утга", "шууд утга", "мэдэгдэл"], 0),
    Q("q4", "Which sentence delays a decision?", "Аль өгүүлбэр шийдвэрийг хойшлуулах вэ?", ["Энэ асуудлыг нарийвчлан судлах шаардлагатай.", "Бид бүрэн дэмжиж байна.", "Тийм ээ, зөвшөөрлөө."], 0),
  ],
);

const protocolToasts = L(
  "c2-protocol-toasts",
  "Protocol, banquets and toasts",
  "Ёслол журам, хүлээн авалт, хундага өргөх",
  "Seating, gifts, toasts and speeches at official receptions.",
  "Албан хүлээн авалтын суудал, бэлэг, хундага, үг.",
  21,
  [
    T(
      "Protocol",
      "Ёслол журам",
      "At official receptions (хүлээн авалт) guests are seated by rank: the host (гэрийн эзэн, or the inviting side) faces the door, the chief guest sits at his right. Mongolian protocol often includes offering a хадаг with a gift, a bowl of airag or milk, and a song. Gifts: traditional items such as a morin khuur model, a silver bowl (мөнгөн аяга) or cashmere. Words: ёслол журам (protocol), хүндэт зочин (guest of honour), хүлээн авах (to receive), угтах (to welcome), үдэх (to see off).",
      "Албан хүлээн авалтад зочдыг зэрэг дэвээр нь суулгана: урьсан тал хаалга руу харж, хүндэт зочин баруун гар талд нь сууна. Монгол ёслолд бэлэгтэй хамт хадаг барих, айраг, сүүний хундага өргөх, дуу дуулах нь түгээмэл. Бэлэг: морин хуурын загвар, мөнгөн аяга, ноолуур. Үгс: ёслол журам, хүндэт зочин, хүлээн авах, угтах, үдэх.",
    ),
    T(
      "Proposing a toast",
      "Хундага өргөх",
      "A toast (хундага өргөх) follows a pattern: address, thanks, wish, invitation to drink. Эрхэм хүндэт элчин сайд аа, эрхэм зочид оо! Өнөөдөр бидний хамтын ажиллагааны шинэ хуудас нээгдэж байгаад баяртай байна. Хоёр орны ард түмний найрамдлын төлөө, та бүхний эрүүл энхийн төлөө хундага өргөхийг урья! (I invite you to raise your glasses to the friendship of our two peoples and to your good health!) A respectful custom: dip the ring finger into the drink and flick drops to the sky, the earth and the forehead.",
      "Хундага өргөх үг тогтсон дараалалтай: хандах, талархах, ерөөх, урих. Эрхэм хүндэт элчин сайд аа, эрхэм зочид оо! Өнөөдөр бидний хамтын ажиллагааны шинэ хуудас нээгдэж байгаад баяртай байна. Хоёр орны ард түмний найрамдлын төлөө, та бүхний эрүүл энхийн төлөө хундага өргөхийг урья! Хүндэтгэлийн заншил: ядам хуруугаа ундаанд дүрж тэнгэр, газар, духандаа сацал өргөнө.",
    ),
  ],
  [
    v("ёслол журам", "yoslol juram", "protocol"),
    v("хүлээн авалт", "khüleen avalt", "reception"),
    v("хүндэт зочин", "khündet zochin", "guest of honour"),
    v("угтах", "ugtakh", "to welcome, meet"),
    v("үдэх", "üdekh", "to see off"),
    v("хундага өргөх", "khundaga örgökh", "to propose a toast"),
    v("найрамдал", "nairamdal", "friendship (between nations)"),
    v("ядам хуруу", "yadam khuruu", "ring finger"),
  ],
  [
    ex("Хүндэт зочдыг онгоцны буудал дээр угтав.", "Khündet zochdiig ongotsnii buudal deer ugtav.", "The guests of honour were welcomed at the airport."),
    ex("Хоёр орны найрамдлын төлөө хундага өргөе!", "Khoyor ornii nairamdliin tölöö khundaga örgöye!", "Let us raise our glasses to the friendship of our two countries!"),
    ex("Айлчлалын төгсгөлд элчин сайдыг үдэв.", "Ailchlaliin tögsgöld elchin saidiig üdev.", "At the end of the visit the ambassador was seen off."),
    ex("Бэлэгтэй хамт хөх хадаг барив.", "Belegtei khamt khökh khadag bariv.", "A blue khadag was presented together with the gift."),
  ],
  [
    Q("q1", "Where does the chief guest usually sit?", "Хүндэт зочин ихэвчлэн хаана суух вэ?", ["at the host's right", "by the door", "anywhere"], 0),
    Q("q2", "“To see off” is…", "“To see off” гэдэг нь…", ["үдэх", "угтах", "урих"], 0),
    Q("q3", "What is the last step of a toast?", "Хундага өргөх үгийн сүүлийн алхам юу вэ?", ["inviting everyone to drink", "the address", "the thanks"], 0),
    Q("q4", "Which finger is dipped into the drink in the custom?", "Заншил ёсоор аль хуруугаа ундаанд дүрэх вэ?", ["the ring finger", "the thumb", "the index finger"], 0),
  ],
);

const negotiationTactics = L(
  "c2-negotiation-tactics",
  "Advanced negotiation",
  "Ахисан түвшний хэлэлцээ",
  "Framing, conditional concessions and closing in high-stakes talks.",
  "Чухал хэлэлцээнд санаа тавих, нөхцөлт буулт, дүгнэлт.",
  22,
  [
    T(
      "Framing and conditions",
      "Санаа тавих ба нөхцөл",
      "Frame a proposal around shared interest: Хоёр талын эрх ашгийг харгалзан үзвэл … (Taking both sides' interests into account …). Link concessions to returns with -вал/-вэл … -на and хариуд нь: Хэрэв та нийлүүлэлтийн хугацааг богиносговол бид хариуд нь үнийн хөнгөлөлт үзүүлж болно. (If you shorten delivery time, we can offer a discount in return.) Test the other side: Хэрэв … бол танай тал юу санал болгох вэ? (If …, what would your side offer?)",
      "Саналыг нийтлэг ашиг сонирхол дээр тулгуурла: Хоёр талын эрх ашгийг харгалзан үзвэл … Буултыг хариу үйлдэлтэй холбо: Хэрэв та нийлүүлэлтийн хугацааг богиносговол бид хариуд нь үнийн хөнгөлөлт үзүүлж болно. Нөгөө талыг сорих: Хэрэв … бол танай тал юу санал болгох вэ?",
    ),
    T(
      "Summarising and closing",
      "Дүгнэх ба хаах",
      "Summarise to fix agreement: Тэгэхээр бид дараах зүйлсийг тохиролцлоо: нэгдүгээрт … (So we have agreed on the following: first …). Leave a door open: Энэ асуудлыг дараагийн уулзалтаар эргэн хэлэлцье. (Let us return to this at the next meeting.) Record: Тохиролцсон зүйлсийг протоколд тусгая. (Let us record what was agreed in the minutes.) Close warmly: Бүтээлч яриа хэлэлцээ хийсэнд баярлалаа. (Thank you for the constructive talks.)",
      "Тохиролцоог бататгахын тулд дүгнэ: Тэгэхээр бид дараах зүйлсийг тохиролцлоо: нэгдүгээрт … Хаалгыг нээлттэй үлдээ: Энэ асуудлыг дараагийн уулзалтаар эргэн хэлэлцье. Тэмдэглэх: Тохиролцсон зүйлсийг протоколд тусгая. Дулаан хаах: Бүтээлч яриа хэлэлцээ хийсэнд баярлалаа.",
    ),
  ],
  [
    v("эрх ашиг", "erkh ashig", "interests"),
    v("харгалзан үзэх", "khargalzan üzekh", "to take into account"),
    v("хөнгөлөлт", "khöngölölt", "discount, concession"),
    v("хариуд нь", "khariud n'", "in return"),
    v("протокол", "protokol", "minutes, protocol"),
    v("бүтээлч", "büteelch", "constructive"),
    v("эргэн хэлэлцэх", "ergen kheleltsekh", "to discuss again"),
  ],
  [
    ex("Хоёр талын эрх ашгийг харгалзан үзэх нь чухал.", "Khoyor taliin erkh ashgiig khargalzan üzekh n' chukhal.", "It is important to take both sides' interests into account."),
    ex("Бид хариуд нь төлбөрийн хугацааг сунгаж болно.", "Bid khariud n' tölböriin khugatsaag sungaj bolno.", "In return we can extend the payment period."),
    ex("Тохиролцсон зүйлсийг протоколд тусгая.", "Tokhiroltsson züilsiig protokold tusgaya.", "Let us record what was agreed in the minutes."),
    ex("Бүтээлч яриа хэлэлцээ хийсэнд баярлалаа.", "Büteelch yaria kheleltsee khiisend bayarlalaa.", "Thank you for the constructive talks."),
  ],
  [
    Q("q1", "“In return” is…", "“In return” гэдэг нь…", ["хариуд нь", "үүний улмаас", "эцэст нь"], 0),
    Q("q2", "“Constructive” is…", "“Constructive” гэдэг нь…", ["бүтээлч", "сөрөг", "албан"], 0),
    Q("q3", "Which sentence summarises an agreement?", "Аль өгүүлбэр тохиролцоог дүгнэх вэ?", ["Тэгэхээр бид дараах зүйлсийг тохиролцлоо.", "Бид бодож үзье.", "Үгүй ээ."], 0),
    Q("q4", "“To take into account” is…", "“To take into account” гэдэг нь…", ["харгалзан үзэх", "хөнгөлөх", "эргэн хэлэлцэх"], 0),
  ],
);

const publicStatement = L(
  "c2-press-statement",
  "Drafting a press statement",
  "Хэвлэлийн мэдэгдэл бэлтгэх",
  "Write a short, balanced official statement for the media.",
  "Хэвлэлд зориулсан богино, тэнцвэртэй албан мэдэгдэл бичих.",
  23,
  [
    T(
      "Structure",
      "Бүтэц",
      "A хэвлэлийн мэдэгдэл (press statement) gives: what happened (юу болсон), who (хэн), when and where (хэзээ, хаана), the organisation's position (байр суурь) and next steps (цаашдын арга хэмжээ). It is written in the third person and the formal past -в or -сан: … -ны өдөр … хотноо … уулзалт болов. Use хотноо (in the city of, formal) and тухайлан (specifically). End with contact details for journalists.",
      "Хэвлэлийн мэдэгдэлд: юу болсон, хэн, хэзээ, хаана, байгууллагын байр суурь, цаашдын арга хэмжээ. Гуравдугаар биеэр, албан -в эсвэл -сан нөхцөлөөр бичнэ: … -ны өдөр … хотноо … уулзалт болов. “Хотноо”, “тухайлан” хэрэглэ. Төгсгөлд сэтгүүлчдэд зориулсан холбоо барих мэдээлэл бич.",
    ),
    T(
      "Model",
      "Загвар",
      "2026 оны 6-р сарын 12-ны өдөр Улаанбаатар хотноо Монгол Улс, Бүгд Найрамдах Солонгос Улсын Гадаад хэргийн сайд нарын уулзалт болов. Уулзалтын үеэр талууд худалдаа, боловсрол, сэргээгдэх эрчим хүчний салбарын хамтын ажиллагааг өргөжүүлэх асуудлыг хэлэлцэв. Тухайлан, оюутан солилцооны хөтөлбөрийг хоёр дахин нэмэгдүүлэхээр тохиролцлоо. Талууд цаашид харилцан айлчлалыг тогтмолжуулахаа илэрхийлэв.",
      "Энэ загварыг хүснэгт болгон задал: юу, хэн, хэзээ, хаана, байр суурь, цаашдын алхам. Дараа нь өөрийн сонгосон үйл явдлаар (их сургуулийн хамтын ажиллагаа, соёлын наадам) ижил бүтэцтэй мэдэгдэл бич.",
    ),
  ],
  [
    v("хэвлэлийн мэдэгдэл", "khevleliin medegdel", "press statement"),
    v("хотноо", "khotnoo", "in the city of (formal)"),
    v("тухайлан", "tukhailan", "specifically"),
    v("өргөжүүлэх", "örgöjüülekh", "to expand"),
    v("солилцоо", "soliltsoo", "exchange"),
    v("тогтмолжуулах", "togtmoljuulakh", "to make regular"),
    v("цаашдын арга хэмжээ", "tsaashdiin arga khemjee", "next steps"),
  ],
  [
    ex("Улаанбаатар хотноо олон улсын чуулган болов.", "Ulaanbaatar khotnoo olon ulsiin chuulgan bolov.", "An international conference took place in Ulaanbaatar."),
    ex("Тухайлан, оюутан солилцоог нэмэгдүүлэхээр тохиролцов.", "Tukhailan, oyuutan soliltsoog nemegdüülekheer tokhiroltsov.", "Specifically, they agreed to increase student exchanges."),
    ex("Талууд хамтын ажиллагааг өргөжүүлэх асуудлыг хэлэлцэв.", "Taluud khamtiin ajillagaag örgöjüülekh asuudliig kheleltsev.", "The sides discussed expanding cooperation."),
    ex("Цаашдын арга хэмжээний талаар дараа мэдээлнэ.", "Tsaashdiin arga khemjeenii talaar daraa medeelne.", "Information on next steps will be provided later."),
  ],
  [
    Q("q1", "хотноо means…", "“Хотноо” гэдэг нь…", ["in the city of (formal)", "outside the city", "to the city"], 0),
    Q("q2", "A press statement is written in…", "Хэвлэлийн мэдэгдлийг ямар биеэр бичих вэ?", ["the third person", "the first person singular", "the second person"], 0),
    Q("q3", "“Specifically” in formal Mongolian is…", "Албан хэлэнд “specifically” гэдэг нь…", ["тухайлан", "ерөнхийдөө", "магадгүй"], 0),
    Q("q4", "What should end a press statement?", "Хэвлэлийн мэдэгдэл юугаар төгсөх вэ?", ["contact details for journalists", "a proverb", "a toast"], 0),
  ],
);

const module7 = mod(
  7,
  "diplomacy-and-negotiation",
  ["Diplomacy and negotiation", "Дипломат ёс ба хэлэлцээ"],
  ["Foreign policy, diplomatic language, protocol and toasts, advanced negotiation and press statements.", "Гадаад бодлого, дипломат хэл, ёслол, хундага, ахисан хэлэлцээ, хэвлэлийн мэдэгдэл."],
  [foreignPolicy, diplomaticSoftening, protocolToasts, negotiationTactics, publicStatement],
);

/* ───────────── Module 8: Humour, irony and wordplay ───────────── */

const humourGenres = L(
  "c2-humour-genres",
  "Mongolian humour and satire",
  "Монгол хошин шог ба ёгтлол",
  "Genres of humour from folk tales to satirical magazines.",
  "Ардын үлгэрээс ёгтлолын сэтгүүл хүртэлх хошин шогийн төрөл.",
  21,
  [
    T(
      "Genres",
      "Төрөл",
      "хошин шог (humour, comedy), ёгтлол (satire), ёгт үлгэр (fable), онигоо (joke, anecdote), шог зураг (cartoon), хошин жүжиг (comedy sketch), стэнд ап (stand-up). The satirical magazine Тоншуул (The Woodpecker) has mocked bureaucrats and social ills for decades. Comedy groups and stand-up shows on TV and YouTube are hugely popular. Typical targets: officials (албан тушаалтан), traffic, mothers-in-law, countryside versus city, and the eternal contrast between хөдөөний хүн and хотын хүн.",
      "Хошин шог, ёгтлол, ёгт үлгэр, онигоо, шог зураг, хошин жүжиг, стэнд ап. “Тоншуул” ёгтлолын сэтгүүл олон арван жил хүнд суртал, нийгмийн муу үзэгдлийг шоолж ирсэн. Телевиз, YouTube дахь хошин шогийн хамтлаг, стэнд ап шоу маш алдартай. Түгээмэл бай: албан тушаалтан, замын түгжрэл, хадам ээж, хөдөө ба хот, хөдөөний хүн ба хотын хүний ялгаа.",
    ),
    T(
      "Why humour is hard",
      "Хошин шог яагаад хэцүү вэ",
      "Humour depends on shared culture, timing (хэмнэл) and wordplay. A joke explained is no longer funny, but at C2 you can analyse why something is funny: Энэ онигооны инээдтэй тал нь … (The funny side of this joke is …), … -ыг шоолж байна (it mocks …), … -д ёгтолсон (it satirises …). Verbs: шоолох (to mock), инээлгэх (to make laugh), тохуурхах (to ridicule), хошигнох (to joke).",
      "Хошин шог нийтлэг соёл, хэмнэл, үгийн тоглоомоос хамаарна. Тайлбарласан онигоо инээдтэй байхаа больдог ч C2 түвшинд яагаад инээдтэй болохыг задлан шинжилж чадна: Энэ онигооны инээдтэй тал нь …, … -ыг шоолж байна, … -д ёгтолсон. Үйл: шоолох, инээлгэх, тохуурхах, хошигнох.",
    ),
  ],
  [
    v("хошин шог", "khoshin shog", "humour, comedy"),
    v("ёгтлол", "yogtlol", "satire"),
    v("онигоо", "onigoo", "joke, anecdote"),
    v("шог зураг", "shog zurag", "cartoon"),
    v("шоолох", "shoolokh", "to mock"),
    v("хошигнох", "khoshignokh", "to joke"),
    v("хүнд суртал", "khünd surtal", "bureaucracy"),
  ],
  [
    ex("Тоншуул сэтгүүл хүнд суртлыг шоолдог.", "Tonshuul setgüül khünd surtliig shooldog.", "The Woodpecker magazine mocks bureaucracy."),
    ex("Тэр үргэлж хошигнож бусдыг инээлгэдэг.", "Ter ürgelj khoshignoj busdiig ineelgedeg.", "He always jokes and makes others laugh."),
    ex("Энэ онигооны инээдтэй тал нь үгийн тоглоом.", "Ene onigoonii ineedtei tal n' ügiin togloom.", "The funny side of this joke is the wordplay."),
    ex("Шог зурагт албан тушаалтныг ёгтолжээ.", "Shog zuragt alban tushaaltniig yogtoljee.", "The cartoon satirised an official."),
  ],
  [
    Q("q1", "“Satire” is…", "“Satire” гэдэг нь…", ["ёгтлол", "онигоо", "үлгэр"], 0),
    Q("q2", "What is Тоншуул?", "“Тоншуул” гэж юу вэ?", ["a satirical magazine", "a TV news channel", "a bird sanctuary"], 0),
    Q("q3", "“To mock” is…", "“To mock” гэдэг нь…", ["шоолох", "магтах", "хүндлэх"], 0),
    Q("q4", "“Bureaucracy” is…", "“Bureaucracy” гэдэг нь…", ["хүнд суртал", "засаглал", "хууль"], 0),
  ],
);

const irony = L(
  "c2-irony-sarcasm",
  "Irony and sarcasm",
  "Ёг ба егөөдөл",
  "Recognise ironic tone, particles and intonation.",
  "Ёгтой өнгө, сул үг, аялгыг таних.",
  21,
  [
    T(
      "Ironic markers",
      "Ёгийн тэмдэг",
      "Irony (ёг) says the opposite of what is meant. Mongolian marks it with tone and particles: Ямар сайхан юм бэ! (said of something bad: How lovely!), Гоё байна шүү! (said sourly), Бас ч гэж … (Some … that is!), Яасан ухаантай хүн бэ дээ! (What a clever person, meaning a fool). Excessive honorifics are also ironic: calling a lazy colleague эрхэм хүндэт ажилтан. The answer Тийм байлгүй дээ (Of course, how could it not be) can be sincere or sarcastic depending on tone.",
      "Ёг гэдэг нь санасныхаа эсрэгийг хэлэх. Монгол хэлэнд аялга, сул үгээр илэрнэ: Ямар сайхан юм бэ! (муу зүйлийн тухай), Гоё байна шүү! (гашуун өнгөөр), Бас ч гэж …, Яасан ухаантай хүн бэ дээ! Хэт хүндэтгэлийн үг ч ёгтой болдог: залхуу хамт ажиллагчийг “эрхэм хүндэт ажилтан” гэх. “Тийм байлгүй дээ” гэдэг аялгаасаа хамаарч чин сэтгэлийн эсвэл егөөдөл байж болно.",
    ),
    T(
      "Using irony safely",
      "Ёгийг аюулгүй хэрэглэх",
      "Irony is risky in a second language: misjudged, it sounds rude. With elders and in formal settings avoid it. If someone uses irony on you, a light reply works: Ёгтой юм аа. (That's ironic.) Шоолоод байх уу? (Are you teasing me?) In writing, irony is hard to detect; Mongolian social media users add 😅 or хаха to show they are joking.",
      "Ёг хоёр дахь хэлэнд эрсдэлтэй: буруу хэрэглэвэл бүдүүлэг сонсогдоно. Ахмад хүн, албан орчинд хэрэглэхгүй бай. Хэн нэгэн танд ёг хэлбэл хөнгөн хариулж болно: Ёгтой юм аа. Шоолоод байх уу? Бичгээр ёгийг таних хэцүү тул олон нийтийн сүлжээнд 😅, хаха гэж нэмдэг.",
    ),
  ],
  [
    v("ёг", "yog", "irony"),
    v("егөөдөл", "yegöödöl", "sarcasm, mockery"),
    v("аялга", "ayalga", "intonation, tone"),
    v("гашуун", "gashuun", "bitter"),
    v("чин сэтгэлийн", "chin setgeliin", "sincere"),
    v("эрсдэлтэй", "ersdeltei", "risky"),
  ],
  [
    ex("Бороонд норчихоод “Ямар сайхан өдөр вэ!” гэв.", "Boroond norchikhood “Yamar saikhan ödör ve!” gev.", "Soaked by the rain, he said “What a lovely day!”"),
    ex("Бас ч гэж туслах вэ, юу ч хийсэнгүй.", "Bas ch gej tuslakh ve, yuu ch khiisengüi.", "Some help that was: he did nothing."),
    ex("Чи намайг шоолоод байх уу?", "Chi namaig shoolood baikh uu?", "Are you teasing me?"),
    ex("Түүний үг ёгтой сонсогдлоо.", "Tüünii üg yogtoi sonsogdloo.", "His words sounded ironic."),
  ],
  [
    Q("q1", "Бас ч гэж туслах вэ! means…", "“Бас ч гэж туслах вэ!” гэдэг нь…", ["Some help that was! (ironic)", "Thank you for your help.", "Please help again."], 0),
    Q("q2", "“Sarcasm” is…", "“Sarcasm” гэдэг нь…", ["егөөдөл", "магтаал", "ерөөл"], 0),
    Q("q3", "Where should you avoid irony?", "Ёгийг хаана хэрэглэхгүй байх вэ?", ["with elders and in formal settings", "with close friends", "in comedy"], 0),
    Q("q4", "What most often reveals irony in speech?", "Ярианд ёгийг юу ихэвчлэн илтгэдэг вэ?", ["intonation and context", "spelling", "word order only"], 0),
  ],
);

const tricksterTales = L(
  "c2-balansenge-tales",
  "Trickster tales: Balansenge",
  "Балансэнгийн онигоо",
  "The folk trickster who outwits lords and lamas.",
  "Ноён, ламыг мэхэлдэг ардын онигооны баатар.",
  21,
  [
    T(
      "Who is Balansenge?",
      "Балансэнгэ хэн бэ?",
      "Балансэнгэ is the hero of many folk anecdotes (онигоо): a poor, clever man who outwits greedy lords (ноён), proud lamas and rich men with his quick tongue. The stories criticise injustice through laughter. A typical tale: a stingy rich man boasts that nobody can trick him; Balansenge gets a free meal and a horse from him by pretending that his hat makes a fire boil water. Similar tricksters appear across Central Asia, like Nasreddin.",
      "Балансэнгэ бол олон ардын онигооны баатар: шунахай ноён, бардам лам, баячуудыг хурц үгээрээ мэхэлдэг ядуу, ухаалаг хүн. Онигоонууд шударга бус байдлыг инээдээр шүүмжилдэг. Түгээмэл онигоо: хэн ч намайг мэхэлж чадахгүй гэж онгирсон харамч баянаас Балансэнгэ малгай нь гал дээрх усыг буцалгадаг мэт дүр үзүүлж үнэгүй хоол, морь авчээ. Төв Азид Насреддин зэрэг ийм баатар олон.",
    ),
    T(
      "Language of anecdotes",
      "Онигооны хэл",
      "Anecdotes start with Нэг удаа (Once), Эрт урьд цагт (Long ago), use quick dialogue and end with a punchline (гол цэг) often based on double meaning. Narrative tense: -жээ, -даг байжээ, and the present for vivid moments: Ноён уурлана. Балансэнгэ инээнэ. Retelling an anecdote well, with timing, is a real C2 skill.",
      "Онигоо “Нэг удаа”, “Эрт урьд цагт” гэж эхэлж, хурдан харилцан ярианаас бүрдэж, ихэвчлэн давхар утгад суурилсан гол цэгээр төгсдөг. Өгүүлэх цаг: -жээ, -даг байжээ, амьд мөчид одоо цаг: Ноён уурлана. Балансэнгэ инээнэ. Онигоог хэмнэлтэй сайн ярих нь жинхэнэ C2 чадвар.",
    ),
  ],
  [
    v("онигоо", "onigoo", "anecdote, joke"),
    v("мэхлэх", "mekhlekh", "to trick, deceive"),
    v("шунахай", "shunakhai", "greedy"),
    v("онгирох", "ongirokh", "to boast"),
    v("дүр үзүүлэх", "dür üzüülekh", "to pretend"),
    v("гол цэг", "gol tseg", "punchline, key point"),
    v("ноён", "noyon", "lord, noble"),
  ],
  [
    ex("Нэг удаа Балансэнгэ нэг баяны айлд очжээ.", "Neg udaa Balansenge neg bayanii aild ochjee.", "Once Balansenge went to a rich man's home."),
    ex("Тэр харамч ноёныг ухаанаараа мэхэлжээ.", "Ter kharamch noyoniig ukhaanaaraa mekheljee.", "He tricked the stingy lord with his wits."),
    ex("Баян хүн хэн ч намайг мэхэлж чадахгүй гэж онгиров.", "Bayan khün khen ch namaig mekhelj chadakhgüi gej ongirov.", "The rich man boasted that nobody could trick him."),
    ex("Онигооны гол цэг нь үгийн давхар утга.", "Onigoonii gol tseg n' ügiin davkhar utga.", "The punchline of the anecdote is a double meaning."),
  ],
  [
    Q("q1", "Who does Balansenge usually outwit?", "Балансэнгэ ихэвчлэн хэнийг мэхэлдэг вэ?", ["greedy lords and proud lamas", "children", "animals"], 0),
    Q("q2", "“To boast” is…", "“To boast” гэдэг нь…", ["онгирох", "мэхлэх", "инээх"], 0),
    Q("q3", "“Punchline” is…", "“Punchline” гэдэг нь…", ["гол цэг", "эхлэл", "дүр"], 0),
    Q("q4", "A similar trickster in Central Asia is…", "Төв Азийн ижил төстэй баатар…", ["Nasreddin", "Gesar", "Jangar"], 0),
  ],
);

const wordplay = L(
  "c2-wordplay",
  "Wordplay and double meanings",
  "Үгийн тоглоом ба давхар утга",
  "Homonyms, puns and tongue-twisters.",
  "Ижил дуудлагатай үг, үгийн тоглоом, хэл зүгшрүүлэх үг.",
  20,
  [
    T(
      "Homonyms",
      "Ижил дуудлагатай үг",
      "Many Mongolian words have several meanings (олон утгатай үг): ам (mouth; also the number of people in a family: гурван ам бүл), нүүр (face; page), хуудас (sheet, page), хөл (leg; foot of a mountain: уулын хөл), ус (water), ул (sole; base), гар (hand; also handwriting, skill: гар сайтай). Puns (үгийн тоглоом) exploit this: Энэ номын нүүр гоё, гэхдээ эзнийх нь нүүр гоё биш. (This book's cover is nice, but its owner's face isn't.)",
      "Олон монгол үг хэд хэдэн утгатай: ам (гурван ам бүл), нүүр (ном, хуудасны нүүр), хөл (уулын хөл), ул, гар (гар сайтай). Үгийн тоглоом үүнийг ашигладаг: Энэ номын нүүр гоё, гэхдээ эзнийх нь нүүр гоё биш.",
    ),
    T(
      "Tongue-twisters",
      "Хэл зүгшрүүлэх үг",
      "Түргэн хэллэг (tongue-twisters) train pronunciation of difficult sounds such as х, ц, ч, л and long vowels. Try: Цагаан цаас, цайвар цаас, цааш нь цаас. Хар хэрээ хашаан дээр хаалт хийв. Say them slowly, then faster. Children compete to say them three times without a mistake.",
      "Түргэн хэллэг х, ц, ч, л, урт эгшиг зэрэг хэцүү авиаг дуудахад дасгалжуулна. Оролдоод үз: Цагаан цаас, цайвар цаас, цааш нь цаас. Хар хэрээ хашаан дээр хаалт хийв. Эхлээд удаан, дараа нь хурдан хэл. Хүүхдүүд гурав дараалан алдаагүй хэлэхээр уралддаг.",
    ),
  ],
  [
    v("олон утгатай үг", "olon utgatai üg", "polysemous word"),
    v("үгийн тоглоом", "ügiin togloom", "pun, wordplay"),
    v("түргэн хэллэг", "türgen khelleg", "tongue-twister"),
    v("ам бүл", "am bül", "family members (count)"),
    v("уулын хөл", "uuliin khöl", "foot of a mountain"),
    v("гар сайтай", "gar saitai", "skilful (with hands)"),
  ],
  [
    ex("Манайх таван ам бүлтэй.", "Manaikh tavan am bültei.", "There are five people in our family."),
    ex("Гэр уулын хөлд байрладаг.", "Ger uuliin khöld bairladag.", "The ger stands at the foot of the mountain."),
    ex("Манай ээж оёдолд гар сайтай.", "Manai eej oyodold gar saitai.", "My mother is skilful at sewing."),
    ex("Цагаан цаас, цайвар цаас, цааш нь цаас.", "Tsagaan tsaas, tsaivar tsaas, tsaash n' tsaas.", "White paper, pale paper, and more paper beyond."),
  ],
  [
    Q("q1", "гурван ам бүл means…", "“Гурван ам бүл” гэдэг нь…", ["a family of three", "three mouths", "three meals"], 0),
    Q("q2", "уулын хөл means…", "“Уулын хөл” гэдэг нь…", ["the foot of a mountain", "a mountain path", "a mountain goat"], 0),
    Q("q3", "“Tongue-twister” is…", "“Tongue-twister” гэдэг нь…", ["түргэн хэллэг", "оньсого", "зүйр үг"], 0),
    Q("q4", "гар сайтай describes someone who is…", "“Гар сайтай” хүн гэдэг нь…", ["skilful with their hands", "strong", "left-handed"], 0),
  ],
);

const comedyAnalysis = L(
  "c2-telling-a-story-with-humour",
  "Telling a funny story",
  "Инээдтэй түүх ярих",
  "Timing, exaggeration and self-irony in personal anecdotes.",
  "Хувийн түүхэнд хэмнэл, хэтрүүлэл, өөрийгөө шоолох.",
  22,
  [
    T(
      "Ingredients",
      "Орц",
      "A good personal anecdote has: a quick setup (Өнгөрсөн өвөл нэг юм болсон юм …), a rising problem, exaggeration (хэтрүүлэл: Хорин минут биш, хоёр цаг хүлээсэн шүү!), a pause before the punchline, and often self-irony (өөрийгөө шоолох), which Mongolians appreciate as modesty. Discourse particles keep listeners engaged: шүү дээ, байгаа юм, тэгсэн чинь (and then, guess what), гэнэт (suddenly), бүр (even).",
      "Сайн хувийн түүхэнд: хурдан эхлэл (Өнгөрсөн өвөл нэг юм болсон юм …), өсөн нэмэгдэх асуудал, хэтрүүлэл (Хорин минут биш, хоёр цаг хүлээсэн шүү!), гол цэгийн өмнөх завсарлага, ихэвчлэн өөрийгөө шоолох нь (монголчууд үүнийг даруу байдал гэж үнэлдэг). Сонсогчийг татах сул үг: шүү дээ, байгаа юм, тэгсэн чинь, гэнэт, бүр.",
    ),
    T(
      "Model",
      "Загвар",
      "Өнгөрсөн өвөл би анх удаа хөдөө айлд хонож байгаа юм. Тэгсэн чинь шөнө гадаа гарах хэрэг гарлаа. Гэнэт харанхуйд нэг том хар юм над руу ирж байна! Би бүр зүрх алдаад гэр рүүгээ гүйж ороод, “Чоно! Чоно!” гэж хашгирав. Гэрийн эзэн инээгээд: “Миний бяруу чамтай танилцах гэсэн юм байлгүй” гэв. Тэр үеэс хойш би бяруунаас айдаггүй, харин өөрөөсөө ичдэг болсон.",
      "Энэ загварт эхлэл, асуудал, хэтрүүлэл, гол цэг, өөрийгөө шоолохыг ол. Дараа нь өөрийн инээдтэй явдлыг (буруу автобусанд суусан, буруу үг хэлсэн гэх мэт) ижил бүтцээр хоёр минут ярь.",
    ),
  ],
  [
    v("хэтрүүлэл", "khetrüülel", "exaggeration"),
    v("өөрийгөө шоолох", "ööriigöö shoolokh", "self-irony"),
    v("тэгсэн чинь", "tegsen chin'", "and then, guess what"),
    v("хашгирах", "khashgirakh", "to shout"),
    v("бяруу", "byaruu", "yearling calf"),
    v("ичих", "ichikh", "to be embarrassed"),
  ],
  [
    ex("Тэгсэн чинь гэнэт гэрэл унтарсан.", "Tegsen chin' genet gerel untarsan.", "And then suddenly the lights went out."),
    ex("Хорин минут биш, хоёр цаг хүлээсэн шүү!", "Khorin minut bish, khoyor tsag khüleesen shüü!", "Not twenty minutes: I waited two hours!"),
    ex("Тэр үеэс хойш би өөрөөсөө ичдэг болсон.", "Ter üees khoish bi ööröösöö ichdeg bolson.", "Since then I've been embarrassed about myself."),
    ex("Би бүр зүрх алдаад гүйчихсэн.", "Bi bür zürkh aldaad güichikhsen.", "I got such a fright I just ran."),
  ],
  [
    Q("q1", "тэгсэн чинь is used to…", "“Тэгсэн чинь” юунд хэрэглэгддэг вэ?", ["introduce a surprising turn", "end a story", "ask a question"], 0),
    Q("q2", "In the model, what was the “wolf”?", "Загварт “чоно” нь юу байсан бэ?", ["a yearling calf", "a dog", "a real wolf"], 0),
    Q("q3", "“Self-irony” is…", "“Self-irony” гэдэг нь…", ["өөрийгөө шоолох", "бусдыг шоолох", "магтах"], 0),
    Q("q4", "Why do Mongolians appreciate self-irony?", "Монголчууд өөрийгөө шоолохыг яагаад үнэлдэг вэ?", ["it shows modesty", "it is rude", "it is formal"], 0),
  ],
);

const module8 = mod(
  8,
  "humour-and-irony",
  ["Humour, irony and wordplay", "Хошин шог, ёг, үгийн тоглоом"],
  ["Satire, irony, trickster tales, puns and telling a funny story.", "Ёгтлол, ёг, Балансэнгийн онигоо, үгийн тоглоом, инээдтэй түүх ярих."],
  [humourGenres, irony, tricksterTales, wordplay, comedyAnalysis],
);

/* ───────────── Module 9: Translation and interpreting ───────────── */

const translationPrinciples = L(
  "c2-translation-principles",
  "Principles of translation",
  "Орчуулгын зарчим",
  "Meaning over words: equivalence, word order and sentence length.",
  "Үгээс илүү утга: тохирол, үгийн дараалал, өгүүлбэрийн урт.",
  22,
  [
    T(
      "Translate meaning, not words",
      "Үгийг биш утгыг орчуул",
      "Mongolian and English differ in word order (SOV versus SVO), in relative clauses (before the noun in Mongolian, after it in English) and in sentence length (Mongolian joins clauses with converbs into long chains). A good translator (орчуулагч) restructures: Өчигдөр дэлгүүрээс авсан номоо уншаад унтсан → I read the book I had bought at the shop yesterday and went to sleep. Key terms: эх бичвэр (source text), орчуулга (translation), үгчилсэн орчуулга (literal translation), чөлөөт орчуулга (free translation), утгын тохирол (equivalence of meaning).",
      "Монгол, англи хэл үгийн дараалал (ЭТҮ ба ЭҮТ), тодотгол өгүүлбэрийн байрлал, өгүүлбэрийн уртаараа ялгаатай. Сайн орчуулагч бүтцийг өөрчилнө: Өчигдөр дэлгүүрээс авсан номоо уншаад унтсан → I read the book I had bought at the shop yesterday and went to sleep. Нэр томьёо: эх бичвэр, орчуулга, үгчилсэн орчуулга, чөлөөт орчуулга, утгын тохирол.",
    ),
    T(
      "Splitting and joining sentences",
      "Өгүүлбэр задлах, нийлүүлэх",
      "Into English: split long converb chains into two or three sentences. Into Mongolian: join short English sentences with -ж, -аад, -сан бөгөөд, and move the main verb to the end. English: The minister arrived. She met the students. Then she gave a speech. → Сайд ирж, оюутнуудтай уулзаад, үг хэлэв. Also adjust pronouns: Mongolian often drops “he/she/it” where it is clear.",
      "Англи руу: урт нөхцөлт үйлийн гинжийг хоёр, гурван өгүүлбэр болгож задал. Монгол руу: богино англи өгүүлбэрүүдийг -ж, -аад, -сан бөгөөд-ээр нийлүүлж, гол үйлийг төгсгөлд нь шилжүүл. The minister arrived. She met the students. Then she gave a speech. → Сайд ирж, оюутнуудтай уулзаад, үг хэлэв. Төлөөний үгийг тохируул: тодорхой үед монгол хэлэнд “тэр”-ийг орхидог.",
    ),
  ],
  [
    v("орчуулагч", "orchuulagch", "translator"),
    v("эх бичвэр", "ekh bichver", "source text"),
    v("үгчилсэн орчуулга", "ügchilsen orchuulga", "literal translation"),
    v("чөлөөт орчуулга", "chölööt orchuulga", "free translation"),
    v("утгын тохирол", "utgiin tokhirol", "equivalence of meaning"),
    v("задлах", "zadlakh", "to split, break down"),
    v("нийлүүлэх", "niilüülekh", "to join, combine"),
  ],
  [
    ex("Үгчилсэн орчуулга ихэвчлэн ойлгомжгүй болдог.", "Ügchilsen orchuulga ikhevchlen oilgomjgüi boldog.", "A literal translation is often unclear."),
    ex("Орчуулагч эх бичвэрийн утгыг хадгалах ёстой.", "Orchuulagch ekh bichveriin utgiig khadgalakh yostoi.", "A translator must preserve the meaning of the source text."),
    ex("Сайд ирж, оюутнуудтай уулзаад, үг хэлэв.", "Said irj, oyuutnuudtai uulzaad, üg khelev.", "The minister arrived, met the students and gave a speech."),
    ex("Урт өгүүлбэрийг хоёр хувааж орчуулсан.", "Urt ögüülberiig khoyor khuvaaj orchuulsan.", "I translated the long sentence by splitting it in two."),
  ],
  [
    Q("q1", "“Source text” is…", "“Source text” гэдэг нь…", ["эх бичвэр", "орчуулга", "тайлбар"], 0),
    Q("q2", "When translating long Mongolian converb chains into English you often…", "Урт монгол гинжийг англи руу орчуулахдаа ихэвчлэн…", ["split them into shorter sentences", "keep one huge sentence", "delete the verbs"], 0),
    Q("q3", "Where does a relative clause go in Mongolian?", "Монгол хэлэнд тодотгол өгүүлбэр хаана байрлах вэ?", ["before the noun", "after the noun", "at the end of the sentence"], 0),
    Q("q4", "“Literal translation” is…", "“Literal translation” гэдэг нь…", ["үгчилсэн орчуулга", "чөлөөт орчуулга", "утгын тохирол"], 0),
  ],
);

const falseFriends = L(
  "c2-false-friends",
  "False friends and tricky loanwords",
  "Хуурамч нөхөр үг ба төөрөгдүүлэх зээлдэх үг",
  "Loanwords whose meaning differs from English.",
  "Англи хэлнээс утга нь өөр зээлдэх үг.",
  21,
  [
    T(
      "Words that mislead",
      "Төөрөгдүүлдэг үгс",
      "Many loanwords came through Russian and do not mean what an English speaker expects. артист: performer, actor (not a painter: зураач). фамили: surname, from Russian (in official forms: овог). интернат: boarding school dormitory (not internship: дадлага). кабинет: office, consulting room, classroom for a subject (not a cupboard: шүүгээ). магазин: in older usage a shop (today дэлгүүр). аудитор: auditor (accountant), but аудитори: lecture hall. конкурс: competition, contest. академик: full member of the Academy of Sciences (not any academic: эрдэмтэн, багш).",
      "Олон зээлдэх үг орос хэлээр дамжин орсон бөгөөд англи хэлтний бодсоноос өөр утгатай. Артист: жүжигчин, тайзны уран бүтээлч (зураач биш). Фамили: овог (орос хэлнээс). Интернат: дотуур байр (дадлага биш). Кабинет: өрөө, эмчийн өрөө, хичээлийн танхим (шүүгээ биш). Магазин: хуучин хэрэглээнд дэлгүүр. Аудитор: санхүүгийн хянагч; аудитори: лекцийн танхим. Конкурс: уралдаан. Академич: Шинжлэх ухааны академийн жинхэнэ гишүүн.",
    ),
    T(
      "Names and titles",
      "Нэр ба цол",
      "Mongolians write the father's (or mother's) name first as an initial, then the given name: Б. Болд = Bold, son of B. The patronymic is овог or эцгийн нэр in common use; since 2000 citizens also register a clan name, ургийн овог (e.g. Боржигин). In English translation write Bold Batbayar or Batbayar Bold depending on context, and explain if needed. Titles: доктор (PhD holder), профессор, Ерөнхий сайд, гавьяат багш (Honoured Teacher), Монгол Улсын баатар.",
      "Монголчууд эцгийн (эсвэл эхийн) нэрийг эхэнд нь товчилж, дараа нь өөрийн нэрийг бичдэг: Б. Болд. Эцгийн нэрийг өдөр тутамд овог гэдэг; 2000 оноос иргэд ургийн овгоо (жишээ нь Боржигин) бүртгүүлдэг. Англи орчуулгад нөхцөлөөс хамааран Bold Batbayar эсвэл Batbayar Bold гэж бичиж, шаардлагатай бол тайлбарла. Цол: доктор, профессор, Ерөнхий сайд, гавьяат багш, Монгол Улсын баатар.",
    ),
  ],
  [
    v("хуурамч нөхөр үг", "khuuramch nökhör üg", "false friend"),
    v("артист", "artist", "performer, actor"),
    v("зураач", "zuraach", "painter, artist"),
    v("интернат", "internat", "boarding dormitory"),
    v("дадлага", "dadlaga", "internship, practice"),
    v("ургийн овог", "urgiin ovog", "clan name"),
    v("эцгийн нэр", "etsgiin ner", "patronymic"),
  ],
  [
    ex("Тэр алдартай артист, олон кинонд тоглосон.", "Ter aldartai artist, olon kinond toglosson.", "He is a famous actor who has played in many films."),
    ex("Би зуны амралтаараа банкинд дадлага хийсэн.", "Bi zunii amraltaaraa bankind dadlaga khiisen.", "I did an internship at a bank during the summer holidays."),
    ex("Хөдөөний хүүхдүүд интернатад амьдардаг.", "Khödöönii khüükhdüüd internatad am'dardag.", "Children from the countryside live in the boarding dormitory."),
    ex("Миний ургийн овог Боржигин.", "Minii urgiin ovog Borjigin.", "My clan name is Borjigin."),
  ],
  [
    Q("q1", "артист in Mongolian usually means…", "Монгол хэлэнд “артист” ихэвчлэн…", ["performer, actor", "painter", "artisan"], 0),
    Q("q2", "“Internship” is…", "“Internship” гэдэг нь…", ["дадлага", "интернат", "кабинет"], 0),
    Q("q3", "In “Б. Болд”, what is “Б.”?", "“Б. Болд”-ын “Б.” юу вэ?", ["the father's (or mother's) name initial", "the clan name", "a title"], 0),
    Q("q4", "“Clan name” is…", "“Clan name” гэдэг нь…", ["ургийн овог", "эцгийн нэр", "өөрийн нэр"], 0),
  ],
);

const translatingCulture = L(
  "c2-translating-culture",
  "Translating culture-bound terms",
  "Соёлын онцлогтой үгийг орчуулах",
  "Strategies for ger, deel, zud, khadag and other untranslatable words.",
  "Гэр, дээл, зуд, хадаг зэрэг орчуулахад бэрх үгсийн арга.",
  21,
  [
    T(
      "Strategies",
      "Арга",
      "Some words have no equivalent (орчуулахад бэрх үг). Strategies: 1. Borrowing (зээлэх): keep the word, as in ger, deel, airag, khadag, zud. 2. Borrowing plus explanation: zud (a catastrophic winter in which livestock die). 3. Functional equivalent: Цагаан сар → Lunar New Year. 4. Description: хоймор → the place of honour at the back of the ger. Into Mongolian, the same choices apply: “Thanksgiving” → Талархлын баяр (Америкийн уламжлалт баяр).",
      "Зарим үг тохирох үггүй. Арга: 1. Зээлэх: ger, deel, airag, khadag, zud гэж үлдээх. 2. Зээлж тайлбарлах: zud (мал их хорогддог хүнд өвөл). 3. Үүргийн тохирол: Цагаан сар → Lunar New Year. 4. Тайлбарлах: хоймор → the place of honour at the back of the ger. Монгол руу ч ижил сонголт: “Thanksgiving” → Талархлын баяр (Америкийн уламжлалт баяр).",
    ),
    T(
      "Footnotes and consistency",
      "Зүүлт тайлбар ба нэгдмэл байдал",
      "In longer translations, explain a term once in a footnote (зүүлт тайлбар) or glossary (тайлбар толь) and then use it consistently (нэгдмэл). Do not switch between “ger” and “yurt” in one text. Proper names keep their Mongolian form with standard transliteration: Улаанбаатар → Ulaanbaatar; Хөвсгөл → Khövsgöl or Khuvsgul depending on the house style.",
      "Урт орчуулгад нэр томьёог нэг удаа зүүлт тайлбар эсвэл тайлбар толинд тайлбарлаад нэгдмэл хэрэглэ. Нэг бичвэрт “ger”, “yurt” хоёрыг сольж бүү хэрэглэ. Оноосон нэрийг стандарт галиглалаар бич: Улаанбаатар → Ulaanbaatar; Хөвсгөл → Khövsgöl эсвэл Khuvsgul (хэвлэлийн дүрмээс хамаарна).",
    ),
  ],
  [
    v("орчуулахад бэрх", "orchuulakhad berkh", "hard to translate"),
    v("зүүлт тайлбар", "züült tailbar", "footnote"),
    v("тайлбар толь", "tailbar tol'", "glossary"),
    v("нэгдмэл", "negdmel", "consistent, unified"),
    v("оноосон нэр", "onooson ner", "proper name"),
    v("зуд", "zud", "catastrophic winter for livestock"),
  ],
  [
    ex("“Зуд” гэдэг үгийг англи хэлэнд зээлж хэрэглэдэг.", "“Zud” gedeg ügiig angli khelend zeelj kheregledeg.", "The word “zud” is borrowed into English."),
    ex("Нэр томьёог зүүлт тайлбараар тайлбарлав.", "Ner tom'yoog züült tailbaraar tailbarlav.", "The term was explained in a footnote."),
    ex("Нэг бичвэрт нэр томьёог нэгдмэл хэрэглэх хэрэгтэй.", "Neg bichvert ner tom'yoog negdmel khereglekh kheregtei.", "Terms must be used consistently within one text."),
    ex("Оноосон нэрийг стандарт галиглалаар бичнэ.", "Onooson neriig standart galiglalaar bichne.", "Proper names are written in standard transliteration."),
  ],
  [
    Q("q1", "Translating Цагаан сар as “Lunar New Year” is…", "Цагаан сарыг “Lunar New Year” гэж орчуулах нь…", ["a functional equivalent", "a literal translation", "a mistake"], 0),
    Q("q2", "“Footnote” is…", "“Footnote” гэдэг нь…", ["зүүлт тайлбар", "тайлбар толь", "гарчиг"], 0),
    Q("q3", "In one translation you should…", "Нэг орчуулгад…", ["use one term consistently", "alternate between ger and yurt", "avoid explaining terms"], 0),
    Q("q4", "Which word is usually borrowed into English unchanged?", "Аль үгийг англи хэлэнд ихэвчлэн өөрчлөлгүй зээлдэг вэ?", ["ger", "сайн", "ном"], 0),
  ],
);

const interpreting = L(
  "c2-interpreting",
  "Interpreting skills",
  "Хэлмэрчийн ур чадвар",
  "Consecutive interpreting, note-taking and handling difficulties.",
  "Дараалсан хэлмэрчлэл, тэмдэглэл хөтлөх, бэрхшээлийг даван туулах.",
  22,
  [
    T(
      "Consecutive interpreting",
      "Дараалсан хэлмэрчлэл",
      "A хэлмэрч (interpreter) renders speech orally. In дараалсан хэлмэрчлэл (consecutive) the speaker pauses every few sentences; in синхрон орчуулга (simultaneous) the interpreter speaks at the same time from a booth. Consecutive interpreters take short notes with symbols: → (leads to), ↑ (increase), ✓ (agree), MN (Mongolia), and capture numbers and names exactly. Because Mongolian puts the verb last, interpreters into English often wait for the end of the sentence before starting.",
      "Хэлмэрч ярианы утгыг амаар дамжуулна. Дараалсан хэлмэрчлэлд илтгэгч хэдэн өгүүлбэр тутамд завсарлана; синхрон орчуулгад хэлмэрч бүхээгээс нэгэн зэрэг ярина. Дараалсан хэлмэрчид тэмдгээр товч тэмдэглэл хөтөлнө: → (хүргэнэ), ↑ (өсөлт), ✓ (зөвшөөрөх), MN (Монгол), тоо, нэрийг яг тэмдэглэнэ. Монгол хэлэнд үйл үг төгсгөлдөө байдаг тул англи руу орчуулахдаа өгүүлбэрийн төгсгөлийг хүлээдэг.",
    ),
    T(
      "Handling problems",
      "Бэрхшээлийг даван туулах",
      "Professional phrases: Уучлаарай, дахин хэлж өгнө үү? (Sorry, could you repeat?), Тодруулахад, та … гэсэн үү? (To clarify, did you mean …?), Хэлмэрчийн тайлбар: … (Interpreter's note: …). The interpreter speaks in the first person for the speaker: not “He says he is happy” but “I am happy …”. Confidentiality (нууцлал) and neutrality (төвийг сахих) are core ethics.",
      "Мэргэжлийн хэллэг: Уучлаарай, дахин хэлж өгнө үү? Тодруулахад, та … гэсэн үү? Хэлмэрчийн тайлбар: … Хэлмэрч илтгэгчийн өмнөөс нэгдүгээр биеэр ярина: “Тэр баяртай байна гэж байна” биш “Би баяртай байна …”. Нууцлал, төвийг сахих нь ёс зүйн үндэс.",
    ),
  ],
  [
    v("хэлмэрч", "khelmerch", "interpreter"),
    v("дараалсан хэлмэрчлэл", "daraalsan khelmerchlel", "consecutive interpreting"),
    v("синхрон орчуулга", "sinkhron orchuulga", "simultaneous interpreting"),
    v("тэмдэглэл хөтлөх", "temdeglel khötlökh", "to take notes"),
    v("нууцлал", "nuutslal", "confidentiality"),
    v("төвийг сахих", "töviig sakhikh", "to remain neutral"),
  ],
  [
    ex("Хэлмэрч илтгэгчийн үгийг дараалан орчуулав.", "Khelmerch iltgegchiin ügiig daraalan orchuulav.", "The interpreter interpreted the speaker's words consecutively."),
    ex("Уучлаарай, тоогоо дахин хэлж өгнө үү?", "Uuchlaarai, toogoo dakhin khelj ögnö üü?", "Sorry, could you repeat the figure?"),
    ex("Хэлмэрч үргэлж төвийг сахих ёстой.", "Khelmerch ürgelj töviig sakhikh yostoi.", "An interpreter must always remain neutral."),
    ex("Тэр хурлын үеэр тэмдэглэл хөтөлсөн.", "Ter khurliin üeer temdeglel khötölsön.", "She took notes during the meeting."),
  ],
  [
    Q("q1", "“Interpreter” is…", "“Interpreter” гэдэг нь…", ["хэлмэрч", "орчуулагч зохиолч", "илтгэгч"], 0),
    Q("q2", "In which person does an interpreter speak for the speaker?", "Хэлмэрч илтгэгчийн өмнөөс аль биеэр ярих вэ?", ["first person", "third person", "second person"], 0),
    Q("q3", "Why do interpreters into English often wait?", "Англи руу орчуулахдаа хэлмэрч яагаад хүлээдэг вэ?", ["the Mongolian verb comes at the end", "to rest", "out of politeness only"], 0),
    Q("q4", "Which are core interpreting ethics?", "Хэлмэрчийн ёс зүйн үндэс аль нь вэ?", ["confidentiality and neutrality", "speed and humour", "adding opinions"], 0),
  ],
);

const translationPractice = L(
  "c2-translation-workshop",
  "Translation workshop",
  "Орчуулгын дадлага",
  "Translate and compare versions of a literary and an official text.",
  "Уран зохиолын болон албан бичвэрийг орчуулж харьцуулах.",
  24,
  [
    T(
      "Text 1: literary",
      "Бичвэр 1: уран зохиол",
      "Translate into English, then compare with the model: Намрын шаргал тал дээгүүр сүүлчийн шувууд урагшаа нисэж, малчин өвгөн гэрийнхээ үүдэнд удтал зогсон тэднийг үдэв. Model: Over the golden autumn steppe the last birds flew south, and the old herder stood a long while at the door of his ger, watching them go. Notes: шаргал → golden (not “yellowish”), удтал → a long while, үдэх → to see off, here “watching them go”.",
      "Англи руу орчуулаад загвартай харьцуул: Намрын шаргал тал дээгүүр сүүлчийн шувууд урагшаа нисэж, малчин өвгөн гэрийнхээ үүдэнд удтал зогсон тэднийг үдэв. Тэмдэглэл: шаргал → golden, удтал → a long while, үдэх → энд “watching them go”.",
    ),
    T(
      "Text 2: official",
      "Бичвэр 2: албан бичиг",
      "Translate into Mongolian: “The Ministry of Education hereby informs all schools that the winter holidays will begin on 23 December. Schools are requested to submit their attendance reports by 20 December.” Model: Боловсролын яамнаас бүх сургуульд өвлийн амралт 12-р сарын 23-ны өдөр эхлэхийг үүгээр мэдэгдье. Сургуулиуд ирцийн тайлангаа 12-р сарын 20-ны дотор ирүүлнэ үү. Notes: hereby informs → үүгээр мэдэгдье; are requested to → -на уу/-нэ үү; by (date) → -ны дотор.",
      "Монгол руу орчуул: “The Ministry of Education hereby informs all schools that the winter holidays will begin on 23 December. Schools are requested to submit their attendance reports by 20 December.” Загвар: Боловсролын яамнаас бүх сургуульд өвлийн амралт 12-р сарын 23-ны өдөр эхлэхийг үүгээр мэдэгдье. Сургуулиуд ирцийн тайлангаа 12-р сарын 20-ны дотор ирүүлнэ үү.",
    ),
  ],
  [
    v("шаргал", "shargal", "golden, tawny"),
    v("удтал", "udtal", "for a long while"),
    v("ирц", "irts", "attendance"),
    v("загвар", "zagvar", "model, template"),
    v("харьцуулах", "khar'tsuulakh", "to compare"),
    v("хувилбар", "khuvilbar", "version, variant"),
  ],
  [
    ex("Хоёр хувилбарыг харьцуулаад аль нь илүү байгааг хэлээрэй.", "Khoyor khuvilbariig khar'tsuulaad al' n' ilüü baigaag kheleerei.", "Compare the two versions and say which is better."),
    ex("Намрын шаргал тал үнэхээр үзэсгэлэнтэй.", "Namriin shargal tal ünekheer üzesgelentei.", "The golden autumn steppe is truly beautiful."),
    ex("Тэр үүдэнд удтал зогсов.", "Ter üüdend udtal zogsov.", "He stood at the door for a long while."),
    ex("Ирцийн тайлангаа хугацаанд нь ирүүлнэ үү.", "Irtsiin tailangaa khugatsaand n' irüülne üü.", "Please submit your attendance report on time."),
  ],
  [
    Q("q1", "Best translation of шаргал тал in a literary text:", "Уран зохиолд “шаргал тал”-ыг хамгийн сайн орчуулах нь:", ["golden steppe", "yellowish flatland", "yellow ground"], 0),
    Q("q2", "“Hereby informs” in an official letter is…", "Албан бичигт “hereby informs” гэдэг нь…", ["үүгээр мэдэгдье", "хэлж байна", "сонсгож байна"], 0),
    Q("q3", "“By 20 December” is…", "“By 20 December” гэдэг нь…", ["12-р сарын 20-ны дотор", "12-р сарын 20-ноос хойш", "12-р сарын 20-нд биш"], 0),
    Q("q4", "удтал means…", "“Удтал” гэдэг нь…", ["for a long while", "suddenly", "briefly"], 0),
  ],
);

const module9 = mod(
  9,
  "translation-and-interpreting",
  ["Translation and interpreting", "Орчуулга ба хэлмэрчлэл"],
  ["Principles of translation, false friends, culture-bound terms, interpreting and a workshop.", "Орчуулгын зарчим, хуурамч нөхөр үг, соёлын онцлогтой үг, хэлмэрчлэл, дадлага."],
  [translationPrinciples, falseFriends, translatingCulture, interpreting, translationPractice],
);

/* ───────────── Module 10: Review and assessment ───────────── */

const reviewNuance = L(
  "c2-review-nuance",
  "Review: nuance, honorifics and register",
  "Давтлага: утгын нарийн ялгаа, хүндэтгэл, хэв маяг",
  "Consolidate the social precision of C2 Mongolian.",
  "C2 түвшний нийгмийн нарийвчлалыг бататгах.",
  22,
  [
    T(
      "Checklist",
      "Шалгах жагсаалт",
      "Can you: choose between ярих, өгүүлэх and чалчих; use морилох, зооглох, нас сүүдэр, алдар for respected people; use айлтгах, бараалхах and бяцхан бэлэг for yourself; speak of death, illness and dismissal with euphemisms; distinguish ба, болон, бөгөөд, буюу, эсвэл, зэрэг, гэх мэт; adjust a message for an elder, a friend and an official letter?",
      "Та дараах зүйлийг чадах уу: ярих, өгүүлэх, чалчих-ыг ялгаж сонгох; хүндтэй хүнд морилох, зооглох, нас сүүдэр, алдар хэрэглэх; өөртөө айлтгах, бараалхах, бяцхан бэлэг хэрэглэх; үхэл, өвчин, ажлаас халахыг зөөлрүүлэн хэлэх; ба, болон, бөгөөд, буюу, эсвэл, зэрэг, гэх мэт-ийг ялгах; нэг санааг ахмад, найз, албан бичигт тохируулан хэлэх?",
    ),
    T(
      "One message, three registers",
      "Нэг санаа, гурван хэв маяг",
      "To a friend: Маргааш ирж чадахгүй нь, сорри! To an elder: Уучлаарай, маргааш би бараалхаж чадахгүй нь ээ. Official: Маргаашийн хуралдаанд хүндэтгэн үзэх шалтгааны улмаас оролцох боломжгүй байгааг үүгээр мэдэгдье. Write the same message (I will be late / I cannot accept the invitation) in three registers.",
      "Найзад: Маргааш ирж чадахгүй нь, сорри! Ахмадад: Уучлаарай, маргааш би бараалхаж чадахгүй нь ээ. Албан: Маргаашийн хуралдаанд хүндэтгэн үзэх шалтгааны улмаас оролцох боломжгүй байгааг үүгээр мэдэгдье. Ижил санааг (хоцорно, урилгыг хүлээн авч чадахгүй) гурван хэв маягаар бич.",
    ),
  ],
  [
    v("хүндэтгэн үзэх шалтгаан", "khündetgen üzekh shaltgaan", "valid reason"),
    v("урилга", "urilga", "invitation"),
    v("хуралдаан", "khuraldaan", "session, meeting"),
    v("тохируулах", "tokhiruulakh", "to adjust"),
    v("нарийвчлал", "nariivchlal", "precision"),
  ],
  [
    ex("Маргааш ирж чадахгүй нь, сорри!", "Margaash irj chadakhgüi n', sorri!", "Can't come tomorrow, sorry!"),
    ex("Уучлаарай, маргааш би бараалхаж чадахгүй нь ээ.", "Uuchlaarai, margaash bi baraalkhaj chadakhgüi n' ee.", "I'm sorry, I won't be able to come and pay my respects tomorrow."),
    ex("Хүндэтгэн үзэх шалтгааны улмаас оролцох боломжгүй байна.", "Khündetgen üzekh shaltgaanii ulmaas oroltsokh bolomjgüi baina.", "For a valid reason I am unable to attend."),
    ex("Урилгад тань чин сэтгэлээсээ баярлалаа.", "Urilgad tan' chin setgeleesee bayarlalaa.", "Thank you sincerely for your invitation."),
  ],
  [
    Q("q1", "Which word suits an elder: “Grandfather has arrived”?", "Ахмадад тохирох үг: “Өвөө ___.”", ["морилов", "ирчихлээ", "орж ирлээ хө"], 0),
    Q("q2", "Which connector means “that is, in other words”?", "Аль холбоос “that is” гэсэн утгатай вэ?", ["буюу", "эсвэл", "бөгөөд"], 0),
    Q("q3", "Which is the official register?", "Аль нь албан хэв маяг вэ?", ["… оролцох боломжгүй байгааг үүгээр мэдэгдье.", "Ирж чадахгүй нь, сорри!", "Ирэхгүй ээ."], 0),
    Q("q4", "“Valid reason” is…", "“Valid reason” гэдэг нь…", ["хүндэтгэн үзэх шалтгаан", "шалтаг", "хариуцлага"], 0),
  ],
);

const reviewIdioms = L(
  "c2-review-idioms-proverbs",
  "Review: idioms, proverbs and figurative language",
  "Давтлага: хэлц, зүйр үг, дүрслэл",
  "Revise idioms, proverbs, colour symbolism and figures of speech.",
  "Хэлц, зүйр үг, өнгөний бэлгэдэл, уран дүрслэлийг давтах.",
  21,
  [
    T(
      "Match and explain",
      "Тааруулж тайлбарла",
      "Explain in Mongolian, using шууд утга and шилжсэн утга: тархиа гашилгах, нүүр тал харах, хэл амаа ололцох, элэг эмтрэх, толгой өндийх, цагаан сэтгэл, улаан нүүрээрээ. Then use three of them in one short story. Proverbs to recall: Ганц мод гал болдоггүй; Хүний алаг дотроо, малын алаг гаднаа; Мянга сонсохоор нэг үз; Хэлсэн үг хэлсэн газраа; Нохой хуцсаар, жин цуваар.",
      "“Шууд утга”, “шилжсэн утга”-ыг ашиглан монголоор тайлбарла: тархиа гашилгах, нүүр тал харах, хэл амаа ололцох, элэг эмтрэх, толгой өндийх, цагаан сэтгэл, улаан нүүрээрээ. Дараа нь гурвыг нь богино түүхэнд хэрэглэ. Санах зүйр үг: Ганц мод гал болдоггүй; Хүний алаг дотроо, малын алаг гаднаа; Мянга сонсохоор нэг үз; Хэлсэн үг хэлсэн газраа; Нохой хуцсаар, жин цуваар.",
    ),
    T(
      "Figures of speech",
      "Уран дүрслэл",
      "Identify the figure: 1. Ээж минь, та миний нар. (metaphor) 2. Мянган жил хүлээсэн. (hyperbole) 3. Хөх туг хийсэв. (metonymy) 4. Салхи уйлна. (personification) 5. Таван сумны сургаалыг санацгаая. (allusion) 6. Сар … / Салхи … / Сэтгэл … (head rhyme).",
      "Дүрслэлийг тодорхойл: 1. Ээж минь, та миний нар. (зүйрлэл) 2. Мянган жил хүлээсэн. (хэтрүүлэл) 3. Хөх туг хийсэв. (төлөөлөл) 4. Салхи уйлна. (хүншүүлэл) 5. Таван сумны сургаалыг санацгаая. (далд ишлэл) 6. Сар … / Салхи … / Сэтгэл … (толгой холбоо).",
    ),
  ],
  [
    v("хүншүүлэл", "khünshüülel", "personification"),
    v("зүйрлэл", "züirlel", "metaphor, simile"),
    v("хэтрүүлэл", "khetrüülel", "hyperbole"),
    v("төлөөлөл", "tölöölöl", "metonymy"),
    v("далд ишлэл", "dald ishlel", "allusion"),
  ],
  [
    ex("Салхи уйлж, мод гинших шиг санагдана.", "Salkhi uilj, mod ginshikh shig sanagdana.", "It seems as if the wind weeps and the trees moan."),
    ex("Тэд эцэст нь хэл амаа ололцов.", "Ted etsest n' khel amaa ololtsov.", "They finally came to an understanding."),
    ex("Мянга сонсохоор нэг үз гэдэг.", "Myanga sonsokhoor neg üz gedeg.", "They say seeing once is better than hearing a thousand times."),
    ex("Тэр улаан нүүрээрээ худал хэлэв.", "Ter ulaan nüüreeree khudal khelev.", "He lied barefacedly."),
  ],
  [
    Q("q1", "Салхи уйлна is an example of…", "“Салхи уйлна” нь юуны жишээ вэ?", ["personification", "hyperbole", "metonymy"], 0),
    Q("q2", "Хөх туг хийсэв (the army set off) is…", "“Хөх туг хийсэв” нь…", ["metonymy", "a proverb", "a riddle"], 0),
    Q("q3", "Which proverb says you can't judge people by appearance?", "Аль зүйр үг хүнийг гадаад төрхөөр нь дүгнэж болохгүй гэдэг вэ?", ["Хүний алаг дотроо, малын алаг гаднаа.", "Мянга сонсохоор нэг үз.", "Ганц мод гал болдоггүй."], 0),
    Q("q4", "толгой өндийх means…", "“Толгой өндийх” гэдэг нь…", ["to recover, get back on one's feet", "to look up", "to be proud"], 0),
  ],
);

const reviewKnowledge = L(
  "c2-review-culture-history",
  "Review: culture, history and the Mongolian world",
  "Давтлага: соёл, түүх, монгол ертөнц",
  "Key facts and vocabulary from modules 3–7.",
  "3–7-р бүлгийн гол баримт, үгс.",
  21,
  [
    T(
      "Timeline",
      "Он дараалал",
      "1206 Их Монгол Улс; 1648 Тод бичиг; 1691 Долоннуурын чуулган; 1911 тусгаар тогтнол, Богд хаант Монгол Улс; 1921 Ардын хувьсгал; 1924 БНМАУ; 1961 НҮБ-д элссэн; 1990 Ардчилсан хувьсгал; 1992 Үндсэн хууль, цөмийн зэвсэггүй бүс. Culture: уртын дуу (UNESCO 2008), морин хуур (2008), бий биелгээ (2009), хөөмий (2010). Titles: Түмний эх, Улсын аварга. Dialects: Халх, Ойрад, Буриад, Халимаг, Цахар.",
      "1206 Их Монгол Улс; 1648 Тод бичиг; 1691 Долоннуурын чуулган; 1911 тусгаар тогтнол; 1921 Ардын хувьсгал; 1924 БНМАУ; 1961 НҮБ; 1990 Ардчилсан хувьсгал; 1992 Үндсэн хууль, цөмийн зэвсэггүй бүс. Соёл: уртын дуу, морин хуур, бий биелгээ, хөөмий. Цол: Түмний эх, Улсын аварга. Аялгуу: Халх, Ойрад, Буриад, Халимаг, Цахар.",
    ),
    T(
      "Speaking task",
      "Ярианы даалгавар",
      "Give a three-minute talk to foreign visitors: Монголын түүхийн гурван эргэлт (Three turning points in Mongolian history). Use historiographic language (-жээ, хэмээн, … -ыг далимдуулан), present a contested view (Зарим түүхч … гэж үздэг бол …), quote one saying with гэх, and close with a blessing. Record and evaluate: accuracy, register, fluency, richness of vocabulary.",
      "Гадаадын зочдод гурван минутын илтгэл тавь: Монголын түүхийн гурван эргэлт. Түүх бичлэгийн хэл (-жээ, хэмээн, … -ыг далимдуулан), маргаантай үзэл (Зарим түүхч … гэж үздэг бол …), “гэх”-тэй нэг ишлэл хэрэглээд, ерөөлөөр төгсгө. Бичиж аваад үнэл: нарийвчлал, хэв маяг, чөлөөтэй байдал, үгсийн баялаг.",
    ),
  ],
  [
    v("эргэлт", "ergelt", "turning point"),
    v("он дараалал", "on daraalal", "chronology, timeline"),
    v("үнэлэх", "ünelekh", "to evaluate"),
    v("чөлөөтэй", "chölöötei", "fluent, free"),
    v("баялаг", "bayalag", "richness, wealth"),
  ],
  [
    ex("1911 он бол Монголын түүхийн чухал эргэлт.", "1911 on bol Mongoliin tüükhiin chukhal ergelt.", "1911 is an important turning point in Mongolian history."),
    ex("Хөөмий 2010 онд ЮНЕСКО-д бүртгэгдсэн.", "Khöömii 2010 ond YUNESKO-d bürtgegdsen.", "Khöömii was registered by UNESCO in 2010."),
    ex("Тод бичгийг Зая бандида зохиожээ.", "Tod bichgiig Zayaa bandida zokhiojee.", "The Clear Script was created by Zaya Pandita."),
    ex("Илтгэлээ ерөөлөөр төгсгөв.", "Iltgelee yeröölöör tögsgöv.", "He ended his talk with a blessing."),
  ],
  [
    Q("q1", "Which happened in 1990?", "1990 онд юу болсон бэ?", ["the Democratic Revolution", "the founding of the Great Mongol State", "the Clear Script"], 0),
    Q("q2", "Which was inscribed by UNESCO in 2010?", "2010 онд ЮНЕСКО-д юу бүртгэгдсэн бэ?", ["хөөмий", "уртын дуу", "бий биелгээ"], 0),
    Q("q3", "The standard of Inner Mongolia is based on…", "Өвөр Монголын утга зохиолын хэл аль аялгуунд суурилдаг вэ?", ["Цахар", "Халх", "Буриад"], 0),
    Q("q4", "“Turning point” is…", "“Turning point” гэдэг нь…", ["эргэлт", "он дараалал", "баялаг"], 0),
  ],
);

const capstone = L(
  "c2-capstone",
  "Capstone task: a speech for a real occasion",
  "Төгсгөлийн даалгавар: жинхэнэ үйл явдалд зориулсан үг",
  "Prepare, write and deliver a five-minute speech.",
  "Таван минутын үг бэлтгэж, бичиж, хэлэх.",
  25,
  [
    T(
      "The task",
      "Даалгавар",
      "Choose an occasion: a friend's wedding, the opening of a Mongolian cultural centre abroad, a farewell to a retiring teacher, or a business delegation's visit. Write a five-minute speech (about 600 words) that includes: a correct address in order of rank; honorific and humble vocabulary; one proverb and one allusion; a short humorous anecdote with self-irony; a toast or ерөөл ending in болтугай. Then translate the first paragraph into English, adapting culture-bound terms.",
      "Нэг үйл явдал сонго: найзын хурим, гадаад дахь Монголын соёлын төвийн нээлт, тэтгэвэрт гарч буй багшийг үдэх, бизнесийн төлөөлөгчдийн айлчлал. Таван минутын (600 орчим үг) үг бич: зэрэг дэвийн дагуу зөв хандах; хүндэтгэлийн ба даруу үгс; нэг зүйр үг, нэг далд ишлэл; өөрийгөө шоолсон богино инээдтэй түүх; “болтугай”-гаар төгссөн хундага эсвэл ерөөл. Дараа нь эхний догол мөрийг англи руу соёлын онцлогтой үгсийг тохируулан орчуул.",
    ),
    T(
      "Self-assessment",
      "Өөрийгөө үнэлэх",
      "Score each point from 1 to 5: Зохион байгуулалт (structure), Хэв маяг (register), Үгсийн баялаг (lexical range), Дүрмийн нарийвчлал (grammatical accuracy), Соёлын тохирол (cultural appropriateness), Илтгэх ур чадвар (delivery: pace, pauses, eye contact). A C2 speech scores 4–5 on all six. Ask a native speaker for feedback: Миний үгийг сонсоод санал хэлээч.",
      "Тус бүрийг 1–5 оноогоор үнэл: зохион байгуулалт, хэв маяг, үгсийн баялаг, дүрмийн нарийвчлал, соёлын тохирол, илтгэх ур чадвар. C2 түвшний үг зургаан шалгуурт бүгдэд нь 4–5 оноо авна. Төрөлх хэлтнээс санал ав: Миний үгийг сонсоод санал хэлээч.",
    ),
    N(
      "If you study with a teacher, deliver the speech live; it is the best final test of mastery.",
      "Багштай суралцдаг бол үгээ шууд хэлж үзүүл; энэ бол төгс эзэмшлийн хамгийн сайн шалгалт.",
    ),
  ],
  [
    v("төлөөлөгч", "tölöölögch", "delegate, representative"),
    v("тэтгэвэрт гарах", "tetgevert garakh", "to retire"),
    v("зохион байгуулалт", "zokhion baiguulalt", "organisation, structure"),
    v("шалгуур", "shalguur", "criterion"),
    v("санал хэлэх", "sanal khelekh", "to give feedback"),
    v("төгс эзэмшил", "tögs ezemshil", "mastery"),
  ],
  [
    ex("Хүндэт багшаа тэтгэвэрт нь үдэж байгаадаа баяртай байна.", "Khündet bagshaa tetgevert n' üdej baigaadaa bayartai baina.", "I am glad to see off our honoured teacher into retirement."),
    ex("Шалгуур бүрээр өөрийгөө үнэлээрэй.", "Shalguur büreer ööriigöö üneleerei.", "Evaluate yourself on each criterion."),
    ex("Миний үгийг сонсоод санал хэлээч.", "Minii ügiig sonsood sanal kheleech.", "Please listen to my speech and give me feedback."),
    ex("Таны амьдрал үргэлж аз жаргалаар дүүрэн байх болтугай!", "Tanii am'dral ürgelj az jargalaar düüren baikh boltugai!", "May your life always be full of happiness!"),
  ],
  [
    Q("q1", "How should the speech end?", "Үг юугаар төгсөх ёстой вэ?", ["a toast or blessing ending in болтугай", "a question", "a complaint"], 0),
    Q("q2", "“Criterion” is…", "“Criterion” гэдэг нь…", ["шалгуур", "оноо", "даалгавар"], 0),
    Q("q3", "What score should a C2 speech reach on each criterion?", "C2 түвшний үг шалгуур бүрт хэдэн оноо авах вэ?", ["4–5", "1–2", "exactly 3"], 0),
    Q("q4", "“Mastery” is…", "“Mastery” гэдэг нь…", ["төгс эзэмшил", "дадлага", "тэтгэвэр"], 0),
  ],
);

const finalAssessment = L(
  "c2-assessment",
  "C2 final assessment",
  "C2 түвшний эцсийн шалгалт",
  "Twelve questions covering the whole C2 course.",
  "C2 хөтөлбөрийн бүх агуулгыг хамарсан 12 асуулт.",
  25,
  [
    T(
      "How to use this assessment",
      "Шалгалтын тухай",
      "This quiz covers the whole C2 course: connotation and honorifics, idioms, proverbs and blessings, poetry and song, history through sources, dialects, diplomacy, humour and translation. Aim for at least 10 correct answers out of 12. Congratulations on reaching the highest level of the course: Монгол хэлийг төгс эзэмшихэд тань амжилт хүсье!",
      "Энэ шалгалт C2 хөтөлбөрийн бүх сэдвийг хамарна: утгын өнгө, хүндэтгэл, хэлц, зүйр үг, ерөөл, яруу найраг, дуу, сурвалжаар дамжсан түүх, аялгуу, дипломат ёс, хошин шог, орчуулга. 12-оос дор хаяж 10 зөв хариулахыг зорь. Хөтөлбөрийн хамгийн дээд түвшинд хүрсэнд баяр хүргэе: Монгол хэлийг төгс эзэмшихэд тань амжилт хүсье!",
    ),
  ],
  [
    v("шалгалт", "shalgalt", "exam"),
    v("төгсөх", "tögsökh", "to graduate, complete"),
    v("баяр хүргэх", "bayar khürgekh", "to congratulate"),
    v("гэрчилгээ", "gerchilgee", "certificate"),
  ],
  [
    ex("Баяр хүргэе, та C2 түвшинг дуусгалаа!", "Bayar khürgeye, ta C2 tüvshing duusgalaa!", "Congratulations, you have completed level C2!"),
    ex("Монгол хэлийг төгс эзэмшихэд тань амжилт хүсье!", "Mongol kheliig tögs ezemshikhed tan' amjilt khüsye!", "I wish you success in mastering Mongolian!"),
    ex("Хүндэт зочид морилов.", "Khündet zochid morilov.", "The honoured guests have arrived."),
    ex("Ганц мод гал болдоггүй.", "Gants mod gal boldoggüi.", "One tree does not make a fire."),
  ],
  [
    Q("q1", "Which word for speaking is critical (“chatter”)?", "Ярихын аль үг шүүмжлэлтэй вэ?", ["чалчих", "өгүүлэх", "илтгэх"], 0, "Module 1: connotation.", "1-р бүлэг: утгын өнгө."),
    Q("q2", "The honorific for eating and drinking:", "Идэх, уухын хүндэтгэлийн үг:", ["зооглох", "морилох", "айлтгах"], 0, "Module 1: honorifics.", "1-р бүлэг: хүндэтгэл."),
    Q("q3", "тархиа гашилгах means…", "“Тархиа гашилгах”:", ["to rack one's brains", "to get a headache", "to be angry"], 0, "Module 2: idioms.", "2-р бүлэг: хэлц."),
    Q("q4", "Цагаан замаар яваарай! is said to someone who…", "“Цагаан замаар яваарай!” гэж хэнд хэлэх вэ?", ["is setting off on a journey", "is getting married", "has lost something"], 0, "Module 2: colour symbolism.", "2-р бүлэг: өнгөний бэлгэдэл."),
    Q("q5", "The ending of a formal blessing:", "Ерөөлийн төгсгөл:", ["-х болтугай", "-сан бол", "-ж болохгүй"], 0, "Module 3: blessings.", "3-р бүлэг: ерөөл."),
    Q("q6", "Traditional Mongolian verse links lines by…", "Монгол уламжлалт шүлэг мөрүүдийг юугаар холбодог вэ?", ["head rhyme (толгой холбоо)", "end rhyme only", "nothing"], 0, "Module 4: verse.", "4-р бүлэг: шүлэг."),
    Q("q7", "The Great Mongol State was founded in…", "Их Монгол Улс байгуулагдсан он:", ["1206", "1911", "1648"], 0, "Module 5: history.", "5-р бүлэг: түүх."),
    Q("q8", "“гэх” in “Чингис хааных гэх үг” signals…", "“Чингис хааных гэх үг”-ийн “гэх”:", ["attribution", "certainty", "the future"], 0, "Module 5: sources.", "5-р бүлэг: сурвалж."),
    Q("q9", "The Clear Script was created for…", "Тод бичгийг юунд зориулж зохиосон бэ?", ["Oirat speech", "Buryat speech", "Chinese"], 0, "Module 6: dialects.", "6-р бүлэг: аялгуу."),
    Q("q10", "“We support it in principle” usually means…", "“Зарчмын хувьд дэмжиж байна”:", ["support with conditions", "full support", "a firm no"], 0, "Module 7: diplomacy.", "7-р бүлэг: дипломат хэл."),
    Q("q11", "Бас ч гэж туслах вэ! is…", "“Бас ч гэж туслах вэ!” нь:", ["ironic", "a sincere thank-you", "a question"], 0, "Module 8: irony.", "8-р бүлэг: ёг."),
    Q("q12", "артист in Mongolian means…", "Монгол хэлэнд “артист”:", ["performer, actor", "painter", "craftsman"], 0, "Module 9: false friends.", "9-р бүлэг: хуурамч нөхөр үг."),
  ],
);

const module10 = mod(
  10,
  "c2-review-and-assessment",
  ["C2 review and assessment", "C2 давтлага, шалгалт"],
  ["Review of nuance, idioms, culture and history, a capstone speech and the final assessment.", "Утгын нарийн ялгаа, хэлц, соёл, түүхийн давтлага, төгсгөлийн илтгэл, эцсийн шалгалт."],
  [reviewNuance, reviewIdioms, reviewKnowledge, capstone, finalAssessment],
);

export const mongolianC2Part2: Module[] = [module6, module7, module8, module9, module10];
