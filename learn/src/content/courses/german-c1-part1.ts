import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C1 (Advanced, Goethe-Zertifikat C1 level), modules 1–2, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 1: Registers and style ───────────── */

const m1 = [
  L(
    "gc1-register",
    ["Registers of German", "Герман хэлний хэв маягийн түвшин"],
    ["How German changes between the street, the office, the university and the newspaper.", "Герман хэл гудамж, оффис, их сургууль, сонинд хэрхэн өөрчлөгддөгийг харах."],
    25,
    [
      T(
        "Five levels of language",
        "Хэлний таван түвшин",
        "At C1 you must not only be correct but also appropriate. German teachers speak of Sprachebenen or Register:\n1. Umgangssprache (colloquial): Hast du 'n Moment? Na, wie läuft's?\n2. Standardsprache (neutral standard): Hast du einen Moment Zeit?\n3. Bildungssprache (educated, written): Hätten Sie einen Augenblick Zeit für ein kurzes Gespräch?\n4. Fachsprache (technical): Die Kapazitätsauslastung beträgt 87 Prozent.\n5. Amtsdeutsch / Behördensprache (officialese): Zwecks Bearbeitung Ihres Antrags bitten wir um Vorlage folgender Unterlagen.\n\nThe same idea sounds different in each: „Das klappt nicht.“ (colloquial) — „Das funktioniert nicht.“ (standard) — „Eine Umsetzung erweist sich als nicht realisierbar.“ (written, formal).",
        "C1 түвшинд зөв байхаас гадна нөхцөлдөө тохирсон байх ёстой. Герман багш нар Sprachebenen буюу Register гэж ярьдаг:\n1. Umgangssprache (ярианы): Hast du 'n Moment? Na, wie läuft's?\n2. Standardsprache (төвийг сахисан стандарт): Hast du einen Moment Zeit?\n3. Bildungssprache (боловсролын, бичгийн): Hätten Sie einen Augenblick Zeit für ein kurzes Gespräch?\n4. Fachsprache (мэргэжлийн): Die Kapazitätsauslastung beträgt 87 Prozent.\n5. Amtsdeutsch / Behördensprache (албан газрын хэл): Zwecks Bearbeitung Ihres Antrags bitten wir um Vorlage folgender Unterlagen.\n\nНэг санаа тус бүрд өөр сонсогдоно: „Das klappt nicht.“ (яриа) — „Das funktioniert nicht.“ (стандарт) — „Eine Umsetzung erweist sich als nicht realisierbar.“ (бичгийн, албан).",
      ),
      T(
        "Signals of each register",
        "Түвшин бүрийн шинж тэмдэг",
        "• Colloquial: shortened forms (hab, ist's, 'ne), particles (halt, eben, mal), tag questions (…, ne? …, oder?), words like kriegen, klappen, Kumpel, Kohle (money).\n• Standard: full forms, everyday vocabulary, mostly verbs.\n• Educated/written: nouns instead of verbs, Genitiv, Konjunktiv, precise verbs (erläutern instead of erklären, erhalten instead of kriegen).\n• Officialese: long nouns (Antragstellung), prepositions like zwecks, seitens, hinsichtlich, bezüglich, passive forms.\n\nA typical mistake of advanced learners is to write an e-mail to a professor in Umgangssprache or to speak to friends like an official letter.",
        "• Ярианы: богиносгосон хэлбэр (hab, ist's, 'ne), сул үг (halt, eben, mal), асуулт сүүл (…, ne? …, oder?), kriegen, klappen, Kumpel, Kohle (мөнгө) зэрэг үг.\n• Стандарт: бүтэн хэлбэр, өдөр тутмын үг, ихэвчлэн үйл үг.\n• Боловсролын/бичгийн: үйл үгийн оронд нэр үг, Genitiv, Konjunktiv, нарийн үйл үг (erklären-ий оронд erläutern, kriegen-ий оронд erhalten).\n• Албан газрын: урт нэр үг (Antragstellung), zwecks, seitens, hinsichtlich, bezüglich зэрэг угтвар, үйлдэгдэх хэв.\n\nАхисан түвшний суралцагчдын түгээмэл алдаа нь профессорт Umgangssprache-аар имэйл бичих, эсвэл найзуудтайгаа албан захидал шиг ярих явдал.",
      ),
      N("kriegen and bekommen mean the same, but in a formal letter write erhalten: „Wir haben Ihre Nachricht erhalten.“", "kriegen, bekommen нь ижил утгатай ч албан захидалд erhalten гэж бич: „Wir haben Ihre Nachricht erhalten.“"),
    ],
    [
      ["die Umgangssprache", "ди умгангсшпраахэ", "colloquial language", "ярианы хэл"],
      ["die Bildungssprache", "ди бильдунгсшпраахэ", "educated language", "боловсролын хэл"],
      ["die Fachsprache", "ди фахшпраахэ", "technical language", "мэргэжлийн хэл"],
      ["das Amtsdeutsch", "дас амтсдойч", "officialese", "албан газрын герман хэл"],
      ["angemessen", "ангэмэссэн", "appropriate", "тохирсон, зохимжтой"],
      ["erläutern", "эрлойтэрн", "to explain (formal)", "тайлбарлах (албан)"],
      ["erhalten", "эрхальтэн", "to receive (formal)", "хүлээн авах (албан)"],
    ],
    [
      ["Hast du mal 'n Moment?", "хаст ду маал н момэнт", "Чамд түр зав байна уу?"],
      ["Hätten Sie einen Augenblick Zeit für mich?", "хэттэн зи айнэн аугэнблик цайт фүр мих", "Та надад хэсэг зав гаргаж болох уу?"],
      ["Zwecks Bearbeitung bitten wir um Vorlage Ihres Passes.", "цвэкс бэарбайтунг биттэн вир ум форлаагэ ирэс пассэс", "Шийдвэрлэхийн тулд паспортаа үзүүлэхийг хүсье."],
      ["Dieser Ausdruck ist hier nicht ganz angemessen.", "диизэр аусдрук ист хиир нихт ганц ангэмэссэн", "Энэ хэллэг энд төдийлөн тохирохгүй."],
    ],
    [
      ["„Wir haben Ihre Unterlagen erhalten“ belongs to which register?", "„Wir haben Ihre Unterlagen erhalten“ аль түвшинд хамаарах вэ?", ["colloquial", "formal/written", "slang", "dialect"], 1],
      ["Which word is colloquial?", "Аль үг ярианых вэ?", ["erhalten", "kriegen", "bezüglich", "erläutern"], 1],
      ["„zwecks“ and „seitens“ are typical of…", "„zwecks“, „seitens“ нь юунд түгээмэл вэ?", ["officialese", "youth slang", "poetry", "children's books"], 0],
      ["„Kohle“ in colloquial German can mean…", "Ярианы герман хэлэнд „Kohle“ нь … гэсэн утгатай байж болно", ["money", "friend", "car", "work"], 0],
    ],
  ),
  L(
    "gc1-nominalstil",
    ["Nominal style and verbal style", "Нэрийн хэв ба үйлийн хэв"],
    ["Turn verbs into nouns for formal writing, and nouns back into verbs for clear speech.", "Албан бичигт үйл үгийг нэр болгож, ойлгомжтой ярианд нэрийг буцааж үйл болгох."],
    30,
    [
      T(
        "What Nominalstil is",
        "Nominalstil гэж юу вэ",
        "Formal German (science, law, administration, newspapers) packs information into nouns. This is called Nominalstil. Spoken German prefers verbs: Verbalstil.\n\nVerbalstil: Weil die Preise gestiegen sind, kaufen die Leute weniger.\nNominalstil: Wegen des Anstiegs der Preise kaufen die Leute weniger. / Aufgrund des Preisanstiegs sinkt der Konsum.\n\nVerbalstil: Nachdem der Vertrag unterschrieben worden war, …\nNominalstil: Nach Unterzeichnung des Vertrags …\n\nNominal style is shorter and more objective, but too many nouns make a text heavy (Substantivitis).",
        "Албан герман хэл (шинжлэх ухаан, хууль, захиргаа, сонин) мэдээллийг нэр үгэнд шахдаг. Үүнийг Nominalstil гэнэ. Ярианы герман хэл үйл үгийг илүүд үздэг: Verbalstil.\n\nVerbalstil: Weil die Preise gestiegen sind, kaufen die Leute weniger. (Үнэ өссөн тул хүмүүс бага худалдан авч байна.)\nNominalstil: Wegen des Anstiegs der Preise kaufen die Leute weniger. / Aufgrund des Preisanstiegs sinkt der Konsum.\n\nVerbalstil: Nachdem der Vertrag unterschrieben worden war, … (Гэрээнд гарын үсэг зурсны дараа …)\nNominalstil: Nach Unterzeichnung des Vertrags …\n\nНэрийн хэв нь богино, бодитой боловч хэт олон нэр үг бичвэрийг хүндрүүлнэ (Substantivitis).",
      ),
      T(
        "How to transform",
        "Хэрхэн хувиргах вэ",
        "Clause → noun phrase:\n• weil / da → wegen, aufgrund + Genitiv\n• obwohl → trotz + Genitiv\n• wenn / falls → bei / im Falle + Genitiv\n• nachdem → nach + Dativ; bevor → vor + Dativ; während → während + Genitiv\n• damit / um … zu → zur / zum + noun, für + Akkusativ\n• indem → durch + Akkusativ\n\nVerb → noun: steigen → der Anstieg, entscheiden → die Entscheidung, abschließen → der Abschluss, prüfen → die Prüfung, ankommen → die Ankunft.\nSubject → Genitiv: Die Firma wächst. → das Wachstum der Firma. Object → Genitiv: Man repariert die Brücke. → die Reparatur der Brücke.",
        "Гишүүн өгүүлбэр → нэрийн хэллэг:\n• weil / da → wegen, aufgrund + Genitiv\n• obwohl → trotz + Genitiv\n• wenn / falls → bei / im Falle + Genitiv\n• nachdem → nach + Dativ; bevor → vor + Dativ; während → während + Genitiv\n• damit / um … zu → zur / zum + нэр, für + Akkusativ\n• indem → durch + Akkusativ\n\nҮйл үг → нэр үг: steigen → der Anstieg, entscheiden → die Entscheidung, abschließen → der Abschluss, prüfen → die Prüfung, ankommen → die Ankunft.\nЭзэн → Genitiv: Die Firma wächst. → das Wachstum der Firma. Тусагдахуун → Genitiv: Man repariert die Brücke. → die Reparatur der Brücke.",
      ),
      N("In the Goethe C1 exam you often have to transform a sentence from Verbalstil to Nominalstil or back. Practise both directions.", "Goethe C1 шалгалтад өгүүлбэрийг Verbalstil-ээс Nominalstil руу, эсвэл эсрэгээр нь хувиргах даалгавар олонтаа гардаг. Хоёр чиглэлд дасгал хий."),
    ],
    [
      ["der Anstieg", "дэр анштиик", "rise, increase", "өсөлт"],
      ["die Unterzeichnung", "ди унтэрцайхнунг", "signing", "гарын үсэг зурах"],
      ["aufgrund", "ауфгрунт", "due to", "-ын улмаас"],
      ["im Falle", "им фаллэ", "in case of", "тохиолдолд"],
      ["die Durchführung", "ди дурхфүүрунг", "carrying out", "хэрэгжүүлэлт"],
      ["das Wachstum", "дас ваксстуум", "growth", "өсөлт, хөгжил"],
    ],
    [
      ["Aufgrund des Preisanstiegs sinkt der Konsum.", "ауфгрунт дэс прайсанштиикс зинкт дэр консуум", "Үнийн өсөлтийн улмаас хэрэглээ буурч байна."],
      ["Nach Unterzeichnung des Vertrags beginnt das Projekt.", "наах унтэрцайхнунг дэс фэртраакс бэгинт дас проект", "Гэрээнд гарын үсэг зурсны дараа төсөл эхэлнэ."],
      ["Trotz intensiver Bemühungen fand man keine Lösung.", "троц интэнзиивэр бэмүүунгэн фант ман кайнэ лёозунг", "Ихээхэн хүчин чармайлт гаргасан ч шийдэл олсонгүй."],
      ["Im Falle eines Brandes benutzen Sie die Treppe.", "им фаллэ айнэс брандэс бэнуцэн зи ди трэппэ", "Гал гарсан тохиолдолд шатаар явна уу."],
    ],
    [
      ["„Weil es regnete, …“ in Nominalstil:", "„Weil es regnete, …“ Nominalstil-ээр:", ["Wegen des Regens …", "Trotz des Regens …", "Beim Regnen …", "Durch Regen …"], 0],
      ["„obwohl“ becomes which preposition?", "„obwohl“ ямар угтвар болох вэ?", ["wegen", "trotz", "nach", "durch"], 1],
      ["„indem man spart“ in Nominalstil:", "„indem man spart“ Nominalstil-ээр:", ["durch Sparen", "trotz Sparens", "vor dem Sparen", "zum Sparen"], 0],
      ["The noun of „ankommen“ is…", "„ankommen“-ий нэр үг нь…", ["der Ankommen", "die Ankunft", "die Ankommung", "der Ankunft"], 1],
    ],
  ),
  L(
    "gc1-funktionsverbgefuege",
    ["Noun–verb phrases (Funktionsverbgefüge)", "Нэр-үйлийн тогтвортой хэллэг (Funktionsverbgefüge)"],
    ["zur Verfügung stellen, in Frage kommen, Kritik üben: fixed phrases of formal German.", "zur Verfügung stellen, in Frage kommen, Kritik üben: албан герман хэлний тогтсон хэллэг."],
    25,
    [
      T(
        "A noun carries the meaning",
        "Утгыг нэр үг илэрхийлнэ",
        "In a Funktionsverbgefüge the meaning is in the noun, and the verb (bringen, kommen, stellen, nehmen, finden, stehen, üben, treffen) is almost empty:\n• eine Entscheidung treffen = entscheiden\n• zur Verfügung stellen = bereitstellen, geben\n• in Frage kommen = möglich sein\n• in Frage stellen = bezweifeln\n• Kritik üben an + Dat = kritisieren\n• zum Ausdruck bringen = ausdrücken\n• in Kraft treten = gültig werden (a law)\n• Anwendung finden = angewendet werden\n• zur Sprache bringen = ansprechen\n• in Kauf nehmen = akzeptieren (something negative)\n\nThe phrase sounds more formal than the simple verb and is very common in news and official texts.",
        "Funktionsverbgefüge-д утга нь нэр үгэнд байх ба үйл үг (bringen, kommen, stellen, nehmen, finden, stehen, üben, treffen) бараг хоосон байна:\n• eine Entscheidung treffen = entscheiden (шийдвэр гаргах)\n• zur Verfügung stellen = bereitstellen, geben (бэлэн болгож өгөх)\n• in Frage kommen = möglich sein (боломжтой байх)\n• in Frage stellen = bezweifeln (эргэлзээ төрүүлэх)\n• Kritik üben an + Dat = kritisieren (шүүмжлэх)\n• zum Ausdruck bringen = ausdrücken (илэрхийлэх)\n• in Kraft treten = gültig werden (хууль хүчин төгөлдөр болох)\n• Anwendung finden = angewendet werden (хэрэглэгдэх)\n• zur Sprache bringen = ansprechen (асуудал хөндөх)\n• in Kauf nehmen = akzeptieren (сөрөг зүйлийг тэвчиж хүлээн зөвшөөрөх)\n\nЭнэ хэллэг энгийн үйл үгээс илүү албан сонсогддог бөгөөд мэдээ, албан бичигт маш түгээмэл.",
      ),
      T(
        "Active and passive meaning",
        "Идэвхтэй ба идэвхгүй утга",
        "Some pairs show active versus passive meaning:\n• in Gang bringen (start something) — in Gang kommen (get started)\n• zur Diskussion stellen (put up for discussion) — zur Diskussion stehen (be under discussion)\n• unter Druck setzen (pressure someone) — unter Druck stehen (be under pressure)\n• zum Abschluss bringen (finish) — zum Abschluss kommen (come to an end)\n\nDas Gesetz tritt am 1. Januar in Kraft. Die Regierung hat das Projekt in Gang gebracht. Das Thema steht heute zur Diskussion.",
        "Зарим хос нь идэвхтэй, идэвхгүй утгыг ялгана:\n• in Gang bringen (эхлүүлэх) — in Gang kommen (эхлэх)\n• zur Diskussion stellen (хэлэлцүүлэгт оруулах) — zur Diskussion stehen (хэлэлцэгдэж байх)\n• unter Druck setzen (шахалт үзүүлэх) — unter Druck stehen (шахалтад байх)\n• zum Abschluss bringen (дуусгах) — zum Abschluss kommen (дуусах)\n\nDas Gesetz tritt am 1. Januar in Kraft. (Хууль 1-р сарын 1-нд хүчин төгөлдөр болно.) Die Regierung hat das Projekt in Gang gebracht. Das Thema steht heute zur Diskussion.",
      ),
      N("Learn these as whole phrases with the right preposition and article: zur (not zu der) Verfügung, in (no article) Frage.", "Эдгээрийг зөв угтвар, тэмдэглэлтэй нь бүтнээр нь цээжил: zur (zu der биш) Verfügung, in (тэмдэглэлгүй) Frage."),
    ],
    [
      ["zur Verfügung stellen", "цуур фэрфүүгунг штэллэн", "to make available", "бэлэн болгож өгөх"],
      ["in Frage kommen", "ин фраагэ коммэн", "to be possible, to be an option", "боломжтой байх"],
      ["Kritik üben an", "критиик үүбэн ан", "to criticise", "шүүмжлэх"],
      ["in Kraft treten", "ин крафт трээтэн", "to come into force", "хүчин төгөлдөр болох"],
      ["in Kauf nehmen", "ин кауф нээмэн", "to accept (a disadvantage)", "сөрөг талыг тэвчих"],
      ["unter Druck stehen", "унтэр друк штээн", "to be under pressure", "шахалтад байх"],
      ["eine Entscheidung treffen", "айнэ энтшайдунг трэффэн", "to make a decision", "шийдвэр гаргах"],
    ],
    [
      ["Die Universität stellt den Studierenden Laptops zur Verfügung.", "ди унивэрзитээт штэльт дээн штудиирэндэн лэптопс цуур фэрфүүгунг", "Их сургууль оюутнуудад зөөврийн компьютер олгодог."],
      ["Das neue Gesetz tritt im März in Kraft.", "дас нойэ гэзэц трит им мэрц ин крафт", "Шинэ хууль гуравдугаар сард хүчин төгөлдөр болно."],
      ["Für diese Stelle kommen nur zwei Bewerber in Frage.", "фүр диизэ штэллэ коммэн нуур цвай бэвэрбэр ин фраагэ", "Энэ ажлын байранд зөвхөн хоёр нэр дэвшигч тохирно."],
      ["Wir nehmen die längere Fahrzeit in Kauf.", "вир нээмэн ди лэнгэрэ фаарцайт ин кауф", "Бид илүү урт аяллын хугацааг тэвчинэ."],
    ],
    [
      ["„eine Entscheidung …“", "„eine Entscheidung …“", ["machen", "treffen", "stellen", "bringen"], 1],
      ["„Das Gesetz tritt in Kraft“ means the law…", "„Das Gesetz tritt in Kraft“ гэдэг нь хууль…", ["is cancelled", "becomes valid", "is discussed", "is criticised"], 1],
      ["„Kritik … an der Regierung“", "„Kritik … an der Regierung“", ["üben", "machen", "nehmen", "finden"], 0],
      ["Passive partner of „unter Druck setzen“:", "„unter Druck setzen“-ийн идэвхгүй хос:", ["unter Druck stehen", "unter Druck bringen", "unter Druck nehmen", "unter Druck finden"], 0],
    ],
  ),
  L(
    "gc1-amtsdeutsch",
    ["Officialese: letters from the authorities", "Албан газрын хэл: албан байгууллагын захидал"],
    ["Understand the Behörde: Bescheid, Frist, Widerspruch and the typical formulas.", "Албан байгууллагыг ойлгох: Bescheid, Frist, Widerspruch ба тогтсон хэллэг."],
    25,
    [
      T(
        "Reading an official letter",
        "Албан захидал унших",
        "Letters from the Ausländerbehörde, Finanzamt or Jobcenter follow a fixed pattern:\n• Betreff: the subject line.\n• Bescheid: the official decision (Steuerbescheid, Bewilligungsbescheid, Ablehnungsbescheid).\n• Frist: the deadline. „Bitte reichen Sie die Unterlagen innerhalb von 14 Tagen nach Zugang dieses Schreibens ein.“\n• Rechtsbehelfsbelehrung: information on how to object, usually at the end.\n• Widerspruch: a formal objection. „Gegen diesen Bescheid kann innerhalb eines Monats Widerspruch eingelegt werden.“\n\nTypical words: gemäß (according to), hiermit (hereby), unverzüglich (without delay), fristgerecht (on time), sofern (provided that), ggf. = gegebenenfalls (if necessary), i. A. = im Auftrag (on behalf).",
        "Гадаадын иргэдийн алба (Ausländerbehörde), татварын алба (Finanzamt), хөдөлмөр эрхлэлтийн төвийн (Jobcenter) захидал тогтсон хэлбэртэй:\n• Betreff: сэдвийн мөр.\n• Bescheid: албан шийдвэр (Steuerbescheid татварын шийдвэр, Bewilligungsbescheid зөвшөөрлийн шийдвэр, Ablehnungsbescheid татгалзсан шийдвэр).\n• Frist: эцсийн хугацаа. „Энэ бичгийг хүлээн авснаас хойш 14 хоногийн дотор бичиг баримтаа ирүүлнэ үү.“\n• Rechtsbehelfsbelehrung: хэрхэн гомдол гаргах тухай мэдээлэл, ихэвчлэн төгсгөлд.\n• Widerspruch: албан ёсны эсэргүүцэл, гомдол. „Энэ шийдвэрийг эсэргүүцэж нэг сарын дотор гомдол гаргаж болно.“\n\nТүгээмэл үг: gemäß (-ын дагуу), hiermit (үүгээр), unverzüglich (нэн даруй), fristgerecht (хугацаанд нь), sofern (хэрэв ... бол), ggf. = gegebenenfalls (шаардлагатай бол), i. A. = im Auftrag (төлөөлж).",
      ),
      T(
        "Answering the authorities",
        "Албан байгууллагад хариу бичих",
        "Your reply should be short, clear and formal:\n\nBetreff: Widerspruch gegen den Bescheid vom 3. März 2026, Aktenzeichen 45-123\n\nSehr geehrte Damen und Herren,\nhiermit lege ich fristgerecht Widerspruch gegen den oben genannten Bescheid ein. Die Begründung reiche ich bis zum 30. März nach.\nIch bitte um eine schriftliche Eingangsbestätigung.\n\nMit freundlichen Grüßen\n(signature)\n\nAlways quote the Aktenzeichen (file number), keep copies and send important letters by Einschreiben (registered post).",
        "Таны хариу богино, ойлгомжтой, албан байх ёстой:\n\nBetreff: Widerspruch gegen den Bescheid vom 3. März 2026, Aktenzeichen 45-123\n\nSehr geehrte Damen und Herren,\nhiermit lege ich fristgerecht Widerspruch gegen den oben genannten Bescheid ein. Die Begründung reiche ich bis zum 30. März nach. (Дээр дурдсан шийдвэрийг эсэргүүцэж хугацаанд нь гомдол гаргаж байна. Үндэслэлийг 3-р сарын 30-ны дотор нэмж ирүүлнэ.)\nIch bitte um eine schriftliche Eingangsbestätigung. (Хүлээн авсныг бичгээр баталгаажуулахыг хүсье.)\n\nMit freundlichen Grüßen\n(гарын үсэг)\n\nХэргийн дугаар (Aktenzeichen)-ыг заавал бичиж, хуулбар хадгалж, чухал захидлыг баталгаат шуудангаар (Einschreiben) илгээ.",
      ),
      N("Never ignore a Frist. In Germany, missing a deadline usually means the decision becomes final (bestandskräftig).", "Хугацааг (Frist) хэзээ ч бүү үл тоо. Германд хугацаа хэтэрвэл шийдвэр ихэвчлэн эцсийн болдог (bestandskräftig)."),
    ],
    [
      ["der Bescheid", "дэр бэшайт", "official decision", "албан шийдвэр"],
      ["die Frist", "ди фрист", "deadline", "эцсийн хугацаа"],
      ["der Widerspruch", "дэр видэршпрух", "formal objection", "гомдол, эсэргүүцэл"],
      ["das Aktenzeichen", "дас актэнцайхэн", "file number", "хэргийн дугаар"],
      ["gemäß", "гэмээс", "according to", "-ын дагуу"],
      ["unverzüglich", "унфэрцүүглих", "without delay", "нэн даруй"],
      ["einreichen", "айнрайхэн", "to submit", "ирүүлэх, өгөх"],
    ],
    [
      ["Bitte reichen Sie die Unterlagen fristgerecht ein.", "биттэ райхэн зи ди унтэрлаагэн фристгэрэхт айн", "Бичиг баримтаа хугацаанд нь ирүүлнэ үү."],
      ["Gegen diesen Bescheid lege ich Widerspruch ein.", "гээгэн диизэн бэшайт лээгэ их видэршпрух айн", "Би энэ шийдвэрийг эсэргүүцэж гомдол гаргаж байна."],
      ["Gemäß Paragraf 5 ist eine Verlängerung möglich.", "гэмээс параграаф фүнф ист айнэ фэрлэнгэрунг мёоглих", "5-р зүйлийн дагуу сунгах боломжтой."],
      ["Bitte geben Sie stets das Aktenzeichen an.", "биттэ гээбэн зи штээтс дас актэнцайхэн ан", "Хэргийн дугаарыг үргэлж бичнэ үү."],
    ],
    [
      ["„Widerspruch einlegen“ means…", "„Widerspruch einlegen“ гэдэг нь…", ["to sign a contract", "to file a formal objection", "to pay a fine", "to apply for a visa"], 1],
      ["„ggf.“ stands for…", "„ggf.“ нь юуны товчлол вэ?", ["gegebenenfalls", "ganz genau", "gegen Gebühr", "gültig für"], 0],
      ["„die Frist“ is…", "„die Frist“ бол…", ["a fee", "a deadline", "an office", "a stamp"], 1],
      ["Which word means „without delay“?", "Аль үг „нэн даруй“ гэсэн утгатай вэ?", ["gemäß", "sofern", "unverzüglich", "hiermit"], 2],
    ],
  ),
  L(
    "gc1-gesprochene-sprache",
    ["Real spoken German", "Бодит ярианы герман хэл"],
    ["Shortened forms, word order and fillers that textbooks leave out.", "Сурах бичигт ордоггүй богиносголт, үгийн дараалал, дүүргэгч үг."],
    25,
    [
      T(
        "How Germans really speak",
        "Германчууд үнэндээ хэрхэн ярьдаг вэ",
        "In fast speech many sounds disappear:\n• ich habe → ich hab; ich gehe → ich geh\n• es → 's: Wie geht's? Gibt's was Neues?\n• ein, eine → 'n, 'ne: Ich hab 'ne Frage.\n• nicht → nich, net (south); nichts → nix; etwas → was\n• haben wir → ham wir / hamma (south)\n\nFillers and reactions: also, na ja, sozusagen, quasi, irgendwie, genau (yes, exactly), ach so (I see), echt? (really?), krass (wow), stimmt (that's right).\n\nWeil with main-clause order is very common in speech: „Ich komm nicht, weil ich hab keine Zeit.“ In writing it is still wrong: weil ich keine Zeit habe.",
        "Хурдан ярианд олон авиа алга болдог:\n• ich habe → ich hab; ich gehe → ich geh\n• es → 's: Wie geht's? Gibt's was Neues?\n• ein, eine → 'n, 'ne: Ich hab 'ne Frage.\n• nicht → nich, net (өмнөд нутаг); nichts → nix; etwas → was\n• haben wir → ham wir / hamma (өмнөд нутаг)\n\nДүүргэгч ба хариу үг: also, na ja, sozusagen (тэгж хэлэхэд), quasi (бараг), irgendwie (яаж ийгээд), genau (тийм, яг), ach so (ойлголоо), echt? (үнэхээр үү?), krass (ёстой гайхалтай), stimmt (зөв).\n\nЯриандаа weil-ийн дараа гол өгүүлбэрийн дараалал хэрэглэх нь их түгээмэл: „Ich komm nicht, weil ich hab keine Zeit.“ Бичгээр энэ нь алдаа хэвээр: weil ich keine Zeit habe.",
      ),
      T(
        "Word order in conversation",
        "Ярианы үгийн дараалал",
        "Speech often puts something after the verb at the end (Ausklammerung): „Ich hab ihn gesehen gestern im Kino.“ or adds a topic at the start: „Der Peter, der kommt heute nicht.“\n\nQuestions are often just statements with rising intonation: „Du kommst morgen?“\n\nTag questions ask for agreement: „Schönes Wetter heute, ne?“ (north), „…, gell?“ (south), „…, oder?“ (everywhere, also Switzerland).\n\nUnderstanding this makes films, podcasts and conversations with friends much easier.",
        "Ярианд үйл үгийн хойно ямар нэг зүйлийг төгсгөлд нь гаргах (Ausklammerung) түгээмэл: „Ich hab ihn gesehen gestern im Kino.“ эсвэл эхэнд сэдэв нэмдэг: „Der Peter, der kommt heute nicht.“ (Петер ч гэж, тэр өнөөдөр ирэхгүй.)\n\nАсуулт ихэвчлэн өсөх аялгатай энгийн өгүүлбэр байдаг: „Du kommst morgen?“\n\nАсуулт сүүл нь зөвшөөрөл хүснэ: „Schönes Wetter heute, ne?“ (хойд нутаг), „…, gell?“ (өмнөд нутаг), „…, oder?“ (хаа сайгүй, Швейцарьт ч).\n\nҮүнийг ойлгох нь кино, подкаст, найзуудтайгаа ярихыг хамаагүй хялбар болгоно.",
      ),
      N("Understand these forms, but in exams and letters use the full standard forms: Ich habe eine Frage.", "Эдгээр хэлбэрийг ойлго, гэхдээ шалгалт, захидалд бүтэн стандарт хэлбэрийг хэрэглэ: Ich habe eine Frage."),
    ],
    [
      ["genau", "гэнау", "exactly, yes", "яг тийм"],
      ["ach so", "ах зоо", "I see", "аа ойлголоо"],
      ["echt", "эхт", "really", "үнэхээр"],
      ["irgendwie", "иргэнтвии", "somehow", "яаж ийгээд"],
      ["sozusagen", "зоо-цу-заагэн", "so to speak", "тэгж хэлэхэд"],
      ["nix", "никс", "nothing (colloquial)", "юу ч үгүй (ярианы)"],
    ],
    [
      ["Ich hab 'ne Frage.", "их хаап нэ фраагэ", "Надад нэг асуулт байна."],
      ["Gibt's was Neues?", "гиптс вас нойэс", "Шинэ юм байна уу?"],
      ["Schönes Wetter heute, ne?", "шёонэс вэттэр хойтэ нээ", "Өнөөдөр сайхан цаг агаар байна, тийм үү?"],
      ["Der Peter, der kommt heute nicht.", "дэр пээтэр дэр комт хойтэ нихт", "Петер ч гэж, тэр өнөөдөр ирэхгүй."],
    ],
    [
      ["„Hast du 'n Stift?“ — 'n stands for…", "„Hast du 'n Stift?“ — 'n нь юуны оронд вэ?", ["nicht", "einen", "noch", "nun"], 1],
      ["„nix“ means…", "„nix“ гэдэг нь…", ["nothing", "nine", "never", "nice"], 0],
      ["Which tag question is typical of southern Germany?", "Аль асуулт сүүл өмнөд Германд түгээмэл вэ?", ["ne?", "gell?", "wa?", "nich?"], 1],
      ["„weil ich hab keine Zeit“ is…", "„weil ich hab keine Zeit“ бол…", ["correct in formal writing", "common in speech, wrong in writing", "Swiss German only", "old German"], 1],
    ],
  ),
];

/* ───────────── Module 2: Finer points of grammar ───────────── */

const m2 = [
  L(
    "gc1-modalverben-subjektiv",
    ["Modal verbs for guesses and claims", "Таамаг, мэдэгдлийн модаль үйл үг"],
    ["Er muss krank sein, sie dürfte recht haben, er soll reich sein: modal verbs that judge, not order.", "Er muss krank sein, sie dürfte recht haben, er soll reich sein: тушаах биш, дүгнэх модаль үйл үг."],
    30,
    [
      T(
        "The speaker's certainty",
        "Ярьж буй хүний итгэл",
        "Modal verbs can show how sure the speaker is (subjective use):\n• muss: almost certain (90%): Er muss krank sein, er antwortet nicht.\n• dürfte (Konj. II of dürfen): probable (75%): Das dürfte etwa 50 Euro kosten.\n• wird … sein (Futur): supposition: Sie wird wohl im Büro sein.\n• kann: possible (50%): Das kann stimmen.\n• könnte: less sure: Es könnte regnen.\n\nFor the past, use the Perfekt infinitive: Er muss krank gewesen sein. Sie dürfte den Zug verpasst haben. Er kann das nicht gewusst haben.",
        "Модаль үйл үг ярьж буй хүн хэр итгэлтэй байгааг харуулж болно (субъектив хэрэглээ):\n• muss: бараг итгэлтэй (90%): Er muss krank sein, er antwortet nicht. (Тэр өвчтэй байх ёстой, хариу өгөхгүй байна.)\n• dürfte (dürfen-ий Konj. II): магадлалтай (75%): Das dürfte etwa 50 Euro kosten. (Энэ 50 евро орчим байх.)\n• wird … sein (Futur): таамаг: Sie wird wohl im Büro sein.\n• kann: боломжтой (50%): Das kann stimmen.\n• könnte: бага итгэлтэй: Es könnte regnen.\n\nӨнгөрсөнд Perfekt инфинитив хэрэглэнэ: Er muss krank gewesen sein. (Тэр өвчтэй байсан байх ёстой.) Sie dürfte den Zug verpasst haben. Er kann das nicht gewusst haben. (Тэр үүнийг мэдэж байсан байх боломжгүй.)",
      ),
      T(
        "Reporting claims: sollen and wollen",
        "Мэдэгдлийг дамжуулах: sollen ба wollen",
        "• sollen = other people say it (a rumour, the news): Der Politiker soll Geld angenommen haben. (It is said that…)\n• wollen = the person says it about himself, and the speaker doubts it: Er will den Unfall nicht gesehen haben. (He claims he did not see the accident.)\n\nCompare: Sie soll sehr reich sein. (People say she is rich.) — Sie will sehr reich sein. (She claims to be rich / she wants to be rich: context decides!)\n\nThis use is common in news and court reports. It is an elegant alternative to „angeblich“ (allegedly).",
        "• sollen = бусад хүмүүс ингэж ярьж байна (цуу яриа, мэдээ): Der Politiker soll Geld angenommen haben. (Улс төрч мөнгө авсан гэх.)\n• wollen = тухайн хүн өөрийнхөө тухай ингэж хэлж байгаа бөгөөд ярьж буй хүн эргэлзэж байна: Er will den Unfall nicht gesehen haben. (Тэр ослыг хараагүй гэж хэлж байгаа.)\n\nХарьцуул: Sie soll sehr reich sein. (Тэр их баян гэж ярьдаг.) — Sie will sehr reich sein. (Тэр өөрийгөө баян гэж хэлдэг / баян болохыг хүсдэг: утгыг нөхцөл шийднэ!)\n\nЭнэ хэрэглээ мэдээ, шүүхийн тайланд түгээмэл. „angeblich“ (гэх, гэгдэх)-ийн оронд хэрэглэх гоё хувилбар.",
      ),
      N("Word order: the modal verb is conjugated, the main verb + sein/haben stand at the end: Er soll gestern angekommen sein.", "Үгийн дараалал: модаль үйл үг хувирна, гол үйл үг + sein/haben төгсгөлд: Er soll gestern angekommen sein."),
    ],
    [
      ["vermuten", "фэрмуутэн", "to suppose", "таамаглах"],
      ["angeblich", "ангээплих", "allegedly", "гэх, гэгддэг"],
      ["wahrscheinlich", "ваарзайнлих", "probably", "магадгүй, байх"],
      ["die Vermutung", "ди фэрмуутунг", "supposition", "таамаг"],
      ["behaupten", "бэхауптэн", "to claim", "мэдэгдэх, батлах"],
      ["das Gerücht", "дас гэрүхт", "rumour", "цуу яриа"],
    ],
    [
      ["Sie muss schon zu Hause sein, das Licht brennt.", "зи мус шоон цу хаусэ зайн дас лихт брэнт", "Тэр аль хэдийн гэртээ байх ёстой, гэрэл асаалттай байна."],
      ["Das dürfte etwa zwei Stunden dauern.", "дас дүрфтэ этва цвай штундэн дауэрн", "Энэ хоёр цаг орчим үргэлжлэх байх."],
      ["Der Minister soll zurückgetreten sein.", "дэр министэр золь цурүкгэтрээтэн зайн", "Сайд огцорсон гэнэ."],
      ["Er will nichts davon gewusst haben.", "эр виль нихтс дафон гэвуст хаабэн", "Тэр энэ талаар юу ч мэдээгүй гэж хэлж байгаа."],
    ],
    [
      ["„Er soll reich sein.“ means…", "„Er soll reich sein.“ гэдэг нь…", ["He must become rich.", "People say he is rich.", "He wants to be rich.", "He was rich."], 1],
      ["Which form shows about 75% certainty?", "Аль хэлбэр 75% орчим итгэлийг илэрхийлэх вэ?", ["kann", "dürfte", "könnte", "will"], 1],
      ["„Sie muss den Bus verpasst …“", "„Sie muss den Bus verpasst …“", ["sein", "haben", "werden", "gehabt"], 1],
      ["„Er will das nicht gesehen haben.“ The speaker…", "„Er will das nicht gesehen haben.“ Ярьж буй хүн…", ["believes him", "doubts his claim", "gives an order", "is talking about the future"], 1],
    ],
  ),
  L(
    "gc1-passiversatz",
    ["Alternatives to the passive", "Үйлдэгдэх хэвийг орлох хэлбэр"],
    ["sich lassen, -bar, sein + zu, bekommen: say the passive more elegantly.", "sich lassen, -bar, sein + zu, bekommen: үйлдэгдэх хэвийг илүү гоё илэрхийлэх."],
    30,
    [
      T(
        "Possibility: sich lassen, -bar, -lich",
        "Боломж: sich lassen, -bar, -lich",
        "When the passive expresses that something CAN be done, German has elegant alternatives:\n• kann + Passiv: Das Problem kann gelöst werden.\n• sich lassen + Infinitiv: Das Problem lässt sich lösen.\n• Adjective in -bar: Das Problem ist lösbar.\n• sein + zu + Infinitiv: Das Problem ist zu lösen.\n\nMore examples: Das Fenster lässt sich nicht öffnen. Das Wasser ist trinkbar. Die Schrift ist kaum lesbar. Der Fehler ist unvermeidlich (cannot be avoided).",
        "Үйлдэгдэх хэв ямар нэг зүйлийг ХИЙЖ БОЛОХЫГ илэрхийлэх үед герман хэлэнд гоё хувилбарууд бий:\n• kann + Passiv: Das Problem kann gelöst werden. (Асуудлыг шийдэж болно.)\n• sich lassen + Infinitiv: Das Problem lässt sich lösen.\n• -bar дагавартай тэмдэг нэр: Das Problem ist lösbar.\n• sein + zu + Infinitiv: Das Problem ist zu lösen.\n\nӨөр жишээ: Das Fenster lässt sich nicht öffnen. (Цонх онгойхгүй байна.) Das Wasser ist trinkbar. (Ус уухад тохиромжтой.) Die Schrift ist kaum lesbar. (Бичиг бараг уншигдахгүй.) Der Fehler ist unvermeidlich. (Алдаанаас зайлсхийх боломжгүй.)",
      ),
      T(
        "Necessity and the bekommen-Passiv",
        "Шаардлага ба bekommen-Passiv",
        "sein + zu can also mean MUST (necessity), especially in rules and official texts:\nDie Gebühr ist bis zum 1. Mai zu bezahlen. (= muss bezahlt werden)\nDer Ausweis ist stets mitzuführen.\n\nhaben + zu = the active version: Sie haben die Gebühr zu bezahlen. (You have to pay.)\n\nThe bekommen-Passiv (also kriegen, erhalten) focuses on the person who receives something:\nMan schenkt ihm ein Buch. → Er bekommt ein Buch geschenkt.\nMan hat mir das Auto repariert. → Ich habe das Auto repariert bekommen.",
        "sein + zu нь мөн ЗААВАЛ (шаардлага) гэсэн утгатай байж болно, ялангуяа дүрэм, албан бичигт:\nDie Gebühr ist bis zum 1. Mai zu bezahlen. (= muss bezahlt werden; төлбөрийг 5-р сарын 1 хүртэл төлөх ёстой.)\nDer Ausweis ist stets mitzuführen. (Үнэмлэхээ үргэлж биедээ авч явах ёстой.)\n\nhaben + zu = идэвхтэй хувилбар: Sie haben die Gebühr zu bezahlen. (Та төлбөр төлөх ёстой.)\n\nbekommen-Passiv (мөн kriegen, erhalten) нь ямар нэг зүйл хүлээн авч буй хүнд төвлөрнө:\nMan schenkt ihm ein Buch. → Er bekommt ein Buch geschenkt. (Түүнд ном бэлэглэсэн.)\nMan hat mir das Auto repariert. → Ich habe das Auto repariert bekommen. (Миний машиныг засаж өгсөн.)",
      ),
      N("„Das ist zu machen“ can mean „can be done“ or „must be done“. Context decides: in a rule it is usually „must“.", "„Das ist zu machen“ нь „хийж болно“ эсвэл „хийх ёстой“ гэсэн утгатай байж болно. Нөхцөл шийднэ: дүрэмд ихэвчлэн „ёстой“."),
    ],
    [
      ["lösbar", "лёосбаар", "solvable", "шийдэгдэх боломжтой"],
      ["machbar", "махбаар", "feasible", "хэрэгжих боломжтой"],
      ["unvermeidlich", "унфэрмайтлих", "unavoidable", "зайлшгүй"],
      ["die Gebühr", "ди гэбүүр", "fee", "хураамж"],
      ["mitführen", "митфүүрэн", "to carry with you", "биедээ авч явах"],
      ["sich lassen", "зих лассэн", "can be (done)", "-гдэх боломжтой"],
    ],
    [
      ["Das lässt sich leicht erklären.", "дас лэст зих лайхт эрклээрэн", "Үүнийг амархан тайлбарлаж болно."],
      ["Der Antrag ist bis Freitag einzureichen.", "дэр антраак ист бис фрайтаак айнцурайхэн", "Өргөдлийг баасан гараг хүртэл өгөх ёстой."],
      ["Ist das Leitungswasser hier trinkbar?", "ист дас лайтунгсвассэр хиир тринкбаар", "Энд цоргоны усыг ууж болох уу?"],
      ["Sie hat einen Preis verliehen bekommen.", "зи хат айнэн прайс фэрлиэн бэкоммэн", "Тэр шагнал хүртсэн."],
    ],
    [
      ["„Das kann man nicht ändern“ = „Das lässt sich nicht …“", "„Das kann man nicht ändern“ = „Das lässt sich nicht …“", ["ändern", "geändert", "zu ändern", "änderbar"], 0],
      ["„Der Ausweis ist mitzuführen“ means the ID…", "„Der Ausweis ist mitzuführen“ гэдэг нь үнэмлэхийг…", ["can be left at home", "must be carried", "was lost", "is optional"], 1],
      ["Adjective for „can be read“:", "„уншиж болох“ гэсэн тэмдэг нэр:", ["lesbar", "leslich", "gelesen", "lesend"], 0],
      ["„Er bekommt das Paket geschickt“ is an example of…", "„Er bekommt das Paket geschickt“ нь юуны жишээ вэ?", ["Konjunktiv I", "bekommen-Passiv", "Futur II", "Plusquamperfekt"], 1],
    ],
  ),
  L(
    "gc1-partizipialattribute",
    ["Extended participle phrases", "Өргөтгөсөн причастын хэллэг"],
    ["die von der Regierung beschlossene Reform: long adjectives before the noun.", "die von der Regierung beschlossene Reform: нэр үгийн өмнөх урт тодотгол."],
    30,
    [
      T(
        "A relative clause before the noun",
        "Нэр үгийн өмнөх харьцангуй өгүүлбэр",
        "Written German can put a whole relative clause before the noun as an extended attribute. Mongolian does the same, so this structure is actually natural for you!\n\ndie Reform, die von der Regierung beschlossen wurde → die von der Regierung beschlossene Reform (засгийн газрын баталсан шинэчлэл)\nder Zug, der um 8 Uhr ankommt → der um 8 Uhr ankommende Zug\ndie Kinder, die im Garten spielen → die im Garten spielenden Kinder\n\nPartizip I (-end) = active, at the same time: die steigenden Preise (rising prices).\nPartizip II = passive or completed: die gestiegenen Preise (the prices that have risen), das gekaufte Buch.",
        "Бичгийн герман хэл бүхэл харьцангуй өгүүлбэрийг нэр үгийн өмнө өргөтгөсөн тодотгол болгон тавьж болно. Монгол хэл ч ийм бүтэцтэй тул энэ нь танд угаасаа ойлгомжтой!\n\ndie Reform, die von der Regierung beschlossen wurde → die von der Regierung beschlossene Reform (засгийн газрын баталсан шинэчлэл)\nder Zug, der um 8 Uhr ankommt → der um 8 Uhr ankommende Zug (8 цагт ирэх галт тэрэг)\ndie Kinder, die im Garten spielen → die im Garten spielenden Kinder (цэцэрлэгт тоглож буй хүүхдүүд)\n\nPartizip I (-end) = идэвхтэй, зэрэг үйл: die steigenden Preise (өсөж буй үнэ).\nPartizip II = идэвхгүй эсвэл дууссан: die gestiegenen Preise (өссөн үнэ), das gekaufte Buch (худалдаж авсан ном).",
      ),
      T(
        "How to read long attributes",
        "Урт тодотголыг хэрхэн унших вэ",
        "Long attributes can look frightening:\n„die seit Jahren von Experten immer wieder geforderte, aber bis heute nicht umgesetzte Reform“\n\nStrategy:\n1. Find the article (die) and then jump to the noun (Reform).\n2. The participle just before the noun is the key verb (umgesetzte, geforderte).\n3. Read everything between them as a relative clause: die Reform, die seit Jahren von Experten immer wieder gefordert, aber bis heute nicht umgesetzt wurde.\n\nPartizip I with zu = must / can be: die zu lösenden Aufgaben (the tasks that must be solved), ein nicht zu unterschätzendes Risiko (a risk not to be underestimated).",
        "Урт тодотгол айлгаж мэднэ:\n„die seit Jahren von Experten immer wieder geforderte, aber bis heute nicht umgesetzte Reform“ (олон жилийн турш мэргэжилтнүүдийн дахин дахин шаардсан ч өнөөг хүртэл хэрэгжээгүй шинэчлэл)\n\nАрга:\n1. Тэмдэглэлийг (die) олоод нэр үг рүү (Reform) үсэр.\n2. Нэр үгийн яг өмнөх причастие нь гол үйл үг (umgesetzte, geforderte).\n3. Хооронд нь байгааг харьцангуй өгүүлбэр мэт унш: die Reform, die seit Jahren von Experten immer wieder gefordert, aber bis heute nicht umgesetzt wurde.\n\nzu-тай Partizip I = ёстой / болох: die zu lösenden Aufgaben (шийдэх ёстой даалгаварууд), ein nicht zu unterschätzendes Risiko (дутуу үнэлж болохгүй эрсдэл).",
      ),
      N("The participle takes normal adjective endings: der wartende Mann, ein wartender Mann, mit den wartenden Männern.", "Причастие тэмдэг нэрийн энгийн нөхцөл авна: der wartende Mann, ein wartender Mann, mit den wartenden Männern."),
    ],
    [
      ["beschließen", "бэшлиисэн", "to decide, to pass (a law)", "батлах, шийдвэрлэх"],
      ["umsetzen", "умзэцэн", "to implement", "хэрэгжүүлэх"],
      ["fordern", "фордэрн", "to demand", "шаардах"],
      ["unterschätzen", "унтэршэцэн", "to underestimate", "дутуу үнэлэх"],
      ["steigend", "штайгэнт", "rising", "өсөж буй"],
      ["bisher", "бисхээр", "so far", "өнөөг хүртэл"],
    ],
    [
      ["Die von der Stadt geplante Brücke wird teurer.", "ди фон дэр штат гэплаантэ брүкэ вирт тойрэр", "Хотын төлөвлөсөн гүүр үнэтэй болж байна."],
      ["Wegen der steigenden Mieten ziehen viele aufs Land.", "вээгэн дэр штайгэндэн миитэн цийэн фиилэ ауфс ланд", "Өсөж буй түрээсийн улмаас олон хүн хөдөө нүүж байна."],
      ["Das ist ein nicht zu unterschätzendes Problem.", "дас ист айн нихт цу унтэршэцэндэс проблээм", "Энэ бол дутуу үнэлж болохгүй асуудал."],
      ["Der seit Stunden wartende Patient wurde endlich aufgerufen.", "дэр зайт штундэн вартэндэ пациэнт вурдэ эндлих ауфгэруфэн", "Хэдэн цаг хүлээсэн өвчтөнийг эцэст нь дуудлаа."],
    ],
    [
      ["„die gestiegenen Preise“ =", "„die gestiegenen Preise“ =", ["prices that are rising now", "prices that have risen", "prices that must rise", "prices that will fall"], 1],
      ["Choose: „der um 9 Uhr … Zug“", "Сонго: „der um 9 Uhr … Zug“", ["abfahrende", "abgefahren", "abfahren", "abfährt"], 0],
      ["„die zu lösenden Aufgaben“ are tasks that…", "„die zu lösenden Aufgaben“ нь … даалгавар", ["were solved", "must be solved", "are solving", "cannot be solved"], 1],
      ["When reading a long attribute, first find…", "Урт тодотгол уншихдаа эхлээд … ол", ["the article and the noun", "the last verb of the text", "the subject of the next sentence", "the comma"], 0],
    ],
  ),
  L(
    "gc1-konnektoren",
    ["Advanced connectors", "Ахисан түвшний холбоос"],
    ["zumal, insofern, wohingegen, es sei denn, geschweige denn: link ideas like an educated writer.", "zumal, insofern, wohingegen, es sei denn, geschweige denn: боловсролтой зохиогч шиг санаагаа холбох."],
    30,
    [
      T(
        "Reasons, contrasts and conditions",
        "Шалтгаан, эсрэгцүүлэл, нөхцөл",
        "• zumal (especially since): Ich bleibe zu Hause, zumal es regnet.\n• insofern / insoweit … als (in so far as): Das Projekt war insofern erfolgreich, als es viele Menschen erreichte.\n• wohingegen / während (whereas): Er liebt das Meer, wohingegen sie die Berge bevorzugt.\n• es sei denn (unless): Wir fahren morgen, es sei denn, es schneit.\n• sofern / soweit (provided that, as far as): Sofern nichts dazwischenkommt, sind wir um acht da.\n• geschweige denn (let alone, after a negative): Er kann kaum laufen, geschweige denn rennen.\n• ungeachtet + Gen (regardless of): Ungeachtet der Kritik hielt sie an ihrem Plan fest.",
        "• zumal (ялангуяа ... учир): Ich bleibe zu Hause, zumal es regnet. (Ялангуяа бороо орж байгаа тул гэртээ үлдэнэ.)\n• insofern / insoweit … als (... гэдэг утгаараа): Das Projekt war insofern erfolgreich, als es viele Menschen erreichte. (Төсөл олон хүнд хүрсэн гэдэг утгаараа амжилттай байсан.)\n• wohingegen / während (харин): Er liebt das Meer, wohingegen sie die Berge bevorzugt.\n• es sei denn (... л биш бол): Wir fahren morgen, es sei denn, es schneit. (Цас орохгүй л бол бид маргааш явна.)\n• sofern / soweit (хэрэв, ... хэрээр): Sofern nichts dazwischenkommt, sind wir um acht da.\n• geschweige denn (... битгий хэл, үгүйсгэлийн дараа): Er kann kaum laufen, geschweige denn rennen. (Тэр алхаж ч ядаж байна, гүйхийг битгий хэл.)\n• ungeachtet + Gen (үл харгалзан): Ungeachtet der Kritik hielt sie an ihrem Plan fest.",
      ),
      T(
        "Connectors as adverbs",
        "Дайвар үг болсон холбоос",
        "Many formal connectors are adverbs and take position 1 with inversion (verb second):\n• folglich, demzufolge (consequently): Die Kosten stiegen; folglich wurde das Projekt gestoppt.\n• dennoch, nichtsdestotrotz (nevertheless): Es war riskant. Dennoch wagten sie es.\n• andernfalls, sonst (otherwise): Zahlen Sie bis Montag, andernfalls entstehen Mahngebühren.\n• hingegen, dagegen (on the other hand): Im Norden regnet es, im Süden hingegen scheint die Sonne.\n• zudem, darüber hinaus (moreover): Die Wohnung ist hell. Zudem ist sie günstig.\n\nVaried connectors are one of the clearest marks of C1 writing.",
        "Олон албан холбоос нь дайвар үг тул 1-р байранд ороход урвуу дараалал (үйл үг 2-р байранд) үүснэ:\n• folglich, demzufolge (үүний үр дүнд): Die Kosten stiegen; folglich wurde das Projekt gestoppt.\n• dennoch, nichtsdestotrotz (гэсэн хэдий ч): Es war riskant. Dennoch wagten sie es.\n• andernfalls, sonst (эс тэгвээс): Zahlen Sie bis Montag, andernfalls entstehen Mahngebühren. (Даваа гараг хүртэл төлнө үү, эс тэгвээс хоцрогдлын хураамж гарна.)\n• hingegen, dagegen (харин): Im Norden regnet es, im Süden hingegen scheint die Sonne.\n• zudem, darüber hinaus (түүнээс гадна): Die Wohnung ist hell. Zudem ist sie günstig.\n\nОлон янзын холбоос хэрэглэх нь C1 түвшний бичгийн хамгийн тод шинж тэмдгийн нэг.",
      ),
      N("hingegen can stand after the subject: „Im Süden hingegen …“ or „Sie hingegen …“. This is very elegant in contrasts.", "hingegen нь эзэн биеийн дараа орж болно: „Im Süden hingegen …“ эсвэл „Sie hingegen …“. Эсрэгцүүлэхэд маш гоё."),
    ],
    [
      ["zumal", "цумаал", "especially since", "ялангуяа ... учир"],
      ["es sei denn", "эс зай дэн", "unless", "... л биш бол"],
      ["geschweige denn", "гэшвайгэ дэн", "let alone", "... битгий хэл"],
      ["wohingegen", "воохингээгэн", "whereas", "харин"],
      ["nichtsdestotrotz", "нихтсдэстотроц", "nevertheless", "гэсэн хэдий ч"],
      ["andernfalls", "андэрнфальс", "otherwise", "эс тэгвээс"],
      ["ungeachtet", "унгэахтэт", "regardless of", "үл харгалзан"],
    ],
    [
      ["Wir gehen spazieren, es sei denn, es regnet.", "вир гээн шпациирэн эс зай дэн эс рээгнэт", "Бороо орохгүй л бол бид зугаалахаар явна."],
      ["Ich nehme das Angebot an, zumal das Gehalt gut ist.", "их нээмэ дас ангэбоот ан цумаал дас гэхальт гуут ист", "Ялангуяа цалин сайн тул би саналыг хүлээж авна."],
      ["Er spricht kaum Englisch, geschweige denn Deutsch.", "эр шприхт каум энглиш гэшвайгэ дэн дойч", "Тэр англиар ч бараг ярьдаггүй, германыг битгий хэл."],
      ["Die Lage ist schwierig. Nichtsdestotrotz bleiben wir optimistisch.", "ди лаагэ ист швиириих нихтсдэстотроц блайбэн вир оптимистиш", "Нөхцөл байдал хэцүү. Гэсэн хэдий ч бид өөдрөг хэвээр байна."],
    ],
    [
      ["„unless“ in German:", "„unless“ германаар:", ["es sei denn", "zumal", "sofern", "folglich"], 0],
      ["„Sie kann nicht kochen, … backen.“", "„Sie kann nicht kochen, … backen.“", ["geschweige denn", "zumal", "andernfalls", "hingegen"], 0],
      ["After „Dennoch“ at the start, the verb comes…", "Эхэнд „Dennoch“ ирвэл үйл үг…", ["at the end", "in second position", "first", "after the subject"], 1],
      ["„zumal“ introduces…", "„zumal“ юуг оруулдаг вэ?", ["an additional strong reason", "a contrast", "a time", "a purpose"], 0],
    ],
  ),
  L(
    "gc1-nominalisierung-praxis",
    ["Grammar workshop: transforming sentences", "Хэл зүйн дадлага: өгүүлбэр хувиргах"],
    ["Practise the C1 skill of saying the same thing in different structures.", "Нэг санааг өөр өөр бүтцээр илэрхийлэх C1 чадварт дасгал хийх."],
    30,
    [
      T(
        "One meaning, many structures",
        "Нэг утга, олон бүтэц",
        "C1 readers and examiners expect you to vary your structures. Take one idea:\n\n„Weil viele Menschen in die Städte ziehen, werden Wohnungen knapp.“\n• Nominal: Aufgrund des Zuzugs vieler Menschen in die Städte wird Wohnraum knapp.\n• Adverb: Viele Menschen ziehen in die Städte. Infolgedessen werden Wohnungen knapp.\n• Participle: Die in die Städte ziehenden Menschen verknappen den Wohnraum.\n• Passive alternative: Wohnungen lassen sich kaum noch finden, weil …\n• Funktionsverbgefüge: Der Zuzug in die Städte führt zu einer Verknappung des Wohnraums.\n\nFirst understand the logic (cause, contrast, condition, purpose, time), then choose the form.",
        "C1 уншигч, шалгагч таныг бүтцээ олон янз болгохыг хүлээдэг. Нэг санаа авъя:\n\n„Weil viele Menschen in die Städte ziehen, werden Wohnungen knapp.“ (Олон хүн хот руу нүүж байгаа тул орон сууц хомсдож байна.)\n• Нэрийн: Aufgrund des Zuzugs vieler Menschen in die Städte wird Wohnraum knapp.\n• Дайвар үг: Viele Menschen ziehen in die Städte. Infolgedessen werden Wohnungen knapp.\n• Причастие: Die in die Städte ziehenden Menschen verknappen den Wohnraum.\n• Үйлдэгдэх хэвийн хувилбар: Wohnungen lassen sich kaum noch finden, weil …\n• Funktionsverbgefüge: Der Zuzug in die Städte führt zu einer Verknappung des Wohnraums.\n\nЭхлээд логикийг (шалтгаан, эсрэгцүүлэл, нөхцөл, зорилго, цаг) ойлгоод дараа нь хэлбэрээ сонго.",
      ),
      T(
        "Table of logical relations",
        "Логик холбооны хүснэгт",
        "Relation — conjunction — preposition — adverb:\n• cause: weil, da — wegen, aufgrund — deshalb, daher\n• consequence: sodass — infolge — folglich, infolgedessen\n• contrast: obwohl — trotz — trotzdem, dennoch\n• condition: wenn, falls — bei, im Falle — sonst, andernfalls\n• purpose: damit, um … zu — zu, zwecks — dafür, dazu\n• time (before): bevor — vor — vorher, zuvor\n• time (after): nachdem — nach — danach, anschließend\n• means: indem — durch, mittels — dadurch\n\nKeep this table: it is the core of every C1 writing and grammar task.",
        "Холбоо — холбоос — угтвар — дайвар үг:\n• шалтгаан: weil, da — wegen, aufgrund — deshalb, daher\n• үр дагавар: sodass — infolge — folglich, infolgedessen\n• эсрэгцүүлэл: obwohl — trotz — trotzdem, dennoch\n• нөхцөл: wenn, falls — bei, im Falle — sonst, andernfalls\n• зорилго: damit, um … zu — zu, zwecks — dafür, dazu\n• цаг (өмнө): bevor — vor — vorher, zuvor\n• цаг (дараа): nachdem — nach — danach, anschließend\n• хэрэгсэл: indem — durch, mittels — dadurch\n\nЭнэ хүснэгтийг хадгал: энэ бол C1-ийн бичих, хэл зүйн бүх даалгаврын цөм.",
      ),
      N("A good C1 text mixes the forms: one nominal phrase, one subordinate clause, one connector adverb. Too much of one style sounds unnatural.", "Сайн C1 бичвэр хэлбэрүүдийг холино: нэг нэрийн хэллэг, нэг гишүүн өгүүлбэр, нэг холбоос дайвар үг. Нэг хэв маяг хэт их байвал зохиомол сонсогдоно."),
    ],
    [
      ["infolgedessen", "инфольгэдэссэн", "as a result", "үүний үр дүнд"],
      ["mittels", "миттэльс", "by means of", "-ын тусламжтайгаар"],
      ["der Zuzug", "дэр цуцуук", "moving in (to a place)", "нүүж ирэлт"],
      ["knapp", "кнап", "scarce", "хомс"],
      ["zuvor", "цуфоор", "beforehand", "өмнө нь"],
      ["anschließend", "аншлиисэнт", "afterwards", "дараа нь"],
    ],
    [
      ["Aufgrund des Zuzugs wird Wohnraum knapp.", "ауфгрунт дэс цуцуукс вирт воонраум кнап", "Нүүж ирэлтээс болж орон сууц хомсдож байна."],
      ["Durch regelmäßiges Üben verbessert man sich.", "дурх рээгэльмээсигэс үүбэн фэрбэссэрт ман зих", "Тогтмол дасгал хийснээр ахиц гардаг."],
      ["Vor Antritt der Reise ist ein Visum zu beantragen.", "фоор антрит дэр райзэ ист айн виизум цу бэантраагэн", "Аялал эхлэхээс өмнө виз мэдүүлэх ёстой."],
      ["Er hat viel gearbeitet; infolgedessen ist er erschöpft.", "эр хат фиил гэарбайтэт инфольгэдэссэн ист эр эршёпфт", "Тэр их ажилласан; үүний үр дүнд ядарч туйлдсан."],
    ],
    [
      ["Preposition for „indem“:", "„indem“-д харгалзах угтвар:", ["durch", "trotz", "vor", "wegen"], 0],
      ["„Nachdem er gegessen hatte, …“ in Nominalstil:", "„Nachdem er gegessen hatte, …“ Nominalstil-ээр:", ["Vor dem Essen …", "Nach dem Essen …", "Trotz des Essens …", "Beim Essen …"], 1],
      ["Adverb for consequence:", "Үр дагаврын дайвар үг:", ["trotzdem", "infolgedessen", "vorher", "dadurch"], 1],
      ["„Bevor Sie reisen, …“ in Nominalstil:", "„Bevor Sie reisen, …“ Nominalstil-ээр:", ["Nach der Reise …", "Vor der Reise …", "Während der Reise …", "Durch die Reise …"], 1],
    ],
  ),
];

export const germanC1Part1: Module[] = [
  mod(1, "stilebenen", bi("Registers and style", "Хэв маягийн түвшин"), bi("Registers, nominal style, noun–verb phrases, officialese and real spoken German.", "Хэв маягийн түвшин, нэрийн хэв, нэр-үйлийн хэллэг, албан газрын хэл, бодит ярианы герман хэл."), m1),
  mod(2, "feinheiten-der-grammatik", bi("Finer points of grammar", "Хэл зүйн нарийн ширийн"), bi("Modal verbs for guesses and claims, passive alternatives, participle phrases, connectors and transformations.", "Таамаг, мэдэгдлийн модаль үйл үг, үйлдэгдэх хэвийн хувилбар, причастын хэллэг, холбоос, хувиргалт."), m2),
];
