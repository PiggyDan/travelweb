import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Dutch — B2 (Upper intermediate, Staatsexamen NT2 programme II level), for Mongolian speakers. Modules 1–5.
 * DRAFT, unpublished until reviewed by a Dutch teacher. The reading column is a rough guide in Mongolian Cyrillic.
 */

/** A quiz option that is the same Dutch text in both languages. */
const o = (s: string) => bi(s, s);

/* ───────────── Module 1: Identity and relationships ───────────── */

const wieBenIk = lesson(
  "b2-wie-ben-ik",
  bi("Who am I? Identity and background", "Би хэн бэ? Мөн чанар ба гарал"),
  bi("Talk about origin, values and character with precise vocabulary.", "Гарал, үнэт зүйл, зан чанараа нарийн үгээр ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Describing who you are", "Өөрийгөө тайлбарлах"),
        bi(
          "At B2 you go beyond name, age and job. You describe your background (afkomst), your identity (identiteit), the values you live by (normen en waarden) and your character (karakter). Typical frames: Ik ben opgegroeid in… (I grew up in…), Ik voel me verbonden met… (I feel connected to…), Voor mij is … belangrijk, Ik zie mezelf als… (I see myself as…).\n\nNote the reflexive verbs: zich voelen, zich identificeren met, zich aanpassen aan. The reflexive pronoun follows the subject: Ik pas me aan, hij past zich aan.",
          "B2 түвшинд нэр, нас, ажлаасаа илүү ярина. Гарал (afkomst), мөн чанар (identiteit), баримталдаг үнэт зүйл (normen en waarden), зан чанар (karakter)-аа тайлбарла. Загвар: Ik ben opgegroeid in… (Би … -д өссөн), Ik voel me verbonden met… (Би …-тай холбоотой гэж мэдэрдэг), Voor mij is … belangrijk (Миний хувьд … чухал), Ik zie mezelf als… (Би өөрийгөө … гэж хардаг).\n\nӨөртөө хандсан үйл үгсийг анхаар: zich voelen, zich identificeren met, zich aanpassen aan. Хөрвөх төлөөний үг өгүүлэгчийн дараа орно: Ik pas me aan, hij past zich aan.",
        ),
      ),
      text(
        bi("Nuance with adjectives and adverbs", "Тэмдэг нэр, дайвар үгээр ялгаа гаргах"),
        bi(
          "Use softeners and intensifiers: tamelijk (fairly), nogal (rather), behoorlijk (considerably), eigenlijk (actually), in zekere zin (in a sense). Ik ben nogal gesloten, maar eigenlijk ben ik heel sociaal. Using such words makes your Dutch sound natural and less blunt.",
          "Зөөлрүүлэх, хүчжүүлэх үгсийг хэрэглэ: tamelijk (нэлээд), nogal (арай), behoorlijk (ихээхэн), eigenlijk (үнэндээ), in zekere zin (тодорхой утгаараа). Ik ben nogal gesloten, maar eigenlijk ben ik heel sociaal. (Би арай хаалттай ч үнэндээ их нийтэч.) Ийм үгс таны Голланд хэлийг байгалийн, зөөлөн болгоно.",
        ),
      ),
    ],
    vocabulary: [
      w("de afkomst", "дэ афкомст", "background, origin", "гарал, үүсэл"),
      w("de identiteit", "дэ иденти тэйт", "identity", "мөн чанар, өвөрмөц байдал"),
      w("de waarden", "дэ ваардэн", "values", "үнэт зүйлс"),
      w("zich aanpassen", "зих аанпасэн", "to adapt", "дасан зохицох"),
      w("verbonden zijn met", "фэрбондэн зэйн мэт", "to be connected to", "…-тай холбоотой байх"),
      w("opgroeien", "опхруйэн", "to grow up", "өсөх, өсч торних"),
      w("gesloten", "хэслотэн", "reserved, closed", "хаалттай, ичимхий"),
      w("eigenlijk", "эйхэнлэк", "actually", "үнэндээ"),
    ],
    examples: [
      ex("Ik ben opgegroeid in Ulaanbaatar, maar nu woon ik in Utrecht.", "ик бэн опхэхруйт ин улаанбаатар маар ню воон ик ин ютрэхт", "Би Улаанбаатарт өссөн ч одоо Утрехтэд амьдардаг."),
      ex("Ik voel me verbonden met twee culturen.", "ик фул мэ фэрбондэн мэт твээ күлтюрэн", "Би хоёр соёлтой холбоотой гэж мэдэрдэг."),
      ex("Ik ben nogal gesloten, maar eigenlijk ben ik heel sociaal.", "ик бэн ногал хэслотэн маар эйхэнлэк бэн ик хээл созиаал", "Би арай хаалттай ч үнэндээ их нийтэч."),
      ex("Het was even moeilijk om me aan te passen.", "хэт вас ээфэн мүйлэк ом мэ аан тэ пасэн", "Дасан зохицох нь хэсэг хугацаанд хэцүү байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Eigenlijk” means…", "“Eigenlijk” гэдэг нь…"), [bi("actually", "үнэндээ"), bi("always", "үргэлж"), bi("hardly", "бараг үгүй")], 0),
      q("q2", bi("Ik ___ me snel aan.", "Ik ___ me snel aan."), [o("pas"), o("past"), o("passen")], 0),
      q("q3", bi("Which is a softener?", "Аль нь зөөлрүүлэгч вэ?"), [o("absoluut"), o("nogal"), o("nooit")], 1),
      q("q4", bi("“opgroeien” means…", "“opgroeien” гэдэг нь…"), [bi("to move house", "нүүх"), bi("to retire", "тэтгэвэрт гарах"), bi("to grow up", "өсөх")], 2),
    ]),
  },
);

const imperfectumPerfectum = lesson(
  "b2-imperfectum-perfectum",
  bi("Imperfectum or perfectum? Telling a story", "Imperfectum уу perfectum уу? Түүх ярих"),
  bi("Choose the right past tense: background, events and results.", "Зөв өнгөрсөн цаг сонгох: дэвсгэр, үйл явдал, үр дүн."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Two tenses, two jobs", "Хоёр цаг, хоёр үүрэг"),
        bi(
          "Both tenses talk about the past, but they feel different. The perfectum (heb gewerkt, ben gegaan) links the past to the present and is the normal tense in spoken Dutch for single events: Gisteren heb ik mijn oom gebeld. The imperfectum (werkte, ging) is the tense of narration, in books, news and when you set a scene or describe habits: Mijn opa woonde in een klein dorp en werkte op het land.\n\nRule of thumb: perfectum for what happened (events, answers to “Wat heb je gedaan?”); imperfectum for how things were (background, repeated habits, states) and in written stories.",
          "Хоёр цаг хоёулаа өнгөрсөн тухай ч өөр өнгө аястай. Perfectum (heb gewerkt, ben gegaan) өнгөрсөнийг одоотой холбодог бөгөөд ярианд нэг удаагийн үйл явдалд хэрэглэнэ: Gisteren heb ik mijn oom gebeld. (Өчигдөр авга ахруугаа залгасан.) Imperfectum (werkte, ging) нь өгүүллэгийн цаг: ном, мэдээ, нөхцөл байдал, зуршлыг дүрслэхэд хэрэглэнэ: Mijn opa woonde in een klein dorp en werkte op het land. (Өвөө минь жижиг тосгонд амьдарч, газар дээр ажилладаг байв.)\n\nЖишиг дүрэм: юу болсон бэ (үйл явдал, “Wat heb je gedaan?”-д хариулт) бол perfectum; хэрхэн байсан бэ (дэвсгэр, давтагдах зуршил, төлөв) болон бичмэл түүхэнд imperfectum.",
        ),
      ),
      text(
        bi("Some verbs prefer the imperfectum", "Зарим үйл үг imperfectum-ыг илүүд үздэг"),
        bi(
          "Even in speech people use the imperfectum of zijn, hebben, modal verbs and verbs like denken, vinden, willen: Ik was moe. Ik had honger. Ik moest werken. Ik dacht dat het te duur was. Using heb gedacht or ben geweest is possible but less common in everyday talk. Strong verbs must be known by heart: lopen – liep – gelopen, schrijven – schreef – geschreven.",
          "Ярианд ч zijn, hebben, модаль үг болон denken, vinden, willen зэрэг үйл үгийн imperfectum-ыг хэрэглэдэг: Ik was moe. (Би ядарсан байсан.) Ik had honger. Ik moest werken. Ik dacht dat het te duur was. (Үнэтэй гэж бодсон.) Heb gedacht, ben geweest гэж хэлж болох ч өдөр тутамд бага тохиолддог. Хүчтэй үйл үгсийг цээжил: lopen – liep – gelopen, schrijven – schreef – geschreven.",
        ),
      ),
      note(bi("In a story you may mix them: the imperfectum for the scene, the perfectum for a result that still matters now.", "Түүхэнд хоёуланг холих боломжтой: дүр зургийг imperfectum-аар, одоо ч хамаатай үр дүнг perfectum-аар хэл.")),
    ],
    vocabulary: [
      w("vertellen", "фэртэлэн", "to tell", "ярих, өгүүлэх"),
      w("het verhaal", "хэт фэрхаал", "the story", "түүх, өгүүллэг"),
      w("vroeger", "фрүхэр", "in the past, formerly", "эрт үед, өмнө нь"),
      w("het dorp", "хэт дорп", "the village", "тосгон"),
      w("opgroeien", "опхруйэн", "to grow up", "өсөх"),
      w("meemaken", "мээмаакэн", "to experience", "өөрийн биеэр туулах"),
      w("gebeuren", "хэбөрэн", "to happen", "болох, тохиох"),
      w("een gewoonte", "эн хэвоонтэ", "a habit", "зуршил"),
    ],
    examples: [
      ex("Vroeger woonden we in een klein dorp en speelden we de hele dag buiten.", "фрүхэр воондэн вэ ин эн клэйн дорп эн спээлдэн вэ дэ хээлэ дах бойтэн", "Эрт нь бид жижиг тосгонд амьдарч, өдөржин гадаа тоглодог байлаа."),
      ex("Gisteren heb ik mijn oma gebeld.", "хистэрэн хэп ик мэйн оома хэбэлт", "Өчигдөр эмээ рүүгээ залгасан."),
      ex("Ik was moe, dus ik ben vroeg gaan slapen.", "ик вас муу дүс ик бэн фрүх хаан слаапэн", "Ядарсан байсан болохоор эрт унтсан."),
      ex("Wat heb je meegemaakt toen je verhuisde?", "ват хэп йэ мээхэмаакт тун йэ фэрхойзде", "Нүүх үедээ чи юу туулсан бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Which tense for a habit in the past?", "Өнгөрсөн зуршилд аль цаг вэ?"), [bi("perfectum", "perfectum"), bi("imperfectum", "imperfectum"), bi("future", "ирээдүй")], 1),
      q("q2", bi("Imperfectum of “schrijven” (ik)?", "“schrijven”-ий imperfectum (ik)?"), [o("schrijfde"), o("schreef"), o("geschreven")], 1),
      q("q3", bi("In speech: “Ik ___ moe.”", "Ярианд: “Ik ___ moe.”"), [o("was"), o("ben geweest"), o("werd")], 0),
      q("q4", bi("“Gisteren ___ ik hem gebeld.”", "“Gisteren ___ ik hem gebeld.”"), [o("ben"), o("werd"), o("heb")], 2),
    ]),
  },
);

const plusquamperfectum = lesson(
  "b2-plusquamperfectum",
  bi("The plusquamperfectum: before the past", "Plusquamperfectum: өнгөрсний өмнөх үйл"),
  bi("had gewerkt, was gegaan: what had already happened.", "had gewerkt, was gegaan: өмнө нь болчихсон зүйл."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form and meaning", "Бүтэц ба утга"),
        bi(
          "The plusquamperfectum (voltooid verleden tijd) is the imperfectum of hebben or zijn + past participle: Ik had gewerkt. Hij was vertrokken. The choice of hebben/zijn is the same as in the perfectum. It describes an action that was already finished before another moment in the past: Toen ik aankwam, was de film al begonnen. (When I arrived, the film had already started.)",
          "Plusquamperfectum (voltooid verleden tijd) нь hebben эсвэл zijn-ий imperfectum + өнгөрсөн цагийн үйлт нэр: Ik had gewerkt. (Би ажилласан байсан.) Hij was vertrokken. (Тэр явчихсан байсан.) hebben/zijn-ий сонголт perfectum-тай адил. Өнгөрсөн дэх өөр нэг мөчөөс өмнө дууссан үйлийг илтгэнэ: Toen ik aankwam, was de film al begonnen. (Би ирэхэд кино аль хэдийн эхэлчихсэн байсан.)",
        ),
      ),
      text(
        bi("In stories and with time words", "Түүх ба цаг заасан үгс"),
        bi(
          "Time words that often go with it: al (already), nog niet, eerder (earlier), daarvoor (before that), nadat. Example: Ze had al jaren in Rotterdam gewoond voordat ze naar Gent verhuisde. A story usually has three layers: the plusquamperfectum (the earlier past), the imperfectum (the main story) and the perfectum or present (the result now).",
          "Хамт хэрэглэгддэг цаг заасан үгс: al (аль хэдийн), nog niet (хараахан үгүй), eerder (өмнө), daarvoor (түүнээс өмнө), nadat. Жишээ: Ze had al jaren in Rotterdam gewoond voordat ze naar Gent verhuisde. (Тэр Гент рүү нүүхээсээ өмнө олон жил Роттердамд амьдарсан байсан.) Түүх ихэвчлэн гурван давхарга бүхий: plusquamperfectum (илүү эртний өнгөрсөн), imperfectum (гол түүх), perfectum эсвэл одоо цаг (одоогийн үр дүн).",
        ),
      ),
    ],
    vocabulary: [
      w("al", "ал", "already", "аль хэдийн"),
      w("eerder", "ээрдэр", "earlier", "өмнө, эрт"),
      w("daarvoor", "даарфоор", "before that", "түүнээс өмнө"),
      w("vertrekken", "фэртрэкэн", "to leave, depart", "явах, хөдлөх"),
      w("aankomen", "аанкоомэн", "to arrive", "ирэх"),
      w("verhuizen", "фэрхойзэн", "to move house", "нүүх"),
      w("beginnen", "бэхинэн", "to begin", "эхлэх"),
      w("terugkijken", "тэрюхкэйкэн", "to look back", "эргэн харах"),
    ],
    examples: [
      ex("Toen ik aankwam, was de trein al vertrokken.", "тун ик аанкваам вас дэ трэйн ал фэртрокэн", "Би ирэхэд галт тэрэг аль хэдийн явчихсан байсан."),
      ex("Ze had al jaren in Rotterdam gewoond voordat ze verhuisde.", "зэ хад ал йаарэн ин ротэрдам хэвоонт воордат зэ фэрхойзде", "Тэр нүүхээсээ өмнө олон жил Роттердамд амьдарсан байсан."),
      ex("Hij vertelde dat hij zijn studie had afgemaakt.", "хэй фэртэлде дат хэй зэйн стүдии хад афхэмаакт", "Тэр сургуулиа төгсчихсөн гэж ярьсан."),
      ex("Ik had nooit gedacht dat ik hier zou blijven.", "ик хад ноой хэдахт дат ик хийр зау блэйвэн", "Би энд үлдэнэ гэж хэзээ ч бодож байгаагүй."),
    ],
    quiz: quiz([
      q("q1", bi("Plusquamperfectum of “ik werk”?", "“ik werk”-ийн plusquamperfectum?"), [o("ik werkte"), o("ik had gewerkt"), o("ik heb gewerkt")], 1),
      q("q2", bi("Toen ik kwam, ___ hij al weg.", "Toen ik kwam, ___ hij al weg."), [o("is"), o("was"), o("had")], 1),
      q("q3", bi("The plusquamperfectum shows…", "Plusquamperfectum нь юуг илтгэх вэ?"), [bi("the earlier past", "илүү эртний өнгөрсөн"), bi("the future", "ирээдүй"), bi("a habit now", "одоогийн зуршил")], 0),
      q("q4", bi("“Ze ___ al gegeten.”", "“Ze ___ al gegeten.”"), [o("waren"), o("had"), o("zijn")], 1),
    ]),
  },
);

const relaties = lesson(
  "b2-relaties",
  bi("Relationships: family, friends, colleagues", "Харилцаа: гэр бүл, найз, хамт олон"),
  bi("Talk about how people get along: elkaar, zich verhouden, ruzie.", "Хүмүүс хэрхэн харилцахыг ярих: elkaar, ruzie."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Reciprocal “elkaar” and reflexive verbs", "Харилцан “elkaar” ба өөртөө хандсан үйл үг"),
        bi(
          "Use elkaar (each other) for mutual actions: Wij kennen elkaar al jaren. Ze helpen elkaar. With a preposition it joins: met elkaar, voor elkaar, naar elkaar, but the pronoun er changes: Ze praten met elkaar. Many verbs are used reflexively: zich ergeren aan, ruzie hebben met, het goed kunnen vinden met (to get on well with), zich verlaten op.",
          "Харилцан үйлдэлд elkaar (бие биенийгээ) хэрэглэ: Wij kennen elkaar al jaren. (Бид олон жил танилцсан.) Ze helpen elkaar. Угтвартай бол: met elkaar, voor elkaar, naar elkaar. Ze praten met elkaar. (Тэд хоорондоо ярьдаг.) Олон үйл үг өөртөө хандан хэрэглэгддэг: zich ergeren aan (…д ууртай байх), ruzie hebben met (…тай хэрүүл хийх), het goed kunnen vinden met (…тай сайн таарах), zich verlaten op (…д найдах).",
        ),
      ),
      text(
        bi("Describing a relationship", "Харилцааг дүрслэх"),
        bi(
          "Words for closeness: hecht (close-knit), vertrouwd, innig, oppervlakkig (superficial), gespannen (tense). Een hechte familie, een goede band hebben met (to have a good bond with), contact verliezen, het uitmaken (to break up), trouwen, scheiden. Collega's: een goede verstandhouding (understanding), samenwerken, conflict oplossen.",
          "Ойр дотно байдлыг илтгэх үгс: hecht (нягт), vertrouwd (итгэлтэй), innig (дотно), oppervlakkig (өнгөц), gespannen (хурцадсан). Een hechte familie (нягт нэгдсэн гэр бүл), een goede band hebben met (…тай сайн холбоотой байх), contact verliezen (холбоо тасрах), het uitmaken (салах), trouwen (гэрлэх), scheiden (салах). Хамт олон: een goede verstandhouding (сайн ойлголцол), samenwerken (хамтран ажиллах), conflict oplossen (зөрчил шийдэх).",
        ),
      ),
    ],
    vocabulary: [
      w("elkaar", "эл каар", "each other", "бие биенийгээ"),
      w("hecht", "хэхт", "close-knit", "нягт, дотно"),
      w("de band", "дэ бант", "the bond", "холбоо, ойр байдал"),
      w("ruzie hebben", "рюзи хэбэн", "to quarrel", "хэрүүл хийх"),
      w("zich ergeren aan", "зих эрхэрэн аан", "to be annoyed by", "…д ууртай байх"),
      w("het goed kunnen vinden met", "хэт хут кюнэн финдэн мэт", "to get on well with", "…тай сайн таарах"),
      w("de verstandhouding", "дэ фэрстантхаудин", "the understanding, relationship", "ойлголцол"),
      w("scheiden", "схэйдэн", "to divorce, separate", "салах"),
    ],
    examples: [
      ex("Mijn zus en ik kunnen het heel goed met elkaar vinden.", "мэйн зюс эн ик кюнэн хэт хээл хот мэт элькаар финдэн", "Эгч бид хоёр хоорондоо их сайн таардаг."),
      ex("We hebben elkaar al jaren niet gezien.", "вэ хэбэн элькаар ал йаарэн нийт хэзийн", "Бид бие биенээ олон жил харсангүй."),
      ex("Ik erger me aan mensen die te laat komen.", "ик эрхэр мэ аан мэнсэн дии тэ лаат коомэн", "Хоцорч ирдэг хүмүүст би уцаарладаг."),
      ex("Ze hebben contact verloren nadat ze waren verhuisd.", "зэ хэбэн контакт фэрлоорэн наадат зэ ваарэн фэрхойст", "Тэд нүүснийхээ дараа холбоо тасарсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Ze praten met ___.”", "“Ze praten met ___.”"), [o("zichzelf"), o("elkaar"), o("hen")], 1),
      q("q2", bi("“Een hechte familie” is…", "“Een hechte familie” нь…"), [bi("a close-knit family", "нягт гэр бүл"), bi("a big family", "том гэр бүл"), bi("a new family", "шинэ гэр бүл")], 0),
      q("q3", bi("“Ik erger ___ aan lawaai.”", "“Ik erger ___ aan lawaai.”"), [o("me"), o("zich"), o("elkaar")], 0),
      q("q4", bi("Which is NOT about closeness?", "Аль нь дотно байдлын тухай биш вэ?"), [o("hecht"), o("innig"), o("oppervlakkig")], 2),
    ]),
  },
);

const familieDialoog = lesson(
  "b2-dialoog-familieverhaal",
  bi("Dialogue: a family story", "Харилцан яриа: гэр бүлийн түүх"),
  bi("Two friends share stories: all three past tenses together.", "Хоёр найз түүх ярина: гурван өнгөрсөн цаг хамт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue: Op bezoek bij Sanne", "Яриа: Саннегийн зочломтгой"),
        bi(
          "Sanne: Heb je je grootouders ooit in Mongolië ontmoet?\nBayar: Ja, ik ben als kind elke zomer bij hen geweest. Ze woonden op het platteland en hadden schapen.\nSanne: Wat gaaf! Had je toen al besloten om naar Nederland te gaan?\nBayar: Nee, toen dacht ik er nog niet aan. Pas nadat ik was afgestudeerd, kreeg ik de kans.\nSanne: En hoe ging het met je familie, toen je vertrokken was?\nBayar: Mijn moeder was er verdrietig over, maar ze had het wel verwacht. We bellen elkaar nu elke zondag.",
          "Санне: Чи өвөө эмээтэйгээ Монголд уулзаж байсан уу?\nБаяр: Тиймээ, хүүхэд байхдаа зун бүр тэдний дээр очдог байсан. Тэд хөдөө амьдардаг, хонь малтай байлаа.\nСанне: Гоё байна! Тэр үед чи Нидерланд руу явахаар шийдчихсэн байсан уу?\nБаяр: Үгүй, тэр үед би тэрний тухай бодоогүй. Төгсөөд л боломж олдсон.\nСанне: Чамайг явсны дараа гэр бүл чинь хэр байсан бэ?\nБаяр: Ээж маань гунигтай байсан ч үүнийг хүлээж байсан. Одоо бид ням гараг бүр бие биедээ залгадаг.",
        ),
      ),
      text(
        bi("Look at the tenses", "Цагуудыг ажигла"),
        bi(
          "Perfectum: ik ben geweest (a fact about the past). Imperfectum: woonden, hadden, dacht, kreeg, ging (background and story). Plusquamperfectum: was afgestudeerd, vertrokken was, had verwacht (earlier than the story). Present: bellen (the situation now). Notice: pas nadat… + plusquamperfectum or perfectum, a pattern you will master in module 4.",
          "Perfectum: ik ben geweest (өнгөрсний баримт). Imperfectum: woonden, hadden, dacht, kreeg, ging (дэвсгэр ба түүх). Plusquamperfectum: was afgestudeerd, vertrokken was, had verwacht (түүхээс өмнөх). Одоо цаг: bellen (одоогийн байдал). Анхаар: pas nadat… + plusquamperfectum эсвэл perfectum, 4-р модульд үүнийг гүнзгий үзнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("de grootouders", "дэ хроотаудэрс", "the grandparents", "өвөө эмээ"),
      w("het platteland", "хэт платэлант", "the countryside", "хөдөө, тал нутаг"),
      w("de schapen", "дэ схаапэн", "the sheep", "хонь"),
      w("afstuderen", "афстүдэрэн", "to graduate", "төгсөх"),
      w("de kans", "дэ канс", "the chance", "боломж"),
      w("verwachten", "фэрвахтэн", "to expect", "хүлээх, найдах"),
      w("verdrietig", "фэрдриитэх", "sad", "гунигтай"),
      w("ooit", "ойт", "ever", "хэзээ нэгэн цагт"),
    ],
    examples: [
      ex("Heb je je grootouders ooit ontmoet?", "хэп йэ йэ хроотаудэрс ойт онтмутэт", "Чи өвөө эмээтэйгээ хэзээ нэгэн цагт уулзаж байсан уу?"),
      ex("Ze woonden op het platteland en hadden schapen.", "зэ воондэн оп хэт платэлант эн хаддэн схаапэн", "Тэд хөдөө амьдарч, хонь малтай байсан."),
      ex("Pas nadat ik was afgestudeerd, kreeg ik de kans.", "пас наадат ик вас афхэстүдээрт крээх ик дэ канс", "Төгссөний дараа л надад боломж олдсон."),
      ex("Mijn moeder had het wel verwacht.", "мэйн мудэр хад хэт вэл фэрвахт", "Ээж маань үүнийг хүлээж байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“had verwacht” is…", "“had verwacht” нь…"), [bi("plusquamperfectum", "plusquamperfectum"), bi("imperfectum", "imperfectum"), bi("present", "одоо цаг")], 0),
      q("q2", bi("Where did Bayar's grandparents live?", "Баярын өвөө эмээ хаана амьдардаг байсан бэ?"), [bi("In a city", "Хотод"), bi("In the countryside", "Хөдөө"), bi("Abroad", "Гадаадад")], 1),
      q("q3", bi("“Pas nadat ik was afgestudeerd…” means…", "“Pas nadat ik was afgestudeerd…” гэдэг нь…"), [bi("Only after I had graduated…", "Төгссөний дараа л…"), bi("Before I graduated…", "Төгсөхөөс өмнө…"), bi("While I graduated…", "Төгсөж байх үед…")], 0),
      q("q4", bi("“We bellen elkaar” means…", "“We bellen elkaar” гэдэг нь…"), [bi("We call each other", "Бид бие биедээ залгана"), bi("We call him", "Бид түүн рүү залгана"), bi("We are called", "Бидэнд залгана")], 0),
    ]),
  },
);

const module1: Module = {
  slug: "identiteit-en-relaties",
  number: 1,
  title: bi("Identity and relationships", "Мөн чанар ба харилцаа"),
  summary: bi("Describe who you are and tell stories with all the past tenses.", "Өөрийгөө тайлбарлаж, бүх өнгөрсөн цагаар түүх ярих."),
  lessons: [wieBenIk, imperfectumPerfectum, plusquamperfectum, relaties, familieDialoog],
};

/* ───────────── Module 2: Work and career ───────────── */

const solliciteren = lesson(
  "b2-solliciteren",
  bi("Applying for a job", "Ажилд орохоор өргөдөл гаргах"),
  bi("Vacancy, CV, motivation letter: the vocabulary and style of an application.", "Ажлын байр, CV, сэдэл захидал: өргөдлийн үг, хэв маяг."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The application process", "Ажилд орох үйл явц"),
        bi(
          "You respond to a vacancy (vacature) with a CV (curriculum vitae) and a motivation letter (motivatiebrief). Typical sentences: Met belangstelling las ik uw vacature voor… (I read your vacancy for … with interest), Ik beschik over (I have), Ik ben op zoek naar een nieuwe uitdaging (a new challenge), Graag licht ik mijn motivatie toe in een gesprek. End formally: Met vriendelijke groet.\n\nIn the Netherlands the letter is formal, with u, but fairly direct and short: one page.",
          "Та ажлын байранд (vacature) CV (curriculum vitae) болон сэдэл захидал (motivatiebrief)-аар хариулна. Хэрэглэгддэг өгүүлбэр: Met belangstelling las ik uw vacature voor… (Таны … -ийн ажлын байрны зарыг сонирхон уншлаа), Ik beschik over (Надад … бий), Ik ben op zoek naar een nieuwe uitdaging (Шинэ сорилт хайж байна), Graag licht ik mijn motivatie toe in een gesprek. (Сэдлээ ярилцлагаар тайлбарлахдаа таатай байна.) Албан ёсоор төгсгө: Met vriendelijke groet.\n\nНидерландад захидал албан ёсны, u хэлбэртэй ч шулуун, товч: нэг хуудас.",
        ),
      ),
      text(
        bi("Qualities and experience", "Чадвар ба туршлага"),
        bi(
          "Describe yourself with nouns and adjectives: ervaring (experience), vaardigheden (skills), sterke punten (strengths), zwakke punten, teamspeler, zelfstandig, flexibel, resultaatgericht. Say what you did with the imperfectum or perfectum: Ik heb drie jaar als administratief medewerker gewerkt en was verantwoordelijk voor de facturen.",
          "Өөрийгөө нэр, тэмдэг нэрээр дүрсэл: ervaring (туршлага), vaardigheden (ур чадвар), sterke punten (давуу тал), zwakke punten (сул тал), teamspeler (багийн тоглогч), zelfstandig (бие даасан), flexibel (уян хатан), resultaatgericht (үр дүнд чиглэсэн). Хийснээ imperfectum эсвэл perfectum-аар хэл: Ik heb drie jaar als administratief medewerker gewerkt en was verantwoordelijk voor de facturen. (Гурван жил нягтлангийн туслахаар ажиллаж, нэхэмжлэхийг хариуцаж байсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("de vacature", "дэ ваакатюрэ", "the vacancy", "сул ажлын байр"),
      w("solliciteren", "золисителээрэн", "to apply (for a job)", "ажилд орохоор өргөдөл гаргах"),
      w("de ervaring", "дэ эрфаарин", "the experience", "туршлага"),
      w("de vaardigheid", "дэ фаардихэйт", "the skill", "ур чадвар"),
      w("de uitdaging", "дэ ойтдаахин", "the challenge", "сорилт"),
      w("beschikken over", "бэсхикэн оовэр", "to have at one's disposal", "…-тай байх, эзэмшсэн байх"),
      w("verantwoordelijk", "фэрантвордэлэк", "responsible", "хариуцлагатай"),
      w("het sollicitatiegesprek", "хэт золисита-циихэспрэк", "the job interview", "ажлын ярилцлага"),
    ],
    examples: [
      ex("Met belangstelling las ik uw vacature voor projectleider.", "мэт бэланстэлин лас ик юв ваакатюрэ воор проектлэйдэр", "Төслийн менежерийн таны зарыг сонирхон уншлаа."),
      ex("Ik beschik over meer dan vijf jaar ervaring.", "ик бэсхик оовэр мээр дан фэйф йаар эрфаарин", "Надад таваас дээш жилийн туршлага бий."),
      ex("Ik ben op zoek naar een nieuwe uitdaging.", "ик бэн оп зук наар эн ниувэ ойтдаахин", "Би шинэ сорилт хайж байна."),
      ex("Graag licht ik mijn motivatie toe in een gesprek.", "храах лихт ик мэйн мотиваатси ту ин эн хэспрэк", "Сэдлээ ярилцлагаар тайлбарлахад таатай байна."),
    ],
    quiz: quiz([
      q("q1", bi("A motivation letter is…", "Motivatiebrief гэдэг нь…"), [bi("a salary slip", "цалингийн хуудас"), bi("a letter explaining why you apply", "яагаад өргөдөл гаргасныг тайлбарласан захидал"), bi("a contract", "гэрээ")], 1),
      q("q2", bi("“De vacature” is…", "“De vacature” нь…"), [bi("a holiday", "амралт"), bi("a vacancy", "сул ажлын байр"), bi("a colleague", "хамт ажиллагч")], 1),
      q("q3", bi("Formal ending of a letter:", "Захидлын албан төгсгөл:"), [o("Doei"), o("Met vriendelijke groet"), o("Tot zo")], 1),
      q("q4", bi("“Ik beschik ___ ervaring.”", "“Ik beschik ___ ervaring.”"), [o("van"), o("aan"), o("over")], 2),
    ]),
  },
);

const zouHebben = lesson(
  "b2-zou-hebben",
  bi("The irreal past: zou hebben / zou zijn", "Бодит бус өнгөрсөн: zou hebben / zou zijn"),
  bi("What would have happened: Ik zou gekomen zijn.", "Юу болох байсан бэ: Ik zou gekomen zijn."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form", "Бүтэц"),
        bi(
          "To talk about something that did not happen, or that you are not sure happened, use zou/zouden + hebben or zijn + past participle (the participle is at the end): Ik zou gekomen zijn als ik tijd had gehad. (I would have come if I had had time.) Ze zouden het hebben gedaan. Choose hebben/zijn as in the perfectum: ik zou hebben gewerkt, hij zou zijn vertrokken. In speech the order “zou gekomen zijn” is also common.",
          "Болоогүй зүйл, эсвэл болсон эсэхэд эргэлзэж буйг хэлэхэд zou/zouden + hebben эсвэл zijn + өнгөрсөн цагийн үйлт нэр хэрэглэнэ (үйлт нэр төгсгөлд): Ik zou gekomen zijn als ik tijd had gehad. (Цаг байсан бол ирэх байсан.) Ze zouden het hebben gedaan. hebben/zijn-ийг perfectum-тай адил сонго: ik zou hebben gewerkt, hij zou zijn vertrokken. Ярианд “zou gekomen zijn” гэсэн дараалал бас түгээмэл.",
        ),
      ),
      text(
        bi("Conditional sentences about the past", "Өнгөрсөн тухай нөхцөлт өгүүлбэр"),
        bi(
          "The full pattern: Als + plusquamperfectum, zou + hebben/zijn + participle. Als ik harder had gewerkt, zou ik de baan hebben gekregen. (If I had worked harder, I would have got the job.) The same form is used for reported doubt in the news: De minister zou hebben gelogen (The minister reportedly lied; it is not confirmed).",
          "Бүрэн загвар: Als + plusquamperfectum, zou + hebben/zijn + үйлт нэр. Als ik harder had gewerkt, zou ik de baan hebben gekregen. (Илүү шаргуу ажилласан бол тэр ажлыг авах байсан.) Мэдээнд батлагдаагүй мэдээллийг дамжуулахад ч энэ хэлбэрийг хэрэглэнэ: De minister zou hebben gelogen. (Сайд худал хэлсэн гэх, батлагдаагүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("zou/zouden", "зау / заудэн", "would", "…х байсан (нөхцөлт)"),
      w("als", "альс", "if", "хэрэв"),
      w("de baan", "дэ баан", "the job", "ажил"),
      w("krijgen", "крэйхэн", "to get", "авах"),
      w("hard werken", "харт вэркэн", "to work hard", "шаргуу ажиллах"),
      w("de kans missen", "дэ канс мисэн", "to miss the chance", "боломж алдах"),
      w("liegen", "лихэн", "to lie", "худал хэлэх"),
      w("de minister", "дэ мини стэр", "the minister", "сайд"),
    ],
    examples: [
      ex("Ik zou gekomen zijn als ik tijd had gehad.", "ик зау хэкоомэн зэйн альс ик тэйт хад хэхад", "Цаг байсан бол би ирэх байсан."),
      ex("Als ik harder had gewerkt, zou ik de baan hebben gekregen.", "альс ик хардэр хад хэвэркт зау ик дэ баан хэбэн хэкрэхэн", "Илүү шаргуу ажилласан бол тэр ажлыг авах байсан."),
      ex("Ze zouden eerder zijn vertrokken, maar het sneeuwde.", "зэ заудэн ээрдэр зэйн фэртрокэн маар хэт снеудэ", "Тэд эрт явах байсан ч цас орсон."),
      ex("De minister zou hebben gelogen.", "дэ мини стэр зау хэбэн хэлохэн", "Сайд худал хэлсэн гэх."),
    ],
    quiz: quiz([
      q("q1", bi("Als ik had gestudeerd, ___ ik arts zijn geworden.", "Als ik had gestudeerd, ___ ik arts zijn geworden."), [o("zou"), o("zal"), o("wil")], 0),
      q("q2", bi("Where is the participle in “zou hebben gedaan”?", "“zou hebben gedaan”-д үйлт нэр хаана вэ?"), [bi("At the end", "Төгсгөлд"), bi("At the start", "Эхэнд"), bi("Not used", "Хэрэглэгдэхгүй")], 0),
      q("q3", bi("Which pairs with zijn?", "Аль нь zijn-тэй хослох вэ?"), [o("zou hebben gewerkt"), o("zou zijn vertrokken"), o("zou hebben gegeten")], 1),
      q("q4", bi("“De man zou hebben gelogen” means…", "“De man zou hebben gelogen” гэдэг нь…"), [bi("He definitely lied", "Тэр худал хэлсэн нь лавтай"), bi("He reportedly lied (unconfirmed)", "Худал хэлсэн гэх (батлагдаагүй)"), bi("He will lie", "Тэр худал хэлнэ")], 1),
    ]),
  },
);

const hadIkMaar = lesson(
  "b2-had-ik-maar",
  bi("Wishes and regrets: had ik maar…", "Хүсэл ба харамсал: had ik maar…"),
  bi("Express regret about the past and wishes that cannot come true.", "Өнгөрсөнд харамсах, биелэх боломжгүй хүслээ илэрхийлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Had ik maar… / Was ik maar…", "Had ik maar… / Was ik maar…"),
        bi(
          "To express a wish that is unreal, use the imperfectum or plusquamperfectum with maar, toch or nou at the end of the wish: Had ik maar meer gespaard! (If only I had saved more!) Was ik maar eerder gegaan! Hadden we maar geluisterd. For the present: Was ik maar rijk. Wou ik maar kunnen zingen.\n\nThe verb stands first; the participle goes last.",
          "Бодит бус хүслийг илэрхийлэхдээ imperfectum эсвэл plusquamperfectum-ыг maar, toch, nou-тай хамт хэрэглэ: Had ik maar meer gespaard! (Илүү хуримтлуулсан бол!) Was ik maar eerder gegaan! (Эрт явсан бол!) Hadden we maar geluisterd. (Сонссон бол.) Одоо цагт: Was ik maar rijk. (Баян байсан бол.) Үйл үг эхэнд, үйлт нэр төгсгөлд орно.",
        ),
      ),
      text(
        bi("Regret expressions", "Харамсал илэрхийлэх хэллэг"),
        bi(
          "Other ways: Het spijt me dat ik… (I am sorry that I…), Ik heb er spijt van dat… (I regret that), Dat had ik nooit moeten doen (I should never have done that), Ik had beter moeten weten. Note: moeten/kunnen in the plusquamperfectum use the infinitive instead of a participle: had moeten doen, had kunnen komen.",
          "Бусад хэллэг: Het spijt me dat ik… (…д уучлаарай), Ik heb er spijt van dat… (…д харамсаж байна), Dat had ik nooit moeten doen (Үүнийг хэзээ ч хийх ёсгүй байсан), Ik had beter moeten weten. Анхаар: moeten/kunnen plusquamperfectum-д үйлт нэрийн оронд үндсэн хэлбэр авна: had moeten doen, had kunnen komen.",
        ),
      ),
    ],
    vocabulary: [
      w("sparen", "спаарэн", "to save (money)", "мөнгө хуримтлуулах"),
      w("luisteren", "лойстэрэн", "to listen", "сонсох"),
      w("het spijt me", "хэт спэйт мэ", "I am sorry", "уучлаарай, харамсаж байна"),
      w("spijt hebben van", "спэйт хэбэн фан", "to regret", "харамсах"),
      w("een fout maken", "эн фаут маакэн", "to make a mistake", "алдаа гаргах"),
      w("beter weten", "бэтэр вээтэн", "to know better", "илүү сайн мэдэх"),
      w("jammer", "ямэр", "a pity", "харамсалтай"),
      w("de keuze", "дэ коозэ", "the choice", "сонголт"),
    ],
    examples: [
      ex("Had ik maar meer gespaard!", "хад ик маар мээр хэспаарт", "Илүү хуримтлуулсан бол!"),
      ex("Was ik maar eerder naar de dokter gegaan.", "вас ик маар ээрдэр наар дэ докстэр хэхаан", "Эмчид эрт очсон бол."),
      ex("Dat had ik nooit moeten doen.", "дат хад ик ноой мутэн дун", "Үүнийг би хэзээ ч хийх ёсгүй байсан."),
      ex("Ik heb er spijt van dat ik die baan heb geweigerd.", "ик хэп эр спэйт фан дат ик дии баан хэп хэвэйхэрт", "Тэр ажлаас татгалзсандаа харамсаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“___ ik maar eerder gekomen!”", "“___ ik maar eerder gekomen!”"), [o("Was"), o("Had"), o("Zou")], 0),
      q("q2", bi("“Ik had moeten ___.”", "“Ik had moeten ___.”"), [o("gebeld"), o("bellen"), o("belde")], 1),
      q("q3", bi("“Het spijt me” means…", "“Het spijt me” гэдэг нь…"), [bi("I am sorry", "Уучлаарай"), bi("I am glad", "Баяртай байна"), bi("I am tired", "Ядарсан")], 0),
      q("q4", bi("“Had ik maar…” expresses…", "“Had ik maar…” нь юуг илэрхийлэх вэ?"), [bi("an unreal wish", "бодит бус хүсэл"), bi("a command", "тушаал"), bi("a fact", "баримт")], 0),
    ]),
  },
);

const loopbaan = lesson(
  "b2-loopbaan",
  bi("Career and the labour market", "Карьер ба хөдөлмөрийн зах зээл"),
  bi("Contracts, promotion, dismissal and work-life balance.", "Гэрээ, албан тушаал дэвших, халагдах, ажил амьдралын тэнцвэр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Contracts and conditions", "Гэрээ ба нөхцөл"),
        bi(
          "In Dutch work life you meet: een vast contract (permanent), een tijdelijk contract, een nulurencontract (zero-hours), zzp'er (zelfstandige zonder personeel, freelancer), het salaris, de opslag (raise), de secundaire arbeidsvoorwaarden (extra benefits), vakantiegeld (holiday allowance, usually 8%). Een proeftijd (trial period) is often one or two months.",
          "Голландын ажлын орчинд: een vast contract (байнгын), een tijdelijk contract (түр), een nulurencontract (цагийн баталгаагүй), zzp'er (ажилтангүй бие даагч), het salaris (цалин), de opslag (цалингийн нэмэгдэл), de secundaire arbeidsvoorwaarden (нэмэлт хөнгөлөлт), vakantiegeld (амралтын мөнгө, ихэвчлэн 8%). Een proeftijd (туршилтын хугацаа) ихэвчлэн нэг, хоёр сар.",
        ),
      ),
      text(
        bi("Developing your career", "Карьераа хөгжүүлэх"),
        bi(
          "Verbs: promotie maken (to be promoted), van baan veranderen, ontslag nemen (to resign), ontslagen worden (to be fired, a passive!), met pensioen gaan, een burn-out krijgen. Positive phrases: carrière maken, doorgroeien (to grow within a company), een goede werk-privébalans. Dutch people value a good balance: veel mensen werken parttime (deeltijd).",
          "Үйл үгс: promotie maken (албан тушаал ахих), van baan veranderen (ажил солих), ontslag nemen (өөрөө гарах), ontslagen worden (халагдах, үйлдэгдэх хэв!), met pensioen gaan (тэтгэвэрт гарах), een burn-out krijgen (ядрах). Эерэг хэллэг: carrière maken (карьер хийх), doorgroeien (байгууллагадаа өсөх), een goede werk-privébalans (ажил, хувийн амьдралын сайн тэнцвэр). Голландчууд тэнцвэрийг үнэлдэг: олон хүн хагас цагаар (deeltijd) ажилладаг.",
        ),
      ),
    ],
    vocabulary: [
      w("het contract", "хэт контракт", "the contract", "гэрээ"),
      w("het salaris", "хэт заларис", "the salary", "цалин"),
      w("de promotie", "дэ промооци", "the promotion", "албан тушаал дэвшилт"),
      w("ontslag nemen", "онтслах нээмэн", "to resign", "өөрөө гарах"),
      w("ontslagen worden", "онтслахэн вордэн", "to be dismissed", "халагдах"),
      w("met pensioen gaan", "мэт пэншун хаан", "to retire", "тэтгэвэрт гарах"),
      w("de arbeidsmarkt", "дэ арбэйтсмаркт", "the labour market", "хөдөлмөрийн зах зээл"),
      w("in deeltijd werken", "ин дээлтэйт вэркэн", "to work part-time", "хагас цагаар ажиллах"),
    ],
    examples: [
      ex("Na twee jaar kreeg ik een vast contract.", "наа твээ йаар крээх ик эн фаст контракт", "Хоёр жилийн дараа надад байнгын гэрээ өгсөн."),
      ex("Hij heeft ontslag genomen omdat hij ander werk wilde.", "хэй хээфт онтслах хэномэн омдат хэй андэр вэрк вилде", "Тэр өөр ажил хүссэндээ өөрөө гарсан."),
      ex("Veel Nederlanders werken in deeltijd.", "фээл нээдэрландэрс вэркэн ин дээлтэйт", "Олон голландчууд хагас цагаар ажилладаг."),
      ex("De arbeidsmarkt is krap; er zijn te weinig verpleegkundigen.", "дэ арбэйтсмаркт ис крап эр зэйн тэ вэйнэх вэрплээхкюндэхэн", "Хөдөлмөрийн зах зээл дутмаг; сувилагч хангалтгүй."),
    ],
    quiz: quiz([
      q("q1", bi("“Ontslag nemen” means…", "“Ontslag nemen” гэдэг нь…"), [bi("to be fired", "халагдах"), bi("to resign", "өөрөө гарах"), bi("to apply", "өргөдөл гаргах")], 1),
      q("q2", bi("Which is a permanent contract?", "Аль нь байнгын гэрээ вэ?"), [o("een tijdelijk contract"), o("een vast contract"), o("een proeftijd")], 1),
      q("q3", bi("“Hij is ontslagen” – he has been…", "“Hij is ontslagen” – тэр…"), [bi("promoted", "дэвшсэн"), bi("fired", "халагдсан"), bi("hired", "ажилд авагдсан")], 1),
      q("q4", bi("“In deeltijd werken” is…", "“In deeltijd werken” нь…"), [bi("working abroad", "гадаадад ажиллах"), bi("working part-time", "хагас цагаар ажиллах"), bi("working at night", "шөнө ажиллах")], 1),
    ]),
  },
);

const sollicitatieDialoog = lesson(
  "b2-dialoog-sollicitatiegesprek",
  bi("Dialogue: the job interview", "Харилцан яриа: ажлын ярилцлага"),
  bi("Answer interview questions, with past achievements and hypotheticals.", "Ярилцлагын асуултад хариулах: өнгөрсөн амжилт, таамаглал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue: Bij de afdeling HR", "Яриа: Хүний нөөцийн хэлтэст"),
        bi(
          "Mevrouw De Boer: Waarom wilt u bij ons werken?\nOyuna: Ik zoek een functie waarin ik mijn ervaring met klantcontact kan gebruiken. Uw bedrijf staat bekend om zijn goede opleidingen.\nMevrouw De Boer: Wat was uw grootste succes in uw vorige baan?\nOyuna: Ik had een nieuw systeem voor klachten voorgesteld. Nadat we het hadden ingevoerd, daalde het aantal klachten met dertig procent.\nMevrouw De Boer: En als u de kans had gekregen, wat zou u dan anders hebben gedaan?\nOyuna: Ik zou eerder met mijn collega's hebben overlegd. Dat had tijd bespaard.",
          "Хатагтай Де Бур: Та яагаад манайд ажиллахыг хүсэж байна вэ?\nОюуна: Үйлчлүүлэгчтэй харилцах туршлагаа ашиглах албан тушаал хайж байна. Танай компани сайн сургалтаараа алдартай.\nХатагтай Де Бур: Өмнөх ажлын тань хамгийн том амжилт юу байсан бэ?\nОюуна: Би гомдол шийдвэрлэх шинэ системийг санал болгосон байсан. Нэвтрүүлсний дараа гомдлын тоо гучин хувиар буурсан.\nХатагтай Де Бур: Хэрэв боломж олдсон бол та юуг өөрөөр хийх байсан бэ?\nОюуна: Хамт олонтойгоо эрт зөвлөлдөх байсан. Энэ нь цаг хэмнэх байсан.",
        ),
      ),
      text(
        bi("Language to notice", "Анхаарах хэл"),
        bi(
          "Plusquamperfectum: had voorgesteld, hadden ingevoerd (earlier than the result). Imperfectum: daalde. Irreal past: zou hebben gedaan, had bespaard. Formal u form: Waarom wilt u…? Useful interview phrases: Mijn sterke punt is…, Ik werk graag in teamverband, Ik leer snel bij.",
          "Plusquamperfectum: had voorgesteld, hadden ingevoerd (үр дүнгээс өмнөх). Imperfectum: daalde. Бодит бус өнгөрсөн: zou hebben gedaan, had bespaard. Албан u хэлбэр: Waarom wilt u…? Ярилцлагын хэрэгтэй хэллэг: Mijn sterke punt is… (Миний давуу тал…), Ik werk graag in teamverband (Багаар ажиллах дуртай), Ik leer snel bij (Хурдан сурдаг).",
        ),
      ),
    ],
    vocabulary: [
      w("de functie", "дэ фюнкси", "the position, role", "албан тушаал"),
      w("het klantcontact", "хэт клантконтакт", "customer contact", "үйлчлүүлэгчтэй харилцах"),
      w("de klacht", "дэ клахт", "the complaint", "гомдол"),
      w("invoeren", "инвурэн", "to introduce, implement", "нэвтрүүлэх"),
      w("voorstellen", "воорстэлэн", "to propose", "санал болгох"),
      w("overleggen", "оовэрлэхэн", "to consult", "зөвлөлдөх"),
      w("besparen", "бэспаарэн", "to save (time, money)", "хэмнэх"),
      w("het teamverband", "хэт тиймвэрбант", "team context", "багийн хүрээнд"),
    ],
    examples: [
      ex("Waarom wilt u bij ons werken?", "ваарум вилт ю бэй онс вэркэн", "Та яагаад манайд ажиллахыг хүсэж байна?"),
      ex("Nadat we het hadden ingevoerd, daalde het aantal klachten.", "наадат вэ хэт хаддэн инхэвурт даалде хэт аантал клахтэн", "Нэвтрүүлсний дараа гомдлын тоо буурсан."),
      ex("Ik zou eerder met mijn collega's hebben overlegd.", "ик зау ээрдэр мэт мэйн колээхаас хэбэн оовэрлэхт", "Хамт олонтойгоо эрт зөвлөлдөх байсан."),
      ex("Ik werk graag in teamverband.", "ик вэрк храах ин тиймвэрбант", "Би багаар ажиллах дуртай."),
    ],
    quiz: quiz([
      q("q1", bi("“Ik zou hebben overlegd” is…", "“Ik zou hebben overlegd” нь…"), [bi("irreal past", "бодит бус өнгөрсөн"), bi("future", "ирээдүй"), bi("passive", "үйлдэгдэх хэв")], 0),
      q("q2", bi("Formal question to a candidate:", "Нэр дэвшигчид албан асуулт:"), [o("Waarom wil jij hier werken?"), o("Waarom wilt u hier werken?"), o("Waarom werk je hier?")], 1),
      q("q3", bi("“De klacht” is…", "“De klacht” нь…"), [bi("a complaint", "гомдол"), bi("a colleague", "хамт ажиллагч"), bi("a contract", "гэрээ")], 0),
      q("q4", bi("“Nadat we het hadden ingevoerd…” uses…", "“Nadat we het hadden ingevoerd…” нь…"), [bi("imperfectum", "imperfectum"), bi("plusquamperfectum", "plusquamperfectum"), bi("future", "ирээдүй")], 1),
    ]),
  },
);

const module2: Module = {
  slug: "werk-en-carriere",
  number: 2,
  title: bi("Work and career", "Ажил ба карьер"),
  summary: bi("Apply for jobs and talk about what would have been.", "Ажилд орох, болох байсан зүйлийн тухай ярих."),
  lessons: [solliciteren, zouHebben, hadIkMaar, loopbaan, sollicitatieDialoog],
};

/* ───────────── Module 3: Science and health ───────────── */

const wetenschap = lesson(
  "b2-wetenschap",
  bi("Science and research", "Шинжлэх ухаан ба судалгаа"),
  bi("Talk about research, results and evidence in a precise way.", "Судалгаа, үр дүн, нотолгооны тухай нарийн ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The language of research", "Судалгааны хэл"),
        bi(
          "Scientists doen onderzoek (do research), stellen een hypothese op (formulate a hypothesis), verzamelen gegevens (collect data), voeren een experiment uit, trekken een conclusie (draw a conclusion) and publiceren de resultaten. A result can be aangetoond (shown), bevestigd (confirmed) or weerlegd (refuted). Careful language: Het onderzoek wijst erop dat… (The research indicates that…), Er is geen bewijs dat… (There is no evidence that…), Mogelijk/waarschijnlijk…",
          "Эрдэмтэд onderzoek doen (судалгаа хийх), een hypothese opstellen (таамаглал дэвшүүлэх), gegevens verzamelen (өгөгдөл цуглуулах), een experiment uitvoeren (туршилт хийх), een conclusie trekken (дүгнэлт гаргах), resultaten publiceren (үр дүнг нийтлэх). Үр дүн aangetoond (нотлогдсон), bevestigd (батлагдсан) эсвэл weerlegd (үгүйсгэгдсэн) байж болно. Болгоомжтой хэллэг: Het onderzoek wijst erop dat… (Судалгаа … гэдгийг харуулж байна), Er is geen bewijs dat… (… гэсэн нотолгоо байхгүй), Mogelijk/waarschijnlijk… (Магадгүй/ихэвчлэн).",
        ),
      ),
      text(
        bi("Cause and effect", "Шалтгаан ба үр дагавар"),
        bi(
          "Connect ideas: leiden tot (to lead to), veroorzaken (to cause), het gevolg van, te wijten aan (due to), daardoor (as a result), hierdoor. Roken veroorzaakt kanker. Door de stijging van de temperatuur smelt het ijs. Be careful: correlatie is niet hetzelfde als causaliteit.",
          "Санааг холбох: leiden tot (…д хүргэх), veroorzaken (үүсгэх), het gevolg van (…-ийн үр дагавар), te wijten aan (…-тэй холбоотой), daardoor (улмаас), hierdoor (үүнээс болж). Roken veroorzaakt kanker. (Тамхи хорт хавдар үүсгэдэг.) Door de stijging van de temperatuur smelt het ijs. (Температур нэмэгдсэнээс мөс хайлж байна.) Анхаар: correlatie нь causaliteit-тай адил биш.",
        ),
      ),
    ],
    vocabulary: [
      w("het onderzoek", "хэт ондэрзук", "the research, study", "судалгаа"),
      w("de hypothese", "дэ хипотээзэ", "the hypothesis", "таамаглал"),
      w("de gegevens", "дэ хэхээвэнс", "the data", "өгөгдөл"),
      w("het bewijs", "хэт бэвэйс", "the evidence", "нотолгоо"),
      w("aantonen", "аантоонэн", "to demonstrate", "нотлох"),
      w("weerleggen", "вээрлэхэн", "to refute", "үгүйсгэх"),
      w("veroorzaken", "фэроорзаакэн", "to cause", "үүсгэх"),
      w("het gevolg", "хэт хэвольх", "the consequence", "үр дагавар"),
    ],
    examples: [
      ex("Het onderzoek wijst erop dat slaap belangrijk is voor het geheugen.", "хэт ондэрзук вэйст эроп дат слаап бэланкрэйк ис воор хэт хэхээхэн", "Судалгаагаар нойр ой тогтоолтод чухал гэдэг харагдаж байна."),
      ex("Er is geen bewijs dat dit middel werkt.", "эр ис хээн бэвэйс дат дит мидэл вэркт", "Энэ эм үйлчилдэг гэсэн нотолгоо байхгүй."),
      ex("De onderzoekers verzamelden gegevens van duizend patiënten.", "дэ ондэрзукэрс фэрзамэлдэн хэхээвэнс фан дойзэнт пасиэнтэн", "Судлаачид мянган өвчтөнөөс өгөгдөл цуглуулсан."),
      ex("De hypothese werd weerlegd.", "дэ хипотээзэ вэрт вээрлэхт", "Таамаглал үгүйсгэгдсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Het bewijs” means…", "“Het bewijs” гэдэг нь…"), [bi("the proof, evidence", "нотолгоо"), bi("the price", "үнэ"), bi("the test", "шалгалт")], 0),
      q("q2", bi("“Roken ___ kanker.”", "“Roken ___ kanker.”"), [o("veroorzaakt"), o("verzamelt"), o("weerlegt")], 0),
      q("q3", bi("Careful phrase:", "Болгоомжтой хэллэг:"), [o("Het is absoluut zeker dat…"), o("Het onderzoek wijst erop dat…"), o("Iedereen weet dat…")], 1),
      q("q4", bi("“Weerleggen” is…", "“Weerleggen” нь…"), [bi("to confirm", "батлах"), bi("to refute", "үгүйсгэх"), bi("to publish", "нийтлэх")], 1),
    ]),
  },
);

const passiefTijden = lesson(
  "b2-passief-tijden",
  bi("The passive in all tenses", "Үйлдэгдэх хэв бүх цагт"),
  bi("wordt, werd, is, was, zal worden: one structure, many tenses.", "wordt, werd, is, was, zal worden: нэг бүтэц, олон цаг."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Overview of the forms", "Хэлбэрийн тойм"),
        bi(
          "Present: Het onderzoek wordt gepubliceerd. Imperfectum: Het onderzoek werd gepubliceerd. Perfectum: Het onderzoek is gepubliceerd. Plusquamperfectum: Het onderzoek was gepubliceerd. Future: Het onderzoek zal worden gepubliceerd. Irreal: Het onderzoek zou worden gepubliceerd. Pay attention: in the perfectum and plusquamperfectum the auxiliary is zijn/was, and “geworden” is not used (worden becomes “zijn” when the passive is perfect).\n\nThe sentence is made by moving the object to the subject position: De arts onderzoekt de patiënt → De patiënt wordt door de arts onderzocht.",
          "Одоо цаг: Het onderzoek wordt gepubliceerd. Imperfectum: Het onderzoek werd gepubliceerd. Perfectum: Het onderzoek is gepubliceerd. Plusquamperfectum: Het onderzoek was gepubliceerd. Ирээдүй: Het onderzoek zal worden gepubliceerd. Бодит бус: Het onderzoek zou worden gepubliceerd. Анхаар: perfectum, plusquamperfectum-д туслах үг нь zijn/was ба “geworden” ашиглагдахгүй (worden нь төгссөн үед “zijn” болно).\n\nЗорилтот үгийг өгүүлэгдэхүүний байрлалд шилжүүлснээр өгүүлбэр үүснэ: De arts onderzoekt de patiënt → De patiënt wordt door de arts onderzocht. (Эмч өвчтөнийг шинжилдэг → Өвчтөн эмчээр шинжлүүлдэг.)",
        ),
      ),
      text(
        bi("Impersonal passive with “er”", "“er”-тэй хүн нэргүй үйлдэгдэх хэв"),
        bi(
          "Dutch also has a passive without a subject: Er wordt veel onderzoek gedaan. Er werd gisteren gedemonstreerd. Er is hard gewerkt. It talks about activity in general. Compare: Er wordt gedanst (people are dancing) – De dans wordt uitgevoerd (the dance is performed).",
          "Голланд хэлэнд өгүүлэгдэхүүнгүй үйлдэгдэх хэв ч бий: Er wordt veel onderzoek gedaan. (Олон судалгаа хийгддэг.) Er werd gisteren gedemonstreerd. (Өчигдөр жагсаал болсон.) Er is hard gewerkt. (Шаргуу ажилласан.) Энэ нь ерөнхий үйл ажиллагааг заана. Харьцуул: Er wordt gedanst (бүжиглэж байна) – De dans wordt uitgevoerd (бүжиг үзүүлэгдэж байна).",
        ),
      ),
    ],
    vocabulary: [
      w("publiceren", "пюбликээрэн", "to publish", "нийтлэх"),
      w("onderzoeken", "ондэрзукэн", "to examine", "шинжлэх, судлах"),
      w("ontdekken", "онтдэкэн", "to discover", "нээх"),
      w("ontwikkelen", "онтвэкэлэн", "to develop", "хөгжүүлэх"),
      w("testen", "тэстэн", "to test", "турших"),
      w("de uitvinding", "дэ ойтфиндин", "the invention", "шинэ бүтээл"),
      w("demonstreren", "дэмонстрээрэн", "to demonstrate", "жагсах; харуулах"),
      w("gedaan", "хэдаан", "done", "хийгдсэн"),
    ],
    examples: [
      ex("Het vaccin werd in 1796 ontdekt.", "хэт ваксин вэрт ин нэхэнхонтэрт зэвэн энхэнтэх онтдэкт", "Вакцин 1796 онд нээгдсэн."),
      ex("Het onderzoek is vorig jaar gepubliceerd.", "хэт ондэрзук ис форэх йаар хэпюблисээрт", "Судалгаа өнгөрсөн жил нийтлэгдсэн."),
      ex("De resultaten zullen volgende maand worden gepresenteerd.", "дэ рэзюлтаатэн зюлэн фолхэндэ маант вордэн хэпрэзэнтээрт", "Үр дүнг дараа сард танилцуулна."),
      ex("Er wordt veel onderzoek gedaan naar kunstmatige intelligentie.", "эр вордт фээл ондэрзук хэдаан наар кюнстмааитэхэ интэлихэнси", "Хиймэл оюун ухааны талаар их судалгаа хийгддэг."),
    ],
    quiz: quiz([
      q("q1", bi("Perfectum passive: “De test ___ uitgevoerd.”", "Perfectum үйлдэгдэх: “De test ___ uitgevoerd.”"), [o("is"), o("wordt"), o("zou")], 0),
      q("q2", bi("Future passive:", "Ирээдүй үйлдэгдэх хэв:"), [o("Het wordt gepubliceerd."), o("Het zal worden gepubliceerd."), o("Het was gepubliceerd.")], 1),
      q("q3", bi("“Er wordt gewerkt” is…", "“Er wordt gewerkt” нь…"), [bi("an impersonal passive", "хүн нэргүй үйлдэгдэх хэв"), bi("a perfectum active", "идэвхтэй perfectum"), bi("a future", "ирээдүй")], 0),
      q("q4", bi("“De arts onderzoekt de patiënt” → passive:", "“De arts onderzoekt de patiënt” → үйлдэгдэх:"), [o("De patiënt onderzoekt de arts."), o("De patiënt wordt door de arts onderzocht."), o("De patiënt heeft onderzocht.")], 1),
    ]),
  },
);

const passiefModaal = lesson(
  "b2-passief-modaal",
  bi("Passive with modal verbs", "Модаль үгтэй үйлдэгдэх хэв"),
  bi("moet worden gedaan, had kunnen worden voorkomen: rules and regrets.", "moet worden gedaan, had kunnen worden voorkomen: дүрэм ба харамсал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Present and past with modals", "Модаль үгтэй одоо ба өнгөрсөн"),
        bi(
          "Order: modal + worden + participle (at the very end in a main clause). Het probleem moet worden opgelost. De patiënt kan morgen worden geopereerd. In a subordinate clause the verbs stand together at the end: …omdat het probleem moet worden opgelost.\n\nImperfectum: Het probleem moest worden opgelost. Perfectum: Het probleem heeft moeten worden opgelost (rare). Common alternative: Het moest opgelost worden.",
          "Дараалал: модаль + worden + үйлт нэр (гол өгүүлбэрт хамгийн сүүлд). Het probleem moet worden opgelost. (Асуудлыг шийдэх ёстой.) De patiënt kan morgen worden geopereerd. (Өвчтөнд маргааш мэс засал хийж болно.) Дагавар өгүүлбэрт үйл үгс төгсгөлд хамт орно: …omdat het probleem moet worden opgelost.\n\nImperfectum: Het probleem moest worden opgelost. Perfectum: Het probleem heeft moeten worden opgelost (ховор). Түгээмэл хувилбар: Het moest opgelost worden.",
        ),
      ),
      text(
        bi("Irreal: had kunnen worden", "Бодит бус: had kunnen worden"),
        bi(
          "To say something could or should have been done: Het ongeluk had kunnen worden voorkomen. (The accident could have been prevented.) De ziekte had eerder moeten worden ontdekt. (The disease should have been found earlier.) Note the infinitive “moeten/kunnen” (not a participle) next to had. These sentences are formal and frequent in the news.",
          "Ямар нэг зүйл хийгдэж болох/хийгдэх ёстой байсныг хэлэхэд: Het ongeluk had kunnen worden voorkomen. (Ослоос сэргийлж болох байсан.) De ziekte had eerder moeten worden ontdekt. (Өвчнийг эрт илрүүлэх ёстой байсан.) had-ийн хажууд үйлт нэр бус moeten/kunnen үндсэн хэлбэр орно. Эдгээр өгүүлбэр албан ёсны бөгөөд мэдээнд олон тохиолддог.",
        ),
      ),
    ],
    vocabulary: [
      w("oplossen", "оплосэн", "to solve", "шийдвэрлэх"),
      w("voorkomen", "вооркомэн", "to prevent", "урьдчилан сэргийлэх"),
      w("opereren", "оперээрэн", "to operate", "мэс засал хийх"),
      w("de ziekte", "дэ зиктэ", "the disease", "өвчин"),
      w("ontdekken", "онтдэкэн", "to discover", "илрүүлэх"),
      w("vaststellen", "фастстэлэн", "to determine", "тогтоох"),
      w("het gevaar", "хэт хэфаар", "the danger", "аюул"),
      w("behandelen", "бэхандэлэн", "to treat", "эмчлэх"),
    ],
    examples: [
      ex("Het probleem moet zo snel mogelijk worden opgelost.", "хэт проблээм мут зоо снэл моохэлэк вордэн оплост", "Асуудлыг аль болох хурдан шийдэх ёстой."),
      ex("De patiënt kan morgen worden geopereerd.", "дэ пасиэнт кан моорхэн вордэн хэоперээрт", "Өвчтөнд маргааш мэс засал хийж болно."),
      ex("Het ongeluk had kunnen worden voorkomen.", "хэт онхэлюк хад кюнэн вордэн вооркоомэн", "Ослоос сэргийлж болох байсан."),
      ex("De ziekte had eerder moeten worden ontdekt.", "дэ зиктэ хад ээрдэр мутэн вордэн онтдэкт", "Өвчнийг эрт илрүүлэх ёстой байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Het formulier ___ worden ingevuld.”", "“Het formulier ___ worden ingevuld.”"), [o("moet"), o("wordt"), o("is")], 0),
      q("q2", bi("“Het had kunnen worden voorkomen” means…", "“Het had kunnen worden voorkomen” гэдэг нь…"), [bi("It could have been prevented", "Урьдчилан сэргийлж болох байсан"), bi("It will be prevented", "Сэргийлэгдэх болно"), bi("It was prevented", "Сэргийлэгдсэн")], 0),
      q("q3", bi("“…omdat het moet worden gedaan” – verbs are…", "“…omdat het moet worden gedaan” – үйл үгс…"), [bi("at the end together", "төгсгөлд хамт"), bi("at the start", "эхэнд"), bi("separated", "тусдаа")], 0),
      q("q4", bi("Next to “had”, use…", "“had”-ийн хажууд хэрэглэ…"), [o("kunnen"), o("gekund"), o("kon")], 0),
    ]),
  },
);

const gezondheid = lesson(
  "b2-gezondheid",
  bi("Health: symptoms, doctor and care", "Эрүүл мэнд: шинж тэмдэг, эмч, тусламж"),
  bi("Describe complaints, understand advice and the Dutch healthcare system.", "Зовиур тайлбарлах, зөвлөгөө ойлгох, Голландын эрүүл мэндийн систем."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("At the doctor's", "Эмчид"),
        bi(
          "In the Netherlands your first stop is the huisarts (GP); the huisarts refers you to a specialist (een verwijzing). Everyone must have a zorgverzekering (health insurance) with an eigen risico (deductible). Describe complaints: Ik heb last van… (I suffer from…), Het doet pijn (it hurts), Ik voel me niet lekker, Ik ben verkouden / grieperig. The doctor asks: Hoelang heeft u er al last van? and advises: U moet rust nemen, ik schrijf u een recept uit (prescription).",
          "Нидерландад та эхлээд huisarts (ерөнхий эмч)-д очно; тэрээр таныг мэргэжилтэнд илгээнэ (een verwijzing). Хүн бүр zorgverzekering (эрүүл мэндийн даатгал)-тай байх ёстой бөгөөд eigen risico (өөрөө хариуцах хэсэг) бий. Зовиурыг тайлбарла: Ik heb last van… (Би … -д зовж байна), Het doet pijn (өвдөж байна), Ik voel me niet lekker (Би тавгүй байна), Ik ben verkouden / grieperig (Ханиад хүрсэн). Эмч асууна: Hoelang heeft u er al last van? (Хэр удаан зовж байна?) мөн зөвлөнө: U moet rust nemen, ik schrijf u een recept uit (жор).",
        ),
      ),
      text(
        bi("Healthy living", "Эрүүл амьдрал"),
        bi(
          "Phrases: gezond eten, voldoende bewegen, genoeg slapen, stress verminderen, een gezonde levensstijl. Prevention: een vaccinatie halen, preventief onderzoek. Mental health: psychische klachten, een psycholoog bezoeken, spanning en stress. Dutch advice often sounds direct: U moet echt afvallen.",
          "Хэллэг: gezond eten (эрүүл хооллох), voldoende bewegen (хангалттай хөдөлгөөн хийх), genoeg slapen (хангалттай унтах), stress verminderen (стресс бууруулах), een gezonde levensstijl (эрүүл амьдралын хэв маяг). Урьдчилан сэргийлэлт: een vaccinatie halen (вакцин хийлгэх), preventief onderzoek. Сэтгэцийн эрүүл мэнд: psychische klachten, een psycholoog bezoeken, spanning en stress. Голландын зөвлөгөө ихэвчлэн шулуун: U moet echt afvallen. (Та үнэхээр турах хэрэгтэй.)",
        ),
      ),
    ],
    vocabulary: [
      w("de huisarts", "дэ хойсартс", "the GP", "ерөнхий эмч"),
      w("de verwijzing", "дэ фэрвэйзин", "the referral", "илгээх хуудас"),
      w("de zorgverzekering", "дэ зорхфэрзээкэрин", "health insurance", "эрүүл мэндийн даатгал"),
      w("het recept", "хэт рэсэпт", "the prescription", "эмийн жор"),
      w("last hebben van", "лас хэбэн фан", "to suffer from", "…д зовох"),
      w("verkouden", "фэркаудэн", "having a cold", "ханиадтай"),
      w("de bijwerking", "дэ бэйвэркин", "the side effect", "гаж нөлөө"),
      w("herstellen", "хэрстэлэн", "to recover", "эдгэрэх"),
    ],
    examples: [
      ex("Ik heb al een week last van hoofdpijn.", "ик хэп ал эн вээк лас фан хоофтпэйн", "Би долоо хоног толгой өвдөөд байна."),
      ex("De huisarts heeft me doorverwezen naar een specialist.", "дэ хойсартс хээфт мэ доорфэрвээзэн наар эн спэсиалист", "Ерөнхий эмч намайг мэргэжилтэн рүү илгээсэн."),
      ex("Dit medicijn kan bijwerkingen hebben.", "дит мэдисэйн кан бэйвэркинэн хэбэн", "Энэ эм гаж нөлөөтэй байж болно."),
      ex("U moet voldoende rust nemen om te herstellen.", "ю мут фолдунэ раст нээмэн ом тэ хэрстэлэн", "Эдгэрэхийн тулд та хангалттай амрах хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Who is your first contact in Dutch healthcare?", "Голландын эрүүл мэндэд эхний хандах хүн?"), [bi("The specialist", "Мэргэжилтэн"), bi("The huisarts", "Ерөнхий эмч"), bi("The pharmacist", "Эмчилгээчин")], 1),
      q("q2", bi("“Ik heb last ___ rugpijn.”", "“Ik heb last ___ rugpijn.”"), [o("van"), o("met"), o("voor")], 0),
      q("q3", bi("“Het recept” is…", "“Het recept” нь…"), [bi("a prescription", "эмийн жор"), bi("an appointment", "уулзалт"), bi("an insurance", "даатгал")], 0),
      q("q4", bi("“Herstellen” means…", "“Herstellen” гэдэг нь…"), [bi("to get ill", "өвдөх"), bi("to recover", "эдгэрэх"), bi("to test", "шинжлүүлэх")], 1),
    ]),
  },
);

const onderzoekLezen = lesson(
  "b2-lezen-onderzoek",
  bi("Reading: a news report on research", "Унших: судалгааны тухай мэдээ"),
  bi("A short article with passives, careful language and cause and effect.", "Үйлдэгдэх хэв, болгоомжтой хэллэг, шалтгаан үр дагавар бүхий богино нийтлэл."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text: Slaap en geheugen", "Текст: Нойр ба ой тогтоолт"),
        bi(
          "Uit een nieuw onderzoek van de Universiteit Leiden blijkt dat mensen die minder dan zes uur per nacht slapen, slechter presteren op school en op het werk. Voor het onderzoek werden twee jaar lang vijfhonderd deelnemers gevolgd. Hun slaap werd gemeten met een armband en hun geheugen werd regelmatig getest.\n\nDe onderzoekers waarschuwen dat de resultaten nog moeten worden bevestigd. Het is mogelijk dat andere factoren, zoals stress, een rol spelen. Toch had het probleem volgens hen eerder moeten worden aangepakt. Er wordt nu gewerkt aan een voorlichtingscampagne voor scholen.",
          "Лейдений их сургуулийн шинэ судалгаагаар шөнөдөө зургаан цагаас бага унтдаг хүмүүс сургууль, ажил дээрээ дундаж үзүүлэлт муутай гарч байгаа нь тодорсон. Судалгаанд таван зуун оролцогчийг хоёр жилийн турш ажигласан. Тэдний нойрыг бугуйвчаар хэмжиж, ой тогтоолтыг тогтмол шалгасан.\n\nСудлаачид үр дүнг дахин батлах шаардлагатай гэж анхааруулж байна. Стресс зэрэг бусад хүчин зүйл нөлөөлж болзошгүй. Гэсэн ч тэдний үзэж буйгаар асуудлыг эртхэн шийдвэрлэх ёстой байсан. Одоо сургуулиудад зориулсан мэдээллийн аян дээр ажиллаж байна.",
        ),
      ),
      text(
        bi("Language notes", "Хэлний тэмдэглэл"),
        bi(
          "Passives: werden gevolgd, werd gemeten, werd getest (imperfectum), moeten worden bevestigd (modal), had moeten worden aangepakt (irreal), wordt gewerkt (impersonal). Careful language: blijkt dat, het is mogelijk dat, volgens hen. Cause: slechter presteren omdat… is not claimed; the text only reports a link.",
          "Үйлдэгдэх хэв: werden gevolgd, werd gemeten, werd getest (imperfectum), moeten worden bevestigd (модаль), had moeten worden aangepakt (бодит бус), wordt gewerkt (хүн нэргүй). Болгоомжтой хэллэг: blijkt dat (тодорч байна), het is mogelijk dat (боломжтой), volgens hen (тэдний үзэж буйгаар). Шалтгаан: текст зөвхөн холбоог мэдээлж байгаа болохоос шалтгааныг батлаагүй.",
        ),
      ),
    ],
    vocabulary: [
      w("blijken", "блэйкэн", "to turn out", "тодорч гарах"),
      w("presteren", "прэстээрэн", "to perform", "үр дүн үзүүлэх"),
      w("de deelnemer", "дэ дээлнээмэр", "the participant", "оролцогч"),
      w("meten", "мээтэн", "to measure", "хэмжих"),
      w("waarschuwen", "ваарсхюэн", "to warn", "анхааруулах"),
      w("bevestigen", "бэфэстэхэн", "to confirm", "батлах"),
      w("aanpakken", "аанпакэн", "to tackle", "шийдвэрлэх, барьж авах"),
      w("de voorlichting", "дэ воорлихтин", "information campaign", "мэдээлэл, сурталчилгаа"),
    ],
    examples: [
      ex("Uit het onderzoek blijkt dat slaap belangrijk is.", "ойт хэт ондэрзук блэйкт дат слаап бэланкрэйк ис", "Судалгаанаас нойр чухал гэдэг нь харагдаж байна."),
      ex("Hun geheugen werd regelmatig getest.", "хюн хэхээхэн вэрт рээхэлмаатэх хэтэст", "Тэдний ой тогтоолтыг тогтмол шалгасан."),
      ex("De resultaten moeten nog worden bevestigd.", "дэ рэзюлтаатэн мутэн нох вордэн бэфэстэхт", "Үр дүнг дахин батлах шаардлагатай."),
      ex("Er wordt gewerkt aan een voorlichtingscampagne.", "эр вордт хэвэркт аан эн воорлихтинскампаньэ", "Мэдээллийн аян дээр ажиллаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("How long were participants followed?", "Оролцогчдыг хэр удаан ажигласан бэ?"), [bi("Two years", "Хоёр жил"), bi("Six months", "Зургаан сар"), bi("Five years", "Таван жил")], 0),
      q("q2", bi("How was their sleep measured?", "Нойрыг юугаар хэмжсэн бэ?"), [bi("A questionnaire", "Асуулга"), bi("An armband", "Бугуйвч"), bi("A diary", "Өдрийн тэмдэглэл")], 1),
      q("q3", bi("“Moeten nog worden bevestigd” means…", "“Moeten nog worden bevestigd” гэдэг нь…"), [bi("must still be confirmed", "дахин батлагдах ёстой"), bi("were confirmed", "батлагдсан"), bi("will not be confirmed", "батлагдахгүй")], 0),
      q("q4", bi("Does the text claim sleep loss causes poor results?", "Нойр дутуу нь муу үр дүнгийн шалтгаан гэж текст батлаж байна уу?"), [bi("Yes, absolutely", "Тийм, мэдээж"), bi("No, only a link is reported", "Үгүй, зөвхөн холбоог мэдээлсэн"), bi("It says nothing", "Юу ч хэлээгүй")], 1),
    ]),
  },
);

const module3: Module = {
  slug: "wetenschap-en-gezondheid",
  number: 3,
  title: bi("Science and health", "Шинжлэх ухаан ба эрүүл мэнд"),
  summary: bi("Read and report on research and health, using the passive in every tense.", "Судалгаа, эрүүл мэндийн тухай унших, мэдээлэх; үйлдэгдэх хэвийг бүх цагт хэрэглэх."),
  lessons: [wetenschap, passiefTijden, passiefModaal, gezondheid, onderzoekLezen],
};

/* ───────────── Module 4: Housing and city life ───────────── */

const wonen = lesson(
  "b2-wonen",
  bi("Housing: renting and buying", "Орон сууц: түрээс ба худалдан авалт"),
  bi("The housing market, contracts and problems with the landlord.", "Орон сууцны зах зээл, гэрээ, байшингийн эзэнтэй холбоотой асуудал."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The Dutch housing market", "Голландын орон сууцны зах зээл"),
        bi(
          "Housing is scarce (schaarste) and expensive. You can huren (rent) in the sociale huursector (via a woningcorporatie, with long waiting lists) or the vrije sector, or kopen (buy) with a hypotheek (mortgage). Words: de huurder, de verhuurder, de huurprijs, de waarborgsom (deposit), servicekosten, een koopwoning, een makelaar (estate agent), bieden op een huis (bid on a house), overbieden (to outbid).",
          "Орон сууц ховор (schaarste) бөгөөд үнэтэй. Та sociale huursector (woningcorporatie-ээр дамжуулан, урт дараалалтай) эсвэл vrije sector-оос huren (түрээслэх), эсвэл hypotheek (ипотек)-ээр kopen (худалдан авах) боломжтой. Үгс: de huurder (түрээслэгч), de verhuurder (түрээслүүлэгч), de huurprijs (түрээсийн үнэ), de waarborgsom (барьцаа мөнгө), servicekosten (үйлчилгээний зардал), een koopwoning (худалдах орон сууц), een makelaar (зуучлагч), bieden op een huis (байшинд үнэ санал болгох), overbieden (илүү өндөр санал тавих).",
        ),
      ),
      text(
        bi("Problems and complaints", "Асуудал ба гомдол"),
        bi(
          "Typical problems: lekkage (leak), schimmel (mould), geluidsoverlast (noise), achterstallig onderhoud. Formal complaint: Ik wil u erop attent maken dat… (I want to point out that…), Wilt u dit zo spoedig mogelijk laten repareren? Rights: huurverhoging must follow the rules; the huurcommissie can decide in disputes.",
          "Түгээмэл асуудал: lekkage (гоожих), schimmel (мөөгөнцөр), geluidsoverlast (дуу чимээний төвөг), achterstallig onderhoud (хойшилсон засвар). Албан ёсны гомдол: Ik wil u erop attent maken dat… (Таны анхаарлыг … -д хандуулъя), Wilt u dit zo spoedig mogelijk laten repareren? (Үүнийг аль болох түргэн засуулна уу?) Эрх: huurverhoging (түрээс нэмэх) дүрмийн дагуу байх ёстой; маргаанд huurcommissie шийднэ.",
        ),
      ),
    ],
    vocabulary: [
      w("de huurder", "дэ хюурдэр", "the tenant", "түрээслэгч"),
      w("de verhuurder", "дэ фэрхюурдэр", "the landlord", "түрээслүүлэгч"),
      w("de waarborgsom", "дэ ваарборхсом", "the deposit", "барьцаа мөнгө"),
      w("de hypotheek", "дэ хипотээк", "the mortgage", "ипотек"),
      w("de makelaar", "дэ маакэлаар", "the estate agent", "үл хөдлөхийн зуучлагч"),
      w("de lekkage", "дэ лэкаажэ", "the leak", "гоожилт"),
      w("de schimmel", "дэ схимэл", "the mould", "мөөгөнцөр"),
      w("de overlast", "дэ оовэрласт", "the nuisance", "төвөг, саад"),
    ],
    examples: [
      ex("De huurprijs is dit jaar met vier procent verhoogd.", "дэ хюурпрэйс ис дит йаар мэт фиир просэнт фэрхоохт", "Түрээсийн үнэ энэ жил дөрвөн хувиар нэмэгдсэн."),
      ex("Er is lekkage in de badkamer.", "эр ис лэкаажэ ин дэ батькаамэр", "Угаалгын өрөөнд гоожилт байна."),
      ex("We hebben bij de makelaar een bod uitgebracht.", "вэ хэбэн бэй дэ маакэлаар эн бот ойтхэбракт", "Бид зуучлагчаар дамжуулан үнэ санал болгосон."),
      ex("Ik wil u erop attent maken dat de verwarming kapot is.", "ик вил ю эроп атэнт маакэн дат дэ фэрварминг ис капот ис", "Халаалт эвдэрсэн гэдгийг танд мэдэгдэе."),
    ],
    quiz: quiz([
      q("q1", bi("“De verhuurder” is the…", "“De verhuurder” нь…"), [bi("tenant", "түрээслэгч"), bi("landlord", "түрээслүүлэгч"), bi("neighbour", "хөрш")], 1),
      q("q2", bi("“De waarborgsom” is…", "“De waarborgsom” нь…"), [bi("a deposit", "барьцаа мөнгө"), bi("a fine", "торгууль"), bi("a tax", "татвар")], 0),
      q("q3", bi("A mortgage in Dutch:", "Ипотек голландаар:"), [o("de hypotheek"), o("de huur"), o("de borg")], 0),
      q("q4", bi("“Overbieden” means…", "“Overbieden” гэдэг нь…"), [bi("to rent out", "түрээслүүлэх"), bi("to bid higher than others", "бусдаас өндөр үнэ санал болгох"), bi("to move house", "нүүх")], 1),
    ]),
  },
);

const nadatVoordat = lesson(
  "b2-nadat-voordat",
  bi("Nadat and voordat: before and after", "Nadat ба voordat: өмнө ба дараа"),
  bi("Time conjunctions and the correct tenses in the subordinate clause.", "Цагийн холбоос үг ба дагавар өгүүлбэрийн зөв цаг."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Nadat (after)", "Nadat (…-ний дараа)"),
        bi(
          "Nadat introduces an action that happened first, so its tense is one step earlier than the main clause. Main clause in the present → nadat-clause in the perfectum: Nadat ik heb gegeten, ga ik wandelen. Main clause in the imperfectum → nadat-clause in the plusquamperfectum: Nadat ik had gegeten, ging ik wandelen. The verb goes to the end, hebben/zijn before the participle varies: …nadat ik had gegeten OR …nadat ik gegeten had.",
          "Nadat нь эхэлж болсон үйлийг заана, тиймээс цаг нь гол өгүүлбэрээс нэг шат өмнөх. Гол өгүүлбэр одоо цаг → nadat өгүүлбэр perfectum: Nadat ik heb gegeten, ga ik wandelen. (Хоол идсэний дараа алхана.) Гол өгүүлбэр imperfectum → nadat өгүүлбэр plusquamperfectum: Nadat ik had gegeten, ging ik wandelen. Үйл үг төгсгөлд орно: …nadat ik had gegeten эсвэл …nadat ik gegeten had.",
        ),
      ),
      text(
        bi("Voordat (before)", "Voordat (…-ээс өмнө)"),
        bi(
          "Voordat introduces the later action in the subordinate clause: Voordat ik verhuisde, verkocht ik mijn auto. Both clauses are usually in the same tense (imperfectum, or present). With a noun use voor: Voor de verhuizing pakten we alles in. In speech “voor” is sometimes used without “dat”: Voor ik vertrek, bel ik je.",
          "Voordat нь дараа болсон үйлийг дагавар өгүүлбэрт оруулна: Voordat ik verhuisde, verkocht ik mijn auto. (Нүүхээсээ өмнө машинаа зарсан.) Хоёр өгүүлбэр ихэвчлэн ижил цагтай (imperfectum эсвэл одоо цаг). Нэр үгтэй бол voor: Voor de verhuizing pakten we alles in. Ярианд заримдаа “dat”-гүй voor хэрэглэнэ: Voor ik vertrek, bel ik je.",
        ),
      ),
    ],
    vocabulary: [
      w("nadat", "наадат", "after (conjunction)", "…-ний дараа"),
      w("voordat", "воордат", "before (conjunction)", "…-ээс өмнө"),
      w("verhuizing", "фэрхойзин", "the move", "нүүлт"),
      w("inpakken", "инпакэн", "to pack", "багцлах"),
      w("uitpakken", "ойтпакэн", "to unpack", "задлах"),
      w("de sleutel", "дэ слютэл", "the key", "түлхүүр"),
      w("ondertekenen", "ондэртээкэнэн", "to sign", "гарын үсэг зурах"),
      w("de verbouwing", "дэ фэрбаувин", "the renovation", "засвар, шинэчлэл"),
    ],
    examples: [
      ex("Nadat we het contract hadden ondertekend, kregen we de sleutel.", "наадат вэ хэт контракт хаддэн ондэртээкэнт крээхэн вэ дэ слютэл", "Гэрээнд гарын үсэг зурсны дараа бид түлхүүрээ авсан."),
      ex("Nadat ik heb gegeten, ga ik afwassen.", "наадат ик хэп хэхээтэн хаа ик афвасэн", "Хоол идсэний дараа аяга таваг угаана."),
      ex("Voordat we verhuisden, pakten we alles in.", "воордат вэ фэрхойзден пактэн вэ алэс ин", "Нүүхээсээ өмнө бид бүх зүйлээ багласан."),
      ex("Voordat u het huis koopt, moet u een bouwkundige keuring laten doen.", "воордат ю хэт хойс коопт мут ю эн баукюндэхэ коорин лаатэн дун", "Байшин худалдаж авахаасаа өмнө барилгын үзлэг хийлгэх хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Nadat ik ___ gewerkt, ging ik naar huis.", "Nadat ik ___ gewerkt, ging ik naar huis."), [o("heb"), o("had"), o("zal")], 1),
      q("q2", bi("“Voordat” introduces the…", "“Voordat” нь … оруулна"), [bi("later action", "дараа болсон үйл"), bi("earlier action", "өмнө болсон үйл"), bi("a question", "асуулт")], 0),
      q("q3", bi("Verb position in a nadat-clause:", "Nadat өгүүлбэрт үйл үгийн байр:"), [bi("at the end", "төгсгөлд"), bi("second", "хоёрдугаарт"), bi("first", "эхэнд")], 0),
      q("q4", bi("Nadat ik heb gegeten, ___ ik koffie.", "Nadat ik heb gegeten, ___ ik koffie."), [o("dronk"), o("drink"), o("had gedronken")], 1),
    ]),
  },
);

const terwijlTenzij = lesson(
  "b2-terwijl-tenzij-mits",
  bi("Terwijl, tenzij, mits: simultaneity and conditions", "Terwijl, tenzij, mits: зэрэг болох ба нөхцөл"),
  bi("Advanced conjunctions that link ideas exactly.", "Санааг нарийн холбодог дэвшилтэт холбоос үгс."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Terwijl: while, whereas", "Terwijl: …х үед, харин"),
        bi(
          "Terwijl has two meanings: time (at the same time) and contrast (whereas). Time: Ik kook terwijl hij de tafel dekt. Contrast: Hij woont in de stad, terwijl zijn broer op het platteland woont. The verb is at the end in both. Use it with durative verbs; for a single moment use toen or als.",
          "Terwijl-ийн хоёр утга: цаг (зэрэг) ба эсрэг (харин). Цаг: Ik kook terwijl hij de tafel dekt. (Тэр ширээ засч байх хооронд би хоол хийнэ.) Эсрэг: Hij woont in de stad, terwijl zijn broer op het platteland woont. (Тэр хотод амьдардаг, харин ах нь хөдөө амьдардаг.) Хоёуланд үйл үг төгсгөлд. Үргэлжлэх үйл үгтэй хэрэглэ; нэг мөчид toen эсвэл als.",
        ),
      ),
      text(
        bi("Tenzij and mits: conditions", "Tenzij ба mits: нөхцөл"),
        bi(
          "Tenzij (unless) names an exception: Ik kom morgen, tenzij het regent. Mits (provided that) names a condition: U mag de woning verhuren, mits de eigenaar toestemming geeft. Both introduce a subordinate clause. Also: indien (formal “if”), op voorwaarde dat (on condition that), zolang (as long as). Zolang u de huur betaalt, mag u blijven.",
          "Tenzij (…-аас бусад тохиолдолд) нь үл хамаарах зүйлийг нэрлэнэ: Ik kom morgen, tenzij het regent. (Бороо орохоос бусад тохиолдолд маргааш ирнэ.) Mits (…гэсэн нөхцөлтэй) нь нөхцөл заана: U mag de woning verhuren, mits de eigenaar toestemming geeft. (Эзэн зөвшөөрвөл байшинг түрээслүүлж болно.) Хоёулаа дагавар өгүүлбэр эхлүүлнэ. Мөн: indien (албан “хэрэв”), op voorwaarde dat (нөхцөлтэйгээр), zolang (хэрэв хир зэрэг). Zolang u de huur betaalt, mag u blijven.",
        ),
      ),
    ],
    vocabulary: [
      w("terwijl", "тэрвэйл", "while, whereas", "…х хооронд; харин"),
      w("tenzij", "тэнзэй", "unless", "…-аас бусад тохиолдолд"),
      w("mits", "мидс", "provided that", "…нөхцөлтэй"),
      w("zolang", "золанг", "as long as", "…л бол"),
      w("indien", "индиэн", "if (formal)", "хэрэв (албан)"),
      w("de toestemming", "дэ тустэмин", "the permission", "зөвшөөрөл"),
      w("de voorwaarde", "дэ воорваардэ", "the condition", "нөхцөл"),
      w("verhuren", "фэрхюрэн", "to rent out", "түрээслүүлэх"),
    ],
    examples: [
      ex("Ik kook terwijl hij de tafel dekt.", "ик коок тэрвэйл хэй дэ таафэл дэкт", "Тэр ширээ засч байх хооронд би хоол хийнэ."),
      ex("Hij woont in de stad, terwijl zijn broer op het platteland woont.", "хэй воонт ин дэ стад тэрвэйл зэйн брур оп хэт платэлант воонт", "Тэр хотод амьдардаг, харин ах нь хөдөө амьдардаг."),
      ex("Ik kom morgen, tenzij het regent.", "ик ком моорхэн тэнзэй хэт рээхэнт", "Бороо орохоос бусад тохиолдолд маргааш ирнэ."),
      ex("U mag de woning onderverhuren, mits de eigenaar toestemming geeft.", "ю мах дэ воонин ондэрфэрхюрэн мидс дэ эйхэнаар тустэмин хээфт", "Эзэн зөвшөөрвөл байшинг дэд түрээслүүлж болно."),
    ],
    quiz: quiz([
      q("q1", bi("“Tenzij” means…", "“Tenzij” гэдэг нь…"), [bi("because", "учир нь"), bi("unless", "…-аас бусад тохиолдолд"), bi("although", "хэдий ч")], 1),
      q("q2", bi("Ik blijf thuis, ___ het mooi weer is.", "Ik blijf thuis, ___ het mooi weer is."), [o("tenzij"), o("zodat"), o("hoewel")], 0),
      q("q3", bi("“Mits” expresses…", "“Mits” нь юуг илэрхийлэх вэ?"), [bi("a condition", "нөхцөл"), bi("a reason", "шалтгаан"), bi("a purpose", "зорилго")], 0),
      q("q4", bi("Terwijl as contrast:", "Terwijl эсрэг утгаар:"), [o("Ik werk terwijl hij slaapt."), o("Zij is klein, terwijl haar zus groot is."), o("Terwijl de telefoon ging, ik sliep.")], 1),
    ]),
  },
);

const zodraOfschoon = lesson(
  "b2-zodra-ofschoon",
  bi("Zodra, ofschoon, doordat: more precise links", "Zodra, ofschoon, doordat: илүү нарийн холбоос"),
  bi("Immediate sequence, formal concession and cause.", "Шууд дараалал, албан эсрэг утга, шалтгаан."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Zodra and zolang", "Zodra ба zolang"),
        bi(
          "Zodra (as soon as) shows a quick sequence: Zodra ik de sleutel heb, bel ik je. Past: Zodra hij thuiskwam, begon het te regenen. Also: sinds (since), totdat (until), telkens als (every time), wanneer (when, formal). Zolang is “as long as” (duration): Zolang het regent, blijven we binnen.",
          "Zodra (…-аас даруй) нь шуурхай дарааллыг заана: Zodra ik de sleutel heb, bel ik je. (Түлхүүрээ авмагц залгана.) Өнгөрсөн: Zodra hij thuiskwam, begon het te regenen. Мөн: sinds (…-аас хойш), totdat (…хүртэл), telkens als (…бүрдээ), wanneer (…үед, албан). Zolang нь “…л бол” (үргэлжлэх хугацаа): Zolang het regent, blijven we binnen.",
        ),
      ),
      text(
        bi("Ofschoon, hoewel, doordat, aangezien", "Ofschoon, hoewel, doordat, aangezien"),
        bi(
          "Ofschoon and hoewel both mean “although”; ofschoon is more formal/written: Ofschoon de huur hoog is, willen veel mensen in de stad wonen. Doordat gives a factual cause: Doordat de weg was afgesloten, kwam hij te laat. Aangezien (since, given that) gives an obvious reason: Aangezien u niet bent verschenen, vervalt de afspraak. Reminder: omdat answers “why”, doordat names an objective cause, aangezien assumes the reader knows.",
          "Ofschoon ба hoewel хоёулаа “хэдий ч” гэсэн утгатай; ofschoon нь илүү албан, бичгийн: Ofschoon de huur hoog is, willen veel mensen in de stad wonen. (Түрээс өндөр ч олон хүн хотод амьдрахыг хүсдэг.) Doordat нь бодит шалтгаан өгнө: Doordat de weg was afgesloten, kwam hij te laat. (Зам хаагдсан учраас тэр хоцорсон.) Aangezien (…-ийн хувьд, …тул) нь ойлгомжтой шалтгааныг заана: Aangezien u niet bent verschenen, vervalt de afspraak. Сануулга: omdat нь “яагаад”-д хариулна, doordat нь объектив шалтгааныг нэрлэнэ, aangezien нь уншигч мэдэж буйг урьдчилан тооцно.",
        ),
      ),
    ],
    vocabulary: [
      w("zodra", "зодра", "as soon as", "…-аас даруй"),
      w("ofschoon", "офсхоон", "although (formal)", "хэдий ч (албан)"),
      w("doordat", "доордат", "because (of the fact that)", "…-ын улмаас"),
      w("aangezien", "аанхэзиэн", "since, given that", "…тул"),
      w("totdat", "тотдат", "until", "…хүртэл"),
      w("sinds", "синс", "since", "…-аас хойш"),
      w("afsluiten", "афслойтэн", "to close off", "хаах"),
      w("vervallen", "фэрвалэн", "to lapse", "хүчингүй болох"),
    ],
    examples: [
      ex("Zodra ik de sleutel heb, bel ik je.", "зодра ик дэ слютэл хэп бэл ик йэ", "Түлхүүрээ авмагц чамруу залгана."),
      ex("Ofschoon de huur hoog is, willen veel mensen in de stad wonen.", "офсхоон дэ хюур хоох ис вилэн фээл мэнсэн ин дэ стад воонэн", "Түрээс өндөр ч олон хүн хотод амьдрахыг хүсдэг."),
      ex("Doordat de weg was afgesloten, kwam hij te laat.", "доордат дэ вэх вас афхэслотэн квам хэй тэ лаат", "Зам хаагдсан учраас тэр хоцорсон."),
      ex("Ik blijf hier wonen totdat ik een nieuw huis vind.", "ик блэйф хийр воонэн тотдат ик эн ниу хойс финт", "Шинэ байшин олтлоо би энд амьдарна."),
    ],
    quiz: quiz([
      q("q1", bi("“Zodra” means…", "“Zodra” гэдэг нь…"), [bi("as soon as", "…-аас даруй"), bi("unless", "…-аас бусад"), bi("although", "хэдий ч")], 0),
      q("q2", bi("Most formal “although”:", "Хамгийн албан “хэдий ч”:"), [o("maar"), o("hoewel"), o("ofschoon")], 2),
      q("q3", bi("“Doordat” gives a…", "“Doordat” нь…"), [bi("factual cause", "бодит шалтгаан"), bi("purpose", "зорилго"), bi("condition", "нөхцөл")], 0),
      q("q4", bi("“___ het regent, blijven we binnen.”", "“___ het regent, blijven we binnen.”"), [o("Zolang"), o("Zodat"), o("Tenzij")], 0),
    ]),
  },
);

const buren = lesson(
  "b2-dialoog-buren",
  bi("Dialogue: talking to the neighbours", "Харилцан яриа: хөршүүдтэйгээ"),
  bi("A polite complaint and a compromise, with advanced conjunctions.", "Эелдэг гомдол ба буулт; дэвшилтэт холбоос үгс."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue: Geluidsoverlast", "Яриа: Дуу чимээний төвөг"),
        bi(
          "Tuya: Goedenavond, ik wil u erop attent maken dat de muziek vorige week tot na middernacht doorging.\nDhr. Smit: O, dat spijt me. Ik wist niet dat u er last van had. Zodra ik laat thuiskom, zet ik de koptelefoon op.\nTuya: Dat zou fijn zijn, mits het niet te veel moeite is. Ik begrijp het, ofschoon ik soms vroeg moet opstaan.\nDhr. Smit: Terwijl mijn zoon oefent, kan ik het volume niet controleren. Maar nadat hij is gestopt, is het stil.\nTuya: Prima. Voordat we verder praten: wilt u een kop koffie? Tenzij u haast heeft…",
          "Туяа: Оройн мэнд, өнгөрсөн долоо хоногт хөгжим шөнө дундаас хойш үргэлжилсэнийг танд сануулахыг хүсч байна.\nКоо Смит: Өө, уучлаарай. Танд төвөг учруулж байгааг мэдээгүй байлаа. Орой орж ирмэгц чихэвч зүүнэ.\nТуяа: Хэрэв танд хэтэрхий төвөгтэй биш бол тэгвэл сайн байна. Ойлгож байна, хэдий ч заримдаа эрт босох шаардлагатай болдог.\nКоо Смит: Хүү маань дасгал хийж байх үед би дууг хянаж чадахгүй. Гэхдээ тэр дууссаны дараа чимээгүй болно.\nТуяа: Сайн байна. Цааш ярилцахаасаа өмнө: нэг аяга кофе уух уу? Яарахгүй бол…",
        ),
      ),
      text(
        bi("Politeness strategies", "Эелдэг байх арга"),
        bi(
          "Notice how a complaint is softened: ik wil u erop attent maken, dat zou fijn zijn, ik begrijp het. Dutch directness is balanced by mits, tenzij, ofschoon and by offering something (koffie). Practise: write your own complaint to a neighbour in four sentences using zodra, mits, terwijl and nadat.",
          "Гомдлыг хэрхэн зөөлрүүлж буйг анхаар: ik wil u erop attent maken, dat zou fijn zijn, ik begrijp het. Голландчуудын шулуун байдлыг mits, tenzij, ofschoon болон ямар нэг зүйл санал болгох (кофе) тэнцвэржүүлдэг. Дасгал: zodra, mits, terwijl, nadat үгсийг ашиглан хөршдөө гомдлын захидлыг дөрвөн өгүүлбэрээр бич.",
        ),
      ),
    ],
    vocabulary: [
      w("de buren", "дэ бюрэн", "the neighbours", "хөршүүд"),
      w("de muziek", "дэ мюзик", "the music", "хөгжим"),
      w("middernacht", "мидэрнахт", "midnight", "шөнө дунд"),
      w("de koptelefoon", "дэ коптэлэфоон", "the headphones", "чихэвч"),
      w("controleren", "контролээрэн", "to control, check", "хянах"),
      w("het volume", "хэт волюмэ", "the volume", "дууны хэмжээ"),
      w("stil", "стил", "quiet", "чимээгүй"),
      w("de haast", "дэ хаст", "the hurry", "яарал"),
    ],
    examples: [
      ex("De muziek ging vorige week tot na middernacht door.", "дэ мюзик хинх форэхэ вээк тот наа мидэрнахт доор", "Өнгөрсөн долоо хоногт хөгжим шөнө дундаас хойш үргэлжилсэн."),
      ex("Zodra ik laat thuiskom, zet ik de koptelefoon op.", "зодра ик лаат хойскоом зэт ик дэ коптэлэфоон оп", "Орой орж ирмэгц чихэвч зүүнэ."),
      ex("Ik begrijp het, ofschoon ik soms vroeg moet opstaan.", "ик бэхрэйп хэт офсхоон ик собс фрүх мут опстаан", "Ойлгож байна, хэдий ч заримдаа эрт босох хэрэгтэй."),
      ex("Wilt u een kop koffie, tenzij u haast heeft?", "вилт ю эн коп кофи тэнзэй ю хаст хээфт", "Яарахгүй бол кофе уух уу?"),
    ],
    quiz: quiz([
      q("q1", bi("“Mits het niet te veel moeite is” is…", "“Mits het niet te veel moeite is” нь…"), [bi("a condition", "нөхцөл"), bi("a question", "асуулт"), bi("a refusal", "татгалзал")], 0),
      q("q2", bi("Who complains in the dialogue?", "Яриан дахь гомдол гаргагч хэн бэ?"), [bi("Tuya", "Туяа"), bi("Mr Smit", "Ноён Смит"), bi("His son", "Түүний хүү")], 0),
      q("q3", bi("“Koptelefoon” is…", "“Koptelefoon” нь…"), [bi("headphones", "чихэвч"), bi("a phone", "утас"), bi("a speaker", "чанга яригч")], 0),
      q("q4", bi("“Nadat hij is gestopt, is het stil.” – tense in nadat-clause:", "“Nadat hij is gestopt, is het stil.” – nadat өгүүлбэрийн цаг:"), [bi("perfectum", "perfectum"), bi("imperfectum", "imperfectum"), bi("future", "ирээдүй")], 0),
    ]),
  },
);

const module4: Module = {
  slug: "wonen-en-stad",
  number: 4,
  title: bi("Housing and city life", "Орон сууц ба хотын амьдрал"),
  summary: bi("Rent, buy and live in the city; link ideas with advanced conjunctions.", "Түрээслэх, худалдах, хотод амьдрах; дэвшилтэт холбоос үгээр санаа холбох."),
  lessons: [wonen, nadatVoordat, terwijlTenzij, zodraOfschoon, buren],
};

/* ───────────── Module 5: Money and consumption ───────────── */

const geld = lesson(
  "b2-geld",
  bi("Money: banking, saving and spending", "Мөнгө: банк, хадгаламж, зарцуулалт"),
  bi("Talk about your budget, debts, payments and consumer rights.", "Төсөв, өр, төлбөр, хэрэглэгчийн эрхийн тухай ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Everyday finance", "Өдөр тутмын санхүү"),
        bi(
          "Words: de rekening (account / bill), betalen met pinpas (debit card), iDEAL (online payment), een overschrijving doen (to transfer), sparen, uitgeven, het budget, de inkomsten en uitgaven, een lening (loan), de schuld (debt), de rente (interest), de belasting (tax), de belastingdienst. Dutch people pay almost everything by card or phone; cash is rare.",
          "Үгс: de rekening (данс / тооцоо), betalen met pinpas (дебит картаар төлөх), iDEAL (онлайн төлбөр), een overschrijving doen (шилжүүлэг хийх), sparen (хуримтлуулах), uitgeven (зарцуулах), het budget (төсөв), de inkomsten en uitgaven (орлого ба зарлага), een lening (зээл), de schuld (өр), de rente (хүү), de belasting (татвар), de belastingdienst (татварын алба). Голландчууд бараг бүх зүйлийг карт эсвэл утсаар төлдөг; бэлэн мөнгө ховор.",
        ),
      ),
      text(
        bi("Consumer language", "Хэрэглэгчийн хэл"),
        bi(
          "Shopping phrases: in de aanbieding (on offer), korting (discount), de garantie, retourneren (to return), een klacht indienen, een abonnement opzeggen (cancel a subscription), de herroepingstermijn (cooling-off period, 14 days online). Compare prices: duurder/goedkoper dan, even duur als, het goedkoopst. A critical consumer is een bewuste consument.",
          "Худалдааны хэллэг: in de aanbieding (хямдралд), korting (хөнгөлөлт), de garantie (баталгаа), retourneren (буцаах), een klacht indienen (гомдол гаргах), een abonnement opzeggen (захиалга цуцлах), de herroepingstermijn (татгалзах хугацаа, онлайнд 14 хоног). Үнэ харьцуулах: duurder/goedkoper dan, even duur als, het goedkoopst. Шүүмжлэлтэй хэрэглэгч нь een bewuste consument (ухамсартай хэрэглэгч).",
        ),
      ),
    ],
    vocabulary: [
      w("de rekening", "дэ рээкэнин", "the account; the bill", "данс; тооцоо"),
      w("sparen", "спаарэн", "to save", "хуримтлуулах"),
      w("uitgeven", "ойтхээвэн", "to spend", "зарцуулах"),
      w("de lening", "дэ лээнин", "the loan", "зээл"),
      w("de schuld", "дэ схюлт", "the debt", "өр"),
      w("de rente", "дэ рэнтэ", "the interest", "хүү"),
      w("de korting", "дэ кортин", "the discount", "хөнгөлөлт"),
      w("retourneren", "рэтурнээрэн", "to return (goods)", "буцаах"),
    ],
    examples: [
      ex("Ik betaal bijna alles met mijn pinpas.", "ик бэтаал бэйнаа алэс мит мэйн пинпас", "Би бараг бүгдийг дебит картаараа төлдөг."),
      ex("Door de hoge rente is een lening duur.", "доор дэ хохэ рэнтэ ис эн лээнин дюур", "Хүү өндөр учраас зээл үнэтэй."),
      ex("Je kunt het pakket binnen veertien dagen retourneren.", "йэ кюнт хэт пакэт бинэн фээртиэн даахэн рэтурнээрэн", "Та илгээмжийг арван дөрвөн хоногийн дотор буцааж болно."),
      ex("Ik wil mijn abonnement opzeggen.", "ик вил мэйн абонэмэнт опзэхэн", "Би захиалгаа цуцлахыг хүсч байна."),
    ],
    quiz: quiz([
      q("q1", bi("“De schuld” is…", "“De schuld” нь…"), [bi("a debt", "өр"), bi("a saving", "хадгаламж"), bi("a bill", "тооцоо")], 0),
      q("q2", bi("“Retourneren” means…", "“Retourneren” гэдэг нь…"), [bi("to pay", "төлөх"), bi("to return goods", "бараа буцаах"), bi("to order", "захиалах")], 1),
      q("q3", bi("Cooling-off period online in NL:", "Онлайнд татгалзах хугацаа:"), [bi("7 days", "7 хоног"), bi("14 days", "14 хоног"), bi("30 days", "30 хоног")], 1),
      q("q4", bi("“Goedkoper ___ de rest.”", "“Goedkoper ___ de rest.”"), [o("als"), o("dan"), o("van")], 1),
    ]),
  },
);

const voltooidDeelwoord = lesson(
  "b2-voltooid-deelwoord",
  bi("The past participle as an adjective", "Өнгөрсөн цагийн үйлт нэр тэмдэг нэр болох"),
  bi("een gesloten winkel, de gekochte jas: participles before nouns.", "een gesloten winkel, de gekochte jas: нэрийн өмнөх үйлт нэр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Use and endings", "Хэрэглээ ба залгавар"),
        bi(
          "Past participles can work as adjectives. They describe the result of an action and get the normal adjective ending: een gesloten winkel (a closed shop, from sluiten), het gebroken glas, de gestolen fiets, een gekookt ei, vers gebakken brood. Ending rules: add -e before de-words and het-words with de/dit/mijn, no -e after een + het-word: een gebroken raam but het gebroken raam.",
          "Өнгөрсөн цагийн үйлт нэр тэмдэг нэр болж болно. Тэдгээр нь үйлийн үр дүнг дүрслэн, энгийн тэмдэг нэрийн залгавар авна: een gesloten winkel (хаалттай дэлгүүр, sluiten-ээс), het gebroken glas (хагархай шилэн аяга), de gestolen fiets (хулгайлагдсан дугуй), een gekookt ei (чанасан өндөг), vers gebakken brood (шинэхэн жигнэсэн талх). Залгаварын дүрэм: de-үгийн өмнө болон de/dit/mijn-тэй het-үгийн өмнө -e нэм, een + het-үгийн дараа -e байхгүй: een gebroken raam, харин het gebroken raam.",
        ),
      ),
      text(
        bi("Irregular and in consumption", "Тогтмол бус ба хэрэглээнд"),
        bi(
          "Look at the verb's participle: gekocht → de gekochte jas, geleverd → de geleverde producten, bezorgd → het bezorgde pakket, beschadigd → een beschadigd product, tweedehands gekocht. With a negative: niet-bezorgd. Typical in product descriptions: biologisch geteelde groenten, handgemaakte tas, gerecycled papier, ingevoerde goederen.",
          "Үйл үгийн үйлт нэрийг ажигла: gekocht → de gekochte jas (худалдаж авсан хүрэм), geleverd → de geleverde producten (хүргэсэн бүтээгдэхүүн), bezorgd → het bezorgde pakket (хүргэсэн илгээмж), beschadigd → een beschadigd product (гэмтсэн бүтээгдэхүүн), tweedehands gekocht. Үгүйсгэлд: niet-bezorgd. Бүтээгдэхүүний тайлбарт түгээмэл: biologisch geteelde groenten (органик ногоо), handgemaakte tas (гар хийцийн цүнх), gerecycled papier (дахин боловсруулсан цаас), ingevoerde goederen (импортын бараа).",
        ),
      ),
    ],
    vocabulary: [
      w("gesloten", "хэслотэн", "closed", "хаалттай"),
      w("gebroken", "хэброкэн", "broken", "хагарсан, эвдэрсэн"),
      w("gestolen", "хэстолэн", "stolen", "хулгайлагдсан"),
      w("beschadigd", "бэсхаадэхт", "damaged", "гэмтсэн"),
      w("bezorgd", "бэзорхт", "delivered; worried", "хүргэсэн; санаа зовсон"),
      w("tweedehands", "твээдэхандс", "second-hand", "хуучин, хоёр дахь гар"),
      w("handgemaakt", "хандхэмаакт", "handmade", "гар хийцийн"),
      w("gerecycled", "хэрисайклт", "recycled", "дахин боловсруулсан"),
    ],
    examples: [
      ex("De gestolen fiets is teruggevonden.", "дэ хэстолэн фитс ис тэрюххэвондэн", "Хулгайлагдсан дугуй олдсон."),
      ex("Ik heb een beschadigd product ontvangen.", "ик хэп эн бэсхаадэхт продюкт онтфанхэн", "Би гэмтсэн бүтээгдэхүүн хүлээн авсан."),
      ex("Deze tas is handgemaakt van gerecycled leer.", "дээзэ тас ис хандхэмаакт фан хэрисайклт лээр", "Энэ цүнх дахин боловсруулсан арьсаар гар хийцээр хийгдсэн."),
      ex("Het gekochte jasje past niet.", "хэт хэкохтэ яшэ паст нийт", "Худалдаж авсан хүрэм таарахгүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("“een ___ raam” (breken)", "“een ___ raam” (breken)"), [o("gebroken"), o("gebroke"), o("brekende")], 0),
      q("q2", bi("“de ___ jas” (kopen)", "“de ___ jas” (kopen)"), [o("gekocht"), o("gekochte"), o("kopende")], 1),
      q("q3", bi("“Tweedehands” means…", "“Tweedehands” гэдэг нь…"), [bi("brand new", "шинэ"), bi("second-hand", "хуучин"), bi("expensive", "үнэтэй")], 1),
      q("q4", bi("A past participle describes…", "Өнгөрсөн цагийн үйлт нэр юуг дүрсэлдэг вэ?"), [bi("the result of an action", "үйлийн үр дүнг"), bi("a future plan", "ирээдүйн төлөвлөгөөг"), bi("an ongoing action", "үргэлжилж буй үйлийг")], 0),
    ]),
  },
);

const tegenwoordigDeelwoord = lesson(
  "b2-tegenwoordig-deelwoord",
  bi("The present participle (-end)", "Одоо цагийн үйлт нэр (-end)"),
  bi("een groeiende markt, de dalende prijzen: actions in progress.", "een groeiende markt, de dalende prijzen: үргэлжилж буй үйл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form and meaning", "Бүтэц ба утга"),
        bi(
          "The present participle (tegenwoordig deelwoord) is the infinitive + d: lopen → lopend, groeien → groeiend, zijn → zijnde. It describes an action that is going on, like English “-ing” used as an adjective: een groeiende economie (a growing economy), de stijgende prijzen (rising prices), een lachend kind, het lopende jaar (the current year). It gets the normal adjective ending: -e when needed: de dalende prijzen, but een groeiend bedrijf.",
          "Одоо цагийн үйлт нэр (tegenwoordig deelwoord) нь үндсэн хэлбэр + d: lopen → lopend, groeien → groeiend, zijn → zijnde. Энэ нь үргэлжилж буй үйлийг дүрсэлнэ, Англи “-ing” тэмдэг нэртэй төстэй: een groeiende economie (өсөн нэмэгдэж буй эдийн засаг), de stijgende prijzen (өсөж буй үнэ), een lachend kind (инээж буй хүүхэд), het lopende jaar (энэ жил). Энгийн тэмдэг нэрийн залгавар авна: de dalende prijzen, харин een groeiend bedrijf.",
        ),
      ),
      text(
        bi("Typical contexts and cautions", "Хэрэглээ ба сэрэмжлүүлэг"),
        bi(
          "Common in news and written Dutch: de verwachte, toenemende vraag, een dalend aantal klanten, de betalende klant, de lopende rekening (current account), de doorslaggevende factor. Note: Dutch does not use the present participle for progressive verbs; say Ik ben aan het lezen or Ik lees, not “ik ben lezend”. Also: bij voorbaat (in advance), onder dankzegging.",
          "Мэдээ, бичгийн хэлэнд түгээмэл: toenemende vraag (нэмэгдэж буй эрэлт), een dalend aantal klanten (буурч буй үйлчлүүлэгчийн тоо), de betalende klant (төлж буй үйлчлүүлэгч), de lopende rekening (харилцах данс), de doorslaggevende factor (шийдвэрлэх хүчин зүйл). Анхаар: Голланд хэлэнд “…ж байна” гэх прогрессив хэлбэрт үйлт нэр хэрэглэхгүй; Ik ben aan het lezen эсвэл Ik lees гэж хэл, “ik ben lezend” гэж болохгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("groeiend", "хруйэнт", "growing", "өсөн нэмэгдэж буй"),
      w("stijgend", "стэйхэнт", "rising", "өсөж буй"),
      w("dalend", "даалэнт", "falling", "буурч буй"),
      w("toenemend", "туннээмэнт", "increasing", "нэмэгдэж буй"),
      w("de vraag", "дэ враах", "the demand; the question", "эрэлт; асуулт"),
      w("het aanbod", "хэт аанбот", "the supply", "нийлүүлэлт"),
      w("lopend", "лоопэнт", "current, running", "одоогийн, явагдаж буй"),
      w("de inflatie", "дэ инфлаатси", "inflation", "инфляци"),
    ],
    examples: [
      ex("De stijgende prijzen maken boodschappen duurder.", "дэ стэйхэндэ прэйзэн маакэн боодсхапэн дюрдэр", "Өсөж буй үнэ хүнсний бараанд үнэтэй болгож байна."),
      ex("Er is een toenemende vraag naar tweedehands kleding.", "эр ис эн туннээмэндэ враах наар твээдэхандс клээдин", "Хуучин хувцасны эрэлт нэмэгдэж байна."),
      ex("Een groeiend aantal mensen koopt online.", "эн хруйэнт аантал мэнсэн коопт онлайн", "Онлайнаар худалдан авагчийн тоо өсч байна."),
      ex("Op mijn lopende rekening staat nog weinig geld.", "оп мэйн лоопэндэ рээкэнин стаат нох вэйнэх хэлт", "Харилцах данс дээр мөнгө бага байна."),
    ],
    quiz: quiz([
      q("q1", bi("Present participle of “dalen”:", "“dalen”-ий одоо цагийн үйлт нэр:"), [o("gedaald"), o("dalend"), o("dalende")], 1),
      q("q2", bi("“De ___ prijzen” (stijgen)", "“De ___ prijzen” (stijgen)"), [o("stijgende"), o("gestegen"), o("stijgt")], 0),
      q("q3", bi("Progressive in Dutch:", "Голландаар “…ж байна”:"), [o("Ik ben lezend."), o("Ik ben aan het lezen."), o("Ik lezend ben.")], 1),
      q("q4", bi("“De lopende rekening” is the…", "“De lopende rekening” нь…"), [bi("current account", "харилцах данс"), bi("savings account", "хадгаламжийн данс"), bi("invoice", "нэхэмжлэх")], 0),
    ]),
  },
);

const nominalisatie = lesson(
  "b2-nominalisatie",
  bi("Nominalisation: verbs and adjectives as nouns", "Нэрлэсэн хэлбэр: үйл үг, тэмдэг нэр нэр болох"),
  bi("het kopen, de koper, het goede: make your writing more compact.", "het kopen, de koper, het goede: бичвэрээ илүү товч болгох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Verbs as nouns", "Үйл үг нэр болох"),
        bi(
          "Use het + infinitive for the activity itself: het kopen van een huis, het roken, het winkelen, het sparen. Many verbs have a noun with -ing: de betaling (betalen), de levering (leveren), de bestelling (bestellen), de verhuizing, de uitgave. Person nouns: de koper (buyer), de verkoper, de consument, de bezoeker. Het kopen van een huis is duur → De aankoop van een huis is duur.\n\nNominal style is typical in formal and academic texts: In plaats van “Omdat de prijzen stijgen”: Door de stijging van de prijzen…",
          "Үйл ажиллагааны тухай het + үндсэн хэлбэр хэрэглэ: het kopen van een huis (байшин худалдаж авах), het roken (тамхи татах), het winkelen, het sparen. Олон үйл үг -ing-ээр нэр үүсгэдэг: de betaling (төлбөр), de levering (хүргэлт), de bestelling (захиалга), de verhuizing (нүүлт), de uitgave (зарлага). Хүний нэр: de koper (худалдан авагч), de verkoper (худалдагч), de consument (хэрэглэгч), de bezoeker (зочин). Het kopen van een huis is duur → De aankoop van een huis is duur.\n\nНэрлэсэн хэв маяг албан, эрдэм шинжилгээний бичвэрт түгээмэл: “Omdat de prijzen stijgen”-ийн оронд: Door de stijging van de prijzen…",
        ),
      ),
      text(
        bi("Adjectives as nouns", "Тэмдэг нэр нэр болох"),
        bi(
          "Adjectives become nouns with het or de: het goede (the good), het nieuwe, het belangrijkste (the most important thing), de rijken (the rich), de armen, de jongeren, de ouderen. Plural groups take -en: de werklozen, de gepensioneerden. Het belangrijkste is dat je een budget maakt. Hij verloor alles wat hij had gespaard (compare: het gespaarde geld). Mind the ending: het gespaarde.",
          "Тэмдэг нэр het эсвэл de-тэй нэр болно: het goede (сайн зүйл), het nieuwe (шинэ зүйл), het belangrijkste (хамгийн чухал зүйл), de rijken (баячууд), de armen (ядуучууд), de jongeren (залуус), de ouderen (хөгшид). Бүлгийн олон тоо -en авна: de werklozen (ажилгүйчүүд), de gepensioneerden (тэтгэвэрчид). Het belangrijkste is dat je een budget maakt. (Хамгийн чухал нь төсөв гаргах.) Хуучин: het gespaarde geld. Залгавараа анхаар: het gespaarde.",
        ),
      ),
    ],
    vocabulary: [
      w("de aankoop", "дэ аанкоп", "the purchase", "худалдан авалт"),
      w("de bestelling", "дэ бэстэлин", "the order", "захиалга"),
      w("de levering", "дэ лээверин", "the delivery", "хүргэлт"),
      w("de koper", "дэ коопэр", "the buyer", "худалдан авагч"),
      w("de verkoper", "дэ фэркоопэр", "the seller", "худалдагч"),
      w("de consument", "дэ консюмэнт", "the consumer", "хэрэглэгч"),
      w("de werkloze", "дэ вэрклоозэ", "the unemployed person", "ажилгүй хүн"),
      w("het belangrijkste", "хэт бэланкрэйкстэ", "the most important thing", "хамгийн чухал зүйл"),
    ],
    examples: [
      ex("Het kopen van een huis is een grote stap.", "хэт коопэн фан эн хоотэ стап", "Байшин худалдаж авах нь том алхам."),
      ex("Door de stijging van de prijzen kopen mensen minder.", "доор дэ стэйхин фан дэ прэйзэн коопэн мэнсэн миндэр", "Үнэ өссөнөөс хүмүүс бага худалдан авч байна."),
      ex("Het belangrijkste is dat je een budget maakt.", "хэт бэланкрэйкстэ ис дат йэ эн бюдхэт маакт", "Хамгийн чухал нь төсөв гаргах."),
      ex("De levering duurt meestal twee dagen.", "дэ лээверин дюрт мээстал твээ даахэн", "Хүргэлт ихэвчлэн хоёр хоног үргэлжилнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Noun from “bestellen”:", "“bestellen”-ийн нэр:"), [o("de bestelling"), o("het bestelt"), o("de besteller")], 0),
      q("q2", bi("“Het belangrijkste” means…", "“Het belangrijkste” гэдэг нь…"), [bi("the most important thing", "хамгийн чухал зүйл"), bi("the importance", "ач холбогдол"), bi("important people", "чухал хүмүүс")], 0),
      q("q3", bi("Plural of “de werkloze” (group):", "“de werkloze”-ийн олон тоо:"), [o("de werklozen"), o("de werkloze's"), o("de werkloses")], 0),
      q("q4", bi("Nominal style:", "Нэрлэсэн хэв маяг:"), [o("Omdat de prijzen stijgen…"), o("Door de stijging van de prijzen…"), o("Als de prijzen stijgen…")], 1),
    ]),
  },
);

const lezenConsumptie = lesson(
  "b2-lezen-consumptie",
  bi("Reading: a critical consumer", "Унших: шүүмжлэлтэй хэрэглэгч"),
  bi("An article that uses participles, nominalisation and the passive together.", "Үйлт нэр, нэрлэсэн хэлбэр, үйлдэгдэх хэвийг хамтад нь хэрэглэсэн нийтлэл."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text: Bewust kopen", "Текст: Ухамсартай худалдан авалт"),
        bi(
          "Het kopen van nieuwe kleding is de laatste jaren sterk veranderd. Door de stijgende prijzen en een groeiend milieubewustzijn kiezen steeds meer Nederlanders voor tweedehands kleding. Een gebruikte jas wordt vaak voor de helft van de prijs verkocht. Online platforms maken het gemakkelijk om beschadigde of ongedragen spullen aan te bieden.\n\nTegelijk waarschuwen consumentenorganisaties dat het goedkoopste niet altijd het beste is. Wie online bestelt, heeft veertien dagen om het pakket te retourneren, mits het product niet is gebruikt. Het belangrijkste is dat consumenten leren vergelijken voordat ze een aankoop doen.",
          "Шинэ хувцас худалдан авах нь сүүлийн жилүүдэд эрс өөрчлөгдсөн. Үнэ өсөж, байгаль орчны ухамсар нэмэгдэж буйтай холбоотойгоор улам олон голландчууд хуучин хувцас сонгож байна. Ашигласан хүрэм ихэвчлэн хагас үнээр зарагддаг. Онлайн платформууд гэмтсэн эсвэл өмсөөгүй зүйлсийг санал болгоход хялбар болгосон.\n\nҮүний зэрэгцээ хэрэглэгчийн байгууллагууд хамгийн хямд нь үргэлж хамгийн сайн нь биш гэж анхааруулдаг. Онлайнаар захиалсан хүн илгээмжээ буцаах арван дөрвөн хоногтой, хэрэв бүтээгдэхүүнийг ашиглаагүй бол. Хамгийн чухал нь хэрэглэгчид худалдан авалт хийхээсээ өмнө харьцуулж сурах.",
        ),
      ),
      text(
        bi("Language notes", "Хэлний тэмдэглэл"),
        bi(
          "Nominalisation: het kopen, een aankoop. Present participles: stijgende, groeiend. Past participles as adjectives: gebruikte, beschadigde, ongedragen. Passive: wordt verkocht. Superlative as noun: het goedkoopste, het beste, het belangrijkste. Conjunctions from module 4: mits, voordat. Try rewriting the second paragraph in your own words.",
          "Нэрлэсэн хэлбэр: het kopen, een aankoop. Одоо цагийн үйлт нэр: stijgende, groeiend. Өнгөрсөн цагийн үйлт нэр тэмдэг нэрээр: gebruikte, beschadigde, ongedragen. Үйлдэгдэх хэв: wordt verkocht. Нэр болсон дээд зэрэг: het goedkoopste, het beste, het belangrijkste. 4-р модулийн холбоос: mits, voordat. Хоёр дахь догол мөрийг өөрийн үгээр дахин бичиж үз.",
        ),
      ),
    ],
    vocabulary: [
      w("het milieubewustzijn", "хэт милиубэвустзэйн", "environmental awareness", "байгаль орчны ухамсар"),
      w("gebruikt", "хэбрюйкт", "used", "ашигласан"),
      w("ongedragen", "онхэдраахэн", "unworn", "өмсөөгүй"),
      w("aanbieden", "аанбиидэн", "to offer", "санал болгох"),
      w("vergelijken", "фэрхэлэйкэн", "to compare", "харьцуулах"),
      w("de consumentenorganisatie", "дэ консюмэнтэнорханизаатси", "consumer organisation", "хэрэглэгчийн байгууллага"),
      w("tegelijk", "тэхэлэйк", "at the same time", "үүний зэрэгцээ"),
      w("steeds meer", "стээдс мээр", "more and more", "улам олон"),
    ],
    examples: [
      ex("Steeds meer mensen kiezen voor tweedehands kleding.", "стээдс мээр мэнсэн кизэн воор твээдэхандс клээдин", "Улам олон хүн хуучин хувцас сонгож байна."),
      ex("Een gebruikte jas wordt voor de helft van de prijs verkocht.", "эн хэбрюйктэ яс вордт воор дэ хэлфт фан дэ прэйс фэркохт", "Ашигласан хүрэм хагас үнээр зарагддаг."),
      ex("Wie online bestelt, heeft veertien dagen om te retourneren.", "ви онлайн бэстэлт хээфт фээртиэн даахэн ом тэ рэтурнээрэн", "Онлайнаар захиалсан хүн буцаахад арван дөрвөн хоногтой."),
      ex("Het belangrijkste is dat consumenten leren vergelijken.", "хэт бэланкрэйкстэ ис дат консюмэнтэн лээрэн фэрхэлэйкэн", "Хамгийн чухал нь хэрэглэгчид харьцуулж сурах."),
    ],
    quiz: quiz([
      q("q1", bi("Why do more people buy second-hand?", "Яагаад илүү олон хүн хуучин хувцас авдаг вэ?"), [bi("Rising prices and awareness", "Үнийн өсөлт, ухамсар"), bi("It is mandatory", "Заавал"), bi("Shops are closed", "Дэлгүүр хаалттай")], 0),
      q("q2", bi("How long can you return an online order?", "Онлайн захиалгыг хэр удаан буцаах вэ?"), [bi("7 days", "7 хоног"), bi("14 days", "14 хоног"), bi("30 days", "30 хоног")], 1),
      q("q3", bi("“Het goedkoopste” is…", "“Het goedkoopste” нь…"), [bi("a nominalised superlative", "нэр болсон дээд зэрэг"), bi("a past participle", "өнгөрсөн цагийн үйлт нэр"), bi("an infinitive", "үндсэн хэлбэр")], 0),
      q("q4", bi("“Ongedragen” is…", "“Ongedragen” нь…"), [bi("a past participle used as adjective", "тэмдэг нэр болсон өнгөрсөн цагийн үйлт нэр"), bi("a noun", "нэр үг"), bi("a verb in the future", "ирээдүй цагийн үйл үг")], 0),
    ]),
  },
);

const module5: Module = {
  slug: "geld-en-consumptie",
  number: 5,
  title: bi("Money and consumption", "Мөнгө ба хэрэглээ"),
  summary: bi("Handle money and shopping, and write compactly with participles and nominalisation.", "Мөнгө, худалдаа; үйлт нэр ба нэрлэсэн хэлбэрээр товч бичих."),
  lessons: [geld, voltooidDeelwoord, tegenwoordigDeelwoord, nominalisatie, lezenConsumptie],
};

export const dutchB2Part1: Module[] = [module1, module2, module3, module4, module5];
