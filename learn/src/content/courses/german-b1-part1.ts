import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* German — B1, modules 1–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a German teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 1: Life stories ───────────── */

const praeteritumRegular = lesson(
  "praeteritum-regelmaessige-verben",
  bi("The Präteritum: regular verbs", "Präteritum: дүрмийн үйл үгс"),
  bi("The written past tense of regular verbs: ich machte, wir wohnten.", "Дүрмийн үйл үгийн бичгийн өнгөрсөн цаг: ich machte, wir wohnten."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Speaking vs. writing", "Ярих ба бичих"),
        bi(
          "At A2 you learned the Perfekt (ich habe gemacht) — the past of everyday speech. In stories, biographies, newspapers and books Germans mostly use the Präteritum (simple past) instead: Er wohnte in Hamburg. Er arbeitete als Arzt. At B1 you need to read it easily and write it in short texts.",
          "A2 түвшинд та Perfekt (ich habe gemacht) буюу өдөр тутмын ярианы өнгөрсөн цагийг сурсан. Харин түүх, намтар, сонин, номонд германчууд ихэвчлэн Präteritum (энгийн өнгөрсөн цаг)-ийг хэрэглэдэг: Er wohnte in Hamburg. (Тэр Гамбургт амьдарч байсан.) Er arbeitete als Arzt. (Тэр эмчээр ажиллаж байсан.) B1 түвшинд үүнийг чөлөөтэй уншиж, богино эх бичвэрт өөрөө бичиж чаддаг байх хэрэгтэй.",
        ),
      ),
      text(
        bi("How to form it", "Хэрхэн үүсгэх вэ"),
        bi(
          "Regular verbs: stem + -te + ending.\n\nmachen: ich machte, du machtest, er/sie/es machte, wir machten, ihr machtet, sie/Sie machten\n\nNote: ich and er/sie/es have the same form (machte). If the stem ends in -t or -d, add an extra -e-: arbeiten → ich arbeitete, reden → er redete.",
          "Дүрмийн үйл үг: үндэс + -te + нөхцөл.\n\nmachen: ich machte, du machtest, er/sie/es machte, wir machten, ihr machtet, sie/Sie machten\n\nАнхаар: ich болон er/sie/es-ийн хэлбэр ижил (machte). Үндэс нь -t эсвэл -d-ээр төгссөн бол дунд нь -e- нэмнэ: arbeiten → ich arbeitete, reden → er redete.",
        ),
      ),
      note(
        bi(
          "Separable verbs stay separated in the Präteritum: einkaufen → Ich kaufte im Supermarkt ein.",
          "Салдаг угтвартай үйл үг Präteritum-д ч мөн салж байрлана: einkaufen → Ich kaufte im Supermarkt ein. (Би супермаркетаас юм авсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("wohnen – wohnte", "вооэн – воонтэ", "to live – lived", "амьдрах – амьдарч байсан"),
      w("arbeiten – arbeitete", "арбайтэн – арбайтэтэ", "to work – worked", "ажиллах – ажилласан"),
      w("lernen – lernte", "лэрнэн – лэрнтэ", "to learn – learned", "сурах – сурсан"),
      w("leben – lebte", "лээбэн – лээптэ", "to live – lived", "амьдрах – амьдарсан"),
      w("heiraten – heiratete", "хайраатэн – хайраатэтэ", "to marry – married", "гэрлэх – гэрлэсэн"),
      w("studieren – studierte", "штудийрэн – штудийртэ", "to study – studied", "их сургуульд сурах – сурсан"),
      w("die Kindheit", "ди киндхайт", "childhood", "хүүхэд нас"),
      w("der Lebenslauf", "дэр лээбэнслауф", "CV, life story", "намтар, CV"),
    ],
    examples: [
      ex("Meine Großeltern lebten auf dem Land.", "майнэ гроосэльтэрн лээптэн ауф дэм ланд", "Миний өвөө эмээ хөдөө амьдардаг байсан."),
      ex("Nach der Schule arbeitete sie in einer Bank.", "наах дэр шуулэ арбайтэтэ зи ин айнэр банк", "Сургуулиа төгсөөд тэр банкинд ажилласан."),
      ex("Wir wohnten zehn Jahre in Darchan.", "вир воонтэн цээн яарэ ин дарханы", "Бид Дарханд арван жил амьдарсан."),
      ex("2015 heiratete er seine Freundin Oyuna.", "цвайтаузэнт фюнфцээн хайраатэтэ эр зайнэ фройндин оюна", "2015 онд тэр найз охин Оюунатайгаа гэрлэсэн."),
    ],
    quiz: quiz([
      q("q1", bi("ich ___ (machen, Präteritum)", "ich ___ (machen, Präteritum)"), [bi("machte", "machte"), bi("machtet", "machtet"), bi("gemacht", "gemacht"), bi("machten", "machten")], 0),
      q("q2", bi("er ___ (arbeiten, Präteritum)", "er ___ (arbeiten, Präteritum)"), [bi("arbeitte", "arbeitte"), bi("arbeitet", "arbeitet"), bi("arbeitete", "arbeitete"), bi("arbeiten", "arbeiten")], 2),
      q("q3", bi("Where is the Präteritum used most?", "Präteritum-ийг хаана хамгийн их хэрэглэдэг вэ?"), [bi("Only in questions", "Зөвхөн асуултад"), bi("In written stories and news", "Бичгийн түүх, мэдээнд"), bi("Only with du", "Зөвхөн du-тэй")], 1),
      q("q4", bi("wir ___ (wohnen, Präteritum)", "wir ___ (wohnen, Präteritum)"), [bi("wohnte", "wohnte"), bi("wohntet", "wohntet"), bi("wohnen", "wohnen"), bi("wohnten", "wohnten")], 3),
    ]),
  },
);

const praeteritumIrregular = lesson(
  "praeteritum-unregelmaessige-verben",
  bi("The Präteritum: irregular verbs", "Präteritum: дүрмийн бус үйл үгс"),
  bi("ging, kam, fuhr, sah — the common irregular forms.", "ging, kam, fuhr, sah — түгээмэл дүрмийн бус хэлбэрүүд."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("A new stem, no -te", "Шинэ үндэс, -te байхгүй"),
        bi(
          "Irregular (strong) verbs change their vowel and take no -te. The ich and er/sie/es forms have no ending at all:\n\ngehen: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen\n\nLearn the most common ones as a list: gehen – ging, kommen – kam, fahren – fuhr, sehen – sah, geben – gab, finden – fand, schreiben – schrieb, sprechen – sprach, bleiben – blieb, nehmen – nahm, essen – aß, trinken – trank.",
          "Дүрмийн бус (хүчтэй) үйл үг эгшгээ сольж, -te авдаггүй. ich ба er/sie/es хэлбэрт нөхцөл огт байхгүй:\n\ngehen: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen\n\nХамгийн түгээмэлийг нь жагсаалтаар цээжлээрэй: gehen – ging (явах), kommen – kam (ирэх), fahren – fuhr (унаагаар явах), sehen – sah (харах), geben – gab (өгөх), finden – fand (олох), schreiben – schrieb (бичих), sprechen – sprach (ярих), bleiben – blieb (үлдэх), nehmen – nahm (авах), essen – aß (идэх), trinken – trank (уух).",
        ),
      ),
      text(
        bi("Mixed verbs", "Холимог үйл үгс"),
        bi(
          "A few verbs change the vowel AND take -te: denken – dachte, bringen – brachte, kennen – kannte, wissen – wusste, nennen – nannte. Example: Ich wusste das nicht. (I didn't know that.)",
          "Цөөн хэдэн үйл үг эгшгээ сольж, бас -te авдаг: denken – dachte (бодох), bringen – brachte (авчрах), kennen – kannte (таних), wissen – wusste (мэдэх), nennen – nannte (нэрлэх). Жишээ: Ich wusste das nicht. (Би үүнийг мэдээгүй байсан.)",
        ),
      ),
      note(
        bi(
          "Dictionaries list these as three forms: fahren – fuhr – ist gefahren. Learn all three together; you will need the third for the Perfekt and Plusquamperfekt.",
          "Толь бичигт эдгээрийг гурван хэлбэрээр өгдөг: fahren – fuhr – ist gefahren. Гурвууланг нь хамт цээжил. Гурав дахь хэлбэр нь Perfekt, Plusquamperfekt-д хэрэгтэй.",
        ),
      ),
    ],
    vocabulary: [
      w("gehen – ging", "гээн – гинг", "to go – went", "явах – явсан"),
      w("kommen – kam", "коммэн – каам", "to come – came", "ирэх – ирсэн"),
      w("fahren – fuhr", "фаарэн – фуур", "to travel – travelled", "унаагаар явах – явсан"),
      w("sehen – sah", "зээн – заа", "to see – saw", "харах – харсан"),
      w("finden – fand", "финдэн – фанд", "to find – found", "олох – олсон"),
      w("schreiben – schrieb", "шрайбэн – шрийп", "to write – wrote", "бичих – бичсэн"),
      w("bleiben – blieb", "блайбэн – блийп", "to stay – stayed", "үлдэх – үлдсэн"),
      w("denken – dachte", "дэнкэн – дахтэ", "to think – thought", "бодох – бодсон"),
      w("wissen – wusste", "виссэн – вустэ", "to know – knew", "мэдэх – мэдсэн"),
    ],
    examples: [
      ex("Mit 18 ging ich nach Ulaanbaatar.", "мит ахтцээн гинг их нах улаанбаатар", "18 настайдаа би Улаанбаатар руу явсан."),
      ex("Der Zug kam pünktlich an.", "дэр цуг каам пюнктлих ан", "Галт тэрэг цагтаа ирсэн."),
      ex("Sie schrieb ihrer Mutter einen langen Brief.", "зи шрийп ийрэр муттэр айнэн лангэн брийф", "Тэр ээждээ урт захидал бичсэн."),
      ex("Ich dachte, du warst schon zu Hause.", "их дахтэ, ду варст шоон цу хаузэ", "Би чамайг аль хэдийн гэртээ байгаа гэж бодсон."),
    ],
    quiz: quiz([
      q("q1", bi("Präteritum of “fahren” (er)", "“fahren”-ий Präteritum (er)"), [bi("fahrte", "fahrte"), bi("fuhr", "fuhr"), bi("gefahren", "gefahren"), bi("fuhrte", "fuhrte")], 1),
      q("q2", bi("wir ___ (kommen, Präteritum)", "wir ___ (kommen, Präteritum)"), [bi("kamen", "kamen"), bi("kommten", "kommten"), bi("kam", "kam"), bi("kamten", "kamten")], 0),
      q("q3", bi("Which is a mixed verb (vowel change + -te)?", "Аль нь холимог үйл үг вэ (эгшиг солигдох + -te)?"), [bi("gehen – ging", "gehen – ging"), bi("sehen – sah", "sehen – sah"), bi("machen – machte", "machen – machte"), bi("bringen – brachte", "bringen – brachte")], 3),
      q("q4", bi("Ich ___ das nicht. (wissen)", "Ich ___ das nicht. (wissen)"), [bi("wisste", "wisste"), bi("weißte", "weißte"), bi("wusste", "wusste"), bi("wussten", "wussten")], 2),
    ]),
  },
);

const plusquamperfekt = lesson(
  "das-plusquamperfekt",
  bi("The Plusquamperfekt", "Plusquamperfekt: өнгөрсний өмнөх цаг"),
  bi("Say what had already happened before another past event.", "Өнгөрсөн нэг үйл явдлаас өмнө болчихсон байсан зүйлийг хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("The past before the past", "Өнгөрсний өмнөх өнгөрсөн"),
        bi(
          "When you tell a story in the past and need to go one step further back, use the Plusquamperfekt: hatte or war + Partizip II.\n\nIch kam um 9 Uhr zum Bahnhof. Der Zug war schon abgefahren. (I came to the station at 9. The train had already left.)\n\nThe choice between hatte and war follows the same rule as in the Perfekt: movement and change of state → war (war gefahren, war gekommen, war eingeschlafen); most other verbs → hatte (hatte gegessen, hatte vergessen).",
          "Өнгөрсөн цагаар ярьж байхдаа түүнээс бүр өмнөх үйлийг хэлэх бол Plusquamperfekt хэрэглэнэ: hatte эсвэл war + Partizip II.\n\nIch kam um 9 Uhr zum Bahnhof. Der Zug war schon abgefahren. (Би 9 цагт буудал дээр ирсэн. Галт тэрэг аль хэдийн явчихсан байсан.)\n\nhatte, war-ын сонголт Perfekt-ийн дүрэмтэй адил: хөдөлгөөн, төлөв өөрчлөгдөх үйл → war (war gefahren, war gekommen, war eingeschlafen); бусад ихэнх үйл → hatte (hatte gegessen, hatte vergessen).",
        ),
      ),
      text(
        bi("Typical signals", "Түгээмэл дохио үгс"),
        bi(
          "schon (already), noch nie (never before), vorher (before that), nachdem (after). Example: Ich hatte noch nie Schnee in Deutschland gesehen. (I had never seen snow in Germany before.)",
          "schon (аль хэдийн), noch nie (өмнө нь хэзээ ч), vorher (түүнээс өмнө), nachdem (…сны дараа). Жишээ: Ich hatte noch nie Schnee in Deutschland gesehen. (Би өмнө нь Германд цас хэзээ ч харж байгаагүй байсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("schon", "шоон", "already", "аль хэдийн"),
      w("vorher", "фоорхээр", "before that", "түүнээс өмнө"),
      w("noch nie", "нох ний", "never before", "өмнө нь хэзээ ч"),
      w("abfahren", "апфаарэн", "to depart", "хөдлөх, гарах"),
      w("vergessen", "фэргэссэн", "to forget", "мартах"),
      w("einschlafen", "айншлаафэн", "to fall asleep", "унтаж орох"),
      w("verpassen", "фэрпассэн", "to miss (a train)", "хоцрох, өнгөрөөх"),
    ],
    examples: [
      ex("Als ich ankam, war der Film schon zu Ende.", "альс их анкаам, вар дэр фильм шоон цу эндэ", "Намайг ирэхэд кино аль хэдийн дууссан байсан."),
      ex("Ich hatte meinen Pass zu Hause vergessen.", "их хаттэ майнэн пасс цу хаузэ фэргэссэн", "Би паспортоо гэртээ мартчихсан байсан."),
      ex("Er war vorher noch nie geflogen.", "эр вар фоорхээр нох ний гэфлоогэн", "Тэр өмнө нь хэзээ ч онгоцоор нисч байгаагүй байсан."),
    ],
    quiz: quiz([
      q("q1", bi("The Plusquamperfekt is formed with…", "Plusquamperfekt-ийг юугаар үүсгэдэг вэ?"), [bi("hatte / war + Partizip II", "hatte / war + Partizip II"), bi("habe / bin + Partizip II", "habe / bin + Partizip II"), bi("würde + infinitive", "würde + үндсэн хэлбэр")], 0),
      q("q2", bi("Der Zug ___ schon abgefahren.", "Der Zug ___ schon abgefahren."), [bi("hatte", "hatte"), bi("war", "war"), bi("wurde", "wurde")], 1),
      q("q3", bi("Ich ___ meine Schlüssel vergessen.", "Ich ___ meine Schlüssel vergessen."), [bi("war", "war"), bi("wurde", "wurde"), bi("hatte", "hatte")], 2),
    ]),
  },
);

const alsWenn = lesson(
  "als-oder-wenn",
  bi("Als or wenn?", "Als уу, wenn үү?"),
  bi("Two words for “when” in the past — and the rule for choosing.", "Өнгөрсөн цагт “…хэзээ, …байхад” гэх хоёр үг ба сонгох дүрэм."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("One time or many times?", "Нэг удаа юу, олон удаа юу?"),
        bi(
          "Both als and wenn introduce a subordinate clause (verb at the end), but:\n\n• als = one event or one period in the past: Als ich ein Kind war, wohnten wir in Erdenet. Als ich 2019 nach Berlin kam, sprach ich kein Deutsch.\n• wenn = repeated events in the past (often with immer): Immer wenn meine Oma kam, backte sie Boortsog.\n• wenn = present and future: Wenn ich Zeit habe, rufe ich dich an.",
          "als ба wenn хоёулаа гишүүн өгүүлбэр эхлүүлдэг (үйл үг төгсгөлд), гэхдээ:\n\n• als = өнгөрсөн цагийн нэг удаагийн үйл явдал эсвэл нэг үе: Als ich ein Kind war, wohnten wir in Erdenet. (Намайг хүүхэд байхад бид Эрдэнэтэд амьдардаг байсан.) Als ich 2019 nach Berlin kam, sprach ich kein Deutsch. (2019 онд Берлинд ирэхдээ би огт герман хэлгүй байсан.)\n• wenn = өнгөрсөн цагт давтагдсан үйл (ихэвчлэн immer-тэй): Immer wenn meine Oma kam, backte sie Boortsog. (Эмээ маань ирэх болгондоо боорцог хийдэг байсан.)\n• wenn = одоо ба ирээдүй цаг: Wenn ich Zeit habe, rufe ich dich an. (Завтай болохоороо чам руу залгана.)",
        ),
      ),
      text(
        bi("Word order", "Үгийн дараалал"),
        bi(
          "When the als/wenn clause comes first, the main clause starts with the verb: Als ich ankam, regnete es. When it comes second, normal order: Es regnete, als ich ankam.",
          "als/wenn-тэй өгүүлбэр эхэнд орвол гол өгүүлбэр үйл үгээр эхэлнэ: Als ich ankam, regnete es. (Намайг ирэхэд бороо орж байсан.) Хоёрдугаарт орвол ердийн дараалал: Es regnete, als ich ankam.",
        ),
      ),
      note(
        bi(
          "Don't confuse them with wann, which is only for questions: Wann kommst du? / Ich weiß nicht, wann er kommt.",
          "Эдгээрийг зөвхөн асуултад хэрэглэдэг wann-тай андуурч болохгүй: Wann kommst du? (Чи хэзээ ирэх вэ?) / Ich weiß nicht, wann er kommt. (Тэр хэзээ ирэхийг би мэдэхгүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("als", "альс", "when (once, past)", "…байхад, …хэд (нэг удаа, өнгөрсөн)"),
      w("wenn", "вэн", "when / whenever / if", "…бол, …болгонд"),
      w("immer wenn", "иммэр вэн", "every time", "…болгондоо"),
      w("wann", "ван", "when? (question)", "хэзээ? (асуулт)"),
      w("ankommen", "анкоммэн", "to arrive", "хүрч ирэх"),
      w("umziehen", "умцийэн", "to move (house)", "нүүх"),
      w("aufwachsen", "ауфваксэн", "to grow up", "өсөж том болох"),
    ],
    examples: [
      ex("Als ich klein war, wuchs ich bei meinen Großeltern auf.", "альс их кляйн вар, вуукс их бай майнэн гроосэльтэрн ауф", "Намайг бага байхад би өвөө эмээгийндээ өссөн."),
      ex("Immer wenn es schneite, spielten wir draußen.", "иммэр вэн эс шнайтэ, шпийльтэн вир драусэн", "Цас орох болгонд бид гадаа тоглодог байсан."),
      ex("Als wir 2020 umzogen, war ich zwölf.", "альс вир цвайтаузэнт цванцих умцоогэн, вар их цвёльф", "Биднийг 2020 онд нүүхэд би арван хоёр настай байсан."),
    ],
    quiz: quiz([
      q("q1", bi("___ ich 2018 nach Wien kam, war es Winter.", "___ ich 2018 nach Wien kam, war es Winter."), [bi("Wenn", "Wenn"), bi("Wann", "Wann"), bi("Als", "Als")], 2),
      q("q2", bi("Immer ___ ich krank war, kochte meine Mutter Suppe.", "Immer ___ ich krank war, kochte meine Mutter Suppe."), [bi("wenn", "wenn"), bi("als", "als"), bi("wann", "wann")], 0),
      q("q3", bi("Which word order is correct?", "Аль дараалал зөв бэ?"), [bi("Als ich ankam, es regnete.", "Als ich ankam, es regnete."), bi("Als ich ankam, regnete es.", "Als ich ankam, regnete es."), bi("Als ankam ich, regnete es.", "Als ankam ich, regnete es.")], 1),
      q("q4", bi("___ beginnt der Kurs? (question)", "___ beginnt der Kurs? (асуулт)"), [bi("Als", "Als"), bi("Wenn", "Wenn"), bi("Wann", "Wann")], 2),
    ]),
  },
);

const readingLifeStory = lesson(
  "lesen-mein-weg-nach-deutschland",
  bi("Reading: my way to Germany", "Унших: Герман руу хүрсэн миний зам"),
  bi("A life story in the Präteritum, with als and the Plusquamperfekt.", "Präteritum, als болон Plusquamperfekt бүхий намтар түүх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх бичвэр"),
        bi(
          "Ich heiße Saraa und komme aus Chowd. Als ich ein Kind war, lebte meine Familie im Sommer in einer Jurte. Mein Vater hatte Pferde und Schafe, und ich half ihm jeden Tag. Mit siebzehn ging ich nach Ulaanbaatar und studierte Informatik. Dort lernte ich auch zum ersten Mal Deutsch, weil ich ein Stipendium bekommen wollte.\n\n2021 bekam ich das Stipendium und flog nach Leipzig. Ich hatte vorher noch nie Mongolei verlassen. Die ersten Monate waren schwer: Ich verstand die Leute kaum, und es war oft grau und kalt — aber nicht so kalt wie in Chowd! Nachdem ich ein Jahr in Leipzig gewohnt hatte, fand ich eine Stelle als Werkstudentin. Heute arbeite ich als Programmiererin in einer kleinen Firma und spreche jeden Tag Deutsch.",
          "Намайг Сараа гэдэг, Ховдоос гаралтай. Намайг хүүхэд байхад манай гэр бүл зундаа гэрт амьдардаг байсан. Аав маань адуу, хоньтой байсан бөгөөд би түүнд өдөр бүр тусалдаг байсан. Арван долоон настайдаа би Улаанбаатар явж, мэдээллийн технологиор суралцсан. Тэтгэлэг авахыг хүссэн учраас тэнд анх удаа герман хэл сурсан.\n\n2021 онд би тэтгэлэг аваад Лейпциг рүү ниссэн. Түүнээс өмнө би Монголоос хэзээ ч гарч байгаагүй байсан. Эхний хэдэн сар хэцүү байсан: хүмүүсийг бараг ойлгодоггүй, цаг агаар байнга бүрхэг, хүйтэн байсан — гэхдээ Ховд шиг хүйтэн биш! Лейпцигт нэг жил амьдарсны дараа би ажил хавсарч суралцах ажлын байр олсон. Одоо би жижиг компанид программистаар ажилладаг бөгөөд өдөр бүр герман хэлээр ярьдаг.",
        ),
      ),
      note(
        bi(
          "“Werkstudent/Werkstudentin” is a student who works part-time (usually up to 20 hours a week) in a company, often in their own field.",
          "“Werkstudent/Werkstudentin” гэдэг нь компанид цагийн ажил (ихэвчлэн долоо хоногт 20 хүртэл цаг) хийдэг оюутан, ихэнхдээ өөрийн мэргэжлээрээ.",
        ),
      ),
    ],
    vocabulary: [
      w("die Jurte", "ди юртэ", "yurt, ger", "монгол гэр"),
      w("helfen – half", "хэльфэн – хальф", "to help – helped", "туслах – тусалсан"),
      w("das Stipendium", "дас штипэндиум", "scholarship", "тэтгэлэг"),
      w("bekommen – bekam", "бэкоммэн – бэкаам", "to receive – received", "авах – авсан"),
      w("verlassen", "фэрлассэн", "to leave (a place)", "орхих, гарч явах"),
      w("verstehen – verstand", "фэрштээн – фэрштанд", "to understand – understood", "ойлгох – ойлгосон"),
      w("kaum", "каум", "hardly", "бараг … үгүй"),
      w("die Stelle", "ди штэллэ", "job, position", "ажлын байр"),
    ],
    examples: [
      ex("Als ich ein Kind war, lebte meine Familie in einer Jurte.", "альс их айн кинд вар, лээптэ майнэ фамилиэ ин айнэр юртэ", "Намайг хүүхэд байхад манай гэр бүл гэрт амьдардаг байсан."),
      ex("Ich hatte vorher noch nie die Mongolei verlassen.", "их хаттэ фоорхээр нох ний ди монголай фэрлассэн", "Түүнээс өмнө би Монголоос хэзээ ч гарч байгаагүй байсан."),
      ex("Ich verstand die Leute kaum.", "их фэрштанд ди лойтэ каум", "Би хүмүүсийг бараг ойлгодоггүй байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Why did Saraa start learning German?", "Сараа яагаад герман хэл сурч эхэлсэн бэ?"), [bi("For a scholarship", "Тэтгэлэг авахын тулд"), bi("For a holiday", "Аялалд явахын тулд"), bi("Her father wanted it", "Аав нь хүссэн")], 0),
      q("q2", bi("What was hard at first?", "Эхэндээ юу хэцүү байсан бэ?"), [bi("The food", "Хоол"), bi("Finding a flat", "Байр олох"), bi("Understanding people and the grey weather", "Хүмүүсийг ойлгох, бүрхэг цаг агаар")], 2),
      q("q3", bi("“Ich hatte noch nie die Mongolei verlassen” means…", "“Ich hatte noch nie die Mongolei verlassen” гэдэг нь…"), [bi("She often travelled", "Тэр байнга аялдаг байсан"), bi("She had never left Mongolia before", "Тэр өмнө нь Монголоос хэзээ ч гарч байгаагүй"), bi("She wants to leave Mongolia", "Тэр Монголоос явахыг хүсдэг")], 1),
      q("q4", bi("What does Saraa do today?", "Сараа одоо юу хийдэг вэ?"), [bi("She is a student", "Оюутан"), bi("She herds animals", "Мал маллдаг"), bi("She teaches German", "Герман хэл заадаг"), bi("She works as a programmer", "Программистаар ажилладаг")], 3),
    ]),
  },
);

/* ───────────── Module 2: Travel ───────────── */

const bevorNachdem = lesson(
  "bevor-und-nachdem",
  bi("Bevor and nachdem", "Bevor ба nachdem"),
  bi("Put actions in order: before and after.", "Үйлдлүүдийг дарааллаар нь хэлэх: …хаас өмнө, …сны дараа."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Before", "Өмнө"),
        bi(
          "bevor (before) starts a subordinate clause; both clauses usually use the same tense:\n\nBevor ich reise, buche ich ein Hotel. (Before I travel, I book a hotel.)\nBevor wir losfuhren, tankten wir. (Before we set off, we filled up the car.)",
          "bevor (…хаас өмнө) гишүүн өгүүлбэр эхлүүлнэ; хоёр өгүүлбэр ихэвчлэн ижил цагтай байна:\n\nBevor ich reise, buche ich ein Hotel. (Аялахаасаа өмнө би зочид буудал захиалдаг.)\nBevor wir losfuhren, tankten wir. (Хөдлөхөөсөө өмнө бид шатахуун хийсэн.)",
        ),
      ),
      text(
        bi("After: the tense shift", "Дараа: цагийн шилжилт"),
        bi(
          "nachdem (after) needs the action in its clause to be finished first, so it goes one tense back:\n\n• main clause in the present → nachdem + Perfekt: Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.\n• main clause in the past (Präteritum/Perfekt) → nachdem + Plusquamperfekt: Nachdem wir angekommen waren, gingen wir essen.",
          "nachdem (…сны дараа) өгүүлбэр дэх үйл эхлээд дууссан байх ёстой тул нэг цагаар ухарна:\n\n• гол өгүүлбэр одоо цагт → nachdem + Perfekt: Nachdem ich gefrühstückt habe, gehe ich zur Arbeit. (Өглөөний цайгаа уусны дараа ажилдаа явдаг.)\n• гол өгүүлбэр өнгөрсөн цагт → nachdem + Plusquamperfekt: Nachdem wir angekommen waren, gingen wir essen. (Хүрч ирсний дараа бид хоол идэхээр явсан.)",
        ),
      ),
      note(
        bi(
          "Don't mix up nachdem (conjunction, verb at the end) with nach (preposition + dative: nach dem Frühstück) and danach (adverb: Danach gingen wir essen).",
          "nachdem (холбоос, үйл үг төгсгөлд)-ийг nach (угтвар + Dativ: nach dem Frühstück — өглөөний цайны дараа), danach (дайвар үг: Danach gingen wir essen — Дараа нь бид хоол идэхээр явсан)-тай бүү андуур.",
        ),
      ),
    ],
    vocabulary: [
      w("bevor", "бэфоор", "before (conjunction)", "…хаас өмнө"),
      w("nachdem", "наахдээм", "after (conjunction)", "…сны дараа"),
      w("danach", "данаах", "afterwards", "дараа нь"),
      w("buchen", "буухэн", "to book", "захиалах"),
      w("losfahren", "лоосфаарэн", "to set off", "хөдлөх, гарах"),
      w("die Unterkunft", "ди унтэркунфт", "accommodation", "байрлах газар"),
      w("der Reisepass", "дэр райзэпасс", "passport", "гадаад паспорт"),
      w("das Gepäck", "дас гэпэк", "luggage", "ачаа тээш"),
    ],
    examples: [
      ex("Bevor du fliegst, musst du online einchecken.", "бэфоор ду флийгст, муст ду онлайн айнчэкэн", "Нисэхээсээ өмнө чи онлайнаар бүртгүүлэх ёстой."),
      ex("Nachdem ich das Gepäck abgegeben hatte, trank ich einen Kaffee.", "наахдээм их дас гэпэк апгэгээбэн хаттэ, транк их айнэн кафэ", "Ачаагаа өгсний дараа би кофе уусан."),
      ex("Nachdem wir angekommen sind, rufen wir dich an.", "наахдээм вирангэкоммэн зинт, руфэн вир дих ан", "Бид хүрч очсоныхоо дараа чам руу залгана."),
    ],
    quiz: quiz([
      q("q1", bi("Nachdem er gegessen ___, ging er schlafen.", "Nachdem er gegessen ___, ging er schlafen."), [bi("hat", "hat"), bi("hatte", "hatte"), bi("ist", "ist"), bi("war", "war")], 1),
      q("q2", bi("___ ich reise, packe ich meinen Koffer.", "___ ich reise, packe ich meinen Koffer."), [bi("Bevor", "Bevor"), bi("Nach", "Nach"), bi("Danach", "Danach")], 0),
      q("q3", bi("Which one is a preposition with the dative?", "Аль нь Dativ-тай угтвар вэ?"), [bi("nachdem", "nachdem"), bi("danach", "danach"), bi("nach", "nach")], 2),
      q("q4", bi("Nachdem wir angekommen ___, gingen wir ins Hotel.", "Nachdem wir angekommen ___, gingen wir ins Hotel."), [bi("hatten", "hatten"), bi("haben", "haben"), bi("sind", "sind"), bi("waren", "waren")], 3),
    ]),
  },
);

const adjDefinite = lesson(
  "adjektive-nach-der-die-das",
  bi("Adjective endings after der, die, das", "der, die, das-ийн дараах тэмдэг нэрийн нөхцөл"),
  bi("der schöne See, den alten Bahnhof, mit dem neuen Zug.", "der schöne See, den alten Bahnhof, mit dem neuen Zug."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Only two endings: -e or -en", "Зөвхөн хоёр нөхцөл: -e эсвэл -en"),
        bi(
          "After the definite article (der, die, das) and words like dieser, jeder, welcher, an adjective before a noun takes only -e or -en. The article already shows the case, so the adjective has an easy job.\n\n-e in five places: Nominative singular (der alte Bahnhof, die schöne Stadt, das neue Hotel) and Accusative feminine and neuter (die schöne Stadt, das neue Hotel).\n-en everywhere else: den alten Bahnhof (Akk. masc.), mit dem alten Bahnhof, in der schönen Stadt, die neuen Hotels (all plural).",
          "Тодорхой гишүүн (der, die, das) болон dieser, jeder, welcher зэрэг үгсийн дараа нэр үгийн өмнөх тэмдэг нэр зөвхөн -e эсвэл -en авна. Тийн ялгалыг гишүүн өөрөө харуулчихсан тул тэмдэг нэрийн үүрэг амархан.\n\n-e таван газарт: ганц тооны Nominativ (der alte Bahnhof — хуучин вокзал, die schöne Stadt — үзэсгэлэнтэй хот, das neue Hotel — шинэ зочид буудал) ба эм, саармаг хүйсийн Akkusativ (die schöne Stadt, das neue Hotel).\n-en бусад бүх газарт: den alten Bahnhof (Akk. эр), mit dem alten Bahnhof, in der schönen Stadt, die neuen Hotels (бүх олон тоо).",
        ),
      ),
      note(
        bi(
          "Quick test: if the article is der, die or das in its basic form — and not plural — use -e (except den/dem/des → -en). If the article changed (den, dem, der in dative, des) or it's plural, use -en.",
          "Хурдан шалгах арга: гишүүн нь der, die, das гэсэн үндсэн хэлбэртэй, олон тоо биш бол -e (den/dem/des бол -en). Гишүүн өөрчлөгдсөн (den, dem, Dativ-ын der, des) эсвэл олон тоо бол -en.",
        ),
      ),
    ],
    vocabulary: [
      w("der See", "дэр зээ", "lake", "нуур"),
      w("das Gebirge", "дас гэбиргэ", "mountains", "уулс, нуруу"),
      w("die Altstadt", "ди альтштат", "old town", "хуучин хот"),
      w("berühmt", "бэрюмт", "famous", "алдартай"),
      w("malerisch", "маалэриш", "picturesque", "зураг мэт сайхан"),
      w("dieser, diese, dieses", "дийзэр, дийзэ, дийзэс", "this", "энэ"),
      w("jeder, jede, jedes", "еэдэр, еэдэ, еэдэс", "every", "бүр, болгон"),
      w("die Aussicht", "ди аусзихт", "view", "үзэмж"),
    ],
    examples: [
      ex("Der kleine See liegt in den Alpen.", "дэр кляйнэ зээ лийгт ин дэн альпэн", "Жижиг нуур Альпийн нуруунд оршдог."),
      ex("Wir besuchen die berühmte Altstadt.", "вир бэзуухэн ди бэрюмтэ альтштат", "Бид алдартай хуучин хотыг үзнэ."),
      ex("Ich fahre mit dem neuen Zug nach München.", "их фаарэ мит дэм нойэн цуг нах мюнхэн", "Би шинэ галт тэргээр Мюнхен явна."),
      ex("Die alten Häuser sind sehr malerisch.", "ди альтэн хойзэр зинт зээр маалэриш", "Хуучин байшингууд их сайхан харагддаг."),
    ],
    quiz: quiz([
      q("q1", bi("Ich sehe den ___ Berg.", "Ich sehe den ___ Berg."), [bi("hohe", "hohe"), bi("hohen", "hohen"), bi("hoher", "hoher")], 1),
      q("q2", bi("Das ___ Hotel ist teuer.", "Das ___ Hotel ist teuer."), [bi("neue", "neue"), bi("neuen", "neuen"), bi("neues", "neues")], 0),
      q("q3", bi("in der ___ Stadt", "in der ___ Stadt"), [bi("schöne", "schöne"), bi("schöner", "schöner"), bi("schönen", "schönen")], 2),
      q("q4", bi("die ___ Häuser (plural)", "die ___ Häuser (олон тоо)"), [bi("alte", "alte"), bi("altes", "altes"), bi("alter", "alter"), bi("alten", "alten")], 3),
    ]),
  },
);

const adjIndefinite = lesson(
  "adjektive-nach-ein-und-kein",
  bi("Adjective endings after ein and kein", "ein, kein-ий дараах тэмдэг нэрийн нөхцөл"),
  bi("ein großer Koffer, ein kleines Zimmer, keine gute Idee.", "ein großer Koffer, ein kleines Zimmer, keine gute Idee."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("The adjective shows the gender", "Тэмдэг нэр хүйсийг харуулна"),
        bi(
          "ein has no ending in three places (ein Koffer, ein Zimmer — nominative masc. and neuter, accusative neuter). There the adjective must show the gender itself:\n\nein großer Koffer (masc.), ein kleines Zimmer (neut.), eine schöne Reise (fem.)\n\nAccusative: einen großen Koffer, ein kleines Zimmer, eine schöne Reise\nDative: mit einem großen Koffer, in einem kleinen Zimmer, nach einer schönen Reise\nPlural with kein / mein: keine guten Ideen, meine neuen Schuhe.",
          "ein гурван газарт нөхцөлгүй (ein Koffer, ein Zimmer — эр, саармаг хүйсийн Nominativ, саармаг хүйсийн Akkusativ). Тэнд тэмдэг нэр өөрөө хүйсийг харуулах ёстой:\n\nein großer Koffer (эр — том чемодан), ein kleines Zimmer (саармаг — жижиг өрөө), eine schöne Reise (эм — сайхан аялал)\n\nAkkusativ: einen großen Koffer, ein kleines Zimmer, eine schöne Reise\nDativ: mit einem großen Koffer, in einem kleinen Zimmer, nach einer schönen Reise\nkein / mein-тэй олон тоо: keine guten Ideen, meine neuen Schuhe.",
        ),
      ),
      text(
        bi("The same pattern for possessives", "Эзэмшлийн төлөөний үгэнд ч мөн адил"),
        bi(
          "mein, dein, sein, ihr, unser, euer, Ihr and kein work exactly like ein: mein alter Freund, unser neues Auto, Ihre letzte E-Mail, mit meinem besten Freund.",
          "mein, dein, sein, ihr, unser, euer, Ihr ба kein нь яг ein шиг ажиллана: mein alter Freund (миний хуучин найз), unser neues Auto (манай шинэ машин), Ihre letzte E-Mail (Таны сүүлийн имэйл), mit meinem besten Freund (хамгийн дотны найзтайгаа).",
        ),
      ),
    ],
    vocabulary: [
      w("der Koffer", "дэр коффэр", "suitcase", "чемодан"),
      w("das Doppelzimmer", "дас доппэльциммэр", "double room", "хоёр хүний өрөө"),
      w("die Reise", "ди райзэ", "trip", "аялал"),
      w("günstig", "гюнстих", "inexpensive", "хямд, ашигтай"),
      w("ruhig", "руухих", "quiet", "нам гүм"),
      w("gemütlich", "гэмюүтлих", "cosy", "тухтай, дулаахан"),
      w("die Ferienwohnung", "ди фээриэнвоонунг", "holiday flat", "амралтын түрээсийн байр"),
    ],
    examples: [
      ex("Wir suchen ein ruhiges Doppelzimmer.", "вир зуухэн айн руухигэс доппэльциммэр", "Бид нам гүм хоёр хүний өрөө хайж байна."),
      ex("Er hat einen schweren Koffer.", "эр хат айнэн швээрэн коффэр", "Түүнд хүнд чемодан байна."),
      ex("Das war eine wunderschöne Reise!", "дас вар айнэ вундэршөнэ райзэ", "Энэ үнэхээр гайхалтай аялал байлаа!"),
      ex("Wir wohnten in einer gemütlichen Ferienwohnung.", "вир воонтэн ин айнэр гэмюүтлихэн фээриэнвоонунг", "Бид тухтай амралтын байранд байрласан."),
    ],
    quiz: quiz([
      q("q1", bi("Das ist ein ___ Hotel.", "Das ist ein ___ Hotel."), [bi("günstige", "günstige"), bi("günstiges", "günstiges"), bi("günstigen", "günstigen")], 1),
      q("q2", bi("Ich habe einen ___ Koffer.", "Ich habe einen ___ Koffer."), [bi("großen", "großen"), bi("großer", "großer"), bi("große", "große")], 0),
      q("q3", bi("Das ist mein ___ Freund.", "Das ist mein ___ Freund."), [bi("alte", "alte"), bi("alten", "alten"), bi("alter", "alter")], 2),
      q("q4", bi("in einer ___ Wohnung", "in einer ___ Wohnung"), [bi("kleine", "kleine"), bi("kleiner", "kleiner"), bi("kleines", "kleines"), bi("kleinen", "kleinen")], 3),
    ]),
  },
);

const complaints = lesson(
  "beschwerden-im-hotel",
  bi("Complaining politely at a hotel", "Зочид буудалд эелдгээр гомдол гаргах"),
  bi("Describe a problem and ask for help politely.", "Асуудлаа тайлбарлаж, эелдгээр тусламж хүсэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Describe the problem", "Асуудлаа тайлбарлах"),
        bi(
          "Start politely, then say what is wrong:\n\nEntschuldigung, ich habe ein Problem mit meinem Zimmer.\nDie Heizung funktioniert nicht. / Das Fenster lässt sich nicht öffnen.\nIm Bad gibt es kein warmes Wasser.\nDas Zimmer ist leider sehr laut / nicht sauber.",
          "Эелдгээр эхэлж, дараа нь юу болохгүй байгааг хэлнэ:\n\nEntschuldigung, ich habe ein Problem mit meinem Zimmer. (Уучлаарай, миний өрөөнд асуудал гарлаа.)\nDie Heizung funktioniert nicht. (Халаалт ажиллахгүй байна.) / Das Fenster lässt sich nicht öffnen. (Цонх онгойхгүй байна.)\nIm Bad gibt es kein warmes Wasser. (Угаалгын өрөөнд халуун ус алга.)\nDas Zimmer ist leider sehr laut / nicht sauber. (Өрөө харамсалтай нь их чимээтэй / цэвэр биш байна.)",
        ),
      ),
      text(
        bi("Ask for a solution", "Шийдэл хүсэх"),
        bi(
          "Use könnten / würden — they sound much softer than the imperative (you will study these forms in Module 4):\n\nKönnten Sie bitte jemanden schicken?\nWürden Sie mir bitte ein anderes Zimmer geben?\nIch hätte gern ein ruhigeres Zimmer.\nIst es möglich, das Zimmer zu wechseln?",
          "könnten / würden хэрэглээрэй — тушаах хэлбэрээс хамаагүй зөөлөн сонсогддог (эдгээр хэлбэрийг 4-р бүлэгт үзнэ):\n\nKönnten Sie bitte jemanden schicken? (Хүн явуулж болох уу?)\nWürden Sie mir bitte ein anderes Zimmer geben? (Надад өөр өрөө өгөхгүй юу?)\nIch hätte gern ein ruhigeres Zimmer. (Илүү нам гүм өрөө авмаар байна.)\nIst es möglich, das Zimmer zu wechseln? (Өрөөгөө солих боломжтой юу?)",
        ),
      ),
    ],
    vocabulary: [
      w("die Heizung", "ди хайцунг", "heating", "халаалт"),
      w("funktionieren", "функциониирэн", "to work (machine)", "ажиллах (төхөөрөмж)"),
      w("kaputt", "капутт", "broken", "эвдэрсэн"),
      w("laut", "лаут", "noisy, loud", "чимээ ихтэй"),
      w("sauber", "заубэр", "clean", "цэвэр"),
      w("wechseln", "вэксэльн", "to change", "солих"),
      w("die Rezeption", "ди рэцэпцион", "reception", "хүлээн авах"),
      w("sich beschweren", "зих бэшвээрэн", "to complain", "гомдол гаргах"),
    ],
    examples: [
      ex("Entschuldigung, die Dusche ist kaputt.", "энтшульдигунг, ди дуушэ ист капутт", "Уучлаарай, шүршүүр эвдэрсэн байна."),
      ex("Könnten Sie bitte jemanden schicken?", "кёнтэн зи биттэ еэмандэн шиккэн?", "Хүн явуулж өгөх боломжтой юу?"),
      ex("Ist es möglich, das Zimmer zu wechseln?", "ист эс мөглих, дас циммэр цу вэксэльн?", "Өрөөгөө солих боломжтой юу?"),
    ],
    quiz: quiz([
      q("q1", bi("Which request is the most polite?", "Аль хүсэлт нь хамгийн эелдэг вэ?"), [bi("Geben Sie mir ein Zimmer!", "Geben Sie mir ein Zimmer!"), bi("Ich will ein Zimmer.", "Ich will ein Zimmer."), bi("Könnten Sie mir bitte ein anderes Zimmer geben?", "Könnten Sie mir bitte ein anderes Zimmer geben?")], 2),
      q("q2", bi("“Халаалт ажиллахгүй байна” is…", "“Халаалт ажиллахгүй байна” нь…"), [bi("Die Heizung funktioniert nicht.", "Die Heizung funktioniert nicht."), bi("Die Heizung ist sauber.", "Die Heizung ist sauber."), bi("Die Heizung ist laut.", "Die Heizung ist laut.")], 0),
      q("q3", bi("“sich beschweren” means…", "“sich beschweren” гэдэг нь…"), [bi("to book", "захиалах"), bi("to complain", "гомдол гаргах"), bi("to change", "солих")], 1),
    ]),
  },
);

const dialogStation = lesson(
  "dialog-der-zug-hat-verspaetung",
  bi("Dialogue: the train is late", "Яриа: галт тэрэг хоцорч байна"),
  bi("Deal with a delay and a missed connection at the station.", "Вокзал дээр хоцролт, суудал алдсан холболтыг шийдэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Durchsage: Achtung an Gleis 7: Der ICE nach München hat voraussichtlich 40 Minuten Verspätung.\nBat: Oh nein! Entschuldigung, können Sie mir helfen? Ich muss in Nürnberg umsteigen, aber mit 40 Minuten Verspätung verpasse ich meinen Anschluss.\nMitarbeiterin: Zeigen Sie mir bitte Ihr Ticket. … Sie haben ein Flexpreis-Ticket, also können Sie einfach den nächsten Zug nehmen.\nBat: Wann fährt der nächste Zug nach Regensburg?\nMitarbeiterin: Um 15:12 Uhr von Gleis 4. Sie kommen dann eine Stunde später an.\nBat: Bekomme ich Geld zurück?\nMitarbeiterin: Ab 60 Minuten Verspätung am Ziel bekommen Sie einen Teil des Fahrpreises zurück. Das können Sie online beantragen.\nBat: Vielen Dank für die Hilfe!",
          "Зарлал: Анхаар, 7-р зам: Мюнхен явах ICE галт тэрэг ойролцоогоор 40 минут хоцорно.\nBat: Ёо! Уучлаарай, надад тусалж болох уу? Би Нюрнбергт сууж солих ёстой, гэхдээ 40 минут хоцорвол дараагийн галт тэргээсээ хоцорно.\nАжилтан: Тасалбараа үзүүлнэ үү. … Танд Flexpreis тасалбар байна, тиймээс дараагийн галт тэргэнд шууд сууж болно.\nBat: Регенсбург явах дараагийн галт тэрэг хэдэн цагт явах вэ?\nАжилтан: 15:12-т 4-р замаас. Тэгвэл та нэг цагийн дараа хүрнэ.\nBat: Мөнгөө буцааж авах уу?\nАжилтан: Очих газартаа 60 минутаас дээш хоцорвол тасалбарын үнийн тодорхой хэсгийг буцааж авна. Үүнийг онлайнаар хүсэлт гаргаж болно.\nBat: Тусалсанд маш их баярлалаа!",
        ),
      ),
      note(
        bi(
          "In Germany, train passengers have rights when trains are late: from 60 minutes delay at the destination there is partial compensation. The details can change, so always check the current rules of the railway company.",
          "Германд галт тэрэг хоцорвол зорчигчид эрхтэй: очих газартаа 60 минутаас дээш хоцорвол хэсэгчилсэн нөхөн төлбөр олгодог. Нарийн дүрэм өөрчлөгдөж болох тул төмөр замын компанийн одоогийн журмыг үргэлж шалгаарай.",
        ),
      ),
    ],
    vocabulary: [
      w("die Verspätung", "ди фэршпээтунг", "delay", "хоцролт"),
      w("das Gleis", "дас глайс", "platform, track", "зам, платформ"),
      w("umsteigen", "умштайгэн", "to change trains", "сууж солих"),
      w("der Anschluss", "дэр аншлусс", "connection", "дараагийн холболт (галт тэрэг)"),
      w("die Durchsage", "ди дурхзаагэ", "announcement", "зарлал"),
      w("voraussichtlich", "форауззихтлих", "expected, probably", "ойролцоогоор, төлөвлөснөөр"),
      w("der Fahrpreis", "дэр фаарпрайс", "fare", "зорчих үнэ"),
      w("beantragen", "бэантраагэн", "to apply for", "хүсэлт гаргах"),
    ],
    examples: [
      ex("Der Zug hat 40 Minuten Verspätung.", "дэр цуг хат фиирцих минуутэн фэршпээтунг", "Галт тэрэг 40 минут хоцорч байна."),
      ex("Ich muss in Nürnberg umsteigen.", "их мус ин нюрнбэрк умштайгэн", "Би Нюрнбергт сууж солих ёстой."),
      ex("Dann verpasse ich meinen Anschluss.", "данн фэрпассэ их майнэн аншлусс", "Тэгвэл би дараагийн галт тэргээсээ хоцорно."),
    ],
    quiz: quiz([
      q("q1", bi("How late is the ICE?", "ICE хэр хоцорч байна вэ?"), [bi("15 minutes", "15 минут"), bi("60 minutes", "60 минут"), bi("About 40 minutes", "Ойролцоогоор 40 минут")], 2),
      q("q2", bi("Where must Bat change trains?", "Бат хаана сууж солих ёстой вэ?"), [bi("In Nürnberg", "Нюрнбергт"), bi("In Munich", "Мюнхенд"), bi("In Regensburg", "Регенсбургт")], 0),
      q("q3", bi("“der Anschluss” here means…", "Энд “der Anschluss” гэдэг нь…"), [bi("the ticket", "тасалбар"), bi("the connecting train", "дараагийн холболтын галт тэрэг"), bi("the platform", "платформ"), bi("the delay", "хоцролт")], 1),
      q("q4", bi("When does Bat get part of the fare back?", "Бат хэзээ зорчих үнийн хэсгийг буцааж авах вэ?"), [bi("Always", "Үргэлж"), bi("Never", "Хэзээ ч үгүй"), bi("From 10 minutes delay", "10 минут хоцорвол"), bi("From 60 minutes delay at the destination", "Очих газартаа 60 минутаас дээш хоцорвол")], 3),
    ]),
  },
);

/* ───────────── Module 3: Work and applications ───────────── */

const infinitivZu = lesson(
  "infinitiv-mit-zu",
  bi("The infinitive with zu", "zu-тэй үндсэн хэлбэр"),
  bi("Es ist wichtig, pünktlich zu sein. Ich versuche, mehr zu lernen.", "Es ist wichtig, pünktlich zu sein. Ich versuche, mehr zu lernen."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("When do you need zu?", "zu хэзээ хэрэгтэй вэ?"),
        bi(
          "After many verbs, adjectives and nouns, a second verb comes at the end with zu:\n\n• verbs: versuchen, vergessen, anfangen, aufhören, vorhaben, beginnen, sich freuen, hoffen — Ich habe vergessen, dich anzurufen.\n• es ist + adjective: Es ist wichtig / schwer / leicht, … zu … — Es ist schwer, eine Wohnung zu finden.\n• nouns: Ich habe keine Zeit / Lust / Angst, … zu … — Ich habe keine Lust, heute zu kochen.\n\nNo zu after modal verbs (können, müssen, wollen…) or after werden: Ich kann gut kochen.",
          "Олон үйл үг, тэмдэг нэр, нэр үгийн дараа хоёр дахь үйл үг төгсгөлдөө zu-тэй ирнэ:\n\n• үйл үг: versuchen (оролдох), vergessen (мартах), anfangen (эхлэх), aufhören (болих), vorhaben (төлөвлөх), beginnen (эхлэх), sich freuen (баярлах), hoffen (найдах) — Ich habe vergessen, dich anzurufen. (Чам руу залгахаа мартчихлаа.)\n• es ist + тэмдэг нэр: Es ist wichtig / schwer / leicht, … zu … — Es ist schwer, eine Wohnung zu finden. (Байр олох хэцүү.)\n• нэр үг: Ich habe keine Zeit / Lust / Angst, … zu … — Ich habe keine Lust, heute zu kochen. (Өнөөдөр хоол хиймээр санагдахгүй байна.)\n\nМодаль үйл үг (können, müssen, wollen…), werden-ийн дараа zu хэрэглэхгүй: Ich kann gut kochen.",
        ),
      ),
      text(
        bi("Separable verbs", "Салдаг угтвартай үйл үг"),
        bi(
          "With separable verbs, zu goes between the prefix and the verb, written as one word: anrufen → anzurufen, einkaufen → einzukaufen, aufstehen → aufzustehen. Es ist schwer, früh aufzustehen.",
          "Салдаг угтвартай үйл үгэнд zu угтвар ба үйл үгийн дунд орж, нэг үг болж бичигдэнэ: anrufen → anzurufen, einkaufen → einzukaufen, aufstehen → aufzustehen. Es ist schwer, früh aufzustehen. (Эрт босох хэцүү.)",
        ),
      ),
    ],
    vocabulary: [
      w("versuchen", "фэрзуухэн", "to try", "оролдох"),
      w("vorhaben", "фоорхаабэн", "to plan, intend", "төлөвлөх, санаархах"),
      w("aufhören", "ауфхөрэн", "to stop", "болих, зогсох"),
      w("hoffen", "хоффэн", "to hope", "найдах"),
      w("Lust haben", "луст хаабэн", "to feel like", "хүсэл байх, …маар санагдах"),
      w("die Bewerbung", "ди бэвэрбунг", "job application", "ажлын өргөдөл"),
      w("die Erfahrung", "ди эрфаарунг", "experience", "туршлага"),
      w("die Möglichkeit", "ди мөглихкайт", "opportunity", "боломж"),
    ],
    examples: [
      ex("Ich versuche, jeden Tag Deutsch zu sprechen.", "их фэрзуухэ, еэдэн таг дойч цу шпрэхэн", "Би өдөр бүр герман хэлээр ярихыг хичээдэг."),
      ex("Ich habe vor, mich bei Siemens zu bewerben.", "их хаабэ фоор, мих бай зиймэнс цу бэвэрбэн", "Би Сименс компанид өргөдөл өгөхөөр төлөвлөж байна."),
      ex("Es ist wichtig, Erfahrung zu sammeln.", "эс ист вихтих, эрфаарунг цу заммэльн", "Туршлага хуримтлуулах нь чухал."),
      ex("Vergiss nicht, morgen einzukaufen!", "фэргис нихт, морген айнцукауфэн!", "Маргааш дэлгүүр орохоо бүү мартаарай!"),
    ],
    quiz: quiz([
      q("q1", bi("Es ist schwer, früh ___.", "Es ist schwer, früh ___."), [bi("zu aufstehen", "zu aufstehen"), bi("aufzustehen", "aufzustehen"), bi("aufstehen", "aufstehen")], 1),
      q("q2", bi("Which sentence is WRONG?", "Аль өгүүлбэр БУРУУ вэ?"), [bi("Ich kann zu schwimmen.", "Ich kann zu schwimmen."), bi("Ich versuche zu schwimmen.", "Ich versuche zu schwimmen."), bi("Ich habe Lust zu schwimmen.", "Ich habe Lust zu schwimmen.")], 0),
      q("q3", bi("Ich habe keine Zeit, ___.", "Ich habe keine Zeit, ___."), [bi("dich besuchen", "dich besuchen"), bi("zu dich besuchen", "zu dich besuchen"), bi("dich zu besuchen", "dich zu besuchen")], 2),
    ]),
  },
);

const umZuDamit = lesson(
  "um-zu-und-damit",
  bi("Um … zu and damit: saying why", "Um … zu ба damit: зорилгоо хэлэх"),
  bi("Two ways to express a purpose — and when to use which.", "Зорилго илэрхийлэх хоёр арга ба аль нь хэзээ хэрэглэгдэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Same person → um … zu", "Нэг хүн → um … zu"),
        bi(
          "When the subject of both parts is the same person, use um … zu + infinitive at the end:\n\nIch lerne Deutsch, um in Deutschland zu arbeiten. (I learn German in order to work in Germany — I learn, I work.)\nUm eine gute Stelle zu finden, braucht man Erfahrung.",
          "Хоёр хэсгийн үйлдэгч нэг хүн бол um … zu + төгсгөлд үндсэн хэлбэр хэрэглэнэ:\n\nIch lerne Deutsch, um in Deutschland zu arbeiten. (Би Германд ажиллахын тулд герман хэл сурч байна — би сурна, би ажиллана.)\nUm eine gute Stelle zu finden, braucht man Erfahrung. (Сайн ажил олохын тулд туршлага хэрэгтэй.)",
        ),
      ),
      text(
        bi("Different people → damit", "Өөр хүмүүс → damit"),
        bi(
          "When the subjects are different, use damit + a full subordinate clause (verb at the end):\n\nIch erkläre es langsam, damit du es verstehst. (I explain it slowly so that you understand — I explain, you understand.)\nDie Firma bietet Kurse an, damit die Mitarbeiter sich weiterbilden.\n\ndamit is also possible with the same subject, but um … zu sounds more natural there.",
          "Үйлдэгчид өөр бол damit + бүтэн гишүүн өгүүлбэр (үйл үг төгсгөлд):\n\nIch erkläre es langsam, damit du es verstehst. (Чамайг ойлгохын тулд би удаан тайлбарлая — би тайлбарлана, чи ойлгоно.)\nDie Firma bietet Kurse an, damit die Mitarbeiter sich weiterbilden. (Ажилтнууд мэргэжлээ дээшлүүлэхийн тулд компани сургалт санал болгодог.)\n\nНэг үйлдэгчтэй үед ч damit боломжтой, гэхдээ um … zu илүү байгалийн сонсогдоно.",
        ),
      ),
      note(
        bi(
          "The question for both is Wozu? or Warum? — Wozu brauchst du das Zertifikat? Um mich zu bewerben.",
          "Хоёуланд нь асуух үг нь Wozu? (Юуны тулд?) эсвэл Warum? — Wozu brauchst du das Zertifikat? (Чамд гэрчилгээ юунд хэрэгтэй вэ?) Um mich zu bewerben. (Өргөдөл өгөхийн тулд.)",
        ),
      ),
    ],
    vocabulary: [
      w("um … zu", "ум … цу", "in order to", "…хын тулд (нэг үйлдэгч)"),
      w("damit", "даамит", "so that", "…хын тулд (өөр үйлдэгч)"),
      w("wozu?", "воцу?", "what for?", "юуны тулд?"),
      w("sich weiterbilden", "зих вайтэрбильдэн", "to do further training", "мэргэжлээ дээшлүүлэх"),
      w("das Zertifikat", "дас цэртификаат", "certificate", "гэрчилгээ"),
      w("der Arbeitgeber", "дэр арбайтгээбэр", "employer", "ажил олгогч"),
      w("der Mitarbeiter", "дэр миттарбайтэр", "employee, colleague", "ажилтан"),
      w("anbieten", "анбийтэн", "to offer", "санал болгох"),
    ],
    examples: [
      ex("Ich mache einen Kurs, um mein Deutsch zu verbessern.", "их махэ айнэн курс, ум майн дойч цу фэрбэссэрн", "Би герман хэлээ сайжруулахын тулд курст сууж байна."),
      ex("Ich spreche langsam, damit alle mich verstehen.", "их шпрэхэ лангзаам, даамит аллэ мих фэрштээн", "Бүгд намайг ойлгохын тулд би удаан ярьж байна."),
      ex("Wozu brauchst du das B1-Zertifikat?", "воцу браухст ду дас бээ-айнс-цэртификаат?", "Чамд B1 гэрчилгээ юунд хэрэгтэй вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich spare Geld, ___ ein Auto zu kaufen.", "Ich spare Geld, ___ ein Auto zu kaufen."), [bi("damit", "damit"), bi("um", "um"), bi("weil", "weil")], 1),
      q("q2", bi("Ich erkläre es dir, ___ du es verstehst.", "Ich erkläre es dir, ___ du es verstehst."), [bi("um", "um"), bi("zu", "zu"), bi("damit", "damit")], 2),
      q("q3", bi("Why is “damit” needed in: Die Eltern arbeiten viel, damit die Kinder studieren können?", "“Die Eltern arbeiten viel, damit die Kinder studieren können” өгүүлбэрт яагаад “damit” хэрэгтэй вэ?"), [bi("The subjects are different", "Үйлдэгчид өөр"), bi("It is the past", "Өнгөрсөн цаг учраас"), bi("There is a modal verb", "Модаль үйл үг байгаа учраас")], 0),
      q("q4", bi("___ brauchst du das Zertifikat?", "___ brauchst du das Zertifikat?"), [bi("Damit", "Damit"), bi("Um", "Um"), bi("Wo", "Wo"), bi("Wozu", "Wozu")], 3),
    ]),
  },
);

const relativNomAkk = lesson(
  "relativsaetze-nominativ-akkusativ",
  bi("Relative clauses: der, den, das, die", "Харьцангуй өгүүлбэр: der, den, das, die"),
  bi("Describe people and things: der Kollege, der aus Wien kommt.", "Хүн, зүйлийг тодорхойлох: der Kollege, der aus Wien kommt."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("What is a relative clause?", "Харьцангуй өгүүлбэр гэж юу вэ?"),
        bi(
          "A relative clause gives more information about a noun. It begins with a relative pronoun and the verb goes to the end. In English: the colleague who comes from Vienna. In German: der Kollege, der aus Wien kommt.\n\nThe relative pronoun has the gender and number of the noun it refers to (der Kollege → der; die Firma → die; das Büro → das; die Kollegen → die), but its case depends on its role inside the relative clause.",
          "Харьцангуй өгүүлбэр нь нэр үгийн талаар нэмэлт мэдээлэл өгдөг. Харьцангуй төлөөний үгээр эхэлж, үйл үг төгсгөлд орно. Монголоор: Венээс ирсэн хамт ажиллагч. Германаар: der Kollege, der aus Wien kommt.\n\nХарьцангуй төлөөний үг нь заасан нэр үгийнхээ хүйс, тоог авна (der Kollege → der; die Firma → die; das Büro → das; die Kollegen → die), харин тийн ялгал нь харьцангуй өгүүлбэр доторх үүргээс хамаарна.",
        ),
      ),
      text(
        bi("Nominative and accusative", "Nominativ ба Akkusativ"),
        bi(
          "Nominative (it is the subject): der / die / das / die (plural)\nDer Mann, der dort steht, ist mein Chef.\n\nAccusative (it is the object): den / die / das / die\nDer Mann, den ich gestern getroffen habe, ist mein Chef. (I met him → den)\n\nOnly the masculine changes: der → den. Always put a comma before the relative pronoun.",
          "Nominativ (үйлдэгч болж байна): der / die / das / die (олон тоо)\nDer Mann, der dort steht, ist mein Chef. (Тэнд зогсож байгаа эрэгтэй бол миний дарга.)\n\nAkkusativ (тусагдахуун болж байна): den / die / das / die\nDer Mann, den ich gestern getroffen habe, ist mein Chef. (Өчигдөр миний уулзсан эрэгтэй бол миний дарга. — би түүнтэй уулзсан → den)\n\nЗөвхөн эр хүйс өөрчлөгдөнө: der → den. Харьцангуй төлөөний үгийн өмнө үргэлж таслал тавина.",
        ),
      ),
    ],
    vocabulary: [
      w("der Chef / die Chefin", "дэр шэф / ди шэфин", "boss", "дарга"),
      w("der Kollege / die Kollegin", "дэр коллээгэ / ди коллээгин", "colleague", "хамт ажиллагч"),
      w("die Abteilung", "ди аптайлунг", "department", "хэлтэс"),
      w("die Firma", "ди фирма", "company", "компани"),
      w("das Gehalt", "дас гэхальт", "salary", "цалин"),
      w("die Aufgabe", "ди ауфгаабэ", "task", "даалгавар, үүрэг"),
      w("verantwortlich für", "фэрантвортлих фюр", "responsible for", "…-г хариуцсан"),
    ],
    examples: [
      ex("Das ist die Kollegin, die aus Graz kommt.", "дас ист ди коллээгин, ди аус граац коммт", "Энэ бол Грацаас гаралтай хамт ажиллагч."),
      ex("Der Job, den ich gefunden habe, ist in Köln.", "дэр жоп, дэн их гэфундэн хаабэ, ист ин кёльн", "Миний олсон ажил Кёльнд байдаг."),
      ex("Das Projekt, das wir planen, beginnt im Mai.", "дас проект, дас вир плаанэн, бэгинт им май", "Бидний төлөвлөж буй төсөл тавдугаар сард эхэлнэ."),
      ex("Die Kunden, die anrufen, sprechen oft Englisch.", "ди кундэн, ди анруфэн, шпрэхэн офт энглиш", "Утасдаж буй үйлчлүүлэгчид ихэвчлэн англиар ярьдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Der Kollege, ___ neben mir sitzt, heißt Jonas.", "Der Kollege, ___ neben mir sitzt, heißt Jonas."), [bi("den", "den"), bi("der", "der"), bi("das", "das")], 1),
      q("q2", bi("Der Computer, ___ ich gekauft habe, ist schnell.", "Der Computer, ___ ich gekauft habe, ist schnell."), [bi("den", "den"), bi("der", "der"), bi("die", "die")], 0),
      q("q3", bi("Where does the verb go in a relative clause?", "Харьцангуй өгүүлбэрт үйл үг хаана ордог вэ?"), [bi("In first place", "Эхэнд"), bi("In second place", "Хоёрдугаарт"), bi("At the end", "Төгсгөлд")], 2),
      q("q4", bi("Die Firma, ___ ich arbeite, … — which word is missing for “for which”? (Die Firma, ___ ich mag)", "Die Firma, ___ ich mag, ist klein."), [bi("der", "der"), bi("den", "den"), bi("dem", "dem"), bi("die", "die")], 3),
    ]),
  },
);

const relativDat = lesson(
  "relativsaetze-dativ-und-praepositionen",
  bi("Relative clauses: dative and prepositions", "Харьцангуй өгүүлбэр: Dativ ба угтвар"),
  bi("die Frau, der ich helfe; die Firma, bei der ich arbeite.", "die Frau, der ich helfe; die Firma, bei der ich arbeite."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dative relative pronouns", "Dativ харьцангуй төлөөний үг"),
        bi(
          "When the relative pronoun is a dative object, use: dem (masc.), der (fem.), dem (neut.), denen (plural).\n\nDer Kunde, dem ich das Angebot geschickt habe, hat angerufen. (I sent the offer to him → dem)\nDie Kollegen, denen ich geholfen habe, waren sehr dankbar.",
          "Харьцангуй төлөөний үг Dativ тусагдахуун бол: dem (эр), der (эм), dem (саармаг), denen (олон тоо).\n\nDer Kunde, dem ich das Angebot geschickt habe, hat angerufen. (Миний санал илгээсэн үйлчлүүлэгч утасдсан — би түүнд илгээсэн → dem)\nDie Kollegen, denen ich geholfen habe, waren sehr dankbar. (Миний тусалсан хамт ажиллагчид их талархсан.)",
        ),
      ),
      text(
        bi("With a preposition", "Угтвартай"),
        bi(
          "If the verb needs a preposition, the preposition comes first, then the pronoun in the case the preposition requires:\n\nDie Firma, bei der ich arbeite, ist international. (bei + Dativ)\nDer Kollege, mit dem ich das Büro teile, ist nett. (mit + Dativ)\nDas Projekt, für das ich verantwortlich bin, ist wichtig. (für + Akkusativ)\n\nFor places you can also use wo: Die Stadt, in der / wo ich wohne, ist klein.",
          "Үйл үг угтвар шаарддаг бол угтвар эхэлж, дараа нь тэр угтварын шаардсан тийн ялгалтай төлөөний үг орно:\n\nDie Firma, bei der ich arbeite, ist international. (Миний ажилладаг компани олон улсын компани. — bei + Dativ)\nDer Kollege, mit dem ich das Büro teile, ist nett. (Миний өрөө хуваалцдаг хамт ажиллагч сайхан хүн. — mit + Dativ)\nDas Projekt, für das ich verantwortlich bin, ist wichtig. (Миний хариуцсан төсөл чухал. — für + Akkusativ)\n\nГазрын хувьд wo ч бас хэрэглэж болно: Die Stadt, in der / wo ich wohne, ist klein. (Миний амьдардаг хот жижиг.)",
        ),
      ),
      note(
        bi(
          "In English the preposition can go to the end (the company I work for). In German that is impossible: it must stand before the relative pronoun.",
          "Англи хэлэнд угтвар төгсгөлд орж болдог (the company I work for). Герман хэлэнд энэ боломжгүй: угтвар заавал харьцангуй төлөөний үгийн өмнө байна.",
        ),
      ),
    ],
    vocabulary: [
      w("denen", "дээнэн", "to whom / which (dative plural)", "тэдэнд (Dativ олон тоо)"),
      w("der Kunde / die Kundin", "дэр кундэ / ди кундин", "customer", "үйлчлүүлэгч"),
      w("das Angebot", "дас ангэбоот", "offer", "санал"),
      w("teilen", "тайлэн", "to share", "хуваалцах"),
      w("dankbar", "данкбаар", "grateful", "талархсан"),
      w("das Team", "дас тийм", "team", "баг"),
      w("zusammenarbeiten", "цузаммэнарбайтэн", "to work together", "хамтран ажиллах"),
    ],
    examples: [
      ex("Das ist die Chefin, der ich die E-Mail geschrieben habe.", "дас ист ди шэфин, дээр их ди ий-мэйл гэшрийбэн хаабэ", "Энэ бол миний имэйл бичсэн дарга."),
      ex("Das Team, mit dem ich zusammenarbeite, ist sehr jung.", "дас тийм, мит дэм их цузаммэнарбайтэ, ист зээр юнг", "Миний хамтран ажилладаг баг их залуу."),
      ex("Die Leute, denen ich vertraue, sind meine Freunde.", "ди лойтэ, дээнэн их фэртрауэ, зинт майнэ фройндэ", "Миний итгэдэг хүмүүс бол миний найзууд."),
    ],
    quiz: quiz([
      q("q1", bi("Die Kollegen, ___ ich helfe, …", "Die Kollegen, ___ ich helfe, …"), [bi("die", "die"), bi("dem", "dem"), bi("denen", "denen")], 2),
      q("q2", bi("Die Firma, bei ___ ich arbeite, …", "Die Firma, bei ___ ich arbeite, …"), [bi("der", "der"), bi("die", "die"), bi("dem", "dem")], 0),
      q("q3", bi("Der Kollege, mit ___ ich spreche, …", "Der Kollege, mit ___ ich spreche, …"), [bi("den", "den"), bi("dem", "dem"), bi("der", "der")], 1),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("Die Firma, die ich arbeite bei, …", "Die Firma, die ich arbeite bei, …"), bi("Die Firma, der ich bei arbeite, …", "Die Firma, der ich bei arbeite, …"), bi("Die Firma, bei der ich arbeite, …", "Die Firma, bei der ich arbeite, …")], 2),
    ]),
  },
);

const dialogInterview = lesson(
  "dialog-das-vorstellungsgespraech",
  bi("Dialogue: the job interview", "Яриа: ажлын ярилцлага"),
  bi("Talk about your experience, strengths and plans.", "Туршлага, давуу тал, төлөвлөгөөгөө ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Frau Weber: Guten Tag, Herr Ganbold. Bitte nehmen Sie Platz. Erzählen Sie uns etwas über sich.\nGanbold: Gern. Ich habe in Ulaanbaatar Maschinenbau studiert und danach vier Jahre bei einer Bergbaufirma gearbeitet. Dort war ich für die Wartung der Maschinen verantwortlich.\nFrau Weber: Warum möchten Sie bei uns arbeiten?\nGanbold: Ihre Firma ist bekannt für moderne Technik, und ich möchte mich weiterentwickeln. Außerdem habe ich vor, langfristig in Deutschland zu bleiben.\nFrau Weber: Was sind Ihre Stärken?\nGanbold: Ich arbeite gern im Team, bin zuverlässig und lerne schnell. Um mein Deutsch zu verbessern, mache ich gerade einen B1-Kurs.\nFrau Weber: Und Ihre Schwächen?\nGanbold: Manchmal bin ich zu ungeduldig, aber ich arbeite daran.\nFrau Weber: Haben Sie noch Fragen an uns?\nGanbold: Ja — wie sieht die Einarbeitung aus?\nFrau Weber: In den ersten zwei Wochen arbeiten Sie mit einem erfahrenen Kollegen zusammen.",
          "Хатагтай Вебер: Сайн байна уу, ноён Ганболд. Сууна уу. Өөрийнхөө тухай ярина уу.\nGanbold: За. Би Улаанбаатарт машин механикийн инженерээр сурч, дараа нь уул уурхайн компанид дөрвөн жил ажилласан. Тэнд машин тоног төхөөрөмжийн засвар үйлчилгээг хариуцаж байсан.\nХатагтай Вебер: Яагаад манайд ажиллахыг хүсэж байна вэ?\nGanbold: Танай компани орчин үеийн технологиороо алдартай, би өөрийгөө хөгжүүлэхийг хүсэж байна. Мөн Германд урт хугацаанд үлдэхээр төлөвлөж байна.\nХатагтай Вебер: Таны давуу тал юу вэ?\nGanbold: Би багаар ажиллах дуртай, найдвартай, хурдан сурдаг. Герман хэлээ сайжруулахын тулд одоо B1 курст сурч байна.\nХатагтай Вебер: Сул тал тань?\nGanbold: Заримдаа хэтэрхий тэвчээргүй байдаг, гэхдээ үүн дээрээ ажиллаж байгаа.\nХатагтай Вебер: Бидэнд асуух зүйл байна уу?\nGanbold: Тийм — ажилд дасан зохицох хугацаа ямар байдаг вэ?\nХатагтай Вебер: Эхний хоёр долоо хоногт та туршлагатай хамт ажиллагчтай хамт ажиллана.",
        ),
      ),
      note(
        bi(
          "In German interviews you use Sie throughout. It is normal and expected to ask your own questions at the end.",
          "Германд ажлын ярилцлагын турш Sie хэлбэрээр ярина. Төгсгөлд өөрөө асуулт асуух нь хэвийн бөгөөд хүлээгддэг зүйл.",
        ),
      ),
    ],
    vocabulary: [
      w("das Vorstellungsgespräch", "дас форштэллунгсгэшпрээх", "job interview", "ажлын ярилцлага"),
      w("Nehmen Sie Platz.", "нээмэн зи плац", "Have a seat.", "Сууна уу."),
      w("die Stärke", "ди штэркэ", "strength", "давуу тал"),
      w("die Schwäche", "ди швэхэ", "weakness", "сул тал"),
      w("zuverlässig", "цуфэрлэссих", "reliable", "найдвартай"),
      w("ungeduldig", "унгэдульдих", "impatient", "тэвчээргүй"),
      w("die Wartung", "ди вартунг", "maintenance", "засвар үйлчилгээ"),
      w("die Einarbeitung", "ди айнарбайтунг", "induction, training period", "ажилд дасан зохицох хугацаа"),
    ],
    examples: [
      ex("Erzählen Sie uns etwas über sich.", "эрцээлэн зи унс эттвас ююбэр зих", "Өөрийнхөө тухай ярина уу."),
      ex("Ich war für die Wartung verantwortlich.", "их вар фюр ди вартунг фэрантвортлих", "Би засвар үйлчилгээг хариуцаж байсан."),
      ex("Ich arbeite gern im Team und bin zuverlässig.", "их арбайтэ гэрн им тийм унт бин цуфэрлэссих", "Би багаар ажиллах дуртай, найдвартай."),
    ],
    quiz: quiz([
      q("q1", bi("What was Ganbold responsible for?", "Ганболд юуг хариуцаж байсан бэ?"), [bi("Sales", "Борлуулалт"), bi("Maintenance of machines", "Машин тоног төхөөрөмжийн засвар"), bi("Teaching", "Багшлах")], 1),
      q("q2", bi("Why does he do a B1 course?", "Тэр яагаад B1 курст суудаг вэ?"), [bi("To improve his German", "Герман хэлээ сайжруулахын тулд"), bi("To meet friends", "Найзуудтай уулзахын тулд"), bi("Because the boss wants it", "Дарга нь хүссэн учраас")], 0),
      q("q3", bi("What is his weakness?", "Түүний сул тал юу вэ?"), [bi("He is unreliable", "Найдваргүй"), bi("He learns slowly", "Удаан сурдаг"), bi("He is sometimes impatient", "Заримдаа тэвчээргүй")], 2),
      q("q4", bi("What happens in the first two weeks?", "Эхний хоёр долоо хоногт юу болох вэ?"), [bi("He works alone", "Ганцаараа ажиллана"), bi("He goes on holiday", "Амралтаа авна"), bi("He takes an exam", "Шалгалт өгнө"), bi("He works with an experienced colleague", "Туршлагатай хамт ажиллагчтай ажиллана")], 3),
    ]),
  },
);

/* ───────────── Module 4: Health ───────────── */

const symptoms = lesson(
  "beim-arzt-beschwerden",
  bi("At the doctor's: symptoms", "Эмчид: зовуурь"),
  bi("Describe symptoms and say since when you have them.", "Зовуураа тайлбарлаж, хэзээнээс эхэлснийг хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("What's wrong?", "Юу өвдөж байна?"),
        bi(
          "The doctor asks: Was fehlt Ihnen? / Welche Beschwerden haben Sie? You answer:\n\nIch habe Kopfschmerzen / Halsschmerzen / Bauchschmerzen / Fieber / Husten / Schnupfen.\nMir ist schlecht / schwindlig. (dative: mir!)\nMein Rücken tut weh. / Meine Füße tun weh. (wehtun + dative person: Mir tut der Kopf weh.)",
          "Эмч асууна: Was fehlt Ihnen? (Танд юу болов?) / Welche Beschwerden haben Sie? (Ямар зовуурь байна?) Та хариулна:\n\nIch habe Kopfschmerzen (толгой өвдөж байна) / Halsschmerzen (хоолой өвдөж байна) / Bauchschmerzen (гэдэс өвдөж байна) / Fieber (халуурч байна) / Husten (ханиалгаж байна) / Schnupfen (ханиад хүрсэн, нус гоожиж байна).\nMir ist schlecht / schwindlig. (Дотор муухайрч / толгой эргэж байна. — Dativ: mir!)\nMein Rücken tut weh. (Нуруу өвдөж байна.) / Meine Füße tun weh. (Хөл өвдөж байна.) (wehtun + Dativ хүн: Mir tut der Kopf weh.)",
        ),
      ),
      text(
        bi("Since when? — seit + dative", "Хэзээнээс? — seit + Dativ"),
        bi(
          "German uses the PRESENT with seit for something that started in the past and is still going on: Ich habe seit drei Tagen Fieber. (I have had a fever for three days.) Seit gestern / seit einer Woche / seit dem Wochenende.",
          "Өнгөрсөнд эхэлж одоо ч үргэлжилж буй зүйлийг герман хэлэнд seit-тэй ОДОО цагаар хэлдэг: Ich habe seit drei Tagen Fieber. (Би гурван хоног халуурч байна.) Seit gestern (өчигдрөөс хойш) / seit einer Woche (долоо хоногийн өмнөөс) / seit dem Wochenende (амралтын өдрөөс хойш).",
        ),
      ),
      note(
        bi(
          "If you are ill and cannot work, the doctor gives you a sick note (Krankschreibung / Arbeitsunfähigkeitsbescheinigung). Many employers need it from the fourth day of illness, some from the first.",
          "Өвдөж ажиллах боломжгүй бол эмч танд өвчний хуудас (Krankschreibung / Arbeitsunfähigkeitsbescheinigung) өгнө. Олон ажил олгогч үүнийг өвчний дөрөв дэх өдрөөс, заримынх нь эхний өдрөөс шаарддаг.",
        ),
      ),
    ],
    vocabulary: [
      w("die Kopfschmerzen", "ди копфшмэрцэн", "headache", "толгой өвдөх"),
      w("das Fieber", "дас фийбэр", "fever", "халуурах"),
      w("der Husten", "дэр хуустэн", "cough", "ханиалга"),
      w("wehtun", "вээтуун", "to hurt", "өвдөх"),
      w("schwindlig", "швиндлих", "dizzy", "толгой эргэх"),
      w("die Beschwerden", "ди бэшвээрдэн", "symptoms, complaints", "зовуурь"),
      w("das Rezept", "дас рэцэпт", "prescription", "эмийн жор"),
      w("die Krankschreibung", "ди кранкшрайбунг", "sick note", "өвчний хуудас"),
      w("die Versichertenkarte", "ди фэрзихэртэнкартэ", "health insurance card", "эрүүл мэндийн даатгалын карт"),
    ],
    examples: [
      ex("Ich habe seit drei Tagen Fieber.", "их хаабэ зайт драй таагэн фийбэр", "Би гурван хоног халуурч байна."),
      ex("Mir tut der Hals weh.", "миир туут дэр хальс вээ", "Миний хоолой өвдөж байна."),
      ex("Brauche ich eine Krankschreibung?", "браухэ их айнэ кранкшрайбунг?", "Надад өвчний хуудас хэрэгтэй юу?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich habe ___ zwei Tagen Husten.", "Ich habe ___ zwei Tagen Husten."), [bi("vor", "vor"), bi("seit", "seit"), bi("für", "für")], 1),
      q("q2", bi("___ ist schlecht.", "___ ist schlecht."), [bi("Mir", "Mir"), bi("Ich", "Ich"), bi("Mich", "Mich")], 0),
      q("q3", bi("“die Krankschreibung” is…", "“die Krankschreibung” гэдэг нь…"), [bi("a prescription", "эмийн жор"), bi("an insurance card", "даатгалын карт"), bi("a sick note", "өвчний хуудас")], 2),
    ]),
  },
);

const konjWuerde = lesson(
  "konjunktiv-ii-mit-wuerde",
  bi("Konjunktiv II with würde", "würde-тэй Konjunktiv II"),
  bi("Talk about wishes and imagined situations: Ich würde gern…", "Хүсэл, төсөөлсөн нөхцөлийн тухай ярих: Ich würde gern…"),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Not real, but wished or imagined", "Бодит биш, хүссэн эсвэл төсөөлсөн"),
        bi(
          "The Konjunktiv II is the form for things that are not real: wishes, dreams, polite requests and advice. For most verbs you form it with würde + infinitive at the end:\n\nich würde, du würdest, er/sie/es würde, wir würden, ihr würdet, sie/Sie würden\n\nIch würde gern mehr Sport machen. (I would like to do more sport.)\nAn deiner Stelle würde ich zum Arzt gehen. (If I were you, I'd go to the doctor.)",
          "Konjunktiv II бол бодит бус зүйлийн хэлбэр: хүсэл, мөрөөдөл, эелдэг хүсэлт, зөвлөгөө. Ихэнх үйл үгэнд würde + төгсгөлд үндсэн хэлбэрээр үүсгэнэ:\n\nich würde, du würdest, er/sie/es würde, wir würden, ihr würdet, sie/Sie würden\n\nIch würde gern mehr Sport machen. (Би илүү их спортоор хичээллэмээр байна.)\nAn deiner Stelle würde ich zum Arzt gehen. (Би чиний оронд байсан бол эмчид очих байсан.)",
        ),
      ),
      text(
        bi("Polite requests", "Эелдэг хүсэлт"),
        bi(
          "Würden Sie bitte das Fenster öffnen? sounds much more polite than Öffnen Sie das Fenster! The same in a doctor's office: Würden Sie mir bitte etwas gegen die Schmerzen verschreiben?",
          "Würden Sie bitte das Fenster öffnen? (Цонх онгойлгож өгөхгүй юу?) нь Öffnen Sie das Fenster! (Цонх онгойлго!)-оос хамаагүй эелдэг. Эмчид ч мөн адил: Würden Sie mir bitte etwas gegen die Schmerzen verschreiben? (Өвдөлтийн эсрэг эм бичиж өгөхгүй юу?)",
        ),
      ),
      note(
        bi(
          "würde comes from werden. Compare: Ich werde gesund. (I will get well — real future) / Ich würde gern gesünder leben. (I'd like to live healthier — a wish).",
          "würde нь werden-ээс гаралтай. Харьцуул: Ich werde gesund. (Би эдгэнэ — бодит ирээдүй) / Ich würde gern gesünder leben. (Би илүү эрүүл амьдармаар байна — хүсэл).",
        ),
      ),
    ],
    vocabulary: [
      w("würde gern", "вюрдэ гэрн", "would like to", "…маар байна"),
      w("an deiner Stelle", "ан дайнэр штэллэ", "if I were you", "чиний оронд байсан бол"),
      w("gesund leben", "гэзунт лээбэн", "to live healthily", "эрүүл амьдрах"),
      w("abnehmen", "апнээмэн", "to lose weight", "турах, жин хасах"),
      w("sich ausruhen", "зих аусруүэн", "to rest", "амрах"),
      w("verschreiben", "фэршрайбэн", "to prescribe", "жор бичих"),
      w("die Ernährung", "ди эрнээрунг", "diet, nutrition", "хоол тэжээл"),
    ],
    examples: [
      ex("Ich würde gern weniger Zucker essen.", "их вюрдэ гэрн вээнигэр цуккэр эссэн", "Би бага чихэр идмээр байна."),
      ex("Würden Sie bitte langsamer sprechen?", "вюрдэн зи биттэ лангзаамэр шпрэхэн?", "Арай удаан ярихгүй юу?"),
      ex("Was würdest du an meiner Stelle machen?", "вас вюрдэст ду ан майнэр штэллэ махэн?", "Чи миний оронд байсан бол юу хийх байсан бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("du ___ (Konjunktiv II of werden)", "du ___ (werden-ий Konjunktiv II)"), [bi("wirst", "wirst"), bi("würdet", "würdet"), bi("würdest", "würdest"), bi("wurdest", "wurdest")], 2),
      q("q2", bi("Which sentence is a polite request?", "Аль нь эелдэг хүсэлт вэ?"), [bi("Würden Sie mir bitte helfen?", "Würden Sie mir bitte helfen?"), bi("Helfen Sie mir!", "Helfen Sie mir!"), bi("Sie helfen mir.", "Sie helfen mir.")], 0),
      q("q3", bi("“Ich würde gern abnehmen” means…", "“Ich würde gern abnehmen” гэдэг нь…"), [bi("I lost weight", "Би турсан"), bi("I would like to lose weight", "Би жингээ хасмаар байна"), bi("I will take something", "Би ямар нэг юм авна")], 1),
    ]),
  },
);

const konjHaette = lesson(
  "konjunktiv-ii-haette-waere-koennte",
  bi("Hätte, wäre, könnte", "Hätte, wäre, könnte"),
  bi("The short Konjunktiv II forms of haben, sein and modal verbs.", "haben, sein болон модаль үйл үгийн богино Konjunktiv II хэлбэрүүд."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Own forms instead of würde", "würde-гийн оронд өөрийн хэлбэр"),
        bi(
          "haben, sein and the modal verbs have their own Konjunktiv II — Germans almost never say würde haben / würde sein:\n\nhaben → ich hätte, du hättest, er hätte, wir hätten\nsein → ich wäre, du wärst, er wäre, wir wären\nkönnen → ich könnte · müssen → ich müsste · dürfen → ich dürfte · sollen → ich sollte (no umlaut) · wollen → ich wollte (no umlaut)\n\nThey look like the Präteritum plus an umlaut: hatte → hätte, war → wäre, konnte → könnte.",
          "haben, sein болон модаль үйл үгс өөрийн Konjunktiv II хэлбэртэй — германчууд würde haben / würde sein гэж бараг хэлдэггүй:\n\nhaben → ich hätte, du hättest, er hätte, wir hätten\nsein → ich wäre, du wärst, er wäre, wir wären\nkönnen → ich könnte · müssen → ich müsste · dürfen → ich dürfte · sollen → ich sollte (умлаутгүй) · wollen → ich wollte (умлаутгүй)\n\nЭдгээр нь Präteritum дээр умлаут нэмсэнтэй төстэй: hatte → hätte, war → wäre, konnte → könnte.",
        ),
      ),
      text(
        bi("Wishes", "Хүсэл"),
        bi(
          "Ich hätte gern einen Termin. (I'd like an appointment — very common and polite.)\nIch wäre jetzt lieber zu Hause. (I'd rather be at home now.)\nWenn ich doch mehr Zeit hätte! (If only I had more time!)\nKönnten Sie mir helfen? (Could you help me?)",
          "Ich hätte gern einen Termin. (Цаг товлуулмаар байна — их түгээмэл, эелдэг.)\nIch wäre jetzt lieber zu Hause. (Би одоо гэртээ байсан нь дээр байх байсан.)\nWenn ich doch mehr Zeit hätte! (Надад илүү их цаг байсан ч болоосой!)\nKönnten Sie mir helfen? (Та надад тусалж чадах уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("ich hätte gern", "их хэттэ гэрн", "I would like (to have)", "би … авмаар байна"),
      w("ich wäre", "их вээрэ", "I would be", "би … байх байсан"),
      w("ich könnte", "их кёнтэ", "I could", "би … чадах байсан"),
      w("ich müsste", "их мюстэ", "I would have to", "би … хэрэгтэй байх байсан"),
      w("lieber", "лийбэр", "rather", "илүү дуртай, дээр"),
      w("der Termin", "дэр тэрмийн", "appointment", "товлосон цаг"),
      w("die Sprechstunde", "ди шпрэхштундэ", "office hours (doctor)", "эмчийн үзлэгийн цаг"),
    ],
    examples: [
      ex("Ich hätte gern einen Termin bei Dr. Schulz.", "их хэттэ гэрн айнэн тэрмийн бай доктор шульц", "Би доктор Шульцэд цаг авмаар байна."),
      ex("Es wäre schön, wenn du mitkommen könntest.", "эс вээрэ шөөн, вэн ду миткоммэн кёнтэст", "Чи хамт явж чадвал сайхан байх байсан."),
      ex("Wenn ich doch nur gesund wäre!", "вэн их дох нуур гэзунт вээрэ!", "Би эрүүл байсан ч болоосой!"),
      ex("Könnten Sie mich morgen zurückrufen?", "кёнтэн зи мих морген цурюкруфэн?", "Маргааш над руу буцаж залгаж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich ___ gern einen Kaffee. (haben)", "Ich ___ gern einen Kaffee. (haben)"), [bi("hatte", "hatte"), bi("habe", "habe"), bi("hätte", "hätte")], 2),
      q("q2", bi("Wenn ich doch reich ___! (sein)", "Wenn ich doch reich ___! (sein)"), [bi("wäre", "wäre"), bi("war", "war"), bi("würde", "würde")], 0),
      q("q3", bi("Konjunktiv II of “können” (ich)", "“können”-ий Konjunktiv II (ich)"), [bi("konnte", "konnte"), bi("könnte", "könnte"), bi("kann", "kann"), bi("würde können", "würde können")], 1),
      q("q4", bi("Which modal verb has NO umlaut in Konjunktiv II?", "Аль модаль үйл үг Konjunktiv II-д умлаутгүй вэ?"), [bi("müssen", "müssen"), bi("dürfen", "dürfen"), bi("können", "können"), bi("sollen", "sollen")], 3),
    ]),
  },
);

const advice = lesson(
  "ratschlaege-geben",
  bi("Giving advice", "Зөвлөгөө өгөх"),
  bi("Du solltest…, An deiner Stelle würde ich…, Wenn ich du wäre…", "Du solltest…, An deiner Stelle würde ich…, Wenn ich du wäre…"),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Four ways to give advice", "Зөвлөгөө өгөх дөрвөн арга"),
        bi(
          "1. sollte + infinitive: Du solltest mehr Wasser trinken. (You should drink more water.)\n2. An deiner Stelle würde ich …: An deiner Stelle würde ich einen Tag zu Hause bleiben.\n3. Wenn ich du wäre, würde ich …: Wenn ich du wäre, würde ich früher schlafen gehen.\n4. Es wäre gut / besser, wenn …: Es wäre besser, wenn du weniger Kaffee trinken würdest.\n\nWith Sie: Sie sollten … / An Ihrer Stelle würde ich …",
          "1. sollte + үндсэн хэлбэр: Du solltest mehr Wasser trinken. (Чи илүү их ус уух хэрэгтэй.)\n2. An deiner Stelle würde ich …: An deiner Stelle würde ich einen Tag zu Hause bleiben. (Би чиний оронд байсан бол нэг өдөр гэртээ байх байсан.)\n3. Wenn ich du wäre, würde ich …: Wenn ich du wäre, würde ich früher schlafen gehen. (Би чи байсан бол эрт унтах байсан.)\n4. Es wäre gut / besser, wenn …: Es wäre besser, wenn du weniger Kaffee trinken würdest. (Чи бага кофе уувал дээр байх.)\n\nSie-тэй: Sie sollten … / An Ihrer Stelle würde ich …",
        ),
      ),
      text(
        bi("Reacting to advice", "Зөвлөгөөнд хариулах"),
        bi(
          "Das ist eine gute Idee. / Danke für den Tipp! / Das habe ich schon versucht, aber … / Du hast recht.",
          "Das ist eine gute Idee. (Сайн санаа байна.) / Danke für den Tipp! (Зөвлөгөө өгсөнд баярлалаа!) / Das habe ich schon versucht, aber … (Би үүнийг аль хэдийн оролдсон, гэхдээ …) / Du hast recht. (Чиний зөв.)",
        ),
      ),
    ],
    vocabulary: [
      w("du solltest", "ду зольтэст", "you should", "чи … хэрэгтэй"),
      w("der Rat / der Ratschlag", "дэр раат / дэр раатшлаг", "advice", "зөвлөгөө"),
      w("der Tipp", "дэр тип", "tip", "зөвлөмж"),
      w("der Stress", "дэр штрэс", "stress", "стресс"),
      w("sich bewegen", "зих бэвээгэн", "to move, exercise", "хөдөлгөөн хийх"),
      w("ausreichend schlafen", "аусрайхэнт шлаафэн", "to sleep enough", "хангалттай унтах"),
      w("recht haben", "рэхт хаабэн", "to be right", "зөв байх"),
    ],
    examples: [
      ex("Du solltest dich mehr bewegen.", "ду зольтэст дих мээр бэвээгэн", "Чи илүү их хөдөлгөөн хийх хэрэгтэй."),
      ex("An Ihrer Stelle würde ich zum Arzt gehen.", "ан ийрэр штэллэ вюрдэ их цум арцт гээн", "Би таны оронд байсан бол эмчид очих байсан."),
      ex("Wenn ich du wäre, würde ich weniger arbeiten.", "вэн их ду вээрэ, вюрдэ их вээнигэр арбайтэн", "Би чи байсан бол бага ажиллах байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Du ___ mehr schlafen.", "Du ___ mehr schlafen."), [bi("solltest", "solltest"), bi("sollst zu", "sollst zu"), bi("würdest zu", "würdest zu")], 0),
      q("q2", bi("Wenn ich du ___, würde ich das nicht machen.", "Wenn ich du ___, würde ich das nicht machen."), [bi("bin", "bin"), bi("war", "war"), bi("wäre", "wäre")], 2),
      q("q3", bi("An ___ Stelle würde ich… (to a stranger, formal)", "An ___ Stelle würde ich… (танихгүй хүнд, албан)"), [bi("deiner", "deiner"), bi("Ihrer", "Ihrer"), bi("seiner", "seiner")], 1),
    ]),
  },
);

const dialogDoctor = lesson(
  "dialog-in-der-arztpraxis",
  bi("Dialogue: at the doctor's practice", "Яриа: эмнэлэгт"),
  bi("From the reception desk to the prescription.", "Хүлээн авахаас эмийн жор хүртэл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Rezeption: Guten Morgen. Haben Sie einen Termin?\nOyuna: Nein, leider nicht. Ich habe seit gestern starke Halsschmerzen und Fieber.\nRezeption: Waren Sie schon einmal bei uns? Dann brauche ich Ihre Versichertenkarte. Nehmen Sie bitte im Wartezimmer Platz.\n…\nÄrztin: Frau Bat-Erdene, was fehlt Ihnen?\nOyuna: Mir tut der Hals sehr weh, ich kann kaum schlucken. Gestern Abend hatte ich 38,5 Grad Fieber.\nÄrztin: Machen Sie bitte den Mund auf … Der Hals ist stark gerötet. Das ist eine Mandelentzündung. Ich verschreibe Ihnen ein Antibiotikum. Sie müssen es sieben Tage lang nehmen, auch wenn es Ihnen früher besser geht.\nOyuna: Ich müsste eigentlich morgen arbeiten …\nÄrztin: Das würde ich nicht machen. Ich schreibe Sie bis Freitag krank. Sie sollten viel trinken und sich ausruhen.\nOyuna: Vielen Dank, Frau Doktor.",
          "Хүлээн авах: Өглөөний мэнд. Танд товлосон цаг байгаа юу?\nOyuna: Үгүй, харамсалтай нь. Өчигдрөөс хойш хоолой хүчтэй өвдөж, халуурч байна.\nХүлээн авах: Өмнө нь манайд ирж байсан уу? Тэгвэл танай даатгалын карт хэрэгтэй. Хүлээлгийн өрөөнд сууна уу.\n…\nЭмч: Хатагтай Бат-Эрдэнэ, танд юу болов?\nOyuna: Хоолой маш их өвдөж байна, бараг залгиж чадахгүй байна. Өчигдөр орой 38,5 хэм халуурсан.\nЭмч: Амаа ангайна уу … Хоолой хүчтэй улайсан байна. Энэ бол гүйлсэн булчирхайн үрэвсэл. Би танд антибиотик бичиж өгье. Эрт сайжирсан ч долоо хоногийн турш уух ёстой.\nOyuna: Би угтаа маргааш ажиллах ёстой байсан юм …\nЭмч: Би бол тэгэхгүй. Баасан гараг хүртэл өвчний хуудас бичиж өгье. Их шингэн ууж, амраарай.\nOyuna: Их баярлалаа, эмчээ.",
        ),
      ),
      note(
        bi(
          "In Germany you usually go first to a general practitioner (Hausarzt). Prescription medicines are collected at a pharmacy (Apotheke) with the prescription; with public insurance adults usually pay a small fee per medicine.",
          "Германд ихэвчлэн эхлээд өрхийн эмчид (Hausarzt) очдог. Жороор олгодог эмийг жортойгоо эмийн санд (Apotheke) авна; улсын даатгалтай насанд хүрэгчид ихэвчлэн эм тус бүрд бага хэмжээний төлбөр төлдөг.",
        ),
      ),
    ],
    vocabulary: [
      w("das Wartezimmer", "дас вартэциммэр", "waiting room", "хүлээлгийн өрөө"),
      w("schlucken", "шлуккэн", "to swallow", "залгих"),
      w("die Entzündung", "ди энтцюндунг", "inflammation", "үрэвсэл"),
      w("das Antibiotikum", "дас антибиоотикум", "antibiotic", "антибиотик"),
      w("krankschreiben", "кранкшрайбэн", "to give a sick note", "өвчний хуудас бичих"),
      w("die Apotheke", "ди апотээкэ", "pharmacy", "эмийн сан"),
      w("der Hausarzt", "дэр хаусарцт", "family doctor, GP", "өрхийн эмч"),
      w("Es geht mir besser.", "эс гээт миир бэссэр", "I feel better.", "Би арай дээрдлээ."),
    ],
    examples: [
      ex("Ich habe seit gestern starke Halsschmerzen.", "их хаабэ зайт гэстэрн штаркэ хальсшмэрцэн", "Өчигдрөөс хойш хоолой хүчтэй өвдөж байна."),
      ex("Ich schreibe Sie bis Freitag krank.", "их шрайбэ зи бис фрайтаг кранк", "Би танд Баасан гараг хүртэл өвчний хуудас бичиж өгье."),
      ex("Sie sollten viel trinken und sich ausruhen.", "зи зольтэн фийль тринкэн унт зих аусруүэн", "Та их шингэн ууж, амрах хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Since when has Oyuna had a sore throat?", "Оюунагийн хоолой хэзээнээс өвдөж байна вэ?"), [bi("Since yesterday", "Өчигдрөөс"), bi("For a week", "Долоо хоног"), bi("Since Friday", "Баасан гарагаас")], 0),
      q("q2", bi("What does the receptionist need?", "Хүлээн авагчид юу хэрэгтэй вэ?"), [bi("Her passport", "Паспорт"), bi("Money", "Мөнгө"), bi("Her health insurance card", "Эрүүл мэндийн даатгалын карт")], 2),
      q("q3", bi("How long must she take the antibiotic?", "Антибиотикийг хэр удаан уух ёстой вэ?"), [bi("Until she feels better", "Сайжиртлаа"), bi("Seven days", "Долоо хоног"), bi("Two days", "Хоёр өдөр"), bi("Until Friday", "Баасан гараг хүртэл")], 1),
      q("q4", bi("“Das würde ich nicht machen” is…", "“Das würde ich nicht machen” нь…"), [bi("a question", "асуулт"), bi("a prescription", "жор"), bi("an order in the imperative", "тушаах хэлбэр"), bi("advice in Konjunktiv II", "Konjunktiv II-ээр өгсөн зөвлөгөө")], 3),
    ]),
  },
);

/* ───────────── Module 5: Environment ───────────── */

const passivPraesens = lesson(
  "passiv-praesens",
  bi("The passive: present", "Үйлдэгдэх хэв: одоо цаг"),
  bi("Focus on the action, not the person: Der Müll wird abgeholt.", "Хүнийг биш, үйлийг онцлох: Der Müll wird abgeholt."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Active and passive", "Үйлдэх ба үйлдэгдэх хэв"),
        bi(
          "Active: Die Stadt holt den Müll ab. (The city collects the rubbish.)\nPassive: Der Müll wird abgeholt. (The rubbish is collected.)\n\nIn the passive the action is important — who does it is unknown, obvious or unimportant. Form: werden + Partizip II at the end.\n\nich werde gefragt, du wirst gefragt, er/sie/es wird gefragt, wir werden gefragt, ihr werdet gefragt, sie werden gefragt",
          "Үйлдэх хэв: Die Stadt holt den Müll ab. (Хот хогийг цуглуулдаг.)\nҮйлдэгдэх хэв: Der Müll wird abgeholt. (Хог цуглуулагддаг.)\n\nҮйлдэгдэх хэвэнд үйл нь чухал — хэн хийж байгаа нь тодорхойгүй, ойлгомжтой эсвэл ач холбогдолгүй. Хэлбэр: werden + төгсгөлд Partizip II.\n\nich werde gefragt, du wirst gefragt, er/sie/es wird gefragt, wir werden gefragt, ihr werdet gefragt, sie werden gefragt",
        ),
      ),
      text(
        bi("Who does it? von + dative", "Хэн хийдэг вэ? von + Dativ"),
        bi(
          "If you want to name the doer, use von + dative: Der Müll wird von der Stadt abgeholt. Plastik wird von vielen Firmen recycelt. In processes and instructions the passive is very common: Zuerst wird das Glas gesammelt, dann wird es sortiert.",
          "Үйлдэгчийг нэрлэх бол von + Dativ: Der Müll wird von der Stadt abgeholt. (Хогийг хот цуглуулдаг.) Plastik wird von vielen Firmen recycelt. (Хуванцарыг олон компани дахин боловсруулдаг.) Үйл явц, зааварт үйлдэгдэх хэв маш түгээмэл: Zuerst wird das Glas gesammelt, dann wird es sortiert. (Эхлээд шилийг цуглуулж, дараа нь ангилдаг.)",
        ),
      ),
    ],
    vocabulary: [
      w("der Müll", "дэр мюль", "rubbish, waste", "хог"),
      w("abholen", "апхоолэн", "to collect, pick up", "авч явах, цуглуулах"),
      w("recyceln", "рисайкэльн", "to recycle", "дахин боловсруулах"),
      w("sammeln", "заммэльн", "to collect", "цуглуулах"),
      w("die Umwelt", "ди умвэльт", "environment", "байгаль орчин"),
      w("die Energie", "ди энэргий", "energy", "эрчим хүч"),
      w("produzieren", "продуцийрэн", "to produce", "үйлдвэрлэх"),
      w("verbrauchen", "фэрбраухэн", "to consume, use up", "хэрэглэх, зарцуулах"),
    ],
    examples: [
      ex("In Deutschland wird viel Müll recycelt.", "ин дойчлант вирт фийль мюль рисайкэльт", "Германд их хэмжээний хог дахин боловсруулагддаг."),
      ex("Das Papier wird jede Woche abgeholt.", "дас папийр вирт еэдэ вохэ апгэхоольт", "Цаасыг долоо хоног бүр авч явдаг."),
      ex("Strom wird immer mehr aus Wind produziert.", "штроом вирт иммэр мээр аус винт продуцийрт", "Цахилгааныг улам их салхинаас үйлдвэрлэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Der Müll ___ abgeholt.", "Der Müll ___ abgeholt."), [bi("wird", "wird"), bi("ist", "ist"), bi("hat", "hat")], 0),
      q("q2", bi("Passive of: Man trennt den Müll.", "Man trennt den Müll — үйлдэгдэх хэвээр:"), [bi("Der Müll trennt.", "Der Müll trennt."), bi("Der Müll hat getrennt.", "Der Müll hat getrennt."), bi("Der Müll wird getrennt.", "Der Müll wird getrennt.")], 2),
      q("q3", bi("How do you name the doer in the passive?", "Үйлдэгдэх хэвэнд үйлдэгчийг хэрхэн нэрлэх вэ?"), [bi("mit + Akkusativ", "mit + Akkusativ"), bi("von + Dativ", "von + Dativ"), bi("durch + Dativ", "durch + Dativ")], 1),
      q("q4", bi("Die Flaschen ___ gesammelt.", "Die Flaschen ___ gesammelt."), [bi("wird", "wird"), bi("werdet", "werdet"), bi("wirst", "wirst"), bi("werden", "werden")], 3),
    ]),
  },
);

const passivPraeteritum = lesson(
  "passiv-praeteritum",
  bi("The passive: past", "Үйлдэгдэх хэв: өнгөрсөн цаг"),
  bi("Die Mauer wurde 1961 gebaut. Talk about history and events.", "Die Mauer wurde 1961 gebaut. Түүх, үйл явдлын тухай ярих."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("wurde + Partizip II", "wurde + Partizip II"),
        bi(
          "For the past in the passive you use the Präteritum of werden: ich wurde, du wurdest, er wurde, wir wurden, ihr wurdet, sie wurden — plus Partizip II.\n\nDie Berliner Mauer wurde 1961 gebaut und 1989 geöffnet.\nDas Brandenburger Tor wurde von 1788 bis 1791 errichtet.\nNach dem Sturm wurden viele Bäume gefällt.\n\nThis form is typical of history books, news and reports.",
          "Үйлдэгдэх хэвийн өнгөрсөн цагт werden-ийн Präteritum хэрэглэнэ: ich wurde, du wurdest, er wurde, wir wurden, ihr wurdet, sie wurden — нэмэх нь Partizip II.\n\nDie Berliner Mauer wurde 1961 gebaut und 1989 geöffnet. (Берлиний ханыг 1961 онд барьж, 1989 онд нээсэн.)\nDas Brandenburger Tor wurde von 1788 bis 1791 errichtet. (Бранденбургийн хаалгыг 1788–1791 онд босгосон.)\nNach dem Sturm wurden viele Bäume gefällt. (Шуурганы дараа олон мод огтлогдсон.)\n\nЭнэ хэлбэр түүхийн ном, мэдээ, тайланд түгээмэл.",
        ),
      ),
      note(
        bi(
          "Careful: wird/wurde + Partizip II = passive. wird + infinitive = future. Er wird gefragt (he is asked) ≠ Er wird fragen (he will ask).",
          "Анхаар: wird/wurde + Partizip II = үйлдэгдэх хэв. wird + үндсэн хэлбэр = ирээдүй цаг. Er wird gefragt (түүнээс асуудаг) ≠ Er wird fragen (тэр асууна).",
        ),
      ),
    ],
    vocabulary: [
      w("bauen", "бауэн", "to build", "барих"),
      w("errichten", "эрихтэн", "to erect", "босгох"),
      w("gründen", "грюндэн", "to found", "үүсгэн байгуулах"),
      w("zerstören", "цэрштөрэн", "to destroy", "сүйтгэх"),
      w("schützen", "шюцэн", "to protect", "хамгаалах"),
      w("der Nationalpark", "дэр нацьонаальпарк", "national park", "үндэсний цэцэрлэгт хүрээлэн"),
      w("das Gesetz", "дас гэзэц", "law", "хууль"),
      w("beschließen", "бэшлийсэн", "to decide, pass (a law)", "шийдвэрлэх, батлах"),
    ],
    examples: [
      ex("Der Nationalpark Bayerischer Wald wurde 1970 gegründet.", "дэр нацьонаальпарк байэришэр вальт вурдэ нойнцээнхундэртзийбцих гэгрюндэт", "Баварийн ойн үндэсний парк 1970 онд байгуулагдсан."),
      ex("Viele Wälder wurden durch Stürme zerstört.", "фийлэ вэльдэр вурдэн дурх штюрмэ цэрштөрт", "Олон ой шуурганд сүйрсэн."),
      ex("Das Gesetz wurde letztes Jahr beschlossen.", "дас гэзэц вурдэ лэцтэс яр бэшлоссэн", "Хуулийг өнгөрсөн жил баталсан."),
    ],
    quiz: quiz([
      q("q1", bi("Die Mauer ___ 1961 gebaut.", "Die Mauer ___ 1961 gebaut."), [bi("wird", "wird"), bi("wurde", "wurde"), bi("würde", "würde")], 1),
      q("q2", bi("Viele Bäume ___ gefällt.", "Viele Bäume ___ gefällt."), [bi("wurden", "wurden"), bi("wurde", "wurde"), bi("wurdet", "wurdet")], 0),
      q("q3", bi("“Er wird fragen” is…", "“Er wird fragen” нь…"), [bi("passive present", "үйлдэгдэх хэв, одоо"), bi("passive past", "үйлдэгдэх хэв, өнгөрсөн"), bi("future", "ирээдүй цаг")], 2),
    ]),
  },
);

const passivModal = lesson(
  "passiv-mit-modalverben",
  bi("The passive with modal verbs", "Модаль үйл үгтэй үйлдэгдэх хэв"),
  bi("Der Müll muss getrennt werden. Rules and obligations.", "Der Müll muss getrennt werden. Дүрэм ба үүрэг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Modal verb + Partizip II + werden", "Модаль үйл үг + Partizip II + werden"),
        bi(
          "Rules, signs and instructions often use the passive with a modal verb. The modal verb is in second position; Partizip II + werden go to the end:\n\nDer Müll muss getrennt werden. (The rubbish must be separated.)\nHier darf nicht geraucht werden. (Smoking is not allowed here.)\nDie Flaschen können im Supermarkt zurückgegeben werden.\nEnergie sollte gespart werden.\n\nPast: Der Müll musste getrennt werden.",
          "Дүрэм, тэмдэг, зааварт ихэвчлэн модаль үйл үгтэй үйлдэгдэх хэвийг хэрэглэдэг. Модаль үйл үг хоёрдугаар байранд, Partizip II + werden төгсгөлд орно:\n\nDer Müll muss getrennt werden. (Хогийг заавал ангилах ёстой.)\nHier darf nicht geraucht werden. (Энд тамхи татаж болохгүй.)\nDie Flaschen können im Supermarkt zurückgegeben werden. (Савыг супермаркетад буцааж өгч болно.)\nEnergie sollte gespart werden. (Эрчим хүчийг хэмнэх хэрэгтэй.)\n\nӨнгөрсөн цаг: Der Müll musste getrennt werden.",
        ),
      ),
      note(
        bi(
          "In a subordinate clause the modal verb goes to the very end: Ich weiß, dass der Müll getrennt werden muss.",
          "Гишүүн өгүүлбэрт модаль үйл үг хамгийн төгсгөлд орно: Ich weiß, dass der Müll getrennt werden muss. (Хогийг ангилах ёстойг би мэднэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("trennen", "трэннэн", "to separate", "ангилах, салгах"),
      w("sparen", "шпаарэн", "to save", "хэмнэх"),
      w("zurückgeben", "цурюкгээбэн", "to give back", "буцааж өгөх"),
      w("vermeiden", "фэрмайдэн", "to avoid", "зайлсхийх"),
      w("wegwerfen", "вэквэрфэн", "to throw away", "хаях"),
      w("die Plastiktüte", "ди пластиктюютэ", "plastic bag", "гялгар уут"),
      w("verboten", "фэрбоотэн", "forbidden", "хориотой"),
    ],
    examples: [
      ex("Der Müll muss getrennt werden.", "дэр мюль мус гэтрэнт вээрдэн", "Хогийг ангилах ёстой."),
      ex("Plastiktüten sollten vermieden werden.", "пластиктюютэн зольтэн фэрмийдэн вээрдэн", "Гялгар уутнаас зайлсхийх хэрэгтэй."),
      ex("Batterien dürfen nicht in den Restmüll geworfen werden.", "баттэрийэн дюрфэн нихт ин дэн рэстмюль гэворфэн вээрдэн", "Батарейг энгийн хогт хаяж болохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Energie sollte ___ werden.", "Energie sollte ___ werden."), [bi("sparen", "sparen"), bi("gespart", "gespart"), bi("spart", "spart")], 1),
      q("q2", bi("Hier darf nicht ___.", "Hier darf nicht ___."), [bi("geraucht werden", "geraucht werden"), bi("werden geraucht", "werden geraucht"), bi("rauchen werden", "rauchen werden")], 0),
      q("q3", bi("Ich weiß, dass die Flaschen zurückgegeben ___.", "Ich weiß, dass die Flaschen zurückgegeben ___."), [bi("müssen werden", "müssen werden"), bi("werden", "werden"), bi("werden müssen", "werden müssen")], 2),
    ]),
  },
);

const obwohl = lesson(
  "obwohl-und-trotzdem",
  bi("Obwohl and trotzdem", "Obwohl ба trotzdem"),
  bi("Express a contrast: although / nevertheless.", "Эсрэгцэл илэрхийлэх: …ч гэсэн / гэсэн хэдий ч."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("obwohl — a subordinate clause", "obwohl — гишүүн өгүүлбэр"),
        bi(
          "obwohl (although) introduces an unexpected contrast. Verb at the end:\n\nIch fahre mit dem Fahrrad, obwohl es regnet. (I cycle although it is raining.)\nObwohl das Auto bequemer ist, nehme ich den Bus.",
          "obwohl (…ч гэсэн) гэнэтийн эсрэгцлийг илэрхийлнэ. Үйл үг төгсгөлд:\n\nIch fahre mit dem Fahrrad, obwohl es regnet. (Бороо орж байгаа ч би дугуйгаар явж байна.)\nObwohl das Auto bequemer ist, nehme ich den Bus. (Машин илүү тухтай ч би автобусаар явдаг.)",
        ),
      ),
      text(
        bi("trotzdem — an adverb", "trotzdem — дайвар үг"),
        bi(
          "trotzdem (nevertheless) says the same thing in a main clause. It counts as position 1, so the verb comes right after it — or it stands after the verb:\n\nEs regnet. Trotzdem fahre ich mit dem Fahrrad. / Ich fahre trotzdem mit dem Fahrrad.\n\nCompare with weil/deshalb (reason): weil = subordinate clause, deshalb = adverb. obwohl/trotzdem work the same way, but for a contrast.",
          "trotzdem (гэсэн хэдий ч) мөн утгыг гол өгүүлбэрт илэрхийлнэ. Энэ нь 1-р байранд тооцогдох тул шууд дараа нь үйл үг ирнэ — эсвэл үйл үгийн дараа байрлана:\n\nEs regnet. Trotzdem fahre ich mit dem Fahrrad. (Бороо орж байна. Гэсэн хэдий ч би дугуйгаар явна.) / Ich fahre trotzdem mit dem Fahrrad.\n\nweil/deshalb (шалтгаан)-тай харьцуул: weil = гишүүн өгүүлбэр, deshalb = дайвар үг. obwohl/trotzdem мөн адил ажилладаг, гэхдээ эсрэгцэлд.",
        ),
      ),
    ],
    vocabulary: [
      w("obwohl", "обвоол", "although", "…ч гэсэн"),
      w("trotzdem", "троцдээм", "nevertheless", "гэсэн хэдий ч"),
      w("das Fahrrad", "дас фаарраат", "bicycle", "унадаг дугуй"),
      w("bequem", "бэквээм", "comfortable", "тухтай"),
      w("umweltfreundlich", "умвэльтфройндлих", "environmentally friendly", "байгальд ээлтэй"),
      w("das Klima", "дас клийма", "climate", "уур амьсгал"),
      w("der Klimawandel", "дэр клиймавандэль", "climate change", "уур амьсгалын өөрчлөлт"),
      w("teuer", "тойэр", "expensive", "үнэтэй"),
    ],
    examples: [
      ex("Obwohl Bio-Produkte teuer sind, kaufe ich sie.", "обвоол бийо-продуктэ тойэр зинт, кауфэ их зи", "Органик бүтээгдэхүүн үнэтэй ч би авдаг."),
      ex("Er fliegt oft, obwohl er an den Klimawandel denkt.", "эр флийгт офт, обвоол эр ан дэн клиймавандэль дэнкт", "Тэр уур амьсгалын өөрчлөлтийг боддог ч байнга нисдэг."),
      ex("Der Zug ist teuer. Trotzdem fahre ich lieber Zug als Auto.", "дэр цуг ист тойэр. троцдээм фаарэ их лийбэр цуг альс ауто", "Галт тэрэг үнэтэй. Гэсэн хэдий ч би машинаас илүү галт тэргээр явах дуртай."),
    ],
    quiz: quiz([
      q("q1", bi("Ich gehe spazieren, ___ es kalt ist.", "Ich gehe spazieren, ___ es kalt ist."), [bi("trotzdem", "trotzdem"), bi("deshalb", "deshalb"), bi("obwohl", "obwohl")], 2),
      q("q2", bi("Es ist kalt. Trotzdem ___ spazieren.", "Es ist kalt. Trotzdem ___ spazieren."), [bi("gehe ich", "gehe ich"), bi("ich gehe", "ich gehe"), bi("ich gehen", "ich gehen")], 0),
      q("q3", bi("Which pair expresses a REASON (not a contrast)?", "Аль хос нь ШАЛТГААН (эсрэгцэл биш) илэрхийлдэг вэ?"), [bi("obwohl / trotzdem", "obwohl / trotzdem"), bi("weil / deshalb", "weil / deshalb"), bi("als / wenn", "als / wenn")], 1),
      q("q4", bi("Obwohl er müde ___, arbeitet er weiter.", "Obwohl er müde ___, arbeitet er weiter."), [bi("sein", "sein"), bi("ist er", "ist er"), bi("er ist", "er ist"), bi("ist", "ist")], 3),
    ]),
  },
);

const readingWaste = lesson(
  "lesen-muelltrennung-in-deutschland",
  bi("Reading: separating rubbish in Germany", "Унших: Германд хог ангилах нь"),
  bi("Coloured bins, deposits on bottles — and the passive in real use.", "Өнгөт хогийн сав, савны барьцаа — бодит хэрэглээн дэх үйлдэгдэх хэв."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх бичвэр"),
        bi(
          "Wer nach Deutschland zieht, lernt schnell: Müll ist hier ein wichtiges Thema. In den meisten Häusern gibt es mehrere Tonnen in verschiedenen Farben. Papier und Karton werden in die blaue Tonne geworfen. Verpackungen aus Plastik und Metall kommen in die gelbe Tonne oder den gelben Sack. Essensreste und Gartenabfälle werden in der Biotonne gesammelt, und alles andere kommt in den Restmüll.\n\nGlas wird nicht in die Tonne geworfen, sondern zu großen Containern gebracht — getrennt nach Weiß-, Grün- und Braunglas. Für viele Plastikflaschen und Dosen bezahlt man Pfand: 25 Cent pro Flasche. Wenn die Flasche im Supermarkt zurückgegeben wird, bekommt man das Geld zurück.\n\nObwohl das System am Anfang kompliziert ist, finden es viele Menschen sinnvoll. Trotzdem wird in Deutschland noch immer sehr viel Verpackung produziert.",
          "Герман руу нүүсэн хүн хурдан ойлгодог: энд хог бол чухал сэдэв. Ихэнх байшинд өөр өөр өнгийн хэд хэдэн хогийн сав байдаг. Цаас, картоныг цэнхэр саванд хаядаг. Хуванцар, төмөр савлагааг шар саванд эсвэл шар ууттай хийдэг. Хоолны үлдэгдэл, цэцэрлэгийн хаягдлыг био саванд цуглуулж, бусад бүх зүйлийг энгийн хогт хийдэг.\n\nШилийг хогийн саванд хаядаггүй, харин том контейнерт аваачдаг — цагаан, ногоон, бор шилээр нь ялгаж. Олон хуванцар сав, лаазанд барьцаа (Pfand) төлдөг: нэг савд 25 цент. Савыг супермаркетад буцааж өгвөл мөнгөө буцааж авна.\n\nЭхэндээ систем төвөгтэй ч олон хүн үүнийг утга учиртай гэж үздэг. Гэсэн хэдий ч Германд одоо ч гэсэн маш их савлагаа үйлдвэрлэгдсээр байна.",
        ),
      ),
      note(
        bi(
          "Colours and rules differ a little between cities, so check the local rules (Abfallkalender) where you live.",
          "Өнгө, дүрэм хот бүрт бага зэрэг ялгаатай тул амьдарч буй газрынхаа дүрмийг (Abfallkalender — хог тээврийн хуваарь) шалгаарай.",
        ),
      ),
    ],
    vocabulary: [
      w("die Mülltrennung", "ди мюльтрэннунг", "waste separation", "хог ангилалт"),
      w("die Tonne", "ди тоннэ", "bin", "хогийн сав"),
      w("die Verpackung", "ди фэрпаккунг", "packaging", "савлагаа"),
      w("der Restmüll", "дэр рэстмюль", "general waste", "энгийн (бусад) хог"),
      w("die Biotonne", "ди бийотоннэ", "organic waste bin", "био хогийн сав"),
      w("das Pfand", "дас пфант", "deposit (on bottles)", "савны барьцаа"),
      w("die Dose", "ди доозэ", "can", "лааз"),
      w("sinnvoll", "зиннфоль", "sensible, meaningful", "утга учиртай"),
    ],
    examples: [
      ex("Papier wird in die blaue Tonne geworfen.", "папийр вирт ин ди блауэ тоннэ гэворфэн", "Цаасыг цэнхэр саванд хаядаг."),
      ex("Auf diese Flasche gibt es 25 Cent Pfand.", "ауф дийзэ флашэ гипт эс фюнфунтцванцих сэнт пфант", "Энэ саванд 25 центийн барьцаа бий."),
      ex("Glas wird nach Farben getrennt.", "глаас вирт нах фарбэн гэтрэнт", "Шилийг өнгөөр нь ангилдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Where does paper go?", "Цаасыг хаана хийх вэ?"), [bi("The yellow bin", "Шар сав"), bi("The organic bin", "Био сав"), bi("The blue bin", "Цэнхэр сав")], 2),
      q("q2", bi("What happens to glass?", "Шилийг яадаг вэ?"), [bi("It is taken to containers, separated by colour", "Өнгөөр нь ангилж контейнерт аваачдаг"), bi("It goes in the general waste", "Энгийн хогт хийдэг"), bi("It goes in the yellow bag", "Шар ууттай хийдэг")], 0),
      q("q3", bi("How much is the deposit on many plastic bottles?", "Олон хуванцар савны барьцаа хэд вэ?"), [bi("10 cents", "10 цент"), bi("25 cents", "25 цент"), bi("1 euro", "1 евро"), bi("Nothing", "Үнэгүй")], 1),
      q("q4", bi("Find the passive: ", "Үйлдэгдэх хэвийг ол:"), [bi("Viele Menschen finden es sinnvoll.", "Viele Menschen finden es sinnvoll."), bi("Man bezahlt Pfand.", "Man bezahlt Pfand."), bi("Man bekommt das Geld zurück.", "Man bekommt das Geld zurück."), bi("Essensreste werden in der Biotonne gesammelt.", "Essensreste werden in der Biotonne gesammelt.")], 3),
    ]),
  },
);

export const germanB1Part1: Module[] = [
  mod(1, "lebensgeschichten", bi("Life stories", "Амьдралын түүх"), bi("The Präteritum, the Plusquamperfekt, als and wenn — telling your own story.", "Präteritum, Plusquamperfekt, als ба wenn — өөрийн түүхээ ярих."), [praeteritumRegular, praeteritumIrregular, plusquamperfekt, alsWenn, readingLifeStory]),
  mod(2, "reisen-und-unterwegs", bi("Travel and on the road", "Аялал ба замд"), bi("bevor / nachdem, adjective endings, complaints and train delays.", "bevor / nachdem, тэмдэг нэрийн нөхцөл, гомдол, галт тэрэгний хоцролт."), [bevorNachdem, adjDefinite, adjIndefinite, complaints, dialogStation]),
  mod(3, "arbeit-und-bewerbung", bi("Work and job applications", "Ажил ба ажлын өргөдөл"), bi("Infinitive with zu, um … zu / damit, relative clauses and a job interview.", "zu-тэй үндсэн хэлбэр, um … zu / damit, харьцангуй өгүүлбэр, ажлын ярилцлага."), [infinitivZu, umZuDamit, relativNomAkk, relativDat, dialogInterview]),
  mod(4, "gesundheit", bi("Health", "Эрүүл мэнд"), bi("Symptoms, Konjunktiv II for wishes and advice, a visit to the doctor.", "Зовуурь, хүсэл ба зөвлөгөөний Konjunktiv II, эмчид үзүүлэх."), [symptoms, konjWuerde, konjHaette, advice, dialogDoctor]),
  mod(5, "umwelt", bi("The environment", "Байгаль орчин"), bi("The passive (present, past, with modal verbs), obwohl / trotzdem, recycling in Germany.", "Үйлдэгдэх хэв (одоо, өнгөрсөн, модаль үйл үгтэй), obwohl / trotzdem, Германы хог ангилалт."), [passivPraesens, passivPraeteritum, passivModal, obwohl, readingWaste]),
];
