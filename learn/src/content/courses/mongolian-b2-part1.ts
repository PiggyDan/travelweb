import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — B2 (Upper intermediate), modules 1–5.
 *
 * DRAFT CONTENT, NOT PUBLISHED: part of the in-development B2 course. Must be checked by a
 * qualified Mongolian teacher before publication.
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

/* ───────────── Module 1: People and character ───────────── */

const characterWords = L(
  "b2-character-words",
  "Describing character",
  "Зан чанарыг дүрслэх",
  "Rich vocabulary for personality, virtues and flaws.",
  "Зан чанар, давуу ба сул талыг илэрхийлэх баялаг үгс.",
  19,
  [
    T(
      "Virtues and flaws",
      "Сайн ба муу зан",
      "At B2 you need more than сайн and муу. Positive traits: даруу (modest), хөдөлмөрч (hardworking), шударга (honest, fair), өгөөмөр (generous), тэвчээртэй (patient), шулуун (straightforward, frank). Negative or mixed traits: харамч (stingy), омог (proud, arrogant), зөрүүд (stubborn), хэрүүлч (quarrelsome), хоцрогдсон (old-fashioned). Together they describe зан чанар (character): Тэр зан чанар сайтай хүн. (He is a person of good character.)\n\nMany of these are built with -ч (a doer or habitual quality: хөдөлмөр + ч = хөдөлмөрч, харам + ч = харамч) or with -тай/-тэй, -гүй (having, lacking): тэвчээртэй (with patience), тэвчээргүй (impatient). Notice the vowel harmony: -тай/-той after back-vowel words (тэвчээр is front, so тэвчээртэй; зан is back, so зантай), -тэй after front-vowel words.",
      "Дунд шатанд “сайн”, “муу” гэхээс илүү үг хэрэгтэй. Сайн талууд: даруу, хөдөлмөрч, шударга, өгөөмөр, тэвчээртэй, шулуун. Муу эсвэл холимог талууд: харамч, омог, зөрүүд, хэрүүлч, хоцрогдсон. Эдгээр нь зан чанарыг илэрхийлнэ: Тэр зан чанар сайтай хүн.\n\nЭдгээр үгийн ихэнх нь -ч (хөдөлмөр + ч = хөдөлмөрч, харам + ч = харамч) эсвэл -тай/-тэй, -гүй (тэвчээртэй, тэвчээргүй) дагавраар бүтнэ. Эгшгийн зохицол: хойд эгшигтэй үгэнд -тай, -той, өмнөд эгшигтэй үгэнд -тэй: зантай, тэвчээртэй.",
    ),
    T(
      "Softening and contrasting",
      "Зөөлрүүлэх, харьцуулах",
      "To avoid sounding blunt use зарим талаар (in some ways), нэлээд (rather), арай (a little too): Тэр арай харамч. (He is a bit stingy.) To contrast two traits use ч … ч, боловч, харин: Тэр шулуун боловч хэзээ ч хэнийг ч гомдоодоггүй. (He is frank, but never hurts anyone.) A famous pair is ухаалаг (clever) versus заль мэхтэй (cunning). Mongolian also loves proverbs about character; you will meet them in module 5 of C1.",
      "Шулуухан сонсогдохоос зайлсхийхийн тулд “зарим талаар”, “нэлээд”, “арай” гэх мэт үг хэрэглэнэ: Тэр арай харамч. Хоёр зан чанарыг харьцуулахдаа “боловч”, “харин” хэрэглэнэ: Тэр шулуун боловч хэнийг ч гомдоодоггүй. Ухаалаг ба заль мэхтэй гэсэн хос үгийг ялгаж сур.",
    ),
    N(
      "Calling a person өгөөмөр is a strong compliment; calling them харамч is a real criticism. Use арай or нэлээд to soften it.",
      "Хүнийг “өгөөмөр” гэвэл хамгийн сайн сайшаал, “харамч” гэвэл шүүмжлэл болно. Зөөлрүүлэхдээ “арай”, “нэлээд” хэрэглэ.",
    ),
  ],
  [
    v("зан чанар", "zan chanar", "character, personality"),
    v("даруу", "daruu", "modest, humble"),
    v("хөдөлмөрч", "khödölmörch", "hardworking"),
    v("шударга", "shudarga", "honest, fair"),
    v("харамч", "kharamch", "stingy"),
    v("өгөөмөр", "ögöömör", "generous"),
    v("тэвчээртэй", "tevcheertei", "patient"),
    v("шулуун", "shuluun", "frank, straightforward"),
    v("зөрүүд", "zörüüd", "stubborn"),
  ],
  [
    ex("Тэр даруу, хөдөлмөрч хүн.", "Ter daruu, khödölmörch khün.", "He is a modest, hardworking person."),
    ex("Миний багш маш тэвчээртэй.", "Minii bagsh mash tevcheertei.", "My teacher is very patient."),
    ex("Шударга хүнийг хүн бүр хүндэлдэг.", "Shudarga khünii khün bür khündeldeg.", "Everybody respects an honest person."),
    ex("Тэр шулуун боловч хэнийг ч гомдоодоггүй.", "Ter shuluun bolovch khenii ch gomdoodoggüi.", "He is frank, but he never hurts anyone."),
    ex("Манай ах арай зөрүүд.", "Manai akh arai zörüüd.", "My elder brother is a little stubborn."),
  ],
  [
    Q("q1", "Which word means “generous”?", "“Generous” гэсэн үг аль нь вэ?", ["харамч", "өгөөмөр", "зөрүүд"], 1),
    Q("q2", "Which word means “lacking patience”?", "“Тэвчээргүй” гэж юу гэсэн үг вэ?", ["impatient", "very patient", "hardworking"], 0),
    Q("q3", "Choose the sentence with correct softening: “He is a bit stingy.”", "“Тэр арай харамч” гэдгийг сонго.", ["Тэр арай харамч.", "Тэр арай өгөөмөр биш.", "Тэр арай шударга."], 0),
    Q("q4", "Which suffix builds хөдөлмөрч from хөдөлмөр?", "Хөдөлмөр → хөдөлмөрч, ямар дагавар вэ?", ["-тай", "-гүй", "-ч"], 2),
  ],
);

const relationships = L(
  "b2-relationships",
  "Relationships and trust",
  "Харилцаа ба итгэл",
  "Talk about friends, neighbours, family and conflicts.",
  "Найз нөхөд, хөрш, садан төрөл, зөрчлийн тухай ярих.",
  20,
  [
    T(
      "People around us",
      "Эргэн тойрны хүмүүс",
      "харилцаа (relationship, contact) is the key word of this lesson. People: найз (friend), нөхөр (comrade, husband), хамт олон (colleagues, community), хөрш (neighbour), садан төрөл (relatives), танил (acquaintance). Qualities of a relationship: итгэл (trust), хүндлэл (respect), нөхөрлөл (friendship), найрсаг (friendly), нээлттэй (open).\n\nVerbs: итгэх (to trust, with -д: Би түүнд итгэдэг), хүндэтгэх (to respect), харилцах (to communicate, to deal with), ойлголцох (to understand each other), зөрчилдөх (to be in conflict), эвлэрэх (to reconcile).",
      "“Харилцаа” нь энэ хичээлийн гол үг. Хүмүүс: найз, нөхөр, хамт олон, хөрш, садан төрөл, танил. Харилцааны чанар: итгэл, хүндлэл, нөхөрлөл, найрсаг, нээлттэй.\n\nҮйл: итгэх (түүнд итгэх), хүндэтгэх, харилцах, ойлголцох, зөрчилдөх, эвлэрэх.",
    ),
    T(
      "The reciprocal -лц-/-лд-",
      "Хамтарсан хэв: -лц-, -лд-",
      "The suffixes -лц-/-лдэ- show that people do something together or to each other: ойлгох (to understand) → ойлголцох (to understand each other); зөвлөх (to advise) → зөвлөлдөх (to consult one another); тохирох (to suit) → тохиролцох (to agree); тэмцэх → тэмцлцэх? no, learn the whole verbs as units. Use the pronoun хоорондоо (among themselves): Бид хоорондоо сайн ойлголцдог. (We understand each other well.) Тэд эвлэрсэн. (They reconciled.)",
      "-лц-, -лд- дагавар нь үйлдлийг хамтдаа, бие биедээ хийхийг заана: ойлгох → ойлголцох, зөвлөх → зөвлөлдөх, тохирох → тохиролцох. “Хоорондоо” гэсэн үгтэй хэрэглэнэ: Бид хоорондоо сайн ойлголцдог. Тэд эвлэрсэн.",
    ),
  ],
  [
    v("харилцаа", "khariltsaa", "relationship, communication"),
    v("нөхөрлөл", "nökhörlöl", "friendship"),
    v("хөрш", "khörsh", "neighbour"),
    v("садан төрөл", "sadan töröl", "relatives"),
    v("итгэх", "itgekh", "to trust"),
    v("хүндэтгэх", "khündetgekh", "to respect"),
    v("ойлголцох", "oilgoltsokh", "to understand each other"),
    v("зөрчилдөх", "zörchildökh", "to be in conflict"),
    v("эвлэрэх", "evlerekh", "to reconcile"),
    v("найрсаг", "nairsag", "friendly"),
  ],
  [
    ex("Бид хоорондоо сайн ойлголцдог.", "Bid khoorondoo sain oilgoltsdog.", "We understand each other well."),
    ex("Манай хөрш маш найрсаг хүн.", "Manai khörsh mash nairsag khün.", "Our neighbour is a very friendly person."),
    ex("Хамт олон ажлын талаар зөвлөлдсөн.", "Khamt olon ajliin talaar zövlöldsön.", "The colleagues consulted about the work."),
    ex("Итгэлгүй бол харилцаа бат бөх байхгүй.", "Itgelgüi bol khariltsaa bat bökh baikhgüi.", "Without trust a relationship is not firm."),
    ex("Тэд удаан зөрчилдсөний дараа эвлэрсэн.", "Ted udaan zörchildsönii daraa evlersen.", "They reconciled after a long conflict."),
  ],
  [
    Q("q1", "“To reconcile” is…", "“To reconcile” гэдэг нь…", ["зөрчилдөх", "эвлэрэх", "итгэх"], 1),
    Q("q2", "Which means “to understand each other”?", "“Бие биенээ ойлгох” гэсэн үг аль нь вэ?", ["ойлголцох", "хүндэтгэх", "харилцах"], 0),
    Q("q3", "Choose the correct sentence.", "Зөв өгүүлбэрийг сонго.", ["Би түүнийг итгэдэг.", "Би түүнд итгэдэг.", "Би түүнээс итгэдэг."], 1),
    Q("q4", "Which word means “relatives”?", "“Relatives” гэсэн үг аль нь вэ?", ["хөрш", "хамт олон", "садан төрөл"], 2),
  ],
);

const participleChains = L(
  "b2-participle-chains",
  "Relative clauses and -сан нь, -х нь, -даг нь",
  "Тодотгол өгүүлбэр ба -сан нь, -х нь, -даг нь",
  "Build long noun phrases with participles and use them as subjects.",
  "Үйлт нэрээр урт тодотгол бүтээж, хэргэмжлэл болгох.",
  24,
  [
    T(
      "Participles as relative clauses",
      "Үйлт нэр тодотгол болох нь",
      "Mongolian has no word for “who” or “which” in a relative clause. The participle sits before the noun and replaces the clause: -сан/-сэн/-сон/-сөн (completed): Надад тусалсан хүн (the person who helped me); -даг/-дэг/-дог/-дөг (habitual): Би байнга уншдаг ном (the book I always read); -х (future, general): Маргааш эхлэх хурал (the meeting that begins tomorrow); -аа/-ээ (continuing): Ярьж байгаа хүн (the person who is speaking).\n\nThe subject of the clause goes in the genitive when it differs from the main subject: Миний уншсан ном (the book that I read). Chains are possible: Багшийн надад заасан үг (the word the teacher taught me).",
      "Монгол хэлэнд “хэн”, “аль” гэсэн холбоо үг байхгүй. Үйлт нэр нэрийн өмнө орж тодотгол болно: -сан (өнгөрсөн): Надад тусалсан хүн; -даг (ердийн): Би байнга уншдаг ном; -х (ирээдүй): Маргааш эхлэх хурал; -ж байгаа (үргэлжилж буй): Ярьж байгаа хүн.\n\nӨөр өгүүлэгдэхүүнтэй бол өгүүлэгдэхүүн нь тийн ялгалын харьяалахад орно: Миний уншсан ном. Хэд хэдэн тодотгол гинжилж болно: Багшийн надад заасан үг.",
    ),
    T(
      "-сан нь, -х нь, -даг нь as subject or topic",
      "-сан нь, -х нь, -даг нь өгүүлэгдэхүүн болох",
      "Adding нь (a pointer, “the fact that”) turns a participle into a noun phrase that can be a subject: Чи ирсэн нь надад таалагдлаа. (That you came pleased me.) Өглөө эрт босдог нь сайн зуршил. (Getting up early is a good habit.) Маргааш хуралд оролцох нь чухал. (Attending tomorrow's meeting is important.)\n\nChoose the participle by meaning: -сан нь = a fact already done; -даг нь = a habit; -х нь = something yet to happen or in general. With a different agent put it in the genitive or accusative: Түүний шударгаар ярьдаг нь надад таалагддаг. (I like that he speaks honestly.)",
      "“Нь” нэмснээр үйлт нэр өгүүлэгдэхүүн болдог: Чи ирсэн нь надад таалагдлаа. Өглөө эрт босдог нь сайн зуршил. Маргааш хуралд оролцох нь чухал.\n\nУтгаар нь сонго: -сан нь = болсон баримт; -даг нь = зуршил; -х нь = болох эсвэл ерөнхий зүйл. Өөр үйлдэгч байвал харьяалахын тийн ялгал хэрэглэнэ: Түүний шударгаар ярьдаг нь надад таалагддаг.",
    ),
    N(
      "Subject clauses with нь usually come first in the sentence; the predicate (сайн, чухал, таалагдлаа) comes last.",
      "Нь-тэй өгүүлэгдэхүүн өгүүлбэрийн эхэнд, хэллэг нь төгсгөлд орно.",
    ),
  ],
  [
    v("тусалсан", "tusalsan", "who helped"),
    v("зуршил", "zurshil", "habit"),
    v("оролцох", "oroltsokh", "to take part"),
    v("таалагдах", "taalagdakh", "to please, to be liked"),
    v("чухал", "chukhal", "important"),
    v("шударгаар", "shudargaar", "honestly"),
    v("тодотгол", "todotgol", "attribute, modifier"),
    v("өгүүлэгдэхүүн", "ögüülegdekhüün", "subject (grammar)"),
  ],
  [
    ex("Надад тусалсан хүн бол миний багш.", "Nadad tusalsan khün bol minii bagsh.", "The person who helped me is my teacher."),
    ex("Түүний сайн тал нь хэзээ ч үнэнээ хэлдэг нь.", "Tüünii sain tal ni khezee ch ünenee kheldeg ni.", "His good side is that he always tells the truth."),
    ex("Чи ирсэн нь надад таалагдлаа.", "Chi irsen ni nadad taalagdlaa.", "I liked it that you came."),
    ex("Өглөө эрт босдог нь сайн зуршил.", "Öglöö ert bosdog ni sain zurshil.", "Getting up early is a good habit."),
    ex("Маргааш хуралд оролцох нь чухал.", "Margaash khurald oroltsokh ni chukhal.", "It is important to attend tomorrow's meeting."),
  ],
  [
    Q("q1", "“The book I read” is…", "“Миний уншсан ном” гэж юу вэ?", ["Миний уншсан ном", "Би уншдаг нь ном", "Миний уншах ном болсон"], 0),
    Q("q2", "Which participle shows a habit?", "Зуршлыг аль нь заах вэ?", ["-сан", "-даг", "-х"], 1),
    Q("q3", "Fill in: Өглөө эрт босох ___ сайн.", "Нөхөх: Өглөө эрт босох ___ сайн.", ["нь", "ч", "аас"], 0),
    Q("q4", "“That you came pleased me.”", "“Чамайг ирсэн нь баярлуулсан” гэж хэрхэн хэлэх вэ?", ["Чи ирэх нь надад таалагдсан.", "Чи ирсэн нь надад таалагдлаа.", "Чи ирдэг нь надад таалагдаж байна."], 1),
  ],
);

const nominalisation = L(
  "b2-nominalisation",
  "Nominalisation with -лт, -лга and -л",
  "Нэр үг бүтээх: -лт, -лга, -л",
  "Turn verbs into nouns of action and result.",
  "Үйл үгээс үйлдлийн болон үр дүнгийн нэр үг бүтээх.",
  20,
  [
    T(
      "-лт and -л",
      "-лт ба -л",
      "-лт (the same form after any stem) names an action or its result: өөрчлөх → өөрчлөлт (change), сонгох → сонголт (choice), шалгах → шалгалт (exam, test), хүлээх → хүлээлт (expectation), ойлгох → ойлголт (understanding, concept). -л makes a shorter noun: хөгжих → хөгжил (development), тэмцэх → тэмцэл (struggle), бэлтгэх → бэлтгэл (preparation).\n\nThese nouns are the backbone of newspaper and academic style: Эдийн засгийн өсөлт (economic growth) is more natural than saying that the economy grows.",
      "-лт нь үйлдэл эсвэл үр дүнг нэрлэнэ: өөрчлөх → өөрчлөлт, сонгох → сонголт, шалгах → шалгалт, хүлээх → хүлээлт, ойлгох → ойлголт. -л нь богино нэр үг үүсгэнэ: хөгжих → хөгжил, тэмцэх → тэмцэл, бэлтгэх → бэлтгэл.\n\nЭдгээр нэр үг сонин хэвлэл, эрдэм шинжилгээний бичигт их хэрэглэгдэнэ: Эдийн засгийн өсөлт.",
    ),
    T(
      "-лга/-лго and abstract nouns",
      "-лга, -лго ба хийсвэр нэр",
      "-лга/-лго/-лгэ/-лгө makes nouns of process or the content of an activity: турших → туршлага (experience), зөвлөх → зөвлөлгөө (advice, consultation). Learn each noun by heart; harmony decides the vowel: -лга after back vowels (туршлага), -лгөө after front rounded ones (зөвлөлгөө). In sentences they behave like any noun: Надад ажлын туршлага дутагдаж байна. (I lack work experience.) Багшийн зөвлөлгөө надад тус боллоо. (The teacher's advice helped me.)",
      "-лга, -лго, -лгэ, -лгө нь үйл явц, үйл ажиллагааны агуулгыг нэрлэнэ: турших → туршлага, зөвлөх → зөвлөлгөө. Эгшгийн зохицлоор сонгогдоно: туршлага, зөвлөлгөө. Өгүүлбэрт ердийн нэр шиг хэрэглэнэ: Надад ажлын туршлага дутагдаж байна. Багшийн зөвлөлгөө надад тус боллоо.",
    ),
  ],
  [
    v("өөрчлөлт", "öörchlölt", "change"),
    v("сонголт", "songolt", "choice"),
    v("шалгалт", "shalgalt", "exam"),
    v("хүлээлт", "khüleelt", "expectation"),
    v("ойлголт", "oilgolt", "understanding, concept"),
    v("хөгжил", "khögjil", "development"),
    v("тэмцэл", "temtsel", "struggle"),
    v("туршлага", "turshlaga", "experience"),
    v("зөвлөлгөө", "zövlölgöö", "advice"),
  ],
  [
    ex("Энэ шийдвэр бидний амьдралд том өөрчлөлт авчирна.", "Ene shiidver bidnii amidrald tom öörchlölt avchirna.", "This decision will bring a big change to our lives."),
    ex("Шалгалтад бэлтгэх нь цаг шаардана.", "Shalgaltad beltgekh ni tsag shaardana.", "Preparing for the exam takes time."),
    ex("Надад ажлын туршлага дутагдаж байна.", "Nadad ajliin turshlaga dutagdaj baina.", "I lack work experience."),
    ex("Багшийн зөвлөлгөө надад маш их тус боллоо.", "Bagshiin zövlölgöö nadad mash ikh tus bolloo.", "The teacher's advice helped me a lot."),
    ex("Хүн бүрийн сонголт өөр байдаг.", "Khün büriin songolt öör baidag.", "Everyone's choice is different."),
  ],
  [
    Q("q1", "The noun from шалгах is…", "Шалгах → ?", ["шалгалт", "шалгал", "шалгалга"], 0),
    Q("q2", "Which noun means “experience”?", "“Experience” гэсэн нэр үг аль нь вэ?", ["зөвлөлгөө", "хөгжил", "туршлага"], 2),
    Q("q3", "Which suffix gives хөгжил from хөгжих?", "Хөгжих → хөгжил, ямар дагавар вэ?", ["-л", "-лт", "-тай"], 0),
    Q("q4", "Choose the best word: Багшийн ___ надад тус боллоо.", "Нөхөх: Багшийн ___ надад тус боллоо.", ["тэмцэл", "зөвлөлгөө", "хүлээлт"], 1),
  ],
);

const dialogueColleague = L(
  "b2-dialogue-new-colleague",
  "Dialogue: A new colleague",
  "Харилцан яриа: Шинэ хамт олон",
  "Read a conversation that uses participle chains and character vocabulary.",
  "Үйлт нэрийн гинж, зан чанарын үгс бүхий яриаг унших.",
  18,
  [
    T(
      "Read the dialogue",
      "Яриаг унших",
      "Болд: Сараа, шинээр ирсэн Энхээг мэдэх үү?\nСараа: Мэдэлгүй яахав. Өчигдөр над руу залгасан хүн тэр юм.\nБолд: Тэр ямар хүн бэ?\nСараа: Маш даруу, хөдөлмөрч. Түүний хамгийн сайн тал нь хүн бүртэй сайн ойлголцдог нь.\nБолд: Бидний хамт олонд тохирно доо. Өөр юуг нь анзаарсан бэ?\nСараа: Заримдаа арай шулуун ярьдаг. Гэхдээ үнэнийг хэлдэг нь надад таалагддаг.\nБолд: Тэгвэл маргаашийн хурал дээр танилцуулъя.\n\nBold: Saraa, do you know Enkhee, who has just arrived?\nSaraa: Of course. He is the person who phoned me yesterday.\nBold: What kind of person is he?\nSaraa: Very modest and hardworking. His best side is that he gets on with everybody.\nBold: He will suit our team. What else did you notice?\nSaraa: Sometimes he speaks a little too frankly. But I like that he tells the truth.\nBold: Then let's introduce him at tomorrow's meeting.",
      "Болд: Сараа, шинээр ирсэн Энхээг мэдэх үү?\nСараа: Мэдэлгүй яахав. Өчигдөр над руу залгасан хүн тэр юм.\nБолд: Тэр ямар хүн бэ?\nСараа: Маш даруу, хөдөлмөрч. Түүний хамгийн сайн тал нь хүн бүртэй сайн ойлголцдог нь.\nБолд: Бидний хамт олонд тохирно доо. Өөр юуг нь анзаарсан бэ?\nСараа: Заримдаа арай шулуун ярьдаг. Гэхдээ үнэнийг хэлдэг нь надад таалагддаг.\nБолд: Тэгвэл маргаашийн хурал дээр танилцуулъя.",
    ),
    T(
      "Language points",
      "Хэлний онцлог",
      "Find the chains: шинээр ирсэн Энхээ (Enkhee who has just arrived), өчигдөр над руу залгасан хүн (the person who phoned me yesterday). Find the nominal clauses: ойлголцдог нь, хэлдэг нь. Notice the sentence particles доо, яахав that give colloquial warmth. Тохирох (to suit) takes the dative: хамт олонд тохирно.",
      "Гинжийг ол: шинээр ирсэн Энхээ, өчигдөр над руу залгасан хүн. Нэрлэсэн өгүүлбэр: ойлголцдог нь, хэлдэг нь. “Доо”, “яахав” зэрэг аман ярианы сул үгс ярианд дулаан өнгө өгнө. “Тохирох” үг өгөх орыг авна: хамт олонд тохирно.",
    ),
  ],
  [
    v("шинээр", "shineer", "newly"),
    v("мэдэлгүй яахав", "medelgüi yaakhav", "of course I know"),
    v("анзаарах", "anzaarakh", "to notice"),
    v("тохирох", "tokhirokh", "to suit, to fit"),
    v("танилцуулах", "taniltsuulakh", "to introduce"),
    v("заримдаа", "zarimdaa", "sometimes"),
    v("гэхдээ", "gekhdee", "but, however"),
    v("хамт олон", "khamt olon", "team, colleagues"),
  ],
  [
    ex("Өчигдөр над руу залгасан хүн тэр юм.", "Öchigdör nad ruu zalgasan khün ter yum.", "He is the person who phoned me yesterday."),
    ex("Хүн бүртэй ойлголцдог нь түүний давуу тал.", "Khün bürtei oilgoltsdog ni tüünii davuu tal.", "Getting on with everybody is his strength."),
    ex("Заримдаа арай шулуун ярьдаг.", "Zarimdaa arai shuluun yaridag.", "Sometimes he speaks a little too frankly."),
    ex("Маргаашийн хурал дээр танилцуулъя.", "Margaashiin khural deer taniltsuulya.", "Let's introduce him at tomorrow's meeting."),
  ],
  [
    Q("q1", "What does Saraa like about Enkhee?", "Сараа Энхээгийн юуг нь сайшаав?", ["He tells the truth", "He is rich", "He is tall"], 0),
    Q("q2", "Which is a relative clause in the dialogue?", "Диалогт тодотгол өгүүлбэр аль нь вэ?", ["Тэр ямар хүн бэ?", "Өчигдөр над руу залгасан хүн", "Тэгвэл танилцуулъя"], 1),
    Q("q3", "Хамт олонд тохирно uses which case?", "“Хамт олонд тохирно” ямар тийн ялгал вэ?", ["accusative", "ablative", "dative"], 2),
    Q("q4", "Where will they introduce him?", "Түүнийг хаана танилцуулах вэ?", ["at tomorrow's meeting", "at the market", "at the airport"], 0),
  ],
);

/* ───────────── Module 2: Work and society ───────────── */

const workEconomyWords = L(
  "b2-work-economy-words",
  "Work and the economy",
  "Ажил ба эдийн засаг",
  "Employment, wages, taxes and the labour market in precise words.",
  "Ажил эрхлэлт, цалин, татвар, хөдөлмөрийн зах зээлийн нарийн үгс.",
  20,
  [
    T(
      "Employment vocabulary",
      "Ажил эрхлэлтийн үг хэллэг",
      "ажил эрхлэлт (employment) and ажилгүйдэл (unemployment) are standard news words. Related: цалин (salary), хөлс (pay for a job), татвар (tax), гэрээ (contract), мэргэжил (profession), ажил олгогч (employer), ажилтан (employee), зах зээл (market), үйлдвэрлэл (production), үйлчилгээ (services). Verbs: ажилд авах (to hire), ажлаас халах (to dismiss), цалинжуулах (to pay), татвар төлөх (to pay tax), нэмэгдэх/буурах (to rise/fall).\n\nContract types: байнгын ажил (permanent), гэрээт ажил (contract work), цагийн ажил (part-time).",
      "Ажил эрхлэлт, ажилгүйдэл бол мэдээний өдөр тутмын үг. Холбоотой үгс: цалин, хөлс, татвар, гэрээ, мэргэжил, ажил олгогч, ажилтан, зах зээл, үйлдвэрлэл, үйлчилгээ. Үйл: ажилд авах, ажлаас халах, татвар төлөх, нэмэгдэх, буурах.\n\nГэрээний төрөл: байнгын ажил, гэрээт ажил, цагийн ажил.",
    ),
    T(
      "Describing trends",
      "Хандлагыг тайлбарлах",
      "To report change use verbs with -ж байна (is …ing): Ажилгүйдэл буурч байна. Татварын орлого нэмэгдэж байна. Comparative forms: илүү (more), бага (less), хамгийн (most): Хамгийн их цалин. With percentages: 5 хувиар өссөн (rose by 5 per cent). The instrumental -аар shows the measure of change.",
      "Өөрчлөлтийг тайлбарлахдаа -ж байна хэлбэр хэрэглэнэ: Ажилгүйдэл буурч байна. Харьцуулалт: илүү, бага, хамгийн. Хувь: 5 хувиар өссөн. Өөрчлөлтийн хэмжээг үйлдэх тийн ялгал заана.",
    ),
  ],
  [
    v("ажил эрхлэлт", "ajil erkhlelt", "employment"),
    v("ажилгүйдэл", "ajilgüidel", "unemployment"),
    v("цалин", "tsalin", "salary"),
    v("татвар", "tatvar", "tax"),
    v("гэрээ", "geree", "contract"),
    v("мэргэжил", "mergejil", "profession"),
    v("зах зээл", "zakh zeel", "market"),
    v("үйлдвэрлэл", "üildverlel", "production"),
    v("үйлчилгээ", "üilchilgee", "service"),
  ],
  [
    ex("Ажилгүйдлийн түвшин буурсан.", "Ajilgüidliin tüvshin buursan.", "The unemployment rate has fallen."),
    ex("Тэр компанид гэрээгээр ажилладаг.", "Ter kompanid gereegeer ajilladag.", "He works at that company on a contract."),
    ex("Татварын орлого жил бүр нэмэгдэж байна.", "Tatvaryn orlogo jil bür nemegdej baina.", "Tax revenue rises every year."),
    ex("Мэргэжлээрээ ажил олоход хэцүү байна.", "Mergejleeree ajil olokhod khetsüü baina.", "It is hard to find work in one's profession."),
    ex("Цалин өнгөрсөн жилээс 5 хувиар өссөн.", "Tsalin öngörsön jilees 5 khuviar ösösön.", "Salaries rose 5 per cent on last year."),
  ],
  [
    Q("q1", "“Unemployment” is…", "“Unemployment” гэдэг нь…", ["ажил эрхлэлт", "ажилгүйдэл", "ажил олгогч"], 1),
    Q("q2", "Which means “to pay tax”?", "“To pay tax” гэсэн үг аль нь вэ?", ["татвар төлөх", "цалин авах", "гэрээ хийх"], 0),
    Q("q3", "“Rose by 5 per cent” uses…", "“5 хувиар өссөн” дахь -аар нь…", ["the measure of change", "a place", "a reason only"], 0),
    Q("q4", "The employer is…", "Ажил олгогч гэж хэн бэ?", ["ажилтан", "ажлыг өгдөг этгээд", "цалин"], 1),
  ],
);

const officialLetters = L(
  "b2-official-letters",
  "Official register and letters",
  "Албан бичгийн хэл",
  "Write and read formal letters with -на уу and -хыг хүсье.",
  "Албан захидлын хэв маяг: -на уу, -хыг хүсье.",
  23,
  [
    T(
      "Formal requests",
      "Албан хүсэлт",
      "In the formal register, direct imperatives sound harsh. Use polite structures instead. -на уу/-нэ үү/-но уу/-нө үү (do kindly …): Хариуг долоо хоногийн дотор ирүүлнэ үү. (Please send the reply within a week.) -хыг хүсье/-хыг хүсч байна (we ask that…): Таныг уулзалтад оролцохыг хүсье. (We ask you to take part in the meeting.) -хыг хүсэж байна is the same in an informal letter: Та мэдэгдэхийг хүсч байна. The accusative -ыг/-ийг marks the person asked.\n\nOther formulas: -хыг мэдэгдье (we inform that…), -хыг танаас хүсье (we ask of you), -хыг хүлээн авна уу (please accept…).",
      "Албан хэллэгт шууд тушаал хатуу сонсогдоно. Хүндэтгэлтэй бүтцийг хэрэглэнэ. -на уу: Хариуг долоо хоногийн дотор ирүүлнэ үү. -хыг хүсье, -хыг хүсч байна: Таныг уулзалтад оролцохыг хүсье. Хэнээс хүсэж байгаагаа “-ыг” тийн ялгалаар заана.\n\nБусад томьёо: -хыг мэдэгдье, -хыг танаас хүсье, хүлээн авна уу.",
    ),
    T(
      "Layout of an албан бичиг",
      "Албан бичгийн бүтэц",
      "An албан бичиг has: the addressee (хэнд), subject (асуудал), body, and closing: Хүндэтгэсэн (Respectfully), then the position and name, signature (гарын үсэг) and seal (тамга). Formal past: -в is used for completed acts in the text: Дараах баримт бичгийг хавсаргав. (The following documents are attached.) The honorific title Эрхэм (dear) or Хүндэт (respected) opens a letter: Эрхэм захирал аа.",
      "Албан бичиг: хэнд, асуудал, үндсэн хэсэг, төгсгөл: Хүндэтгэсэн, албан тушаал, нэр, гарын үсэг, тамга. Албан бичгийн өнгөрсөн цаг -в: Дараах баримт бичгийг хавсаргав. Захидлыг “Эрхэм”, “Хүндэт” гэж эхэлнэ.",
    ),
  ],
  [
    v("албан бичиг", "alban bichig", "official letter"),
    v("хүсэлт", "khüselt", "request"),
    v("өргөдөл", "örgödöl", "petition, application"),
    v("хавсаргах", "khavsargakh", "to attach"),
    v("хариу", "khariu", "reply"),
    v("мэдэгдэх", "medegdekh", "to inform"),
    v("гарын үсэг", "garyn üseg", "signature"),
    v("тамга", "tamga", "seal, stamp"),
    v("хүндэтгэсэн", "khündetgesen", "respectfully (closing)"),
    v("баримт бичиг", "barimt bichig", "document"),
  ],
  [
    ex("Таныг уулзалтад оролцохыг хүсье.", "Tanyg uulzaltad oroltsokhyg khüsye.", "We ask you to take part in the meeting."),
    ex("Хүсэлтийг тань хүлээн авлаа.", "Khüseltiig tani khüleen avlaa.", "We have received your request."),
    ex("Хариуг долоо хоногийн дотор ирүүлнэ үү.", "Khariug doloo khonogiin dotor irüülne üü.", "Please send the reply within a week."),
    ex("Дараах баримт бичгийг хавсаргав.", "Daraakh barimt bichgiig khavsargav.", "The following documents are attached."),
    ex("Хүндэтгэсэн, захирал Б.Болд.", "Khündetgesen, zakhiral B. Bold.", "Respectfully, director B. Bold."),
  ],
  [
    Q("q1", "Which is the polite request?", "Хүндэтгэлтэй хүсэлт аль нь вэ?", ["Хариуг ирүүл!", "Хариуг ирүүлнэ үү.", "Хариу ирүүлсэн."], 1),
    Q("q2", "“-хыг хүсье” means…", "“-хыг хүсье” нь…", ["we ask that", "we deny that", "we have done"], 0),
    Q("q3", "The closing formula is…", "Албан бичгийн төгсгөл аль нь вэ?", ["Баяртай", "Сайн сайхныг хүсье найз", "Хүндэтгэсэн"], 2),
    Q("q4", "“Attached” in a formal text:", "“Хавсаргав” гэсэн хэлбэр нь…", ["formal past -в", "colloquial future", "imperative"], 0),
  ],
);

const honorifics = L(
  "b2-honorific-verbs",
  "Honorific verbs: морилох, заларах, бараалхах",
  "Хүндэтгэлийн үйл: морилох, заларах, бараалхах",
  "Use the respectful vocabulary for elders, officials and clergy.",
  "Ахмад, албаныхан, лам нарт хандах хүндэтгэлийн үг хэллэг.",
  20,
  [
    T(
      "A separate vocabulary of respect",
      "Хүндэтгэлийн тусгай үгс",
      "Mongolian has pairs of ordinary and honorific verbs. For high officials, elders, guests of honour and clergy use: ирэх/явах → морилох (to come, to go); сууж байх/байх → заларах (to be seated, to reside); уулзах → бараалхах (to be received by, to pay respects to); хэлэх → айлдах (an honoured person says); хэлэх → айлтгах (to report to a superior); өгөх → өргөх (to present); хүлээн авах → хүртэх (to receive an honour).\n\nМорилно уу! is a welcome greeting: Эрхэм зочид морилно уу! The person who is honoured is the subject of морилох, заларах and айлдах; the speaker is the subject of бараалхах, айлтгах and өргөх.",
      "Монгол хэлэнд энгийн ба хүндэтгэлийн үйлийн хос байдаг. Ахмад, албан тушаалтан, хүндэт зочин, ламд: ирэх/явах → морилох; байх → заларах; уулзах → бараалхах; хэлэх → айлдах (хүндэт хүн хэлэх), айлтгах (дээд хүнд мэдүүлэх); өгөх → өргөх.\n\n“Морилно уу!” бол угтан мэндчилгээ: Эрхэм зочид морилно уу! Хүндэтгэл хүртэгч нь морилох, заларах, айлдах үйлийн үйлдэгч байна. Ярьж байгаа хүн бараалхах, айлтгах, өргөх үйлийн үйлдэгч байна.",
    ),
    T(
      "Appropriate and inappropriate use",
      "Хэрэглэх болон хэрэглэхгүй нөхцөл",
      "Never use honorific verbs about yourself in the honoured sense: Би морилсон is wrong. For yourself say Би ирлээ or, formally, Би ирсэн. For the speaker's own act toward a superior use бараалхах or айлтгах. Хүндэт Ерөнхийлөгч, Эрхэм сайд, Хутагт, Лам багш are common honorific titles. In modern formal speech you can add хүндэтгэлийн үгс such as таны, танд (instead of чиний, чамд), and Та (you, polite).",
      "Өөрийнхөө тухайд хүндэтгэлийн үйл хэрэглэж болохгүй: “Би морилсон” нь буруу. Өөрийнхөө тухайд “Би ирлээ” гэнэ. Дээд хүнд хандаж ярихдаа бараалхах, айлтгах хэрэглэнэ. Хүндэт Ерөнхийлөгч, Эрхэм сайд, Хутагт, Лам багш гэх мэт цол хэрэглэнэ. Албан яриандаа “Та”, “таны”, “танд” гэж хэлнэ.",
    ),
    N(
      "Treat this as passive knowledge at first: recognise the verbs when you hear them at ceremonies, on the news and in temples.",
      "Эхлээд ойлгодог байхад анхаар: ёслол, мэдээ, хийд дээр сонсох үед таних хэмжээнд суралц.",
    ),
  ],
  [
    v("морилох", "morilokh", "to come/go (honorific)"),
    v("заларах", "zalarakh", "to be seated, to reside (honorific)"),
    v("бараалхах", "baraalkhakh", "to be received by, to pay respects to"),
    v("айлдах", "aildakh", "to say (of an honoured person)"),
    v("айлтгах", "ailtgakh", "to report to a superior"),
    v("өргөх", "örgökh", "to present, to offer"),
    v("эрхэм", "erkhem", "esteemed, dear"),
    v("хүндэт", "khündet", "honourable"),
    v("ёслол", "yoslol", "ceremony"),
  ],
  [
    ex("Эрхэм зочид морилно уу!", "Erkhem zochid morilno uu!", "Esteemed guests, welcome!"),
    ex("Лам хийддээ заларч байна.", "Lam khiiddee zalarch baina.", "The lama resides in his monastery."),
    ex("Бид Ерөнхийлөгчид бараалхана.", "Bid Yeröönkhiilögchid baraalkhana.", "We will be received by the President."),
    ex("Сайдад тайланг айлтгав.", "Saidad tailang ailtgav.", "The report was submitted to the minister."),
    ex("Шинэ сайд ирэх долоо хоногт морилно.", "Shine said irekh doloo khonogt morilno.", "The new minister will arrive next week."),
  ],
  [
    Q("q1", "Which verb means “to be received by (a superior)”?", "Дээд хүнд уулзах хүндэтгэлийн үйл аль нь вэ?", ["бараалхах", "заларах", "айлдах"], 0),
    Q("q2", "Which is a welcome greeting?", "Угтан мэндчилгээ аль нь вэ?", ["Баяртай", "Морилно уу", "Яасан"], 1),
    Q("q3", "“To present (to a superior)” is…", "“Өргөх” гэдэг нь…", ["to ask", "to say", "to present"], 2),
    Q("q4", "Should you say Би морилсон about yourself?", "“Би морилсон” гэж өөрийнхөө тухай хэлж болох уу?", ["No, that is wrong", "Yes, always", "Only on holidays"], 0),
  ],
);

const meetings = L(
  "b2-meetings-and-reports",
  "Meetings, decisions and reports",
  "Хурал, шийдвэр, тайлан",
  "Language of meetings: discussing, deciding, implementing, reporting.",
  "Хурлын хэл: хэлэлцэх, шийдвэр гаргах, хэрэгжүүлэх, тайлагнах.",
  22,
  [
    T(
      "Meeting vocabulary",
      "Хурлын үг хэллэг",
      "хурал (meeting), хэлэлцэх (to discuss), санал (proposal, opinion), санал хураах (to vote), дэмжих (to support), шийдвэр гаргах (to take a decision), тогтоол (resolution), батлах (to approve), хариуцах (to be in charge of), хэрэгжүүлэх (to implement), тайлан (report), төлөвлөгөө (plan), төсөв (budget).\n\nTypical sentences: Санал хураалтаар ихэнх нь дэмжив. (Most supported in the vote.) Төсвийг хурлаар баталсан. (The budget was approved at the meeting.) Асуудлыг хэлэлцэж дууслаа. (The issue has been discussed.)",
      "Хурал, хэлэлцэх, санал, санал хураах, дэмжих, шийдвэр гаргах, тогтоол, батлах, хариуцах, хэрэгжүүлэх, тайлан, төлөвлөгөө, төсөв.\n\nЖишээ өгүүлбэр: Санал хураалтаар ихэнх нь дэмжив. Төсвийг хурлаар баталсан. Асуудлыг хэлэлцэж дууслаа.",
    ),
    T(
      "Obligation and responsibility",
      "Үүрэг, хариуцлага",
      "To assign duty use -х ёстой (must) and -х үүрэгтэй (has the duty to): Тайланг пүрэв гарагт өгөх ёстой. Хэрэгжүүлэх үүргийг ахлагч хариуцна. For someone to be responsible use -г/-ийг хариуцах (to be in charge of): Төслийг Болд хариуцна. Future decisions: -на, -х болно: Дараагийн хурал мягмар гарагт болно.",
      "Үүргийг заахдаа -х ёстой, -х үүрэгтэй хэлбэр хэрэглэнэ: Тайланг пүрэв гарагт өгөх ёстой. Хэрэгжүүлэх үүргийг ахлагч хариуцна. Хэн нэгэн хариуцах бол -ыг хариуцна: Төслийг Болд хариуцна. Дараагийн хурал мягмар гарагт болно.",
    ),
  ],
  [
    v("хурал", "khural", "meeting"),
    v("тайлан", "tailan", "report"),
    v("хэлэлцэх", "kheleltsekh", "to discuss"),
    v("санал хураах", "sanal khuraakh", "to vote"),
    v("дэмжих", "demjikh", "to support"),
    v("шийдвэр гаргах", "shiidver gargakh", "to take a decision"),
    v("батлах", "batlakh", "to approve"),
    v("хариуцах", "khariutsakh", "to be in charge of"),
    v("хэрэгжүүлэх", "kheregjüülekh", "to implement"),
    v("төсөв", "tösöv", "budget"),
  ],
  [
    ex("Хурал өглөөний есөн цагт эхэлнэ.", "Khural öglöönii yösön tsagt ekhelne.", "The meeting begins at nine in the morning."),
    ex("Төсвийг хурлаар баталсан.", "Tösviig khuraar batalsan.", "The budget was approved at the meeting."),
    ex("Шийдвэрийг хэрэгжүүлэх үүргийг ахлагч хариуцна.", "Shiidveriig kheregjüülekh üüregiig akhlagch khariutsna.", "The team leader is responsible for implementing the decision."),
    ex("Тайланг пүрэв гарагт өгөх ёстой.", "Tailang pürev garagt ögökh yostoi.", "The report must be submitted on Thursday."),
    ex("Санал хураалтаар ихэнх нь дэмжив.", "Sanal khuraaltaar ikhenkh ni demjiv.", "Most supported it in the vote."),
  ],
  [
    Q("q1", "“To vote” is…", "“To vote” гэдэг нь…", ["тайлан өгөх", "санал хураах", "төсөв батлах"], 1),
    Q("q2", "“Must” in the report example is…", "“Өгөх ёстой” дахь “ёстой” нь…", ["may", "must", "can"], 1),
    Q("q3", "Which means “to implement”?", "“To implement” гэсэн үг аль нь вэ?", ["хариуцах", "батлах", "хэрэгжүүлэх"], 2),
    Q("q4", "“Budget” is…", "“Budget” гэсэн үг аль нь вэ?", ["төсөв", "тайлан", "тогтоол"], 0),
  ],
);

const readingLabour = L(
  "b2-reading-labour-market",
  "Reading: The labour market",
  "Унших: Хөдөлмөрийн зах зээл",
  "Read a short news-style text about work and graduates.",
  "Ажил, төгсөгчдийн тухай мэдээний хэлбэрийн богино эхийг унших.",
  21,
  [
    T(
      "The text",
      "Эх",
      "Сүүлийн жилүүдэд Монголын хөдөлмөрийн зах зээлд томоохон өөрчлөлт гарсан. Залуус хотод ажил хайх болсон ч мэргэжлийн ур чадвар дутагдсаар байна. Ажил олгогчид туршлагатай ажилтан хүсдэг боловч шинэ төгсөгчид туршлага олж чаддаггүй. Иймээс олон байгууллага дадлагын хөтөлбөр хэрэгжүүлж эхэлжээ.\n\nIn recent years the Mongolian labour market has changed greatly. Young people have started to look for work in the city, but professional skills are still lacking. Employers want experienced staff, but new graduates cannot gain experience. For this reason many organisations have started internship programmes.",
      "Сүүлийн жилүүдэд Монголын хөдөлмөрийн зах зээлд томоохон өөрчлөлт гарсан. Залуус хотод ажил хайх болсон ч мэргэжлийн ур чадвар дутагдсаар байна. Ажил олгогчид туршлагатай ажилтан хүсдэг боловч шинэ төгсөгчид туршлага олж чаддаггүй. Иймээс олон байгууллага дадлагын хөтөлбөр хэрэгжүүлж эхэлжээ.",
    ),
    T(
      "Notes on the text",
      "Тэмдэглэл",
      "Look at the connectors: ч (although), боловч (but), иймээс (for this reason). Notice -саар байна (still …ing): дутагдсаар байна. The last verb эхэлжээ uses the evidential -жээ: the writer reports a fact found out from sources rather than seen directly (more in module 3). The structure -х болсон (has come to …) expresses a change: ажил хайх болсон.",
      "Холбоо үгсийг ажигла: ч, боловч, иймээс. “-саар байна” нь “үргэлжилсээр” гэсэн утгатай: дутагдсаар байна. Сүүлийн “эхэлжээ” нь “-жээ” хэлбэр бөгөөд эх сурвалжаас мэдсэн баримтыг заана (3-р бүлэгт). “-х болсон” нь өөрчлөлтийг заана: ажил хайх болсон.",
    ),
  ],
  [
    v("ур чадвар", "ur chadvar", "skill"),
    v("ажил олгогч", "ajil olgogch", "employer"),
    v("ажилтан", "ajiltan", "employee"),
    v("төгсөгч", "tögsögch", "graduate"),
    v("дадлага", "dadlaga", "internship, practice"),
    v("байгууллага", "baiguullaga", "organisation"),
    v("томоохон", "tomookhon", "considerable, large"),
    v("иймээс", "iimees", "for this reason"),
    v("дутагдах", "dutagdakh", "to be lacking"),
  ],
  [
    ex("Залуус хотод ажил хайх болсон.", "Zaluus khotod ajil khaikh bolson.", "Young people have started to look for work in the city."),
    ex("Мэргэжлийн ур чадвар дутагдсаар байна.", "Mergejliin ur chadvar dutagdsaar baina.", "Professional skills are still lacking."),
    ex("Шинэ төгсөгчид туршлага олж чаддаггүй.", "Shine tögsögchid turshlaga olj chaddaggüi.", "New graduates cannot gain experience."),
    ex("Олон байгууллага дадлагын хөтөлбөр эхэлжээ.", "Olon baiguullaga dadlagyn khötölbör ekhelzhee.", "Many organisations have launched internship programmes."),
  ],
  [
    Q("q1", "What do employers want?", "Ажил олгогчид юу хүсдэг вэ?", ["experienced staff", "cheaper rent", "more holidays"], 0),
    Q("q2", "Which word means “but”?", "“But” гэсэн үг аль нь вэ?", ["иймээс", "боловч", "дутагдсаар"], 1),
    Q("q3", "Why are internship programmes started?", "Дадлагын хөтөлбөр яагаад эхэлсэн бэ?", ["Graduates lack experience", "Salaries fell", "Taxes rose"], 0),
    Q("q4", "“Дутагдсаар байна” means…", "“Дутагдсаар байна” гэдэг нь…", ["still lacking", "no longer lacking", "will lack"], 0),
  ],
);

const module1 = mod(
  1,
  "people-and-character",
  ["People and character", "Хүн ба зан чанар"],
  ["Character and relationships; relative clauses, nominal clauses and nominalisation.", "Зан чанар, харилцаа; тодотгол өгүүлбэр, нэрлэсэн өгүүлбэр, нэр бүтээх."],
  [characterWords, relationships, participleChains, nominalisation, dialogueColleague],
);

const module2 = mod(
  2,
  "work-and-society",
  ["Work and society", "Ажил ба нийгэм"],
  ["Work and the economy; formal register and honorific verbs.", "Ажил, эдийн засаг; албан хэл ба хүндэтгэлийн үйл."],
  [workEconomyWords, officialLetters, honorifics, meetings, readingLabour],
);

/* ───────────── Module 3: History and heritage ───────────── */

const eras = L(
  "b2-eras-of-history",
  "Eras of Mongolian history",
  "Монголын түүхийн үеүүд",
  "Name the great periods and talk about events in order.",
  "Түүхийн томоохон үеүүдийг нэрлэж, үйл явдлыг дарааллаар ярих.",
  21,
  [
    T(
      "The main periods",
      "Гол үеүүд",
      "Key terms: хаан (khan, ruler), эзэнт гүрэн (empire), Их Монгол Улс (the Great Mongol State, founded 1206), Юань гүрэн (Yuan dynasty), Манж Чин улс (Manchu Qing), Богд хаант Монгол Улс (Bogd Khaanate, from 1911), Ардын хувьсгал (People's Revolution, 1921), ардчилсан хувьсгал (democratic revolution, 1990). Useful nouns: тусгаар тогтнол (independence), дайн (war), нийслэл (capital), үе (era), хувьсгал (revolution).\n\nDates use оны: 1206 онд (in 1206), 1911 онд, 1990 оны хувьсгал (the revolution of 1990).",
      "Гол ойлголтууд: хаан, эзэнт гүрэн, Их Монгол Улс (1206), Юань гүрэн, Манж Чин улс, Богд хаант Монгол Улс (1911), Ардын хувьсгал (1921), ардчилсан хувьсгал (1990). Бусад: тусгаар тогтнол, дайн, нийслэл, үе, хувьсгал.\n\nОгноо: 1206 онд, 1911 онд, 1990 оны хувьсгал.",
    ),
    T(
      "Sequencing events",
      "Үйл явдлыг дараалуулах",
      "Use time connectors: эхлээд (first), дараа нь (then), дараа нь (afterwards), хожим (later), сүүлд (finally), үед (at the time of), … -сны дараа (after -ing), … -хаас өмнө (before -ing). Example: Тэр цэргээ нэгтгэсний дараа хаан өргөмжлөгдсөн. (After uniting his troops he was proclaimed khan.) Past participle -сан with the genitive gives dating: Улс байгуулагдсан он (the year the state was founded).",
      "Цаг заасан холбоо үг: эхлээд, дараа нь, хожим, сүүлд, … үед, … -сны дараа, … -хаас өмнө. Жишээ: Тэр цэргээ нэгтгэсний дараа хаан өргөмжлөгдсөн. -сан дагавар нь огноо заана: Улс байгуулагдсан он.",
    ),
  ],
  [
    v("хаан", "khaan", "khan, ruler"),
    v("эзэнт гүрэн", "ezent güren", "empire"),
    v("тусгаар тогтнол", "tusgaar togtnol", "independence"),
    v("хувьсгал", "khuvsgal", "revolution"),
    v("дайн", "dain", "war"),
    v("нийслэл", "niisel", "capital city"),
    v("үе", "üe", "era, period"),
    v("үндэслэх", "ündeslekh", "to found"),
    v("зарлах", "zarlakh", "to proclaim"),
  ],
  [
    ex("Чингис хаан 1206 онд Их Монгол Улсыг үндэслэсэн.", "Chingis khaan 1206 ond Ikh Mongol Ulsyg ündeslesen.", "Chinggis Khan founded the Great Mongol State in 1206."),
    ex("Монгол 1911 онд тусгаар тогтнолоо зарласан.", "Mongol 1911 ond tusgaar togtnoloo zarlasan.", "Mongolia proclaimed its independence in 1911."),
    ex("Ардын хувьсгал 1921 онд ялсан.", "Ardyn khuvsgal 1921 ond yalsan.", "The People's Revolution won in 1921."),
    ex("1990 оны ардчилсан хувьсгал нийгмийг өөрчилсөн.", "1990 ony ardchilsan khuvsgal niigmiig öörchilsön.", "The democratic revolution of 1990 changed society."),
    ex("Хархорум Их Монгол Улсын нийслэл байсан.", "Kharkhorum Ikh Mongol Ulsyn niisel baisan.", "Kharkhorum was the capital of the Great Mongol State."),
  ],
  [
    Q("q1", "“Independence” is…", "“Independence” гэдэг нь…", ["хувьсгал", "тусгаар тогтнол", "нийслэл"], 1),
    Q("q2", "1206 is the year of…", "1206 он нь…", ["the People's Revolution", "the Great Mongol State", "democratic revolution"], 1),
    Q("q3", "Which means “capital city”?", "“Capital city” гэсэн үг аль нь вэ?", ["нийслэл", "дайн", "үе"], 0),
    Q("q4", "“After uniting his troops…” is…", "“Цэргээ нэгтгэсний дараа” нь…", ["before", "after", "instead of"], 1),
  ],
);

const pastNarrative = L(
  "b2-past-narrative",
  "Narrative past: -в, -лаа, -жээ",
  "Өгүүллэх өнгөрсөн цаг: -в, -лаа, -жээ",
  "Tell a story in the past with the right past form.",
  "Өнгөрсөн цагийн зөв хэлбэрээр түүх өгүүлэх.",
  22,
  [
    T(
      "The family of past tenses",
      "Өнгөрсөн цагийн хэлбэрүүд",
      "-сан/-сэн (the neutral past; the form you know): Тэр ирсэн. -лаа/-лээ/-лоо/-лөө (just done, a witnessed event, spoken): Тэр ирлээ. -в (formal or literary past, used in documents, headlines and historical narrative): Тэр хаан ширээнд суув. (He took the throne.) -жээ/-чээ (see next lesson): Тэр ирчээ.\n\n-в suits written history because it stresses a completed event in sequence: Хаан цэргээ цуглуулав. Хүн бүр баяр хөөрөөр угтав. (The khan gathered his army. Everyone greeted him joyfully.) Compare with spoken: Хаан цэргээ цуглуулсан.",
      "-сан: ердийн өнгөрсөн; -лаа: дөнгөж болсон, харсан үйл явдал; -в: албан, уран зохиол, түүхийн өгүүллэг; -жээ, -чээ: дараагийн хичээл.\n\nТүүхэн өгүүллэгт -в хэлбэр нь дараалсан үйл явдлыг тодотгоно: Хаан цэргээ цуглуулав. Хүн бүр баяр хөөрөөр угтав. Ярианд: Хаан цэргээ цуглуулсан.",
    ),
    T(
      "Forms of -в and -лаа",
      "-в, -лаа-ийн хэлбэрүүд",
      "-в attaches directly to the verb stem: ирэх → ирэв, явах → явав, суух → суув, эхлэх → эхлэв, дуусах → дуусав. After a vowel stem add -в: бодох → бодов. -лаа follows harmony: ирлээ, явлаа, хийлээ, оллоо, өглөө. The verbs are the same, only the register changes: written -в, spoken -лаа/-сан.",
      "-в нь үйлийн язгуурт шууд залгана: ирэх → ирэв, явах → явав, суух → суув, эхлэх → эхлэв, дуусах → дуусав. -лаа нь эгшгийн зохицолтой: ирлээ, явлаа, хийлээ, оллоо. Үйл нь адилхан, зөвхөн хэв шинж өөр: бичгийн хэлэнд -в, ярианд -лаа/-сан.",
    ),
  ],
  [
    v("хаан ширээ", "khaan shiree", "throne"),
    v("ард түмэн", "ard tümen", "the people"),
    v("цэрэг", "tsereg", "soldier, army"),
    v("мордох", "mordokh", "to mount; to set out"),
    v("угтах", "ugtakh", "to greet, to meet"),
    v("цуглуулах", "tsugluulakh", "to gather"),
    v("дуусах", "duusakh", "to end"),
    v("эхлэх", "ekhlekh", "to begin"),
    v("цаг үе", "tsag üe", "times, period"),
  ],
  [
    ex("Тэр хаан ширээнд суув.", "Ter khaan shireend suuv.", "He took the throne."),
    ex("Хүн бүр баяр хөөрөөр угтав.", "Khün bür bayar khööröör ugtav.", "Everyone greeted him joyfully."),
    ex("Дайн дуусч, ард түмэн тайван амьдарч эхэллээ.", "Dain duusch, ard tümen taivan amidarch ekhellee.", "The war ended and the people began to live in peace."),
    ex("Хаан цэргээ цуглуулав.", "Khaan tseregee tsugluulav.", "The khan gathered his army."),
    ex("Тэд өглөө эрт мордов.", "Ted öglöö ert mordov.", "They set out early in the morning."),
  ],
  [
    Q("q1", "Which form suits written history?", "Түүхэн өгүүллэгт аль нь тохиромжтой вэ?", ["Хаан ирсэн.", "Хаан ирэв.", "Хаан ирдэг."], 1),
    Q("q2", "-лаа expresses…", "-лаа нь…", ["a just witnessed event", "a habit", "a wish"], 0),
    Q("q3", "The -в form of дуусах is…", "Дуусах → ?", ["дуусав", "дуусаа", "дуусв"], 0),
    Q("q4", "“The people” is…", "“The people” гэсэн үг аль нь вэ?", ["цэрэг", "хаан ширээ", "ард түмэн"], 2),
  ],
);

const evidential = L(
  "b2-evidential-jee-san",
  "Evidential -жээ and -сан, plus гэнэ",
  "Нотолгооны хэлбэр: -жээ, -сан, гэнэ",
  "Show whether you saw a fact yourself or learned it afterwards.",
  "Баримтыг өөрөө үзсэн үү, дараа нь мэдсэн үү гэдгийг ялгах.",
  24,
  [
    T(
      "Two ways of knowing",
      "Мэдэх хоёр арга",
      "Mongolian past forms signal how you know something. -сан/-сэн states a fact you witnessed or know firmly: Би өчигдөр тэнд очсон. (I went there yesterday; I know it.) -жээ/-чээ states a fact you have just discovered or inferred, often from traces: Бороо орчихжээ. (It has rained, I see now from the wet ground.) Тэр аль хэдийн явчихжээ. (So he has already left! I find out now.) The -чихжээ form is common because чих adds a feeling of completed action.\n\nRelated: -сан байна (it appears that, from evidence): Бороо орсон байна. Чи энд байсан юм байна. (So you were here, I realise.)",
      "-сан: өөрийн үзсэн, баттай мэдэх баримт: Би өчигдөр тэнд очсон. -жээ/-чээ: дөнгөж олж мэдсэн, зарим ул мөрөөс таамагласан баримт: Бороо орчихжээ. Тэр аль хэдийн явчихжээ. “-чих” нь үйлдэл дууссаныг нэмж илэрхийлнэ.\n\nЦуг төстэй хэлбэр: -сан байна: Бороо орсон байна. Чи энд байсан юм байна.",
    ),
    T(
      "Hearsay: гэнэ and байх шиг",
      "Сонссон мэдээ: гэнэ, байх шиг",
      "When someone told you, use гэнэ (they say): Тэр аль хэдийн явчихсан гэнэ. (They say he has already left.) For a guess from appearance use бололтой (it seems) or байх шиг (it looks like): Бороо орох бололтой. (It looks like rain.) Compare the three: Тэр явсан. (I know.) Тэр явчихжээ. (I just found out.) Тэр явчихсан гэнэ. (I heard.)",
      "Хэн нэгнээс сонссон бол “гэнэ”: Тэр аль хэдийн явчихсан гэнэ. Харагдаж байгаагаар таамагласан бол “бололтой”, “байх шиг”: Бороо орох бололтой. Гурвыг харьцуул: Тэр явсан. Тэр явчихжээ. Тэр явчихсан гэнэ.",
    ),
    N(
      "-жээ is also the voice of literary narration: it presents facts as reported, as in the opening of a legend or a news report: Тэр XII зуунд төржээ.",
      "-жээ нь домог, мэдээний эхэнд өгүүллэгийн өнгө өгдөг: Тэр XII зуунд төржээ.",
    ),
  ],
  [
    v("бололтой", "bololtoi", "it seems"),
    v("байх шиг", "baikh shig", "it looks like"),
    v("гэнэ", "gene", "they say, apparently"),
    v("аль хэдийн", "al khediin", "already"),
    v("явчихжээ", "yavchikhjee", "has gone (as I now see)"),
    v("үнэхээр", "ünekheer", "truly"),
    v("магадгүй", "magadgüi", "perhaps"),
    v("ул мөр", "ul mör", "trace, track"),
    v("олж мэдэх", "olj medekh", "to find out"),
  ],
  [
    ex("Би өчигдөр тэнд очсон.", "Bi öchigdör tend ochson.", "I went there yesterday."),
    ex("Бороо орчихжээ.", "Boroo orchikhjee.", "It has rained, I see."),
    ex("Чи энд байсан юм байна.", "Chi end baisan yum baina.", "So you were here, I realise."),
    ex("Тэр аль хэдийн явчихсан гэнэ.", "Ter al khediin yavchikhsan gene.", "They say he has already left."),
    ex("Бороо орох бололтой.", "Boroo orokh bololtoi.", "It looks like rain."),
  ],
  [
    Q("q1", "Which sentence shows you just discovered it?", "Дөнгөж мэдсэн баримт аль нь вэ?", ["Бороо орчихжээ.", "Бороо орсон.", "Бороо ордог."], 0),
    Q("q2", "гэнэ means…", "“Гэнэ” нь…", ["they say, apparently", "I saw", "perhaps never"], 0),
    Q("q3", "Witnessed fact:", "Өөрөө харсан баримт:", ["Бороо орчихжээ.", "Бороо орох бололтой.", "Би бороонд норсон."], 2),
    Q("q4", "“It looks like rain.”", "“Бороо орох бололтой” гэдэг нь…", ["a guess from signs", "a command", "a past event"], 0),
  ],
);

const heritage = L(
  "b2-heritage-sites",
  "Heritage sites and preservation",
  "Өв дурсгал ба хамгаалалт",
  "Talk about monuments, UNESCO sites and care for the past.",
  "Дурсгалт газар, ЮНЕСКО-гийн өв, түүхийг хамгаалах тухай ярих.",
  20,
  [
    T(
      "Heritage words",
      "Өвийн үг хэллэг",
      "өв (heritage, inheritance), соёлын өв (cultural heritage), дурсгал (monument, relic), хийд (monastery), сүм (temple), булш (tomb), хөндий (valley), тахилга (offering), мөргөл (worship, pilgrimage), музей (museum). Verbs: хамгаалах (to protect), хадгалах (to preserve), сэргээн засварлах (to restore), бүртгэх (to register), судлах (to study), өвлөх (to inherit).\n\nSites often cited: Орхоны хөндийн соёлын дүр төрх (Orkhon Valley Cultural Landscape), Эрдэнэ Зуу хийд, Хархорум, Бурхан Халдун уул.",
      "Өв, соёлын өв, дурсгал, хийд, сүм, булш, хөндий, мөргөл, музей. Үйл: хамгаалах, хадгалах, сэргээн засварлах, бүртгэх, судлах, өвлөх.\n\nОлонд мэдэгдэх газар: Орхоны хөндийн соёлын дүр төрх, Эрдэнэ Зуу хийд, Хархорум, Бурхан Халдун уул.",
    ),
    T(
      "Obligation to protect",
      "Хамгаалах үүрэг",
      "To talk about duty, use -х ёстой and -х хэрэгтэй: Бид өвөг дээдсийнхээ өвийг хамгаалах ёстой. (We must protect our ancestors' heritage.) The reflexive possessive -аа/-ээ/-оо/-өө shows ownership by the subject: өвөг дээдсийнхээ өв (the heritage of one's own ancestors). Passive -гд- gives bürtgegdsen: Орхоны хөндий дэлхийн өвд бүртгэгдсэн. (The Orkhon Valley has been registered as world heritage.)",
      "Үүргийг -х ёстой, -х хэрэгтэй-гээр илэрхийлнэ: Бид өвөг дээдсийнхээ өвийг хамгаалах ёстой. Өөрийн болохыг заасан -аа/-ээ/-оо/-өө: өвөг дээдсийнхээ өв. Үйлт болон -гд- нөхцөл: Орхоны хөндий дэлхийн өвд бүртгэгдсэн.",
    ),
  ],
  [
    v("өв", "öv", "heritage"),
    v("дурсгал", "dursgal", "monument, relic"),
    v("хийд", "khiid", "monastery"),
    v("булш", "bulsh", "tomb"),
    v("хамгаалах", "khamgaalakh", "to protect"),
    v("хадгалах", "khadgalakh", "to preserve"),
    v("сэргээн засварлах", "sergeen zasvarlakh", "to restore"),
    v("бүртгэх", "bürtgekh", "to register"),
    v("өвөг дээдэс", "övög deeds", "ancestors"),
    v("мөргөл", "mörgöl", "worship, pilgrimage"),
  ],
  [
    ex("Эрдэнэ Зуу хийд Хархорумын ойролцоо оршдог.", "Erdene Zuu khiid Kharkhorumyn oiroltsoo orshdog.", "Erdene Zuu monastery stands near Kharkhorum."),
    ex("Орхоны хөндий дэлхийн өвд бүртгэгдсэн.", "Orkhony khöndii delkhiin övd bürtgegdsen.", "The Orkhon Valley has been registered as world heritage."),
    ex("Бид өвөг дээдсийнхээ өвийг хамгаалах ёстой.", "Bid övög deedsiinkhee öviig khamgaalakh yostoi.", "We must protect our ancestors' heritage."),
    ex("Хуучин сүмийг сэргээн засварласан.", "Khuuchin sümiig sergeen zasvarlasan.", "The old temple has been restored."),
    ex("Бурхан Халдун ууланд мөргөдөг.", "Burkhan Khaldun uulund mörgödög.", "People make pilgrimages to Burkhan Khaldun mountain."),
  ],
  [
    Q("q1", "“To restore” is…", "“To restore” гэсэн үг аль нь вэ?", ["сэргээн засварлах", "бүртгэх", "өвлөх"], 0),
    Q("q2", "“Ancestors” is…", "“Ancestors” гэсэн үг аль нь вэ?", ["хийд", "өвөг дээдэс", "дурсгал"], 1),
    Q("q3", "“We must protect” is…", "“Бид хамгаалах ёстой” дахь “ёстой”…", ["can", "may", "must"], 2),
    Q("q4", "Хийд means…", "“Хийд” гэдэг нь…", ["monastery", "valley", "tomb"], 0),
  ],
);

const readingChinggis = L(
  "b2-reading-chinggis",
  "Reading: Temüjin becomes Chinggis Khan",
  "Унших: Тэмүүжин Чингис хаан болсон нь",
  "A short historical narrative using -жээ and -в.",
  "-жээ, -в бүхий түүхэн өгүүллэг.",
  21,
  [
    T(
      "The text",
      "Эх",
      "Тэмүүжин XII зууны дунд үед Хэнтийн нутагт төржээ. Аав нь эрт нас барсан тул бага насаа хүнд хэцүү өнгөрүүлжээ. Хожим нь тархай овог аймгуудыг нэгтгэж, 1206 онд Их Монгол Улсыг байгуулав.\n\nTemüjin was born in the Khentii region in the middle of the twelfth century. Because his father died early, he spent his childhood in hardship. Later he united the scattered clans and in 1206 founded the Great Mongol State.",
      "Тэмүүжин XII зууны дунд үед Хэнтийн нутагт төржээ. Аав нь эрт нас барсан тул бага насаа хүнд хэцүү өнгөрүүлжээ. Хожим нь тархай овог аймгуудыг нэгтгэж, 1206 онд Их Монгол Улсыг байгуулав.",
    ),
    T(
      "Language notes",
      "Хэлний тэмдэглэл",
      "Two verbs end in -жээ (төржээ, өнгөрүүлжээ): the narrator reports facts known from tradition, not seen. The last verb байгуулав is -в: the climactic, formal event. The clause Аав нь эрт нас барсан тул gives a cause with тул (because, see module 4). Нь after аав marks the possessor: his father. Дараа нь and хожим нь show sequence.",
      "Хоёр үйл -жээ-ээр төгссөн (төржээ, өнгөрүүлжээ): өгүүлэгч уламжлалаас мэдсэн, өөрөө үзээгүй баримтыг дамжуулж байна. Сүүлийн үйл -в-ээр төгссөн: албан, чухал үйл явдал. “Тул” нь шалтгааныг заана. “Аав нь” дахь “нь” нь эзэмшигчийг заана. “Дараа нь”, “хожим нь” нь дарааллыг заана.",
    ),
  ],
  [
    v("төрөх", "törökh", "to be born"),
    v("нас барах", "nas barakh", "to pass away"),
    v("бага нас", "baga nas", "childhood"),
    v("өнгөрүүлэх", "öngörüülekh", "to spend (time)"),
    v("тархай", "tarkhai", "scattered"),
    v("овог аймаг", "ovog aimag", "clans and tribes"),
    v("нэгтгэх", "negtgekh", "to unite"),
    v("байгуулах", "baiguulakh", "to found"),
    v("хожим", "khojim", "later"),
  ],
  [
    ex("Тэмүүжин Хэнтийн нутагт төржээ.", "Temüjin Khentii nutagt töröjöö.", "Temüjin was born in the Khentii region."),
    ex("Аав нь эрт нас барсан тул хүнд хэцүү өнгөрүүлжээ.", "Aav ni ert nas barsan tul khünd khetsüü öngörüüljee.", "Because his father died early, he had a hard childhood."),
    ex("Тэр овог аймгуудыг нэгтгэв.", "Ter ovog aimguudyg negtgev.", "He united the clans."),
    ex("Хожим нь Их Монгол Улсыг байгуулав.", "Khojim ni Ikh Mongol Ulsyg baiguulav.", "Later he founded the Great Mongol State."),
  ],
  [
    Q("q1", "In what year was the state founded?", "Улсыг хэдэн онд байгуулсан бэ?", ["1206", "1162", "1911"], 0),
    Q("q2", "Why was his childhood hard?", "Бага нас яагаад хэцүү байсан бэ?", ["His father died early", "He travelled", "He was ill"], 0),
    Q("q3", "The verb байгуулав is…", "“Байгуулав” нь…", ["hearsay", "formal -в past", "future"], 1),
    Q("q4", "“Хожим” means…", "“Хожим” гэдэг нь…", ["earlier", "never", "later"], 2),
  ],
);

const module3 = mod(
  3,
  "history-and-heritage",
  ["History and heritage", "Түүх ба өв"],
  ["Mongolian history; narrative past and evidential forms.", "Монголын түүх; өгүүллэх өнгөрсөн цаг ба нотолгооны хэлбэр."],
  [eras, pastNarrative, evidential, heritage, readingChinggis],
);

/* ───────────── Module 4: City and change ───────────── */

const ulaanbaatarToday = L(
  "b2-ulaanbaatar-today",
  "Ulaanbaatar today",
  "Өнөөгийн Улаанбаатар",
  "Describe traffic, housing and city growth.",
  "Түгжрэл, орон сууц, хотын өсөлтийг тайлбарлах.",
  20,
  [
    T(
      "The city",
      "Хот",
      "Ulaanbaatar holds about half of Mongolia's population. Key words: нийслэл (capital), хүн ам (population), түгжрэл (traffic jam), орон сууц (apartment, housing), гэр хороолол (ger district), дэд бүтэц (infrastructure), нийтийн тээвэр (public transport), хотжилт (urbanisation), төсөл (project), шинэчлэл (reform, renewal). Verbs: нэмэгдэх, өсөх (to grow), нягтрах (to become dense), барих (to build), шийдэх (to solve).\n\nUseful structure: -саар байна (is still …ing): Хүн ам өсөөд байна. Түгжрэл улам ихсэж байна. (Traffic is getting worse and worse.) улам = more and more.",
      "Улаанбаатарт Монголын хүн амын тал орчим хувь амьдарна. Гол үгс: нийслэл, хүн ам, түгжрэл, орон сууц, гэр хороолол, дэд бүтэц, нийтийн тээвэр, хотжилт, төсөл, шинэчлэл. Үйл: нэмэгдэх, өсөх, нягтрах, барих, шийдэх.\n\nҮүнд: Түгжрэл улам ихсэж байна. “Улам” нь улам бүр гэсэн утга.",
    ),
    T(
      "Expressing complaint politely",
      "Гомдлыг эелдэг илэрхийлэх",
      "To complain without sounding rude use hedges: Гомдолтой нь гэвэл (if I may complain), Харамсалтай нь (unfortunately), Хамгийн хэцүү нь (the hardest part is). These phrases are another use of нь, which highlights the main point: Харамсалтай нь, дэд бүтэц хоцрогдсон. (Unfortunately the infrastructure lags behind.)",
      "Эелдэгээр гомдоллохдоо “Харамсалтай нь”, “Хамгийн хэцүү нь”, “Гомдолтой нь гэвэл” гэх мэт хэллэг хэрэглэнэ. Эдгээрт “нь” нь өгүүлбэрийн үндсэн санааг онцолно: Харамсалтай нь, дэд бүтэц хоцрогдсон.",
    ),
  ],
  [
    v("түгжрэл", "tügjrel", "traffic jam"),
    v("орон сууц", "oron suuts", "apartment, housing"),
    v("гэр хороолол", "ger khoroolol", "ger district"),
    v("дэд бүтэц", "ded bütets", "infrastructure"),
    v("хотжилт", "khotjilt", "urbanisation"),
    v("нийтийн тээвэр", "niitiin teever", "public transport"),
    v("хүн ам", "khün am", "population"),
    v("төсөл", "tösöl", "project"),
    v("шинэчлэл", "shinechlel", "reform"),
    v("улам", "ulam", "more and more"),
  ],
  [
    ex("Улаанбаатарын түгжрэл өдөр бүр улам ихсэж байна.", "Ulaanbaataryn tügjrel ödör bür ulam ikhsej baina.", "Ulaanbaatar's traffic gets worse every day."),
    ex("Гэр хорооллын оршин суугчид дэд бүтэц дутмаг гэж гомдолддог.", "Ger khoroolliin orshin suugchid ded bütets dutmag gej gomdolddog.", "Residents of the ger districts complain that infrastructure is lacking."),
    ex("Нийслэлд хүн амын тал хувь нь амьдарч байна.", "Niisled khün amyn tal khuvi ni amidarch baina.", "Half of the population lives in the capital."),
    ex("Орон сууцны үнэ жилээс жилд өсөж байна.", "Oron suutsny ün jilees jild ösöj baina.", "Apartment prices rise year after year."),
    ex("Харамсалтай нь, нийтийн тээвэр хүрэлцэхгүй байна.", "Kharamsaltai ni, niitiin teever khürelstekhgüi baina.", "Unfortunately public transport is not sufficient."),
  ],
  [
    Q("q1", "“Traffic jam” is…", "“Traffic jam” гэсэн үг аль нь вэ?", ["түгжрэл", "хотжилт", "шинэчлэл"], 0),
    Q("q2", "“More and more” is…", "“Улам” гэж…", ["less", "never", "more and more"], 2),
    Q("q3", "Which means “infrastructure”?", "“Infrastructure” гэсэн үг аль нь вэ?", ["орон сууц", "дэд бүтэц", "хүн ам"], 1),
    Q("q4", "“Харамсалтай нь” means…", "“Харамсалтай нь” гэдэг нь…", ["fortunately", "unfortunately", "certainly"], 1),
  ],
);

const migration = L(
  "b2-migration",
  "Migration from the countryside",
  "Хөдөөнөөс хот руу нүүх нь",
  "Discuss why people move and how life changes.",
  "Хүмүүс яагаад нүүдэг, амьдрал хэрхэн өөрчлөгдөж байгааг ярих.",
  21,
  [
    T(
      "Reasons and results",
      "Шалтгаан ба үр дагавар",
      "нүүх (to move house), нүүдэл (migration, nomadic move), шилжин суурьших (to resettle), суурьших (to settle), хөдөө (countryside), малчин (herder), зуд (zud, severe winter disaster), боломж (opportunity), ажил хайх (to look for work), сургууль (school). Why people move: Зуданд мал алдсан айлууд нийслэлд суурьшсан. (Families that lost livestock in the zud settled in the capital.) Хүүхдээ сургахаар хот руу нүүв. (They moved to the city to educate their child.)\n\nThe form -хаар/-хээр shows purpose: Хүүхдээ сургахаар (in order to educate the child), Ажил хайхаар (to look for work).",
      "Нүүх, нүүдэл, шилжин суурьших, суурьших, хөдөө, малчин, зуд, боломж, ажил хайх. Яагаад нүүдэг вэ: Зуданд мал алдсан айлууд нийслэлд суурьшсан. Хүүхдээ сургахаар хот руу нүүв.\n\n-хаар/-хээр нь зорилгыг заана: Хүүхдээ сургахаар, Ажил хайхаар.",
    ),
    T(
      "Social change",
      "Нийгмийн өөрчлөлт",
      "Nomadic life is described with нүүдэлчин ахуй (the nomadic way of life), уламжлал (tradition), өөрчлөгдөх (to change), дасан зохицох (to adapt). Cause: -х тул (because): Хөдөө ажил олдохгүй тул залуус хот руу ирдэг. (Because there is no work in the countryside, young people come to the city.) Result: Иймээс (therefore).",
      "Нүүдэлчин ахуй, уламжлал, өөрчлөгдөх, дасан зохицох. Шалтгаан: Хөдөө ажил олдохгүй тул залуус хот руу ирдэг. Үр дагавар: Иймээс.",
    ),
  ],
  [
    v("нүүх", "nüükh", "to move (house)"),
    v("суурьших", "suurikhikh", "to settle"),
    v("малчин", "malchin", "herder"),
    v("зуд", "zud", "zud, winter disaster"),
    v("хөдөө", "khödöö", "countryside"),
    v("боломж", "bolomj", "opportunity"),
    v("нүүдэлчин", "nüüdelchin", "nomad, nomadic"),
    v("уламжлал", "ulamjlal", "tradition"),
    v("дасан зохицох", "dasan zokhitsokh", "to adapt"),
  ],
  [
    ex("Олон айл хөдөөнөөс хот руу нүүж ирдэг.", "Olon ail khödöönöös khot ruu nüüj irdeg.", "Many families move from the countryside to the city."),
    ex("Зуданд малаа алдсан айлууд нийслэлд суурьшсан.", "Zudand malaa aldsan ailuud niisled suurishsan.", "Families who lost livestock in the zud settled in the capital."),
    ex("Хүүхдээ сургахаар хот руу нүүв.", "Khüükhdee surgakhaar khot ruu nüüv.", "They moved to the city to educate their child."),
    ex("Хөдөө ажил олдохгүй тул залуус хот руу ирдэг.", "Khödöö ajil oldokhgüi tul zaluus khot ruu irdeg.", "Because there is no work in the countryside, young people come to the city."),
    ex("Нүүдэлчин ахуй өөрчлөгдөж байна.", "Nüüdelchin akhui öörchlögdöj baina.", "The nomadic way of life is changing."),
  ],
  [
    Q("q1", "“To move house” is…", "“To move house” гэсэн үг аль нь вэ?", ["нүүх", "суух", "ирэх"], 0),
    Q("q2", "-хаар shows…", "-хаар нь…", ["a past event", "purpose", "a wish"], 1),
    Q("q3", "Зуд is…", "Зуд гэж…", ["a feast", "a festival", "a winter disaster"], 2),
    Q("q4", "“Because” in the example is…", "Жишээн дэх “because” нь…", ["тул", "ч", "бол"], 0),
  ],
);

const airPollution = L(
  "b2-air-pollution",
  "Air pollution and health",
  "Агаарын бохирдол ба эрүүл мэнд",
  "Describe causes, effects and measures related to smoke.",
  "Утааны шалтгаан, нөлөө, авах арга хэмжээг тайлбарлах.",
  22,
  [
    T(
      "Causes and effects",
      "Шалтгаан ба үр дагавар",
      "агаарын бохирдол (air pollution), утаа (smoke), нүүрс (coal), түлш (fuel), гэр хороолол (ger district), халаагуур (heater), амьсгал (breath), амьсгалах (to breathe), эрүүл мэнд (health), ханиад (cold, cough), хорт (toxic), шүүлтүүр (filter), маск (mask). In winter ger district smoke covers the city: Өвөл гэр хорооллын утаа хотыг бүрхдэг.\n\nCause: Хүмүүс түүхий нүүрс түлдэг тул агаар бохирддог. (Because people burn raw coal, the air becomes polluted.) Effect: Утаа ихсэхээр хүүхдүүд ханиадаар өвчилдөг. (Whenever the smoke increases, children get ill with colds.)",
      "Агаарын бохирдол, утаа, нүүрс, түлш, халаагуур, амьсгалах, эрүүл мэнд, ханиад, хорт, шүүлтүүр, маск. Өвөл гэр хорооллын утаа хотыг бүрхдэг.\n\nШалтгаан: Хүмүүс түүхий нүүрс түлдэг тул агаар бохирддог. Үр дагавар: Утаа ихсэхээр хүүхдүүд ханиадаар өвчилдөг.",
    ),
    T(
      "-хаар as “whenever, as soon as”",
      "-хаар: “…хэзээ ч” гэсэн утга",
      "Besides purpose, -хаар/-хээр/-хоор/-хөөр after a verb stem can say that something happens each time another thing happens: Утаа ихсэхээр хүмүүс гэрээсээ гардаггүй. (Whenever smoke increases, people stay indoors.) Өвөл болохоор түгжрэл ихэсдэг. (When winter comes, jams increase.) It often goes with habitual -даг and gives a cause-and-effect rule of life.\n\nMeasures: Цахилгаан халаагуур хэрэглэх нь утааг бууруулна. (Using electric heaters will reduce smoke.) Эрүүл мэндээ хамгаалахын тулд маск зүүдэг. (To protect their health they wear masks.) -хын тулд = in order to.",
      "Зорилгоос гадна -хаар нь “…бол” гэсэн давтагддаг холбоог заана: Утаа ихсэхээр хүмүүс гэрээсээ гардаггүй. Өвөл болохоор түгжрэл ихэсдэг. Ихэвчлэн -даг-тай хамт хэрэглэгдэнэ.\n\nАрга хэмжээ: Цахилгаан халаагуур хэрэглэх нь утааг бууруулна. Эрүүл мэндээ хамгаалахын тулд маск зүүдэг. -хын тулд = зорилгоор.",
    ),
  ],
  [
    v("утаа", "utaa", "smoke"),
    v("агаарын бохирдол", "agaaryn bokhirdol", "air pollution"),
    v("нүүрс", "nüürs", "coal"),
    v("түлш", "tülsh", "fuel"),
    v("халаагуур", "khalaaguur", "heater"),
    v("амьсгалах", "amisgalakh", "to breathe"),
    v("эрүүл мэнд", "erüül mend", "health"),
    v("ханиад", "khaniad", "cold, cough"),
    v("хорт", "khort", "toxic"),
    v("бууруулах", "buuruulakh", "to reduce"),
  ],
  [
    ex("Өвөл гэр хорооллын утаа хотыг бүрхдэг.", "Övöl ger khoroolliin utaa khotyg bürkhdeg.", "In winter the ger district smoke covers the city."),
    ex("Хүмүүс түүхий нүүрс түлдэг тул агаар бохирддог.", "Khümüüs tüükhii nüürs tüldeg tul agaar bokhirddog.", "Because people burn raw coal, the air gets polluted."),
    ex("Утаа ихсэхээр хүүхдүүд ханиадаар өвчилдөг.", "Utaa ikhsekheer khüükhdüüd khaniadaar övchildög.", "Whenever the smoke increases, children get colds."),
    ex("Цахилгаан халаагуур хэрэглэх нь утааг бууруулна.", "Tsakhilgaan khalaaguur khereglekh ni utaag buuruulna.", "Using electric heaters will reduce the smoke."),
    ex("Эрүүл мэндээ хамгаалахын тулд маск зүүдэг.", "Erüül mendee khamgaalakhyn tuld mask züüdeg.", "To protect their health they wear masks."),
  ],
  [
    Q("q1", "“Smoke” is…", "“Smoke” гэсэн үг аль нь вэ?", ["нүүрс", "утаа", "түлш"], 1),
    Q("q2", "-хын тулд expresses…", "-хын тулд нь…", ["purpose", "concession", "past"], 0),
    Q("q3", "“To reduce” is…", "“To reduce” гэсэн үг аль нь вэ?", ["нэмэгдүүлэх", "амьсгалах", "бууруулах"], 2),
    Q("q4", "“Whenever smoke increases…”", "“Утаа ихсэхээр…” нь…", ["a repeated connection", "a command", "a wish"], 0),
  ],
);

const concessionCause = L(
  "b2-concession-cause",
  "Concession and cause: -сан ч, -вч, учраас, тул",
  "Эсрэг ба шалтгааны холбоо: -сан ч, -вч, учраас, тул",
  "Say “although”, “however much”, “because” with the right form.",
  "“Хэдий ч”, “хичнээн ч”, “учир нь” гэх утгыг зөв хэлбэрээр илэрхийлэх.",
  25,
  [
    T(
      "Concession: although, even if",
      "Эсрэг утга: хэдий ч, ч",
      "-сан/-даг/-х + ч means “although, even though”: Утаа их байсан ч хүмүүс хотод амьдарсаар байна. (Although there is much smoke, people keep living in the city.) Тэр өвчтэй ч ажилдаа очсон. (Although he was ill, he went to work.) Хэдий … ч is a stronger frame: Хэдий хүйтэн ч бид явсан. -вч/-вэч (with a question word) means “however much, no matter how”: Хичнээн хичээвч бүх асуудлыг шийдэж чадахгүй. (However hard one tries, one cannot solve every problem.) Хэзээ ирвэл ч (whenever you come) and хэн ирвэл ч (whoever comes) are close relatives.",
      "-сан, -даг, -х + ч нь “хэдий ч, … боловч” гэсэн утгатай: Утаа их байсан ч хүмүүс хотод амьдарсаар байна. Тэр өвчтэй ч ажилдаа очсон. “Хэдий … ч” нь илүү хүчтэй: Хэдий хүйтэн ч бид явсан. -вч/-вэч нь “хичнээн … ч” гэсэн утгатай: Хичнээн хичээвч бүх асуудлыг шийдэж чадахгүй. Хэн ирвэл ч, хэзээ ирвэл ч гэх мэт хэлбэр ойролцоо.",
    ),
    T(
      "Cause: учраас, тул, -сны улмаас",
      "Шалтгаан: учраас, тул, -сны улмаас",
      "учраас and тул both mean “because”. тул follows a finite clause or noun and is somewhat formal: Цалин бага тул тэр ажлаа солихоор шийдсэн. (Because the pay is low he decided to change jobs.) учраас follows -сан/-даг and is neutral to written: Бороо орсон учраас зам халтиргаатай байна. (Because it rained, the road is slippery.) -сны улмаас (as a result of) is formal: Зуд болсны улмаас олон мал үхсэн.\n\nContrast sentence: Утаа их учраас хүмүүс хот орхиж байна, харин олон хүн үлддэг. Cause comes first with these markers; with үүнээс болж the main clause follows.",
      "“Учраас”, “тул” хоёулаа “учир” гэсэн утгатай. “Тул” нь албан хэлэнд илүү: Цалин бага тул тэр ажлаа солихоор шийдсэн. “Учраас” нь -сан, -даг-ийн дараа: Бороо орсон учраас зам халтиргаатай байна. “-сны улмаас” нь албан: Зуд болсны улмаас олон мал үхсэн.",
    ),
  ],
  [
    v("хичнээн", "khichneen", "however much"),
    v("хэдий ч", "khedii ch", "although"),
    v("учраас", "uchraas", "because"),
    v("тул", "tul", "because (formal)"),
    v("улмаас", "ulmaas", "as a result of"),
    v("халтиргаатай", "khaltirgaatai", "slippery"),
    v("шалтгаан", "shaltgaan", "reason, cause"),
    v("үр дагавар", "ür dagavar", "consequence"),
    v("хичээх", "khicheekh", "to try hard"),
  ],
  [
    ex("Утаа их байсан ч хүмүүс хотод амьдарсаар байна.", "Utaa ikh baisan ch khümüüs khotod amidarsaar baina.", "Although there is a lot of smoke, people keep living in the city."),
    ex("Хичнээн хичээвч бүх асуудлыг шийдэж чадахгүй.", "Khichneen khicheevch bükh asuudliig shiidej chadakhgüi.", "However hard one tries, one cannot solve every problem."),
    ex("Бороо орсон учраас зам халтиргаатай байна.", "Boroo orson uchraas zam khaltirgaatai baina.", "Because it rained, the road is slippery."),
    ex("Цалин бага тул тэр ажлаа солихоор шийдсэн.", "Tsalin baga tul ter ajlaa solikhoor shiidsen.", "Because the pay is low, he decided to change jobs."),
    ex("Тэр өвчтэй ч ажилдаа очсон.", "Ter övchtei ch ajildaa ochson.", "Although he was ill, he went to work."),
  ],
  [
    Q("q1", "Which means “although”?", "“Although” гэсэн утгатай нь аль нь вэ?", ["учраас", "-сан ч", "тул"], 1),
    Q("q2", "“However hard one tries” is…", "“Хичнээн хичээвч” нь…", ["a cause", "a concession", "a condition"], 1),
    Q("q3", "Formal “because”:", "Албан “учир” аль нь вэ?", ["тул", "ч", "нь"], 0),
    Q("q4", "“Бороо орсон учраас” means…", "“Бороо орсон учраас” гэдэг нь…", ["because it rained", "although it rained", "if it rains"], 0),
  ],
);

const dialogueMoving = L(
  "b2-dialogue-moving-to-city",
  "Dialogue: Moving to the city",
  "Харилцан яриа: Хот руу нүүх",
  "Read a conversation about leaving the countryside.",
  "Хөдөөнөөс хот руу нүүх тухай яриаг унших.",
  19,
  [
    T(
      "Read the dialogue",
      "Яриаг унших",
      "Оюун: Бат аа, чи хөдөөгөөс нүүж ирснээс хойш хэр удаж байна?\nБат: Гурван жил болж байна. Гэхдээ утаа их байсан ч нийслэлд ажил хайх боломж олдсон.\nОюун: Зуданд мал алдсан гэсэн үү?\nБат: Тийм. Малаа алдсан тул хот руу нүүх болсон. Хүүхдээ сургахаар ч гэсэн.\nОюун: Одоо юу нь хамгийн хэцүү байна вэ?\nБат: Харамсалтай нь, түгжрэл, утаа. Өвөл болохоор хүүхдүүд ханиадаар өвддөг.\nОюун: Хичнээн хэцүү ч, чи тэвчиж яваа нь гайхалтай.\n\nOyun: Bat, how long is it since you moved from the countryside?\nBat: It has been three years. Although there is a lot of smoke, I found a chance to look for work in the capital.\nOyun: Did you lose your livestock in the zud?\nBat: Yes. Because I lost my animals I had to move to the city. Also to educate my child.\nOyun: What is hardest now?\nBat: Unfortunately, traffic and smoke. When winter comes the children catch colds.\nOyun: However hard it is, it is admirable that you endure.",
      "Оюун: Бат аа, чи хөдөөгөөс нүүж ирснээс хойш хэр удаж байна?\nБат: Гурван жил болж байна. Гэхдээ утаа их байсан ч нийслэлд ажил хайх боломж олдсон.\nОюун: Зуданд мал алдсан гэсэн үү?\nБат: Тийм. Малаа алдсан тул хот руу нүүх болсон. Хүүхдээ сургахаар ч гэсэн.\nОюун: Одоо юу нь хамгийн хэцүү байна вэ?\nБат: Харамсалтай нь, түгжрэл, утаа. Өвөл болохоор хүүхдүүд ханиадаар өвддөг.\nОюун: Хичнээн хэцүү ч, чи тэвчиж яваа нь гайхалтай.",
    ),
    T(
      "Language points",
      "Хэлний онцлог",
      "Find the concessive -сан ч (байсан ч), the cause тул (алдсан тул), the purpose -хаар (сургахаар), the whenever -хаар (болохоор) and the nominal clause яваа нь. The phrase -сноос хойш means “since doing”: нүүж ирснээс хойш (since coming). Хэр удаж байна? is the common way to ask how long.",
      "-сан ч (байсан ч), тул (алдсан тул), зорилго -хаар (сургахаар), давтагдах -хаар (болохоор), нэрлэсэн өгүүлбэр яваа нь-г ол. “-снээс хойш” нь “-сан цагаас хойш” гэсэн утга: нүүж ирснээс хойш. “Хэр удаж байна?” нь хэр удсаныг асуух түгээмэл арга.",
    ),
  ],
  [
    v("хэр удах", "kher udakh", "how long"),
    v("хойш", "khoish", "since, after"),
    v("тэвчих", "tevchikh", "to endure"),
    v("гайхалтай", "gaikhaltai", "remarkable, amazing"),
    v("ханиад", "khaniad", "cold"),
    v("олдох", "oldokh", "to be found, to become available"),
    v("хүүхэд", "khüükhed", "child"),
    v("хэцүү", "khetsüü", "difficult"),
  ],
  [
    ex("Нүүж ирснээс хойш гурван жил болж байна.", "Nüüj irsnees khoish gurvan jil bolj baina.", "It has been three years since I moved."),
    ex("Утаа их байсан ч ажил олдсон.", "Utaa ikh baisan ch ajil oldson.", "Although there was a lot of smoke, I found work."),
    ex("Малаа алдсан тул хот руу нүүх болсон.", "Malaa aldsan tul khot ruu nüükh bolson.", "Because I lost my livestock, I had to move to the city."),
    ex("Чи тэвчиж яваа нь гайхалтай.", "Chi tevchij yavaa ni gaikhaltai.", "It is admirable that you keep enduring."),
  ],
  [
    Q("q1", "How long has Bat been in the city?", "Бат хотод хэдэн жил болсон бэ?", ["three years", "ten years", "one year"], 0),
    Q("q2", "Why did Bat move?", "Бат яагаад нүүсэн бэ?", ["He won a prize", "He lost livestock in the zud", "He got a car"], 1),
    Q("q3", "Which word means “since”?", "“Since” гэсэн үг аль нь вэ?", ["ханиад", "тэвчих", "хойш"], 2),
    Q("q4", "“Харамсалтай нь” means…", "“Харамсалтай нь” гэдэг нь…", ["unfortunately", "luckily", "never"], 0),
  ],
);

const module4 = mod(
  4,
  "city-and-change",
  ["City and change", "Хот ба өөрчлөлт"],
  ["Ulaanbaatar, migration, air pollution; concessive and causal constructions.", "Улаанбаатар, нүүдэл, утаа; эсрэг ба шалтгааны бүтэц."],
  [ulaanbaatarToday, migration, airPollution, concessionCause, dialogueMoving],
);

/* ───────────── Module 5: Economy and money ───────────── */

const businessWords = L(
  "b2-business-words",
  "Business and finance vocabulary",
  "Бизнес, санхүүгийн үгс",
  "Words for loans, interest, profit, exchange rates and savings.",
  "Зээл, хүү, ашиг, ханш, хадгаламжийн үгс.",
  20,
  [
    T(
      "Money and banking",
      "Мөнгө, банк",
      "бизнес (business), хөрөнгө оруулалт (investment), зээл (loan), хүү (interest), ашиг (profit), алдагдал (loss), хадгаламж (savings), ханш (exchange rate), инфляци (inflation), төсөв (budget), үнэ (price), өр (debt). Verbs: зээл авах (to take a loan), зээлэх (to borrow, to lend), хадгалах (to save), хөрөнгө оруулах (to invest), төлөх (to pay), нэмэгдэх/буурах.\n\nTypical sentences: Банкны зээлийн хүү өндөр байна. (The bank loan interest is high.) Доллар ханш өсөхөд импортын бараа үнэтэй болдог. (When the dollar rate rises, imported goods get expensive.)",
      "Бизнес, хөрөнгө оруулалт, зээл, хүү, ашиг, алдагдал, хадгаламж, ханш, инфляци, төсөв, үнэ, өр. Үйл: зээл авах, хадгалах, хөрөнгө оруулах, төлөх.\n\nЖишээ: Банкны зээлийн хүү өндөр байна. Долларын ханш өсөхөд импортын бараа үнэтэй болдог.",
    ),
    T(
      "Describing a business",
      "Бизнесийг тайлбарлах",
      "A business can be ашигтай (profitable), алдагдалтай (loss-making), тогтвортой (stable), эрсдэлтэй (risky). Use -тай/-тэй: ашигтай, алдагдалтай. Use -гүй: ашиггүй (unprofitable). Verb: бизнес эрхлэх (to run a business). Жишээ: тэр бага ашигтай ч тогтвортой бизнес эрхэлдэг. (He runs a business that gives little profit but is stable.)",
      "Бизнес ашигтай, алдагдалтай, тогтвортой, эрсдэлтэй байж болно. -тай/-тэй: ашигтай, алдагдалтай; -гүй: ашиггүй. “Бизнес эрхлэх”. Тэр бага ашигтай ч тогтвортой бизнес эрхэлдэг.",
    ),
  ],
  [
    v("хөрөнгө оруулалт", "khöröngö oruulalt", "investment"),
    v("зээл", "zeel", "loan"),
    v("хүү", "khüü", "interest"),
    v("ашиг", "ashig", "profit"),
    v("алдагдал", "aldagdal", "loss"),
    v("хадгаламж", "khadgalamj", "savings"),
    v("ханш", "khansh", "exchange rate"),
    v("инфляци", "inflyatsi", "inflation"),
    v("эрсдэл", "ersdel", "risk"),
    v("өр", "ör", "debt"),
  ],
  [
    ex("Банкны зээлийн хүү өндөр байна.", "Bankny zeeliin khüü öndör baina.", "The bank loan interest is high."),
    ex("Долларын ханш өсөхөд импортын бараа үнэтэй болдог.", "Dollaryn khansh ösökhöd importyn baraa ünetei boldog.", "When the dollar rate rises, imported goods get expensive."),
    ex("Тэр бага ашигтай ч тогтвортой бизнес эрхэлдэг.", "Ter baga ashigtai ch togtvortoi biznes erkheldeg.", "He runs a low-profit but stable business."),
    ex("Тэд хөрөнгө оруулалтаа нэмэгдүүлсэн.", "Ted khöröngö oruulaltaa nemegdüülsen.", "They increased their investment."),
    ex("Хадгаламжийн хүү инфляцаас бага байна.", "Khadgalamjiin khüü inflyatsaas baga baina.", "Savings interest is lower than inflation."),
  ],
  [
    Q("q1", "“Loan” is…", "“Loan” гэсэн үг аль нь вэ?", ["ашиг", "зээл", "хүү"], 1),
    Q("q2", "“Profitable” is…", "“Profitable” гэсэн үг аль нь вэ?", ["ашигтай", "алдагдалтай", "ашиггүй"], 0),
    Q("q3", "“Exchange rate” is…", "“Exchange rate” гэсэн үг аль нь вэ?", ["төсөв", "инфляци", "ханш"], 2),
    Q("q4", "“Interest” in banking is…", "Банкны “interest” нь…", ["хүү", "өр", "эрсдэл"], 0),
  ],
);

const conditionals = L(
  "b2-conditionals",
  "Conditionals: -вал, -сан бол, -х юм бол",
  "Нөхцөл: -вал, -сан бол, -х юм бол",
  "Express real and possible conditions with the right form.",
  "Бодит ба боломжит нөхцлийг зөв хэлбэрээр илэрхийлэх.",
  23,
  [
    T(
      "Real conditions with -вал",
      "-вал нөхцөл",
      "-вал/-вэл/-вол/-вөл is the conditional of possible future or general conditions: Мөнгө байвал би аялна. (If I have money, I will travel.) Хэрэв цаг тохирвол маргааш уулзъя. (If the time suits, let's meet tomorrow.) Add хэрэв/хэрвээ (if) to make it clearer: Хэрэв чи ирвэл би баярлана. Harmony: байвал, ирвэл, очвол, өгвөл.\n\nWith хэрэв, a comma often follows the condition. The main clause can have future -на, a command or a proposal -ъя.",
      "-вал/-вэл/-вол/-вөл нь боломжит ирээдүй эсвэл ерөнхий нөхцөл заана: Мөнгө байвал би аялна. Хэрэв цаг тохирвол маргааш уулзъя. “Хэрэв”, “хэрвээ” нэмбэл илүү тодорхой: Хэрэв чи ирвэл би баярлана. Эгшгийн зохицол: байвал, ирвэл, очвол, өгвөл.",
    ),
    T(
      "Conditions about the past and wide conditions",
      "Өнгөрсөн ба өргөн нөхцөл",
      "-сан бол expresses a condition seen as completed or contrary to fact: Үнэ буурсан бол олон хүн худалдаж авна. (If the price had fallen / has fallen, many would buy.) With -х юм бол (if it is the case that) the condition is a general possibility: Зээл авах юм бол хүүг сайн тооцох хэрэгтэй. (If you take a loan, you need to calculate the interest carefully.) The sentence with бол is slightly more conversational than -вал.",
      "-сан бол нь болсон эсвэл бодитой бус нөхцлийг заана: Үнэ буурсан бол олон хүн худалдаж авна. -х юм бол нь ерөнхий боломжийг заана: Зээл авах юм бол хүүг сайн тооцох хэрэгтэй. “Бол” нь -вал-аас харьцангуй ярианы.",
    ),
  ],
  [
    v("хэрэв", "kherev", "if"),
    v("хэрвээ", "khervee", "if"),
    v("нөхцөл", "nökhtsöl", "condition"),
    v("тохиролцох", "tokhiroltsokh", "to agree"),
    v("худалдаж авах", "khudaldaj avakh", "to buy"),
    v("тооцох", "tootsokh", "to calculate"),
    v("боломжтой", "bolomjtoi", "possible"),
    v("шаардлага", "shaardlaga", "requirement"),
    v("тохиолдол", "tokhioldol", "case, occasion"),
  ],
  [
    ex("Мөнгө байвал би аялна.", "Möngö baival bi ayalna.", "If I have money, I will travel."),
    ex("Хэрэв цаг тохирвол маргааш уулзъя.", "Kherev tsag tokhirvol margaash uulzya.", "If the time suits, let's meet tomorrow."),
    ex("Үнэ буурсан бол олон хүн худалдаж авна.", "Üne buursan bol olon khün khudaldaj avna.", "If the price falls, many people will buy."),
    ex("Зээл авч чадвал дэлгүүрээ томруулна.", "Zeel avch chadval delgüüree tomruulna.", "If I can get a loan, I will expand my shop."),
    ex("Зээл авах юм бол хүүг сайн тооцох хэрэгтэй.", "Zeel avakh yum bol khüüg sain tootsokh kheregtei.", "If you take a loan, you should calculate the interest well."),
  ],
  [
    Q("q1", "Which form is a real future condition?", "Бодит ирээдүйн нөхцөл аль нь вэ?", ["Мөнгө байвал аялна.", "Мөнгө байсан.", "Мөнгө байдаг."], 0),
    Q("q2", "“If” is…", "“If” гэсэн үг аль нь вэ?", ["хэрэв", "хэрэг", "хэзээ"], 0),
    Q("q3", "Vowel harmony: Хэрэв чи ___, би баярлана.", "Нөхөх: Хэрэв чи ___, би баярлана.", ["ирвал", "ирвэл", "ирвол"], 1),
    Q("q4", "“-х юм бол” expresses…", "“-х юм бол” нь…", ["a general condition", "a command", "a wish"], 0),
  ],
);

const hypothetical = L(
  "b2-hypothetical-past",
  "Hypotheticals: -сан бол … -х байсан",
  "Бодитгүй нөхцөл: -сан бол … -х байсан",
  "Talk about what would have happened and express regret.",
  "Юу болох байсныг ярьж харамсах.",
  24,
  [
    T(
      "The unreal past",
      "Бодитгүй өнгөрсөн",
      "To say “if X had happened, Y would have happened” use -сан бол in the first clause and -х байсан in the second: Хэрэв би өмнө нь мэдсэн бол очихгүй байсан. (If I had known earlier I wouldn't have gone.) Тэр үед хөрөнгө оруулсан бол одоо баян байх байсан. (If he had invested then, he would be rich now.) Зөвлөгөө авсан бол алдаа гаргахгүй байсан. (If I had taken advice I would not have made the mistake.) Negative: -хгүй байсан.\n\nThe verb байх in -х байсан is a past auxiliary that turns a plan or probable result into a past hypothetical: явах байсан (would have gone / was going to go).",
      "“Хэрэв X болсон бол Y болох байсан” гэхдээ эхний өгүүлбэрт -сан бол, хоёрдугаарт -х байсан: Хэрэв би өмнө нь мэдсэн бол очихгүй байсан. Тэр үед хөрөнгө оруулсан бол одоо баян байх байсан. Зөвлөгөө авсан бол алдаа гаргахгүй байсан. Үгүйсгэл: -хгүй байсан.\n\nБайх нь өнгөрсөн цагийн туслах үйл: явах байсан = очих байсан, явахаар төлөвлөж байсан.",
    ),
    T(
      "-вал … -х байсан and regret",
      "-вал … -х байсан ба харамсал",
      "A softer pattern uses -вал in the condition even when the result is a past plan: Хэрвээ цаг байвал би чамтай хамт явах байсан. (If there had been time, I would have gone with you.) To express regret use харамсах (to regret) or -сан бол + дээр байсан (it would have been better): Эрт эхэлсэн бол дээр байсан. (It would have been better if I had started early.) Би тэгэхгүй байсан бол гэж харамсдаг. (I regret that I did that.) Also: Яасан бол? (what if?).",
      "Өмнөх хэлбэрээс зөөлөн хувилбар нь нөхцөлд -вал, үр дүнд -х байсан хэрэглэх: Хэрвээ цаг байвал би чамтай хамт явах байсан. Харамсахдаа “-сан бол дээр байсан”: Эрт эхэлсэн бол дээр байсан. Би тэгсэн гэж харамсдаг.",
    ),
    N(
      "Learner trap: do not use only -сан бол for the unreal past without -х байсан in the result. The result clause needs байсан to signal “would have”.",
      "Бодитгүй өнгөрсөн нөхцөлд үр дүнгийн хэсэгт заавал “-х байсан” байх ёстой.",
    ),
  ],
  [
    v("хэрвээ", "khervee", "if"),
    v("өмнө нь", "ömnö ni", "earlier, before"),
    v("харамсах", "kharamsakh", "to regret"),
    v("алдаа", "aldaa", "mistake"),
    v("сургамж", "surgamj", "lesson"),
    v("зөвлөгөө", "zövlögöö", "advice"),
    v("баян", "bayan", "rich"),
    v("гаргах", "gargakh", "to make; to produce"),
    v("дээр байх", "deer baikh", "to be better"),
  ],
  [
    ex("Хэрэв би өмнө нь мэдсэн бол очихгүй байсан.", "Kherev bi ömnö ni medsen bol ochikhgüi baisan.", "If I had known earlier, I would not have gone."),
    ex("Мөнгөтэй байсан бол өөрийн бизнесээ нээх байсан.", "Möngötei baisan bol ööriin biznesee neekh baisan.", "If I had had money, I would have opened my own business."),
    ex("Хэрвээ цаг байвал би чамтай хамт явах байсан.", "Khervee tsag baival bi chamtai khamt yavakh baisan.", "If there had been time, I would have gone with you."),
    ex("Тэр үед хөрөнгө оруулсан бол одоо баян байх байсан.", "Ter üed khöröngö oruulsan bol odoo bayan baikh baisan.", "If he had invested then, he would be rich now."),
    ex("Зөвлөгөө авсан бол алдаа гаргахгүй байсан.", "Zövlögöö avsan bol aldaa gargakhgüi baisan.", "If I had taken advice, I would not have made a mistake."),
  ],
  [
    Q("q1", "Which pair fits “If I had known, I would not have gone”?", "Аль хослол “Мэдсэн бол очихгүй байсан”-д таарах вэ?", ["мэдвэл … очихгүй", "мэдсэн бол … очихгүй байсан", "мэддэг … очно"], 1),
    Q("q2", "What does байсан add in the result clause?", "Үр дүнгийн өгүүлбэрт “байсан” юу нэмэх вэ?", ["a would-have meaning", "a question", "a command"], 0),
    Q("q3", "“To regret” is…", "“To regret” гэсэн үг аль нь вэ?", ["сургамж", "алдаа", "харамсах"], 2),
    Q("q4", "“It would have been better” is…", "“It would have been better”:", ["дээр байсан", "муу байх", "байхгүй"], 0),
  ],
);

const wishes = L(
  "b2-wishes",
  "Wishes: -аасай and -г",
  "Хүсэл: -аасай, -г",
  "Express hopes, blessings and wishes in the right register.",
  "Найдлага, ерөөл, хүслийг зөв хэлбэрээр илэрхийлэх.",
  21,
  [
    T(
      "-аасай for wishes",
      "-аасай хүсэл",
      "-аасай/-ээсэй/-оосой/-өөсөй expresses a wish that something would happen: Маргааш бороо ороосой! (I wish it would rain tomorrow.) Бүх зүйл сайхан болоосой. (I hope everything goes well.) It follows the vowel harmony of the stem: -аасай for back stems and -ээсэй for front stems: ирэх → ирээсэй, явах → яваасай, орох → ороосой. Add гэж хүсэх for “I wish”: Би чамайг ирээсэй гэж хүсч байна. (I want you to come.)\n\nFirst person self-wish: -маар байна (I feel like): Би өөрийн бизнестэй болмоор байна. (I'd like to have my own business.)",
      "-аасай/-ээсэй/-оосой/-өөсөй нь ямар нэг зүйл болоосой гэсэн хүслийг заана: Маргааш бороо ороосой! Бүх зүйл сайхан болоосой. Язгуурын эгшгийн зохицлоор сонгоно: ирэх → ирээсэй, явах → яваасай, орох → ороосой. “Гэж хүсэх” нэмбэл: Би чамайг ирээсэй гэж хүсч байна.\n\nӨөрийн хүсэл: -маар байна: Би өөрийн бизнестэй болмоор байна.",
    ),
    T(
      "-г/-тугай for blessings and third-person wishes",
      "-г, -тугай ерөөл",
      "-г/-ээг/-аг is the third-person imperative “let him/her…”: Тэр удахгүй эдгэрэг. (May he recover soon.) -тугай/-түгэй is a formal, written blessing. In speech the friendly polite wish is -аарай/-ээрэй: Аз жаргалтай байгаарай. Эрүүл энх байгаарай. At holidays: Та бүхэнд аз жаргал, эрүүл мэнд хүсье. (We wish you happiness and health.) ерөөл (blessing) is a traditional genre used at weddings and the New Year.",
      "-г нь гуравдагч этгээдэд хандсан хүсэл: Тэр удахгүй эдгэрэг. -тугай/-түгэй нь албан ерөөл. “Байгаарай” нь найрсаг ерөөл: Аз жаргалтай байгаарай. Баяраар: Та бүхэнд аз жаргал, эрүүл мэнд хүсье. Ерөөл нь хуримын, шинийн нэгний уламжлалт төрөл.",
    ),
  ],
  [
    v("хүсэл", "khüsel", "wish, desire"),
    v("мөрөөдөл", "möröödöl", "dream"),
    v("найдах", "naidakh", "to hope"),
    v("амжилт", "amjilt", "success"),
    v("аз жаргал", "az jargal", "happiness"),
    v("ерөөл", "yeröol", "blessing"),
    v("эдгэрэх", "edgerekh", "to recover"),
    v("баяр", "bayar", "holiday, joy"),
    v("эрүүл энх", "erüül enkh", "healthy and peaceful"),
  ],
  [
    ex("Маргааш бороо ороосой!", "Margaash boroo oroosoi!", "I wish it would rain tomorrow!"),
    ex("Бүх зүйл сайхан болоосой.", "Bükh züil saikhan boloosoi.", "I hope everything goes well."),
    ex("Та бүхэнд аз жаргал, эрүүл мэнд хүсье.", "Ta bükhend az jargal, erüül mend khüsye.", "We wish you happiness and health."),
    ex("Би өөрийн бизнестэй болмоор байна.", "Bi ööriin biznestei bolmoor baina.", "I would like to have my own business."),
    ex("Тэр удахгүй эдгэрэг.", "Ter udakhgüi edgereg.", "May he recover soon."),
  ],
  [
    Q("q1", "Which form expresses a wish?", "Хүслийг аль нь заах вэ?", ["бороо ороосой", "бороо орсон", "бороо ордог"], 0),
    Q("q2", "“-маар байна” means…", "“-маар байна” нь…", ["I feel like / I'd like to", "I must", "I have done"], 0),
    Q("q3", "The friendly polite wish form is…", "Найрсаг ерөөлийн хэлбэр аль нь вэ?", ["-сан", "-даг", "-аарай"], 2),
    Q("q4", "“Амжилт” means…", "“Амжилт” гэдэг нь…", ["failure", "success", "salary"], 1),
  ],
);

const readingBusiness = L(
  "b2-reading-starting-business",
  "Dialogue: Starting a small business",
  "Харилцан яриа: Жижиг бизнес эхлэх нь",
  "Read a conversation with conditionals and wishes.",
  "Нөхцөл ба хүслийн бүтэц бүхий яриаг унших.",
  20,
  [
    T(
      "Read the dialogue",
      "Яриаг унших",
      "Саруул: Отгон, чи кофе шоп нээх гэж байгаа гэсэн үү?\nОтгон: Тийм. Гэхдээ эхлээд зээл авах ёстой. Хэрэв банкны хүү бага байвал шууд эхлэнэ.\nСаруул: Тэр үед чи өмнө нь бүх зүйлээ тооцсон бол илүү дээр байх байсан.\nОтгон: Одоо тооцож байна. Хөрөнгө оруулалт хийвэл ашиг орох болов уу? Ашиг ороосой л доо.\nСаруул: Хичнээн эрсдэлтэй ч, чи хийх хүсэлтэй байгаа нь гоё. Амжилт хүсье.\nОтгон: Баярлалаа. Та бүхэнд ч аз жаргал хүсье.\n\nSaruul: Otgon, are you thinking of opening a coffee shop?\nOtgon: Yes. But first I need to take a loan. If the bank interest is low I will start straight away.\nSaruul: In that case it would have been better if you had calculated everything beforehand.\nOtgon: I am calculating now. If I invest, will there be profit? I do hope there will be.\nSaruul: However risky it is, it is good that you want to do it. I wish you success.\nOtgon: Thank you. Happiness to you too.",
      "Саруул: Отгон, чи кофе шоп нээх гэж байгаа гэсэн үү?\nОтгон: Тийм. Гэхдээ эхлээд зээл авах ёстой. Хэрэв банкны хүү бага байвал шууд эхлэнэ.\nСаруул: Тэр үед чи өмнө нь бүх зүйлээ тооцсон бол илүү дээр байх байсан.\nОтгон: Одоо тооцож байна. Хөрөнгө оруулалт хийвэл ашиг орох болов уу? Ашиг ороосой л доо.\nСаруул: Хичнээн эрсдэлтэй ч, чи хийх хүсэлтэй байгаа нь гоё. Амжилт хүсье.\nОтгон: Баярлалаа. Та бүхэнд ч аз жаргал хүсье.",
    ),
    T(
      "Language points",
      "Хэлний онцлог",
      "Find: -вал (байвал, хийвэл), -сан бол … -х байсан (тооцсон бол … дээр байх байсан), -ой wish (ороосой), -вч concession (эрсдэлтэй ч), and нь clauses (байгаа нь). The tag болов уу? means “I wonder if…”, a hedge: ашиг орох болов уу? (I wonder if there will be profit.) The particle л доо softens a wish.",
      "Ол: -вал (байвал, хийвэл), -сан бол … -х байсан, -аасай (ороосой), -ч (эрсдэлтэй ч), нь өгүүлбэр (байгаа нь). “Болов уу?” нь “болж магадгүй юу” гэсэн таамаг. “Л доо” нь хүслийг зөөлрүүлнэ.",
    ),
  ],
  [
    v("кофе шоп", "kofe shop", "coffee shop"),
    v("шууд", "shuud", "directly, right away"),
    v("эрсдэлтэй", "ersdeltei", "risky"),
    v("тооцох", "tootsokh", "to calculate"),
    v("орох", "orokh", "to enter; to come in (of profit)"),
    v("хүсэлтэй", "khüseltei", "eager, willing"),
    v("гоё", "goyo", "nice, fine"),
    v("эхлээд", "ekhleed", "first, at first"),
  ],
  [
    ex("Хэрэв банкны хүү бага байвал шууд эхлэнэ.", "Kherev bankny khüü baga baival shuud ekhelne.", "If the bank interest is low, I will start straight away."),
    ex("Бүх зүйлээ тооцсон бол дээр байх байсан.", "Bükh züilee tootsson bol deer baikh baisan.", "It would have been better if you had calculated everything."),
    ex("Ашиг ороосой л доо.", "Ashig oroosoi l doo.", "I do hope there will be profit."),
    ex("Хичнээн эрсдэлтэй ч, чи хийх хүсэлтэй байгаа нь гоё.", "Khichneen ersdeltei ch, chi khiikh khüseltei baigaa ni goyo.", "However risky, it is good that you want to do it."),
  ],
  [
    Q("q1", "What does Otgon want to open?", "Отгон юу нээх гэж байна вэ?", ["a coffee shop", "a school", "a bank"], 0),
    Q("q2", "What must Otgon do first?", "Отгон эхлээд юу хийх ёстой вэ?", ["Move abroad", "Take a loan", "Sell his car"], 1),
    Q("q3", "Which form expresses the hope for profit?", "Ашгийн тухай хүслийг аль нь заав?", ["орсон", "оронгуут", "ороосой"], 2),
    Q("q4", "“Амжилт хүсье” is…", "“Амжилт хүсье” нь…", ["a wish of success", "a complaint", "a debt"], 0),
  ],
);

const module5 = mod(
  5,
  "economy-and-money",
  ["Economy and money", "Эдийн засаг ба мөнгө"],
  ["Business and money; conditionals, hypotheticals and wishes.", "Бизнес, мөнгө; нөхцөл, бодитгүй нөхцөл, хүсэл."],
  [businessWords, conditionals, hypothetical, wishes, readingBusiness],
);

export const mongolianB2Part1: Module[] = [module1, module2, module3, module4, module5];
