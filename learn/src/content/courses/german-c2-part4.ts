import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C2 (Mastery, Goethe-Zertifikat C2 level), modules 7–8, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 7: The finest points of grammar and punctuation ───────────── */

const m7 = [
  L(
    "gc2-kommasetzung",
    ["Comma rules", "Таслалын дүрэм"],
    ["German commas follow grammar, not breathing: the rules a C2 writer must master.", "Герман таслал амьсгалыг биш хэл зүйг дагадаг: C2 зохиогчийн эзэмших ёстой дүрэм."],
    30,
    [
      T(
        "Obligatory commas",
        "Заавал тавих таслал",
        "German punctuation is grammatical. A comma is obligatory:\n1. Between main clause and subordinate clause: „Ich weiß, dass du recht hast.“ „Als er kam, gingen wir.“\n2. Around relative clauses: „Das Buch, das du mir geliehen hast, ist spannend.“\n3. Between main clauses without „und / oder“: „Es regnete, wir blieben zu Hause.“\n4. Before contrasting conjunctions aber, sondern, doch, jedoch: „Er ist klein, aber stark.“\n5. In lists without und: „Äpfel, Birnen, Pflaumen“.\n6. Around appositions and inserted explanations: „Berlin, die Hauptstadt Deutschlands, …“\n7. With infinitive groups introduced by um, ohne, statt, anstatt, außer, als: „Er ging, ohne sich zu verabschieden.“\n\nNo comma before „und“ and „oder“ joining two words or two subordinate clauses of the same kind, unlike the English Oxford comma.",
        "Герман цэг таслал хэл зүйн шинжтэй. Таслал заавал тавигдана:\n1. Гол өгүүлбэр ба гишүүн өгүүлбэрийн хооронд: „Ich weiß, dass du recht hast.“ „Als er kam, gingen wir.“\n2. Харьцангуй өгүүлбэрийн хоёр талд: „Das Buch, das du mir geliehen hast, ist spannend.“\n3. „und / oder“-гүй гол өгүүлбэрүүдийн хооронд: „Es regnete, wir blieben zu Hause.“\n4. aber, sondern, doch, jedoch зэрэг эсрэгцүүлэх холбоосын өмнө: „Er ist klein, aber stark.“\n5. und-гүй жагсаалтад: „Äpfel, Birnen, Pflaumen“.\n6. Тодотгол хавсралт, оруулсан тайлбарын хоёр талд: „Berlin, die Hauptstadt Deutschlands, …“\n7. um, ohne, statt, anstatt, außer, als-аар эхэлсэн инфинитив бүлэгт: „Er ging, ohne sich zu verabschieden.“ (Тэр баяртай гэлгүй явсан.)\n\nАнгли Оксфордын таслалаас ялгаатай нь хоёр үг эсвэл ижил төрлийн хоёр гишүүн өгүүлбэрийг холбосон „und“, „oder“-ийн өмнө таслал тавихгүй.",
      ),
      T(
        "Optional commas and fine distinctions",
        "Сонголтот таслал ба нарийн ялгаа",
        "Since the reform, some commas are optional (kann-Kommas), for example with simple infinitives: „Er versprach(,) zu kommen.“ — but a comma is recommended for clarity.\n\nThe comma can change meaning:\n• „Er versprach, ihr nicht zu helfen.“ (He promised not to help her.)\n• „Er versprach ihr, nicht zu helfen.“ (He promised her that he wouldn't help.)\n\nAnd the classic joke: „Wir essen jetzt, Opa!“ (We are eating now, Grandpa!) vs. „Wir essen jetzt Opa!“ (We are eating Grandpa now!) — „Satzzeichen können Leben retten.“\n\nOther marks: the semicolon (Semikolon) joins closely related main clauses; the colon (Doppelpunkt) before an explanation or a quotation — after it, a full sentence starts with a capital letter.",
        "Шинэчлэлээс хойш зарим таслал сонголтот (kann-Kommas), жишээ нь энгийн инфинитивтэй: „Er versprach(,) zu kommen.“ — гэхдээ тодорхой байлгахын тулд таслал тавихыг зөвлөдөг.\n\nТаслал утгыг өөрчилж болно:\n• „Er versprach, ihr nicht zu helfen.“ (Тэр түүнд туслахгүй гэж амласан.)\n• „Er versprach ihr, nicht zu helfen.“ (Тэр түүнд (эмэгтэйд) туслахгүй гэж амласан — хэнд амласан нь өөр.)\n\nМөн сонгодог онигоо: „Wir essen jetzt, Opa!“ (Өвөө, бид одоо хоол идэж байна!) ба „Wir essen jetzt Opa!“ (Бид одоо өвөөг идэж байна!) — „Цэг таслал амь аварч чадна.“\n\nБусад тэмдэг: цэгтэй таслал (Semikolon) нягт холбоотой гол өгүүлбэрүүдийг холбоно; хоёр цэг (Doppelpunkt) тайлбар, ишлэлийн өмнө — түүний дараах бүтэн өгүүлбэр том үсгээр эхэлнэ.",
      ),
      N("German quotation marks: „unten – oben“ („…“) in Germany and Austria; Swiss use «Guillemets». Never use the English “…” in a German text.", "Герман хашилт: Герман, Австрид „доор – дээр“ („…“); Швейцарь «Guillemets» хэрэглэдэг. Герман бичвэрт англи “…”-г бүү хэрэглэ."),
    ],
    [
      ["das Komma", "дас комма", "comma", "таслал"],
      ["das Semikolon", "дас зэмикоолон", "semicolon", "цэгтэй таслал"],
      ["der Doppelpunkt", "дэр доппэльпункт", "colon", "хоёр цэг"],
      ["der Nebensatz", "дэр нээбэнзац", "subordinate clause", "гишүүн өгүүлбэр"],
      ["die Apposition", "ди апозициоон", "apposition", "тодотгол хавсралт"],
      ["das Satzzeichen", "дас заццайхэн", "punctuation mark", "цэг таслалын тэмдэг"],
    ],
    [
      ["Das Buch, das du mir geliehen hast, ist spannend.", "дас буух дас ду миир гэлиэн хаст ист шпаннэнт", "Чиний надад зээлүүлсэн ном сонирхолтой байна."],
      ["Er ging, ohne sich zu verabschieden.", "эр гинг оонэ зих цу фэрапшиидэн", "Тэр баяртай гэлгүй явсан."],
      ["Wir essen jetzt, Opa!", "вир эссэн етцт оопа", "Өвөө, бид одоо хоол идэж байна!"],
      ["Satzzeichen können Leben retten.", "заццайхэн кёнэн лээбэн рэттэн", "Цэг таслал амь аварч чадна."],
    ],
    [
      ["Where is the comma obligatory?", "Таслал хаана заавал байх вэ?", ["Ich weiß dass du kommst.", "Ich weiß, dass du kommst.", "Ich, weiß dass du kommst.", "Ich weiß dass, du kommst."], 1],
      ["Comma before „und“ in „Äpfel, Birnen und Pflaumen“?", "„Äpfel, Birnen und Pflaumen“-д „und“-ийн өмнө таслал тавих уу?", ["yes, always", "no", "only in Switzerland", "only in poems"], 1],
      ["Infinitive groups with „ohne … zu“ need…", "„ohne … zu“-тэй инфинитив бүлэгт … хэрэгтэй", ["no comma", "a comma", "a semicolon", "a dash"], 1],
      ["German opening quotation marks are…", "Германы нээх хашилт…", ["at the top “", "at the bottom „", "<<", "'"], 1],
    ],
  ),
  L(
    "gc2-konjunktiv-feinheiten",
    ["Konjunktiv: the fine points", "Konjunktiv: нарийн ширийн"],
    ["Rare forms, irreal comparisons, wishes and the Konjunktiv in formal requests.", "Ховор хэлбэр, бодит бус адилтгал, хүсэл, албан хүсэлт дэх Konjunktiv."],
    30,
    [
      T(
        "Rare strong forms",
        "Ховор хүчтэй хэлбэр",
        "Most speakers use „würde + infinitive“ for Konjunktiv II, but written and educated German still uses the old strong forms, and C2 readers must know them:\n• käme (kommen), ginge (gehen), täte (tun), wüsste (wissen), bräuchte (brauchen), ließe (lassen), hielte (halten), fände (finden), gäbe (geben), läge (liegen), stünde / stände (stehen), hülfe (helfen), stürbe (sterben), würfe (werfen), beföhle (befehlen), schwämme (schwimmen).\n\nSome sound old-fashioned or even funny today (hülfe, schwämme, beföhle) and are replaced by würde-forms. A good writer uses the common strong forms (käme, ginge, wüsste, gäbe) and würde for the rest.\n\nKonjunktiv I is mainly used in reported speech and in fixed expressions: „Es lebe die Freiheit!“, „Man nehme drei Eier“ (recipes), „Gott sei Dank“, „Sei's drum.“",
        "Ихэнх хүмүүс Konjunktiv II-д „würde + инфинитив“ хэрэглэдэг ч бичгийн, боловсролтой герман хэл хуучин хүчтэй хэлбэрийг одоо ч хэрэглэдэг тул C2 уншигч тэдгээрийг мэдэх ёстой:\n• käme (kommen), ginge (gehen), täte (tun), wüsste (wissen), bräuchte (brauchen), ließe (lassen), hielte (halten), fände (finden), gäbe (geben), läge (liegen), stünde / stände (stehen), hülfe (helfen), stürbe (sterben), würfe (werfen), beföhle (befehlen), schwämme (schwimmen).\n\nЗарим нь өнөөдөр хуучинсаг, бүр инээдтэй сонсогддог (hülfe, schwämme, beföhle) тул würde хэлбэрээр солигддог. Сайн зохиогч түгээмэл хүчтэй хэлбэрийг (käme, ginge, wüsste, gäbe), бусдад нь würde хэрэглэдэг.\n\nKonjunktiv I гол төлөв шууд бус ярианд болон тогтсон хэллэгт хэрэглэгддэг: „Es lebe die Freiheit!“ (Эрх чөлөө мандтугай!), „Man nehme drei Eier“ (гурван өндөг авна — жор), „Gott sei Dank“ (Бурханд талархъя), „Sei's drum.“ (За яахав.)",
      ),
      T(
        "Irreal comparisons and wishes",
        "Бодит бус адилтгал ба хүсэл",
        "• als ob / als wenn + Konjunktiv: „Er tut, als ob er nichts wüsste.“\n• als + verb first (more elegant): „Er tut, als wüsste er nichts.“ / „Es sah aus, als hätte es geschneit.“\n• Wishes: „Wenn ich doch mehr Zeit hätte!“ / „Hätte ich doch nur zugehört!“ (If only I had listened!)\n• Almost happened: „Fast wäre ich zu spät gekommen.“\n• Conditions without wenn: „Hätte ich das gewusst, wäre ich gekommen.“ / „Sollten Sie Fragen haben, …“\n• Polite distance: „Ich würde sagen, …“ / „Ich hätte da noch eine Frage.“ / „Das wär's.“ (That's all.)\n\nCareful: in reported speech, when Konjunktiv II replaces an ambiguous Konjunktiv I, it does not mean unreality: „Sie sagten, sie hätten keine Zeit.“ — simply reported.",
        "• als ob / als wenn + Konjunktiv: „Er tut, als ob er nichts wüsste.“ (Тэр юу ч мэдэхгүй юм шиг аашилж байна.)\n• als + үйл үг эхэнд (илүү гоё): „Er tut, als wüsste er nichts.“ / „Es sah aus, als hätte es geschneit.“ (Цас орсон юм шиг харагдаж байв.)\n• Хүсэл: „Wenn ich doch mehr Zeit hätte!“ (Илүү их цаг байсан бол!) / „Hätte ich doch nur zugehört!“ (Сонссон ч болоосой!)\n• Бараг болох байсан: „Fast wäre ich zu spät gekommen.“ (Бараг л хоцрох байлаа.)\n• wenn-гүй нөхцөл: „Hätte ich das gewusst, wäre ich gekommen.“ (Үүнийг мэдсэн бол ирэх байсан.) / „Sollten Sie Fragen haben, …“\n• Эелдэг зай: „Ich würde sagen, …“ / „Ich hätte da noch eine Frage.“ / „Das wär's.“ (Ингээд болоо.)\n\nБолгоомжил: шууд бус ярианд Konjunktiv II нь давхар утгатай Konjunktiv I-ийг орлох үед бодит бус байдлыг илэрхийлэхгүй: „Sie sagten, sie hätten keine Zeit.“ — зүгээр л дамжуулсан.",
      ),
      N("„Man nehme …“ in old recipes and „Es lebe …“ in toasts are among the last living uses of the Konjunktiv I in main clauses.", "Хуучин жор дахь „Man nehme …“, хундага өргөх үг дэх „Es lebe …“ нь гол өгүүлбэр дэх Konjunktiv I-ийн сүүлчийн амьд хэрэглээний нэг."),
    ],
    [
      ["käme", "кээмэ", "would come", "ирэх байсан"],
      ["wüsste", "вүстэ", "would know", "мэдэх байсан"],
      ["gäbe", "гээбэ", "would give / there would be", "өгөх байсан / байх байсан"],
      ["als ob", "альс об", "as if", "юм шиг"],
      ["irreal", "иррэааль", "unreal", "бодит бус"],
      ["Sei's drum.", "зайс друм", "Never mind.", "За яахав."],
    ],
    [
      ["Er tut, als wüsste er nichts.", "эр тууд альс вүстэ эр нихтс", "Тэр юу ч мэдэхгүй юм шиг аашилж байна."],
      ["Hätte ich das gewusst, wäre ich gekommen.", "хэттэ их дас гэвуст вээрэ их гэкоммэн", "Үүнийг мэдсэн бол би ирэх байсан."],
      ["Es lebe die Freiheit!", "эс лээбэ ди фрайхайт", "Эрх чөлөө мандтугай!"],
      ["Fast wäre ich zu spät gekommen.", "фаст вээрэ их цу шпээт гэкоммэн", "Бараг л хоцрох байлаа."],
    ],
    [
      ["Konjunktiv II of „kommen“ (er):", "„kommen“-ий Konjunktiv II (er):", ["kam", "käme", "komme", "kämte"], 1],
      ["„Er tut, als … er krank.“", "„Er tut, als … er krank.“", ["ist", "wäre", "war", "sei gewesen"], 1],
      ["„Man nehme zwei Eier“ is typical of…", "„Man nehme zwei Eier“ юунд түгээмэл вэ?", ["recipes", "contracts", "sports", "news"], 0],
      ["„Hätte ich doch nur zugehört!“ expresses…", "„Hätte ich doch nur zugehört!“ юуг илэрхийлж байна вэ?", ["a regret / wish", "an order", "a fact", "a future plan"], 0],
    ],
  ),
  L(
    "gc2-rektion",
    ["Government: genitive prepositions and verbs", "Удирдлага: Genitiv угтвар ба үйл үг"],
    ["angesichts, hinsichtlich, ungeachtet; sich einer Sache rühmen; and the dative creeping in.", "angesichts, hinsichtlich, ungeachtet; sich einer Sache rühmen; ба Dativ нэвтэрч буй нь."],
    30,
    [
      T(
        "Genitive prepositions",
        "Genitiv угтвар",
        "Formal German uses many prepositions with the genitive:\n• angesichts (in view of), hinsichtlich / bezüglich (regarding), infolge (as a result of), mittels (by means of), anlässlich (on the occasion of), zugunsten (in favour of), aufgrund, anstelle, innerhalb / außerhalb, oberhalb / unterhalb, unweit (not far from), abseits, jenseits / diesseits, kraft (by virtue of), seitens (on the part of), um … willen (for … sake): „um des lieben Friedens willen“.\n• With wegen, trotz, während, statt the genitive is standard in writing, the dative common in speech: „wegen des Wetters“ (written) / „wegen dem Wetter“ (spoken). The book „Der Dativ ist dem Genitiv sein Tod“ by Bastian Sick (2004) made this famous.\n\nIf the genitive is not visible (noun without article in the plural), use the dative: „wegen Bauarbeiten“ is fine, but „wegen Unfällen“ (dative, because „wegen Unfälle“ shows no case).",
        "Албан герман хэл Genitiv-тай олон угтвар хэрэглэдэг:\n• angesichts (... -ыг харгалзан), hinsichtlich / bezüglich (... -ын талаар), infolge (... -ын үр дүнд), mittels (... -ын тусламжтайгаар), anlässlich (... -ын тохиолдлоор), zugunsten (... -ын ашиг тусын тулд), aufgrund, anstelle, innerhalb / außerhalb, oberhalb / unterhalb, unweit (... -аас холгүй), abseits, jenseits / diesseits, kraft (... -ын хүчинд), seitens (... -ын талаас), um … willen (... -ын төлөө): „um des lieben Friedens willen“ (эв найрамдлын төлөө).\n• wegen, trotz, während, statt-тай Genitiv бичгийн стандарт, Dativ ярианд түгээмэл: „wegen des Wetters“ (бичгийн) / „wegen dem Wetter“ (ярианы). Бастиан Зикийн „Der Dativ ist dem Genitiv sein Tod“ (Dativ бол Genitiv-ийн үхэл, 2004) ном үүнийг алдаршуулсан.\n\nGenitiv харагдахгүй бол (олон тоонд тэмдэглэлгүй нэр үг) Dativ хэрэглэ: „wegen Bauarbeiten“ зөв, харин „wegen Unfällen“ (Dativ, учир нь „wegen Unfälle“ тийн ялгалыг харуулахгүй).",
      ),
      T(
        "Verbs with the genitive",
        "Genitiv-тай үйл үг",
        "A few verbs and adjectives still take a genitive object in elevated style:\n• sich (einer Sache) bedienen, erinnern, enthalten (abstain), rühmen (boast), schämen, vergewissern (make sure), annehmen (take care of), bemächtigen (seize).\n• jemanden (einer Sache) beschuldigen / anklagen / verdächtigen / überführen (accuse / charge / suspect / convict).\n• (einer Sache) bedürfen, gedenken (commemorate), harren (await).\n• Adjectives: (einer Sache) bewusst, sicher, würdig, schuldig, müde, mächtig: „Er ist sich der Gefahr bewusst.“ „Sie ist des Deutschen mächtig.“ (She has a command of German.)\n\nIn law and the news: „Er wurde des Mordes angeklagt.“ „Der Opfer wird gedacht.“",
        "Цөөн хэдэн үйл үг, тэмдэг нэр өндөр хэв маягт Genitiv тусагдахуунтай хэвээр:\n• sich (einer Sache) bedienen (ашиглах), erinnern (санах), enthalten (татгалзах), rühmen (гайхуулах), schämen (ичих), vergewissern (итгэлтэй болох), annehmen (анхаарал тавих), bemächtigen (эзлэн авах).\n• jemanden (einer Sache) beschuldigen / anklagen / verdächtigen / überführen (буруутгах / яллах / сэжиглэх / гэм бурууг нь нотлох).\n• (einer Sache) bedürfen (шаардах), gedenken (дурсах), harren (хүлээх).\n• Тэмдэг нэр: (einer Sache) bewusst, sicher, würdig, schuldig, müde, mächtig: „Er ist sich der Gefahr bewusst.“ (Тэр аюулыг ухамсарлаж байна.) „Sie ist des Deutschen mächtig.“ (Тэр герман хэлийг эзэмшсэн.)\n\nХууль, мэдээнд: „Er wurde des Mordes angeklagt.“ (Тэр хүн амины хэргээр яллагдсан.) „Der Opfer wird gedacht.“ (Хохирогчдыг дурсаж байна.)",
      ),
      N("„des Deutschen mächtig sein“ is a classic phrase in job ads and court documents: „Der Bewerber muss der deutschen Sprache in Wort und Schrift mächtig sein.“", "„des Deutschen mächtig sein“ бол ажлын зар, шүүхийн баримтын сонгодог хэллэг: „Өргөдөл гаргагч герман хэлийг аман болон бичгээр эзэмшсэн байх ёстой.“"),
    ],
    [
      ["angesichts", "ангэзихтс", "in view of", "... -ыг харгалзан"],
      ["hinsichtlich", "хинзихтлих", "with regard to", "... -ын талаар"],
      ["anlässlich", "анлэслих", "on the occasion of", "... -ын тохиолдлоор"],
      ["gedenken (+ Gen)", "гэдэнкэн", "to commemorate", "дурсах"],
      ["sich enthalten (+ Gen)", "зих энтхальтэн", "to abstain from", "татгалзах"],
      ["mächtig (+ Gen)", "мэхтих", "having command of", "эзэмшсэн"],
    ],
    [
      ["Angesichts der hohen Kosten wurde das Projekt gestoppt.", "ангэзихтс дэр хоээн костэн вурдэ дас проект гэштоппт", "Өндөр зардлыг харгалзан төслийг зогсоосон."],
      ["Anlässlich des Jubiläums gab es ein Konzert.", "анлэслих дэс юбилээумс гааб эс айн концэрт", "Ойн баярын тохиолдлоор тоглолт болсон."],
      ["Er enthielt sich der Stimme.", "эр энтхиильт зих дэр штиммэ", "Тэр саналаа өгөхөөс татгалзсан."],
      ["Sie ist der deutschen Sprache in Wort und Schrift mächtig.", "зи ист дэр дойчэн шпраахэ ин ворт унт шрифт мэхтих", "Тэр герман хэлийг аман болон бичгээр эзэмшсэн."],
    ],
    [
      ["„… des schlechten Wetters“ (in view of):", "„… des schlechten Wetters“ (харгалзан):", ["Angesichts", "Mit", "Nach", "Seit"], 0],
      ["Written standard: „wegen … Regens“", "Бичгийн стандарт: „wegen … Regens“", ["dem", "des", "den", "der"], 1],
      ["„sich der Stimme enthalten“ means…", "„sich der Stimme enthalten“ гэдэг нь…", ["to sing", "to abstain from voting", "to lose one's voice", "to shout"], 1],
      ["„Er wurde … Betrugs angeklagt.“", "„Er wurde … Betrugs angeklagt.“", ["dem", "des", "den", "die"], 1],
    ],
  ),
  L(
    "gc2-wortbildung",
    ["Word formation: prefixes and compounds", "Үг бүтэц: угтвар ба нийлмэл үг"],
    ["umfahren vs. umfahren, übersetzen vs. übersetzen, and the art of German compounds.", "umfahren ба umfahren, übersetzen ба übersetzen, германы нийлмэл үгийн урлаг."],
    30,
    [
      T(
        "Two-faced prefixes",
        "Хоёр нүүртэй угтвар",
        "The prefixes durch-, über-, um-, unter-, wider-, wieder- can be separable (stressed) or inseparable (unstressed), with different meanings:\n• UMfahren (separable): Er fährt den Baum um. = He knocks the tree down (by driving).\n• umFAHren (inseparable): Er umfährt den Baum. = He drives around the tree.\n• ÜBERsetzen: Der Fährmann setzt uns über. = ferries us across.\n• überSETzen: Sie übersetzt den Roman. = translates.\n• DURCHlesen (read from start to end) vs. durchSCHAUen (see through someone's intentions).\n• UNTERstellen (store something under / take shelter) vs. unterSTELlen (insinuate).\n• WIEderholen (fetch back) vs. wiederHOlen (repeat).\n\nThe Partizip II shows the difference: umgefahren vs. umfahren; übergesetzt vs. übersetzt.",
        "durch-, über-, um-, unter-, wider-, wieder- угтварууд салдаг (өргөлттэй) эсвэл салдаггүй (өргөлтгүй) байж, өөр утгатай болно:\n• UMfahren (салдаг): Er fährt den Baum um. = Тэр машинаараа модыг мөргөж унагав.\n• umFAHren (салдаггүй): Er umfährt den Baum. = Тэр модыг тойрч явав.\n• ÜBERsetzen: Der Fährmann setzt uns über. = гатлага онгоцчин биднийг нөгөө эрэг рүү гаргана.\n• überSETzen: Sie übersetzt den Roman. = романыг орчуулж байна.\n• DURCHlesen (эхнээс нь дуустал унших) ба durchSCHAUen (хэн нэгний санааг ойлгож таних).\n• UNTERstellen (доор нь хадгалах / хоргодох) ба unterSTELlen (далдуур буруутгах).\n• WIEderholen (буцааж авчрах) ба wiederHOlen (давтах).\n\nPartizip II ялгааг харуулна: umgefahren ба umfahren; übergesetzt ба übersetzt.",
      ),
      T(
        "Compounds and derivation",
        "Нийлмэл үг ба дагавар",
        "German builds long compounds (Komposita); the last part decides the gender and the basic meaning:\n• das Haus + die Tür → die Haustür; die Tür + das Haus → das Türhaus (rare).\n• Fugenelemente (linking letters): Arbeit-s-platz, Hund-e-hütte, Sonne-n-schein, Liebe-s-brief.\n• Famous long words: Donaudampfschifffahrtsgesellschaftskapitän (a joke), Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz (a real law in Mecklenburg-Vorpommern, repealed in 2013).\n\nDerivation (Ableitung) changes word class: -ung, -heit, -keit, -schaft, -nis (nouns); -bar, -lich, -ig, -isch, -los, -haft (adjectives); ver-, be-, ent-, zer- (verbs): „zerstören“ (destroy), „entwaffnen“ (disarm), „bemalen“ (paint on), „verschlimmern“ (make worse).\n\nC2 users can understand new compounds instantly and create their own correctly.",
        "Герман хэл урт нийлмэл үг (Komposita) бүтээдэг; сүүлийн хэсэг нь хүйс, үндсэн утгыг шийддэг:\n• das Haus + die Tür → die Haustür (гэрийн хаалга); die Tür + das Haus → das Türhaus (ховор).\n• Fugenelemente (холбох үсэг): Arbeit-s-platz, Hund-e-hütte, Sonne-n-schein, Liebe-s-brief.\n• Алдартай урт үгс: Donaudampfschifffahrtsgesellschaftskapitän (онигоо), Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz (Мекленбург-Форпоммернийн жинхэнэ хууль, 2013 онд хүчингүй болсон).\n\nДагавар (Ableitung) үгийн аймгийг өөрчилнө: -ung, -heit, -keit, -schaft, -nis (нэр); -bar, -lich, -ig, -isch, -los, -haft (тэмдэг нэр); ver-, be-, ent-, zer- (үйл үг): „zerstören“ (сүйтгэх), „entwaffnen“ (зэвсэггүй болгох), „bemalen“ (будах), „verschlimmern“ (дордуулах).\n\nC2 хэрэглэгч шинэ нийлмэл үгийг шууд ойлгож, өөрөө зөв бүтээж чаддаг.",
      ),
      N("Mongolian builds words with suffixes (-гч, -лага, -тай); German uses both prefixes and suffixes. Analysing a long German word from right to left is like analysing a Mongolian word from the root to the endings.", "Монгол хэл дагавараар үг бүтээдэг (-гч, -лага, -тай); герман хэл угтвар, дагаврыг хоёуланг нь хэрэглэдэг. Урт герман үгийг баруунаас зүүн тийш задлах нь монгол үгийг язгуураас нөхцөл рүү задлахтай адил."),
    ],
    [
      ["umfahren (UM-)", "умфаарэн", "to knock over (driving)", "мөргөж унагах"],
      ["umfahren (-FAH-)", "умфаарэн", "to drive around", "тойрч явах"],
      ["durchschauen", "дурхшауэн", "to see through (someone)", "гүнийг нь ойлгох"],
      ["unterstellen (-STEL-)", "унтэрштэллэн", "to insinuate", "далдуур буруутгах"],
      ["das Kompositum", "дас компоозитум", "compound word", "нийлмэл үг"],
      ["die Ableitung", "ди аплайтунг", "derivation", "дагавар үг бүтэц"],
    ],
    [
      ["Er hat das Verkehrsschild umgefahren.", "эр хат дас фэркээрсшильт умгэфаарэн", "Тэр замын тэмдгийг мөргөж унагасан."],
      ["Wir haben den Stau umfahren.", "вир хаабэн дээн штау умфаарэн", "Бид түгжрэлийг тойрч явсан."],
      ["Ich habe seine Absicht sofort durchschaut.", "их хаабэ зайнэ апзихт зофорт дурхшаут", "Би түүний санааг шууд ойлгосон."],
      ["Wollen Sie mir etwa Lügen unterstellen?", "воллэн зи миир этва лүүгэн унтэрштэллэн", "Та намайг худал хэлж байна гэж буруутгах гэж байна уу?"],
    ],
    [
      ["„Sie übersetzt das Buch“ — the prefix über- is…", "„Sie übersetzt das Buch“ — über- угтвар…", ["separable (stressed)", "inseparable (unstressed)", "a separate word", "not a prefix"], 1],
      ["„umgefahren“ means…", "„umgefahren“ гэдэг нь…", ["driven around", "knocked over", "translated", "repeated"], 1],
      ["The gender of a German compound depends on…", "Германы нийлмэл үгийн хүйс … -аас хамаардаг", ["the first part", "the last part", "the longest part", "the speaker"], 1],
      ["„wiederholen“ (stress on -HO-) means…", "„wiederholen“ (-HO- өргөлттэй) гэдэг нь…", ["to fetch back", "to repeat", "to resist", "to hide"], 1],
    ],
  ),
  L(
    "gc2-zweifelsfaelle",
    ["Grammatical doubts (Zweifelsfälle)", "Хэл зүйн эргэлзээтэй тохиолдол"],
    ["Questions even native speakers ask: als/wie, scheinbar/anscheinend, brauchen + zu.", "Эх хэлтэн ч асуудаг асуулт: als/wie, scheinbar/anscheinend, brauchen + zu."],
    30,
    [
      T(
        "Frequent doubts",
        "Түгээмэл эргэлзээ",
        "• als / wie: comparative + als („größer als“), equality + wie („so groß wie“). „größer wie“ is colloquial.\n• scheinbar / anscheinend: scheinbar = only seemingly, not really („Er war nur scheinbar ruhig.“); anscheinend = apparently, probably true („Anscheinend ist niemand zu Hause.“).\n• brauchen + zu: „Du brauchst nicht zu kommen.“ (= you don't have to come) — standard with zu, although „brauchst nicht kommen“ is common in speech.\n• Plurals: die Pizzas / Pizzen (both correct), die Kommas / Kommata, die Themen, die Visa / Visen, die Praktika.\n• Genitive -s: des Euro(s), des Iran(s); proper names: „die Werke Goethes“ / „Goethes Werke“.\n• Adjective endings after „alle / beide / manche“: „alle guten Freunde“, „manche alten Leute“ (also „manche alte Leute“).\n• „Das macht Sinn“ (from English „makes sense“) vs. „Das ergibt Sinn / Das ist sinnvoll“: both are now accepted, but careful writers prefer „ergibt Sinn“.",
        "• als / wie: харьцуулах зэрэг + als („größer als“), тэнцүү + wie („so groß wie“). „größer wie“ бол ярианых.\n• scheinbar / anscheinend: scheinbar = зөвхөн харагдахдаа, үнэндээ биш („Er war nur scheinbar ruhig.“ — Тэр зөвхөн тайван мэт харагдаж байв.); anscheinend = бололтой, магадгүй үнэн („Anscheinend ist niemand zu Hause.“ — Гэрт хэн ч байхгүй бололтой.).\n• brauchen + zu: „Du brauchst nicht zu kommen.“ (= ирэх шаардлагагүй) — zu-тай нь стандарт, гэхдээ ярианд „brauchst nicht kommen“ түгээмэл.\n• Олон тоо: die Pizzas / Pizzen (хоёулаа зөв), die Kommas / Kommata, die Themen, die Visa / Visen, die Praktika.\n• Genitiv -s: des Euro(s), des Iran(s); хүний нэр: „die Werke Goethes“ / „Goethes Werke“.\n• „alle / beide / manche“-ийн дараах тэмдэг нэрийн нөхцөл: „alle guten Freunde“, „manche alten Leute“ (мөн „manche alte Leute“).\n• „Das macht Sinn“ (англи „makes sense“-ээс) ба „Das ergibt Sinn / Das ist sinnvoll“: хоёулаа одоо зөвшөөрөгдсөн ч болгоомжтой зохиогчид „ergibt Sinn“-ийг илүүд үздэг.",
      ),
      T(
        "Where to check",
        "Хаанаас шалгах вэ",
        "When in doubt, professional writers check:\n• Duden, Band 9: „Das Wörterbuch der sprachlichen Zweifelsfälle“.\n• duden.de and the free online dictionary DWDS (Digitales Wörterbuch der deutschen Sprache, dwds.de), which shows real usage in texts over time.\n• Grammis (Leibniz-Institut für Deutsche Sprache, Mannheim).\n\nA C2 attitude: language has norms, but also variation. The question is often not „richtig oder falsch?“ but „angemessen in welchem Kontext?“ — in an academic paper, in an e-mail, in a chat.",
        "Эргэлзвэл мэргэжлийн зохиогчид шалгадаг:\n• Duden, 9-р боть: „Das Wörterbuch der sprachlichen Zweifelsfälle“ (Хэлний эргэлзээтэй тохиолдлын толь).\n• duden.de болон текст дэх бодит хэрэглээг цаг хугацааны явцад харуулдаг үнэгүй онлайн толь DWDS (Digitales Wörterbuch der deutschen Sprache, dwds.de).\n• Grammis (Мангейм дахь Лейбницийн Герман хэлний хүрээлэн).\n\nC2 хандлага: хэлэнд хэм хэмжээ ч бий, хувилбар ч бий. Асуулт ихэвчлэн „зөв үү, буруу юу?“ биш, „аль нөхцөлд тохиромжтой вэ?“ — эрдэм шинжилгээний ажилд, имэйлд, чатад.",
      ),
      N("„scheinbar“ for „anscheinend“ is one of the most common mistakes even in German newspapers. Using the difference correctly marks you as an expert.", "„anscheinend“-ийн оронд „scheinbar“ хэрэглэх нь Германы сонинд хүртэл хамгийн түгээмэл алдааны нэг. Ялгааг зөв хэрэглэх нь таныг мэргэжилтэн гэдгийг харуулна."),
    ],
    [
      ["der Zweifelsfall", "дэр цвайфэльсфаль", "case of doubt", "эргэлзээтэй тохиолдол"],
      ["scheinbar", "шайнбаар", "seemingly (not really)", "зөвхөн харагдахдаа"],
      ["anscheinend", "аншайнэнт", "apparently", "бололтой"],
      ["sinnvoll", "зинфоль", "sensible, meaningful", "утга учиртай"],
      ["die Variante", "ди вариантэ", "variant", "хувилбар"],
      ["angemessen", "ангэмэссэн", "appropriate", "тохиромжтой"],
    ],
    [
      ["Er ist zwei Jahre älter als ich.", "эр ист цвай яарэ эльтэр альс их", "Тэр надаас хоёр насаар ах."],
      ["Anscheinend hat der Zug Verspätung.", "аншайнэнт хат дэр цуук фэршпээтунг", "Галт тэрэг хоцорч байгаа бололтой."],
      ["Du brauchst heute nicht zu arbeiten.", "ду браухст хойтэ нихт цу арбайтэн", "Чи өнөөдөр ажиллах шаардлагагүй."],
      ["Das ergibt durchaus Sinn.", "дас эргиипт дурхаус зин", "Энэ бүрэн утга учиртай."],
    ],
    [
      ["Correct standard German:", "Зөв стандарт герман хэл:", ["größer wie ich", "größer als ich", "größer dann ich", "größer so ich"], 1],
      ["„Er war nur … freundlich“ (seemingly, not really):", "„Er war nur … freundlich“ (харагдахдаа л, үнэндээ биш):", ["anscheinend", "scheinbar", "offenbar", "wahrscheinlich"], 1],
      ["Standard: „Du brauchst nicht … kommen.“", "Стандарт: „Du brauchst nicht … kommen.“", ["zu", "—", "um", "für"], 0],
      ["DWDS is…", "DWDS бол…", ["a TV channel", "a digital dictionary of German", "a grammar exam", "a university"], 1],
    ],
  ),
];

/* ───────────── Module 8: Pronunciation, social varieties and language change ───────────── */

const m8 = [
  L(
    "gc2-aussprache-norm",
    ["Standard pronunciation in detail", "Стандарт дуудлагын нарийн ширийн"],
    ["Vowel length, ich- and ach-Laut, the R, final devoicing and the glottal stop.", "Эгшгийн урт, ich- ба ach-авиа, R, төгсгөлийн хатуурал, хоолойн зогсолт."],
    30,
    [
      T(
        "Vowels and consonants",
        "Эгшиг ба гийгүүлэгч",
        "• Vowel length changes meaning: Staat (state) – Stadt (city), Miete (rent) – Mitte (middle), Höhle (cave) – Hölle (hell), Bett – Beet. Mongolian distinguishes long vowels too (ал – аал), which helps you!\n• ü and ö: ü like Mongolian ү, but with more rounded lips; ö close to ө. Contrast: Tür – Tier – Tor, schön – schon.\n• ich-Laut [ç] after e, i, ä, ö, ü, ei, eu and consonants: ich, Milch, leicht. ach-Laut [x] after a, o, u, au: Bach, Loch, Buch, auch — close to Mongolian х.\n• R: in standard German usually a uvular R at the back of the throat; after vowels it becomes vowel-like: „Lehrer“ sounds like [ˈleːʁɐ], „Uhr“ almost [uːɐ]. A rolled tongue-tip R (as in Mongolian) is also accepted, especially in the south.\n• Auslautverhärtung (final devoicing): b, d, g at the end of a syllable sound like p, t, k: Hund [hʊnt], Tag [taːk], gelb [ɡɛlp].",
        "• Эгшгийн урт утгыг өөрчилнө: Staat (улс) – Stadt (хот), Miete (түрээс) – Mitte (дунд), Höhle (агуй) – Hölle (там), Bett (ор) – Beet (цэцгийн мандал). Монгол хэл ч урт эгшгийг ялгадаг (ал – аал) нь танд тусална!\n• ü ба ö: ü нь монгол ү шиг, гэхдээ уруулаа илүү дугуйлна; ö нь ө-тэй ойр. Харьцуул: Tür – Tier – Tor, schön – schon.\n• ich-авиа [ç] e, i, ä, ö, ü, ei, eu болон гийгүүлэгчийн дараа: ich, Milch, leicht. ach-авиа [x] a, o, u, au-гийн дараа: Bach, Loch, Buch, auch — монгол х-тэй ойр.\n• R: стандарт герман хэлэнд ихэвчлэн хоолойн ард гардаг хэлний жижгийн R; эгшгийн дараа эгшиг шиг болно: „Lehrer“ [ˈleːʁɐ] шиг, „Uhr“ бараг [uːɐ]. Хэлний үзүүрийн чичиргээт R (монгол шиг) ч зөвшөөрөгдөнө, ялангуяа өмнөд нутагт.\n• Auslautverhärtung (төгсгөлийн хатуурал): үеийн төгсгөлийн b, d, g нь p, t, k шиг дуудагдана: Hund [hʊnt], Tag [taːk], gelb [ɡɛlp].",
      ),
      T(
        "The glottal stop and other details",
        "Хоолойн зогсолт ба бусад нарийн зүйл",
        "• Glottal stop (Knacklaut, [ʔ]): before every word or stem that begins with a vowel: „ver|ein|en“ [fɛɐ̯ˈʔaɪ̯nən], „die |Uhr“, „be|achten“. Without it, German sounds „French“ or foreign. Mongolians often link words („die_Uhr“) — practise separating them.\n• -ig at the end: [ɪç] in standard German: König [ˈkøːnɪç], wenig, zwanzig (in the south often [ɪk]).\n• sp-, st- at the beginning of a stem: [ʃp], [ʃt]: Sport, Stadt, verstehen — but [sp], [st] inside a stem: Wespe, Fenster, ist.\n• -en at the end of words is often reduced: „haben“ [ˈhaːbn̩], „machen“ [ˈmaxn̩].\n• v is usually [f] (Vater, von), but [v] in loanwords (Vase, Klavier).\n\nThe reading column in this course gives approximate Cyrillic. For the exact norm, use a pronunciation dictionary (Duden Band 6) or listen to newsreaders on the Tagesschau.",
        "• Хоолойн зогсолт (Knacklaut, [ʔ]): эгшгээр эхэлсэн үг, язгуур бүрийн өмнө: „ver|ein|en“, „die |Uhr“, „be|achten“. Түүнгүйгээр герман хэл „франц“ эсвэл харийн сонсогдоно. Монголчууд үгсийг ихэвчлэн холбож дууддаг („die_Uhr“) — салгаж дадлага хий.\n• Төгсгөлийн -ig: стандарт герман хэлэнд [ɪç]: König [ˈkøːnɪç], wenig, zwanzig (өмнөд нутагт ихэвчлэн [ɪk]).\n• Язгуурын эхэнд sp-, st-: [ʃp], [ʃt]: Sport, Stadt, verstehen — харин язгуурын дотор [sp], [st]: Wespe, Fenster, ist.\n• Үгийн төгсгөлийн -en ихэвчлэн богиносно: „haben“ [ˈhaːbn̩], „machen“ [ˈmaxn̩].\n• v ихэвчлэн [f] (Vater, von), харь үгэнд [v] (Vase, Klavier).\n\nЭнэ сургалтын уншлагын багана ойролцоо кирилл үсгээр өгдөг. Яг хэм хэмжээг дуудлагын толь (Duden 6-р боть)-оос эсвэл Tagesschau-гийн мэдээ уншигчдыг сонсож мэд.",
      ),
      N("Record yourself reading the pairs Staat–Stadt, Miete–Mitte, Höhle–Hölle and compare with a native recording. Vowel length is the biggest pronunciation win for Mongolian speakers.", "Staat–Stadt, Miete–Mitte, Höhle–Hölle хосуудыг уншиж бичлэг хийгээд эх хэлтний бичлэгтэй харьцуул. Эгшгийн урт бол монгол хэлтэй хүмүүсийн дуудлагын хамгийн том ахиц."),
    ],
    [
      ["die Aussprache", "ди аусшпраахэ", "pronunciation", "дуудлага"],
      ["der Vokal", "дэр вокаль", "vowel", "эгшиг"],
      ["der Knacklaut", "дэр кнаклаут", "glottal stop", "хоолойн зогсолт"],
      ["die Auslautverhärtung", "ди ауслаутфэрхэртунг", "final devoicing", "төгсгөлийн хатуурал"],
      ["die Betonung", "ди бэтоонунг", "stress", "өргөлт"],
      ["deutlich", "дойтлих", "clear(ly)", "тодорхой"],
    ],
    [
      ["Der Staat ist nicht die Stadt.", "дэр штаат ист нихт ди штат", "Улс бол хот биш."],
      ["Die Miete in der Mitte der Stadt ist hoch.", "ди миитэ ин дэр миттэ дэр штат ист хоох", "Хотын төвийн түрээс өндөр."],
      ["Der König wohnte in einer Höhle, nicht in der Hölle.", "дэр кёониих воонтэ ин айнэр хёолэ нихт ин дэр хёллэ", "Хаан тамд биш, агуйд амьдардаг байжээ."],
      ["Sprechen Sie bitte langsam und deutlich.", "шпрэхэн зи биттэ лангзаам унт дойтлих", "Удаан, тод ярина уу."],
    ],
    [
      ["„Staat“ and „Stadt“ differ in…", "„Staat“ ба „Stadt“ … -аараа ялгаатай", ["vowel length", "the first consonant", "stress only", "nothing"], 0],
      ["„Tag“ is pronounced with a final…", "„Tag“-ийн төгсгөл … дуудагдана", ["[g]", "[k]", "[x]", "[ç]"], 1],
      ["„ich“ has which sound?", "„ich“ ямар авиатай вэ?", ["ach-Laut [x]", "ich-Laut [ç]", "[k]", "[ʃ]"], 1],
      ["The glottal stop occurs…", "Хоолойн зогсолт … гардаг", ["before vowel-initial words and stems", "only at the end of sentences", "only in dialects", "never"], 0],
    ],
  ),
  L(
    "gc2-intonation",
    ["Intonation and emphasis", "Аялга ба онцлол"],
    ["Sentence melody, contrastive stress and what intonation says about attitude.", "Өгүүлбэрийн аялга, эсрэгцүүлэх өргөлт, аялга хандлагын тухай юу хэлдэг вэ."],
    30,
    [
      T(
        "Sentence melody",
        "Өгүүлбэрийн аялга",
        "• Statements and W-questions: falling at the end: „Ich komme morgen. ↘“ „Wann kommst du? ↘“ (A rising W-question sounds extra friendly or asks for repetition.)\n• Yes/no questions: rising: „Kommst du morgen? ↗“\n• Unfinished clauses, lists: level or slightly rising until the last item.\n\nThe main stress (Satzakzent) normally falls on the new, most important information, usually towards the end: „Ich fahre morgen nach BERlin.“\n\nMongolian intonation is generally flatter; German needs more contrast between stressed and unstressed syllables. Exaggerate in practice.",
        "• Хүүрнэх өгүүлбэр, W-асуулт: төгсгөлд унах: „Ich komme morgen. ↘“ „Wann kommst du? ↘“ (Өсөх W-асуулт илүү найрсаг сонсогдох эсвэл давтахыг хүснэ.)\n• Тийм/үгүй асуулт: өсөх: „Kommst du morgen? ↗“\n• Дуусаагүй өгүүлбэр, жагсаалт: сүүлийн зүйл хүртэл тэгш эсвэл бага зэрэг өсөх.\n\nГол өргөлт (Satzakzent) ихэвчлэн шинэ, хамгийн чухал мэдээлэл дээр, ихэвчлэн төгсгөл рүү унана: „Ich fahre morgen nach BERlin.“\n\nМонгол аялга ерөнхийдөө илүү тэгш; герман хэлэнд өргөлттэй, өргөлтгүй үеийн хооронд илүү ялгаа хэрэгтэй. Дадлагадаа хэтрүүл.",
      ),
      T(
        "Contrastive stress",
        "Эсрэгцүүлэх өргөлт",
        "Moving the stress changes the message:\n• „ICH habe das nicht gesagt.“ (Someone else said it.)\n• „Ich habe DAS nicht gesagt.“ (I said something else.)\n• „Ich habe das nicht geSAGT.“ (I wrote it / implied it.)\n• „Ich HAbe das nicht gesagt!“ (Contradicting: I did NOT say it!)\n\nAttitude also lives in intonation: „Na toll.“ with flat, low melody = irony; „Na TOLL!“ with high rising peak = enthusiasm. A long, rising-falling „Ja-a?“ means doubt.\n\nIn the C2 listening test, intonation often decides whether a speaker agrees, doubts or is ironic.",
        "Өргөлтийг шилжүүлэх нь мессежийг өөрчилнө:\n• „ICH habe das nicht gesagt.“ (Өөр хүн хэлсэн.)\n• „Ich habe DAS nicht gesagt.“ (Би өөр юм хэлсэн.)\n• „Ich habe das nicht geSAGT.“ (Би бичсэн / сануулсан.)\n• „Ich HAbe das nicht gesagt!“ (Эсэргүүцэх: Би ҮНЭХЭЭР хэлээгүй!)\n\nХандлага ч аялгад оршдог: тэгш, нам аялгатай „Na toll.“ = ёгт; өндөр өсөх оргилтой „Na TOLL!“ = урам. Урт, өсөөд унах „Ja-a?“ эргэлзээг илэрхийлнэ.\n\nC2 сонсголын шалгалтад ярьж буй хүн зөвшөөрч байна уу, эргэлзэж байна уу, ёгтолж байна уу гэдгийг ихэвчлэн аялга шийддэг.",
      ),
      N("Shadowing: play a 30-second clip of a German podcast, pause and repeat it exactly with the same melody. Ten minutes a day changes your intonation within weeks.", "Дагаж хэлэх (Shadowing): Герман подкастын 30 секундийн хэсгийг тоглуулж, зогсоогоод яг ижил аялгаар давт. Өдөрт арван минут дадлага хийвэл хэдэн долоо хоногийн дотор аялга тань өөрчлөгдөнө."),
    ],
    [
      ["die Intonation", "ди интонациоон", "intonation", "аялга"],
      ["die Satzmelodie", "ди зацмэлодии", "sentence melody", "өгүүлбэрийн аялга"],
      ["steigend", "штайгэнт", "rising", "өсөх"],
      ["fallend", "фаллэнт", "falling", "унах"],
      ["der Kontrastakzent", "дэр контрастакцэнт", "contrastive stress", "эсрэгцүүлэх өргөлт"],
      ["nachsprechen", "наахшпрэхэн", "to repeat after", "дагаж хэлэх"],
    ],
    [
      ["Kommst du morgen?", "комст ду моргэн", "Чи маргааш ирэх үү?"],
      ["ICH habe das nicht gesagt.", "их хаабэ дас нихт гэзаакт", "Үүнийг БИ хэлээгүй."],
      ["Ich fahre morgen nach Berlin.", "их фаарэ моргэн наах бэрлиин", "Би маргааш Берлин рүү явна."],
      ["Sprechen Sie mir bitte nach.", "шпрэхэн зи миир биттэ наах", "Миний араас давтаж хэлнэ үү."],
    ],
    [
      ["Yes/no questions in German usually end…", "Герман хэлэнд тийм/үгүй асуулт ихэвчлэн … төгсдөг", ["falling", "rising", "flat", "with a whisper"], 1],
      ["„ICH habe das nicht gesagt“ implies…", "„ICH habe das nicht gesagt“ юуг илтгэж байна вэ?", ["someone else said it", "I wrote it", "I said something else", "nobody said anything"], 0],
      ["Flat, low „Na toll.“ usually signals…", "Тэгш, нам „Na toll.“ ихэвчлэн юуг илтгэдэг вэ?", ["enthusiasm", "irony", "a question", "a greeting"], 1],
      ["The main sentence stress usually falls on…", "Өгүүлбэрийн гол өргөлт ихэвчлэн … унадаг", ["the article", "the new, important information", "the first word", "the subject pronoun"], 1],
    ],
  ),
  L(
    "gc2-soziolekte",
    ["Social varieties: Kiezdeutsch, jargon and officialese", "Нийгмийн хувилбар: Kiezdeutsch, мэргэжлийн хэллэг, албан газрын хэл"],
    ["How age, profession and neighbourhood shape the way Germans speak.", "Нас, мэргэжил, хороолол германчуудын ярианд хэрхэн нөлөөлдөг вэ."],
    30,
    [
      T(
        "Kiezdeutsch and multiethnic youth language",
        "Kiezdeutsch ба олон үндэстний залуучуудын хэл",
        "In multicultural city neighbourhoods (Kiez in Berlin), young people of all backgrounds have developed a style linguists call „Kiezdeutsch“ (Heike Wiese, 2012):\n• „Lass ma Kino gehen!“ (without „ins“)\n• „Ich bin Bahnhof.“ (= ich bin am Bahnhof)\n• „Musst du Ausweis zeigen.“ (verb first, no article)\n• new particles: „so“, „isch schwör“, „lan“, „yalla“ (from Turkish and Arabic).\n\nLinguists argue that Kiezdeutsch is not „bad German“ but a new dialect with its own rules. Critics fear it hinders educational success. A C2 learner should recognise it in films (e.g. „Fack ju Göhte“, 2013) and music (German rap), and know that it is a register, not the standard.",
        "Олон соёлт хотын хорооллуудад (Берлиний Kiez) янз бүрийн гарал үүсэлтэй залуучууд хэл шинжээчдийн „Kiezdeutsch“ гэж нэрлэсэн хэв маягийг хөгжүүлсэн (Хайке Визе, 2012):\n• „Lass ma Kino gehen!“ („ins“-гүй)\n• „Ich bin Bahnhof.“ (= ich bin am Bahnhof)\n• „Musst du Ausweis zeigen.“ (үйл үг эхэнд, тэмдэглэлгүй)\n• шинэ сул үг: „so“, „isch schwör“ (тангараглая), „lan“, „yalla“ (турк, араб хэлнээс).\n\nХэл шинжээчид Kiezdeutsch нь „муу герман хэл“ биш, өөрийн дүрэмтэй шинэ аялга гэж үздэг. Шүүмжлэгчид боловсролын амжилтад саад болно гэж айдаг. C2 суралцагч үүнийг кино („Fack ju Göhte“, 2013), хөгжмөөс (герман рэп) таньж, стандарт биш, хэв маяг гэдгийг мэдэх ёстой.",
      ),
      T(
        "Professional jargon",
        "Мэргэжлийн хэллэг",
        "Every profession has its Fachjargon:\n• Medicine: „Der Patient ist kreislaufstabil.“ „Verdacht auf Fraktur.“ „Wir machen ein großes Blutbild.“\n• IT: „Der Server ist down.“ „Wir müssen das deployen.“ „Kannst du das mal debuggen?“ (heavy English)\n• Bureaucracy (Beamtendeutsch): „Die Angelegenheit befindet sich in Bearbeitung.“ „Wird zuständigkeitshalber weitergeleitet.“ — the most famous example: „raumübergreifendes Großgrün“ for a tree.\n• Sports: „Der Stürmer hat den Ball über die Linie gedrückt.“\n\nC2 competence means switching between these registers and translating jargon for outsiders („Das heißt auf Deutsch: …“ — a German idiom meaning „in plain language“).",
        "Мэргэжил бүр өөрийн хэллэгтэй (Fachjargon):\n• Анагаах ухаан: „Der Patient ist kreislaufstabil.“ (Өвчтөний цусны эргэлт тогтвортой.) „Verdacht auf Fraktur.“ (Хугарал сэжиглэж байна.) „Wir machen ein großes Blutbild.“ (Цусны дэлгэрэнгүй шинжилгээ хийнэ.)\n• Мэдээллийн технологи: „Der Server ist down.“ „Wir müssen das deployen.“ „Kannst du das mal debuggen?“ (англи үг их)\n• Хүнд суртал (Beamtendeutsch): „Die Angelegenheit befindet sich in Bearbeitung.“ (Асуудал шийдвэрлэгдэж байна.) „Wird zuständigkeitshalber weitergeleitet.“ (Харьяаллын дагуу шилжүүлэв.) — хамгийн алдартай жишээ: модыг „raumübergreifendes Großgrün“ (орон зайг хамарсан том ногоон) гэх.\n• Спорт: „Der Stürmer hat den Ball über die Linie gedrückt.“\n\nC2 чадвар гэдэг нь эдгээр хэв маягийн хооронд шилжиж, гадны хүнд мэргэжлийн хэллэгийг орчуулах („Das heißt auf Deutsch: …“ — „энгийн хэлээр хэлбэл“ гэсэн герман хэлц).",
      ),
      N("„Das heißt auf gut Deutsch …“ introduces a blunt, plain version: „Auf gut Deutsch: Das Projekt ist gescheitert.“", "„Das heißt auf gut Deutsch …“ шулуун, энгийн хувилбарыг оруулна: „Энгийнээр хэлбэл: төсөл бүтэлгүйтсэн.“"),
    ],
    [
      ["der Soziolekt", "дэр зоциолэкт", "social variety of language", "нийгмийн хэлний хувилбар"],
      ["der Jargon", "дэр жаргоон", "jargon", "мэргэжлийн хэллэг"],
      ["die Angelegenheit", "ди ангэлээгэнхайт", "matter, affair", "асуудал, хэрэг"],
      ["zuständig", "цуштэндих", "responsible (authority)", "харьяалах, хариуцсан"],
      ["weiterleiten", "вайтэрлайтэн", "to forward", "дамжуулах"],
      ["auf gut Deutsch", "ауф гуут дойч", "in plain language", "энгийнээр хэлбэл"],
    ],
    [
      ["Lass ma Kino gehen!", "лас ма кино гээн", "Кино руу явъя! (Kiezdeutsch)"],
      ["Ihre Angelegenheit befindet sich in Bearbeitung.", "иирэ ангэлээгэнхайт бэфиндэт зих ин бэарбайтунг", "Таны асуудал шийдвэрлэгдэж байна."],
      ["Dafür bin ich leider nicht zuständig.", "дафүүр бин их ляйдэр нихт цуштэндих", "Харамсалтай нь би үүнийг хариуцдаггүй."],
      ["Auf gut Deutsch: Das Projekt ist gescheitert.", "ауф гуут дойч дас проект ист гэшайтэрт", "Энгийнээр хэлбэл: төсөл бүтэлгүйтсэн."],
    ],
    [
      ["„Kiezdeutsch“ is described by many linguists as…", "Олон хэл шинжээч „Kiezdeutsch“-ийг … гэж тодорхойлдог", ["simply wrong German", "a new dialect with its own rules", "a foreign language", "Old High German"], 1],
      ["„zuständig“ means…", "„zuständig“ гэдэг нь…", ["responsible / in charge", "standing", "happy", "closed"], 0],
      ["„raumübergreifendes Großgrün“ is a parody of…", "„raumübergreifendes Großgrün“ юуны элэглэл вэ?", ["youth language", "officialese", "medical jargon", "poetry"], 1],
      ["„auf gut Deutsch“ means…", "„auf gut Deutsch“ гэдэг нь…", ["in good German grammar", "in plain language", "in a German dialect", "politely"], 1],
    ],
  ),
  L(
    "gc2-sprachwandel",
    ["Language change: is German dying?", "Хэлний өөрчлөлт: герман хэл үхэж байна уу?"],
    ["The genitive, weil + main clause, anglicisms — decline or development?", "Genitiv, weil + гол өгүүлбэр, англи үг — уналт уу, хөгжил үү?"],
    30,
    [
      T(
        "Changes in progress",
        "Явагдаж буй өөрчлөлт",
        "Linguists observe several changes in contemporary German:\n• The genitive is retreating in speech: „das Auto von meinem Vater“ instead of „das Auto meines Vaters“; dative after wegen.\n• „weil“ with main-clause word order in speech: „weil — ich hab keine Zeit“. Linguists explain it as a new function: it gives an independent justification.\n• Strong verbs becoming weak: backen (buk → backte), melken (molk → melkte); in progress: „gesendet / gesandt“.\n• Präteritum disappearing in southern speech in favour of the Perfekt (except war, hatte and modals).\n• Anglicisms: Meeting, Feedback, downloaden — and Denglisch structures like „Das macht Sinn“, „in 2026“ (instead of „im Jahr 2026“ or simply „2026“).\n• New words: every Duden edition adds thousands (recent examples: „Klimakleber“, „Doomscrolling“, „Gendersternchen“).",
        "Хэл шинжээчид орчин үеийн герман хэлэнд хэд хэдэн өөрчлөлтийг ажигладаг:\n• Ярианд Genitiv ухарч байна: „das Auto meines Vaters“-ийн оронд „das Auto von meinem Vater“; wegen-ий дараа Dativ.\n• Ярианд гол өгүүлбэрийн дараалалтай „weil“: „weil — ich hab keine Zeit“. Хэл шинжээчид үүнийг шинэ үүрэг гэж тайлбарладаг: бие даасан үндэслэл өгдөг.\n• Хүчтэй үйл үг сул болж байна: backen (buk → backte), melken (molk → melkte); явагдаж буй: „gesendet / gesandt“.\n• Өмнөд нутгийн ярианд Präteritum алга болж, Perfekt давамгайлж байна (war, hatte, модаль үйл үгээс бусад).\n• Англи үг: Meeting, Feedback, downloaden — мөн „Das macht Sinn“, „in 2026“ („im Jahr 2026“ эсвэл зүгээр „2026“-ийн оронд) зэрэг Denglisch бүтэц.\n• Шинэ үгс: Duden-ий хэвлэл бүр олон мянгыг нэмдэг (сүүлийн үеийн жишээ: „Klimakleber“, „Doomscrolling“, „Gendersternchen“).",
      ),
      T(
        "Decline or development?",
        "Уналт уу, хөгжил үү?",
        "Two positions:\n• Sprachkritik / Sprachpflege (language criticism, e.g. Bastian Sick, the Verein Deutsche Sprache): change is decline; standards must be defended; too many anglicisms threaten German.\n• Descriptive linguistics: languages always change; Old High German had more cases than today, and nobody calls Luther's German a decline of Middle High German. Change is normal and often systematic.\n\nThe interesting question for a C2 user is not „Is this wrong?“ but „In which register is this accepted?“ — „weil ich hab keine Zeit“ is fine in a WhatsApp message, wrong in an exam essay.\n\nDiscussion topic: „Sollte der Staat die deutsche Sprache vor Anglizismen schützen, wie Frankreich es mit dem Französischen versucht?“",
        "Хоёр байр суурь:\n• Sprachkritik / Sprachpflege (хэлний шүүмж, хэл хамгаалал, жишээ нь Бастиан Зик, Verein Deutsche Sprache): өөрчлөлт бол уналт; хэм хэмжээг хамгаалах ёстой; хэт олон англи үг герман хэлэнд аюул учруулдаг.\n• Тодорхойлох хэл шинжлэл: хэл үргэлж өөрчлөгддөг; эртний дээд герман хэл өнөөдрийнхөөс олон тийн ялгалтай байсан бөгөөд Лютерийн герман хэлийг дундад дээд германы уналт гэж хэн ч нэрлэдэггүй. Өөрчлөлт хэвийн бөгөөд ихэвчлэн системтэй.\n\nC2 хэрэглэгчийн сонирхолтой асуулт бол „Энэ буруу юу?“ биш, „Энэ аль хэв маягт хүлээн зөвшөөрөгддөг вэ?“ — „weil ich hab keine Zeit“ WhatsApp мессежид зүгээр, шалгалтын эссэд буруу.\n\nХэлэлцүүлгийн сэдэв: „Франц франц хэлийг хамгаалах гэж оролддог шиг төр герман хэлийг англи үгнээс хамгаалах ёстой юу?“",
      ),
      N("Mongolian also changes: Cyrillic since the 1940s, the revival of the traditional script, many Russian and now English loanwords. Comparing both languages makes a rich C2 essay.", "Монгол хэл ч өөрчлөгддөг: 1940-өөд оноос кирилл, монгол бичгийн сэргэлт, олон орос, одоо англи харь үг. Хоёр хэлийг харьцуулах нь баялаг C2 эссэ болно."),
    ],
    [
      ["der Sprachwandel", "дэр шпраахвандэль", "language change", "хэлний өөрчлөлт"],
      ["der Verfall", "дэр фэрфаль", "decline, decay", "уналт, доройтол"],
      ["die Entwicklung", "ди энтвиклунг", "development", "хөгжил"],
      ["die Sprachpflege", "ди шпраахпфлээгэ", "language cultivation", "хэл хамгаалал"],
      ["beschreibend", "бэшрайбэнт", "descriptive", "тодорхойлох"],
      ["sich durchsetzen", "зих дурхзэцэн", "to prevail, to catch on", "давамгайлах, нэвтрэх"],
    ],
    [
      ["Der Genitiv ist in der gesprochenen Sprache auf dem Rückzug.", "дэр гээнитииф ист ин дэр гэшпрохэнэн шпраахэ ауф дэм рүкцуук", "Ярианы хэлэнд Genitiv ухарч байна."],
      ["Ist das Sprachverfall oder normale Entwicklung?", "ист дас шпраахфэрфаль оодэр нормаалэ энтвиклунг", "Энэ хэлний уналт уу, эсвэл ердийн хөгжил үү?"],
      ["Viele Anglizismen haben sich durchgesetzt.", "фиилэ англицисмэн хаабэн зих дурхгэзэцт", "Олон англи үг нэвтэрсэн."],
      ["Jede Sprache verändert sich ständig.", "йээдэ шпраахэ фэрэндэрт зих штэндих", "Хэл бүр байнга өөрчлөгддөг."],
    ],
    [
      ["Which change is happening in spoken German?", "Ярианы герман хэлэнд ямар өөрчлөлт явагдаж байна вэ?", ["more genitive", "the genitive is retreating", "more cases", "no change"], 1],
      ["„backte“ replacing „buk“ is an example of…", "„buk“-ийг „backte“ орлож буй нь юуны жишээ вэ?", ["strong verbs becoming weak", "an anglicism", "a dialect", "Konjunktiv I"], 0],
      ["Descriptive linguists see change as…", "Тодорхойлох хэл шинжээчид өөрчлөлтийг … гэж үздэг", ["always decline", "normal and often systematic", "illegal", "rare"], 1],
      ["„weil ich hab keine Zeit“ is acceptable in…", "„weil ich hab keine Zeit“ … хүлээн зөвшөөрөгдөнө", ["an exam essay", "a casual chat message", "a contract", "a court decision"], 1],
    ],
  ),
  L(
    "gc2-leichte-sprache",
    ["Leichte Sprache and Einfache Sprache", "Хялбар хэл ба энгийн хэл"],
    ["Writing for everyone: rules for accessible German.", "Бүгдэд зориулж бичих: хүртээмжтэй герман хэлний дүрэм."],
    30,
    [
      T(
        "Two levels of accessible German",
        "Хүртээмжтэй герман хэлний хоёр түвшин",
        "At the opposite end of Amtsdeutsch are two forms designed for people with learning difficulties, low literacy, or little German:\n• Leichte Sprache (easy language): strict rules (Netzwerk Leichte Sprache): short sentences, one statement per sentence, no Konjunktiv, no Genitiv, no passive if possible, long words divided with a hyphen or a „Mediopunkt“ (Bundes·tag), each sentence on a new line, explanations of difficult words, pictures. Texts are checked by people from the target group (Prüfgruppe).\n• Einfache Sprache (plain language): less strict, closer to normal German, for a broader audience.\n\nGerman authorities must offer information in Leichte Sprache on their websites (Barrierefreiheit, accessibility). The news site nachrichtenleicht.de and the Tagesschau in Leichter Sprache exist.",
        "Amtsdeutsch-ийн эсрэг туйлд суралцах бэрхшээлтэй, бичиг үсгийн бага мэдлэгтэй эсвэл герман хэл бага мэддэг хүмүүст зориулсан хоёр хэлбэр бий:\n• Leichte Sprache (хялбар хэл): хатуу дүрэмтэй (Netzwerk Leichte Sprache): богино өгүүлбэр, нэг өгүүлбэрт нэг мэдэгдэл, Konjunktiv-гүй, Genitiv-гүй, боломжтой бол үйлдэгдэх хэвгүй, урт үгийг зураас эсвэл „Mediopunkt“-аар (Bundes·tag) хуваах, өгүүлбэр бүр шинэ мөрөнд, хэцүү үгийн тайлбар, зураг. Бичвэрийг зорилтот бүлгийн хүмүүс шалгадаг (Prüfgruppe).\n• Einfache Sprache (энгийн хэл): арай зөөлөн, ердийн герман хэлтэй ойр, илүү өргөн хүрээнд зориулсан.\n\nГерманы төрийн байгууллагууд вэбсайтдаа Leichte Sprache-ээр мэдээлэл өгөх ёстой (Barrierefreiheit, хүртээмжтэй байдал). nachrichtenleicht.de мэдээний сайт, Tagesschau in Leichter Sprache бий.",
      ),
      T(
        "Practice: translate into Leichte Sprache",
        "Дасгал: хялбар хэл рүү орчуулах",
        "Original: „Aufgrund umfangreicher Sanierungsmaßnahmen bleibt das Bürgeramt vom 3. bis einschließlich 14. März geschlossen; Anliegen können in diesem Zeitraum ausschließlich online eingereicht werden.“\n\nLeichte Sprache:\n„Das Bürger·amt ist zu.\nVom 3. März bis zum 14. März.\nDas Haus wird repariert.\nIn dieser Zeit können Sie nicht ins Bürger·amt gehen.\nSie können Ihre Fragen im Internet schicken.“\n\nThis is a real C2 skill: only someone who masters complex German can make it truly simple without losing information. It is also excellent training for translators and teachers.",
        "Эх бичвэр: „Их хэмжээний засварын ажлын улмаас иргэдийн алба 3-р сарын 3-наас 14-ний өдрийг дуустал хаалттай; энэ хугацаанд хүсэлтийг зөвхөн онлайнаар гаргаж болно.“\n\nLeichte Sprache:\n„Das Bürger·amt ist zu.\nVom 3. März bis zum 14. März.\nDas Haus wird repariert.\nIn dieser Zeit können Sie nicht ins Bürger·amt gehen.\nSie können Ihre Fragen im Internet schicken.“\n(Иргэдийн алба хаалттай. 3-р сарын 3-наас 3-р сарын 14 хүртэл. Байшинг засаж байна. Энэ хугацаанд та иргэдийн албанд очиж чадахгүй. Асуултаа интернэтээр илгээж болно.)\n\nЭнэ бол жинхэнэ C2 чадвар: зөвхөн нарийн төвөгтэй герман хэлийг эзэмшсэн хүн л мэдээлэл алдалгүйгээр үнэхээр энгийн болгож чадна. Мөн орчуулагч, багш нарт гайхалтай дадлага.",
      ),
      N("Plain-language skills are valued in Mongolia too: try writing a government notice in very simple Mongolian and compare the techniques.", "Энгийн хэлний чадвар Монголд ч үнэлэгддэг: төрийн мэдэгдлийг маш энгийн монгол хэлээр бичиж үзээд аргуудыг харьцуул."),
    ],
    [
      ["die Leichte Sprache", "ди ляйхтэ шпраахэ", "easy-to-read language", "хялбар хэл"],
      ["die Barrierefreiheit", "ди бариээрэфрайхайт", "accessibility", "хүртээмжтэй байдал"],
      ["verständlich", "фэрштэнтлих", "understandable", "ойлгомжтой"],
      ["die Zielgruppe", "ди цийльгруппэ", "target group", "зорилтот бүлэг"],
      ["vereinfachen", "фэрайнфахэн", "to simplify", "хялбарчлах"],
      ["das Anliegen", "дас анлийгэн", "request, concern", "хүсэлт, асуудал"],
    ],
    [
      ["Das Bürgeramt ist vom 3. bis zum 14. März geschlossen.", "дас бүргэрамт ист фом дриттэн бис цум фиирцээнтэн мэрц гэшлоссэн", "Иргэдийн алба 3-р сарын 3-наас 14 хүртэл хаалттай."],
      ["Texte in Leichter Sprache werden von einer Prüfgruppe gelesen.", "тэкстэ ин ляйхтэр шпраахэ вэрдэн фон айнэр прүүфгруппэ гэлээзэн", "Хялбар хэлээрх бичвэрийг шалгах бүлэг уншдаг."],
      ["Wir müssen den Text stark vereinfachen.", "вир мүссэн дээн тэкст штарк фэрайнфахэн", "Бид бичвэрийг ихээхэн хялбарчлах хэрэгтэй."],
      ["Barrierefreiheit ist für Behörden Pflicht.", "бариээрэфрайхайт ист фүр бэхёордэн пфлихт", "Хүртээмжтэй байдал албан байгууллагад заавал байх ёстой."],
    ],
    [
      ["In Leichte Sprache you should avoid…", "Хялбар хэлэнд … -аас зайлсхийх ёстой", ["short sentences", "the genitive and Konjunktiv", "pictures", "new lines"], 1],
      ["„Bundes·tag“ with a dot in the middle helps readers…", "Дунд цэгтэй „Bundes·tag“ уншигчдад … тусалдаг", ["pronounce English", "see the parts of a long word", "count letters", "find the verb"], 1],
      ["Who checks Leichte Sprache texts?", "Хялбар хэлний бичвэрийг хэн шалгадаг вэ?", ["only professors", "people from the target group", "nobody", "the police"], 1],
      ["„Barrierefreiheit“ means…", "„Barrierefreiheit“ гэдэг нь…", ["free entry", "accessibility", "freedom of travel", "a border"], 1],
    ],
  ),
];

export const germanC2Part4: Module[] = [
  mod(7, "feinste-grammatik", bi("The finest points of grammar and punctuation", "Хэл зүй, цэг таслалын хамгийн нарийн ширийн"), bi("Comma rules, rare Konjunktiv forms, genitive government, word formation and grammatical doubts.", "Таслалын дүрэм, Konjunktiv-ийн ховор хэлбэр, Genitiv удирдлага, үг бүтэц, хэл зүйн эргэлзээтэй тохиолдол."), m7),
  mod(8, "aussprache-varietaeten-wandel", bi("Pronunciation, social varieties and language change", "Дуудлага, нийгмийн хувилбар, хэлний өөрчлөлт"), bi("Standard pronunciation, intonation, Kiezdeutsch and jargon, language change and Leichte Sprache.", "Стандарт дуудлага, аялга, Kiezdeutsch ба мэргэжлийн хэллэг, хэлний өөрчлөлт, хялбар хэл."), m8),
];
