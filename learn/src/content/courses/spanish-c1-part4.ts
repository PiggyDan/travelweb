import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Advanced C1, modules 4–5, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 4: Society and politics ───────────── */

const m4 = [
  L(
    "sc1-sistemas-politicos",
    ["Political systems", "Улс төрийн тогтолцоо"],
    ["Parliamentary monarchy, presidential republics and the words of politics.", "Парламентат хаант засаг, ерөнхийлөгчийн бүгд найрамдах улс, улс төрийн үгс."],
    23,
    [
      T(
        "Spain and Latin America",
        "Испани ба Латин Америк",
        "Spain is a monarquía parlamentaria under the Constitution of 1978. The king is head of state; the government is led by the presidente del Gobierno (not “primer ministro”), chosen by the Congreso de los Diputados. The Cortes Generales are the Congreso and the Senado. A government can fall through a moción de censura.\n\nMost Latin American countries are repúblicas presidencialistas: the president is both head of state and head of government, elected directly. Mexico's president serves one six-year term (sexenio) with no re-election.\n\nMongolia is a parliamentary republic; its parliament is called the Gran Jural del Estado in Spanish.",
        "Испани бол 1978 оны Үндсэн хуулиар monarquía parlamentaria (парламентат хаант засаг). Хаан нь төрийн тэргүүн; засгийн газрыг Congreso de los Diputados-аас сонгосон presidente del Gobierno («primer ministro» биш) удирдана. Cortes Generales нь Congreso ба Senado-оос бүрдэнэ. Засгийн газар moción de censura (итгэл үзүүлэхгүй байх санал)-аар унаж болно.\n\nЛатин Америкийн ихэнх улс repúblicas presidencialistas: ерөнхийлөгч нь төрийн болон засгийн газрын тэргүүн, шууд сонгогддог. Мексикийн ерөнхийлөгч дахин сонгогдох эрхгүй, нэг удаа зургаан жил (sexenio) ажиллана.\n\nМонгол бол парламентат бүгд найрамдах улс; парламентыг испаниар Gran Jural del Estado гэдэг.",
      ),
    ],
    [
      ["la monarquía parlamentaria", "ла монаркиа парламэнтариа", "parliamentary monarchy", "парламентат хаант засаг"],
      ["el presidente del Gobierno", "эль прэсидэнтэ дэль гобиэрно", "Spanish prime minister", "Испанийн Ерөнхий сайд"],
      ["la moción de censura", "ла мосион дэ сэнсура", "no-confidence motion", "итгэл үзүүлэхгүй байх санал"],
      ["las elecciones", "лас элэксионэс", "elections", "сонгууль"],
      ["la coalición", "ла коалисион", "coalition", "эвсэл"],
      ["el escaño", "эль эсканьо", "seat (in parliament)", "суудал (парламентад)"],
    ],
    [
      ["El partido obtuvo ochenta escaños en las elecciones.", "эль партидо обтуво очэнта эсканьос эн лас элэксионэс", "Нам сонгуульд наян суудал авсан."],
      ["La oposición presentó una moción de censura.", "ла опосисион прэсэнто уна мосион дэ сэнсура", "Сөрөг хүчин итгэл үзүүлэхгүй байх санал гаргасан."],
      ["Mongolia celebra elecciones parlamentarias cada cuatro años.", "монголиа сэлэбра элэксионэс парламэнтариас када куатро аньос", "Монгол дөрвөн жил тутам парламентын сонгууль явуулдаг."],
    ],
    [
      ["The head of the Spanish government is called…", "Испанийн засгийн газрын тэргүүнийг… гэдэг", ["el presidente del Gobierno", "el primer ministro", "el rey", "el canciller"], 0],
      ["Spain's current constitution dates from…", "Испанийн одоогийн Үндсэн хууль… онд батлагдсан", ["1978", "1931", "1812", "1992"], 0],
      ["Sexenio refers to…", "Sexenio гэдэг нь…", ["Mexico's six-year presidential term", "a six-party coalition", "six senators", "a tax"], 0],
      ["Un escaño is…", "Un escaño бол…", ["a seat in parliament", "a vote", "a scandal", "a party"], 0],
    ],
  ),
  L(
    "sc1-migracion",
    ["Migration and identity", "Шилжилт хөдөлгөөн ба өвөрмөц байдал"],
    ["Emigration, remittances, diaspora and belonging.", "Цагаачлал, мөнгөн гуйвуулга, диаспора, харьяалал."],
    22,
    [
      T(
        "Talking about migration",
        "Шилжилт хөдөлгөөний тухай ярих",
        "Emigrar (to leave) and inmigrar (to arrive) are two sides of the same move. People who move are emigrantes, inmigrantes or simply migrantes. Las remesas — money sent home — are a large share of income in several Central American countries.\n\nUseful distinctions: el refugiado (who flees persecution and has protection under international law), el solicitante de asilo (asylum seeker), el desplazado (displaced within the country). Avoid “ilegal” for people: use en situación irregular or indocumentado.\n\nMongolia knows these questions too: many Mongolians study and work in South Korea, Japan, Europe and the United States, and internal migration from the countryside has made Ulaanbaatar home to about half of the population.",
        "Emigrar (явах), inmigrar (ирэх) нь нэг нүүдлийн хоёр тал. Нүүж буй хүмүүсийг emigrantes, inmigrantes эсвэл зүгээр migrantes гэнэ. Las remesas — эх орондоо илгээсэн мөнгө — Төв Америкийн хэд хэдэн орны орлогын томоохон хэсэг.\n\nХэрэгтэй ялгаа: el refugiado (хавчлагаас зугтаж, олон улсын эрх зүйн хамгаалалттай хүн), el solicitante de asilo (орогнол хүсэгч), el desplazado (улсын дотор нүүлгэн шилжүүлэгдсэн). Хүнийг «ilegal» гэхээс зайлсхийж en situación irregular эсвэл indocumentado гэ.\n\nМонголд ч эдгээр асуудал танил: олон монгол хүн Солонгос, Япон, Европ, АНУ-д сурч ажилладаг бөгөөд хөдөөнөөс хот руу шилжих хөдөлгөөний улмаас Улаанбаатарт хүн амын тал орчим нь амьдардаг болсон.",
      ),
    ],
    [
      ["emigrar", "эмиграр", "to emigrate", "цагаачлах (гарах)"],
      ["las remesas", "лас рэмэсас", "remittances", "мөнгөн гуйвуулга"],
      ["el refugiado", "эль рэфухиадо", "refugee", "дүрвэгч"],
      ["el asilo", "эль асило", "asylum", "орогнол"],
      ["indocumentado", "индокумэнтадо", "undocumented", "бичиг баримтгүй"],
      ["la pertenencia", "ла пэртэнэнсиа", "belonging", "харьяалал"],
    ],
    [
      ["Muchos jóvenes emigran en busca de mejores oportunidades.", "мучос ховэнэс эмигран эн буска дэ мэхорэс опортунидадэс", "Олон залуус илүү сайн боломж хайж цагаачилдаг."],
      ["Las remesas sostienen a miles de familias.", "лас рэмэсас состиэнэн а милэс дэ фамилиас", "Мөнгөн гуйвуулга мянга мянган гэр бүлийг тэтгэдэг."],
      ["Vivir entre dos culturas crea un sentimiento de doble pertenencia.", "вивир энтрэ дос культурас крэа ун сэнтимиэнто дэ доблэ пэртэнэнсиа", "Хоёр соёлын дунд амьдрах нь давхар харьяаллын мэдрэмж төрүүлдэг."],
    ],
    [
      ["Las remesas are…", "Las remesas бол…", ["money migrants send home", "border controls", "work permits", "refugee camps"], 0],
      ["A respectful term for a migrant without papers is…", "Бичиг баримтгүй цагаачийг хүндэтгэлтэй нэрлэх нь…", ["en situación irregular", "ilegal", "extranjero malo", "invasor"], 0],
      ["El desplazado is someone displaced…", "El desplazado бол… нүүлгэн шилжүүлэгдсэн хүн", ["within their own country", "to another continent", "by choice for tourism", "by a company"], 0],
      ["Inmigrar means…", "Inmigrar гэдэг нь…", ["to arrive in a new country", "to leave your country", "to travel briefly", "to return home"], 0],
    ],
  ),
  L(
    "sc1-trabajo-y-desigualdad",
    ["Work and inequality", "Ажил ба тэгш бус байдал"],
    ["Precariedad, el paro, the wage gap and the informal economy.", "Precariedad, el paro, цалингийн ялгаа, албан бус эдийн засаг."],
    22,
    [
      T(
        "The language of work",
        "Ажлын хэл",
        "• el paro (Spain) / el desempleo — unemployment; estar en paro, cobrar el paro (receive benefit).\n• la precariedad laboral — insecure, temporary, low-paid work. In Spain the word mileurista (someone earning about a thousand euros) became a symbol of this in the 2000s.\n• la economía informal — work without contracts or social security; very large in much of Latin America.\n• la brecha salarial — wage gap, for example between men and women.\n• el salario mínimo, el convenio colectivo (collective agreement), el sindicato (trade union), la huelga (strike), el teletrabajo.\n\nTo describe trends: ha aumentado / ha disminuido, se ha duplicado, se mantiene estable, alcanzó su nivel más alto.",
        "• el paro (Испани) / el desempleo — ажилгүйдэл; estar en paro (ажилгүй байх), cobrar el paro (тэтгэмж авах).\n• la precariedad laboral — найдваргүй, түр, бага цалинтай ажил. 2000-аад онд Испанид mileurista (мянга орчим евро авдаг хүн) гэдэг үг үүний бэлгэ тэмдэг болсон.\n• la economía informal — гэрээ, нийгмийн даатгалгүй ажил; Латин Америкийн ихэнх оронд маш том.\n• la brecha salarial — цалингийн ялгаа, жишээ нь эрэгтэй, эмэгтэйн хооронд.\n• el salario mínimo (хөдөлмөрийн хөлсний доод хэмжээ), el convenio colectivo (хамтын гэрээ), el sindicato (үйлдвэрчний эвлэл), la huelga (ажил хаялт), el teletrabajo (зайнаас ажиллах).\n\nЧиг хандлага тайлбарлах: ha aumentado / ha disminuido, se ha duplicado (хоёр дахин өссөн), se mantiene estable, alcanzó su nivel más alto.",
      ),
    ],
    [
      ["el paro", "эль паро", "unemployment (Spain)", "ажилгүйдэл (Испани)"],
      ["la precariedad", "ла прэкариэдад", "job insecurity", "ажлын найдваргүй байдал"],
      ["la brecha salarial", "ла брэча саляриаль", "wage gap", "цалингийн ялгаа"],
      ["el sindicato", "эль синдикато", "trade union", "үйлдвэрчний эвлэл"],
      ["la huelga", "ла уэльга", "strike", "ажил хаялт"],
      ["duplicarse", "дупликарсэ", "to double", "хоёр дахин өсөх"],
    ],
    [
      ["El paro juvenil ha disminuido este año.", "эль паро хувэниль а дисминуидо эстэ аньо", "Залуучуудын ажилгүйдэл энэ жил буурсан."],
      ["Los sindicatos convocaron una huelga general.", "лос синдикатос конвокарон уна уэльга хэнэраль", "Үйлдвэрчний эвлэлүүд бүх нийтийн ажил хаялт зарласан."],
      ["La brecha salarial sigue siendo un problema.", "ла брэча саляриаль сигэ сиэндо ун проблэма", "Цалингийн ялгаа асуудал хэвээр байна."],
    ],
    [
      ["Estar en paro means…", "Estar en paro гэдэг нь…", ["to be unemployed", "to be on strike", "to be on holiday", "to be retired"], 0],
      ["Mileurista described someone who…", "Mileurista гэдэг нь… хүнийг тодорхойлсон", ["earned about a thousand euros a month", "was a millionaire", "worked a thousand hours", "had a thousand friends"], 0],
      ["Se ha duplicado means…", "Se ha duplicado гэдэг нь…", ["it has doubled", "it has halved", "it has stopped", "it has been copied illegally"], 0],
      ["La huelga is…", "La huelga бол…", ["a strike", "a salary", "a union", "a contract"], 0],
    ],
  ),
  L(
    "sc1-medios-y-desinformacion",
    ["Media and disinformation", "Хэвлэл мэдээлэл ба худал мэдээлэл"],
    ["Bulos, fuentes, verificación and polarisation.", "Bulos, эх сурвалж, баталгаажуулалт, туйлшрал."],
    22,
    [
      T(
        "Checking what you read",
        "Уншсанаа шалгах",
        "In Spain a false story spread on purpose is commonly called a bulo; noticias falsas and the English “fake news” are also used, and desinformación is the general term. Verificadores (fact-checkers) such as those in the International Fact-Checking Network check claims.\n\nQuestions to ask: ¿Quién lo publica? ¿Cuál es la fuente original? ¿Está fechado? ¿Lo confirman otros medios? ¿Busca provocar indignación?\n\nReporting verbs show distance: según fuentes oficiales…, el ministro habría declarado… (the conditional of rumour — “reportedly”), presuntamente (allegedly). This conditional is common in journalism but some style guides advise against it.",
        "Испанид зориуд тараасан худал мэдээг ихэвчлэн bulo гэдэг; noticias falsas, англи «fake news» ч хэрэглэгддэг бөгөөд desinformación нь ерөнхий нэр томьёо. Verificadores (баримт шалгагчид) мэдэгдлийг шалгадаг.\n\nАсуух асуулт: ¿Quién lo publica? (Хэн нийтэлсэн бэ?) ¿Cuál es la fuente original? (Анхны эх сурвалж юу вэ?) ¿Está fechado? (Огноотой юу?) ¿Lo confirman otros medios? (Бусад хэвлэл баталж байна уу?) ¿Busca provocar indignación? (Уур хилэн төрүүлэхийг зорьж байна уу?)\n\nМэдээлэл дамжуулах үйл үг зай барина: según fuentes oficiales…, el ministro habría declarado… (цуурхлын condicional — «мэдээллээр бол»), presuntamente (сэжиглэгдэж буй). Энэ condicional сэтгүүл зүйд түгээмэл боловч зарим хэв маягийн гарын авлага хэрэглэхгүй байхыг зөвлөдөг.",
      ),
    ],
    [
      ["el bulo", "эль було", "hoax, false story", "худал мэдээ"],
      ["la fuente", "ла фуэнтэ", "source", "эх сурвалж"],
      ["verificar", "вэрификар", "to verify", "шалгах, баталгаажуулах"],
      ["presuntamente", "прэсунтамэнтэ", "allegedly", "сэжиглэгдэж буй"],
      ["la polarización", "ла поларисасион", "polarisation", "туйлшрал"],
      ["la indignación", "ла индигнасион", "outrage", "уур хилэн"],
    ],
    [
      ["Antes de compartir una noticia, verifica la fuente.", "антэс дэ компартир уна нотисиа, вэрифика ла фуэнтэ", "Мэдээ хуваалцахаасаа өмнө эх сурвалжийг шалга."],
      ["El acusado habría recibido dinero de la empresa.", "эль акусадо абриа рэсибидо динэро дэ ла эмпрэса", "Яллагдагч компаниас мөнгө авсан гэх мэдээлэл байна."],
      ["Ese mensaje es un bulo que circula desde hace años.", "эсэ мэнсахэ эс ун було кэ сиркула дэсдэ асэ аньос", "Тэр мессеж олон жилийн турш тархаж буй худал мэдээ."],
    ],
    [
      ["Un bulo is…", "Un bulo бол…", ["a hoax or false story", "a newspaper", "a fact-checker", "a headline"], 0],
      ["“El ministro habría declarado…” suggests…", "«El ministro habría declarado…» нь… -г илтгэнэ", ["the information is not confirmed", "the minister will speak", "the minister must speak", "it is certainly true"], 0],
      ["Presuntamente means…", "Presuntamente гэдэг нь…", ["allegedly", "presently", "proudly", "certainly"], 0],
      ["A good first question about a news item is…", "Мэдээний талаарх эхний сайн асуулт…", ["¿Cuál es la fuente original?", "¿Cuántos likes tiene?", "¿Me gusta la foto?", "¿Es divertido?"], 0],
    ],
  ),
  L(
    "sc1-debatir-con-matices",
    ["Debating with nuance", "Нарийн ялгаатай мэтгэлцэх"],
    ["Partial agreement, no es que… sino que, and conceding a point.", "Хэсэгчлэн зөвшөөрөх, no es que… sino que, нэг санааг хүлээн зөвшөөрөх."],
    22,
    [
      T(
        "Shades of agreement",
        "Зөвшөөрлийн түвшин",
        "• Full: Estoy totalmente de acuerdo. / Comparto plenamente su opinión.\n• Partial: Estoy de acuerdo en parte. / Tiene razón hasta cierto punto. / En eso le doy la razón, pero…\n• Doubt: No lo veo tan claro. / Tengo mis dudas.\n• Disagreement: No comparto esa opinión. / Discrepo. / Lo que no me convence es…\n\nNo es que… sino que… corrects a wrong interpretation. The first part takes the subjunctive: No es que no quiera ayudarte, sino que no tengo tiempo.\n\nConceding to win: Es cierto que…, pero no es menos cierto que… / Admito que…; ahora bien,…",
        "• Бүрэн: Estoy totalmente de acuerdo. / Comparto plenamente su opinión.\n• Хэсэгчлэн: Estoy de acuerdo en parte. / Tiene razón hasta cierto punto. / En eso le doy la razón, pero…\n• Эргэлзээ: No lo veo tan claro. / Tengo mis dudas.\n• Санал зөрөх: No comparto esa opinión. / Discrepo. / Lo que no me convence es…\n\nNo es que… sino que… буруу тайлбарыг засна. Эхний хэсэг subjuntivo авна: No es que no quiera ayudarte, sino que no tengo tiempo (Чамд туслахыг хүсэхгүй байгаа юм биш, зүгээр цаг алга).\n\nЯлахын тулд буулт хийх: Es cierto que…, pero no es menos cierto que… / Admito que…; ahora bien,…",
      ),
    ],
    [
      ["discrepar", "дискрэпар", "to disagree", "санал зөрөх"],
      ["hasta cierto punto", "аста сиэрто пунто", "to some extent", "тодорхой хэмжээгээр"],
      ["convencer", "конвэнсэр", "to convince", "итгүүлэх"],
      ["admitir", "адмитир", "to admit", "хүлээн зөвшөөрөх"],
      ["ahora bien", "аора биэн", "however, that said", "гэхдээ"],
      ["el matiz", "эль матис", "nuance", "нарийн ялгаа"],
    ],
    [
      ["Tiene razón hasta cierto punto, pero olvida los costes.", "тиэнэ разон аста сиэрто пунто, пэро ольвида лос костэс", "Та тодорхой хэмжээгээр зөв, гэхдээ зардлыг мартаж байна."],
      ["No es que esté en contra, sino que necesito más datos.", "но эс кэ эстэ эн контра, сино кэ нэсэсито мас датос", "Би эсрэг байгаа юм биш, зүгээр илүү өгөгдөл хэрэгтэй байна."],
      ["Admito que el plan tiene ventajas; ahora bien, es muy caro.", "адмито кэ эль план тиэнэ вэнтахас; аора биэн, эс муй каро", "Төлөвлөгөө давуу талтайг хүлээн зөвшөөрч байна; гэхдээ маш үнэтэй."],
    ],
    [
      ["No es que no ___ (querer) ayudarte…", "No es que no ___ (querer) ayudarte…", ["quiera", "quiero", "querré", "quería"], 0],
      ["Discrepo means…", "Discrepo гэдэг нь…", ["I disagree", "I agree", "I describe", "I discover"], 0],
      ["Hasta cierto punto means…", "Hasta cierto punto гэдэг нь…", ["to some extent", "at a certain place", "until the end", "certainly"], 0],
      ["A partial agreement is…", "Хэсэгчлэн зөвшөөрөх нь…", ["En eso le doy la razón, pero…", "Discrepo totalmente.", "Comparto plenamente su opinión.", "No sé nada."], 0],
    ],
  ),
];

/* ───────────── Module 5: History and memory ───────────── */

const m5 = [
  L(
    "sc1-al-andalus-y-1492",
    ["Al-Andalus and 1492", "Аль-Андалус ба 1492 он"],
    ["Eight centuries of Muslim Iberia and the year that changed everything.", "Мусульман Ибери дэх найман зуун, бүхнийг өөрчилсөн он."],
    23,
    [
      T(
        "Al-Andalus",
        "Аль-Андалус",
        "In 711 Muslim armies crossed from North Africa and within a few years ruled most of the Iberian Peninsula, which they called al-Ándalus. Córdoba became one of the largest and most learned cities in Europe in the 10th century. Christian kingdoms in the north slowly advanced in what later historians called the Reconquista — a term now debated, because the process lasted nearly eight centuries and included long periods of coexistence and trade.\n\nArabic left thousands of words in Spanish, many beginning with al-: aceite, azúcar, almohada, alcalde, ojalá (from “if God wills”).",
        "711 онд мусульман цэрэг Хойд Африкаас гаталж, хэдхэн жилийн дотор Иберийн хойгийн ихэнхийг эзэлж, түүнийг al-Ándalus гэж нэрлэсэн. X зуунд Кордоба Европын хамгийн том, эрдэмтэй хотуудын нэг болсон. Хойд зүгийн христийн хаант улсууд аажмаар урагшилсныг хожмын түүхчид Reconquista гэж нэрлэсэн — энэ нэр томьёо одоо маргаантай, учир нь үйл явц бараг найман зуун жил үргэлжилж, урт хугацааны зэрэгцэн амьдрал, худалдааг багтаасан.\n\nАраб хэл испани хэлэнд мянга мянган үг үлдээсэн бөгөөд олонх нь al--аар эхэлдэг: aceite (тос), azúcar (элсэн чихэр), almohada (дэр), alcalde (хотын дарга), ojalá («бурхан хүсвэл»-ээс).",
      ),
      T(
        "1492",
        "1492 он",
        "In 1492 the Catholic Monarchs, Isabel and Fernando, took Granada, the last Muslim kingdom; ordered the expulsion of Jews who would not convert (the Alhambra Decree); and funded Columbus's voyage, which reached the Caribbean in October. In the same year Antonio de Nebrija published the first grammar of Castilian, telling the queen that “language was always the companion of empire”.",
        "1492 онд Католик хаад Исабель, Фернандо нар сүүлчийн мусульман хаант улс Гранадаг эзэлж, шашнаа өөрчлөхгүй еврейчүүдийг хөөх тушаал (Альгамбрын зарлиг) гаргаж, 10-р сард Карибын тэнгист хүрсэн Колумбын аяллыг санхүүжүүлсэн. Мөн онд Антонио де Небриха кастиль хэлний анхны дүрмийг хэвлүүлж, хатанд «хэл үргэлж эзэнт гүрний хань байсаар ирсэн» гэж бичсэн.",
      ),
    ],
    [
      ["al-Ándalus", "аль-андалус", "Muslim Iberia", "Мусульман Ибери"],
      ["la Reconquista", "ла рэконкиста", "the Reconquest", "Дахин эзлэлт"],
      ["la convivencia", "ла конвивэнсиа", "coexistence", "зэрэгцэн амьдрал"],
      ["la expulsión", "ла экспульсион", "expulsion", "хөөн гаргалт"],
      ["los Reyes Católicos", "лос рэес католикос", "the Catholic Monarchs", "Католик хаад"],
      ["ojalá", "охала", "I hope, if only", "болоосой"],
    ],
    [
      ["Córdoba fue una de las grandes ciudades de Europa en el siglo X.", "кордоба фуэ уна дэ лас грандэс сиудадэс дэ эуропа эн эль сигло диэс", "Кордоба X зуунд Европын томоохон хотуудын нэг байв."],
      ["En 1492 cayó Granada, el último reino musulmán.", "эн миль куатросиэнтос новэнта и дос кайо гранада, эль ультимо рэйно мусульман", "1492 онд сүүлчийн мусульман хаант улс Гранада унав."],
      ["Muchas palabras españolas vienen del árabe.", "мучас палабрас эспаньолас виэнэн дэль арабэ", "Испани олон үг араб хэлнээс гаралтай."],
    ],
    [
      ["Muslim armies first crossed into Iberia in…", "Мусульман цэрэг Иберид анх… онд орсон", ["711", "1492", "1212", "1000"], 0],
      ["Which word comes from Arabic?", "Аль үг араб хэлнээс гаралтай вэ?", ["aceite", "mesa", "casa", "perro"], 0],
      ["In 1492 Nebrija published…", "1492 онд Небриха… хэвлүүлсэн", ["the first Castilian grammar", "the Quijote", "the first dictionary of Latin", "a map of America"], 0],
      ["The term Reconquista is debated because…", "Reconquista нэр томьёо маргаантай нь…", ["the process lasted centuries and included coexistence", "it was invented in 2000", "it was only one battle", "it happened in America"], 0],
    ],
  ),
  L(
    "sc1-conquista-e-independencias",
    ["Conquest and independence in the Americas", "Америк тивийн эзлэлт ба тусгаар тогтнол"],
    ["Tenochtitlan, Cuzco, Bolívar and the language of the encounter.", "Теночтитлан, Куско, Боливар ба «уулзалт»-ын хэл."],
    23,
    [
      T(
        "Conquest",
        "Эзлэлт",
        "Hernán Cortés reached Mexico in 1519; Tenochtitlan, the Aztec (Mexica) capital, fell in 1521 after a siege in which tens of thousands of indigenous allies fought with the Spanish and smallpox had killed many defenders. Francisco Pizarro captured the Inca ruler Atahualpa at Cajamarca in 1532. Disease, war and forced labour caused a catastrophic fall in the indigenous population in the following century.\n\nWords matter: “descubrimiento”, “encuentro de dos mundos”, “conquista” and “invasión” all describe 1492 and after, from very different points of view. A C1 speaker should recognise the stance behind each.",
        "Эрнан Кортес 1519 онд Мексикт хүрсэн; ацтек (мешика)-ийн нийслэл Теночтитлан 1521 онд бүслэлтийн дараа унасан бөгөөд тэр бүслэлтэд олон арван мянган уугуул холбоотон испаничуудтай хамт тулалдаж, салхин цэцэг олон хамгаалагчийг хөнөөсөн байв. Франсиско Писарро 1532 онд Кахамаркад инкийн захирагч Атауальпаг олзолсон. Өвчин, дайн, албадан хөдөлмөр дараагийн зуунд уугуул хүн амыг сүйрлийн хэмжээнд цөөрүүлсэн.\n\nҮг чухал: «descubrimiento» (нээлт), «encuentro de dos mundos» (хоёр ертөнцийн уулзалт), «conquista» (эзлэлт), «invasión» (түрэмгийлэл) бүгд 1492 он ба түүнээс хойшхийг огт өөр өнцгөөс тодорхойлдог. C1 түвшний хүн үг бүрийн цаадах байр суурийг таньж чаддаг байх ёстой.",
      ),
      T(
        "Independence",
        "Тусгаар тогтнол",
        "Between about 1810 and 1825 most of Spanish America became independent. Simón Bolívar led campaigns in the north (Venezuela, Colombia, Ecuador, Peru, Bolivia — named after him); José de San Martín crossed the Andes to free Chile and helped free Peru. Mexico's war began with Miguel Hidalgo's Grito de Dolores in 1810. Cuba and Puerto Rico remained Spanish until 1898.",
        "Ойролцоогоор 1810–1825 оны хооронд Испанийн Америкийн ихэнх нь тусгаар тогтносон. Симон Боливар хойд зүгт (Венесуэл, Колумб, Эквадор, Перу, түүний нэрээр нэрлэгдсэн Боливи) аян дайн удирдсан; Хосе де Сан Мартин Андын нурууг давж Чилийг чөлөөлж, Перуг чөлөөлөхөд тусалсан. Мексикийн дайн 1810 онд Мигель Идальгогийн Grito de Dolores (Долоресын уриа)-оор эхэлсэн. Куба, Пуэрто-Рико 1898 он хүртэл Испанийн мэдэлд байв.",
      ),
    ],
    [
      ["la conquista", "ла конкиста", "conquest", "эзлэлт"],
      ["el virreinato", "эль вирэйнато", "viceroyalty", "дэд хаант улс"],
      ["indígena", "индихэна", "indigenous", "уугуул"],
      ["la viruela", "ла вируэла", "smallpox", "салхин цэцэг"],
      ["la independencia", "ла индэпэндэнсиа", "independence", "тусгаар тогтнол"],
      ["el libertador", "эль либэртадор", "liberator", "чөлөөлөгч"],
    ],
    [
      ["Tenochtitlan cayó en 1521 tras un largo asedio.", "тэночтитлан кайо эн миль кинъентос вэйнтиуно трас ун ларго асэдио", "Теночтитлан урт бүслэлтийн дараа 1521 онд унасан."],
      ["Bolivia lleva el nombre de Simón Bolívar.", "боливиа льева эль номбрэ дэ симон боливар", "Боливи Симон Боливарын нэрийг авсан."],
      ["Cada término refleja un punto de vista distinto.", "када тэрмино рэфлэха ун пунто дэ виста дистинто", "Нэр томьёо бүр өөр өөр үзэл бодлыг тусгадаг."],
    ],
    [
      ["Tenochtitlan fell in…", "Теночтитлан… онд унасан", ["1521", "1492", "1810", "1898"], 0],
      ["Which country is named after Bolívar?", "Аль улс Боливарын нэрээр нэрлэгдсэн бэ?", ["Bolivia", "Venezuela", "Colombia", "Peru"], 0],
      ["Cuba remained Spanish until…", "Куба… он хүртэл Испанийн мэдэлд байсан", ["1898", "1825", "1810", "1975"], 0],
      ["“Encuentro de dos mundos” and “invasión” differ in…", "«Encuentro de dos mundos» ба «invasión» нь… ялгаатай", ["point of view", "date", "place", "language"], 0],
    ],
  ),
  L(
    "sc1-guerra-civil-y-transicion",
    ["Civil war, dictatorship and transition", "Иргэний дайн, дарангуйлал ба шилжилт"],
    ["Spain from 1936 to 1978 — and the debate about memory.", "1936–1978 оны Испани ба ой санамжийн маргаан."],
    23,
    [
      T(
        "1936–1978",
        "1936–1978",
        "In July 1936 part of the army rose against the elected government of the Second Republic. The Civil War (1936–1939) ended with the victory of General Francisco Franco, who ruled as dictator until his death in 1975. Hundreds of thousands died in the war and the repression that followed, and many fled into exile, including to Mexico.\n\nAfter 1975 came the Transición: King Juan Carlos I, political reform, free elections in 1977, and the Constitution of 1978. An attempted coup on 23 February 1981 (el 23-F) failed.\n\nThe 1977 amnesty helped the transition but left crimes unexamined. The Ley de Memoria Histórica (2007) and the Ley de Memoria Democrática (2022) deal with victims, mass graves and symbols — a debate that still divides opinion.",
        "1936 оны 7-р сард армийн нэг хэсэг Хоёрдугаар Бүгд Найрамдах Улсын сонгогдсон засгийн газрын эсрэг босов. Иргэний дайн (1936–1939) генерал Франсиско Франкогийн ялалтаар дуусч, тэрээр 1975 онд нас барах хүртлээ дарангуйлагчаар засаглав. Дайн, түүний дараах хэлмэгдүүлэлтэд хэдэн зуун мянган хүн амь үрэгдэж, олон хүн цөллөгт, тэр дундаа Мексик рүү дүрвэсэн.\n\n1975 оноос хойш Transición (шилжилт) эхэлсэн: Хаан Хуан Карлос I, улс төрийн шинэчлэл, 1977 оны чөлөөт сонгууль, 1978 оны Үндсэн хууль. 1981 оны 2-р сарын 23-ны төрийн эргэлт хийх оролдлого (el 23-F) бүтэлгүйтсэн.\n\n1977 оны өршөөл шилжилтэд тусалсан ч гэмт хэргийг шалгалгүй үлдээсэн. Ley de Memoria Histórica (2007), Ley de Memoria Democrática (2022) хуулиуд хохирогчид, олноор булсан булш, бэлгэ тэмдгийн асуудлыг зохицуулдаг — энэ маргаан одоо ч санал бодлыг хуваасаар байна.",
      ),
      N("Mongolia also has a history of memory: the political repressions of the late 1930s were officially recognised after 1990, and a museum in Ulaanbaatar remembers the victims.", "Монголд ч ой санамжийн түүх бий: 1930-аад оны сүүлчийн улс төрийн хэлмэгдүүлэлтийг 1990 оноос хойш албан ёсоор хүлээн зөвшөөрч, Улаанбаатарт хохирогчдын дурсгалд зориулсан музей бий."),
    ],
    [
      ["la guerra civil", "ла гэрра сивиль", "civil war", "иргэний дайн"],
      ["la dictadura", "ла диктадура", "dictatorship", "дарангуйлал"],
      ["el exilio", "эль эксилио", "exile", "цөллөг"],
      ["la Transición", "ла трансисион", "the (Spanish) Transition", "(Испанийн) Шилжилт"],
      ["el golpe de Estado", "эль гольпэ дэ эстадо", "coup d'état", "төрийн эргэлт"],
      ["la fosa común", "ла фоса комун", "mass grave", "олноор булсан булш"],
    ],
    [
      ["La Guerra Civil duró de 1936 a 1939.", "ла гэрра сивиль дуро дэ миль новэсиэнтос трэйнта и сэйс а миль новэсиэнтос трэйнта и нуэвэ", "Иргэний дайн 1936-аас 1939 он хүртэл үргэлжилсэн."],
      ["Muchos republicanos se exiliaron en México.", "мучос рэпубликанос сэ эксилиарон эн мэхико", "Олон бүгд найрамдахчид Мексикт цөллөгдсөн."],
      ["El golpe del 23-F fracasó.", "эль гольпэ дэль вэйнтитрэс эфэ фракасо", "2-р сарын 23-ны эргэлт бүтэлгүйтсэн."],
    ],
    [
      ["Franco ruled Spain until…", "Франко Испанийг… он хүртэл захирсан", ["1975", "1939", "1981", "1992"], 0],
      ["El 23-F was…", "El 23-F бол…", ["a failed coup attempt in 1981", "the 1978 constitution", "the start of the Civil War", "a football match"], 0],
      ["The first free elections after Franco were in…", "Франкогийн дараах анхны чөлөөт сонгууль… онд болсон", ["1977", "1975", "1986", "1936"], 0],
      ["La fosa común is…", "La fosa común бол…", ["a mass grave", "a public park", "a shared flat", "a trench"], 0],
    ],
  ),
  L(
    "sc1-dictaduras-del-cono-sur",
    ["Dictatorships in the Southern Cone", "Өмнөд Конусын дарангуйлал"],
    ["Chile, Argentina and the language of human rights.", "Чили, Аргентин ба хүний эрхийн хэл."],
    22,
    [
      T(
        "Chile and Argentina",
        "Чили ба Аргентин",
        "On 11 September 1973 a military coup in Chile overthrew President Salvador Allende; General Augusto Pinochet ruled until 1990, after losing a plebiscite in 1988. In Argentina a military junta governed from 1976 to 1983. Thousands of people were “disappeared” (desaparecidos) — abducted and killed by the state without trace.\n\nFrom 1977 the Madres de Plaza de Mayo marched every week in Buenos Aires asking where their children were. After democracy returned, Argentina's CONADEP commission published the report Nunca más (1984), and the junta leaders were tried in 1985.\n\nNote the grammar: desaparecer is normally intransitive, but in this context people say “lo desaparecieron” — a transitive use that itself denounces the crime.",
        "1973 оны 9-р сарын 11-нд Чилид цэргийн эргэлт ерөнхийлөгч Сальвадор Альендег түлхэн унагасан; генерал Аугусто Пиночет 1988 оны бүх нийтийн санал асуулгад ялагдсаны дараа 1990 он хүртэл засаглав. Аргентинд 1976–1983 онд цэргийн хунта засаглав. Мянга мянган хүн «алга болгогдсон» (desaparecidos) — төр тэднийг хулгайлж, ул мөргүй хөнөөсөн.\n\n1977 оноос Madres de Plaza de Mayo (Майн талбайн эхчүүд) Буэнос-Айрест долоо хоног бүр жагсаж, хүүхдүүд нь хаана байгааг асуусаар байв. Ардчилал сэргэсний дараа Аргентины CONADEP комисс Nunca más («Дахиж хэзээ ч үгүй», 1984) тайланг нийтэлж, хунтагийн удирдагчдыг 1985 онд шүүсэн.\n\nДүрмийг анхаар: desaparecer ихэвчлэн тусах биш үйл үг боловч энэ утгаар «lo desaparecieron» (түүнийг алга болгосон) гэж хэлдэг — гэмт хэргийг илчилсэн тусах хэрэглээ.",
      ),
    ],
    [
      ["el golpe militar", "эль гольпэ милитар", "military coup", "цэргийн эргэлт"],
      ["la junta", "ла хунта", "junta", "хунта"],
      ["los desaparecidos", "лос дэсапарэсидос", "the disappeared", "алга болгогдсон хүмүүс"],
      ["el plebiscito", "эль плэбисито", "plebiscite", "бүх нийтийн санал асуулга"],
      ["los derechos humanos", "лос дэрэчос уманос", "human rights", "хүний эрх"],
      ["juzgar", "хусгар", "to try, judge", "шүүх"],
    ],
    [
      ["El golpe de 1973 derrocó a Salvador Allende.", "эль гольпэ дэ миль новэсиэнтос сэтэнта и трэс дэрроко а сальвадор альендэ", "1973 оны эргэлт Сальвадор Альендег унагасан."],
      ["Las Madres de Plaza de Mayo exigían saber la verdad.", "лас мадрэс дэ пласа дэ майо эксихиан сабэр ла вэрдад", "Майн талбайн эхчүүд үнэнийг мэдэхийг шаарддаг байв."],
      ["El informe se tituló Nunca más.", "эль информэ сэ титуло нунка мас", "Тайланг «Дахиж хэзээ ч үгүй» гэж нэрлэсэн."],
    ],
    [
      ["The Chilean coup took place on…", "Чилийн эргэлт… болсон", ["11 September 1973", "23 February 1981", "1 January 1959", "18 July 1936"], 0],
      ["Los desaparecidos were…", "Los desaparecidos бол…", ["people abducted and killed by the state", "exiles in Europe", "missing tourists", "soldiers"], 0],
      ["Nunca más is…", "Nunca más бол…", ["Argentina's 1984 report on the disappeared", "a Chilean song", "a law of 2007", "a newspaper"], 0],
      ["Pinochet left power after losing…", "Пиночет… ялагдсаны дараа засгаас буусан", ["a plebiscite", "a war", "a football final", "a coup"], 0],
    ],
  ),
  L(
    "sc1-lectura-memoria",
    ["Reading: Can a country forget?", "Уншлага: Улс орон мартаж чадах уу?"],
    ["An essay on memory, with exam-style questions.", "Ой санамжийн тухай эссэ, шалгалтын маягийн асуулттай."],
    25,
    [
      T(
        "Texto",
        "Эх бичвэр",
        "(Written for this course.)\n\n«Durante décadas se dijo que, para convivir, era necesario olvidar. La transición española se construyó en parte sobre ese silencio, y muchos de sus protagonistas lo defendieron como un precio razonable por la paz. Sin embargo, el olvido impuesto no borra el dolor: lo aplaza. Los nietos de quienes callaron han empezado a hacer preguntas que sus abuelos nunca se atrevieron a formular.\n\nRecordar no significa reabrir heridas, sino reconocer que existen. Ahora bien, la memoria también puede convertirse en arma política si cada bando solo recuerda a sus propias víctimas. De ahí que muchos historiadores insistan en distinguir entre memoria, que es plural y emocional, e historia, que aspira a ser verificable.\n\nTal vez la pregunta no sea si un país debe recordar, sino cómo hacerlo sin que el pasado vuelva a dividirlo.»",
        "(Энэ сургалтад зориулж бичсэн.)\n\nТовч утга: Олон арван жилийн турш хамт амьдрахын тулд мартах хэрэгтэй гэж ярьдаг байв. Испанийн шилжилт хэсэгчлэн тэр чимээгүй байдал дээр баригдсан. Гэвч албадан мартуулах нь өвдөлтийг арилгахгүй, хойшлуулдаг. Дурсах нь шархыг дахин нээх биш, байгааг нь хүлээн зөвшөөрөх явдал. Гэхдээ тал бүр зөвхөн өөрийн хохирогчдыг дурсвал ой санамж улс төрийн зэвсэг болж болно. Тиймээс түүхчид олон талт, сэтгэл хөдлөлтэй ой санамж, баталгаажуулж болох түүх хоёрыг ялгадаг. Асуулт нь улс орон дурсах эсэх биш, харин өнгөрсөн дахин хуваахгүйгээр хэрхэн дурсах вэ гэдэгт байж магадгүй.",
      ),
    ],
    [
      ["el olvido", "эль ольвидо", "forgetting, oblivion", "мартагдал"],
      ["aplazar", "апласар", "to postpone", "хойшлуулах"],
      ["atreverse a", "атрэвэрсэ а", "to dare to", "зориглох"],
      ["la herida", "ла эрида", "wound", "шарх"],
      ["el bando", "эль бандо", "side, faction", "тал, фракц"],
      ["aspirar a", "аспирар а", "to aspire to", "зорих"],
    ],
    [
      ["El olvido impuesto no borra el dolor: lo aplaza.", "эль ольвидо импуэсто но борра эль долор: ло апласа", "Албадан мартуулах нь өвдөлтийг арилгадаггүй, хойшлуулдаг."],
      ["Recordar no significa reabrir heridas.", "рэкордар но сигнифика рэабрир эридас", "Дурсах нь шархыг дахин нээх гэсэн үг биш."],
      ["Tal vez la pregunta no sea si recordar, sino cómo.", "таль вэс ла прэгунта но сэа си рэкордар, сино комо", "Асуулт нь дурсах эсэх биш, хэрхэн дурсах вэ гэдэг байж магадгүй."],
    ],
    [
      ["According to the author, imposed forgetting…", "Зохиогчийн үзэж байгаагаар албадан мартуулах нь…", ["postpones the pain", "heals the pain", "is always necessary", "creates peace forever"], 0],
      ["The author distinguishes memory from history because history…", "Зохиогч ой санамжийг түүхээс ялгадаг нь түүх…", ["aims to be verifiable", "is more emotional", "belongs to one side", "is shorter"], 0],
      ["The risk mentioned is that memory becomes…", "Дурдсан эрсдэл нь ой санамж… болох", ["a political weapon", "a museum", "a school subject", "a novel"], 0],
      ["“De ahí que… insistan” uses the subjunctive because…", "«De ahí que… insistan» subjuntivo авсан нь…", ["de ahí que always takes it", "it is a question", "it is the future", "it is a wish"], 0],
    ],
  ),
];

export const spanishC1Part4: Module[] = [
  mod(4, "sociedad-y-politica", bi("Society and politics", "Нийгэм ба улс төр"), bi("Political systems, migration, work and inequality, media and debating with nuance.", "Улс төрийн тогтолцоо, шилжилт хөдөлгөөн, ажил ба тэгш бус байдал, хэвлэл мэдээлэл, нарийн мэтгэлцээн."), m4),
  mod(5, "historia-y-memoria", bi("History and memory", "Түүх ба ой санамж"), bi("Al-Andalus and 1492, conquest and independence, Spain 1936–1978, the Southern Cone and an essay on memory.", "Аль-Андалус ба 1492, эзлэлт ба тусгаар тогтнол, Испани 1936–1978, Өмнөд Конус, ой санамжийн эссэ."), m5),
];
