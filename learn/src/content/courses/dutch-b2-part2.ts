import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Dutch — B2 (Upper intermediate, Staatsexamen NT2 programme II level), for Mongolian speakers. Modules 6–10.
 * DRAFT, unpublished until reviewed by a Dutch teacher. The reading column is a rough guide in Mongolian Cyrillic.
 */

/** A quiz option that is the same Dutch text in both languages. */
const o = (s: string) => bi(s, s);

/* ───────────── Module 6: Media and debate ───────────── */

const indirectSpeech = lesson(
  "b2x-indirecte-rede",
  bi("Indirect speech: the tense shift", "Шууд бус ярианы хэв: цагийн шилжилт"),
  bi("Reporting what someone said: tenses, pronouns and time words change.", "Хэн нэгний хэлснийг дамжуулах: цаг, төлөөний үг, цагийн үгс өөрчлөгдөнө."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Direct and indirect speech", "Шууд ба шууд бус яриа"),
        bi(
          "In direct speech you quote: Hij zei: “Ik ben moe.” In indirect speech (de indirecte rede) you report it with dat: Hij zei dat hij moe was. The clause after dat is a subordinate clause, so the conjugated verb goes to the end.\n\nIf the reporting verb is in the present (Hij zegt, Ze zegt), the tense does not change: Hij zegt dat hij moe is. If the reporting verb is in the past (zei, vertelde, antwoordde), the tense shifts one step back:\n• present → imperfectum: Ik werk → …dat hij werkte\n• perfectum / imperfectum → plusquamperfectum: Ik heb gewerkt → …dat hij had gewerkt\n• zal / ga → zou / zou gaan: Ik zal komen → …dat hij zou komen\n• kan / moet / wil → kon / moest / wilde",
          "Шууд ярианд үгийг эшлэн авна: Hij zei: “Ik ben moe.” Шууд бус ярианд (de indirecte rede) dat-аар дамжуулна: Hij zei dat hij moe was. (Тэр ядарсан гэж хэлсэн.) dat-ын дараах хэсэг нь дагавар өгүүлбэр тул хувирсан үйл үг төгсгөлд орно.\n\nДамжуулж буй үйл үг одоо цагт (Hij zegt, Ze zegt) бол цаг өөрчлөгдөхгүй: Hij zegt dat hij moe is. Дамжуулж буй үйл үг өнгөрсөн цагт (zei, vertelde, antwoordde) бол цаг нэг шатаар ухарна:\n• одоо → imperfectum: Ik werk → …dat hij werkte\n• perfectum / imperfectum → plusquamperfectum: Ik heb gewerkt → …dat hij had gewerkt\n• zal / ga → zou / zou gaan: Ik zal komen → …dat hij zou komen\n• kan / moet / wil → kon / moest / wilde",
        ),
      ),
      text(
        bi("Pronouns, time words, questions and commands", "Төлөөний үг, цагийн үг, асуулт, тушаал"),
        bi(
          "Pronouns follow the speaker: ik → hij/zij, mijn → zijn/haar, wij → zij. Time and place words shift too: vandaag → die dag, gisteren → de dag ervoor, morgen → de dag erna / de volgende dag, hier → daar.\n\nQuestions: yes/no questions use of, question-word questions keep the question word, and the verb goes to the end: “Heb je tijd?” → Hij vroeg of ik tijd had. “Waar woon je?” → Ze vroeg waar ik woonde.\nCommands use moeten: “Wacht even!” → Hij zei dat ik even moest wachten.\n\nIn practice, if the fact is still true, Dutch speakers often keep the present: Hij zei dat Amsterdam de hoofdstad is.",
          "Төлөөний үг ярьж буй хүнийг дагана: ik → hij/zij, mijn → zijn/haar, wij → zij. Цаг, газрын үгс ч өөрчлөгдөнө: vandaag → die dag, gisteren → de dag ervoor, morgen → de dag erna / de volgende dag, hier → daar.\n\nАсуулт: тийм/үгүй асуулт of-оор, асуух үгтэй асуулт өөрийн асуух үгээрээ дамжуулагдаж, үйл үг төгсгөлд орно: “Heb je tijd?” → Hij vroeg of ik tijd had. (Надад цаг байгаа эсэхийг асуусан.) “Waar woon je?” → Ze vroeg waar ik woonde.\nТушаал moeten-оор: “Wacht even!” → Hij zei dat ik even moest wachten.\n\nБодит яриандаа үнэн хэвээрээ байгаа зүйлийг голландчууд одоо цагаар нь үлдээх нь элбэг: Hij zei dat Amsterdam de hoofdstad is.",
        ),
      ),
      note(bi("Reporting verbs: zeggen, vertellen, antwoorden, vragen, meedelen, opmerken, toevoegen. Choose the one that fits the situation.", "Дамжуулах үйл үгс: zeggen, vertellen, antwoorden, vragen, meedelen, opmerken, toevoegen. Нөхцөлд тохирохыг сонго.")),
    ],
    vocabulary: [
      w("antwoorden", "антвордэн", "to answer", "хариулах"),
      w("meedelen", "мээдэлэн", "to inform, announce", "мэдэгдэх"),
      w("opmerken", "опмэркэн", "to remark", "тэмдэглэх, хэлэх"),
      w("toevoegen", "тувухэн", "to add", "нэмж хэлэх"),
      w("verklaren", "фэркларэн", "to state, declare", "мэдэгдэл хийх"),
      w("de woordvoerder", "дэ вордвурдэр", "the spokesperson", "хэвлэлийн төлөөлөгч"),
      w("de dag ervoor", "дэ дах эрвоор", "the day before", "өмнөх өдөр"),
      w("de volgende dag", "дэ фолхэндэ дах", "the next day", "дараагийн өдөр"),
    ],
    examples: [
      ex("Hij zei dat hij de volgende dag zou komen.", "хэйф зэй дат хэйф дэ фолхэндэ дах зау комэн", "Тэр маргааш нь ирнэ гэж хэлсэн."),
      ex("Ze vroeg of ik de dag ervoor had gebeld.", "зэ врах оф ик дэ дах эрвоор хат хэбэлт", "Тэр би өмнөх өдөр залгасан эсэхийг асуусан."),
      ex("De woordvoerder verklaarde dat het onderzoek was afgerond.", "дэ вордвурдэр фэркларде дат хэт ондэрзук вас афхэронт", "Хэвлэлийн төлөөлөгч судалгаа дууссан гэж мэдэгдсэн."),
      ex("Hij vertelde dat hij nog nooit in Utrecht was geweest.", "хэйф фэртэлдэ дат хэйф нох ноойт ин ютрэхт вас хэвээст", "Тэр Утрехтэд хэзээ ч очиж үзээгүй гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Ik werk hard,” zei ze. → Ze zei dat ze ___.", "“Ik werk hard,” zei ze. → Ze zei dat ze ___."), [o("hard werkt"), o("hard werkte"), o("hard heeft gewerkt")], 1, bi("Past reporting verb: present → imperfectum.", "Өнгөрсөн цагийн дамжуулах үйл үгтэй бол одоо цаг imperfectum болно.")),
      q("q2", bi("“Heb je honger?” → Hij vroeg ___ ik honger had.", "“Heb je honger?” → Hij vroeg ___ ik honger had."), [o("dat"), o("wat"), o("of")], 2),
      q("q3", bi("“Ik zal bellen.” → Ze zei dat ze ___.", "“Ik zal bellen.” → Ze zei dat ze ___."), [o("zal bellen"), o("zou bellen"), o("belde zal")], 1),
      q("q4", bi("Which word replaces “morgen” after a past reporting verb?", "Өнгөрсөн цагийн дамжуулах үйл үгийн дараа “morgen”-ыг юу сольдог вэ?"), [o("de volgende dag"), o("de dag ervoor"), o("vandaag")], 0),
    ]),
  },
);

const debateLanguage = lesson(
  "b2x-meningen-en-debat",
  bi("Opinions and debate language", "Үзэл бодол ба мэтгэлцээний хэл"),
  bi("Agreeing, disagreeing, conceding a point and taking the floor.", "Санал нийлэх, эсэргүүцэх, нэг зүйлийг хүлээн зөвшөөрөх, үг авах."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Giving and defending a standpoint", "Байр суурь илэрхийлэх, хамгаалах"),
        bi(
          "A debate (het debat) starts with a proposition (de stelling): Sociale media moeten voor kinderen onder de 15 verboden worden. A voorstander is in favour, a tegenstander is against. Useful phrases:\n• Naar mijn mening… / Volgens mij… / Mijns inziens… (formal)\n• Ik ben het ermee eens / Ik ben het er niet mee eens.\n• Ik ben het volledig met u eens. (formal)\n• Ik zie het anders. / Dat is maar de vraag.\n• Mag ik daar even op reageren?\n\nNote the structure: het eens zijn met iemand, but het ergens mee eens zijn: Ik ben het met jou eens. / Ik ben het ermee eens dat…",
          "Мэтгэлцээн (het debat) санал (de stelling)-аас эхэлнэ: Sociale media moeten voor kinderen onder de 15 verboden worden. (15-аас доош насны хүүхдэд нийгмийн сүлжээг хориглох ёстой.) Voorstander — дэмжигч, tegenstander — эсэргүүцэгч. Хэрэгтэй хэллэгүүд:\n• Naar mijn mening… / Volgens mij… / Mijns inziens… (албан ёсны)\n• Ik ben het ermee eens / Ik ben het er niet mee eens. (Би үүнтэй санал нийлж байна / нийлэхгүй байна.)\n• Ik ben het volledig met u eens. (албан ёсны)\n• Ik zie het anders. / Dat is maar de vraag. (Энэ нь эргэлзээтэй.)\n• Mag ik daar even op reageren? (Үүнд хариу хэлж болох уу?)\n\nБүтцийг анхаар: het met iemand eens zijn, харин het ergens mee eens zijn: Ik ben het met jou eens. / Ik ben het ermee eens dat…",
        ),
      ),
      text(
        bi("Conceding a point: weliswaar … maar", "Нэг зүйлийг зөвшөөрөх: weliswaar … maar"),
        bi(
          "Strong debaters admit a point before they argue back. Use weliswaar … maar, of course … but: Weliswaar is het verbod duidelijk, maar het is moeilijk te controleren. After weliswaar the verb comes second (inversion). Other ways: Het is waar dat…, toch…; Natuurlijk, … maar…; Hoewel dat klopt, …\n\nTo interrupt politely: Sorry dat ik u onderbreek, maar… To get back to your point: Ik kom even terug op uw argument.",
          "Сайн мэтгэлцэгч өөрийн байр сууриа хамгаалахаасаа өмнө нэг зүйлийг зөвшөөрдөг. weliswaar … maar (мэдээж … гэхдээ) хэрэглэ: Weliswaar is het verbod duidelijk, maar het is moeilijk te controleren. (Хориг тодорхой ч хянахад хэцүү.) weliswaar-ын дараа үйл үг хоёрдугаар байранд орно (урвуу дараалал). Бусад арга: Het is waar dat…, toch…; Natuurlijk, … maar…; Hoewel dat klopt, …\n\nУтгагүйгээр таслахдаа: Sorry dat ik u onderbreek, maar… (Таныг таслахад уучлаарай, гэхдээ…) Өөрийн санаа руу буцахдаа: Ik kom even terug op uw argument.",
        ),
      ),
    ],
    vocabulary: [
      w("het debat", "хэт дэбат", "the debate", "мэтгэлцээн"),
      w("de stelling", "дэ стэллинг", "the proposition", "санал, дэвшүүлсэн санаа"),
      w("de voorstander", "дэ воорстандэр", "the supporter", "дэмжигч"),
      w("de tegenstander", "дэ тээхэнстандэр", "the opponent", "эсэргүүцэгч"),
      w("het argument", "хэт архюмэнт", "the argument", "аргумент, нотолгоо"),
      w("het standpunt", "хэт стандпюнт", "the standpoint", "байр суурь"),
      w("reageren", "рээахээрэн", "to react, respond", "хариу үйлдэл үзүүлэх"),
      w("onderbreken", "ондэрбрээкэн", "to interrupt", "таслах"),
      w("weliswaar", "вэлисвар", "admittedly", "мэдээж, үнэн ч"),
    ],
    examples: [
      ex("Ik ben het ermee eens dat het verbod nodig is.", "ик бэн хэт эрмээ эйнс дат хэт фэрбот ходиг ис", "Хориг шаардлагатай гэдэгтэй би санал нийлж байна."),
      ex("Weliswaar is het duurder, maar het is beter voor het milieu.", "вэлисвар ис хэт дюрдэр маар хэт ис бээтэр воор хэт милью", "Үнэн, илүү үнэтэй ч байгальд илүү сайн."),
      ex("Mijns inziens moet de overheid meer doen.", "мэйнс инзийнс мут дэ оовэрхэйт мээр дун", "Миний бодлоор төр илүү ихийг хийх ёстой."),
      ex("Sorry dat ik u onderbreek, maar mag ik reageren?", "сори дат ик ю ондэрбрээк маар мах ик рээахээрэн", "Таныг таслахад уучлаарай, гэхдээ би хариу хэлж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Which phrase is formal?", "Аль хэллэг албан ёсных вэ?"), [o("Ik vind van wel."), o("Mijns inziens…"), o("Nou, ik denk…")], 1),
      q("q2", bi("Weliswaar ___ het duur, maar het is mooi.", "Weliswaar ___ het duur, maar het is mooi."), [o("het is"), o("is het"), o("het zijn")], 1, bi("Inversion: the verb is second.", "Урвуу дараалал: үйл үг хоёрдугаарт.")),
      q("q3", bi("A “tegenstander” is…", "“tegenstander” гэдэг нь…"), [bi("a supporter", "дэмжигч"), bi("an opponent", "эсэргүүцэгч"), bi("a chairman", "дарга")], 1),
      q("q4", bi("Correct?", "Зөв үү?"), [o("Ik ben het met haar eens."), o("Ik ben haar eens het."), o("Ik ben eens het met haar.")], 0),
    ]),
  },
);

const reportingVerbs = lesson(
  "b2x-beweren-ontkennen-toegeven",
  bi("Beweren, ontkennen, toegeven", "Beweren, ontkennen, toegeven"),
  bi("Reporting verbs that show attitude: claiming, denying, admitting.", "Хандлага илэрхийлдэг дамжуулах үйл үгс: батлах, үгүйсгэх, хүлээн зөвшөөрөх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Verbs with an attitude", "Хандлага агуулсан үйл үгс"),
        bi(
          "Zeggen is neutral. Other reporting verbs show what you think of the statement:\n• beweren (to claim; often with doubt): Hij beweert dat hij onschuldig is.\n• ontkennen (to deny): Ze ontkent dat ze er was.\n• toegeven (to admit, separable): Hij geeft toe dat hij fout zat.\n• bekennen (to confess), bevestigen (to confirm), benadrukken (to stress), aanvoeren (to put forward).\n\nPrincipal parts: beweren – beweerde – beweerd; ontkennen – ontkende – ontkend; toegeven – gaf toe – toegegeven; bekennen – bekende – bekend.",
          "Zeggen бол төвийг сахисан үг. Бусад дамжуулах үйл үг нь мэдэгдлийн талаарх таны хандлагыг харуулна:\n• beweren (батлах, ихэвчлэн эргэлзээтэйгээр): Hij beweert dat hij onschuldig is. (Тэр өөрийгөө буруугүй гэж баттай хэлж байна.)\n• ontkennen (үгүйсгэх): Ze ontkent dat ze er was.\n• toegeven (хүлээн зөвшөөрөх, салдаг үйл үг): Hij geeft toe dat hij fout zat. (Тэр буруу байсан гэдгээ хүлээн зөвшөөрч байна.)\n• bekennen (наминчлах), bevestigen (баталгаажуулах), benadrukken (онцлох), aanvoeren (дэвшүүлэх).\n\nҮндсэн хэлбэрүүд: beweren – beweerde – beweerd; ontkennen – ontkende – ontkend; toegeven – gaf toe – toegegeven; bekennen – bekende – bekend.",
        ),
      ),
      text(
        bi("Constructions: dat, te + infinitive, zou", "Бүтэц: dat, te + үйл үгийн анхны хэлбэр, zou"),
        bi(
          "With dat the usual tense shift applies: Hij beweerde dat hij thuis was geweest. (plusquamperfectum). A shorter form uses te + infinitive when the subject is the same: Hij beweert onschuldig te zijn. Hij ontkent het gedaan te hebben. (perfect infinitive: participle + te hebben/te zijn).\n\nWhen a newspaper does not want to vouch for a claim, it uses zou: Volgens de krant zou de minister zijn opgestapt. (reportedly). This “zou” is typical of news style and means “it is said that”.",
          "dat-тай бол цагийн ердийн шилжилт үйлчилнэ: Hij beweerde dat hij thuis was geweest. (plusquamperfectum). Өгүүлэгч нь ижил бол te + үйл үгийн анхны хэлбэрээр богино болгож болно: Hij beweert onschuldig te zijn. Hij ontkent het gedaan te hebben. (өнгөрсөн цагийн хэлбэр: үйлт нэр + te hebben/te zijn).\n\nСонин мэдээллийн үнэн зөвийг өөрөө батлахыг хүсэхгүй үед zou хэрэглэнэ: Volgens de krant zou de minister zijn opgestapt. (Сонины мэдээлснээр сайд огцорсон гэх.) Энэ “zou” нь мэдээний хэлэнд түгээмэл бөгөөд “гэж ярьдаг” гэсэн утгатай.",
        ),
      ),
      note(bi("Toegeven is separable: in a main clause the prefix goes to the end: Ze gaf het toe. In a subordinate clause it stays attached: …dat ze het toegaf.", "Toegeven нь салдаг үйл үг: гол өгүүлбэрт угтвар төгсгөлд гарна: Ze gaf het toe. Дагавар өгүүлбэрт залгаастай үлдэнэ: …dat ze het toegaf.")),
    ],
    vocabulary: [
      w("beweren", "бэвээрэн", "to claim", "батлах, гэж хэлэх"),
      w("ontkennen", "онткэннэн", "to deny", "үгүйсгэх"),
      w("toegeven", "туухээвэн", "to admit", "хүлээн зөвшөөрөх"),
      w("bekennen", "бэкэннэн", "to confess", "наминчлах"),
      w("bevestigen", "бэфэстихэн", "to confirm", "баталгаажуулах"),
      w("benadrukken", "бэнадрюккэн", "to emphasise", "онцлох"),
      w("onschuldig", "онсхюлдэх", "innocent", "гэм буруугүй"),
      w("opstappen", "опстаппэн", "to resign, step down", "огцрох"),
    ],
    examples: [
      ex("De verdachte ontkent dat hij erbij was.", "дэ фэрдахтэ онткэнт дат хэйф эрбэй вас", "Сэжигтэн тэнд байгаагүй гэж үгүйсгэж байна."),
      ex("Ze gaf toe dat ze het niet had geweten.", "зэ хаф ту дат зэ хэт нийт хат хэвэйтэн", "Тэр мэдээгүй байсан гэдгээ хүлээн зөвшөөрсөн."),
      ex("Hij beweert het niet te weten.", "хэйф бэвэйрт хэт нийт тэ вээтэн", "Тэр мэдэхгүй гэж баттай хэлж байна."),
      ex("Volgens de krant zou de directeur zijn opgestapt.", "фолхэнс дэ крант зау дэ дирэктөөр зэйн опхэстапт", "Сонины мэдээлснээр захирал огцорсон гэх."),
    ],
    quiz: quiz([
      q("q1", bi("Which verb means “to deny”?", "Аль үйл үг “үгүйсгэх” гэсэн утгатай вэ?"), [o("toegeven"), o("beweren"), o("ontkennen")], 2),
      q("q2", bi("Hij ontkent het gedaan ___ hebben.", "Hij ontkent het gedaan ___ hebben."), [o("te"), o("om"), o("dat")], 0),
      q("q3", bi("Imperfectum of “toegeven” (hij)?", "“toegeven”-ий imperfectum (hij)?"), [o("toegaf"), o("gaf toe"), o("toegeefde")], 1),
      q("q4", bi("“Volgens de krant zou hij zijn vertrokken” expresses…", "“Volgens de krant zou hij zijn vertrokken” нь…"), [bi("certainty", "тодорхой байдлыг илэрхийлнэ"), bi("a reported but unconfirmed claim", "батлагдаагүй, дамжуулсан мэдээг илэрхийлнэ"), bi("a wish", "хүслийг илэрхийлнэ")], 1),
    ]),
  },
);

const fakeNews = lesson(
  "b2x-nepnieuws-en-bronnen",
  bi("Fake news and sources", "Хуурамч мэдээ ба эх сурвалж"),
  bi("Judging reliability, quoting sources and indirect questions.", "Найдвартай байдлыг үнэлэх, эх сурвалж эш татах, шууд бус асуулт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Quoting sources", "Эх сурвалж эш татах"),
        bi(
          "In reports and essays you refer to sources with fixed phrases:\n• Volgens onderzoek van… / Volgens het CBS…\n• Uit onderzoek blijkt dat… (research shows that…)\n• Zoals de minister meldde, …\n• Naar verluidt… / Naar het schijnt… (reportedly)\n• Er wordt beweerd dat… (It is claimed that…)\n\nA source is reliable (betrouwbaar) when it is checked (gecontroleerd) and names its authors. Disinformation (desinformatie) is false information spread on purpose; a factcheck tests a claim.",
          "Тайлан, эссэнд эх сурвалжийг тогтсон хэллэгээр заана:\n• Volgens onderzoek van… / Volgens het CBS… (…-ийн судалгаагаар)\n• Uit onderzoek blijkt dat… (судалгаагаар … нь харагдаж байна)\n• Zoals de minister meldde, … (сайдын мэдэгдсэнээр…)\n• Naar verluidt… / Naar het schijnt… (гэж ярьж байгаагаар)\n• Er wordt beweerd dat… (… гэж батлан хэлж байна)\n\nЭх сурвалж шалгагдсан (gecontroleerd), зохиогчоо нэрлэсэн бол найдвартай (betrouwbaar). Desinformatie нь санаатайгаар тараасан худал мэдээлэл; factcheck нь мэдэгдлийг шалгадаг.",
        ),
      ),
      text(
        bi("Indirect questions", "Шууд бус асуулт"),
        bi(
          "When you check a message you ask yourself questions. As indirect questions they become subordinate clauses with the verb at the end: Ik vraag me af of dit waar is. Ik wil weten wie het heeft geschreven. Weet jij waarom de foto is gedeeld? Polite requests use the same pattern: Kunt u mij vertellen wanneer het artikel is verschenen?",
          "Мэдээг шалгахдаа өөрөөсөө асуулт тавина. Шууд бус асуултад эдгээр нь дагавар өгүүлбэр болж, үйл үг төгсгөлд орно: Ik vraag me af of dit waar is. (Энэ үнэн эсэхийг гайхаж байна.) Ik wil weten wie het heeft geschreven. (Хэн бичсэнийг мэдэхийг хүсэж байна.) Weet jij waarom de foto is gedeeld? Эелдэг хүсэлтэд мөн адил: Kunt u mij vertellen wanneer het artikel is verschenen? (Нийтлэл хэзээ гарсныг хэлж өгөх үү?)",
        ),
      ),
    ],
    vocabulary: [
      w("de bron", "дэ брон", "the source", "эх сурвалж"),
      w("nepnieuws", "нэпниус", "fake news", "хуурамч мэдээ"),
      w("de desinformatie", "дэ дэсинформаатси", "disinformation", "худал мэдээлэл"),
      w("controleren", "контролээрэн", "to check", "шалгах"),
      w("verschijnen", "фэрсхэйнэн", "to appear, be published", "гарах, нийтлэгдэх"),
      w("naar verluidt", "наар фэрлойт", "reportedly", "гэж ярьж байгаагаар"),
      w("uit onderzoek blijkt", "ойт ондэрзук блэйкт", "research shows", "судалгаагаар харагдаж байна"),
      w("delen", "дээлэн", "to share", "хуваалцах"),
    ],
    examples: [
      ex("Uit onderzoek blijkt dat veel jongeren nepnieuws delen.", "ойт ондэрзук блэйкт дат фээл йонгэрэн нэпниус дээлэн", "Судалгаагаар олон залуу хуурамч мэдээ хуваалцдаг нь харагдаж байна."),
      ex("Ik vraag me af of deze bron betrouwbaar is.", "ик враах мэ аф оф дээзэ брон бэтраубаар ис", "Энэ эх сурвалж найдвартай эсэхийг гайхаж байна."),
      ex("Naar verluidt is het bericht al drie keer gedeeld.", "наар фэрлойт ис хэт бэрихт ал дри кээр хэдээлт", "Мэдээ аль хэдийн гурван удаа хуваалцагдсан гэх."),
      ex("Kunt u mij vertellen wie dit heeft geschreven?", "кюнт ю мэй фэртэллэн ви дит хээфт хэсхрээвэн", "Үүнийг хэн бичсэнийг надад хэлж өгөх үү?"),
    ],
    quiz: quiz([
      q("q1", bi("“Naar verluidt” means…", "“Naar verluidt” гэдэг нь…"), [bi("reportedly", "гэж ярьж байгаагаар"), bi("obviously", "ойлгомжтойгоор"), bi("never", "хэзээ ч")], 0),
      q("q2", bi("Ik wil weten waar hij ___.", "Ik wil weten waar hij ___."), [o("woont"), o("woont hij"), o("wonen")], 0),
      q("q3", bi("Disinformation is…", "Desinformatie гэдэг нь…"), [bi("a correction", "залруулга"), bi("false information spread on purpose", "санаатайгаар тараасан худал мэдээлэл"), bi("a newspaper", "сонин")], 1),
      q("q4", bi("Choose the correct sentence.", "Зөв өгүүлбэрийг сонго."), [o("Ik vraag me af of is dit waar."), o("Ik vraag me af of dit waar is."), o("Ik vraag me of af dit waar is.")], 1),
    ]),
  },
);

const debateDialogue = lesson(
  "b2x-gesprek-tv-debat",
  bi("Dialogue: A television debate", "Харилцан яриа: Телевизийн мэтгэлцээн"),
  bi("A presenter, a supporter and an opponent discuss the proposition on screens in school.", "Хөтлөгч, дэмжигч, эсэргүүцэгч сургуулийн дэлгэцийн тухай санал дээр мэтгэлцэнэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Presentator: Goedenavond. De stelling van vanavond luidt: telefoons moeten op school worden verboden. Mevrouw De Vries, u bent voorstander. Waarom?\nDe Vries: Uit onderzoek blijkt dat leerlingen zich beter concentreren zonder telefoon. Een docent vertelde me dat de les veel rustiger was geworden.\nJanssen: Weliswaar is dat waar, maar een verbod lost niet alles op. Ik beweer niet dat telefoons nooit storen, maar kinderen moeten leren er verstandig mee om te gaan.\nPresentator: Mevrouw De Vries, wat zegt u daarop?\nDe Vries: Ik geef toe dat opvoeding belangrijk is. Toch ontkent niemand dat regels duidelijkheid geven.\nJanssen: Ik ben het ermee eens dat regels nodig zijn, maar dan liever samen met de leerlingen.\nPresentator: Kortom: u verschilt vooral over de manier. Hartelijk dank.",
          "Хөтлөгч: Өнөө орой сайн байна уу. Өнөөдрийн санал: сургууль дээр утсыг хориглох ёстой. Хатагтай De Vries, та дэмжигч байна. Яагаад?\nDe Vries: Судалгаагаар сурагчид утасгүй үед илүү төвлөрдөг нь харагдаж байна. Нэг багш надад хичээл илүү тайван болсон гэж хэлсэн.\nJanssen: Энэ үнэн ч хориг бүхнийг шийдэхгүй. Утас хэзээ ч саад болдоггүй гэж би батлахгүй, гэхдээ хүүхдүүд үүнийг ухаалгаар хэрэглэж сурах ёстой.\nХөтлөгч: Хатагтай De Vries, үүнд юу гэх вэ?\nDe Vries: Хүмүүжил чухал гэдгийг би хүлээн зөвшөөрч байна. Гэхдээ дүрэм тодорхой байдлыг өгдөг гэдгийг хэн ч үгүйсгэхгүй.\nJanssen: Дүрэм хэрэгтэй гэдэгтэй санал нийлнэ, гэхдээ сурагчидтай хамт гаргавал дээр.\nХөтлөгч: Товчоор бол та нар голчлон арга барилаараа ялгаатай байна. Баярлалаа.",
        ),
      ),
      note(bi("Count the reporting verbs: vertelde, beweer, geef toe, ontkent. Each shows a different attitude.", "Дамжуулах үйл үгсийг тоол: vertelde, beweer, geef toe, ontkent. Тус бүр өөр хандлага илэрхийлнэ.")),
    ],
    vocabulary: [
      w("de presentator", "дэ прэзэнтаатор", "the presenter", "хөтлөгч"),
      w("de leerling", "дэ лээрлинг", "the pupil", "сурагч"),
      w("zich concentreren", "зих концэнтрээрэн", "to concentrate", "төвлөрөх"),
      w("storen", "стооэрэн", "to disturb", "саад болох"),
      w("verstandig", "фэрстандэх", "sensible", "ухаалаг, үндэслэлтэй"),
      w("oplossen", "оплоссэн", "to solve", "шийдвэрлэх"),
      w("de opvoeding", "дэ опвудинг", "upbringing", "хүмүүжил"),
      w("kortom", "кортом", "in short", "товчоор хэлбэл"),
    ],
    examples: [
      ex("Telefoons moeten op school worden verboden.", "тэлэфоонс мутэн оп схоол вордэн фэрбоодэн", "Сургууль дээр утсыг хориглох ёстой."),
      ex("Een docent vertelde dat de les rustiger was geworden.", "эн досэнт фэртэлдэ дат дэ лес рюстихэр вас хэвордэн", "Нэг багш хичээл илүү тайван болсон гэж хэлсэн."),
      ex("Niemand ontkent dat regels duidelijkheid geven.", "ниманд онткэнт дат рээхэлс дёйдэлэкхэйт хээвэн", "Дүрэм тодорхой байдлыг өгдөг гэдгийг хэн ч үгүйсгэхгүй."),
      ex("Kinderen moeten leren er verstandig mee om te gaan.", "киндэрэн мутэн лээрэн эр фэрстандэх мээ ом тэ хаан", "Хүүхдүүд үүнийг ухаалгаар хэрэглэж сурах ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("What does the presenter call the topic?", "Хөтлөгч сэдвийг юу гэж нэрлэсэн бэ?"), [bi("de stelling", "санал (stelling)"), bi("de bron", "эх сурвалж"), bi("de brief", "захидал")], 0),
      q("q2", bi("Who admits that upbringing matters?", "Хүмүүжил чухал гэдгийг хэн хүлээн зөвшөөрсөн бэ?"), [bi("Janssen", "Janssen"), bi("De Vries", "De Vries"), bi("The presenter", "Хөтлөгч")], 1),
      q("q3", bi("“Weliswaar is dat waar, maar…” is an example of…", "“Weliswaar is dat waar, maar…” нь…"), [bi("conceding a point", "нэг зүйлийг зөвшөөрөх жишээ"), bi("a command", "тушаал"), bi("a question", "асуулт")], 0),
      q("q4", bi("Kortom means…", "Kortom гэдэг нь…"), [bi("however", "гэвч"), bi("in short", "товчоор хэлбэл"), bi("for example", "жишээлбэл")], 1),
    ]),
  },
);

const module6: Module = {
  slug: "media-en-debat",
  number: 6,
  title: bi("Media and debate", "Хэвлэл мэдээлэл ба мэтгэлцээн"),
  summary: bi("Discuss the news, defend an opinion and report what others said.", "Мэдээг хэлэлцэж, үзэл бодлоо хамгаалж, бусдын хэлснийг дамжуулна."),
  lessons: [indirectSpeech, debateLanguage, reportingVerbs, fakeNews, debateDialogue],
};

/* ───────────── Module 7: Environment and climate ───────────── */

const climateVocab = lesson(
  "b2x-klimaat-en-milieu",
  bi("Climate and environment", "Уур амьсгал ба байгаль орчин"),
  bi("Vocabulary for climate talk, plus hoe … hoe and steeds + comparative.", "Уур амьсгалын сэдвийн үгсийн сан, мөн hoe … hoe ба steeds + харьцуулсан зэрэг."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The Netherlands and the climate", "Нидерланд ба уур амьсгал"),
        bi(
          "A large part of the Netherlands lies below sea level, so rising sea levels (de stijgende zeespiegel) are a real concern. The debate is about emissions (de uitstoot), the warming of the earth (de opwarming van de aarde) and the switch to renewable energy (hernieuwbare energie): zonnepanelen, windmolens, warmtepompen. Households separate their waste (afval scheiden): papier, glas, plastic, gft (groente-, fruit- en tuinafval).\n\nPhrases: Wat kunnen we eraan doen? We moeten de uitstoot beperken. Het is hoog tijd om te handelen.",
          "Нидерландын нутгийн ихэнх хэсэг далайн түвшнээс доогуур оршдог тул далайн түвшин нэмэгдэх нь бодит санаа зовнил юм. Мэтгэлцээн нь хэм хэмжээ (de uitstoot), дэлхийн дулаарал (de opwarming van de aarde), сэргээгдэх эрчим хүч (hernieuwbare energie)-д шилжих тухай: нарны хавтан, салхин сэнс, дулааны насос. Өрхүүд хог ангилдаг (afval scheiden): цаас, шил, хуванцар, gft (хүнсний ногоо, жимс, цэцэрлэгийн хог).\n\nХэллэгүүд: Wat kunnen we eraan doen? (Бид үүнд юу хийж чадах вэ?) We moeten de uitstoot beperken. (Бид хаягдлыг хязгаарлах ёстой.) Het is hoog tijd om te handelen. (Үйлдэл хийх цаг нь болсон.)",
        ),
      ),
      text(
        bi("Hoe … hoe and steeds + comparative", "Hoe … hoe ба steeds + харьцуулсан зэрэг"),
        bi(
          "To say that two things change together, use hoe + comparative, hoe + comparative; the verb goes to the end in the first part, then the second part has inversion: Hoe meer we recyclen, hoe minder afval er is. Hoe warmer het wordt, hoe hoger de zeespiegel stijgt.\nTo say that something keeps changing, use steeds + comparative: Het wordt steeds warmer. De energie wordt steeds duurder.\nConditions: Als we niets doen, stijgt de zeespiegel verder.",
          "Хоёр зүйл хамт өөрчлөгдөж буйг хэлэхдээ hoe + харьцуулсан зэрэг, hoe + харьцуулсан зэрэг хэрэглэнэ: Hoe meer we recyclen, hoe minder afval er is. (Бид хэдий чинээ их дахин боловсруулна төдий чинээ хог цөөрнө.) Hoe warmer het wordt, hoe hoger de zeespiegel stijgt.\nӨөрчлөлт үргэлжилж буйг steeds + харьцуулсан зэрэг илэрхийлнэ: Het wordt steeds warmer. (Улам дулаарч байна.) De energie wordt steeds duurder.\nНөхцөл: Als we niets doen, stijgt de zeespiegel verder. (Хэрвээ бид юу ч хийхгүй бол далайн түвшин цаашид нэмэгдэнэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("de uitstoot", "дэ ойтстоот", "the emissions", "хаягдал хий, ялгарал"),
      w("de zeespiegel", "дэ зээспихэл", "the sea level", "далайн түвшин"),
      w("duurzaam", "дюрзаам", "sustainable", "тогтвортой, байгальд ээлтэй"),
      w("hernieuwbaar", "хэрниубаар", "renewable", "сэргээгдэх"),
      w("de windmolen", "дэ вин(д)молэн", "the wind turbine, windmill", "салхин сэнс"),
      w("het zonnepaneel", "хэт зоннэпанээл", "the solar panel", "нарны хавтан"),
      w("het afval", "хэт афвал", "the waste", "хог хаягдал"),
      w("beperken", "бэпэркэн", "to limit", "хязгаарлах"),
    ],
    examples: [
      ex("Hoe meer we recyclen, hoe minder afval er is.", "хү мээр вэ рэсайклэн хү миндэр афвал эр ис", "Бид хэдий чинээ их дахин боловсруулна төдий чинээ хог цөөрнө."),
      ex("Het wordt steeds warmer in de zomer.", "хэт вордт стээдс вармэр ин дэ зоомэр", "Зун улам дулаарч байна."),
      ex("We moeten de uitstoot beperken.", "вэ мутэн дэ ойтстоот бэпэркэн", "Бид хаягдал хийг хязгаарлах ёстой."),
      ex("Veel huizen hebben nu zonnepanelen.", "фээл хойзэн хээбэн ню зоннэпанээлэн", "Одоо олон байшинд нарны хавтан бий."),
    ],
    quiz: quiz([
      q("q1", bi("Hoe ___ het wordt, hoe moeilijker het is.", "Hoe ___ het wordt, hoe moeilijker het is."), [o("warm"), o("warmer"), o("warmst")], 1),
      q("q2", bi("“De uitstoot” means…", "“De uitstoot” гэдэг нь…"), [bi("emissions", "хаягдал хий, ялгарал"), bi("a harbour", "боомт"), bi("a harvest", "ургац")], 0),
      q("q3", bi("Het wordt ___ duurder.", "Het wordt ___ duurder."), [o("steeds"), o("altijd"), o("zeer")], 0),
      q("q4", bi("Which is renewable energy?", "Аль нь сэргээгдэх эрчим хүч вэ?"), [o("kolen"), o("zonne-energie"), o("olie")], 1),
    ]),
  },
);

const verbCluster1 = lesson(
  "b2x-werkwoordsclusters-1",
  bi("Verb clusters in subordinate clauses", "Дагавар өгүүлбэр дэх үйл үгийн бүлэг"),
  bi("Where do the verbs go at the end of the clause?", "Өгүүлбэрийн төгсгөлд үйл үгс хэрхэн эгнэх вэ?"),
  {
    minutes: 23,
    blocks: [
      text(
        bi("All verbs go to the end", "Бүх үйл үг төгсгөлд"),
        bi(
          "In a subordinate clause (after dat, omdat, hoewel, als…) all verbs gather at the end: a verb cluster (de werkwoordelijke eindgroep). With two verbs, a finite verb plus a participle can stand in two orders:\n• dat hij het gedaan heeft (Flemish and formal; participle first)\n• dat hij het heeft gedaan (very common in the Netherlands)\nBoth are correct.\n\nWith a modal verb plus an infinitive:\n• dat hij morgen kan komen (the finite verb first, usual in the Netherlands)\n• dat hij morgen komen kan (also correct, more common in Flanders and in writing)",
          "Дагавар өгүүлбэрт (dat, omdat, hoewel, als… -ийн дараа) бүх үйл үг төгсгөлд цугларч, үйл үгийн бүлэг (de werkwoordelijke eindgroep) үүсгэнэ. Хоёр үйл үгтэй үед хувирсан үйл үг ба үйлт нэр хоёр янзаар эгнэж болно:\n• dat hij het gedaan heeft (Фландр болон албан ёсны; эхлээд үйлт нэр)\n• dat hij het heeft gedaan (Нидерландад маш элбэг)\nХоёулаа зөв.\n\nМодаль үг + үйл үгийн анхны хэлбэр:\n• dat hij morgen kan komen (хувирсан үйл үг эхлээд, Нидерландад ердийн)\n• dat hij morgen komen kan (мөн зөв, Фландр болон бичгийн хэлэнд илүү элбэг)",
        ),
      ),
      text(
        bi("Main clause versus subordinate clause", "Гол өгүүлбэр ба дагавар өгүүлбэр"),
        bi(
          "In a main clause the finite verb is second and the rest goes to the end: Hij heeft het gisteren gedaan. In the subordinate clause the whole cluster is at the end, after all other parts: Ik weet dat hij het gisteren heeft gedaan.\n\nIn the imperfectum and perfectum of the modal verbs the cluster keeps its shape: Hij moest werken → …dat hij moest werken. Hij heeft moeten werken → …dat hij heeft moeten werken (see the next lesson).",
          "Гол өгүүлбэрт хувирсан үйл үг хоёрдугаарт, бусад нь төгсгөлд: Hij heeft het gisteren gedaan. Дагавар өгүүлбэрт үйл үгийн бүх бүлэг бусад бүх гишүүний дараа төгсгөлд орно: Ik weet dat hij het gisteren heeft gedaan. (Тэр үүнийг өчигдөр хийсэн гэдгийг би мэднэ.)\n\nМодаль үгийн imperfectum болон perfectum-д бүлгийн хэлбэр хадгалагдана: Hij moest werken → …dat hij moest werken. Hij heeft moeten werken → …dat hij heeft moeten werken (дараагийн хичээлийг үз).",
        ),
      ),
      note(bi("When in doubt, put the finite verb first in the cluster: dat hij het heeft gedaan, dat hij kan komen.", "Эргэлзвэл хувирсан үйл үгийг бүлгийн эхэнд тавь: dat hij het heeft gedaan, dat hij kan komen.")),
    ],
    vocabulary: [
      w("de eindgroep", "дэ эйнтхруп", "the verb cluster (end group)", "үйл үгийн төгсгөлийн бүлэг"),
      w("de bijzin", "дэ бэйзин", "the subordinate clause", "дагавар өгүүлбэр"),
      w("de hoofdzin", "дэ хоофтзин", "the main clause", "гол өгүүлбэр"),
      w("het voltooid deelwoord", "хэт фолтоид дээлвоорт", "the past participle", "өнгөрсөн цагийн үйлт нэр"),
      w("de persoonsvorm", "дэ пэрсоонсвөрм", "the finite verb", "хувирсан үйл үг"),
      w("de volgorde", "дэ фолхордэ", "the order", "дараалал"),
      w("het hulpwerkwoord", "хэт хюлпвэркворт", "the auxiliary verb", "туслах үйл үг"),
      w("afronden", "афронденн", "to finish, round off", "дуусгах"),
    ],
    examples: [
      ex("Ik weet dat hij het gisteren heeft gedaan.", "ик вэйт дат хэйф хэт хистэрэн хээфт хэдаан", "Тэр үүнийг өчигдөр хийсэн гэдгийг би мэднэ."),
      ex("Ik denk dat ze morgen kan komen.", "ик дэнк дат зэ моорхэн кан комэн", "Тэр маргааш ирж чадна гэж бодож байна."),
      ex("Hij vertelde dat hij zijn werk had afgerond.", "хэйф фэртэлдэ дат хэйф зэйн вэрк хат афхэронт", "Тэр ажлаа дуусгасан гэж хэлсэн."),
      ex("Omdat het project is afgerond, kunnen we vieren.", "омдат хэт проджэкт ис афхэронт кюннэн вэ фирэн", "Төсөл дууссан учраас бид тэмдэглэж болно."),
    ],
    quiz: quiz([
      q("q1", bi("Which order is correct?", "Аль дараалал зөв бэ?"), [o("dat hij het heeft gedaan"), o("dat hij heeft het gedaan"), o("dat heeft hij het gedaan")], 0),
      q("q2", bi("Where do all the verbs go in a subordinate clause?", "Дагавар өгүүлбэрт бүх үйл үг хаана орох вэ?"), [bi("After the subject", "Өгүүлэгчийн дараа"), bi("At the end", "Төгсгөлд"), bi("At the start", "Эхэнд")], 1),
      q("q3", bi("“Dat hij het gedaan heeft” and “dat hij het heeft gedaan” are…", "“Dat hij het gedaan heeft” ба “dat hij het heeft gedaan” нь…"), [bi("both correct", "хоёулаа зөв"), bi("only the first is correct", "зөвхөн эхнийх нь зөв"), bi("both wrong", "хоёулаа буруу")], 0),
      q("q4", bi("Ik weet dat ze ___ kan komen.", "Ik weet dat ze ___ kan komen."), [o("kan morgen"), o("morgen"), o("morgen komen")], 1),
    ]),
  },
);

const verbCluster2 = lesson(
  "b2x-werkwoordsclusters-2",
  bi("Three-verb clusters and the double infinitive", "Гурван үйл үгийн бүлэг ба давхар infinitive"),
  bi("Heeft kunnen doen, zou moeten komen, hebben zien lopen.", "Heeft kunnen doen, zou moeten komen, hebben zien lopen."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("The double infinitive (vervangende infinitief)", "Давхар infinitive (vervangende infinitief)"),
        bi(
          "In the perfectum, modal verbs (kunnen, moeten, willen, mogen) and a few other verbs (laten, zien, horen, helpen) with another infinitive do not use a participle but a second infinitive:\n• Ik heb het gekund → Ik heb het kunnen doen.\n• Hij heeft gemoeten → Hij heeft moeten werken.\n• Ze heeft hem zien lopen. / Ik heb het laten repareren.\n\nIn a subordinate clause the cluster is: finite verb + infinitive + infinitive: dat hij het heeft kunnen doen; dat ik de fiets heb laten repareren; dat zij hem heeft zien lopen.",
          "Perfectum үед модаль үгс (kunnen, moeten, willen, mogen) болон бусад цөөн үйл үг (laten, zien, horen, helpen) өөр үйл үгийн анхны хэлбэртэй хамт ирвэл үйлт нэр биш, хоёрдахь infinitive хэрэглэнэ:\n• Ik heb het gekund → Ik heb het kunnen doen. (Би үүнийг хийж чадсан.)\n• Hij heeft gemoeten → Hij heeft moeten werken. (Тэр ажиллах хэрэгтэй байсан.)\n• Ze heeft hem zien lopen. (Тэр түүнийг алхахыг харсан.) / Ik heb het laten repareren. (Би үүнийг засуулсан.)\n\nДагавар өгүүлбэрт бүлэг нь: хувирсан үйл үг + infinitive + infinitive: dat hij het heeft kunnen doen; dat ik de fiets heb laten repareren; dat zij hem heeft zien lopen.",
        ),
      ),
      text(
        bi("Zou moeten, had moeten: advice and regret", "Zou moeten, had moeten: зөвлөгөө ба харамсал"),
        bi(
          "With zou or had the cluster also has three verbs:\n• dat hij zou moeten komen (he should come)\n• dat hij had moeten komen (he should have come)\n• dat zij het had kunnen weten (she could have known)\n• dat we er eerder aan hadden moeten denken\n\nThe order of the first verb is fixed: finite verb first, then the modal, then the main verb. Remember: zou kunnen / zou moeten are the usual way to give advice or to be careful: We zouden meer moeten fietsen.",
          "zou эсвэл had-тай бол бүлэг дахин гурван үйл үгтэй:\n• dat hij zou moeten komen (тэр ирэх ёстой)\n• dat hij had moeten komen (тэр ирэх ёстой байсан)\n• dat zij het had kunnen weten (тэр үүнийг мэдэж болох байсан)\n• dat we er eerder aan hadden moeten denken (бид үүнийг хурдан бодох ёстой байсан)\n\nЭхний үйл үгийн байр тогтмол: хувирсан үйл үг эхлээд, дараа нь модаль үг, эцэст нь үндсэн үйл үг. Санаарай: zou kunnen / zou moeten нь зөвлөгөө өгөх, болгоомжтой хэлэх ердийн арга: We zouden meer moeten fietsen. (Бид илүү дугуй унах ёстой.)",
        ),
      ),
      note(bi("Do not say “heeft gemoeten komen”. With a following infinitive the modal always becomes an infinitive too.", "“heeft gemoeten komen” гэж бүү хэл. Дараа нь үйл үгийн анхны хэлбэр ирвэл модаль үг ч infinitive хэлбэртэй болно.")),
    ],
    vocabulary: [
      w("kunnen", "кюннэн", "can, to be able", "чадах"),
      w("moeten", "мутэн", "must, to have to", "ёстой"),
      w("laten", "латэн", "to let, to have something done", "зөвшөөрөх, хийлгэх"),
      w("zien", "зин", "to see", "харах"),
      w("horen", "хоорэн", "to hear", "сонсох"),
      w("helpen", "хэлпэн", "to help", "тусалах"),
      w("repareren", "рэпарээрэн", "to repair", "засах"),
      w("eerder", "ээрдэр", "earlier", "эрт, өмнө"),
    ],
    examples: [
      ex("Ik weet dat hij het heeft kunnen doen.", "ик вэйт дат хэйф хэт хээфт кюннэн дун", "Тэр үүнийг хийж чадсан гэдгийг би мэднэ."),
      ex("Het is jammer dat ze niet had kunnen komen.", "хэт ис жаммэр дат зэ нийт хат кюннэн комэн", "Тэр ирж чадаагүй нь харамсалтай."),
      ex("Ik vind dat we meer zouden moeten fietsen.", "ик финт дат вэ мээр зауден мутэн фитсэн", "Бид илүү дугуй унах ёстой гэж би бодож байна."),
      ex("Omdat ik de laptop heb laten repareren, werkt hij weer.", "омдат ик дэ лэптоп хэп латэн рэпарээрэн вэркт хэйф вэйр", "Зөөврийн компьютерээ засуулсан учраас дахин ажиллаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Hij heeft gisteren moeten ___.", "Hij heeft gisteren moeten ___."), [o("gewerkt"), o("werken"), o("werkte")], 1),
      q("q2", bi("Correct subordinate clause?", "Зөв дагавар өгүүлбэр аль нь вэ?"), [o("dat hij had moeten komen"), o("dat hij moeten had komen"), o("dat had hij moeten komen")], 0),
      q("q3", bi("“Ik heb het laten repareren” means…", "“Ik heb het laten repareren” гэдэг нь…"), [bi("I repaired it myself", "Би өөрөө зассан"), bi("I had it repaired", "Би засуулсан"), bi("I will repair it", "Би засна")], 1),
      q("q4", bi("Which is NOT correct?", "Аль нь ЗӨВ БИШ вэ?"), [o("Ik heb het gewild."), o("Ik heb het gekund doen."), o("Ik heb het willen doen.")], 1),
    ]),
  },
);

const complexSentences = lesson(
  "b2x-complexe-zinnen",
  bi("Building complex sentences", "Нийлмэл өгүүлбэр байгуулах"),
  bi("Relative clauses, om … te and the order of time, manner and place.", "Харьцангуй өгүүлбэр, om … te, цаг-арга-газрын дараалал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Several clauses in one sentence", "Нэг өгүүлбэрт хэд хэдэн өгүүлбэр"),
        bi(
          "At B2 you combine clauses without losing track of the verbs. Each subordinate clause sends its own verbs to the end of that clause:\nDe maatregelen die de regering vorig jaar heeft genomen, zijn effectief gebleken.\nIk denk dat het probleem dat veel mensen noemen, binnenkort wordt opgelost.\n\nSplit a long sentence at the conjunction and check that every clause has its own finite verb. If the subordinate clause comes first, the main clause starts with its verb: Omdat het regent, blijven we thuis.",
          "B2 түвшинд үйл үгээ алдахгүйгээр өгүүлбэрүүдийг холбоно. Дагавар өгүүлбэр бүр өөрийн үйл үгсийг тухайн өгүүлбэрийн төгсгөлд оруулна:\nDe maatregelen die de regering vorig jaar heeft genomen, zijn effectief gebleken. (Засгийн газрын өнгөрсөн жил авсан арга хэмжээ үр дүнтэй болох нь харагдсан.)\nIk denk dat het probleem dat veel mensen noemen, binnenkort wordt opgelost.\n\nУрт өгүүлбэрийг холбоо үгээр хувааж, өгүүлбэр бүр өөрийн хувирсан үйл үгтэй эсэхийг шалга. Дагавар өгүүлбэр эхэнд байвал гол өгүүлбэр үйл үгээрээ эхэлнэ: Omdat het regent, blijven we thuis.",
        ),
      ),
      text(
        bi("Om … te and the order of adverbs", "Om … te ба үйл үгийн дараалал"),
        bi(
          "Purpose is expressed with om … te + infinitive; te stands directly before the infinitive and verbs gather at the end: We gebruiken minder energie om de uitstoot te beperken. Om het afval beter te kunnen scheiden, kopen we nieuwe bakken. With separable verbs te goes between: op te ruimen, uit te zetten.\n\nThe usual order of adverbs: time – manner – place (TMP): Ik fiets elke dag met plezier naar mijn werk. Also: zonder … te (without): Hij vertrekt zonder iets te zeggen. in plaats van … te: In plaats van de auto te nemen, ga ik fietsen.",
          "Зорилгыг om … te + үйл үгийн анхны хэлбэрээр илэрхийлнэ; te нь үйл үгийн өмнө шууд, үйл үгс төгсгөлд цугларна: We gebruiken minder energie om de uitstoot te beperken. (Хаягдал хийг хязгаарлахын тулд бид бага эрчим хүч хэрэглэдэг.) Om het afval beter te kunnen scheiden, kopen we nieuwe bakken. Салдаг үйл үгтэй бол te дунд орно: op te ruimen, uit te zetten.\n\nҮгсийн ердийн дараалал: цаг – арга – газар (TMP): Ik fiets elke dag met plezier naar mijn werk. Мөн: zonder … te (…-гүйгээр): Hij vertrekt zonder iets te zeggen. in plaats van … te (…-ийн оронд): In plaats van de auto te nemen, ga ik fietsen.",
        ),
      ),
    ],
    vocabulary: [
      w("de maatregel", "дэ матрээхэл", "the measure", "арга хэмжээ"),
      w("de regering", "дэ рэхээринг", "the government", "засгийн газар"),
      w("effectief", "эффэктиф", "effective", "үр дүнтэй"),
      w("binnenkort", "биннэнкорт", "soon, shortly", "удахгүй"),
      w("oplossen", "оплоссэн", "to solve", "шийдвэрлэх"),
      w("uitzetten", "ойтзэттэн", "to switch off", "унтраах"),
      w("opruimen", "опройтмэн", "to tidy up", "цэвэрлэх"),
      w("in plaats van", "ин платс фан", "instead of", "…-ийн оронд"),
    ],
    examples: [
      ex("We gebruiken minder energie om de uitstoot te beperken.", "вэ хэбрёйкэн миндэр эн(э)рхи ом дэ ойтстоот тэ бэпэркэн", "Хаягдал хийг хязгаарлахын тулд бид бага эрчим хүч хэрэглэдэг."),
      ex("Hij vertrekt zonder iets te zeggen.", "хэйф фэртрэкт зондэр идс тэ зэхэн", "Тэр юу ч хэлэлгүй явлаа."),
      ex("In plaats van de auto te nemen, ga ik fietsen.", "ин платс фан дэ ауто тэ нээмэн хаа ик фитсэн", "Машинаар явахын оронд би дугуйгаар явна."),
      ex("De maatregelen die de regering heeft genomen, zijn effectief.", "дэ матрээхэлэн ди дэ рэхээринг хээфт хэнооммэн зэйн эффэктиф", "Засгийн газрын авсан арга хэмжээ үр дүнтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Ik zet de verwarming uit om energie ___ besparen.", "Ik zet de verwarming uit om energie ___ besparen."), [o("te"), o("dat"), o("zonder")], 0),
      q("q2", bi("Op te ruimen is the form of…", "Op te ruimen нь … хэлбэр юм"), [bi("a separable verb with te", "te-тэй салдаг үйл үг"), bi("a noun", "нэр үг"), bi("a passive", "үйлдэгдэх хэв")], 0),
      q("q3", bi("Omdat het regent, ___ we thuis.", "Omdat het regent, ___ we thuis."), [o("we blijven"), o("blijven"), o("blijft")], 1),
      q("q4", bi("Usual order of adverbs?", "Үгсийн ердийн дараалал?"), [bi("Place – time – manner", "Газар – цаг – арга"), bi("Time – manner – place", "Цаг – арга – газар"), bi("Manner – place – time", "Арга – газар – цаг")], 1),
    ]),
  },
);

const deltaReading = lesson(
  "b2x-lezen-deltawerken",
  bi("Reading: The Delta Works", "Унших хичээл: Deltawerken"),
  bi("A short text about how the Netherlands protects itself from the sea.", "Нидерланд өөрийгөө далайгаас хэрхэн хамгаалдаг тухай богино эх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Op 1 februari 1953 brak tijdens een zware storm een groot aantal dijken door. Ruim 1.800 mensen verdronken, vooral in Zeeland. Nadat de ramp was gebeurd, besloot de regering dat zoiets nooit meer mocht voorkomen. Zo ontstonden de Deltawerken: een reeks dammen, sluizen en stormvloedkeringen, die de zuidwestelijke delta moesten beschermen.\n\nDe Oosterscheldekering, die in 1986 werd geopend, is bijzonder, omdat hij niet helemaal dicht is. De kering wordt alleen gesloten als het water te hoog dreigt te worden, zodat de natuur in de Oosterschelde kon blijven bestaan. In 1997 volgde de Maeslantkering bij Rotterdam. Dankzij dit systeem hebben veel mensen in laaggelegen gebieden kunnen blijven wonen. Toch zeggen experts dat we de dijken moeten blijven verhogen, omdat de zeespiegel stijgt.",
          "1953 оны 2-р сарын 1-нд хүчтэй шуурганы үеэр олон далан нурсан. 1800 гаруй хүн живж нас барсан, голчлон Зеландад. Гамшиг болсны дараа засгийн газар иймэрхүү зүйл дахин давтагдаж болохгүй гэж шийдсэн. Ингэж Deltawerken буюу өмнөд баруун дельтаг хамгаалах ёстой далан, гарц хаалт, шуурганы хаалтын цуврал бий болсон.\n\n1986 онд нээгдсэн Oosterscheldekering нь бүрэн хаагдаагүй байдгаараа онцгой. Ус хэт өндөр болох аюул тулгарсан үед л хаалтыг хаадаг тул Oosterschelde дахь байгаль хадгалагдаж үлдэж чадсан. 1997 онд Роттердамын ойролцоох Maeslantkering бий болсон. Энэ системийн ачаар нам дор газрын олон хүн амьдарсаар чадсан. Гэсэн ч далайн түвшин нэмэгдэж байгаа тул далангаа өндөрсгөсөөр байх ёстой гэж мэргэжилтнүүд хэлдэг.",
        ),
      ),
      note(bi("Find the verb clusters: …dat zoiets nooit meer mocht voorkomen; …hebben kunnen blijven wonen.", "Үйл үгийн бүлгийг ол: …dat zoiets nooit meer mocht voorkomen; …hebben kunnen blijven wonen.")),
    ],
    vocabulary: [
      w("de dijk", "дэ дэйк", "the dike", "далан"),
      w("de storm", "дэ шторм", "the storm", "шуурга"),
      w("verdrinken", "фэрдринкэн", "to drown", "живэх"),
      w("de ramp", "дэ рамп", "the disaster", "гамшиг"),
      w("de stormvloedkering", "дэ стормфлутхээринг", "the storm surge barrier", "шуурганы усны хаалт"),
      w("dreigen", "дрэйхэн", "to threaten", "аюул учруулах, заналхийлэх"),
      w("laaggelegen", "лаахэлээхэн", "low-lying", "нам дор байрласан"),
      w("verhogen", "фэрхоохэн", "to raise", "өндөрсгөх"),
    ],
    examples: [
      ex("In 1953 braken veel dijken door.", "ин нэхэнтиэн дри эн вэфтих браакэн фээл дэйкэн доор", "1953 онд олон далан нурсан."),
      ex("Nadat de ramp was gebeurd, besloot de regering te handelen.", "надат дэ рамп вас хэбёрт бэслоот дэ рэхээринг тэ хандэлэн", "Гамшиг болсны дараа засгийн газар арга хэмжээ авахаар шийдсэн."),
      ex("De kering wordt alleen gesloten bij hoog water.", "дэ кээринг вордт аллээн хэслоотэн бэй хоох ватэр", "Хаалт зөвхөн өндөр усны үед хаагддаг."),
      ex("Dankzij de dijken hebben mensen hier kunnen blijven wonen.", "данкзэй дэ дэйкэн хээбэн мэнсэн хийр кюннэн блэйвэн воонэн", "Далангийн ачаар хүмүүс энд амьдарсаар чадсан."),
    ],
    quiz: quiz([
      q("q1", bi("When did the big flood take place?", "Их үер хэзээ болсон бэ?"), [bi("1953", "1953"), bi("1986", "1986"), bi("1997", "1997")], 0),
      q("q2", bi("What is special about the Oosterscheldekering?", "Oosterscheldekering-ийн онцлог юу вэ?"), [bi("It is not completely closed", "Бүрэн хаагдаагүй"), bi("It is made of wood", "Модоор хийсэн"), bi("It is in Amsterdam", "Амстердамд байдаг")], 0),
      q("q3", bi("“Dankzij” means…", "“Dankzij” гэдэг нь…"), [bi("thanks to", "…-ийн ачаар"), bi("despite", "…-ийг үл харгалзан"), bi("without", "…-гүйгээр")], 0),
      q("q4", bi("Where is the Maeslantkering?", "Maeslantkering хаана байдаг вэ?"), [bi("Near Rotterdam", "Роттердамын ойролцоо"), bi("In Groningen", "Гронингенд"), bi("In Antwerp", "Антверпенд")], 0),
    ]),
  },
);

const module7: Module = {
  slug: "milieu-en-klimaat",
  number: 7,
  title: bi("Environment and climate", "Байгаль орчин ба уур амьсгал"),
  summary: bi("Talk about climate and sustainability and master verb clusters at the end of the clause.", "Уур амьсгал, тогтвортой байдлын тухай ярьж, өгүүлбэрийн төгсгөлд үйл үгийн бүлгийг эзэмшинэ."),
  lessons: [climateVocab, verbCluster1, verbCluster2, complexSentences, deltaReading],
};

/* ───────────── Module 8: Art and culture ───────────── */

const artVocab = lesson(
  "b2x-kunst-en-musea",
  bi("Art and museums", "Урлаг ба музей"),
  bi("Talk about paintings, exhibitions and artists from the Low Countries.", "Нам дор газрын зураг, үзэсгэлэн, зураачдын тухай ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The Golden Age and beyond", "Алтан үе ба түүнээс хойш"),
        bi(
          "Dutch painting is world famous. In the seventeenth century, the Gouden Eeuw, Rembrandt painted De Nachtwacht and Vermeer painted Het meisje met de parel. Vincent van Gogh (1853–1890) lived a short, hard life and painted Zonnebloemen, and Piet Mondriaan developed abstract art with lines and primary colours. In Flanders the tradition goes back to Jan van Eyck and Pieter Bruegel, followed by Rubens in Antwerp, and in the twentieth century by James Ensor and René Magritte.\n\nYou can see their work in the Rijksmuseum and the Van Gogh Museum in Amsterdam, the Mauritshuis in Den Haag and in Antwerp and Gent.",
          "Голландын уран зураг дэлхийд алдартай. Далан долдугаар зуунд буюу Gouden Eeuw (Алтан үе)-д Rembrandt De Nachtwacht-ыг, Vermeer Het meisje met de parel-ийг зурсан. Vincent van Gogh (1853–1890) богинохон, хүнд амьдралаар амьдарч Zonnebloemen зурсан бол Piet Mondriaan шугам, үндсэн өнгөөр хийсвэр урлагийг хөгжүүлсэн. Фландрт уламжлал Jan van Eyck, Pieter Bruegel-ээс эхэлж, Антверпенд Rubens, XX зуунд James Ensor, René Magritte нар үргэлжлүүлсэн.\n\nТэдний бүтээлийг Амстердамын Rijksmuseum, Van Gogh Museum, Гаагийн Mauritshuis, мөн Антверпен, Гентэд үзэж болно.",
        ),
      ),
      text(
        bi("Describing art", "Урлагийг тайлбарлах"),
        bi(
          "Useful frames: Op dit schilderij zie je… (In this painting you see…). Het werk is geschilderd door… Het doek stelt … voor (the canvas depicts). De kunstenaar maakt gebruik van licht en schaduw. Opinion: Het spreekt me aan / Het doet me niets (It appeals to me / It leaves me cold). Een tentoonstelling is te zien tot eind maart. Note: “voorstellen” is separable: Het schilderij stelt een stilleven voor.",
          "Хэрэгтэй загварууд: Op dit schilderij zie je… (Энэ зураг дээр … харагдана). Het werk is geschilderd door… (Бүтээлийг … зурсан). Het doek stelt … voor (зураг … дүрсэлсэн). De kunstenaar maakt gebruik van licht en schaduw. (Зураач гэрэл сүүдрийг ашигласан.) Сэтгэгдэл: Het spreekt me aan / Het doet me niets (Надад таалагдаж байна / Надад юу ч биш). Een tentoonstelling is te zien tot eind maart. (Үзэсгэлэн 3-р сарын эцэс хүртэл үзэх боломжтой.) Анхаар: “voorstellen” салдаг үйл үг: Het schilderij stelt een stilleven voor.",
        ),
      ),
    ],
    vocabulary: [
      w("het schilderij", "хэт схилдэрэй", "the painting", "уран зураг"),
      w("de kunstenaar", "дэ кюнстэнаар", "the artist", "зураач, уран бүтээлч"),
      w("de tentoonstelling", "дэ тэнтоонстэллинг", "the exhibition", "үзэсгэлэн"),
      w("het stilleven", "хэт стиллээвэн", "the still life", "натюрморт"),
      w("het doek", "хэт дук", "the canvas", "зургийн даавуу, зураг"),
      w("de schaduw", "дэ схаадю", "the shadow", "сүүдэр"),
      w("voorstellen", "воорстэллэн", "to depict, to introduce", "дүрслэх, танилцуулах"),
      w("aanspreken", "аансприкэн", "to appeal to", "таалагдах, сэтгэлд хүрэх"),
    ],
    examples: [
      ex("Op dit schilderij zie je een boerin in de keuken.", "оп дит схилдэрэй зи йэ эн бурин ин дэ кёкэн", "Энэ зураг дээр гал тогоонд байгаа тариачин эмэгтэй харагдана."),
      ex("Het werk is in 1889 geschilderd door Van Gogh.", "хэт вэрк ис ин эйхтиэн нэхэн энн тэхтих хэсхилдэрт доор фан хох", "Бүтээлийг Van Gogh 1889 онд зурсан."),
      ex("Het doek stelt een stilleven voor.", "хэт дук стэлт эн стиллээвэн воор", "Зураг натюрморт дүрсэлсэн."),
      ex("Die tentoonstelling spreekt me erg aan.", "ди тэнтоонстэллинг спрээкт мэ эрх аан", "Тэр үзэсгэлэн надад маш их таалагдаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Who painted De Nachtwacht?", "De Nachtwacht-ыг хэн зурсан бэ?"), [o("Vermeer"), o("Magritte"), o("Rembrandt")], 2),
      q("q2", bi("Het schilderij ___ een landschap ___.", "Het schilderij ___ een landschap ___."), [o("stelt … voor"), o("voorstelt … –"), o("stelt … –")], 0),
      q("q3", bi("“De tentoonstelling” is…", "“De tentoonstelling” гэдэг нь…"), [bi("an exhibition", "үзэсгэлэн"), bi("a tent", "майхан"), bi("a ticket", "тасалбар")], 0),
      q("q4", bi("Which artist is from Flanders?", "Аль зураач Фландрынх вэ?"), [o("Mondriaan"), o("Rubens"), o("Van Gogh")], 1),
    ]),
  },
);

const idioms = lesson(
  "b2x-uitdrukkingen",
  bi("Idioms and fixed expressions", "Хэвшмэл хэллэг, зүйр цэцэн үг"),
  bi("Common Dutch uitdrukkingen: meaning, use and word order.", "Түгээмэл голланд uitdrukkingen: утга, хэрэглээ, үгийн дараалал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Ten useful idioms", "Арван хэрэгтэй хэллэг"),
        bi(
          "An idiom (een uitdrukking) has a meaning you cannot read from the words. Learn it as a whole:\n• met de deur in huis vallen: to come straight to the point, often too bluntly\n• de kat uit de boom kijken: to wait and see before acting\n• door de mand vallen: to be exposed (a lie or weakness is discovered)\n• de spijker op zijn kop slaan: to hit the nail on the head\n• het ijs breken: to break the ice\n• iets op de lange baan schuiven: to postpone something for a long time\n• tussen wal en schip vallen: to fall between two stools, to be left without help\n• ergens de vinger op leggen: to put your finger on (the problem)\n• de handdoek in de ring gooien: to give up\n• iets onder de knie hebben: to have mastered something",
          "Хэвшмэл хэллэг (een uitdrukking)-ийн утгыг үгнээс нь шууд ойлгож болдоггүй. Бүхэлд нь цээжил:\n• met de deur in huis vallen: шууд, ихэвчлэн хэт ширүүнээр гол асуудалдаа орох\n• de kat uit de boom kijken: үйлдэл хийхээсээ өмнө нөхцөл байдлыг ажиглан хүлээх\n• door de mand vallen: илчлэгдэх (худал, сул тал нь ил болох)\n• de spijker op zijn kop slaan: яг оноож хэлэх\n• het ijs breken: танилцахад мөс хайлуулах, яриа эхлүүлэх\n• iets op de lange baan schuiven: ямар нэг зүйлийг удаан хугацаагаар хойшлуулах\n• tussen wal en schip vallen: хоёр талын тусламжийн завсар унах, тусламжгүй үлдэх\n• ergens de vinger op leggen: асуудлын гол цэгийг олж харах\n• de handdoek in de ring gooien: бууж өгөх\n• iets onder de knie hebben: ямар нэг зүйлийг эзэмшсэн байх",
        ),
      ),
      text(
        bi("Using them in sentences", "Өгүүлбэрт хэрэглэх"),
        bi(
          "Idioms keep their form but the verb conjugates and the word order follows normal rules: Hij viel met de deur in huis. In a subordinate clause: Ik denk dat hij met de deur in huis is gevallen. Perfectum: De leugen is door de mand gevallen. Do not translate idioms literally from Mongolian; use them sparingly in writing and more freely in speaking. A natural example: Je hebt de spijker op zijn kop geslagen: dat is precies het probleem.",
          "Хэллэг хэлбэрээ хадгалах боловч үйл үг хувирч, үгийн дараалал ердийн дүрмээр явна: Hij viel met de deur in huis. Дагавар өгүүлбэрт: Ik denk dat hij met de deur in huis is gevallen. Perfectum: De leugen is door de mand gevallen. Монгол хэллэгийг шууд орчуулж болохгүй; бичгийн хэлэнд бага, ярианд илүү чөлөөтэй хэрэглэ. Жишээ: Je hebt de spijker op zijn kop geslagen: dat is precies het probleem. (Чи яг оноолоо: яг л тэр асуудал.)",
        ),
      ),
      note(bi("Never invent idioms: a wrong word makes it meaningless. Check new ones in a dictionary.", "Хэллэг бүү зохио: нэг үг буруу бол утгагүй болно. Шинэ хэллэгийг толь бичгээс шалга.")),
    ],
    vocabulary: [
      w("de uitdrukking", "дэ ойтдрюккинг", "the idiom, expression", "хэвшмэл хэллэг"),
      w("de leugen", "дэ лёхэн", "the lie", "худал"),
      w("de mand", "дэ мант", "the basket", "сагс"),
      w("de spijker", "дэ спэйкэр", "the nail", "хадаас"),
      w("het ijs", "хэт эйс", "the ice", "мөс"),
      w("uitstellen", "ойтстэллэн", "to postpone", "хойшлуулах"),
      w("opgeven", "опхээвэн", "to give up", "бууж өгөх"),
      w("beheersen", "бэхээрсэн", "to master", "эзэмших"),
    ],
    examples: [
      ex("Hij viel met de deur in huis en vroeg meteen om geld.", "хэйф фил мэт дэ дёр ин хойс эн врах мэтээн ом хэлт", "Тэр шууд гол руугаа орж, тэр даруй мөнгө гуйсан."),
      ex("Laten we eerst de kat uit de boom kijken.", "латэн вэ ээрст дэ кат ойт дэ боом кэйкэн", "Эхлээд нөхцөл байдлыг ажиглан хүлээцгээе."),
      ex("De leugen is uiteindelijk door de mand gevallen.", "дэ лёхэн ис ойтэйндэлэк доор дэ мант хэфаллэн", "Худал эцэстээ илэрсэн."),
      ex("Met een grapje brak hij het ijs.", "мэт эн хрэпйэ брак хэйф хэт эйс", "Тэр хошигнолоор яриаг эхлүүлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“De spijker op zijn kop slaan” means…", "“De spijker op zijn kop slaan” гэдэг нь…"), [bi("to be exactly right", "яг оноож хэлэх"), bi("to hurt yourself", "өөрийгөө гэмтээх"), bi("to build a house", "байшин барих")], 0),
      q("q2", bi("To postpone for a long time:", "Удаан хугацаагаар хойшлуулах:"), [o("het ijs breken"), o("iets op de lange baan schuiven"), o("door de mand vallen")], 1),
      q("q3", bi("“Het ijs breken” means…", "“Het ijs breken” гэдэг нь…"), [bi("to go skating", "тэшүүрээр гулгах"), bi("to start a conversation, relax the mood", "яриа эхлүүлж уур амьсгалыг дулаацуулах"), bi("to be cold", "даарах")], 1),
      q("q4", bi("Correct perfectum?", "Зөв perfectum аль нь вэ?"), [o("Hij is met de deur in huis gevallen."), o("Hij heeft met de deur in huis gevallen."), o("Hij is gevallen met de deur in huis ge.")], 0),
    ]),
  },
);

const separable = lesson(
  "b2x-scheidbare-werkwoorden",
  bi("Separable compound verbs in depth", "Салдаг нийлмэл үйл үгс"),
  bi("Separable or inseparable? Position, participle and te.", "Салдаг уу, салдаггүй юу? Байр, үйлт нэр, te."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Separable or inseparable", "Салдаг эсвэл салдаггүй"),
        bi(
          "A separable verb has a stressed prefix: ÓPzetten, UITvoeren, MEEdoen, TERUGkeren, VOORstellen. In a main clause the prefix goes to the end: Het museum zet de tentoonstelling op. Ze doet mee aan het project.\n\nVerbs with an unstressed prefix (be-, ge-, ver-, ont-, her-) are inseparable: beginnen, vertalen, ontdekken. Some prefixes can be both, with a different meaning: ondernemen (inseparable: to undertake) – ik onderneem actie; but omgaan met (separable: to deal with) – hij gaat goed met kritiek om.",
          "Салдаг үйл үгийн угтвар өргөлттэй: ÓPzetten, UITvoeren, MEEdoen, TERUGkeren, VOORstellen. Гол өгүүлбэрт угтвар төгсгөлд гарна: Het museum zet de tentoonstelling op. (Музей үзэсгэлэн зохион байгуулдаг.) Ze doet mee aan het project.\n\nӨргөлтгүй угтвартай (be-, ge-, ver-, ont-, her-) үйл үгс салдаггүй: beginnen, vertalen, ontdekken. Зарим угтвар хоёулангийнх нь байж утга нь өөр болно: ondernemen (салдаггүй: хийж гүйцэтгэх) – ik onderneem actie; харин omgaan met (салдаг: харьцах) – hij gaat goed met kritiek om.",
        ),
      ),
      text(
        bi("Participle, te and subordinate clauses", "Үйлт нэр, te, дагавар өгүүлбэр"),
        bi(
          "Separable: participle ge goes in the middle: opzetten → opgezet, uitvoeren → uitgevoerd, meedoen → meegedaan. Infinitive with te: op te zetten, uit te voeren, mee te doen. In a subordinate clause the verb is joined: …omdat het museum de tentoonstelling opzet. In a cluster with modals: Het museum wil de tentoonstelling opzetten. With the perfectum: …dat het museum de tentoonstelling heeft opgezet.\n\nInseparable: no ge-: vertaald, ontdekt, bekeken; te directly before: te vertalen.",
          "Салдаг үйл үгэд: үйлт нэрийн ge дунд орно: opzetten → opgezet, uitvoeren → uitgevoerd, meedoen → meegedaan. te-тэй анхны хэлбэр: op te zetten, uit te voeren, mee te doen. Дагавар өгүүлбэрт залгаастай: …omdat het museum de tentoonstelling opzet. Модаль үгтэй бүлэгт: Het museum wil de tentoonstelling opzetten. Perfectum-д: …dat het museum de tentoonstelling heeft opgezet.\n\nСалдаггүй үйл үгэд ge- байхгүй: vertaald, ontdekt, bekeken; te шууд өмнө нь: te vertalen.",
        ),
      ),
    ],
    vocabulary: [
      w("opzetten", "опзэттэн", "to set up", "зохион байгуулах, байгуулах"),
      w("uitvoeren", "ойтвурэн", "to perform, carry out", "гүйцэтгэх, тоглох"),
      w("meedoen", "мээдун", "to take part", "оролцох"),
      w("terugkeren", "тэрюхкээрэн", "to return", "буцаж ирэх"),
      w("omgaan met", "омхаан мэт", "to deal with", "харьцах, даван гарах"),
      w("bekijken", "бэкэйкэн", "to look at", "харах, үзэх"),
      w("ontdekken", "онтдэккэн", "to discover", "нээх"),
      w("vertalen", "фэртаалэн", "to translate", "орчуулах"),
    ],
    examples: [
      ex("Het museum zet volgend jaar een nieuwe tentoonstelling op.", "хэт мюсээюм зэт фолхэнт яар эн ниувэ тэнтоонстэллинг оп", "Музей ирэх жил шинэ үзэсгэлэн зохион байгуулна."),
      ex("Ik denk dat zij graag meedoet aan het koor.", "ик дэнк дат зэй храах мээдут аан хэт коор", "Тэр найрал дуунд оролцох дуртай гэж бодож байна."),
      ex("Het toneelstuk is gisteren uitgevoerd.", "хэт тунээлстюк ис хистэрэн ойтхэвурт", "Жүжиг өчигдөр тоглогдсон."),
      ex("Het is moeilijk om dit gedicht te vertalen.", "хэт ис муйлэк ом дит хэдихт тэ фэртаалэн", "Энэ шүлгийг орчуулах хэцүү."),
    ],
    quiz: quiz([
      q("q1", bi("Participle of “opzetten”?", "“opzetten”-ий үйлт нэр?"), [o("geopzet"), o("opgezet"), o("opzet")], 1),
      q("q2", bi("Which verb is inseparable?", "Аль үйл үг салдаггүй вэ?"), [o("meedoen"), o("terugkeren"), o("vertalen")], 2),
      q("q3", bi("Hij probeert het plan ___.", "Hij probeert het plan ___."), [o("uit te voeren"), o("te uitvoeren"), o("uitte voeren")], 0),
      q("q4", bi("…omdat zij altijd ___.", "…omdat zij altijd ___."), [o("meedoet"), o("doet mee"), o("mee doet")], 0),
    ]),
  },
);

const cultureNlBe = lesson(
  "b2x-cultuur-nederland-vlaanderen",
  bi("Culture in the Netherlands and Flanders", "Нидерланд ба Фландрын соёл"),
  bi("Festivals, literature, folk traditions and language differences.", "Наадам, уран зохиол, ардын уламжлал, хэлний ялгаа."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Traditions and festivals", "Уламжлал, баяр наадам"),
        bi(
          "On 5 December the Dutch and the Flemish celebrate Sinterklaas (in Flanders Sinterklaas visits on 6 December). On 27 April the Dutch celebrate Koningsdag with orange clothes and the vrijmarkt, where everyone sells second-hand things. In Flanders, Gent has its Gentse Feesten in July, a large street festival, and many towns have a kermis (fair). Famous writers include Multatuli (Max Havelaar), Harry Mulisch and Annie M.G. Schmidt (children's poetry), and in Flanders Hugo Claus and Tom Lanoye. Dutch and Belgian cities also open museums for free during the Museumnacht.",
          "12-р сарын 5-нд голландчууд, фламандчууд Sinterklaas-ийг тэмдэглэнэ (Фландрт Sinterklaas 12-р сарын 6-нд ирдэг). 4-р сарын 27-нд голландчууд Koningsdag-ийг улбар шар хувцастай, vrijmarkt (хүн бүр хуучин эд зардаг зах)-тай тэмдэглэнэ. Фландрт Гент 7-р сард Gentse Feesten хэмээх том гудамжны наадамтай, олон хотод kermis (наадам, цэнгээнт) болдог. Нэр алдартай зохиолчид: Multatuli (Max Havelaar), Harry Mulisch, хүүхдийн яруу найрагч Annie M.G. Schmidt, Фландрт Hugo Claus, Tom Lanoye. Хотууд Museumnacht-аар музейгээ шөнө нээдэг.",
        ),
      ),
      text(
        bi("Dutch and Flemish: small differences", "Голланд ба Фландрын жижиг ялгаа"),
        bi(
          "The language is the same, but you will hear differences. In Flanders: “goeiemorgen”, “allez”, “ge” instead of “je/jij”, “een pintje” (a beer) and “kot” (a student room). In the Netherlands people say “hoi”, “doei” and “gezellig”, a word with no direct translation (cosy, pleasant, sociable). Dutch speakers tend to be direct; Flemish speakers are often more polite and indirect. Both varieties are correct Standard Dutch (Algemeen Nederlands) in writing.",
          "Хэл нь нэг ч ялгаа сонсогдоно. Фландрт: “goeiemorgen”, “allez”, “je/jij”-ийн оронд “ge”, “een pintje” (нэг шар айраг), “kot” (оюутны өрөө). Нидерландад “hoi”, “doei”, мөн “gezellig” (тухтай, таатай, нийтэч) гэх шууд орчуулгагүй үг хэлдэг. Голландууд шулуун, фламандууд илүү эелдэг, шууд бус байх хандлагатай. Бичгийн хэлэнд хоёр хувилбар хоёулаа зөв стандарт голланд (Algemeen Nederlands) юм.",
        ),
      ),
    ],
    vocabulary: [
      w("het feest", "хэт фээст", "the party, festival", "баяр, найр"),
      w("de schrijver", "дэ схрэйвэр", "the writer", "зохиолч"),
      w("het gedicht", "хэт хэдихт", "the poem", "шүлэг"),
      w("de vrijmarkt", "дэ врэймаркт", "the free market (King's Day)", "чөлөөт зах"),
      w("gezellig", "хэзэллэх", "cosy, sociable", "тухтай, таатай"),
      w("de kermis", "дэ кэрмис", "the fair", "наадам, цэнгээнт"),
      w("de gewoonte", "дэ хэвоонтэ", "the custom", "заншил"),
      w("de uitvoering", "дэ ойтвурринг", "the performance", "тоглолт, гүйцэтгэл"),
    ],
    examples: [
      ex("Op Koningsdag dragen veel mensen oranje kleren.", "оп конингсдах драхэн фээл мэнсэн оранйэ клээрэн", "Koningsdag дээр олон хүн улбар шар хувцас өмсдөг."),
      ex("In Gent vieren ze elk jaar de Gentse Feesten.", "ин хэнт фирэн зэ элк яар дэ хэнтсэ фээстэн", "Гентэд жил бүр Gentse Feesten-ийг тэмдэглэдэг."),
      ex("Dat is heel gezellig!", "дат ис хээл хэзэллэх", "Үнэхээр тухтай, таатай байна!"),
      ex("Hij heeft zijn gedichten laten uitgeven.", "хэйф хээфт зэйн хэдихтэн латэн ойтхээвэн", "Тэр шүлгээ хэвлүүлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("When is Koningsdag?", "Koningsdag хэзээ вэ?"), [o("27 april"), o("5 december"), o("1 januari")], 0),
      q("q2", bi("“Gezellig” means…", "“Gezellig” гэдэг нь…"), [bi("expensive", "үнэтэй"), bi("cosy, pleasant", "тухтай, таатай"), bi("noisy", "чимээтэй")], 1),
      q("q3", bi("Flemish people often say…", "Фламандууд ихэвчлэн…"), [o("hoi"), o("allez"), o("doei")], 1),
      q("q4", bi("Who wrote Max Havelaar?", "Max Havelaar-ыг хэн бичсэн бэ?"), [o("Mulisch"), o("Claus"), o("Multatuli")], 2),
    ]),
  },
);

const museumReading = lesson(
  "b2x-lezen-museumbezoek",
  bi("Reading: A visit to the museum", "Унших хичээл: Музейн айлчлал"),
  bi("A short story that uses separable verbs and idioms.", "Салдаг үйл үг, хэвшмэл хэллэгтэй богино өгүүллэг."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Zaterdag gingen Sanne en haar vriend Bat naar het Rijksmuseum. Bat stelde voor om eerst koffie te drinken, maar Sanne wilde met de deur in huis vallen: “Eerst De Nachtwacht!” De rij was lang, maar ze hielden vol. Voor het schilderij bleef Bat lang staan. “Ik kan niet precies zeggen waarom,” zei hij, “maar dit werk spreekt me aan.” Sanne gaf toe dat ze het eerst saai had gevonden. “Nu zie ik het pas,” zei ze, “je hebt de spijker op zijn kop geslagen: het licht maakt alles levend.”\n\nIn de zaal ernaast zette het museum een kleine tentoonstelling over Vermeer op. Ze keken de schilderijen goed na en namen foto’s zonder flits. Na afloop gooiden ze het plan om te winkelen overboord, want ze waren moe. Het was een geslaagde dag.",
          "Бямба гарагт Sanne болон түүний найз Bat Rijksmuseum-д очсон. Bat эхлээд кофе уухыг санал болгосон ч Sanne шууд гол руугаа орохыг хүссэн: “Эхлээд De Nachtwacht!” Дараалал урт байсан ч тэд тэсвэрлэсэн. Зургийн өмнө Bat удаан зогссон. “Яагаад гэдгийг нь яг хэлж чадахгүй ч, энэ бүтээл надад таалагдаж байна” гэж тэр хэлсэн. Sanne эхлээд уйтгартай санагдсан гэдгээ хүлээн зөвшөөрсөн. “Одоо л харж байна,” гэж тэр хэлсэн, “чи яг оноолоо: гэрэл бүгдийг амьд болгож байна.”\n\nХажуугийн танхимд музей Vermeer-ийн жижиг үзэсгэлэн зохион байгуулсан байв. Тэд зургуудыг сайн нягталж, гэрэлтүүлгүйгээр зураг авсан. Дараа нь ядарсан учраас дэлгүүр хэсэх төлөвлөгөөгөө орхисон. Амжилттай өдөр байв.",
        ),
      ),
      note(bi("Find the separable verbs: voorstellen, volhouden, toegeven, opzetten, nakijken, overboord gooien.", "Салдаг үйл үгсийг ол: voorstellen, volhouden, toegeven, opzetten, nakijken, overboord gooien.")),
    ],
    vocabulary: [
      w("volhouden", "фолхаудэн", "to persevere", "тэсвэрлэх, тууштай байх"),
      w("de rij", "дэ рэй", "the queue", "дараалал"),
      w("de zaal", "дэ заал", "the hall, room", "танхим"),
      w("nakijken", "накэйкэн", "to check, look over", "нягтлан харах, шалгах"),
      w("de flits", "дэ флитс", "the flash", "гэрэл (камерын)"),
      w("na afloop", "на афлоп", "afterwards", "дууссаны дараа"),
      w("geslaagd", "хэсласт", "successful", "амжилттай"),
      w("saai", "саай", "boring", "уйтгартай"),
    ],
    examples: [
      ex("Bat stelde voor om eerst koffie te drinken.", "бат стэлдэ воор ом ээрст коффи тэ дринкэн", "Bat эхлээд кофе уухыг санал болгосон."),
      ex("Ze hielden vol ondanks de lange rij.", "зэ хилдэн фол ондангкс дэ лангэ рэй", "Урт дараалал байсан ч тэд тэсвэрлэсэн."),
      ex("Het museum zette een kleine tentoonstelling op.", "хэт мюсээюм зэтэ эн клэйнэ тэнтоонстэллинг оп", "Музей жижиг үзэсгэлэн зохион байгуулсан."),
      ex("Na afloop was het een geslaagde dag.", "на афлоп вас хэт эн хэсласдэ дах", "Дууссаны дараа амжилттай өдөр болсон."),
    ],
    quiz: quiz([
      q("q1", bi("What did Sanne want to do first?", "Sanne эхлээд юу хийхийг хүссэн бэ?"), [bi("Drink coffee", "Кофе уух"), bi("See De Nachtwacht", "De Nachtwacht үзэх"), bi("Go shopping", "Дэлгүүр хэсэх")], 1),
      q("q2", bi("What did Sanne admit?", "Sanne юуг хүлээн зөвшөөрсөн бэ?"), [bi("She found it boring at first", "Эхэндээ уйтгартай санагдсан"), bi("She was late", "Хоцорсон"), bi("She lost her ticket", "Тасалбараа гээсэн")], 0),
      q("q3", bi("“De spijker op zijn kop slaan” here means…", "Энд “De spijker op zijn kop slaan” нь…"), [bi("to say exactly the right thing", "яг зөв зүйлийг хэлэх"), bi("to hit someone", "хэн нэгнийг цохих"), bi("to build", "барих")], 0),
      q("q4", bi("What did they skip at the end?", "Эцэст нь тэд юуг орхисон бэ?"), [bi("Shopping", "Дэлгүүр хэсэх"), bi("Dinner", "Оройн хоол"), bi("The Vermeer exhibition", "Vermeer-ийн үзэсгэлэн")], 0),
    ]),
  },
);

const module8: Module = {
  slug: "kunst-en-cultuur",
  number: 8,
  title: bi("Art and culture", "Урлаг ба соёл"),
  summary: bi("Dutch and Flemish art and culture, idioms and separable compound verbs.", "Голланд, Фландрын урлаг, соёл, хэвшмэл хэллэг, салдаг нийлмэл үйл үг."),
  lessons: [artVocab, idioms, separable, cultureNlBe, museumReading],
};

/* ───────────── Module 9: Society ───────────── */

const integrationLesson = lesson(
  "b2x-integratie-en-samenleving",
  bi("Integration and society", "Нэгдэл ба нийгэм"),
  bi("Living together, inburgering, and verbs with fixed prepositions (erop, ervoor).", "Хамт амьдрах, inburgering, тогтсон угтвартай үйл үг (erop, ervoor)."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Living together in a diverse society", "Олон янзын нийгэмд хамт амьдрах"),
        bi(
          "Modern Dutch and Flemish society is diverse (divers): people with many backgrounds, languages and religions live together. Newcomers follow an integration programme (inburgering) and learn the language and the rules (de normen en waarden). Important words: de achtergrond, de gelijkheid (equality), de discriminatie, het vooroordeel (prejudice), het vrijwilligerswerk (volunteer work), de buurt, het contact. Many people think that participation in society (maatschappelijke participatie) starts with language, work and meeting neighbours.",
          "Орчин үеийн Нидерланд, Фландрын нийгэм олон янз (divers): янз бүрийн гарал, хэл, шашны хүмүүс хамт амьдардаг. Шинээр ирсэн хүмүүс нэгдлийн хөтөлбөр (inburgering)-д хамрагдаж, хэл болон дүрэм, үнэт зүйлсийг (de normen en waarden) сурдаг. Чухал үгс: de achtergrond (гарал), de gelijkheid (тэгш байдал), de discriminatie (ялгаварлал), het vooroordeel (өрөөсгөл үзэл), het vrijwilligerswerk (сайн дурын ажил), de buurt (хөрш зэргэлдээ), het contact. Нийгмийн оролцоо (maatschappelijke participatie) хэл, ажил, хөршүүдтэйгээ танилцахаас эхэлдэг гэж олон хүн үздэг.",
        ),
      ),
      text(
        bi("Fixed prepositions with er-", "er-тэй тогтсон угтвар"),
        bi(
          "Many Dutch verbs and adjectives take a fixed preposition. When the object is a clause or something already mentioned, the preposition joins er-: \n• rekenen op → Ik reken erop dat hij komt.\n• zorgen voor → We zorgen ervoor dat iedereen meedoet.\n• afhangen van → Dat hangt ervan af of het lukt.\n• uitgaan van → We gaan ervan uit dat het werkt.\n• waarde hechten aan → Ze hecht er veel waarde aan.\nThese forms are typical of B2 writing. Remember that the preposition stays in the main clause: Ik reken erop, dat hij komt.",
          "Олон голланд үйл үг, тэмдэг нэр тогтсон угтвартай. Объект нь өгүүлбэр эсвэл өмнө дурдсан зүйл бол угтвар er-тэй нийлнэ:\n• rekenen op → Ik reken erop dat hij komt. (Тэр ирнэ гэдэгт найдаж байна.)\n• zorgen voor → We zorgen ervoor dat iedereen meedoet. (Бид бүгд оролцохыг хангана.)\n• afhangen van → Dat hangt ervan af of het lukt. (Энэ нь амжилттай болох эсэхээс хамаарна.)\n• uitgaan van → We gaan ervan uit dat het werkt. (Бид энэ ажиллана гэж үзэж байна.)\n• waarde hechten aan → Ze hecht er veel waarde aan. (Тэр үүнд чухал ач холбогдол өгдөг.)\nЭдгээр хэлбэр B2 бичгийн хэлэнд түгээмэл. Угтвар гол өгүүлбэрт үлддэг гэдгийг санаарай: Ik reken erop, dat hij komt.",
        ),
      ),
    ],
    vocabulary: [
      w("de inburgering", "дэ инбюргэринг", "integration programme", "нэгдлийн хөтөлбөр"),
      w("de gelijkheid", "дэ хэлэйкхэйт", "equality", "тэгш байдал"),
      w("het vooroordeel", "хэт воорордээл", "the prejudice", "өрөөсгөл үзэл"),
      w("de achtergrond", "дэ ахтэрхрон(т)", "the background", "гарал, суурь"),
      w("deelnemen", "дээлнээмэн", "to participate", "оролцох"),
      w("het vrijwilligerswerk", "хэт врэйвиллэхэрсвэрк", "volunteer work", "сайн дурын ажил"),
      w("rekenen op", "рээкэнэн оп", "to count on", "найдах"),
      w("uitgaan van", "ойтхаан фан", "to assume", "үндэс болгох, үзэх"),
    ],
    examples: [
      ex("Ik reken erop dat iedereen zich aan de afspraken houdt.", "ик рээкэн эроп дат идэрээн зих аан дэ афспраакэн хаудт", "Бүгд тохиролцоогоо мөрдөнө гэдэгт найдаж байна."),
      ex("We zorgen ervoor dat iedereen kan meedoen.", "вэ зоорхэн эрвоор дат идэрээн кан мээдун", "Бид бүгд оролцох боломжтой байхыг хангана."),
      ex("Dat hangt ervan af of je werk vindt.", "дат хангт эрфан аф оф йэ вэрк финт", "Энэ нь чамайг ажил олох эсэхээс хамаарна."),
      ex("Veel buren doen aan vrijwilligerswerk.", "фээл бюрэн дун аан врэйвиллэхэрсвэрк", "Олон хөрш сайн дурын ажил хийдэг."),
    ],
    quiz: quiz([
      q("q1", bi("Ik reken ___ dat je komt.", "Ik reken ___ dat je komt."), [o("op"), o("erop"), o("ervoor")], 1),
      q("q2", bi("“Het vooroordeel” means…", "“Het vooroordeel” гэдэг нь…"), [bi("a prejudice", "өрөөсгөл үзэл"), bi("a judgement in court", "шүүхийн шийдвэр"), bi("a preface", "өмнөх үг")], 0),
      q("q3", bi("We zorgen ___ dat het lukt.", "We zorgen ___ dat het lukt."), [o("erop"), o("ervan"), o("ervoor")], 2),
      q("q4", bi("Dat hangt ___ af.", "Dat hangt ___ af."), [o("ervan"), o("ervoor"), o("erop")], 0),
    ]),
  },
);

const politicsLesson = lesson(
  "b2x-politiek-nederland-belgie",
  bi("Politics in the Netherlands and Belgium", "Нидерланд, Бельгийн улс төр"),
  bi("Parliament, government, elections and how to talk about them.", "Парламент, засгийн газар, сонгууль, тэдгээрийн тухай ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("How the two countries are governed", "Хоёр улс хэрхэн удирддаг вэ"),
        bi(
          "The Netherlands is a constitutional monarchy: the king is head of state, but the government (het kabinet) is responsible to parliament. The Tweede Kamer has 150 members, the Eerste Kamer 75. After elections the parties negotiate a coalition (de formatie), because no party has a majority alone. Belgium is a federal state with a king, a federal parliament and regional governments: Vlaanderen, Wallonië and Brussel, plus language communities. Flanders has its own Vlaams Parlement and Vlaamse regering. Voting (stemmen) is compulsory in Belgium, but not in the Netherlands.",
          "Нидерланд бол үндсэн хуульт хаант засаглалтай: хаан төрийн тэргүүн боловч засгийн газар (het kabinet) парламентын өмнө хариуцлага хүлээдэг. Tweede Kamer 150, Eerste Kamer 75 гишүүнтэй. Сонгуулийн дараа нам дангаараа олонх болдоггүй тул нам нэгдэн эвсэл (de formatie) байгуулахаар хэлэлцдэг. Бельги бол хаантай, холбооны парламенттай, бүс нутгийн засгийн газруудтай (Vlaanderen, Wallonië, Brussel) мөн хэлний нийгэмлэгүүдтэй холбооны улс. Фландр өөрийн Vlaams Parlement, Vlaamse regering-тэй. Бельгид санал өгөх (stemmen) заавал биелүүлэх үүрэг, харин Нидерландад тийм биш.",
        ),
      ),
      text(
        bi("Formal ways to talk about politics", "Улс төрийн тухай албан ёсны хэллэг"),
        bi(
          "Newspapers use the passive and nominal style: Er wordt gestemd op 15 maart. De verkiezingen worden gehouden… Het kabinet is gevallen (the government has resigned). Typical phrases: de stemmen tellen, een wet aannemen (to pass a law), een motie indienen, een standpunt innemen, het regeerakkoord, de oppositie. Use men and passives instead of ik in reports: Men verwacht dat de coalitie snel wordt gevormd.",
          "Сонин хэвлэл үйлдэгдэх хэв, нэр үгийн хэлбэрийг хэрэглэнэ: Er wordt gestemd op 15 maart. (3-р сарын 15-нд санал авна.) De verkiezingen worden gehouden… Het kabinet is gevallen (засгийн газар огцорсон). Ердийн хэллэгүүд: de stemmen tellen (санал тоолох), een wet aannemen (хууль батлах), een motie indienen (санал өргөн барих), een standpunt innemen (байр суурь илэрхийлэх), het regeerakkoord (эвслийн гэрээ), de oppositie (сөрөг хүчин). Тайланд ik-ийн оронд men болон үйлдэгдэх хэвийг хэрэглэ: Men verwacht dat de coalitie snel wordt gevormd. (Эвсэл удахгүй байгуулагдана гэж найдаж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("de verkiezing", "дэ фэркизинг", "the election", "сонгууль"),
      w("het kabinet", "хэт кабинэт", "the cabinet, government", "засгийн газар"),
      w("de coalitie", "дэ коалитси", "the coalition", "эвсэл"),
      w("de oppositie", "дэ оппозитси", "the opposition", "сөрөг хүчин"),
      w("stemmen", "стэммэн", "to vote", "санал өгөх"),
      w("de wet", "дэ вэт", "the law", "хууль"),
      w("aannemen", "аанээмэн", "to pass, adopt", "батлах, хүлээн авах"),
      w("het parlement", "хэт парлэмэнт", "the parliament", "парламент"),
    ],
    examples: [
      ex("Na de verkiezingen wordt een coalitie gevormd.", "на дэ фэркизингэн вордт эн коалитси хэвормт", "Сонгуулийн дараа эвсэл байгуулагдана."),
      ex("In België is stemmen verplicht.", "ин бэлхи ис стэммэн фэрплихт", "Бельгид санал өгөх нь заавал."),
      ex("Het parlement heeft de nieuwe wet aangenomen.", "хэт парлэмэнт хээфт дэ ниувэ вэт аанхэнээмэн", "Парламент шинэ хуулийг баталсан."),
      ex("De oppositie diende een motie in.", "дэ оппозитси динде эн моотси ин", "Сөрөг хүчин санал өргөн барьсан."),
    ],
    quiz: quiz([
      q("q1", bi("How many members does the Tweede Kamer have?", "Tweede Kamer хэдэн гишүүнтэй вэ?"), [o("75"), o("150"), o("200")], 1),
      q("q2", bi("Voting is compulsory in…", "Санал өгөх нь заавал…"), [o("België"), o("Nederland"), bi("both", "хоёулаа")], 0),
      q("q3", bi("“De oppositie” is…", "“De oppositie” гэдэг нь…"), [bi("the parties not in government", "засгийн газарт ороогүй намууд"), bi("the king", "хаан"), bi("the election", "сонгууль")], 0),
      q("q4", bi("Past participle of “aannemen”?", "“aannemen”-ий үйлт нэр?"), [o("aangenomen"), o("geaannomen"), o("aannomen")], 0),
    ]),
  },
);

const formalLetter = lesson(
  "b2x-formele-brief",
  bi("The formal letter", "Албан ёсны захидал"),
  bi("Structure, register and standard phrases of a letter or email of complaint or request.", "Гомдол, хүсэлтийн захидал, имэйлийн бүтэц, хэв маяг, тогтсон хэллэг."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Structure and register", "Бүтэц ба хэв маяг"),
        bi(
          "A formal letter (een formele brief) uses u, not je. Structure: 1. Aanhef: Geachte heer/mevrouw, / Geachte heer De Vries, 2. Aanleiding (reason): Naar aanleiding van… / Hierbij wil ik… 3. Kern (core): your problem or request with facts. 4. Verzoek (request): Ik verzoek u vriendelijk om… 5. Afsluiting: Ik zie uw reactie met belangstelling tegemoet. Bij voorbaat dank. 6. Groet: Met vriendelijke groet, + name.\n\nAvoid colloquial words (hoi, gewoon, ff). Write complete sentences and prefer the passive or nominal style over “ik vind”.",
          "Албан ёсны захидал (een formele brief)-д u хэрэглэнэ, je биш. Бүтэц: 1. Aanhef (мэндчилгээ): Geachte heer/mevrouw, / Geachte heer De Vries, 2. Aanleiding (шалтгаан): Naar aanleiding van… / Hierbij wil ik… 3. Kern (гол агуулга): таны асуудал, хүсэлт баримттай. 4. Verzoek (хүсэлт): Ik verzoek u vriendelijk om… 5. Afsluiting (төгсгөл): Ik zie uw reactie met belangstelling tegemoet. Bij voorbaat dank. 6. Groet (мэндчилгээ): Met vriendelijke groet, + нэр.\n\nЯриа хэлний үгсээс (hoi, gewoon, ff) зайлсхий. Бүрэн өгүүлбэр бич, “ik vind”-ийн оронд үйлдэгдэх хэв, нэр үгийн хэлбэрийг илүүд үз.",
        ),
      ),
      text(
        bi("Useful phrases", "Хэрэгтэй хэллэгүүд"),
        bi(
          "• Naar aanleiding van uw advertentie… (With reference to your advertisement…)\n• Hierbij deel ik u mede dat… (I hereby inform you that…)\n• Helaas moet ik constateren dat… (Unfortunately I must note that…)\n• Ik verzoek u daarom het bedrag terug te storten.\n• Graag ontvang ik binnen veertien dagen een reactie.\n• In de bijlage vindt u… (You will find attached…)\n• Mocht u vragen hebben, dan kunt u contact met mij opnemen.\n\n“Mocht u…” is a formal conditional: Mocht u vragen hebben, dan… The verb comes first and “dan” opens the main clause.",
          "• Naar aanleiding van uw advertentie… (Таны зарыг үндэслэн…)\n• Hierbij deel ik u mede dat… (Үүгээр таньд мэдэгдье…)\n• Helaas moet ik constateren dat… (Харамсалтай нь, … гэдгийг тэмдэглэхээс аргагүй…)\n• Ik verzoek u daarom het bedrag terug te storten. (Тиймээс дүнг буцаан шилжүүлэхийг хүсье.)\n• Graag ontvang ik binnen veertien dagen een reactie. (Арван дөрвөн хоногийн дотор хариу авбал баярлана.)\n• In de bijlage vindt u… (Хавсралтад … байгаа.)\n• Mocht u vragen hebben, dan kunt u contact met mij opnemen. (Асуулт байвал надтай холбогдоно уу.)\n\n“Mocht u…” нь албан ёсны нөхцөл: Mocht u vragen hebben, dan… Үйл үг эхэнд, “dan” гол өгүүлбэрийг эхлүүлнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("geachte", "хэахтэ", "dear (formal)", "эрхэм"),
      w("naar aanleiding van", "наар аанлэйдинг фан", "with reference to", "…-ийг үндэслэн"),
      w("hierbij", "хийрбэй", "hereby", "үүгээр"),
      w("verzoeken", "фэрзукэн", "to request", "хүсэх (албан ёсоор)"),
      w("de bijlage", "дэ бэйлаахэ", "the attachment", "хавсралт"),
      w("terugstorten", "тэрюхстортэн", "to refund", "буцаан шилжүүлэх"),
      w("bij voorbaat", "бэй воорбаат", "in advance", "урьдчилан"),
      w("de klacht", "дэ клахт", "the complaint", "гомдол"),
    ],
    examples: [
      ex("Naar aanleiding van uw advertentie wil ik graag solliciteren.", "наар аанлэйдинг фан ю адфэртэнси вил ик храах соллитэтирэн", "Таны зарыг үндэслэн ажилд орохыг хүсэж байна."),
      ex("Helaas moet ik constateren dat het product beschadigd is.", "хэлаас мут ик констатээрэн дат хэт продюкт бэсхадихт ис", "Харамсалтай нь, бүтээгдэхүүн гэмтсэн байна."),
      ex("Ik verzoek u het bedrag terug te storten.", "ик фэрзук ю хэт бэдрах тэрюх тэ стортэн", "Дүнг буцаан шилжүүлэхийг хүсье."),
      ex("Mocht u vragen hebben, dan kunt u contact met mij opnemen.", "мохт ю врахэн хэбэн дан кюнт ю контакт мэт мэй опнээмэн", "Асуулт байвал надтай холбогдоно уу."),
    ],
    quiz: quiz([
      q("q1", bi("A formal letter opens with…", "Албан ёсны захидал … гэж эхэлнэ"), [o("Hoi!"), o("Geachte mevrouw,"), o("Beste vriend,")], 1),
      q("q2", bi("Which closing is formal?", "Аль төгсгөл албан ёсных вэ?"), [o("Doei!"), o("Groetjes"), o("Met vriendelijke groet,")], 2),
      q("q3", bi("“Bij voorbaat dank” means…", "“Bij voorbaat dank” гэдэг нь…"), [bi("Thanks in advance", "Урьдчилан талархал илэрхийлье"), bi("Many thanks, goodbye", "Баярлалаа, баяртай"), bi("No thanks", "Баярлалаа, хэрэггүй")], 0),
      q("q4", bi("Mocht u vragen hebben, ___ kunt u bellen.", "Mocht u vragen hebben, ___ kunt u bellen."), [o("dan"), o("dat"), o("toen")], 0),
    ]),
  },
);

const essayMarkers = lesson(
  "b2x-betoog-en-verbindingswoorden",
  bi("The argumentative text and discourse markers", "Аргументтэй эссэ ба холбоос үгс"),
  bi("Bovendien, daarentegen, kortom: structure an argument.", "Bovendien, daarentegen, kortom: аргументыг бүтэцлэх."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Structure of a betoog", "Betoog-ийн бүтэц"),
        bi(
          "A betoog is a text in which you defend a standpoint with arguments. Structure:\n1. Inleiding: topic and your standpoint (Mijns inziens moet…).\n2. Argumenten: usually two or three, each with an explanation or example.\n3. Tegenargument and weerlegging (refutation): Sommigen beweren dat… Dat klopt echter niet, want…\n4. Conclusie: Kortom, … / Samenvattend…\nEach paragraph (alinea) has one main idea.",
          "Betoog бол аргументаар байр суурийг хамгаалах бичвэр. Бүтэц:\n1. Inleiding (оршил): сэдэв ба таны байр суурь (Mijns inziens moet…).\n2. Argumenten (аргумент): ихэвчлэн хоёр, гурав, тус бүрдээ тайлбар эсвэл жишээтэй.\n3. Tegenargument (эсрэг аргумент) ба weerlegging (няцаалт): Sommigen beweren dat… Dat klopt echter niet, want…\n4. Conclusie (дүгнэлт): Kortom, … / Samenvattend…\nӨгүүлэл (alinea) бүр нэг гол санаатай.",
        ),
      ),
      text(
        bi("Discourse markers and their word order", "Холбоос үгс ба үгийн дараалал"),
        bi(
          "Adding: bovendien, daarnaast, ook, verder. Contrast: daarentegen (on the other hand), echter, maar, toch, desondanks. Cause/result: daarom, dus, hierdoor, namelijk (explains the reason). Order: ten eerste, ten tweede, tot slot. Summary: kortom, samenvattend, al met al.\n\nWord order: after bovendien, daarentegen, echter (as first word), daarom, dus the verb is second (inversion): Bovendien is het goedkoper. Het milieu wordt daarentegen steeds slechter. But maar, want, dus, en, of keep normal word order after them: Ik ben moe, maar ik werk door.",
          "Нэмэх: bovendien (түүнчлэн), daarnaast, ook, verder. Эсрэгцүүлэх: daarentegen (харин), echter, maar, toch, desondanks. Шалтгаан/үр дүн: daarom, dus, hierdoor, namelijk (шалтгааныг тайлбарлана). Дараалал: ten eerste, ten tweede, tot slot. Дүгнэх: kortom, samenvattend, al met al.\n\nҮгийн дараалал: bovendien, daarentegen, echter (өгүүлбэр эхэнд), daarom, dus-ийн дараа үйл үг хоёрдугаарт (урвуу дараалал): Bovendien is het goedkoper. Het milieu wordt daarentegen steeds slechter. Харин maar, want, dus (холбох), en, of-ийн дараа ердийн дараалал: Ik ben moe, maar ik werk door.",
        ),
      ),
      note(bi("Do not overuse markers: one per sentence at most, and each must make the logic clearer.", "Холбоос үгийг хэтрүүлж болохгүй: өгүүлбэр бүрт нэгээс илүүгүй, логикийг тодруулж байх ёстой.")),
    ],
    vocabulary: [
      w("bovendien", "бовэндин", "moreover", "түүнчлэн"),
      w("daarentegen", "даарэнтээхэн", "on the other hand", "харин"),
      w("kortom", "кортом", "in short", "товчхондоо"),
      w("echter", "эхтэр", "however", "гэвч"),
      w("desondanks", "дэсондангс", "nevertheless", "ийм ч ч байсан"),
      w("namelijk", "наамэлэк", "namely, because", "учир нь"),
      w("tot slot", "тот слот", "finally", "эцэст нь"),
      w("het tegenargument", "хэт тээхэнархюмэнт", "the counter-argument", "эсрэг аргумент"),
    ],
    examples: [
      ex("Bovendien is het openbaar vervoer goedkoper dan de auto.", "бовэндин ис хэт оопэнбаар фэрвуур хутькупэр дан дэ ауто", "Түүнчлэн нийтийн тээвэр машинаас хямд."),
      ex("In de stad is het druk; op het platteland is het daarentegen rustig.", "ин дэ стад ис хэт дрюк оп хэт платтэланд ис хэт даарэнтээхэн рюстэх", "Хотод хөл хөдөлгөөн ихтэй; харин хөдөө тайван."),
      ex("De maatregel werkt namelijk niet.", "дэ матрээхэл вэркт наамэлэк нийт", "Учир нь энэ арга хэмжээ үр дүнгүй."),
      ex("Kortom, de overheid moet snel handelen.", "кортом дэ оовэрхэйт мут снэл хандэлэн", "Товчхондоо, төр түргэн арга хэмжээ авах ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("Which marker means “on the other hand”?", "Аль үг “харин” гэсэн утгатай вэ?"), [o("bovendien"), o("daarentegen"), o("kortom")], 1),
      q("q2", bi("Bovendien ___ het goedkoper.", "Bovendien ___ het goedkoper."), [o("het is"), o("is het"), o("is")], 1),
      q("q3", bi("Which word summarises a text?", "Аль үг бичвэрийг дүгнэдэг вэ?"), [o("kortom"), o("echter"), o("daarnaast")], 0),
      q("q4", bi("After “maar” the word order is…", "“maar”-ын дараа үгийн дараалал…"), [bi("inverted", "урвуу"), bi("normal", "ердийн"), bi("verb last", "үйл үг төгсгөлд")], 1),
    ]),
  },
);

const essayReading = lesson(
  "b2x-lezen-betoog-stemrecht",
  bi("Reading: An argumentative text on voting age", "Унших хичээл: Сонгох эрхийн насны тухай betoog"),
  bi("A model betoog with introduction, arguments, counter-argument and conclusion.", "Оршил, аргумент, эсрэг аргумент, дүгнэлттэй загвар betoog."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Moeten jongeren vanaf zestien mogen stemmen?\n\nMijns inziens moet de stemgerechtigde leeftijd worden verlaagd naar zestien jaar. Ten eerste zijn jongeren al verantwoordelijk voor hun eigen keuzes: ze kunnen werken en belasting betalen. Bovendien hebben politieke besluiten over onderwijs en klimaat vooral gevolgen voor hun toekomst. Daarnaast blijkt uit onderzoek dat jongeren die jong leren stemmen, later vaker blijven stemmen.\n\nSommigen beweren dat zestienjarigen nog te weinig levenservaring hebben. Dat klopt echter niet helemaal: ook veel volwassenen kennen de partijprogramma’s niet. Op scholen kan men daarentegen juist veel aandacht aan politiek besteden, zodat jongeren zich beter kunnen informeren.\n\nKortom, het verlagen van de stemleeftijd versterkt de democratie. Daarom pleit ik ervoor dat de regering dit plan zo snel mogelijk invoert.",
          "Залуус арван зургаагаас эхлэн санал өгөх эрхтэй байх ёстой юу?\n\nМиний бодлоор сонгох эрхийн насыг арван зургаа болгож буулгах ёстой. Нэгдүгээрт, залуус өөрсдийн сонголтдоо аль хэдийн хариуцлага хүлээдэг: ажил хийж, татвар төлдөг. Түүнчлэн боловсрол, уур амьсгалын тухай улс төрийн шийдвэрүүд голчлон тэдний ирээдүйд нөлөөлдөг. Үүнээс гадна, залуу байхдаа санал өгч сурсан хүмүүс хожим нь илүү олон удаа санал өгдөг нь судалгаагаар харагддаг.\n\nЗарим нь арван зургаан настнууд амьдралын туршлага хэтэрхий багатай гэж ярьдаг. Энэ нь бүрэн үнэн биш: насанд хүрэгчдийн олон нь ч намын хөтөлбөрийг мэддэггүй. Харин сургуулиудад улс төрд онцгой анхаарал хандуулж болох бөгөөд ингэснээр залуус илүү сайн мэдээлэл авч чадна.\n\nТовчхондоо, сонгох насыг бууруулах нь ардчиллыг бэхжүүлнэ. Тиймээс засгийн газар энэ төлөвлөгөөг аль болох хурдан хэрэгжүүлэхийг уриалж байна.",
        ),
      ),
      note(bi("Count the markers: ten eerste, bovendien, daarnaast, echter, daarentegen, kortom, daarom.", "Холбоос үгсийг тоол: ten eerste, bovendien, daarnaast, echter, daarentegen, kortom, daarom.")),
    ],
    vocabulary: [
      w("de stemgerechtigde leeftijd", "дэ стэмхэрэхтихдэ лээфтэйт", "the voting age", "сонгох эрхийн нас"),
      w("verlagen", "фэрлаахэн", "to lower", "бууруулах"),
      w("verantwoordelijk", "фэрантвордэлэк", "responsible", "хариуцлагатай"),
      w("het besluit", "хэт бэслойт", "the decision", "шийдвэр"),
      w("de levenservaring", "дэ лээвэнсэрфаринг", "life experience", "амьдралын туршлага"),
      w("pleiten voor", "плэйтэн воор", "to argue for", "дэмжиж уриалах"),
      w("invoeren", "инвурэн", "to introduce", "нэвтрүүлэх, хэрэгжүүлэх"),
      w("versterken", "фэрстэркэн", "to strengthen", "бэхжүүлэх"),
    ],
    examples: [
      ex("Ten eerste zijn jongeren al verantwoordelijk voor hun keuzes.", "тэн ээрстэ зэйн йонгэрэн ал фэрантвордэлэк воор хюн кёзэс", "Нэгдүгээрт, залуус өөрсдийн сонголтдоо аль хэдийн хариуцлага хүлээдэг."),
      ex("Sommigen beweren dat zestienjarigen te weinig ervaring hebben.", "соммэхэн бэвэйрэн дат зэстиэнярихэн тэ вэйнэх эрфаринг хээбэн", "Зарим нь арван зургаан настнууд туршлага багатай гэж ярьдаг."),
      ex("Daarom pleit ik ervoor dat de regering dit invoert.", "даарөм плэйт ик эрвоор дат дэ рэхээринг дит инвурт", "Тиймээс засгийн газар үүнийг хэрэгжүүлэхийг уриалж байна."),
      ex("Het verlagen van de leeftijd versterkt de democratie.", "хэт фэрлаахэн фан дэ лээфтэйт фэрстэркт дэ дэмокраатси", "Насыг бууруулах нь ардчиллыг бэхжүүлнэ."),
    ],
    quiz: quiz([
      q("q1", bi("What is the author's standpoint?", "Зохиогчийн байр суурь юу вэ?"), [bi("Lower the voting age to 16", "Сонгох насыг 16 болгох"), bi("Raise the voting age", "Сонгох насыг нэмэх"), bi("No elections", "Сонгууль хийхгүй байх")], 0),
      q("q2", bi("Which marker introduces the counter-argument?", "Аль үг эсрэг аргументыг эхлүүлж байна вэ?"), [o("Ten eerste"), o("Sommigen beweren dat"), o("Kortom")], 1),
      q("q3", bi("“Pleiten voor” means…", "“Pleiten voor” гэдэг нь…"), [bi("to argue in favour of", "дэмжиж уриалах"), bi("to plant", "тарих"), bi("to play", "тоглох")], 0),
      q("q4", bi("The conclusion starts with…", "Дүгнэлт … гэж эхэлнэ"), [o("Bovendien"), o("Kortom"), o("Daarnaast")], 1),
    ]),
  },
);

const module9: Module = {
  slug: "samenleving",
  number: 9,
  title: bi("Society", "Нийгэм"),
  summary: bi("Integration and politics, formal letters and the argumentative text.", "Нэгдэл, улс төр, албан ёсны захидал, аргументтэй эссэ."),
  lessons: [integrationLesson, politicsLesson, formalLetter, essayMarkers, essayReading],
};

/* ───────────── Module 10: Review and B2 assessment ───────────── */

const reviewOne = lesson(
  "b2x-herhaling-modules-1-5",
  bi("Review: tenses, passive, conjunctions, participles", "Давтлага: цаг, үйлдэгдэх хэв, холбоос, үйлт нэр"),
  bi("A compact review of the main B2 grammar from modules 1–5.", "1–5-р модулийн B2 дүрмийн гол агуулгын товч давтлага."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Tenses and the irreal past", "Цаг ба бодит бус өнгөрсөн"),
        bi(
          "Check the system: present (ik werk), imperfectum (ik werkte), perfectum (ik heb gewerkt), plusquamperfectum (ik had gewerkt), future (ik zal werken / ik ga werken). For an unreal past use zou hebben/zijn + participle: Als ik had geweten dat je kwam, zou ik zijn blijven wachten. Or the shorter had + participle in both clauses: Als ik had gewild, had ik het gedaan.\n\nPassive in all tenses: wordt gebouwd, werd gebouwd, is gebouwd, was gebouwd, zal worden gebouwd, moet worden gebouwd.",
          "Системээ шалга: одоо (ik werk), imperfectum (ik werkte), perfectum (ik heb gewerkt), plusquamperfectum (ik had gewerkt), ирээдүй (ik zal werken / ik ga werken). Бодит бус өнгөрсөнд zou hebben/zijn + үйлт нэр: Als ik had geweten dat je kwam, zou ik zijn blijven wachten. (Чамайг ирнэ гэж мэдсэн бол хүлээсээр байх байсан.) Эсвэл хоёр өгүүлбэрт had + үйлт нэр: Als ik had gewild, had ik het gedaan. (Хүссэн бол хийх байсан.)\n\nБүх цагийн үйлдэгдэх хэв: wordt gebouwd, werd gebouwd, is gebouwd, was gebouwd, zal worden gebouwd, moet worden gebouwd.",
        ),
      ),
      text(
        bi("Conjunctions and participles", "Холбоос ба үйлт нэр"),
        bi(
          "nadat + plusquamperfectum or perfectum: Nadat hij had gegeten, ging hij weg. tenzij (unless): Ik kom, tenzij het regent. mits (provided that): Je mag mee, mits je op tijd bent. All three send the verb to the end.\n\nParticiples as adjectives: present participle (-end): de lachende man; past participle: het gesloten raam, de bekende schrijver. Nominalisation: het lopen, het leren, de beslissing, de verandering: Het leren van een taal kost tijd.",
          "nadat + plusquamperfectum эсвэл perfectum: Nadat hij had gegeten, ging hij weg. (Хоолоо идсэний дараа тэр явсан.) tenzij (…-аас бусад тохиолдолд): Ik kom, tenzij het regent. mits (…нөхцөлтэйгээр): Je mag mee, mits je op tijd bent. Гурвуулаа үйл үгийг төгсгөлд оруулна.\n\nТэмдэг нэр болсон үйлт нэр: одоо цагийн (-end): de lachende man (инээж буй эр); өнгөрсөн цагийн: het gesloten raam (хаалттай цонх), de bekende schrijver. Нэрлэсэн хэлбэр: het lopen, het leren, de beslissing, de verandering: Het leren van een taal kost tijd. (Хэл сурах нь цаг хугацаа шаарддаг.)",
        ),
      ),
    ],
    vocabulary: [
      w("de beslissing", "дэ бэслиссинг", "the decision", "шийдвэр"),
      w("de verandering", "дэ фэрандэринг", "the change", "өөрчлөлт"),
      w("tenzij", "тэнзэй", "unless", "…-аас бусад тохиолдолд"),
      w("mits", "мидс", "provided that", "…нөхцөлтэйгээр"),
      w("nadat", "надат", "after (conjunction)", "…-ийн дараа"),
      w("gesloten", "хэслоотэн", "closed", "хаалттай"),
      w("lachend", "лахэнт", "laughing", "инээж буй"),
      w("vorig", "форэх", "last, previous", "өнгөрсөн, өмнөх"),
    ],
    examples: [
      ex("Als ik het had geweten, zou ik zijn gekomen.", "алс ик хэт хат хэвээтэн зау ик зэйн хэкоомэн", "Мэдсэн бол би ирэх байсан."),
      ex("Nadat hij had gegeten, ging hij naar bed.", "надат хэйф хат хэхээтэн хинг хэйф нар бэт", "Хоолоо идсэний дараа тэр орондоо орсон."),
      ex("Je mag mee, mits je op tijd bent.", "йэ мах мээ мидс йэ оп тэйт бэнт", "Цагтаа ирэх нөхцөлтэйгээр чи хамт явж болно."),
      ex("Het leren van een taal kost tijd.", "хэт лээрэн фан эн таал кост тэйт", "Хэл сурах нь цаг хугацаа шаарддаг."),
    ],
    quiz: quiz([
      q("q1", bi("Als ik rijk was geweest, ___ ik het huis hebben gekocht.", "Als ik rijk was geweest, ___ ik het huis hebben gekocht."), [o("had"), o("zou"), o("zal")], 1),
      q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [o("Ik kom, tenzij het regent."), o("Ik kom, tenzij regent het."), o("Ik kom, tenzij het regenen.")], 0),
      q("q3", bi("“Het gesloten raam” is…", "“Het gesloten raam” нь…"), [bi("a present participle", "одоо цагийн үйлт нэр"), bi("a past participle used as adjective", "тэмдэг нэр болсон өнгөрсөн цагийн үйлт нэр"), bi("an infinitive", "анхны хэлбэр")], 1),
      q("q4", bi("Passive future: De brug ___ gebouwd.", "Үйлдэгдэх ирээдүй: De brug ___ gebouwd."), [o("is worden"), o("zal worden"), o("zal zijn worden")], 1),
    ]),
  },
);

const reviewTwo = lesson(
  "b2x-herhaling-modules-6-9",
  bi("Review: indirect speech, clusters, idioms, markers", "Давтлага: шууд бус яриа, үйл үгийн бүлэг, хэллэг, холбоос"),
  bi("Put the grammar of modules 6–9 together in short exercises.", "6–9-р модулийн дүрмийг богино дасгалаар нэгтгэ."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Indirect speech and verb clusters", "Шууд бус яриа ба үйл үгийн бүлэг"),
        bi(
          "Transform direct speech: “Ik heb mijn werk afgerond,” zei hij. → Hij zei dat hij zijn werk had afgerond. “Kom je morgen?” vroeg ze. → Ze vroeg of ik de volgende dag zou komen. Reporting verbs show attitude: beweren (claims), ontkennen (denies), toegeven (admits).\n\nVerb clusters: put the finite verb first in the cluster: dat hij het heeft kunnen doen, dat hij zou moeten komen, dat ik de fiets heb laten repareren. Modal in the perfectum + infinitive = double infinitive: heeft kunnen, heeft moeten.",
          "Шууд яриаг хөрвүүл: “Ik heb mijn werk afgerond,” zei hij. → Hij zei dat hij zijn werk had afgerond. “Kom je morgen?” vroeg ze. → Ze vroeg of ik de volgende dag zou komen. Дамжуулах үйл үгс хандлагыг харуулна: beweren (баталдаг), ontkennen (үгүйсгэдэг), toegeven (хүлээн зөвшөөрдөг).\n\nҮйл үгийн бүлэг: хувирсан үйл үгийг бүлгийн эхэнд тавь: dat hij het heeft kunnen doen, dat hij zou moeten komen, dat ik de fiets heb laten repareren. Perfectum дахь модаль үг + үйл үг = давхар infinitive: heeft kunnen, heeft moeten.",
        ),
      ),
      text(
        bi("Idioms, separable verbs, markers", "Хэллэг, салдаг үйл үг, холбоос"),
        bi(
          "Separable verbs: Het museum zet de tentoonstelling op → …omdat het museum de tentoonstelling opzet → opgezet → op te zetten. Idioms keep their fixed form: de spijker op zijn kop slaan, het ijs breken, door de mand vallen. Markers: bovendien and daarentegen are followed by inversion; maar, want, dus keep normal order. Formal letters: Geachte…, Naar aanleiding van…, Ik verzoek u…, Met vriendelijke groet.",
          "Салдаг үйл үг: Het museum zet de tentoonstelling op → …omdat het museum de tentoonstelling opzet → opgezet → op te zetten. Хэллэг тогтсон хэлбэрээ хадгална: de spijker op zijn kop slaan, het ijs breken, door de mand vallen. Холбоос: bovendien, daarentegen-ий дараа урвуу дараалал; maar, want, dus-ийн дараа ердийн дараалал. Албан ёсны захидал: Geachte…, Naar aanleiding van…, Ik verzoek u…, Met vriendelijke groet.",
        ),
      ),
    ],
    vocabulary: [
      w("afronden", "афронденн", "to finish", "дуусгах"),
      w("de zin", "дэ зин", "the sentence", "өгүүлбэр"),
      w("de volgorde", "дэ фолхордэ", "the word order", "дараалал"),
      w("de eindgroep", "дэ эйнтхруп", "the verb cluster", "үйл үгийн бүлэг"),
      w("herhalen", "хэрхаалэн", "to repeat, review", "давтах"),
      w("oefenen", "уфэнэн", "to practise", "дасгалжих"),
      w("controleren", "контролээрэн", "to check", "шалгах"),
      w("het verband", "хэт фэрбант", "the connection, relation", "холбоо, уялдаа"),
    ],
    examples: [
      ex("Hij zei dat hij zijn werk had afgerond.", "хэйф зэй дат хэйф зэйн вэрк хат афхэронт", "Тэр ажлаа дуусгасан гэж хэлсэн."),
      ex("Ze vroeg of ik de volgende dag zou komen.", "зэ врах оф ик дэ фолхэндэ дах зау комэн", "Тэр би дараагийн өдөр ирэх эсэхийг асуусан."),
      ex("Ik weet dat hij het had moeten doen.", "ик вэйт дат хэйф хэт хат мутэн дун", "Тэр үүнийг хийх ёстой байсан гэдгийг би мэднэ."),
      ex("Hoewel het duur is, is het bovendien niet duurzaam.", "хувэл хэт дюр ис ис хэт бовэндин нийт дюрзаам", "Үнэтэй, түүнчлэн тогтвортой ч биш."),
    ],
    quiz: quiz([
      q("q1", bi("“Ik ben moe,” zei ze. → Ze zei dat ze ___.", "“Ik ben moe,” zei ze. → Ze zei dat ze ___."), [o("moe is"), o("moe was"), o("moe zal zijn")], 1),
      q("q2", bi("…dat hij morgen ___.", "…dat hij morgen ___."), [o("moet komen"), o("komen moet hij"), o("moet hij komen")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [o("Bovendien het is goedkoper."), o("Bovendien is het goedkoper."), o("Bovendien goedkoper is het.")], 1),
      q("q4", bi("The infinitive with te of “uitvoeren”:", "“uitvoeren”-ий te-тэй хэлбэр:"), [o("te uitvoeren"), o("uit te voeren"), o("uitgevoerd te")], 1),
    ]),
  },
);

const writeEssay = lesson(
  "b2x-betoog-schrijven",
  bi("Writing an argumentative text step by step", "Betoog алхам алхмаар бичих"),
  bi("Plan, draft and check a 200-word betoog.", "200 үгтэй betoog-ийг төлөвлөх, бичих, шалгах."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Plan before you write", "Бичихээсээ өмнө төлөвлө"),
        bi(
          "In the Staatsexamen NT2 II writing task you often write an opinion text of about 200 words. Step 1: choose your standpoint (voor or tegen). Step 2: list two arguments, one counter-argument and one example for each. Step 3: write: inleiding (2–3 sentences), argument 1, argument 2, tegenargument + weerlegging, conclusie. Step 4: check: verb at the end in subordinate clauses, spelling of the participles (d/t), u vs je, markers and connection.",
          "Staatsexamen NT2 II-ийн бичгийн даалгаварт ихэвчлэн 200 орчим үгтэй үзэл бодлын бичвэр бичдэг. 1-р алхам: байр сууриа сонго (voor эсвэл tegen). 2-р алхам: хоёр аргумент, нэг эсрэг аргумент, тус бүрт нэг жишээ жагсаа. 3-р алхам: бич: inleiding (2–3 өгүүлбэр), 1-р аргумент, 2-р аргумент, эсрэг аргумент + няцаалт, дүгнэлт. 4-р алхам: шалга: дагавар өгүүлбэрт үйл үг төгсгөлд, үйлт нэрийн зөв бичиг (d/t), u/je, холбоос үг ба уялдаа.",
        ),
      ),
      text(
        bi("Model introduction and conclusion", "Оршил, дүгнэлтийн загвар"),
        bi(
          "Introduction: Steeds meer mensen werken thuis. Is dat een goede ontwikkeling? Mijns inziens wel, om twee redenen.\nArgument: Ten eerste bespaart thuiswerken reistijd, waardoor mensen meer vrije tijd hebben. Bovendien is het beter voor het milieu, omdat er minder auto's rijden.\nCounter-argument: Sommigen beweren dat collega's elkaar minder zien. Dat klopt, maar met videobellen blijft het contact bestaan.\nConclusion: Kortom, thuiswerken biedt meer voordelen dan nadelen. Daarom vind ik dat werkgevers het vaker moeten toestaan.",
          "Оршил: Steeds meer mensen werken thuis. Is dat een goede ontwikkeling? Mijns inziens wel, om twee redenen. (Улам олон хүн гэрээсээ ажиллаж байна. Энэ сайн хөгжил мөн үү? Миний бодлоор тийм, хоёр шалтгаанаар.)\nАргумент: Ten eerste bespaart thuiswerken reistijd, waardoor mensen meer vrije tijd hebben. Bovendien is het beter voor het milieu, omdat er minder auto's rijden. (Нэгдүгээрт, гэрээс ажиллах нь замын цаг хэмнэдэг тул хүмүүст чөлөөт цаг илүү гардаг. Түүнчлэн машин цөөн явдаг учраас байгальд илүү сайн.)\nЭсрэг аргумент: Sommigen beweren dat collega's elkaar minder zien. Dat klopt, maar met videobellen blijft het contact bestaan. (Зарим нь хамт олон бие биенээ цөөн харна гэж ярьдаг. Энэ үнэн ч видео дуудлагаар харилцаа хадгалагдана.)\nДүгнэлт: Kortom, thuiswerken biedt meer voordelen dan nadelen. Daarom vind ik dat werkgevers het vaker moeten toestaan. (Товчхондоо, гэрээс ажиллах нь сул талаасаа давуу тал нь илүү. Тиймээс ажил олгогчид үүнийг илүү олонтоо зөвшөөрөх ёстой гэж бодож байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("het voordeel", "хэт воордээл", "the advantage", "давуу тал"),
      w("het nadeel", "хэт надээл", "the disadvantage", "сул тал"),
      w("de werkgever", "дэ вэркхээвэр", "the employer", "ажил олгогч"),
      w("toestaan", "тустаан", "to allow", "зөвшөөрөх"),
      w("besparen", "бэспарэн", "to save", "хэмнэх"),
      w("de ontwikkeling", "дэ онтвиккэлинг", "the development", "хөгжил"),
      w("de reden", "дэ рээдэн", "the reason", "шалтгаан"),
      w("het contact", "хэт контакт", "the contact", "харилцаа"),
    ],
    examples: [
      ex("Mijns inziens is thuiswerken een goede ontwikkeling.", "мэйнс инзийнс ис тойсвэркэн эн хуйдэ онтвиккэлинг", "Миний бодлоор гэрээс ажиллах нь сайн хөгжил."),
      ex("Ten eerste bespaart het reistijd.", "тэн ээрстэ бэспаарт хэт рэйстэйт", "Нэгдүгээрт, энэ нь замын цаг хэмнэдэг."),
      ex("Sommigen beweren dat collega's elkaar minder zien.", "соммэхэн бэвэйрэн дат коллээхас элкаар миндэр зин", "Зарим нь хамт олон бие биенээ цөөн харна гэж ярьдаг."),
      ex("Daarom vind ik dat werkgevers het moeten toestaan.", "даарөм финт ик дат вэркхээвэрс хэт мутэн тустаан", "Тиймээс ажил олгогчид үүнийг зөвшөөрөх ёстой гэж бодож байна."),
    ],
    quiz: quiz([
      q("q1", bi("Where does the standpoint appear?", "Байр суурь хаана гарч ирэх вэ?"), [bi("In the conclusion only", "Зөвхөн дүгнэлтэд"), bi("In the introduction", "Оршилд"), bi("Nowhere", "Хаана ч үгүй")], 1),
      q("q2", bi("A counter-argument is followed by…", "Эсрэг аргументын дараа…"), [bi("a refutation", "няцаалт ирнэ"), bi("a new topic", "шинэ сэдэв"), bi("a letter", "захидал")], 0),
      q("q3", bi("Which marker starts a conclusion?", "Аль үг дүгнэлтийг эхлүүлэх вэ?"), [o("Bovendien"), o("Echter"), o("Kortom")], 2),
      q("q4", bi("Thuiswerken is goed, ___ er minder auto's rijden.", "Thuiswerken is goed, ___ er minder auto's rijden."), [o("omdat"), o("want daarom"), o("hoewel")], 0),
    ]),
  },
);

const speakingPractice = lesson(
  "b2x-spreken-oefenen",
  bi("Speaking practice", "Ярианы дасгал"),
  bi("Structure a spoken opinion, describe a picture or chart and manage the conversation.", "Ярианы санал бодлыг бүтэцлэх, зураг, диаграмм тайлбарлах, яриаг удирдах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Typical Staatsexamen speaking tasks", "Staatsexamen-ий ярианы ердийн даалгавар"),
        bi(
          "In the speaking exam you answer questions, give an opinion, describe a situation and sometimes react in a role-play. Use a clear order: 1. Say your standpoint: Ik ben van mening dat… 2. Give a reason: Dat komt doordat… 3. Add an example: Neem bijvoorbeeld… 4. Close: Dat is dus mijn standpunt. When you describe a graph: Uit de grafiek blijkt dat het aantal … is gestegen/gedaald van … naar … Het grootste deel (the largest part) … De meerderheid / minderheid.",
          "Ярианы шалгалтанд асуултад хариулж, санал бодол хэлж, нөхцөл байдлыг тайлбарлаж, заримдаа дүрд тоглож хариу өгдөг. Тодорхой дарааллаар яр: 1. Байр сууриа хэл: Ik ben van mening dat… 2. Шалтгаан өг: Dat komt doordat… 3. Жишээ нэм: Neem bijvoorbeeld… 4. Төгсгөл: Dat is dus mijn standpunt. График тайлбарлахдаа: Uit de grafiek blijkt dat het aantal … is gestegen/gedaald van … naar … Het grootste deel… De meerderheid / minderheid (олонх / цөөнх).",
        ),
      ),
      text(
        bi("Fillers, repair and polite turn-taking", "Завсарлага үг, засвар, ээлжээ эелдгээр авах"),
        bi(
          "Natural speech has small helpers: Nou, … Eigenlijk… Even denken… Hoe zal ik het zeggen? When you do not know a word: Ik bedoel… / Hoe noem je dat? / Met andere woorden… To correct yourself: Of beter gezegd… To ask for repetition: Kunt u dat nog een keer zeggen? Pardon, wat bedoelt u precies? Do not say Ik weet het niet and stop: always try a different word. Keep your sentences short with correct verb position; correct accuracy is better than long complicated sentences.",
          "Бодит ярианд жижиг туслах үгс байдаг: Nou, … Eigenlijk… Even denken… Hoe zal ik het zeggen? (Яаж хэлэх вэ?) Үг мэдэхгүй бол: Ik bedoel… / Hoe noem je dat? / Met andere woorden… (Өөрөөр хэлбэл…) Өөрийгөө засахдаа: Of beter gezegd… (Эсвэл зөв хэлбэл…) Давтан хэлүүлэхдээ: Kunt u dat nog een keer zeggen? Pardon, wat bedoelt u precies? Ik weet het niet гэж хэлээд зогсож болохгүй: өөр үгээр хэлж үз. Өгүүлбэрээ богино, үйл үгийн байрыг зөв байлга; урт хүнд өгүүлбэрээс нарийвчлал нь илүү чухал.",
        ),
      ),
    ],
    vocabulary: [
      w("de grafiek", "дэ хрэфик", "the graph", "график"),
      w("het aantal", "хэт аантал", "the number, amount", "тоо хэмжээ"),
      w("de meerderheid", "дэ мээрдэрхэйт", "the majority", "олонх"),
      w("de minderheid", "дэ миндэрхэйт", "the minority", "цөөнх"),
      w("stijgen", "стэйхэн", "to rise", "өсөх"),
      w("dalen", "даалэн", "to fall", "буурах"),
      w("bedoelen", "бэдуэлэн", "to mean", "утга илэрхийлэх"),
      w("met andere woorden", "мэт андэрэ вордэн", "in other words", "өөрөөр хэлбэл"),
    ],
    examples: [
      ex("Ik ben van mening dat fietsen gezonder is dan autorijden.", "ик бэн фан мэнинг дат фитсэн хэзондэр ис дан аутороэйдэн", "Дугуй унах нь машин жолоодохоос эрүүл гэж би үздэг."),
      ex("Uit de grafiek blijkt dat het aantal studenten is gestegen.", "ойт дэ хрэфик блэйкт дат хэт аантал стюдэнтэн ис хэстэйхэн", "Графикаас оюутнуудын тоо өссөн нь харагдаж байна."),
      ex("Met andere woorden: het is te duur.", "мэт андэрэ вордэн хэт ис тэ дюр", "Өөрөөр хэлбэл, хэтэрхий үнэтэй."),
      ex("Kunt u dat nog een keer zeggen?", "кюнт ю дат нох эн кээр зэхэн", "Үүнийг дахин нэг хэлж өгөх үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Which phrase gives your standpoint?", "Аль хэллэг байр суурийг илэрхийлэх вэ?"), [o("Ik ben van mening dat…"), o("Hoe noem je dat?"), o("Pardon?")], 0),
      q("q2", bi("“Met andere woorden” means…", "“Met andere woorden” гэдэг нь…"), [bi("in other words", "өөрөөр хэлбэл"), bi("without words", "үггүйгээр"), bi("with many words", "олон үгээр")], 0),
      q("q3", bi("“De meerderheid” is…", "“De meerderheid” гэдэг нь…"), [bi("the minority", "цөөнх"), bi("the majority", "олонх"), bi("the middle", "дундах")], 1),
      q("q4", bi("If you forget a word, you should…", "Үг мартвал…"), [bi("stop talking", "ярихаа зогсооно"), bi("use other words to explain it", "өөр үгээр тайлбарлана"), bi("switch to English", "англиар ярина")], 1),
    ]),
  },
);

const assessment = lesson(
  "b2-assessment",
  bi("B2 final assessment", "B2 төгсгөлийн шалгалт"),
  bi("Ten questions covering the whole Dutch B2 programme.", "B2 хөтөлбөрийн бүх агуулгыг хамарсан арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("What to check before you start", "Эхлэхийн өмнө юуг шалгах вэ"),
        bi(
          "This test covers the main B2 points: unreal past (zou hebben), passive in all tenses, conjunctions such as nadat/tenzij/mits, participles, indirect speech with reporting verbs, verb clusters, idioms, separable verbs and discourse markers. Read each question calmly, think about the word order and the tense, and then choose the best answer. The pass mark is 70%.",
          "Энэ шалгалт B2-ийн гол агуулгыг хамарна: бодит бус өнгөрсөн (zou hebben), бүх цагийн үйлдэгдэх хэв, nadat/tenzij/mits зэрэг холбоос, үйлт нэр, дамжуулах үйл үгтэй шууд бус яриа, үйл үгийн бүлэг, хэвшмэл хэллэг, салдаг үйл үг, холбоос үгс. Асуулт бүрийг тайван уншиж, үгийн дараалал, цагийг бодоод хамгийн зөв хариултыг сонго. Тэнцэх босго 70%.",
        ),
      ),
      text(
        bi("Final tips", "Төгсгөлийн зөвлөгөө"),
        bi(
          "In writing, always check verb positions in subordinate clauses and the spelling of participles. In speaking, structure your opinion in four steps and use markers. In reading and listening, look for the reporting verb and the source of every claim. Congratulations on reaching the end of the Dutch B2 course: continue with C1 when you are ready.",
          "Бичихдээ дагавар өгүүлбэрийн үйл үгийн байр, үйлт нэрийн зөв бичгийг үргэлж шалга. Ярихдаа санал бодлоо дөрвөн алхмаар бүтэцлэж, холбоос үг хэрэглэ. Уншиж, сонсохдоо дамжуулах үйл үг, мэдэгдэл бүрийн эх сурвалжийг ол. Голланд хэлний B2 хичээлийг төгсгөсөнд баяр хүргэе: бэлэн болоход C1 түвшинд үргэлжлүүл.",
        ),
      ),
    ],
    vocabulary: [
      w("de toets", "дэ тутс", "the test", "шалгалт"),
      w("slagen", "слаахэн", "to pass", "тэнцэх"),
      w("zakken", "заккэн", "to fail", "унах"),
      w("het resultaat", "хэт рэзюльтаат", "the result", "үр дүн"),
      w("de vooruitgang", "дэ вооройтхан", "the progress", "ахиц"),
      w("het niveau", "хэт нивоо", "the level", "түвшин"),
      w("de ervaring", "дэ эрфаринг", "the experience", "туршлага"),
      w("voortzetten", "воортзэттэн", "to continue", "үргэлжлүүлэх"),
    ],
    examples: [
      ex("Ik ben geslaagd voor het examen.", "ик бэн хэсласт воор хэт эксаамэн", "Би шалгалтад тэнцсэн."),
      ex("Nadat ze had gestudeerd, vond ze werk.", "надат зэ хат хэстюдэрт фонт зэ вэрк", "Сурч дууссаны дараа тэр ажил олсон."),
      ex("Hij beweert dat hij het niet had kunnen weten.", "хэйф бэвэйрт дат хэйф хэт нийт хат кюннэн вээтэн", "Тэр мэдэх боломжгүй байсан гэж баталж байна."),
      ex("Kortom, ik heb veel vooruitgang geboekt.", "кортом ик хэп фээл вооройтхан хэбукт", "Товчхондоо, би маш их ахиц гаргасан."),
    ],
    quiz: quiz(
      [
        q("q1", bi("Als ik het had geweten, ___ ik eerder zijn gekomen.", "Als ik het had geweten, ___ ik eerder zijn gekomen."), [o("zal"), o("zou"), o("was")], 1),
        q("q2", bi("De brug ___ vorig jaar gebouwd.", "De brug ___ vorig jaar gebouwd."), [o("werd"), o("wordt"), o("is geworden")], 0),
        q("q3", bi("Ik kom morgen, ___ ik ziek ben.", "Ik kom morgen, ___ ik ziek ben."), [o("mits"), o("nadat"), o("tenzij")], 2),
        q("q4", bi("Nadat hij ___, ging hij slapen.", "Nadat hij ___, ging hij slapen."), [o("eet"), o("had gegeten"), o("zal eten")], 1),
        q("q5", bi("“Ik kom morgen,” zei hij. → Hij zei dat hij ___.", "“Ik kom morgen,” zei hij. → Hij zei dat hij ___."), [o("morgen komt"), o("kwam morgen"), o("de volgende dag zou komen")], 2, bi("Past reporting verb: ik kom → zou komen, morgen → de volgende dag.", "Өнгөрсөн цагийн дамжуулах үйл үг: ik kom → zou komen, morgen → de volgende dag.")),
        q("q6", bi("Hij ontkent het gedaan ___ hebben.", "Hij ontkent het gedaan ___ hebben."), [o("te"), o("om"), o("dat")], 0),
        q("q7", bi("Ik weet dat hij het ___.", "Ik weet dat hij het ___."), [o("kunnen heeft doen"), o("heeft kunnen doen"), o("heeft gekund doen")], 1),
        q("q8", bi("Wie de spijker op zijn kop slaat, …", "Wie de spijker op zijn kop slaat, …"), [bi("is angry", "ууртай байна"), bi("is building", "барьж байна"), bi("says exactly the right thing", "яг зөв зүйлийг хэлж байна")], 2),
        q("q9", bi("Het museum ___ een nieuwe tentoonstelling ___.", "Het museum ___ een nieuwe tentoonstelling ___."), [o("zet … op"), o("opzet … –"), o("zet … opzetten")], 0),
        q("q10", bi("Which marker adds an extra argument?", "Аль холбоос үг нэмэлт аргумент оруулах вэ?"), [o("daarentegen"), o("bovendien"), o("echter")], 1),
      ],
      70,
    ),
  },
);

const module10: Module = {
  slug: "herhaling-en-toets-b2",
  number: 10,
  title: bi("Review and B2 assessment", "Давтлага ба B2 шалгалт"),
  summary: bi("Review the whole B2 grammar, write a betoog, practise speaking and take the final test.", "B2 дүрмийг бүхэлд нь давтаж, betoog бичиж, ярианы дасгал хийж, төгсгөлийн шалгалт өгнө."),
  lessons: [reviewOne, reviewTwo, writeEssay, speakingPractice, assessment],
};

export const dutchB2Part2: Module[] = [module6, module7, module8, module9, module10];
