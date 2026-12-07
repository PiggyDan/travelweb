import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — B1 (Intermediate), modules 1–5.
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

/* ───────────── Module 1: Life stories and biography ───────────── */

const bornRaised = L(
  "born-and-raised",
  "Where I was born and raised",
  "Төрсөн, өссөн нутаг",
  "Tell where and when you were born and grew up.",
  "Хаана, хэзээ төрж өссөнөө ярих.",
  16,
  [
    T(
      "Telling your life story",
      "Намтар ярих",
      "A biography (намтар) starts with three verbs in the past participle: төрсөн (was born), өссөн (grew up), сурсан (studied). The past participle -сан/-сэн/-сон/-сөн often ends a sentence and then simply states a completed fact: Би 1995 онд Архангай аймагт төрсөн. (I was born in 1995 in Arkhangai province.)\n\nThe place takes -д/-т (in, at): аймагт, хотод, суманд. The year takes онд: 1995 онд. The age at an event uses настай: Би арван таван настайдаа Улаанбаатарт ирсэн. (I came to Ulaanbaatar at fifteen.)\n\nTo ask: Та хаана төрсөн бэ? (Where were you born?) Та хэзээ төрсөн бэ? (When were you born?) Та хаана өссөн бэ? (Where did you grow up?)",
      "Намтар ярихдаа “төрсөн, өссөн, сурсан” гэсэн өнгөрсөн цагийн үйлт нэрийг хэрэглэнэ. -сан/-сэн/-сон/-сөн нөхцөл өгүүлбэрийн төгсгөлд орвол дууссан үйл баримтыг хэлнэ: Би 1995 онд Архангай аймагт төрсөн.\n\nГазрыг -д/-т-ээр, оныг “онд”-оор хэлнэ: аймагт, хотод, 1995 онд. Нас: Би арван таван настайдаа Улаанбаатарт ирсэн.\n\nАсуулт: Та хаана төрсөн бэ? Та хэзээ төрсөн бэ? Та хаана өссөн бэ?",
    ),
    T(
      "Vowel harmony of -сан",
      "-сан нөхцлийн эгшгийн зохицол",
      "The ending has four forms, chosen by the last vowel of the verb stem:\n• а, у → -сан: уншсан (read), сурсан (studied)\n• э, и, ү → -сэн: хийсэн (did), үзсэн (saw)\n• о → -сон: очсон (went), хоносон (stayed overnight)\n• ө → -сөн: өгсөн (gave), төрсөн (was born)\n\nThe negative is -аагүй/-ээгүй/-оогүй/-өөгүй: Би тэнд очоогүй. (I did not go there.) You will use these two forms constantly in the rest of the course.",
      "Нөхцөл дөрвөн хэлбэртэй, үйлийн үндсийн сүүлийн эгшгээс хамаарна:\n• а, у → -сан: уншсан, сурсан\n• э, и, ү → -сэн: хийсэн, үзсэн\n• о → -сон: очсон, хоносон\n• ө → -сөн: өгсөн, төрсөн\n\nНэхэмжлэх нь -аагүй/-ээгүй/-оогүй/-өөгүй: Би тэнд очоогүй.",
    ),
  ],
  [
    v("намтар", "namtar", "biography, life story"),
    v("төрөх", "törökh", "to be born; to give birth"),
    v("өсөх", "ösökh", "to grow up"),
    v("аймаг", "aimag", "province"),
    v("сум", "sum", "district (of a province)"),
    v("нутаг", "nutag", "homeland, native place"),
    v("он", "on", "year"),
    v("нас", "nas", "age"),
  ],
  [
    ex("Би Архангай аймагт төрсөн.", "Bi Arkhangai aimagt törsön.", "I was born in Arkhangai province."),
    ex("Тэр Улаанбаатарт өссөн.", "Ter Ulaanbaatart össön.", "He/she grew up in Ulaanbaatar."),
    ex("Та хэзээ төрсөн бэ?", "Ta khezee törsön be?", "When were you born?"),
    ex("Би тэнд очоогүй.", "Bi tend ochoogüi.", "I did not go there."),
  ],
  [
    Q("q1", "Which form is correct for “was born”?", "“Төрсөн”-ийн зөв хэлбэр аль нь вэ?", ["төрсан", "төрсөн", "төрсэн"], 1, "The last vowel is ө, so -сөн.", "Сүүлийн эгшиг ө тул -сөн."),
    Q("q2", "“Би 2001 ___ төрсөн.” Which fits?", "“Би 2001 ___ төрсөн.” Аль нь тохирох вэ?", ["оноос", "онд", "оны"], 1),
    Q("q3", "How do you say “I did not go”?", "“Би очоогүй” гэдгийг хэрхэн хэлэх вэ?", ["Би очоогүй.", "Би очсонгүй.", "Би очихгүй."], 0, "The negative of the past participle is -аагүй/-оогүй.", "Нэхэмжлэх нь -аагүй/-оогүй."),
  ],
);

const participleSan = L(
  "participle-san-attribute",
  "The participle -сан as an attribute",
  "-сан үйлт нэр тодотгол болох нь",
  "Describe a noun with a finished action: the book I read.",
  "Хийж дууссан үйлээр нэр үгийг тодотгох.",
  18,
  [
    T(
      "Verb before noun",
      "Үйл үг нэрийн өмнө",
      "Mongolian has no “who/which/that” relative clause. Instead the participle stands before the noun like an adjective: уншсан ном (a book that was read), миний уншсан ном (the book I read), надад өгсөн бэлэг (the gift that was given to me).\n\nThe subject of such a clause is usually in the genitive: миний, багшийн, Болдын: Болдын бичсэн захидал (the letter Bold wrote). The noun after it can take any case ending: Миний уншсан номыг та уншсан уу? (Did you read the book I read?)",
      "Монгол хэлэнд “who, which, that” гэсэн холбох үг байхгүй. Үйлт нэр нь нэрийн өмнө тэмдэг нэр шиг орно: уншсан ном, миний уншсан ном, надад өгсөн бэлэг.\n\nИйм өгүүлбэрийн эзэн нь ихэвчлэн харьяалахын тийн ялгалд байна: миний, багшийн, Болдын: Болдын бичсэн захидал. Дараах нэр үг нь аль ч тийн ялгалын нөхцөл авч болно: Миний уншсан номыг та уншсан уу?",
    ),
    T(
      "People and times",
      "Хүн, цаг хугацаа",
      "The same pattern describes people: Манай сургуульд сурч байсан хүн (a person who studied at our school); and time: Би Монголд ирсэн жил (the year I came to Mongolia). When there is no subject of its own, the genitive is dropped: Өчигдөр ирсэн зочин (the guest who came yesterday).\n\nCompare with the participle used as a noun: Ирсэн нь Болд. (The one who came is Bold.) The little word нь makes the participle a noun.",
      "Хүнийг ч мөн ингэж тодорхойлно: Манай сургуульд сурч байсан хүн; цагийг ч мөн: Би Монголд ирсэн жил. Тусдаа эзэнгүй бол харьяалахын тийн ялгал орхигдоно: Өчигдөр ирсэн зочин.\n\nҮйлт нэрийг нэр үг болгож болно: Ирсэн нь Болд. “Нь” үгээр үйлт нэр нэр үг болно.",
    ),
    N(
      "A common mistake is to put a relative word (хэн, юу) in the clause. Say Миний уншсан ном, not “ном юу би уншсан”.",
      "Түгээмэл алдаа нь өгүүлбэрт “хэн, юу” гэх мэт холбох үг оруулах. “Миний уншсан ном” гэж хэлнэ.",
    ),
  ],
  [
    v("ном", "nom", "book"),
    v("захидал", "zakhidal", "letter"),
    v("бэлэг", "beleg", "gift"),
    v("зочин", "zochin", "guest"),
    v("бичих", "bichikh", "to write"),
    v("унших", "unshikh", "to read"),
    v("жил", "jil", "year"),
    v("кино", "kino", "film"),
  ],
  [
    ex("Миний уншсан ном маш сонирхолтой байсан.", "Minii unshsan nom mash sonirkholtoi baisan.", "The book I read was very interesting."),
    ex("Болдын бичсэн захидал ирсэн.", "Boldyn bichsen zakhidal irsen.", "The letter Bold wrote has arrived."),
    ex("Өчигдөр ирсэн зочин өнөөдөр явсан.", "Öchigdör irsen zochin önöödör yavsan.", "The guest who came yesterday left today."),
    ex("Би үзсэн киногоо танд хэлье.", "Bi üzsen kinogoo tand khelie.", "Let me tell you about the film I saw."),
  ],
  [
    Q("q1", "“The book I read” is…", "“The book I read” гэдэг нь…", ["миний уншсан ном", "намайг уншсан ном", "би ном уншсан"], 0),
    Q("q2", "In “Болдын бичсэн захидал” the subject Bold is in the…", "“Болдын бичсэн захидал”-д Болд ямар тийн ялгалд байна вэ?", ["dative", "genitive", "ablative"], 1),
    Q("q3", "Which sentence has the correct vowel harmony?", "Аль өгүүлбэр эгшгийн зохицлоор зөв бэ?", ["Миний үзсан кино", "Миний үзсэн кино", "Миний үзсөн кино"], 1),
  ],
);

const schoolCareer = L(
  "school-and-career",
  "School, work and what came next",
  "Сургууль, ажил, дараагийн алхам",
  "Order events in a life with -аад and хойно / дараа.",
  "-аад нөхцөл, “дараа” үгээр үйл явдлыг дарааллуулах.",
  17,
  [
    T(
      "Then, and then",
      "Дараа нь",
      "To chain finished actions, put -аад/-ээд/-оод/-өөд on all the verbs except the last: Би сургууль төгсөөд Улаанбаатарт ирсэн. (I finished school and then came to Ulaanbaatar.)\n\nForms follow vowel harmony: а,у → -аад (сураад); э,и,ү → -ээд (хийгээд, ирээд); о → -оод (очоод); ө → -өөд (өгөөд). Note that after a stem ending in a vowel the vowel is doubled in writing: төгсөх → төгсөөд.\n\nAlso useful: -сны дараа (after doing): Сургууль төгссөний дараа ажилд орсон. (After finishing school I got a job.) And -хаас өмнө (before doing): Ажилд орохоос өмнө дадлага хийсэн. (Before taking the job I did an internship.)",
      "Дууссан үйлсийг дараалуулахдаа сүүлийн үйлээс бусад бүх үйлд -аад/-ээд/-оод/-өөд нөхцөл залгана: Би сургууль төгсөөд Улаанбаатарт ирсэн.\n\nЭгшгийн зохицол: сураад, хийгээд, очоод, өгөөд.\n\nМөн хэрэгтэй: -сны дараа: Сургууль төгссөний дараа ажилд орсон. -хаас өмнө: Ажилд орохоос өмнө дадлага хийсэн.",
    ),
    T(
      "Study and work verbs",
      "Суралцах, ажиллах үйл үгс",
      "сургуульд орох (to enter school), сургууль төгсөх (to graduate), дипломтой (with a degree), ажилд орох (to get a job), ажлаас гарах (to quit a job), тэтгэвэрт гарах (to retire). Note the case: ажилд орох (dative) but ажлаас гарах (ablative).",
      "сургуульд орох, сургууль төгсөх, ажилд орох, ажлаас гарах, тэтгэвэрт гарах. Тийн ялгалыг анхаараарай: ажилд орох (өгөх), ажлаас гарах (гарахын).",
    ),
  ],
  [
    v("сургууль төгсөх", "surguul tögsökh", "to graduate"),
    v("дипломтой", "diplomtoi", "with a degree"),
    v("дадлага", "dadlaga", "internship, practice"),
    v("ажилд орох", "ajild orokh", "to get a job"),
    v("ажлаас гарах", "ajlaas garakh", "to quit a job"),
    v("тэтгэвэр", "tetgever", "pension"),
    v("мэргэжил", "mergejil", "profession"),
    v("өмнө", "ömnö", "before, in front"),
    v("дараа", "daraa", "after"),
  ],
  [
    ex("Би сургууль төгсөөд ажилд орсон.", "Bi surguul tögsööd ajild orson.", "I graduated and then got a job."),
    ex("Тэр хоёр жил ажиллаад гарсан.", "Ter khoyor jil ajillaad garsan.", "She worked for two years and then left."),
    ex("Сургууль төгссөний дараа Солонгост сурсан.", "Surguul tögssönii daraa Solongost sursan.", "After graduating I studied in Korea."),
    ex("Ажилд орохоос өмнө дадлага хийсэн.", "Ajild orokhoos ömnö dadlaga khiisen.", "Before starting work I did an internship."),
  ],
  [
    Q("q1", "“Ажил ___ гарах” (to quit a job) takes…", "“Ажил ___ гарах” аль нөхцөл авах вэ?", ["-д", "-аас", "-тай"], 1),
    Q("q2", "“After graduating” is…", "“After graduating” гэдэг нь…", ["төгссөний дараа", "төгсөх өмнө", "төгсөөгүй дараа"], 0),
    Q("q3", "Complete: “Би ирээ___ хоол идсэн.” (I arrived and then ate.)", "Нөхцөлийг нөх: “Би ирээ___ хоол идсэн.”", ["д", "х", "н"], 0),
  ],
);

const everBeen = L(
  "have-you-ever",
  "Have you ever…? Experience",
  "Ямар нэг юм хийж үзсэн үү?",
  "Say what you have tried or done at least once.",
  "Хийж үзсэн туршлагаа хэлэх.",
  15,
  [
    T(
      "-ж үзсэн, -сан удаатай",
      "-ж үзсэн, -сан удаатай",
      "To say “I have tried / experienced” combine the converb -ж with үзэх (to see, to try) in the past: Би морь унаж үзсэн. (I have tried riding a horse.) Question: Та морь унаж үзсэн үү? (Have you ever ridden a horse?)\n\nAnother frame is -сан удаатай (with the experience of…): Би Хөвсгөл нуурт очсон удаатай. (I have been to Lake Khövsgöl once.) Count it: Би Гоби очсон удаатай; Би хоёр удаа очсон. (I have been twice.)\n\nNegative: Би хэзээ ч очоогүй. (I have never been.) хэзээ ч + negative = never.",
      "“Хийж үзсэн” туршлагыг -ж үзсэн хэлбэрээр хэлнэ: Би морь унаж үзсэн. Асуулт: Та морь унаж үзсэн үү?\n\nӨөр хэлбэр нь -сан удаатай: Би Хөвсгөл нуурт очсон удаатай. Тоолбол: Би хоёр удаа очсон.\n\nНэхэмжлэх: Би хэзээ ч очоогүй. (хэзээ ч + нэхэмжлэх = хэзээ ч үгүй.)",
    ),
  ],
  [
    v("үзэх", "üzekh", "to see; to try"),
    v("удаа", "udaa", "time (occurrence)"),
    v("хэзээ ч", "khezee ch", "ever, never (with negative)"),
    v("морь унах", "mor' unakh", "to ride a horse"),
    v("нуур", "nuur", "lake"),
    v("аялах", "ayalakh", "to travel"),
    v("туршлага", "turshlaga", "experience"),
    v("анх удаа", "ankh udaa", "for the first time"),
  ],
  [
    ex("Та морь унаж үзсэн үү?", "Ta mor' unaj üzsen üü?", "Have you ever ridden a horse?"),
    ex("Би Хөвсгөл нуурт хоёр удаа очсон.", "Bi Khövsgöl nuurt khoyor udaa ochson.", "I have been to Lake Khövsgöl twice."),
    ex("Би хэзээ ч Говьд очоогүй.", "Bi khezee ch Govid ochoogüi.", "I have never been to the Gobi."),
    ex("Анх удаа айраг уусан.", "Ankh udaa airag uusan.", "I drank airag for the first time."),
  ],
  [
    Q("q1", "“Have you ever tried airag?” is…", "“Have you ever tried airag?” гэдгийг сонгоно уу.", ["Айраг уух уу?", "Айраг ууж үзсэн үү?", "Айраг ууна уу?"], 1),
    Q("q2", "“I have never been” is…", "“I have never been” гэдэг нь…", ["Би хэзээ ч очоогүй.", "Би одоо очсон.", "Би хэзээ ч очно."], 0),
    Q("q3", "“Two times” in Mongolian…", "“Two times” монголоор…", ["хоёр удаа", "хоёр өдөр", "хоёр дахин жил"], 0),
  ],
);

const lifeDialogue = L(
  "life-story-reading",
  "Reading: a life story",
  "Уншлага: Нэгэн хүний намтар",
  "A short biography with -сан and -аад.",
  "-сан, -аад хэрэглэсэн богино намтар.",
  18,
  [
    T(
      "Намтар",
      "Намтар",
      "Дорж 1978 онд Хэнтий аймгийн Дадал суманд малчин гэр бүлд төрсөн. Багадаа хавар бүр хурга, ишиг арчилж, зун нь морь унаж өссөн. Арван таван настайдаа Улаанбаатарт ирж, дунд сургууль төгссөн. Дараа нь Монгол улсын их сургуульд орж, багшийн мэргэжил эзэмшсэн. Сургууль төгсөөд сумынхаа сургуульд найман жил багшилсан. Одоо Улаанбаатарт ажиллаж байгаа бөгөөд сургуулийн захирал болсон. Тэр хэзээ ч нутгаа мартаагүй, зун болгон Дадалд очдог.\n\nEnglish: Dorj was born in 1978 in a herder family in Dadal district of Khentii. As a child he looked after lambs and kids every spring and grew up riding horses in summer. At fifteen he came to Ulaanbaatar and finished secondary school. Then he entered the National University and became a teacher. After graduating he taught eight years in his home district school. Now he works in Ulaanbaatar and has become a school director. He has never forgotten his homeland and goes to Dadal every summer.",
      "Дорж 1978 онд Хэнтий аймгийн Дадал суманд малчин гэр бүлд төрсөн. Багадаа хавар бүр хурга, ишиг арчилж, зун нь морь унаж өссөн. Арван таван настайдаа Улаанбаатарт ирж, дунд сургууль төгссөн. Дараа нь Монгол улсын их сургуульд орж, багшийн мэргэжил эзэмшсэн. Сургууль төгсөөд сумынхаа сургуульд найман жил багшилсан. Одоо Улаанбаатарт ажиллаж байгаа бөгөөд сургуулийн захирал болсон. Тэр хэзээ ч нутгаа мартаагүй, зун болгон Дадалд очдог.",
    ),
    N(
      "Spot the participles: төрсөн, өссөн, төгссөн, эзэмшсэн, багшилсан, болсон are all -сан forms ending sentences. The text also has converbs: орж, ирж, төгсөөд.",
      "Үйлт нэрүүдийг ажиглаарай: төрсөн, өссөн, төгссөн, эзэмшсэн, багшилсан, болсон нь бүгд өгүүлбэрийн төгсгөлд орсон -сан хэлбэр. Мөн орж, ирж, төгсөөд гэсэн нөхцөлт үйлүүд бий.",
    ),
  ],
  [
    v("малчин", "malchin", "herder"),
    v("хурга", "khurga", "lamb"),
    v("ишиг", "ishig", "kid (young goat)"),
    v("багш", "bagsh", "teacher"),
    v("эзэмших", "ezemshikh", "to master, acquire"),
    v("захирал", "zakhiral", "director"),
    v("мартах", "martakh", "to forget"),
    v("болох", "bolokh", "to become, to be OK"),
  ],
  [
    ex("Дорж Хэнтий аймагт төрсөн.", "Dorj Khentii aimagt törsön.", "Dorj was born in Khentii province."),
    ex("Тэр сургууль төгсөөд багшилсан.", "Ter surguul tögsööd bagshilsan.", "He graduated and taught."),
    ex("Тэр нутгаа хэзээ ч мартаагүй.", "Ter nutgaa khezee ch martaagüi.", "He has never forgotten his homeland."),
  ],
  [
    Q("q1", "Where was Dorj born?", "Дорж хаана төрсөн бэ?", ["Хэнтий", "Архангай", "Хөвсгөл"], 0, "Дорж Хэнтий аймгийн Дадал суманд төрсөн.", "Дорж Хэнтий аймгийн Дадал суманд төрсөн."),
    Q("q2", "What did Dorj become?", "Дорж хэн болсон бэ?", ["a herder", "a school director", "a doctor"], 1),
    Q("q3", "“мартаагүй” is the negative of…", "“Мартаагүй” нь юуны нэхэмжлэх вэ?", ["мартсан", "мартах", "мартдаг"], 0),
  ],
);

const module1 = mod(
  1,
  "life-stories",
  ["Life stories and biography", "Амьдралын түүх, намтар"],
  ["Tell your life with past participles and -аад.", "Өнгөрсөн цагийн үйлт нэр, -аад-аар амьдралаа ярих."],
  [bornRaised, participleSan, schoolCareer, everBeen, lifeDialogue],
);

/* ───────────── Module 2: Travel and the countryside ───────────── */

const futureParticiple = L(
  "participle-kh-attribute",
  "The participle -х as an attribute",
  "-х үйлт нэр тодотгол болох нь",
  "Describe future or intended things: the road to take, the place to visit.",
  "Хийх гэж буй үйлээр тодотгох: явах зам, очих газар.",
  17,
  [
    T(
      "-х for the not-yet-done",
      "-х: хийгээгүй, хийх үйл",
      "The participle -х/-ах/-эх/-ох/-өх describes something that is going to happen, or that is meant for something: явах зам (the road to take), очих газар (a place to go to), авах ном (the book I will buy), идэх юм (something to eat).\n\nThe subject, if there is one, is in the genitive: миний явах зам (the road I will take), бидний очих газар (the place we will go). It is the same logic as -сан, but pointing to the future or to purpose: уншсан ном (read), унших ном (to read).\n\nThis participle also forms the infinitive/noun: Явах нь хэцүү. (Going is hard.)",
      "-х/-ах/-эх/-ох/-өх үйлт нэр нь болох гэж буй, эсвэл зориулалттай зүйлийг тодорхойлно: явах зам, очих газар, авах ном, идэх юм.\n\nЭзэн нь харьяалахын тийн ялгалд орно: миний явах зам, бидний очих газар. -сан-тай адил ч ирээдүй, зорилгыг заана: уншсан ном — унших ном.\n\nМөн нэр үгийн үүрэгтэй: Явах нь хэцүү.",
    ),
    T(
      "-х with case endings",
      "-х ба тийн ялгал",
      "Add case endings to -х to say “for doing”, “about to do”, “instead of doing”: явахад (when going / in going), явахаар (in order to go): Би хөдөө явахаар шийдсэн. (I decided to go to the countryside.) явахыг (accusative): Тэр явахыг хүсэж байна. (He wants to go.) явахаас өмнө (before going).\n\nTo say what you intend, use -х гэж байна: Маргааш явах гэж байна. (I am about to leave tomorrow.)",
      "-х-д тийн ялгалын нөхцөл залгана: явахад, явахаар, явахыг. Би хөдөө явахаар шийдсэн. Тэр явахыг хүсэж байна. явахаас өмнө.\n\nЗорилгыг -х гэж байна гэж хэлнэ: Маргааш явах гэж байна.",
    ),
  ],
  [
    v("зам", "zam", "road, way"),
    v("хөдөө", "khödöö", "countryside"),
    v("газар", "gazar", "place; land"),
    v("шийдэх", "shiidekh", "to decide"),
    v("хүсэх", "khüsekh", "to want, to wish"),
    v("яваад", "yavaad", "having gone"),
    v("зорилго", "zorilgo", "aim, purpose"),
    v("аялал", "ayalal", "trip, journey"),
  ],
  [
    ex("Миний явах зам их урт.", "Minii yavakh zam ikh urt.", "The road I will take is very long."),
    ex("Бидний очих газар Хөвсгөл.", "Bidnii ochikh gazar Khövsgöl.", "The place we are going to is Khövsgöl."),
    ex("Би хөдөө явахаар шийдсэн.", "Bi khödöö yavakhaar shiidsen.", "I decided to go to the countryside."),
    ex("Маргааш аялалд гарах гэж байна.", "Margaash ayalald garakh gej baina.", "I am about to set out on the trip tomorrow."),
  ],
  [
    Q("q1", "“The place we will visit” is…", "“The place we will visit” гэдэг нь…", ["бидний очсон газар", "бидний очих газар", "биднийг очих газар"], 1),
    Q("q2", "“I decided to go” is…", "“I decided to go” гэдэг нь…", ["Би явахаар шийдсэн.", "Би явсан шийдсэн.", "Би явах шийдсэн."], 0),
    Q("q3", "Which marks something going to happen?", "Аль нь хийгдэх гэж буй зүйлийг заадаг вэ?", ["-сан", "-х", "-аагүй"], 1),
  ],
);

const habitualAttr = L(
  "participle-dag-attribute",
  "The habitual participle -даг",
  "-даг: давтагддаг үйл",
  "Describe habits, customs and general facts about places and people.",
  "Дадал, заншил, ерөнхий баримтыг ярих.",
  16,
  [
    T(
      "-даг/-дэг/-дог/-дөг",
      "-даг/-дэг/-дог/-дөг",
      "-даг states what happens regularly or is always true: Малчид өглөө эрт босдог. (Herders get up early in the morning.) Би зун бүр хөдөө явдаг. (I go to the countryside every summer.)\n\nVowel harmony: а,у → -даг (унадаг); э,и,ү → -дэг (хийдэг, үздэг); о → -дог (очдог); ө → -дөг (өгдөг).\n\nAs an attribute it describes a noun: малчдын иддэг хоол (the food herders eat), Монголчуудын уудаг сүүтэй цай (the milk tea Mongolians drink). Negative: -даггүй: Тэр архи уудаггүй. (He does not drink alcohol.)",
      "-даг нь тогтмол давтагддаг, үргэлж үнэн зүйлийг хэлнэ: Малчид өглөө эрт босдог. Би зун бүр хөдөө явдаг.\n\nЭгшгийн зохицол: унадаг, хийдэг, очдог, өгдөг.\n\nТодотгол болж ч чадна: малчдын иддэг хоол. Нэхэмжлэх: -даггүй: Тэр архи уудаггүй.",
    ),
    N(
      "Short stems like ир-, ор- keep the pattern: ирдэг, ордог. Be careful: -даг is not used for a single event in the past.",
      "Богино үндэстэй үйл ч ижил: ирдэг, ордог. Нэг удаагийн өнгөрсөн үйлд -даг хэрэглэхгүй.",
    ),
  ],
  [
    v("ихэвчлэн", "ikhevchlen", "usually, mostly"),
    v("заримдаа", "zarimdaa", "sometimes"),
    v("өдөр бүр", "ödör bür", "every day"),
    v("зун бүр", "zun bür", "every summer"),
    v("нүүх", "nüükh", "to move (house), to migrate"),
    v("уух", "uukh", "to drink"),
    v("босох", "bosokh", "to get up"),
    v("мал", "mal", "livestock"),
  ],
  [
    ex("Малчид өглөө эрт босдог.", "Malchid öglöö ert bosdog.", "Herders get up early in the morning."),
    ex("Бид зун бүр хөдөө явдаг.", "Bid zun bür khödöö yavdag.", "We go to the countryside every summer."),
    ex("Тэр архи уудаггүй.", "Ter arkhi uudaggüi.", "He does not drink alcohol."),
    ex("Малчдын иддэг хоол энгийн.", "Malchdyn iddeg khool engiin.", "The food herders eat is simple."),
  ],
  [
    Q("q1", "The correct habitual form of хийх is…", "“Хийх”-ийн -даг хэлбэр…", ["хийдаг", "хийдэг", "хийдог"], 1),
    Q("q2", "“He does not drink” (habitual) is…", "“Тэр уудаггүй” — аль нь зөв?", ["Тэр уухгүй.", "Тэр уудаггүй.", "Тэр ууснаагүй."], 1),
    Q("q3", "Use -даг for…", "-даг-ийг хэзээ хэрэглэх вэ?", ["a one-time past event", "a habit or general truth", "a future plan"], 1),
  ],
);

const converbJ = L(
  "converbs-j-ch",
  "The converb -ж/-ч: doing two things at once",
  "-ж/-ч нөхцөлт үйл",
  "Join verbs with -ж/-ч and build compound actions.",
  "-ж/-ч-ээр үйлсийг холбож, нийлмэл үйл хийх.",
  18,
  [
    T(
      "Form and basic uses",
      "Хэлбэр ба үндсэн хэрэглээ",
      "-ж is the most flexible converb. It joins a verb to the next: Би цай ууж сууна. (I sit drinking tea.) Тэр инээж ярьсан. (He talked laughing.)\n\nUses:\n1. Manner: инээж ярих (to speak laughing), гүйж очих (to run there).\n2. Sequence: босож хувцаслах (get up and dress).\n3. Compound verbs: авч явах (take along), авч ирэх (bring), өгч байх (be giving), үзэж байх (be looking).\n4. Progressive: -ж байх: Би уншиж байна. (I am reading.)\n\nForm: add -ж to the stem. -ч replaces it after a few common stems: авч (авах), өгч (өгөх). Learn these as forms.",
      "-ж нь хамгийн олон хэрэглээтэй нөхцөлт үйл. Нэг үйлийг дараагийн үйлтэй холбоно: Би цай ууж сууна. Тэр инээж ярьсан.\n\nХэрэглээ:\n1. Арга байдал: инээж ярих, гүйж очих.\n2. Дараалал: босож хувцаслах.\n3. Нийлмэл үйл: авч явах, авч ирэх, өгч байх.\n4. Үргэлжилж буй: -ж байх: Би уншиж байна.\n\n-ч нь авч, өгч гэх мэт цөөн үгэнд: хэлбэрээр нь цээжилнэ.",
    ),
    T(
      "Useful compound verbs",
      "Хэрэгтэй нийлмэл үйл",
      "авч явах (take with you), авч ирэх (bring), явуулж өгөх (send), хэлж өгөх (tell, to someone), үзүүлж өгөх (show, to someone). The second verb өгөх adds “for someone”: Надад хэлж өгөөч. (Please tell me.) The ending -өөч/-аач is the friendly request.",
      "авч явах, авч ирэх, явуулж өгөх, хэлж өгөх, үзүүлж өгөх. Хоёр дахь “өгөх” нь “хэн нэгэнд зориулж” гэсэн утга нэмнэ: Надад хэлж өгөөч. -өөч/-аач нь сайхан хүсэлт.",
    ),
  ],
  [
    v("инээх", "ineekh", "to laugh"),
    v("гүйх", "güikh", "to run"),
    v("авч явах", "avch yavakh", "to take along"),
    v("авч ирэх", "avch irekh", "to bring"),
    v("хэлж өгөх", "khelj ögökh", "to tell (someone)"),
    v("уншиж байх", "unshij baikh", "to be reading"),
    v("суух", "suukh", "to sit"),
    v("хувцаслах", "khuvtslakh", "to get dressed"),
  ],
  [
    ex("Тэр инээж ярьсан.", "Ter ineej yarisan.", "He talked laughing."),
    ex("Би цай ууж сууж байна.", "Bi tsai uuj suuj baina.", "I am sitting drinking tea."),
    ex("Надад замыг хэлж өгөөч.", "Nadad zamyg khelj ögööch.", "Please tell me the way."),
    ex("Найздаа бэлэг авч ирсэн.", "Naizdaa beleg avch irsen.", "I brought a gift for my friend."),
  ],
  [
    Q("q1", "“Please tell me” (friendly) is…", "“Надад хэлж өгөөч” — утга нь?", ["Please tell me", "Don't tell me", "I told you"], 0),
    Q("q2", "“To bring” is…", "“To bring” гэдэг нь…", ["авч ирэх", "авж ирэх", "авах ирэх"], 0),
    Q("q3", "I am reading =", "Би уншиж байна =", ["Би уншсан.", "Би уншиж байна.", "Би уншдаг."], 1),
  ],
);

const converbAad = L(
  "converbs-aad-tal",
  "-аад and -тал: after and until",
  "-аад, -тал: дараа, хүртэл",
  "Say what you do after something and what you do until something happens.",
  "Ямар нэг юмны дараа, болтол хийх үйлийг хэлэх.",
  16,
  [
    T(
      "-аад: after finishing",
      "-аад: дууссаны дараа",
      "-аад/-ээд/-оод/-өөд marks an action completed before the next one: Хоол идээд явья. (Let's eat and then go.) Бэлдээд гарсан. (I got ready and went out.)\n\nIn your Mongolian you can think of it as “having done X, …”. The subject normally is the same in both clauses.",
      "-аад/-ээд/-оод/-өөд нь дараагийн үйлээс өмнө дууссан үйлийг заана: Хоол идээд явья. Бэлдээд гарсан.\n\n“X хийгээд, …” гэж ойлгож болно. Хоёр өгүүлбэрийн эзэн ихэвчлэн ижил.",
    ),
    T(
      "-тал: until, by the time",
      "-тал: хүртэл, болтол",
      "-тал/-тэл/-тол/-төл means “until” or “while still not…”: Би чамайг ирэтэл хүлээнэ. (I will wait until you come.) Өдөр болтол унтсан. (I slept until daytime.)\n\nVowel harmony: ирэтэл, хүлээтэл, очтол, өгтөл. It can also mean “so that”, suggesting a surprising result: Яваад л байтал бороо орсон. (While we kept going, it began to rain.)",
      "-тал/-тэл/-тол/-төл нь “хүртэл, болтол” гэсэн утгатай: Би чамайг ирэтэл хүлээнэ. Өдөр болтол унтсан.\n\nЭгшгийн зохицол: ирэтэл, хүлээтэл, очтол, өгтөл. Мөн гэнэтийн үр дүнг заана: Яваад л байтал бороо орсон.",
    ),
  ],
  [
    v("хүлээх", "khüleekh", "to wait"),
    v("бэлдэх", "beldekh", "to get ready"),
    v("гарах", "garakh", "to go out; to exit"),
    v("унтах", "untakh", "to sleep"),
    v("дуустал", "duustal", "until finished"),
    v("бороо орох", "boroo orokh", "to rain"),
    v("хүртэл", "khürtel", "until, up to"),
    v("эхлэх", "ekhlekh", "to begin"),
  ],
  [
    ex("Хоол идээд явья.", "Khool ideed yavia.", "Let's eat and then go."),
    ex("Би чамайг ирэтэл хүлээнэ.", "Bi chamaig iretel khüleene.", "I will wait until you come."),
    ex("Өдөр болтол унтсан.", "Ödör boltol untsan.", "I slept until midday."),
    ex("Бэлдээд гарсан.", "Beldeed garsan.", "I got ready and went out."),
  ],
  [
    Q("q1", "“Wait until he comes” — which fits?", "“Ирэтэл хүлээх” — зөв нь?", ["ирээд хүлээх", "ирэтэл хүлээх", "ирдэг хүлээх"], 1),
    Q("q2", "-аад means…", "-аад-ын утга…", ["until", "and then (after)", "every time"], 1),
    Q("q3", "Harmony: “went” + -тал gives…", "“Очих” + -тал =", ["очтал", "очтол", "очтэл"], 1),
  ],
);

const herderVisit = L(
  "visiting-a-herder",
  "Dialogue: staying in a herder's ger",
  "Харилцан яриа: малчин айлд зочлох",
  "A guest talks with a herder family.",
  "Зочин малчин айлтай ярилцаж буй яриа.",
  18,
  [
    T(
      "Хөдөө айлд",
      "Хөдөө айлд",
      "Жуулчин: Сайн байна уу! Бид замдаа төөрчихлөө. Танайд хонож болох уу?\nМалчин: Мэндээ, мэнд! Орж ирээрэй. Хаанаас ирсэн бэ?\nЖуулчин: Улаанбаатараас ирсэн. Бид Хөвсгөл явах гэж байгаа.\nМалчин: Тийм ээ, наашаа ирдэг зам муу байдаг. Цай уугаад амар. Манай эхнэр айраг, ааруул авчирна.\nЖуулчин: Баярлалаа. Та нар зун энд амьдардаг уу?\nМалчин: Тийм, зун энд, өвөл өвөлжөөндөө байдаг. Маргааш өглөө эрт босоод үнээ саана.\nЖуулчин: Бид ч гэсэн эрт босоод хамт хийж үзье.\n\nEnglish gist: A tourist, lost on the way, asks to stay overnight. The herder welcomes them, offers tea and airag, explains that they live here in summer and at the winter camp in winter, and invites the guest to join the morning milking.",
      "Жуулчин: Сайн байна уу! Бид замдаа төөрчихлөө. Танайд хонож болох уу?\nМалчин: Мэндээ, мэнд! Орж ирээрэй. Хаанаас ирсэн бэ?\nЖуулчин: Улаанбаатараас ирсэн. Бид Хөвсгөл явах гэж байгаа.\nМалчин: Тийм ээ, наашаа ирдэг зам муу байдаг. Цай уугаад амар. Манай эхнэр айраг, ааруул авчирна.\nЖуулчин: Баярлалаа. Та нар зун энд амьдардаг уу?\nМалчин: Тийм, зун энд, өвөл өвөлжөөндөө байдаг. Маргааш өглөө эрт босоод үнээ саана.\nЖуулчин: Бид ч гэсэн эрт босоод хамт хийж үзье.",
    ),
    N(
      "Notice -ж/-аад chains (цай уугаад амар), the habitual -даг (ирдэг зам, амьдардаг), the -х plan (явах гэж байгаа), and polite invitations with -аарай/-ээрэй.",
      "-аад (цай уугаад амар), -даг (ирдэг зам, амьдардаг), -х (явах гэж байгаа) болон -аарай/-ээрэй уриалгыг анзаараарай.",
    ),
  ],
  [
    v("жуулчин", "juulchin", "tourist"),
    v("төөрөх", "töörökh", "to get lost"),
    v("хонох", "khonokh", "to stay overnight"),
    v("айраг", "airag", "fermented mare's milk"),
    v("ааруул", "aaruul", "dried curd"),
    v("өвөлжөө", "övöljöö", "winter camp"),
    v("амрах", "amrakh", "to rest"),
    v("дагах", "dagakh", "to follow, to accompany"),
  ],
  [
    ex("Танайд хонож болох уу?", "Tanaid khonoj bolokh uu?", "May we stay the night at your place?"),
    ex("Цай уугаад амар.", "Tsai uugaad amar.", "Have some tea and rest."),
    ex("Зун энд, өвөл өвөлжөөндөө байдаг.", "Zun end, övöl övöljöödöö baidag.", "In summer here, in winter at the winter camp."),
  ],
  [
    Q("q1", "Where do the herders live in winter?", "Малчид өвөл хаана байдаг вэ?", ["in the city", "at the winter camp", "by the lake"], 1),
    Q("q2", "“хонож болох уу?” asks…", "“Хонож болох уу?” гэж юу асууж байна вэ?", ["May we stay overnight?", "May we eat?", "May we leave?"], 0),
    Q("q3", "“Цай уугаад амар” uses…", "“Цай уугаад амар” — юу хэрэглэсэн бэ?", ["-аад converb", "-даг participle", "-тал converb"], 0),
  ],
);

const module2 = mod(
  2,
  "travel-and-countryside",
  ["Travel and the countryside", "Аялал, хөдөө орон нутаг"],
  ["Participles -х and -даг, converbs -ж, -аад, -тал.", "-х, -даг үйлт нэр; -ж, -аад, -тал нөхцөлт үйл."],
  [futureParticiple, habitualAttr, converbJ, converbAad, herderVisit],
);

/* ───────────── Module 3: Work and offices ───────────── */

const officeWords = L(
  "office-and-workplace",
  "The office and the workplace",
  "Оффис, ажлын байр",
  "Name workplaces, roles and everyday office tasks.",
  "Ажлын байр, албан тушаал, оффисын ажлыг нэрлэх.",
  15,
  [
    T(
      "Who does what",
      "Хэн юу хийдэг вэ",
      "Ask about work with: Та хаана ажилладаг вэ? (Where do you work?) Та юу хийдэг вэ? (What do you do?) Та ямар мэргэжилтэй вэ? (What is your profession?)\n\nAnswer with the place in the dative-locative: Би банканд ажилладаг. (I work at a bank.) Би компанид менежер хийдэг. (I work as a manager in a company.) For the role use … хийх (to work as): багш хийх, жолооч хийх.\n\nRoles: захирал (director), менежер (manager), нягтлан бодогч (accountant), нарийн бичгийн дарга (secretary), ажилтан (employee), инженер (engineer).",
      "Ажлын талаар асуух: Та хаана ажилладаг вэ? Та юу хийдэг вэ? Та ямар мэргэжилтэй вэ?\n\nХариулахдаа газрыг -д/-т-ээр: Би банканд ажилладаг. Би компанид менежер хийдэг. Албан тушаалыг “… хийх”-ээр: багш хийх, жолооч хийх.\n\nАлбан тушаал: захирал, менежер, нягтлан бодогч, нарийн бичгийн дарга, ажилтан, инженер.",
    ),
    T(
      "Office tasks",
      "Оффисын ажил",
      "хурал хийх (to hold a meeting), тайлан бичих (to write a report), имэйл илгээх (to send an email), төлөвлөгөө гаргах (to make a plan), гэрээ байгуулах (to conclude a contract), цалин авах (to get a salary), амралт авах (to take leave). Many verbs are verb + noun pairs: ажил хийх, ажил хүлээн авах, ажил хүлээлгэн өгөх (to hand over work).",
      "хурал хийх, тайлан бичих, имэйл илгээх, төлөвлөгөө гаргах, гэрээ байгуулах, цалин авах, амралт авах. Ихэнх нь нэр + үйл хос: ажил хийх, ажил хүлээн авах, ажил хүлээлгэн өгөх.",
    ),
  ],
  [
    v("ажилтан", "ajiltan", "employee"),
    v("захирал", "zakhiral", "director"),
    v("нягтлан бодогч", "nyagtlan bodogch", "accountant"),
    v("хурал", "khural", "meeting"),
    v("тайлан", "tailan", "report"),
    v("гэрээ", "geree", "contract"),
    v("цалин", "tsalin", "salary"),
    v("амралт", "amralt", "leave, holiday"),
    v("төлөвлөгөө", "tölövlögöö", "plan"),
  ],
  [
    ex("Би банканд ажилладаг.", "Bi bankand ajilladag.", "I work at a bank."),
    ex("Тэр компанид менежер хийдэг.", "Ter kompanid menejer khiideg.", "She works as a manager in a company."),
    ex("Маргааш өглөө хурал хийнэ.", "Margaash öglöö khural khiine.", "We will hold a meeting tomorrow morning."),
    ex("Би долоо хоног бүр тайлан бичдэг.", "Bi doloo khonog bür tailan bichdeg.", "I write a report every week."),
  ],
  [
    Q("q1", "“I work at a bank” is…", "“I work at a bank” гэдэг нь…", ["Би банкаас ажилладаг.", "Би банканд ажилладаг.", "Би банктай ажилладаг."], 1),
    Q("q2", "“To hold a meeting” is…", "“To hold a meeting” гэдэг нь…", ["хурал хийх", "хурал идэх", "хурал өгөх"], 0),
    Q("q3", "Who keeps the books?", "Тооцоо нягтлах хүн хэн бэ?", ["захирал", "нягтлан бодогч", "жолооч"], 1),
  ],
);

const agentNouns = L(
  "word-formation-chin-gch",
  "Word formation: -лах, -чин, -гч",
  "Үг бүтээх: -лах, -чин, -гч",
  "Build verbs and professions from nouns and verbs.",
  "Нэр, үйлээс үйл үг, мэргэжлийн нэр бүтээх.",
  18,
  [
    T(
      "-чин: the person of a trade",
      "-чин: мэргэжлийн хүн",
      "Add -чин (-ч after some stems) to a noun to name the person who deals with it: мал → малчин (herder), ажил → ажилчин (worker), уурхай → уурхайчин (miner), жүжиг → жүжигчин (actor), хөгжим → хөгжимчин (musician), загас → загасчин (fisherman). The ending -чин stays the same under vowel harmony, but note: аялал → аялагч (traveller) uses -гч.",
      "Нэр үгэнд -чин залгаж, тэр зүйлтэй ажилладаг хүнийг нэрлэнэ: мал → малчин, ажил → ажилчин, уурхай → уурхайчин, жүжиг → жүжигчин, хөгжим → хөгжимчин, загас → загасчин. -чин нь эгшгийн зохицлоор өөрчлөгдөхгүй.",
    ),
    T(
      "-гч: the doer of a verb",
      "-гч: үйлийг хийгч",
      "Add -гч (with a linking vowel by harmony) to a verb stem: унших → уншигч (reader), сонсох → сонсогч (listener), худалдах → худалдагч (seller), хөтлөх → хөтлөгч (host, presenter), зохиох → зохиогч (author), үзэх → үзэгч (spectator), сурах → сурагч (pupil). The linking vowel follows harmony: -агч/-эгч/-огч/-өгч.",
      "Үйлийн үндэсд -гч залгана (холбох эгшигтэй): унших → уншигч, сонсох → сонсогч, худалдах → худалдагч, хөтлөх → хөтлөгч, зохиох → зохиогч, үзэх → үзэгч, сурах → сурагч. Холбох эгшиг нь зохицлоор: -агч/-эгч/-огч/-өгч.",
    ),
    T(
      "-лах: noun to verb",
      "-лах: нэр үгээс үйл үг",
      "-лах/-лэх/-лох/-лөх turns nouns into verbs meaning “to do/use X”: тайлбар → тайлбарлах (to explain), цэвэр → цэвэрлэх (to clean), бэлэг → бэлэглэх (to give as a gift), төлөвлөгөө → төлөвлөх (to plan), утас → утасдах (to phone: note -дах). Harmony: хэрэг → хэрэглэх (to use), ажил → ажиллах (to work, with a doubled л).",
      "-лах/-лэх/-лох/-лөх нь нэр үгийг үйл үг болгоно: тайлбар → тайлбарлах, цэвэр → цэвэрлэх, бэлэг → бэлэглэх, хэрэг → хэрэглэх, ажил → ажиллах. Утас → утасдах гэх мэт -дах хэлбэр ч бий.",
    ),
  ],
  [
    v("малчин", "malchin", "herder"),
    v("жүжигчин", "jüjigchin", "actor"),
    v("уншигч", "unshigch", "reader"),
    v("сонсогч", "sonsogch", "listener"),
    v("худалдагч", "khudaldagch", "seller, shop assistant"),
    v("хөтлөгч", "khötlögch", "host, presenter"),
    v("тайлбарлах", "tailbarlakh", "to explain"),
    v("цэвэрлэх", "tsevrlekh", "to clean"),
    v("хэрэглэх", "kherglekh", "to use"),
  ],
  [
    ex("Тэр хөгжимчин болсон.", "Ter khögjimchin bolson.", "He became a musician."),
    ex("Худалдагч надад тайлбарлаж өгсөн.", "Khudaldagch nadad tailbarlaj ögsön.", "The shop assistant explained it to me."),
    ex("Би өрөөгөө цэвэрлэсэн.", "Bi öröögöö tsevrlesen.", "I cleaned my room."),
    ex("Нэвтрүүлгийн хөтлөгч маш сайн.", "Nevtrüülgiin khötlögch mash sain.", "The presenter of the programme is very good."),
  ],
  [
    Q("q1", "A person who herds livestock is…", "Мал маллагч хүн…", ["малгч", "малчин", "малах"], 1),
    Q("q2", "The agent noun from сонсох is…", "Сонсох-оос бүтсэн нэр…", ["сонсогч", "сонсчин", "сонсож"], 0),
    Q("q3", "“To explain” is formed with…", "“To explain” үйл нь…", ["тайлбар + лах", "тайлбар + гч", "тайлбар + чин"], 0),
  ],
);

const meetingVal = L(
  "conditions-with-val",
  "If and when: -вал",
  "Нөхцөл: -вал, -бал",
  "Express conditions and polite proposals at work.",
  "Ажил дээрх нөхцөл, санал.",
  17,
  [
    T(
      "-вал/-вэл/-вол/-вөл",
      "-вал/-вэл/-вол/-вөл",
      "Conditional -вал: if/when X, then Y. Хэрвээ та ирвэл би баярлана. (If you come I will be glad.) Цаг тохирвол уулзъя. (If the time suits, let's meet.) Vowel harmony: а,у → -вал (авбал, байвал); э,и,ү → -вэл (ирвэл, хийвэл); о → -вол (очвол); ө → -вөл (өгвөл). After stems ending in в the form is -бал (авбал).\n\nThe word хэрвээ (if) is optional. The result clause often has the future -на: Цаг гарвал очно. (I will go if I find time.)",
      "Нөхцөл -вал: хэрэв X бол Y. Хэрвээ та ирвэл би баярлана. Цаг тохирвол уулзъя.\n\nЭгшгийн зохицол: ирвэл, хийвэл, очвол, өгвөл, авбал, байвал.\n\n“Хэрвээ” үгийг орхиж болно. Хариу өгүүлбэр ихэвчлэн ирээдүй цагт: Цаг гарвал очно.",
    ),
    T(
      "Polite proposals",
      "Эелдэг санал",
      "In meetings use -вал + бол/болно to propose: Танд тохиромжтой бол маргааш уулзъя. (If it suits you, let's meet tomorrow.) Хэрэв хүсвэл би тусалъя. (If you wish, I will help.) Negative condition: -хгүй бол: Хэрэв ирэхгүй бол надад мэдэгдээрэй. (If you can't come, let me know.)",
      "Хуралд санал өгөхдөө: Танд тохиромжтой бол маргааш уулзъя. Хэрэв хүсвэл би тусалъя. Сөрөг нөхцөл: -хгүй бол: Хэрэв ирэхгүй бол надад мэдэгдээрэй.",
    ),
  ],
  [
    v("хэрвээ", "khervee", "if"),
    v("тохирох", "tokhirokh", "to suit, to agree"),
    v("тохиромжтой", "tokhiromjtoi", "suitable"),
    v("уулзах", "uulzakh", "to meet"),
    v("тусалах", "tusalakh", "to help"),
    v("мэдэгдэх", "medegdekh", "to be informed; to let know"),
    v("цаг гарах", "tsag garakh", "to find time"),
    v("санал", "sanal", "proposal, opinion"),
  ],
  [
    ex("Хэрвээ та ирвэл би баярлана.", "Khervee ta irvel bi bayarlana.", "If you come I will be glad."),
    ex("Танд тохиромжтой бол маргааш уулзъя.", "Tand tokhiromjtoi bol margaash uulzya.", "If it suits you, let's meet tomorrow."),
    ex("Ирэхгүй бол надад мэдэгдээрэй.", "Irekhgüi bol nadad medegdeerei.", "If you can't come, let me know."),
  ],
  [
    Q("q1", "“If you come” is…", "“If you come” гэдэг нь…", ["ирвэл", "ирсэн", "ирдэг"], 0),
    Q("q2", "Which means “if you do not come”?", "“Ирэхгүй бол” аль утгатай вэ?", ["if you come", "if you do not come", "when you came"], 1),
    Q("q3", "The conditional of хийх is…", "Хийх-ийн нөхцөл хэлбэр…", ["хийвал", "хийвэл", "хийвол"], 1),
  ],
);

const formalEmails = L(
  "formal-letters-and-emails",
  "Formal letters and emails",
  "Албан захидал, имэйл",
  "Write openings, requests and closings with a formal register.",
  "Албан ёсны мэндчилгээ, хүсэлт, төгсгөл бичих.",
  16,
  [
    T(
      "Openings and closings",
      "Мэндчилгээ ба төгсгөл",
      "Open an email with a title and the person's name: Эрхэм ноён Болд, / Хүндэт багш аа, / Сайн байна уу, Сараа гуай. The title гуай (polite, after a first name) is very common in offices: Болд гуай, Сараа гуай. Close with: Хүндэтгэсэн, + your name (Respectfully) or Баярлалаа.\n\nRequests use the polite -ж өгнө үү/-нө үү: Энэ файлыг илгээж өгнө үү? (Could you please send this file?) Хариу өгөхийг хүсье. (We ask for a reply.)",
      "Имэйлийг цол, нэрээр эхэлнэ: Эрхэм ноён Болд, / Хүндэт багш аа, / Сайн байна уу, Сараа гуай. “Гуай” нь нэрийн дараа орох эелдэг үг: Болд гуай, Сараа гуай. Төгсгөлд: Хүндэтгэсэн, + нэр, эсвэл Баярлалаа.\n\nХүсэлтийг -ж өгнө үү хэлбэрээр: Энэ файлыг илгээж өгнө үү? Хариу өгөхийг хүсье.",
    ),
    T(
      "Useful frames",
      "Хэрэглэх хэлбэр",
      "Таны илгээсэн захидлыг хүлээн авлаа. (We received the letter you sent: note the participle.) Хавсаргасан файлыг үзнэ үү. (Please see the attached file.) Цаашид хамтран ажиллахад бэлэн байна. (We are ready for further cooperation.) Тантай уулзахыг хүсч байна. (We would like to meet you.)",
      "Таны илгээсэн захидлыг хүлээн авлаа. Хавсаргасан файлыг үзнэ үү. Цаашид хамтран ажиллахад бэлэн байна. Тантай уулзахыг хүсч байна.",
    ),
  ],
  [
    v("эрхэм", "erkhem", "dear, honourable"),
    v("хүндэт", "khündet", "respected"),
    v("хүндэтгэсэн", "khündetgesen", "respectfully"),
    v("гуай", "guai", "polite title after a name"),
    v("хавсаргах", "khavsargakh", "to attach"),
    v("хариу", "khariu", "reply"),
    v("илгээх", "ilgeekh", "to send"),
    v("хамтран ажиллах", "khamtran ajillakh", "to cooperate"),
  ],
  [
    ex("Сараа гуай, сайн байна уу?", "Saraa guai, sain baina uu?", "Hello, Mrs/Mr Saraa."),
    ex("Энэ файлыг илгээж өгнө үү?", "Ene failyg ilgeej ögnö üü?", "Could you please send this file?"),
    ex("Хавсаргасан файлыг үзнэ үү.", "Khavsargasan failyg üzne üü.", "Please see the attached file."),
    ex("Хүндэтгэсэн, Болд.", "Khündetgesen, Bold.", "Respectfully, Bold."),
  ],
  [
    Q("q1", "A polite title after a first name is…", "Нэрийн дараа орох эелдэг үг…", ["гуай", "нөхөр", "хүн"], 0),
    Q("q2", "“Please send” (polite) is…", "“Please send” эелдгээр…", ["илгээ", "илгээж өгнө үү", "илгээсэн"], 1),
    Q("q3", "A formal closing is…", "Албан төгсгөл…", ["Баяртай!", "Хүндэтгэсэн,", "За тэгээд"], 1),
  ],
);

const interviewDialogue = L(
  "job-interview-dialogue",
  "Dialogue: a job interview",
  "Харилцан яриа: ажлын ярилцлага",
  "Read a short interview with questions and answers.",
  "Асуулт хариулттай богино ярилцлага унших.",
  18,
  [
    T(
      "Ярилцлага",
      "Ярилцлага",
      "Захирал: Сайн байна уу? Суугаарай. Та өөрийгөө танилцуулна уу?\nНомин: Сайн байна уу. Миний нэр Номин. Би Монгол улсын их сургуулийг нягтлан бодохын чиглэлээр төгссөн. Гурван жил банканд ажилласан.\nЗахирал: Яагаад ажлаа сольж байгаа юм бэ?\nНомин: Би шинэ зүйл сурч, хөгжихийг хүсч байна. Таны компани хурдан өсөж байгааг би мэднэ.\nЗахирал: Англи хэл мэдэх үү?\nНомин: Тийм, ажлын түвшинд ярьж, бичиж чадна.\nЗахирал: Сайн байна. Хэрвээ та тэнцвэл дараагийн даваа гарагаас эхлэн ажиллаж болно.\nНомин: Баярлалаа, маш их баяртай байна.\n\nEnglish gist: The director asks Nomin to introduce herself. She graduated in accounting and worked three years in a bank. She wants to grow; she speaks and writes English at work level. If she passes, she can start from next Monday.",
      "Захирал: Сайн байна уу? Суугаарай. Та өөрийгөө танилцуулна уу?\nНомин: Сайн байна уу. Миний нэр Номин. Би Монгол улсын их сургуулийг нягтлан бодохын чиглэлээр төгссөн. Гурван жил банканд ажилласан.\nЗахирал: Яагаад ажлаа сольж байгаа юм бэ?\nНомин: Би шинэ зүйл сурч, хөгжихийг хүсч байна. Таны компани хурдан өсөж байгааг би мэднэ.\nЗахирал: Англи хэл мэдэх үү?\nНомин: Тийм, ажлын түвшинд ярьж, бичиж чадна.\nЗахирал: Сайн байна. Хэрвээ та тэнцвэл дараагийн даваа гарагаас эхлэн ажиллаж болно.\nНомин: Баярлалаа, маш их баяртай байна.",
    ),
    N(
      "Find the structures: -сан (төгссөн), -аа participle (өсөж байгааг), -ж chains (сурч, хөгжих), -вал (тэнцвэл), polite -на уу.",
      "Бүтцүүдийг ол: -сан (төгссөн), -ж байгаа (өсөж байгааг), -ж (сурч), -вал (тэнцвэл), эелдэг -на уу.",
    ),
  ],
  [
    v("ярилцлага", "yaritslaga", "interview, conversation"),
    v("танилцуулах", "tanilt-suulakh", "to introduce"),
    v("чиглэл", "chiglel", "field, direction"),
    v("солих", "solikh", "to change, to replace"),
    v("хөгжих", "khögjikh", "to develop"),
    v("түвшин", "tüvshin", "level"),
    v("тэнцэх", "tentsekh", "to pass (a test)"),
    v("чадах", "chadakh", "to be able"),
  ],
  [
    ex("Та өөрийгөө танилцуулна уу?", "Ta öörijgöö tanilt suulna uu?", "Could you introduce yourself?"),
    ex("Гурван жил банканд ажилласан.", "Gurvan jil bankand ajillasan.", "I worked three years at a bank."),
    ex("Хэрвээ тэнцвэл даваа гарагаас ажиллана.", "Khervee tentsvel davaa garaas ajillana.", "If you pass, you start working from Monday."),
  ],
  [
    Q("q1", "How long did Nomin work at a bank?", "Номин банканд хэдэн жил ажилласан бэ?", ["one year", "three years", "ten years"], 1),
    Q("q2", "What did she study?", "Тэр юу сурсан бэ?", ["accounting", "medicine", "law"], 0),
    Q("q3", "“тэнцвэл” means…", "“Тэнцвэл” гэдэг нь…", ["if you pass", "you passed", "you never pass"], 0),
  ],
);

const module3 = mod(
  3,
  "work-and-offices",
  ["Work and offices", "Ажил, оффис"],
  ["Workplace language, word formation, conditions and formal writing.", "Ажлын орчны хэл, үг бүтээх, нөхцөл, албан бичиг."],
  [officeWords, agentNouns, meetingVal, formalEmails, interviewDialogue],
);

/* ───────────── Module 4: Health and traditional medicine ───────────── */

const bodyIllness = L(
  "body-and-illness",
  "The body and common illnesses",
  "Бие, түгээмэл өвчин",
  "Name body parts and say what hurts.",
  "Биеийн хэсгийг нэрлэж, юу өвдөж байгааг хэлэх.",
  15,
  [
    T(
      "What hurts?",
      "Юу өвдөж байна вэ?",
      "Say that something hurts with the verb өвдөх and the body part as subject: Толгой өвдөж байна. (I have a headache.) Гэдэс өвдөж байна. (My stomach hurts.) Хоолой өвдөж байна. (I have a sore throat.) The person is in the dative if needed: Надад толгой өвдөж байна.\n\nCommon illnesses: ханиад (cold), ханиалга (cough), халуурах (to have a fever), бөөлжих (to vomit), хордох (to be poisoned). Say Би ханиад хүрсэн. (I have caught a cold.)\n\nTo ask: Таны бие сайн уу? (Are you well? polite) Юу болоо вэ? (What happened?)",
      "Өвдөхийг “өвдөх” үйлээр хэлнэ, биеийн хэсэг нь эзэн болно: Толгой өвдөж байна. Гэдэс өвдөж байна. Хоолой өвдөж байна. Хүнийг заавал: Надад толгой өвдөж байна.\n\nӨвчин: ханиад, ханиалга, халуурах, бөөлжих, хордох. Би ханиад хүрсэн.\n\nАсуух: Таны бие сайн уу? Юу болоо вэ?",
    ),
    T(
      "Body parts",
      "Биеийн хэсэг",
      "толгой (head), нүд (eye), чих (ear), хамар (nose), ам (mouth), хоолой (throat), хүзүү (neck), мөр (shoulder), нуруу (back), гар (hand), хөл (leg, foot), зүрх (heart), гэдэс (stomach, belly). Note: гар and хөл are both used for arm/hand and leg/foot.",
      "толгой, нүд, чих, хамар, ам, хоолой, хүзүү, мөр, нуруу, гар, хөл, зүрх, гэдэс. Гар нь гар, шуу хоёрыг; хөл нь хөл, шилбийг хамруулна.",
    ),
  ],
  [
    v("толгой", "tolgoi", "head"),
    v("гэдэс", "gedes", "stomach, belly"),
    v("хоолой", "khooloi", "throat"),
    v("нуруу", "nuruu", "back"),
    v("зүрх", "zürkh", "heart"),
    v("ханиад", "khaniad", "cold"),
    v("халуурах", "khaluurakh", "to have a fever"),
    v("өвдөх", "övdökh", "to hurt, to be ill"),
  ],
  [
    ex("Толгой өвдөж байна.", "Tolgoi övdöj baina.", "I have a headache."),
    ex("Надад гэдэс өвдөж байна.", "Nadad gedes övdöj baina.", "My stomach hurts."),
    ex("Би ханиад хүрсэн.", "Bi khaniad khürsen.", "I have caught a cold."),
    ex("Таны бие сайн уу?", "Tanii bie sain uu?", "Are you well?"),
  ],
  [
    Q("q1", "“I have a sore throat” is…", "“I have a sore throat” гэдэг нь…", ["Хоолой өвдөж байна.", "Хөл өвдөж байна.", "Нуруу өвдөж байна."], 0),
    Q("q2", "The word for “fever” as a verb is…", "Халуун өгөх үйл…", ["халуурах", "ханиах", "өвдөх"], 0),
    Q("q3", "Polite “Are you well?”", "Эелдэг “Are you well?”", ["Чи сайн уу?", "Таны бие сайн уу?", "Чамд өвдөж байна уу?"], 1),
  ],
);

const passiveGd = L(
  "passive-gd",
  "The passive: -гд/-д",
  "Үйлийн хүндүүлэх хэлбэр: -гд/-д",
  "Say what was done without saying who did it.",
  "Хэн хийснийг дурдахгүйгээр үйл хийгдсэнийг хэлэх.",
  18,
  [
    T(
      "Forming the passive",
      "Үйлийн төлөв",
      "The passive suffix is -гд (after a consonant stem, with a linking vowel) or -д after some stems: бичих → бичигдэх (to be written), хийх → хийгдэх (to be done), нээх → нээгдэх (to be opened), хаах → хаагдах (to be closed), олох → олдох (to be found), харах → харагдах (to be seen, to look). The linking vowel follows harmony: -агд/-эгд/-огд/-өгд: харагдах, мэдэгдэх, сонсогдох, төрөх…\n\nThe agent, if mentioned, takes -аас/-ээс: Энэ ном Болдоос бичигдсэн. (This book was written by Bold; more natural: Энэ номыг Болд бичсэн.)",
      "Үйлийн төлөвийн -гд нөхцөл нь эгшгийн зохицлоор холбох эгшигтэй: бичих → бичигдэх, хийх → хийгдэх, нээх → нээгдэх, хаах → хаагдах, олох → олдох, харах → харагдах. Мөн: мэдэгдэх, сонсогдох.\n\nХэн хийснийг заавал хэлбэл -аас/-ээс: Энэ ном Болдоос бичигдсэн (гэхдээ: Энэ номыг Болд бичсэн гэх нь илүү байгалийн).",
    ),
    T(
      "Passive in daily speech",
      "Өдөр тутмын яриан дахь хэрэглээ",
      "The passive often describes states and results: Хаалга хаагдсан байна. (The door is closed.) Утас олдохгүй байна. (The phone can't be found.) Хол нь харагдаж байна. (It is visible in the distance.) Дуу сонсогдож байна. (A sound can be heard.) These fit well with medical language: Эм хэрэглэгдэж байна. (The medicine is in use.)",
      "Үйлийн төлөв нь байдал, үр дүнг ихэвчлэн хэлнэ: Хаалга хаагдсан байна. Утас олдохгүй байна. Хол нь харагдаж байна. Дуу сонсогдож байна.",
    ),
  ],
  [
    v("нээх", "neekh", "to open"),
    v("нээгдэх", "neegdekh", "to be opened"),
    v("хаагдах", "khaagdakh", "to be closed"),
    v("олдох", "oldokh", "to be found"),
    v("харагдах", "kharagdakh", "to be seen, to look"),
    v("сонсогдох", "sonsogdokh", "to be heard"),
    v("мэдэгдэх", "medegdekh", "to become known"),
    v("хийгдэх", "khiigdekh", "to be done"),
  ],
  [
    ex("Хаалга хаагдсан байна.", "Khaalga khaagdsan baina.", "The door is closed."),
    ex("Утас олдохгүй байна.", "Utas oldokhgüi baina.", "The phone cannot be found."),
    ex("Алсад уул харагдаж байна.", "Alsad uul kharagdaj baina.", "A mountain can be seen in the distance."),
    ex("Өрөөнөөс дуу сонсогдож байна.", "Öröönöös duu sonsogdoj baina.", "A song can be heard from the room."),
  ],
  [
    Q("q1", "The passive of харах is…", "Харах-ийн үйлийн төлөв…", ["харагдах", "харуулах", "харцах"], 0),
    Q("q2", "“The door is closed” is…", "“The door is closed” гэдэг нь…", ["Хаалга хаагдсан байна.", "Хаалга хаасан байна.", "Хаалга хаадаг."], 0),
    Q("q3", "-гд makes the verb…", "-гд нөхцөл үйлийг…", ["causative", "passive", "future"], 1),
  ],
);

const causativeUul = L(
  "causative-uul",
  "The causative: -уул/-үүл",
  "Үйлийн хүргэх хэлбэр: -уул/-үүл",
  "Say that someone makes or lets another do something, or has something done.",
  "Хэн нэгэнд юм хийлгэх, хийлгүүлэхийг хэлэх.",
  19,
  [
    T(
      "Causative suffixes",
      "Хүргэх төлөвийн нөхцөл",
      "The causative expresses “make/let/have someone do”. There are several suffixes: -уул/-үүл (after most consonant stems): унших → уншуулах (to have read), үзэх → үзүүлэх (to show, to let see), бичих → бичүүлэх (to have written), мэдэх → мэдүүлэх (to inform); -га/-гэ/-го/-гө after some stems: сурах → сургах (to teach), унах → унуулах; -лга/-лгэ/-лго/-лгө after vowel stems: хийх → хийлгэх (to have done), угаах → угаалгах (to have washed).\n\nThe person who receives the result takes the dative: Эмчид үзүүлсэн. (I showed it to the doctor, that is, I saw a doctor.) Бичгээр бичүүлсэн. (I had it written down.)",
      "Хүргэх төлөв нь “хэн нэгэнд хийлгэх, болгох” гэсэн утгатай. Хэд хэдэн нөхцөлтэй: -уул/-үүл: унших → уншуулах, үзэх → үзүүлэх, бичих → бичүүлэх, мэдэх → мэдүүлэх; -га/-гэ/-го/-гө: сурах → сургах; -лга/-лгэ/-лго/-лгө: хийх → хийлгэх, угаах → угаалгах.\n\nЭмчид үзүүлэх нь “эмчид үзлэгт орох” гэсэн утга: Эмчид үзүүлсэн.",
    ),
    T(
      "At the doctor",
      "Эмчид үзүүлэх",
      "эмчид үзүүлэх (to see a doctor), шинжилгээ өгөх (to give a test), тариа хийлгэх (to have an injection), эм уух (to take medicine), үзлэг хийлгэх (to have a check-up). Эмч надад эм бичиж өгсөн. (The doctor wrote me a prescription.) Doctors say: Энэ эмийг өдөрт гурван удаа уугаарай. (Take this medicine three times a day.)",
      "эмчид үзүүлэх, шинжилгээ өгөх, тариа хийлгэх, эм уух, үзлэг хийлгэх. Эмч надад эм бичиж өгсөн. Эмч: Энэ эмийг өдөрт гурван удаа уугаарай.",
    ),
  ],
  [
    v("эмч", "emch", "doctor"),
    v("эм", "em", "medicine"),
    v("тариа", "taria", "injection"),
    v("шинжилгээ", "shinjilgee", "test, analysis"),
    v("үзлэг", "üzleg", "check-up"),
    v("эмчид үзүүлэх", "emchid üzüülekh", "to see a doctor"),
    v("сургах", "surgakh", "to teach, to train"),
    v("хийлгэх", "khiilgekh", "to have (something) done"),
  ],
  [
    ex("Би эмчид үзүүлсэн.", "Bi emchid üzüülsen.", "I saw a doctor."),
    ex("Эмч надад тариа хийсэн.", "Emch nadad taria khiisen.", "The doctor gave me an injection."),
    ex("Энэ эмийг өдөрт гурван удаа уугаарай.", "Ene emiig ödört gurvan udaa uugaarai.", "Take this medicine three times a day."),
    ex("Би цамцаа угаалгасан.", "Bi tsamtsaa ugaalgasan.", "I had my shirt washed."),
  ],
  [
    Q("q1", "“To show to the doctor” (to see a doctor) is…", "“Эмчид ___” — аль нь зөв?", ["үзүүлэх", "үзэх", "үзэгдэх"], 0),
    Q("q2", "The causative of хийх is…", "Хийх-ийн хүргэх хэлбэр…", ["хийлгэх", "хийгдэх", "хийдэг"], 0),
    Q("q3", "“Take this medicine twice a day.” uses…", "“Эмийг өдөрт хоёр удаа ___” нөхөх нь…", ["уугаарай", "ууна", "уусан"], 0),
  ],
);

const traditionalMed = L(
  "traditional-medicine",
  "Traditional medicine and -хлаар",
  "Уламжлалт анагаах ухаан",
  "Talk about traditional healing and say “every time that…”.",
  "Уламжлалт анагаах ухааныг ярьж, “болгонд” гэсэн утгатай -хлаар хэрэглэх.",
  17,
  [
    T(
      "Whenever: -хлаар",
      "-хлаар: болгонд",
      "-хлаар/-хлээр/-хлоор/-хлөөр means “whenever, every time that”: Намайг толгой өвдөхлөөр би цай ууна. (Whenever my head hurts I drink tea.) Хөдөө очихлоор би айраг уудаг. (Every time I go to the countryside I drink airag.) It also means “as soon as” with the right context.\n\nHarmony: өвдөхлөөр, очихлоор, унахлаар, үзэхлээр.",
      "-хлаар/-хлээр/-хлоор/-хлөөр нь “болгонд, бүрд” гэсэн утгатай: Толгой өвдөхлөөр би цай уудаг. Хөдөө очихлоор айраг уудаг.\n\nЭгшгийн зохицол: өвдөхлөөр, очихлоор, унахлаар, үзэхлээр.",
    ),
    T(
      "Traditional medicine",
      "Уламжлалт анагаах",
      "Mongolian traditional medicine (монгол анагаах ухаан) uses herbs (ургамал), steam, massage and diet. A traditional doctor is a монгол эмч, an astrologer or lama doctor a лам эмч. Typical treatments: уламжлалт эм (herbal medicine), чулуун эмчилгээ (stone therapy), иж бүрэн эмчилгээ (a course of treatment). People say Хүйтэн хоолоос зайлсхий (avoid cold food) and Дулаан хувцаслаарай (dress warmly). A common idea is balance (тэнцвэр) between cold and hot in the body.",
      "Монгол анагаах ухаан нь ургамал, уур, массаж, хоолны дэглэмийг хэрэглэнэ. Уламжлалт эм, чулуун эмчилгээ, иж бүрэн эмчилгээ байдаг. “Хүйтэн хоолоос зайлсхий”, “Дулаан хувцаслаарай” гэж зөвлөдөг. Биеийн хүйтэн, халуун тэнцвэр чухал гэж үздэг.",
    ),
  ],
  [
    v("анагаах ухаан", "anagaakh ukhaan", "medicine (science)"),
    v("ургамал", "urgamal", "plant, herb"),
    v("эмчилгээ", "emchilgee", "treatment"),
    v("дэглэм", "deglem", "regime, diet"),
    v("тэнцвэр", "tentsver", "balance"),
    v("хүйтэн", "khüiten", "cold"),
    v("дулаан", "dulaan", "warm"),
    v("зөвлөх", "zövlökh", "to advise"),
  ],
  [
    ex("Толгой өвдөхлөөр би цай уудаг.", "Tolgoi övdökhlöör bi tsai uudag.", "Whenever my head hurts I drink tea."),
    ex("Хөдөө очихлоор айраг уудаг.", "Khödöö ochikhloor airag uudag.", "Every time I go to the countryside I drink airag."),
    ex("Дулаан хувцаслаарай.", "Dulaan khuvtslaarai.", "Dress warmly."),
    ex("Уламжлалт эм ургамлаар хийгддэг.", "Ulamjlalt em urgamlaar khiigddeg.", "Traditional medicine is made from plants."),
  ],
  [
    Q("q1", "-хлаар means…", "-хлаар-ын утга…", ["until", "whenever", "if"], 1),
    Q("q2", "“Dress warmly” (friendly) is…", "“Дулаан ___” нөх.", ["хувцаслаарай", "хувцасласан", "хувцаслах"], 0),
    Q("q3", "Traditional medicine often uses…", "Уламжлалт эм голдуу юугаар хийгддэг вэ?", ["plants", "metal", "plastic"], 0),
  ],
);

const clinicDialogue = L(
  "clinic-dialogue",
  "Dialogue: at the clinic",
  "Харилцан яриа: эмнэлэгт",
  "A patient describes symptoms and receives advice.",
  "Өвчтөн шинж тэмдгээ ярьж, зөвлөгөө авч буй яриа.",
  17,
  [
    T(
      "Эмнэлэгт",
      "Эмнэлэгт",
      "Эмч: Юу болоо вэ? Та хэдэн өдрийн өмнөөс өвдөж байна?\nӨвчтөн: Гурван өдрийн өмнөөс. Толгой өвдөж, ханиад хүрсэн. Шөнө халуурч байна.\nЭмч: Хоолой өвдөж байна уу?\nӨвчтөн: Тийм ээ, их өвдөж байна.\nЭмч: Би таныг үзье. За, цээж нь цэвэр байна. Энэ эмийг өдөрт гурван удаа ууж, их ус уугаарай.\nӨвчтөн: Ажилдаа явж болох уу?\nЭмч: Хоёр өдөр амрахыг зөвлөе. Дулаан хувцаслаарай. Хэрвээ дордвол дахин ирээрэй.\nӨвчтөн: Баярлалаа, эмч ээ.\n\nEnglish gist: The doctor asks what is wrong. The patient has had a headache and cold for three days with fever at night. The doctor examines, prescribes medicine three times a day, advises two days of rest and warm clothes, and asks the patient to come back if it gets worse.",
      "Эмч: Юу болоо вэ? Та хэдэн өдрийн өмнөөс өвдөж байна?\nӨвчтөн: Гурван өдрийн өмнөөс. Толгой өвдөж, ханиад хүрсэн. Шөнө халуурч байна.\nЭмч: Хоолой өвдөж байна уу?\nӨвчтөн: Тийм ээ, их өвдөж байна.\nЭмч: Би таныг үзье. За, цээж нь цэвэр байна. Энэ эмийг өдөрт гурван удаа ууж, их ус уугаарай.\nӨвчтөн: Ажилдаа явж болох уу?\nЭмч: Хоёр өдөр амрахыг зөвлөе. Дулаан хувцаслаарай. Хэрвээ дордвол дахин ирээрэй.\nӨвчтөн: Баярлалаа, эмч ээ.",
    ),
    N(
      "Notice the doctor's friendly imperative -аарай/-ээрэй and the polite suggestion -е (зөвлөе).",
      "Эмчийн хэрэглэсэн -аарай/-ээрэй хүсэлт, -е хэлбэрийн санал (зөвлөе)-ийг анзаараарай.",
    ),
  ],
  [
    v("цээж", "tseej", "chest"),
    v("амрах", "amrakh", "to rest"),
    v("өдөрт", "ödört", "per day"),
    v("их ус", "ikh us", "plenty of water"),
    v("дордох", "dordokh", "to get worse"),
    v("дахин", "dakhin", "again"),
    v("шөнө", "shönö", "night"),
    v("өвчтөн", "övchtön", "patient"),
  ],
  [
    ex("Хэдэн өдрийн өмнөөс өвдөж байна?", "Khedén ödriin ömnöös övdöj baina?", "Since how many days have you been ill?"),
    ex("Энэ эмийг өдөрт гурван удаа уугаарай.", "Ene emiig ödört gurvan udaa uugaarai.", "Take this medicine three times a day."),
    ex("Хоёр өдөр амрахыг зөвлөе.", "Khoyor ödör amrakhyg zövlöe.", "I advise resting for two days."),
  ],
  [
    Q("q1", "How long has the patient been ill?", "Өвчтөн хэд хоног өвдсөн бэ?", ["1 day", "3 days", "10 days"], 1),
    Q("q2", "How often should the medicine be taken?", "Эмийг хэдэн удаа уух вэ?", ["once a day", "three times a day", "weekly"], 1),
    Q("q3", "What does the doctor suggest?", "Эмч юу зөвлөсөн бэ?", ["go to work", "rest two days", "travel"], 1),
  ],
);

const module4 = mod(
  4,
  "health-and-medicine",
  ["Health and traditional medicine", "Эрүүл мэнд, уламжлалт анагаах ухаан"],
  ["Body, passive -гд, causative -уул, -хлаар.", "Бие, -гд, -уул, -хлаар."],
  [bodyIllness, passiveGd, causativeUul, traditionalMed, clinicDialogue],
);

/* ───────────── Module 5: Nature and climate ───────────── */

const seasonsWeather = L(
  "seasons-and-weather",
  "Seasons and weather",
  "Улирал, цаг агаар",
  "Describe the four seasons and the weather of Mongolia.",
  "Дөрвөн улирал, цаг агаарыг тайлбарлах.",
  16,
  [
    T(
      "Four seasons",
      "Дөрвөн улирал",
      "Mongolia has four seasons: хавар (spring: dry, windy, cool), зун (summer: short, warm, with most of the rain), намар (autumn: clear, cold nights), өвөл (winter: long, very cold, down to −40 °C). The land is called a “land of blue sky” (хөх тэнгэрийн орон) because it has about 250 sunny days a year.\n\nWeather phrases: Өнөөдөр цаг агаар хэр байна? (What is the weather like today?) Бороо орж байна. (It's raining.) Цас орж байна. (It's snowing.) Салхи шуургатай байна. (It is windy and stormy.) Нар гарсан. (The sun has come out.) Хүйтэн байна, хэд градус вэ? (It's cold; how many degrees?)",
      "Монгол орон дөрвөн улиралтай: хавар (хуурай, салхитай, сэрүүн), зун (богино, дулаан, борооны ихэнх нь), намар (цэлмэг, шөнө хүйтэн), өвөл (урт, маш хүйтэн, −40 хэм хүртэл). Жилд 250 орчим нартай өдөртэй тул “Хөх тэнгэрийн орон” гэдэг.\n\nЦаг агаар: Өнөөдөр цаг агаар хэр байна? Бороо орж байна. Цас орж байна. Салхи шуургатай байна. Нар гарсан. Хэд градус вэ?",
    ),
  ],
  [
    v("хавар", "khavar", "spring"),
    v("зун", "zun", "summer"),
    v("намар", "namar", "autumn"),
    v("өвөл", "övöl", "winter"),
    v("цаг агаар", "tsag agaar", "weather"),
    v("салхи", "salkhi", "wind"),
    v("цас", "tsas", "snow"),
    v("бороо", "boroo", "rain"),
    v("градус", "gradus", "degree"),
  ],
  [
    ex("Өнөөдөр цаг агаар хэр байна?", "Önöödör tsag agaar kher baina?", "What is the weather like today?"),
    ex("Бороо орж байна.", "Boroo orj baina.", "It is raining."),
    ex("Өвөл маш хүйтэн байдаг.", "Övöl mash khüiten baidag.", "Winter is very cold."),
    ex("Зун дулаан, гэвч богино.", "Zun dulaan, gevch bogino.", "Summer is warm but short."),
  ],
  [
    Q("q1", "The longest, coldest season is…", "Хамгийн урт, хүйтэн улирал…", ["зун", "өвөл", "хавар"], 1),
    Q("q2", "“It is snowing” is…", "“It is snowing” гэдэг нь…", ["Цас орж байна.", "Бороо орж байна.", "Салхи орж байна."], 0),
    Q("q3", "Why is Mongolia called the land of blue sky?", "Яагаад “Хөх тэнгэрийн орон” гэдэг вэ?", ["many sunny days", "no clouds ever", "blue mountains"], 0),
  ],
);

const zud = L(
  "zud-and-natural-disasters",
  "Zud and natural disasters",
  "Зуд ба байгалийн гамшиг",
  "Talk about zud, drought and storms with -тал and -хаар.",
  "Зуд, ган, шуурганы тухай -тал, -хаар хэрэглэж ярих.",
  18,
  [
    T(
      "What is zud?",
      "Зуд гэж юу вэ?",
      "Зуд (zud) is a harsh winter disaster in which livestock cannot find grass. Types: цагаан зуд (white zud: heavy snow covers pasture), хар зуд (black zud: no snow, no water), төмөр зуд (iron zud: ice crust forms over grass), хөл зуд (hoof zud: pasture eaten by weakened herds). Together with ган (drought) and шуурга (storm) they threaten herders.\n\nSentences: Энэ өвөл цагаан зуд болсон. (This winter there was a white zud.) Мал их хорогдсон. (Many animals have died.) Малчид өвс, тэжээл бэлтгэдэг. (Herders prepare hay and feed.)",
      "Зуд нь өвлийн байгалийн гамшиг бөгөөд мал бэлчээр олж чаддаггүй. Төрөл: цагаан зуд (их цас), хар зуд (цас, ус байхгүй), төмөр зуд (мөсөн царцдас), хөл зуд (бэлчээр шавхагдах). Ган, шуургатай хамт малчдад аюул учруулна.\n\nӨгүүлбэр: Энэ өвөл цагаан зуд болсон. Мал их хорогдсон. Малчид өвс, тэжээл бэлтгэдэг.",
    ),
    T(
      "Until and as soon as",
      "Хүртэл, … мөчид",
      "-тал/-тэл/-тол/-төл: Хавар болтол мал тэсэх ёстой. (The animals must hold out until spring comes.) Цас ортол бэлчээр муудсан. (By the time the snow had fallen the pasture was bad.)\n\n-хаар/-хээр (when, as soon as): Цас орохоор мал бэлчээр олохгүй. (When snow falls, animals cannot find pasture.) Цас орсоор байтал мал ядарсан. (While the snow kept falling, the animals grew weak.)",
      "-тал: Хавар болтол мал тэсэх ёстой. Цас ортол бэлчээр муудсан.\n\n-хаар: Цас орохоор мал бэлчээр олохгүй. Цас орсоор байтал мал ядарсан.",
    ),
  ],
  [
    v("зуд", "zud", "zud, harsh winter disaster"),
    v("цагаан зуд", "tsagaan zud", "white zud"),
    v("ган", "gan", "drought"),
    v("шуурга", "shuurga", "storm"),
    v("бэлчээр", "belcheer", "pasture"),
    v("хорогдох", "khorogdokh", "to perish (livestock)"),
    v("өвс", "övs", "hay, grass"),
    v("тэжээл", "tejeel", "fodder, feed"),
  ],
  [
    ex("Энэ өвөл цагаан зуд болсон.", "Ene övöl tsagaan zud bolson.", "This winter there was a white zud."),
    ex("Мал их хорогдсон.", "Mal ikh khorogdson.", "Many animals have died."),
    ex("Малчид өвс, тэжээл бэлтгэдэг.", "Malchid övs, tejeel beltgedeg.", "Herders prepare hay and feed."),
    ex("Хавар болтол мал тэсэх ёстой.", "Khavar boltol mal yaduu baina.", "The animals must hold out until spring."),
  ],
  [
    Q("q1", "Цагаан зуд is caused by…", "Цагаан зуд нь…", ["heavy snow", "drought", "flood"], 0),
    Q("q2", "“Until spring” is…", "“Until spring” гэдэг нь…", ["хавар болтол", "хавар болох", "хавар боллоо"], 0),
    Q("q3", "Мал хорогдох means…", "Мал хорогдох гэдэг нь…", ["livestock die", "livestock grow", "livestock sell"], 0),
  ],
);

const converbSaar = L(
  "converbs-saar-nguut",
  "-саар and -нгуут: continuing and at once",
  "-саар, -нгуут: үргэлжлэх, зэрэг",
  "Use -саар for repeated or continuing action and -нгуут for “as soon as”.",
  "-саар (үргэлжлэх), -нгуут (… ормогц) хэрэглэх.",
  16,
  [
    T(
      "-саар/-сээр",
      "-саар/-сээр",
      "-саар/-сээр/-соор/-сөөр shows an action that goes on and on, “keeping on doing”: Бороо орсоор байна. (It keeps raining.) Тэр яваад л явсаар байна. (He just keeps going.) It often pairs with байх: Бид хүлээсээр байлаа. (We kept waiting.)",
      "-саар/-сээр/-соор/-сөөр нь үргэлжилж буй үйлийг заана: Бороо орсоор байна. Тэр яваад л явсаар байна. Ихэвчлэн байх үйлтэй: Бид хүлээсээр байлаа.",
    ),
    T(
      "-нгуут/-нгүүт",
      "-нгуут/-нгүүт",
      "-нгуут (-нгүүт after э,и,ү,ө) means “as soon as, the moment that”: Би ирэнгүүт дуудлаа. (I called the moment I arrived.) Нар мандангуут салхи намжсан. (As soon as the sun rose, the wind dropped.) Remember: it needs a subject that stays the same in both clauses.",
      "-нгуут/-нгүүт нь “ормогц” гэсэн утгатай: Би ирэнгүүт дуудлаа. Нар мандангуут салхи намжсан. Хоёр өгүүлбэрийн эзэн ижил байх нь элбэг.",
    ),
  ],
  [
    v("үргэлжлэх", "ürgeljlekh", "to continue"),
    v("намжих", "namjikh", "to calm down"),
    v("мандах", "mandakh", "to rise (sun)"),
    v("дуудах", "duudakh", "to call"),
    v("хүлээх", "khüleekh", "to wait"),
    v("сэрэх", "serekh", "to wake up"),
    v("тэнгэр", "tenger", "sky"),
    v("цэлмэх", "tselmekh", "to clear up"),
  ],
  [
    ex("Бороо орсоор байна.", "Boroo orsoor baina.", "It keeps raining."),
    ex("Би ирэнгүүт дуудлаа.", "Bi irengüüt duudlaa.", "I called as soon as I arrived."),
    ex("Нар мандангуут салхи намжсан.", "Nar mandanguut salkhi namjsan.", "As soon as the sun rose, the wind dropped."),
    ex("Бид хүлээсээр байлаа.", "Bid khüleesseer bailaa.", "We kept waiting."),
  ],
  [
    Q("q1", "-нгуут means…", "-нгуут-ын утга…", ["as soon as", "until", "always"], 0),
    Q("q2", "“It keeps raining” is…", "“It keeps raining” гэдэг нь…", ["Бороо орсоор байна.", "Бороо орсон.", "Бороо ортол."], 0),
    Q("q3", "Harmony: “came” + нгүүт", "“Ирэх” + нгүүт", ["ирэнгүүт", "ирэнгуут", "ирынгүүт"], 0),
  ],
);

const landscape = L(
  "landscape-and-protection",
  "Landscapes and protecting nature",
  "Байгалийн төрх, байгаль хамгаалал",
  "Name landscapes and talk about protecting nature.",
  "Байгалийн төрхийг нэрлэж, байгаль хамгаалах тухай ярих.",
  16,
  [
    T(
      "Landscapes",
      "Байгалийн төрх",
      "Mongolia has steppe (тал нутаг), forest (ой), mountain (уул), desert (цөл), river (гол), lake (нуур) and the Gobi (говь). The word for nature is байгаль. A protected area is тусгай хамгаалалттай газар (a specially protected area); national parks are улсын тусгай хамгаалалттай газар.\n\nTo describe a place: Энэ нутаг уул ихтэй. (This place has many mountains: -тай/-тэй/-той means “with”.) Тэр уулын оройд цас хэзээ ч хайлдаггүй. (On the top of that mountain the snow never melts.)",
      "Тал нутаг, ой, уул, цөл, гол, нуур, говь. Байгаль гэдэг нь “nature”. Тусгай хамгаалалттай газар, улсын тусгай хамгаалалттай газар.\n\nГазрыг дүрслэхдээ: Энэ нутаг уул ихтэй. Тэр уулын оройд цас хэзээ ч хайлдаггүй.",
    ),
    T(
      "Protecting nature",
      "Байгаль хамгаалах",
      "Useful phrases: Байгаль орчноо хамгаалах хэрэгтэй. (We need to protect our environment.) Хог хаяхгүй байх. (Not to throw rubbish.) Усыг хэмнэх. (To save water.) Мод тарих. (To plant trees.) Use -х хэрэгтэй (it is necessary to do) and -ж болохгүй (one must not): Гал түлж болохгүй. (Lighting a fire is not allowed.)",
      "Хэрэгтэй хэллэг: Байгаль орчноо хамгаалах хэрэгтэй. Хог хаяхгүй байх. Усыг хэмнэх. Мод тарих. -х хэрэгтэй (хэрэгтэй), -ж болохгүй (болохгүй): Гал түлж болохгүй.",
    ),
  ],
  [
    v("байгаль", "baigal", "nature"),
    v("ой", "oi", "forest"),
    v("цөл", "tsöl", "desert"),
    v("гол", "gol", "river"),
    v("хог", "khog", "rubbish"),
    v("хэмнэх", "khemnekh", "to save, economise"),
    v("мод", "mod", "tree"),
    v("хамгаалах", "khamgaalakh", "to protect"),
  ],
  [
    ex("Байгаль орчноо хамгаалах хэрэгтэй.", "Baigal orchnoo khamgaalakh kheregtei.", "We need to protect our environment."),
    ex("Энэ нутаг уул ихтэй.", "Ene nutag uul ikhtei.", "This place has many mountains."),
    ex("Энд гал түлж болохгүй.", "End gal tülj bolokhgüi.", "Lighting a fire is not allowed here."),
  ],
  [
    Q("q1", "“Nature” is…", "“Nature” гэдэг нь…", ["байгаль", "хот", "гэр"], 0),
    Q("q2", "“It is necessary to protect” is…", "“Хамгаалах ___” — нөх.", ["хэрэгтэй", "хэрэггүй", "боломжгүй"], 0),
    Q("q3", "“Gal tülj bolokhgüi” means…", "“Гал түлж болохгүй” гэдэг нь…", ["lighting a fire is not allowed", "a fire is useful", "fire is hot"], 0),
  ],
);

const weatherReport = L(
  "weather-report-reading",
  "Reading: a weather report",
  "Уншлага: цаг агаарын мэдээ",
  "Read a short forecast and use it.",
  "Цаг агаарын богино мэдээ унших.",
  15,
  [
    T(
      "Цаг агаарын мэдээ",
      "Цаг агаарын мэдээ",
      "Өнөөдөр Монгол орны ихэнх нутгаар цэлмэг байх бөгөөд баруун зүгийн салхи 5–8 м/с-ээр сэвэлзэнэ. Өдрийн температур Улаанбаатарт +4 градус, шөнө –6 градус байна. Хангайн нуруунд цас орж, Говийн бүс нутгаар шороон шуурга шуурна. Малчид мал сүргийг хамгаалж, бэлчээрээ сайн сонгоорой. Маргааш Зүүн аймгуудад бороо орох төлөвтэй.\n\nEnglish gist: Today it will be clear across most of Mongolia with a west wind of 5–8 m/s. Daytime temperature in Ulaanbaatar +4, at night −6. Snow in the Khangai mountains and dust storms in the Gobi. Herders should protect livestock. Tomorrow rain is expected in the eastern provinces.",
      "Өнөөдөр Монгол орны ихэнх нутгаар цэлмэг байх бөгөөд баруун зүгийн салхи 5–8 м/с-ээр сэвэлзэнэ. Өдрийн температур Улаанбаатарт +4 градус, шөнө –6 градус байна. Хангайн нуруунд цас орж, Говийн бүс нутгаар шороон шуурга шуурна. Малчид мал сүргийг хамгаалж, бэлчээрээ сайн сонгоорой. Маргааш Зүүн аймгуудад бороо орох төлөвтэй.",
    ),
    N(
      "Notice future -х participles (цэлмэг байх, орох төлөвтэй) and imperative -оорой for advice. Forecast language often ends with байна/ -на.",
      "Ирээдүй -х үйлт нэр (байх, орох төлөвтэй), зөвлөгөөний -оорой хэлбэрийг анзаараарай. Мэдээ ихэвчлэн байна/-на гэж төгсдөг.",
    ),
  ],
  [
    v("мэдээ", "medee", "news, report"),
    v("зүг", "züg", "direction"),
    v("шороон шуурга", "shoroon shuurga", "dust storm"),
    v("температур", "temperatur", "temperature"),
    v("хамгаалах", "khamgaalakh", "to protect"),
    v("сонгох", "songokh", "to choose"),
    v("төлөв", "tölöv", "tendency, outlook"),
    v("нуруу", "nuruu", "mountain range; back"),
  ],
  [
    ex("Өнөөдөр цэлмэг байна.", "Önöödör tselmeg baina.", "It is clear today."),
    ex("Говьд шороон шуурга шуурна.", "Govid shoroon shuurga shuurna.", "A dust storm will rage in the Gobi."),
    ex("Маргааш бороо орох төлөвтэй.", "Margaash boroo orokh tölövtei.", "Rain is expected tomorrow."),
  ],
  [
    Q("q1", "Where will it snow?", "Хаана цас орох вэ?", ["Хангайн нуруунд", "Говьд", "Хөвсгөлд"], 0),
    Q("q2", "What is advised to herders?", "Малчдад ямар зөвлөгөө өгсөн бэ?", ["protect livestock", "sell livestock", "travel"], 0),
    Q("q3", "Where is a dust storm expected?", "Шороон шуурга хаана вэ?", ["Говь", "Дорнод", "Уулын орой"], 0),
  ],
);

const module5 = mod(
  5,
  "nature-and-climate",
  ["Nature and climate", "Байгаль, цаг уур"],
  ["Seasons, zud, and the converbs -тал, -саар, -нгуут.", "Улирал, зуд, -тал, -саар, -нгуут."],
  [seasonsWeather, zud, converbSaar, landscape, weatherReport],
);

export const mongolianB1Part1: Module[] = [module1, module2, module3, module4, module5];
