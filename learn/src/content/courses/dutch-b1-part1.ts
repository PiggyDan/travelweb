import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Dutch — B1 (Intermediate, Staatsexamen NT2 programme I level), for Mongolian speakers. Modules 1–5.
 * DRAFT, unpublished until reviewed by a Dutch teacher. The reading column is a rough guide in Mongolian Cyrillic.
 */

/** A quiz option that is the same Dutch text in both languages. */
const o = (s: string) => bi(s, s);

/* ───────────── Module 1: Life stories — the imperfectum ───────────── */

const imperfectumRegular = lesson(
  "imperfectum-regelmatig",
  bi("The simple past: regular verbs", "Энгийн өнгөрсөн цаг: дүрмийн үйл үг"),
  bi("Ik werkte, wij woonden: the past tense of stories and reports.", "Ik werkte, wij woonden: түүх, мэдээнд хэрэглэдэг өнгөрсөн цаг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("What is the imperfectum?", "Imperfectum гэж юу вэ?"),
        bi(
          "At A2 you learned the perfectum (ik heb gewerkt). At B1 you also need the imperfectum, the simple past: ik werkte (I worked). Dutch uses it to tell a story, to describe how things were, and in books, news and reports.\n\nRegular verbs: take the stem (werken → werk) and add -te (singular) or -ten (plural). If the stem ends in t, k, f, s, ch or p (remember “'t kofschip”), the ending is -te(n); otherwise it is -de(n).\n\nwerken → ik werkte, wij werkten\nfietsen → ik fietste, wij fietsten\nwonen → ik woonde, wij woonden\nspelen → ik speelde, wij speelden",
          "A2 түвшинд perfectum (ik heb gewerkt) сурсан. B1 түвшинд imperfectum буюу энгийн өнгөрсөн цаг бас хэрэгтэй: ik werkte (би ажилласан). Голланд хэлэнд түүх ярих, юм хэрхэн байсныг дүрслэх, ном, мэдээ, тайланд үүнийг хэрэглэдэг.\n\nДүрмийн үйл үг: язгуурыг аваад (werken → werk) ганц тоонд -te, олон тоонд -ten залгана. Язгуур t, k, f, s, ch, p-ээр төгссөн бол (“'t kofschip”-ийг санаарай) -te(n), бусад үед -de(n).\n\nwerken → ik werkte, wij werkten\nfietsen → ik fietste, wij fietsten\nwonen → ik woonde, wij woonden\nspelen → ik speelde, wij speelden",
        ),
      ),
      text(
        bi("Watch out for v and z", "v ба z-д анхаар"),
        bi(
          "Look at the infinitive, not the written stem. leven → stem leef, but the infinitive has v, so: ik leefde. verhuizen → stem verhuis, but the infinitive has z, so: ik verhuisde. The singular form is the same for ik, jij, hij, zij and u: jij werkte, zij woonde. Plural (wij, jullie, zij): werkten, woonden.",
          "Бичигдсэн язгуурыг биш, үйл үгийн үндсэн хэлбэрийг хар. leven → язгуур нь leef, гэхдээ үндсэн хэлбэрт v байгаа тул: ik leefde. verhuizen → язгуур verhuis, гэхдээ үндсэн хэлбэрт z байгаа тул: ik verhuisde. Ганц тооны хэлбэр ik, jij, hij, zij, u бүгдэд ижил: jij werkte, zij woonde. Олон тоо (wij, jullie, zij): werkten, woonden.",
        ),
      ),
    ],
    vocabulary: [
      w("werkte", "вэрктэ", "worked", "ажилласан"),
      w("woonde", "воондэ", "lived (resided)", "амьдарч байсан"),
      w("verhuisde", "фэрхойсдэ", "moved (house)", "нүүсэн"),
      w("studeerde", "стюдээрдэ", "studied", "суралцсан"),
      w("trouwde", "траудэ", "married", "гэрлэсэн"),
      w("leefde", "лээфдэ", "lived (was alive)", "амьдарсан"),
      w("geboren", "хэбоорэн", "born", "төрсөн"),
      w("het platteland", "хэт платтэлант", "the countryside", "хөдөө орон нутаг"),
    ],
    examples: [
      ex("Ik woonde tien jaar in Darchan.", "ик воондэ тийн яар ин дархан", "Би Дарханд арван жил амьдарсан."),
      ex("Mijn vader werkte als chauffeur.", "мэйн фаадэр вэрктэ алс шоффөөр", "Аав маань жолоочоор ажилладаг байсан."),
      ex("In 2015 verhuisden we naar Ulaanbaatar.", "ин твээдойзэнт фэйфтийн фэрхойсдэн вэ наар улаанбаатар", "2015 онд бид Улаанбаатар руу нүүсэн."),
      ex("Ze studeerde economie in Ulaanbaatar.", "зэ стюдээрдэ эконоомий ин улаанбаатар", "Тэр Улаанбаатарт эдийн засаг сурсан."),
    ],
    quiz: quiz([
      q("q1", bi("werken → ik ___", "werken → ik ___"), [o("werkte"), o("werkde"), o("gewerkt")], 0, bi("k is in 't kofschip: -te.", "k нь 't kofschip-д байгаа: -te.")),
      q("q2", bi("wonen → wij ___", "wonen → wij ___"), [o("woonten"), o("woonden"), o("woonde")], 1, bi("n is not in 't kofschip, and wij needs the plural -den.", "n нь 't kofschip-д байхгүй, wij-д олон тооны -den.")),
      q("q3", bi("verhuizen → hij ___", "verhuizen → hij ___"), [o("verhuiste"), o("verhuizde"), o("verhuisde")], 2, bi("The infinitive has z, so -de; but z is written s before the ending.", "Үндсэн хэлбэрт z байгаа тул -de; харин төгсгөлийн өмнө s гэж бичнэ.")),
      q("q4", bi("Which form is correct for fietsen (jullie)?", "fietsen (jullie)-ийн зөв хэлбэр аль нь вэ?"), [o("jullie fietsde"), o("jullie fietsden"), o("jullie fietsten")], 2),
    ]),
  },
);

const imperfectumIrregular = lesson(
  "imperfectum-onregelmatig",
  bi("The simple past: irregular verbs", "Энгийн өнгөрсөн цаг: дүрмийн бус үйл үг"),
  bi("Ging, kwam, zag, kreeg: the strong verbs you need most.", "Ging, kwam, zag, kreeg: хамгийн хэрэгтэй хүчтэй үйл үгс."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Strong verbs change their vowel", "Хүчтэй үйл үг эгшгээ өөрчилнө"),
        bi(
          "Many frequent verbs are irregular (strong). They change the vowel and get no ending in the singular; the plural adds -en.\n\ngaan → ging / gingen\nkomen → kwam / kwamen\nzien → zag / zagen\ndoen → deed / deden\neten → at / aten\ndrinken → dronk / dronken\nschrijven → schreef / schreven\nlezen → las / lazen\nblijven → bleef / bleven\nvinden → vond / vonden\nkrijgen → kreeg / kregen\ngeven → gaf / gaven\nnemen → nam / namen\nworden → werd / werden",
          "Олон түгээмэл үйл үг дүрмийн бус (хүчтэй) байдаг. Эгшгээ өөрчилж, ганц тоонд төгсгөл авахгүй; олон тоонд -en залгана.\n\ngaan → ging / gingen (явсан)\nkomen → kwam / kwamen (ирсэн)\nzien → zag / zagen (харсан)\ndoen → deed / deden (хийсэн)\neten → at / aten (идсэн)\ndrinken → dronk / dronken (уусан)\nschrijven → schreef / schreven (бичсэн)\nlezen → las / lazen (уншсан)\nblijven → bleef / bleven (үлдсэн)\nvinden → vond / vonden (олсон; бодсон)\nkrijgen → kreeg / kregen (авсан, хүлээн авсан)\ngeven → gaf / gaven (өгсөн)\nnemen → nam / namen (авсан)\nworden → werd / werden (болсон)",
        ),
      ),
      text(
        bi("Modal and mixed verbs", "Модаль ба холимог үйл үгс"),
        bi(
          "kunnen → kon / konden, moeten → moest / moesten, willen → wilde / wilden (in speech also wou), mogen → mocht / mochten.\nSome verbs mix a vowel change with -t: denken → dacht, brengen → bracht, kopen → kocht, zoeken → zocht. And zeggen → zei / zeiden, vragen → vroeg / vroegen.",
          "kunnen → kon / konden (чадсан), moeten → moest / moesten (ёстой байсан), willen → wilde / wilden (ярианд wou ч гэдэг) (хүссэн), mogen → mocht / mochten (болж байсан, зөвшөөрөгдсөн).\nЗарим үйл үг эгшгээ сольж, -t авдаг: denken → dacht (бодсон), brengen → bracht (авчирсан), kopen → kocht (худалдаж авсан), zoeken → zocht (хайсан). Мөн zeggen → zei / zeiden (хэлсэн), vragen → vroeg / vroegen (асуусан).",
        ),
      ),
      note(bi("Learn every irregular verb as three forms: gaan – ging – gegaan, komen – kwam – gekomen, krijgen – kreeg – gekregen.", "Дүрмийн бус үйл үг бүрийг гурван хэлбэрээр нь цээжил: gaan – ging – gegaan, komen – kwam – gekomen, krijgen – kreeg – gekregen.")),
    ],
    vocabulary: [
      w("ging", "хинг", "went", "явсан"),
      w("kwam", "квам", "came", "ирсэн"),
      w("zag", "захх", "saw", "харсан"),
      w("kreeg", "крээх", "got, received", "авсан, хүлээн авсан"),
      w("vond", "фонт", "found; thought", "олсон; гэж бодсон"),
      w("schreef", "схрээф", "wrote", "бичсэн"),
      w("kon", "кон", "could", "чадсан"),
      w("moest", "муст", "had to", "ёстой байсан"),
      w("dacht", "дахт", "thought", "бодсон"),
    ],
    examples: [
      ex("Na school ging ik meteen naar huis.", "наа схоол хинг ик мэтээн наар хойс", "Хичээлийн дараа би шууд гэртээ харьсан."),
      ex("Ze kreeg een brief van de gemeente.", "зэ крээх эн брийф фан дэ хэмээнтэ", "Тэр хотын захиргаанаас захидал авсан."),
      ex("We konden de weg niet vinden.", "вэ кондэн дэ вэх нийт финдэн", "Бид замаа олж чадаагүй."),
      ex("Hij zei dat hij moe was.", "хэй зэй дат хэй му вас", "Тэр ядарсан гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("komen → wij ___", "komen → wij ___"), [o("komden"), o("kwamen"), o("kwam")], 1),
      q("q2", bi("Imperfectum of “krijgen” (ik)?", "“krijgen”-ийн imperfectum (ik)?"), [o("kreeg"), o("krijgde"), o("kroeg")], 0),
      q("q3", bi("Gisteren ___ ik een mooie film. (zien)", "Gisteren ___ ik een mooie film. (zien)"), [o("ziede"), o("zagen"), o("zag")], 2, bi("Singular: no ending, just the new vowel.", "Ганц тоо: төгсгөлгүй, зөвхөн шинэ эгшиг.")),
      q("q4", bi("Which pair is correct?", "Аль хос зөв бэ?"), [o("denken → denkte"), o("kopen → kocht"), o("zeggen → zegde")], 1),
    ]),
  },
);

const perfectumOrImperfectum = lesson(
  "perfectum-of-imperfectum",
  bi("Perfectum or imperfectum?", "Perfectum уу, imperfectum уу?"),
  bi("Which past tense to choose, and how Dutch speakers mix them.", "Аль өнгөрсөн цагийг сонгох, голландчууд хэрхэн хольж хэрэглэдэг вэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Two pasts, two jobs", "Хоёр өнгөрсөн цаг, хоёр үүрэг"),
        bi(
          "Perfectum: a finished action or a single event, especially in conversation, and when the result matters now. Ik heb mijn sleutels verloren. (I've lost my keys — I don't have them now.) Heb je het nieuws gezien?\n\nImperfectum: a story with several events in a row, descriptions and background in the past, and habits in the past. Het was koud en het regende. Elke zomer gingen we naar het platteland.",
          "Perfectum: дууссан үйлдэл, ганц үйл явдал, ялангуяа ярианд, мөн үр дүн нь одоо чухал үед. Ik heb mijn sleutels verloren. (Би түлхүүрээ гээчихсэн — одоо надад алга.) Heb je het nieuws gezien? (Мэдээ үзсэн үү?)\n\nImperfectum: дараалсан хэд хэдэн үйл явдалтай түүх, өнгөрсөн үеийн дүрслэл, орчин нөхцөл, өнгөрсөн үеийн дадал зуршил. Het was koud en het regende. (Хүйтэн байсан, бороо орж байсан.) Elke zomer gingen we naar het platteland. (Зун бүр бид хөдөө явдаг байсан.)",
        ),
      ),
      text(
        bi("The typical pattern", "Түгээмэл загвар"),
        bi(
          "Dutch speakers often open with the perfectum and then continue the story in the imperfectum:\nIk ben gisteren naar de markt geweest. Het was erg druk. Ik zag een oude vriend en we dronken samen koffie.\n\nvroeger (in the past, used to) almost always takes the imperfectum: Vroeger woonde ik in een ger. Vroeger rookte mijn vader.",
          "Голландчууд ихэвчлэн perfectum-аар эхлээд, түүхээ imperfectum-аар үргэлжлүүлдэг:\nIk ben gisteren naar de markt geweest. (Би өчигдөр зах руу явсан.) Het was erg druk. (Их хөл хөдөлгөөнтэй байсан.) Ik zag een oude vriend en we dronken samen koffie. (Хуучин найзтайгаа таараад хамт кофе уусан.)\n\nvroeger (урьд нь, … дог байсан) бараг үргэлж imperfectum-тэй: Vroeger woonde ik in een ger. (Урьд нь би гэрт амьдардаг байсан.) Vroeger rookte mijn vader. (Аав маань урьд нь тамхи татдаг байсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("vroeger", "фрухэр", "in the past, formerly", "урьд нь, эрт үед"),
      w("elke zomer", "элкэ зоомэр", "every summer", "зун бүр"),
      w("verloren", "фэрлоорэн", "lost", "гээсэн, алдсан"),
      w("druk", "дрүк", "busy, crowded", "хөл хөдөлгөөнтэй, завгүй"),
      w("samen", "саамэн", "together", "хамтдаа"),
      w("het nieuws", "хэт ниус", "the news", "мэдээ"),
      w("altijd", "алтэйт", "always", "үргэлж"),
      w("meestal", "мээстал", "usually", "ихэвчлэн"),
    ],
    examples: [
      ex("Ik heb mijn sleutels verloren.", "ик хэп мэйн слөөтэлс фэрлоорэн", "Би түлхүүрээ гээчихсэн."),
      ex("Vroeger woonde ik op het platteland.", "фрухэр воондэ ик оп хэт платтэлант", "Урьд нь би хөдөө амьдардаг байсан."),
      ex("Elke winter was het min dertig graden.", "элкэ винтэр вас хэт мин дэртэх храадэн", "Өвөл бүр хасах гучин градус байдаг байсан."),
      ex("We zijn naar Gent gegaan. Het was prachtig weer.", "вэ зэйн наар хэнт хэхаан. хэт вас прахтэх вээр", "Бид Гент явсан. Цаг агаар гайхалтай сайхан байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Vroeger ___ we elke zomer naar mijn opa.", "Vroeger ___ we elke zomer naar mijn opa."), [o("gingen"), o("zijn gegaan"), o("gaan")], 0, bi("A habit in the past: imperfectum.", "Өнгөрсөн үеийн дадал: imperfectum.")),
      q("q2", bi("“I've lost my phone (and still don't have it)” is best…", "“Би утсаа гээчихсэн (одоо ч алга)” гэдэгт хамгийн тохиромжтой нь…"), [o("Ik verloor mijn telefoon."), o("Ik heb mijn telefoon verloren."), o("Ik verlies mijn telefoon.")], 1),
      q("q3", bi("Which tense do books and news reports mostly use for stories?", "Ном, мэдээнд түүх ярихад ихэвчлэн аль цагийг хэрэглэдэг вэ?"), [bi("The present", "Одоо цаг"), bi("The future", "Ирээдүй цаг"), bi("The imperfectum", "Imperfectum")], 2),
    ]),
  },
);

const toenAlsWanneer = lesson(
  "toen-als-wanneer",
  bi("Toen, als, wanneer: telling a story", "Toen, als, wanneer: түүх ярих"),
  bi("Three words for “when”, and words that order your story.", "“Хэзээ, …үед” гэсэн гурван үг, түүхээ дараалуулах үгс."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Which “when”?", "Аль “when” вэ?"),
        bi(
          "toen — one moment or period in the past: Toen ik klein was, woonde ik in Erdenet.\nals — the present or future, and also repeated events in the past (“whenever”); als also means “if”: Als ik in Utrecht ben, bel ik je. Als het regende, bleven we binnen.\nwanneer — in questions: Wanneer ben je naar Nederland gekomen?\n\ntoen, als and wanneer in a subordinate clause send the verb to the end. If the subordinate clause comes first, the main clause starts with its verb: Toen ik achttien was, ging ik naar Ulaanbaatar.",
          "toen — өнгөрсөн үеийн нэг агшин, нэг үе: Toen ik klein was, woonde ik in Erdenet. (Намайг бага байхад Эрдэнэтэд амьдарч байсан.)\nals — одоо, ирээдүй цаг, мөн өнгөрсөнд давтагддаг үйл явдал (“… болгонд”); als мөн “хэрэв” гэсэн утгатай: Als ik in Utrecht ben, bel ik je. (Утрехтэд очвол чам руу залгая.) Als het regende, bleven we binnen. (Бороо орох болгонд бид гэртээ байдаг байсан.)\nwanneer — асуултанд: Wanneer ben je naar Nederland gekomen? (Чи хэзээ Нидерландад ирсэн бэ?)\n\nДагавар өгүүлбэрт toen, als, wanneer орвол үйл үг төгсгөлд очно. Дагавар өгүүлбэр эхэнд байвал гол өгүүлбэр үйл үгээрээ эхэлнэ: Toen ik achttien was, ging ik naar Ulaanbaatar.",
        ),
      ),
      text(
        bi("Toen as “then” and other story words", "“Дараа нь” гэсэн toen ба бусад үгс"),
        bi(
          "toen can also mean “then, at that moment”. Then it is an adverb and the verb comes right after it: Ik was moe. Toen ging ik slapen.\nOther words to order a story: eerst (first), daarna (after that), later (later), na een jaar (after a year), uiteindelijk (in the end), sindsdien (since then). They all take the verb in second place: Daarna vond ik werk.",
          "toen нь “тэгээд, тэр үед” гэсэн утгатай байж болно. Энэ үед дайвар үг бөгөөд үйл үг шууд араас нь орно: Ik was moe. Toen ging ik slapen. (Ядарсан байсан. Тэгээд унтсан.)\nТүүхээ дараалуулах бусад үгс: eerst (эхлээд), daarna (үүний дараа), later (хожим), na een jaar (жилийн дараа), uiteindelijk (эцэст нь), sindsdien (түүнээс хойш). Бүгд үйл үгийг хоёрдугаар байранд авна: Daarna vond ik werk. (Үүний дараа би ажил олсон.)",
        ),
      ),
    ],
    vocabulary: [
      w("toen", "тун", "when (one time in the past); then", "…үед (өнгөрсөнд); тэгээд"),
      w("als", "алс", "when(ever); if", "…үед, болгонд; хэрэв"),
      w("wanneer", "ванээр", "when (question)", "хэзээ"),
      w("eerst", "ээрст", "first", "эхлээд"),
      w("daarna", "даарнаа", "after that", "үүний дараа"),
      w("uiteindelijk", "ойтэйндэлэк", "in the end, finally", "эцэст нь"),
      w("sindsdien", "синтсдийн", "since then", "түүнээс хойш"),
      w("binnen", "бинэн", "inside, indoors", "дотор, гэртээ"),
    ],
    examples: [
      ex("Toen ik klein was, woonde ik in Erdenet.", "тун ик клэйн вас, воондэ ик ин эрдэнэт", "Намайг бага байхад би Эрдэнэтэд амьдардаг байсан."),
      ex("Als het regende, bleven we binnen.", "алс хэт рээхэндэ, блээвэн вэ бинэн", "Бороо орох болгонд бид гэртээ байдаг байсан."),
      ex("Eerst leerde ik Engels, daarna Nederlands.", "ээрст лээрдэ ик энгэлс, даарнаа нээдэрландс", "Эхлээд би англи хэл, дараа нь голланд хэл сурсан."),
      ex("Uiteindelijk vond ik een leuke baan.", "ойтэйндэлэк фонт ик эн лөөкэ баан", "Эцэст нь би сайхан ажил олсон."),
    ],
    quiz: quiz([
      q("q1", bi("___ ik in 2020 in Nederland aankwam, sprak ik geen Nederlands.", "___ ik in 2020 in Nederland aankwam, sprak ik geen Nederlands."), [o("Als"), o("Wanneer"), o("Toen")], 2, bi("One moment in the past: toen.", "Өнгөрсөн дэх нэг агшин: toen.")),
      q("q2", bi("___ je morgen tijd hebt, kom dan langs.", "___ je morgen tijd hebt, kom dan langs."), [o("Als"), o("Toen"), o("Daarna")], 0),
      q("q3", bi("Correct word order?", "Үгийн зөв дараалал?"), [o("Toen ik was moe, ik ging slapen."), o("Toen ik moe was, ging ik slapen."), o("Toen ik moe was, ik ging slapen.")], 1),
      q("q4", bi("“uiteindelijk” means…", "“uiteindelijk” гэдэг нь…"), [bi("first", "эхлээд"), bi("since then", "түүнээс хойш"), bi("in the end", "эцэст нь")], 2),
    ]),
  },
);

const lifeStory = lesson(
  "lezen-mijn-levensverhaal",
  bi("Reading: Oyuna's life story", "Унших: Оюунаагийн амьдралын түүх"),
  bi("A life story in the past tenses, from Arkhangai to the Netherlands.", "Архангайгаас Нидерланд хүрсэн амьдралын түүх, өнгөрсөн цагаар."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Mijn naam is Oyuna. Ik ben in 1992 geboren in een klein dorp in de provincie Arhangaj. Mijn ouders hadden veel dieren: schapen, geiten en paarden. Als kind hielp ik elke dag met de dieren. Toen ik twaalf was, ging ik naar school in de provinciehoofdstad. Ik woonde daar bij mijn tante.\n\nNa de middelbare school studeerde ik verpleegkunde in Ulaanbaatar. Daarna werkte ik vijf jaar in een ziekenhuis. In 2019 ontmoette ik mijn man, Pieter. Hij was toerist in Mongolië. Een jaar later verhuisden we samen naar Nederland.\n\nHet begin was moeilijk. Ik sprak geen Nederlands en ik miste mijn familie. Maar ik volgde een cursus, ik vond nieuwe vrienden en sinds vorig jaar werk ik weer in de zorg. Ik ben trots op mijn verhaal.",
          "Намайг Оюунаа гэдэг. Би 1992 онд Архангай аймгийн нэгэн жижиг суманд төрсөн. Аав ээж маань олон малтай байсан: хонь, ямаа, адуу. Бага байхдаа би өдөр бүр мал маллахад тусалдаг байсан. Арван хоёр настайдаа аймгийн төвийн сургуульд орсон. Тэнд нагац эгчийндээ амьдарч байлаа.\n\nДунд сургуулиа төгсөөд Улаанбаатарт сувилахуйн чиглэлээр сурсан. Дараа нь эмнэлэгт таван жил ажилласан. 2019 онд нөхөр Питертэйгээ танилцсан. Тэр Монголд жуулчлан явж байсан юм. Жилийн дараа бид хамтдаа Нидерланд руу нүүсэн.\n\nЭхэндээ хэцүү байсан. Би голланд хэл огт мэддэггүй, гэр бүлээ санадаг байлаа. Гэхдээ сургалтад хамрагдаж, шинэ найз нөхөдтэй болж, өнгөрсөн жилээс эхлэн дахин эрүүл мэндийн салбарт ажиллаж байна. Би өөрийнхөө түүхээр бахархдаг.",
        ),
      ),
      note(bi("Notice the mix: the story is in the imperfectum (hielp, ging, studeerde), but “ik ben geboren” is perfectum, and the last sentences are in the present.", "Холимогийг анзаар: түүх imperfectum-аар (hielp, ging, studeerde), харин “ik ben geboren” нь perfectum, сүүлийн өгүүлбэрүүд одоо цагаар байна.")),
    ],
    vocabulary: [
      w("het dorp", "хэт дорп", "the village", "тосгон, сум"),
      w("de provincie", "дэ провинсий", "the province", "аймаг, муж"),
      w("hielp", "хийлп", "helped (helpen)", "тусалсан"),
      w("de verpleegkunde", "дэ фэрплээхкюндэ", "nursing (study)", "сувилахуй"),
      w("ontmoette", "онтмуттэ", "met (ontmoeten)", "танилцсан, уулзсан"),
      w("miste", "мистэ", "missed (missen)", "санасан"),
      w("de zorg", "дэ зорх", "health care; care", "эрүүл мэнд, асаргааны салбар"),
      w("trots op", "тротс оп", "proud of", "…-аар бахархах"),
    ],
    examples: [
      ex("Als kind hielp ik elke dag met de dieren.", "алс кинт хийлп ик элкэ дах мэт дэ дийрэн", "Бага байхдаа би өдөр бүр мал маллахад тусалдаг байсан."),
      ex("In 2019 ontmoette ik mijn man.", "ин твээдойзэнт нэхэнтийн онтмуттэ ик мэйн ман", "2019 онд би нөхөртэйгээ танилцсан."),
      ex("Het begin was moeilijk.", "хэт бэхин вас муйлэк", "Эхлэл хэцүү байсан."),
      ex("Ik ben trots op mijn verhaal.", "ик бэн тротс оп мэйн фэрхаал", "Би түүхээрээ бахархдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Oyuna live when she went to school at twelve?", "Арван хоёр настайдаа сургуульд ороход Оюунаа хаана амьдарсан бэ?"), [bi("With her aunt", "Нагац эгчийндээ"), bi("With her parents", "Аав ээжийндээ"), bi("In a dormitory", "Дотуур байранд")], 0),
      q("q2", bi("What did Oyuna study?", "Оюунаа юу сурсан бэ?"), [bi("Economics", "Эдийн засаг"), bi("Nursing", "Сувилахуй"), bi("Tourism", "Аялал жуулчлал")], 1),
      q("q3", bi("Why was the beginning in the Netherlands difficult?", "Нидерландад эхэндээ яагаад хэцүү байсан бэ?"), [bi("She had no work permit", "Ажлын зөвшөөрөлгүй байсан"), bi("The weather was bad", "Цаг агаар муу байсан"), bi("She spoke no Dutch and missed her family", "Голланд хэл мэдэхгүй, гэр бүлээ санадаг байсан")], 2),
      q("q4", bi("“ontmoette” is the imperfectum of…", "“ontmoette” нь аль үйл үгийн imperfectum вэ?"), [o("ontmoeten"), o("moeten"), o("ontmoeden")], 0),
    ]),
  },
);

/* ───────────── Module 2: Travel — voltooid verleden tijd, voordat / nadat ───────────── */

const pluperfect = lesson(
  "voltooid-verleden-tijd",
  bi("The past perfect: had / was + participle", "Давамгай өнгөрсөн цаг: had / was + participle"),
  bi("Something that had already happened before another past event.", "Өнгөрсөн өөр нэг үйл явдлаас өмнө аль хэдийн болчихсон зүйл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form", "Бүтэц"),
        bi(
          "The voltooid verleden tijd (past perfect) is the perfectum moved one step back: use the imperfectum of hebben or zijn + the participle at the end.\n\nhebben → had / hadden: Ik had al gegeten. (I had already eaten.)\nzijn → was / waren: De trein was al vertrokken. (The train had already left.)\n\nThe choice between hebben and zijn is the same as in the perfectum: movement to a place and change take zijn (gaan, komen, vertrekken, worden, blijven).",
          "Voltooid verleden tijd (давамгай өнгөрсөн цаг) нь perfectum-ийг нэг алхам ухраасан хэлбэр: hebben эсвэл zijn-ий imperfectum + төгсгөлд participle.\n\nhebben → had / hadden: Ik had al gegeten. (Би аль хэдийн хоол идчихсэн байсан.)\nzijn → was / waren: De trein was al vertrokken. (Галт тэрэг аль хэдийн явчихсан байсан.)\n\nhebben, zijn хоёрын сонголт perfectum-тэй адил: хаа нэг газар руу хөдлөх, өөрчлөгдөх утгатай үйл үг zijn авна (gaan, komen, vertrekken, worden, blijven).",
        ),
      ),
      text(
        bi("When to use it", "Хэзээ хэрэглэх вэ"),
        bi(
          "Use it when you tell a story in the past and need to go back further: Toen ik op het station aankwam, was de trein al vertrokken. First the train left, then I arrived.\nIt is also common with nog nooit (never before): Ik had nog nooit gevlogen voordat ik naar Nederland kwam.",
          "Өнгөрсөн цагаар түүх ярьж байхдаа түүнээс ч өмнөх үйл явдлыг хэлэхэд хэрэглэнэ: Toen ik op het station aankwam, was de trein al vertrokken. (Намайг буудал дээр ирэхэд галт тэрэг аль хэдийн явчихсан байлаа.) Эхлээд галт тэрэг явсан, дараа нь би ирсэн.\nnog nooit (урьд өмнө нь хэзээ ч)-тэй түгээмэл: Ik had nog nooit gevlogen voordat ik naar Nederland kwam. (Нидерландад ирэхээсээ өмнө би хэзээ ч онгоцоор нисч байгаагүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("al", "ал", "already", "аль хэдийн"),
      w("nog nooit", "нох ноойт", "never (before)", "хэзээ ч … байгаагүй"),
      w("vertrekken", "фэртрэккэн", "to leave, depart", "явах, хөдлөх"),
      w("aankomen", "аанкоомэн", "to arrive", "ирэх, хүрэх"),
      w("vergeten", "фэрхээтэн", "to forget; forgotten", "мартах; мартсан"),
      w("missen", "миссэн", "to miss", "хоцрох; санах"),
      w("net", "нэт", "just (a moment ago)", "дөнгөж сая"),
      w("het kaartje", "хэт каартье", "the ticket", "тасалбар"),
    ],
    examples: [
      ex("Toen ik op het station aankwam, was de trein al vertrokken.", "тун ик оп хэт стасьон аанквам, вас дэ трэйн ал фэртроккэн", "Намайг буудал дээр ирэхэд галт тэрэг аль хэдийн явчихсан байлаа."),
      ex("Ik had nog nooit gevlogen.", "ик хат нох ноойт хэфлоохэн", "Би урьд нь хэзээ ч онгоцоор нисч байгаагүй."),
      ex("We hadden de kaartjes al online gekocht.", "вэ хаддэн дэ каартьес ал онлайн хэкохт", "Бид тасалбараа аль хэдийн онлайнаар авчихсан байсан."),
      ex("Hij was zijn paspoort vergeten.", "хэй вас зэйн паспоорт фэрхээтэн", "Тэр паспортоо мартчихсан байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Toen we aankwamen, ___ de film al begonnen.", "Toen we aankwamen, ___ de film al begonnen."), [o("had"), o("was"), o("is")], 1, bi("beginnen takes zijn.", "beginnen нь zijn авдаг.")),
      q("q2", bi("Ik ___ nog nooit sneeuw gezien.", "Ik ___ nog nooit sneeuw gezien."), [o("had"), o("was"), o("werd")], 0),
      q("q3", bi("What happened first? “Toen Bat belde, was Saruul al naar huis gegaan.”", "Аль нь эхэлж болсон бэ? “Toen Bat belde, was Saruul al naar huis gegaan.”"), [bi("Bat called", "Бат залгасан"), bi("Both at the same time", "Хоёулаа зэрэг"), bi("Saruul went home", "Саруул гэртээ харьсан")], 2),
    ]),
  },
);

const voordatNadat = lesson(
  "voordat-en-nadat",
  bi("Voordat and nadat", "Voordat ба nadat"),
  bi("Before and after: linking events in time with subordinate clauses.", "Өмнө ба дараа: үйл явдлыг цаг хугацаагаар холбох дагавар өгүүлбэр."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Conjunctions send the verb to the end", "Холбоос үйл үгийг төгсгөлд нь илгээнэ"),
        bi(
          "voordat (before) and nadat (after) start a subordinate clause, so all verbs go to the end:\nIk controleer mijn paspoort voordat ik vertrek.\nIk ging naar het station nadat ik had ontbeten.\n\nWith nadat you usually use a perfect tense, because the action is finished. If the subordinate clause comes first, the main clause begins with its verb (verb, verb): Nadat we hadden ingecheckt, dronken we koffie.",
          "voordat (…-аас өмнө), nadat (…-ын дараа) дагавар өгүүлбэр эхлүүлдэг тул бүх үйл үг төгсгөлд очно:\nIk controleer mijn paspoort voordat ik vertrek. (Явахаасаа өмнө паспортоо шалгана.)\nIk ging naar het station nadat ik had ontbeten. (Өглөөний цайгаа уусныхаа дараа буудал руу явсан.)\n\nnadat-тай ихэвчлэн төгссөн цаг хэрэглэнэ, учир нь үйлдэл дууссан байна. Дагавар өгүүлбэр эхэнд байвал гол өгүүлбэр үйл үгээрээ эхэлнэ (үйл үг, үйл үг): Nadat we hadden ingecheckt, dronken we koffie. (Бүртгүүлсний дараа бид кофе уусан.)",
        ),
      ),
      text(
        bi("voor / na with a noun", "Нэр үгтэй voor / na"),
        bi(
          "Before a noun use the prepositions voor and na, not voordat / nadat:\nvoor het vertrek (before departure), na het ontbijt (after breakfast), na de vakantie (after the holiday).\nCompare: Na het eten gingen we wandelen. = Nadat we hadden gegeten, gingen we wandelen.",
          "Нэр үгийн өмнө voordat / nadat биш, voor ба na угтвар үг хэрэглэнэ:\nvoor het vertrek (хөдлөхөөс өмнө), na het ontbijt (өглөөний цайны дараа), na de vakantie (амралтын дараа).\nХарьцуул: Na het eten gingen we wandelen. = Nadat we hadden gegeten, gingen we wandelen. (Хоол идсэнийхээ дараа бид алхахаар явсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("voordat", "фоордат", "before (conjunction)", "…-аас өмнө"),
      w("nadat", "наадат", "after (conjunction)", "…-ын дараа"),
      w("ontbijten", "онтбэйтэн", "to have breakfast", "өглөөний цай уух"),
      w("inchecken", "инчэккэн", "to check in", "бүртгүүлэх"),
      w("controleren", "контролээрэн", "to check", "шалгах"),
      w("het vertrek", "хэт фэртрэк", "the departure", "хөдлөх, явах"),
      w("de vakantie", "дэ факансий", "the holiday", "амралт"),
      w("wandelen", "вандэлэн", "to walk, hike", "алхах, зугаалах"),
    ],
    examples: [
      ex("Voordat je vertrekt, moet je je paspoort controleren.", "фоордат е фэртрэкт, муут е е паспоорт контролээрэн", "Явахаасаа өмнө паспортоо шалгах хэрэгтэй."),
      ex("Nadat we hadden ingecheckt, dronken we koffie.", "наадат вэ хаддэн инхэчэкт, дронкэн вэ коффий", "Бүртгүүлсний дараа бид кофе уусан."),
      ex("Na de vakantie begin ik met een nieuwe cursus.", "наа дэ факансий бэхин ик мэт эн нийвэ курсус", "Амралтын дараа би шинэ сургалтад суралцаж эхэлнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Ik poets mijn tanden voordat ik ___.", "Ik poets mijn tanden voordat ik ___."), [o("ga slapen"), o("slapen ga ik"), o("ga ik slapen")], 0),
      q("q2", bi("Nadat hij had gegeten, ___", "Nadat hij had gegeten, ___"), [o("hij ging naar bed."), o("ging hij naar bed."), o("hij naar bed ging.")], 1, bi("Subordinate clause first, so the main clause starts with the verb.", "Дагавар өгүүлбэр эхэнд тул гол өгүүлбэр үйл үгээр эхэлнэ.")),
      q("q3", bi("___ het ontbijt ga ik werken.", "___ het ontbijt ga ik werken."), [o("Nadat"), o("Voordat"), o("Na")], 2, bi("Before a noun: na / voor.", "Нэр үгийн өмнө: na / voor.")),
    ]),
  },
);

const onTheRoad = lesson(
  "op-reis",
  bi("On the road: trains, planes and delays", "Замд: галт тэрэг, онгоц, саатал"),
  bi("Book a trip, change trains and deal with problems.", "Аялал захиалах, галт тэрэг солих, асуудлыг шийдэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Travelling in the Netherlands and Belgium", "Нидерланд, Бельгид зорчих"),
        bi(
          "In the Netherlands most people travel by train, bus and bike. You check in and out at the gates with your bank card or an OV-chipkaart (the public transport card). In Belgium the national railway is the NMBS; you buy a ticket in the app or at the machine.\n\nUseful questions: Van welk spoor vertrekt de trein naar Gent? (From which platform…?) Moet ik overstappen? (Do I have to change?) Heeft de trein vertraging? (Is the train delayed?) Mijn vlucht is geannuleerd. Wat moet ik nu doen?",
          "Нидерландад ихэнх хүн галт тэрэг, автобус, дугуйгаар зорчдог. Хаалган дээр банкны карт эсвэл OV-chipkaart (нийтийн тээврийн карт)-аар нэвтэрч, гарахдаа дахин уншуулна. Бельгийн үндэсний төмөр зам нь NMBS; тасалбарыг аппликейшн эсвэл машинаас авна.\n\nХэрэгтэй асуултууд: Van welk spoor vertrekt de trein naar Gent? (Гент рүү явах галт тэрэг аль замаас хөдлөх вэ?) Moet ik overstappen? (Сольж суух хэрэгтэй юу?) Heeft de trein vertraging? (Галт тэрэг хоцорч байна уу?) Mijn vlucht is geannuleerd. Wat moet ik nu doen? (Миний нислэг цуцлагдсан. Одоо яах ёстой вэ?)",
        ),
      ),
      note(bi("Dutch: de trein valt uit = the train is cancelled; een storing = a (technical) disruption. You will hear both in station announcements.", "Голланд: de trein valt uit = галт тэрэг цуцлагдсан; een storing = (техникийн) саатал. Буудлын зарлалд хоёуланг нь сонсоно.")),
    ],
    vocabulary: [
      w("boeken", "букэн", "to book", "захиалах"),
      w("de vlucht", "дэ флүхт", "the flight", "нислэг"),
      w("de vertraging", "дэ фэртраахинг", "the delay", "саатал, хоцролт"),
      w("geannuleerd", "хэанюлээрт", "cancelled", "цуцлагдсан"),
      w("overstappen", "оофэрстаппэн", "to change (trains)", "сольж суух"),
      w("het spoor", "хэт споор", "the platform, track", "зам (тавцан)"),
      w("de bagage", "дэ бахааже", "the luggage", "ачаа тээш"),
      w("de storing", "дэ стоорин", "the disruption, fault", "саатал, эвдрэл"),
      w("een retourtje", "эн рэтуртье", "a return ticket", "буцах тасалбартай тасалбар"),
    ],
    examples: [
      ex("Van welk spoor vertrekt de trein naar Gent?", "фан вэлк споор фэртрэкт дэ трэйн наар хэнт?", "Гент рүү явах галт тэрэг аль замаас хөдлөх вэ?"),
      ex("De trein heeft twintig minuten vertraging.", "дэ трэйн хээфт твинтэх минютэн фэртраахинг", "Галт тэрэг хорин минут хоцорч байна."),
      ex("In Amersfoort moet u overstappen.", "ин аамэрсфоорт муут ю оофэрстаппэн", "Та Амерсфоортод сольж суух хэрэгтэй."),
      ex("Mijn vlucht is geannuleerd.", "мэйн флүхт ис хэанюлээрт", "Миний нислэг цуцлагдсан."),
    ],
    quiz: quiz([
      q("q1", bi("“De trein valt uit” means…", "“De trein valt uit” гэдэг нь…"), [bi("The train is full", "Галт тэрэг дүүрэн"), bi("The train is cancelled", "Галт тэрэг цуцлагдсан"), bi("The train is early", "Галт тэрэг эрт ирсэн")], 1),
      q("q2", bi("How do you ask if you need to change trains?", "Сольж суух эсэхээ яаж асуух вэ?"), [o("Moet ik overstappen?"), o("Moet ik uitvallen?"), o("Moet ik boeken?")], 0),
      q("q3", bi("“vertraging” is…", "“vertraging” гэдэг нь…"), [bi("a ticket", "тасалбар"), bi("a platform", "тавцан"), bi("a delay", "саатал")], 2),
    ]),
  },
);

const separableSub = lesson(
  "scheidbare-werkwoorden-in-de-bijzin",
  bi("Separable verbs in subordinate clauses", "Дагавар өгүүлбэр дэх салдаг үйл үг"),
  bi("Ik stap over, but … omdat ik overstap.", "Ik stap over, харин … omdat ik overstap."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Apart in the main clause, together at the end", "Гол өгүүлбэрт салж, төгсгөлд нийлнэ"),
        bi(
          "Separable verbs (opstaan, aankomen, overstappen, instappen, ophalen) split in a main clause: De trein komt om tien uur aan.\nIn a subordinate clause the verb goes to the end, and there the two parts join again: Weet je wanneer de trein aankomt? Ik ben moe omdat ik om vijf uur opsta.\n\nWith a modal the infinitive stays whole: … omdat ik in Utrecht moet overstappen.\nIn the perfectum, ge- goes in the middle: aangekomen, opgestaan, overgestapt: … dat de trein al is aangekomen.\nWith te, te also goes in the middle: Het is tijd om op te staan.",
          "Салдаг үйл үг (opstaan, aankomen, overstappen, instappen, ophalen) гол өгүүлбэрт хоёр хуваагдана: De trein komt om tien uur aan. (Галт тэрэг арван цагт ирнэ.)\nДагавар өгүүлбэрт үйл үг төгсгөлд очих бөгөөд тэнд хоёр хэсэг дахин нийлнэ: Weet je wanneer de trein aankomt? (Галт тэрэг хэзээ ирэхийг мэдэх үү?) Ik ben moe omdat ik om vijf uur opsta. (Таван цагт босдог болохоор ядарсан.)\n\nМодаль үйл үгтэй бол үндсэн хэлбэр бүтэн үлдэнэ: … omdat ik in Utrecht moet overstappen.\nPerfectum-д ge- дунд нь орно: aangekomen, opgestaan, overgestapt: … dat de trein al is aangekomen.\nte-тэй бол te мөн дунд нь орно: Het is tijd om op te staan. (Босох цаг боллоо.)",
        ),
      ),
      note(bi("Verbs with be-, ver-, ont-, her-, ge- never separate: vertrekken, betalen, ontmoeten. So: De trein vertrekt om acht uur — no separation.", "be-, ver-, ont-, her-, ge- угтвартай үйл үг хэзээ ч салдаггүй: vertrekken, betalen, ontmoeten. Тиймээс: De trein vertrekt om acht uur — салахгүй.")),
    ],
    vocabulary: [
      w("opstaan", "опстаан", "to get up", "босох"),
      w("instappen", "инстаппэн", "to get on (board)", "суух (тээврийн хэрэгсэлд)"),
      w("uitstappen", "ойтстаппэн", "to get off", "буух"),
      w("ophalen", "опхаалэн", "to pick up, collect", "очиж авах"),
      w("terugkomen", "трүхкоомэн", "to come back", "буцаж ирэх"),
      w("afspreken", "афспрээкэн", "to arrange, agree to meet", "болзох, тохиролцох"),
      w("omdat", "омдат", "because", "учир нь, …болохоор"),
      w("wanneer", "ванээр", "when", "хэзээ"),
    ],
    examples: [
      ex("Weet je wanneer de trein aankomt?", "вээт е ванээр дэ трэйн аанкомт?", "Галт тэрэг хэзээ ирэхийг мэдэх үү?"),
      ex("Ik ben moe omdat ik om vijf uur opsta.", "ик бэн му омдат ик ом фэйф үүр опстаа", "Таван цагт босдог болохоор би ядарсан."),
      ex("Hij zegt dat hij morgen terugkomt.", "хэй зэхт дат хэй моорхэн трүхкомт", "Тэр маргааш буцаж ирнэ гэж хэлж байна."),
      ex("Vergeet niet om in Utrecht over te stappen.", "фэрхээт нийт ом ин ютрэхт оофэр тэ стаппэн", "Утрехтэд сольж суухаа бүү мартаарай."),
    ],
    quiz: quiz([
      q("q1", bi("Ik weet niet hoe laat de bus ___.", "Ik weet niet hoe laat de bus ___."), [o("komt aan"), o("aankomt"), o("aan komt")], 1),
      q("q2", bi("Participle of “overstappen”?", "“overstappen”-ий participle?"), [o("overgestapt"), o("geoverstapt"), o("overstapt")], 0),
      q("q3", bi("Which verb does NOT separate?", "Аль үйл үг салдаггүй вэ?"), [o("opstaan"), o("ophalen"), o("vertrekken")], 2),
      q("q4", bi("Het is tijd om ___.", "Het is tijd om ___."), [o("te opstaan"), o("op te staan"), o("opstaan te")], 1),
    ]),
  },
);

const stationDialogue = lesson(
  "gesprek-op-het-station",
  bi("Conversation: a cancelled train", "Яриа: цуцлагдсан галт тэрэг"),
  bi("Bat asks for help at the service desk in Utrecht.", "Бат Утрехтийн буудлын үйлчилгээний цэгээс тусламж хүсэв."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Bat: Pardon, mevrouw. Mijn trein naar Groningen valt uit. Hoe kan ik nu het beste reizen?\nMedewerker: Er is een storing tussen Amersfoort en Zwolle. Over tien minuten vertrekt er een trein naar Amersfoort. Daar stapt u over op een bus naar Zwolle.\nBat: Moet ik een nieuw kaartje kopen?\nMedewerker: Nee, dat hoeft niet. U kunt met hetzelfde kaartje reizen.\nBat: En weet u hoe laat ik dan in Groningen aankom?\nMedewerker: Ongeveer om half acht, dus een uur later dan gepland.\nBat: Kan ik geld terugkrijgen voor de vertraging?\nMedewerker: Ja, bij meer dan een halfuur vertraging kunt u online geld terugvragen.\nBat: Fijn. Dank u wel voor uw hulp.\nMedewerker: Graag gedaan. Goede reis!",
          "Bat: Pardon, mevrouw. Mijn trein naar Groningen valt uit. Hoe kan ik nu het beste reizen? (Уучлаарай, хатагтай. Гронинген рүү явах галт тэрэг маань цуцлагдлаа. Одоо яаж явсан нь дээр вэ?)\nMedewerker: Er is een storing tussen Amersfoort en Zwolle. Over tien minuten vertrekt er een trein naar Amersfoort. Daar stapt u over op een bus naar Zwolle. (Амерсфоорт, Зволле хоёрын хооронд саатал гарсан. Арван минутын дараа Амерсфоорт руу галт тэрэг хөдөлнө. Тэндээс Зволле руу явах автобусанд сольж сууна.)\nBat: Moet ik een nieuw kaartje kopen? (Шинэ тасалбар авах хэрэгтэй юу?)\nMedewerker: Nee, dat hoeft niet. U kunt met hetzelfde kaartje reizen. (Үгүй, шаардлагагүй. Тэр тасалбараараа явж болно.)\nBat: En weet u hoe laat ik dan in Groningen aankom? (Тэгвэл би Гронингенд хэдэн цагт хүрэхийг та мэдэх үү?)\nMedewerker: Ongeveer om half acht, dus een uur later dan gepland. (Ойролцоогоор долоо хагаст, өөрөөр хэлбэл төлөвлөснөөс нэг цагийн хойно.)\nBat: Kan ik geld terugkrijgen voor de vertraging? (Хоцролтын төлөө мөнгөө буцааж авч болох уу?)\nMedewerker: Ja, bij meer dan een halfuur vertraging kunt u online geld terugvragen. (Тийм, хагас цагаас дээш хоцорвол онлайнаар мөнгөө буцааж хүсэж болно.)\nBat: Fijn. Dank u wel voor uw hulp. (Сайн байна. Тусалсанд баярлалаа.)\nMedewerker: Graag gedaan. Goede reis! (Зүгээр зүгээр. Сайн яваарай!)",
        ),
      ),
      note(bi("half acht = 7:30 (half before eight). “Dat hoeft niet” is the polite way to say “that's not necessary”.", "half acht = 7:30 (наймаас хагасын өмнө). “Dat hoeft niet” нь “шаардлагагүй” гэдгийг эелдгээр хэлэх арга.")),
    ],
    vocabulary: [
      w("de medewerker", "дэ мээдэвэркэр", "the staff member", "ажилтан"),
      w("het beste", "хэт бэстэ", "best", "хамгийн сайн"),
      w("hetzelfde", "хэтсэлфдэ", "the same", "ижил, тэр л"),
      w("dat hoeft niet", "дат хуфт нийт", "that's not necessary", "шаардлагагүй"),
      w("ongeveer", "онхэфээр", "about, approximately", "ойролцоогоор"),
      w("gepland", "хэплант", "planned", "төлөвлөсөн"),
      w("terugvragen", "трүхфраахэн", "to ask back, claim back", "буцааж нэхэх"),
      w("Goede reis!", "худэ рэйс", "Have a good trip!", "Сайн яваарай!"),
    ],
    examples: [
      ex("Mijn trein valt uit.", "мэйн трэйн фалт ойт", "Миний галт тэрэг цуцлагдлаа."),
      ex("Daar stapt u over op een bus.", "даар стапт ю оофэр оп эн бүс", "Тэнд та автобусанд сольж сууна."),
      ex("Weet u hoe laat ik in Groningen aankom?", "вээт ю ху лаат ик ин хроонинэн аанком?", "Би Гронингенд хэдэн цагт хүрэхийг та мэдэх үү?"),
      ex("Kan ik geld terugkrijgen?", "кан ик хэлт трүхкрэйхэн?", "Мөнгөө буцааж авч болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Bat take his train?", "Бат яагаад галт тэргэндээ сууж чадахгүй байна вэ?"), [bi("He missed it", "Хоцорсон"), bi("He has no ticket", "Тасалбаргүй"), bi("There is a disruption and it is cancelled", "Саатал гараад цуцлагдсан")], 2),
      q("q2", bi("Does Bat need a new ticket?", "Батад шинэ тасалбар хэрэгтэй юу?"), [bi("No", "Үгүй"), bi("Yes, for the bus", "Тийм, автобусанд"), bi("Yes, a return", "Тийм, буцах тасалбар")], 0),
      q("q3", bi("When will he arrive in Groningen?", "Тэр Гронингенд хэзээ хүрэх вэ?"), [bi("At 8:30", "8:30-д"), bi("At about 7:30", "7:30 орчимд"), bi("At 6:30", "6:30-д")], 1),
      q("q4", bi("When can you claim money back?", "Мөнгөө хэзээ буцааж нэхэж болох вэ?"), [bi("Always", "Үргэлж"), bi("Only at the desk", "Зөвхөн цэг дээр"), bi("After more than half an hour's delay", "Хагас цагаас дээш хоцорсны дараа")], 2),
    ]),
  },
);

/* ───────────── Module 3: Work and applying for jobs ───────────── */

const jobSearch = lesson(
  "op-zoek-naar-werk",
  bi("Looking for work", "Ажил хайх"),
  bi("Vacancies, CVs, agencies and contracts.", "Ажлын байр, CV, зуучлагч агентлаг, гэрээ."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("How people find work", "Хүмүүс хэрхэн ажил олдог вэ"),
        bi(
          "In the Netherlands and Belgium you find vacatures (vacancies) on job websites, on company websites and through your network. Many people start through an uitzendbureau (temporary employment agency). In the Netherlands the UWV helps job seekers; in Flanders the VDAB does.\n\nTo apply (solliciteren) you usually send a cv and a motivatiebrief (cover letter). If they like it, you are invited for a sollicitatiegesprek (job interview).\n\nContracts: een tijdelijk contract (temporary) or een vast contract (permanent); fulltime or parttime (for example 32 uur per week).",
          "Нидерланд, Бельгид vacatures (ажлын байрны зар)-ыг ажлын вэб сайт, компанийн сайт, танил хүрээгээрээ олно. Олон хүн uitzendbureau (түр ажлын зуучлагч агентлаг)-аар дамжуулан ажил эхэлдэг. Нидерландад UWV, Фландерст VDAB ажил хайгчдад тусалдаг.\n\nАжилд орох хүсэлт гаргахдаа (solliciteren) ихэвчлэн cv болон motivatiebrief (хүсэлтийн захидал) илгээнэ. Таалагдвал sollicitatiegesprek (ажлын ярилцлага)-д урина.\n\nГэрээ: een tijdelijk contract (түр) эсвэл een vast contract (байнгын); бүтэн цаг эсвэл хагас цаг (жишээ нь долоо хоногт 32 цаг).",
        ),
      ),
    ],
    vocabulary: [
      w("de vacature", "дэ фаакатүүрэ", "the vacancy", "ажлын байрны зар"),
      w("solliciteren (naar)", "солисийтээрэн (наар)", "to apply (for)", "ажилд орох хүсэлт гаргах"),
      w("de motivatiebrief", "дэ мотиваасийбрийф", "the cover letter", "хүсэлтийн захидал"),
      w("het uitzendbureau", "хэт ойтзэндбюроо", "the temp agency", "түр ажлын агентлаг"),
      w("de werkgever", "дэ вэркхээфэр", "the employer", "ажил олгогч"),
      w("de werknemer", "дэ вэркнээмэр", "the employee", "ажилтан"),
      w("een vast contract", "эн фаст контракт", "a permanent contract", "байнгын гэрээ"),
      w("de werkervaring", "дэ вэркэрфаарин", "work experience", "ажлын туршлага"),
      w("het salaris", "хэт салаарис", "the salary", "цалин"),
    ],
    examples: [
      ex("Ik zoek een baan in de logistiek.", "ик зук эн баан ин дэ лохистийк", "Би ложистикийн салбарт ажил хайж байна."),
      ex("Ik heb via een uitzendbureau werk gevonden.", "ик хэп фийя эн ойтзэндбюроо вэрк хэфондэн", "Би түр ажлын агентлагаар дамжуулан ажил олсон."),
      ex("Hij heeft een vast contract gekregen.", "хэй хээфт эн фаст контракт хэкрээхэн", "Тэр байнгын гэрээ авсан."),
      ex("Hoeveel werkervaring heeft u?", "хуфээл вэркэрфаарин хээфт ю?", "Та хэр их ажлын туршлагатай вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("A “vacature” is…", "“vacature” гэдэг нь…"), [bi("a holiday", "амралт"), bi("a job vacancy", "ажлын байрны зар"), bi("a salary", "цалин")], 1),
      q("q2", bi("Who pays your salary?", "Цалинг хэн өгдөг вэ?"), [o("de werkgever"), o("de werknemer"), o("de vacature")], 0),
      q("q3", bi("“een vast contract” is…", "“een vast contract” гэдэг нь…"), [bi("a temporary contract", "түр гэрээ"), bi("a broken contract", "цуцлагдсан гэрээ"), bi("a permanent contract", "байнгын гэрээ")], 2),
    ]),
  },
);

const omTe = lesson(
  "om-te-infinitief",
  bi("Om … te + infinitive", "Om … te + үндсэн хэлбэр"),
  bi("Saying why you do something, and verbs that take te.", "Юуны тулд хийж байгаагаа хэлэх, te авдаг үйл үгс."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Purpose: om … te", "Зорилго: om … te"),
        bi(
          "om … te + infinitive (at the end) means “(in order) to”: Ik leer Nederlands om hier te werken. Ze spaart geld om een auto te kopen.\nWith a separable verb, te goes between the parts: Ik bel om een afspraak af te zeggen.\nAlso: zonder … te (without …-ing): Hij vertrok zonder iets te zeggen. In plaats van … te (instead of): In plaats van te klagen, ging ze zelf aan het werk.",
          "om … te + үндсэн хэлбэр (төгсгөлд) нь “…-ын тулд” гэсэн утгатай: Ik leer Nederlands om hier te werken. (Энд ажиллахын тулд голланд хэл сурч байна.) Ze spaart geld om een auto te kopen. (Тэр машин авахын тулд мөнгө хуримтлуулж байна.)\nСалдаг үйл үгтэй бол te хоёр хэсгийн дунд орно: Ik bel om een afspraak af te zeggen. (Цаг захиалгаа цуцлахаар залгаж байна.)\nМөн: zonder … te (…-гүйгээр): Hij vertrok zonder iets te zeggen. (Тэр юу ч хэлэлгүй явсан.) In plaats van … te (…-ын оронд): In plaats van te klagen, ging ze zelf aan het werk. (Гомдоллохын оронд тэр өөрөө ажилдаа орсон.)",
        ),
      ),
      text(
        bi("Verbs with te, and verbs without", "te-тэй ба te-гүй үйл үгс"),
        bi(
          "Many verbs are followed by te + infinitive: proberen (try), beginnen (begin), vergeten (forget), besluiten (decide), hopen (hope), van plan zijn (plan), durven (dare): Ik probeer elke dag Nederlands te spreken. Ze is begonnen te studeren.\n\nNo te after modals (kunnen, moeten, willen, mogen, zullen) and after gaan, komen, blijven, laten, horen, zien: Ik wil werken. Ik ga morgen solliciteren.",
          "Олон үйл үгийн араас te + үндсэн хэлбэр ордог: proberen (оролдох), beginnen (эхлэх), vergeten (мартах), besluiten (шийдэх), hopen (найдах), van plan zijn (төлөвлөх), durven (зүрхлэх): Ik probeer elke dag Nederlands te spreken. (Өдөр бүр голландаар ярихыг хичээдэг.) Ze is begonnen te studeren. (Тэр суралцаж эхэлсэн.)\n\nМодаль үйл үг (kunnen, moeten, willen, mogen, zullen) болон gaan, komen, blijven, laten, horen, zien-ий араас te орохгүй: Ik wil werken. (Би ажиллахыг хүсч байна.) Ik ga morgen solliciteren. (Маргааш ажилд орох хүсэлт гаргана.)",
        ),
      ),
    ],
    vocabulary: [
      w("proberen", "проообээрэн", "to try", "оролдох, хичээх"),
      w("besluiten", "бэслойтэн", "to decide", "шийдэх"),
      w("van plan zijn", "фан план зэйн", "to plan, intend", "төлөвлөх, санаатай байх"),
      w("sparen", "спаарэн", "to save (money)", "хуримтлуулах"),
      w("afzeggen", "афзэххэн", "to cancel (an appointment)", "цуцлах"),
      w("zonder", "зондэр", "without", "…гүйгээр"),
      w("in plaats van", "ин плаатс фан", "instead of", "…-ын оронд"),
      w("durven", "дүрвэн", "to dare", "зүрхлэх"),
    ],
    examples: [
      ex("Ik leer Nederlands om in Nederland te werken.", "ик лээр нээдэрландс ом ин нээдэрлант тэ вэркэн", "Би Нидерландад ажиллахын тулд голланд хэл сурч байна."),
      ex("Ik probeer elke dag te oefenen.", "ик проообээр элкэ дах тэ уфэнэн", "Би өдөр бүр дасгал хийхийг хичээдэг."),
      ex("Ze heeft besloten om een cursus te volgen.", "зэ хээфт бэслоотэн ом эн курсус тэ фолхэн", "Тэр сургалтад суухаар шийдсэн."),
      ex("Hij vertrok zonder iets te zeggen.", "хэй фэртрок зондэр ийтс тэ зэххэн", "Тэр юу ч хэлэлгүй явсан."),
    ],
    quiz: quiz([
      q("q1", bi("Ik spaar geld om een fiets ___.", "Ik spaar geld om een fiets ___."), [o("te kopen"), o("kopen"), o("gekocht")], 0),
      q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [o("Ik wil te werken."), o("Ik ga te solliciteren."), o("Ik probeer te werken.")], 2, bi("No te after willen or gaan; proberen takes te.", "willen, gaan-ы араас te орохгүй; proberen te авна.")),
      q("q3", bi("Ik bel om de afspraak ___.", "Ik bel om de afspraak ___."), [o("te afzeggen"), o("af te zeggen"), o("afzeggen te")], 1),
    ]),
  },
);

const coverLetter = lesson(
  "een-motivatiebrief-schrijven",
  bi("Writing a cover letter", "Хүсэлтийн захидал бичих"),
  bi("The formal letter: structure, fixed phrases and u.", "Албан захидал: бүтэц, тогтмол хэллэг, u."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Structure and fixed phrases", "Бүтэц ба тогтмол хэллэгүүд"),
        bi(
          "A formal letter uses u and fixed phrases.\nOpening: Geachte heer De Vries, / Geachte mevrouw Jansen, / Geachte heer, mevrouw, (if you don't know the name)\nFirst sentence: Met veel belangstelling heb ik uw vacature voor … gelezen. Graag solliciteer ik naar deze functie.\nMiddle: Ik heb drie jaar ervaring als … / Ik ben goed in … / Ik werk graag in een team.\nEnd: Graag licht ik mijn motivatie toe in een persoonlijk gesprek. (I would be happy to explain my motivation in an interview.)\nClosing: Met vriendelijke groet, + your name.",
          "Албан захидалд u болон тогтмол хэллэг хэрэглэнэ.\nЭхлэл: Geachte heer De Vries, / Geachte mevrouw Jansen, / Geachte heer, mevrouw, (нэрийг нь мэдэхгүй бол) — Эрхэм ноён/хатагтай …\nЭхний өгүүлбэр: Met veel belangstelling heb ik uw vacature voor … gelezen. (Таны … ажлын байрны зарыг ихээхэн сонирхон уншлаа.) Graag solliciteer ik naar deze functie. (Энэ албан тушаалд орох хүсэлтээ илгээж байна.)\nДунд хэсэг: Ik heb drie jaar ervaring als … (… -аар гурван жилийн туршлагатай) / Ik ben goed in … (…-д сайн) / Ik werk graag in een team. (Багаар ажиллах дуртай.)\nТөгсгөл: Graag licht ik mijn motivatie toe in een persoonlijk gesprek. (Хүсэл зоригоо биечлэн уулзаж тайлбарлахдаа баяртай байх болно.)\nХаалт: Met vriendelijke groet, (Хүндэтгэсэн,) + нэрээ.",
        ),
      ),
      text(
        bi("Example letter", "Захидлын жишээ"),
        bi(
          "Geachte mevrouw Jansen,\n\nMet veel belangstelling heb ik uw vacature voor magazijnmedewerker gelezen. Graag solliciteer ik naar deze functie.\n\nIk heb vier jaar ervaring in een magazijn in Ulaanbaatar. Ik ben nauwkeurig, ik werk graag in een team en ik heb een heftruckcertificaat. Sinds 2023 woon ik in Tilburg en ik volg een cursus Nederlands op B1-niveau.\n\nGraag licht ik mijn motivatie toe in een persoonlijk gesprek.\n\nMet vriendelijke groet,\nGanbold Dorj",
          "Эрхэм хатагтай Янсен,\n\nТаны агуулахын ажилтны ажлын байрны зарыг ихээхэн сонирхон уншлаа. Энэ албан тушаалд орох хүсэлтээ илгээж байна.\n\nБи Улаанбаатарт агуулахад дөрвөн жил ажилласан туршлагатай. Нямбай, багаар ажиллах дуртай бөгөөд ачигч машины үнэмлэхтэй. 2023 оноос хойш Тилбургт амьдарч, B1 түвшний голланд хэлний сургалтад суралцаж байна.\n\nХүсэл зоригоо биечлэн уулзаж тайлбарлахдаа баяртай байх болно.\n\nХүндэтгэсэн,\nДоржийн Ганболд",
        ),
      ),
      note(bi("In a formal letter, never start with “Hoi” or “Beste” + first name, and always use u / uw, not jij / jouw.", "Албан захидлыг “Hoi” эсвэл “Beste” + өөрийн нэрээр хэзээ ч бүү эхэл, үргэлж jij / jouw биш u / uw хэрэглэ.")),
    ],
    vocabulary: [
      w("Geachte heer, mevrouw", "хэахтэ хээр, мэфрау", "Dear Sir or Madam", "Эрхэм ноён, хатагтай"),
      w("de belangstelling", "дэ бэлангстэллинг", "interest", "сонирхол"),
      w("de functie", "дэ фүнксий", "the position, job", "албан тушаал"),
      w("nauwkeurig", "наукөөрэх", "accurate, precise", "нямбай"),
      w("toelichten", "тулихтэн", "to explain, clarify", "тайлбарлах"),
      w("persoonlijk", "пэрсоонлэк", "personal(ly)", "биечлэн, хувийн"),
      w("Met vriendelijke groet", "мэт фрийндэлэкэ хрут", "Kind regards", "Хүндэтгэсэн"),
      w("het magazijn", "хэт махаазэйн", "the warehouse", "агуулах"),
    ],
    examples: [
      ex("Met veel belangstelling heb ik uw vacature gelezen.", "мэт фээл бэлангстэллинг хэп ик юв фаакатүүрэ хэлээзэн", "Таны ажлын байрны зарыг ихээхэн сонирхон уншлаа."),
      ex("Graag solliciteer ik naar deze functie.", "храах солисийтээр ик наар дээзэ фүнксий", "Энэ албан тушаалд орох хүсэлтээ илгээж байна."),
      ex("Ik heb vier jaar ervaring in een magazijn.", "ик хэп фийр яар эрфаарин ин эн махаазэйн", "Би агуулахад дөрвөн жилийн туршлагатай."),
    ],
    quiz: quiz([
      q("q1", bi("Best opening if you don't know the name?", "Нэрийг нь мэдэхгүй бол хамгийн тохиромжтой эхлэл?"), [o("Hoi allemaal,"), o("Geachte heer, mevrouw,"), o("Beste vriend,")], 1),
      q("q2", bi("How do you close a formal letter?", "Албан захидлыг яаж хаах вэ?"), [o("Met vriendelijke groet,"), o("Doei!"), o("Tot straks,")], 0),
      q("q3", bi("In a formal letter you write…", "Албан захидалд…"), [o("jij en jouw"), o("je en je"), o("u en uw")], 2),
    ]),
  },
);

const fixedPrepositions = lesson(
  "werkwoorden-met-vast-voorzetsel",
  bi("Verbs with fixed prepositions", "Тогтмол угтвар үгтэй үйл үгс"),
  bi("Wachten op, denken aan, solliciteren naar: learn them as one unit.", "Wachten op, denken aan, solliciteren naar: нэг бүхэл болгон цээжил."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verb + preposition = one unit", "Үйл үг + угтвар үг = нэг нэгж"),
        bi(
          "Many Dutch verbs always go with a fixed preposition. The preposition is often different from English, so learn the pair:\nwachten op (wait for), denken aan (think of/about), houden van (love, like), praten over (talk about), zorgen voor (take care of), kijken naar (look at), luisteren naar (listen to), solliciteren naar (apply for), reageren op (respond to), zich interesseren voor (be interested in), beginnen aan / met (start on/with).\n\nAdjectives too: bang zijn voor (afraid of), trots zijn op (proud of), tevreden zijn over (satisfied with), goed zijn in (good at).",
          "Голланд хэлний олон үйл үг тогтмол угтвар үгтэй хамт явдаг. Англи хэлнээс ихэвчлэн өөр учир хосоор нь цээжил:\nwachten op (…-ыг хүлээх), denken aan (…-ын тухай бодох), houden van (хайрлах, дуртай), praten over (…-ын тухай ярих), zorgen voor (…-д санаа тавих, асрах), kijken naar (…-ыг харах), luisteren naar (…-ыг сонсох), solliciteren naar (…-д ажилд орох хүсэлт гаргах), reageren op (…-д хариу өгөх), zich interesseren voor (…-ыг сонирхох), beginnen aan / met (…-ыг эхлэх).\n\nТэмдэг нэр ч мөн адил: bang zijn voor (…-аас айх), trots zijn op (…-аар бахархах), tevreden zijn over (…-д сэтгэл хангалуун), goed zijn in (…-д сайн).",
        ),
      ),
      text(
        bi("Asking questions", "Асуулт асуух"),
        bi(
          "For a person: preposition + wie: Op wie wacht je? (Who are you waiting for?) Aan wie denk je?\nFor a thing: waar + preposition, often split: Waar wacht je op? Waar denk je aan? Waar praten jullie over?\n(More on waar- and er- with prepositions in module 8.)",
          "Хүний тухай: угтвар үг + wie: Op wie wacht je? (Чи хэнийг хүлээж байна?) Aan wie denk je? (Чи хэний тухай бодож байна?)\nЮмны тухай: waar + угтвар үг, ихэвчлэн салгана: Waar wacht je op? (Чи юу хүлээж байна?) Waar denk je aan? (Юуны тухай бодож байна?) Waar praten jullie over? (Та нар юуны тухай ярьж байна?)\n(waar-, er- угтвар үгтэй хэрэглэх талаар 8-р бүлэгт дэлгэрэнгүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("wachten op", "вахтэн оп", "to wait for", "…-ыг хүлээх"),
      w("denken aan", "дэнкэн аан", "to think of", "…-ын тухай бодох"),
      w("zorgen voor", "зорхэн фоор", "to take care of", "…-д санаа тавих, асрах"),
      w("reageren op", "рэаахээрэн оп", "to respond to", "…-д хариу өгөх"),
      w("zich interesseren voor", "зих интэрэссээрэн фоор", "to be interested in", "…-ыг сонирхох"),
      w("praten over", "праатэн оофэр", "to talk about", "…-ын тухай ярих"),
      w("bang zijn voor", "банг зэйн фоор", "to be afraid of", "…-аас айх"),
      w("tevreden over", "тэфрээдэн оофэр", "satisfied with", "…-д сэтгэл хангалуун"),
    ],
    examples: [
      ex("Ik wacht al een week op een antwoord.", "ик вахт ал эн вээк оп эн антвоорт", "Би хариуг аль хэдийн долоо хоног хүлээж байна."),
      ex("Ik denk vaak aan mijn familie in Mongolië.", "ик дэнк фаак аан мэйн фамилий ин монголийе", "Би Монгол дахь гэр бүлээ байнга санадаг."),
      ex("Zij zorgt voor de kinderen.", "зэй зорхт фоор дэ киндэрэн", "Тэр хүүхдүүдэд санаа тавьдаг."),
      ex("Ik interesseer me voor techniek.", "ик интэрэссээр мэ фоор тэхнийк", "Би техник сонирхдог."),
    ],
    quiz: quiz([
      q("q1", bi("Ik wacht ___ de bus.", "Ik wacht ___ de bus."), [o("voor"), o("op"), o("aan")], 1),
      q("q2", bi("Ik solliciteer ___ een baan als kok.", "Ik solliciteer ___ een baan als kok."), [o("naar"), o("voor"), o("op")], 0),
      q("q3", bi("Ask about a thing: “What are you thinking of?”", "Юмны тухай асуух: “Юуны тухай бодож байна?”"), [o("Aan wie denk je?"), o("Wat denk je aan?"), o("Waar denk je aan?")], 2),
      q("q4", bi("Ze is trots ___ haar zoon.", "Ze is trots ___ haar zoon."), [o("van"), o("aan"), o("op")], 2),
    ]),
  },
);

const jobInterview = lesson(
  "gesprek-sollicitatiegesprek",
  bi("Conversation: the job interview", "Яриа: ажлын ярилцлага"),
  bi("Ganbold talks about his experience, strengths and availability.", "Ганболд туршлага, давуу тал, хэзээнээс ажиллаж болохоо ярина."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Mevrouw Jansen: Goedemorgen, meneer Dorj. Fijn dat u er bent. Kunt u iets over uzelf vertellen?\nGanbold: Goedemorgen. Ik kom uit Mongolië en ik woon sinds twee jaar in Tilburg. In Ulaanbaatar werkte ik vier jaar in een magazijn van een groot bedrijf.\nMevrouw Jansen: Waarom heeft u op deze vacature gereageerd?\nGanbold: Ik zoek een vaste baan waarin ik mijn ervaring kan gebruiken. Ik werk graag met mijn handen en ik houd van een duidelijke planning.\nMevrouw Jansen: Wat zijn uw sterke punten?\nGanbold: Ik ben nauwkeurig en altijd op tijd. Mijn vorige baas zei dat ik goed kon samenwerken.\nMevrouw Jansen: En uw zwakke punt?\nGanbold: Mijn Nederlands is nog niet perfect, maar ik volg een cursus om het te verbeteren.\nMevrouw Jansen: Wanneer zou u kunnen beginnen?\nGanbold: Ik zou per 1 maart kunnen beginnen.\nMevrouw Jansen: Prima. U hoort binnen een week van ons.",
          "Хатагтай Янсен: Өглөөний мэнд, ноён Дорж. Ирсэнд тань баяртай байна. Өөрийнхөө тухай ярьж өгөхгүй юу?\nГанболд: Өглөөний мэнд. Би Монголоос ирсэн, хоёр жилийн өмнөөс Тилбургт амьдарч байна. Улаанбаатарт нэгэн том компанийн агуулахад дөрвөн жил ажилласан.\nХатагтай Янсен: Та яагаад энэ ажлын байрны зарт хариу өгсөн бэ?\nГанболд: Туршлагаа ашиглаж болох байнгын ажил хайж байна. Би гараараа ажиллах дуртай, тодорхой төлөвлөгөөтэй байхыг хүсдэг.\nХатагтай Янсен: Таны давуу тал юу вэ?\nГанболд: Би нямбай, үргэлж цагтаа ирдэг. Өмнөх дарга маань намайг сайн хамтран ажилладаг гэж хэлдэг байсан.\nХатагтай Янсен: Сул тал тань?\nГанболд: Голланд хэл маань төгс биш ч сайжруулахын тулд сургалтад суралцаж байна.\nХатагтай Янсен: Та хэзээнээс ажиллаж эхэлж болох вэ?\nГанболд: Гуравдугаар сарын 1-нээс эхэлж болно.\nХатагтай Янсен: Маш сайн. Долоо хоногийн дотор бидэнээс хариу авна.",
        ),
      ),
      note(bi("Typical interview questions: Kunt u iets over uzelf vertellen? Wat zijn uw sterke en zwakke punten? Waarom wilt u bij ons werken? Wanneer kunt u beginnen?", "Ярилцлагын түгээмэл асуултууд: Kunt u iets over uzelf vertellen? (Өөрийнхөө тухай ярина уу?) Wat zijn uw sterke en zwakke punten? (Давуу ба сул тал тань?) Waarom wilt u bij ons werken? (Яагаад манайд ажиллахыг хүсэж байна?) Wanneer kunt u beginnen? (Хэзээнээс эхэлж болох вэ?)")),
    ],
    vocabulary: [
      w("vertellen", "фэртэллэн", "to tell", "ярих, хүүрнэх"),
      w("het bedrijf", "хэт бэдрэйф", "the company", "компани"),
      w("de sterke punten", "дэ стэркэ пүнтэн", "strengths", "давуу тал"),
      w("het zwakke punt", "хэт зваккэ пүнт", "the weakness", "сул тал"),
      w("op tijd", "оп тэйт", "on time", "цагтаа"),
      w("samenwerken", "саамэнвэркэн", "to work together", "хамтран ажиллах"),
      w("verbeteren", "фэрбээтэрэн", "to improve", "сайжруулах"),
      w("per 1 maart", "пэр ээн маарт", "as of 1 March", "3-р сарын 1-нээс"),
    ],
    examples: [
      ex("Kunt u iets over uzelf vertellen?", "кюнт ю ийтс оофэр ю­зэлф фэртэллэн?", "Өөрийнхөө тухай ярьж өгнө үү?"),
      ex("Ik ben nauwkeurig en altijd op tijd.", "ик бэн наукөөрэх эн алтэйт оп тэйт", "Би нямбай, үргэлж цагтаа ирдэг."),
      ex("Ik volg een cursus om mijn Nederlands te verbeteren.", "ик фолх эн курсус ом мэйн нээдэрландс тэ фэрбээтэрэн", "Голланд хэлээ сайжруулахын тулд сургалтад суралцаж байна."),
      ex("Ik zou per 1 maart kunnen beginnen.", "ик зау пэр ээн маарт кюннэн бэхиннэн", "Би 3-р сарын 1-нээс эхэлж болно."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Ganbold work in Ulaanbaatar?", "Ганболд Улаанбаатарт хаана ажилласан бэ?"), [bi("In a hospital", "Эмнэлэгт"), bi("In a shop", "Дэлгүүрт"), bi("In a warehouse", "Агуулахад")], 2),
      q("q2", bi("What does he say is his weak point?", "Тэр сул талаа юу гэж хэлсэн бэ?"), [bi("His Dutch", "Голланд хэл нь"), bi("He is often late", "Байнга хоцордог"), bi("He doesn't like teamwork", "Багаар ажиллах дургүй")], 0),
      q("q3", bi("When could he start?", "Тэр хэзээнээс эхэлж болох вэ?"), [bi("Next week", "Ирэх долоо хоногт"), bi("On 1 March", "3-р сарын 1-нд"), bi("In a year", "Жилийн дараа")], 1),
    ]),
  },
);

/* ───────────── Module 4: Health — zou / zouden, reflexive verbs ───────────── */

const atTheGp = lesson(
  "bij-de-huisarts",
  bi("At the GP: how health care works", "Өрхийн эмч дээр: эрүүл мэндийн тогтолцоо"),
  bi("The huisarts, insurance, the out-of-hours service and 112.", "Өрхийн эмч, даатгал, ажлын бус цагийн эмнэлэг, 112."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("The huisarts is your first stop", "Өрхийн эмч бол таны эхний цэг"),
        bi(
          "In the Netherlands you register (zich inschrijven) with a huisarts (GP) near your home. For almost everything you go to the huisarts first; for a specialist in the hospital you need a verwijzing (referral). You call the doktersassistente to make an appointment. In the evening and at weekends you call the huisartsenpost. In a life-threatening emergency you call 112.\n\nHealth insurance (de zorgverzekering) is compulsory. Every year you pay the first part of some costs yourself: het eigen risico.\n\nIn Belgium you choose a huisarts freely and you join a ziekenfonds (mutualiteit), which pays back part of your doctor's costs.",
          "Нидерландад гэрийнхээ ойролцоох huisarts (өрхийн эмч)-д бүртгүүлнэ (zich inschrijven). Бараг бүх асуудлаар эхлээд өрхийн эмчдээ очно; эмнэлгийн нарийн мэргэжлийн эмчид үзүүлэхэд verwijzing (томилгоо) хэрэгтэй. Цаг авахдаа doktersassistente (эмчийн туслах) руу залгана. Орой болон амралтын өдөр huisartsenpost (жижүүрийн эмнэлэг) руу залгана. Амь насанд аюултай яаралтай үед 112 руу залгана.\n\nЭрүүл мэндийн даатгал (de zorgverzekering) заавал байх ёстой. Жил бүр зарим зардлын эхний хэсгийг өөрөө төлдөг: het eigen risico (өөрийн хариуцах хэсэг).\n\nБельгид өрхийн эмчээ чөлөөтэй сонгож, ziekenfonds (mutualiteit, эрүүл мэндийн сан)-д элсдэг бөгөөд тэр нь эмчийн зардлын нэг хэсгийг буцааж олгодог.",
        ),
      ),
    ],
    vocabulary: [
      w("de huisarts", "дэ хойсарц", "the GP, family doctor", "өрхийн эмч"),
      w("de afspraak", "дэ афспраак", "the appointment", "цаг (захиалга)"),
      w("de verwijzing", "дэ фэрвэйзинг", "the referral", "томилгоо"),
      w("de huisartsenpost", "дэ хойсарцэнпост", "out-of-hours GP service", "жижүүрийн эмнэлэг"),
      w("de zorgverzekering", "дэ зорхфэрзээкэринг", "health insurance", "эрүүл мэндийн даатгал"),
      w("het eigen risico", "хэт эйхэн рийзико", "the deductible", "өөрийн хариуцах хэсэг"),
      w("het recept", "хэт рэсэпт", "the prescription", "жор"),
      w("de apotheek", "дэ апотээк", "the pharmacy", "эмийн сан"),
    ],
    examples: [
      ex("Ik wil graag een afspraak maken bij de huisarts.", "ик вил храах эн афспраак маакэн бэй дэ хойсарц", "Би өрхийн эмчид цаг авмаар байна."),
      ex("Voor de specialist heeft u een verwijzing nodig.", "фоор дэ спээшалист хээфт ю эн фэрвэйзинг ноодэх", "Нарийн мэргэжлийн эмчид үзүүлэхэд танд томилгоо хэрэгтэй."),
      ex("'s Avonds bel je de huisartsenpost.", "саавонтс бэл е дэ хойсарцэнпост", "Орой жижүүрийн эмнэлэг рүү залгана."),
      ex("Het recept kunt u ophalen bij de apotheek.", "хэт рэсэпт кюнт ю опхаалэн бэй дэ апотээк", "Жороор эмээ эмийн сангаас авч болно."),
    ],
    quiz: quiz([
      q("q1", bi("In the Netherlands, who do you usually see first?", "Нидерландад ихэвчлэн хэнд эхэлж үзүүлдэг вэ?"), [bi("The specialist", "Нарийн мэргэжлийн эмч"), bi("The huisarts", "Өрхийн эмч"), bi("The pharmacist", "Эм зүйч")], 1),
      q("q2", bi("You feel very ill on Sunday evening (not life-threatening). You call…", "Ням гарагийн орой маш муу байна (амь насанд аюулгүй). Хаашаа залгах вэ?"), [o("de huisartsenpost"), o("112"), o("de apotheek")], 0),
      q("q3", bi("“een verwijzing” is…", "“een verwijzing” гэдэг нь…"), [bi("a prescription", "жор"), bi("an insurance", "даатгал"), bi("a referral", "томилгоо")], 2),
    ]),
  },
);

const complaints = lesson(
  "klachten-beschrijven",
  bi("Describing symptoms", "Шинж тэмдгээ тайлбарлах"),
  bi("Pijn, koorts, last hebben van, and how long you've had it.", "Өвдөлт, халуурах, …-д зовох, хэр удаж байгаа вэ."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Saying what's wrong", "Юу болсныг хэлэх"),
        bi(
          "Pain: noun + -pijn: hoofdpijn (headache), keelpijn (sore throat), buikpijn (stomach ache), rugpijn (back pain), kiespijn (toothache). Or: Ik heb pijn in mijn knie / aan mijn voet.\nOther symptoms: Ik heb koorts (fever). Ik moet veel hoesten (cough). Ik ben misselijk (nauseous). Ik ben duizelig (dizzy). Ik ben verkouden (have a cold).\nlast hebben van = to suffer from, be bothered by: Ik heb last van mijn rug.\n\nHow long? Ik heb al drie dagen keelpijn. / Ik heb sinds maandag koorts. Dutch uses the present tense here (English: I have had).",
          "Өвдөлт: нэр үг + -pijn: hoofdpijn (толгой өвдөх), keelpijn (хоолой өвдөх), buikpijn (гэдэс өвдөх), rugpijn (нуруу өвдөх), kiespijn (шүд өвдөх). Эсвэл: Ik heb pijn in mijn knie / aan mijn voet. (Өвдөг / хөл минь өвдөж байна.)\nБусад шинж тэмдэг: Ik heb koorts (халуурч байна). Ik moet veel hoesten (их ханиалгаж байна). Ik ben misselijk (дотор муухайрч байна). Ik ben duizelig (толгой эргэж байна). Ik ben verkouden (ханиад хүрсэн).\nlast hebben van = …-д зовох, …-аас болж бэрхшээх: Ik heb last van mijn rug. (Нуруугаар өвдөж зовж байна.)\n\nХэр удсан бэ? Ik heb al drie dagen keelpijn. (Гурван өдөр хоолой өвдөж байна.) / Ik heb sinds maandag koorts. (Даваа гарагаас хойш халуурч байна.) Голланд хэлэнд энд одоо цаг хэрэглэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("de hoofdpijn", "дэ хоофтпэйн", "headache", "толгой өвдөх"),
      w("de keelpijn", "дэ кээлпэйн", "sore throat", "хоолой өвдөх"),
      w("de koorts", "дэ коортс", "fever", "халуурах"),
      w("hoesten", "хустэн", "to cough", "ханиалгах"),
      w("misselijk", "миссэлэк", "nauseous", "дотор муухайрах"),
      w("duizelig", "дойзэлэх", "dizzy", "толгой эргэх"),
      w("verkouden", "фэркаудэн", "having a cold", "ханиад хүрсэн"),
      w("last hebben van", "ласт хэббэн фан", "to suffer from", "…-д зовох"),
      w("sinds", "синтс", "since", "…-аас хойш"),
    ],
    examples: [
      ex("Ik heb al drie dagen keelpijn.", "ик хэп ал дрий даахэн кээлпэйн", "Гурван өдөр хоолой өвдөж байна."),
      ex("Ik heb sinds maandag koorts.", "ик хэп синтс маандах коортс", "Даваа гарагаас хойш халуурч байна."),
      ex("Ik heb last van mijn rug.", "ик хэп ласт фан мэйн рүх", "Нуруугаар өвдөж зовж байна."),
      ex("Als ik opsta, ben ik duizelig.", "алс ик опстаа, бэн ик дойзэлэх", "Босохоор толгой эргээд байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Толгой өвдөж байна” is…", "“Толгой өвдөж байна” нь…"), [o("Ik heb hoofdpijn."), o("Ik ben hoofdpijn."), o("Ik heb hoofd pijnlijk.")], 0),
      q("q2", bi("“I've had a fever since Monday” in Dutch:", "“Даваагаас хойш халуурч байна” голландаар:"), [o("Ik had koorts sinds maandag."), o("Ik heb gehad koorts sinds maandag."), o("Ik heb sinds maandag koorts.")], 2, bi("Dutch uses the present with sinds / al.", "sinds / al-тай одоо цаг хэрэглэнэ.")),
      q("q3", bi("Ik heb last ___ mijn knie.", "Ik heb last ___ mijn knie."), [o("op"), o("van"), o("aan")], 1),
    ]),
  },
);

const conditionalZou = lesson(
  "zou-en-zouden",
  bi("The conditional: zou / zouden", "Нөхцөлт хэлбэр: zou / zouden"),
  bi("Polite requests, advice and imagined situations.", "Эелдэг хүсэлт, зөвлөгөө, төсөөлсөн нөхцөл."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form", "Бүтэц"),
        bi(
          "zou (ik, jij, hij, zij, u) / zouden (wij, jullie, zij) + infinitive at the end.\nIk zou dat niet doen. Zouden jullie mee willen gaan?\nIn questions: Zou je … ? (jij loses no -t here: zou is always zou.)",
          "zou (ik, jij, hij, zij, u) / zouden (wij, jullie, zij) + төгсгөлд үндсэн хэлбэр.\nIk zou dat niet doen. (Би тэгэхгүй байсан.) Zouden jullie mee willen gaan? (Та нар хамт явмаар байна уу?)\nАсуултанд: Zou je … ? (zou үргэлж zou хэвээр, -t авахгүй.)",
        ),
      ),
      text(
        bi("Three uses", "Гурван хэрэглээ"),
        bi(
          "1. Polite requests: Ik zou graag een afspraak willen maken. Zou u dat kunnen herhalen?\n2. Advice: Je zou meer moeten bewegen. (You should exercise more.) Als ik jou was, zou ik naar de dokter gaan. (If I were you…)\n3. Imagined (unreal) situations: als + imperfectum, then zou + infinitive: Als ik meer tijd had, zou ik vaker sporten. (If I had more time, I would exercise more often.) Als het niet regende, zouden we gaan wandelen.",
          "1. Эелдэг хүсэлт: Ik zou graag een afspraak willen maken. (Цаг авмаар байна.) Zou u dat kunnen herhalen? (Та үүнийг давтаж хэлж болох уу?)\n2. Зөвлөгөө: Je zou meer moeten bewegen. (Чи илүү их хөдөлгөөн хийх хэрэгтэй.) Als ik jou was, zou ik naar de dokter gaan. (Би чиний оронд байсан бол эмчид очих байсан.)\n3. Төсөөлсөн (бодит бус) нөхцөл: als + imperfectum, дараа нь zou + үндсэн хэлбэр: Als ik meer tijd had, zou ik vaker sporten. (Илүү их цаг завтай байсан бол илүү байнга спортоор хичээллэх байсан.) Als het niet regende, zouden we gaan wandelen. (Бороо ороогүй бол бид алхахаар явах байсан.)",
        ),
      ),
      note(bi("Compare: Als ik tijd heb, ga ik sporten (real, likely). Als ik tijd had, zou ik sporten (unreal, I don't have time).", "Харьцуул: Als ik tijd heb, ga ik sporten (бодит, болох магадлалтай). Als ik tijd had, zou ik sporten (бодит бус, надад цаг байхгүй).")),
    ],
    vocabulary: [
      w("zou / zouden", "зау / заудэн", "would", "…байсан, …мөсөн (нөхцөл)"),
      w("graag willen", "храах виллэн", "would like", "хүсэх"),
      w("herhalen", "хэрхаалэн", "to repeat", "давтах"),
      w("bewegen", "бэвээхэн", "to move, exercise", "хөдөлгөөн хийх"),
      w("als ik jou was", "алс ик яу вас", "if I were you", "би чиний оронд байсан бол"),
      w("vaker", "фаакэр", "more often", "илүү байнга"),
      w("gezond", "хэзонт", "healthy", "эрүүл"),
      w("stoppen met roken", "стоппэн мэт роокэн", "to stop smoking", "тамхинаас гарах"),
    ],
    examples: [
      ex("Ik zou graag een afspraak willen maken.", "ик зау храах эн афспраак виллэн маакэн", "Би цаг авмаар байна."),
      ex("Je zou meer water moeten drinken.", "е зау мээр ваатэр муутэн дринкэн", "Чи илүү их ус уух хэрэгтэй."),
      ex("Als ik jou was, zou ik stoppen met roken.", "алс ик яу вас, зау ик стоппэн мэт роокэн", "Би чиний оронд байсан бол тамхинаас гарах байсан."),
      ex("Als ik meer tijd had, zou ik vaker sporten.", "алс ик мээр тэйт хат, зау ик фаакэр спортэн", "Илүү их цагтай байсан бол илүү байнга спортоор хичээллэх байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Wij ___ graag komen, maar we hebben geen tijd.", "Wij ___ graag komen, maar we hebben geen tijd."), [o("zou"), o("zouden"), o("zoud")], 1),
      q("q2", bi("Als ik rijk ___, zou ik een huis kopen.", "Als ik rijk ___, zou ik een huis kopen."), [o("was"), o("ben"), o("zou")], 0, bi("Unreal condition: als + imperfectum.", "Бодит бус нөхцөл: als + imperfectum.")),
      q("q3", bi("Which is a polite request?", "Аль нь эелдэг хүсэлт вэ?"), [o("Herhaal dat!"), o("Je herhaalt dat."), o("Zou u dat kunnen herhalen?")], 2),
      q("q4", bi("“Je zou meer moeten slapen” is…", "“Je zou meer moeten slapen” гэдэг нь…"), [bi("a promise", "амлалт"), bi("advice", "зөвлөгөө"), bi("a past event", "өнгөрсөн үйл явдал")], 1),
    ]),
  },
);

const reflexive = lesson(
  "wederkerende-werkwoorden",
  bi("Reflexive verbs: zich voelen, zich ziek melden", "Өөрийн үйл үг: zich voelen, zich ziek melden"),
  bi("Me, je, zich, ons: verbs that need a reflexive pronoun.", "Me, je, zich, ons: өөрийн төлөөний үг шаарддаг үйл үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Form", "Бүтэц"),
        bi(
          "Some verbs always have a reflexive pronoun (zich in the dictionary):\nik voel me, jij voelt je, u voelt u / zich, hij/zij voelt zich, wij voelen ons, jullie voelen je, zij voelen zich.\n\nCommon reflexive verbs: zich voelen (feel), zich ziek melden (call in sick), zich zorgen maken over (worry about), zich herinneren (remember), zich vergissen (be mistaken), zich haasten (hurry), zich aankleden (get dressed), zich inschrijven (register).",
          "Зарим үйл үг үргэлж өөрийн төлөөний үгтэй явдаг (толь бичигт zich гэж бичигдсэн):\nik voel me, jij voelt je, u voelt u / zich, hij/zij voelt zich, wij voelen ons, jullie voelen je, zij voelen zich.\n\nТүгээмэл өөрийн үйл үгс: zich voelen (өөрийгөө мэдрэх), zich ziek melden (өвчтэй гэж мэдэгдэх), zich zorgen maken over (…-д санаа зовох), zich herinneren (санах), zich vergissen (андуурах), zich haasten (яарах), zich aankleden (хувцаслах), zich inschrijven (бүртгүүлэх).",
        ),
      ),
      text(
        bi("Word order", "Үгийн дараалал"),
        bi(
          "The pronoun comes right after the conjugated verb, or after the subject when there is inversion: Ik voel me niet lekker. Vandaag voel ik me beter. In a subordinate clause: … omdat ik me niet lekker voel.\nCalling in sick at work: Goedemorgen, ik wil me ziek melden. Ik heb koorts.",
          "Төлөөний үг хувирсан үйл үгийн шууд араас, урвуу дараалалтай бол эзэн биеийн араас орно: Ik voel me niet lekker. (Бие сайнгүй байна.) Vandaag voel ik me beter. (Өнөөдөр бие дээрдсэн.) Дагавар өгүүлбэрт: … omdat ik me niet lekker voel.\nАжилдаа өвчтэй гэж мэдэгдэх: Goedemorgen, ik wil me ziek melden. Ik heb koorts. (Өглөөний мэнд, өвчтэй гэдгээ мэдэгдье. Халуурч байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("zich voelen", "зих фулэн", "to feel", "өөрийгөө мэдрэх"),
      w("niet lekker", "нийт лэккэр", "unwell", "бие тааруу"),
      w("zich ziek melden", "зих зийк мэлдэн", "to call in sick", "өвчтэй гэж мэдэгдэх"),
      w("zich beter melden", "зих бээтэр мэлдэн", "to report back as recovered", "эдгэрснээ мэдэгдэх"),
      w("zich zorgen maken", "зих зорхэн маакэн", "to worry", "санаа зовох"),
      w("zich herinneren", "зих хэринэрэн", "to remember", "санах, дурсах"),
      w("zich vergissen", "зих фэрхиссэн", "to be mistaken", "андуурах"),
      w("zich haasten", "зих хаастэн", "to hurry", "яарах"),
    ],
    examples: [
      ex("Ik voel me vandaag niet lekker.", "ик фул мэ фандаах нийт лэккэр", "Өнөөдөр миний бие тааруу байна."),
      ex("Ik wil me ziek melden.", "ик вил мэ зийк мэлдэн", "Би өвчтэй гэдгээ мэдэгдмээр байна."),
      ex("Maak je geen zorgen.", "маак е хээн зорхэн", "Санаа бүү зов."),
      ex("We herinneren ons die zomer nog goed.", "вэ хэринэрэн онс дий зоомэр нох хут", "Бид тэр зуныг одоо ч сайн санаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Wij voelen ___ goed.", "Wij voelen ___ goed."), [o("zich"), o("ons"), o("onze")], 1),
      q("q2", bi("Vandaag voel ___ beter.", "Vandaag voel ___ beter."), [o("ik me"), o("me ik"), o("ik mij zelf")], 0),
      q("q3", bi("You can't go to work because you are ill. You say:", "Өвдсөн учир ажилдаа явж чадахгүй. Юу гэх вэ?"), [o("Ik wil me beter melden."), o("Ik haast me."), o("Ik wil me ziek melden.")], 2),
    ]),
  },
);

const gpDialogue = lesson(
  "gesprek-bij-de-huisarts",
  bi("Conversation: at the doctor's", "Яриа: эмчийн үзлэгт"),
  bi("Saruul describes her symptoms and gets advice.", "Саруул шинж тэмдгээ тайлбарлаж, зөвлөгөө авна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Huisarts: Goedemiddag, gaat u zitten. Wat kan ik voor u doen?\nSaruul: Ik voel me al een week niet lekker. Ik heb hoofdpijn en ik moet veel hoesten.\nHuisarts: Heeft u ook koorts?\nSaruul: De eerste twee dagen wel, nu niet meer. Maar ik slaap slecht door het hoesten.\nHuisarts: Ik ga even naar uw longen luisteren. … Uw longen klinken goed. Het is waarschijnlijk een virus.\nSaruul: Heb ik antibiotica nodig?\nHuisarts: Nee, antibiotica helpen niet tegen een virus. U zou veel moeten rusten en veel moeten drinken. Voor de hoofdpijn kunt u paracetamol nemen.\nSaruul: En als het niet beter wordt?\nHuisarts: Als u over een week nog steeds hoest, of als u weer koorts krijgt, dan belt u ons opnieuw.\nSaruul: Goed. Dank u wel, dokter.",
          "Өрхийн эмч: Өдрийн мэнд, суугаарай. Би танд юугаар туслах вэ?\nСаруул: Долоо хоног бие тааруу байна. Толгой өвдөж, их ханиалгаж байна.\nЭмч: Халуурч байна уу?\nСаруул: Эхний хоёр өдөр халуурсан, одоо халуурахгүй байна. Гэхдээ ханиалгаад муу унтаж байна.\nЭмч: Уушгийг тань чагнаад үзье. … Уушги тань сайн байна. Вирус байх магадлалтай.\nСаруул: Надад антибиотик хэрэгтэй юу?\nЭмч: Үгүй, антибиотик вирусын эсрэг үйлчилдэггүй. Та сайн амарч, их шингэн уух хэрэгтэй. Толгойны өвчинд парацетамол ууж болно.\nСаруул: Хэрэв дээрдэхгүй бол яах вэ?\nЭмч: Долоо хоногийн дараа ч ханиалгасаар байвал, эсвэл дахин халуурвал бидэн рүү дахин залгаарай.\nСаруул: За. Баярлалаа, эмч ээ.",
        ),
      ),
      note(bi("“door het hoesten” = because of the coughing: door + noun gives a cause.", "“door het hoesten” = ханиалгаснаас болж: door + нэр үг шалтгааныг илэрхийлнэ.")),
    ],
    vocabulary: [
      w("Wat kan ik voor u doen?", "ват кан ик фоор ю дун?", "What can I do for you?", "Би танд юугаар туслах вэ?"),
      w("de longen", "дэ лонгэн", "the lungs", "уушги"),
      w("waarschijnlijk", "ваарсхэйнлэк", "probably", "магадгүй, байх магадлалтай"),
      w("nodig hebben", "ноодэх хэббэн", "to need", "хэрэгтэй байх"),
      w("rusten", "рүстэн", "to rest", "амрах"),
      w("nog steeds", "нох стээтс", "still", "одоо ч гэсэн"),
      w("opnieuw", "опниу", "again", "дахин"),
      w("slecht", "слэхт", "bad(ly)", "муу"),
    ],
    examples: [
      ex("Ik voel me al een week niet lekker.", "ик фул мэ ал эн вээк нийт лэккэр", "Долоо хоног бие тааруу байна."),
      ex("Heb ik antibiotica nodig?", "хэп ик антибийотика ноодэх?", "Надад антибиотик хэрэгтэй юу?"),
      ex("U zou veel moeten rusten.", "ю зау фээл муутэн рүстэн", "Та их амрах хэрэгтэй."),
      ex("Als u nog steeds hoest, belt u ons opnieuw.", "алс ю нох стээтс хуст, бэлт ю онс опниу", "Ханиалгасаар байвал бидэн рүү дахин залгаарай."),
    ],
    quiz: quiz([
      q("q1", bi("How long has Saruul been ill?", "Саруул хэр удаан өвдөж байна вэ?"), [bi("Two days", "Хоёр өдөр"), bi("A month", "Нэг сар"), bi("A week", "Долоо хоног")], 2),
      q("q2", bi("Why doesn't she get antibiotics?", "Яагаад антибиотик өгөөгүй вэ?"), [bi("It is probably a virus", "Вирус байх магадлалтай"), bi("They are too expensive", "Хэтэрхий үнэтэй"), bi("The pharmacy is closed", "Эмийн сан хаалттай")], 0),
      q("q3", bi("What advice does the doctor give?", "Эмч ямар зөвлөгөө өгсөн бэ?"), [bi("Go to the hospital", "Эмнэлэгт хэвт"), bi("Rest and drink a lot", "Сайн амарч, их шингэн уу"), bi("Go back to work", "Ажилдаа буц")], 1),
    ]),
  },
);

/* ───────────── Module 5: Living in the Netherlands and Belgium — relative clauses ───────────── */

const houseHunting = lesson(
  "een-huis-zoeken",
  bi("Finding a place to live", "Байр хайх"),
  bi("Renting, deposits, service costs and housing words.", "Түрээс, барьцаа мөнгө, үйлчилгээний төлбөр, орон сууцны үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("The housing market", "Орон сууцны зах зээл"),
        bi(
          "Finding a home in the Netherlands is often difficult: there are not enough houses. You can rent (huren) or buy (kopen). For social housing (sociale huur) there is a waiting list (wachtlijst), sometimes many years long. In the private sector you look on housing websites or go through a makelaar (estate agent).\n\nRead an advert carefully: kale huur is the rent without extras; servicekosten are costs for cleaning, the lift and so on; gas, water en licht (g/w/l) are often extra. You usually pay a borg (deposit) of one or two months' rent. Gemeubileerd = furnished, gestoffeerd = with floors and curtains, but no furniture.",
          "Нидерландад байр олох ихэвчлэн хэцүү: орон сууц хүрэлцдэггүй. Түрээслэх (huren) эсвэл худалдаж авах (kopen) боломжтой. Нийгмийн орон сууц (sociale huur)-нд хүлээлгийн жагсаалт (wachtlijst) байдаг, заримдаа олон жил хүлээнэ. Хувийн секторт орон сууцны вэб сайтаас хайх эсвэл makelaar (үл хөдлөхийн зуучлагч)-аар дамжина.\n\nЗарыг анхааралтай унш: kale huur нь нэмэлт зардалгүй түрээсийн үнэ; servicekosten нь цэвэрлэгээ, лифт гэх мэт үйлчилгээний зардал; gas, water en licht (g/w/l, хий, ус, цахилгаан) ихэвчлэн тусдаа. Ихэвчлэн нэг эсвэл хоёр сарын түрээстэй тэнцэх borg (барьцаа мөнгө) төлнө. Gemeubileerd = тавилгатай, gestoffeerd = шал, хөшигтэй боловч тавилгагүй.",
        ),
      ),
    ],
    vocabulary: [
      w("huren", "хюүрэн", "to rent", "түрээслэх"),
      w("de huurwoning", "дэ хюүрвоонинг", "the rented home", "түрээсийн байр"),
      w("de wachtlijst", "дэ вахтлэйст", "the waiting list", "хүлээлгийн жагсаалт"),
      w("de makelaar", "дэ маакэлаар", "the estate agent", "үл хөдлөхийн зуучлагч"),
      w("de borg", "дэ борх", "the deposit", "барьцаа мөнгө"),
      w("de servicekosten", "дэ сөрвискостэн", "service charges", "үйлчилгээний төлбөр"),
      w("gemeubileerd", "хэмөөбилээрт", "furnished", "тавилгатай"),
      w("de verhuurder", "дэ фэрхюүрдэр", "the landlord", "түрээслүүлэгч"),
      w("het huurcontract", "хэт хюүрконтракт", "the rental contract", "түрээсийн гэрээ"),
    ],
    examples: [
      ex("De kale huur is 950 euro per maand.", "дэ каалэ хюүр ис нэхэнхондэрт фэйфтэх өйро пэр маант", "Нэмэлт зардалгүй түрээс сард 950 евро."),
      ex("Gas, water en licht zijn niet inbegrepen.", "хас, ваатэр эн лихт зэйн нийт инбэхрээпэн", "Хий, ус, цахилгаан орохгүй."),
      ex("U betaalt twee maanden borg.", "ю бэтаалт твээ маандэн борх", "Та хоёр сарын барьцаа төлнө."),
      ex("We staan al vijf jaar op de wachtlijst.", "вэ стаан ал фэйф яар оп дэ вахтлэйст", "Бид хүлээлгийн жагсаалтад таван жил болж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“kale huur” is…", "“kale huur” гэдэг нь…"), [bi("the rent without extra costs", "нэмэлт зардалгүй түрээс"), bi("a cheap house", "хямд байр"), bi("the deposit", "барьцаа мөнгө")], 0),
      q("q2", bi("“gemeubileerd” means…", "“gemeubileerd” гэдэг нь…"), [bi("with a garden", "цэцэрлэгтэй"), bi("without floors", "шалгүй"), bi("furnished", "тавилгатай")], 2),
      q("q3", bi("Who rents the house out to you?", "Байраа танд хэн түрээслүүлдэг вэ?"), [o("de huurder"), o("de verhuurder"), o("de wachtlijst")], 1),
    ]),
  },
);

const relativeDieDat = lesson(
  "betrekkelijke-voornaamwoorden-die-dat",
  bi("Relative clauses with die and dat", "die ба dat-тай харьцангуй өгүүлбэр"),
  bi("Het huis dat ik huur, de buren die naast ons wonen.", "Het huis dat ik huur, de buren die naast ons wonen."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("die or dat?", "die уу, dat уу?"),
        bi(
          "A relative clause gives more information about a noun. It starts with a relative pronoun and the verb goes to the end.\n\ndie — after de-words and all plurals: de man die naast ons woont, de buren die altijd helpen, de huizen die te duur zijn.\ndat — after singular het-words: het huis dat ik huur, het boek dat ik lees.\n\nThe relative clause comes right after the noun, and the rest of the main clause continues after it: Het huis dat we gisteren hebben bekeken, was te klein.",
          "Харьцангуй өгүүлбэр нэр үгийн тухай нэмэлт мэдээлэл өгнө. Харьцангуй төлөөний үгээр эхэлж, үйл үг төгсгөлд очно.\n\ndie — de-үгс болон бүх олон тооны дараа: de man die naast ons woont (манай хажууд амьдардаг эр), de buren die altijd helpen (үргэлж тусалдаг хөршүүд), de huizen die te duur zijn (хэт үнэтэй байшингууд).\ndat — ганц тооны het-үгсийн дараа: het huis dat ik huur (миний түрээсэлдэг байшин), het boek dat ik lees (миний уншиж буй ном).\n\nХарьцангуй өгүүлбэр нэр үгийн шууд араас орж, гол өгүүлбэрийн үлдсэн хэсэг араас нь үргэлжилнэ: Het huis dat we gisteren hebben bekeken, was te klein. (Өчигдөр бидний үзсэн байшин хэт жижиг байсан.)",
        ),
      ),
      text(
        bi("wat after alles, iets, niets", "alles, iets, niets-ийн дараа wat"),
        bi(
          "After alles (everything), iets (something), niets (nothing) and after a whole sentence, use wat: Alles wat ik heb, staat in deze kamer. Is er iets wat ik kan doen? Hij kwam te laat, wat ik niet leuk vond.",
          "alles (бүх зүйл), iets (ямар нэг юм), niets (юу ч … үгүй)-ийн дараа болон бүхэл өгүүлбэрийг заахад wat хэрэглэнэ: Alles wat ik heb, staat in deze kamer. (Надад байгаа бүх зүйл энэ өрөөнд бий.) Is er iets wat ik kan doen? (Миний хийж чадах зүйл байна уу?) Hij kwam te laat, wat ik niet leuk vond. (Тэр хоцорч ирсэн, энэ нь надад таалагдаагүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("die", "дий", "who, which (de-words, plural)", "… (de-үг, олон тоо)"),
      w("dat", "дат", "which, that (het-words)", "… (het-үг)"),
      w("de buren", "дэ бюүрэн", "the neighbours", "хөршүүд"),
      w("naast", "нааст", "next to", "хажууд"),
      w("de woonkamer", "дэ воонкаамэр", "the living room", "зочны өрөө"),
      w("de verwarming", "дэ фэрвармин", "the heating", "халаалт"),
      w("kapot", "капот", "broken", "эвдэрсэн"),
      w("alles wat", "аллэс ват", "everything that", "… бүх зүйл"),
    ],
    examples: [
      ex("De buren die naast ons wonen, komen uit Polen.", "дэ бюүрэн дий нааст онс воонэн, коомэн ойт поолэн", "Манай хажууд амьдардаг хөршүүд Польшоос ирсэн."),
      ex("Het huis dat ik huur, is oud maar gezellig.", "хэт хойс дат ик хюүр, ис аут маар хэзэллэх", "Миний түрээсэлдэг байшин хуучин ч тухтай."),
      ex("De verwarming die kapot was, is nu gemaakt.", "дэ фэрвармин дий капот вас, ис ню хэмаакт", "Эвдэрсэн байсан халаалтыг одоо засчихсан."),
      ex("Is er iets wat ik kan doen?", "ис эр ийтс ват ик кан дун?", "Миний хийж чадах зүйл байна уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Het appartement ___ we hebben gehuurd, is klein.", "Het appartement ___ we hebben gehuurd, is klein."), [o("die"), o("dat"), o("wat")], 1, bi("het appartement: het-word, so dat.", "het appartement нь het-үг тул dat.")),
      q("q2", bi("De kinderen ___ op straat spelen, zijn van de buren.", "De kinderen ___ op straat spelen, zijn van de buren."), [o("die"), o("dat"), o("wie")], 0, bi("Plural: always die.", "Олон тоо: үргэлж die.")),
      q("q3", bi("Alles ___ hij zegt, is waar.", "Alles ___ hij zegt, is waar."), [o("die"), o("dat"), o("wat")], 2),
      q("q4", bi("Correct word order?", "Үгийн зөв дараалал?"), [o("De vrouw die woont hier, is lerares."), o("De vrouw die hier woont, is lerares."), o("De vrouw die hier woont, lerares is.")], 1),
    ]),
  },
);

const relativeWaar = lesson(
  "waar-en-voorzetsel-in-de-bijzin",
  bi("Relative clauses with waar and prepositions", "waar болон угтвар үгтэй харьцангуй өгүүлбэр"),
  bi("De stad waar ik woon, de buurman met wie ik praat, het huis waarin …", "De stad waar ik woon, de buurman met wie ik praat, het huis waarin …"),
  {
    minutes: 20,
    blocks: [
      text(
        bi("waar for places", "Газарт waar"),
        bi(
          "For a place, use waar: de stad waar ik woon (the city where I live), het dorp waar mijn ouders wonen.\n\nWhen the verb has a preposition (wonen in, praten over, wachten op), you cannot say die / dat + preposition:\n• for things: waar + preposition as one word: het huis waarin ik woon, het probleem waarover we praten, de bus waarop ik wacht.\n• for people: preposition + wie: de buurman met wie ik praat, de vrouw aan wie ik het geld gaf.",
          "Газрын хувьд waar хэрэглэнэ: de stad waar ik woon (миний амьдардаг хот), het dorp waar mijn ouders wonen (аав ээжийн маань амьдардаг тосгон).\n\nҮйл үг угтвар үгтэй (wonen in, praten over, wachten op) бол die / dat + угтвар үг гэж хэлж болохгүй:\n• юманд: waar + угтвар үг нийлж нэг үг болно: het huis waarin ik woon (миний амьдардаг байшин), het probleem waarover we praten (бидний ярьж буй асуудал), de bus waarop ik wacht (миний хүлээж буй автобус).\n• хүнд: угтвар үг + wie: de buurman met wie ik praat (миний ярьж буй хөрш), de vrouw aan wie ik het geld gaf (миний мөнгө өгсөн эмэгтэй).",
        ),
      ),
      note(bi("In speech, waar and the preposition are often split: de bus waar ik op wacht, het probleem waar we over praten. Both are correct. Note: met becomes mee: het mes waarmee ik snijd.", "Ярианд waar болон угтвар үгийг ихэвчлэн салгадаг: de bus waar ik op wacht, het probleem waar we over praten. Хоёулаа зөв. Анхаар: met нь mee болно: het mes waarmee ik snijd (миний хэрчдэг хутга).")),
    ],
    vocabulary: [
      w("waar", "ваар", "where", "… газар"),
      w("waarin", "ваарин", "in which", "…-д (дотор)"),
      w("waarover", "ваароофэр", "about which", "…-ын тухай"),
      w("waarmee", "ваармээ", "with which", "…-аар, …-тай"),
      w("met wie", "мэт вий", "with whom", "хэнтэй"),
      w("de buurman", "дэ бюүрман", "the (male) neighbour", "хөрш (эрэгтэй)"),
      w("de wijk", "дэ вэйк", "the neighbourhood", "хороолол"),
      w("de huisbaas", "дэ хойсбаас", "the landlord", "байрны эзэн"),
    ],
    examples: [
      ex("Utrecht is de stad waar ik woon.", "ютрэхт ис дэ стат ваар ик воон", "Утрехт бол миний амьдардаг хот."),
      ex("Het huis waarin we wonen, is honderd jaar oud.", "хэт хойс ваарин вэ воонэн, ис хондэрт яар аут", "Бидний амьдардаг байшин зуун жилийн настай."),
      ex("Dat is de buurman met wie ik vaak praat.", "дат ис дэ бюүрман мэт вий ик фаак праат", "Энэ бол миний байнга ярилцдаг хөрш."),
      ex("Het probleem waarover we gisteren spraken, is opgelost.", "хэт проблээм ваароофэр вэ хистэрэн спраакэн, ис опхэлост", "Өчигдөр бидний ярьсан асуудал шийдэгдсэн."),
    ],
    quiz: quiz([
      q("q1", bi("De wijk ___ ik woon, is rustig.", "De wijk ___ ik woon, is rustig."), [o("waar"), o("die"), o("wie")], 0),
      q("q2", bi("De vriendin ___ ik op vakantie ging, heet Saraa.", "De vriendin ___ ik op vakantie ging, heet Saraa."), [o("waarmee"), o("met wie"), o("met die")], 1, bi("A person + preposition: met wie.", "Хүн + угтвар үг: met wie.")),
      q("q3", bi("De pen ___ ik schrijf, is van mijn broer.", "De pen ___ ik schrijf, is van mijn broer."), [o("met wie"), o("waarmet"), o("waarmee")], 2, bi("met becomes mee after waar.", "waar-ын дараа met нь mee болно.")),
    ]),
  },
);

const nlAndBe = lesson(
  "nederland-en-belgie",
  bi("The Netherlands and Flanders: same language, different habits", "Нидерланд ба Фландерс: нэг хэл, өөр зуршил"),
  bi("Flemish words, registering at the town hall and civic integration.", "Фламанд үгс, хотын захиргаанд бүртгүүлэх, нийгэмд нэгдэх хөтөлбөр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Flemish and Netherlandic Dutch", "Фламанд ба Нидерландын голланд хэл"),
        bi(
          "Dutch is the official language of the Netherlands and of Flanders, the northern part of Belgium. The grammar and spelling are the same, but pronunciation and some words differ. Flemish speakers often use a softer g, and they use u (polite you) more often, also with strangers of their own age.\n\nSome everyday differences (Netherlands — Flanders): mobiel — gsm (mobile phone), koelkast — frigo (fridge, informal), ui — ajuin (onion), lekker / zin hebben — goesting hebben (to feel like), studentenkamer — kot (student room). In Flanders “Dag!” means both hello and goodbye.",
          "Голланд хэл бол Нидерланд болон Бельгийн хойд хэсэг Фландерсийн албан ёсны хэл. Дүрэм, зөв бичих дүрэм ижил боловч дуудлага, зарим үг өөр. Фламандууд g-г зөөлөн дуудаж, эелдэг u-г илүү байнга, тэр ч байтугай үл таних үе тэнгийнхэндээ ч хэрэглэдэг.\n\nӨдөр тутмын зарим ялгаа (Нидерланд — Фландерс): mobiel — gsm (гар утас), koelkast — frigo (хөргөгч, ярианы), ui — ajuin (сонгино), zin hebben — goesting hebben (…хиймээр байх), studentenkamer — kot (оюутны өрөө). Фландерст “Dag!” гэдэг нь сайн уу ба баяртай хоёуланг илэрхийлнэ.",
        ),
      ),
      text(
        bi("Registering and civic integration", "Бүртгүүлэх ба нийгэмд нэгдэх"),
        bi(
          "When you move to the Netherlands you register at the gemeente (municipality). You then get a BSN (citizen service number), which you need for work, a bank account and the doctor. Many newcomers must do the inburgering (civic integration): language lessons up to B1 and lessons about Dutch society.\n\nIn Belgium you also register at your gemeente or stad and get a rijksregisternummer (national register number) on your identity card. In Flanders newcomers follow an inburgeringstraject with Dutch lessons and a course on Flemish society.",
          "Нидерланд руу нүүхдээ gemeente (хотын захиргаа)-д бүртгүүлнэ. Дараа нь BSN (иргэний үйлчилгээний дугаар) авна; энэ нь ажил, банкны данс, эмчид хэрэгтэй. Олон шинэ иргэд inburgering (нийгэмд нэгдэх хөтөлбөр)-д хамрагдах ёстой: B1 түвшин хүртэл хэлний хичээл, Голландын нийгмийн тухай хичээл.\n\nБельгид мөн gemeente эсвэл stad-даа бүртгүүлж, иргэний үнэмлэх дээрээ rijksregisternummer (улсын бүртгэлийн дугаар) авна. Фландерст шинэ иргэд голланд хэлний хичээл, Фламандын нийгмийн тухай сургалт бүхий inburgeringstraject-д хамрагдана.",
        ),
      ),
    ],
    vocabulary: [
      w("Vlaanderen", "флаандэрэн", "Flanders", "Фландерс"),
      w("Vlaams", "флаамс", "Flemish", "фламанд"),
      w("de gemeente", "дэ хэмээнтэ", "the municipality", "хотын захиргаа, нутгийн захиргаа"),
      w("zich inschrijven", "зих инсхрэйвэн", "to register", "бүртгүүлэх"),
      w("de inburgering", "дэ инбүрхэрин", "civic integration", "нийгэмд нэгдэх хөтөлбөр"),
      w("de identiteitskaart", "дэ идэнтитэйтскаарт", "the identity card", "иргэний үнэмлэх"),
      w("de gsm", "дэ хээ эс эм", "the mobile phone (Belgium)", "гар утас (Бельги)"),
      w("goesting hebben", "хустинг хэббэн", "to feel like (Belgium)", "…хиймээр байх (Бельги)"),
    ],
    examples: [
      ex("Je moet je inschrijven bij de gemeente.", "е муут е инсхрэйвэн бэй дэ хэмээнтэ", "Чи хотын захиргаанд бүртгүүлэх ёстой."),
      ex("Voor een bankrekening heb je een BSN nodig.", "фоор эн банкрээкэнинг хэп е эн бээ эс эн ноодэх", "Банкны данс нээхэд BSN хэрэгтэй."),
      ex("In Vlaanderen zeggen ze gsm in plaats van mobiel.", "ин флаандэрэн зэххэн зэ хээ эс эм ин плаатс фан мобийл", "Фландерст mobiel гэхийн оронд gsm гэдэг."),
      ex("Ik heb goesting in een pintje.", "ик хэп хустинг ин эн пинтье", "Нэг шил шар айраг уумаар байна. (Фламанд)"),
    ],
    quiz: quiz([
      q("q1", bi("Where is Dutch an official language?", "Голланд хэл хаана албан ёсны хэл вэ?"), [bi("Only in the Netherlands", "Зөвхөн Нидерландад"), bi("In the Netherlands and Flanders", "Нидерланд болон Фландерст"), bi("In all of Belgium only", "Зөвхөн бүх Бельгид")], 1),
      q("q2", bi("What is a “gsm” in Flanders?", "Фландерст “gsm” гэж юу вэ?"), [bi("A mobile phone", "Гар утас"), bi("A fridge", "Хөргөгч"), bi("A student room", "Оюутны өрөө")], 0),
      q("q3", bi("In the Netherlands, what do you get after registering at the gemeente?", "Нидерландад хотын захиргаанд бүртгүүлсний дараа юу авдаг вэ?"), [bi("A driving licence", "Жолооны үнэмлэх"), bi("A huisarts", "Өрхийн эмч"), bi("A BSN", "BSN дугаар")], 2),
    ]),
  },
);

const atTheTownHall = lesson(
  "gesprek-bij-de-gemeente",
  bi("Conversation: at the town hall", "Яриа: хотын захиргаанд"),
  bi("Tsetseg registers her new address.", "Цэцэг шинэ хаягаа бүртгүүлнэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Medewerker: Goedemorgen. Heeft u een afspraak?\nTsetseg: Ja, om tien uur. Ik kom mijn nieuwe adres doorgeven. Ik ben vorige week verhuisd.\nMedewerker: Mag ik uw paspoort of verblijfsdocument zien?\nTsetseg: Alstublieft.\nMedewerker: Dank u. Wat is uw nieuwe adres?\nTsetseg: Kerkstraat 12 in Amersfoort. Het is een appartement dat ik samen met mijn zus huur.\nMedewerker: Heeft u een huurcontract of een brief van de verhuurder?\nTsetseg: Ja, hier is het huurcontract dat we vorige maand hebben getekend.\nMedewerker: Prima. Woont er nog iemand anders op dit adres?\nTsetseg: Nee, alleen mijn zus en ik. Zij heeft zich vorige week al ingeschreven.\nMedewerker: Dan is alles in orde. U krijgt binnen een paar dagen een bevestiging per post.\nTsetseg: Moet ik mijn nieuwe adres ook aan de belastingdienst doorgeven?\nMedewerker: Nee, dat hoeft niet. Dat doen wij automatisch.",
          "Ажилтан: Өглөөний мэнд. Танд цаг захиалга байгаа юу?\nЦэцэг: Тийм, арван цагт. Шинэ хаягаа мэдэгдэхээр ирлээ. Өнгөрсөн долоо хоногт нүүсэн.\nАжилтан: Паспорт эсвэл оршин суух зөвшөөрлөө үзүүлнэ үү?\nЦэцэг: Энэ байна.\nАжилтан: Баярлалаа. Таны шинэ хаяг?\nЦэцэг: Амерсфоорт, Керкстраат 12. Дүүтэйгээ хамт түрээсэлдэг орон сууц.\nАжилтан: Түрээсийн гэрээ эсвэл түрээслүүлэгчээс захидал байна уу?\nЦэцэг: Тийм, өнгөрсөн сард гарын үсэг зурсан түрээсийн гэрээ маань энэ байна.\nАжилтан: Маш сайн. Энэ хаягт өөр хэн нэгэн амьдардаг уу?\nЦэцэг: Үгүй, зөвхөн дүү бид хоёр. Тэр өнгөрсөн долоо хоногт аль хэдийн бүртгүүлсэн.\nАжилтан: Тэгвэл бүх зүйл хэвийн. Хэдэн өдрийн дотор шуудангаар баталгаа ирнэ.\nЦэцэг: Шинэ хаягаа татварын албанд бас мэдэгдэх ёстой юу?\nАжилтан: Үгүй, шаардлагагүй. Бид автоматаар мэдэгддэг.",
        ),
      ),
      note(bi("Find the relative clauses: “een appartement dat ik … huur” and “het huurcontract dat we … hebben getekend”. Both refer to het-words, so dat.", "Харьцангуй өгүүлбэрүүдийг ол: “een appartement dat ik … huur”, “het huurcontract dat we … hebben getekend”. Хоёулаа het-үгийг заадаг тул dat.")),
    ],
    vocabulary: [
      w("doorgeven", "доорхээфэн", "to pass on, report", "мэдэгдэх, дамжуулах"),
      w("het verblijfsdocument", "хэт фэрблэйфсдокюмэнт", "the residence document", "оршин суух зөвшөөрлийн бичиг"),
      w("tekenen", "тээкэнэн", "to sign", "гарын үсэг зурах"),
      w("iemand anders", "иимант андэрс", "someone else", "өөр хэн нэгэн"),
      w("in orde", "ин ордэ", "in order, fine", "хэвийн, болсон"),
      w("de bevestiging", "дэ бэфэстэхин", "the confirmation", "баталгаа"),
      w("de belastingdienst", "дэ бэластингдийнст", "the tax authority", "татварын алба"),
      w("automatisch", "аутомаатис", "automatically", "автоматаар"),
    ],
    examples: [
      ex("Ik kom mijn nieuwe adres doorgeven.", "ик ком мэйн нийвэ адрэс доорхээфэн", "Шинэ хаягаа мэдэгдэхээр ирлээ."),
      ex("Hier is het huurcontract dat we hebben getekend.", "хийр ис хэт хюүрконтракт дат вэ хэббэн хэтээкэнт", "Бидний гарын үсэг зурсан түрээсийн гэрээ энэ байна."),
      ex("Woont er nog iemand anders op dit adres?", "воонт эр нох иимант андэрс оп дит адрэс?", "Энэ хаягт өөр хэн нэгэн амьдардаг уу?"),
      ex("U krijgt een bevestiging per post.", "ю крэйхт эн бэфэстэхин пэр пост", "Танд шуудангаар баталгаа ирнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Why is Tsetseg at the town hall?", "Цэцэг яагаад хотын захиргаанд ирсэн бэ?"), [bi("To get a passport", "Паспорт авахаар"), bi("To report her new address", "Шинэ хаягаа мэдэгдэхээр"), bi("To pay tax", "Татвар төлөхөөр")], 1),
      q("q2", bi("Who does she live with?", "Тэр хэнтэй амьдардаг вэ?"), [bi("Her sister", "Дүүтэйгээ"), bi("Her parents", "Аав ээжтэйгээ"), bi("Alone", "Ганцаараа")], 0),
      q("q3", bi("Does she need to inform the tax authority herself?", "Татварын албанд өөрөө мэдэгдэх хэрэгтэй юу?"), [bi("Yes, by post", "Тийм, шуудангаар"), bi("Yes, online", "Тийм, онлайнаар"), bi("No, the municipality does it", "Үгүй, хотын захиргаа хийдэг")], 2),
    ]),
  },
);

export const dutchB1Part1: Module[] = [
  {
    slug: "levensverhalen",
    number: 1,
    title: bi("Life stories", "Амьдралын түүх"),
    summary: bi("The imperfectum (regular and irregular), choosing a past tense, toen / als / wanneer.", "Imperfectum (дүрмийн ба дүрмийн бус), өнгөрсөн цаг сонгох, toen / als / wanneer."),
    lessons: [imperfectumRegular, imperfectumIrregular, perfectumOrImperfectum, toenAlsWanneer, lifeStory],
  },
  {
    slug: "reizen",
    number: 2,
    title: bi("Travel", "Аялал"),
    summary: bi("The past perfect, voordat / nadat, travel problems, separable verbs in subordinate clauses.", "Давамгай өнгөрсөн цаг, voordat / nadat, аяллын асуудал, дагавар өгүүлбэр дэх салдаг үйл үг."),
    lessons: [pluperfect, voordatNadat, onTheRoad, separableSub, stationDialogue],
  },
  {
    slug: "werk-en-solliciteren",
    number: 3,
    title: bi("Work and applying for jobs", "Ажил ба ажилд орох"),
    summary: bi("Job search, om … te, the cover letter, verbs with fixed prepositions, the interview.", "Ажил хайх, om … te, хүсэлтийн захидал, тогтмол угтвар үгтэй үйл үг, ярилцлага."),
    lessons: [jobSearch, omTe, coverLetter, fixedPrepositions, jobInterview],
  },
  {
    slug: "gezondheid",
    number: 4,
    title: bi("Health", "Эрүүл мэнд"),
    summary: bi("The health care system, symptoms, zou / zouden, reflexive verbs, at the doctor's.", "Эрүүл мэндийн тогтолцоо, шинж тэмдэг, zou / zouden, өөрийн үйл үг, эмчийн үзлэгт."),
    lessons: [atTheGp, complaints, conditionalZou, reflexive, gpDialogue],
  },
  {
    slug: "wonen-in-nederland-en-belgie",
    number: 5,
    title: bi("Living in the Netherlands and Belgium", "Нидерланд, Бельгид амьдрах"),
    summary: bi("Housing, relative clauses with die / dat / waar, Flemish and Netherlandic, the town hall.", "Орон сууц, die / dat / waar-тай харьцангуй өгүүлбэр, фламанд ба голланд, хотын захиргаа."),
    lessons: [houseHunting, relativeDieDat, relativeWaar, nlAndBe, atTheTownHall],
  },
];
