import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — B1 (Intermediate), modules 6–10.
 *
 * DRAFT CONTENT, NOT PUBLISHED: part of the in-development B1 course (see mongolian-b1.ts). Must be
 * checked by a qualified Mongolian teacher before publication.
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

/* ───────────── Module 6: Media and news ───────────── */

const newsWords = L(
  "news-and-media",
  "News and media vocabulary",
  "Мэдээ, хэвлэл мэдээллийн үгс",
  "Talk about newspapers, television, radio and the internet.",
  "Сонин, телевиз, радио, интернэтийн тухай ярих.",
  15,
  [
    T(
      "Where do you get the news?",
      "Мэдээг хаанаас авдаг вэ?",
      "мэдээ (news), мэдээлэл (information), сонин (newspaper), сэтгүүл (magazine), телевиз (television), радио (radio), нэвтрүүлэг (programme), сувэг (channel), сошиал медиа (social media). Ask: Та мэдээг хаанаас сонсдог вэ? (Where do you get your news?) Би мэдээг утаснаасаа уншдаг. (I read the news on my phone.)\n\nUseful verbs: мэдээлэх (to report), нийтлэх (to publish), харуулах (to broadcast, to show), сурвалжлах (to cover as a reporter), сонсох (to listen), үзэх (to watch).",
      "мэдээ, мэдээлэл, сонин, сэтгүүл, телевиз, радио, нэвтрүүлэг, суваг, сошиал медиа. Асуух: Та мэдээг хаанаас сонсдог вэ? Би мэдээг утаснаасаа уншдаг.\n\nҮйл: мэдээлэх, нийтлэх, харуулах, сурвалжлах, сонсох, үзэх.",
    ),
    T(
      "Reporters and presenters",
      "Сурвалжлагч, хөтлөгч",
      "сурвалжлагч (reporter), хөтлөгч (presenter), редактор (editor), сэтгүүлч (journalist), уншигч (reader), үзэгч (viewer), сонсогч (listener). Note how -гч and -чин build these nouns (see module 3).",
      "сурвалжлагч, хөтлөгч, редактор, сэтгүүлч, уншигч, үзэгч, сонсогч. -гч, -ч дагавраар бүтсэнийг 3-р бүлгээс санаарай.",
    ),
  ],
  [
    v("мэдээ", "medee", "news"),
    v("сонин", "sonin", "newspaper"),
    v("нэвтрүүлэг", "nevtrüüleg", "programme, broadcast"),
    v("сэтгүүлч", "setgüülch", "journalist"),
    v("нийтлэх", "niitlekh", "to publish"),
    v("сурвалжлагч", "survaljlagch", "reporter"),
    v("үзэгч", "üzegch", "viewer"),
    v("суваг", "suvag", "channel"),
  ],
  [
    ex("Би мэдээг утаснаасаа уншдаг.", "Bi medeeg utasnaasaa unshdag.", "I read the news on my phone."),
    ex("Тэр сэтгүүлчээр ажилладаг.", "Ter setgüülcheer ajilladag.", "He works as a journalist."),
    ex("Энэ нэвтрүүлгийг хэн хөтөлдөг вэ?", "Ene nevtrüülgiig khen khötöldög ve?", "Who presents this programme?"),
  ],
  [
    Q("q1", "A person who watches TV is a…", "Телевиз үздэг хүн…", ["үзэгч", "сонсогч", "уншигч"], 0),
    Q("q2", "“To publish” is…", "“To publish” гэдэг нь…", ["нийтлэх", "хаах", "уншуулах"], 0),
    Q("q3", "A newspaper is…", "Newspaper =", ["сонин", "сэтгүүл", "ном"], 0),
  ],
);

const reportedSpeech = L(
  "reported-speech-gej",
  "Reported speech with гэж",
  "Шууд бус яриа: гэж хэлэх",
  "Report what someone said, thought or asked.",
  "Хэн нэгний хэлсэн, бодсон, асуусныг дамжуулах.",
  19,
  [
    T(
      "гэж + verb of saying",
      "гэж + хэлэх, бодох, асуух",
      "Mongolian quotes by putting the quoted sentence before гэж and then a verb of saying or thinking: Болд “Би маргааш ирнэ” гэж хэлсэн. (Bold said, “I will come tomorrow.”) Indirect form: Болд маргааш ирнэ гэж хэлсэн. (Bold said that he would come tomorrow.) The tense stays as in the original: Тэр өчигдөр ирсэн гэж хэлсэн. (He said he had come yesterday.)\n\nOther verbs: гэж бодох (to think that), гэж асуух (to ask whether), гэж мэдэх (to know that), гэж сонсох (to hear that), гэж найдах (to hope that). Question: Тэр хаашаа явсан бэ гэж асуусан. (He asked where he went.)",
      "Эшлэлийг “гэж” үгээр холбож, хэлэх, бодох гэх мэт үйлээр төгсгөнө: Болд “Би маргааш ирнэ” гэж хэлсэн. Шууд бус хэлбэр: Болд маргааш ирнэ гэж хэлсэн. Цаг нь анхны өгүүлбэрийнхээр үлдэнэ: Тэр өчигдөр ирсэн гэж хэлсэн.\n\nБусад үйл: гэж бодох, гэж асуух, гэж мэдэх, гэж сонсох, гэж найдах. Тэр хаашаа явсан бэ гэж асуусан.",
    ),
    T(
      "Commands and wishes",
      "Тушаал, хүсэл",
      "Reported commands use -х гэж/-хыг: Багш намайг ирэхийг хэлсэн. (The teacher told me to come.) or the quoted form: Эмч “амар” гэж хэлсэн. Thoughts: Би чамайг ирнэ гэж бодсон. (I thought you would come.) Чамайг өвчтэй гэж сонссон. (I heard you are ill.)",
      "Захиалгыг -хыг хэлбэрээр дамжуулна: Багш намайг ирэхийг хэлсэн. Эсвэл эшлэлээр: Эмч “амар” гэж хэлсэн. Бодол: Би чамайг ирнэ гэж бодсон. Чамайг өвчтэй гэж сонссон.",
    ),
  ],
  [
    v("хэлэх", "khelekh", "to say, to tell"),
    v("бодох", "bodokh", "to think"),
    v("асуух", "asuukh", "to ask"),
    v("сонсох", "sonsokh", "to hear, to listen"),
    v("найдах", "naidakh", "to hope"),
    v("мэдэх", "medekh", "to know"),
    v("зөвлөх", "zövlökh", "to advise"),
    v("ярих", "yarikh", "to speak, to tell"),
  ],
  [
    ex("Болд маргааш ирнэ гэж хэлсэн.", "Bold margaash irne gej khelsen.", "Bold said he would come tomorrow."),
    ex("Тэр хаашаа явсан бэ гэж асуусан.", "Ter khaashaa yavsan be gej asuusan.", "He asked where he had gone."),
    ex("Би чамайг ирнэ гэж бодсон.", "Bi chamaig irne gej bodson.", "I thought you would come."),
    ex("Чамайг өвчтэй гэж сонссон.", "Chamaig övchtei gej sonsson.", "I heard that you are ill."),
  ],
  [
    Q("q1", "Bold said he would come:", "Болд ирнэ гэж…", ["хэлсэн", "хэлдэг", "хэлэх"], 0),
    Q("q2", "“I thought you would come.”", "“I thought you would come.”", ["Би чамайг ирнэ гэж бодсон.", "Би чамайг ирсэн гэж бодно.", "Би чамд ирнэ гэж бодсон."], 0),
    Q("q3", "гэж comes…", "“гэж” хаана орох вэ?", ["after the quoted sentence", "before the quoted sentence", "at the very start of the text"], 0),
  ],
);

const hearsayGene = L(
  "hearsay-gene",
  "Hearsay: гэнэ and гэсэн",
  "Дамжуулсан мэдээ: гэнэ, гэсэн",
  "Report news you only heard with гэнэ.",
  "Сонссон мэдээг “гэнэ”-ээр дамжуулах.",
  16,
  [
    T(
      "гэнэ: they say",
      "гэнэ: гэж ярьдаг",
      "гэнэ at the end of a sentence means “it is said that, I hear that, apparently”: Маргааш цас орно гэнэ. (They say it will snow tomorrow.) Тэр шинэ ажилд орсон гэнэ. (They say he has got a new job.) It signals that you did not witness the fact yourself. Also: гэсэн (said) is used before a noun: Баяртай гэсэн үг. (the word “goodbye”.)\n\nCompare: Тэр ирнэ гэж хэлсэн. (He said he would come: you were told by him.) Тэр ирнэ гэнэ. (They say he will come: second-hand.)",
      "“Гэнэ” өгүүлбэрийн төгсгөлд орж “гэж ярьдаг, гэсэн” гэсэн утга өгнө: Маргааш цас орно гэнэ. Тэр шинэ ажилд орсон гэнэ. Өөрөө үзээгүй, сонссон мэдээг заана. “Гэсэн” нь нэрийн өмнө: Баяртай гэсэн үг.\n\nХар: Тэр ирнэ гэж хэлсэн. — Тэр ирнэ гэнэ.",
    ),
    T(
      "Using it in speech",
      "Яриандаа хэрэглэх",
      "News and gossip use гэнэ constantly: Монголд зуд болно гэнэ. (They say there will be zud in Mongolia.) Шинэ кино гарсан гэнэ. (They say a new film is out.) Хариуд нь: Тийм үү? (Really?) Үнэн үү? (Is it true?) Би ч бас сонссон. (I heard that too.)",
      "Мэдээ, хов яриан дээр “гэнэ” их хэрэглэдэг: Монголд зуд болно гэнэ. Шинэ кино гарсан гэнэ. Хариулт: Тийм үү? Үнэн үү? Би ч бас сонссон.",
    ),
  ],
  [
    v("гэнэ", "gene", "they say, apparently"),
    v("үнэн", "ünen", "true"),
    v("худал", "khudal", "false, a lie"),
    v("шинэ", "shine", "new"),
    v("хов", "khov", "gossip"),
    v("тийм үү?", "tiim üü?", "really?"),
    v("зуд болох", "zud bolokh", "for zud to occur"),
    v("гарах", "garakh", "to come out, to be released"),
  ],
  [
    ex("Маргааш цас орно гэнэ.", "Margaash tsas orno gene.", "They say it will snow tomorrow."),
    ex("Тэр шинэ ажилд орсон гэнэ.", "Ter shine ajild orson gene.", "They say he has got a new job."),
    ex("Шинэ кино гарсан гэнэ.", "Shine kino garsan gene.", "They say a new film is out."),
  ],
  [
    Q("q1", "“Гэнэ” signals…", "“Гэнэ” юуг заадаг вэ?", ["second-hand information", "a command", "a question"], 0),
    Q("q2", "“They say it will snow.”", "“They say it will snow.”", ["Цас орно гэнэ.", "Цас орно гэж үү.", "Цас орсон гэхэд."], 0),
    Q("q3", "A natural reply to hearsay:", "Сонссон мэдээнд хариулах:", ["Тийм үү?", "Баяртай.", "Хаана байна?"], 0),
  ],
);

const participleAa = L(
  "participle-aa-ongoing",
  "The participle -аа: what is happening now",
  "-аа/-ээ: одоо болж буй зүйл",
  "Describe an ongoing situation: the man who is reading, the news that is spreading.",
  "Одоо үргэлжилж буй байдлыг тодотгох.",
  17,
  [
    T(
      "-ж байгаа",
      "-ж байгаа",
      "The attributive form of -ж байна is -ж байгаа: уншиж байгаа хүн (the person who is reading), ярьж байгаа эмэгтэй (the woman who is talking), ажиллаж байгаа компани (the company that is working). The participle байгаа comes from байх with -аа/-ээ: байгаа means “being, existing”.\n\nIt also appears alone: Энд байгаа хүмүүс (the people who are here), тэнд байгаа ном (the book that is there). Negative: -аагүй: ирээгүй хүн (the person who has not come).",
      "-ж байна гэсний тодотгол хэлбэр нь -ж байгаа: уншиж байгаа хүн, ярьж байгаа эмэгтэй, ажиллаж байгаа компани. “Байгаа” нь байх + -аа/-ээ.\n\nМөн ганцаараа: Энд байгаа хүмүүс, тэнд байгаа ном. Нэхэмжлэх: -аагүй: ирээгүй хүн.",
    ),
    T(
      "-аа with news",
      "-аа ба мэдээ",
      "In news language you often meet -аа for results or the current state: Одоо болж байгаа хурал (the meeting that is taking place now), өсөж байгаа үнэ (the rising prices), буурч байгаа температур (falling temperature). The ending also forms a polite “has/is…”: Таны хүссэн мэдээ олдоогүй байна. (The news you wanted has not been found.)",
      "Мэдээнд -аа үр дүн, одоогийн байдлыг илэрхийлнэ: Одоо болж байгаа хурал, өсөж байгаа үнэ, буурч байгаа температур. Таны хүссэн мэдээ олдоогүй байна.",
    ),
  ],
  [
    v("өсөх", "ösökh", "to rise, to grow"),
    v("буурах", "buurakh", "to fall, to decrease"),
    v("үнэ", "ün", "price"),
    v("хурал", "khural", "meeting"),
    v("ярих", "yarikh", "to speak"),
    v("компани", "kompani", "company"),
    v("олдох", "oldokh", "to be found"),
    v("одоо", "odoo", "now"),
  ],
  [
    ex("Ном уншиж байгаа хүүхэд миний дүү.", "Nom unshij baigaa khüükhed minii düü.", "The child who is reading a book is my younger sibling."),
    ex("Одоо болж байгаа хурал удахгүй дуусна.", "Odoo bolj baigaa khural udakhgüi duusna.", "The meeting that is happening now will end soon."),
    ex("Өсөж байгаа үнэ хүмүүст хэцүү байна.", "Ösöj baigaa ün khümüüst khetsüü baina.", "The rising prices are hard on people."),
  ],
  [
    Q("q1", "“The man who is reading” is…", "“The man who is reading” =", ["уншиж байгаа хүн", "уншсан хүн", "унших хүн"], 0),
    Q("q2", "байгаа comes from…", "“Байгаа” юунаас гарсан бэ?", ["байх", "болох", "байдаг"], 0),
    Q("q3", "Negative: “the person who hasn't come”", "“Ирээгүй хүн” — утга нь?", ["who has not come", "who will come", "who came"], 0),
  ],
);

const newsDialogue = L(
  "newscast-reading",
  "Reading: the evening news",
  "Уншлага: үдшийн мэдээ",
  "A short news bulletin that uses гэж, гэнэ and participles.",
  "Гэж, гэнэ, үйлт нэр хэрэглэсэн богино мэдээ.",
  17,
  [
    T(
      "Үдшийн мэдээ",
      "Үдшийн мэдээ",
      "Сайн байна уу, эрхэм үзэгч та бүхэн. Өнөөдрийн мэдээгээр эхэлье. Улаанбаатар хотод өнөөдөр хурал боллоо. Хуралд оролцсон хүмүүс шинэ төлөвлөгөө гаргасан гэж мэдээлэв. Агаарын чанарыг сайжруулах ажил эхэлж байгаа гэнэ. Цаг агаарын мэдээгээр маргааш Говьд салхи ихсэх гэж байна. Мөн ирэх долоо хоногт хүйтэн болно гэж мэргэжилтнүүд хэлж байна. Өнөөдрийн мэдээ үүгээр өндөрлөлөө. Баярлалаа.\n\nEnglish gist: A news bulletin: a meeting took place in Ulaanbaatar and the participants made a new plan, reported to be starting work on air quality; wind will increase in the Gobi tomorrow; experts say it will turn cold next week.",
      "Сайн байна уу, эрхэм үзэгч та бүхэн. Өнөөдрийн мэдээгээр эхэлье. Улаанбаатар хотод өнөөдөр хурал боллоо. Хуралд оролцсон хүмүүс шинэ төлөвлөгөө гаргасан гэж мэдээлэв. Агаарын чанарыг сайжруулах ажил эхэлж байгаа гэнэ. Цаг агаарын мэдээгээр маргааш Говьд салхи ихсэх гэж байна. Мөн ирэх долоо хоногт хүйтэн болно гэж мэргэжилтнүүд хэлж байна. Өнөөдрийн мэдээ үүгээр өндөрлөлөө. Баярлалаа.",
    ),
    N(
      "Identify: оролцсон хүмүүс (-сан attribute), эхэлж байгаа (-аа), ихсэх гэж байна (-х гэж байна: about to), гэж мэдээлэв (reported speech), гэнэ (hearsay).",
      "Анзаар: оролцсон хүмүүс (-сан), эхэлж байгаа (-аа), ихсэх гэж байна (-х гэж байна), гэж мэдээлэв (дамжуулсан яриа), гэнэ (сонссон мэдээ).",
    ),
  ],
  [
    v("оролцох", "oroltsokh", "to take part"),
    v("агаарын чанар", "agaaryn chanar", "air quality"),
    v("сайжруулах", "saijruulakh", "to improve"),
    v("мэргэжилтэн", "mergejilten", "expert"),
    v("ихсэх", "ikhsekh", "to increase"),
    v("өндөрлөх", "öndörlökh", "to conclude"),
    v("мэдээлэх", "medeelekh", "to report"),
    v("ирэх долоо хоног", "irekh doloo khonog", "next week"),
  ],
  [
    ex("Хуралд оролцсон хүмүүс төлөвлөгөө гаргасан.", "Khurald oroltson khümüüs tölövlögöö gargasan.", "The people who took part in the meeting made a plan."),
    ex("Маргааш Говьд салхи ихсэх гэж байна.", "Margaash Govid salkhi ikhsekh gej baina.", "Tomorrow wind will increase in the Gobi."),
    ex("Ирэх долоо хоногт хүйтэн болно гэж хэлж байна.", "Irekh doloo khonogt khüiten bolno gej khelj baina.", "They say it will get cold next week."),
  ],
  [
    Q("q1", "What happened in Ulaanbaatar today?", "Улаанбаатарт өнөөдөр юу болсон бэ?", ["a meeting", "a festival", "a storm"], 0),
    Q("q2", "What will happen in the Gobi tomorrow?", "Маргааш Говьд юу болох вэ?", ["wind will increase", "snow will fall", "it will be hot"], 0),
    Q("q3", "Who says it will be cold next week?", "Хэн хүйтэн болно гэж хэлсэн бэ?", ["experts", "the police", "teachers"], 0),
  ],
);

const module6 = mod(
  6,
  "media-and-news",
  ["Media and news", "Хэвлэл мэдээлэл, мэдээ"],
  ["Reported speech, hearsay and participles in the news.", "Дамжуулсан яриа, гэнэ, мэдээний үйлт нэр."],
  [newsWords, reportedSpeech, hearsayGene, participleAa, newsDialogue],
);

/* ───────────── Module 7: Technology ───────────── */

const devices = L(
  "devices-and-gadgets",
  "Devices and gadgets",
  "Төхөөрөмж, цахилгаан хэрэгсэл",
  "Name devices and say what they do.",
  "Төхөөрөмжийн нэр, чиг үүргийг хэлэх.",
  15,
  [
    T(
      "Common devices",
      "Түгээмэл төхөөрөмж",
      "утас (phone), ухаалаг утас (smartphone), компьютер (computer), зөөврийн компьютер (laptop), таблет (tablet), хэвлэгч (printer), камер (camera), чихэвч (headphones), цэнэглэгч (charger), цахилгаан (electricity). Notice -гч in хэвлэгч (printer, from хэвлэх), цэнэглэгч (charger, from цэнэглэх): the doer of a verb can also be a machine.\n\nTo say what a device does: Энэ утас зураг сайн авдаг. (This phone takes good photos.) Принтер хэвлэдэг. (A printer prints.)",
      "утас, ухаалаг утас, компьютер, зөөврийн компьютер, таблет, хэвлэгч, камер, чихэвч, цэнэглэгч, цахилгаан. -гч дагавар нь машин хэрэгсэлд ч ордог: хэвлэгч, цэнэглэгч.\n\nЧиг үүрэг: Энэ утас зураг сайн авдаг. Принтер хэвлэдэг.",
    ),
    T(
      "Using devices",
      "Төхөөрөмж хэрэглэх",
      "асаах (to turn on), унтраах (to turn off), цэнэглэх (to charge), холбох (to connect), татаж авах (to download), суулгах (to install), дарах (to press, to click), шинэчлэх (to update). Утсаа цэнэглэж байна. (I am charging my phone.) Эхлээд асаагаад дараа нь холбоно. (First turn on, then connect.)",
      "асаах, унтраах, цэнэглэх, холбох, татаж авах, суулгах, дарах, шинэчлэх. Утсаа цэнэглэж байна. Эхлээд асаагаад дараа нь холбоно.",
    ),
  ],
  [
    v("ухаалаг утас", "ukhaalag utas", "smartphone"),
    v("зөөврийн компьютер", "zöövriin kompyuter", "laptop"),
    v("цэнэглэх", "tsenglekh", "to charge"),
    v("асаах", "asaakh", "to turn on"),
    v("унтраах", "untraakh", "to turn off"),
    v("холбох", "kholbokh", "to connect"),
    v("татаж авах", "tataj avakh", "to download"),
    v("шинэчлэх", "shinechlekh", "to update"),
  ],
  [
    ex("Утсаа цэнэглэж байна.", "Utsaa tsenglej baina.", "I am charging my phone."),
    ex("Энэ утас зураг сайн авдаг.", "Ene utas zurag sain avdag.", "This phone takes good photos."),
    ex("Эхлээд асаагаад дараа нь холбоно.", "Ekhleed asaagaad daraa ni kholbono.", "First turn it on, then connect."),
  ],
  [
    Q("q1", "“To turn off” is…", "“To turn off” =", ["унтраах", "асаах", "холбох"], 0),
    Q("q2", "A charger is a…", "Charger =", ["цэнэглэгч", "хэвлэгч", "чихэвч"], 0),
    Q("q3", "“To download” is…", "“To download” =", ["татаж авах", "суулгаж дуусах", "дарж өгөх"], 0),
  ],
);

const onlineLife = L(
  "online-life",
  "Online life: messages and the internet",
  "Онлайн амьдрал: мессеж, интернэт",
  "Chat, search and shop online.",
  "Онлайнаар мессеж бичих, хайх, худалдаа хийх.",
  16,
  [
    T(
      "The internet",
      "Интернэт",
      "интернэт (the internet), вэб хуудас (web page), хайх (to search), хайлт (search), нууц үг (password), бүртгүүлэх (to register), нэвтрэх (to log in), мессеж (message), харилцах (to communicate), онлайнаар (online). Typical sentences: Би онлайнаар ном захиалсан. (I ordered a book online.) Нууц үгээ мартчихлаа. (I have forgotten my password.) Мессеж бичээрэй. (Write a message.)\n\nThe colloquial -чих ending (мартчихлаа) adds the sense “have already done it, completely”: бичихчихлээ, ирчихлээ.",
      "интернэт, вэб хуудас, хайх, хайлт, нууц үг, бүртгүүлэх, нэвтрэх, мессеж, харилцах, онлайнаар. Би онлайнаар ном захиалсан. Нууц үгээ мартчихлаа. Мессеж бичээрэй.\n\n-чих (мартчихлаа) нь “дууссан, бүрэн” гэсэн утга нэмдэг: ирчихлээ.",
    ),
  ],
  [
    v("интернэт", "internet", "internet"),
    v("нууц үг", "nuuts üg", "password"),
    v("нэвтрэх", "nevtrekh", "to log in"),
    v("бүртгүүлэх", "bürtgüülekh", "to register"),
    v("хайх", "khaikh", "to search"),
    v("захиалах", "zakhialakh", "to order"),
    v("мессеж", "messej", "message"),
    v("онлайнаар", "onlainaar", "online"),
  ],
  [
    ex("Би онлайнаар ном захиалсан.", "Bi onlainaar nom zakhialsan.", "I ordered a book online."),
    ex("Нууц үгээ мартчихлаа.", "Nuuts ügee martchikhlaa.", "I have forgotten my password."),
    ex("Мэдээллийг интернэтээс хайдаг.", "Medeelliig internetees khaidag.", "I search information on the internet."),
  ],
  [
    Q("q1", "“Password” is…", "Password =", ["нууц үг", "мессеж", "хайлт"], 0),
    Q("q2", "The ending -чих adds the sense of…", "-чих нөхцөл юу нэмэх вэ?", ["already, completely done", "future", "negation"], 0),
    Q("q3", "“Online” in Mongolian is…", "Online =", ["онлайнаар", "офлайнаар", "хөдөөр"], 0),
  ],
);

const causativeLga = L(
  "causative-lga-technology",
  "-лга and having things done",
  "-лга: хийлгэх, хийлгүүлэх",
  "Say you had something repaired, printed or installed by someone.",
  "Хэн нэгэнд засуулах, хэвлүүлэх гэх мэт хийлгэх.",
  17,
  [
    T(
      "Having something done",
      "Хийлгэх",
      "To say you had something done by someone else, use the causative: засуулах (to have repaired), хэвлүүлэх (to have printed), суулгуулах (to have installed), шалгуулах (to have checked). Би утсаа засуулсан. (I had my phone repaired.) Эмч надад цусны шинжилгээ хийлгэсэн. (The doctor had me do a blood test.)\n\nNote: -уул (хэвлүүлэх) after consonant stems; -лга after vowel stems (угаалгах, хийлгэх, тайлбарлуулах). The person who does the job is not named, or is in -д/-аар: Мэргэжилтнээр засуулсан. (I had it repaired by an expert.)",
      "Бусдаар юм хийлгэхдээ хүргэх төлөв хэрэглэнэ: засуулах, хэвлүүлэх, суулгуулах, шалгуулах. Би утсаа засуулсан. Эмч надад цусны шинжилгээ хийлгэсэн.\n\n-уул нь гийгүүлэгчээр төгссөн үндэст (хэвлүүлэх); -лга нь эгшгээр төгссөн үндэст (угаалгах, хийлгэх). Хийсэн хүнийг -аар/-ээр хэлж болно: Мэргэжилтнээр засуулсан.",
    ),
    T(
      "Compare: passive and causative",
      "Үйлийн төлөв ба хүргэх төлөв",
      "Passive: Утас засагдсан. (The phone has been repaired.) Causative: Би утсаа засуулсан. (I had the phone repaired.) Active: Тэр утсыг заслаа. (He repaired the phone.) Notice who the subject is in each case. In many technology contexts you will use the causative: Принтерээр хэвлүүлсэн. (I had it printed on a printer.)",
      "Үйлийн төлөв: Утас засагдсан. Хүргэх төлөв: Би утсаа засуулсан. Идэвхтэй: Тэр утсыг заслаа. Өгүүлбэр тус бүр дэх эзнийг анзаараарай.",
    ),
  ],
  [
    v("засах", "zasakh", "to repair"),
    v("засуулах", "zasuulakh", "to have repaired"),
    v("хэвлэх", "khevlekh", "to print"),
    v("хэвлүүлэх", "khevlüülekh", "to have printed"),
    v("суулгах", "suulgakh", "to install"),
    v("шалгах", "shalgakh", "to check"),
    v("шалгуулах", "shalguulakh", "to have checked"),
    v("гэмтэх", "gemtekh", "to be damaged"),
  ],
  [
    ex("Би утсаа засуулсан.", "Bi utsaa zasuulsan.", "I had my phone repaired."),
    ex("Тэр баримтаа хэвлүүлсэн.", "Ter barimtaa khevlüülsen.", "She had her documents printed."),
    ex("Энэ программыг суулгуулах хэрэгтэй.", "Ene programmyg suulguulakh kheregtei.", "This program needs to be installed (by someone)."),
  ],
  [
    Q("q1", "“I had my phone repaired” is…", "“Би утсаа ___” нөх.", ["засуулсан", "засагдсан", "засдаг"], 0),
    Q("q2", "The causative of хэвлэх is…", "Хэвлэх-ийн хүргэх хэлбэр…", ["хэвлүүлэх", "хэвлэгдэх", "хэвлэгч"], 0),
    Q("q3", "Passive means…", "Үйлийн төлөв нь…", ["the thing is done", "I make someone do it", "I always do it"], 0),
  ],
);

const modalBaikh = L(
  "modal-baikh-bololtoi",
  "Probability: байх and бололтой",
  "Таамаглал: байх, бололтой",
  "Express probability and impressions.",
  "Магадлал, сэтгэгдэл илэрхийлэх.",
  17,
  [
    T(
      "байх: probably",
      "байх: магадгүй",
      "The particle байх at the end of a sentence (after a verb in -х or a statement) expresses probability: Тэр ирэх байх. (He will probably come.) Одоо хэдэн цаг болсон байх? (What time might it be now?) It is also used in questions, softly: Тэр хаана байх бол? (I wonder where he is.)\n\nPast probability: Тэр ирсэн байх. (He has probably come.)",
      "Өгүүлбэрийн төгсгөлд орох байх нь магадлал илэрхийлнэ: Тэр ирэх байх. Одоо хэдэн цаг болсон байх? Асуултад: Тэр хаана байх бол?\n\nӨнгөрсөн: Тэр ирсэн байх.",
    ),
    T(
      "бололтой: it seems",
      "бололтой: зэрэг",
      "бололтой means “it seems, apparently”, based on something you see: Бороо орсон бололтой. (It seems it has rained.) Тэр ядарсан бололтой. (He seems tired.) Энэ компьютер эвдэрсэн бололтой. (This computer seems broken.)\n\nCompare: байх = my guess; бололтой = I see signs; гэнэ = I heard.",
      "бололтой нь харсан шинж тэмдгээс гарсан дүгнэлт: Бороо орсон бололтой. Тэр ядарсан бололтой. Энэ компьютер эвдэрсэн бололтой.\n\nХарьцуул: байх = таамаг; бололтой = шинж тэмдэг; гэнэ = сонссон.",
    ),
  ],
  [
    v("магадгүй", "magadgüi", "maybe, perhaps"),
    v("бололтой", "bololtoi", "it seems"),
    v("ядрах", "yadrakh", "to be tired"),
    v("эвдрэх", "evdrekh", "to break (intransitive)"),
    v("мэдээж", "medeezh", "of course"),
    v("шинж", "shinj", "sign, symptom"),
    v("таамаглах", "taamaglakh", "to guess"),
    v("хэдэн цаг", "kheden tsag", "what time"),
  ],
  [
    ex("Тэр ирэх байх.", "Ter irekh baikh.", "He will probably come."),
    ex("Бороо орсон бололтой.", "Boroo orson bololtoi.", "It seems it has rained."),
    ex("Энэ компьютер эвдэрсэн бололтой.", "Ene kompyuter evdersen bololtoi.", "This computer seems broken."),
  ],
  [
    Q("q1", "“It seems he is tired” is…", "“It seems he is tired” =", ["Тэр ядарсан бололтой.", "Тэр ядрах гэнэ.", "Тэр ядарсан гэж."], 0),
    Q("q2", "байх expresses…", "байх …илэрхийлнэ", ["probability", "command", "gratitude"], 0),
    Q("q3", "Based on visible signs, use…", "Харсан шинжээс дүгнэхэд…", ["бололтой", "байх", "гэнэ"], 0),
  ],
);

const techSupport = L(
  "tech-support-dialogue",
  "Dialogue: calling tech support",
  "Харилцан яриа: тусламжийн утас",
  "A customer asks for help with a problem.",
  "Үйлчлүүлэгч асуудлаа ярьж тусламж авах яриа.",
  17,
  [
    T(
      "Тусламжийн төв",
      "Тусламжийн төв",
      "Ажилтан: Сайн байна уу, танд юугаар туслах вэ?\nҮйлчлүүлэгч: Сайн байна уу. Миний интернэт ажиллахгүй байна.\nАжилтан: Төхөөрөмж асаалттай байна уу?\nҮйлчлүүлэгч: Тийм, асаалттай байна. Гэвч гэрэл улаан болчихсон.\nАжилтан: Тэгвэл төхөөрөмжөө унтраагаад арван секундийн дараа дахин асааж үзээрэй.\nҮйлчлүүлэгч: За, одоо хийлээ. Ажиллаж байна шиг байна.\nАжилтан: Сайн байна. Дахин асуудал гарвал надтай холбогдоорой.\nҮйлчлүүлэгч: Баярлалаа!\n\nEnglish gist: A customer's internet isn't working; the red light is on. The agent asks them to switch the device off, wait ten seconds, and switch it on again. It works. The agent tells them to call again if there is another problem.",
      "Ажилтан: Сайн байна уу, танд юугаар туслах вэ?\nҮйлчлүүлэгч: Сайн байна уу. Миний интернэт ажиллахгүй байна.\nАжилтан: Төхөөрөмж асаалттай байна уу?\nҮйлчлүүлэгч: Тийм, асаалттай байна. Гэвч гэрэл улаан болчихсон.\nАжилтан: Тэгвэл төхөөрөмжөө унтраагаад арван секундийн дараа дахин асааж үзээрэй.\nҮйлчлүүлэгч: За, одоо хийлээ. Ажиллаж байна шиг байна.\nАжилтан: Сайн байна. Дахин асуудал гарвал надтай холбогдоорой.\nҮйлчлүүлэгч: Баярлалаа!",
    ),
    N(
      "Notice: -аад (унтраагаад), -ж үзэх (асааж үзээрэй), -вал (гарвал), -чих (болчихсон) and polite -оорой.",
      "Анзаар: -аад (унтраагаад), -ж үзэх (асааж үзээрэй), -вал (гарвал), -чих (болчихсон), эелдэг -оорой.",
    ),
  ],
  [
    v("тусламж", "tuslamj", "help, assistance"),
    v("асуудал", "asuudal", "problem"),
    v("гэрэл", "gerel", "light"),
    v("секунд", "sekund", "second"),
    v("холбогдох", "kholbogdokh", "to contact, to get connected"),
    v("ажиллах", "ajillakh", "to work, to function"),
    v("тэгвэл", "tegvel", "in that case"),
    v("үйлчлүүлэгч", "üilchlüülegch", "customer"),
  ],
  [
    ex("Миний интернэт ажиллахгүй байна.", "Minii internet ajillakhgüi baina.", "My internet is not working."),
    ex("Унтраагаад дахин асааж үзээрэй.", "Untraagaad dakhin asaaj üzeerei.", "Turn it off and try turning it on again."),
    ex("Дахин асуудал гарвал надтай холбогдоорой.", "Dakhin asuudal garval nadtai kholbogdoorei.", "If a problem arises again, contact me."),
  ],
  [
    Q("q1", "What is the customer's problem?", "Үйлчлүүлэгчийн асуудал юу вэ?", ["the internet doesn't work", "the phone is lost", "the bill is wrong"], 0),
    Q("q2", "What does the agent suggest?", "Ажилтан юу зөвлөсөн бэ?", ["switch off, wait, switch on", "buy a new device", "wait a week"], 0),
    Q("q3", "“гарвал” means…", "“Гарвал” гэдэг нь…", ["if (it) arises", "it arose", "it arises daily"], 0),
  ],
);

const module7 = mod(
  7,
  "technology",
  ["Technology", "Технологи"],
  ["Devices, the internet, causative and probability.", "Төхөөрөмж, интернэт, хийлгэх төлөв, магадлал."],
  [devices, onlineLife, causativeLga, modalBaikh, techSupport],
);

/* ───────────── Module 8: Education ───────────── */

const schoolSystem = L(
  "school-system",
  "The school system",
  "Боловсролын тогтолцоо",
  "Describe schools, grades and degrees in Mongolia.",
  "Монгол дахь сургууль, анги, зэргийг тайлбарлах.",
  15,
  [
    T(
      "Stages of education",
      "Боловсролын шатлал",
      "In Mongolia children attend цэцэрлэг (kindergarten), then бүрэн дунд сургууль (general school, grades 1–12), then коллеж or их сургууль (college or university). Degrees: бакалавр (bachelor), магистр (master), доктор (doctorate). The school year starts on 1 September (есдүгээр сарын нэг). Pupils are сурагч; at university they are оюутан (student).\n\nAsk: Та хаана сурдаг вэ? (Where do you study?) Та хэддүгээр ангид сурдаг вэ? (What grade are you in?) — Би есдүгээр ангид сурдаг. (I am in the ninth grade.) Ordinal numbers end in -дүгээр/-дугаар: нэгдүгээр, хоёрдугаар, гуравдугаар, дөрөвдүгээр.",
      "Хүүхэд цэцэрлэг, бүрэн дунд сургууль (1–12-р анги), дараа нь коллеж, их сургуульд суралцана. Зэрэг: бакалавр, магистр, доктор. Хичээлийн шинэ жил есдүгээр сарын нэгэнд эхэлнэ. Сурагч, оюутан.\n\nАсуух: Та хаана сурдаг вэ? Та хэддүгээр ангид сурдаг вэ? — Би есдүгээр ангид сурдаг. Дэс тооны нөхцөл -дүгээр/-дугаар: нэгдүгээр, хоёрдугаар, гуравдугаар.",
    ),
  ],
  [
    v("цэцэрлэг", "tsetserleg", "kindergarten"),
    v("дунд сургууль", "dund surguul", "secondary school"),
    v("их сургууль", "ikh surguul", "university"),
    v("оюутан", "oyutan", "university student"),
    v("сурагч", "suragch", "pupil"),
    v("анги", "angi", "class, grade"),
    v("бакалавр", "bakalavr", "bachelor"),
    v("магистр", "magistr", "master's degree"),
  ],
  [
    ex("Би есдүгээр ангид сурдаг.", "Bi esdügeer angid surdag.", "I am in the ninth grade."),
    ex("Тэр их сургуульд оюутан.", "Ter ikh surguuld oyutan.", "He is a university student."),
    ex("Хичээлийн жил есдүгээр сарын нэгэнд эхэлдэг.", "Khicheeliin jil esdügeer saryn negend ekheldeg.", "The school year begins on 1 September."),
  ],
  [
    Q("q1", "A university student is…", "Их сургуулийн сурагч…", ["оюутан", "сурагч", "багш"], 0),
    Q("q2", "“Ninth grade”", "“Ninth grade”", ["есдүгээр анги", "есөн анги", "есөөр анги"], 0),
    Q("q3", "Children go before school to…", "Сургуулиас өмнө хүүхэд…", ["цэцэрлэг", "их сургууль", "тэтгэвэр"], 0),
  ],
);

const habitualPast = L(
  "habitual-past-dag-baisan",
  "The habitual past: -даг байсан",
  "Өнгөрсөн дахь давтамж: -даг байсан",
  "Say what you used to do.",
  "“Урьд нь … байсан” гэж хэлэх.",
  17,
  [
    T(
      "Used to",
      "Урьд нь",
      "Combine -даг with байсан to say what used to happen regularly: Багадаа бид өдөр бүр морь унадаг байсан. (As children we used to ride horses every day.) Сургуульд байхдаа би их ном уншдаг байсан. (When I was at school I used to read a lot.)\n\nThe negative is -даггүй байсан: Би тэр үед кофе уудаггүй байсан. (I did not use to drink coffee then.) Useful time words: багадаа (in childhood), оюутан байхдаа (when I was a student), тэр үед (at that time), урьд нь (formerly).",
      "-даг байсан хэлбэр нь өнгөрсөн дахь давтамжийг хэлнэ: Багадаа бид өдөр бүр морь унадаг байсан. Сургуульд байхдаа би их ном уншдаг байсан.\n\nНэхэмжлэх: -даггүй байсан: Би тэр үед кофе уудаггүй байсан. Цагийн үг: багадаа, оюутан байхдаа, тэр үед, урьд нь.",
    ),
    T(
      "-даг байсан vs -сан",
      "-даг байсан ба -сан",
      "Compare: Би өчигдөр сургуульд очсон. (I went to school yesterday: single event) with Би бага байхдаа сургуульд явганаар явдаг байсан. (When I was little I used to walk to school: repeated). Use -даг байсан only for repeated or typical past behaviour.",
      "Харьцуул: Би өчигдөр сургуульд очсон (нэг удаа). Би бага байхдаа сургуульд явганаар явдаг байсан (давтагдсан). -даг байсан зөвхөн давтагддаг өнгөрсөн үйлд.",
    ),
  ],
  [
    v("багадаа", "bagadaa", "in childhood"),
    v("урьд нь", "uridni", "formerly"),
    v("тэр үед", "ter üed", "at that time"),
    v("явганаар", "yavganaar", "on foot"),
    v("өдөр бүр", "ödör bür", "every day"),
    v("хичээл", "khicheel", "lesson, class"),
    v("дүү", "düü", "younger sibling"),
    v("оюутан байхдаа", "oyutan baikhdaa", "when I was a student"),
  ],
  [
    ex("Багадаа бид морь унадаг байсан.", "Bagadaa bid mor' unadag baisan.", "As children we used to ride horses."),
    ex("Би тэр үед кофе уудаггүй байсан.", "Bi ter üed kofe uudaggüi baisan.", "I did not use to drink coffee then."),
    ex("Тэр сургуульд явганаар явдаг байсан.", "Ter surguuld yavganaar yavdag baisan.", "He used to walk to school."),
  ],
  [
    Q("q1", "“I used to read a lot” is…", "“I used to read a lot” =", ["Би их ном уншдаг байсан.", "Би их ном уншсан.", "Би их ном уншина."], 0),
    Q("q2", "Negative: “I did not use to…”", "Нэхэмжлэх:", ["-даггүй байсан", "-даг үгүй", "-сан байхгүй"], 0),
    Q("q3", "Use it for…", "Хэзээ хэрэглэх вэ?", ["repeated past behaviour", "one-time events", "future plans"], 0),
  ],
);

const studyAbroad = L(
  "studying-abroad",
  "Studying abroad and exams",
  "Гадаадад суралцах, шалгалт",
  "Talk about applications, exams and scholarships.",
  "Бүртгэл, шалгалт, тэтгэлгийн тухай ярих.",
  16,
  [
    T(
      "Applications and exams",
      "Өргөдөл, шалгалт",
      "тэтгэлэг (scholarship), өргөдөл (application), шалгалт өгөх (to take an exam), шалгалтад тэнцэх (to pass an exam), унах (to fail), дүн (grade, result), диплом (diploma), оюутны байр (dormitory), цахим хичээл (online lesson). Би Солонгост тэтгэлэгтэй сурах хүсэлтэй. (I would like to study in Korea on a scholarship.) Шалгалтад тэнцсэн. (I passed the exam.) Шалгалтад унасан. (I failed.)",
      "тэтгэлэг, өргөдөл, шалгалт өгөх, тэнцэх, унах, дүн, диплом, оюутны байр, цахим хичээл. Би Солонгост тэтгэлэгтэй сурах хүсэлтэй. Шалгалтад тэнцсэн. Шалгалтад унасан.",
    ),
    T(
      "Wanting and planning",
      "Хүсэх, төлөвлөх",
      "-х хүсэлтэй (wanting to do): Би гадаадад сурах хүсэлтэй. -х бодолтой (planning to do): Би магистр хамгаалах бодолтой. -хаар зорьсон (aiming to): Тэр эмч болохоор зорьсон. (He aimed to become a doctor.)",
      "-х хүсэлтэй: Би гадаадад сурах хүсэлтэй. -х бодолтой: Би магистр хамгаалах бодолтой. -хаар зорьсон: Тэр эмч болохоор зорьсон.",
    ),
  ],
  [
    v("тэтгэлэг", "tetgeleg", "scholarship"),
    v("өргөдөл", "örgödöl", "application"),
    v("шалгалт", "shalgalt", "exam"),
    v("тэнцэх", "tentsekh", "to pass"),
    v("унах", "unakh", "to fail (an exam); to fall"),
    v("дүн", "dün", "grade, result"),
    v("оюутны байр", "oyutny bair", "dormitory"),
    v("хамгаалах", "khamgaalakh", "to defend (a thesis); to protect"),
  ],
  [
    ex("Би гадаадад тэтгэлэгтэй сурах хүсэлтэй.", "Bi gadaadad tetgelegtei surakh khüseltei.", "I want to study abroad on a scholarship."),
    ex("Шалгалтад тэнцсэн.", "Shalgaltad tentsen.", "I passed the exam."),
    ex("Тэр магистр хамгаалах бодолтой.", "Ter magistr khamgaalakh bodoltoi.", "He plans to defend a master's thesis."),
  ],
  [
    Q("q1", "“To pass an exam” is…", "“To pass an exam” =", ["шалгалтад тэнцэх", "шалгалтад унах", "шалгалт эхлэх"], 0),
    Q("q2", "“I want to study” is…", "“I want to study” =", ["сурах хүсэлтэй", "сурсан хүсэлтэй", "сурдаг хүсэлтэй"], 0),
    Q("q3", "A scholarship is…", "Scholarship =", ["тэтгэлэг", "дүн", "хичээл"], 0),
  ],
);

const bololtoiLesson = L(
  "modal-yum-and-opinions",
  "Opinions and the word юм",
  "Санал бодол, “юм” хэлбэр",
  "Give opinions about school and learning with юм and other particles.",
  "Сургалтын талаар санал бодлоо “юм” зэргээр хэлэх.",
  16,
  [
    T(
      "юм: an explanatory statement",
      "юм: тайлбарласан өгүүлбэр",
      "At the end of a sentence юм (literally “thing”) turns a statement into a general or explanatory one: Энэ хичээл их сонирхолтой юм. (This lesson is really interesting.) Монгол хэл амаргүй юм шиг байна. (Mongolian seems not easy.) It is common in opinions and explanations, especially after -даг: Би өглөө эрт босдог юм. (I get up early, you know.)\n\nIn questions: Чи яагаад ингэсэн юм бэ? (Why did you do this?) — юм бэ is the standard way to ask “why/what is it that…”.",
      "Өгүүлбэрийн төгсгөлд орох юм нь өгүүлбэрийг тайлбар, ерөнхий дүгнэлт болгодог: Энэ хичээл их сонирхолтой юм. Би өглөө эрт босдог юм.\n\nАсуултад: Чи яагаад ингэсэн юм бэ? — “юм бэ” нь “яагаад, юу вэ” гэсэн энгийн хэлбэр.",
    ),
    T(
      "Giving opinions",
      "Санал бодол хэлэх",
      "Би бодохдоо… (I think that…), Миний бодлоор… (In my opinion…), Үнэнийг хэлэхэд… (To tell the truth…), Нэг талаас… нөгөө талаас… (On one hand… on the other…). Би ийм байх гэж бодож байна. (I think that this is so.)",
      "Миний бодлоор… Үнэнийг хэлэхэд… Нэг талаас… нөгөө талаас… Би ийм байх гэж бодож байна.",
    ),
  ],
  [
    v("санал бодол", "sanal bodol", "opinion"),
    v("миний бодлоор", "minii bodloor", "in my opinion"),
    v("нэг талаас", "neg talaas", "on one hand"),
    v("нөгөө талаас", "nögöö talaas", "on the other hand"),
    v("сонирхолтой", "sonirkholtoi", "interesting"),
    v("амархан", "amarkhan", "easy"),
    v("хэцүү", "khetsüü", "difficult"),
    v("яагаад", "yagaad", "why"),
  ],
  [
    ex("Энэ хичээл их сонирхолтой юм.", "Ene khicheel ikh sonirkholtoi yum.", "This lesson is really interesting."),
    ex("Миний бодлоор монгол хэл хэцүү биш.", "Minii bodloor mongol khel khetsüü bish.", "In my opinion Mongolian is not difficult."),
    ex("Чи яагаад ингэсэн юм бэ?", "Chi yagaad ingesen yum be?", "Why did you do this?"),
  ],
  [
    Q("q1", "“In my opinion” is…", "“In my opinion” =", ["миний бодлоор", "миний бодсон", "намайг бодох"], 0),
    Q("q2", "юм at the end of a sentence…", "Өгүүлбэр төгсгөлийн юм…", ["explains or generalises", "asks a question alone", "marks the future"], 0),
    Q("q3", "“On the other hand” is…", "“On the other hand” =", ["нөгөө талаас", "нэг талаас", "хоёр талаар"], 0),
  ],
);

const studentDialogue = L(
  "student-life-dialogue",
  "Dialogue: student life",
  "Харилцан яриа: оюутны амьдрал",
  "Two students talk about studies and plans.",
  "Хоёр оюутан суралцах, төлөвлөгөөгөө ярьж буй яриа.",
  17,
  [
    T(
      "Оюутны амьдрал",
      "Оюутны амьдрал",
      "Сараа: Чи энэ жил хэддүгээр курст сурч байна вэ?\nБаяр: Гуравдугаар курст. Сараа, чи ямар мэргэжлээр сурдаг вэ?\nСараа: Би хэл шинжлэлээр сурдаг. Багадаа би олон хэл сурахыг мөрөөддөг байсан.\nБаяр: За яахав, одоо хэд хэлтэй вэ?\nСараа: Монгол, англи, солонгос. Дараа жил Солонгост тэтгэлэгтэй сурах бодолтой байна.\nБаяр: Шалгалтад тэнцсэн үү?\nСараа: Тийм, нэгдүгээр шатыг нь тэнцсэн гэнэ лээ. Хоёрдугаар шатыг нь хавар өгнө.\nБаяр: Амжилт хүсье!\n\nEnglish gist: Two students talk. Saraa studies linguistics; as a child she dreamt of learning many languages; she speaks Mongolian, English and Korean and plans a scholarship in Korea next year. She has passed the first stage and takes the second in spring; Bayar wishes her success.",
      "Сараа: Чи энэ жил хэддүгээр курст сурч байна вэ?\nБаяр: Гуравдугаар курст. Сараа, чи ямар мэргэжлээр сурдаг вэ?\nСараа: Би хэл шинжлэлээр сурдаг. Багадаа би олон хэл сурахыг мөрөөддөг байсан.\nБаяр: За яахав, одоо хэд хэлтэй вэ?\nСараа: Монгол, англи, солонгос. Дараа жил Солонгост тэтгэлэгтэй сурах бодолтой байна.\nБаяр: Шалгалтад тэнцсэн үү?\nСараа: Тийм, нэгдүгээр шатыг нь тэнцсэн. Хоёрдугаар шатыг нь хавар өгнө.\nБаяр: Амжилт хүсье!",
    ),
    N(
      "Spot: -даг байсан (мөрөөддөг байсан), -х бодолтой (сурах бодолтой), -сан (тэнцсэн) and the ordinals нэгдүгээр, хоёрдугаар.",
      "Анзаар: -даг байсан (мөрөөддөг байсан), -х бодолтой (сурах бодолтой), -сан (тэнцсэн), дэс тоо нэгдүгээр, хоёрдугаар.",
    ),
  ],
  [
    v("курс", "kurs", "year of study"),
    v("хэл шинжлэл", "khel shinjlel", "linguistics"),
    v("мөрөөдөх", "möröödökh", "to dream (of)"),
    v("шат", "shat", "stage, step"),
    v("амжилт", "amjilt", "success"),
    v("хавар", "khavar", "spring"),
    v("мэргэжил", "mergejil", "profession, major"),
    v("дараа жил", "daraa jil", "next year"),
  ],
  [
    ex("Би гуравдугаар курст сурч байна.", "Bi gurvandugaar kurst suraj baina.", "I am in the third year."),
    ex("Багадаа олон хэл сурахыг мөрөөддөг байсан.", "Bagadaa olon khel surakhyg mörööddög baisan.", "As a child I used to dream of learning many languages."),
    ex("Амжилт хүсье!", "Amjilt khüsie!", "I wish you success!"),
  ],
  [
    Q("q1", "What does Saraa study?", "Сараа юу сурдаг вэ?", ["linguistics", "law", "medicine"], 0),
    Q("q2", "What does she plan for next year?", "Дараа жил юу төлөвлөж байна?", ["study in Korea", "move to Gobi", "start work"], 0),
    Q("q3", "Her childhood dream:", "Багадаа юу мөрөөддөг байсан?", ["learn many languages", "become a rider", "become a pilot"], 0),
  ],
);

const module8 = mod(
  8,
  "education",
  ["Education", "Боловсрол"],
  ["School life, habitual past, opinions and plans.", "Сургуулийн амьдрал, өнгөрсөн давтамж, санал бодол, төлөвлөгөө."],
  [schoolSystem, habitualPast, studyAbroad, bololtoiLesson, studentDialogue],
);

/* ───────────── Module 9: Customs ───────────── */

const festivals = L(
  "naadam-and-tsagaan-sar",
  "Naadam and Tsagaan Sar",
  "Наадам, Цагаан сар",
  "Describe the main Mongolian festivals.",
  "Монголчуудын гол баяруудыг тайлбарлах.",
  16,
  [
    T(
      "Naadam",
      "Наадам",
      "Naadam (Наадам) is the national festival held in July: «Эрийн гурван наадам» (three manly games): бөх (wrestling), сур харваа (archery) and морин уралдаан (horse racing). In Ulaanbaatar the opening takes place at the National Stadium. Winners get titles such as аварга (champion) and арслан (lion). Foods: хуушуур (fried meat pie), бууз (steamed dumplings).",
      "Наадам нь долдугаар сард болдог үндэсний баяр. «Эрийн гурван наадам»: бөх, сур харвах, морь уралдах. Улаанбаатарт нээлт Үндэсний цэнгэлдэх хүрээлэнд болно. Ялагч нь аварга, арслан цол авна. Хуушуур, бууз иддэг.",
    ),
    T(
      "Tsagaan Sar",
      "Цагаан сар",
      "Цагаан сар (White Moon) is the lunar new year, in January or February. The eve is битүүн (the last night of the year), when the family gathers for a big meal. On the first day people greet elders with зол өргөх (the traditional greeting) and exchange gifts: Амар байна уу? Elders answer: Амар амар! Hosts serve хонины мах, бууз, ааруул, цагаан идээ, and the stacked festive pastry ул боов.\n\nTraditional greetings: Сар шинэдээ мэнд хүргэе! (Happy New Year!), Амар байна уу? (Are you in peace?)",
      "Цагаан сар нь хавар, өвлийн зааг дахь сар шинийн баяр. Битүүний орой гэр бүлээрээ цуглаж хоол хийнэ. Шинийн нэгэнд ахмадыг золгож, бэлэг солилцоно: Амар байна уу? — Амар амар! Хонины мах, бууз, цагаан идээ, ул боов гаргана.\n\nМэндчилгээ: Сар шинэдээ мэнд хүргэе! Амар байна уу?",
    ),
  ],
  [
    v("наадам", "naadam", "Naadam festival"),
    v("бөх", "bökh", "wrestling; wrestler"),
    v("сур харваа", "sur kharvaa", "archery"),
    v("морин уралдаан", "morin uraldaan", "horse racing"),
    v("Цагаан сар", "Tsagaan sar", "Lunar New Year"),
    v("битүүн", "bitüün", "New Year's Eve"),
    v("золгох", "zolgokh", "to greet (on Tsagaan Sar)"),
    v("ул боов", "ul boov", "festive pastry"),
  ],
  [
    ex("Наадам долдугаар сард болдог.", "Naadam doldugaar sard boldog.", "Naadam takes place in July."),
    ex("Цагаан сарын битүүнд гэр бүлээрээ цуглардаг.", "Tsagaan saryn bitüünd ger büleeree tsuglardag.", "On Tsagaan Sar eve the family gathers."),
    ex("Сар шинэдээ мэнд хүргэе!", "Sar shineedee mend khürgie!", "Happy Lunar New Year!"),
  ],
  [
    Q("q1", "Naadam includes…", "Наадамд ордог…", ["wrestling, archery, horse racing", "skiing, boxing", "swimming"], 0),
    Q("q2", "Битүүн is…", "Битүүн гэдэг нь…", ["the eve of the New Year", "the first day", "a food"], 0),
    Q("q3", "A greeting on Tsagaan Sar:", "Цагаан сарын мэндчилгээ:", ["Амар байна уу?", "Баяртай!", "Яаж байна?"], 0),
  ],
);

const honorifics = L(
  "honorific-vocabulary",
  "Honorific vocabulary: бие, мэнд",
  "Хүндэтгэлийн үг хэллэг: бие, мэнд",
  "Use respectful words for people you honour.",
  "Хүндлэх хүнд зориулсан үг хэллэгийг хэрэглэх.",
  17,
  [
    T(
      "бие and мэнд",
      "Бие, мэнд",
      "Two words appear in many respectful greetings. бие (body, person) in Бие сайн уу? (Are you well? literally “Is the body good?”) is more polite than Чи сайн уу? For a very respected person (a lama, an elder) you may hear их бие (“great body”): Их биеийн мэнд? (Is your Reverence well?). Мэнд (well-being, health) appears in: Мэнд үү? (Well?), Мэнд хүргэе (Let me convey my greetings), Мэндчилье.\n\nНасны хүндэтгэл: ахмад хүн (elder), эрхэм (honourable), хүндэт (respected), гуай (polite title after a name), та (formal you) instead of чи.",
      "Хоёр үг ихэнх хүндэтгэлтэй мэндчилгээнд байдаг. Бие: Бие сайн уу? — Чи сайн уу?-аас илүү хүндэтгэлтэй. Сахилгат, настны хувьд “их бие”: Их биеийн мэнд? Мэнд: Мэнд үү? Мэнд хүргэе. Мэндчилье.\n\nНасны хүндлэл: ахмад хүн, эрхэм, хүндэт, гуай, та.",
    ),
    T(
      "Everyday respect",
      "Өдөр тутмын хүндлэл",
      "Instead of үхэх (to die) one says нас барах (to pass away). For giving gifts to elders use барих: Бэлэг барилаа. (I presented a gift.) For asking permission: Зөвшөөрнө үү? (May I?) For thanks: Гүн талархал илэрхийлье. (I express deep gratitude.)",
      "Үхэх гэхийн оронд нас барах. Ахмадад бэлэг барих. Зөвшөөрөл: Зөвшөөрнө үү? Талархал: Гүн талархал илэрхийлье.",
    ),
  ],
  [
    v("бие", "bie", "body; person (honorific)"),
    v("мэнд", "mend", "health, well-being"),
    v("мэндчилэх", "mendchilekh", "to greet"),
    v("нас барах", "nas barakh", "to pass away"),
    v("ахмад", "akhmad", "elder"),
    v("барих", "barikh", "to present (to someone honoured)"),
    v("зөвшөөрөх", "zövshöörökh", "to allow, to agree"),
    v("талархал", "talarkhal", "gratitude"),
  ],
  [
    ex("Таны бие сайн уу?", "Tanii bie sain uu?", "Are you well? (respectful)"),
    ex("Танд мэнд хүргэе.", "Tand mend khürgie.", "Let me convey my greetings to you."),
    ex("Ахмад хүндээ бэлэг барилаа.", "Akhmad khündee beleg barilaa.", "I presented a gift to the elder."),
  ],
  [
    Q("q1", "A respectful way to ask “Are you well?”", "Хүндэтгэлтэй асуулт:", ["Таны бие сайн уу?", "Чи сайн уу?", "Яаж байна?"], 0),
    Q("q2", "“Нас барах” is a polite way to say…", "“Нас барах” гэдэг нь…", ["to pass away", "to retire", "to grow old"], 0),
    Q("q3", "Мэнд means…", "Мэнд гэдэг нь…", ["well-being, health", "money", "road"], 0),
  ],
);

const giftsVisits = L(
  "gifts-and-visits",
  "Gifts, visits and hospitality",
  "Бэлэг, айлчлал, зочломтгой зан",
  "Know what to do when you visit a ger or give a gift.",
  "Айлд очиж, бэлэг өгөх ёс.",
  16,
  [
    T(
      "Visiting a ger",
      "Гэрт зочлох",
      "When you enter a ger: do not step on the threshold (босго), enter quietly, do not lean on the pillars, and accept tea with both hands or the right hand supported by the left. The usual greeting is Сайн байна уу? Сайн сууж байна уу? (Are you sitting well?) The host replies Сайн, сайн! Guests are always offered цай (milk tea), аарц, ааруул.\n\nGifts: take a small gift (бэлэг), such as sweets, a bottle or fruit. Give with both hands: Энийг танд бэлэг болгон авчирлаа. (I brought this as a gift for you.)",
      "Гэрт орохдоо босгыг гишгэхгүй, тулгуур багананд налахгүй, тайван орно. Цай, хүнсийг баруун гараараа (зүүн гараар түшиж) хүлээж авна. Мэндчилгээ: Сайн байна уу? Сайн сууж байна уу? — Сайн, сайн! Зочинд цай, аарц, ааруул өгнө.\n\nБэлэг: чихэр, жимс гэх мэт. Хоёр гараараа өгнө: Энийг танд бэлэг болгон авчирлаа.",
    ),
  ],
  [
    v("босго", "bosgo", "threshold"),
    v("бэлэг", "beleg", "gift"),
    v("зочин", "zochin", "guest"),
    v("зочломтгой", "zochlomtgoi", "hospitable"),
    v("цай", "tsai", "tea"),
    v("аарц", "aarts", "dried curd"),
    v("хүлээн авах", "khüleen avakh", "to receive"),
    v("гишгэх", "gishgekh", "to step on"),
  ],
  [
    ex("Босгыг гишгэж болохгүй.", "Bosgyg gishgej bolokhgüi.", "You must not step on the threshold."),
    ex("Цайг хоёр гараараа авлаа.", "Tsaig khoyor gararaa avlaa.", "I took the tea with both hands."),
    ex("Энийг танд бэлэг болгон авчирлаа.", "Eniig tand beleg bolgon avchirlaa.", "I brought this as a gift for you."),
  ],
  [
    Q("q1", "Do not…", "Хийхгүй зүйл:", ["step on the threshold", "accept tea", "greet the host"], 0),
    Q("q2", "A guest is offered…", "Зочинд өгдөг:", ["tea", "a bill", "a ticket"], 0),
    Q("q3", "“Бэлэг” is…", "Бэлэг =", ["gift", "guest", "gate"], 0),
  ],
);

const particles = L(
  "particles-yum-shuu-daa-l",
  "Particles: шүү, даа, л, юм",
  "Сул үгс: шүү, даа, л, юм",
  "Use sentence particles to sound natural.",
  "Сул үгсээр яриагаа байгалийн болгох.",
  18,
  [
    T(
      "шүү and даа",
      "Шүү ба даа",
      "шүү emphasises or reminds in a friendly way: Бүү март шүү! (Don't forget, OK!) Хурдан ир шүү. (Come quickly, mind you.) даа/дээ softens or expresses feeling: Яасан сайхан байна даа! (How lovely it is!) За даа. (Well, OK then.) Гэж бодож байна даа. (I rather think so.)",
      "шүү нь найрсаг сануулга: Бүү март шүү! Хурдан ир шүү. даа/дээ нь зөөлрүүлэх, мэдрэмж илэрхийлэх: Яасан сайхан байна даа! За даа.",
    ),
    T(
      "л and юм",
      "Л ба юм",
      "л (“just, precisely, only”) singles something out: Би л мэднэ. (Only I know.) Энэ л сайн. (This one is the best.) Тэгэхээр л эхэлье. (Let's start with that.) юм at the end explains: Тэр ингэж хэлсэн юм. (He did say so, you see.) Remember: these particles belong to spoken Mongolian; do not use all of them in formal writing.",
      "л нь онцлон заана: Би л мэднэ. Энэ л сайн. юм нь тайлбарлана: Тэр ингэж хэлсэн юм. Эдгээр сул үг нь ярианы хэлэнд; албан бичигт бүгдийг нь хэрэглэдэггүй.",
    ),
  ],
  [
    v("шүү", "shüü", "friendly emphasis particle"),
    v("даа", "daa", "softening particle"),
    v("л", "l", "just, precisely"),
    v("юм", "yum", "explanatory particle"),
    v("бүү", "büü", "don't (prohibitive)"),
    v("март", "mart", "forget (imperative stem)"),
    v("яасан", "yasan", "how (exclamatory)"),
    v("сайхан", "saikhan", "nice, lovely"),
  ],
  [
    ex("Бүү март шүү!", "Büü mart shüü!", "Don't forget, OK!"),
    ex("Яасан сайхан байна даа!", "Yasan saikhan baina daa!", "How lovely it is!"),
    ex("Би л мэднэ.", "Bi l medne.", "Only I know."),
    ex("Тэр ингэж хэлсэн юм.", "Ter ingej khelsen yum.", "He did say so."),
  ],
  [
    Q("q1", "Friendly reminder particle:", "Найрсаг сануулгын сул үг:", ["шүү", "л", "бол"], 0),
    Q("q2", "“Only I know” is…", "“Only I know” =", ["Би л мэднэ.", "Би бол мэднэ.", "Би мэднэ гэнэ."], 0),
    Q("q3", "даа expresses…", "даа нь…", ["softening / feeling", "negation", "past tense"], 0),
  ],
);

const tsagaanSarReading = L(
  "tsagaan-sar-reading",
  "Reading: Tsagaan Sar at grandmother's",
  "Уншлага: Цагаан сар эмээ дээр",
  "A narrative using habitual past and particles.",
  "Өнгөрсөн дахь давтамж, сул үг орсон өгүүллэг.",
  17,
  [
    T(
      "Цагаан сар",
      "Цагаан сар",
      "Багадаа бид Цагаан сараар эмээ дээрээ очдог байсан. Битүүний орой бүгд цугларч, ээж маань бууз хийдэг, аав маань ул боов засдаг байсан. Шинийн нэгний өглөө эрт босоод шинэ дээлээ өмсөөд, ахмад хүмүүстээ золгодог байлаа. Эмээ маань “Амар байна уу, миний хүү!” гэж хэлээд бэлэг өгдөг байсан. Одоо эмээ бие муудсан гэж сонссон, гэхдээ бид зун заавал очно гэж найдаж байна.\n\nEnglish gist: As children we used to go to grandmother's for Tsagaan Sar. On the eve everyone gathered; mum made dumplings and dad set up the festive pastry. On New Year's morning we dressed in a new deel and greeted the elders. Grandmother said “Are you in peace, my boy!” and gave gifts. I now hear she is not well, but we hope to visit in summer.",
      "Багадаа бид Цагаан сараар эмээ дээрээ очдог байсан. Битүүний орой бүгд цугларч, ээж маань бууз хийдэг, аав маань ул боов засдаг байсан. Шинийн нэгний өглөө эрт босоод шинэ дээлээ өмсөөд, ахмад хүмүүстээ золгодог байлаа. Эмээ маань “Амар байна уу, миний хүү!” гэж хэлээд бэлэг өгдөг байсан. Одоо эмээ бие муудсан гэж сонссон, гэхдээ бид зун заавал очно гэж найдаж байна.",
    ),
  ],
  [
    v("эмээ", "emee", "grandmother"),
    v("дээл", "deel", "deel (traditional robe)"),
    v("бууз", "buuz", "steamed dumpling"),
    v("засах", "zasakh", "to prepare, to fix"),
    v("золгох", "zolgokh", "to greet"),
    v("цугларах", "tsuglarakh", "to gather"),
    v("шинэ", "shine", "new"),
    v("заавал", "zaaval", "without fail"),
  ],
  [
    ex("Багадаа бид эмээ дээрээ очдог байсан.", "Bagadaa bid emee deeree ochdog baisan.", "As children we used to go to grandmother's."),
    ex("Ээж маань бууз хийдэг байсан.", "Eej maani buuz khiideg baisan.", "My mum used to make dumplings."),
    ex("Эмээ бие муудсан гэж сонссон.", "Emee bie muudsan gej sonsson.", "I heard grandmother is unwell."),
  ],
  [
    Q("q1", "Who made dumplings?", "Бууз хэн хийдэг байсан бэ?", ["mum", "dad", "the grandmother"], 0),
    Q("q2", "What did people wear on New Year's day?", "Шинийн нэгэнд юу өмсдөг байсан бэ?", ["a new deel", "a uniform", "work clothes"], 0),
    Q("q3", "What does the narrator hope?", "Өгүүлэгч юу найдаж байна вэ?", ["to visit in summer", "to move abroad", "to sell the house"], 0),
  ],
);

const module9 = mod(
  9,
  "customs",
  ["Customs and traditions", "Заншил, ёс заншил"],
  ["Festivals, honorific language, gifts and sentence particles.", "Баяр, хүндэтгэлийн үг, бэлэг, сул үгс."],
  [festivals, honorifics, giftsVisits, particles, tsagaanSarReading],
);

/* ───────────── Module 10: Etiquette, proverbs and review ───────────── */

const registerLesson = L(
  "formal-and-everyday-register",
  "Formal and everyday register",
  "Албан ба энгийн хэлний хэв шинж",
  "Choose between чи and та, and between everyday and formal endings.",
  "Чи, та болон албан, энгийн хэлбэрийг ялгах.",
  17,
  [
    T(
      "чи or та",
      "Чи эсвэл та",
      "Use та (formal “you”) with elders, strangers, teachers, officials and customers; use чи with close friends, family of your age and children. Using чи to an elder is rude. When speaking about a respected person use polite forms: Багш ирлээ (The teacher has arrived) rather than Багш ирсэн. In writing and on air use та: Та бүхэнд мэндчилье. (Greetings to you all.)\n\nVerb endings differ too. Everyday: Явъя. Явна. Formal: Явъя? / Явна уу? / Явахыг хүсье. Imperatives: Орж ир (to a friend) vs Орж ирээрэй / Орж ирнэ үү (polite).",
      "Ахмад, танихгүй хүн, багш, албаны хүн, үйлчлүүлэгчид “та”-аар, дотны найз, нас чацуу хамаатан, хүүхдэд “чи”-ээр хандана. Ахмадад “чи” гэх нь бүдүүлэг. Хүндэтгэх хүний тухай эелдэг хэлбэр: Багш ирлээ. Бичгийн болон нэвтрүүлгийн хэлэнд “та”: Та бүхэнд мэндчилье.\n\nНөхцөл ч өөр: Энгийн: Явъя. Явна. Албан: Явна уу? Явахыг хүсье. Тушаал: Орж ир (найзад) — Орж ирээрэй / Орж ирнэ үү (эелдэг).",
    ),
    T(
      "Polite requests",
      "Эелдэг хүсэлт",
      "Ranked from casual to very polite: Өгөөч (friend) → Өгнө үү (polite) → Өгөхгүй юу? (softened) → Өгөхийг хүсье (formal, written). Examples: Цонхоо хаа. → Цонхоо хаагаарай. → Цонхоо хаагаач? → Цонхоо хаахыг хүсье. Use та with the polite forms, and never чи with formal requests.",
      "Энгийнээс маш эелдэг хүртэл: Өгөөч (найзад) → Өгнө үү (эелдэг) → Өгөхгүй юу? (зөөлрүүлсэн) → Өгөхийг хүсье (албан бичиг). Эелдэг хэлбэртэй “та”-г хэрэглэнэ.",
    ),
  ],
  [
    v("та", "ta", "you (formal)"),
    v("чи", "chi", "you (informal)"),
    v("эелдэг", "eeldeg", "polite"),
    v("албан", "alban", "official, formal"),
    v("энгийн", "engiin", "ordinary, informal"),
    v("хандах", "khandakh", "to address (someone)"),
    v("бүдүүлэг", "büdüüleg", "rude"),
    v("хүсэлт", "khüselt", "request"),
  ],
  [
    ex("Та хаанаас ирсэн бэ?", "Ta khaanaas irsen be?", "Where are you from? (formal)"),
    ex("Орж ирээрэй.", "Orj ireerei.", "Please come in."),
    ex("Энэ файлыг илгээж өгнө үү?", "Ene failyg ilgeej ögnö üü?", "Could you please send this file?"),
    ex("Цонхоо хаахыг хүсье.", "Tsonkhoo khaakhyg khüsie.", "We ask you to close the window (formal)."),
  ],
  [
    Q("q1", "To an elder you say…", "Ахмад хүнд…", ["та", "чи", "тэр"], 0),
    Q("q2", "The most formal request:", "Хамгийн албан хүсэлт:", ["Өгөхийг хүсье.", "Өгөөч.", "Өг."], 0),
    Q("q3", "“Орж ирээрэй” is…", "“Орж ирээрэй” нь…", ["polite", "very rude", "past tense"], 0),
  ],
);

const proverbs = L(
  "proverbs-zuir-tsetsen-ug",
  "Proverbs: зүйр цэцэн үг",
  "Зүйр цэцэн үг",
  "Learn and use Mongolian proverbs.",
  "Монгол зүйр цэцэн үгийг сурч хэрэглэх.",
  17,
  [
    T(
      "Why proverbs matter",
      "Зүйр цэцэн үг",
      "Mongolians love proverbs (зүйр цэцэн үг, нүүдэлчдийн мэргэн үг). People insert them in speeches and conversation to back up an idea. Learn these:\n\n• Зуун сонссоноос нэг үзсэн дээр. (Seeing once is better than hearing a hundred times.)\n• Долоо хэмжиж нэг огтол. (Measure seven times, cut once.)\n• Ганц мод гал болдоггүй, ганц хүн айл болдоггүй. (A single tree does not make a fire; a single person does not make a household.)\n• Багын сургаал чулуунд сийлсэн мэт. (A childhood lesson is like carving in stone.)\n• Хүн бол хүний толь. (A person is another's mirror.)\n\nNote the grammar: -сноос (comparison with a past participle), -дог/-даггүй (general truths), мэт (like).",
      "Монголчууд зүйр цэцэн үгэнд дуртай; үгэндээ, яриандаа санаагаа батлахдаа хэрэглэдэг. Эдгээрийг сураарай:\n\n• Зуун сонссоноос нэг үзсэн дээр.\n• Долоо хэмжиж нэг огтол.\n• Ганц мод гал болдоггүй, ганц хүн айл болдоггүй.\n• Багын сургаал чулуунд сийлсэн мэт.\n• Хүн бол хүний толь.\n\nХэл зүй: -сноос (харьцуулалт), -дог/-даггүй (ерөнхий үнэн), мэт (шиг).",
    ),
    N(
      "These proverbs are written from common usage; some have variant wordings. A Mongolian teacher should confirm exact versions before publication.",
      "Эдгээр зүйр цэцэн үг нь түгээмэл хэрэглээнээс сонгосон; хувилбартай байж болно. Нийтлэхээс өмнө монгол багшаар баталгаажуулна.",
    ),
  ],
  [
    v("зүйр цэцэн үг", "züir tsetsen üg", "proverb"),
    v("мэргэн", "mergen", "wise"),
    v("сургаал", "surgaal", "teaching, advice"),
    v("чулуу", "chuluu", "stone"),
    v("сийлэх", "siilekh", "to carve"),
    v("толь", "toli", "mirror"),
    v("огтлох", "ogtlokh", "to cut"),
    v("хэмжих", "khemjikh", "to measure"),
  ],
  [
    ex("Зуун сонссоноос нэг үзсэн дээр.", "Zuun sonssoonoos neg üzsen deer.", "Seeing once is better than hearing a hundred times."),
    ex("Долоо хэмжиж нэг огтол.", "Doloo khemjij neg ogtol.", "Measure seven times, cut once."),
    ex("Хүн бол хүний толь.", "Khün bol khünii toli.", "A person is another's mirror."),
  ],
  [
    Q("q1", "“Measure seven times, cut once.”", "Долоо ___ нэг огтол.", ["хэмжиж", "хэмжсэн", "хэмжихээр"], 0),
    Q("q2", "Proverb =", "Proverb =", ["зүйр цэцэн үг", "намтар", "мэдээ"], 0),
    Q("q3", "“A single tree does not make a fire” compares…", "“Ганц мод гал болдоггүй” юуг хэлж байна?", ["one person alone is not enough", "wood is cheap", "fire is dangerous"], 0),
  ],
);

const review = L(
  "b1-grammar-review",
  "Grammar review: participles and converbs",
  "Хэл зүйн давтлага",
  "Gather everything from the course in one place.",
  "Бүх хэл зүйг нэг дор давтах.",
  20,
  [
    T(
      "Participles",
      "Үйлт нэр",
      "-сан/-сэн/-сон/-сөн: finished action (уншсан ном). -х: future/purpose (унших ном). -даг/-дэг/-дог/-дөг: habit (малчдын иддэг хоол). -аа/-ээ (байгаа): ongoing state (уншиж байгаа хүн). Negative -аагүй: ирээгүй хүн. Habitual past: -даг байсан. Reported: -гэж хэлсэн/гэнэ.",
      "-сан: дууссан (уншсан ном). -х: ирээдүй/зорилго (унших ном). -даг: давтамж (малчдын иддэг хоол). -ж байгаа: үргэлжилж буй (уншиж байгаа хүн). Нэхэмжлэх -аагүй. Өнгөрсөн давтамж: -даг байсан. Дамжуулсан яриа: гэж хэлсэн / гэнэ.",
    ),
    T(
      "Converbs and derivation",
      "Нөхцөлт үйл, үг бүтээх",
      "-ж/-ч: manner, sequence. -аад: after. -тал: until. -вал: if. -хлаар: whenever. -саар: continuing. -нгуут: as soon as. Passive -гд (хаагдах), causative -уул/-лга (засуулах, хийлгэх). Derivation: -лах (тайлбарлах), -чин (малчин), -гч (уншигч). Particles: байх (probably), бололтой (it seems), юм, шүү, даа, л.",
      "-ж: арга, дараалал. -аад: дараа. -тал: хүртэл. -вал: хэрвээ. -хлаар: болгонд. -саар: үргэлжлэх. -нгуут: ормогц. Үйлийн төлөв: -гд, хүргэх: -уул/-лга. Үг бүтээх: -лах, -чин, -гч. Сул үг: байх, бололтой, юм, шүү, даа, л.",
    ),
  ],
  [
    v("давтах", "davtakh", "to review, to repeat"),
    v("дүрэм", "dürem", "rule"),
    v("нөхцөл", "nökhtsöl", "suffix; condition"),
    v("үйлт нэр", "üilt ner", "participle"),
    v("нөхцөлт үйл", "nökhtsölt üil", "converb"),
    v("үг бүтээх", "üg büteekh", "word formation"),
    v("тодотгол", "todotgol", "attribute, modifier"),
    v("жишээ", "jishee", "example"),
  ],
  [
    ex("Миний уншсан ном маш сонирхолтой.", "Minii unshsan nom mash sonirkholtoi.", "The book I read is very interesting."),
    ex("Хэрвээ ирвэл надад мэдэгдээрэй.", "Khervee irvel nadad medegdeerei.", "If you come, let me know."),
    ex("Тэр ирнэ гэж хэлсэн.", "Ter irne gej khelsen.", "He said he would come."),
    ex("Утсаа засуулсан.", "Utsaa zasuulsan.", "I had my phone repaired."),
  ],
  [
    Q("q1", "“Until” converb:", "“Until” нөхцөл:", ["-тал", "-аад", "-вал"], 0),
    Q("q2", "“Habit” participle:", "“Habit” үйлт нэр:", ["-даг", "-сан", "-х"], 0),
    Q("q3", "“Ordinary reader” as agent noun:", "“Reader” (уншигч) аль дагавраар бүтсэн бэ?", ["-гч", "-чин", "-лах"], 0),
    Q("q4", "“Whenever”:", "“Болгонд”:", ["-хлаар", "-тал", "-саар"], 0),
  ],
);

const practiceReading = L(
  "b1-practice-reading",
  "Reading: a letter from the countryside",
  "Уншлага: хөдөөнөөс ирсэн захидал",
  "A longer text that revisits the whole course.",
  "Бүх хичээлийн агуулгыг нэгтгэсэн урт өгүүлэмж.",
  20,
  [
    T(
      "Захидал",
      "Захидал",
      "Эрхэм Дулмаа гуай, сайн байна уу? Би одоо Архангай аймагт эмээ дээрээ байна. Өчигдөр бид морь унаж, ойролцоох ууланд очсон. Цаг агаар сайхан байсан ч шөнө салхи ихсэнэ гэнэ. Эмээ маань өглөө бүр эрт босож, үнээ саадаг, би түүнтэй хамт туслахыг хичээдэг. Багадаа ийм амьдралыг мөрөөддөг байсан. Миний бодлоор хөдөөний амьдрал хотынхоос амар биш ч илүү сайхан юм. Чамайг ирвэл маш их баярлана. Утсаар нэг залгаарай. Хүндэтгэсэн, Болор.\n\nEnglish gist: Bolor writes a letter from her grandmother's place in Arkhangai: she rode horses to a nearby mountain, the weather was fine, the grandmother gets up early to milk cows, Bolor remembers dreaming of such a life. She thinks country life is not easier than city life but better, and invites her friend to visit and call her.",
      "Эрхэм Дулмаа гуай, сайн байна уу? Би одоо Архангай аймагт эмээ дээрээ байна. Өчигдөр бид морь унаж, ойролцоох ууланд очсон. Цаг агаар сайхан байсан ч шөнө салхи ихсэнэ гэнэ. Эмээ маань өглөө бүр эрт босож, үнээ саадаг, би түүнтэй хамт туслахыг хичээдэг. Багадаа ийм амьдралыг мөрөөддөг байсан. Миний бодлоор хөдөөний амьдрал хотынхоос амар биш ч илүү сайхан юм. Чамайг ирвэл маш их баярлана. Утсаар нэг залгаарай. Хүндэтгэсэн, Болор.",
    ),
    N(
      "Find: -сан (очсон), -даг (саадаг), -даг байсан (мөрөөддөг байсан), гэнэ, -вал (ирвэл), -аарай (залгаарай), a formal opening and closing.",
      "Ол: -сан (очсон), -даг (саадаг), -даг байсан, гэнэ, -вал (ирвэл), -аарай (залгаарай), албан эхлэл, төгсгөл.",
    ),
  ],
  [
    v("ойролцоох", "oiroltsookh", "nearby"),
    v("үнээ", "ünee", "cow"),
    v("саах", "saakh", "to milk"),
    v("хичээх", "khicheekh", "to try, to strive"),
    v("залгах", "zalgakh", "to call (phone)"),
    v("хот", "khot", "city"),
    v("хөдөөний амьдрал", "khödöönii am'dral", "country life"),
    v("ихсэх", "ikhsekh", "to increase"),
  ],
  [
    ex("Өчигдөр бид морь унаж, ууланд очсон.", "Öchigdör bid mor' unaj, uuland ochson.", "Yesterday we rode horses to the mountain."),
    ex("Эмээ өглөө бүр үнээ саадаг.", "Emee öglöö bür ünee saadag.", "Grandmother milks the cow every morning."),
    ex("Чамайг ирвэл маш их баярлана.", "Chamaig irvel mash ikh bayarlana.", "If you come, I'll be very glad."),
  ],
  [
    Q("q1", "Where is Bolor writing from?", "Болор хаанаас бичиж байна вэ?", ["Arkhangai", "Ulaanbaatar", "Dornod"], 0),
    Q("q2", "What does her grandmother do each morning?", "Эмээ нь өглөө бүр юу хийдэг вэ?", ["milks cows", "goes to work", "sleeps late"], 0),
    Q("q3", "What does Bolor ask Dulmaa to do?", "Болор Дулмаагаас юу гуйсан бэ?", ["call", "write a letter", "buy a ticket"], 0),
  ],
);

const assessmentQs: QuizQuestion[] = [
  Q("q1", "Choose the correct participle: “the letter Bold wrote”", "Зөв хэлбэрийг сонго: “Болдын бичсэн захидал”", ["Болдын бичсэн захидал", "Болдыг бичдэг захидал", "Болдтой бичсэн захидал"], 0),
  Q("q2", "Habit: “Herders get up early.”", "Давтамж:", ["Малчид эрт босдог.", "Малчид эрт босно.", "Малчид эрт босоо."], 0),
  Q("q3", "“until you come”", "“Чамайг ирэх хүртэл”", ["чамайг ирэтэл", "чамайг ирвэл", "чамайг ирээд"], 0),
  Q("q4", "“As soon as I arrived I called.”", "“Ирмэгц залгасан”", ["Би ирэнгүүт залгасан.", "Би ирэтэл залгасан.", "Би ирвэл залгасан."], 0),
  Q("q5", "Passive of хаах:", "Хаах-ын үйлийн төлөв:", ["хаагдах", "хаалгах", "хаадаг"], 0),
  Q("q6", "“I had my phone repaired.”", "“Би утсаа ___”", ["засуулсан", "засагдсан", "заслаа"], 0),
  Q("q7", "Hearsay: “They say it will snow.”", "“Цас орно ___”", ["гэнэ", "гэж", "бололтой"], 0),
  Q("q8", "“It seems he is tired.”", "“Тэр ядарсан ___”", ["бололтой", "гэнэ", "шүү"], 0),
  Q("q9", "Used to: “As a child I used to ride horses.”", "“Багадаа би морь ___”", ["унадаг байсан", "унасан", "унана"], 0),
  Q("q10", "Respectful “Are you well?”", "Хүндэтгэлтэй асуулт:", ["Таны бие сайн уу?", "Чи сайн уу?", "Яаж байна?"], 0),
];

const assessment = L(
  "b1-assessment",
  "B1 assessment",
  "B1 шатны шалгалт",
  "Ten questions to check your B1 Mongolian.",
  "B1 шатны мэдлэгээ шалгах арван асуулт.",
  25,
  [
    T(
      "How the assessment works",
      "Шалгалтын тухай",
      "This is a ten-question review of the whole course: participles (-сан, -х, -даг), converbs (-ж, -аад, -тал, -вал, -нгуут), passive and causative, reported speech, hearsay, modal particles and register. Answer each question; a score of 60% or more shows you have mastered the B1 level. You can retake the quiz as often as you like.",
      "Энэ нь бүх сургалтыг хамарсан арван асуулттай шалгалт: үйлт нэр (-сан, -х, -даг), нөхцөлт үйл (-ж, -аад, -тал, -вал, -нгуут), үйлийн төлөв, хүргэх төлөв, дамжуулсан яриа, гэнэ, сул үг, хэлний хэв шинж. 60%-иас дээш авбал B1 түвшинг эзэмшсэн гэж үзнэ. Дахин оролдож болно.",
    ),
  ],
  [
    v("шалгалт", "shalgalt", "exam"),
    v("түвшин", "tüvshin", "level"),
    v("дүн", "dün", "score, result"),
    v("амжилт", "amjilt", "success"),
    v("дахин", "dakhin", "again"),
    v("эзэмших", "ezemshikh", "to master"),
  ],
  [
    ex("Таны амжилтыг хүсье!", "Tanii amjiltyg khüsie!", "We wish you success!"),
    ex("Дахин оролдож болно.", "Dakhin orolzhoj bolno.", "You can try again."),
    ex("Шалгалтад тэнцсэн.", "Shalgaltad tentsen.", "I passed the exam."),
  ],
  assessmentQs,
);

const module10 = mod(
  10,
  "etiquette-proverbs-review",
  ["Etiquette, proverbs and review", "Ёс зүй, зүйр цэцэн үг, давтлага"],
  ["Register, proverbs, review and the final assessment.", "Хэлний хэв шинж, зүйр цэцэн үг, давтлага, эцсийн шалгалт."],
  [registerLesson, proverbs, review, practiceReading, assessment],
);

export const mongolianB1Part2: Module[] = [module6, module7, module8, module9, module10];
