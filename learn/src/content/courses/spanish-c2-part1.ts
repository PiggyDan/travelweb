import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Mastery C2, modules 1–2, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 1: The history of the language ───────────── */

const m1 = [
  L(
    "sc2-del-latin-al-romance",
    ["From Latin to Romance", "Латинаас роман хэл рүү"],
    ["How filium became hijo and noctem became noche.", "Filium хэрхэн hijo, noctem хэрхэн noche болсон бэ."],
    24,
    [
      T(
        "Spoken Latin changes",
        "Ярианы латин хэлний өөрчлөлт",
        "Spanish grew from the spoken (vulgar) Latin of the Iberian Peninsula. Regular sound changes explain many modern words:\n• Initial f- became h- (now silent): facere → hacer, filium → hijo, farinam → harina.\n• Stressed short e and o became diphthongs: terram → tierra, portam → puerta, novem → nueve. This is why verbs alternate: poder / puedo, querer / quiero.\n• -ct- became -ch-: noctem → noche, lactem → leche, octo → ocho.\n• Initial cl-, pl-, fl- often became ll-: clamare → llamar, pluviam → lluvia, flammam → llama.\n• Latin case endings disappeared; word order and prepositions took over.\n\nMany words entered later directly from written Latin (cultismos) and did not change: compare the inherited llamar with the learned word clamor, or hijo with filial.",
        "Испани хэл Иберийн хойгийн ярианы (бүдүүлэг) латин хэлнээс үүссэн. Авианы тогтмол өөрчлөлт орчин үеийн олон үгийг тайлбарладаг:\n• Үгийн эхний f- нь h- болсон (одоо дуудагддаггүй): facere → hacer, filium → hijo, farinam → harina.\n• Өргөлттэй богино e, o нь хос эгшиг болсон: terram → tierra, portam → puerta, novem → nueve. Тиймээс үйл үг ээлжилдэг: poder / puedo, querer / quiero.\n• -ct- нь -ch- болсон: noctem → noche, lactem → leche, octo → ocho.\n• Эхний cl-, pl-, fl- ихэвчлэн ll- болсон: clamare → llamar, pluviam → lluvia, flammam → llama.\n• Латин тийн ялгалын нөхцөл алга болж, үгийн дараалал, угтвар үүргийг нь авсан.\n\nОлон үг хожим бичгийн латинаас шууд орж ирсэн (cultismos) тул өөрчлөгдөөгүй: өвлөгдсөн llamar-ыг эрдэм үг clamor-той, эсвэл hijo-г filial-тай харьцуул.",
      ),
      N("Mongolian also changed over the centuries: compare the Classical Mongolian spelling in the vertical script with the modern Khalkha pronunciation.", "Монгол хэл ч зуун зуунд өөрчлөгдсөн: монгол бичгийн сонгодог бичлэгийг орчин үеийн халх дуудлагатай харьцуулаарай."),
    ],
    [
      ["el latín vulgar", "эль латин вульгар", "Vulgar (spoken) Latin", "ярианы латин"],
      ["la lengua romance", "ла лэнгуа романсэ", "Romance language", "роман хэл"],
      ["el diptongo", "эль диптонго", "diphthong", "хос эгшиг"],
      ["el cultismo", "эль культисмо", "learned word", "эрдэм үг"],
      ["la evolución", "ла эволусион", "evolution", "хувьсал"],
      ["heredado", "эрэдадо", "inherited", "өвлөгдсөн"],
    ],
    [
      ["La palabra hijo viene del latín filium.", "ла палабра ихо виэнэ дэль латин филиум", "Hijo гэдэг үг латин filium-ээс гаралтай."],
      ["Noche y ocho muestran el cambio de -ct- a -ch-.", "ночэ и очо муэстран эль камбио дэ сэ тэ а чэ", "Noche, ocho нь -ct- → -ch- өөрчлөлтийг харуулдаг."],
      ["Filial es un cultismo; hijo es una palabra heredada.", "филиаль эс ун культисмо; ихо эс уна палабра эрэдада", "Filial бол эрдэм үг; hijo бол өвлөгдсөн үг."],
    ],
    [
      ["Latin facere became…", "Латин facere нь… болсон", ["hacer", "fazer", "faire", "facer"], 0],
      ["Noctem → noche shows the change…", "Noctem → noche нь… өөрчлөлтийг харуулна", ["-ct- → -ch-", "f- → h-", "o → ue", "pl- → ll-"], 0],
      ["Why do we say puedo but poder?", "Яагаад poder боловч puedo гэдэг вэ?", ["stressed short o became ue", "it is a mistake", "it is from Arabic", "it is a cultismo"], 0],
      ["A cultismo is a word that…", "Cultismo бол… үг", ["came directly from written Latin with little change", "came from Arabic", "is slang", "was invented recently"], 0],
    ],
  ),
  L(
    "sc2-glosas-cid-y-alfonso",
    ["The first texts: Glosas, the Cid and Alfonso X", "Анхны бичвэрүүд: Glosas, Сид ба Альфонсо X"],
    ["From notes in a monastery to a royal prose language.", "Хийдийн тэмдэглэлээс хааны зохиолын хэл хүртэл."],
    23,
    [
      T(
        "Early milestones",
        "Эртний чухал үе",
        "• Las Glosas Emilianenses — notes written in the margins of a Latin manuscript at the monastery of San Millán de la Cogolla (La Rioja), around the 10th–11th century. They include short phrases in an early Romance and also in Basque, and are often celebrated as an early written trace of Spanish.\n• El Cantar de mio Cid — an epic poem about the knight Rodrigo Díaz de Vivar (died 1099), composed around 1200; the surviving copy is signed by Per Abbat (1207).\n• Alfonso X el Sabio (king 1252–1284) made Castilian, rather than Latin, the language of history, law and science. The scholars of the Escuela de Traductores de Toledo translated Arabic and Hebrew works, often into Castilian.\n\nThe name: castellano (from Castile) and español are both used; many Latin American constitutions say castellano, while international usage says español.",
        "• Las Glosas Emilianenses — Сан Мильян де ла Коголья (Ла-Риоха) хийдэд латин гар бичмэлийн захад бичсэн тэмдэглэл, ойролцоогоор X–XI зуун. Эртний роман хэл болон баск хэлээрх богино хэллэг агуулдаг бөгөөд испани хэлний эртний бичгийн ул мөр хэмээн алдаршсан.\n• El Cantar de mio Cid — баатар Родриго Диас де Вивар (1099 онд нас барсан)-ын тухай туульс, ойролцоогоор 1200 онд зохиогдсон; үлдсэн хуулбарт Пер Аббат (1207) гарын үсэг зурсан.\n• Альфонсо X Мэргэн (1252–1284 онд хаан) латин биш кастиль хэлийг түүх, хууль, шинжлэх ухааны хэл болгосон. Толедогийн орчуулагчдын сургуулийн эрдэмтэд араб, еврей бүтээлийг ихэвчлэн кастиль хэл рүү орчуулсан.\n\nНэр: castellano (Кастилиас), español хоёулаа хэрэглэгддэг; Латин Америкийн олон үндсэн хууль castellano гэдэг бол олон улсын хэрэглээнд español гэдэг.",
      ),
    ],
    [
      ["la glosa", "ла глоса", "gloss, marginal note", "захын тэмдэглэл"],
      ["el monasterio", "эль монастэрио", "monastery", "хийд"],
      ["el cantar de gesta", "эль кантар дэ хэста", "epic poem", "баатарлаг туульс"],
      ["el manuscrito", "эль манускрито", "manuscript", "гар бичмэл"],
      ["el castellano", "эль кастэльяно", "Castilian", "кастиль хэл"],
      ["la prosa", "ла проса", "prose", "зохиол (үргэлжилсэн үг)"],
    ],
    [
      ["Las Glosas se escribieron en los márgenes de un manuscrito latino.", "лас глосас сэ эскрибиэрон эн лос мархэнэс дэ ун манускрито латино", "Глосасыг латин гар бичмэлийн захад бичсэн."],
      ["El Cid es el héroe del primer gran poema épico castellano.", "эль сид эс эль эроэ дэль примэр гран поэма эпико кастэльяно", "Сид бол кастилийн анхны агуу туульсын баатар."],
      ["Alfonso X convirtió el castellano en lengua de cultura.", "альфонсо диэс конвиртио эль кастэльяно эн лэнгуа дэ культура", "Альфонсо X кастиль хэлийг соёлын хэл болгосон."],
    ],
    [
      ["The Glosas Emilianenses were written…", "Glosas Emilianenses-ийг… бичсэн", ["in the margins of a Latin manuscript", "on a stone", "in America", "in the 18th century"], 0],
      ["The Cantar de mio Cid is…", "Cantar de mio Cid бол…", ["an epic poem", "a dictionary", "a law code", "a novel"], 0],
      ["Alfonso X promoted Castilian as a language of…", "Альфонсо X кастиль хэлийг… хэл болгон дэмжсэн", ["history, law and science", "only poetry", "only the church", "trade with China"], 0],
      ["Many Latin American constitutions call the language…", "Латин Америкийн олон үндсэн хууль хэлийг… гэдэг", ["castellano", "latino", "romance", "ibérico"], 0],
    ],
  ),
  L(
    "sc2-prestamos",
    ["Borrowed words", "Зээлсэн үгс"],
    ["Arabic, Germanic, Náhuatl, Quechua and Taíno in Spanish.", "Испани хэл дэх араб, герман, нахуатль, кечуа, тайно үгс."],
    22,
    [
      T(
        "Layers of vocabulary",
        "Үгсийн сангийн давхарга",
        "• Germanic (Visigoths, 5th–8th centuries): guerra, guardia, ganar, blanco, rico, and names like Rodrigo and Fernando.\n• Arabic (711–1492): several thousand words including derivatives — aceite, almohada, azúcar, alcalde, aldea, hasta, ojalá, and many place names: Guadalquivir (from wadi al-kabir, “the great river”).\n• Taíno (Caribbean), the first American language the Spanish met: huracán, canoa, hamaca, maíz, barbacoa.\n• Náhuatl (Aztec Mexico): chocolate, tomate, aguacate, chicle, cacahuete/cacahuate.\n• Quechua (Andes): papa, cóndor, llama, puma, pampa.\n• French, Italian and English later: jardín, hotel; soneto, piano; fútbol, líder, e-mail.\n\nMany of these words then travelled from Spanish into other European languages — and into Mongolian through Russian: шоколад, томат.",
        "• Герман (вестготууд, V–VIII зуун): guerra (дайн), guardia, ganar, blanco, rico, мөн Rodrigo, Fernando гэх мэт нэр.\n• Араб (711–1492): үүсмэл үгийг оролцуулан хэдэн мянган үг — aceite, almohada, azúcar, alcalde, aldea, hasta, ojalá, мөн олон газрын нэр: Guadalquivir (wadi al-kabir, «их гол»-оос).\n• Тайно (Карибын тэнгис), испаничуудын анх таарсан Америкийн хэл: huracán (хар салхи), canoa, hamaca, maíz, barbacoa.\n• Нахуатль (ацтекийн Мексик): chocolate, tomate, aguacate, chicle, cacahuete/cacahuate.\n• Кечуа (Анд): papa, cóndor, llama, puma, pampa.\n• Хожим франц, итали, англи: jardín, hotel; soneto, piano; fútbol, líder, e-mail.\n\nЭдгээр үгийн олонх нь испаниас бусад Европын хэлэнд, мөн орос хэлээр дамжин монгол хэлэнд орсон: шоколад, томат.",
      ),
    ],
    [
      ["el préstamo", "эль прэстамо", "loanword", "зээлсэн үг"],
      ["el arabismo", "эль арабисмо", "word from Arabic", "араб гаралтай үг"],
      ["el americanismo", "эль американисмо", "word from the Americas", "Америк гаралтай үг"],
      ["el náhuatl", "эль науатль", "Nahuatl", "нахуатль хэл"],
      ["el quechua", "эль кэчуа", "Quechua", "кечуа хэл"],
      ["el huracán", "эль уракан", "hurricane", "хар салхи"],
    ],
    [
      ["Chocolate y tomate son palabras de origen náhuatl.", "чоколатэ и томатэ сон палабрас дэ орихэн науатль", "Chocolate, tomate нь нахуатль гаралтай үгс."],
      ["Guadalquivir significa “el río grande” en árabe.", "гуадалькивир сигнифика эль рио грандэ эн арабэ", "Гуадалкивир араб хэлээр «их гол» гэсэн утгатай."],
      ["Huracán fue una de las primeras palabras americanas en español.", "уракан фуэ уна дэ лас примэрас палабрас американас эн эспаньоль", "Huracán бол испани хэлэнд орсон анхны Америкийн үгсийн нэг."],
    ],
    [
      ["Chocolate comes from…", "Chocolate… -аас гаралтай", ["Náhuatl", "Arabic", "Quechua", "Latin"], 0],
      ["Papa (potato) and cóndor come from…", "Papa (төмс), cóndor… -аас гаралтай", ["Quechua", "Náhuatl", "Taíno", "Germanic"], 0],
      ["Guerra and guardia come from…", "Guerra, guardia… -аас гаралтай", ["Germanic languages", "Arabic", "Greek", "Taíno"], 0],
      ["Huracán and canoa come from…", "Huracán, canoa… -аас гаралтай", ["Taíno", "Arabic", "Latin", "English"], 0],
    ],
  ),
  L(
    "sc2-rae-y-norma",
    ["The RAE and the norm", "RAE ба хэм хэмжээ"],
    ["Limpia, fija y da esplendor — and the 2010 spelling reform.", "Limpia, fija y da esplendor — 2010 оны зөв бичгийн шинэчлэл."],
    23,
    [
      T(
        "Academies",
        "Академиуд",
        "The Real Academia Española (RAE) was founded in 1713; its motto is “Limpia, fija y da esplendor”. Since 1951 it works with the academies of other Spanish-speaking countries in the Asociación de Academias de la Lengua Española (ASALE), and today they publish the dictionary (Diccionario de la lengua española), grammar and spelling rules together. The norm is pluricentric: what educated speakers in Mexico or Buenos Aires say is as correct as what is said in Madrid.\n\nThe Ortografía de 2010 brought changes that C2 users should know:\n• solo (adverb) and demonstratives (este, ese) are normally written without an accent: Solo quiero agua.\n• guion, truhan, fie are written without accents (monosyllables by spelling rules).\n• ch and ll are no longer separate letters of the alphabet.\n• the letter y is called ye; i griega is still understood.\n• prefixes join the word: exmarido, antivirus — but ex primer ministro when the base is several words.",
        "Real Academia Española (RAE) 1713 онд байгуулагдсан; уриа нь «Limpia, fija y da esplendor» (Цэвэрлэ, тогтоо, сүр жавхлан өг). 1951 оноос бусад испани хэлтэн орны академиудтай Asociación de Academias de la Lengua Española (ASALE)-д хамтран ажилладаг бөгөөд өнөөдөр толь бичиг (Diccionario de la lengua española), дүрэм, зөв бичгийн дүрмийг хамтдаа гаргадаг. Хэм хэмжээ олон төвтэй: Мексик эсвэл Буэнос-Айресийн боловсролтой хүмүүсийн яриа Мадридынхтай адил зөв.\n\n2010 оны Ortografía нь C2 хэрэглэгчийн мэдэх ёстой өөрчлөлт авчирсан:\n• solo (дайвар үг) болон заах төлөөний үг (este, ese)-ийг ихэвчлэн өргөлтийн тэмдэггүй бичнэ: Solo quiero agua.\n• guion, truhan, fie өргөлтийн тэмдэггүй (зөв бичгийн дүрмээр нэг үетэй).\n• ch, ll цагаан толгойн тусдаа үсэг байхаа больсон.\n• y үсгийг ye гэж нэрлэнэ; i griega ч ойлгогдоно.\n• угтвар үгтэйгээ нийлж бичигдэнэ: exmarido, antivirus — харин үндэс нь хэд хэдэн үг бол ex primer ministro.",
      ),
    ],
    [
      ["la Real Academia Española", "ла рэаль акадэмиа эспаньола", "Royal Spanish Academy", "Испанийн Хааны Академи"],
      ["la ortografía", "ла ортографиа", "spelling", "зөв бичих дүрэм"],
      ["la tilde", "ла тильдэ", "written accent", "өргөлтийн тэмдэг"],
      ["pluricéntrico", "плурисэнтрико", "pluricentric", "олон төвт"],
      ["el diccionario", "эль диксионарио", "dictionary", "толь бичиг"],
      ["el prefijo", "эль прэфихо", "prefix", "угтвар"],
    ],
    [
      ["Desde 2010, solo se escribe normalmente sin tilde.", "дэсдэ дос миль диэс, соло сэ эскрибэ нормальмэнтэ син тильдэ", "2010 оноос хойш solo-г ихэвчлэн өргөлтийн тэмдэггүй бичдэг."],
      ["La RAE trabaja con otras veintitrés academias.", "ла раэ трабаха кон отрас вэйнтитрэс акадэмиас", "RAE бусад хорин гурван академитай хамтран ажилладаг."],
      ["Se escribe exmarido, en una sola palabra.", "сэ эскрибэ эксмаридо, эн уна сола палабра", "Exmarido-г нэг үгээр бичнэ."],
    ],
    [
      ["The RAE was founded in…", "RAE… онд байгуулагдсан", ["1713", "1492", "1951", "2010"], 0],
      ["Since 2010, the adverb solo is normally written…", "2010 оноос дайвар үг solo-г ихэвчлэн…", ["without an accent", "with an accent", "in capitals", "as two words"], 0],
      ["A pluricentric norm means…", "Олон төвт хэм хэмжээ гэдэг нь…", ["several countries' educated usage is correct", "only Madrid is correct", "there is no norm", "only written Spanish counts"], 0],
      ["How is “ex-husband” written according to the 2010 rules?", "2010 оны дүрмээр «хуучин нөхөр»-ийг хэрхэн бичих вэ?", ["exmarido", "ex-marido", "ex marido", "Ex Marido"], 0],
    ],
  ),
  L(
    "sc2-espanol-en-el-mundo",
    ["Spanish in the world", "Дэлхий дэх испани хэл"],
    ["From Equatorial Guinea to Los Angeles, and Judeo-Spanish.", "Экваторын Гвинейгээс Лос-Анжелес хүртэл, еврей-испани хэл."],
    22,
    [
      T(
        "A global language",
        "Дэлхийн хэл",
        "Spanish is the native language of around 500 million people and the second most spoken native language in the world after Chinese. It is official in Spain, eighteen countries of the Americas, and Equatorial Guinea in Africa, and widely spoken in Puerto Rico and the United States, which has tens of millions of Spanish speakers.\n\nOther lives of Spanish:\n• Judeo-Spanish (judeoespañol or ladino) — the language of the Sephardic Jews expelled in 1492, preserved for centuries in the Ottoman Empire.\n• The Philippines — Spanish was official for centuries and left thousands of words in Tagalog, and the Spanish-based creole Chabacano.\n• Spanglish in the United States — mixing and borrowing between English and Spanish, studied today as a normal contact phenomenon rather than “bad Spanish”.",
        "Испани хэл бол 500 орчим сая хүний төрөлх хэл бөгөөд хятад хэлний дараа дэлхийд хамгийн олон хүний төрөлх хэл болох хоёрдугаарт ордог. Испани, Америкийн арван найман улс, Африкийн Экваторын Гвинейд албан ёсны хэл бөгөөд Пуэрто-Рико, олон арван сая испани хэлтэнтэй АНУ-д өргөн хэрэглэгддэг.\n\nИспани хэлний бусад амьдрал:\n• Еврей-испани хэл (judeoespañol эсвэл ladino) — 1492 онд хөөгдсөн сефард еврейчүүдийн хэл, Османы эзэнт гүрэнд олон зуун жил хадгалагдсан.\n• Филиппин — испани хэл олон зуун жил албан ёсны хэл байж, тагалог хэлэнд мянга мянган үг, мөн испани суурьтай Чабакано креол хэл үлдээсэн.\n• АНУ дахь Spanglish — англи, испани хэлний холилдол, зээл; одоо «муу испани хэл» биш, харин хэлний харилцааны ердийн үзэгдэл хэмээн судалдаг.",
      ),
    ],
    [
      ["el hablante nativo", "эль аблантэ нативо", "native speaker", "төрөлх хэлтэн"],
      ["oficial", "офисиаль", "official", "албан ёсны"],
      ["sefardí", "сэфарди", "Sephardic", "сефард"],
      ["el criollo", "эль криольо", "creole (language)", "креол хэл"],
      ["el contacto de lenguas", "эль контакто дэ лэнгуас", "language contact", "хэлний харилцаа"],
      ["la diáspora", "ла диаспора", "diaspora", "диаспора"],
    ],
    [
      ["El español es lengua oficial en Guinea Ecuatorial.", "эль эспаньоль эс лэнгуа офисиаль эн гинэа экуаториаль", "Испани хэл Экваторын Гвинейд албан ёсны хэл."],
      ["Los sefardíes conservaron el judeoespañol durante siglos.", "лос сэфардиэс консэрварон эль худэоэспаньоль дурантэ сиглос", "Сефардууд еврей-испани хэлийг олон зуун жил хадгалсан."],
      ["El spanglish es un fenómeno de contacto de lenguas.", "эль спанглиш эс ун фэномэно дэ контакто дэ лэнгуас", "Spanglish бол хэлний харилцааны үзэгдэл."],
    ],
    [
      ["Spanish is official in which African country?", "Испани хэл Африкийн аль улсад албан ёсны хэл вэ?", ["Equatorial Guinea", "Morocco", "Angola", "Egypt"], 0],
      ["Ladino is the language of…", "Ладино бол… -ын хэл", ["Sephardic Jews", "the Philippines", "the Aztecs", "Basques"], 0],
      ["Chabacano is…", "Чабакано бол…", ["a Spanish-based creole in the Philippines", "a dance", "a dish", "a dialect of Madrid"], 0],
      ["Spanish has about how many native speakers?", "Испани хэл ойролцоогоор хэдэн төрөлх хэлтэнтэй вэ?", ["500 million", "50 million", "2 billion", "5 million"], 0],
    ],
  ),
];

/* ───────────── Module 2: Precision grammar ───────────── */

const m2 = [
  L(
    "sc2-futuro-de-subjuntivo",
    ["The future subjunctive", "Ирээдүйн subjuntivo"],
    ["Adonde fueres, haz lo que vieres — and the language of law.", "Adonde fueres, haz lo que vieres — ба хуулийн хэл."],
    22,
    [
      T(
        "A living fossil",
        "Амьд чулуужсан хэлбэр",
        "Spanish once had a future subjunctive (cantare, fuere, hubiere). It disappeared from speech centuries ago but survives in:\n• Proverbs: Adonde fueres, haz lo que vieres (When in Rome, do as the Romans do).\n• Fixed phrases: sea cual fuere (whatever it may be), venga lo que viniere.\n• Legal texts: El que hubiere cometido el delito… / Si el arrendatario no pagare la renta…\n\nYou never need to produce it in conversation; in modern Spanish use the present subjunctive or the indicative: El que haya cometido…, Si no paga…\n\nIts form is easy: take the imperfect subjunctive in -ra and change -ra to -re: fuera → fuere, tuviera → tuviere, hablara → hablare.",
        "Испани хэлэнд нэгэн цагт ирээдүйн subjuntivo (cantare, fuere, hubiere) байсан. Ярианаас олон зууны өмнө алга болсон ч дараах зүйлст хадгалагдсан:\n• Зүйр үг: Adonde fueres, haz lo que vieres (Хаана очно, тэндхийн ёсоор яв).\n• Тогтсон хэллэг: sea cual fuere (ямар ч байсан), venga lo que viniere.\n• Хуулийн бичвэр: El que hubiere cometido el delito… / Si el arrendatario no pagare la renta…\n\nЯриандаа үүнийг хэзээ ч хэрэглэх шаардлагагүй; орчин үеийн испани хэлэнд одоо цагийн subjuntivo эсвэл indicativo хэрэглэ: El que haya cometido…, Si no paga…\n\nХэлбэр нь амархан: -ra-тай imperfecto de subjuntivo-г аваад -ra-г -re болго: fuera → fuere, tuviera → tuviere, hablara → hablare.",
      ),
    ],
    [
      ["el futuro de subjuntivo", "эль футуро дэ субхунтиво", "future subjunctive", "ирээдүйн subjuntivo"],
      ["el arrendatario", "эль аррэндатарио", "tenant", "түрээслэгч"],
      ["el delito", "эль дэлито", "crime, offence", "гэмт хэрэг"],
      ["arcaico", "аркаико", "archaic", "эртний, хуучирсан"],
      ["sea cual fuere", "сэа куаль фуэрэ", "whatever it may be", "ямар ч байсан"],
      ["la renta", "ла рэнта", "rent", "түрээс"],
    ],
    [
      ["Adonde fueres, haz lo que vieres.", "адондэ фуэрэс, ас ло кэ виэрэс", "Хаана очно, тэндхийн ёсоор яв."],
      ["Sea cual fuere su decisión, la respetaremos.", "сэа куаль фуэрэ су дэсисион, ла рэспэтарэмос", "Таны шийдвэр ямар ч байсан бид хүндэтгэнэ."],
      ["El que hubiere causado daños deberá repararlos.", "эль кэ убиэрэ каусадо даньос дэбэра рэпарарлос", "Хохирол учруулсан этгээд түүнийг нөхөн төлнө."],
    ],
    [
      ["The future subjunctive survives mainly in…", "Ирээдүйн subjuntivo голдуу… -д хадгалагдсан", ["proverbs and legal texts", "text messages", "children's books", "sports news"], 0],
      ["The future subjunctive of fuera is…", "Fuera-гийн ирээдүйн subjuntivo…", ["fuere", "fuese", "fue", "será"], 0],
      ["In modern speech, “Si no pagare” becomes…", "Орчин үеийн ярианд «Si no pagare» нь… болно", ["Si no paga", "Si no pagara mañana", "Si no pagaría", "Si no pague"], 0],
      ["“Adonde fueres, haz lo que vieres” means…", "«Adonde fueres, haz lo que vieres» гэдэг нь…", ["follow local customs wherever you go", "never travel", "do what you want", "go home"], 0],
    ],
  ),
  L(
    "sc2-todos-los-se",
    ["Every use of se", "Se-гийн бүх хэрэглээ"],
    ["Reflexive, reciprocal, pronominal, aspectual, accidental, passive, impersonal.", "Өөрийн, харилцан, төлөөний, байдлын, санамсаргүй, идэвхгүй, хувь хүнгүй."],
    24,
    [
      T(
        "A map of se",
        "Se-гийн зураглал",
        "1. Reflexive: Ana se lava.\n2. Reciprocal: Se quieren (each other).\n3. Pronominal verbs — se is part of the verb: arrepentirse, quejarse, atreverse.\n4. Change of meaning: ir / irse (leave), dormir / dormirse (fall asleep), llevar / llevarse (take away), parecer / parecerse a (look like).\n5. Aspectual (emphatic, completed action): comer / comerse una pizza entera, leerse un libro en un día. It needs a specific, bounded object: “Me comí la pizza” but not “Me comí pizza”.\n6. Accidental / involuntary: Se me olvidó. Se nos rompió el vaso. The person is the indirect object; nobody is blamed.\n7. Pasiva refleja: Se venden coches.\n8. Impersonal: Se vive bien aquí.\n9. Replacing le/les before lo/la: Se lo di (not “le lo di”).\n\nAt C2, the aspectual and accidental uses are where learners are judged.",
        "1. Өөрийн: Ana se lava.\n2. Харилцан: Se quieren (бие биедээ хайртай).\n3. Төлөөний үйл үг — se нь үйл үгийн нэг хэсэг: arrepentirse (гэмших), quejarse (гомдоллох), atreverse (зориглох).\n4. Утга өөрчлөх: ir / irse (явах, гарч одох), dormir / dormirse (унтаж орхих), llevar / llevarse (аваад явах), parecer / parecerse a (адилхан харагдах).\n5. Байдлын (онцолсон, дууссан үйл): comer / comerse una pizza entera, leerse un libro en un día. Тодорхой, хязгаартай тусагдахуун хэрэгтэй: «Me comí la pizza» гэж болно, «Me comí pizza» гэж болохгүй.\n6. Санамсаргүй / хүсээгүй: Se me olvidó (Мартчихлаа). Se nos rompió el vaso. Хүн нь шууд бус тусагдахуун; хэнийг ч буруутгахгүй.\n7. Pasiva refleja: Se venden coches.\n8. Хувь хүнгүй: Se vive bien aquí.\n9. lo/la-гийн өмнө le/les-ийг орлох: Se lo di («le lo di» биш).\n\nC2 түвшинд байдлын болон санамсаргүй хэрэглээгээр суралцагчийг үнэлдэг.",
      ),
    ],
    [
      ["arrepentirse", "аррэпэнтирсэ", "to regret, repent", "гэмших"],
      ["quejarse", "кэхарсэ", "to complain", "гомдоллох"],
      ["dormirse", "дормирсэ", "to fall asleep", "унтаж орхих"],
      ["parecerse a", "парэсэрсэ а", "to look like", "адилхан байх"],
      ["olvidarse", "ольвидарсэ", "to forget", "мартах"],
      ["romperse", "ромпэрсэ", "to break (by itself)", "хагарах"],
    ],
    [
      ["Se me olvidaron las llaves en casa.", "сэ мэ ольвидарон лас льявэс эн каса", "Түлхүүрээ гэртээ мартчихжээ."],
      ["Se leyó la novela entera en un fin de semana.", "сэ лэйо ла новэла энтэра эн ун фин дэ сэмана", "Тэр романыг амралтын өдрүүдэд бүтнээр нь уншчихсан."],
      ["Mi hija se parece mucho a su abuela.", "ми иха сэ парэсэ мучо а су абуэла", "Охин маань эмээтэйгээ их адилхан."],
    ],
    [
      ["“Se me rompió el vaso” suggests…", "«Se me rompió el vaso» нь… -г илтгэнэ", ["it broke accidentally", "I broke it on purpose", "someone else broke it", "it will break"], 0],
      ["Which is correct?", "Аль нь зөв бэ?", ["Me comí la pizza.", "Me comí pizza.", "Me comí de pizza.", "Se comí la pizza."], 0],
      ["“Se lo di” — se replaces…", "«Se lo di» — se нь… -г орлож байна", ["le", "lo", "me", "te"], 0],
      ["Irse means…", "Irse гэдэг нь…", ["to leave", "to go regularly", "to arrive", "to stay"], 0],
    ],
  ),
  L(
    "sc2-orden-y-foco",
    ["Word order and focus", "Үгийн дараалал ба онцлол"],
    ["El libro, lo compré ayer — and cleft sentences.", "El libro, lo compré ayer — ба хуваасан өгүүлбэр."],
    23,
    [
      T(
        "Moving the information",
        "Мэдээллийг шилжүүлэх",
        "Spanish word order is flexible, but not free: it follows the flow of information — known first, new last.\n• Normal: Ana compró el libro. — ¿Quién compró el libro? — Lo compró Ana (new information last).\n• Topicalisation: put a known object first and repeat it with a clitic pronoun: El libro, lo compré ayer. Without lo the sentence is ungrammatical, unless the object is stressed as a contrast: EL LIBRO compré, no la revista.\n• Cleft sentences (oraciones hendidas) to focus: Fue Ana quien/la que compró el libro. Lo que necesito es tiempo. Es aquí donde nos conocimos. Note agreement: Fueron ellos los que llamaron.\n\nIn Latin America (especially Mexico, Colombia and the Caribbean), the “que galicado” is common in speech: Fue aquí que nos conocimos; formal style prefers donde.",
        "Испани хэлний үгийн дараалал уян хатан боловч дур зоргоороо биш: мэдээллийн урсгалыг дагана — мэдэгдэж буй нь эхэнд, шинэ нь сүүлд.\n• Ердийн: Ana compró el libro. — ¿Quién compró el libro? — Lo compró Ana (шинэ мэдээлэл сүүлд).\n• Сэдэвжүүлэлт: мэдэгдэж буй тусагдахууныг эхэнд тавиад clitic төлөөний үгээр давтана: El libro, lo compré ayer. lo-гүй бол өгүүлбэр буруу, харин тусагдахууныг эсрэгцүүлэн онцолсон бол болно: EL LIBRO compré, no la revista.\n• Хуваасан өгүүлбэр (oraciones hendidas) онцлоход: Fue Ana quien/la que compró el libro. Lo que necesito es tiempo. Es aquí donde nos conocimos. Тохирлыг анхаар: Fueron ellos los que llamaron.\n\nЛатин Америкт (ялангуяа Мексик, Колумб, Карибын тэнгис) ярианд «que galicado» түгээмэл: Fue aquí que nos conocimos; албан хэв donde-г илүүд үздэг.",
      ),
    ],
    [
      ["el foco", "эль фоко", "focus", "онцлол"],
      ["el tema", "эль тэма", "topic (known information)", "сэдэв (мэдэгдэж буй мэдээлэл)"],
      ["el rema", "эль рэма", "comment (new information)", "шинэ мэдээлэл"],
      ["la oración hendida", "ла орасион эндида", "cleft sentence", "хуваасан өгүүлбэр"],
      ["el clítico", "эль клитико", "clitic pronoun", "дагавар төлөөний үг"],
      ["el contraste", "эль контрастэ", "contrast", "эсрэгцүүлэл"],
    ],
    [
      ["Las entradas, las compré por internet.", "лас энтрадас, лас компрэ пор интэрнэт", "Тасалбарыг би интернэтээр авсан."],
      ["Fue mi abuela quien me enseñó a cocinar.", "фуэ ми абуэла киэн мэ энсэньо а косинар", "Надад хоол хийхийг заасан хүн бол эмээ минь."],
      ["Lo que más me gusta de Mongolia es el cielo.", "ло кэ мас мэ густа дэ монголиа эс эль сиэло", "Монголд надад хамгийн их таалагддаг зүйл бол тэнгэр."],
    ],
    [
      ["Which is correct?", "Аль нь зөв бэ?", ["El libro, lo compré ayer.", "El libro, compré ayer.", "El libro, le compré ayer.", "Lo el libro compré ayer."], 0],
      ["In Spanish, new information usually goes…", "Испани хэлэнд шинэ мэдээлэл ихэвчлэн… байрлана", ["at the end", "at the start", "in brackets", "nowhere"], 0],
      ["Fueron ellos ___ llamaron.", "Fueron ellos ___ llamaron.", ["los que", "lo que", "que", "quien"], 0],
      ["Formal style prefers…", "Албан хэв… -г илүүд үздэг", ["Es aquí donde nos conocimos.", "Es aquí que nos conocimos.", "Es aquí cuando nos conocimos.", "Es aquí lo que nos conocimos."], 0],
    ],
  ),
  L(
    "sc2-puntuacion",
    ["Punctuation at the professional level", "Мэргэжлийн түвшний цэг таслал"],
    ["The forbidden comma, the dash in dialogue and « » quotation marks.", "Хориотой таслал, яриан дахь зураас, « » хашилт."],
    22,
    [
      T(
        "Rules editors check",
        "Редакторын шалгадаг дүрэм",
        "• Never put a comma between subject and verb: “Los estudiantes que aprobaron el examen, recibirán…” is wrong — remove the comma.\n• The vocative takes a comma: Hola, Juan. / Gracias, señora.\n• Opening marks ¿ ¡ go where the question or exclamation starts, not always at the start of the sentence: Si llueve, ¿vendrás?\n• Dialogue in novels uses the raya (—), not quotation marks: —¿Vienes? —preguntó Ana—. Te espero.\n• Quotation marks: Spanish typography prefers comillas angulares « », then “ ”, then ‘ ’ for quotes inside quotes.\n• Punto y coma separates long items that already contain commas, and comes before sin embargo, no obstante when they join two clauses.\n• After a colon, Spanish uses a lower-case letter, except in letters (Estimado señor:) and direct quotations.",
        "• Эзэн ба үйл үгийн хооронд хэзээ ч таслал тавихгүй: «Los estudiantes que aprobaron el examen, recibirán…» буруу — таслалыг ав.\n• Дуудлага таслал авна: Hola, Juan. / Gracias, señora.\n• ¿ ¡ нээх тэмдэг асуулт эсвэл анхаарлын хэсэг эхэлсэн газар тавигдана, өгүүлбэрийн эхэнд биш байж болно: Si llueve, ¿vendrás?\n• Романы ярианд хашилт биш raya (—) хэрэглэнэ: —¿Vienes? —preguntó Ana—. Te espero.\n• Хашилт: испани хэвлэлд comillas angulares « »-г илүүд үзэж, дараа нь “ ”, хашилт дотор ‘ ’ хэрэглэнэ.\n• Punto y coma (цэгтэй таслал) аль хэдийн таслалтай урт зүйлсийг тусгаарлаж, хоёр өгүүлбэрийг холбосон sin embargo, no obstante-ийн өмнө тавигдана.\n• Хоёр цэгийн дараа испани хэлэнд жижиг үсэг хэрэглэнэ, захидал (Estimado señor:), шууд иш татахаас бусад үед.",
      ),
    ],
    [
      ["la coma", "ла кома", "comma", "таслал"],
      ["el punto y coma", "эль пунто и кома", "semicolon", "цэгтэй таслал"],
      ["la raya", "ла рая", "em dash", "урт зураас"],
      ["las comillas", "лас комильяс", "quotation marks", "хашилт"],
      ["el vocativo", "эль вокативо", "vocative", "дуудлага"],
      ["los dos puntos", "лос дос пунтос", "colon", "хоёр цэг"],
    ],
    [
      ["—No sé —respondió él—. Mañana te lo digo.", "но сэ — рэспондио эль — маньяна тэ ло диго", "— Мэдэхгүй, — гэж тэр хариулав. — Маргааш хэлье."],
      ["Gracias, María, por tu ayuda.", "грасиас, мариа, пор ту аюда", "Тусалсанд баярлалаа, Мариа."],
      ["El informe era largo; sin embargo, nadie se aburrió.", "эль информэ эра ларго; син эмбарго, надиэ сэ абуррио", "Тайлан урт байсан ч хэн ч уйдсангүй."],
    ],
    [
      ["Which sentence is correctly punctuated?", "Аль өгүүлбэрийн цэг таслал зөв бэ?", ["Los alumnos que aprobaron recibirán el diploma.", "Los alumnos que aprobaron, recibirán el diploma.", "Los alumnos, que aprobaron recibirán, el diploma.", "Los alumnos que aprobaron recibirán, el diploma."], 0],
      ["In Spanish novels, dialogue is marked with…", "Испани романд яриаг… -ээр тэмдэглэнэ", ["the raya (—)", "quotation marks only", "brackets", "italics"], 0],
      ["Which needs a vocative comma?", "Алинд дуудлагын таслал хэрэгтэй вэ?", ["Hola, Juan.", "Juan vive aquí.", "Hola Juan es mi amigo.", "Vi a Juan."], 0],
      ["Spanish typography prefers first…", "Испани хэвлэл эхлээд… -г илүүд үздэг", ["« »", "\" \"", "' '", "( )"], 0],
    ],
  ),
  L(
    "sc2-errores-de-nativos",
    ["Mistakes native speakers make", "Төрөлх хэлтнүүдийн гаргадаг алдаа"],
    ["Dequeísmo, queísmo, habían muchos and detrás mío.", "Dequeísmo, queísmo, habían muchos ба detrás mío."],
    22,
    [
      T(
        "Normative traps",
        "Хэм хэмжээний урхи",
        "• Dequeísmo — an extra de: “Pienso de que…” → Pienso que…, “Me dijo de que…” → Me dijo que…\n• Queísmo — a missing de: “Me alegro que…” → Me alegro de que…, “Estoy seguro que…” → Estoy seguro de que… Test: turn it into a question — ¿De qué te alegras? → you need de.\n• Haber as “there is/are” is impersonal and singular: “Habían muchas personas” → Había muchas personas; “Hubieron problemas” → Hubo problemas.\n• Detrás mío, delante suyo — very common in Latin America and accepted in informal use, but formal Spanish prefers detrás de mí, delante de él.\n• “A nivel de” used for everything: “a nivel de precios” → en cuanto a los precios.\n• Infinitive as a command: “¡Callaros!” → ¡Callaos! (Spain) — though in speech it is everywhere.\n\nAt C2 you avoid these in writing — and you understand that many are normal in speech.",
        "• Dequeísmo — илүүц de: «Pienso de que…» → Pienso que…, «Me dijo de que…» → Me dijo que…\n• Queísmo — дутуу de: «Me alegro que…» → Me alegro de que…, «Estoy seguro que…» → Estoy seguro de que… Шалгах арга: асуулт болго — ¿De qué te alegras? → de хэрэгтэй.\n• «Байх» утгатай haber хувь хүнгүй, ганц тоонд: «Habían muchas personas» → Había muchas personas; «Hubieron problemas» → Hubo problemas.\n• Detrás mío, delante suyo — Латин Америкт маш түгээмэл, албан бус хэрэглээнд хүлээн зөвшөөрөгдсөн боловч албан испани хэл detrás de mí, delante de él-г илүүд үздэг.\n• Бүх зүйлд «a nivel de»: «a nivel de precios» → en cuanto a los precios.\n• Тушаал болгон infinitivo: «¡Callaros!» → ¡Callaos! (Испани) — гэхдээ ярианд хаа сайгүй.\n\nC2 түвшинд эдгээрээс бичигт зайлсхийх бөгөөд олонх нь ярианд хэвийн гэдгийг ойлгоно.",
      ),
    ],
    [
      ["el dequeísmo", "эль дэкэисмо", "unnecessary de que", "илүүц de que"],
      ["el queísmo", "эль кэисмо", "missing de before que", "дутуу de"],
      ["impersonal", "импэрсональ", "impersonal", "хувь хүнгүй"],
      ["la norma culta", "ла норма культа", "educated norm", "боловсролтой хэм хэмжээ"],
      ["coloquial", "колокиаль", "colloquial", "ярианы"],
      ["en cuanto a", "эн куанто а", "as regards", "… -ын хувьд"],
    ],
    [
      ["Me alegro de que hayas venido.", "мэ алэгро дэ кэ аяс вэнидо", "Чамайг ирсэнд баяртай байна."],
      ["Había muchas personas en la plaza.", "абиа мучас пэрсонас эн ла пласа", "Талбайд олон хүн байсан."],
      ["Pienso que tienes razón.", "пиэнсо кэ тиэнэс разон", "Чамайг зөв гэж бодож байна."],
    ],
    [
      ["Which is correct?", "Аль нь зөв бэ?", ["Estoy seguro de que vendrá.", "Estoy seguro que vendrá.", "Estoy seguro de vendrá.", "Estoy de seguro que vendrá."], 0],
      ["Which is correct?", "Аль нь зөв бэ?", ["Hubo problemas.", "Hubieron problemas.", "Habieron problemas.", "Hubo de problemas."], 0],
      ["“Pienso de que…” is an example of…", "«Pienso de que…» бол… -ын жишээ", ["dequeísmo", "queísmo", "leísmo", "seseo"], 0],
      ["A good test for “de que” is to…", "«De que»-г шалгах сайн арга…", ["make it a question: ¿De qué…?", "count the syllables", "translate into English", "remove the verb"], 0],
    ],
  ),
];

export const spanishC2Part1: Module[] = [
  mod(1, "historia-de-la-lengua", bi("The history of the language", "Хэлний түүх"), bi("From Latin to Romance, the first texts, borrowed words, the RAE and Spanish in the world.", "Латинаас роман хэл рүү, анхны бичвэр, зээлсэн үг, RAE, дэлхий дэх испани хэл."), m1),
  mod(2, "gramatica-de-precision", bi("Precision grammar", "Нарийвчилсан дүрэм"), bi("The future subjunctive, every use of se, word order and focus, punctuation and native speakers' mistakes.", "Ирээдүйн subjuntivo, se-гийн бүх хэрэглээ, үгийн дараалал ба онцлол, цэг таслал, төрөлх хэлтнүүдийн алдаа."), m2),
];
