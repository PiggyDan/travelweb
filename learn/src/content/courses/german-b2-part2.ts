import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* German — B2, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a German teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A German-only quiz option (same text in both languages). */
const g = (s: string): Bi => bi(s, s);

/* ───────────── Module 6: Media and opinion — Konjunktiv I ───────────── */

const kIFormen = lesson(
  "b2x-konjunktiv-i-formen",
  bi("Konjunktiv I: forms", "Konjunktiv I: хэлбэрүүд"),
  bi("er sei, er habe, er komme — the mood of reported speech.", "er sei, er habe, er komme — дам ярианы хэлбэр."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("What Konjunktiv I is for", "Konjunktiv I юунд хэрэглэгддэг вэ"),
        bi(
          "Konjunktiv I is the verb form of reported speech in newspapers, radio, news and academic texts. It tells the reader: “this is what someone said; I am only reporting it, I do not vouch for it.” In everyday speech Germans often use the normal indicative instead, but at B2 you must recognise and use it.\n\nFormation: infinitive stem + -e, -est, -e, -en, -et, -en.\nkommen: ich komme, du kommest, er komme, wir kommen, ihr kommet, sie kommen\nhaben: er habe, sie habe\nwerden: er werde\nkönnen: er könne; müssen: er müsse; wollen: er wolle; dürfen: er dürfe; wissen: er wisse\nsein is irregular: ich sei, du sei(e)st, er/sie/es sei, wir seien, ihr seiet, sie seien.",
          "Konjunktiv I нь сонин, радио, мэдээ, эрдэм шинжилгээний бичвэрт дам ярианд хэрэглэгддэг үйл үгийн хэлбэр юм. Энэ нь уншигчид “Энэ бол тухайн хүний хэлсэн зүйл, би зөвхөн дамжуулж байна, үнэн гэдгийг нь баталж байгаа юм биш” гэдгийг мэдүүлнэ. Өдөр тутмын яриаг германчууд ихэвчлэн энгийн илэрхийлэх хэлбэрээр (Indikativ) орлуулдаг ч B2 түвшинд үүнийг таньж, хэрэглэж чаддаг байх шаардлагатай.\n\nБүтэц: үйл үгийн үндэс + -e, -est, -e, -en, -et, -en.\nkommen: ich komme, du kommest, er komme, wir kommen, ihr kommet, sie kommen\nhaben: er habe, sie habe\nwerden: er werde\nkönnen: er könne; müssen: er müsse; wollen: er wolle; dürfen: er dürfe; wissen: er wisse\nsein нь тусгай хувиргалттай: ich sei, du sei(e)st, er/sie/es sei, wir seien, ihr seiet, sie seien.",
        ),
      ),
      text(
        bi("Which persons matter", "Аль биеийг голлон хэрэглэх вэ"),
        bi(
          "In practice you mostly need the third person singular (er/sie/es), because reports are about other people: Er sagt, sie habe keine Zeit. Strong verbs change vowels in the Indikativ (er gibt, er liest) but not in Konjunktiv I: er gebe, er lese, er nehme, er fahre. Remember that the “-t” ending of the Indikativ disappears: er sagt → er sage, er arbeitet → er arbeite.",
          "Практикт голдуу нь 3-р биеийн ганц тоо (er/sie/es) хэрэг болдог, учир нь мэдээлэл ихэвчлэн өөр хүний тухай байдаг: Er sagt, sie habe keine Zeit. (Тэр “цаг алга” гэж хэлж байна.) Indikativ-д хүчтэй үйл үг эгшгээ өөрчилдөг (er gibt, er liest) ч Konjunktiv I-д өөрчилдөггүй: er gebe, er lese, er nehme, er fahre. Indikativ-ийн “-t” төгсгөл алдагддаг: er sagt → er sage, er arbeitet → er arbeite.",
        ),
      ),
      note(
        bi(
          "Tip: the only verb with a different form in the er-form is sein (er ist → er sei). All other verbs just drop the -t and add -e.",
          "Зөвлөгөө: er-хэлбэрт өөр хэлбэртэй цорын ганц үйл үг бол sein (er ist → er sei). Бусад бүх үйл үг “-t”-ээ хасаад “-e” авна.",
        ),
      ),
    ],
    vocabulary: [
      w("der Konjunktiv", "дэр конъюнктиф", "subjunctive mood", "сэтгэхүйн хэлбэр (Konjunktiv)"),
      w("die indirekte Rede", "ди индирэктэ рээдэ", "reported speech", "дам яриа"),
      w("die Zeitung", "ди цайтунг", "newspaper", "сонин"),
      w("die Aussage", "ди аусзаагэ", "statement", "мэдэгдэл, мэдүүлэг"),
      w("behaupten", "бэхаупитэн", "to claim", "мэдэгдэх, батлах"),
      w("der Politiker", "дэр политикэр", "politician", "улс төрч"),
      w("wiedergeben", "вийдэргээбэн", "to reproduce, to report", "дамжуулах, давтан хэлэх"),
      w("zitieren", "цитиирэн", "to quote", "эшлэх"),
    ],
    examples: [
      ex("Der Minister sagt, er sei sehr zufrieden.", "дэр министэр загт эр зай зээр цуфриидэн", "Сайд “би маш сэтгэл хангалуун байна” гэж хэлж байна."),
      ex("Sie behauptet, sie habe nichts gewusst.", "зи бэхауптэт зи хаабэ нихтс гэвуст", "Тэр юу ч мэдээгүй гэж мэдэгдэж байна."),
      ex("Er erklärt, er komme später und bringe die Unterlagen mit.", "эр эркляърт эр коммэ шпээтэр унт бринэ ди унтэрлаагэн мит", "Тэр хожуу ирж, бичиг баримтыг авчирна гэж тайлбарлаж байна."),
      ex("Die Sprecherin meint, man könne das Problem lösen.", "ди шпрэхэрин майнт ман кёнэ дас пробляйм лёозэн", "Хэвлэлийн төлөөлөгч асуудлыг шийдэж болно гэж үзэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Konjunktiv I of “er ist”:", "“er ist”-ийн Konjunktiv I:"), [g("er wäre"), g("er sei"), g("er ist"), g("er sein")], 1, bi("sein → er sei.", "sein → er sei.")),
      q("q2", bi("Er sagt, sie ___ keine Zeit.", "Er sagt, sie ___ keine Zeit."), [g("hat"), g("hätten"), g("habe"), g("haben")], 2),
      q("q3", bi("Konjunktiv I of “er nimmt”:", "“er nimmt”-ийн Konjunktiv I:"), [g("er nehme"), g("er nimmt"), g("er nähme"), g("er nimmte")], 0),
      q("q4", bi("Where is Konjunktiv I mainly used?", "Konjunktiv I-г голдуу хаана хэрэглэдэг вэ?"), [bi("In news and written reports", "Мэдээ, бичгийн тайланд"), bi("Only when ordering in a restaurant", "Зөвхөн ресторанд захиалахад"), bi("Only in questions", "Зөвхөн асуулт дотор")], 0),
    ]),
  },
);

const indirekteRede = lesson(
  "b2x-indirekte-rede",
  bi("Indirect speech: tenses and replacement forms", "Дам яриа: цаг ба орлуулах хэлбэр"),
  bi("er sei gekommen, er werde kommen — and when to use Konjunktiv II instead.", "er sei gekommen, er werde kommen — мөн хэзээ Konjunktiv II хэрэглэх вэ."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Tense in reported speech", "Дам яриан дахь цаг"),
        bi(
          "Konjunktiv I does not show the real time; it only shows the relation to the moment of reporting:\n\n1. Same time (present): “Ich bin krank.” → Er sagt, er sei krank.\n2. Earlier (past): “Ich war krank / bin krank gewesen.” → Er sagt, er sei krank gewesen. (haben/sein in Konjunktiv I + Partizip II) “Ich habe das Buch gelesen.” → Sie sagt, sie habe das Buch gelesen.\n3. Later (future): “Ich komme morgen.” / “Ich werde kommen.” → Er sagt, er werde morgen kommen.\n\nPronouns and place/time words change like in English: “Ich” → er/sie, “heute” → an diesem Tag, “morgen” → am nächsten Tag.",
          "Konjunktiv I нь жинхэнэ цагийг биш, харин дамжуулж буй мөчтэй харьцах харьцааг л заадаг:\n\n1. Нэг зэрэг (одоо): “Ich bin krank.” → Er sagt, er sei krank. (Тэр өвчтэй гэж хэлж байна.)\n2. Өмнө (өнгөрсөн): “Ich war krank / bin krank gewesen.” → Er sagt, er sei krank gewesen. (haben/sein-ийн Konjunktiv I + Partizip II) “Ich habe das Buch gelesen.” → Sie sagt, sie habe das Buch gelesen. (Тэр номыг уншсан гэж хэлж байна.)\n3. Дараа (ирээдүй): “Ich komme morgen.” / “Ich werde kommen.” → Er sagt, er werde morgen kommen. (Тэр маргааш ирнэ гэж хэлж байна.)\n\nТөлөөний үг, байр ба цагийн үгс англи хэл шиг өөрчлөгдөнө: “Ich” → er/sie, “heute” → an diesem Tag, “morgen” → am nächsten Tag.",
        ),
      ),
      text(
        bi("When Konjunktiv I looks like the Indikativ", "Konjunktiv I нь Indikativ-тэй ижил харагдах үед"),
        bi(
          "If the Konjunktiv I form is identical to the Indikativ (mostly ich, wir, sie-plural), use Konjunktiv II as a replacement so that the reader sees it is reported speech:\n“Sie haben keine Zeit.” → Sie sagen, sie hätten keine Zeit. (not: sie haben)\n“Wir kommen morgen.” → Sie sagen, sie kämen morgen. (or: sie würden morgen kommen)\n“Ich weiß es nicht.” → Er sagt, er wisse es nicht. (wisse is different from weiß, so no replacement needed)\n\nWord order: Er sagt, er sei krank. (main clause order) or with dass: Er sagt, dass er krank sei. Questions become ob / W-clauses: Sie fragt, ob er komme. Requests use sollen: Er sagt, du sollest warten → in practice: du solltest / er solle warten.",
          "Konjunktiv I-ийн хэлбэр нь Indikativ-тэй яг ижил байвал (голдуу ich, wir, олон тооны sie), уншигч дам яриа гэдгийг мэдэхийн тулд оронд нь Konjunktiv II хэрэглэнэ:\n“Sie haben keine Zeit.” → Sie sagen, sie hätten keine Zeit. (sie haben биш)\n“Wir kommen morgen.” → Sie sagen, sie kämen morgen. (эсвэл: sie würden morgen kommen)\n“Ich weiß es nicht.” → Er sagt, er wisse es nicht. (wisse нь weiß-ээс ялгаатай тул орлуулах шаардлагагүй)\n\nҮгийн дараалал: Er sagt, er sei krank. (гол өгүүлбэрийн дараалал) эсвэл dass-тай: Er sagt, dass er krank sei. Асуулт нь ob / W-үгтэй болно: Sie fragt, ob er komme. Хүсэлтэд sollen хэрэглэнэ: Er sagt, sie solle warten. (Тэр түүнийг хүлээгээсэй гэж хэлж байна.)",
        ),
      ),
      note(
        bi(
          "Do not stack Konjunktiv I and a dass-clause with the Indikativ: after “Er sagt” choose one clear system — either er sei (formal) or er ist (spoken).",
          "Konjunktiv I болон Indikativ-ийг холихгүй: “Er sagt”-ын дараа нэг тодорхой хэлбэрийг сонго — er sei (албан ёсны) эсвэл er ist (ярианы).",
        ),
      ),
    ],
    vocabulary: [
      w("fragen, ob", "фраагэн об", "to ask whether", "…эсэхийг асуух"),
      w("mitteilen", "миттайлэн", "to inform, to announce", "мэдэгдэх"),
      w("betonen", "бэтоонэн", "to emphasise", "онцлон хэлэх"),
      w("versichern", "фэрзихэрн", "to assure", "батлан хэлэх"),
      w("zugeben", "цууээбэн", "to admit", "хүлээн зөвшөөрөх"),
      w("bestreiten", "бэштрайтэн", "to deny, to dispute", "үгүйсгэх"),
      w("laut + Dat.", "лаут", "according to", "…-ийн мэдээлснээр"),
      w("dem Bericht zufolge", "дэм бэрихт цуфольгэ", "according to the report", "мэдээллийн дагуу"),
    ],
    examples: [
      ex("Der Zeuge sagt, er sei zu Hause gewesen.", "дэр цойгэ загт эр зай цу хаусэ гэвээзэн", "Гэрч гэртээ байсан гэж хэлж байна."),
      ex("Sie teilt mit, sie werde das Projekt im Mai abschließen.", "зи тайльт мит зи вэрдэ дас проекит им май апшлиисэн", "Тэр төслийг тавдугаар сард дуусгана гэж мэдэгдэж байна."),
      ex("Die Eltern sagen, sie hätten kein Geld.", "ди эльтэрн загэн зи хэттэн кайн гэльт", "Эцэг эх нь мөнгөгүй гэж хэлж байна."),
      ex("Er fragt, ob sie schon angekommen sei.", "эр фракт об зи шоон ангэкоммэн зай", "Тэр түүнийг ирчихсэн эсэхийг асууж байна."),
      ex("Dem Bericht zufolge sei die Zahl der Nutzer gestiegen.", "дэм бэрихт цуфольгэ зай ди цаал дэр нуцэр гэштиигэн", "Мэдээллийн дагуу хэрэглэгчийн тоо өссөн байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Ich habe gestern gearbeitet.” → Er sagt, er ___ gestern gearbeitet.", "“Ich habe gestern gearbeitet.” → Er sagt, er ___ gestern gearbeitet."), [g("hat"), g("hätte"), g("habe"), g("hatte")], 2),
      q("q2", bi("“Sie haben keine Zeit.” → Sie sagen, sie ___ keine Zeit.", "“Sie haben keine Zeit.” → Sie sagen, sie ___ keine Zeit."), [g("haben"), g("habe"), g("hätten"), g("hatten")], 2, bi("Konjunktiv I habe-n = Indikativ, so Konjunktiv II hätten.", "Konjunktiv I “haben” нь Indikativ-тэй ижил тул Konjunktiv II “hätten” хэрэглэнэ.")),
      q("q3", bi("“Ich werde morgen kommen.” → Er sagt, er ___ morgen kommen.", "“Ich werde morgen kommen.” → Er sagt, er ___ morgen kommen."), [g("werde"), g("wird"), g("würde sein"), g("wurde")], 0),
      q("q4", bi("Sie fragt, ___ er Zeit habe.", "Sie fragt, ___ er Zeit habe."), [g("dass"), g("ob"), g("wenn"), g("weil")], 1),
    ]),
  },
);

const medienWortschatz = lesson(
  "b2x-medien-wortschatz",
  bi("Media vocabulary and verbs of reporting", "Хэвлэл мэдээллийн үг хэллэг ба дамжуулах үйл үгс"),
  bi("Nachrichten, Quellen, Fake News — and how to quote them.", "Nachrichten, Quellen, Fake News — мөн тэдгээрийг хэрхэн эшлэх вэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Words for the media world", "Хэвлэл мэдээллийн ертөнцийн үгс"),
        bi(
          "die Nachrichten (news), die Meldung (short report), der Bericht (report), der Kommentar (opinion piece), die Schlagzeile (headline), die Quelle (source), die Berichterstattung (coverage), der Journalist / die Journalistin, die Redaktion (editorial office), die Pressefreiheit (freedom of the press), die Falschmeldung / Fake News, die sozialen Netzwerke.\n\nTypical collocations: Nachrichten verfolgen, eine Quelle prüfen, einen Artikel veröffentlichen, in den Medien berichten, Informationen verbreiten, sich informieren über + Akk., die Meinung beeinflussen.",
          "die Nachrichten (мэдээ), die Meldung (богино мэдээ), der Bericht (тайлан, сурвалжлага), der Kommentar (тайлбар, эссэ), die Schlagzeile (гарчиг), die Quelle (эх сурвалж), die Berichterstattung (мэдээллэх үйл ажиллагаа), der Journalist / die Journalistin (сэтгүүлч), die Redaktion (редакци), die Pressefreiheit (хэвлэлийн эрх чөлөө), die Falschmeldung / Fake News (худал мэдээ), die sozialen Netzwerke (сошиал сүлжээ).\n\nТогтвортой хэллэгүүд: Nachrichten verfolgen (мэдээ дагах), eine Quelle prüfen (эх сурвалжийг шалгах), einen Artikel veröffentlichen (нийтлэл гаргах), in den Medien berichten (хэвлэлээр мэдээлэх), Informationen verbreiten (мэдээлэл тараах), sich informieren über + Akk. (…-ийн талаар мэдээлэл авах), die Meinung beeinflussen (үзэл бодолд нөлөөлөх).",
        ),
      ),
      text(
        bi("Verbs that introduce reported speech", "Дам яриаг оруулдаг үйл үгс"),
        bi(
          "Neutral: sagen, meinen, erklären, berichten, mitteilen.\nStrong: behaupten (claim, doubt possible), betonen (stress), versichern (assure), fordern (demand), warnen (warn).\nCritical: bestreiten (deny), zugeben (admit), kritisieren.\n\nOther ways to mark a source: laut + Dativ/Genitiv (laut dem Bericht), dem Bericht zufolge (after the noun), nach Angaben von + Dat., wie ... mitteilte. With Konjunktiv I you can also write: Der Autor sei, so die Zeitung, nicht erreichbar gewesen.",
          "Төвийг сахисан: sagen, meinen, erklären, berichten, mitteilen.\nХүчтэй: behaupten (мэдэгдэх, эргэлзээтэй), betonen (онцлох), versichern (батлах), fordern (шаардах), warnen (сэрэмжлүүлэх).\nШүүмжлэлтэй: bestreiten (үгүйсгэх), zugeben (хүлээн зөвшөөрөх), kritisieren (шүүмжлэх).\n\nЭх сурвалжийг заах өөр арга: laut + Dativ/Genitiv (laut dem Bericht), dem Bericht zufolge (нэр үгийн ард), nach Angaben von + Dat. (…-ийн мэдээлснээр), wie ... mitteilte. Konjunktiv I-тэй бас бичиж болно: Der Autor sei, so die Zeitung, nicht erreichbar gewesen. (Сонины мэдээлснээр зохиогчтой холбогдох боломжгүй байсан гэнэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("die Schlagzeile", "ди шлаагцайлэ", "headline", "гарчиг"),
      w("die Quelle", "ди квэллэ", "source", "эх сурвалж"),
      w("die Berichterstattung", "ди бэрихт-эршттатунг", "coverage", "мэдээлэл дамжуулалт"),
      w("die Pressefreiheit", "ди прэссэ-фрайхайт", "freedom of the press", "хэвлэлийн эрх чөлөө"),
      w("die Falschmeldung", "ди фальш-мэльдунг", "false report", "худал мэдээ"),
      w("verbreiten", "фэрбрайтэн", "to spread", "тараах"),
      w("beeinflussen", "бэ-айнфлусэн", "to influence", "нөлөөлөх"),
      w("veröffentlichen", "фэр-өффэнтлихэн", "to publish", "нийтлэх"),
      w("die Redaktion", "ди рэдакцьоон", "editorial office", "редакци"),
    ],
    examples: [
      ex("Man sollte jede Quelle prüfen, bevor man eine Nachricht teilt.", "ман золтэ йээдэ квэллэ прюфэн бэфоор ман айнэ наахрихт тайльт", "Мэдээг түгээхээсээ өмнө эх сурвалж бүрийг шалгах хэрэгтэй."),
      ex("Laut der Zeitung steige die Zahl der Leser wieder.", "лаут дэр цайтунг штайгэ ди цаал дэр лээзэр виидэр", "Сонины мэдээлснээр уншигчдын тоо дахин өсч байна."),
      ex("Soziale Netzwerke verbreiten Informationen sehr schnell.", "цоциаалэ нэтцвэркэ фэрбрайтэн информацьоонэн зээр шнэль", "Сошиал сүлжээ мэдээллийг маш хурдан тараадаг."),
      ex("Der Politiker bestreitet, dass er die Entscheidung kenne.", "дэр политикэр бэштрайтэт дас эр ди энтшайдунг кэннэ", "Улс төрч шийдвэрийг мэдэж байсныг үгүйсгэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which word means “headline”?", "“Гарчиг” гэсэн утгатай үг аль нь вэ?"), [g("die Quelle"), g("die Schlagzeile"), g("die Redaktion"), g("die Meldung")], 1),
      q("q2", bi("A verb for “to deny”:", "“Үгүйсгэх” гэсэн үйл үг:"), [g("zugeben"), g("betonen"), g("bestreiten"), g("fordern")], 2),
      q("q3", bi("Dem Bericht ___ sei die Lage ruhig.", "Dem Bericht ___ sei die Lage ruhig."), [g("zufolge"), g("wegen"), g("trotz"), g("während")], 0),
      q("q4", bi("Which phrase is correct?", "Аль хэллэг зөв бэ?"), [g("eine Quelle prüfen"), g("eine Quelle prüfet"), g("eine Quelle zu prüft"), g("eine Quelle geprüfen")], 0),
    ]),
  },
);

const indirekteFragen = lesson(
  "b2x-indirekte-fragen-aufforderungen",
  bi("Indirect questions, requests and reporting a conversation", "Дам асуулт, хүсэлт ба ярианы тайлан"),
  bi("Sie fragt, ob … / Er bat sie, … zu … / Er solle …", "Sie fragt, ob … / Er bat sie, … zu … / Er solle …"),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Questions and requests", "Асуулт ба хүсэлт"),
        bi(
          "Yes/no question → ob: “Kommst du morgen?” → Sie fragt, ob er morgen komme.\nW-question → the question word stays: “Wann beginnt der Film?” → Er fragt, wann der Film beginne.\nImperative → sollen / mögen (Konjunktiv I): “Warte hier!” → Er sagt, sie solle hier warten. “Bitte rufen Sie zurück.” → Sie bittet ihn, zurückzurufen. / Sie sagt, er möge zurückrufen (very formal).\nAlso possible: bitten/auffordern/raten + zu-Infinitiv: Der Arzt rät ihr, mehr zu schlafen.",
          "Тийм/үгүй асуулт → ob: “Kommst du morgen?” → Sie fragt, ob er morgen komme. (Тэр маргааш ирэх эсэхийг асууж байна.)\nW-асуулт → асуух үг хэвээр: “Wann beginnt der Film?” → Er fragt, wann der Film beginne. (Кино хэзээ эхлэхийг асууж байна.)\nЗаавар → sollen / mögen (Konjunktiv I): “Warte hier!” → Er sagt, sie solle hier warten. (Тэр түүнийг энд хүлээ гэж хэлж байна.) “Bitte rufen Sie zurück.” → Sie bittet ihn, zurückzurufen. / Sie sagt, er möge zurückrufen (маш албан ёсны).\nМөн bitten/auffordern/raten + zu-Infinitiv боломжтой: Der Arzt rät ihr, mehr zu schlafen. (Эмч түүнд илүү унт гэж зөвлөж байна.)",
        ),
      ),
      text(
        bi("Reporting a short conversation", "Богино яриаг дамжуулах"),
        bi(
          "In a report, mix verbs of speaking with Konjunktiv I:\n“Wo warst du gestern?” – “Ich war im Büro und habe viel gearbeitet.”\n→ Sie wollte wissen, wo er gestern gewesen sei. Er antwortete, er sei im Büro gewesen und habe viel gearbeitet.\n\nNote that the introducing verb (wollte wissen, antwortete) may be in Präteritum; Konjunktiv I stays the same. In everyday speech Germans simply say: Sie hat gefragt, wo ich gestern war.",
          "Тайланд ярианы үйл үгийг Konjunktiv I-тэй хослуулна:\n“Wo warst du gestern?” – “Ich war im Büro und habe viel gearbeitet.”\n→ Sie wollte wissen, wo er gestern gewesen sei. Er antwortete, er sei im Büro gewesen und habe viel gearbeitet. (Тэр өчигдөр хаана байсныг мэдэхийг хүссэн. Тэр оффист байж, их ажилласан гэж хариулсан.)\n\nУдиртгал үйл үг (wollte wissen, antwortete) Präteritum-д байж болно; Konjunktiv I хэвээр. Өдөр тутмын ярианд германчууд энгийнээр хэлдэг: Sie hat gefragt, wo ich gestern war.",
        ),
      ),
    ],
    vocabulary: [
      w("wissen wollen", "виссэн воллэн", "to want to know", "мэдэхийг хүсэх"),
      w("antworten", "антворттэн", "to answer", "хариулах"),
      w("bitten um", "биттэн ум", "to ask for", "хүсэх"),
      w("auffordern", "ауф-фордэрн", "to ask, to urge", "шаардах, уриалах"),
      w("raten", "раатэн", "to advise", "зөвлөх"),
      w("erkundigen, sich nach", "зих эркундигэн нах", "to enquire about", "лавлах"),
      w("zurückrufen", "цурюк-руфэн", "to call back", "эргэж залгах"),
      w("nachfragen", "нах-фраагэн", "to ask for details", "дахин асуух"),
    ],
    examples: [
      ex("Er fragt, wann der Zug abfahre.", "эр фракт ван дэр цуук апфаарэ", "Тэр галт тэрэг хэзээ явахыг асууж байна."),
      ex("Sie wollte wissen, ob er schon gegessen habe.", "зи воллтэ виссэн об эр шоон гэгэссэн хаабэ", "Тэр түүнийг хоол идсэн эсэхийг мэдэхийг хүссэн."),
      ex("Der Chef sagt, sie solle das Protokoll schreiben.", "дэр шэф загт зи золлэ дас протокол шрайбэн", "Дарга түүнийг тэмдэглэл бичих ёстой гэж хэлж байна."),
      ex("Die Ärztin rät ihm, weniger Kaffee zu trinken.", "ди эрцтин рээт иим вээнигэр кафээ цу тринкэн", "Эмч түүнд кофе цөөн уу гэж зөвлөж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Hast du Zeit?” → Er fragt, ___ sie Zeit habe.", "“Hast du Zeit?” → Er fragt, ___ sie Zeit habe."), [g("ob"), g("dass"), g("wenn"), g("wie")], 0),
      q("q2", bi("“Komm sofort!” → Er sagt, sie ___ sofort kommen.", "“Komm sofort!” → Er sagt, sie ___ sofort kommen."), [g("soll"), g("sollten"), g("solle"), g("sollte")], 2),
      q("q3", bi("“Wo wohnst du?” → Er fragte, wo sie ___.", "“Wo wohnst du?” → Er fragte, wo sie ___."), [g("wohne"), g("wohnt"), g("wohnet"), g("gewohnt")], 0),
      q("q4", bi("Der Arzt rät ihr, mehr ___ schlafen.", "Der Arzt rät ihr, mehr ___ schlafen."), [g("zu"), g("dass"), g("um"), g("—")], 0),
    ]),
  },
);

const nachrichtenLesen = lesson(
  "b2x-nachrichtenbeitrag-lesen",
  bi("Reading: a news report", "Унших: мэдээний нийтлэл"),
  bi("A short article with reported speech — read, then answer.", "Дам яриатай богино нийтлэл — уншаад хариул."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text: Streit um die Handynutzung an Schulen", "Бичвэр: Сургуульд гар утас хэрэглэх тухай маргаан"),
        bi(
          "Berlin. Die Bildungsministerin hat am Montag ein Verbot von Smartphones im Unterricht gefordert. Handys lenkten die Schüler ab, sagte sie. Außerdem sei die Konzentration in den vergangenen Jahren gesunken. Der Elternverband widerspricht: Man müsse den Kindern lieber beibringen, verantwortungsvoll mit dem Handy umzugehen. Ein Schulleiter berichtet, seine Schule habe ein Handyverbot bereits ausprobiert; die Ergebnisse seien gemischt gewesen. Viele Jugendliche hätten die Regel einfach umgangen. Die Ministerin kündigte an, sie werde nächste Woche mit den Ländern darüber sprechen.",
          "Берлин. Боловсролын сайд даваа гарагт хичээлийн цагаар ухаалаг утас хэрэглэхийг хориглохыг шаардлаа. Гар утас сурагчдын анхаарлыг сарниулдаг гэж тэр хэлэв. Түүнчлэн сүүлийн жилүүдэд анхаарал төвлөрөх чадвар буурсан гэнэ. Эцэг эхийн холбоо үүнийг эсэргүүцэв: хүүхдүүдэд гар утсыг хариуцлагатай хэрэглэж сургах нь дээр гэнэ. Нэгэн сургуулийн захирал өөрийн сургууль гар утас хориглохыг аль хэдийн туршиж үзсэн, үр дүн нь холимог байсан гэж мэдээлж байна. Олон өсвөр насныхан дүрмийг зүгээр л тойроод гарсан гэнэ. Сайд ирэх долоо хоногт мужуудтай энэ талаар ярилцана гэж мэдэгдэв.",
        ),
      ),
      text(
        bi("Reading tasks", "Унших даалгавар"),
        bi(
          "Find all verbs in Konjunktiv I (sei gesunken, müsse, habe ausprobiert, seien gewesen, hätten umgangen, werde sprechen). Notice: “hätten umgangen” is Konjunktiv II as a replacement, because “haben” plural equals the Indikativ. Mark who says what: die Ministerin, der Elternverband, der Schulleiter. Which statements are the journalist’s own (Indikativ)? The first sentence and “Der Elternverband widerspricht”.",
          "Konjunktiv I дахь бүх үйл үгийг ол (sei gesunken, müsse, habe ausprobiert, seien gewesen, hätten umgangen, werde sprechen). Анхаар: “hätten umgangen” нь олон тооны “haben” Indikativ-тэй ижил тул орлуулсан Konjunktiv II юм. Хэн юу хэлснийг тэмдэглэ: die Ministerin, der Elternverband, der Schulleiter. Аль өгүүлбэр сэтгүүлчийн өөрийнх (Indikativ) вэ? Эхний өгүүлбэр болон “Der Elternverband widerspricht”.",
        ),
      ),
      note(
        bi("Newspapers use the Indikativ for facts and Konjunktiv I for what others claim.", "Сонин баримтад Indikativ, бусдын мэдэгдэлд Konjunktiv I хэрэглэдэг."),
      ),
    ],
    vocabulary: [
      w("das Verbot", "дас фэрбоот", "ban", "хориг"),
      w("ablenken", "ап-лэнкэн", "to distract", "анхаарлыг сарниулах"),
      w("die Konzentration", "ди концэнтрацьоон", "concentration", "анхаарал төвлөрөл"),
      w("widersprechen", "видэр-шпрэхэн", "to contradict", "эсэргүүцэх"),
      w("verantwortungsvoll", "фэр-антвортунгс-фоль", "responsible", "хариуцлагатай"),
      w("umgehen", "ум-гэээн", "to bypass; to deal with", "тойрох; харьцах"),
      w("ankündigen", "ан-кюндигэн", "to announce", "зарлах, мэдэгдэх"),
      w("der Elternverband", "дэр эльтэрн-фэрбант", "parents’ association", "эцэг эхийн холбоо"),
    ],
    examples: [
      ex("Die Ministerin sagte, Handys lenkten die Schüler ab.", "ди министэрин загтэ хэнди ленкттэн ди шюлэр ап", "Сайд гар утас сурагчдын анхаарлыг сарниулдаг гэж хэлсэн."),
      ex("Der Schulleiter berichtet, die Ergebnisse seien gemischt gewesen.", "дэр шуул-лайтэр бэрихтэт ди эргээбнисэ зайэн гэмишт гэвээзэн", "Захирал үр дүн холимог байсан гэж мэдээлж байна."),
      ex("Sie kündigte an, sie werde mit den Ländern sprechen.", "зи кюндигтэ ан зи вэрдэ мит дэн лэндэрн шпрэхэн", "Тэр мужуудтай ярилцана гэж мэдэгдсэн."),
      ex("Der Verband widerspricht und fordert mehr Medienkompetenz.", "дэр фэрбант видэр-шприхт унт фордэрт мээр мээдиэн-компэтэнц", "Холбоо эсэргүүцэж, мэдээллийн мэдлэгийг нэмэхийг шаардаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Who wants a ban on smartphones in class?", "Хичээлийн үеэр утсыг хориглохыг хэн хүсч байна вэ?"), [bi("The minister", "Сайд"), bi("The parents’ association", "Эцэг эхийн холбоо"), bi("The students", "Сурагчид")], 0),
      q("q2", bi("“hätten umgangen” is used because…", "“hätten umgangen” хэрэглэгдсэн шалтгаан…"), [bi("haben (plural) equals the Indikativ", "олон тооны haben нь Indikativ-тэй ижил"), bi("it is Futur", "энэ нь Futur"), bi("it is passive", "энэ нь passive")], 0),
      q("q3", bi("What did the school leader report?", "Захирал юу мэдээлсэн бэ?"), [bi("The ban worked perfectly", "Хориг төгс ажилласан"), bi("Results were mixed", "Үр дүн холимог байсан"), bi("No one used phones", "Хэн ч утас хэрэглээгүй")], 1),
      q("q4", bi("Which sentence is the journalist’s own statement?", "Аль өгүүлбэр сэтгүүлчийн өөрийн мэдэгдэл вэ?"), [g("Handys lenkten die Schüler ab."), g("Der Elternverband widerspricht."), g("Die Konzentration sei gesunken."), g("Sie werde sprechen.")], 1),
    ]),
  },
);

const m6 = mod(
  6,
  "medien-und-meinung",
  bi("Media and opinion", "Хэвлэл мэдээлэл ба үзэл бодол"),
  bi("Konjunktiv I and indirect speech: reporting what others say.", "Konjunktiv I ба дам яриа: бусдын хэлснийг дамжуулах."),
  [kIFormen, indirekteRede, medienWortschatz, indirekteFragen, nachrichtenLesen],
);

/* ───────────── Module 7: Environment and society — Futur II, assumptions ───────────── */

const futurII = lesson(
  "b2x-futur-ii",
  bi("Futur II: assumptions and completed future", "Futur II: таамаглал ба ирээдүйд дуусах үйлдэл"),
  bi("Er wird es geschafft haben. — werden + Partizip II + haben/sein.", "Er wird es geschafft haben. — werden + Partizip II + haben/sein."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Formation", "Бүтэц"),
        bi(
          "Futur II = werden (conjugated) + Partizip II + haben or sein (infinitive at the end).\nEr wird das Buch gelesen haben.\nSie wird nach Berlin gefahren sein.\nIn a subordinate clause werden stands at the very end: ..., dass er das Buch gelesen haben wird.\nChoose haben or sein exactly as in the Perfekt: gelesen haben, gefahren sein, geblieben sein.",
          "Futur II = werden (хувирсан) + Partizip II + haben эсвэл sein (инфинитив төгсгөлд).\nEr wird das Buch gelesen haben. (Тэр номыг уншсан байх.)\nSie wird nach Berlin gefahren sein. (Тэр Берлин рүү явсан байх.)\nДэд өгүүлбэрт werden төгсгөлд очно: ..., dass er das Buch gelesen haben wird.\nhaben эсвэл sein-ийг Perfekt-тэй адил сонгоно: gelesen haben, gefahren sein, geblieben sein.",
        ),
      ),
      text(
        bi("Two uses", "Хоёр хэрэглээ"),
        bi(
          "1. Assumption about the past (most common!): Sie ist nicht da. Sie wird wohl krank geworden sein. = I assume she became ill. Add wohl, sicher, bestimmt, vermutlich.\n2. An action that will be completed before a future point: Bis nächsten Montag werde ich den Bericht geschrieben haben. In practice Germans often use the Perfekt for this: Bis Montag habe ich den Bericht geschrieben.\n\nCompare: Futur I = Er wird kommen (future or assumption about now: Er wird jetzt zu Hause sein). Futur II = something is already finished.",
          "1. Өнгөрсөн үйлдлийн тухай таамаглал (хамгийн түгээмэл!): Sie ist nicht da. Sie wird wohl krank geworden sein. = Тэр өвдсөн байх гэж бодож байна. wohl, sicher, bestimmt, vermutlich гэсэн үгс нэмнэ.\n2. Ирээдүйн тодорхой мөчид өмнө дуусах үйлдэл: Bis nächsten Montag werde ich den Bericht geschrieben haben. (Ирэх даваа гарагт тайланг бичиж дуусгасан байна.) Практикт германчууд үүнд ихэвчлэн Perfekt хэрэглэнэ: Bis Montag habe ich den Bericht geschrieben.\n\nХарьцуул: Futur I = Er wird kommen (ирээдүй эсвэл одоогийн таамаглал: Er wird jetzt zu Hause sein). Futur II = үйлдэл аль хэдийн дууссан.",
        ),
      ),
      note(
        bi("Without wohl/sicher, a Futur II sentence often sounds like a pure prediction. Add a modal particle to show you are guessing.", "wohl/sicher-гүйгээр Futur II нь цэвэр урьдчилсан таамаг шиг сонсогдоно. Таамаглаж байгаагаа харуулахын тулд модаль сул үг нэм."),
      ),
    ],
    vocabulary: [
      w("vermutlich", "фэрмутлихь", "presumably", "таамагласнаар"),
      w("wohl", "воол", "probably", "бололтой"),
      w("bestimmt", "бэштиммт", "surely", "мэдээж"),
      w("vermuten", "фэрмутэн", "to assume", "таамаглах"),
      w("annehmen", "ан-нээмэн", "to suppose", "бодох, санах"),
      w("abschließen", "ап-шлиисэн", "to complete", "дуусгах"),
      w("bis dahin", "бис даахин", "by then", "тэр хүртэл"),
      w("sich verspäten", "зих фэршпээтэн", "to be late", "хоцрох"),
    ],
    examples: [
      ex("Er ist nicht gekommen. Er wird den Zug verpasst haben.", "эр ист нихт гэкоммэн эр вирт дэн цуук фэрпасст хаабэн", "Тэр ирсэнгүй. Галт тэрэгнээс хоцорсон байх."),
      ex("Sie wird wohl schon abgereist sein.", "зи вирт воол шоон апгэрайст зайн", "Тэр аль хэдийн явсан байх."),
      ex("Bis Ende des Jahres werden wir das Haus gebaut haben.", "бис эндэ дэс яарэс вэрдэн вир дас хаус гэбаут хаабэн", "Жилийн эцэс гэхэд бид байшинг барьж дуусгасан байна."),
      ex("In zehn Jahren wird sich das Klima weiter verändert haben.", "ин цээн яарэн вирт зих дас климаа вайтэр фэрэндэрт хаабэн", "Арван жилийн дараа уур амьсгал цааш өөрчлөгдсөн байх болно."),
    ],
    quiz: quiz([
      q("q1", bi("Futur II of “Er liest das Buch”:", "“Er liest das Buch”-ийн Futur II:"), [g("Er wird das Buch lesen."), g("Er wird das Buch gelesen haben."), g("Er hat das Buch gelesen."), g("Er würde das Buch gelesen")], 1),
      q("q2", bi("Sie wird nach Hause ___ sein.", "Sie wird nach Hause ___ sein."), [g("gehen"), g("gegangen"), g("ging"), g("geht")], 1),
      q("q3", bi("Sie ist nicht da. Sie ___ wohl krank geworden sein.", "Sie ist nicht da. Sie ___ wohl krank geworden sein."), [g("wird"), g("wurde"), g("hat"), g("würde")], 0),
      q("q4", bi("Main use of Futur II in everyday German:", "Futur II-ийн өдөр тутмын гол хэрэглээ:"), [bi("Assumption about the past", "Өнгөрсөн тухай таамаглал"), bi("Polite requests", "Эелдэг хүсэлт"), bi("Commands", "Тушаал")], 0),
    ]),
  },
);

const modalVermutung = lesson(
  "b2x-modalverben-vermutung",
  bi("Modal verbs for assumptions", "Таамаглал илэрхийлэх модаль үйл үгс"),
  bi("Er muss / dürfte / könnte zu Hause sein — degrees of certainty.", "Er muss / dürfte / könnte zu Hause sein — итгэлийн зэрэг."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("A scale of certainty", "Итгэлийн хэмжээ"),
        bi(
          "Modal verbs can express how sure you are (subjective use):\n\nmuss ≈ 95–100%: Das Licht brennt – er muss zu Hause sein. (I am sure.)\ndürfte ≈ 80%: Er dürfte zu Hause sein. (probably; Konjunktiv II of dürfen)\nmüsste ≈ 80%: Das müsste reichen. (should be enough; expectation)\nwird wohl ≈ 70%: Er wird wohl zu Hause sein.\nkann / könnte / mag ≈ 50%: Er könnte zu Hause sein. Das mag sein.\nkann nicht = impossible: Er kann nicht zu Hause sein – ich habe ihn gerade gesehen.",
          "Модаль үйл үгс таны хэр итгэлтэй байгааг илэрхийлж чадна (субъектив хэрэглээ):\n\nmuss ≈ 95–100%: Das Licht brennt – er muss zu Hause sein. (Гэрэл асаалттай, тэр гэртээ байгаа нь лавтай.)\ndürfte ≈ 80%: Er dürfte zu Hause sein. (Тэр магадгүй гэртээ байх; dürfen-ий Konjunktiv II)\nmüsste ≈ 80%: Das müsste reichen. (Энэ хангалттай байх ёстой; хүлээлт)\nwird wohl ≈ 70%: Er wird wohl zu Hause sein.\nkann / könnte / mag ≈ 50%: Er könnte zu Hause sein. Das mag sein. (Тэр гэртээ байж болох. Тэгж болох юм.)\nkann nicht = боломжгүй: Er kann nicht zu Hause sein – ich habe ihn gerade gesehen. (Тэр гэртээ байж болохгүй – би дөнгөж сая түүнийг харсан.)",
        ),
      ),
      text(
        bi("Past assumptions and reported claims", "Өнгөрсөн таамаглал ба дамжсан мэдэгдэл"),
        bi(
          "Past: modal verb + Partizip II + haben/sein (Infinitiv Perfekt): Er muss den Zug verpasst haben. Sie dürfte schon angekommen sein. Das kann nicht stimmen. Er könnte den Termin vergessen haben.\n\nsollen = “it is said that” (what others say): Er soll sehr reich sein. Das Restaurant soll ausgezeichnet sein.\nwollen = “he claims that” (doubtful): Er will das Auto nicht gesehen haben. (He claims he did not see it.)",
          "Өнгөрсөн: модаль үйл үг + Partizip II + haben/sein (Infinitiv Perfekt): Er muss den Zug verpasst haben. (Тэр галт тэрэгнээс хоцорсон байх ёстой, лавтай.) Sie dürfte schon angekommen sein. (Тэр аль хэдийн ирсэн байх.) Das kann nicht stimmen. (Энэ үнэн байж болохгүй.) Er könnte den Termin vergessen haben. (Тэр уулзалтаа мартсан байж болох.)\n\nsollen = “…гэж ярьдаг” (бусдын хэлсэн): Er soll sehr reich sein. (Тэр маш баян гэнэ лээ.) Das Restaurant soll ausgezeichnet sein. (Тэр ресторан гайхалтай гэнэ.)\nwollen = “…гэж өөрөө мэдэгддэг” (эргэлзээтэй): Er will das Auto nicht gesehen haben. (Тэр машиныг хараагүй гэж мэдэгдэж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("dürfte", "дюрфтэ", "probably (modal)", "магадгүй (модаль)"),
      w("müsste", "мюстэ", "should / must probably", "байх ёстой, магадгүй"),
      w("könnte", "кёнтэ", "could, might", "байж болох"),
      w("sicher", "зихэр", "certain", "итгэлтэй, лавтай"),
      w("möglicherweise", "мёоглихэр-вайзэ", "possibly", "боломжтойгоор"),
      w("wahrscheinlich", "ваар-шайнлих", "probably", "магадлалтай"),
      w("angeblich", "ан-гээплих", "allegedly", "гэж ярьдаг, мэдэгдэж байгаагаар"),
      w("stimmen", "штиммэн", "to be correct", "үнэн байх, таарах"),
    ],
    examples: [
      ex("Das Licht ist an. Er muss zu Hause sein.", "дас лихт ист ан эр мусс цу хаусэ зайн", "Гэрэл асаалттай. Тэр гэртээ байгаа нь лавтай."),
      ex("Sie dürfte den Termin vergessen haben.", "зи дюрфтэ дэн тэрмиин фэргэссэн хаабэн", "Тэр уулзалтаа мартсан байх."),
      ex("Das kann nicht wahr sein!", "дас кан нихт вар зайн", "Энэ үнэн байж болохгүй!"),
      ex("Der Politiker soll Geld angenommen haben.", "дэр политикэр золл гэльт ангэноммэн хаабэн", "Улс төрч мөнгө авсан гэж ярьж байна."),
      ex("Er will nichts gewusst haben.", "эр вилл нихтс гэвуст хаабэн", "Тэр юу ч мэдээгүй гэж мэдэгдэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which means “probably”?", "Аль нь “магадгүй” гэсэн утгатай вэ?"), [g("Er muss zu Hause sein."), g("Er dürfte zu Hause sein."), g("Er kann nicht zu Hause sein."), g("Er will zu Hause sein.")], 1),
      q("q2", bi("Er soll sehr reich sein. =", "Er soll sehr reich sein. ="), [bi("He must be rich (I am sure)", "Тэр баян нь лавтай"), bi("They say he is rich", "Тэр баян гэнэ лээ"), bi("He is not rich", "Тэр баян биш")], 1),
      q("q3", bi("Er ___ den Bus verpasst haben. (I am nearly certain.)", "Er ___ den Bus verpasst haben. (Бараг лавтай.)"), [g("kann nicht"), g("muss"), g("will"), g("darf")], 1),
      q("q4", bi("“Sie dürfte schon angekommen ___.”", "“Sie dürfte schon angekommen ___.”"), [g("haben"), g("sein"), g("worden"), g("sind")], 1),
    ]),
  },
);

const umweltKlima = lesson(
  "b2x-umwelt-klimawandel",
  bi("Environment and climate", "Хүрээлэн буй орчин ба уур амьсгал"),
  bi("Klimawandel, Recycling, Energie — vocabulary and predictions.", "Klimawandel, Recycling, Energie — үг хэллэг ба таамаглал."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Environmental vocabulary", "Байгаль орчны үг хэллэг"),
        bi(
          "der Klimawandel, die Erderwärmung (global warming), die Treibhausgase, der CO₂-Ausstoß (emissions), erneuerbare Energien (Sonne, Wind, Wasserkraft), die Umweltverschmutzung, der Müll / die Mülltrennung (waste separation), das Recycling, die Nachhaltigkeit (sustainability), der Naturschutz, das Artensterben (loss of species), die Dürre (drought), das Hochwasser (flood).\n\nVerbs: schützen, verschmutzen, verbrauchen (to consume), einsparen, nutzen, ausstoßen, wiederverwerten, belasten, schonen.",
          "der Klimawandel (уур амьсгалын өөрчлөлт), die Erderwärmung (дэлхийн дулаарал), die Treibhausgase (хүлэмжийн хий), der CO₂-Ausstoß (CO₂ ялгарал), erneuerbare Energien (сэргээгдэх эрчим хүч: нар, салхи, усны), die Umweltverschmutzung (орчны бохирдол), der Müll / die Mülltrennung (хог, хог ялгах), das Recycling (дахин боловсруулалт), die Nachhaltigkeit (тогтвортой байдал), der Naturschutz (байгаль хамгаалал), das Artensterben (зүйл устах), die Dürre (ган), das Hochwasser (үер).\n\nҮйл үгс: schützen (хамгаалах), verschmutzen (бохирдуулах), verbrauchen (хэрэглэх), einsparen (хэмнэх), nutzen (ашиглах), ausstoßen (ялгаруулах), wiederverwerten (дахин ашиглах), belasten (ачаалал өгөх), schonen (хайрлан хамгаалах).",
        ),
      ),
      text(
        bi("Talking about the future with assumptions", "Таамаглалаар ирээдүйг ярих"),
        bi(
          "Combine vocabulary with Futur I/II and modal verbs:\nIn 2050 wird es mehr Elektroautos geben.\nBis dahin werden die Gletscher stark geschmolzen sein.\nDie Regierung dürfte die Steuern auf CO₂ weiter erhöhen.\nDas müsste eigentlich jeder verstehen.\nFor Mongolia: In der Mongolei sorgen Dürren und strenge Winter (Dzud) für große Probleme; die Hauptstadt hat im Winter viel Luftverschmutzung.",
          "Үг хэллэгээ Futur I/II ба модаль үйл үгтэй хослуул:\nIn 2050 wird es mehr Elektroautos geben. (2050 онд цахилгаан машин илүү олон болно.)\nBis dahin werden die Gletscher stark geschmolzen sein. (Тэр үед мөсөн гол ихээр хайлсан байх болно.)\nDie Regierung dürfte die Steuern auf CO₂ weiter erhöhen. (Засгийн газар CO₂-ийн татварыг цааш нэмэгдүүлэх байх.)\nDas müsste eigentlich jeder verstehen. (Үүнийг хүн бүр ойлгох ёстой.)\nМонголын тухайд: In der Mongolei sorgen Dürren und strenge Winter (Dzud) für große Probleme; die Hauptstadt hat im Winter viel Luftverschmutzung. (Монголд ган, хатуу өвөл (зуд) том асуудал болдог; нийслэлд өвөл агаарын бохирдол их байдаг.)",
        ),
      ),
    ],
    vocabulary: [
      w("der Klimawandel", "дэр климаа-вандэл", "climate change", "уур амьсгалын өөрчлөлт"),
      w("die Erderwärmung", "ди ээрдэ-вэрмунг", "global warming", "дэлхийн дулаарал"),
      w("erneuerbare Energien", "эрнойэрбаарэ энэргиэн", "renewable energy", "сэргээгдэх эрчим хүч"),
      w("die Nachhaltigkeit", "ди нахь-хальтихь-кайт", "sustainability", "тогтвортой байдал"),
      w("die Mülltrennung", "ди мюль-трэнунг", "waste separation", "хог ялгах"),
      w("verbrauchen", "фэрбраухэн", "to consume", "хэрэглэх (үгүй болгох)"),
      w("einsparen", "айн-шпаарэн", "to save", "хэмнэх"),
      w("das Artensterben", "дас аартэн-штэрбэн", "species extinction", "зүйл устах"),
      w("die Dürre", "ди дюрэ", "drought", "ган"),
    ],
    examples: [
      ex("Die Erderwärmung wird die Meeresspiegel steigen lassen.", "ди ээрдэ-вэрмунг вирт ди мээрэс-шпиигэл штайгэн лассэн", "Дэлхийн дулаарал далайн түвшинг нэмэгдүүлэх болно."),
      ex("In Ulaanbaatar dürfte die Luftverschmutzung im Winter weiter steigen.", "ин улаанбаатар дюрфтэ ди луфт-фэршмуцунг им винтэр вайтэр штайгэн", "Улаанбаатарт өвөл агаарын бохирдол цааш нэмэгдэх байх."),
      ex("Wir müssen weniger Energie verbrauchen und mehr einsparen.", "вир мюссэн вээнигэр энэргии фэрбраухэн унт мээр айн-шпаарэн", "Бид эрчим хүчийг цөөн хэрэглэж, илүү хэмнэх хэрэгтэй."),
      ex("Bis 2040 werden viele Länder ihre Kohlekraftwerke geschlossen haben.", "бис цвай-тауцэнд-фирцих вэрдэн фииле лэндэр ииргэ коолэ-крафт-вэркэ гэшлоссэн хаабэн", "2040 он гэхэд олон улс нүүрсний цахилгаан станцаа хаасан байх болно."),
    ],
    quiz: quiz([
      q("q1", bi("“Die Dürre” means…", "“Die Dürre” гэдэг нь…"), [bi("drought", "ган"), bi("flood", "үер"), bi("storm", "шуурга")], 0),
      q("q2", bi("Which is a renewable energy?", "Аль нь сэргээгдэх эрчим хүч вэ?"), [g("Kohle"), g("Windkraft"), g("Erdöl"), g("Gas")], 1),
      q("q3", bi("Bis 2050 ___ viele Gletscher geschmolzen sein.", "Bis 2050 ___ viele Gletscher geschmolzen sein."), [g("werden"), g("wird"), g("würde"), g("sind")], 0),
      q("q4", bi("“einsparen” means…", "“einsparen” гэдэг нь…"), [bi("to waste", "үрэх"), bi("to save", "хэмнэх"), bi("to pollute", "бохирдуулах")], 1),
    ]),
  },
);

const gesellschaft = lesson(
  "b2x-gesellschaft-wandel",
  bi("Society and change", "Нийгэм ба өөрчлөлт"),
  bi("Demographic change, volunteering, integration — and talking about trends.", "Хүн ам зүйн өөрчлөлт, сайн дурын ажил, нэгдмэл байдал — хандлагын тухай ярих."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Vocabulary: society", "Үгсийн сан: нийгэм"),
        bi(
          "der demografische Wandel (ageing society: die alternde Gesellschaft), die Geburtenrate, die Lebenserwartung (life expectancy), der Fachkräftemangel (shortage of skilled workers), die Integration, die Zuwanderung, das Ehrenamt (voluntary work), der Zusammenhalt (cohesion), die Chancengleichheit (equal opportunities), die Armut, die Kluft zwischen Arm und Reich, die Verstädterung (urbanisation), das Rentensystem.\n\nGermany has a low birth rate and a growing share of older people; Mongolia has a very young population, but fast migration from the countryside to Ulaanbaatar.",
          "der demografische Wandel (хүн ам зүйн өөрчлөлт: die alternde Gesellschaft – хөгширч буй нийгэм), die Geburtenrate (төрөлт), die Lebenserwartung (дундаж наслалт), der Fachkräftemangel (мэргэжилтний хомсдол), die Integration (нэгдэл), die Zuwanderung (цагаачлал), das Ehrenamt (сайн дурын ажил), der Zusammenhalt (эв нэгдэл), die Chancengleichheit (тэгш боломж), die Armut (ядуурал), die Kluft zwischen Arm und Reich (баян ядууын ялгаа), die Verstädterung (хотжилт), das Rentensystem (тэтгэврийн систем).\n\nГерманд төрөлт бага, ахмад настны хувь нэмэгдсээр байна; Монгол Улсын хүн ам их залуу боловч хөдөөнөөс Улаанбаатар руу шилжих хөдөлгөөн хурдан.",
        ),
      ),
      text(
        bi("Describing trends and guessing causes", "Хандлагыг тайлбарлах, шалтгааныг таамаглах"),
        bi(
          "Trend verbs: zunehmen, abnehmen, steigen, sinken, sich verdoppeln, sich verringern, sich entwickeln.\nTo guess a cause use the modal verbs and Futur II:\nDie Geburtenrate muss gesunken sein, weil sich viele junge Menschen für Karriere entschieden haben.\nDas dürfte an den hohen Mieten liegen.\nIn 20 Jahren wird sich die Zahl der Rentner fast verdoppelt haben.\nDie Wähler werden wohl enttäuscht gewesen sein.",
          "Хандлагын үйл үгс: zunehmen (нэмэгдэх), abnehmen (буурах), steigen (өсөх), sinken (унах), sich verdoppeln (хоёр дахин өсөх), sich verringern (багасах), sich entwickeln (хөгжих).\nШалтгааныг таамаглахдаа модаль үйл үг ба Futur II хэрэглэнэ:\nDie Geburtenrate muss gesunken sein, weil sich viele junge Menschen für Karriere entschieden haben. (Олон залуу хөдөлмөр эрхлэхийг сонгосон тул төрөлт буурсан байх ёстой.)\nDas dürfte an den hohen Mieten liegen. (Энэ нь өндөр түрээсээс болсон байх.)\nIn 20 Jahren wird sich die Zahl der Rentner fast verdoppelt haben. (20 жилийн дараа тэтгэвэрчдийн тоо бараг хоёр дахин өссөн байх болно.)\nDie Wähler werden wohl enttäuscht gewesen sein. (Сонгогчид урам хугарсан байх.)",
        ),
      ),
    ],
    vocabulary: [
      w("der Fachkräftemangel", "дэр фахь-крэфтэ-мангэл", "skilled-worker shortage", "мэргэжилтний хомсдол"),
      w("die Lebenserwartung", "ди лээбэнс-эрвартунг", "life expectancy", "дундаж наслалт"),
      w("das Ehrenamt", "дас ээрэн-амт", "voluntary work", "сайн дурын үүрэг"),
      w("der Zusammenhalt", "дэр цузаммэн-хальт", "cohesion", "эв нэгдэл"),
      w("die Chancengleichheit", "ди шансэн-глайхь-хайт", "equal opportunity", "тэгш боломж"),
      w("die Zuwanderung", "ди цу-вандэрунг", "immigration", "цагаачлал"),
      w("zunehmen", "цу-нээмэн", "to increase", "нэмэгдэх"),
      w("abnehmen", "ап-нээмэн", "to decrease", "буурах"),
    ],
    examples: [
      ex("Die Zahl der älteren Menschen nimmt stark zu.", "ди цаал дэр элтэрэн мэншэн нимт штарк цу", "Ахмад настнуудын тоо эрс нэмэгдэж байна."),
      ex("Viele Menschen engagieren sich ehrenamtlich in Vereinen.", "фииле мэншэн энгажиирэн зих ээрэн-амтлих ин фэрайнэн", "Олон хүн холбоо, нийгэмлэгт сайн дураараа оролцдог."),
      ex("Der Fachkräftemangel dürfte sich in den nächsten Jahren verschärfen.", "дэр фахь-крэфтэ-мангэл дюрфтэ зих ин дэн нэхстэн яарэн фэршэрфэн", "Мэргэжилтний хомсдол ойрын жилүүдэд хүндрэх байх."),
      ex("Die Kluft zwischen Arm und Reich wird sich vergrößert haben.", "ди клюфт цвишэн арм унт райхь вирт зих фэргрёссэрт хаабэн", "Баян ядууын ялгаа томорсон байх болно."),
    ],
    quiz: quiz([
      q("q1", bi("“das Ehrenamt” means…", "“das Ehrenamt” гэдэг нь…"), [bi("voluntary work", "сайн дурын ажил"), bi("tax", "татвар"), bi("pension", "тэтгэвэр")], 0),
      q("q2", bi("Which verb means “to increase”?", "Аль үйл үг “нэмэгдэх” гэсэн утгатай вэ?"), [g("abnehmen"), g("zunehmen"), g("sinken"), g("verringern")], 1),
      q("q3", bi("Das ___ an den hohen Preisen liegen. (probably)", "Das ___ an den hohen Preisen liegen. (магадгүй)"), [g("dürfte"), g("will"), g("soll nicht"), g("durfte")], 0),
      q("q4", bi("der Fachkräftemangel =", "der Fachkräftemangel ="), [bi("a lack of skilled workers", "мэргэжилтний хомсдол"), bi("a new tax", "шинэ татвар"), bi("a holiday", "амралт")], 0),
    ]),
  },
);

const nachhaltigkeitLesen = lesson(
  "b2x-lesetext-nachhaltigkeit",
  bi("Reading: a sustainable city", "Унших: тогтвортой хот"),
  bi("A reading text with assumptions about the future, and a discussion.", "Ирээдүйн тухай таамаглал бүхий уншлага ба хэлэлцүүлэг."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text: Die Stadt von morgen", "Бичвэр: Маргаашийн хот"),
        bi(
          "Freiburg im Breisgau gilt als eine der grünsten Städte Deutschlands. Seit den 1990er Jahren setzt die Stadt auf Solarenergie, Radwege und Straßenbahnen. Im Stadtteil Vauban sind viele Straßen autofrei; die Kinder spielen vor den Häusern. Experten meinen, dass dieses Modell auch für andere Städte funktionieren müsste. Allerdings sollen die Wohnungen dort relativ teuer sein. Wenn die Städte bis 2040 klimaneutral werden wollen, werden sie ihren Verkehr grundlegend verändert haben müssen. Auch Ulaanbaatar könnte vom Beispiel lernen: Mit mehr Fernwärme statt Kohleöfen dürfte die Luft im Winter deutlich besser werden.",
          "Фрайбург им Брайсгау нь Германы хамгийн ногоон хотуудын нэгд тооцогддог. 1990-ээд оноос хойш хот нарны эрчим хүч, дугуйн зам, трамвайд түшиглэж ирсэн. Вобан хороололд олон гудамж машингүй; хүүхдүүд байшингуудын өмнө тоглодог. Мэргэжилтнүүд энэ загвар бусад хотод ч ажиллах ёстой гэж үздэг. Харин тэнд орон сууц харьцангуй үнэтэй гэнэ. Хотууд 2040 он гэхэд уур амьсгалд саармаг болохыг хүсвэл тээврээ үндсээр нь өөрчилсөн байх шаардлагатай болно. Улаанбаатар ч энэ жишээнээс суралцаж болох юм: нүүрсний зуухны оронд төвлөрсөн дулаан ихээр ашиглавал өвөлд агаар мэдэгдэхүйц сайжрах байх.",
        ),
      ),
      text(
        bi("Questions for discussion", "Хэлэлцэх асуултууд"),
        bi(
          "1. Which measures did Freiburg take? (Solar energy, bike paths, trams, car-free streets.)\n2. What is the disadvantage? (Flats are said to be expensive: “sollen”.)\n3. Find the modal verbs of assumption: müsste, könnte, dürfte; and the Futur II: werden ... verändert haben müssen.\n4. Discuss: Welche Maßnahmen wären in deiner Stadt am wichtigsten? Use: Ich nehme an, dass ... / Das dürfte ... / Wahrscheinlich wird ...",
          "1. Фрайбург ямар арга хэмжээ авсан бэ? (Нарны эрчим хүч, дугуйн зам, трамвай, машингүй гудамж.)\n2. Сул тал нь юу вэ? (Орон сууц үнэтэй гэнэ: “sollen”.)\n3. Таамаглалын модаль үйл үгсийг ол: müsste, könnte, dürfte; мөн Futur II: werden ... verändert haben müssen.\n4. Хэлэлц: Welche Maßnahmen wären in deiner Stadt am wichtigsten? (Таны хотод аль арга хэмжээ хамгийн чухал вэ?) Ашиглах хэллэг: Ich nehme an, dass ... / Das dürfte ... / Wahrscheinlich wird ...",
        ),
      ),
    ],
    vocabulary: [
      w("klimaneutral", "климаа-нойтраал", "climate-neutral", "уур амьсгалд саармаг"),
      w("autofrei", "ауто-фрай", "car-free", "машингүй"),
      w("der Verkehr", "дэр фэркээр", "traffic, transport", "тээвэр, замын хөдөлгөөн"),
      w("die Fernwärme", "ди фэрн-вэрмэ", "district heating", "төвлөрсөн дулаан"),
      w("der Radweg", "дэр рaат-вээг", "bike path", "дугуйн зам"),
      w("die Maßnahme", "ди маас-наамэ", "measure", "арга хэмжээ"),
      w("grundlegend", "грунд-лээгэнд", "fundamentally", "үндсээр нь"),
      w("deutlich", "дойтлих", "clearly, noticeably", "мэдэгдэхүйц"),
    ],
    examples: [
      ex("Freiburg setzt seit Jahren auf Solarenergie.", "фрайбург зэтцт зайт яарэн ауф зоолар-энэргии", "Фрайбург олон жилийн турш нарны эрчим хүчинд түшиглэж байна."),
      ex("In Vauban sind viele Straßen autofrei.", "ин ваубан зинт фииле штрaассэн ауто-фрай", "Вобанд олон гудамж машингүй."),
      ex("Das Modell müsste auch anderswo funktionieren.", "дас модэль мюстэ ауф андэрс-воо функционииэрэн", "Энэ загвар өөр газар ч ажиллах ёстой."),
      ex("Ich nehme an, dass die Luft dann besser wird.", "их нээмэ ан дас ди луфт дан бэссэр вирт", "Тэгвэл агаар сайжирна гэж би бодож байна."),
    ],
    quiz: quiz([
      q("q1", bi("Why are some streets in Vauban special?", "Вобан дахь зарим гудамж яагаад онцгой вэ?"), [bi("They are car-free", "Машингүй"), bi("They are very wide", "Маш өргөн"), bi("They have toll gates", "Төлбөртэй")], 0),
      q("q2", bi("“Die Wohnungen sollen teuer sein” means…", "“Die Wohnungen sollen teuer sein” гэдэг нь…"), [bi("It is said that flats are expensive", "Орон сууц үнэтэй гэнэ"), bi("Flats must be expensive", "Орон сууц үнэтэй байх ёстой"), bi("Flats were cheap", "Орон сууц хямд байсан")], 0),
      q("q3", bi("Which text suggests Ulaanbaatar could improve air quality?", "Бичвэр Улаанбаатарт агаарыг сайжруулахад юу санал болгов?"), [bi("District heating instead of coal stoves", "Нүүрсний зуухны оронд төвлөрсөн дулаан"), bi("More cars", "Илүү олон машин"), bi("Fewer trees", "Цөөн мод")], 0),
      q("q4", bi("Which phrase expresses an assumption?", "Аль хэллэг таамаглал илэрхийлэх вэ?"), [g("Das dürfte stimmen."), g("Das ist verboten."), g("Das war gestern."), g("Das gehört mir.")], 0),
    ]),
  },
);

const m7 = mod(
  7,
  "umwelt-und-gesellschaft",
  bi("Environment and society", "Хүрээлэн буй орчин ба нийгэм"),
  bi("Futur II and modal verbs for assumptions, with climate and society topics.", "Futur II ба таамаглалын модаль үйл үгс; уур амьсгал, нийгмийн сэдэв."),
  [futurII, modalVermutung, umweltKlima, gesellschaft, nachhaltigkeitLesen],
);

/* ───────────── Module 8: Culture and history — advanced relative clauses ───────────── */

const relWerWas = lesson(
  "b2x-relativsaetze-wer-was",
  bi("Relative clauses with wer and was", "wer ба was-тай Relativsatz"),
  bi("Wer rastet, der rostet. Alles, was ich weiß, …", "Wer rastet, der rostet. Alles, was ich weiß, …"),
  {
    minutes: 22,
    blocks: [
      text(
        bi("wer: “whoever”", "wer: “…хүн бүр”"),
        bi(
          "Wer introduces a clause about an unspecified person. It is often followed by a demonstrative der/die/das that repeats it in the main clause (der is optional):\nWer rastet, der rostet. (Who rests, rusts.)\nWer nicht fragt, (der) bleibt dumm.\nWer hier arbeiten möchte, muss Deutsch sprechen.\nThe case of wer follows its own clause; the pronoun in the main clause follows the main clause: Wen ich gern habe, dem helfe ich.",
          "wer нь тодорхойгүй хүний тухай өгүүлбэрийг эхлүүлнэ. Гол өгүүлбэрт үүнийг давтсан заагч төлөөний үг der/die/das ихэвчлэн орно (der нь заавал биш):\nWer rastet, der rostet. (Амарсан нь зэвэрнэ.)\nWer nicht fragt, (der) bleibt dumm. (Асуугаагүй нь мунхаг хэвээр үлднэ.)\nWer hier arbeiten möchte, muss Deutsch sprechen. (Энд ажиллахыг хүссэн хүн герман хэлээр ярих ёстой.)\nwer-ийн тийн ялгал өөрийнх нь өгүүлбэрээс, гол өгүүлбэр дэх төлөөний үгийнх гол өгүүлбэрээс шалтгаална: Wen ich gern habe, dem helfe ich. (Намайг хайртай хүндээ би тусалдаг.)",
        ),
      ),
      text(
        bi("was: things, quantities and whole clauses", "was: зүйл, тоо хэмжээ, бүтэн өгүүлбэр"),
        bi(
          "Use was (not das) after: alles, nichts, etwas, vieles, einiges, das (Demonstrativ), and nominalised superlatives:\nAlles, was du sagst, stimmt.\nDas ist das Schönste, was ich je gesehen habe.\nEs gibt nichts, was mich mehr freut.\nWas also refers to a whole previous clause: Er hat die Prüfung bestanden, was uns alle sehr freut.\nFor places and times you can use wo: Die Stadt, wo ich geboren bin, … (more spoken; written: in der).\nAfter was with a preposition use wo(r)-: Alles, worüber wir gesprochen haben, war wichtig.",
          "was (das биш) хэрэглэх тохиолдол: alles, nichts, etwas, vieles, einiges, das (заагч), мөн нэр үг болсон дээд зэрэг:\nAlles, was du sagst, stimmt. (Чиний хэлсэн бүх зүйл үнэн.)\nDas ist das Schönste, was ich je gesehen habe. (Энэ бол миний харж байсан хамгийн сайхан зүйл.)\nEs gibt nichts, was mich mehr freut. (Намайг үүнээс илүү баярлуулах зүйл алга.)\nwas нь өмнөх бүтэн өгүүлбэрийг ч заана: Er hat die Prüfung bestanden, was uns alle sehr freut. (Тэр шалгалтад тэнцсэн нь бид бүгдийг маш их баярлуулж байна.)\nГазар, цагт wo хэрэглэж болно: Die Stadt, wo ich geboren bin, … (ярианд илүү; бичгийн хэлэнд in der).\nУгтвартай үед wo(r)- хэрэглэнэ: Alles, worüber wir gesprochen haben, war wichtig. (Бидний ярьсан бүх зүйл чухал байсан.)",
        ),
      ),
      note(
        bi("After a noun in the plural or after “das Buch” use das/die — was is only for indefinite words, superlatives and whole clauses.", "Нэр үг ба “das Buch” зэрэгт das/die хэрэглэнэ — was нь зөвхөн тодорхойгүй үг, дээд зэрэг, бүтэн өгүүлбэрт."),
      ),
    ],
    vocabulary: [
      w("rasten", "растэн", "to rest", "амрах"),
      w("rosten", "ростэн", "to rust", "зэвэрэх"),
      w("das Sprichwort", "дас шприхь-вортт", "proverb", "зүйр цэцэн үг"),
      w("alles, was", "аллэс васс", "everything that", "бүх юу ч"),
      w("das Beste, was", "дас бэстэ васс", "the best that", "хамгийн сайн нь"),
      w("einiges", "айнигэс", "some things", "зарим зүйл"),
      w("je", "йээ", "ever", "хэзээ нэгэн цагт"),
      w("sich bewerben um", "зих бэвэрбэн ум", "to apply for", "өргөдөл өгөх"),
    ],
    examples: [
      ex("Wer viel liest, (der) lernt viel.", "вээр филь лииест дэр лэрнт филь", "Их уншсан хүн их сурдаг."),
      ex("Alles, was er sagt, klingt logisch.", "аллэс васс эр загт клингт лоогиш", "Түүний хэлсэн бүхэн логиктой сонсогддог."),
      ex("Sie hat den Job bekommen, was mich sehr überrascht.", "зи хат дэн джоб бэкоммэн васс мих зээр юберрашт", "Тэр ажлыг авсан нь намайг их гайхшруулж байна."),
      ex("Das ist das Interessanteste, was ich je gelesen habe.", "дас ист дас интэрэсантэстэ васс их йээ гэлээзэн хаабэ", "Энэ бол миний уншиж байсан хамгийн сонирхолтой зүйл."),
    ],
    quiz: quiz([
      q("q1", bi("Alles, ___ ich weiß, steht hier.", "Alles, ___ ich weiß, steht hier."), [g("das"), g("was"), g("wer"), g("wo")], 1),
      q("q2", bi("___ nicht fragt, bleibt dumm.", "___ nicht fragt, bleibt dumm."), [g("Wer"), g("Was"), g("Wen"), g("Wem")], 0),
      q("q3", bi("Er kam zu spät, ___ den Chef ärgerte.", "Er kam zu spät, ___ den Chef ärgerte."), [g("der"), g("das"), g("was"), g("dem")], 2),
      q("q4", bi("Das ist das Beste, ___ ich kenne.", "Das ist das Beste, ___ ich kenne."), [g("das"), g("was"), g("dem"), g("wer")], 1),
    ]),
  },
);

const relPraepGenitiv = lesson(
  "b2x-relativsaetze-praeposition-genitiv",
  bi("Prepositions and genitive in relative clauses", "Угтвар ба Genitiv-тэй Relativsatz"),
  bi("der Film, über den …; der Mann, dessen …; die Frau, deren …", "der Film, über den …; der Mann, dessen …; die Frau, deren …"),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Preposition + relative pronoun", "Угтвар + Relativpronomen"),
        bi(
          "The preposition stands before the relative pronoun, and the pronoun takes the case the preposition requires:\nDer Film, über den alle sprechen, läuft im Kino. (über + Akk.)\nDie Stadt, in der ich wohne, ist klein. (in + Dat.)\nDie Freunde, mit denen ich reise, kommen aus Wien. (mit + Dat., plural: denen)\nDas Thema, für das sie sich interessiert, ist Geschichte.\nWith nouns the preposition of the verb moves too: Er wartet auf den Bus. → Der Bus, auf den er wartet, kommt nicht.\nAfter alles/nichts/was use wo(r)-: Das ist nichts, worüber man lacht.",
          "Угтвар нь Relativpronomen-ий өмнө орж, төлөөний үг угтварын шаардсан тийн ялгалыг авна:\nDer Film, über den alle sprechen, läuft im Kino. (über + Akk.) (Хүн бүхний ярьж буй кино театрт гарч байна.)\nDie Stadt, in der ich wohne, ist klein. (in + Dat.) (Миний амьдардаг хот жижиг.)\nDie Freunde, mit denen ich reise, kommen aus Wien. (mit + Dat., олон тоо: denen) (Миний хамт аялдаг найзууд Венээс.)\nDas Thema, für das sie sich interessiert, ist Geschichte. (Түүний сонирхдог сэдэв бол түүх.)\nҮйл үгийн угтвар нэр үгтэй хамт шилжинэ: Er wartet auf den Bus. → Der Bus, auf den er wartet, kommt nicht. (Тэр хүлээж буй автобус ирэхгүй байна.)\nalles/nichts/was-ийн дараа wo(r)- хэрэглэнэ: Das ist nichts, worüber man lacht. (Энэ бол инээх зүйл биш.)",
        ),
      ),
      text(
        bi("The genitive: dessen and deren", "Genitiv: dessen ба deren"),
        bi(
          "dessen (masculine/neuter) and deren (feminine/plural) mean “whose” and are followed by a noun without an article:\nDer Autor, dessen Buch ich lese, lebt in Köln.\nDie Frau, deren Sohn Arzt ist, wohnt nebenan.\nDie Kinder, deren Eltern arbeiten, gehen in die Kita.\nDas Land, dessen Geschichte ich studiere, heißt Mongolei.\nWith a preposition: Der Mann, mit dessen Hilfe wir das geschafft haben, ist mein Onkel. Das ist die Firma, für deren Produkte ich werbe.\nNever put an article after dessen/deren; the noun takes the case of its role in the clause.",
          "dessen (эр/дунд хүйс) ба deren (эм хүйс/олон тоо) нь “хэний” гэсэн утгатай бөгөөд ард нь тодотгогчгүй нэр үг ирнэ:\nDer Autor, dessen Buch ich lese, lebt in Köln. (Миний уншиж буй номын зохиолч Кёльнд амьдардаг.)\nDie Frau, deren Sohn Arzt ist, wohnt nebenan. (Хүү нь эмч болсон эмэгтэй хажууд амьдардаг.)\nDie Kinder, deren Eltern arbeiten, gehen in die Kita. (Эцэг эх нь ажилладаг хүүхдүүд цэцэрлэгт явдаг.)\nDas Land, dessen Geschichte ich studiere, heißt Mongolei. (Миний түүхийг нь судалж буй улс Монгол гэдэг.)\nУгтвартай: Der Mann, mit dessen Hilfe wir das geschafft haben, ist mein Onkel. (Түүний тусламжтайгаар бид үүнийг хийж дууссан эр бол миний авга.) Das ist die Firma, für deren Produkte ich werbe. (Миний бүтээгдэхүүнийг нь сурталчилдаг компани энэ.)\ndessen/deren-ий ард хэзээ ч тодотгогч (der/die/das) тавихгүй; нэр үг өгүүлбэр доторх үүргийнхээ тийн ялгалыг авна.",
        ),
      ),
    ],
    vocabulary: [
      w("dessen", "дэссэн", "whose (m./n.)", "хэний (эр/дунд)"),
      w("deren", "дээрэн", "whose (f./pl.)", "хэний (эм/олон)"),
      w("der Autor", "дэр аутор", "author", "зохиолч"),
      w("das Thema", "дас тээма", "topic", "сэдэв"),
      w("die Hilfe", "ди хильфэ", "help", "тусламж"),
      w("werben für", "вэрбэн фюр", "to advertise", "сурталчлах"),
      w("nebenan", "нээбэн-ан", "next door", "хажууд"),
      w("die Kita", "ди кита", "day-care centre", "цэцэрлэг (багаар)"),
    ],
    examples: [
      ex("Das Buch, über das wir sprechen, ist sehr berühmt.", "дас бух юбэр дас вир шпрэхэн ист зээр бэрюмт", "Бидний ярьж буй ном маш алдартай."),
      ex("Die Kollegin, mit der ich arbeite, kommt aus Japan.", "ди коллээгин мит дэр их арбайтэ комт аус яапан", "Миний хамт ажилладаг хамтрагч Японоос ирсэн."),
      ex("Der Maler, dessen Bilder hier hängen, lebte im 19. Jahrhundert.", "дэр маалэр дэссэн бильдэр хиир хэнгэн лээбтэ им нойнцээнтэн яархундэрт", "Зургууд нь энд өлгөөтэй байгаа зураач 19-р зуунд амьдарч байсан."),
      ex("Das Dorf, dessen Einwohner Pferde züchten, liegt in der Steppe.", "дас дорф дэссэн айнвоонэр пфээрдэ цюхьтэн лиигт ин дэр штэппэ", "Оршин суугчид нь морь малладаг тосгон тал нутагт байдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Der Mann, ___ Auto dort steht, ist Arzt.", "Der Mann, ___ Auto dort steht, ist Arzt."), [g("dessen"), g("deren"), g("dem"), g("den")], 0),
      q("q2", bi("Die Frau, ___ Kinder spielen, ist meine Nachbarin.", "Die Frau, ___ Kinder spielen, ist meine Nachbarin."), [g("dessen"), g("die"), g("deren"), g("der")], 2),
      q("q3", bi("Der Film, ___ wir gesprochen haben, war toll.", "Der Film, ___ wir gesprochen haben, war toll."), [g("über den"), g("über dem"), g("worüber"), g("dessen")], 0),
      q("q4", bi("Das ist nichts, ___ man sich Sorgen machen muss.", "Das ist nichts, ___ man sich Sorgen machen muss."), [g("über das"), g("worüber"), g("deren"), g("was")], 1),
    ]),
  },
);

const nomenVerb = lesson(
  "b2x-nomen-verb-verbindungen",
  bi("Fixed noun-verb phrases", "Тогтвортой нэр үг + үйл үгийн хослол"),
  bi("in Frage kommen, zur Verfügung stehen, Stellung nehmen zu …", "in Frage kommen, zur Verfügung stehen, Stellung nehmen zu …"),
  {
    minutes: 22,
    blocks: [
      text(
        bi("What they are", "Эдгээр нь юу вэ"),
        bi(
          "Feste Nomen-Verb-Verbindungen (Funktionsverbgefüge) combine a noun, often with a preposition, and a verb that has lost most of its own meaning. The noun carries the meaning; the combination sounds formal and is typical for B2 texts. They cannot be translated word for word — learn each as a chunk, with its preposition.\n\nin Frage kommen (to be an option): Dieser Bewerber kommt nicht in Frage.\nzur Verfügung stehen / stellen (to be / make available): Das Auto steht uns zur Verfügung.\nin Betracht ziehen (to consider): Wir ziehen alle Möglichkeiten in Betracht.\nzur Sprache bringen (to bring up): Er brachte das Problem zur Sprache.\nin Kraft treten (to come into force): Das Gesetz tritt morgen in Kraft.",
          "Feste Nomen-Verb-Verbindungen (Funktionsverbgefüge) нь нэр үг (ихэвчлэн угтвартай) болон өөрийн утгынхаа ихэнхийг алдсан үйл үгийн хослол юм. Утгыг нэр үг барина; хослол нь албан ёсны сонсогдох бөгөөд B2 бичвэрт түгээмэл. Үгчилж орчуулах боломжгүй — угтвартай нь хамт цогцоор нь цээжил.\n\nin Frage kommen (боломжтой байх, тохирох): Dieser Bewerber kommt nicht in Frage. (Энэ өргөдөл гаргагч тохирохгүй.)\nzur Verfügung stehen / stellen (бэлэн байх / бэлэн болгох): Das Auto steht uns zur Verfügung. (Машин бидэнд бэлэн байгаа.)\nin Betracht ziehen (авч үзэх): Wir ziehen alle Möglichkeiten in Betracht. (Бид бүх боломжийг авч үзэж байна.)\nzur Sprache bringen (ярианд оруулах): Er brachte das Problem zur Sprache. (Тэр асуудлыг хөндсөн.)\nin Kraft treten (хүчин төгөлдөр болох): Das Gesetz tritt morgen in Kraft. (Хууль маргааш хүчин төгөлдөр болно.)",
        ),
      ),
      text(
        bi("More useful phrases", "Бусад хэрэгтэй хэллэгүүд"),
        bi(
          "Stellung nehmen zu + Dat. (to comment on), Kritik üben an + Dat. (to criticise), Rücksicht nehmen auf + Akk. (to be considerate), in Anspruch nehmen (to make use of), Gebrauch machen von (to use), zum Ausdruck bringen (to express), eine Entscheidung treffen (to make a decision), zur Diskussion stehen (to be up for discussion), unter Beweis stellen (to prove), in Erfüllung gehen (to come true), ums Leben kommen (to die in an accident), Einfluss nehmen auf + Akk. (to influence).\n\nPassive meaning: zur Verfügung gestellt werden, in Betracht gezogen werden. Often you can replace them with a simple verb: in Betracht ziehen = berücksichtigen; Stellung nehmen = sich äußern.",
          "Stellung nehmen zu + Dat. (байр сууриа илэрхийлэх), Kritik üben an + Dat. (шүүмжлэх), Rücksicht nehmen auf + Akk. (бусдыг тооцох), in Anspruch nehmen (ашиглах, эдлэх), Gebrauch machen von (хэрэглэх), zum Ausdruck bringen (илэрхийлэх), eine Entscheidung treffen (шийдвэр гаргах), zur Diskussion stehen (хэлэлцэх асуудал байх), unter Beweis stellen (нотлох), in Erfüllung gehen (биелэх), ums Leben kommen (осолд амиа алдах), Einfluss nehmen auf + Akk. (нөлөөлөх).\n\nPassiv хэлбэр: zur Verfügung gestellt werden, in Betracht gezogen werden. Ихэнхдээ энгийн үйл үгээр сольж болно: in Betracht ziehen = berücksichtigen; Stellung nehmen = sich äußern.",
        ),
      ),
      note(
        bi("Learn the noun’s article form together: zur (zu der) Verfügung, in Frage, unter Beweis, am Werk — they do not change.", "Нэр үгийг угтвар, тодотгогчтойгоор нь хамт цээжил: zur Verfügung, in Frage, unter Beweis — энэ нь өөрчлөгддөггүй."),
      ),
    ],
    vocabulary: [
      w("in Frage kommen", "ин фрaагэ коммэн", "to be an option", "тохирох, боломжтой байх"),
      w("zur Verfügung stehen", "цур фэрфюгунг штэээн", "to be available", "бэлэн байх"),
      w("in Betracht ziehen", "ин бэтрахт цииэн", "to consider", "авч үзэх"),
      w("zur Sprache bringen", "цур шпраахэ брингэн", "to bring up", "хөндөх"),
      w("in Kraft treten", "ин крафт трээтэн", "to come into force", "хүчин төгөлдөр болох"),
      w("Stellung nehmen zu", "штэллунг нээмэн цу", "to comment on", "байр суурь илэрхийлэх"),
      w("Kritik üben an", "критиик юбэн ан", "to criticise", "шүүмжлэх"),
      w("Rücksicht nehmen auf", "рюкзихт нээмэн ауф", "to show consideration", "бусдыг тооцох"),
    ],
    examples: [
      ex("Die Wohnung kommt für uns nicht in Frage.", "ди воонунг комт фюр унс нихт ин фрааге", "Тэр орон сууц бидэнд тохирохгүй."),
      ex("Der Stadt stehen nur wenige Mittel zur Verfügung.", "дэр штадт штэээн нур вээнигэ миттэль цур фэрфюгунг", "Хотод цөөхөн хөрөнгө байгаа."),
      ex("Das neue Gesetz tritt im Januar in Kraft.", "дас нойэ гэзэтц трит им януар ин крафт", "Шинэ хууль нэгдүгээр сард хүчин төгөлдөр болно."),
      ex("Die Opposition übte scharfe Kritik an dem Plan.", "ди опозицьоон юбтэ шарфэ критиик ан дэм плаан", "Сөрөг хүчин төлөвлөгөөг хатуу шүүмжилсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Das Auto steht uns ___ Verfügung.", "Das Auto steht uns ___ Verfügung."), [g("zur"), g("in"), g("an der"), g("bei")], 0),
      q("q2", bi("Das Gesetz tritt morgen ___.", "Das Gesetz tritt morgen ___."), [g("in Frage"), g("in Kraft"), g("zur Sprache"), g("in Betracht")], 1),
      q("q3", bi("“Stellung nehmen” means…", "“Stellung nehmen” гэдэг нь…"), [bi("to comment / take a position", "байр суурь илэрхийлэх"), bi("to stand up", "босох"), bi("to move house", "нүүх")], 0),
      q("q4", bi("Which is a synonym of “in Betracht ziehen”?", "“in Betracht ziehen”-ий ойролцоо утгатай үг:"), [g("berücksichtigen"), g("vergessen"), g("verbieten"), g("abschaffen")], 0),
    ]),
  },
);

const geschichteKultur = lesson(
  "b2x-deutsche-geschichte-kultur",
  bi("German history and culture, compared with Mongolia", "Германы түүх, соёл ба Монголтой харьцуулах нь"),
  bi("Berlin Wall, Bauhaus, Goethe — and Naadam, 1990, the steppe.", "Берлиний хана, Баухаус, Гёте — мөн Наадам, 1990 он, тал нутаг."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Key dates in German history", "Германы түүхийн гол он дарааллууд"),
        bi(
          "1871: Gründung des Deutschen Reiches. 1919: Weimarer Republik und das Bauhaus. 1933–1945: Nationalsozialismus und Zweiter Weltkrieg. 1949: Gründung von BRD und DDR. 1961: Bau der Berliner Mauer. 9. November 1989: Fall der Mauer. 3. Oktober 1990: Wiedervereinigung (Tag der Deutschen Einheit).\n\nCulture: Goethe und Schiller (Weimarer Klassik), Beethoven, Bach, die Brüder Grimm, Gutenberg und der Buchdruck (um 1450), die Reformation durch Martin Luther (1517), Brotkultur, Volksfeste, Karneval, Weihnachtsmärkte.\n\nGrammar goal: Describe history with the Präteritum and relative clauses: Die Mauer, die 1961 gebaut wurde, trennte Berlin. Das ist ein Ereignis, über das man noch heute spricht.",
          "1871: Германы эзэнт гүрний үүсэл. 1919: Веймарын Бүгд Найрамдах Улс ба Баухаус. 1933–1945: Үндэсний социализм ба Дэлхийн II дайн. 1949: ХБНГУ ба ГДР байгуулагдав. 1961: Берлиний хана баригдав. 1989 оны 11-р сарын 9: Хана нурсан. 1990 оны 10-р сарын 3: Дахин нэгдэл (Германы нэгдлийн өдөр).\n\nСоёл: Гёте ба Шиллер (Веймарын сонгодог үе), Бетховен, Бах, ах дүү Гриммүүд, Гутенберг ба хэвлэх үйлдвэр (1450 орчим), Мартин Лютерийн Шинэчлэл (1517), талхны соёл, ардын баяр, карнавал, зул сарын зах.\n\nДүрмийн зорилго: Түүхийг Präteritum ба Relativsatz-аар тайлбарла: Die Mauer, die 1961 gebaut wurde, trennte Berlin. (1961 онд баригдсан хана Берлинийг хуваасан.) Das ist ein Ereignis, über das man noch heute spricht. (Энэ бол өнөөг хүртэл ярьдаг үйл явдал.)",
        ),
      ),
      text(
        bi("Comparing with Mongolia", "Монголтой харьцуулах"),
        bi(
          "Mongolia: 1206 Dschingis Khan founds the Mongol Empire; 1911 declaration of independence from the Qing; 1921 revolution and 1924 People’s Republic; 1990 peaceful democratic revolution; 1992 new constitution. Culture: Naadam (wrestling, archery, horse racing), die Pferdekopfgeige (morin khuur), Nomadenleben, die Jurte (ger), der Kehlkopfgesang (khöömii).\n\nUseful comparisons: Wie in Deutschland gab es auch in der Mongolei ein sozialistisches System, das 1990 endete. Anders als in Deutschland leben in der Mongolei nur wenige Menschen auf großem Raum. Das Land, dessen Kultur vom Nomadentum geprägt ist, … Die Deutschen feiern das Oktoberfest, die Mongolen das Naadam-Fest.",
          "Монгол: 1206 онд Чингис хаан Монгол Улсыг үндэслэв; 1911 онд Чин улсаас тусгаар тогтнолоо зарласан; 1921 оны хувьсгал ба 1924 оны БНМАУ; 1990 оны тайван ардчилсан хувьсгал; 1992 оны шинэ Үндсэн хууль. Соёл: Наадам (бөх, сур харваа, морь уралдаан), морин хуур, нүүдлийн ахуй, гэр, хөөмий.\n\nХэрэгтэй харьцуулалт: Wie in Deutschland gab es auch in der Mongolei ein sozialistisches System, das 1990 endete. (Германы адил Монголд ч социалист тогтолцоо байж, 1990 онд дууссан.) Anders als in Deutschland leben in der Mongolei nur wenige Menschen auf großem Raum. (Германаас ялгаатай нь Монголд цөөхөн хүн өргөн уудам нутагт амьдардаг.) Das Land, dessen Kultur vom Nomadentum geprägt ist, … (Соёл нь нүүдэлчин ахуйгаар төлөвшсөн улс …) Die Deutschen feiern das Oktoberfest, die Mongolen das Naadam-Fest. (Германчууд Октоберфест, монголчууд Наадам тэмдэглэдэг.)",
        ),
      ),
    ],
    vocabulary: [
      w("die Wiedervereinigung", "ди видэр-фэрайнигунг", "reunification", "дахин нэгдэл"),
      w("die Mauer", "ди маур", "wall", "хана"),
      w("die Unabhängigkeit", "ди унап-хэнгихь-кайт", "independence", "тусгаар тогтнол"),
      w("der Buchdruck", "дэр бухь-друк", "printing", "хэвлэх үйлдвэр"),
      w("das Nomadentum", "дас номаадэн-тум", "nomadism", "нүүдэлчин ахуй"),
      w("die Verfassung", "ди фэрфассунг", "constitution", "Үндсэн хууль"),
      w("prägen", "прээгэн", "to shape", "төлөвшүүлэх"),
      w("das Ereignis", "дас эр-айгнис", "event", "үйл явдал"),
      w("die Jurte", "ди юртэ", "yurt (ger)", "гэр"),
    ],
    examples: [
      ex("Am 9. November 1989 fiel die Berliner Mauer.", "ам нойнтэн ноовэмбэр нойнцээн хундэрт ноин унт ноин-цих фиил ди бэрлиинэр маур", "1989 оны 11-р сарын 9-нд Берлиний хана нурсан."),
      ex("Die Mongolei, die 1911 unabhängig wurde, hat eine reiche Geschichte.", "ди монголай ди нойнцээн хундэрт эльф унап-хэнгихь вурдэ хат айнэ райхьэ гэшихьтэ", "1911 онд тусгаар тогтносон Монгол Улс баялаг түүхтэй."),
      ex("Gutenberg, dessen Erfindung die Welt veränderte, lebte in Mainz.", "гуутэнбэрг дэссэн эрфиндунг ди вэльт фэрэндэртэ лээбтэ ин майнц", "Шинэ бүтээл нь дэлхийг өөрчилсөн Гутенберг Майнцад амьдарч байсан."),
      ex("Beim Naadam sehen die Besucher Ringkampf, Bogenschießen und Pferderennen.", "баим наадам зэээн ди бэзуухэр ринг-кампф боогэн-шиизэн унт пфээрдэ-рэннэн", "Наадамд зочид бөх, сур харваа, морь уралдааныг үздэг."),
    ],
    quiz: quiz([
      q("q1", bi("When did the Berlin Wall fall?", "Берлиний хана хэзээ нурсан бэ?"), [g("1961"), g("1989"), g("1949"), g("1990")], 1),
      q("q2", bi("Mongolia’s peaceful democratic revolution:", "Монголын тайван ардчилсан хувьсгал:"), [g("1911"), g("1921"), g("1990"), g("1206")], 2),
      q("q3", bi("Das Land, ___ Kultur vom Nomadentum geprägt ist, …", "Das Land, ___ Kultur vom Nomadentum geprägt ist, …"), [g("dessen"), g("deren"), g("das"), g("dem")], 0),
      q("q4", bi("die Wiedervereinigung means…", "die Wiedervereinigung гэдэг нь…"), [bi("reunification", "дахин нэгдэл"), bi("revolution", "хувьсгал"), bi("reform", "шинэчлэл")], 0),
    ]),
  },
);

const dialogKultur = lesson(
  "b2x-dialog-kulturvergleich",
  bi("Dialogue: a cultural comparison", "Харилцан яриа: соёлын харьцуулалт"),
  bi("Two friends compare traditions in Germany and Mongolia.", "Хоёр найз Герман, Монголын уламжлалыг харьцуулна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue: Auf dem Weihnachtsmarkt", "Яриа: Зул сарын захад"),
        bi(
          "Anna: Was ich an Deutschland besonders mag, sind die Weihnachtsmärkte. Hast du schon einen besucht?\nBat: Ja, gestern. Alles, was ich dort probiert habe, war lecker – vor allem der Glühwein, der übrigens nach Zimt riecht.\nAnna: In der Mongolei gibt es doch auch große Feste, oder?\nBat: Natürlich! Das Naadam-Fest, bei dem es Ringkampf, Pferderennen und Bogenschießen gibt, ist das wichtigste. Es findet im Juli statt.\nAnna: Interessant. Und Tsagaan Sar? Das ist ja euer Neujahr.\nBat: Genau. Familien, die weit voneinander entfernt wohnen, besuchen sich dann. Man isst Buuz und trägt den Deel, der oft sehr schön bestickt ist.\nAnna: Das klingt wunderbar. Ich würde gern einmal dabei sein.\nBat: Dann musst du uns besuchen! Was dir gefällt, kannst du dort auch kaufen.",
          "Анна: Германы тухайд надад хамгийн их таалагддаг зүйл бол зул сарын зах. Чи аль хэдийн нэг нь дээр очсон уу?\nБат: Тийм, өчигдөр. Тэнд амссан бүх зүйл амттай байсан – ялангуяа шарсан дарс, дашрамд хэлэхэд шанцайны үнэртэй.\nАнна: Монголд ч гэсэн том баяр наадам байдаг биз дээ?\nБат: Мэдээж! Бөх, морь уралдаан, сур харвааны наадам хамгийн чухал нь. Долдугаар сард болдог.\nАнна: Сонирхолтой. Цагаан сар бол? Энэ чинь таны шинэ жил шүү дээ.\nБат: Зөв. Хол амьдардаг гэр бүлүүд бие биедээ очиж золгодог. Бууз идэж, ихэвчлэн сайхан хатгамалтай дээл өмсдөг.\nАнна: Гайхалтай сонсогдож байна. Нэг удаа очиж үзмээр байна.\nБат: Тэгвэл чи биднийд зочлох хэрэгтэй! Чамд таалагдсаныг тэндээс худалдаж авч ч болно.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "Relative clauses in the dialogue: Alles, was ich probiert habe (was after alles); der Glühwein, der nach Zimt riecht; das Naadam-Fest, bei dem es Ringkampf gibt (preposition + dem); Familien, die weit voneinander entfernt wohnen; der Deel, der oft sehr schön bestickt ist; Was dir gefällt (was-clause as subject/object).\nPractise: Tell your own dialogue about a festival in your country using at least three different relative clauses.",
          "Харилцан ярианы Relativsatz-ууд: Alles, was ich probiert habe (alles-ийн дараа was); der Glühwein, der nach Zimt riecht; das Naadam-Fest, bei dem es Ringkampf gibt (угтвар + dem); Familien, die weit voneinander entfernt wohnen; der Deel, der oft sehr schön bestickt ist; Was dir gefällt (was-өгүүлбэр объект болж).\nДасгал: Өөрийн орны нэг баяраа тайлбарласан яриаг дор хаяж гурван өөр Relativsatz ашиглан зохио.",
        ),
      ),
    ],
    vocabulary: [
      w("der Weihnachtsmarkt", "дэр вайнахтс-маркт", "Christmas market", "зул сарын зах"),
      w("der Glühwein", "дэр глюй-вайн", "mulled wine", "шарсан дарс"),
      w("das Neujahr", "дас ной-яар", "New Year", "шинэ жил"),
      w("besticken", "бэштикэн", "to embroider", "хатгах"),
      w("das Fest", "дас фэст", "festival", "баяр"),
      w("der Ringkampf", "дэр ринг-кампф", "wrestling", "бөх"),
      w("das Bogenschießen", "дас боогэн-шиисэн", "archery", "сур харваа"),
      w("stattfinden", "штатт-финдэн", "to take place", "болох, зохион байгуулагдах"),
    ],
    examples: [
      ex("Was ich besonders mag, sind die Märkte.", "васс их бэзондэрс маак зинт ди мэркте", "Надад хамгийн их таалагддаг зүйл бол зах."),
      ex("Das Fest, bei dem es Ringkampf gibt, ist das Naadam.", "дас фэст бай дээм эс ринг-кампф гипт ист дас наадам", "Бөх барилддаг баяр бол Наадам."),
      ex("Familien, die weit entfernt wohnen, besuchen sich.", "фамилиэн ди вайт энтфэрнт воонэн бэзуухэн зих", "Хол амьдардаг гэр бүлүүд бие биедээ очдог."),
      ex("Alles, was dir gefällt, kannst du kaufen.", "аллэс васс диир гэфэльт канст ду кауфэн", "Чамд таалагдсан бүхнийг авч болно."),
    ],
    quiz: quiz([
      q("q1", bi("When does the Naadam take place in the dialogue?", "Яриан дахь Наадам хэзээ болдог вэ?"), [bi("In July", "Долдугаар сард"), bi("In December", "Арванхоёрдугаар сард"), bi("In March", "Гуравдугаар сард")], 0),
      q("q2", bi("Der Glühwein, ___ nach Zimt riecht.", "Der Glühwein, ___ nach Zimt riecht."), [g("das"), g("den"), g("der"), g("dem")], 2),
      q("q3", bi("Das Fest, ___ dem es Ringkampf gibt …", "Das Fest, ___ dem es Ringkampf gibt …"), [g("bei"), g("auf"), g("für"), g("über")], 0),
      q("q4", bi("What is Tsagaan Sar according to Bat?", "Батын хэлснээр Цагаан сар гэж юу вэ?"), [bi("The Mongolian New Year", "Монголын шинэ жил"), bi("A wrestling match", "Бөхийн барилдаан"), bi("A harvest festival", "Ургац хураах баяр")], 0),
    ]),
  },
);

const m8 = mod(
  8,
  "kultur-und-geschichte",
  bi("Culture and history", "Соёл ба түүх"),
  bi("German history and culture compared with Mongolia; advanced relative clauses and noun-verb phrases.", "Германы түүх, соёлыг Монголтой харьцуулах; Relativsatz ба нэр үг + үйл үгийн хослол."),
  [relWerWas, relPraepGenitiv, nomenVerb, geschichteKultur, dialogKultur],
);

/* ───────────── Module 9: Discussion and argumentation ───────────── */

const zweiteiligeKonn = lesson(
  "b2x-zweiteilige-konnektoren",
  bi("Two-part connectors", "Хоёр хэсэгт холбоос үгс"),
  bi("einerseits … andererseits, zwar … aber, nicht nur … sondern auch.", "einerseits … andererseits, zwar … aber, nicht nur … sondern auch."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Contrast and addition", "Эсрэгцэл ба нэмэлт"),
        bi(
          "einerseits … andererseits (on the one hand … on the other hand): Einerseits ist Homeoffice bequem, andererseits fehlt der Kontakt zu den Kollegen. Both parts stand in position 1, the verb in position 2.\nzwar … aber (admittedly … but): Das Auto ist zwar teuer, aber es ist zuverlässig. Zwar ist es teuer, aber es lohnt sich. Aber is position 0 (no inversion).\nnicht nur … sondern auch (not only … but also): Sie spricht nicht nur Deutsch, sondern auch Chinesisch. Emphasis variant: Nicht nur spricht sie Deutsch, sondern sie ... (rare).\nsowohl … als auch (both … and): Sowohl der Chef als auch die Mitarbeiter waren dafür. (plural verb)\nweder … noch (neither … nor): Er hat weder Zeit noch Lust.\nentweder … oder (either … or): Entweder wir fahren heute, oder wir bleiben. Then the verb is in position 2 only in the entweder-version.",
          "einerseits … andererseits (нэг талаас … нөгөө талаас): Einerseits ist Homeoffice bequem, andererseits fehlt der Kontakt zu den Kollegen. (Нэг талаас гэрээс ажиллах тухтай, нөгөө талаас хамт олонтойгоо холбоо дутна.) Хоёр хэсэг хоёулаа 1-р байранд, үйл үг 2-р байранд.\nzwar … aber (үнэн, … харин): Das Auto ist zwar teuer, aber es ist zuverlässig. (Машин үнэтэй боловч найдвартай.) Zwar ist es teuer, aber es lohnt sich. (Үнэтэй ч гэсэн үнэ цэнэтэй.) aber нь 0-р байранд (урвуу дараалал үгүй).\nnicht nur … sondern auch (зөвхөн … биш, мөн): Sie spricht nicht nur Deutsch, sondern auch Chinesisch. (Тэр герман хэлээр ч бас хятад хэлээр ярьдаг.)\nsowohl … als auch (…ч …ч): Sowohl der Chef als auch die Mitarbeiter waren dafür. (Дарга ч ажилтнууд ч тэр саналыг дэмжсэн.) (олон тооны үйл үг)\nweder … noch (…ч …ч биш): Er hat weder Zeit noch Lust. (Түүнд цаг ч, дурлах ч алга.)\nentweder … oder (эсвэл … эсвэл): Entweder wir fahren heute, oder wir bleiben. (Бид өнөөдөр явах юм уу үлдэнэ.)",
        ),
      ),
      text(
        bi("Style tips", "Хэв маягийн зөвлөмж"),
        bi(
          "Use these connectors to show structure in speaking and writing. Check the verb agreement: nicht nur … sondern auch uses the verb of the closest subject only if both subjects are in one clause: Nicht nur der Lehrer, sondern auch die Schüler waren müde. Add commas: always before sondern, aber, als auch (after the first part when it forms a clause). With zwar … aber the comma stands before aber.\nAlso: teils … teils (partly … partly), je nach + Dat. (depending on).",
          "Эдгээр холбоос үгсийг ярих, бичихдээ бүтцийг харуулахад ашигла. Үйл үгийн тохироог шалга: nicht nur … sondern auch үйл үг хоёр дэд хэсэгт нэг өгүүлбэрт байвал хамгийн ойрын эзэнтэй нийцнэ: Nicht nur der Lehrer, sondern auch die Schüler waren müde. (Багш ч, сурагчид ч ядарсан байлаа.) Таслал: sondern, aber, als auch-ийн өмнө үргэлж. zwar … aber-д таслал aber-ын өмнө.\nМөн: teils … teils (нэг хэсэг … нөгөө хэсэг), je nach + Dat. (…-аас хамаарч).",
        ),
      ),
    ],
    vocabulary: [
      w("einerseits … andererseits", "айнэр-зайтс андэрэр-зайтс", "on the one hand … on the other", "нэг талаас … нөгөө талаас"),
      w("zwar … aber", "цвар аабэр", "admittedly … but", "үнэн … харин"),
      w("nicht nur … sondern auch", "нихт нуур зондэрн аух", "not only … but also", "зөвхөн … биш, мөн"),
      w("sowohl … als auch", "зовоол альс аух", "both … and", "…ч …ч"),
      w("weder … noch", "вээдэр нох", "neither … nor", "…ч …ч биш"),
      w("entweder … oder", "энтвээдэр оодэр", "either … or", "эсвэл"),
      w("der Vorteil", "дэр фоор-тайль", "advantage", "давуу тал"),
      w("der Nachteil", "дэр нахь-тайль", "disadvantage", "сул тал"),
    ],
    examples: [
      ex("Einerseits ist die Stadt laut, andererseits bietet sie viele Möglichkeiten.", "айнэр-зайтс ист ди штадт лаут андэрэр-зайтс биитэт зи фиилэ мёоглихькайтэн", "Нэг талаас хот шуугиантай, нөгөө талаас олон боломж олгодог."),
      ex("Das Handy ist zwar praktisch, aber es lenkt ab.", "дас хэнди ист цвар практиш аабэр эс ленкт ап", "Гар утас хэрэгтэй боловч анхаарлыг сарниулдаг."),
      ex("Er ist nicht nur freundlich, sondern auch sehr hilfsbereit.", "эр ист нихт нуур фройнтлих зондэрн аух зээр хильфс-бэрайт", "Тэр зөвхөн найрсаг биш, бас маш тусч."),
      ex("Weder das Wetter noch das Essen hat mir gefallen.", "вээдэр дас вэттэр нох дас эссэн хат миир гэфаллэн", "Цаг агаар ч, хоол ч надад таалагдсангүй."),
    ],
    quiz: quiz([
      q("q1", bi("Das Auto ist ___ teuer, aber zuverlässig.", "Das Auto ist ___ teuer, aber zuverlässig."), [g("zwar"), g("weder"), g("sowohl"), g("entweder")], 0),
      q("q2", bi("Er spricht nicht nur Englisch, ___ auch Russisch.", "Er spricht nicht nur Englisch, ___ auch Russisch."), [g("aber"), g("sondern"), g("noch"), g("oder")], 1),
      q("q3", bi("Er hat ___ Zeit ___ Geld.", "Er hat ___ Zeit ___ Geld."), [g("sowohl … als auch"), g("weder … noch"), g("zwar … aber"), g("entweder … noch")], 1),
      q("q4", bi("Einerseits ist das teuer, ___ ist es sehr schön.", "Einerseits ist das teuer, ___ ist es sehr schön."), [g("deshalb"), g("andererseits"), g("sondern"), g("sowohl")], 1),
    ]),
  },
);

const redemittel = lesson(
  "b2x-redemittel-diskussion",
  bi("Phrases for discussion", "Хэлэлцүүлгийн хэллэгүүд"),
  bi("Giving opinions, agreeing, disagreeing politely, interrupting.", "Санал бодлоо хэлэх, зөвшөөрөх, эелдгээр эсэргүүцэх, тасалдуулах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Opinions, agreement, disagreement", "Санал бодол, зөвшөөрөл, эсэргүүцэл"),
        bi(
          "Opinion: Ich bin der Meinung, dass … / Meiner Meinung nach … / Ich finde, … / Ich bin davon überzeugt, dass … / Aus meiner Sicht …\nAgreement: Da stimme ich Ihnen zu. / Das sehe ich genauso. / Da haben Sie völlig recht. / Genau, das ist ein wichtiger Punkt.\nPartial agreement: Da ist etwas dran, aber … / Das stimmt zwar, trotzdem … / Einerseits haben Sie recht, andererseits …\nDisagreement (polite): Das sehe ich anders. / Da muss ich Ihnen widersprechen. / Ich bin da anderer Meinung. / Ich bin mir nicht sicher, ob das stimmt.",
          "Санал бодол: Ich bin der Meinung, dass … (Миний бодлоор …) / Meiner Meinung nach … / Ich finde, … / Ich bin davon überzeugt, dass … (Би … гэдэгт итгэлтэй байна) / Aus meiner Sicht … (Миний үзэж байгаагаар …)\nЗөвшөөрөл: Da stimme ich Ihnen zu. (Би та нартай санал нэг байна.) / Das sehe ich genauso. (Би ч адилхан үзэж байна.) / Da haben Sie völlig recht. (Та бүрэн зөв.) / Genau, das ist ein wichtiger Punkt. (Яг тийм, чухал санаа.)\nХэсэгчлэн зөвшөөрөх: Da ist etwas dran, aber … (Үүнд зарим зүйл байгаа, гэхдээ …) / Das stimmt zwar, trotzdem … / Einerseits haben Sie recht, andererseits …\nЭелдэг эсэргүүцэл: Das sehe ich anders. (Би өөрөөр үзэж байна.) / Da muss ich Ihnen widersprechen. (Би та нарыг эсэргүүцэхээс аргагүй.) / Ich bin da anderer Meinung. / Ich bin mir nicht sicher, ob das stimmt.",
        ),
      ),
      text(
        bi("Taking the floor, asking, summarising", "Үг авах, асуух, дүгнэх"),
        bi(
          "Interrupting politely: Darf ich kurz etwas dazu sagen? / Entschuldigung, dass ich Sie unterbreche, aber … / Moment, ich würde gern etwas ergänzen.\nAsking for details: Könnten Sie das genauer erklären? / Was meinen Sie damit? / Können Sie ein Beispiel nennen?\nHolding the floor: Lassen Sie mich bitte ausreden. / Ich möchte den Gedanken noch zu Ende führen.\nSummary: Zusammenfassend lässt sich sagen, dass … / Ich fasse kurz zusammen: … / Wir sind uns also einig, dass …\nFormal address: use Sie in professional discussions; in informal ones du with Ich finde, … / Meinst du nicht auch?",
          "Эелдгээр тасалдуулах: Darf ich kurz etwas dazu sagen? (Би үүнд товч нэмж хэлж болох уу?) / Entschuldigung, dass ich Sie unterbreche, aber … (Таныг таслахдаа уучлаарай, гэхдээ …) / Moment, ich würde gern etwas ergänzen. (Түр хүлээгээрэй, би нэмж хэлмээр байна.)\nДэлгэрэнгүй асуух: Könnten Sie das genauer erklären? (Үүнийг арай нарийвчлан тайлбарлаж өгөх үү?) / Was meinen Sie damit? (Үүгээр юу хэлэх гэсэн юм бэ?) / Können Sie ein Beispiel nennen? (Жишээ хэлж өгөх үү?)\nҮгээ үргэлжлүүлэх: Lassen Sie mich bitte ausreden. (Надад дуусгаж ярих боломж өгнө үү.) / Ich möchte den Gedanken noch zu Ende führen. (Санаагаа дуусгамаар байна.)\nДүгнэлт: Zusammenfassend lässt sich sagen, dass … (Дүгнэж хэлбэл …) / Ich fasse kurz zusammen: … / Wir sind uns also einig, dass … (Тэгэхээр бид … гэдэгт санал нэг байна.)\nАлбан ёсны яриа: ажил хэргийн хэлэлцүүлэгт Sie; албан бусад du: Ich finde, … / Meinst du nicht auch?",
        ),
      ),
    ],
    vocabulary: [
      w("die Meinung", "ди майнунг", "opinion", "санал бодол"),
      w("überzeugt sein", "юбэр-цойгт зайн", "to be convinced", "итгэлтэй байх"),
      w("zustimmen", "цу-штиммэн", "to agree", "зөвшөөрөх"),
      w("widersprechen", "видэр-шпрэхэн", "to contradict", "эсэргүүцэх"),
      w("ergänzen", "эргэнцэн", "to add", "нэмж хэлэх"),
      w("unterbrechen", "унтэр-брэхэн", "to interrupt", "таслах"),
      w("zusammenfassen", "цузаммэн-фассэн", "to summarise", "дүгнэх"),
      w("einig sein", "айниг зайн", "to agree", "санал нэг байх"),
      w("die Sichtweise", "ди зихт-вайзэ", "viewpoint", "үзэл бодол, өнцөг"),
    ],
    examples: [
      ex("Meiner Meinung nach sollte man mehr in Bildung investieren.", "майнэр майнунг нах золтэ ман мээр ин бильдунг инвэстиирэн", "Миний бодлоор боловсролд илүү хөрөнгө оруулах хэрэгтэй."),
      ex("Da muss ich Ihnen leider widersprechen.", "даа мусс их иинэн лайдэр видэр-шпрэхэн", "Харамсалтай нь би танд эсэргүүцэхээс аргагүй."),
      ex("Darf ich kurz etwas ergänzen?", "дарф их курц этвас эргэнцэн", "Би товч нэмж хэлж болох уу?"),
      ex("Zusammenfassend lässt sich sagen, dass beide Seiten gute Argumente haben.", "цузаммэн-фассэнд лэсст зих загэн дас байдэ зайтэн гуутэ аргумэнтэ хаабэн", "Дүгнэж хэлэхэд хоёр тал хоёулаа сайн аргумент дэвшүүлж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which phrase politely disagrees?", "Аль хэллэг эелдгээр эсэргүүцэж байна вэ?"), [g("Das sehe ich genauso."), g("Da stimme ich zu."), g("Das sehe ich anders."), g("Genau!")], 2),
      q("q2", bi("To interrupt politely:", "Эелдгээр тасалдуулахдаа:"), [g("Halten Sie den Mund!"), g("Darf ich kurz etwas dazu sagen?"), g("Das ist falsch."), g("Ich höre nicht zu.")], 1),
      q("q3", bi("“Zusammenfassend lässt sich sagen …” introduces…", "“Zusammenfassend lässt sich sagen …” нь…"), [bi("a summary", "дүгнэлт"), bi("a question", "асуулт"), bi("a greeting", "мэндчилгээ")], 0),
      q("q4", bi("Meiner Meinung ___ sollten wir das tun.", "Meiner Meinung ___ sollten wir das tun."), [g("nach"), g("zu"), g("für"), g("bei")], 0),
    ]),
  },
);

const argStruktur = lesson(
  "b2x-argumentation-struktur",
  bi("Structuring an argument", "Аргументыг бүтэцлэх"),
  bi("Thesis, argument, example, conclusion — with linking words.", "Тезис, аргумент, жишээ, дүгнэлт — холбоос үгстэй."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("The building blocks", "Үндсэн хэсгүүд"),
        bi(
          "A convincing argument has four parts:\n1. These (claim): Ich bin der Meinung, dass Schüler weniger Hausaufgaben bekommen sollten.\n2. Argument (reason): Der Grund dafür ist, dass sie sich sonst nicht genug erholen.\n3. Beispiel (example): Zum Beispiel sind viele Schüler abends zu müde zum Lernen. / Beispielsweise zeigt eine Studie …\n4. Schlussfolgerung: Daher / Folglich / Deshalb sollten die Schulen Hausaufgaben reduzieren.\n\nOrder words: Zunächst / Erstens, Zweitens, Außerdem / Darüber hinaus / Hinzu kommt, dass …, Schließlich / Abschließend.",
          "Үнэмшилтэй аргумент дөрвөн хэсэгтэй:\n1. These (санал): Ich bin der Meinung, dass Schüler weniger Hausaufgaben bekommen sollten. (Сурагчдад бага гэрийн даалгавар өгөх хэрэгтэй гэж би үзэж байна.)\n2. Argument (шалтгаан): Der Grund dafür ist, dass sie sich sonst nicht genug erholen. (Шалтгаан нь тэд эс бөгөөс хангалттай амардаггүйд оршино.)\n3. Beispiel (жишээ): Zum Beispiel sind viele Schüler abends zu müde zum Lernen. / Beispielsweise zeigt eine Studie … (Жишээлбэл олон сурагч орой сурахад хэт ядарсан байдаг.)\n4. Schlussfolgerung (дүгнэлт): Daher / Folglich / Deshalb sollten die Schulen Hausaufgaben reduzieren. (Тиймээс сургуулиуд гэрийн даалгаврыг багасгах хэрэгтэй.)\n\nДарааллын үгс: Zunächst / Erstens, Zweitens, Außerdem / Darüber hinaus / Hinzu kommt, dass … (үүнээс гадна …), Schließlich / Abschließend (эцэст нь).",
        ),
      ),
      text(
        bi("Pro and contra", "Pro ба contra"),
        bi(
          "For: Dafür spricht, dass … / Ein wichtiges Argument für … ist … / Für … spricht außerdem …\nAgainst: Dagegen spricht, dass … / Ein Nachteil ist … / Kritiker wenden ein, dass …\nConcession: Natürlich muss man bedenken, dass … Zwar …, aber …\nBalance: Man sollte Vor- und Nachteile abwägen. Letztlich hängt es davon ab, ob …\nTopic example: Soll man in der Stadt ein Autoverbot einführen?\nPro: weniger Lärm, bessere Luft. Contra: Pendler sind auf Autos angewiesen; Geschäfte verlieren Kunden.",
          "Дэмжих: Dafür spricht, dass … (Үүний төлөө … гэдэг нь хэлж байна) / Ein wichtiges Argument für … ist … / Für … spricht außerdem …\nЭсэргүүцэх: Dagegen spricht, dass … / Ein Nachteil ist … / Kritiker wenden ein, dass … (Шүүмжлэгчид … гэж эсэргүүцдэг)\nХүлээн зөвшөөрөх: Natürlich muss man bedenken, dass … (Мэдээж … гэдгийг анхаарах хэрэгтэй) Zwar …, aber …\nТэнцвэржүүлэх: Man sollte Vor- und Nachteile abwägen. (Давуу ба сул талыг хэмжиж үзэх хэрэгтэй.) Letztlich hängt es davon ab, ob … (Эцэстээ энэ нь … эсэхээс хамаарна.)\nСэдвийн жишээ: Soll man in der Stadt ein Autoverbot einführen? (Хотод машин хориглох уу?)\nPro: цөөн шуугиан, цэвэр агаар. Contra: ажилд явагчид машинд тулгуурладаг; дэлгүүрүүд үйлчлүүлэгчээ алддаг.",
        ),
      ),
    ],
    vocabulary: [
      w("die These", "ди тээзэ", "thesis", "санал, тезис"),
      w("das Argument", "дас аргумэнт", "argument", "аргумент"),
      w("der Grund", "дэр грунд", "reason", "шалтгаан"),
      w("zum Beispiel", "цум байшпиил", "for example", "жишээлбэл"),
      w("folglich", "фольглих", "consequently", "иймд"),
      w("außerdem", "аусэр-дээм", "moreover", "үүнээс гадна"),
      w("abwägen", "ап-вээгэн", "to weigh up", "хэмжиж үзэх"),
      w("einwenden", "айн-вэндэн", "to object", "эсэргүүцэж хэлэх"),
      w("angewiesen sein auf", "ангэвиизэн зайн ауф", "to depend on", "тулгуурлах, хамааралтай байх"),
    ],
    examples: [
      ex("Dafür spricht, dass die Luft in der Stadt besser würde.", "дафюр шприхт дас ди луфт ин дэр штадт бэссэр вюрдэ", "Үүний төлөө хотын агаар сайжирна гэдэг нь хэлж байна."),
      ex("Erstens spart man Geld, zweitens schont man die Umwelt.", "эрстэнс шпаарт ман гэльд цвайтэнс шоонт ман ди умвэльт", "Нэгдүгээрт мөнгө хэмнэнэ, хоёрдугаарт байгальд ээлтэй."),
      ex("Hinzu kommt, dass viele Menschen auf das Auto angewiesen sind.", "хинцу комт дас фиилэ мэншэн ауф дас ауто ангэвиизэн зинт", "Үүнээс гадна олон хүн машинд тулгуурладаг."),
      ex("Letztlich hängt es davon ab, wie man die Vor- und Nachteile bewertet.", "лэтцтлих хэнгт эс дафон ап ви ман ди фоор унт нахь-тайлэ бэвэртэт", "Эцэстээ энэ нь давуу, сул талыг яаж үнэлэхээс хамаарна."),
    ],
    quiz: quiz([
      q("q1", bi("Which word introduces a conclusion?", "Аль үг дүгнэлт оруулдаг вэ?"), [g("außerdem"), g("folglich"), g("zum Beispiel"), g("erstens")], 1),
      q("q2", bi("Dafür ___, dass der Verkehr sinkt.", "Dafür ___, dass der Verkehr sinkt."), [g("spricht"), g("sagt"), g("hängt"), g("redet")], 0),
      q("q3", bi("“Zum Beispiel” introduces…", "“Zum Beispiel” нь…"), [bi("an example", "жишээ"), bi("a conclusion", "дүгнэлт"), bi("a question", "асуулт")], 0),
      q("q4", bi("A synonym of “außerdem”:", "“außerdem”-ийн ойролцоо үг:"), [g("darüber hinaus"), g("deshalb"), g("trotzdem"), g("zuerst")], 0),
    ]),
  },
);

const moderieren = lesson(
  "b2x-vorschlaege-kompromiss",
  bi("Proposals, compromises and moderating", "Санал, буулт ба хэлэлцүүлгийг удирдах"),
  bi("Vorschlagen, Kompromisse finden, Gespräche leiten.", "Vorschlagen, Kompromisse finden, Gespräche leiten."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Making proposals and finding a compromise", "Санал дэвшүүлэх, буулт олох"),
        bi(
          "Proposing: Ich schlage vor, dass wir … / Wie wäre es, wenn wir …? / Man könnte doch … / Wir sollten überlegen, ob … / Mein Vorschlag wäre, …\nReacting: Das ist eine gute Idee. / Das halte ich für schwierig, weil … / Das wäre zwar schön, aber …\nCompromise: Wie wäre es mit einem Kompromiss? / Wir könnten uns in der Mitte treffen. / Ich würde Ihnen entgegenkommen, wenn Sie … / Einigen wir uns darauf, dass …\nConditions: unter der Bedingung, dass … / vorausgesetzt, dass … / falls … / sofern …",
          "Санал дэвшүүлэх: Ich schlage vor, dass wir … (Бид … гэж санал болгож байна) / Wie wäre es, wenn wir …? (Бид … бол яасан бэ?) / Man könnte doch … (… хийж болох байх) / Wir sollten überlegen, ob … / Mein Vorschlag wäre, …\nХариу үйлдэл: Das ist eine gute Idee. (Сайн санаа.) / Das halte ich für schwierig, weil … (Энэ хэцүү гэж боддог, учир нь …) / Das wäre zwar schön, aber … (Сайхан байх байсан ч …)\nБуулт: Wie wäre es mit einem Kompromiss? (Буулт хийвэл яасан бэ?) / Wir könnten uns in der Mitte treffen. (Бид дунд нь уулзаж болно.) / Ich würde Ihnen entgegenkommen, wenn Sie … (Хэрэв та … бол би буулт хийнэ.) / Einigen wir uns darauf, dass … (Бид … гэдэгт тохирцгооё.)\nНөхцөл: unter der Bedingung, dass … / vorausgesetzt, dass … (…гэж үзвэл) / falls … / sofern …",
        ),
      ),
      text(
        bi("Leading a discussion", "Хэлэлцүүлгийг удирдах"),
        bi(
          "A moderator opens, gives the floor, keeps time and summarises:\nOpening: Herzlich willkommen. Heute sprechen wir über das Thema … \nGiving the floor: Frau Müller, wie sehen Sie das? / Herr Bat, möchten Sie dazu etwas sagen?\nKeeping order: Bitte lassen Sie Herrn … ausreden. / Wir haben nur noch fünf Minuten.\nSummary and closing: Ich fasse zusammen: … / Wir halten fest, dass … / Vielen Dank für die interessante Diskussion.\nIn the Goethe B2 speaking exam you may have to discuss a topic with a partner and agree on a joint solution: use these phrases to make proposals and reach a compromise.",
          "Удирдагч нээж, үг өгч, цагийг барьж, дүгнэнэ:\nНээлт: Herzlich willkommen. Heute sprechen wir über das Thema … (Тавтай морил. Өнөөдөр бид … сэдвээр ярилцана.)\nҮг өгөх: Frau Müller, wie sehen Sie das? (Хатагтай Мюллер, та яаж үзэж байна?) / Herr Bat, möchten Sie dazu etwas sagen?\nЖурам сахих: Bitte lassen Sie Herrn … ausreden. (Ноён … -ийг дуусгаж ярихад нь саад болохгүй байна уу.) / Wir haben nur noch fünf Minuten. (Бидэнд таван минут үлдлээ.)\nДүгнэлт: Ich fasse zusammen: … / Wir halten fest, dass … (Бид … гэдгийг тэмдэглэе) / Vielen Dank für die interessante Diskussion. (Сонирхолтой хэлэлцүүлгийн төлөө баярлалаа.)\nGoethe B2-ын ярианы шалгалтад хамтрагчтайгаа сэдвийг хэлэлцэж, нийтлэг шийдэл дээр тохирох шаардлагатай байж болно: санал дэвшүүлж, буулт хийхэд эдгээр хэллэгийг ашигла.",
        ),
      ),
    ],
    vocabulary: [
      w("vorschlagen", "фоор-шлаагэн", "to propose", "санал болгох"),
      w("der Kompromiss", "дэр компромисс", "compromise", "буулт"),
      w("entgegenkommen", "энтгээгэн-коммэн", "to meet halfway", "буулт хийх"),
      w("sich einigen auf", "зих айнигэн ауф", "to agree on", "тохиролцох"),
      w("vorausgesetzt", "форауус-гэзэтцт", "provided that", "…гэж үзвэл"),
      w("die Bedingung", "ди бэдингунг", "condition", "нөхцөл"),
      w("der Moderator", "дэр модэраатор", "moderator", "удирдагч"),
      w("festhalten", "фэст-хальтэн", "to note down", "тэмдэглэн авах"),
    ],
    examples: [
      ex("Ich schlage vor, dass wir die Aufgaben aufteilen.", "их шлаагэ фоор дас вир ди ауф-гаабэн ауф-тайлэн", "Бид даалгавруудыг хуваая гэж санал болгож байна."),
      ex("Wie wäre es, wenn wir uns in der Mitte treffen?", "ви вээрэ эс вэнн вир унс ин дэр миттэ трэффэн", "Бид дундуур уулзвал яасан бэ?"),
      ex("Wir einigen uns darauf, dass jeder zwei Tage im Büro arbeitet.", "вир айнигэн унс дарауф дас йээдэр цвай таагэ им бюро арбайтэт", "Хүн бүр долоо хоногт хоёр өдөр оффист ажиллахаар тохирцгооё."),
      ex("Vorausgesetzt, dass die Kosten gleich bleiben, bin ich einverstanden.", "форауус-гэзэтцт дас ди костэн глайх блайбэн бин их айн-фэршандэн", "Зардал өөрчлөгдөхгүй бол би зөвшөөрнө."),
    ],
    quiz: quiz([
      q("q1", bi("Which phrase makes a proposal?", "Аль хэллэг санал дэвшүүлж байна вэ?"), [g("Ich schlage vor, dass wir …"), g("Ich bin müde."), g("Wann kommst du?"), g("Das war gestern.")], 0),
      q("q2", bi("“Vorausgesetzt, dass” means…", "“Vorausgesetzt, dass” гэдэг нь…"), [bi("provided that", "…гэж үзвэл"), bi("unfortunately", "харамсалтай нь"), bi("although", "хэдий ч")], 0),
      q("q3", bi("Wie ___ es, wenn wir uns treffen?", "Wie ___ es, wenn wir uns treffen?"), [g("wäre"), g("war"), g("ist"), g("wird")], 0),
      q("q4", bi("A moderator says: “Herr Bat, möchten Sie dazu etwas sagen?” — he is…", "Удирдагч “Herr Bat, möchten Sie dazu etwas sagen?” гэвэл тэр…"), [bi("giving the floor", "үг өгч байна"), bi("closing the meeting", "хурлыг хааж байна"), bi("refusing", "татгалзаж байна")], 0),
    ]),
  },
);

const dialogDiskussion = lesson(
  "b2x-dialog-diskussion",
  bi("Dialogue: a discussion about home office", "Харилцан яриа: гэрээс ажиллах тухай хэлэлцүүлэг"),
  bi("Use your new phrases in a real discussion.", "Шинэ хэллэгүүдээ бодит хэлэлцүүлэгт хэрэглэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue: Homeoffice – ja oder nein?", "Яриа: Гэрээс ажиллах – тийм үү, үгүй юу?"),
        bi(
          "Moderatorin: Herzlich willkommen. Heute sprechen wir über Homeoffice. Herr Weber, wie sehen Sie das?\nWeber: Meiner Meinung nach ist Homeoffice ein großer Fortschritt. Man spart nicht nur Zeit, sondern auch Geld, weil man nicht pendeln muss.\nFrau Kim: Da ist etwas dran, aber ich bin da anderer Meinung. Einerseits ist es bequem, andererseits fehlt der persönliche Kontakt. Viele fühlen sich zu Hause isoliert.\nWeber: Das stimmt zwar, trotzdem sind viele Mitarbeiter zu Hause produktiver.\nFrau Kim: Darf ich kurz etwas ergänzen? Dagegen spricht, dass die Grenze zwischen Arbeit und Freizeit verschwimmt.\nModeratorin: Wie wäre es mit einem Kompromiss?\nWeber: Wir könnten zwei Tage im Büro und drei zu Hause arbeiten.\nFrau Kim: Damit wäre ich einverstanden, vorausgesetzt, dass es klare Regeln für die Erreichbarkeit gibt.\nModeratorin: Ich fasse zusammen: Beide Seiten halten ein Mischmodell für sinnvoll. Vielen Dank.",
          "Удирдагч: Тавтай морилно уу. Өнөөдөр бид гэрээс ажиллах тухай ярилцана. Ноён Вебер, та яаж үзэж байна?\nВебер: Миний бодлоор гэрээс ажиллах бол том ахиц. Зөвхөн цаг ч бус мөнгө ч хэмнэнэ, учир нь ажилдаа явах шаардлагагүй.\nХатагтай Ким: Үүнд зарим үнэн байгаа, гэхдээ би өөр бодолтой байна. Нэг талаас тухтай, нөгөө талаас биечлэн харилцах нь дутна. Олон хүн гэртээ тусгаарлагдсан мэт мэдэрдэг.\nВебер: Үнэн ч гэсэн олон ажилтан гэртээ илүү бүтээмжтэй байдаг.\nХатагтай Ким: Би товч нэмж хэлж болох уу? Эсрэг талд нь ажил, чөлөөт цагийн хил бүдгэрдэг.\nУдирдагч: Буулт хийвэл яасан бэ?\nВебер: Бид хоёр өдөр оффист, гурав гэртээ ажиллаж болно.\nХатагтай Ким: Үүнтэй би санал нэг байна, холбоо барих боломжид тодорхой дүрэм байхаар бол.\nУдирдагч: Дүгнэе: хоёр тал холимог загварыг утга төгөлдөр гэж үзэж байна. Баярлалаа.",
        ),
      ),
      text(
        bi("Task", "Даалгавар"),
        bi(
          "Underline in the dialogue: two-part connectors (nicht nur … sondern auch, einerseits … andererseits, zwar … aber), a polite disagreement (Da bin ich anderer Meinung), an interruption (Darf ich kurz …), a proposal (Wie wäre es mit …), a condition (vorausgesetzt, dass). Then write or speak your own opinion in 60–80 words on: Soll man in der Stadt ein Autoverbot einführen?",
          "Харилцан яриан доор зур: хоёр хэсэгт холбоос (nicht nur … sondern auch, einerseits … andererseits, zwar … aber), эелдэг эсэргүүцэл (Da bin ich anderer Meinung), тасалдуулалт (Darf ich kurz …), санал (Wie wäre es mit …), нөхцөл (vorausgesetzt, dass). Дараа нь дараах сэдвээр өөрийн бодлоо 60–80 үгээр бич эсвэл хэл: Soll man in der Stadt ein Autoverbot einführen? (Хотод машин хориглох уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("das Homeoffice", "дас хоумофис", "working from home", "гэрээс ажиллах"),
      w("pendeln", "пэндэльн", "to commute", "ажилдаа явж ирэх"),
      w("der Fortschritt", "дэр форт-шритт", "progress", "ахиц дэвшил"),
      w("produktiv", "продуктиф", "productive", "бүтээмжтэй"),
      w("isoliert", "изолиирт", "isolated", "тусгаарлагдсан"),
      w("verschwimmen", "фэршвиммэн", "to blur", "бүдгэрэх"),
      w("die Erreichbarkeit", "ди эр-райхь-баркайт", "availability", "холбоо барих боломж"),
      w("das Mischmodell", "дас мишь-модэль", "hybrid model", "холимог загвар"),
    ],
    examples: [
      ex("Man spart nicht nur Zeit, sondern auch Geld.", "ман шпаарт нихт нуур цайт зондэрн аух гэльд", "Зөвхөн цаг ч бус, мөнгө ч хэмнэнэ."),
      ex("Einerseits ist es bequem, andererseits fehlt der Kontakt.", "айнэр-зайтс ист эс бэквээм андэрэр-зайтс фээльт дэр контакт", "Нэг талаас тухтай, нөгөө талаас харилцаа дутна."),
      ex("Dagegen spricht, dass die Grenze zwischen Arbeit und Freizeit verschwimmt.", "дагээгэн шприхт дас ди грэнцэ цвишэн арбайт унт фрай-цайт фэршвиммт", "Үүний эсрэг ажил ба чөлөөт цагийн хил бүдгэрдэг."),
      ex("Ich fasse zusammen: Ein Mischmodell wäre sinnvoll.", "их фассэ цузаммэн айн мишь-модэль вээрэ зин-фоль", "Дүгнэе: холимог загвар утга төгөлдөр байх."),
    ],
    quiz: quiz([
      q("q1", bi("What compromise do they find?", "Тэд ямар буулт олсон бэ?"), [bi("2 days office, 3 days home", "2 өдөр оффис, 3 өдөр гэр"), bi("Always at home", "Үргэлж гэртээ"), bi("Always in the office", "Үргэлж оффист")], 0),
      q("q2", bi("Frau Kim’s condition for the compromise:", "Хатагтай Кимийн буултын нөхцөл:"), [bi("Clear rules for availability", "Холбоо барих тодорхой дүрэм"), bi("Higher salary", "Илүү өндөр цалин"), bi("A new laptop", "Шинэ зөөврийн компьютер")], 0),
      q("q3", bi("“Darf ich kurz etwas ergänzen?” is…", "“Darf ich kurz etwas ergänzen?” нь…"), [bi("a polite interruption", "эелдэг тасалдуулалт"), bi("a refusal", "татгалзал"), bi("a farewell", "салах ёс")], 0),
      q("q4", bi("Man spart nicht nur Zeit, ___ auch Geld.", "Man spart nicht nur Zeit, ___ auch Geld."), [g("sondern"), g("aber"), g("noch"), g("sowie als")], 0),
    ]),
  },
);

const m9 = mod(
  9,
  "diskussion-und-argumentation",
  bi("Discussion and argumentation", "Хэлэлцүүлэг ба аргументчилал"),
  bi("Two-part connectors, discussion phrases, structuring arguments and reaching compromises.", "Хоёр хэсэгт холбоос, хэлэлцүүлгийн хэллэг, аргументын бүтэц, буулт."),
  [zweiteiligeKonn, redemittel, argStruktur, moderieren, dialogDiskussion],
);

/* ───────────── Module 10: Review and exam preparation ───────────── */

const wdh1 = lesson(
  "b2x-wiederholung-grammatik-1",
  bi("Review 1: past subjunctive, passive alternatives, participles", "Давтлага 1: өнгөрсөн Konjunktiv, Passiv-ийн орлуулал, причастиал тодотгол"),
  bi("Konjunktiv II der Vergangenheit, Passiv mit Modalverben, Passiversatz, Partizipialattribute.", "Konjunktiv II der Vergangenheit, Passiv mit Modalverben, Passiversatz, Partizipialattribute."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Konjunktiv II in the past and als ob", "Өнгөрсөн Konjunktiv II ба als ob"),
        bi(
          "Unreal past: hätte / wäre + Partizip II.\nWenn ich mehr Zeit gehabt hätte, wäre ich gekommen. (But I did not have time.)\nAn deiner Stelle hätte ich ihn gefragt.\nWith modals: Du hättest ihn anrufen sollen. (You should have called him.)\nals ob / als wenn + Konjunktiv II (present or past): Er tut so, als ob er alles wüsste. / Er sprach, als hätte er alles gesehen. Without “ob”, the verb moves to position 2: Er tut so, als wüsste er alles.",
          "Бодит бус өнгөрсөн: hätte / wäre + Partizip II.\nWenn ich mehr Zeit gehabt hätte, wäre ich gekommen. (Гэвч надад цаг байсангүй.) (Надад илүү цаг байсан бол ирэх байсан.)\nAn deiner Stelle hätte ich ihn gefragt. (Чиний оронд би түүнээс асуух байсан.)\nМодалтай: Du hättest ihn anrufen sollen. (Чи түүн рүү залгах ёстой байсан.)\nals ob / als wenn + Konjunktiv II (одоо эсвэл өнгөрсөн): Er tut so, als ob er alles wüsste. (Тэр бүгдийг мэддэг юм шиг аашилж байна.) / Er sprach, als hätte er alles gesehen. (Тэр бүгдийг харсан юм шиг ярьсан.) “ob”-гүй бол үйл үг 2-р байранд шилжинэ: Er tut so, als wüsste er alles.",
        ),
      ),
      text(
        bi("Passive with modals, replacements and participial attributes", "Модалтай Passiv, орлуулал ба причастиал тодотгол"),
        bi(
          "Passiv + modal: Die Arbeit muss bis Freitag erledigt werden. Perfekt: Sie hat erledigt werden müssen (rare).\nPassiversatz: Das lässt sich leicht lösen. (= kann gelöst werden) Das ist leicht zu lösen. Das Wasser ist trinkbar. Man kann … / sich lassen + Infinitiv.\nPartizipialattribute: Partizip I (active, simultaneous): die schlafenden Kinder. Partizip II (passive/finished): der gestern gelesene Brief = der Brief, der gestern gelesen wurde. Extended: der von der Lehrerin korrigierte Test. zu + Partizip I (must/can be done): die zu lösende Aufgabe = die Aufgabe, die gelöst werden muss.",
          "Passiv + модаль: Die Arbeit muss bis Freitag erledigt werden. (Ажлыг баасан гараг гэхэд дуусгах ёстой.) Perfekt: Sie hat erledigt werden müssen (ховор).\nPassiversatz: Das lässt sich leicht lösen. (= kann gelöst werden) (Үүнийг амархан шийдэж болно.) Das ist leicht zu lösen. Das Wasser ist trinkbar. (Ус уухад тохиромжтой.) Man kann … / sich lassen + Infinitiv.\nPartizipialattribute: Partizip I (идэвхтэй, зэрэг): die schlafenden Kinder (унтаж буй хүүхдүүд). Partizip II (идэвхгүй/дууссан): der gestern gelesene Brief = der Brief, der gestern gelesen wurde (өчигдөр уншигдсан захидал). Өргөтгөсөн: der von der Lehrerin korrigierte Test (багшийн засаж өгсөн шалгалт). zu + Partizip I (хийх ёстой/болох): die zu lösende Aufgabe = die Aufgabe, die gelöst werden muss (шийдвэрлэх ёстой даалгавар).",
        ),
      ),
    ],
    vocabulary: [
      w("hätte … sollen", "хэттэ золлэн", "should have", "…байх ёстой байсан"),
      w("als ob", "альс об", "as if", "…юм шиг"),
      w("sich lassen + Inf.", "зих лассэн", "can be done (passive alternative)", "…боломжтой (Passiv-ийн орлуулал)"),
      w("erledigen", "эрлээдигэн", "to get done", "дуусгах, шийдэх"),
      w("das Partizip", "дас партицииип", "participle", "причастие"),
      w("korrigieren", "коригиирэн", "to correct", "засах"),
      w("lösen", "лёозэн", "to solve", "шийдэх"),
      w("trinkbar", "тринкбаар", "drinkable", "уухад тохиромжтой"),
    ],
    examples: [
      ex("Wenn ich das gewusst hätte, wäre ich nicht gefahren.", "вэнн их дас гэвуст хэттэ вээрэ их нихт гэфаарэн", "Үүнийг мэдэж байсан бол би явахгүй байсан."),
      ex("Er tut so, als hätte er nichts gehört.", "эр туут зоо альс хэттэ эр нихтс гэхёрт", "Тэр юу ч сонсоогүй юм шиг аашилж байна."),
      ex("Das Problem lässt sich nicht so leicht lösen.", "дас проблээм лэсст зих нихт зоо лайхт лёозэн", "Энэ асуудлыг тийм амархан шийдэхгүй."),
      ex("Die zu lösende Aufgabe war sehr schwierig.", "ди цу лёозэндэ ауф-гаабэ ваар зээр швииригь", "Шийдвэрлэх ёстой даалгавар маш хэцүү байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Wenn ich Zeit gehabt ___, wäre ich gekommen.", "Wenn ich Zeit gehabt ___, wäre ich gekommen."), [g("habe"), g("hatte"), g("hätte"), g("würde")], 2),
      q("q2", bi("Er tut so, als ___ er alles.", "Er tut so, als ___ er alles."), [g("weiß"), g("wüsste"), g("wusste"), g("wisse")], 1),
      q("q3", bi("Das Problem ___ sich lösen.", "Das Problem ___ sich lösen."), [g("lässt"), g("kann"), g("soll"), g("wird")], 0),
      q("q4", bi("“die zu lösende Aufgabe” =", "“die zu lösende Aufgabe” ="), [bi("the task that must be solved", "шийдэх ёстой даалгавар"), bi("the task that solved", "шийдсэн даалгавар"), bi("the solved task", "шийдэгдсэн даалгавар")], 0),
    ]),
  },
);

const wdh2 = lesson(
  "b2x-wiederholung-grammatik-2",
  bi("Review 2: nominalisation, connectors, je … desto, reported speech", "Давтлага 2: нэр үгжүүлэлт, холбоос, je … desto, дам яриа"),
  bi("Genitive prepositions, concessive and consecutive clauses, plus Konjunktiv I, Futur II and relative clauses.", "Genitiv угтвар, concessive ба consecutive өгүүлбэр, мөн Konjunktiv I, Futur II, Relativsatz."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Nominal style and connectors", "Нэр үгийн хэв маяг ба холбоос"),
        bi(
          "Nominalisation (written style): Weil er krank war, … → Wegen seiner Krankheit … / Aufgrund seiner Krankheit … Genitive prepositions: wegen, trotz, während, aufgrund, infolge, angesichts, innerhalb, außerhalb, anstelle.\nConcessive (contrast): obwohl, obgleich, trotzdem, dennoch, zwar … aber, wenn auch.\nConsecutive (result): sodass / so …, dass, daher, deshalb, folglich, infolgedessen.\nje … desto / umso: Je mehr man übt, desto besser wird man. Je älter er wurde, umso ruhiger wurde er.",
          "Нэр үгжүүлэлт (бичгийн хэв маяг): Weil er krank war, … → Wegen seiner Krankheit … / Aufgrund seiner Krankheit … (Түүний өвчний улмаас …). Genitiv угтварууд: wegen, trotz, während, aufgrund, infolge, angesichts, innerhalb, außerhalb, anstelle.\nConcessive (эсрэгцэл): obwohl, obgleich, trotzdem, dennoch, zwar … aber, wenn auch.\nConsecutive (үр дүн): sodass / so …, dass, daher, deshalb, folglich, infolgedessen.\nje … desto / umso: Je mehr man übt, desto besser wird man. (Хэдий чинээ их дасгалжуулна төдий чинээ сайжирна.) Je älter er wurde, umso ruhiger wurde er.",
        ),
      ),
      text(
        bi("Mixed review: reported speech, Futur II, relative clauses", "Холимог давтлага: дам яриа, Futur II, Relativsatz"),
        bi(
          "Konjunktiv I: Sie sagt, sie sei müde / habe keine Zeit / werde morgen kommen. If Konjunktiv I = Indikativ: Konjunktiv II (sie hätten).\nFutur II: Er wird es wohl vergessen haben. (assumption) Bis Freitag werde ich es geschafft haben.\nModals of assumption: Er dürfte schon da sein. Sie muss krank gewesen sein.\nRelative clauses: Alles, was ich weiß; das Buch, über das wir sprechen; die Frau, deren Sohn Arzt ist; Wer fragt, (der) lernt.\nNomen-Verb-Verbindungen: in Frage kommen, zur Verfügung stehen, Stellung nehmen zu.\nTwo-part connectors: einerseits … andererseits, nicht nur … sondern auch, zwar … aber.",
          "Konjunktiv I: Sie sagt, sie sei müde / habe keine Zeit / werde morgen kommen. (Тэр ядарсан / цаг алга / маргааш ирнэ гэж хэлж байна.) Konjunktiv I = Indikativ бол: Konjunktiv II (sie hätten).\nFutur II: Er wird es wohl vergessen haben. (таамаглал: Тэр мартсан байх.) Bis Freitag werde ich es geschafft haben. (Баасан гэхэд би хийж дуусгасан байна.)\nТаамаглалын модаль: Er dürfte schon da sein. (Тэр аль хэдийн ирсэн байх.) Sie muss krank gewesen sein. (Тэр өвдсөн байх ёстой.)\nRelativsatz: Alles, was ich weiß; das Buch, über das wir sprechen; die Frau, deren Sohn Arzt ist; Wer fragt, (der) lernt.\nNomen-Verb-Verbindungen: in Frage kommen, zur Verfügung stehen, Stellung nehmen zu.\nХоёр хэсэгт холбоос: einerseits … andererseits, nicht nur … sondern auch, zwar … aber.",
        ),
      ),
      note(
        bi("Check yourself: for each topic write one example sentence. If you cannot, go back to that lesson.", "Өөрийгөө шалга: сэдэв бүрт нэг жишээ өгүүлбэр бич. Чадахгүй бол тухайн хичээл рүү буц."),
      ),
    ],
    vocabulary: [
      w("aufgrund + Gen.", "ауф-грунд", "because of", "…-ийн улмаас"),
      w("angesichts + Gen.", "ан-гээзихтс", "in view of", "…-ийг харгалзан"),
      w("infolge + Gen.", "ин-фольгэ", "as a result of", "…-ийн үр дүнд"),
      w("trotz + Gen.", "тротц", "despite", "…-ийг үл харгалзан"),
      w("obwohl", "об-воол", "although", "хэдий ч"),
      w("sodass", "зо-дас", "so that, with the result that", "тиймээс, ингэснээр"),
      w("folglich", "фольглих", "consequently", "иймд"),
      w("umso", "умзо", "all the more", "төдий чинээ"),
    ],
    examples: [
      ex("Aufgrund des schlechten Wetters wurde das Fest abgesagt.", "ауф-грунд дэс шлэхтэн вэттэрс вурдэ дас фэст ап-гэзаагт", "Цаг агаар муу байсны улмаас баяр цуцлагдсан."),
      ex("Trotz der hohen Preise kaufen viele Leute das Produkt.", "тротц дэр хоохэн прайзэ кауфэн фиилэ лойтэ дас продукт", "Үнэ өндөр ч олон хүн энэ бүтээгдэхүүнийг авдаг."),
      ex("Es regnete so stark, dass die Straße überflutet war.", "эс рээгнэтэ зоо штарк дас ди штрaассэ юберфлуутэт ваар", "Бороо маш хүчтэй орсон тул зам усанд автсан байв."),
      ex("Je mehr man liest, desto besser wird der Wortschatz.", "йээ мээр ман лийст дэсто бэссэр вирт дэр вортт-шатц", "Хэдий чинээ их уншина төдий чинээ үгсийн сан сайжирна."),
    ],
    quiz: quiz([
      q("q1", bi("___ des Regens fiel das Fest aus.", "___ des Regens fiel das Fest aus."), [g("Wegen"), g("Weil"), g("Trotz dass"), g("Obwohl")], 0),
      q("q2", bi("___ er krank war, ging er arbeiten.", "___ er krank war, ging er arbeiten."), [g("Weil"), g("Obwohl"), g("Deshalb"), g("Sodass")], 1),
      q("q3", bi("Je länger er wartete, ___ ungeduldiger wurde er.", "Je länger er wartete, ___ ungeduldiger wurde er."), [g("desto"), g("so"), g("sodass"), g("obwohl")], 0),
      q("q4", bi("Which preposition takes the genitive?", "Аль угтвар Genitiv авдаг вэ?"), [g("angesichts"), g("mit"), g("nach"), g("seit")], 0),
    ]),
  },
);

const eroerterung = lesson(
  "b2x-eroerterung-schreiben",
  bi("Writing an Erörterung and a forum post", "Erörterung ба форумын нийтлэл бичих"),
  bi("Introduction, main part, conclusion — Goethe B2-style writing.", "Оршил, үндсэн хэсэг, дүгнэлт — Goethe B2 хэлбэрийн бичгийн даалгавар."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Structure of a discussion text", "Хэлэлцүүлэг бичвэрийн бүтэц"),
        bi(
          "Einleitung (Introduction): name the topic and why it matters, then pose the question. Heutzutage wird viel darüber diskutiert, ob … / In der aktuellen Debatte geht es um … / Immer mehr Menschen fragen sich, ob …\nHauptteil (Main part): arguments pro and contra, each with These – Begründung – Beispiel. Go from weaker to stronger arguments. Use connectors: Erstens … Zweitens … Außerdem … Dagegen spricht … Zwar … aber …\nSchluss (Conclusion): summarise and give your own opinion. Abschließend lässt sich sagen, dass … / Meiner Meinung nach überwiegen die Vorteile, weil … / Für die Zukunft ist zu hoffen, dass …",
          "Einleitung (Оршил): сэдвээ нэрлэж, яагаад чухал болохыг хэлээд асуултаа тавина. Heutzutage wird viel darüber diskutiert, ob … (Өнөө үед … эсэх талаар их маргадаг) / In der aktuellen Debatte geht es um … / Immer mehr Menschen fragen sich, ob …\nHauptteil (Үндсэн хэсэг): тус тусын аргумент (pro ба contra), тус бүр These – Begründung – Beispiel бүтэцтэй. Сул аргументаас хүчтэй руу шилж. Холбоос үг: Erstens … Zweitens … Außerdem … Dagegen spricht … Zwar … aber …\nSchluss (Дүгнэлт): дүгнээд өөрийн санал бодлыг хэл. Abschließend lässt sich sagen, dass … (Эцэст нь …) / Meiner Meinung nach überwiegen die Vorteile, weil … (Миний бодлоор давуу тал илүү, учир нь …) / Für die Zukunft ist zu hoffen, dass … (Ирээдүйд … гэж найдъя)",
        ),
      ),
      text(
        bi("Forum post (about 150 words)", "Форумын нийтлэл (ойролцоогоор 150 үг)"),
        bi(
          "A forum post is less formal but still structured: Greeting (Hallo zusammen), opinion with two arguments and one example, short ending. Example:\n“Hallo zusammen, zum Thema Studiengebühren möchte ich meine Meinung äußern. Meiner Meinung nach sollte das Studium kostenlos bleiben. Erstens haben dann alle die gleichen Chancen, unabhängig vom Einkommen der Eltern. Zweitens profitiert die ganze Gesellschaft von gut ausgebildeten Menschen. In Deutschland zum Beispiel ist das Studium an staatlichen Universitäten weitgehend gebührenfrei. Zwar kostet das den Staat viel Geld, aber die Investition lohnt sich langfristig. Was meint ihr dazu? Viele Grüße, Bat”\nTips: stay on topic, use varied connectors, check verb position, count words, and leave time to proofread (Konjugation, Kasus, Komma).",
          "Форумын нийтлэл бол албан ёсны бус боловч бүтэцтэй: мэндчилгээ (Hallo zusammen), санал бодол + хоёр аргумент + нэг жишээ, богино төгсгөл. Жишээ:\n“Hallo zusammen, zum Thema Studiengebühren möchte ich meine Meinung äußern. Meiner Meinung nach sollte das Studium kostenlos bleiben. Erstens haben dann alle die gleichen Chancen, unabhängig vom Einkommen der Eltern. Zweitens profitiert die ganze Gesellschaft von gut ausgebildeten Menschen. In Deutschland zum Beispiel ist das Studium an staatlichen Universitäten weitgehend gebührenfrei. Zwar kostet das den Staat viel Geld, aber die Investition lohnt sich langfristig. Was meint ihr dazu? Viele Grüße, Bat”\n(Орчуулга: Сургалтын төлбөрийн талаар бодлоо хэлье. Миний бодлоор их сургуулийн боловсрол үнэгүй байх ёстой. Нэгдүгээрт, тэгвэл эцэг эхийн орлогоос үл хамааран хүн бүрт ижил боломж олдоно. Хоёрдугаарт, сайн боловсролтой хүмүүсээс бүх нийгэм ашиг хүртдэг. Жишээлбэл Германд улсын их сургуульд сурах нь ихэнхдээ үнэгүй. Энэ нь төрд их мөнгө зарцуулагддаг ч урт хугацаанд хөрөнгө оруулалт үр өгөөжөө өгнө. Та нар яаж бодож байна?)\nЗөвлөгөө: сэдвээсээ гадуур гарахгүй, олон янзын холбоос хэрэглэ, үйл үгийн байрыг шалга, үгээ тоол, эцэст нь шалгах цаг үлдээ (хувиргалт, тийн ялгал, таслал).",
        ),
      ),
    ],
    vocabulary: [
      w("die Einleitung", "ди айн-лайтунг", "introduction", "оршил"),
      w("der Hauptteil", "дэр хаупт-тайль", "main part", "үндсэн хэсэг"),
      w("der Schluss", "дэр шлусс", "conclusion", "төгсгөл"),
      w("überwiegen", "юбэр-виигэн", "to outweigh", "давамгайлах"),
      w("langfristig", "ланг-фристихь", "long-term", "урт хугацаанд"),
      w("sich lohnen", "зих лоонэн", "to be worthwhile", "үр өгөөжтэй байх"),
      w("profitieren von", "профитиирэн фон", "to benefit from", "ашиг хүртэх"),
      w("die Gebühr", "ди гэбюр", "fee", "төлбөр"),
    ],
    examples: [
      ex("Heutzutage wird viel darüber diskutiert, ob Studiengebühren sinnvoll sind.", "хойт-цутаагэ вирт фиил дарюбэр дискутиирт об штуудиэн-гэбюрэн зин-фоль зинт", "Өнөө үед сургалтын төлбөр утга төгөлдөр эсэх талаар их маргадаг."),
      ex("Erstens haben alle dieselben Chancen, zweitens profitiert die Gesellschaft.", "эрстэнс хаабэн аллэ диизэльбэн шансэн цвайтэнс профитиирт ди гэзэльшафт", "Нэгдүгээрт хүн бүрт ижил боломж, хоёрдугаарт нийгэм ашиг хүртэнэ."),
      ex("Dagegen spricht, dass der Staat viel Geld ausgeben muss.", "дагээгэн шприхт дас дэр штаат фиил гэльд аусгээбэн мусс", "Үүний эсрэг төр их мөнгө зарцуулах шаардлагатай."),
      ex("Abschließend lässt sich sagen, dass die Vorteile überwiegen.", "апшлиисэнд лэсст зих загэн дас ди фоор-тайлэ юбэр-виигэн", "Эцэст нь давуу тал давамгайлж байна гэж хэлж болно."),
    ],
    quiz: quiz([
      q("q1", bi("Which part contains the pro and contra arguments?", "Pro ба contra аргументууд аль хэсэгт байдаг вэ?"), [g("Einleitung"), g("Hauptteil"), g("Schluss"), g("Anrede")], 1),
      q("q2", bi("A good conclusion phrase:", "Дүгнэлтийн сайн хэллэг:"), [g("Abschließend lässt sich sagen, dass …"), g("Hallo zusammen,"), g("Erstens …"), g("Zum Beispiel …")], 0),
      q("q3", bi("The order of arguments should go from…", "Аргументыг ямар дарааллаар байрлуулах вэ?"), [bi("weaker to stronger", "сулаас хүчтэй рүү"), bi("stronger to weaker", "хүчтэйгээс сул руу"), bi("any order", "дурын дараалал")], 0),
      q("q4", bi("“sich lohnen” means…", "“sich lohnen” гэдэг нь…"), [bi("to be worthwhile", "үр өгөөжтэй байх"), bi("to live", "амьдрах"), bi("to pay a fee", "төлбөр төлөх")], 0),
    ]),
  },
);

const formellSprechen = lesson(
  "b2x-formelle-texte-sprechen",
  bi("Formal writing and speaking practice", "Албан бичиг ба ярианы дасгал"),
  bi("A complaint email, a presentation and a short discussion.", "Гомдлын имэйл, илтгэл ба богино хэлэлцүүлэг."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Formal email (about 100 words)", "Албан ёсны имэйл (ойролцоогоор 100 үг)"),
        bi(
          "Structure: Betreff – Anrede (Sehr geehrte Frau …, / Sehr geehrter Herr …, / Sehr geehrte Damen und Herren,) – Grund des Schreibens – Details – Bitte / Forderung – Schluss (Mit freundlichen Grüßen).\nUseful phrases:\nIch wende mich an Sie, weil … / Ich möchte mich über … beschweren. / Leider musste ich feststellen, dass … / Ich bitte Sie, … zu … / Ich erwarte eine Erstattung des Betrags. / Für eine baldige Antwort wäre ich Ihnen dankbar. / Ich würde mich freuen, wenn Sie … könnten.\nExample: Sehr geehrte Damen und Herren, ich habe am 3. März bei Ihnen ein Tablet bestellt. Leider ist das Gerät defekt: Der Bildschirm bleibt schwarz. Ich bitte Sie, mir ein neues Gerät zu schicken oder den Kaufpreis zu erstatten. Für eine baldige Antwort wäre ich Ihnen dankbar. Mit freundlichen Grüßen, Bat Erdene",
          "Бүтэц: Betreff (гарчиг) – Anrede (мэндчилгээ: Sehr geehrte Frau …, / Sehr geehrter Herr …, / Sehr geehrte Damen und Herren,) – бичсэн шалтгаан – дэлгэрэнгүй – хүсэлт / шаардлага – төгсгөл (Mit freundlichen Grüßen).\nХэрэгтэй хэллэгүүд:\nIch wende mich an Sie, weil … (Би … учраас танд хандаж байна) / Ich möchte mich über … beschweren. (Би … -ийн талаар гомдол гаргамаар байна.) / Leider musste ich feststellen, dass … (Харамсалтай нь … гэдгийг анзаарсан) / Ich bitte Sie, … zu … / Ich erwarte eine Erstattung des Betrags. (Мөнгөө буцааж олгохыг хүлээж байна.) / Für eine baldige Antwort wäre ich Ihnen dankbar. (Удахгүй хариу өгвөл талархах болно.) / Ich würde mich freuen, wenn Sie … könnten.\nЖишээ: Sehr geehrte Damen und Herren, ich habe am 3. März bei Ihnen ein Tablet bestellt. Leider ist das Gerät defekt: Der Bildschirm bleibt schwarz. Ich bitte Sie, mir ein neues Gerät zu schicken oder den Kaufpreis zu erstatten. Für eine baldige Antwort wäre ich Ihnen dankbar. Mit freundlichen Grüßen, Bat Erdene\n(Орчуулга: Би 3-р сарын 3-нд танай дэлгүүрээс таблет захиалсан. Харамсалтай нь төхөөрөмж гэмтэлтэй: дэлгэц харанхуй хэвээр байна. Надад шинэ төхөөрөмж илгээх эсвэл үнийг буцаан олгохыг хүсье. Удахгүй хариу өгвөл талархах болно.)",
        ),
      ),
      text(
        bi("Speaking: presentation and discussion", "Яриа: илтгэл ба хэлэлцүүлэг"),
        bi(
          "Presentation (about 3–4 minutes): 1. Einleitung: Ich möchte Ihnen heute etwas zum Thema … vorstellen. 2. Eigene Erfahrungen: In meinem Land / Bei uns in der Mongolei … 3. Situation im Heimatland: Anders als in Deutschland … 4. Vor- und Nachteile: Einerseits … andererseits … 5. Meine Meinung: Ich persönlich finde … 6. Schluss: Vielen Dank für Ihre Aufmerksamkeit.\nDiscussion: react to the partner: Da stimme ich zu, weil … Da bin ich anderer Meinung. Zum Beispiel … Wie sehen Sie das? Ask follow-up questions and stay on the topic.\nPractice: Choose one topic (Handy in der Schule, Homeoffice, Klimaschutz, Studiengebühren) and speak 3 minutes without notes; record yourself and check connectors, relative clauses and verb endings.",
          "Илтгэл (3–4 минут орчим): 1. Оршил: Ich möchte Ihnen heute etwas zum Thema … vorstellen. (Өнөөдөр танд … сэдвээр танилцуулъя.) 2. Өөрийн туршлага: In meinem Land / Bei uns in der Mongolei … 3. Эх орны байдал: Anders als in Deutschland … 4. Давуу ба сул тал: Einerseits … andererseits … 5. Миний санал: Ich persönlich finde … 6. Төгсгөл: Vielen Dank für Ihre Aufmerksamkeit. (Анхаарал тавьсанд баярлалаа.)\nХэлэлцүүлэг: хамтрагчийнхаа саналд хариул: Da stimme ich zu, weil … Da bin ich anderer Meinung. Zum Beispiel … Wie sehen Sie das? Нэмэлт асуулт асууж, сэдвээсээ гаръя гэж бүү оролд.\nДасгал: нэг сэдэв сонго (сургуульд гар утас, гэрээс ажиллах, уур амьсгал хамгаалал, сургалтын төлбөр), тэмдэглэлгүйгээр 3 минут ярь; өөрийгөө бичиж аваад холбоос, Relativsatz, үйл үгийн төгсгөлийг шалга.",
        ),
      ),
    ],
    vocabulary: [
      w("sich beschweren über", "зих бэшвээрэн юбэр", "to complain about", "гомдол гаргах"),
      w("der Betreff", "дэр бэтрэфф", "subject line", "гарчиг (имэйлийн)"),
      w("defekt", "дэфэкт", "faulty", "гэмтэлтэй"),
      w("erstatten", "эршттаттэн", "to refund", "буцаан олгох"),
      w("die Erfahrung", "ди эрфаарунг", "experience", "туршлага"),
      w("die Aufmerksamkeit", "ди ауф-мэркзам-кайт", "attention", "анхаарал"),
      w("vorstellen", "фоор-штэллэн", "to present", "танилцуулах"),
      w("persönlich", "пэрзёонлихь", "personally", "хувьдаа"),
      w("die Forderung", "ди фордэрунг", "demand", "шаардлага"),
    ],
    examples: [
      ex("Ich möchte mich über die schlechte Qualität beschweren.", "их мёхьтэ мих юбэр ди шлэхтэ квалитээт бэшвээрэн", "Би чанар муудсан талаар гомдол гаргамаар байна."),
      ex("Ich bitte Sie, den Betrag auf mein Konto zu überweisen.", "их биттэ зии дэн бэтраак ауф майн конто цу юбэр-вайзэн", "Үнийг миний дансанд шилжүүлэхийг хүсэж байна."),
      ex("Ich möchte Ihnen heute etwas über Nomadenkultur vorstellen.", "их мёхьтэ иинэн хойтэ этвас юбэр номаадэн-култуур фоор-штэллэн", "Өнөөдөр танд нүүдэлчин соёлын талаар танилцуулъя."),
      ex("Für eine baldige Antwort wäre ich Ihnen sehr dankbar.", "фюр айнэ бальдигэ антвортт вээрэ их иинэн зээр данкбаар", "Удахгүй хариу өгвөл маш их талархах болно."),
    ],
    quiz: quiz([
      q("q1", bi("Formal greeting for an unknown recipient:", "Үл мэдэгдэх хүлээн авагчид албан мэндчилгээ:"), [g("Hallo!"), g("Sehr geehrte Damen und Herren,"), g("Liebe Freunde,"), g("Hi zusammen,")], 1),
      q("q2", bi("Formal closing:", "Албан төгсгөл:"), [g("Mit freundlichen Grüßen"), g("Tschüss"), g("Bis später"), g("Alles Liebe")], 0),
      q("q3", bi("Ich bitte Sie, mir das Geld ___ erstatten.", "Ich bitte Sie, mir das Geld ___ erstatten."), [g("zu"), g("dass"), g("um"), g("für")], 0),
      q("q4", bi("A presentation opening:", "Илтгэлийн оршил:"), [g("Ich möchte Ihnen heute etwas zum Thema … vorstellen."), g("Wie geht’s?"), g("Ich habe Hunger."), g("Das war alles.")], 0),
    ]),
  },
);

const b2Assessment = lesson(
  "b2-assessment",
  bi("B2 assessment", "B2 түвшний шалгалт"),
  bi("A 10-question quiz covering the whole B2 course.", "B2 хөтөлбөрийг бүхэлд нь хамарсан 10 асуулттай шалгалт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("How to use this test", "Шалгалтыг хэрхэн хэрэглэх вэ"),
        bi(
          "The quiz covers the grammar of the whole B2 level: past subjunctive and als ob, passive with modal verbs and replacements, participial attributes, nominalisation and genitive prepositions, concessive and consecutive connectors, je … desto, Konjunktiv I and indirect speech, Futur II and modal verbs of assumption, advanced relative clauses, Nomen-Verb-Verbindungen and two-part connectors. Take it without notes. For each mistake, return to the lesson of that topic. 60 % or more means you are ready for B2 exam practice; 90 % means you are ready to move on to C1.",
          "Шалгалт нь B2 түвшний бүх дүрмийг хамарна: өнгөрсөн Konjunktiv ба als ob, модалтай Passiv ба орлуулал, причастиал тодотгол, нэр үгжүүлэлт ба Genitiv угтвар, concessive ба consecutive холбоос, je … desto, Konjunktiv I ба дам яриа, Futur II ба таамаглалын модаль, Relativsatz, Nomen-Verb-Verbindungen ба хоёр хэсэгт холбоос. Тэмдэглэлгүйгээр өгнө. Алдаа бүрт тухайн сэдвийн хичээл рүү буц. 60 % ба түүнээс дээш бол B2-ын шалгалтын дасгалд бэлэн; 90 % бол C1 рүү шилжихэд бэлэн.",
        ),
      ),
      text(
        bi("Final tips", "Төгсгөлийн зөвлөмж"),
        bi(
          "Read all the options before you answer. Look for signals: als ob → Konjunktiv II; Er sagt, … → Konjunktiv I; wahrscheinlich / wohl → Futur or modal of assumption; trotz, wegen → genitive; sowohl … → als auch. Keep a notebook of your typical mistakes and review it once a week. Congratulations on finishing the B2 course!",
          "Хариулахаасаа өмнө бүх хувилбарыг унш. Дохио бэлгэдлийг ажигла: als ob → Konjunktiv II; Er sagt, … → Konjunktiv I; wahrscheinlich / wohl → Futur эсвэл таамаглалын модаль; trotz, wegen → Genitiv; sowohl … → als auch. Ердийн алдаануудаа дэвтэрт тэмдэглэж долоо хоногт нэг давт. B2 хөтөлбөрөө дуусгасанд баяр хүргэе!",
        ),
      ),
    ],
    vocabulary: [
      w("die Prüfung", "ди прюфунг", "exam", "шалгалт"),
      w("bestehen", "бэштэээн", "to pass", "тэнцэх"),
      w("die Wiederholung", "ди видэр-хоолунг", "revision", "давтлага"),
      w("der Fehler", "дэр фээлэр", "mistake", "алдаа"),
      w("verbessern", "фэрбэссэрн", "to improve, to correct", "сайжруулах, засах"),
      w("das Ergebnis", "дас эргээбнис", "result", "үр дүн"),
      w("sich vorbereiten auf", "зих фоор-бэрайтэн ауф", "to prepare for", "бэлтгэх"),
      w("das Niveau", "дас нивоо", "level", "түвшин"),
    ],
    examples: [
      ex("Ich habe die Prüfung bestanden, was mich sehr freut.", "их хаабэ ди прюфунг бэштандэн васс мих зээр фройт", "Би шалгалтад тэнцсэн нь намайг маш их баярлуулж байна."),
      ex("Wenn ich mehr gelernt hätte, wäre das Ergebnis besser gewesen.", "вэнн их мээр гэлэрнт хэттэ вээрэ дас эргээбнис бэссэр гэвээзэн", "Илүү их сурсан бол үр дүн илүү сайн байх байсан."),
      ex("Je mehr ich übe, desto sicherer werde ich.", "йээ мээр их юбэ дэсто зихэрэр вэрдэ их", "Хэдий чинээ их дасгал хийнэ төдий чинээ итгэлтэй болно."),
      ex("Sie sagt, sie habe sich gut vorbereitet.", "зи загт зи хаабэ зих гуут фоор-бэрайтэт", "Тэр сайн бэлтгэсэн гэж хэлж байна."),
    ],
    quiz: quiz(
      [
        q("q1", bi("Wenn ich das gewusst ___, wäre ich gekommen.", "Wenn ich das gewusst ___, wäre ich gekommen."), [g("habe"), g("hätte"), g("hatte"), g("würde")], 1),
        q("q2", bi("Er tut so, ___ er krank wäre.", "Er tut so, ___ er krank wäre."), [g("dass"), g("wenn"), g("als ob"), g("weil")], 2),
        q("q3", bi("Die Arbeit ___ bis Freitag erledigt werden.", "Die Arbeit ___ bis Freitag erledigt werden."), [g("muss"), g("lässt"), g("hat"), g("wird sein")], 0),
        q("q4", bi("___ des Regens gingen wir spazieren.", "___ des Regens gingen wir spazieren."), [g("Trotz"), g("Obwohl"), g("Weil"), g("Deshalb")], 0),
        q("q5", bi("Je mehr man übt, ___ besser wird man.", "Je mehr man übt, ___ besser wird man."), [g("so"), g("desto"), g("sodass"), g("als")], 1),
        q("q6", bi("Er sagt, er ___ krank.", "Er sagt, er ___ krank."), [g("ist"), g("sei"), g("wäre sein"), g("war sein")], 1),
        q("q7", bi("Sie ist nicht da. Sie wird wohl krank ___ sein.", "Sie ist nicht da. Sie wird wohl krank ___ sein."), [g("werden"), g("geworden"), g("worden"), g("wurde")], 1),
        q("q8", bi("Das ist das Schönste, ___ ich je gesehen habe.", "Das ist das Schönste, ___ ich je gesehen habe."), [g("das"), g("was"), g("dessen"), g("wer")], 1),
        q("q9", bi("Das Haus, ___ Dach rot ist, gehört meinem Onkel.", "Das Haus, ___ Dach rot ist, gehört meinem Onkel."), [g("dessen"), g("deren"), g("das"), g("dem")], 0),
        q("q10", bi("Der Bewerber kommt nicht ___ Frage.", "Der Bewerber kommt nicht ___ Frage."), [g("zur"), g("in"), g("an"), g("auf der")], 1),
      ],
      60,
    ),
  },
);

const m10 = mod(
  10,
  "wiederholung-und-pruefung-b2",
  bi("Review and B2 exam preparation", "Давтлага ба B2 шалгалтын бэлтгэл"),
  bi("Review of the whole B2 grammar, Erörterung, formal writing, speaking practice and the final assessment.", "B2 дүрмийн бүх давтлага, Erörterung, албан бичиг, ярианы дасгал ба төгсгөлийн шалгалт."),
  [wdh1, wdh2, eroerterung, formellSprechen, b2Assessment],
);

export const germanB2Part2: Module[] = [m6, m7, m8, m9, m10];
