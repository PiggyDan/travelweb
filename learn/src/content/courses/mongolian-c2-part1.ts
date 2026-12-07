import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, q, quiz, text } from "./build";

/*
 * Mongolian — C2 (Mastery), modules 1–5.
 *
 * DRAFT CONTENT: must be checked by a qualified Mongolian teacher.
 */

const v = (mn: string, latin: string, en: string): VocabularyItem => ({ mn, latin, en });
const ex = (mn: string, latin: string, en: string) => ({ mn, latin, en });

const T = (te: string, tm: string, be: string, bm: string): LessonBlock => text(bi(te, tm), bi(be, bm));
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

/* ───────────── Module 1: Nuance and the honorific system ───────────── */

const connotation = L(
  "c2-connotation",
  "Synonyms and connotation",
  "Ойролцоо утгатай үг ба утгын өнгө",
  "Choose between near-synonyms by tone, register and attitude.",
  "Ойролцоо үгсийг өнгө, хэв маяг, хандлагаар нь ялгаж сонгох.",
  22,
  [
    T(
      "Same meaning, different colour",
      "Нэг утга, өөр өнгө",
      "At C2 the question is no longer “what does it mean?” but “what does it suggest?”. Many Mongolian ideas have a neutral, a positive and a negative word. Speaking: ярих (neutral), өгүүлэх (literary, to narrate), донгосох (to babble, negative), чалчих (to chatter, negative). Looking: харах (neutral), ширтэх (to stare), ажих (to observe carefully), сонжих (to eye suspiciously). Thin: туранхай (thin, neutral), гонзгор (slender, positive), ясархаг (bony, negative). Brave: зоригтой (brave), баатарлаг (heroic), даварсан (reckless, presumptuous).",
      "C2 түвшинд “ямар утгатай вэ?” биш “юуг илтгэж байна вэ?” гэдэг асуулт чухал. Олон ойлголт төвийг сахисан, эерэг, сөрөг гэсэн үгтэй. Ярих: ярих, өгүүлэх (уран зохиолын), донгосох, чалчих (сөрөг). Харах: харах, ширтэх, ажих, сонжих. Туранхай: туранхай, гонзгор (эерэг), ясархаг (сөрөг). Зоригтой: зоригтой, баатарлаг, даварсан.",
    ),
    T(
      "Choosing the right word",
      "Зөв үгийг сонгох",
      "Ask three questions: 1. Who is speaking to whom? 2. Is the context written or spoken, formal or casual? 3. What attitude do I want to show? Compare: Тэр их ярьдаг. (He talks a lot.) Тэр их чалчдаг. (He chatters too much: critical.) Тэр уран яриатай. (He is eloquent: praise.) A C2 speaker also notices when others choose a loaded word and can name it: Та “даварсан” гэж хэлсэн нь хэтэрхий хатуу санагдлаа. (Calling it “reckless” seemed too harsh.)",
      "Гурван асуулт тавь: 1. Хэн хэнд хандаж байна? 2. Бичгийн уу, ярианы уу, албан уу, энгийн үү? 3. Ямар хандлага илэрхийлэх вэ? Харьцуул: Тэр их ярьдаг. Тэр их чалчдаг. Тэр уран яриатай. C2 түвшний хүн бусдын сонгосон өнгөтэй үгийг анзаарч нэрлэж чадна: Та “даварсан” гэж хэлсэн нь хэтэрхий хатуу санагдлаа.",
    ),
  ],
  [
    v("утгын өнгө", "utgiin öngö", "connotation"),
    v("ойролцоо утгатай үг", "oiroltsoo utgatai üg", "near-synonym"),
    v("чалчих", "chalchikh", "to chatter"),
    v("ширтэх", "shirtekh", "to stare"),
    v("ажих", "ajikh", "to observe closely"),
    v("уран яриатай", "uran yariatai", "eloquent"),
    v("даварсан", "davarsan", "reckless, presumptuous"),
    v("гонзгор", "gonzgor", "slender"),
  ],
  [
    ex("Тэр хүмүүсийг ажиж суув.", "Ter khümüüsiig ajij suuv.", "He sat observing the people."),
    ex("Битгий над руу ширтээд бай.", "Bitgii nad ruu shirteed bai.", "Stop staring at me."),
    ex("Илтгэгч маш уран яриатай хүн байлаа.", "Iltgegch mash uran yariatai khün bailaa.", "The speaker was a very eloquent person."),
    ex("Ийм шийдвэр гаргасан нь даварсан алхам байв.", "Iim shiidver gargasan n' davarsan alkham baiv.", "Making such a decision was a reckless step."),
  ],
  [
    Q("q1", "Which word for speaking is negative?", "Ярихын аль үг нь сөрөг өнгөтэй вэ?", ["чалчих", "өгүүлэх", "ярих"], 0),
    Q("q2", "“To observe closely” is…", "“To observe closely” гэдэг нь…", ["ажих", "ширтэх", "сонжих"], 0),
    Q("q3", "Which word praises someone's speech?", "Аль үг хүний яриаг магтах вэ?", ["уран яриатай", "донгосох", "чалчдаг"], 0),
    Q("q4", "даварсан suggests…", "“Даварсан” юуг илтгэх вэ?", ["recklessness, overstepping", "modest courage", "fear"], 0),
  ],
);

const honorificVerbs = L(
  "c2-honorific-vocabulary",
  "The honorific vocabulary",
  "Хүндэтгэлийн үгс",
  "Special verbs and nouns used for elders, guests and high-ranking people.",
  "Ахмад, зочин, өндөр албан тушаалтанд хэрэглэх тусгай үг.",
  23,
  [
    T(
      "Honorific verbs",
      "Хүндэтгэлийн үйл үг",
      "Mongolian has a set of words that replace ordinary ones when you speak about a respected person. Ирэх (to come) → морилох (to arrive, honour us): Ерөнхийлөгч морилов. Идэх, уух (to eat, drink) → зооглох: Цайгаа зооглоорой. Унтах (to sleep) → амрах, нойрсох. Өгөх (to give) → соёрхох (to grant, for a ruler or high person). Үхэх (to die) → нас барах (neutral polite), өөд болох (respectful), таалал төгсөх (for a lama or great person).",
      "Монгол хэлэнд хүндтэй хүний тухай ярихад энгийн үгийн оронд хэрэглэдэг үгс бий. Ирэх → морилох: Ерөнхийлөгч морилов. Идэх, уух → зооглох: Цайгаа зооглоорой. Унтах → амрах, нойрсох. Өгөх → соёрхох (хаан, дээд хүний хувьд). Үхэх → нас барах, өөд болох, таалал төгсөх (лам, агуу хүний хувьд).",
    ),
    T(
      "Honorific nouns",
      "Хүндэтгэлийн нэр",
      "Some body and life words have respectful equivalents: нас (age) → нас сүүдэр: Таны нас сүүдэр хэд вэ? (May I ask your age? said to an elder). Нэр (name) → алдар: Таны алдрыг хэн гэдэг вэ? (What is your honoured name?). Гэр (home) → өргөө. Бие (body) is used for health: Бие тань сайн уу? Using these with peers sounds stiff or ironic; using ordinary words for an elder can sound rude.",
      "Зарим нэр хүндэтгэлийн хувилбартай: нас → нас сүүдэр: Таны нас сүүдэр хэд вэ? Нэр → алдар: Таны алдрыг хэн гэдэг вэ? Гэр → өргөө. Бие (эрүүл мэнд): Бие тань сайн уу? Эдгээрийг үе тэнгийнхэнтэйгээ хэрэглэвэл хөшүүн эсвэл ёгтой сонсогдоно; ахмад хүнд энгийн үг хэрэглэвэл бүдүүлэг сонсогдож болно.",
    ),
  ],
  [
    v("морилох", "morilokh", "to arrive (honorific)"),
    v("зооглох", "zooglokh", "to eat, drink (honorific)"),
    v("нойрсох", "noirsokh", "to sleep (honorific)"),
    v("соёрхох", "soyorkhokh", "to grant (honorific)"),
    v("өөд болох", "ööd bolokh", "to pass away (respectful)"),
    v("таалал төгсөх", "taalal tögsökh", "to pass away (lama, great person)"),
    v("нас сүүдэр", "nas süüder", "age (honorific)"),
    v("алдар", "aldar", "name (honorific); fame"),
  ],
  [
    ex("Хүндэт зочид морилжээ.", "Khündet zochid moriljee.", "The honoured guests have arrived."),
    ex("Аав аа, хоолоо зооглооч.", "Aav aa, khooloo zooglooch.", "Father, please have your meal."),
    ex("Өвөө маань өнгөрсөн жил өөд болсон.", "Övöö maan' öngörsön jil ööd bolson.", "My grandfather passed away last year."),
    ex("Таны алдрыг хэн гэдэг вэ?", "Tanii aldriig khen gedeg ve?", "What is your honoured name?"),
  ],
  [
    Q("q1", "The honorific of ирэх is…", "“Ирэх”-ийн хүндэтгэлийн хэлбэр…", ["морилох", "зооглох", "нойрсох"], 0),
    Q("q2", "Which expression is used for the death of a great lama?", "Агуу ламын нас барсныг юу гэх вэ?", ["таалал төгсөх", "үхэх", "унах"], 0),
    Q("q3", "How do you politely ask an elder's age?", "Ахмад хүний насыг эелдэгээр яаж асуух вэ?", ["Таны нас сүүдэр хэд вэ?", "Чи хэдэн настай вэ?", "Хэдтэй юм бэ?"], 0),
    Q("q4", "Using honorifics with close friends sounds…", "Ойр дотны найзтай хүндэтгэлийн үг хэрэглэвэл…", ["stiff or ironic", "perfectly natural", "childish"], 0),
  ],
);

const humbleSpeech = L(
  "c2-humble-speech",
  "Humble speech and deference",
  "Даруу хэллэг ба хүндлэл",
  "Lower yourself to raise others: айлтгах, бараалхах, өчих.",
  "Өөрийгөө даруу болгон бусдыг өргөх: айлтгах, бараалхах, өчих.",
  21,
  [
    T(
      "Humble verbs",
      "Даруу үйл үг",
      "The other side of honorifics is humility about yourself. Айлтгах (to report or say respectfully to a superior): Сайд танд айлтгая. Бараалхах (to pay a visit to a superior, an elder or a sacred person): Багшдаа бараалхлаа. Өчих (to say humbly, classical): Би өчье. Гуйх (to ask, beg) and хүсэх (to request) are often softened: Гуйя, … (I beg you …). Introducing yourself modestly: Миний бие … (lit. “my body”, I, formal humble), бяцхан бэлэг (a small gift, said of your own gift).",
      "Хүндэтгэлийн нөгөө тал нь өөрийгөө даруу болгох. Айлтгах: Сайд танд айлтгая. Бараалхах: Багшдаа бараалхлаа. Өчих (сонгодог): Би өчье. Гуйх, хүсэх: Гуйя, … Өөрийгөө даруугаар танилцуулах: Миний бие …, бяцхан бэлэг (өөрийн бэлгийг).",
    ),
    T(
      "Deference in daily life",
      "Өдөр тутмын хүндлэл",
      "At Tsagaan Sar the younger person greets the elder with the arms beneath the elder's (зөөлгөх): the junior supports the senior. Gifts and bowls are offered with the right hand, the left supporting the elbow. In speech, deference appears as: та (never чи) to elders, -на уу/-нэ үү, -аач/-ээч with та, and avoiding direct refusal: Би бодож үзье. (Let me think about it.) Боломжтой бол … (If possible …).",
      "Цагаан сард залуу хүн ахмадын гарыг доороос нь дэмжин золгоно. Бэлэг, аяга таваг баруун гараар өгч, зүүн гараараа тохойгоо түшнэ. Ярианд хүндлэл: ахмадад “та” (хэзээ ч “чи” биш), -на уу/-нэ үү, “та”-тай -аач/-ээч, шууд татгалзахаас зайлсхийх: Би бодож үзье. Боломжтой бол …",
    ),
  ],
  [
    v("айлтгах", "ailtgakh", "to report respectfully"),
    v("бараалхах", "baraalkhakh", "to pay respects to a superior"),
    v("өчих", "öchikh", "to say humbly (classical)"),
    v("миний бие", "minii biye", "I (humble, formal)"),
    v("бяцхан", "byatskhan", "small, humble"),
    v("золгох", "zolgokh", "to greet (at Tsagaan Sar)"),
    v("даруу", "daruu", "humble, modest"),
  ],
  [
    ex("Ажлын явцыг сайдад айлтгав.", "Ajliin yavtsiig saidad ailtgav.", "The progress of the work was reported to the minister."),
    ex("Цагаан сараар бид ахмадууддаа бараалхдаг.", "Tsagaan saraar bid akhmaduuddaa baraalkhdag.", "At Tsagaan Sar we pay our respects to the elders."),
    ex("Бяцхан бэлэг барья.", "Byatskhan beleg barya.", "Please accept this small gift."),
    ex("Миний бие энэ байгууллагад арван жил ажиллаж байна.", "Minii biye ene baiguullagad arvan jil ajillaj baina.", "I have been working at this organisation for ten years."),
  ],
  [
    Q("q1", "“To pay respects to a superior” is…", "“To pay respects” гэдэг нь…", ["бараалхах", "морилох", "зооглох"], 0),
    Q("q2", "How do you describe your own gift modestly?", "Өөрийн бэлгийг яаж даруугаар нэрлэх вэ?", ["бяцхан бэлэг", "үнэтэй бэлэг", "гайхалтай бэлэг"], 0),
    Q("q3", "Which is a polite indirect refusal?", "Аль нь эелдэг шууд бус татгалзал вэ?", ["Би бодож үзье.", "Үгүй ээ, болохгүй.", "Хэрэггүй."], 0),
    Q("q4", "At Tsagaan Sar, whose arms are on top during the greeting?", "Цагаан сарын золголтод хэний гар дээр байх вэ?", ["the elder's", "the younger person's", "it does not matter"], 0),
  ],
);

const euphemism = L(
  "c2-euphemism",
  "Euphemism and tact",
  "Зөөлрүүлсэн хэллэг ба эелдэг байдал",
  "Speak about death, illness, money and failure tactfully.",
  "Үхэл, өвчин, мөнгө, бүтэлгүйтлийн тухай эелдэгээр ярих.",
  21,
  [
    T(
      "Sensitive topics",
      "Эмзэг сэдэв",
      "Mongolian avoids naming bad things directly. Death: бурхан болох (to become a Buddha, pass away), хорвоогийн мөнх бусыг үзүүлэх (to show the impermanence of the world, formal obituary language). Illness: бие муудах (to fall ill), лам эмчид үзүүлэх. Pregnancy: хүүхэдтэй болох гэж байна, бие давхар (lit. “body doubled”, pregnant). Money problems: хэцүүхэн байгаа (things are a little tight). Dismissal: ажлаас чөлөөлөх (to release from work, i.e. to dismiss).",
      "Монгол хэлэнд муу зүйлийг шууд нэрлэхээс зайлсхийдэг. Үхэл: бурхан болох, хорвоогийн мөнх бусыг үзүүлэх (эмгэнэлийн албан хэл). Өвчин: бие муудах. Жирэмслэлт: хүүхэдтэй болох гэж байна, бие давхар. Мөнгөний бэрхшээл: хэцүүхэн байгаа. Ажлаас халах: ажлаас чөлөөлөх.",
    ),
    T(
      "Condolences and bad news",
      "Эмгэнэл ба муу мэдээ",
      "To express condolence: Эмгэнэл илэрхийлье. (I express my condolences.) Гүн эмгэнэл илэрхийлж байна. Сэтгэл санаагаа чангалаарай. (Stay strong.) To deliver bad news gently: Харамсалтай нь … (Unfortunately …), Хэлэхэд хэцүү байна, гэхдээ … (It is hard to say, but …). Superstition also shapes speech: some people avoid praising a baby directly, saying instead муухай юм аа (what an ugly thing) to protect it from bad luck.",
      "Эмгэнэл илэрхийлэх: Эмгэнэл илэрхийлье. Гүн эмгэнэл илэрхийлж байна. Сэтгэл санаагаа чангалаарай. Муу мэдээг зөөлөн дамжуулах: Харамсалтай нь …, Хэлэхэд хэцүү байна, гэхдээ … Шүтлэг ч ярианд нөлөөлдөг: зарим хүн нялх хүүхдийг шууд магтахгүй, харин “муухай юм аа” гэж хэлж муу юмнаас хамгаалдаг.",
    ),
  ],
  [
    v("бурхан болох", "burkhan bolokh", "to pass away (euphemism)"),
    v("бие давхар", "biye davkhar", "pregnant (euphemism)"),
    v("бие муудах", "biye muudakh", "to fall ill"),
    v("ажлаас чөлөөлөх", "ajlaas chölöölökh", "to dismiss (euphemism)"),
    v("эмгэнэл", "emgenel", "condolence"),
    v("харамсалтай нь", "kharamsaltai n'", "unfortunately"),
    v("мөнх бус", "mönkh bus", "impermanence"),
  ],
  [
    ex("Эмээ нь өнгөрсөн өвөл бурхан болсон.", "Emee n' öngörsön övöl burkhan bolson.", "Her grandmother passed away last winter."),
    ex("Гэр бүлд тань гүн эмгэнэл илэрхийлье.", "Ger büld tan' gün emgenel ilerkhiilye.", "I express my deep condolences to your family."),
    ex("Харамсалтай нь таны өргөдлийг хүлээн авах боломжгүй байна.", "Kharamsaltai n' tanii örgödliig khüleen avakh bolomjgüi baina.", "Unfortunately we are unable to accept your application."),
    ex("Тэр одоо бие давхар болохоор их ядардаг.", "Ter odoo biye davkhar bolokhoor ikh yadardag.", "She gets very tired now because she is pregnant."),
  ],
  [
    Q("q1", "Which is a euphemism for dying?", "Аль нь үхлийн зөөлрүүлсэн хэллэг вэ?", ["бурхан болох", "бие давхар", "чөлөөлөх"], 0),
    Q("q2", "бие давхар means…", "“Бие давхар” гэдэг нь…", ["pregnant", "overweight", "very ill"], 0),
    Q("q3", "How do you offer condolences?", "Эмгэнэлээ хэрхэн илэрхийлэх вэ?", ["Эмгэнэл илэрхийлье.", "Баяр хүргэе!", "Амжилт хүсье!"], 0),
    Q("q4", "ажлаас чөлөөлөх is a polite way to say…", "“Ажлаас чөлөөлөх” нь юуг эелдэгээр хэлэх вэ?", ["to dismiss someone", "to give a holiday", "to promote someone"], 0),
  ],
);

const preciseConnectors = L(
  "c2-precise-connectors",
  "Fine distinctions: ба, болон, бөгөөд, буюу, эсвэл",
  "Нарийн ялгаа: ба, болон, бөгөөд, буюу, эсвэл",
  "Use the small connecting words with full precision.",
  "Холбоос үгсийг бүрэн нарийвчлалтай хэрэглэх.",
  22,
  [
    T(
      "“And” and “or”",
      "“Ба” болон “буюу”",
      "ба and болон both join nouns: ном ба дэвтэр, багш болон сурагчид. болон is slightly more formal and common in lists. бөгөөд joins clauses or adds a further statement about the same subject: Тэр эмч бөгөөд зохиолч. (He is a doctor and also a writer.) Хот том бөгөөд хөл хөдөлгөөн ихтэй. буюу means “or, that is, in other words” and often introduces an equivalent: Их Монгол Улс буюу Монголын эзэнт гүрэн. эсвэл is a true alternative: цай эсвэл кофе.",
      "“Ба”, “болон” нэрийг холбоно: ном ба дэвтэр, багш болон сурагчид. “Болон” арай албан, жагсаалтад түгээмэл. “Бөгөөд” өгүүлбэр холбох, эсвэл нэг өгүүлэгдэхүүний тухай нэмэлт мэдээлэл нэмнэ: Тэр эмч бөгөөд зохиолч. Хот том бөгөөд хөл хөдөлгөөн ихтэй. “Буюу” нь ихэвчлэн ижил утгатай нэрийг оруулна: Их Монгол Улс буюу Монголын эзэнт гүрэн. “Эсвэл” бол жинхэнэ сонголт: цай эсвэл кофе.",
    ),
    T(
      "зэрэг, гэх мэт, тухайлбал",
      "зэрэг, гэх мэт, тухайлбал",
      "зэрэг closes a complete or representative list: Улаанбаатар, Дархан, Эрдэнэт зэрэг хотууд (cities such as UB, Darkhan and Erdenet). гэх мэт (etc., and so on) signals the list is open: ном, дэвтэр гэх мэт. тухайлбал opens examples after a general statement. Mistakes such as ба joining two full sentences (prefer бөгөөд or -ж) or буюу used for a real choice (prefer эсвэл) mark a text as non-native at C2.",
      "“Зэрэг” бүрэн буюу төлөөлөх жагсаалтыг хаана: Улаанбаатар, Дархан, Эрдэнэт зэрэг хотууд. “Гэх мэт” жагсаалт нээлттэй гэдгийг заана: ном, дэвтэр гэх мэт. “Тухайлбал” ерөнхий санааны дараа жишээ нээнэ. Хоёр бүтэн өгүүлбэрийг “ба”-гаар холбох (“бөгөөд”, -ж илүү), жинхэнэ сонголтод “буюу” хэрэглэх (“эсвэл” илүү) зэрэг алдаа C2 түвшинд гадаад хүний бичвэр гэдгийг илтгэнэ.",
    ),
  ],
  [
    v("ба", "ba", "and (nouns)"),
    v("болон", "bolon", "and (formal, lists)"),
    v("бөгөөд", "bögööd", "and also (clauses)"),
    v("буюу", "buyu", "or, that is"),
    v("эсвэл", "esvel", "or (alternative)"),
    v("зэрэг", "zereg", "such as (closed list)"),
    v("гэх мэт", "gekh met", "etc., and so on"),
  ],
  [
    ex("Тэр багш бөгөөд орчуулагч.", "Ter bagsh bögööd orchuulagch.", "She is a teacher and also a translator."),
    ex("Их Монгол Улс буюу Монголын эзэнт гүрэн 1206 онд байгуулагдсан.", "Ikh Mongol Uls buyu Mongoliin ezent güren 1206 ond baiguulagdsan.", "The Great Mongol State, that is, the Mongol Empire, was founded in 1206."),
    ex("Цай эсвэл кофе уух уу?", "Tsai esvel kofe uukh uu?", "Will you drink tea or coffee?"),
    ex("Хурал, сургалт, үзэсгэлэн зэрэг арга хэмжээ болно.", "Khural, surgalt, üzesgelen zereg arga khemjee bolno.", "Events such as meetings, trainings and exhibitions will take place."),
  ],
  [
    Q("q1", "Which word offers a real alternative?", "Аль үг жинхэнэ сонголтыг илэрхийлэх вэ?", ["эсвэл", "буюу", "бөгөөд"], 0),
    Q("q2", "Complete: Тэр эмч ___ зохиолч.", "Нөхөж бич: Тэр эмч ___ зохиолч.", ["бөгөөд", "эсвэл", "зэрэг"], 0),
    Q("q3", "Which signals an open list?", "Аль нь нээлттэй жагсаалтыг заах вэ?", ["гэх мэт", "зэрэг", "буюу"], 0),
    Q("q4", "буюу in “Их Монгол Улс буюу …” means…", "“Их Монгол Улс буюу …”-д “буюу” нь…", ["that is, in other words", "but", "because"], 0),
  ],
);

const module1 = mod(
  1,
  "nuance-and-honorifics",
  ["Nuance and the honorific system", "Утгын нарийн ялгаа ба хүндэтгэл"],
  ["Connotation, honorific and humble speech, euphemism and precise connectors.", "Утгын өнгө, хүндэтгэлийн ба даруу хэллэг, зөөлрүүлсэн хэллэг, нарийн холбоос."],
  [connotation, honorificVerbs, humbleSpeech, euphemism, preciseConnectors],
);

/* ───────────── Module 2: Idioms ───────────── */

const headIdioms = L(
  "c2-idioms-head-face",
  "Idioms of the head and face",
  "Толгой, нүүртэй холбоотой хэлц үг",
  "Fixed expressions with толгой, нүүр, нүд, ам, чих.",
  "Толгой, нүүр, нүд, ам, чихтэй холбоотой тогтвортой хэллэг.",
  22,
  [
    T(
      "Common idioms",
      "Түгээмэл хэлц",
      "хэлц үг (idioms) are fixed phrases whose meaning is not the sum of their words. Head and face: толгой эргэх (to feel dizzy; to be bewildered), тархиа гашилгах (to rack one's brains, lit. “make the brain sour”), нүүр улайх (to blush, feel ashamed), нүүр тал харах (to show favouritism, lit. “look at faces”), нүдний цөцгий шиг хайрлах (to cherish like the apple of one's eye, lit. “cream of the eye”), чих тавих (to listen attentively, lit. “put the ear”), ам алдах (to let something slip, to promise rashly), хэл амаа ололцох (to come to an understanding), ам уралдах (to quarrel).",
      "Хэлц үг гэдэг нь утга нь үгсийн нийлбэр биш тогтвортой хэллэг. Толгой, нүүр: толгой эргэх, тархиа гашилгах, нүүр улайх, нүүр тал харах, нүдний цөцгий шиг хайрлах, чих тавих, ам алдах, хэл амаа ололцох, ам уралдах.",
    ),
    T(
      "Using idioms naturally",
      "Хэлцийг зохистой хэрэглэх",
      "Idioms take normal endings: Би тархиа гашилгасан ч хариуг олсонгүй. (I racked my brains but did not find the answer.) Тэр ам алдчихаад одоо харамсаж байна. (He let it slip and now regrets it.) Do not translate English idioms word for word: “to break the ice” is not мөс хагалах in this sense; say яриа эхлүүлэх or хөшүүн байдлыг зөөлрүүлэх. One well-placed idiom sounds native; several in a row sound like a textbook.",
      "Хэлц үг энгийн нөхцөл авна: Би тархиа гашилгасан ч хариуг олсонгүй. Тэр ам алдчихаад одоо харамсаж байна. Англи хэлцийг үгчлэн бүү орчуул: “to break the ice” нь “мөс хагалах” биш, “яриа эхлүүлэх”, “хөшүүн байдлыг зөөлрүүлэх” гэнэ. Зөв газар нэг хэлц хэрэглэвэл төрөлх хэлтэн мэт, дараалан олныг хэрэглэвэл сурах бичиг шиг сонсогдоно.",
    ),
  ],
  [
    v("хэлц үг", "khelts üg", "idiom"),
    v("тархиа гашилгах", "tarkhiaa gashilgakh", "to rack one's brains"),
    v("нүүр улайх", "nüür ulaikh", "to blush, be ashamed"),
    v("нүүр тал харах", "nüür tal kharakh", "to show favouritism"),
    v("чих тавих", "chikh tavikh", "to listen attentively"),
    v("ам алдах", "am aldakh", "to let slip, promise rashly"),
    v("хэл амаа ололцох", "khel amaa ololtsokh", "to come to an understanding"),
    v("нүдний цөцгий", "nüdnii tsötsgii", "apple of one's eye"),
  ],
  [
    ex("Хүүгээ нүдний цөцгий шиг хайрладаг.", "Khüügee nüdnii tsötsgii shig khairladag.", "She cherishes her son like the apple of her eye."),
    ex("Шүүгч нүүр тал харж болохгүй.", "Shüügch nüür tal kharj bolokhgüi.", "A judge must not show favouritism."),
    ex("Бүгд түүний үгэнд чих тавив.", "Bügd tüünii ügend chikh taviv.", "Everyone listened attentively to his words."),
    ex("Хоёр тал эцэст нь хэл амаа ололцов.", "Khoyor tal etsest n' khel amaa ololtsov.", "The two sides finally came to an understanding."),
  ],
  [
    Q("q1", "тархиа гашилгах means…", "“Тархиа гашилгах” гэдэг нь…", ["to rack one's brains", "to have a headache", "to go mad"], 0),
    Q("q2", "“To show favouritism” is…", "“To show favouritism” гэдэг нь…", ["нүүр тал харах", "нүүр улайх", "чих тавих"], 0),
    Q("q3", "ам алдах means…", "“Ам алдах” гэдэг нь…", ["to let something slip", "to lose one's voice", "to eat too much"], 0),
    Q("q4", "How do you say “to break the ice” in a conversation?", "Ярианд “to break the ice”-г юу гэх вэ?", ["яриа эхлүүлэх", "мөс хагалах", "ам уралдах"], 0),
  ],
);

const heartHandIdioms = L(
  "c2-idioms-heart-hands",
  "Idioms of the heart, hands and feet",
  "Зүрх, гар, хөлтэй холбоотой хэлц",
  "Emotion and action idioms: зүрх алдах, шүдээ зуух, гар бие оролцох.",
  "Сэтгэл хөдлөл, үйлдлийн хэлц: зүрх алдах, шүдээ зуух, гар бие оролцох.",
  21,
  [
    T(
      "Emotion idioms",
      "Сэтгэл хөдлөлийн хэлц",
      "зүрх алдах (to be startled, lose heart), зүрх шимшрэх (to feel a pang of grief), сэтгэл гонсойх (to be disappointed), сэтгэл тэнийх (to feel relieved, at ease), хоолой зангирах (to choke up with emotion), шүдээ зуух (to grit one's teeth, endure), уур хүрэх (to become angry), элэг эмтрэх (to be heartbroken, lit. “the liver breaks”). The liver (элэг) is a seat of feelings in Mongolian: элгэн садан (close kin), элэг бүтэн (whole-hearted, content).",
      "Зүрх алдах, зүрх шимшрэх, сэтгэл гонсойх, сэтгэл тэнийх, хоолой зангирах, шүдээ зуух, уур хүрэх, элэг эмтрэх. Монгол хэлэнд элэг нь сэтгэлийн орон: элгэн садан, элэг бүтэн.",
    ),
    T(
      "Action idioms",
      "Үйлдлийн хэлц",
      "гар бие оролцох (to take part personally), гар татах (to withdraw, hold back), гараа угаах (to wash one's hands of something), хөл алдах (to lose one's footing; to lose control), хөл толгойгүй (chaotic, without order), толгой өндийх (to recover, get back on one's feet), нуруу тэнийх (to be relieved of a burden). These often appear in news: Компани хямралаас толгой өндийлөө. (The company has recovered from the crisis.)",
      "Гар бие оролцох, гар татах, гараа угаах, хөл алдах, хөл толгойгүй, толгой өндийх, нуруу тэнийх. Эдгээр нь мэдээнд гардаг: Компани хямралаас толгой өндийлөө.",
    ),
  ],
  [
    v("зүрх алдах", "zürkh aldakh", "to be startled"),
    v("сэтгэл гонсойх", "setgel gonsoikh", "to be disappointed"),
    v("хоолой зангирах", "khooloi zangirakh", "to choke up with emotion"),
    v("шүдээ зуух", "shüdee zuukh", "to grit one's teeth"),
    v("элэг эмтрэх", "eleg emtrekh", "to be heartbroken"),
    v("гар бие оролцох", "gar biye oroltsokh", "to take part personally"),
    v("толгой өндийх", "tolgoi öndiikh", "to recover, get back on one's feet"),
    v("хөл толгойгүй", "khöl tolgoigüi", "chaotic"),
  ],
  [
    ex("Гэнэт хаалга тачигнахад би зүрх алдав.", "Genet khaalga tachignakhad bi zürkh aldav.", "When the door suddenly slammed, I was startled."),
    ex("Ээжийнхээ тухай ярихдаа түүний хоолой зангирав.", "Eejiinkhee tukhai yarikhdaa tüünii khooloi zangirav.", "When he spoke about his mother, his voice choked up."),
    ex("Тэр шүдээ зууж байгаад ажлаа дуусгав.", "Ter shüdee zuuj baigaad ajlaa duusgav.", "She gritted her teeth and finished the work."),
    ex("Захирал төслийн ажилд гар бие оролцсон.", "Zakhiral tösliin ajild gar biye oroltsson.", "The director took part personally in the project."),
  ],
  [
    Q("q1", "элэг эмтрэх means…", "“Элэг эмтрэх” гэдэг нь…", ["to be heartbroken", "to have liver disease", "to laugh a lot"], 0),
    Q("q2", "“To recover, get back on one's feet” is…", "“To recover” хэлц нь…", ["толгой өндийх", "хөл алдах", "гар татах"], 0),
    Q("q3", "шүдээ зуух means…", "“Шүдээ зуух” гэдэг нь…", ["to grit one's teeth, endure", "to have toothache", "to bite someone"], 0),
    Q("q4", "Which idiom means “chaotic”?", "Аль хэлц “chaotic” гэсэн утгатай вэ?", ["хөл толгойгүй", "элэг бүтэн", "нуруу тэнийх"], 0),
  ],
);

const animalIdioms = L(
  "c2-animal-comparisons",
  "Animal comparisons and images",
  "Амьтантай зүйрлэсэн хэллэг",
  "Herding culture in comparisons: шиг, мэт, адил.",
  "Малчин соёл зүйрлэлд: шиг, мэт, адил.",
  20,
  [
    T(
      "The five animals and wild ones",
      "Таван хошуу мал ба зэрлэг амьтан",
      "Mongolian similes come from herding life. Хонь шиг номхон (as meek as a sheep), тэмээ шиг тэвчээртэй (as patient as a camel), бух шиг хүчтэй (as strong as a bull), үнэг шиг зальтай (as cunning as a fox), чоно шиг өлсөх (to be ravenous as a wolf), бүргэд шиг хурц нүдтэй (eagle-eyed), загас шиг дуугүй (as silent as a fish). Horses carry many positive images: хурдан морь шиг (swift as a racehorse); a capable person is sometimes praised as морь шиг хүн.",
      "Монгол зүйрлэл малчин амьдралаас гаралтай. Хонь шиг номхон, тэмээ шиг тэвчээртэй, бух шиг хүчтэй, үнэг шиг зальтай, чоно шиг өлсөх, бүргэд шиг хурц нүдтэй, загас шиг дуугүй. Морь олон эерэг дүрслэлтэй: хурдан морь шиг.",
    ),
    T(
      "шиг, мэт, адил, лугаа",
      "шиг, мэт, адил, лугаа",
      "шиг is everyday; мэт is more literary: Нар мэт гэрэлтэй. адил takes -тай/-тэй: Ээжтэйгээ адилхан. (She looks just like her mother.) In poetry the classical лугаа (with, like) still appears. A proverb from caravan life: Нохой хуцсаар, жин цуваар (The dog keeps barking, the caravan keeps moving: ignore idle criticism).",
      "“Шиг” өдөр тутмын, “мэт” уран зохиолын: Нар мэт гэрэлтэй. “Адил” -тай/-тэй авна: Ээжтэйгээ адилхан. Шүлэгт сонгодог “лугаа” гардаг. Жингийн амьдралаас гаралтай зүйр үг: Нохой хуцсаар, жин цуваар.",
    ),
  ],
  [
    v("номхон", "nomkhon", "meek, docile"),
    v("зальтай", "zal'tai", "cunning"),
    v("тэвчээртэй", "tevcheertei", "patient"),
    v("мэт", "met", "like, as (literary)"),
    v("адилхан", "adilkhan", "just like, identical"),
    v("жин", "jin", "caravan"),
    v("зүйрлэл", "züirlel", "simile, comparison"),
  ],
  [
    ex("Тэр үнэг шиг зальтай хүн.", "Ter üneg shig zal'tai khün.", "He is as cunning as a fox."),
    ex("Хүү маань аавтайгаа адилхан.", "Khüü maan' aavtaigaa adilkhan.", "My son looks just like his father."),
    ex("Ажлаасаа ирээд чоно шиг өлсөж байна.", "Ajlaasaa ireed chono shig ölsöj baina.", "I've come back from work as hungry as a wolf."),
    ex("Шүүмжлэлд бүү ач холбогдол өг: нохой хуцсаар, жин цуваар.", "Shüümjleld büü ach kholbogdol ög: nokhoi khutssaar, jin tsuvaar.", "Don't pay attention to the criticism: the dog barks, the caravan moves on."),
  ],
  [
    Q("q1", "“As cunning as a fox” is…", "“As cunning as a fox” гэдэг нь…", ["үнэг шиг зальтай", "хонь шиг номхон", "бух шиг хүчтэй"], 0),
    Q("q2", "Which comparison word is more literary?", "Аль зүйрлэлийн үг илүү уран зохиолын вэ?", ["мэт", "шиг", "адил"], 0),
    Q("q3", "Нохой хуцсаар, жин цуваар means…", "“Нохой хуцсаар, жин цуваар” гэдэг нь…", ["ignore idle criticism and carry on", "dogs are dangerous", "caravans are slow"], 0),
    Q("q4", "Which animal stands for patience?", "Аль амьтан тэвчээрийг бэлгэддэг вэ?", ["camel", "fox", "wolf"], 0),
  ],
);

const colourIdioms = L(
  "c2-colour-symbolism",
  "Colour symbolism in language",
  "Хэл дэх өнгөний бэлгэдэл",
  "White, black, blue and red in Mongolian expressions.",
  "Монгол хэллэг дэх цагаан, хар, хөх, улаан өнгө.",
  21,
  [
    T(
      "White and black",
      "Цагаан ба хар",
      "White (цагаан) means purity, goodness and good beginnings: цагаан сэтгэл (a pure, kind heart), Цагаан сар (the White Month, Lunar New Year), цагаан идээ (dairy foods), цагаан зам (a white road, a good journey: Цагаан замаар яваарай!). Black (хар) often means bad, ordinary or hidden: хар санаа (malice), хар ажил (hard manual labour), хар хүн (a layman, as opposed to a lama), хар тамхи (narcotics).",
      "Цагаан өнгө ариун байдал, сайн сайхан, сайн эхлэлийг бэлгэднэ: цагаан сэтгэл, Цагаан сар, цагаан идээ, цагаан зам: Цагаан замаар яваарай! Хар өнгө ихэвчлэн муу, энгийн, далд зүйлийг заана: хар санаа, хар ажил, хар хүн (ламаас ялгаатай энгийн хүн), хар тамхи.",
    ),
    T(
      "Blue, red and yellow",
      "Хөх, улаан, шар",
      "Blue (хөх) is the colour of the sky and eternity: Хөх Монгол (Blue Mongolia, a poetic name), Мөнх хөх тэнгэр, хөх хадаг. Red (улаан) can mean fire, the revolution (Улаанбаатар, “Red Hero”, named in 1924) or openness: улаан нүүрээрээ (barefacedly, shamelessly). Yellow (шар) is linked to Buddhism (шарын шашин, the Yellow Hat school) and to illness or envy in some phrases: шар хүрэх (to get irritated).",
      "Хөх нь тэнгэр, мөнх байдлын өнгө: Хөх Монгол, Мөнх хөх тэнгэр, хөх хадаг. Улаан нь гал, хувьсгал (1924 онд нэрлэсэн Улаанбаатар), илэрхий байдлыг илтгэнэ: улаан нүүрээрээ. Шар нь бурхны шашинтай холбоотой (шарын шашин) бөгөөд зарим хэллэгт уур, бухимдлыг илэрхийлнэ: шар хүрэх.",
    ),
  ],
  [
    v("цагаан сэтгэл", "tsagaan setgel", "pure, kind heart"),
    v("цагаан зам", "tsagaan zam", "good journey"),
    v("хар санаа", "khar sanaa", "malice, ill will"),
    v("хар ажил", "khar ajil", "manual labour"),
    v("улаан нүүрээрээ", "ulaan nüüreeree", "barefacedly"),
    v("шар хүрэх", "shar khürekh", "to get irritated"),
    v("бэлгэдэл", "belgedel", "symbolism"),
  ],
  [
    ex("Цагаан замаар сайн яваарай!", "Tsagaan zamaar sain yavaarai!", "Have a safe and good journey!"),
    ex("Тэр хүнд хар санаа байхгүй, цагаан сэтгэлтэй.", "Ter khünd khar sanaa baikhgüi, tsagaan setgeltei.", "That person has no malice; he has a pure heart."),
    ex("Тэр улаан нүүрээрээ худал хэлэв.", "Ter ulaan nüüreeree khudal khelev.", "He lied barefacedly."),
    ex("Удаан хүлээгээд шар минь хүрлээ.", "Udaan khüleegeed shar min' khürlee.", "After waiting so long I got irritated."),
  ],
  [
    Q("q1", "цагаан сэтгэл means…", "“Цагаан сэтгэл” гэдэг нь…", ["a pure, kind heart", "a sad heart", "a cold heart"], 0),
    Q("q2", "What do you wish someone setting off on a trip?", "Аянд гарч буй хүнд юу хэлэх вэ?", ["Цагаан замаар яваарай!", "Хар замаар яваарай!", "Шар хүрээрэй!"], 0),
    Q("q3", "улаан нүүрээрээ means…", "“Улаан нүүрээрээ” гэдэг нь…", ["barefacedly, shamelessly", "blushing with shame", "happily"], 0),
    Q("q4", "Which colour is linked to the Yellow Hat Buddhist school?", "Шарын шашинтай аль өнгө холбоотой вэ?", ["yellow", "blue", "black"], 0),
  ],
);

const idiomRegister = L(
  "c2-idioms-in-context",
  "Idioms in context and register",
  "Хэлцийг нөхцөл, хэв маягт тохируулах",
  "When idioms fit, when they don't, and how to explain them.",
  "Хэлц хэзээ тохирох, хэзээ тохирохгүй, хэрхэн тайлбарлах.",
  21,
  [
    T(
      "Register of idioms",
      "Хэлцийн хэв маяг",
      "Idioms have registers too. Neutral, usable in writing: хэл амаа ололцох, толгой өндийх, гар бие оролцох. Colloquial, mostly spoken: ам алдах, шар хүрэх, толгой эргэх (in the sense of “I'm totally confused”). Literary or elevated: нүдний цөцгий шиг, элэг эмтрэх, цагаан замаар. In an official letter or report, prefer the neutral word: not Компани толгой өндийлөө but Компанийн санхүүгийн байдал сэргэв.",
      "Хэлц ч хэв маягтай. Төвийг сахисан, бичигт тохирох: хэл амаа ололцох, толгой өндийх, гар бие оролцох. Ярианы: ам алдах, шар хүрэх, толгой эргэх. Уран зохиолын, өргөмжлөлтэй: нүдний цөцгий шиг, элэг эмтрэх, цагаан замаар. Албан бичиг, тайланд төвийг сахисан үг хэрэглэ: “Компани толгой өндийлөө” биш “Компанийн санхүүгийн байдал сэргэв”.",
    ),
    T(
      "Explaining an idiom",
      "Хэлцийг тайлбарлах",
      "At C2 you can explain idioms in Mongolian to others: … гэдэг нь … гэсэн утгатай хэлц үг. Шууд утгаараа … , харин шилжсэн утгаараа … (Literally it means …, figuratively …). Шууд утга (literal meaning) and шилжсэн утга (figurative meaning) are the key terms. Example: “Тархиа гашилгах” гэдэг нь шууд утгаараа тархиа исгэх, харин шилжсэн утгаараа их бодох гэсэн үг.",
      "C2 түвшинд хэлцийг бусдад монголоор тайлбарлаж чадна: … гэдэг нь … гэсэн утгатай хэлц үг. Шууд утгаараа …, харин шилжсэн утгаараа … “Шууд утга”, “шилжсэн утга” гол нэр томьёо. Жишээ: “Тархиа гашилгах” гэдэг нь шууд утгаараа тархиа исгэх, харин шилжсэн утгаараа их бодох гэсэн үг.",
    ),
  ],
  [
    v("шууд утга", "shuud utga", "literal meaning"),
    v("шилжсэн утга", "shiljsen utga", "figurative meaning"),
    v("сэргэх", "sergekh", "to recover, revive"),
    v("тохирох", "tokhirokh", "to suit, fit"),
    v("өргөмжлөлтэй", "örgömjlöltei", "elevated, solemn"),
    v("тайлбарлах", "tailbarlakh", "to explain"),
  ],
  [
    ex("“Чих тавих” гэдэг нь анхааралтай сонсох гэсэн утгатай хэлц үг.", "“Chikh tavikh” gedeg n' ankhaaraltai sonsokh gesen utgatai khelts üg.", "“Chikh tavikh” is an idiom meaning to listen attentively."),
    ex("Шууд утгаараа ойлговол инээдтэй сонсогдоно.", "Shuud utgaaraa oilgovol ineedtei sonsogdono.", "Understood literally, it sounds funny."),
    ex("Албан тайланд ийм хэлц тохирохгүй.", "Alban tailand iim khelts tokhirokhgüi.", "Such an idiom does not fit in an official report."),
    ex("Компанийн санхүүгийн байдал сэргэв.", "Kompaniin sankhüügiin baidal sergev.", "The company's financial situation has recovered."),
  ],
  [
    Q("q1", "“Figurative meaning” is…", "“Figurative meaning” гэдэг нь…", ["шилжсэн утга", "шууд утга", "утгын өнгө"], 0),
    Q("q2", "Which idiom is colloquial?", "Аль хэлц ярианы вэ?", ["шар хүрэх", "хэл амаа ололцох", "гар бие оролцох"], 0),
    Q("q3", "In an official report you should…", "Албан тайланд…", ["prefer neutral words to colloquial idioms", "use as many idioms as possible", "use only proverbs"], 0),
    Q("q4", "Complete: Шууд утгаараа …, ___ шилжсэн утгаараа …", "Нөхөж бич: Шууд утгаараа …, ___ шилжсэн утгаараа …", ["харин", "учир нь", "тиймээс"], 0),
  ],
);

const module2 = mod(
  2,
  "idioms",
  ["Idioms and imagery", "Хэлц үг ба дүрслэл"],
  ["Body, emotion, animal and colour idioms, and using idioms in the right register.", "Бие, сэтгэл, амьтан, өнгөтэй холбоотой хэлц, тэдгээрийг зөв хэв маягт хэрэглэх."],
  [headIdioms, heartHandIdioms, animalIdioms, colourIdioms, idiomRegister],
);

/* ───────────── Module 3: Proverbs and folk wisdom ───────────── */

const proverbsPeople = L(
  "c2-proverbs-people",
  "Proverbs about people and community",
  "Хүн ба хамт олны тухай зүйр үг",
  "Understand and use proverbs on unity, character and work.",
  "Эв нэгдэл, зан чанар, хөдөлмөрийн тухай зүйр үгийг ойлгож хэрэглэх.",
  22,
  [
    T(
      "Unity and character",
      "Эв нэгдэл ба зан чанар",
      "Ганц мод гал болдоггүй, ганц хүн айл болдоггүй. (One tree does not make a fire; one person does not make a household.) Олны хүч оломгүй далай. (The strength of many is a sea without a ford.) Хүний алаг дотроо, малын алаг гаднаа. (A person's colours are inside, an animal's outside: you cannot judge people by appearance.) Явсан нохой яс зууна. (The dog that goes out finds a bone: effort brings reward.) Ажил хийвэл ам тосдоно. (If you work, your mouth gets buttered: work feeds you.)",
      "Ганц мод гал болдоггүй, ганц хүн айл болдоггүй. Олны хүч оломгүй далай. Хүний алаг дотроо, малын алаг гаднаа. Явсан нохой яс зууна. Ажил хийвэл ам тосдоно.",
    ),
    T(
      "Fitting a proverb into speech",
      "Зүйр үгийг ярианд оруулах",
      "Introduce a proverb with: Монголчууд … гэж ярьдаг шүү дээ. (As Mongolians say, …), Ардын зүйр үгэнд … гэдэг. (A folk proverb says …), Эртний хүмүүс … гэж сургадаг байсан. (The ancients taught that …). Then link it to your point: Ганц мод гал болдоггүй гэдэгчлэн, энэ төслийг хамтдаа л хэрэгжүүлж чадна. (As the saying goes, one tree does not make a fire; we can only carry out this project together.)",
      "Зүйр үгийг ингэж оруул: Монголчууд … гэж ярьдаг шүү дээ. Ардын зүйр үгэнд … гэдэг. Эртний хүмүүс … гэж сургадаг байсан. Дараа нь санаатайгаа холбо: Ганц мод гал болдоггүй гэдэгчлэн, энэ төслийг хамтдаа л хэрэгжүүлж чадна.",
    ),
  ],
  [
    v("зүйр цэцэн үг", "züir tsetsen üg", "proverb"),
    v("оломгүй", "olomgüi", "without a ford, boundless"),
    v("алаг", "alag", "multicoloured, spotted"),
    v("тосдох", "tosdokh", "to become buttered, greased"),
    v("айл", "ail", "household, family"),
    v("гэдэгчлэн", "gedegchlen", "as the saying goes"),
    v("сургах", "surgakh", "to teach, instruct"),
  ],
  [
    ex("Ганц мод гал болдоггүй гэдэгчлэн бид хамтдаа ажиллах ёстой.", "Gants mod gal boldoggüi gedegchlen bid khamtdaa ajillakh yostoi.", "As they say, one tree does not make a fire; we must work together."),
    ex("Хүний алаг дотроо гэдэг, түүнийг гаднаас нь бүү дүгн.", "Khünii alag dotroo gedeg, tüüniig gadnaas n' büü dügn.", "They say a person's colours are inside; don't judge him from outside."),
    ex("Ажил хийвэл ам тосдоно гэж аав маань хэлдэг.", "Ajil khiivel am tosdono gej aav maan' kheldeg.", "My father says that if you work, you will be fed."),
    ex("Олны хүч оломгүй далай.", "Olnii khüch olomgüi dalai.", "The strength of many is a boundless sea."),
  ],
  [
    Q("q1", "Ганц мод гал болдоггүй is about…", "“Ганц мод гал болдоггүй” юуны тухай вэ?", ["the need for cooperation", "forests", "cooking"], 0),
    Q("q2", "Хүний алаг дотроо, малын алаг гаднаа means…", "“Хүний алаг дотроо, малын алаг гаднаа” гэдэг нь…", ["you cannot judge people by appearance", "animals are colourful", "people wear colourful clothes"], 0),
    Q("q3", "Which proverb says effort brings reward?", "Аль зүйр үг хичээл зүтгэл үр шимээ өгдөг гэдэг вэ?", ["Явсан нохой яс зууна.", "Олны хүч оломгүй далай.", "Нохой хуцсаар, жин цуваар."], 0),
    Q("q4", "“As the saying goes” is…", "“As the saying goes” гэдэг нь…", ["гэдэгчлэн", "учир нь", "харин"], 0),
  ],
);

const proverbsWisdom = L(
  "c2-proverbs-wisdom",
  "Proverbs about speech, learning and experience",
  "Үг, эрдэм, туршлагын тухай зүйр үг",
  "Wisdom about words, knowledge and seeing for yourself.",
  "Үг, мэдлэг, өөрөө үзэхийн тухай ухаан.",
  21,
  [
    T(
      "Words and learning",
      "Үг ба эрдэм",
      "Мянга сонсохоор нэг үз. (Better to see once than to hear a thousand times.) Үг олдвол сав олдохгүй. (Words come easily, but there is no vessel to take them back: think before you speak.) Хэлсэн үг хэлсэн газраа, хаясан чулуу хаясан газраа. (A word spoken stays where it was spoken, a stone thrown stays where it was thrown.) Эрдэм сурахад эцэс байхгүй. Сурсан эрдэм биеийн чимэг. Мэдэхгүй бол асуу, төөрвөл буц. (If you don't know, ask; if you get lost, turn back.)",
      "Мянга сонсохоор нэг үз. Үг олдвол сав олдохгүй. Хэлсэн үг хэлсэн газраа, хаясан чулуу хаясан газраа. Эрдэм сурахад эцэс байхгүй. Сурсан эрдэм биеийн чимэг. Мэдэхгүй бол асуу, төөрвөл буц.",
    ),
    T(
      "Proverb structure",
      "Зүйр үгийн бүтэц",
      "Most Mongolian proverbs have two balanced halves (хоёр хэсэгтэй, зэрэгцээ бүтэц), often with head rhyme or repeated endings: Мэдэхгүй бол асуу, / төөрвөл буц. The first half gives an image, the second the lesson, or both halves contrast. Short verbs in the present-future (-на/-нэ) or habitual (-даг/-дэг) give them a timeless tone. Knowing this helps you recognise a proverb even when you meet it for the first time.",
      "Ихэнх монгол зүйр үг хоёр тэнцвэртэй хэсэгтэй, ихэвчлэн толгой холбоо эсвэл давтагдах нөхцөлтэй: Мэдэхгүй бол асуу, / төөрвөл буц. Эхний хэсэг дүрслэл, хоёр дахь нь сургаал өгнө, эсвэл хоёр хэсэг эсрэгцэнэ. Одоо-ирээдүй (-на/-нэ), давтамжийн (-даг/-дэг) нөхцөл цаг хугацаанаас үл хамаарах өнгө өгнө.",
    ),
  ],
  [
    v("сав", "sav", "vessel, container"),
    v("төөрөх", "töörökh", "to get lost"),
    v("буцах", "butsakh", "to return, turn back"),
    v("сургаал", "surgaal", "moral, teaching"),
    v("зэрэгцээ бүтэц", "zeregtsee bütets", "parallel structure"),
    v("туршлага", "turshlaga", "experience"),
  ],
  [
    ex("Мянга сонсохоор нэг үз гэдэг, өөрөө очоод үзээрэй.", "Myanga sonsokhoor neg üz gedeg, ööröö ochood üzeerei.", "They say seeing once beats hearing a thousand times; go and see for yourself."),
    ex("Хэлсэн үг хэлсэн газраа гэдэг тул амлалтаа биелүүлэх ёстой.", "Khelsen üg khelsen gazraa gedeg tul amlaltaa bieluulekh yostoi.", "As a spoken word cannot be taken back, you must keep your promise."),
    ex("Мэдэхгүй бол асуу, төөрвөл буц.", "Medekhgüi bol asuu, töörvöl buts.", "If you don't know, ask; if you get lost, turn back."),
    ex("Энэ зүйр үгийн сургаал нь тэвчээр юм.", "Ene züir ügiin surgaal n' tevcheer yum.", "The moral of this proverb is patience."),
  ],
  [
    Q("q1", "Мянга сонсохоор нэг үз means…", "“Мянга сонсохоор нэг үз” гэдэг нь…", ["seeing once is better than hearing a thousand times", "listen a thousand times", "look at a thousand things"], 0),
    Q("q2", "Which proverb warns that spoken words can't be taken back?", "Аль зүйр үг хэлсэн үгийг буцааж болохгүй гэж сануулдаг вэ?", ["Хэлсэн үг хэлсэн газраа, хаясан чулуу хаясан газраа.", "Олны хүч оломгүй далай.", "Явсан нохой яс зууна."], 0),
    Q("q3", "Most Mongolian proverbs have…", "Ихэнх монгол зүйр үг…", ["two balanced halves", "a single long clause", "a question form"], 0),
    Q("q4", "“Moral, teaching” is…", "“Moral” гэдэг нь…", ["сургаал", "туршлага", "сав"], 0),
  ],
);

const riddles = L(
  "c2-riddles",
  "Riddles and word games",
  "Оньсого ба үгийн тоглоом",
  "The Mongolian riddle tradition and how riddles use imagery.",
  "Монгол оньсогын уламжлал, дүрслэлийн арга.",
  20,
  [
    T(
      "Оньсого",
      "Оньсого",
      "Riddles (оньсого) were told in the ger on long winter evenings, often as contests between children and elders. A riddle describes something familiar through an unexpected image, usually in two parallel lines, and ends with Энэ юу вэ? (What is it?). Riddles about the ger, animals, sky and tools teach children to look closely at their world. The verb is оньсого таах (to guess a riddle), and the one who guesses wins: Тааж чадвал чи ялна.",
      "Оньсогыг өвлийн урт оройд гэрт, ихэвчлэн хүүхэд, ахмад хоёрын хооронд уралдаан маягаар хэлдэг байжээ. Оньсого танил зүйлийг гэнэтийн дүрслэлээр, ихэвчлэн хоёр зэрэгцээ мөрөөр илэрхийлж “Энэ юу вэ?” гэж төгсдөг. Гэр, мал, тэнгэр, багаж хэрэгслийн тухай оньсого хүүхдийг орчноо нарийн ажиглахад сургадаг. Үйл үг нь “оньсого таах”.",
    ),
    T(
      "Riddles in the traditional style",
      "Уламжлалт хэв маягийн оньсого",
      "Try these (answers below): 1. Хөлгүй мөртлөө гүйдэг, амгүй мөртлөө шуугидаг. (It runs without legs, roars without a mouth.) → гол (a river). 2. Өдөр гэрэлтэй, шөнө харанхуй, дээрээс нь дандаа хардаг. (Bright by day, dark at night, always looking down from above.) → тэнгэр (the sky). 3. Нэг эх, олон хүүхэдтэй, хүүхдүүд нь цагаан хувцастай. (One mother with many children, the children dressed in white.) → сар ба одод (the moon and stars). Note мөртлөө (although, while): the key word of many riddles.",
      "Эдгээрийг таагаад үз: 1. Хөлгүй мөртлөө гүйдэг, амгүй мөртлөө шуугидаг. → гол. 2. Өдөр гэрэлтэй, шөнө харанхуй, дээрээс нь дандаа хардаг. → тэнгэр. 3. Нэг эх, олон хүүхэдтэй, хүүхдүүд нь цагаан хувцастай. → сар ба одод. “Мөртлөө” гэсэн үгэнд анхаар: олон оньсогын гол үг.",
    ),
  ],
  [
    v("оньсого", "on'sogo", "riddle"),
    v("таах", "taakh", "to guess"),
    v("мөртлөө", "mörtlöö", "although, while"),
    v("шуугих", "shuugikh", "to roar, rustle"),
    v("уралдаан", "uraldaan", "contest"),
    v("ажиглах", "ajiglakh", "to observe"),
  ],
  [
    ex("Өвөө бидэнд оньсого хэлж өгдөг байсан.", "Övöö bidend on'sogo khelj ögdög baisan.", "Grandfather used to tell us riddles."),
    ex("Энэ оньсогыг хэн нь ч таасангүй.", "Ene on'sogiig khen n' ch taasangüi.", "Nobody guessed this riddle."),
    ex("Хөлгүй мөртлөө гүйдэг, энэ юу вэ?", "Khölgüi mörtlöö güideg, ene yuu ve?", "It runs without legs: what is it?"),
    ex("Хүүхдүүд оньсого таах уралдаан хийв.", "Khüükhdüüd on'sogo taakh uraldaan khiiv.", "The children held a riddle-guessing contest."),
  ],
  [
    Q("q1", "“Хөлгүй мөртлөө гүйдэг, амгүй мөртлөө шуугидаг.” What is it?", "“Хөлгүй мөртлөө гүйдэг, амгүй мөртлөө шуугидаг.” Юу вэ?", ["гол", "морь", "салхи"], 0),
    Q("q2", "мөртлөө means…", "“Мөртлөө” гэдэг нь…", ["although, while", "because", "after"], 0),
    Q("q3", "“To guess a riddle” is…", "“To guess a riddle” гэдэг нь…", ["оньсого таах", "оньсого бичих", "оньсого сонсох"], 0),
    Q("q4", "Riddles traditionally ended with…", "Оньсого уламжлал ёсоор юугаар төгсдөг вэ?", ["Энэ юу вэ?", "Баяртай!", "Тийм үү?"], 0),
  ],
);

const blessings = L(
  "c2-blessings",
  "Blessings (ерөөл) and greetings for festivals",
  "Ерөөл ба баярын мэндчилгээ",
  "Tsagaan Sar greetings, ger blessings and wedding wishes.",
  "Цагаан сарын мэндчилгээ, гэрийн ерөөл, хуримын ерөөл.",
  22,
  [
    T(
      "Tsagaan Sar",
      "Цагаан сар",
      "Lunar New Year greetings follow a script. Elder to younger: Амар байна уу? (Are you at peace?) The answer: Амар байна. Then: Сар шинэдээ сайхан шинэлж байна уу? (Are you celebrating the new month well?) Answer: Сайхан шинэлж байна. Та сайхан шинэлж байна уу? On the eve (Битүүн) people ask: Онд мэнд орж байна уу? (Are you entering the year in good health?) Gifts are exchanged and the host offers airag, buuz and the ul boov pastry tower.",
      "Цагаан сарын мэндчилгээ тогтсон дараалалтай. Амар байна уу? – Амар байна. Сар шинэдээ сайхан шинэлж байна уу? – Сайхан шинэлж байна. Та сайхан шинэлж байна уу? Битүүний орой: Онд мэнд орж байна уу? Бэлэг солилцож, гэрийн эзэн айраг, бууз, ул боовоор дайлна.",
    ),
    T(
      "Ерөөл",
      "Ерөөл",
      "A ерөөл (blessing) is a short poem of good wishes, spoken at a new ger, a wedding, a child's first haircut (даахь үргээх) or a horse race. Typical lines: Эрүүл энх, элбэг дэлбэг байх болтугай! (May you be healthy and prosperous!), Ам бүл өнөр, мал сүрэг арвин байх болтугай! (May your family be many and your herds plentiful!), Үр хүүхэд тань өсөж өндийх болтугай! The ending -х болтугай (may it be) is the hallmark of blessings; -аасай/-ээсэй is its everyday equivalent.",
      "Ерөөл нь шинэ гэр, хурим, даахь үргээх ёслол, морин уралдааны үеэр хэлдэг сайн сайхныг хүссэн богино шүлэг. Түгээмэл мөр: Эрүүл энх, элбэг дэлбэг байх болтугай! Ам бүл өнөр, мал сүрэг арвин байх болтугай! Үр хүүхэд тань өсөж өндийх болтугай! “-х болтугай” нь ерөөлийн гол хэлбэр; өдөр тутамд “-аасай/-ээсэй” хэрэглэнэ.",
    ),
  ],
  [
    v("ерөөл", "yerööl", "blessing"),
    v("шинэлэх", "shinelekh", "to celebrate the new month"),
    v("Битүүн", "Bitüün", "New Year's Eve (Tsagaan Sar)"),
    v("болтугай", "boltugai", "may it be (blessing)"),
    v("элбэг дэлбэг", "elbeg delbeg", "abundant, prosperous"),
    v("өнөр", "önör", "numerous (family)"),
    v("даахь үргээх", "daakh' ürgeekh", "first haircut ceremony"),
  ],
  [
    ex("Сар шинэдээ сайхан шинэлж байна уу?", "Sar shinedee saikhan shinelj baina uu?", "Are you celebrating the new month well?"),
    ex("Онд мэнд орж байна уу?", "Ond mend orj baina uu?", "Are you entering the new year in good health?"),
    ex("Ам бүл өнөр, мал сүрэг арвин байх болтугай!", "Am bül önör, mal süreg arvin baikh boltugai!", "May your family be many and your herds plentiful!"),
    ex("Шинэ гэрт тань аз жаргал үргэлж байх болтугай!", "Shine gert tan' az jargal ürgelj baikh boltugai!", "May happiness always be in your new home!"),
  ],
  [
    Q("q1", "The reply to “Амар байна уу?” is…", "“Амар байна уу?” гэхэд юу гэж хариулах вэ?", ["Амар байна.", "Баярлалаа.", "Тийм ээ, болно."], 0),
    Q("q2", "Which ending marks a formal blessing?", "Аль нөхцөл ерөөлийн хэлбэр вэ?", ["-х болтугай", "-сан бол", "-хгүй"], 0),
    Q("q3", "What is asked on New Year's Eve (Битүүн)?", "Битүүний орой юу гэж асуух вэ?", ["Онд мэнд орж байна уу?", "Сайхан амарсан уу?", "Юу хийж байна?"], 0),
    Q("q4", "даахь үргээх is…", "“Даахь үргээх” гэдэг нь…", ["a child's first haircut ceremony", "a wedding", "a horse race"], 0),
  ],
);

const praiseSongs = L(
  "c2-praise-poems",
  "Praise poems (магтаал) and titles",
  "Магтаал ба цол",
  "Praising horses, wrestlers and the homeland in ceremonial language.",
  "Морь, бөх, эх орныг ёслолын хэлээр магтах.",
  21,
  [
    T(
      "Магтаал",
      "Магтаал",
      "A магтаал is a praise poem, chanted at Naadam for the winning horses and wrestlers, or for a mountain, a river or a famous person. The winning horse of the race is called Түмний эх (first among ten thousand); the last horse in the youngest class receives a humorous song, the бүүвэй (lullaby). Wrestlers' titles are announced with praise: Аймгийн арслан (provincial lion), Улсын заан (national elephant), Улсын арслан (national lion), Улсын аварга (national champion). The herald who announces them is the засуул (a wrestler's second) or the цолч (title-crier).",
      "Магтаал бол Наадамд түрүүлсэн морь, бөх, эсвэл уул, ус, алдартай хүнийг магтан дуулдаг шүлэг. Морин уралдаанд түрүүлсэн морийг “Түмний эх” гэдэг; хамгийн бага насны морьдын сүүлийн морьд бүүвэй дуулдаг. Бөхийн цолыг магтаалтайгаар зарлана: Аймгийн арслан, Улсын заан, Улсын арслан, Улсын аварга. Засуул, цолч тэднийг зарладаг.",
    ),
    T(
      "Ceremonial style",
      "Ёслолын хэв маяг",
      "Praise poems pile up epithets (тодотгол үгс) and parallel lines: Хурдан хүлэг, / Хурц нүдтэй, / Хүчит хөлтэй, / Хүмүүний бахархал (Swift steed, / sharp-eyed, / strong-legged, / pride of the people). Note the head rhyme on Х. Elevated words replace everyday ones: хүлэг (steed) for морь, бадрах (to flourish, blaze), алдар (glory). At C2 you understand this style and can produce a short magtaal for a friend's success, a good exercise in vocabulary and rhythm.",
      "Магтаалд тодотгол үг, зэрэгцээ мөр давхарлана: Хурдан хүлэг, / Хурц нүдтэй, / Хүчит хөлтэй, / Хүмүүний бахархал. Х-ээр эхэлсэн толгой холбоог анзаар. Өргөмжлөлтэй үг энгийн үгийг орлоно: хүлэг (морь), бадрах, алдар. C2 түвшинд энэ хэв маягийг ойлгож, найзынхаа амжилтад зориулан богино магтаал зохиож чадна.",
    ),
  ],
  [
    v("магтаал", "magtaal", "praise poem"),
    v("Түмний эх", "Tümnii ekh", "winning racehorse (title)"),
    v("бүүвэй", "büüvei", "lullaby; song for the last horse"),
    v("хүлэг", "khüleg", "steed (elevated)"),
    v("засуул", "zasuul", "wrestler's second, herald"),
    v("цол", "tsol", "title, rank"),
    v("бахархал", "bakharkhal", "pride"),
    v("тодотгол", "todotgol", "epithet, attribute"),
  ],
  [
    ex("Түмний эх болсон морийг магтан дуулав.", "Tümnii ekh bolson moriig magtan duulav.", "They chanted praise for the horse that won first place."),
    ex("Тэр энэ жил Улсын заан цол хүртлээ.", "Ter ene jil Ulsiin zaan tsol khürtlee.", "This year he won the title of National Elephant."),
    ex("Засуул бөхийнхөө цолыг дуудав.", "Zasuul bökhiinkhöö tsoliig duudav.", "The herald called out his wrestler's title."),
    ex("Хурдан хүлэг, хүмүүний бахархал.", "Khurdan khüleg, khümüünii bakharkhal.", "Swift steed, pride of the people."),
  ],
  [
    Q("q1", "What is the winning racehorse called?", "Түрүүлсэн морийг юу гэж нэрлэдэг вэ?", ["Түмний эх", "Улсын аварга", "Бүүвэй"], 0),
    Q("q2", "Which is the highest wrestling title listed?", "Жагсаасан цолуудаас аль нь хамгийн дээд вэ?", ["Улсын аварга", "Аймгийн арслан", "Улсын заан"], 0),
    Q("q3", "хүлэг is the elevated word for…", "“Хүлэг” нь аль үгийн өргөмжлөлтэй хэлбэр вэ?", ["морь", "бөх", "уул"], 0),
    Q("q4", "Who calls out a wrestler's title?", "Бөхийн цолыг хэн дууддаг вэ?", ["засуул", "уяач", "лам"], 0),
  ],
);

const module3 = mod(
  3,
  "proverbs-and-folk-wisdom",
  ["Proverbs and folk wisdom", "Зүйр цэцэн үг ба ардын ухаан"],
  ["Proverbs, riddles, blessings and praise poems.", "Зүйр цэцэн үг, оньсого, ерөөл, магтаал."],
  [proverbsPeople, proverbsWisdom, riddles, blessings, praiseSongs],
);

/* ───────────── Module 4: Poetry and song ───────────── */

const longSong = L(
  "c2-long-song",
  "The long song (уртын дуу)",
  "Уртын дуу",
  "Understand the form, themes and language of the long song.",
  "Уртын дууны хэлбэр, сэдэв, хэлийг ойлгох.",
  22,
  [
    T(
      "A UNESCO heritage",
      "ЮНЕСКО-гийн өв",
      "Уртын дуу (long song) is recognised by UNESCO as Intangible Cultural Heritage of Humanity, together with China (inscribed 2008). Each syllable is stretched over many notes; a short text of a few lines can last several minutes. The singer uses чимэг (ornamentation) and a falsetto break (шуранхай). Themes: the homeland, horses, parents, love and the seasons. Famous songs include Уяхан замбуу тивийн наран, traditionally sung at the opening of feasts and Naadam. Singers: Норовбанзад (1931–2002) is the most famous.",
      "Уртын дууг 2008 онд Хятадтай хамтран ЮНЕСКО-гийн Хүн төрөлхтний биет бус соёлын өвд бүртгэсэн. Үе бүрийг олон аянд сунгаж дуулдаг тул хэдхэн мөр үг хэдэн минут үргэлжилнэ. Дуучин чимэг, шуранхай хэрэглэнэ. Сэдэв: эх нутаг, морь, эцэг эх, хайр, улирал. Алдартай дуу: “Уяхан замбуу тивийн наран” наадам, найрын эхэнд уламжлал ёсоор дуулагддаг. Дуучин: Норовбанзад (1931–2002) хамгийн алдартай.",
    ),
    T(
      "The language of song lyrics",
      "Дууны үгийн хэл",
      "Long-song lyrics use old and poetic forms: ээж (mother) becomes ээж минь, буурал ээж (grey-haired mother); морь becomes хүлэг, хурдан хүрэн (swift bay). Particles of address and emotion fill the melody: аа, юм даа, билээ. Inversion is common: Сайхан нутаг минь (lit. “beautiful homeland of mine”). The genre also has short songs (богино дуу), simpler and rhythmic, and the сэтгэлийн дуу of later times.",
      "Уртын дууны үг хуучин, яруу хэлбэр хэрэглэнэ: ээж → ээж минь, буурал ээж; морь → хүлэг, хурдан хүрэн. Хандах, сэтгэл хөдлөлийн сул үг аяыг дүүргэнэ: аа, юм даа, билээ. Урвуу дараалал түгээмэл: Сайхан нутаг минь. Энэ төрөлд илүү энгийн, хэмнэлтэй богино дуу ч бий.",
    ),
  ],
  [
    v("уртын дуу", "urtiin duu", "long song"),
    v("богино дуу", "bogino duu", "short song"),
    v("чимэг", "chimeg", "ornamentation"),
    v("аялгуу", "ayalguu", "melody"),
    v("буурал", "buural", "grey-haired"),
    v("биет бус соёлын өв", "biyet bus soyoliin öv", "intangible cultural heritage"),
    v("билээ", "bilee", "particle of recollection, “it was”"),
  ],
  [
    ex("Уртын дуу ЮНЕСКО-гийн өвд бүртгэгдсэн.", "Urtiin duu YUNESKO-giin övd bürtgegdsen.", "The long song is registered as UNESCO heritage."),
    ex("Найрын эхэнд уртын дуу дуулдаг.", "Nairiin ekhend urtiin duu duuldag.", "A long song is sung at the beginning of a feast."),
    ex("Энэ дуу буурал ээжийн тухай.", "Ene duu buural eejiin tukhai.", "This song is about a grey-haired mother."),
    ex("Дуучин үе бүрийг чимэглэн сунгадаг.", "Duuchin üe büriig chimeglen sungadag.", "The singer stretches every syllable with ornament."),
  ],
  [
    Q("q1", "What is the defining feature of the long song?", "Уртын дууны гол онцлог юу вэ?", ["each syllable stretched over many notes", "fast rhythm", "spoken text"], 0),
    Q("q2", "“Intangible cultural heritage” is…", "“Intangible cultural heritage” гэдэг нь…", ["биет бус соёлын өв", "түүхийн дурсгал", "үндэсний хувцас"], 0),
    Q("q3", "Who is the most famous long-song singer?", "Хамгийн алдартай уртын дуучин хэн бэ?", ["Норовбанзад", "Нацагдорж", "Занабазар"], 0),
    Q("q4", "буурал ээж means…", "“Буурал ээж” гэдэг нь…", ["grey-haired mother", "young mother", "stepmother"], 0),
  ],
);

const throatSinging = L(
  "c2-khoomei-and-instruments",
  "Khöömii and the morin khuur",
  "Хөөмий ба морин хуур",
  "Describe sound, technique and symbolism in precise Mongolian.",
  "Дуу авиа, техник, бэлгэдлийг нарийн монголоор тайлбарлах.",
  21,
  [
    T(
      "Khöömii",
      "Хөөмий",
      "Хөөмий (throat singing, UNESCO 2010) lets one singer produce two or more notes at once: a deep drone (суурь ая) and a high whistling melody (исгэрээ) shaped by the mouth and throat. Styles include шахай хөөмий (pressed), хамрын хөөмий (nasal), уруулын хөөмий (labial) and хархираа (very deep, growling). Western Mongolia, especially Chandmani soum in Khovd, is famous for it. Describing sound: нам (low), өндөр (high), дуу цууриатах (to resonate), чичиргээ (vibration), хослох (to combine).",
      "Хөөмий (ЮНЕСКО, 2010) нь нэг хүн нэгэн зэрэг хоёр ба түүнээс олон аялгуу гаргах урлаг: гүн суурь ая, ам, хоолойгоор хэлбэржүүлсэн өндөр исгэрээ. Төрөл: шахай хөөмий, хамрын хөөмий, уруулын хөөмий, хархираа. Баруун Монгол, ялангуяа Ховд аймгийн Чандмань сум алдартай. Дуу авиаг тайлбарлах: нам, өндөр, цууриатах, чичиргээ, хослох.",
    ),
    T(
      "The morin khuur",
      "Морин хуур",
      "The морин хуур (horse-head fiddle, UNESCO 2008) has two strings traditionally made of horsehair and a carved horse head. It is a national symbol; many families keep one in the place of honour (хоймор) even if nobody plays it, as a sign of well-being. Legend says it was made by Хөхөө Намжил from the bones and hair of his beloved winged horse. Words: чавхдас (string), нум (bow), толгой, тоглох (to play), аялгуу (melody), уянгалах (to sound melodiously).",
      "Морин хуур (ЮНЕСКО, 2008) хялгасаар хийсэн хоёр чавхдас, сийлсэн морин толгойтой. Үндэсний бэлгэдэл; хэн ч тоглодоггүй байсан ч олон айл хойморт морин хуур залж, сайн сайхны бэлгэ гэж үздэг. Домгоор Хөхөө Намжил хайрт жигүүрт морийнхоо яс, хялгаснаас хийсэн гэдэг. Үгс: чавхдас, нум, толгой, тоглох, аялгуу, уянгалах.",
    ),
  ],
  [
    v("хөөмий", "khöömii", "throat singing"),
    v("исгэрээ", "isgeree", "whistling overtone"),
    v("хархираа", "kharkhiraa", "deep growling style"),
    v("чавхдас", "chavkhdas", "string (of an instrument)"),
    v("нум", "num", "bow"),
    v("хоймор", "khoimor", "place of honour in the ger"),
    v("цууриатах", "tsuuriatakh", "to resonate, echo"),
  ],
  [
    ex("Хөөмийч нэгэн зэрэг хоёр аялгуу гаргадаг.", "Khöömiich negen zereg khoyor ayalguu gargadag.", "A throat singer produces two melodies at once."),
    ex("Чандмань сум хөөмийн өлгий нутаг.", "Chandman' sum khöömiin ölgii nutag.", "Chandmani soum is the cradle of khöömii."),
    ex("Манай гэрийн хойморт морин хуур залсан байдаг.", "Manai geriin khoimort morin khuur zalsan baidag.", "A morin khuur is placed in the place of honour in our ger."),
    ex("Морин хуурын ая тал нутаг даяар цууриатав.", "Morin khuuriin ayaa tal nutag dayaar tsuuriatav.", "The sound of the morin khuur echoed across the steppe."),
  ],
  [
    Q("q1", "Which region is famous for khöömii?", "Хөөмийгөөр алдартай газар аль нь вэ?", ["Chandmani, Khovd", "Dornod", "Ulaanbaatar only"], 0),
    Q("q2", "“String” of an instrument is…", "Хөгжмийн “string” гэдэг нь…", ["чавхдас", "нум", "толгой"], 0),
    Q("q3", "Where is a morin khuur kept in the ger?", "Морин хуурыг гэрийн хаана залдаг вэ?", ["хоймор (place of honour)", "by the door", "under the bed"], 0),
    Q("q4", "Who made the first morin khuur in the legend?", "Домгоор анхны морин хуурыг хэн хийсэн бэ?", ["Хөхөө Намжил", "Чингис хаан", "Гэсэр"], 0),
  ],
);

const modernPoets = L(
  "c2-modern-poets",
  "Modern poets: Damdinsüren, Yavuukhulan and after",
  "Орчин үеийн яруу найрагчид",
  "Read and discuss twentieth-century Mongolian lyric poetry.",
  "XX зууны монгол уянгын яруу найргийг уншиж хэлэлцэх.",
  22,
  [
    T(
      "Key voices",
      "Гол дуу хоолой",
      "Цэндийн Дамдинсүрэн (1908–1986), scholar and poet, wrote Буурал ээж минь (My Grey-Haired Mother), a beloved poem of longing for one's mother. Бэгзийн Явуухулан (1929–1982) renewed Mongolian lyric poetry with personal, musical verses about love, nature and the homeland; many became songs. Later poets such as Дэндэвийн Пүрэвдорж and Гомбожавын Мэнд-Ооёо continued this lyric tradition, and contemporary poets write free verse (чөлөөт шүлэг) as well as traditional forms.",
      "Эрдэмтэн, яруу найрагч Цэндийн Дамдинсүрэн (1908–1986) ээжийгээ санагалзсан “Буурал ээж минь” шүлгийг бичсэн. Бэгзийн Явуухулан (1929–1982) хайр, байгаль, эх орны тухай хувь хүний, хөгжимлөг шүлгээр монгол уянгын яруу найргийг шинэчилсэн; олонх нь дуу болжээ. Хожмын Д. Пүрэвдорж, Г. Мэнд-Ооёо нар энэ уламжлалыг үргэлжлүүлж, орчин үеийн яруу найрагчид чөлөөт шүлэг болон уламжлалт хэлбэрээр бичдэг.",
    ),
    T(
      "Analysing a poem",
      "Шүлгийг задлан шинжлэх",
      "Terms: уянгын баатар (lyric “I”), дүр зураг (image), зүйрлэл (simile, metaphor), хүншүүлэл (personification), давталт (repetition), хэмнэл (rhythm), уур амьсгал (mood). Useful sentences: Яруу найрагч … -ыг … -тай зүйрлэсэн. (The poet compares … to …) Энэ мөрөнд гуниглал мэдрэгдэнэ. (Sadness can be felt in this line.) Шүлгийн уур амьсгал нь … (The mood of the poem is …). Байгалийг хүншүүлсэн нь … (Personifying nature …).",
      "Нэр томьёо: уянгын баатар, дүр зураг, зүйрлэл, хүншүүлэл, давталт, хэмнэл, уур амьсгал. Хэрэгтэй өгүүлбэр: Яруу найрагч … -ыг … -тай зүйрлэсэн. Энэ мөрөнд гуниглал мэдрэгдэнэ. Шүлгийн уур амьсгал нь … Байгалийг хүншүүлсэн нь …",
    ),
  ],
  [
    v("уянгын", "uyangiin", "lyric"),
    v("зүйрлэх", "züirlekh", "to compare (figuratively)"),
    v("хүншүүлэл", "khünshüülel", "personification"),
    v("уур амьсгал", "uur am'sgal", "mood, atmosphere"),
    v("чөлөөт шүлэг", "chölööt shüleg", "free verse"),
    v("санагалзах", "sanagalzakh", "to long for, miss"),
    v("гуниглал", "guniglal", "sadness, melancholy"),
  ],
  [
    ex("“Буурал ээж минь” шүлэгт эхийн хайр гол сэдэв болно.", "“Buural eej min'” shülegt ekhiin khair gol sedev bolno.", "In “My Grey-Haired Mother” a mother's love is the main theme."),
    ex("Яруу найрагч хайраа намрын навчтай зүйрлэсэн.", "Yaruu nairagch khairaa namriin navchtai züirlesen.", "The poet compared his love to an autumn leaf."),
    ex("Энэ шүлгийн уур амьсгал гунигтай ч гэгээлэг.", "Ene shülgiin uur am'sgal gunigtai ch gegeeleg.", "The mood of this poem is sad yet luminous."),
    ex("Явуухулангийн олон шүлэг дуу болсон.", "Yavuukhulangiin olon shüleg duu bolson.", "Many of Yavuukhulan's poems became songs."),
  ],
  [
    Q("q1", "Who wrote “Буурал ээж минь”?", "“Буурал ээж минь”-ийг хэн бичсэн бэ?", ["Ц. Дамдинсүрэн", "Д. Нацагдорж", "Ч. Лодойдамба"], 0),
    Q("q2", "“Personification” is…", "“Personification” гэдэг нь…", ["хүншүүлэл", "давталт", "хэмнэл"], 0),
    Q("q3", "“Mood, atmosphere” of a poem is…", "Шүлгийн “mood” гэдэг нь…", ["уур амьсгал", "уянгын баатар", "дүр зураг"], 0),
    Q("q4", "Which poet renewed lyric poetry with personal, musical verses?", "Хувь хүний, хөгжимлөг шүлгээр уянгын яруу найргийг шинэчилсэн хэн бэ?", ["Б. Явуухулан", "Ц. Дамдинсүрэн", "Б. Ринчен"], 0),
  ],
);

const figurativeLanguage = L(
  "c2-figurative-language",
  "Metaphor, metonymy and allusion",
  "Зүйрлэл, төлөөлөл, далд ишлэл",
  "Decode the figurative language of literature, speeches and songs.",
  "Уран зохиол, илтгэл, дууны дүрслэлийг тайлах.",
  21,
  [
    T(
      "Figures of speech",
      "Уран дүрслэлийн хэрэгсэл",
      "Metaphor (зүйрлэл without шиг): Ээж минь, та миний нар. (Mother, you are my sun.) Metonymy (төлөөлөл): Хөх туг хийсэв (The blue banner flew: the army set off). Төр (the state) itself once meant the throne. Hyperbole (хэтрүүлэл): Мянган жил хүлээсэн (I waited a thousand years). Allusion (далд ишлэл): mentioning Түмний эх, Хөхөө Намжил or Есүхэй баатар calls up whole stories that Mongolian listeners know.",
      "Зүйрлэл (шиг-гүй): Ээж минь, та миний нар. Төлөөлөл: Хөх туг хийсэв. “Төр” гэдэг үг ч эрт үед хаан ширээг төлөөлдөг байжээ. Хэтрүүлэл: Мянган жил хүлээсэн. Далд ишлэл: Түмний эх, Хөхөө Намжил, Есүхэй баатрыг дурдахад монгол сонсогчид бүхэл түүхийг санана.",
    ),
    T(
      "Cultural references in public speech",
      "Олон нийтийн үг дэх соёлын ишлэл",
      "Politicians and writers allude to the Secret History, Chinggis's sayings and well-known songs. Хэнтий, Хангай, Соёны at the start of a speech evokes Natsagdorj's patriotism. Таван сумны сургаал refers to Alan Gua's lesson of the five arrows: unity makes strength. Understanding these allusions is a mark of C2: you hear not only what is said but what is recalled.",
      "Улс төрчид, зохиолчид Нууц товчоо, Чингисийн билиг, алдартай дуунаас ишилдэг. Үгийн эхэнд “Хэнтий, Хангай, Соёны” гэвэл Нацагдоржийн эх оронч сэтгэлийг санагдуулна. “Таван сумны сургаал” нь Алан гуагийн таван сумны сургаал: эв нэгдэл хүч болно. Эдгээрийг ойлгох нь C2-ын шинж: хэлсэн төдийгүй санагдуулж буйг сонсоно.",
    ),
  ],
  [
    v("төлөөлөл", "tölöölöl", "metonymy; representation"),
    v("хэтрүүлэл", "khetrüülel", "hyperbole"),
    v("далд ишлэл", "dald ishlel", "allusion"),
    v("туг", "tug", "banner, standard"),
    v("сургаал", "surgaal", "teaching, lesson"),
    v("санагдуулах", "sanagduulakh", "to evoke, remind of"),
  ],
  [
    ex("Ээж минь, та миний мөнх нар.", "Eej min', ta minii mönkh nar.", "Mother, you are my eternal sun."),
    ex("Таван сумны сургаалыг санаж эв нэгдэлтэй байцгаая.", "Tavan sumnii surgaaliig sanaj ev negdeltei baitsgaaya.", "Let us remember the lesson of the five arrows and stay united."),
    ex("Илтгэгч Нацагдоржийн шүлгийг санагдуулав.", "Iltgegch Natsagdorjiin shülgiig sanagduulav.", "The speaker evoked Natsagdorj's poem."),
    ex("Мянган жил хүлээсэн юм шиг санагдлаа.", "Myangan jil khüleesen yum shig sanagdlaa.", "It felt as if I had waited a thousand years."),
  ],
  [
    Q("q1", "“I waited a thousand years” is an example of…", "“Мянган жил хүлээсэн” нь юуны жишээ вэ?", ["hyperbole", "metonymy", "personification"], 0),
    Q("q2", "The lesson of the five arrows teaches…", "Таван сумны сургаал юуг заадаг вэ?", ["unity makes strength", "archery skills", "patience with children"], 0),
    Q("q3", "“Allusion” is…", "“Allusion” гэдэг нь…", ["далд ишлэл", "хэтрүүлэл", "зүйрлэл"], 0),
    Q("q4", "Who taught the lesson of the arrows in the Secret History?", "Нууц товчоонд сумны сургаалыг хэн айлдсан бэ?", ["Алан гуа", "Өэлүн эх", "Бөртэ үжин"], 0),
  ],
);

const writingPoem = L(
  "c2-writing-poetry",
  "Writing in traditional forms",
  "Уламжлалт хэлбэрээр бичих",
  "Compose a short blessing, magtaal or four-line poem.",
  "Богино ерөөл, магтаал, дөрвөн мөрт шүлэг зохиох.",
  23,
  [
    T(
      "Workshop",
      "Дадлага",
      "Choose one task. 1. A ерөөл for a friend's new home (4–6 lines ending in болтугай). 2. A magtaal for a person, a horse or a mountain (6 lines with epithets and head rhyme). 3. A four-line lyric poem about a season. Steps: choose your initial sound; collect 10 words that start with it; decide your image; write; read aloud and count the syllables (aim for 7–8 per line); replace everyday words with elevated ones where the tone needs it.",
      "Нэг даалгавар сонго. 1. Найзынхаа шинэ гэрт зориулсан ерөөл (“болтугай”-гаар төгссөн 4–6 мөр). 2. Хүн, морь, уулын магтаал (тодотгол, толгой холбоотой 6 мөр). 3. Нэг улирлын тухай дөрвөн мөрт уянгын шүлэг. Алхам: эхлэх авиагаа сонго; тэр авиагаар эхэлсэн 10 үг цуглуул; дүрслэлээ шийд; бич; чангаар уншиж үеэ тоол (мөрт 7–8); шаардлагатай газар энгийн үгийг өргөмжлөлтэй үгээр соль.",
    ),
    T(
      "Model: a blessing for a new ger",
      "Загвар: шинэ гэрийн ерөөл",
      "Өргөө гэр тань өндөр сайхан болж,\nӨнөр өтгөн үр хүүхэд тань олширч,\nӨдөр бүр аз жаргал тань өргөжиж,\nӨнө мөнхөд амар амгалан байх болтугай!\nNotice: head rhyme on Ө, four parallel lines, elevated words (өргөө, өнөр өтгөн, өнө мөнх) and the closing болтугай.",
      "Өргөө гэр тань өндөр сайхан болж,\nӨнөр өтгөн үр хүүхэд тань олширч,\nӨдөр бүр аз жаргал тань өргөжиж,\nӨнө мөнхөд амар амгалан байх болтугай!\nАнзаар: Ө авиагаар толгой холбосон, дөрвөн зэрэгцээ мөр, өргөмжлөлтэй үг (өргөө, өнөр өтгөн, өнө мөнх), “болтугай” төгсгөл.",
    ),
  ],
  [
    v("зохиох", "zokhiokh", "to compose"),
    v("өргөө", "örgöö", "residence, home (elevated)"),
    v("өнө мөнх", "önö mönkh", "forever, eternal"),
    v("амар амгалан", "amar amgalan", "peace and tranquillity"),
    v("олшрох", "olshrokh", "to multiply, grow in number"),
    v("өргөжих", "örgöjikh", "to expand, widen"),
  ],
  [
    ex("Би найздаа зориулж ерөөл зохиов.", "Bi naizdaa zoriulj yerööl zokhiov.", "I composed a blessing for my friend."),
    ex("Өнө мөнхөд амар амгалан байх болтугай!", "Önö mönkhöd amar amgalan baikh boltugai!", "May there be peace forever!"),
    ex("Мөр бүрийн үеийг тоолоод үз.", "Mör büriin üeiig toolood üz.", "Count the syllables of each line."),
    ex("Энэ үгийг өргөмжлөлтэй үгээр солих хэрэгтэй.", "Ene ügiig örgömjlöltei ügeer solikh kheregtei.", "This word needs to be replaced with an elevated one."),
  ],
  [
    Q("q1", "In the model blessing, which sound links the lines?", "Загвар ерөөлийн мөрүүдийг аль авиа холбосон бэ?", ["Ө", "А", "С"], 0),
    Q("q2", "өргөө is the elevated word for…", "“Өргөө” нь аль үгийн өргөмжлөлтэй хэлбэр вэ?", ["гэр", "морь", "ээж"], 0),
    Q("q3", "How many syllables per line should you aim for?", "Мөрт хэдэн үе байхаар зорих вэ?", ["7–8", "2–3", "15–20"], 0),
    Q("q4", "“To compose (a poem)” is…", "“To compose” гэдэг нь…", ["зохиох", "цээжлэх", "орчуулах"], 0),
  ],
);

const module4 = mod(
  4,
  "poetry-and-song",
  ["Poetry and song", "Яруу найраг ба дуу"],
  ["The long song, khöömii and morin khuur, modern poets, figurative language and writing your own verse.", "Уртын дуу, хөөмий, морин хуур, орчин үеийн яруу найрагчид, дүрслэл, өөрийн шүлэг."],
  [longSong, throatSinging, modernPoets, figurativeLanguage, writingPoem],
);

/* ───────────── Module 5: History through sources ───────────── */

const empireBuilding = L(
  "c2-great-mongol-state",
  "The Great Mongol State",
  "Их Монгол Улс",
  "1206, the decimal army, the relay system and the language of empire.",
  "1206 он, аравтын тогтолцоо, өртөө, эзэнт гүрний хэл.",
  23,
  [
    T(
      "Founding the state",
      "Төр байгуулсан нь",
      "In 1206, at a great assembly (их хуралдай) by the Onon River, Temüjin was proclaimed Чингис хаан and the Их Монгол Улс (Great Mongol State) was founded. He organised the people into units of ten (аравт), a hundred (зуут), a thousand (мянгат) and ten thousand (түмэн), each with a commander (ноён). The relay system (өртөө) carried messages across the empire; officials carried a пайз (paiza, a tablet of authority). Laws and decrees formed the Их засаг (Great Yasa).",
      "1206 онд Онон голын эхэнд болсон их хуралдайгаар Тэмүжинийг Чингис хаан хэмээн өргөмжилж, Их Монгол Улсыг байгуулжээ. Тэрээр ард түмнийг аравт, зуут, мянгат, түмэн болгон зохион байгуулж, тус бүрд ноён томилсон. Өртөөний алба эзэнт гүрэн даяар мэдээ дамжуулдаг байв; албан хүмүүс пайз авч явдаг байжээ. Хууль, зарлиг “Их засаг”-ийг бүрдүүлсэн.",
    ),
    T(
      "Historiographic language",
      "Түүх бичлэгийн хэл",
      "History writing uses -жээ for reported past, хэмээн for naming, and formal causal links: Ийнхүү …, Үүний үр дүнд …, … -ын ачаар. Titles: хаан (khan, emperor), хатан (queen), ноён (lord), баатар (hero), жанжин (general). Verbs: өргөмжлөх (to proclaim, elevate), байлдан дагуулах (to conquer), захирах (to rule), хаан ширээнд суух (to ascend the throne). Historians also debate interpretations: … гэж тайлбарладаг (is interpreted as …), … гэсэн үзэл бий (there is a view that …).",
      "Түүх бичлэгт сонссон өнгөрсөнд -жээ, нэрлэхэд “хэмээн”, шалтгааны албан холбоос хэрэглэнэ: Ийнхүү …, Үүний үр дүнд …, … -ын ачаар. Цол: хаан, хатан, ноён, баатар, жанжин. Үйл: өргөмжлөх, байлдан дагуулах, захирах, хаан ширээнд суух. Түүхчид тайлбарын тухай маргадаг: … гэж тайлбарладаг, … гэсэн үзэл бий.",
    ),
  ],
  [
    v("их хуралдай", "ikh khuraldai", "great assembly"),
    v("аравт", "aravt", "unit of ten"),
    v("түмэн", "tümen", "unit of ten thousand"),
    v("өртөө", "örtöö", "relay station"),
    v("пайз", "paiz", "paiza, tablet of authority"),
    v("Их засаг", "Ikh zasag", "the Great Yasa (law code)"),
    v("өргөмжлөх", "örgömjlökh", "to proclaim, elevate"),
    v("байлдан дагуулах", "baildan daguulakh", "to conquer"),
  ],
  [
    ex("1206 онд Тэмүжинийг Чингис хаан хэмээн өргөмжилжээ.", "1206 ond Temüjiniig Chingis khaan khemeen örgömjiljee.", "In 1206 Temüjin was proclaimed Chinggis Khaan."),
    ex("Өртөөний алба мэдээг маш хурдан дамжуулдаг байв.", "Örtöönii alba medeeg mash khurdan damjuuldag baiv.", "The relay service carried news very quickly."),
    ex("Цэргийг аравтын тогтолцоогоор зохион байгуулжээ.", "Tsergiig aravtiin togtoltsoogoor zokhion baiguuljee.", "The army was organised on the decimal system."),
    ex("Их засгийн бүрэн эх хадгалагдаж үлдээгүй гэсэн үзэл бий.", "Ikh zasgiin büren ekh khadgalagdaj üldeegüi gesen üzel bii.", "There is a view that the full text of the Great Yasa has not survived."),
  ],
  [
    Q("q1", "When was the Great Mongol State founded?", "Их Монгол Улс хэдэн онд байгуулагдсан бэ?", ["1206", "1162", "1368"], 0),
    Q("q2", "A unit of ten thousand was called…", "Арван мянгатын нэгжийг юу гэдэг байсан бэ?", ["түмэн", "мянгат", "аравт"], 0),
    Q("q3", "What was the өртөө?", "Өртөө гэж юу вэ?", ["a relay station for messengers", "a tax", "a temple"], 0),
    Q("q4", "“There is a view that …” is…", "“There is a view that …” гэдэг нь…", ["… гэсэн үзэл бий", "… гарцаагүй", "… -ын дагуу"], 0),
  ],
);

const chinggisSayings = L(
  "c2-chinggis-biligs",
  "The sayings of Chinggis Khaan",
  "Чингис хааны билиг сургаал",
  "Read and interpret the wisdom attributed to Chinggis Khaan.",
  "Чингис хаанд холбогдох билиг сургаалыг уншиж тайлбарлах.",
  21,
  [
    T(
      "Билиг",
      "Билиг",
      "Билиг (wise sayings) attributed to Chinggis Khaan survive in later chronicles such as Rashid al-Din's history and the Altan Tobchi. Sayings often quoted in Mongolia today include: Биеийг дарах амархан, сэтгэлийг дарах бэрх. (It is easy to conquer the body, hard to conquer the mind.) Ах дүү эвтэй бол ажил бүтнэ. (If brothers are united, the work succeeds.) Үгэнд нь итгэх хүнийг олох амархан, үйлсэд нь итгэх хүнийг олох бэрх. Treat such sayings as tradition: historians debate which ones are authentic.",
      "Чингис хаанд холбогдох билиг сургаал Рашид-ад-Дины түүх, Алтан товч зэрэг хожмын сурвалжид хадгалагдан үлджээ. Өнөөдөр Монголд түгээмэл иш татагддаг билиг: Биеийг дарах амархан, сэтгэлийг дарах бэрх. Ах дүү эвтэй бол ажил бүтнэ. Үгэнд нь итгэх хүнийг олох амархан, үйлсэд нь итгэх хүнийг олох бэрх. Эдгээрийг уламжлал гэж үз: аль нь жинхэнэ болохыг түүхчид маргадаг.",
    ),
    T(
      "Interpreting sayings",
      "Билигийг тайлбарлах",
      "To interpret: Энэ билигт … гэсэн санаа агуулагдаж байна. (This saying contains the idea that …) Өнөөгийн нөхцөлд … гэж ойлгож болно. (In today's context it can be understood as …) To be source-critical: Энэ үгийг Чингис хаан хэлсэн гэх боловч эх сурвалж нь тодорхойгүй. (This saying is attributed to Chinggis Khaan, but its source is unclear.) The particle гэх (said to be, alleged) before a noun signals attribution: Чингис хааных гэх үг.",
      "Тайлбарлах: Энэ билигт … гэсэн санаа агуулагдаж байна. Өнөөгийн нөхцөлд … гэж ойлгож болно. Эх сурвалжид шүүмжлэлтэй хандах: Энэ үгийг Чингис хаан хэлсэн гэх боловч эх сурвалж нь тодорхойгүй. Нэрийн өмнөх “гэх” нь холбогдуулсныг заана: Чингис хааных гэх үг.",
    ),
  ],
  [
    v("билиг", "bilig", "wise saying, wisdom"),
    v("дарах", "darakh", "to suppress, conquer"),
    v("бэрх", "berkh", "difficult (literary)"),
    v("эвтэй", "evtei", "harmonious, united"),
    v("агуулагдах", "aguulagdakh", "to be contained"),
    v("холбогдуулах", "kholbogduulakh", "to attribute, connect"),
    v("Алтан товч", "Altan tovch", "the Golden Summary (chronicle)"),
  ],
  [
    ex("Биеийг дарах амархан, сэтгэлийг дарах бэрх.", "Biyeiig darakh amarkhan, setgeliig darakh berkh.", "It is easy to conquer the body, hard to conquer the mind."),
    ex("Ах дүү эвтэй бол ажил бүтнэ.", "Akh düü evtei bol ajil bütne.", "If brothers are united, the work succeeds."),
    ex("Энэ билигт эв нэгдлийн санаа агуулагдаж байна.", "Ene biligt ev negdliin sanaa aguulagdaj baina.", "This saying contains the idea of unity."),
    ex("Чингис хааных гэх энэ үгийн эх сурвалж тодорхойгүй.", "Chingis khaanikh gekh ene ügiin ekh survalj todorkhoigüi.", "The source of this saying attributed to Chinggis Khaan is unclear."),
  ],
  [
    Q("q1", "билиг means…", "“Билиг” гэдэг нь…", ["a wise saying", "a law", "a battle"], 0),
    Q("q2", "What does гэх signal in “Чингис хааных гэх үг”?", "“Чингис хааных гэх үг”-д “гэх” юуг заах вэ?", ["attribution, “said to be”", "certainty", "a question"], 0),
    Q("q3", "бэрх means…", "“Бэрх” гэдэг нь…", ["difficult", "easy", "brave"], 0),
    Q("q4", "Why treat these sayings with care?", "Эдгээр билигт яагаад болгоомжтой хандах вэ?", ["their authenticity is debated", "they are forbidden", "they are in Chinese"], 0),
  ],
);

const qingIndependence = L(
  "c2-qing-and-1911",
  "Qing rule and the 1911 independence",
  "Манжийн дарлал ба 1911 оны тусгаар тогтнол",
  "From Qing rule to the Bogd Khaanate.",
  "Манжийн засаглалаас Богд хаант Монгол Улс хүртэл.",
  22,
  [
    T(
      "The Qing period",
      "Манжийн үе",
      "Southern Mongolia came under the Manchu Qing dynasty in the 1630s, and the Khalkha nobles submitted at the Dolon Nor assembly in 1691. For more than two centuries Mongolia was ruled through banners (хошуу) and leagues (чуулган), with growing debt to Chinese merchants. Mongolian historiography calls this period Манжийн дарлал (Manchu oppression). In 1911, as the Qing collapsed, Mongolia declared independence and the Eighth Jebtsundamba Khutugtu was enthroned as Богд хаан, head of the Богд хаант Монгол Улс (Bogd Khaanate).",
      "Өвөр Монгол 1630-аад онд Манжийн Чин улсын эрхшээлд орж, Халхын ноёд 1691 онд Долоннуурын чуулганаар дагаар оржээ. Хоёр зуу гаруй жил Монголыг хошуу, чуулганаар захирч, хятад худалдаачдад өр ихэссэн. Монгол түүх бичлэгт энэ үеийг Манжийн дарлал гэдэг. 1911 онд Чин улс задрахад Монгол тусгаар тогтнолоо тунхаглаж, VIII Богд Жавзандамба хутагтыг Богд хаан хэмээн өргөмжилж, Богд хаант Монгол Улс байгуулагдсан.",
    ),
    T(
      "Presenting historical change",
      "Түүхэн өөрчлөлтийг илэрхийлэх",
      "Phrases for turning points: … -ын эрхшээлд орох (to come under the rule of …), тусгаар тогтнолоо тунхаглах (to declare independence), хаан ширээнд залах (to enthrone), … -ын дараа (after), … -ын үеэр (during), … -ыг далимдуулан (taking advantage of …): Чин улс задарсныг далимдуулан Монгол тусгаар тогтнолоо тунхаглав. (Taking advantage of the collapse of the Qing, Mongolia declared independence.)",
      "Эргэлтийн үеийн хэллэг: … -ын эрхшээлд орох, тусгаар тогтнолоо тунхаглах, хаан ширээнд залах, … -ын дараа, … -ын үеэр, … -ыг далимдуулан: Чин улс задарсныг далимдуулан Монгол тусгаар тогтнолоо тунхаглав.",
    ),
  ],
  [
    v("дарлал", "darlal", "oppression"),
    v("эрхшээл", "erkhsheel", "rule, dominion"),
    v("хошуу", "khoshuu", "banner (administrative unit)"),
    v("тусгаар тогтнол", "tusgaar togtnol", "independence"),
    v("тунхаглах", "tunkhaglakh", "to declare, proclaim"),
    v("далимдуулах", "dalimduulakh", "to take advantage of"),
    v("Богд хаан", "Bogd khaan", "the Bogd Khan"),
  ],
  [
    ex("Монгол 1911 онд тусгаар тогтнолоо тунхаглав.", "Mongol 1911 ond tusgaar togtnoloo tunkhaglav.", "Mongolia declared independence in 1911."),
    ex("Халхын ноёд 1691 онд Манжийн эрхшээлд оржээ.", "Khalkhiin noyod 1691 ond Manjiin erkhsheeld orjee.", "The Khalkha nobles came under Manchu rule in 1691."),
    ex("Богд хааныг хаан ширээнд залав.", "Bogd khaaniig khaan shireend zalav.", "The Bogd Khan was enthroned."),
    ex("Чин улс задарсныг далимдуулан шийдвэр гаргав.", "Chin uls zadarsniig dalimduulan shiidver gargav.", "They made the decision, taking advantage of the Qing collapse."),
  ],
  [
    Q("q1", "In which year did Mongolia declare independence from the Qing?", "Монгол Чин улсаас хэдэн онд тусгаар тогтнолоо тунхагласан бэ?", ["1911", "1921", "1990"], 0),
    Q("q2", "“To take advantage of” is…", "“To take advantage of” гэдэг нь…", ["далимдуулах", "тунхаглах", "залах"], 0),
    Q("q3", "Who became head of state in 1911?", "1911 онд хэн төрийн тэргүүн болсон бэ?", ["the Bogd Khan", "Sükhbaatar", "Chinggis Khaan"], 0),
    Q("q4", "хошуу in the Qing period was…", "Манжийн үеийн “хошуу” нь…", ["an administrative banner", "a monastery", "a tax"], 0),
  ],
);

const twentiethCentury = L(
  "c2-socialist-era",
  "The socialist era",
  "Социализмын үе",
  "1921, the People's Republic and its contested memory.",
  "1921 он, БНМАУ, түүний маргаантай дурсамж.",
  22,
  [
    T(
      "From 1921 to 1990",
      "1921-ээс 1990 он хүртэл",
      "In 1921 the People's Revolution, led by Д. Сүхбаатар and others with Soviet support, established a new government; after the Bogd Khan's death the Бүгд Найрамдах Монгол Ард Улс (БНМАУ, Mongolian People's Republic) was proclaimed in 1924. The period brought literacy, health care, urbanisation and industry (Darkhan, Erdenet), but also the repression of the 1930s, the destruction of monasteries and collectivisation (нэгдэлжих). Mongolia joined the United Nations in 1961.",
      "1921 онд Д. Сүхбаатар нарын удирдсан, Зөвлөлтийн дэмжлэгтэй Ардын хувьсгалаар шинэ засгийн газар байгуулагдаж, Богд хааныг нас барсны дараа 1924 онд Бүгд Найрамдах Монгол Ард Улсыг (БНМАУ) тунхагласан. Энэ үед бичиг үсэг, эрүүл мэнд, хотжилт, аж үйлдвэр (Дархан, Эрдэнэт) хөгжсөн боловч 1930-аад оны хэлмэгдүүлэлт, хийд сүмийн сүйрэл, нэгдэлжих хөдөлгөөн ч болсон. Монгол 1961 онд НҮБ-д элссэн.",
    ),
    T(
      "Discussing contested history",
      "Маргаантай түүхийг хэлэлцэх",
      "Present several perspectives: Нэг талаас … ололт амжилт гарсан, нөгөө талаас … хохирол учирсан. Use cautious attribution: Зарим түүхч … гэж үздэг бол зарим нь … гэж үздэг. (Some historians think …, while others think …) The ending -сан бол … in “X бол, Y” contrasts two groups. Words: ололт амжилт (achievements), хохирол (damage, losses), цагаатгах (to rehabilitate, of repression victims), дурсамж (memory, memoir).",
      "Олон талын байр суурийг харуул: Нэг талаас … ололт амжилт гарсан, нөгөө талаас … хохирол учирсан. Болгоомжтой холбогдуулах: Зарим түүхч … гэж үздэг бол зарим нь … гэж үздэг. “X бол, Y” бүтэц хоёр бүлгийг эсрэгцүүлнэ. Үгс: ололт амжилт, хохирол, цагаатгах, дурсамж.",
    ),
  ],
  [
    v("ардын хувьсгал", "ardiin khuvisgal", "people's revolution"),
    v("БНМАУ", "BNMAU", "Mongolian People's Republic"),
    v("нэгдэлжих", "negdeljikh", "collectivisation"),
    v("ололт амжилт", "ololt amjilt", "achievements"),
    v("хохирол", "khokhirol", "losses, damage"),
    v("цагаатгах", "tsagaatgakh", "to rehabilitate"),
    v("дурсамж", "dursamj", "memory, memoir"),
  ],
  [
    ex("БНМАУ-ыг 1924 онд тунхагласан.", "BNMAU-iig 1924 ond tunkhaglasan.", "The Mongolian People's Republic was proclaimed in 1924."),
    ex("Хэлмэгдсэн хүмүүсийг 1990-ээд онд цагаатгасан.", "Khelmegdsen khümüüsiig 1990-eed ond tsagaatgasan.", "The victims of repression were rehabilitated in the 1990s."),
    ex("Зарим түүхч ололт амжилтыг онцолдог бол зарим нь хохирлыг онцолдог.", "Zarim tüükhch ololt amjiltiig ontsoldog bol zarim n' khokhirliig ontsoldog.", "Some historians stress the achievements, while others stress the losses."),
    ex("Өвөөгийн дурсамжаас тэр үеийн амьдралыг мэдэж болно.", "Övöögiin dursamjaas ter üeiin am'draliig medej bolno.", "From grandfather's memoir one can learn about life in that era."),
  ],
  [
    Q("q1", "When was the Mongolian People's Republic proclaimed?", "БНМАУ хэдэн онд тунхаглагдсан бэ?", ["1924", "1911", "1961"], 0),
    Q("q2", "“To rehabilitate” victims of repression is…", "Хэлмэгдэгсдийг “to rehabilitate” гэдэг нь…", ["цагаатгах", "хэлмэгдүүлэх", "шийтгэх"], 0),
    Q("q3", "Which structure contrasts two groups of historians?", "Аль бүтэц хоёр бүлэг түүхчийг эсрэгцүүлэх вэ?", ["Зарим нь … гэж үздэг бол зарим нь …", "Учир нь …", "Хэрэв … бол"], 0),
    Q("q4", "When did Mongolia join the UN?", "Монгол НҮБ-д хэдэн онд элссэн бэ?", ["1961", "1921", "1992"], 0),
  ],
);

const democracy1990 = L(
  "c2-democratic-revolution",
  "The 1990 Democratic Revolution",
  "1990 оны Ардчилсан хувьсгал",
  "The peaceful transition and how it is remembered.",
  "Тайван шилжилт, түүнийг хэрхэн дурсдаг.",
  22,
  [
    T(
      "A peaceful revolution",
      "Тайван хувьсгал",
      "In December 1989 young people gathered in Ulaanbaatar calling for reform. Leaders such as С. Зориг, Э. Бат-Үүл and Ц. Элбэгдорж formed the Mongolian Democratic Union. In March 1990 a hunger strike (өлсгөлөн тэмцэл) on Sükhbaatar Square led the Politburo to resign. The first multi-party elections followed in July 1990, the new Constitution in 1992, and a market economy replaced central planning. The revolution was remarkable for being peaceful: no shot was fired.",
      "1989 оны 12-р сард залуучууд Улаанбаатарт цугларч шинэчлэл шаардав. С. Зориг, Э. Бат-Үүл, Ц. Элбэгдорж нар Монголын Ардчилсан Холбоог байгуулсан. 1990 оны 3-р сард Сүхбаатарын талбайд болсон өлсгөлөн тэмцлийн дараа Улс төрийн товчоо огцорсон. 1990 оны 7-р сард анхны олон намын сонгууль, 1992 онд шинэ Үндсэн хууль батлагдаж, төлөвлөгөөт эдийн засгийг зах зээл орлосон. Нэг ч сум буудалгүй тайван өрнөсөн нь онцлог.",
    ),
    T(
      "Commemorative language",
      "Дурсах хэллэг",
      "Speeches marking the anniversary use: … -ын ой (anniversary), … -ыг дурсан санах (to commemorate), … -д хүндэтгэл үзүүлэх (to pay tribute to), гавьяа (merit, service), түүхэн ач холбогдол (historic significance), … -ын төлөө тэмцэх (to fight for). Ардчиллын төлөө тэмцэгчдийн гавьяаг бид хэзээ ч мартахгүй. (We will never forget the merits of those who fought for democracy.)",
      "Ойн үгэнд: … -ын ой, … -ыг дурсан санах, … -д хүндэтгэл үзүүлэх, гавьяа, түүхэн ач холбогдол, … -ын төлөө тэмцэх. Ардчиллын төлөө тэмцэгчдийн гавьяаг бид хэзээ ч мартахгүй.",
    ),
  ],
  [
    v("ардчилал", "ardchilal", "democracy"),
    v("өлсгөлөн тэмцэл", "ölsgölön temtsel", "hunger strike"),
    v("огцрох", "ogtsrokh", "to resign"),
    v("олон намын", "olon namiin", "multi-party"),
    v("зах зээл", "zakh zeel", "market (economy)"),
    v("ой", "oi", "anniversary"),
    v("гавьяа", "gav'yaa", "merit, distinguished service"),
    v("дурсан санах", "dursan sanakh", "to commemorate"),
  ],
  [
    ex("1990 оны хувьсгал нэг ч сум буудалгүй тайван өрнөсөн.", "1990 onii khuvisgal neg ch sum buudalgüi taivan örnösön.", "The 1990 revolution unfolded peacefully, without a single shot."),
    ex("Өлсгөлөн тэмцлийн дараа Улс төрийн товчоо огцорсон.", "Ölsgölön temtsliin daraa Uls töriin tovchoo ogtsorson.", "After the hunger strike the Politburo resigned."),
    ex("Бид ардчиллын ойг дурсан санаж байна.", "Bid ardchilliin oig dursan sanaj baina.", "We are commemorating the anniversary of democracy."),
    ex("Тэмцэгчдийн гавьяаг хэзээ ч мартахгүй.", "Temtsegchdiin gav'yaag khezee ch martakhgüi.", "We will never forget the merits of the fighters."),
  ],
  [
    Q("q1", "What happened in March 1990 on Sükhbaatar Square?", "1990 оны 3-р сард Сүхбаатарын талбайд юу болсон бэ?", ["a hunger strike", "a military parade", "a Naadam festival"], 0),
    Q("q2", "“To resign” is…", "“To resign” гэдэг нь…", ["огцрох", "сонгогдох", "тэмцэх"], 0),
    Q("q3", "What made the 1990 revolution remarkable?", "1990 оны хувьсгалын онцлог юу вэ?", ["it was peaceful", "it lasted ten years", "it was led by the army"], 0),
    Q("q4", "“Anniversary” is…", "“Anniversary” гэдэг нь…", ["ой", "гавьяа", "сонгууль"], 0),
  ],
);

const module5 = mod(
  5,
  "history-through-sources",
  ["History through sources", "Сурвалжаар дамжсан түүх"],
  ["The Great Mongol State, Chinggis's sayings, Qing rule and 1911, the socialist era and 1990.", "Их Монгол Улс, Чингисийн билиг, Манжийн үе ба 1911, социализм, 1990 он."],
  [empireBuilding, chinggisSayings, qingIndependence, twentiethCentury, democracy1990],
);

export const mongolianC2Part1: Module[] = [module1, module2, module3, module4, module5];
