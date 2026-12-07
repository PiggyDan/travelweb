import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — B2 (Upper intermediate), modules 6–10.
 *
 * DRAFT CONTENT, NOT PUBLISHED: part of the in-development B2 course. Must be checked by a qualified
 * Mongolian teacher before publication.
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

/* ───────────── Module 6: News and politics ───────────── */

const m6l1 = L(
  "b2x-news-language",
  "The language of the news",
  "Мэдээний хэл, гарчиг",
  "Read headlines and news sentences: tenses, nouns and set phrases.",
  "Гарчиг, мэдээний өгүүлбэрийг ойлгох: цаг, нэр үг, тогтсон хэллэг.",
  19,
  [
    T(
      "How news Mongolian sounds",
      "Мэдээний хэлний онцлог",
      "News Mongolian is compact and formal. For something that has just happened it likes the past in -лаа/-лээ/-лоо/-лөө (баталлаа, нээлээ), and in written reports the narrative -в (see module 2). For plans it uses the plain future -на/-нэ: Ерөнхий сайд маргааш айлчлал хийнэ. Headlines often drop the verb or use a short noun phrase: Шинэ хууль батлагдлаа. (New law approved.) Төсвийн тухай мэдэгдэл. (Statement about the budget.)\n\nThe word тухай (about) follows a genitive noun: сонгуулийн тухай (about the election). Formal adjectives such as албан ёсны (official) and шинэчилсэн (revised) are very frequent.",
      "Мэдээний хэл нь товч, албан ёсны байдаг. Дөнгөж болсон явдлыг -лаа/-лээ/-лоо/-лөө хэлбэрээр (баталлаа, нээлээ), бичгийн мэдээнд -в хэлбэрээр (2-р бүлэг) өгүүлнэ. Төлөвлөгөөг энгийн -на/-нэ хэлбэрээр: Ерөнхий сайд маргааш айлчлал хийнэ. Гарчигт үйл үг ихэвчлэн орхигдож, нэр үгийн бүлэг ордог: Шинэ хууль батлагдлаа. Төсвийн тухай мэдэгдэл.\n\n“Тухай” үг харьяалахын тийн ялгалтай нэрийн дараа орно: сонгуулийн тухай. Албан ёсны, шинэчилсэн зэрэг үг мэдээнд их тохиолдоно.",
    ),
    T(
      "According to…: -сан + -аар",
      "“…-ын мэдээлснээр”",
      "To give a source, news uses a past participle plus the instrumental -аар: сайдын мэдэгдсэнээр (according to what the minister announced), цагдаагийн мэдээлснээр (according to the police). The participle is nominal (module 1), so it takes the case ending: мэдээлсэн → мэдээлснээр.\n\nCompare with a plain sentence: Сайд шийдвэр удахгүй гарна гэж мэдэгдэв. versus Сайдын мэдэгдсэнээр шийдвэр удахгүй гарна.",
      "Эх сурвалжийг заахдаа -сан үйлт нэр + -аар (тусгал-хэрэгслийн тийн ялгал) хэрэглэнэ: сайдын мэдэгдсэнээр, цагдаагийн мэдээлснээр. Үйлт нэр нь нэр үгийн адил тийн ялгалын нөхцөл авдаг: мэдээлсэн → мэдээлснээр.\n\nХарьцуул: Сайд шийдвэр удахгүй гарна гэж мэдэгдэв. — Сайдын мэдэгдсэнээр шийдвэр удахгүй гарна.",
    ),
    N("Tip: read the headline first, then look for the verb ending to decide whether an event is finished (-лаа), planned (-на) or only claimed (гэж мэдэгдэв).", "Зөвлөгөө: гарчгийг эхлээд уншаад, үйлийн нөхцөлөөр (-лаа дууссан, -на төлөвлөсөн, гэж мэдэгдэв дамжуулсан) нь ялгаарай."),
  ],
  [
    v("засгийн газар", "zasgiin gazar", "government"),
    v("хууль", "khuuli", "law"),
    v("шийдвэр", "shiidver", "decision"),
    v("мэдэгдэл", "medegdel", "statement"),
    v("албан ёсны", "alban yosny", "official"),
    v("айлчлал", "ailchlal", "visit (official)"),
    v("төсөв", "tösöv", "budget"),
    v("сонгууль", "songuuli", "election"),
  ],
  [
    ex("Засгийн газар шинэ төсвийг баталлаа.", "Zasgiin gazar shine tösviig batallaa.", "The government approved the new budget."),
    ex("Ерөнхий сайд маргааш албан ёсны айлчлал хийнэ.", "Yerönkhii sain margaash alban yosny ailchlal khiine.", "The prime minister will make an official visit tomorrow."),
    ex("Сайдын мэдэгдсэнээр шийдвэр удахгүй гарна.", "Saidyn medegdsneer shiidver udakhgüi garna.", "According to the minister's statement, a decision will come soon."),
    ex("Сонгуулийн тухай мэдэгдэл өнөөдөр гарлаа.", "Songuuliin tukhai medegdel önöödör garlaa.", "A statement about the election was issued today."),
  ],
  [
    Q("q1", "Which ending usually reports something that has just happened?", "Дөнгөж болсон явдлыг аль нөхцөл илэрхийлэх вэ?", ["-даг", "-лаа", "-аасай"], 1, "-лаа: баталлаа, нээлээ.", "-лаа: баталлаа, нээлээ."),
    Q("q2", "“According to the police”:", "“Цагдаагийн мэдээлснээр” гэдэг нь:", ["According to the police", "Because of the police", "Without the police"], 0),
    Q("q3", "Тухай follows a noun in the…", "“Тухай” аль тийн ялгалтай нэрийн дараа орох вэ?", ["nominative", "ablative", "genitive"], 2),
    Q("q4", "Choose the correct headline for “The law has been approved”.", "“Хууль батлагдлаа” ямар утгатай вэ?", ["The law was cancelled", "The law has been approved", "The law will be written"], 1),
  ],
);

const m6l2 = L(
  "b2x-passive-causative-news",
  "Passive and causative in the news",
  "Үйлийн нэрийн хэв: -гдсан, -уулсан",
  "Understand who does what in news sentences with passive and causative verbs.",
  "Мэдээн дэх үйлдэх, үйлдүүлэх хэвийг ялгах.",
  22,
  [
    T(
      "Passive: -гд-",
      "Үйлдэгдэх хэв: -гд-",
      "News prefers the passive because the actor is often unimportant or unknown. The common marker is -гд- with vowel harmony: батлах (to approve) → батлагдах (to be approved), нээх → нээгдэх, хаах → хаагдах, хэвлэх → хэвлэгдэх, зарлах → зарлагдах. Add the usual tense endings: батлагдсан, нээгдлээ, зарлагдана.\n\nWhen the actor is named it takes the instrumental -аар: Төсөв парламентаар батлагдсан. (The budget was approved by parliament.) Compare the active: Парламент төсвийг баталсан.",
      "Мэдээнд үйлдэгчийг заагаагүй эсвэл чухал биш үед үйлдэгдэх хэвийг хэрэглэнэ. Ихэвчлэн -гд- (эгшиг зохицоно): батлах → батлагдах, нээх → нээгдэх, хаах → хаагдах, хэвлэх → хэвлэгдэх, зарлах → зарлагдах. Цагийн нөхцөл нэмнэ: батлагдсан, нээгдлээ, зарлагдана.\n\nҮйлдэгчийг нэрлэвэл -аар нөхцөл авна: Төсөв парламентаар батлагдсан. Идэвхтэй хэлбэр: Парламент төсвийг баталсан.",
    ),
    T(
      "Causative: -уул-/-үүл-",
      "Үйлдүүлэх хэв: -уул-/-үүл-",
      "The causative makes something happen or makes someone do it: нэмэгдэх (to increase, itself) → нэмэгдүүлэх (to raise something); огцрох (to resign) → огцруулах (to dismiss); танилцах (to get acquainted) → танилцуулах (to present). Forms: -уул-/-үүл- (and -лга-, -аа-). Participles: нэмэгдүүлсэн, огцруулсан, танилцуулсан.\n\nThe pair shows the contrast: Татвар нэмэгдсэн. (Tax rose.) — Засгийн газар татварыг нэмэгдүүлсэн. (The government raised tax.) Note the accusative -ыг/-ийг on the object of the causative.",
      "Үйлдүүлэх хэв нь ямар нэг зүйлийг болгох, хэн нэгэнд хийлгэх утгатай: нэмэгдэх → нэмэгдүүлэх, огцрох → огцруулах, танилцах → танилцуулах. Нөхцөл: -уул-/-үүл- (мөн -лга-, -аа-). Үйлт нэр: нэмэгдүүлсэн, огцруулсан, танилцуулсан.\n\nХарьцуул: Татвар нэмэгдсэн. — Засгийн газар татварыг нэмэгдүүлсэн. Үйлдүүлэх хэвийн тусагдахуун нь -ыг/-ийг тийн ялгалтай болдгийг анхаараарай.",
    ),
  ],
  [
    v("батлагдах", "batlagdakh", "to be approved"),
    v("нээгдэх", "neegdekh", "to be opened"),
    v("хэвлэгдэх", "khevlegdekh", "to be published (printed)"),
    v("зарлагдах", "zarlagdakh", "to be announced"),
    v("нэмэгдүүлэх", "nemegdüülekh", "to increase (something)"),
    v("огцруулах", "ogtsruulakh", "to dismiss"),
    v("танилцуулах", "taniltsuulakh", "to present, to introduce"),
    v("татвар", "tatvar", "tax"),
  ],
  [
    ex("Төсөв парламентаар батлагдсан.", "Tösöv parlamentaar batlagdsan.", "The budget was approved by parliament."),
    ex("Шинэ сургууль нээгдлээ.", "Shine surguuli neegdlee.", "A new school has been opened."),
    ex("Албан тушаалтныг огцруулсан.", "Alban tushaaltnyg ogtsruulsan.", "The official was dismissed."),
    ex("Засгийн газар татварыг нэмэгдүүлсэн.", "Zasgiin gazar tatvaryg nemegdüülsen.", "The government raised the tax."),
  ],
  [
    Q("q1", "Passive of хаах (to close):", "“Хаах”-ын үйлдэгдэх хэв:", ["хаагдах", "хаалгах", "хаацах"], 0),
    Q("q2", "“Parliament approved the budget” — which sentence?", "“Парламент төсвийг баталсан” аль нь вэ?", ["Төсөв батлагдсан.", "Парламент төсвийг баталсан.", "Парламентаар батлагдсан төсөв."], 1),
    Q("q3", "Causative of огцрох:", "“Огцрох”-ын үйлдүүлэх хэв:", ["огцрогдох", "огцроох", "огцруулах"], 2),
    Q("q4", "The actor in a passive sentence takes:", "Үйлдэгдэх хэвд үйлдэгчийг ямар нөхцөлөөр заах вэ?", ["-аар", "-д", "-тай"], 0),
  ],
);

const m6l3 = L(
  "b2x-reported-speech-news",
  "Reported speech in the news",
  "Дамжуулсан яриа: гэж мэдээлэв, гэв",
  "Report statements with гэж мэдээлэв, гэж мэдэгдэв, гэж хэллээ and гэв.",
  "“Гэж мэдээлэв, гэж мэдэгдэв, гэв” зэргээр хэлсэн үгийг дамжуулах.",
  20,
  [
    T(
      "The pattern: clause + гэж + verb of saying",
      "Бүтэц: өгүүлбэр + гэж + хэлэх үйл",
      "News attributes information with гэж plus a reporting verb: гэж мэдээлэв (reported), гэж мэдэгдэв (announced), гэж тайлбарлав (explained), гэж хэллээ (said), гэж үзэж байна (consider). The short гэв is the narrative past of гэх (to say) and is common in written reports: Сайд “Бид шийдвэрээ гаргана” гэв.\n\nThe verb inside the quote keeps its own tense: Цас орно гэж мэдээлэв. (It was reported that snow will fall.) Үер болсон гэж мэдээлэв. (It was reported that a flood occurred.)",
      "Мэдээнд мэдээллийн эх сурвалжийг “гэж” + дамжуулах үйлээр заана: гэж мэдээлэв, гэж мэдэгдэв, гэж тайлбарлав, гэж хэллээ, гэж үзэж байна. “Гэв” нь “гэх”-ийн -в хэлбэр бөгөөд бичгийн мэдээнд их хэрэглэгдэнэ: Сайд “Бид шийдвэрээ гаргана” гэв.\n\nЭшлэл доторх үйл өөрийн цагаа хадгална: Цас орно гэж мэдээлэв. Үер болсон гэж мэдээлэв.",
    ),
    T(
      "Direct quote or indirect?",
      "Шууд ба шууд бус эшлэл",
      "Direct quotes use quotation marks and the speaker's pronoun: Сайд “Би өнөөдөр огцорлоо” гэж мэдэгдэв. Indirect reports change the point of view and drop the marks: Сайд өнөөдөр огцорсон гэж мэдэгдэв. In news the passive often joins in: Хурал болно гэж зарлагдсан. (It was announced that a meeting will take place.)\n\nUse хэмээн as a literary alternative to гэж in writing (see module 8).",
      "Шууд эшлэл хашилттай, ярьсан хүний төлөөний үгтэй байна: Сайд “Би өнөөдөр огцорлоо” гэж мэдэгдэв. Шууд бус хэлбэрт өнцөг өөрчлөгдөж, хашилт алга болно: Сайд өнөөдөр огцорсон гэж мэдэгдэв. Мэдээнд үйлдэгдэх хэв ч орно: Хурал болно гэж зарлагдсан.\n\nБичгийн хэлэнд “гэж”-ийн оронд “хэмээн” гэж хэрэглэж болно (8-р бүлэг).",
    ),
  ],
  [
    v("мэдээлэх", "medeelekh", "to report, to inform"),
    v("мэдэгдэх", "medegdekh", "to announce, to state"),
    v("тайлбарлах", "tailbarlakh", "to explain"),
    v("үзэх", "üzekh", "to consider, to hold (a view)"),
    v("зарлах", "zarlakh", "to announce, to declare"),
    v("мэдээлэл", "medeelel", "information"),
    v("хэмээх", "khemeekh", "to say (literary)"),
    v("тогтоох", "togtookh", "to establish, to determine"),
  ],
  [
    ex("Сайд “Бид шийдвэрээ гаргана” гэв.", "Sain “Bid shiidveree gargana” gev.", "The minister said, “We will make our decision.”"),
    ex("Үер болсон гэж мэдээлэв.", "Üer bolson gej medeelev.", "It was reported that a flood had occurred."),
    ex("Хурал ирэх сард болно гэж зарлагдсан.", "Khural irekh sard bolno gej zarlagdsan.", "It was announced that the meeting will take place next month."),
    ex("Мэргэжилтнүүд нөхцөл байдал сайжирна гэж үзэж байна.", "Mergejiltnüüd nökhtsöl baidal saijirna gej üzej baina.", "Experts believe the situation will improve."),
  ],
  [
    Q("q1", "The narrative past of гэх is:", "“Гэх”-ийн -в хэлбэр:", ["гэдэг", "гэв", "гэнэ"], 1),
    Q("q2", "“It was reported that it will snow.”", "“Цас орно гэж мэдээлэв” нь:", ["It was reported that it will snow.", "It was reported that it snowed.", "It snowed and was reported."], 0),
    Q("q3", "Which verb means “to explain” in a report?", "“Тайлбарлах” нь:", ["to cancel", "to explain", "to print"], 1),
    Q("q4", "In an indirect report the quotation marks…", "Шууд бус эшлэлд хашилт…", ["stay", "are replaced by гэв", "disappear"], 2),
  ],
);

const m6l4 = L(
  "b2x-politics-vocabulary",
  "Politics and elections",
  "Улс төр, сонгуулийн үг хэллэг",
  "Talk and read about parliament, parties, elections and voting.",
  "Парламент, нам, сонгууль, санал хураалтын үг хэллэг.",
  20,
  [
    T(
      "Institutions",
      "Төрийн байгууллага",
      "Mongolia has a President (Ерөнхийлөгч), a Prime Minister (Ерөнхий сайд), a government (засгийн газар) and a one-chamber parliament, the State Great Khural (Улсын Их Хурал). Its members are гишүүн (members, MPs). Laws are discussed (хэлэлцэх), amended (нэмэлт, өөрчлөлт оруулах) and approved (батлах) at a session (чуулган, хуралдаан).\n\nLocal government has аймаг (province), сум (district) and хороо (sub-district) levels, each with a governor (засаг дарга).",
      "Монгол Улсад Ерөнхийлөгч, Ерөнхий сайд, засгийн газар, нэг танхимтай парламент — Улсын Их Хурал бий. Гишүүд нь хууль хэлэлцэж, нэмэлт өөрчлөлт оруулж, чуулган, хуралдаанаар батална.\n\nОрон нутагт аймаг, сум, хороо гэсэн шатлал бөгөөд тус бүрд засаг дарга байдаг.",
    ),
    T(
      "Elections and voting",
      "Сонгууль, санал хураалт",
      "A party is нам, a candidate is нэр дэвшигч, a voter is сонгогч. Verbs: нэр дэвших (to stand as a candidate), санал өгөх (to vote), санал хураах (to hold a vote), сонгох / сонгогдох (to elect / be elected), ялах (to win), ялагдах (to lose). A coalition is эвсэл, a campaign is сонгуулийн сурталчилгаа, a turnout is оролцоо.\n\nTypical sentences: Тэр дахин сонгогдлоо. (He was re-elected.) Нам сонгуульд ялсан. Санал хураалтад гишүүдийн дийлэнх нь оролцов.",
      "Нам, нэр дэвшигч, сонгогч. Үйл: нэр дэвших, санал өгөх, санал хураах, сонгох, сонгогдох, ялах, ялагдах. Эвсэл, сонгуулийн сурталчилгаа, оролцоо.\n\nЖишээ: Тэр дахин сонгогдлоо. Нам сонгуульд ялсан. Санал хураалтад гишүүдийн дийлэнх нь оролцов.",
    ),
  ],
  [
    v("нам", "nam", "political party"),
    v("нэр дэвшигч", "ner devshigch", "candidate"),
    v("сонгогч", "songogch", "voter"),
    v("санал өгөх", "sanal ögökh", "to vote"),
    v("гишүүн", "gishüün", "member (of parliament)"),
    v("эвсэл", "evsel", "coalition"),
    v("ялах", "yalakh", "to win"),
    v("хэлэлцэх", "kheleltsekh", "to discuss (formally)"),
    v("чуулган", "chuulgan", "session, assembly"),
  ],
  [
    ex("Тэр дахин сонгогдлоо.", "Ter dakhin songogdloo.", "He was re-elected."),
    ex("Нам сонгуульд ялсан.", "Nam songuuld yalsan.", "The party won the election."),
    ex("Гишүүд хуулийн төслийг хэлэлцэв.", "Gishüüd khuuliin tösliig kheleltsev.", "The members discussed the draft law."),
    ex("Сонгогчид санал өгөхөөр цуглав.", "Songogchid sanal ögökhöör tsuglav.", "The voters gathered to vote."),
  ],
  [
    Q("q1", "Mongolia's parliament is called:", "Монголын парламент:", ["Засгийн газар", "Улсын Их Хурал", "Хороо"], 1),
    Q("q2", "“Candidate” is:", "“Candidate”:", ["сонгогч", "эвсэл", "нэр дэвшигч"], 2),
    Q("q3", "To vote:", "Санал өгөх нь:", ["to vote", "to win", "to dismiss"], 0),
    Q("q4", "“Тэр дахин сонгогдлоо” means:", "“Тэр дахин сонгогдлоо”:", ["He lost the vote", "He resigned", "He was re-elected"], 2),
  ],
);

const m6l5 = L(
  "b2x-news-reading",
  "Reading a news report",
  "Уншлага: мэдээ уншиж ойлгох",
  "Read a short news item and pick out the passive, causative and reported speech.",
  "Богино мэдээг уншиж, үйлдэгдэх, үйлдүүлэх хэв, дамжуулсан яриаг олох.",
  22,
  [
    T(
      "Text: A new school opens",
      "Мэдээ: Шинэ сургууль нээгдлээ",
      "Улаанбаатар хотод өнөөдөр шинэ сургууль нээгдэж, 600 хүүхэд суралцах боломжтой боллоо. Нийслэлийн Засаг дарга нээлтийн үеэр “Ирэх жил дахин гурван сургууль барьж байгуулна” гэж мэдэгдэв. Сургуулийг найман сарын дотор барьж дуусгасан гэж мэдээлж байна. Харин оршин суугчид зам, гэрэлтүүлгийг сайжруулахыг хүсэж байгаагаа илэрхийллээ.\n\n(In English: A new school opened in Ulaanbaatar today, so 600 children can now study there. At the opening the Governor of the Capital announced, “Next year we will build three more schools.” It is reported that the school was finished within eight months. The residents, however, said they want the road and the street lighting improved.)",
      "Улаанбаатар хотод өнөөдөр шинэ сургууль нээгдэж, 600 хүүхэд суралцах боломжтой боллоо. Нийслэлийн Засаг дарга нээлтийн үеэр “Ирэх жил дахин гурван сургууль барьж байгуулна” гэж мэдэгдэв. Сургуулийг найман сарын дотор барьж дуусгасан гэж мэдээлж байна. Харин оршин суугчид зам, гэрэлтүүлгийг сайжруулахыг хүсэж байгаагаа илэрхийллээ.",
    ),
    T(
      "What to notice",
      "Анхаарах зүйл",
      "1) нээгдэж (passive, from нээх) and боллоо (-лаа, finished event). 2) мэдэгдэв (-в narrative past) with the quote closed by гэж. 3) гэж мэдээлж байна: reporting in the present continuous, “it is being reported”. 4) хүсэж байгаагаа: a participle with the reflexive possessive -аа and accusative, “that they want it”. 5) Харин marks the contrast with the previous sentence (see module 9).\n\nTry to retell the story in two sentences in your own words using гэж мэдээлэв.",
      "1) нээгдэж (нээх-ийн үйлдэгдэх хэв), боллоо (-лаа, дууссан үйл). 2) мэдэгдэв (-в) ба эшлэлийг хаасан “гэж”. 3) гэж мэдээлж байна: “мэдээлж байна” — одоо үргэлжилж буй дамжуулалт. 4) хүсэж байгаагаа: үйлт нэр + өөриймшлийн -аа + -ыг. 5) Харин өмнөх өгүүлбэртэй харшилж байгааг заана (9-р бүлэг).\n\n“Гэж мэдээлэв”-ээр мэдээг хоёр өгүүлбэрээр өөрийн үгээр дахин ярьж үзээрэй.",
    ),
  ],
  [
    v("нээлт", "neelt", "opening (event)"),
    v("нийслэл", "niislel", "capital city"),
    v("барьж байгуулах", "barij baiguulakh", "to build, to construct"),
    v("оршин суугч", "orshin suugch", "resident"),
    v("гэрэлтүүлэг", "gereltüüleg", "lighting"),
    v("сайжруулах", "saijruulakh", "to improve (something)"),
    v("илэрхийлэх", "ilerkhiilekh", "to express"),
    v("боломж", "bolomj", "opportunity, possibility"),
  ],
  [
    ex("Шинэ сургууль нээгдлээ.", "Shine surguuli neegdlee.", "A new school has opened."),
    ex("Засаг дарга шинэ сургууль барина гэж мэдэгдэв.", "Zasag darga shine surguuli barina gej medegdev.", "The governor announced that new schools will be built."),
    ex("Сургууль найман сарын дотор баригдсан гэж мэдээлж байна.", "Surguuli naiman sariin dotor barigdsan gej medeelj baina.", "It is reported that the school was built within eight months."),
    ex("Оршин суугчид замыг сайжруулахыг хүсэж байна.", "Orshin suugchid zamyg saijruulakhyg khüsej baina.", "The residents want the road improved."),
  ],
  [
    Q("q1", "“Нээгдэж” is a…", "“Нээгдэж” нь…", ["causative", "passive", "future form"], 1),
    Q("q2", "What did the residents want?", "Оршин суугчид юу хүссэн бэ?", ["a bigger school", "improved road and lighting", "a new governor"], 1),
    Q("q3", "Which word signals contrast in the text?", "Эсрэгцүүлэх үг аль нь вэ?", ["Харин", "Өнөөдөр", "Дотор"], 0),
    Q("q4", "How many schools will be built next year?", "Ирэх жил хэдэн сургууль баригдах вэ?", ["600", "eight", "three"], 2),
  ],
);

const module6 = mod(
  6,
  "news-and-politics",
  ["News and politics", "Мэдээ, улс төр"],
  ["News style, passive and causative verbs, reported speech.", "Мэдээний хэл, үйлдэгдэх ба үйлдүүлэх хэв, дамжуулсан яриа."],
  [m6l1, m6l2, m6l3, m6l4, m6l5],
);

/* ───────────── Module 7: Environment and herding ───────────── */

const m7l1 = L(
  "b2x-weather-climate",
  "Weather and climate: -аад байна",
  "Цаг агаар, уур амьсгал: -аад байна",
  "Describe weather and climate change, and use -аад байна for a state that has begun and lasts.",
  "Цаг агаар, уур амьсгалын өөрчлөлтийг ярьж, -аад байна хэлбэрийг хэрэглэх.",
  20,
  [
    T(
      "Weather versus climate",
      "Цаг агаар ба уур амьсгал",
      "Цаг агаар is the weather today; уур амьсгал is the climate over many years. Useful words: дулаарал (warming), хүйтрэл (cold spell), ган (drought), үер (flood), шороон шуурга (dust storm), температур (temperature), хур тунадас (precipitation). Verbs: дулаарах (to warm), хөлдөх (to freeze), хайлах (to melt), хуурайших (to dry out).\n\nMongolia has a sharply continental climate: long cold winters, short warm summers, and strong swings between years. Climate change warms the country faster than the global average.",
      "Цаг агаар нь өнөөдрийн байдал, уур амьсгал нь олон жилийн дундаж байдал. Үгс: дулаарал, хүйтрэл, ган, үер, шороон шуурга, температур, хур тунадас. Үйл: дулаарах, хөлдөх, хайлах, хуурайших.\n\nМонгол орон эрс тэс уур амьсгалтай: урт хүйтэн өвөл, богино дулаан зун, жил жилийн хэлбэлзэл их. Уур амьсгалын өөрчлөлтөөс болж дэлхийн дунджаас хурдан дулаарч байна.",
    ),
    T(
      "-аад байна: a state that has begun and lasts",
      "-аад байна: эхэлж, үргэлжилж буй төлөв",
      "-ж байна shows an action in progress (Цас орж байна: it is snowing). -аад байна (-аад/-ээд/-оод/-өөд + байна) shows that something has happened and its result still holds: Гол хөлдөөд байна. (The river has frozen and is still frozen.) Мөс хайлаад байна. (The ice has melted.) Ган болоод байна. (A drought has set in.)\n\nIt often carries concern or comment on a change over time: Уур амьсгал дулаараад байгаа нь санаа зовоож байна. Past: хөлдөөд байсан (it had been frozen).",
      "-ж байна нь үргэлжилж буй үйлийг заана: Цас орж байна. -аад байна (-аад/-ээд/-оод/-өөд + байна) нь үйл болсон, үр дүн нь одоо ч байгааг заана: Гол хөлдөөд байна. Мөс хайлаад байна. Ган болоод байна.\n\nӨөрчлөлтөд санаа зовох утга ихэвчлэн агуулна: Уур амьсгал дулаараад байгаа нь санаа зовоож байна. Өнгөрсөн цаг: хөлдөөд байсан.",
    ),
  ],
  [
    v("уур амьсгал", "uur amisgal", "climate"),
    v("цаг агаар", "tsag agaar", "weather"),
    v("дулаарал", "dulaaral", "warming"),
    v("ган", "gan", "drought"),
    v("үер", "üer", "flood"),
    v("хөлдөх", "khöldökh", "to freeze"),
    v("хайлах", "khailakh", "to melt"),
    v("өөрчлөлт", "öörchlölt", "change"),
  ],
  [
    ex("Гол хөлдөөд байна.", "Gol khöldööd baina.", "The river has frozen over (and stays frozen)."),
    ex("Мөс хайлаад байна.", "Möös khailaad baina.", "The ice has melted."),
    ex("Энэ зун ган болоод байна.", "Ene zun gan bolood baina.", "A drought has set in this summer."),
    ex("Уур амьсгал дулаараад байгаа нь санаа зовоож байна.", "Uur amisgal dulaaraad baigaa ni sanaa zovooj baina.", "It is worrying that the climate keeps getting warmer."),
  ],
  [
    Q("q1", "Цас орж байна means:", "“Цас орж байна”:", ["It has snowed and is over", "It is snowing", "It will snow"], 1),
    Q("q2", "Which phrase means “the river is (now) frozen”?", "“Гол хөлдсөн байна” гэхэд аль нь ойролцоо вэ?", ["Гол хайлж байна", "Гол хөлдөөд байна", "Гол урсаж эхэлнэ"], 1),
    Q("q3", "“Drought” is:", "“Drought”:", ["үер", "ган", "шуурга"], 1),
    Q("q4", "-аад байна mainly shows:", "-аад байна гол төлөв:", ["a lasting result", "a command", "a wish"], 0),
  ],
);

const m7l2 = L(
  "b2x-zud-and-herding",
  "Zud and herding: -ж эхлэх, -ж дуусах",
  "Зуд, мал аж ахуй: -ж эхлэх, -ж дуусах",
  "Learn herding vocabulary and the verbs of beginning and finishing.",
  "Мал аж ахуйн үг хэллэг, эхлэх, дуусах үйлийн хэлбэр.",
  22,
  [
    T(
      "Herding life and zud",
      "Малчин айл, зуд",
      "Mongolian herders keep the “five animals” (таван хошуу мал): horses (адуу), cattle (үхэр), camels (тэмээ), sheep (хонь) and goats (ямаа). They move between seasonal camps: өвөлжөө (winter camp), хаваржаа (spring camp), зуслан (summer), намаржаа (autumn). Moving camp is нүүдэл.\n\nЗуд (dzud) is a winter disaster that kills livestock. Types: цагаан зуд (white: heavy snow), хар зуд (black: no snow, no water), төмөр зуд (iron: ice crust over the pasture). Herders prepare by gathering hay and fodder (өвс, тэжээл) and repairing shelters.",
      "Малчид таван хошуу малаа маллана: адуу, үхэр, тэмээ, хонь, ямаа. Улирлаар нүүнэ: өвөлжөө, хаваржаа, зуслан, намаржаа. Нүүх явдал нь нүүдэл.\n\nЗуд бол өвлийн гамшиг бөгөөд мал их хорогдоно. Төрөл: цагаан зуд (их цас), хар зуд (цас, ус үгүй), төмөр зуд (бэлчээрийг мөс хучих). Малчид өвс, тэжээл бэлтгэж, хашаа хороогоо засна.",
    ),
    T(
      "-ж эхлэх and -ж дуусах",
      "-ж эхлэх, -ж дуусах",
      "Use the converb -ж (-ч after л, м, н, р, в-type stems) plus эхлэх (to begin) or дуусах (to end): Мал төллөж эхэллээ. (The animals have started giving birth.) Цас орж эхэллээ. Өвөл ойртож байна.\n\nFor finishing, intransitive дуусах is used when things end by themselves: Нүүдэл дууслаа. (The move is over.) When someone completes the work, use transitive дуусгах: Бид өвс бэлтгэж дуусгалаа. (We finished preparing hay.) The object is usually marked: Тэр номоо уншиж дуусгав.",
      "-ж (л, м, н, р, в төгсгөлтэй үгийн дараа -ч) + эхлэх (эхлэх) эсвэл дуусах: Мал төллөж эхэллээ. Цас орж эхэллээ.\n\nӨөрөө дуусах үйлд “дуусах”: Нүүдэл дууслаа. Хэн нэгэн дуусгаж байвал “дуусгах”: Бид өвс бэлтгэж дуусгалаа. Тэр номоо уншиж дуусгав.",
    ),
  ],
  [
    v("мал", "mal", "livestock"),
    v("өвөлжөө", "övöljöö", "winter camp"),
    v("хаваржаа", "khavarjaa", "spring camp"),
    v("нүүдэл", "nüüdel", "move (of camp), migration"),
    v("зуд", "zud", "dzud (winter disaster)"),
    v("төллөх", "töllökh", "to give birth (livestock)"),
    v("өвс", "övs", "hay, grass"),
    v("бэлтгэх", "beltgekh", "to prepare"),
    v("малчин", "malchin", "herder"),
  ],
  [
    ex("Хавар мал төллөж эхэллээ.", "Khavar mal töllöj ekhellee.", "In spring the animals started to give birth."),
    ex("Цас орж эхэллээ.", "Tsas orj ekhellee.", "It has started to snow."),
    ex("Нүүдэл дууслаа.", "Nüüdel duuslaa.", "The move is over."),
    ex("Бид өвс бэлтгэж дуусгалаа.", "Bid övs beltgej duusgalaa.", "We finished preparing the hay."),
  ],
  [
    Q("q1", "Which camp is used in winter?", "Өвөл аль бууц хэрэглэх вэ?", ["зуслан", "өвөлжөө", "хаваржаа"], 1),
    Q("q2", "“We finished preparing hay”:", "“Бид өвс бэлтгэж дуусгалаа”-ны утга:", ["We began preparing hay", "We finished preparing hay", "The hay ran out"], 1),
    Q("q3", "Iron zud (төмөр зуд) means…", "“Төмөр зуд” гэдэг нь…", ["no snow", "heavy snow", "ice crust over the pasture"], 2),
    Q("q4", "“Цас орж эхэллээ” means:", "“Цас орж эхэллээ”:", ["It has started to snow", "It stopped snowing", "It will snow tomorrow"], 0),
  ],
);

const m7l3 = L(
  "b2x-chikh-orkhikh",
  "-чих- and -ж орхих",
  "-чих- ба -ж орхих: гүйцэтгэх, шийдэх",
  "Express a completed or decisive action with -чих- and -ж орхих.",
  "Дуусгаж орхих, мартчихах гэх мэт үйлийн дүүрэн, шийдэмгий утга.",
  19,
  [
    T(
      "-чих-: completely, and by accident",
      "-чих-: бүрэн, санамсаргүй",
      "The auxiliary -чих- attaches directly to the verb stem and adds the sense that the action is done and finished, often casually or unintentionally: идэх → идчихэх (to eat up), мартах → мартчихах (to forget), хийх → хийчихэх. In ordinary speech the endings follow: Хоолоо идчихлээ. (I've eaten it all.) Түлхүүрээ мартчихлаа. (Oh no, I forgot my keys.) Хонь холдчихсон байна. (The sheep have strayed off.)\n\nIt is colloquial; in formal writing use the plain verb. It is also gentle in requests: Нэг хараад өгчих. (Just have a look, would you?)",
      "-чих- туслах үйл нь үгийн язгуурт шууд залгаж, үйл дуусчихсан, ихэвчлэн хөнгөн эсвэл санамсаргүй гэсэн утга нэмнэ: идэх → идчихэх, мартах → мартчихах. Ярианд: Хоолоо идчихлээ. Түлхүүрээ мартчихлаа. Хонь холдчихсон байна.\n\nЯриа хэлний хэлбэр тул албан бичигт энгийн үйлийг хэрэглэнэ. Хүсэлтийг зөөлрүүлнэ: Нэг хараад өгчих.",
    ),
    T(
      "-ж орхих: do it and be done",
      "-ж орхих: дуусгаж орхих",
      "Converb -ж + орхих (literally “to leave”) means to do something decisively, to get it over with: Энэ ажлыг өнөөдөр хийж орхино. (I'll get this job done today.) Захиагаа бичиж орхи. (Just write the letter.) Sometimes it adds the idea of discarding: Хуучин хувцсаа өгч орхив. (I gave away my old clothes.)\n\nCompare: хийчихлээ (it just got done, maybe by accident) and хийж орхилоо (I did it on purpose, to be rid of it).",
      "-ж + орхих нь шийдэмгийлэн хийх, нэг мөр дуусгах утгатай: Энэ ажлыг өнөөдөр хийж орхино. Захиагаа бичиж орхи. Заримдаа “хаях” утга нэмнэ: Хуучин хувцсаа өгч орхив.\n\nХарьцуул: хийчихлээ (санамсаргүй, аяндаа) — хийж орхилоо (санаатай, дуусгах гэж).",
    ),
  ],
  [
    v("мартах", "martakh", "to forget"),
    v("идэх", "idekh", "to eat"),
    v("орхих", "orkhikh", "to leave, to abandon"),
    v("холдох", "kholdokh", "to move away"),
    v("түлхүүр", "tülkhüür", "key"),
    v("захиа", "zakhia", "letter"),
    v("шийдэх", "shiidekh", "to decide, to solve"),
    v("ажил", "ajil", "work, job"),
  ],
  [
    ex("Хоолоо идчихлээ.", "Khooloo idchikhlee.", "I've eaten it all up."),
    ex("Түлхүүрээ мартчихлаа.", "Tülkhüüree martchikhlaa.", "Oh no, I've forgotten my keys."),
    ex("Энэ ажлыг өнөөдөр хийж орхино.", "Ene ajlyg önöödör khiij orkhino.", "I'll get this job done today."),
    ex("Хонь холдчихсон байна.", "Khoni kholdchikhson baina.", "The sheep have wandered off."),
  ],
  [
    Q("q1", "“Түлхүүрээ мартчихлаа” suggests:", "“Түлхүүрээ мартчихлаа” гэдэг нь:", ["a careful plan", "an accidental, finished slip", "a future wish"], 1),
    Q("q2", "To do a job decisively and be rid of it:", "Ажлыг шийдэмгийлэн дуусгах:", ["хийж эхлэх", "хийчих боломжгүй", "хийж орхих"], 2),
    Q("q3", "-чих- attaches to…", "-чих- юунд залгах вэ?", ["the verb stem", "a noun", "a case ending"], 0),
    Q("q4", "Is -чих- suitable for a formal essay?", "-чих- албан эссэд тохирох уу?", ["Yes, always", "No, it is colloquial", "Only in the future"], 1),
  ],
);

const m7l4 = L(
  "b2x-try-and-experience",
  "Trying and doing for others: -ж үзэх, -ж өгөх",
  "Туршиж үзэх, хийж өгөх: -ж үзэх, -ж өгөх",
  "Use -ж үзэх to try or experience, and -ж өгөх to do something for someone.",
  "Туршиж, мэдэрч үзэх, хэн нэгэнд хийж өгөх хэлбэр.",
  20,
  [
    T(
      "-ж үзэх: to try, to experience",
      "-ж үзэх: туршиж үзэх, мэдэрч үзэх",
      "The converb -ж + үзэх (to look, to see) means to try something and see what happens, or to have experienced it: Айргийг амсаж үзээрэй. (Do try the airag.) Би нэг удаа нүүдэлчний гэрт хонож үзсэн. (I once stayed overnight in a nomad's ger.) Past -ж үзсэн makes “have you ever…?” questions: Морь унаж үзсэн үү? (Have you ever ridden a horse?)\n\nPolite invitation: -ж үзээрэй (please try). Negative: хийж үзээгүй (have not tried).",
      "-ж + үзэх нь туршиж үзэх, мэдэрч үзэх утгатай: Айргийг амсаж үзээрэй. Би нэг удаа нүүдэлчний гэрт хонож үзсэн. Өнгөрсөн цаг -ж үзсэн нь “...хийж үзсэн үү?” гэсэн асуулт үүсгэнэ: Морь унаж үзсэн үү?\n\nХүндэтгэсэн урилга: -ж үзээрэй. Үгүйсгэх: хийж үзээгүй.",
    ),
    T(
      "-ж өгөх: for someone's benefit",
      "-ж өгөх: хэн нэгний төлөө",
      "The converb -ж + өгөх (to give) marks an action done for someone else: Надад туслаж өгөөч. (Please help me.) Малчин айл бидэнд хоол хийж өгсөн. (The herder family cooked for us.) Ээж ном уншиж өгдөг. The beneficiary takes the dative (надад, бидэнд). The request form -ж өгөөч is warm; -ж өгнө үү is formal.\n\nAlso -ж өгөх for giving back: буцааж өгөх (to return).",
      "-ж + өгөх нь өөр хүний төлөө хийсэн үйлийг заана: Надад туслаж өгөөч. Малчин айл бидэнд хоол хийж өгсөн. Хүлээн авагч -д тийн ялгалтай (надад, бидэнд). Хүсэлт: -ж өгөөч (дотно), -ж өгнө үү (албан).\n\nМөн буцааж өгөх гэх мэт хэллэг бий.",
    ),
    N("-ж үзэх asks about experience, while the plain past asks about the fact: Морь унасан уу? (Did you ride?) versus Морь унаж үзсэн үү? (Have you ever tried riding?)", "-ж үзсэн нь туршлага асууна: Морь унаж үзсэн үү? Энгийн өнгөрсөн: Морь унасан уу? (унасан эсэх)."),
  ],
  [
    v("гэр", "ger", "ger, yurt"),
    v("айраг", "airag", "fermented mare's milk"),
    v("ааруул", "aaruul", "dried curds"),
    v("амсах", "amsakh", "to taste, to sip"),
    v("туршлага", "turshlaga", "experience"),
    v("нүүдэлчин", "nüüdelchin", "nomad"),
    v("хоногох", "khonogokh", "to spend the night"),
    v("туслах", "tuslakh", "to help"),
  ],
  [
    ex("Айргийг амсаж үзээрэй.", "Airgiig amsaj üzeerei.", "Please try the airag."),
    ex("Би нэг удаа нүүдэлчний гэрт хонож үзсэн.", "Bi neg udaa nüüdelchnii gert khonoj üzsen.", "I once stayed a night in a nomad's ger."),
    ex("Надад туслаж өгөөч.", "Nadad tuslaj ögööch.", "Please help me."),
    ex("Малчин айл бидэнд хоол хийж өгсөн.", "Malchin ail bidend khool khiij ögsön.", "The herder family cooked a meal for us."),
  ],
  [
    Q("q1", "“Морь унаж үзсэн үү?” asks…", "“Морь унаж үзсэн үү?” нь:", ["whether you owned a horse", "whether you have ever tried riding", "whether you will ride"], 1),
    Q("q2", "To do something for someone use:", "Хэн нэгний төлөө хийхэд:", ["-ж орхих", "-ж үзэх", "-ж өгөх"], 2),
    Q("q3", "“Надад туслаж өгөөч” is…", "“Надад туслаж өгөөч”:", ["a request for help", "a refusal", "a past event"], 0),
    Q("q4", "A polite invitation to try something:", "Туршиж үзэхийг урих:", ["амсаж үзсэн", "амсаж орхи", "амсаж үзээрэй"], 2),
  ],
);

const m7l5 = L(
  "b2x-herder-dialogue",
  "Dialogue: after the zud",
  "Харилцан яриа: зудын дараа",
  "Read and understand a conversation between a visitor and a herder.",
  "Зочин, малчин хоёрын ярианыг унших, ойлгох.",
  22,
  [
    T(
      "Dialogue",
      "Харилцан яриа",
      "Эмма: Сайн байна уу? Энэ жилийн өвөл хэр байв?\nМалчин: Сайн байна уу. Өвөл хүнд байлаа. Цас их орж, мал тэжээл олдохгүй болчихлоо.\nЭмма: Таны мал зудад өртөв үү?\nМалчин: Хэдэн хонь, ямаа үхсэн ч ихэнх нь аврагдсан. Бид өвс, тэжээл бэлтгэж дуусгасан байсан.\nЭмма: Одоо яаж байна?\nМалчин: Хавар болж, мал төллөж эхэллээ. Нөхцөл арай сайжирч байна.\nЭмма: Зуднаас хамгаалахын тулд юу хийх хэрэгтэй вэ?\nМалчин: Зуднаас өмнө өвс тэжээл бэлтгэж, өвөлжөөгөө засах нь хамгийн чухал. Хүсвэл нэг удаа манайд хонож үзээрэй.\n\n(Emma asks how the winter was. The herder says it was hard: heavy snow, and fodder became scarce. A few sheep and goats died but most were saved, because the family had finished preparing hay. Now it is spring and the animals have begun to give birth. His advice: prepare hay and fodder early and repair the winter camp. He invites her to stay overnight.)",
      "Эмма: Сайн байна уу? Энэ жилийн өвөл хэр байв?\nМалчин: Сайн байна уу. Өвөл хүнд байлаа. Цас их орж, мал тэжээл олдохгүй болчихлоо.\nЭмма: Таны мал зудад өртөв үү?\nМалчин: Хэдэн хонь, ямаа үхсэн ч ихэнх нь аврагдсан. Бид өвс, тэжээл бэлтгэж дуусгасан байсан.\nЭмма: Одоо яаж байна?\nМалчин: Хавар болж, мал төллөж эхэллээ. Нөхцөл арай сайжирч байна.\nЭмма: Зуднаас хамгаалахын тулд юу хийх хэрэгтэй вэ?\nМалчин: Зуднаас өмнө өвс тэжээл бэлтгэж, өвөлжөөгөө засах нь хамгийн чухал. Хүсвэл нэг удаа манайд хонож үзээрэй.",
    ),
    T(
      "Grammar spotted",
      "Дүрмийн жишээ",
      "олдохгүй болчихлоо (-чих-: became unavailable all of a sudden); аврагдсан (passive: were saved); бэлтгэж дуусгасан байсан (-ж дуусгах + past perfect: had finished); төллөж эхэллээ (-ж эхлэх); сайжирч байна (-ж байна: improving); хонож үзээрэй (-ж үзэх: please try staying).\n\nAlso notice зуднаас хамгаалахын тулд: -хын тулд (in order to), with -аас (ablative) for “from”.",
      "олдохгүй болчихлоо (-чих-); аврагдсан (үйлдэгдэх хэв); бэлтгэж дуусгасан байсан (-ж дуусгах + байсан); төллөж эхэллээ (-ж эхлэх); сайжирч байна (-ж байна); хонож үзээрэй (-ж үзэх).\n\nМөн зуднаас хамгаалахын тулд: -хын тулд (зорилго), -аас (аливаас хамгаалах).",
    ),
  ],
  [
    v("өвөл", "övöl", "winter"),
    v("тэжээл", "tejeel", "fodder, feed"),
    v("аврагдах", "avragdakh", "to be saved"),
    v("өртөх", "ör tökh", "to be affected by, to suffer"),
    v("хамгаалах", "khamgaalakh", "to protect"),
    v("нөхцөл", "nökhtsöl", "conditions"),
    v("арай", "arai", "somewhat, rather"),
    v("чухал", "chukhal", "important"),
  ],
  [
    ex("Өвөл хүнд байлаа.", "Övöl khünd bailaa.", "The winter was hard."),
    ex("Ихэнх нь аврагдсан.", "Ikhench ni avragdsan.", "Most of them were saved."),
    ex("Зуднаас хамгаалахын тулд өвс бэлтгэх хэрэгтэй.", "Zudnaas khamgaalakhyn tuld övs beltgekh kheregtei.", "To protect against zud you need to prepare hay."),
    ex("Нөхцөл арай сайжирч байна.", "Nökhtsöl arai saijirch baina.", "Conditions are improving somewhat."),
  ],
  [
    Q("q1", "What helped most of the livestock survive?", "Малыг аврахад юу тус болсон бэ?", ["moving south", "preparing hay and fodder in time", "selling the animals"], 1),
    Q("q2", "“Төллөж эхэллээ” means:", "“Төллөж эхэллээ”:", ["the animals died", "they have begun to give birth", "they were moved"], 1),
    Q("q3", "Which season is it now?", "Одоо ямар улирал вэ?", ["spring", "autumn", "winter"], 0),
    Q("q4", "The herder's invitation uses:", "Малчны урилга хэрэглэсэн хэлбэр:", ["-ж өгөх", "-ж үзэх", "-ж дуусах"], 1),
  ],
);

const module7 = mod(
  7,
  "environment-and-herding",
  ["Environment and herding", "Байгаль орчин, малчин амьдрал"],
  ["Climate, zud, herding life and aspect verbs.", "Уур амьсгал, зуд, малчин амьдрал, туслах үйлийн хэлбэр."],
  [m7l1, m7l2, m7l3, m7l4, m7l5],
);

/* ───────────── Module 8: Literature and arts ───────────── */

const m8l1 = L(
  "b2x-literature",
  "Mongolian literature",
  "Монгол уран зохиол",
  "Talk about genres, famous works and the oral tradition.",
  "Уран зохиолын төрөл, алдартай бүтээл, аман уламжлал.",
  20,
  [
    T(
      "Written and oral literature",
      "Бичгийн болон аман зохиол",
      "Mongolian literature has two great streams. The oral tradition (аман зохиол) includes legends (домог), tales (үлгэр), epics (туульс), blessings (ерөөл), praise poems (магтаал) and proverbs (зүйр цэцэн үг). The written tradition begins with the Монголын нууц товч(оо) (The Secret History of the Mongols), a 13th-century chronicle of Chinggis Khaan and his family, and continues with chronicles, Buddhist writing and, in the 20th century, modern poetry, short stories and novels.\n\nD. Natsagdorj (Д. Нацагдорж) is regarded as a founder of modern Mongolian literature; his poem “Миний нутаг” (My homeland) is among the best known and still learned by heart in school.",
      "Монгол уран зохиол хоёр урсгалтай. Аман зохиолд домог, үлгэр, туульс, ерөөл, магтаал, зүйр цэцэн үг орно. Бичгийн зохиол нь XIII зууны “Монголын нууц товчоо”-оос эхэлж, шастир, шашны зохиол, XX зуунд орчин үеийн шүлэг, өгүүллэг, романаар үргэлжилсэн.\n\nД. Нацагдорж орчин үеийн монгол уран зохиолын үндэслэгчдийн нэг гэж тооцогддог; түүний “Миний нутаг” шүлгийг сургуульд цээжилдэг.",
    ),
    T(
      "Talking about books",
      "Номын тухай ярих",
      "Useful frames: Энэ зохиол … тухай. (This work is about …) Зохиолч … гэдэг дүрээр … харуулсан. (The author shows … through the character …) Миний дуртай зохиолч бол … (My favourite writer is …) Би энэ номыг нэг дор уншиж дуусгасан. Past participles describe books: Монгол хэлээр бичигдсэн роман (a novel written in Mongolian); англи хэл рүү орчуулагдсан шүлэг (a poem translated into English).",
      "Хэллэг: Энэ зохиол … тухай. Зохиолч … гэдэг дүрээр … харуулсан. Миний дуртай зохиолч бол … Би энэ номыг нэг дор уншиж дуусгасан. Үйлт нэр: Монгол хэлээр бичигдсэн роман; англи хэл рүү орчуулагдсан шүлэг.",
    ),
  ],
  [
    v("уран зохиол", "uran zokhiol", "literature, fiction"),
    v("шүлэг", "shüleg", "poem"),
    v("туульс", "tuuls", "epic"),
    v("үлгэр", "ülger", "tale, fairy tale"),
    v("домог", "domog", "legend, myth"),
    v("зохиолч", "zokhiolch", "writer"),
    v("яруу найрагч", "yaruu nairagch", "poet"),
    v("өгүүллэг", "ögüülleg", "short story"),
    v("орчуулах", "orchuulakh", "to translate"),
  ],
  [
    ex("“Монголын нууц товчоо” бол хамгийн эртний зохиолуудын нэг.", "“Mongolyn nuuts tovchoo” bol khamgiin ertnii zokhioluudyn neg.", "The Secret History of the Mongols is one of the oldest works."),
    ex("Д. Нацагдорж “Миний нутаг” шүлгээрээ алдартай.", "D. Natsagdorj “Minii nutag” shülgeeree aldartai.", "D. Natsagdorj is famous for his poem “My Homeland”."),
    ex("Өвөө бидэнд үлгэр ярьж өгдөг байсан.", "Övöö bidend ülger yarij ögdög baisan.", "Grandfather used to tell us tales."),
    ex("Энэ роман англи хэл рүү орчуулагдсан.", "Ene roman angli khel rüü orchuulagdsan.", "This novel has been translated into English."),
  ],
  [
    Q("q1", "An epic is…", "“Туульс” нь:", ["a short story", "a proverb", "an epic"], 2),
    Q("q2", "The Secret History of the Mongols is from the…", "“Монголын нууц товчоо” аль зууных вэ?", ["13th century", "20th century", "17th century"], 0),
    Q("q3", "“Орчуулагдсан” means…", "“Орчуулагдсан”:", ["was translated", "was printed", "was forgotten"], 0),
    Q("q4", "Who wrote “Миний нутаг”?", "“Миний нутаг”-ийг хэн бичсэн бэ?", ["a modern novelist", "an anonymous chronicler", "D. Natsagdorj"], 2),
  ],
);

const m8l2 = L(
  "b2x-music-long-song",
  "Music and the long song",
  "Хөгжим, уртын дуу",
  "Describe traditional music, the morin khuur and urtyn duu.",
  "Уламжлалт хөгжим, морин хуур, уртын дууны тухай ярих.",
  19,
  [
    T(
      "Urtyn duu: the long song",
      "Уртын дуу",
      "Урт дуу (long song) is a slow, richly ornamented style: each syllable is stretched over many notes with very long breaths, and singers use a wide vocal range and ornaments (чимэглэл). Themes are the homeland, horses, mountains, parents and love. The short song (богино дуу) is quicker and has regular verses. Urtyn duu and the morin khuur (horse-head fiddle) are recognised by UNESCO as intangible cultural heritage.\n\nDescribing it: уянгатай (lyrical), удаан (slow), өргөн дуу хоолой (broad voice), сэтгэлд хүрэм (touching).",
      "Уртын дуу нь удаан, чимэглэл ихтэй: үг бүрийг олон аяс болгон сунган, урт амьсгаагаар дуулдаг. Дуу хоолойн хүрээ өргөн, чимэглэл (хэрүүл, цуурай) их. Сэдэв нь нутаг, морь, уул ус, эцэг эх, хайр. Богино дуу нь хурдан, хэмнэлтэй, бадагтай. Уртын дуу, морин хуурыг ЮНЕСКО биет бус соёлын өвд бүртгэсэн.\n\nТодорхойлох үг: уянгатай, удаан, өргөн дуу хоолой, сэтгэлд хүрэм.",
    ),
    T(
      "Instruments and vocabulary",
      "Хөгжмийн зэмсэг",
      "Морин хуур (horse-head fiddle with two strings), лимбэ (flute), хуучир (four-string zither type), ёочин (dulcimer), тоншуур (a plucked lute). Throat singing is хөөмий. Related roles: дуучин (singer), хөгжимчин (musician), хөгжмийн зохиолч (composer). Verbs: дуулах (to sing), тоглох (to play), хөгжим тоглох, аялах (to sing in a flowing way).\n\nDescribe a concert: Тэр морин хуураар маш сайхан тоглож байна. Уртын дуу нэлээд удаан үргэлжилдэг.",
      "Морин хуур, лимбэ, хуучир, ёочин, тоншуур. Хоолойн дуу — хөөмий. Дуучин, хөгжимчин, хөгжмийн зохиолч. Үйл: дуулах, тоглох, аялах.\n\nКонцертыг тайлбарлах: Тэр морин хуураар маш сайхан тоглож байна. Уртын дуу нэлээд удаан үргэлжилдэг.",
    ),
  ],
  [
    v("уртын дуу", "urtyn duu", "long song"),
    v("богино дуу", "bogino duu", "short song"),
    v("морин хуур", "morin khuur", "horse-head fiddle"),
    v("хөөмий", "khöömii", "throat singing"),
    v("лимбэ", "limbe", "flute"),
    v("аялгуу", "ayalguu", "melody"),
    v("уянгатай", "uyangatai", "lyrical, melodious"),
    v("дуучин", "duuchin", "singer"),
    v("хөгжимчин", "khögjimchin", "musician"),
  ],
  [
    ex("Уртын дуу уянгатай, удаан аялгуутай.", "Urtyn duu uyangatai, udaan ayalguutai.", "The long song is lyrical, with a slow melody."),
    ex("Морин хуурын чимээ сэтгэлд хүрдэг.", "Morin khuuryn chimee setgeld khürdeg.", "The sound of the morin khuur touches the heart."),
    ex("Тэр хөөмий дуулж чаддаг.", "Ter khöömii duulj chaddag.", "He can sing throat singing."),
    ex("Уртын дуу нэлээд удаан үргэлжилдэг.", "Urtyn duu neleed udaan ürgeljildeg.", "The long song lasts quite a long time."),
  ],
  [
    Q("q1", "Which is slow with stretched syllables?", "Аль нь удаан, үгийг сунгадаг вэ?", ["богино дуу", "уртын дуу", "лимбэ"], 1),
    Q("q2", "Хөөмий is…", "“Хөөмий” нь:", ["a flute", "a poem", "throat singing"], 2),
    Q("q3", "“Дуучин” is a…", "“Дуучин”:", ["musician", "singer", "composer"], 1),
    Q("q4", "The morin khuur is a…", "“Морин хуур”:", ["fiddle", "drum", "flute"], 0),
  ],
);

const m8l3 = L(
  "b2x-poetic-forms",
  "Poetic and literary forms",
  "Яруу найргийн хэлбэр, уран зохиолын хэл",
  "Recognise alliteration, parallelism and literary words in verse and prose.",
  "Үсгэн холбоо, зэрэгцүүлэл, бичгийн үгсийг шүлэг, зохиолд таних.",
  21,
  [
    T(
      "How Mongolian poetry is built",
      "Монгол шүлгийн бүтэц",
      "Traditional Mongolian poetry rests on alliteration (head rhyme, эхэн холбоо): the lines in a verse begin with the same sound, not with a rhyme at the end. Parallelism (зэрэгцүүлэл) sets two similar phrases side by side. A poem has lines (мөр) and stanzas (бадаг), and a poet picks images (дүрслэл) from nature.\n\nExample in my own words: Хангайн салхи хацарт минь хүрнэ, / Хайрт нутгийн ая сэтгэлд минь хоноглоно. Both lines start with Х (Хангайн… Хайрт…) and many words repeat the sound.",
      "Монгол уламжлалт шүлэг төгсгөлийн рифм бус эхэн холбоо (мөр бүрийн эхний авиа давтагдах) дээр тогтдог. Зэрэгцүүлэл нь төстэй хоёр хэллэгийг зэрэгцүүлнэ. Шүлэг мөр, бадагтай, зохиолч байгалиас дүрслэл сонгоно.\n\nЖишээ: Хангайн салхи хацарт минь хүрнэ, / Хайрт нутгийн ая сэтгэлд минь хоноглоно. Хоёр мөр хоёулаа Х-аар эхэлж, олон үг ижил авиатай.",
    ),
    T(
      "Literary words and endings",
      "Бичгийн үг, нөхцөл",
      "Poetry and literary prose add colour with affectionate and reflexive forms: Нутаг минь (my homeland, dear), ээж минь, аав минь; the reflexive -аа (-ээ, -оо, -өө): нутгаа санах (to miss one's homeland). Literary replacements: хэмээн (= гэж, “saying”), мэт (= шиг, “like”), хэмээх (“called”), байв (= байлаа, past). Also -сугай and -аарай/-ээрэй for blessings: Сайн яваарай.\n\nIn modern prose you will see participles building long images: салхинд найган дуулах өвс (grass singing as it sways in the wind).",
      "Шүлэг, уран зохиолд энхрийлсэн, өөриймшүүлсэн хэлбэр түгээмэл: нутаг минь, ээж минь; өөриймшлийн -аа: нутгаа санах. Бичгийн үг: хэмээн (= гэж), мэт (= шиг), хэмээх, байв. Ерөөлийн -аарай/-ээрэй: Сайн яваарай.\n\nОрчин үеийн зохиолд үйлт нэрээр урт дүрслэл бүтээнэ: салхинд найган дуулах өвс.",
    ),
  ],
  [
    v("шүлэг", "shüleg", "poem"),
    v("бадаг", "badag", "stanza"),
    v("мөр", "mör", "line (of verse)"),
    v("дүрслэл", "dürslel", "imagery, depiction"),
    v("цуурай", "tsuurai", "echo"),
    v("зэрэгцүүлэл", "zeregtsüülel", "parallelism"),
    v("хэмээн", "khemeen", "saying, as (literary)"),
    v("мэт", "met", "like, as if (literary)"),
  ],
  [
    ex("Хангайн салхи хацарт минь хүрнэ.", "Khangain salkhi khatsart minii khürne.", "The wind of the Khangai touches my cheek."),
    ex("Хайрт нутгийн ая сэтгэлд минь хоноглоно.", "Khairt nutgiin aya setgeld minii khonoglono.", "The melody of the beloved homeland settles in my heart."),
    ex("Энэ шүлэг гурван бадагтай.", "Ene shüleg gurvan badagtai.", "This poem has three stanzas."),
    ex("Тэр нутгаа санан хэмээн шивнэв.", "Ter nutgaa sanan khemeen shivnev.", "He whispered, missing his homeland."),
  ],
  [
    Q("q1", "Traditional Mongolian poetry mainly uses…", "Монгол шүлэгт голлон хэрэглэдэг нь:", ["end rhyme", "head rhyme (alliteration)", "no repetition at all"], 1),
    Q("q2", "A stanza is…", "“Бадаг”:", ["a poet", "a line", "a stanza"], 2),
    Q("q3", "Literary equivalent of шиг:", "“Шиг”-ийн бичгийн хэл дэх хувилбар:", ["мэт", "гэж", "байв"], 0),
    Q("q4", "“Нутаг минь” expresses…", "“Нутаг минь”:", ["anger", "affection", "a command"], 1),
  ],
);

const m8l4 = L(
  "b2x-word-formation",
  "Word formation: -лаг, -тай, -гүй, -лт",
  "Үг бүтээх: -лаг, -тай, -гүй, -лт",
  "Build adjectives and nouns from roots with productive suffixes.",
  "Язгуураас нэр, тэмдэг нэр бүтээх дагавар.",
  21,
  [
    T(
      "-лаг, -тай, -гүй: adjectives from nouns",
      "-лаг, -тай, -гүй: нэрээс тэмдэг нэр",
      "-тай/-тэй/-той/-той adds “having, with”: хүч (strength) → хүчтэй (strong), мөнгө → мөнгөтэй (wealthy), ухаан → ухаантай (clever). -гүй/-гүй is its opposite, “without”: мөнгөгүй (penniless), санаагүй (careless). -лаг/-лэг/-лог/-лөг forms “full of, characterised by”: ухаан → ухаалаг (wise), уянга → уянгалаг (lyrical), өнгө → өнгөлөг (colourful), ач → ачлаг? (avoid) — learn each word separately because some roots change.\n\nThe -тай suffix is also the comitative case (with a person): найзтай хамт (together with a friend). Both come from the same ending.",
      "-тай/-тэй/-той/-той нь “...-тай” гэсэн утга өгнө: хүч → хүчтэй, мөнгө → мөнгөтэй, ухаан → ухаантай. -гүй нь эсрэг утгатай: мөнгөгүй, санаагүй. -лаг/-лэг/-лог/-лөг нь “...ихтэй” гэсэн утга: ухаан → ухаалаг, уянга → уянгалаг, өнгө → өнгөлөг. Зарим үг язгуураа өөрчилдөг тул тус бүрийг тусад нь цээжлээрэй.\n\n-тай нь мөн хамтрах тийн ялгал (хүнтэй): найзтайгаа хамт.",
    ),
    T(
      "-лт: nouns from verbs",
      "-лт: үйлээс нэр",
      "-лт (with a linking vowel after consonant stems) turns a verb into a noun for the act or its result: шалгах → шалгалт (exam, check), нээх → нээлт (opening, discovery), сонгох → сонголт (choice), өөрчлөх → өөрчлөлт (change), хөгжүүлэх → хөгжүүлэлт (development). Other patterns: -л (хөгжих → хөгжил), -лга (уншлага reading event). Choose by dictionary.\n\nThese nouns make formal, news-style sentences: Уур амьсгалын өөрчлөлт малчдад нөлөөлж байна.",
      "-лт (гийгүүлэгчээр төгссөн язгуурт холбох эгшигтэй) нь үйлээс үйлийн нэр, үр дүнгийн нэр үүсгэнэ: шалгах → шалгалт, нээх → нээлт, сонгох → сонголт, өөрчлөх → өөрчлөлт, хөгжүүлэх → хөгжүүлэлт. Бусад хэлбэр: -л (хөгжих → хөгжил), -лга. Толь бичгээс шалгаарай.\n\nЭдгээр нэр мэдээний хэлийг бүрдүүлнэ: Уур амьсгалын өөрчлөлт малчдад нөлөөлж байна.",
    ),
  ],
  [
    v("ухаалаг", "ukhaalag", "clever, wise"),
    v("уянгалаг", "uyangalag", "lyrical, melodious"),
    v("өнгөлөг", "öngölög", "colourful"),
    v("хүчтэй", "khüchtei", "strong"),
    v("мөнгөгүй", "möngögüi", "penniless"),
    v("шалгалт", "shalgalt", "examination"),
    v("сонголт", "songolt", "choice"),
    v("өөрчлөлт", "öörchlölt", "change"),
    v("нээлт", "neelt", "opening, discovery"),
  ],
  [
    ex("Тэр маш ухаалаг оюутан.", "Ter mash ukhaalag oyuutan.", "She is a very clever student."),
    ex("Энэ дуу уянгалаг сонсогдож байна.", "Ene duu uyangalag sonsogdoj baina.", "This song sounds melodious."),
    ex("Шалгалт маргааш болно.", "Shalgalt margaash bolno.", "The exam is tomorrow."),
    ex("Уур амьсгалын өөрчлөлт малчдад нөлөөлж байна.", "Uur amisgalyn öörchlölt malchdad nölöölj baina.", "Climate change is affecting herders."),
  ],
  [
    Q("q1", "“Without money” is…", "“Мөнгөгүй”:", ["мөнгөтэй", "мөнгөгүй", "мөнгөлөг"], 1),
    Q("q2", "The noun from шалгах (to check):", "“Шалгах”-аас үүссэн нэр:", ["шалгалт", "шалгагч", "шалгах"], 0),
    Q("q3", "Хүчтэй means…", "“Хүчтэй”:", ["strong", "weak", "quick"], 0),
    Q("q4", "-лт turns a verb into a noun of…", "-лт дагавар:", ["place", "action or result", "person"], 1),
  ],
);

const m8l5 = L(
  "b2x-literary-reading",
  "Reading a short literary text",
  "Уншлага: богино уран зохиолын хэсэг",
  "Read a short prose passage and explain its literary words and images.",
  "Уран зохиолын богино хэсгийг унших, бичгийн үг, дүрслэлийг тайлбарлах.",
  23,
  [
    T(
      "Text: A spring morning",
      "Хэсэг: Хаврын өглөө",
      "Хаврын эхэн сарын нэгэн өглөө өвгөн гэрийнхээ гадаа гарч, уудам тал руу удаан харав. Үүлгүй тэнгэрт шувууд эгшиглэн, алсын уулс цайвар манан дунд хүлээн зогсож байв. Тэрээр өөрийн мэдэлгүй “Нутаг минь, чи өөрчлөгдөөгүй байна шүү” хэмээн шивнэв. Салхи түүний үгийг сонссон мэт хариу өгөлгүй өнгөрөв.\n\n(In English: One morning early in spring an old man went outside his ger and gazed for a long time at the wide steppe. Birds resounded in the cloudless sky, and distant mountains stood waiting in the pale mist. Without realising it he whispered, “My homeland, you have not changed.” The wind passed by without answering, as if it had heard his words.)",
      "Хаврын эхэн сарын нэгэн өглөө өвгөн гэрийнхээ гадаа гарч, уудам тал руу удаан харав. Үүлгүй тэнгэрт шувууд эгшиглэн, алсын уулс цайвар манан дунд хүлээн зогсож байв. Тэрээр өөрийн мэдэлгүй “Нутаг минь, чи өөрчлөгдөөгүй байна шүү” хэмээн шивнэв. Салхи түүний үгийг сонссон мэт хариу өгөлгүй өнгөрөв.",
    ),
    T(
      "Language notes",
      "Хэлний тайлбар",
      "Literary features: narrative -в (харав, шивнэв, өнгөрөв) and байв instead of the spoken байлаа; хэмээн and мэт instead of гэж and шиг; сонссон мэт “as if it had heard”; the personal address нутаг минь; personification (the wind “does not answer”). Word formation: үүлгүй (-гүй: cloudless), цайвар (pale), эгшиглэн (converb of эгшиглэх, “to resound”). Alliteration is not strict here, but the images (steppe, mist, mountains) follow the tradition of describing the homeland.\n\nTask: rewrite the last sentence in spoken Mongolian, using шиг and the -сан participle.",
      "Бичгийн онцлог: -в хэлбэр (харав, шивнэв, өнгөрөв), байв (ярианд байлаа); хэмээн, мэт (ярианд гэж, шиг); сонссон мэт — сонссон юм шиг; нутаг минь гэсэн хандалт; салхийг хүн мэт дүрслэх. Үг бүтэц: үүлгүй (-гүй), цайвар, эгшиглэн. Эхэн холбоо хатуу сахигдаагүй ч нутгаа дүрсэлдэг уламжлалыг дагасан.\n\nДасгал: сүүлийн өгүүлбэрийг ярианы хэлээр “шиг”, -сан үйлт нэрээр бичиж үзээрэй.",
    ),
  ],
  [
    v("өвгөн", "övgön", "old man"),
    v("уудам", "uudam", "vast, wide"),
    v("үүлгүй", "üülgüi", "cloudless"),
    v("эгшиглэх", "egshiglekh", "to resound"),
    v("манан", "manan", "mist, fog"),
    v("шивнэх", "shivnekh", "to whisper"),
    v("өөрчлөгдөх", "öörchlögdökh", "to change (itself)"),
    v("алс", "als", "far, distance"),
  ],
  [
    ex("Өвгөн уудам тал руу удаан харав.", "Övgön uudam tal rüü udaan kharav.", "The old man gazed at the wide steppe for a long time."),
    ex("Үүлгүй тэнгэрт шувууд эгшиглэв.", "Üülgüi tengert shuuvuud egshiglev.", "In the cloudless sky the birds resounded."),
    ex("Тэрээр “Нутаг минь” хэмээн шивнэв.", "Terer “Nutag minii” khemeen shivnev.", "He whispered, “My homeland.”"),
    ex("Салхи хариу өгөлгүй өнгөрөв.", "Salkhi khariu ögölgüi öngörev.", "The wind passed without answering."),
  ],
  [
    Q("q1", "Where is the old man looking?", "Өвгөн хаашаа харсан бэ?", ["at the river", "at the wide steppe", "at the city"], 1),
    Q("q2", "The literary word for “as if” in the text:", "Бичгийн хэлний “шиг”:", ["мэт", "гэж", "харин"], 0),
    Q("q3", "“Үүлгүй” means…", "“Үүлгүй”:", ["with clouds", "cloudless", "cold"], 1),
    Q("q4", "Who is addressed with “минь”?", "“Минь” хэнд хандаж байна вэ?", ["the wind", "the birds", "his homeland"], 2),
  ],
);

const module8 = mod(
  8,
  "literature-and-arts",
  ["Literature and arts", "Уран зохиол, урлаг"],
  ["Literature, music and the long song, poetic forms and word formation.", "Уран зохиол, хөгжим, уртын дуу, яруу найргийн хэлбэр, үг бүтээх дагавар."],
  [m8l1, m8l2, m8l3, m8l4, m8l5],
);

/* ───────────── Module 9: Debate and opinion ───────────── */

const m9l1 = L(
  "b2x-giving-opinions",
  "Giving and asking for opinions",
  "Санал бодлоо илэрхийлэх",
  "Express your view, give reasons and agree or disagree.",
  "Санал бодлоо хэлэх, үндэслэл гаргах, зөвшөөрөх, эсэргүүцэх.",
  19,
  [
    T(
      "Stating your view",
      "Бодлоо хэлэх",
      "Opening phrases: Миний бодлоор … (In my opinion …), Миний үзэж байгаагаар … (As I see it …), Миний бодож байгаагаар … , Би … гэж үздэг (I hold that …), Надад … санагддаг (It seems to me …), Би … гэдэгт итгэдэг (I believe that …). Always give the reason: … учир нь … (because …), … тул (since …).\n\nAsking: Та юу гэж бодож байна вэ? (What do you think?) Таны үзэж байгаагаар … ямар вэ? Ингэж үзэх нь зөв үү? (Is it right to see it this way?)",
      "Эхлэх хэллэг: Миний бодлоор …, Миний үзэж байгаагаар …, Би … гэж үздэг, Надад … санагддаг, Би … гэдэгт итгэдэг. Үндэслэл: … учир нь …, … тул … .\n\nАсуух: Та юу гэж бодож байна вэ? Таны үзэж байгаагаар … ямар вэ? Ингэж үзэх нь зөв үү?",
    ),
    T(
      "Agreeing and disagreeing",
      "Зөвшөөрөх, эсэргүүцэх",
      "Agreeing: Би чамтай санал нэг байна. (I agree with you.) Зөв ярилаа. (You are right.) Үнэхээр тийм. Disagreeing: Би санал нийлэхгүй байна. (I do not agree.) Би тэгж бодохгүй байна. (I do not think so.) Тийм биш гэж бодож байна.\n\nSupport your view with evidence: Жишээ нь … , Судалгаагаар … , Туршлагаас үзвэл … (Judging from experience…).",
      "Зөвшөөрөх: Би чамтай санал нэг байна. Зөв ярилаа. Үнэхээр тийм. Эсэргүүцэх: Би санал нийлэхгүй байна. Би тэгж бодохгүй байна. Тийм биш гэж бодож байна.\n\nНотлох: Жишээ нь …, Судалгаагаар …, Туршлагаас үзвэл … .",
    ),
  ],
  [
    v("санал", "sanal", "opinion, proposal"),
    v("үзэл бодол", "üzel bodol", "views, outlook"),
    v("үндэслэл", "ündeslel", "grounds, reasoning"),
    v("итгэх", "itgekh", "to believe"),
    v("зөвшөөрөх", "zövshöörökh", "to agree, to permit"),
    v("няцаах", "nitsaakh", "to refute, to reject"),
    v("нотлох", "notlokh", "to prove"),
    v("судалгаа", "sudalgaa", "research, survey"),
  ],
  [
    ex("Миний бодлоор сургуулийн хичээл илүү практик байх ёстой.", "Minii bodloor surguuliin khicheel ilüü praktik baikh yostoi.", "In my opinion school lessons should be more practical."),
    ex("Би чамтай санал нэг байна.", "Bi chamtai sanal neg baina.", "I agree with you."),
    ex("Би тэгж бодохгүй байна, учир нь зардал өндөр.", "Bi tegj bodokhgüi baina, uchir ni zardal öndör.", "I don't think so, because the cost is high."),
    ex("Судалгаагаар залуучууд онлайнаар их суралцдаг.", "Sudalgaagaar zaluuchuud onlainaar ikh surdalstdag.", "According to a survey, young people learn a lot online."),
  ],
  [
    Q("q1", "“In my opinion” is…", "“Миний бодлоор” нь:", ["Миний бодлоор", "Миний гэрт", "Миний хувьд зөв"], 0),
    Q("q2", "To disagree politely:", "Эсэргүүцэх хэллэг:", ["Би чамтай санал нэг байна", "Зөв ярилаа", "Би санал нийлэхгүй байна"], 2),
    Q("q3", "Which word introduces a reason?", "Шалтгаан оруулах үг:", ["учир нь", "жишээ нь", "эцэст нь"], 0),
    Q("q4", "“Надад … санагддаг” means:", "“Надад … санагддаг”:", ["I must", "It seems to me", "I forgot"], 1),
  ],
);

const m9l2 = L(
  "b2x-discourse-connectors",
  "Discourse connectors",
  "Холбох үг: гэхдээ, харин, тиймээс",
  "Link arguments with contrast, cause, restatement and balance words.",
  "Эсрэг, шалтгаан, нэмэлт, тэнцвэр заасан холбоо үгс.",
  21,
  [
    T(
      "Contrast and result",
      "Эсрэг ба үр дүн",
      "Гэхдээ (but, however) opens a new sentence and softens the previous one: Хот боломж ихтэй. Гэхдээ амьдрал үнэтэй. Харин (whereas, on the other hand) contrasts two subjects: Би хотод амьдардаг, харин манай эцэг эх хөдөө амьдардаг. Тиймээс/иймээс (therefore) gives the result: Бороо орсон. Тиймээс бид гэртээ үлдсэн. Учир нь (because) gives the reason after the claim.\n\nOther: хэдий ч, гэвч (although, but, stronger than гэхдээ), түүнчлэн / мөн (also, moreover), үүний зэрэгцээ (at the same time).",
      "Гэхдээ өмнөх санааг зөөлөн эсэргүүцнэ: Хот боломж ихтэй. Гэхдээ амьдрал үнэтэй. Харин хоёр хэсгийг харьцуулна: Би хотод амьдардаг, харин манай эцэг эх хөдөө амьдардаг. Тиймээс/иймээс нь үр дүн: Бороо орсон. Тиймээс бид гэртээ үлдсэн. Учир нь шалтгаан хэлнэ.\n\nБусад: хэдий ч, гэвч, түүнчлэн, мөн, үүний зэрэгцээ.",
    ),
    T(
      "Restating, listing, balancing",
      "Дахин тайлбарлах, жагсаах, тэнцвэржүүлэх",
      "Өөрөөр хэлбэл (in other words) restates: Хөдөө амьдрал удаан. Өөрөөр хэлбэл, ажил хийх боломж цөөн. Жишээ нь (for example). Нэгдүгээрт … хоёрдугаарт … эцэст нь (first … second … finally). Дүгнэж хэлэхэд (to sum up).\n\nFor balance use нэг талаас … нөгөө талаас … (on the one hand … on the other hand …): Нэг талаас хотод ажил олох амар, нөгөө талаас агаарын бохирдол ихтэй.",
      "Өөрөөр хэлбэл дахин тайлбарлана. Жишээ нь … Нэгдүгээрт … хоёрдугаарт … эцэст нь … Дүгнэж хэлэхэд …\n\nТэнцвэр: нэг талаас … нөгөө талаас …: Нэг талаас хотод ажил олох амар, нөгөө талаас агаарын бохирдол ихтэй.",
    ),
  ],
  [
    v("гэхдээ", "gekhdee", "but, however"),
    v("харин", "kharin", "whereas, on the other hand"),
    v("тиймээс", "tiimees", "therefore"),
    v("өөрөөр хэлбэл", "ööröör khelbel", "in other words"),
    v("жишээ нь", "jishee ni", "for example"),
    v("нэг талаас", "neg talaas", "on the one hand"),
    v("нөгөө талаас", "nögöö talaas", "on the other hand"),
    v("дүгнэж хэлэхэд", "dügnej kheleched", "to sum up"),
  ],
  [
    ex("Хот боломж ихтэй. Гэхдээ амьдрал үнэтэй.", "Khot bolomj ikhtei. Gekhdee amidral ünetei.", "The city has many opportunities. However, life is expensive."),
    ex("Би хотод амьдардаг, харин манай эцэг эх хөдөө амьдардаг.", "Bi khotod amidardag, kharin manai etseg ekh khödöö amidardag.", "I live in the city, whereas my parents live in the countryside."),
    ex("Бороо орсон. Тиймээс бид гэртээ үлдсэн.", "Boroo orson. Tiimees bid gertee üldsen.", "It rained. Therefore we stayed at home."),
    ex("Нэг талаас хот боломжтой, нөгөө талаас агаар бохирдолтой.", "Neg talaas khot bolomjtoi, nögöö talaas agaar bokhirdoltoi.", "On the one hand the city offers opportunities, on the other the air is polluted."),
  ],
  [
    Q("q1", "Which word gives a result?", "Үр дүнг заах үг:", ["харин", "тиймээс", "жишээ нь"], 1),
    Q("q2", "“In other words”:", "“In other words”:", ["өөрөөр хэлбэл", "эцэст нь", "гэхдээ"], 0),
    Q("q3", "“On the one hand … on the other hand”:", "“On the one hand … on the other hand”:", ["жишээ нь … мөн", "нэг талаас … нөгөө талаас", "хэдий ч … гэвч"], 1),
    Q("q4", "Which word introduces the reason?", "Шалтгааныг оруулах нь:", ["тиймээс", "харин", "учир нь"], 2),
  ],
);

const m9l3 = L(
  "b2x-modal-particles",
  "Modal particles: шиг, бололтой, байх аа, биз",
  "Модаль бөөмс: шиг, бололтой, байх аа, биз",
  "Show degrees of certainty, guesses and tag questions with particles.",
  "Эргэлзээ, таамаглал, баталгаа илэрхийлэх бөөмс.",
  21,
  [
    T(
      "Appearance and inference",
      "Харагдах байдал, дүгнэлт",
      "-х/-сан шиг байна (it seems like): Бороо орох шиг байна. (It looks like rain.) бололтой (apparently; from болох “to become” + -лтой) attaches to a past or present participle and reports an inference from evidence: Тэр ядарсан бололтой. (He seems tired.) Цас орсон бололтой. (It seems to have snowed.)\n\nюм шиг: Тэр мэдэж байгаа юм шиг харагдаж байна. (He looks as if he knows.) Evidence-based inference is stronger with бололтой than with шиг.",
      "-х/-сан шиг байна: Бороо орох шиг байна. бололтой нь -сан, -на үйлт нэртэй залгаж, нотолгооноос гаргасан дүгнэлт илэрхийлнэ: Тэр ядарсан бололтой. Цас орсон бололтой.\n\nюм шиг: Тэр мэдэж байгаа юм шиг харагдаж байна. Бололтой нь шиг-ээс илүү нотолгоотой.",
    ),
    T(
      "Guesses and tag questions",
      "Таамаг, баталгаажуулах асуулт",
      "байх аа (-х байх аа) gives a gentle guess, “probably, I suppose”: Маргааш бороо орох байх аа. (It will probably rain tomorrow.) Тэр гэртээ байгаа байх аа. байлгүй gives a confident inference: Тэр мэдсэн байлгүй. (He must have known.) биз seeks confirmation, “right?”: Чи ирнэ биз дээ? (You will come, won't you?) Чи мэдэж байгаа биз.\n\nOrder of certainty (low → high): байх аа < бололтой < байлгүй. Use биз to invite agreement.",
      "байх аа -х байх аа хэлбэрээр зөөлөн таамаг заана: Маргааш бороо орох байх аа. Тэр гэртээ байгаа байх аа. байлгүй нь баттай дүгнэлт: Тэр мэдсэн байлгүй. биз нь батлуулахыг хүснэ: Чи ирнэ биз дээ? Чи мэдэж байгаа биз.\n\nИтгэлийн зэрэг (бага → их): байх аа < бололтой < байлгүй. Зөвшөөрөл хүсэхдээ биз ашиглана.",
    ),
  ],
  [
    v("бололтой", "bololtoi", "apparently, it seems"),
    v("байх аа", "baikh aa", "probably, I suppose"),
    v("байлгүй", "bailgüi", "surely, must (have)"),
    v("биз", "biz", "right?, surely"),
    v("юм шиг", "yum shig", "as if, seems like"),
    v("магадгүй", "magadgüi", "maybe, perhaps"),
    v("ядрах", "yadrakh", "to be tired"),
    v("харагдах", "kharagdakh", "to look, to appear"),
  ],
  [
    ex("Тэр ядарсан бололтой.", "Ter yadarsan bololtoi.", "He seems tired."),
    ex("Маргааш бороо орох байх аа.", "Margaash boroo orokh baikh aa.", "It will probably rain tomorrow."),
    ex("Чи ирнэ биз дээ?", "Chi irne biz dee?", "You'll come, won't you?"),
    ex("Тэр мэдсэн байлгүй.", "Ter medsen bailgüi.", "He must have known."),
  ],
  [
    Q("q1", "Which particle is a gentle guess?", "Зөөлөн таамаг:", ["байх аа", "байлгүй", "биз"], 0),
    Q("q2", "“Чи ирнэ биз дээ?” asks for…", "“Чи ирнэ биз дээ?” нь:", ["a command", "confirmation", "a refusal"], 1),
    Q("q3", "Evidence-based inference:", "Нотолгоотой дүгнэлт:", ["Тэр ядарсан бололтой", "Тэр ядрах биз", "Тэр ядрахгүй"], 0),
    Q("q4", "Most confident inference:", "Хамгийн баттай дүгнэлт:", ["байх аа", "байлгүй", "магадгүй"], 1),
  ],
);

const m9l4 = L(
  "b2x-polite-disagreement",
  "Polite disagreement and hedging",
  "Эелдэг зөрчилдөх, зөөлрүүлэх",
  "Soften your claims, concede a point and ask for clarification.",
  "Бодлоо зөөлрүүлэх, хэсэгчлэн зөвшөөрөх, тодруулж асуух.",
  19,
  [
    T(
      "Softening and conceding",
      "Зөөлрүүлэх, хэсэгчлэн зөвшөөрөх",
      "Mongolian speakers avoid blunt contradiction. Useful frames: Зарим талаараа зөв, гэхдээ … (Partly right, but …) Тийм ч гэсэн … (Even so …) Үнэн шүү, гэвч … (True, but …) Магадгүй, гэхдээ би арай өөрөөр бодож байна. (Perhaps, but I think a little differently.) Би үүнтэй санал нэг байна, харин … (I agree with this, but …).\n\nHedging words: арай (somewhat), нэлээд (fairly), ер нь (generally), магадгүй (maybe), ихэнхдээ (mostly).",
      "Монголчууд шууд эсэргүүцдэггүй. Хэллэг: Зарим талаараа зөв, гэхдээ …; Тийм ч гэсэн …; Үнэн шүү, гэвч …; Магадгүй, гэхдээ би арай өөрөөр бодож байна; Би үүнтэй санал нэг байна, харин …\n\nЗөөлрүүлэх үг: арай, нэлээд, ер нь, магадгүй, ихэнхдээ.",
    ),
    T(
      "Clarifying",
      "Тодруулж асуух",
      "Ask: Та юу гэж хэлэх гэсэн юм бэ? (What do you mean?) Дахин тайлбарлаж өгнө үү. (Please explain again.) Яг юуг хэлж байна вэ? Summarise to check: Өөрөөр хэлбэл, та … гэсэн үг үү? (In other words, do you mean …?)\n\nClose a discussion politely: Санал бодлоо хуваалцсанд баярлалаа. (Thank you for sharing your views.) Бид энэ асуудлаар дахин ярилцъя. (Let's talk about this again.)",
      "Асуух: Та юу гэж хэлэх гэсэн юм бэ? Дахин тайлбарлаж өгнө үү. Яг юуг хэлж байна вэ? Дүгнэж шалгах: Өөрөөр хэлбэл, та … гэсэн үг үү?\n\nДуусгах: Санал бодлоо хуваалцсанд баярлалаа. Бид энэ асуудлаар дахин ярилцъя.",
    ),
  ],
  [
    v("зарим талаараа", "zarim talaaraa", "in some respects"),
    v("тийм ч гэсэн", "tiim ch gesen", "even so"),
    v("магадгүй", "magadgüi", "perhaps"),
    v("арай", "arai", "somewhat, rather"),
    v("тайлбарлах", "tailbarlakh", "to explain"),
    v("хуваалцах", "khuvaaltsakh", "to share"),
    v("асуудал", "asuudal", "issue, problem"),
    v("ярилцах", "yariltsakh", "to discuss, to converse"),
  ],
  [
    ex("Зарим талаараа зөв, гэхдээ би арай өөрөөр бодож байна.", "Zarim talaaraa zöv, gekhdee bi arai öörööр bodoj baina.", "Partly right, but I think a little differently."),
    ex("Үнэн шүү, гэвч цаг хугацаа хэрэгтэй.", "Ünen shüü, gevch tsag khugatsaa kheregtei.", "True, but it takes time."),
    ex("Та юу гэж хэлэх гэсэн юм бэ?", "Ta yuu gej kheleh gesen yum be?", "What do you mean?"),
    ex("Санал бодлоо хуваалцсанд баярлалаа.", "Sanal bodloo khuvaaltsasand baiarlalaa.", "Thank you for sharing your views."),
  ],
  [
    Q("q1", "Which phrase concedes a point politely?", "Зөөлөн зөвшөөрөх:", ["Үнэн шүү, гэвч …", "Чи худлаа ярьж байна", "Би сонсохгүй"], 0),
    Q("q2", "To ask someone to explain again:", "Дахин тайлбарлуулах:", ["Дахин тайлбарлаж өгнө үү", "Тайлбарлах хэрэггүй", "Би тайлбарласан"], 0),
    Q("q3", "“Өөрөөр хэлбэл, та …” is used to…", "“Өөрөөр хэлбэл, та …”:", ["end the talk", "check your understanding", "refuse"], 1),
    Q("q4", "Hedging word meaning “somewhat”:", "“Somewhat” гэсэн зөөлрүүлэх үг:", ["арай", "хэзээ", "заавал"], 0),
  ],
);

const m9l5 = L(
  "b2x-debate-dialogue",
  "Dialogue: city or countryside?",
  "Харилцан яриа: хот уу, хөдөө юу?",
  "Read a debate that uses opinions, connectors and modal particles.",
  "Санал бодол, холбоо үг, модаль бөөмстэй мэтгэлцээнийг унших.",
  23,
  [
    T(
      "Dialogue",
      "Харилцан яриа",
      "Ану: Миний бодлоор залуучууд хотод амьдрах нь дээр. Учир нь ажил, боловсролын боломж илүү их.\nДорж: Зарим талаараа зөв. Гэхдээ хотод агаар бохир, амьдрал үнэтэй шүү дээ.\nАну: Тийм ээ, гэхдээ цалин нь өндөр байдаг биз дээ?\nДорж: Цалин өндөр ч гэсэн зардал бас өндөр. Нэг талаас хот боломж ихтэй, нөгөө талаас хөдөө тайван амгалан.\nАну: Өөрөөр хэлбэл, чи хөдөө амьдрахыг илүүд үздэг юм байна.\nДорж: Тэгж хэлж болох байх аа. Харин чи хөдөө амьдарч үзсэн үү?\nАну: Үгүй, амьдарч үзээгүй. Нэг удаа очиж үзмээр байна.\nДорж: Тэгвэл зуныг манай нутагт өнгөрүүлээрэй. Тэгээд өөрөө дүгнээрэй.\n\n(Anu argues that young people should live in the city because of jobs and education. Dorj partly agrees but points to air pollution and cost of living. Anu notes salaries are higher. Dorj replies that costs are also higher, and weighs the two sides. Anu restates that Dorj prefers the countryside. He says that may be right and asks whether she has ever lived there. She has not and would like to try. He invites her for the summer.)",
      "Ану: Миний бодлоор залуучууд хотод амьдрах нь дээр. Учир нь ажил, боловсролын боломж илүү их.\nДорж: Зарим талаараа зөв. Гэхдээ хотод агаар бохир, амьдрал үнэтэй шүү дээ.\nАну: Тийм ээ, гэхдээ цалин нь өндөр байдаг биз дээ?\nДорж: Цалин өндөр ч гэсэн зардал бас өндөр. Нэг талаас хот боломж ихтэй, нөгөө талаас хөдөө тайван амгалан.\nАну: Өөрөөр хэлбэл, чи хөдөө амьдрахыг илүүд үздэг юм байна.\nДорж: Тэгж хэлж болох байх аа. Харин чи хөдөө амьдарч үзсэн үү?\nАну: Үгүй, амьдарч үзээгүй. Нэг удаа очиж үзмээр байна.\nДорж: Тэгвэл зуныг манай нутагт өнгөрүүлээрэй. Тэгээд өөрөө дүгнээрэй.",
    ),
    T(
      "Language in the debate",
      "Ярианд хэрэглэсэн хэлбэр",
      "Opinion: Миний бодлоор … Reason: Учир нь … Concession and contrast: Зарим талаараа зөв. Гэхдээ …; Цалин өндөр ч гэсэн … (-ч гэсэн: even though). Balance: Нэг талаас … нөгөө талаас … Restatement: Өөрөөр хэлбэл … Modal: биз дээ (seeking confirmation), байх аа (soft guess), юм байна (realisation: “so it turns out”). Experience: амьдарч үзсэн үү? (-ж үзэх from module 7). Wish: очиж үзмээр байна (I would like to try going; -маар байна).",
      "Бодол: Миний бодлоор … Шалтгаан: Учир нь … Зөвшөөрөл, эсрэг: Зарим талаараа зөв. Гэхдээ …; өндөр ч гэсэн … Тэнцвэр: Нэг талаас … нөгөө талаас … Дахин тайлбар: Өөрөөр хэлбэл … Модаль: биз дээ, байх аа, юм байна. Туршлага: амьдарч үзсэн үү? (-ж үзэх, 7-р бүлэг). Хүсэл: очиж үзмээр байна (-маар байна).",
    ),
  ],
  [
    v("залуучууд", "zaluuchuud", "young people"),
    v("боловсрол", "bolovsrol", "education"),
    v("цалин", "tsalin", "salary"),
    v("зардал", "zardal", "cost, expense"),
    v("тайван", "taivan", "calm, peaceful"),
    v("дүгнэх", "dügnekh", "to conclude, to judge"),
    v("илүүд үзэх", "ilüüd üzekh", "to prefer"),
    v("өнгөрүүлэх", "öngörüülekh", "to spend (time)"),
  ],
  [
    ex("Миний бодлоор залуучууд хотод амьдрах нь дээр.", "Minii bodloor zaluuchuud khotod amidrakh ni deer.", "In my opinion it is better for young people to live in the city."),
    ex("Цалин өндөр ч гэсэн зардал бас өндөр.", "Tsalin öndör ch gesen zardal bas öndör.", "Even though salaries are high, costs are also high."),
    ex("Өөрөөр хэлбэл, чи хөдөө амьдрахыг илүүд үздэг юм байна.", "Öörööр khelbel, chi khödöö amidrakhyg ilüüd üzdeg yum baina.", "In other words, you prefer to live in the countryside."),
    ex("Нэг удаа очиж үзмээр байна.", "Neg udaa ochij üzmeer baina.", "I would like to go and try it once."),
  ],
  [
    Q("q1", "Why does Anu favour the city?", "Ану яагаад хотыг сонгосон бэ?", ["cheap housing", "jobs and education", "clean air"], 1),
    Q("q2", "Dorj's objection about the city:", "Дорж хотын талаар юу хэлсэн бэ?", ["too many mountains", "no salary", "polluted air and high costs"], 2),
    Q("q3", "Anu has…", "Ану:", ["never lived in the countryside", "lived there for years", "never visited the city"], 0),
    Q("q4", "Dorj invites Anu to…", "Дорж Анууг юунд урьсан бэ?", ["spend the summer in his region", "buy a car", "move to the city"], 0),
  ],
);

const module9 = mod(
  9,
  "debate-and-opinion",
  ["Debate and opinion", "Мэтгэлцээн, санал бодол"],
  ["Opinions, discourse connectors and modal particles.", "Санал бодол, холбоо үг, модаль бөөмс."],
  [m9l1, m9l2, m9l3, m9l4, m9l5],
);

/* ───────────── Module 10: Review and assessment ───────────── */

const m10l1 = L(
  "b2x-review-grammar-1",
  "Review: grammar of modules 1–5",
  "Давтлага: 1–5-р бүлгийн дүрэм",
  "Revise nominalised participles, formal register, narrative past, concession and hypotheticals.",
  "Үйлт нэр, албан хэл, -жээ/-в, эсрэг ба шалтгаан, нөхцөлт хэлбэрийг давтах.",
  22,
  [
    T(
      "Five topics at a glance",
      "Таван сэдвийн товч давтлага",
      "1) Nominalised participle -сан нь / -х нь: Тэр ирсэн нь бидэнд таалагдсан. (That he came pleased us.) 2) Formal register: polite requests and honorific style — Та суугаарай, Та хүлээнэ үү, мэдэгдэж байна. 3) Narrative past -в and -жээ (a fact newly realised): Болд ирэв. Тэр энд байжээ. (So he was here.) 4) Concession and cause: Бороо орсон ч бид явсан. (-сан ч: although); Хүйтэн байсан учраас гэртээ үлдсэн. (учраас: because); Цаг муу тул хурал хойшиллоо. (тул: since.) 5) Hypotheticals and wishes: Би мэдсэн бол ирэх байсан. (If I had known I would have come.) Зун эрт ирээсэй. (If only summer came early.)",
      "1) Үйлт нэр -сан нь / -х нь: Тэр ирсэн нь бидэнд таалагдсан. 2) Албан хэл: Та суугаарай, Та хүлээнэ үү, мэдэгдэж байна. 3) -в ба -жээ: Болд ирэв. Тэр энд байжээ. 4) Эсрэг, шалтгаан: Бороо орсон ч бид явсан. Хүйтэн байсан учраас гэртээ үлдсэн. Цаг муу тул хурал хойшиллоо. 5) Нөхцөл, хүсэл: Би мэдсэн бол ирэх байсан. Зун эрт ирээсэй.",
    ),
    T(
      "Common mistakes",
      "Түгээмэл алдаа",
      "Mixing registers: do not use colloquial -чих- or ярианы хэлбэр in an official text. Mixing past forms: use -в in a report but -лаа in news about the same hour. Wrong case after a participle: хүсэж байгаагаа (accusative), not *хүсэж байгаа. For hypothetical past remember both parts: -сан бол … -х байсан. For wishes, -аасай/-ээсэй attaches to the stem: ирээсэй, явсаай is wrong (use явсан бол).",
      "Хэлний хэв шинжийг хольж болохгүй: албан бичигт -чих- мэтийг хэрэглэхгүй. Өнгөрсөн цагийн хэлбэрийг холихгүй. Үйлт нэрийн дараа тийн ялгалыг мартаж болохгүй: хүсэж байгаагаа. Нөхцөлт өнгөрсөн: -сан бол … -х байсан хоёр хэсэг бүрэн байх ёстой. Хүсэл: ирээсэй, явсаасай.",
    ),
  ],
  [
    v("үйлт нэр", "üilt ner", "participle"),
    v("албан ёсны", "alban yosny", "formal, official"),
    v("хэдий ч", "khedii ch", "although"),
    v("учраас", "uchraas", "because"),
    v("хэрэв", "kherev", "if"),
    v("хүсэл", "khüsel", "wish"),
    v("нөхцөл", "nökhtsöl", "condition"),
    v("алдаа", "aldaa", "mistake"),
  ],
  [
    ex("Тэр ирсэн нь бидэнд таалагдсан.", "Ter irsen ni bidend taalagdsan.", "That he came pleased us."),
    ex("Тэр энд байжээ.", "Ter end baijee.", "So he was here (I realise now)."),
    ex("Бороо орсон ч бид явсан.", "Boroo orson ch bid yavsan.", "Although it rained, we went."),
    ex("Би мэдсэн бол ирэх байсан.", "Bi medsen bol irekh baisan.", "If I had known, I would have come."),
  ],
  [
    Q("q1", "“Although it rained, we went.”", "“Бороо орсон ч бид явсан” аль нөхцөл вэ?", ["-сан ч (although)", "-сан бол (if)", "-аасай (wish)"], 0),
    Q("q2", "Which expresses a newly realised fact?", "Шинээр ухаарсан баримт:", ["-жээ", "-даг", "-на"], 0),
    Q("q3", "Hypothetical past: -сан бол …", "Нөхцөлт өнгөрсөн: -сан бол …", ["-на", "-х байсан", "-даг"], 1),
    Q("q4", "A wish: “If only summer came early.”", "Хүсэл: “Зун эрт ирээсэй”", ["Зун эрт ирсэн", "Зун эрт ирэх", "Зун эрт ирээсэй"], 2),
  ],
);

const m10l2 = L(
  "b2x-review-grammar-2",
  "Review: modules 6–9",
  "Давтлага: 6–9-р бүлгийн дүрэм",
  "Revise passive and causative, reported speech, aspect verbs, word formation and connectors.",
  "Үйлдэгдэх ба үйлдүүлэх хэв, дамжуулсан яриа, туслах үйл, үг бүтээх, холбоо үгийг давтах.",
  22,
  [
    T(
      "Summary table (in words)",
      "Товч давтлага",
      "Passive -гд- (батлагдсан), causative -уул-/-үүл- (нэмэгдүүлсэн); reported speech: … гэж мэдээлэв, гэв, according to: мэдээлснээр. Aspect: -ж байна (progress), -аад байна (lasting result), -ж эхлэх / дуусах, -чих- (done, casual), -ж орхих (decisive), -ж үзэх (try), -ж өгөх (for someone). Word formation: -тай, -гүй, -лаг, -лт. Connectors: гэхдээ, харин, тиймээс, учир нь, өөрөөр хэлбэл, нэг талаас … нөгөө талаас. Particles: бололтой, байх аа, байлгүй, биз.\n\nMini-task: turn this active sentence into a news-style passive: Парламент хуулийг баталсан. → Хууль парламентаар батлагдсан.",
      "Үйлдэгдэх хэв -гд- (батлагдсан), үйлдүүлэх хэв -уул-/-үүл- (нэмэгдүүлсэн); дамжуулсан яриа: … гэж мэдээлэв, гэв, мэдээлснээр. Туслах үйл: -ж байна, -аад байна, -ж эхлэх/дуусах, -чих-, -ж орхих, -ж үзэх, -ж өгөх. Үг бүтээх: -тай, -гүй, -лаг, -лт. Холбоо үг: гэхдээ, харин, тиймээс, учир нь, өөрөөр хэлбэл, нэг талаас … нөгөө талаас. Бөөмс: бололтой, байх аа, байлгүй, биз.\n\nДасгал: Парламент хуулийг баталсан. → Хууль парламентаар батлагдсан.",
    ),
    T(
      "Putting it together",
      "Хослуулан хэрэглэх",
      "Combine several features in a short paragraph: Малчид өвс бэлтгэж дуусгасан гэж мэдээлж байна. Гэхдээ цас орж эхэлсэн тул нөхцөл хүнд байх аа. Тиймээс засгийн газар тэжээл нэмэгдүүлэх шийдвэр гаргасан бололтой. This kind of paragraph — news, cause, contrast and a cautious guess — is typical of B2 reading and writing tasks.",
      "Хэд хэдэн хэлбэрийг хослуулъя: Малчид өвс бэлтгэж дуусгасан гэж мэдээлж байна. Гэхдээ цас орж эхэлсэн тул нөхцөл хүнд байх аа. Тиймээс засгийн газар тэжээл нэмэгдүүлэх шийдвэр гаргасан бололтой. Ийм догол мөр B2 түвшний унших, бичих даалгаварт тохиолддог.",
    ),
  ],
  [
    v("баталгаа", "batalgaa", "guarantee, confirmation"),
    v("үйлдэгдэх хэв", "üildegdekh khev", "passive voice"),
    v("үйлдүүлэх хэв", "üilddüülekh khev", "causative voice"),
    v("дамжуулах", "damjuulakh", "to convey, to pass on"),
    v("холбоо үг", "kholboo üg", "connector"),
    v("дагавар", "dagavar", "suffix"),
    v("тодорхойлолт", "todorkhoilolt", "definition, description"),
    v("давтах", "davtakh", "to repeat, to revise"),
  ],
  [
    ex("Хууль парламентаар батлагдсан.", "Khuuli parlamentaar batlagdsan.", "The law was approved by parliament."),
    ex("Малчид өвс бэлтгэж дуусгасан гэж мэдээлж байна.", "Malchid övs beltgej duusgasan gej medeelj baina.", "It is reported that the herders have finished preparing hay."),
    ex("Гэр бүлийнхэн хоол хийж өгсөн.", "Ger bülíinkhen khool khiij ögsön.", "The family cooked a meal for us."),
    ex("Нэг талаас хот боломжтой, нөгөө талаас хөдөө тайван.", "Neg talaas khot bolomjtoi, nögöö talaas khödöö taivan.", "On the one hand the city has opportunities, on the other the countryside is calm."),
  ],
  [
    Q("q1", "Which sentence is passive?", "Аль нь үйлдэгдэх хэв вэ?", ["Тэр хуулийг баталсан", "Хууль батлагдсан", "Хууль батлах"], 1),
    Q("q2", "“Аааад байна” shows… (-аад байна)", "-аад байна нь:", ["lasting result", "future plan", "request"], 0),
    Q("q3", "A cautious guess:", "Болгоомжтой таамаг:", ["байх аа", "биш", "заавал"], 0),
    Q("q4", "“Had finished preparing” (hay):", "“Бэлтгэж дуусгасан байсан”:", ["a past perfect state", "a wish", "an order"], 0),
  ],
);

const m10l3 = L(
  "b2x-formal-writing",
  "Formal writing: essay and official letter",
  "Албан бичиг, эссэ бичих",
  "Structure an essay and write an official letter with correct formulas.",
  "Эссэгийн бүтэц, албан захидлын хэв загвар.",
  24,
  [
    T(
      "The essay",
      "Эссэ",
      "An essay (эссэ) has three parts. Оршил (introduction): state the topic and your view — Энэ эссэд би … гэдгийг авч үзнэ. Үндсэн хэсэг (main body): one paragraph per argument, each with a claim, reason and example — Нэгдүгээрт, … Хоёрдугаарт, … Учир нь … Жишээ нь … Дүгнэлт (conclusion): restate briefly — Дүгнэж хэлэхэд, … Эцэст нь … .\n\nStyle: use participles and nominal forms (…-сан нь, …-лт), the passive and connectors; avoid -чих- and slang; keep sentences linked with гэхдээ, тиймээс, өөрөөр хэлбэл.",
      "Эссэ гурван хэсэгтэй. Оршил: сэдэв, өөрийн байр суурийг хэлнэ — Энэ эссэд би … гэдгийг авч үзнэ. Үндсэн хэсэг: үндэслэл бүрд нэг догол мөр, санаа, шалтгаан, жишээтэй — Нэгдүгээрт, … Хоёрдугаарт, … Учир нь … Жишээ нь … Дүгнэлт: товч давтана — Дүгнэж хэлэхэд, … Эцэст нь … .\n\nХэв маяг: үйлт нэр, үйлийн нэр, үйлдэгдэх хэв, холбоо үг хэрэглэнэ; -чих-, ярианы үг хэрэглэхгүй.",
    ),
    T(
      "The official letter",
      "Албан захидал",
      "An official letter begins with a greeting and the addressee's title, then the purpose, the body and a closing formula. Sample:\n\nЭрхэм хүндэт захирал Б. Болд танаа,\nБи англи хэлний сургалтад хамрагдах хүсэлтээ илгээж байна. Сургалт гуравдугаар сард эхэлнэ гэж мэдээлэв. Тиймээс бүртгэлийн нөхцөлийг мэдэгдэж өгнө үү.\nХүндэтгэсэн,\nС. Сарнай\n\nFormulas: Таны бичгийг хүлээн авлаа. (We received your letter.) … тухай мэдэгдье. (We wish to inform you about …) Хүсэлтээ гаргаж байна. Хавсаргав. (Attached.) Хүндэтгэсэн (Respectfully).",
      "Албан захидал мэндчилгээ, хаяглалтаар эхэлж, зорилго, гол агуулга, төгсгөлийн хэллэгтэй байна. Жишээ:\n\nЭрхэм хүндэт захирал Б. Болд танаа,\nБи англи хэлний сургалтад хамрагдах хүсэлтээ илгээж байна. Сургалт гуравдугаар сард эхэлнэ гэж мэдээлэв. Тиймээс бүртгэлийн нөхцөлийг мэдэгдэж өгнө үү.\nХүндэтгэсэн,\nС. Сарнай\n\nХэллэг: Таны бичгийг хүлээн авлаа. … тухай мэдэгдье. Хүсэлтээ гаргаж байна. Хавсаргав. Хүндэтгэсэн.",
    ),
  ],
  [
    v("эссэ", "esse", "essay"),
    v("оршил", "orshil", "introduction"),
    v("дүгнэлт", "dügnelt", "conclusion"),
    v("албан бичиг", "alban bichig", "official letter"),
    v("хүсэлт", "khüselt", "request, application"),
    v("хавсаргах", "khavsargakh", "to attach"),
    v("хүндэтгэсэн", "khündetgesen", "respectfully (closing)"),
    v("мэндчилгээ", "mendchilgee", "greeting"),
  ],
  [
    ex("Нэгдүгээрт, боловсрол хөгжлийн үндэс мөн.", "Negdügeert, bolovsrol khögjliin ündes mön.", "First, education is the basis of development."),
    ex("Дүгнэж хэлэхэд, энэ арга хэмжээ үр дүнтэй байна.", "Dügnej kheleched, ene arga khemjee ür düntei baina.", "To sum up, this measure is effective."),
    ex("Бүртгэлийн нөхцөлийг мэдэгдэж өгнө үү.", "Bürtgeliin nökhtsöliig medegdej ögnö üü.", "Please let us know the registration conditions."),
    ex("Хавсралтыг хүндэтгэн хүргүүлье.", "Khavsraltyg khündeten khürgüülie.", "We respectfully forward the attachment."),
  ],
  [
    Q("q1", "Which part states the topic and the writer's view?", "Сэдэв, байр суурийг хэлэх хэсэг:", ["дүгнэлт", "оршил", "хавсралт"], 1),
    Q("q2", "A formal closing:", "Албан төгсгөл:", ["Баяртай шүү", "Хүндэтгэсэн", "Дараа уулзъя"], 1),
    Q("q3", "Avoid in a formal essay:", "Албан эссэнд хэрэглэхгүй:", ["-чих- (мартчихлаа)", "тиймээс", "дүгнэж хэлэхэд"], 0),
    Q("q4", "“Please let us know” (formal):", "“Мэдэгдэж өгнө үү”:", ["a polite request", "a refusal", "a wish"], 0),
  ],
);

const m10l4 = L(
  "b2x-proverbs-idioms",
  "Proverbs and idioms: хэлц үг",
  "Зүйр цэцэн үг, хэлц үг",
  "Learn common proverbs and fixed expressions and use them naturally.",
  "Түгээмэл зүйр цэцэн үг, хэлц үгийг утгатай нь сурах.",
  20,
  [
    T(
      "Proverbs (зүйр цэцэн үг)",
      "Зүйр цэцэн үг",
      "Proverbs are part of everyday Mongolian speech and a mark of fluency. Examples: Сайн хүн нэг үгтэй, сайн морь нэг ташуутай. (A good person keeps one word, a good horse needs one stroke of the whip: a good person is true to their word.) Мянган бээрийн аялал нэг алхмаас эхэлнэ. (A journey of a thousand li begins with one step.) Introduce them with Монголчууд “…” гэдэг. (Mongolians say “…”.) or Зүйр цэцэн үгэнд “…” гэсэн байдаг.",
      "Зүйр цэцэн үг ярианы чимэг, сайн мэддэг гэдгийн шинж. Жишээ: Сайн хүн нэг үгтэй, сайн морь нэг ташуутай. (Сайн хүн хэлсэн үгэндээ хүрнэ.) Мянган бээрийн аялал нэг алхмаас эхэлнэ. Оруулах хэлбэр: Монголчууд “…” гэдэг. Зүйр цэцэн үгэнд “…” гэсэн байдаг.",
    ),
    T(
      "Idioms (хэлц үг)",
      "Хэлц үг",
      "нүд ирмэх зуур — in the blink of an eye: Нүд ирмэх зуур цаг өнгөрчээ. (Time passed in a blink.) чих тавих — to listen carefully: Багшийн үгэнд чих тавь. сэтгэл тавих — to take to heart, to put your heart into: Ажилдаа сэтгэл тавьж байна. толгой гашилгах — to rack one's brain: Бодлогод толгой гашилгав. Idioms cannot be translated word for word — learn them as chunks and keep the grammar of your sentence around them.",
      "нүд ирмэх зуур — маш хурдан: Нүд ирмэх зуур цаг өнгөрчээ. чих тавих — анхааралтай сонсох: Багшийн үгэнд чих тавь. сэтгэл тавих — чин сэтгэлээсээ хандах: Ажилдаа сэтгэл тавьж байна. толгой гашилгах — олон бодох: Бодлогод толгой гашилгав. Хэлц үгийг үгчлэн орчуулж болохгүй, бүхэлд нь цээжилнэ.",
    ),
    N("These proverbs and idioms are common in speech, but regional variants exist. A qualified teacher should confirm each one before publication.", "Эдгээр зүйр цэцэн үг, хэлц үг ярианд түгээмэл боловч нутгийн хувилбар бий. Нийтлэхээс өмнө мэргэшсэн багш баталгаажуулна."),
  ],
  [
    v("зүйр цэцэн үг", "züir tsetsen üg", "proverb"),
    v("хэлц үг", "khelts üg", "idiom"),
    v("нүд ирмэх зуур", "nüd irmekh zuur", "in the blink of an eye"),
    v("чих тавих", "chikh tavikh", "to listen carefully"),
    v("сэтгэл тавих", "setgel tavikh", "to put one's heart into"),
    v("толгой гашилгах", "tolgoi gashilgakh", "to rack one's brain"),
    v("ташуу", "tashuu", "whip"),
    v("алхам", "alkham", "step"),
  ],
  [
    ex("Сайн хүн нэг үгтэй, сайн морь нэг ташуутай.", "Sain khün neg üg tei, sain mor neg tashuutai.", "A good person keeps their word; a good horse needs one stroke."),
    ex("Мянган бээрийн аялал нэг алхмаас эхэлнэ.", "Myangan beeriin ayal neg alkhmaas ekhelne.", "A journey of a thousand li begins with a single step."),
    ex("Нүд ирмэх зуур цаг өнгөрчээ.", "Nüd irmekh zuur tsag öngörchee.", "Time passed in the blink of an eye."),
    ex("Багшийн үгэнд чих тавь.", "Bagshiin ügend chikh tav.", "Listen carefully to the teacher."),
  ],
  [
    Q("q1", "“Нүд ирмэх зуур” means…", "“Нүд ирмэх зуур”:", ["very slowly", "in a blink", "at night"], 1),
    Q("q2", "“Чих тавих” means…", "“Чих тавих”:", ["to scold", "to listen carefully", "to forget"], 1),
    Q("q3", "How to introduce a proverb:", "Зүйр цэцэн үгийг оруулах:", ["Монголчууд “…” гэдэг", "Тиймээс “…”", "Магадгүй “…”"], 0),
    Q("q4", "Can idioms be translated word for word?", "Хэлц үгийг үгчлэн орчуулж болох уу?", ["Yes, always", "Only in the future", "No, learn them as chunks"], 2),
  ],
);

const m10l5 = L(
  "b2-assessment",
  "B2 final assessment",
  "B2 түвшний эцсийн шалгалт",
  "Ten questions covering the whole B2 course.",
  "B2 хөтөлбөрийн бүх агуулгыг хамарсан 10 асуулт.",
  25,
  [
    T(
      "How to use this assessment",
      "Шалгалтын тухай",
      "This quiz covers the whole B2 course: nominalised participles, formal register, -жээ/-в, concession and cause, hypotheticals and wishes, the passive and causative, reported speech, aspect verbs (-аад байна, -ж эхлэх, -чих-, -ж үзэх), word formation, connectors and modal particles. Read each prompt carefully; the explanation after each answer tells you what to revise. You pass with 70% or more. If you score less, go back to the matching lesson and try again.",
      "Энэ шалгалт B2 хөтөлбөрийн бүх сэдвийг хамарна: үйлт нэр, албан хэл, -жээ/-в, эсрэг ба шалтгаан, нөхцөл ба хүсэл, үйлдэгдэх ба үйлдүүлэх хэв, дамжуулсан яриа, туслах үйл (-аад байна, -ж эхлэх, -чих-, -ж үзэх), үг бүтээх, холбоо үг, модаль бөөмс. Асуулт бүрийн хариултын тайлбараас юу давтахаа мэдэх болно. 70 ба түүнээс дээш хувь авбал тэнцнэ.",
    ),
  ],
  [
    v("шалгалт", "shalgalt", "exam, test"),
    v("үнэлгээ", "ünelgee", "assessment, evaluation"),
    v("тэнцэх", "tentsekh", "to pass"),
    v("асуулт", "asuult", "question"),
    v("хариулт", "khariult", "answer"),
    v("давтах", "davtakh", "to revise"),
    v("амжилт", "amjilt", "success"),
    v("тайлбар", "tailbar", "explanation"),
  ],
  [
    ex("Хууль батлагдлаа.", "Khuuli batlagdlaa.", "The law has been approved."),
    ex("Тэр ядарсан бололтой.", "Ter yadarsan bololtoi.", "He seems tired."),
    ex("Бороо орсон ч бид явсан.", "Boroo orson ch bid yavsan.", "Although it rained, we went."),
    ex("Хавар мал төллөж эхэллээ.", "Khavar mal töllöj ekhellee.", "In spring the animals began to give birth."),
  ],
  [
    Q("q1", "Passive of батлах:", "“Батлах”-ын үйлдэгдэх хэв:", ["батлуулах", "батлагдах", "батлалцах"], 1, "-гд- is the passive marker.", "-гд- нь үйлдэгдэх хэвийн нөхцөл."),
    Q("q2", "“Although it was cold, we went out.”", "“Хүйтэн байсан ч бид гарсан” аль нөхцөл вэ?", ["-сан бол", "-сан ч", "-аасай"], 1, "-сан ч means although.", "-сан ч нь “гэсэн ч” утгатай."),
    Q("q3", "“If only the exam were easy.”", "“Шалгалт амархан байгаасай” нь:", ["a wish (-аасай)", "a past report", "a passive"], 0, "-аасай/-ээсэй expresses a wish.", "-аасай/-ээсэй нь хүсэл."),
    Q("q4", "“Гол хөлдөөд байна” means…", "“Гол хөлдөөд байна”:", ["the river is flowing", "the river has frozen and stays frozen", "the river will freeze"], 1, "-аад байна is a lasting result.", "-аад байна нь үргэлжилж буй үр дүн."),
    Q("q5", "A decisive, get-it-done action:", "Шийдэмгий дуусгах үйл:", ["хийж орхино", "хийж байна", "хийж үзнэ"], 0, "-ж орхих: do and be done.", "-ж орхих: хийж дуусгах."),
    Q("q6", "The formal reporting phrase in the news:", "Мэдээний дамжуулах хэллэг:", ["гэж мэдээлэв", "гэж хэлдэг", "гэж бодно"], 0, "гэж мэдээлэв is typical in news.", "Мэдээнд “гэж мэдээлэв” түгээмэл."),
    Q("q7", "“Without money”:", "“Мөнгөгүй”:", ["мөнгөтэй", "мөнгөгүй", "мөнгөлөг"], 1, "-гүй means without.", "-гүй нь “...-гүй” утга."),
    Q("q8", "Which connector shows contrast between two subjects?", "Хоёр сэдвийг эсрэгцүүлэх холбоо үг:", ["тиймээс", "харин", "учир нь"], 1, "Харин contrasts.", "Харин нь эсрэгцүүлнэ."),
    Q("q9", "A confident inference (“he must have known”):", "Баттай дүгнэлт “Тэр мэдсэн байлгүй”:", ["Тэр мэдсэн байх аа", "Тэр мэдсэн байлгүй", "Тэр мэдсэн биш"], 1, "байлгүй is the strongest.", "байлгүй хамгийн баттай."),
    Q("q10", "Closing of an official letter:", "Албан захидлын төгсгөл:", ["Хүндэтгэсэн", "Баяртай, найз минь", "За за"], 0, "Хүндэтгэсэн is the formal closing.", "Хүндэтгэсэн нь албан төгсгөл."),
  ],
);

const module10 = mod(
  10,
  "b2-review-and-assessment",
  ["B2 review and assessment", "B2 давтлага, шалгалт"],
  ["Review of B2 grammar, formal writing, proverbs and the final assessment.", "B2 дүрмийн давтлага, албан бичиг, зүйр цэцэн үг, эцсийн шалгалт."],
  [m10l1, m10l2, m10l3, m10l4, m10l5],
);

export const mongolianB2Part2: Module[] = [module6, module7, module8, module9, module10];
