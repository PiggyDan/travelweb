import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C2 (Mastery, Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom level), modules 1–2, for Mongolian speakers.
 * To be checked by a German teacher. The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 1: History and layers of the language ───────────── */

const m1 = [
  L(
    "gc2-sprachgeschichte",
    ["From Old High German to today", "Эртний дээд германаас өнөөг хүртэл"],
    ["The stages of German and the sound shift that separated it from English.", "Герман хэлний үе шат, түүнийг англи хэлнээс салгасан авианы шилжилт."],
    30,
    [
      T(
        "Stages of the language",
        "Хэлний үе шатууд",
        "German belongs to the West Germanic branch of the Indo-European languages, together with English, Dutch, Frisian and Yiddish.\n• Althochdeutsch (Old High German, about 750–1050): monastery texts, the „Merseburger Zaubersprüche“, the „Hildebrandslied“.\n• Mittelhochdeutsch (Middle High German, 1050–1350): the courtly literature of the knights — the „Nibelungenlied“, the love poetry (Minnesang) of Walther von der Vogelweide.\n• Frühneuhochdeutsch (Early New High German, 1350–1650): printing (Gutenberg, Mainz, around 1450) and Luther's Bible.\n• Neuhochdeutsch (New High German, from 1650): grammars and dictionaries create a common written standard; in the 19th century the Duden (1880) standardises spelling.",
        "Герман хэл нь англи, голланд, фриз, идиш хэлний хамт Энэтхэг-Европын хэлний Баруун Германы салбарт хамаардаг.\n• Althochdeutsch (Эртний дээд герман, ойролцоогоор 750–1050): хийдийн бичвэр, „Merseburger Zaubersprüche“ (Мерзебургийн шившлэг), „Hildebrandslied“ (Хильдебрандын дуу).\n• Mittelhochdeutsch (Дундад дээд герман, 1050–1350): баатар хүлэгчдийн ордны уран зохиол — „Nibelungenlied“ (Нибелунгийн дуулал), Вальтер фон дер Фогельвайдегийн хайрын яруу найраг (Minnesang).\n• Frühneuhochdeutsch (Эртний шинэ дээд герман, 1350–1650): хэвлэл (Гутенберг, Майнц, 1450 орчим), Лютерийн Библи.\n• Neuhochdeutsch (Шинэ дээд герман, 1650 оноос): хэл зүй, толь бичиг нийтлэг бичгийн стандартыг бий болгож, XIX зуунд Duden (1880) үсгийн дүрмийг стандартчилсан.",
      ),
      T(
        "The High German consonant shift",
        "Дээд германы гийгүүлэгчийн шилжилт",
        "Why is English „water“ German „Wasser“, „apple“ „Apfel“, „ten“ „zehn“? Around the 6th–8th centuries the southern German dialects went through the zweite Lautverschiebung (second sound shift):\n• p → pf / ff: apple → Apfel, pepper → Pfeffer, ship → Schiff\n• t → z / ss: ten → zehn, water → Wasser, eat → essen\n• k → ch: make → machen, book → Buch\n\nThe northern dialects (Low German, and English and Dutch) did not take part. That is why „Platt“ says „Water“ and „maken“. The line that separates them, the Benrather Linie, runs roughly from Düsseldorf to Berlin.\n\nKnowing this rule lets you guess hundreds of words if you know English.",
        "Яагаад англи „water“ германаар „Wasser“, „apple“ „Apfel“, „ten“ „zehn“ вэ? VI–VIII зууны орчимд өмнөд германы аялгууд zweite Lautverschiebung (хоёрдугаар авианы шилжилт)-ийг туулсан:\n• p → pf / ff: apple → Apfel, pepper → Pfeffer, ship → Schiff\n• t → z / ss: ten → zehn, water → Wasser, eat → essen\n• k → ch: make → machen, book → Buch\n\nХойд нутгийн аялгууд (Доод герман, мөн англи, голланд) оролцоогүй. Тиймээс „Platt“ „Water“, „maken“ гэдэг. Тэднийг тусгаарлах шугам Бенратын шугам (Benrather Linie) ойролцоогоор Дюссельдорфоос Берлин хүртэл үргэлжилдэг.\n\nЭнэ дүрмийг мэдвэл англи хэл мэддэг бол олон зуун үгийг таах боломжтой.",
      ),
      N("„Hoch“ in Hochdeutsch originally meant the geographically high south (the mountains), not „better“ German.", "Hochdeutsch дахь „hoch“ нь анх „илүү сайн“ герман хэл биш, газар зүйн хувьд өндөр өмнөд нутгийг (уулсыг) илэрхийлдэг байв."),
    ],
    [
      ["das Althochdeutsch", "дас альтхоохдойч", "Old High German", "эртний дээд герман хэл"],
      ["die Lautverschiebung", "ди лаутфэршиибунг", "sound shift", "авианы шилжилт"],
      ["der Buchdruck", "дэр буухдрук", "printing", "ном хэвлэл"],
      ["die Mundart", "ди мунтаарт", "dialect", "аялга"],
      ["verwandt", "фэрвант", "related", "төрөл, ураг"],
      ["die Schriftsprache", "ди шрифтшпраахэ", "written language", "бичгийн хэл"],
    ],
    [
      ["Deutsch und Englisch sind eng miteinander verwandt.", "дойч унт энглиш зинт энг митайнандэр фэрвант", "Герман, англи хэл хоорондоо ойр төрөл."],
      ["Gutenberg erfand um 1450 den Buchdruck mit beweglichen Lettern.", "гуутэнбэрк эрфант ум фирцээнхундэртфүнфцих дээн буухдрук мит бэвээклихэн лэттэрн", "Гутенберг 1450 орчимд хөдлөх үсэгт хэвлэлийг зохион бүтээсэн."],
      ["Aus „water“ wurde im Süden „Wasser“.", "аус воотэр вурдэ им зүүдэн вассэр", "Өмнөд нутагт „water“ нь „Wasser“ болсон."],
      ["Das Nibelungenlied ist in Mittelhochdeutsch geschrieben.", "дас ниибэлунгэнлиит ист ин миттэльхоохдойч гэшриибэн", "Нибелунгийн дууллыг дундад дээд герман хэлээр бичсэн."],
    ],
    [
      ["English „ten“ corresponds to German…", "Англи „ten“ германаар…", ["tehn", "zehn", "dehn", "sehn"], 1],
      ["The „Nibelungenlied“ belongs to…", "„Nibelungenlied“ аль үед хамаарах вэ?", ["Old High German", "Middle High German", "Early New High German", "modern German"], 1],
      ["„Hochdeutsch“ originally referred to…", "„Hochdeutsch“ анх юуг илэрхийлж байсан бэ?", ["better German", "the high south", "loud German", "old German"], 1],
      ["Which areas did NOT take part in the second sound shift?", "Аль нутаг хоёрдугаар авианы шилжилтэд оролцоогүй вэ?", ["the Alps", "the north (Low German)", "Bavaria", "Switzerland"], 1],
    ],
  ),
  L(
    "gc2-luther",
    ["Luther and the making of standard German", "Лютер ба стандарт герман хэлний үүсэл"],
    ["How a Bible translation gave Germans a common language.", "Библийн орчуулга германчуудад хэрхэн нийтлэг хэл өгсөн бэ."],
    30,
    [
      T(
        "„Dem Volk aufs Maul schauen“",
        "„Ард түмний аманд харах“",
        "In 1517 Martin Luther started the Reformation. Hiding in the Wartburg castle, he translated the New Testament from Greek into German in only eleven weeks (1522); the whole Bible followed in 1534.\n\nHis principle, from his „Sendbrief vom Dolmetschen“ (1530): one must „die Mutter im Hause, die Kinder auf der Gassen, den gemeinen Mann auf dem Markt“ ask, „und denselbigen auf das Maul sehen, wie sie reden“ — listen to how ordinary people speak. He chose the language of the Saxon chancery (Meißnisch-Sächsisch), understood in both north and south, and made it vivid and rhythmic.\n\nThanks to printing, his Bible reached hundreds of thousands of readers and became the model for written German.",
        "1517 онд Мартин Лютер Шинэчлэлийг (Reformation) эхлүүлсэн. Вартбургийн шилтгээнд нуугдаж байхдаа Шинэ Гэрээг грекээс герман хэлэнд ердөө арван нэгэн долоо хоногт орчуулсан (1522); бүхэл Библи 1534 онд гарсан.\n\nТүүний „Sendbrief vom Dolmetschen“ (Орчуулгын тухай захидал, 1530)-д буй зарчим: „гэрт байгаа эхээс, гудамжинд байгаа хүүхдүүдээс, зах дээрх энгийн хүнээс“ асууж, „тэдний яаж ярьж байгааг аманд нь харах“ хэрэгтэй — энгийн хүмүүс хэрхэн ярьдгийг сонсох. Тэр хойд, өмнөд нутагт хоёуланд нь ойлгогддог Саксоны тамгын газрын хэлийг (Meißnisch-Sächsisch) сонгож, түүнийг амьд, хэмнэлтэй болгосон.\n\nХэвлэлийн ачаар түүний Библи олон зуун мянган уншигчид хүрч, бичгийн герман хэлний жишиг болсон.",
      ),
      T(
        "Luther's words today",
        "Өнөөгийн Лютерийн үгс",
        "Many everyday words and idioms go back to Luther's Bible:\n• Lückenbüßer (stopgap), Lästermaul (slanderer), Feuereifer (great zeal), Machtwort (word of authority), friedfertig (peaceable).\n• sein Licht unter den Scheffel stellen (to hide one's talents)\n• Perlen vor die Säue werfen (to cast pearls before swine)\n• ein Herz und eine Seele sein (to be inseparable)\n• im Dunkeln tappen (to be in the dark)\n• der Stein des Anstoßes (the bone of contention)\n\nC2 readers notice these biblical echoes in literature, speeches and newspaper headlines.",
        "Өдөр тутмын олон үг, хэлц Лютерийн Библиэс гаралтай:\n• Lückenbüßer (түр нөхөгч), Lästermaul (хов живч), Feuereifer (их зүтгэл), Machtwort (эрх мэдлийн үг), friedfertig (амар тайван).\n• sein Licht unter den Scheffel stellen (авьяасаа нуух; гэрлээ савын доор тавих)\n• Perlen vor die Säue werfen (гахайн өмнө сувд хаях: үнэ цэнийг мэдэхгүй хүнд үнэтэй зүйл өгөх)\n• ein Herz und eine Seele sein (нэг зүрх нэг сэтгэл байх: салшгүй дотно)\n• im Dunkeln tappen (харанхуйд тэмтрэх: юу ч мэдэхгүй байх)\n• der Stein des Anstoßes (маргааны шалтгаан; бүдрүүлэх чулуу)\n\nC2 түвшний уншигчид уран зохиол, илтгэл, сонины гарчгаас эдгээр библийн цуурайг анзаардаг.",
      ),
      N("Luther's „Dolmetschen“ letter is also one of the first texts on translation theory: a good link to module 9 of this course.", "Лютерийн „Dolmetschen“ захидал бол орчуулгын онолын анхны бичвэрүүдийн нэг: энэ сургалтын 9-р бүлэгтэй сайн холбогдоно."),
    ],
    [
      ["die Reformation", "ди рэформациоон", "Reformation", "Шинэчлэл (шашны)"],
      ["die Bibelübersetzung", "ди биибэльүүбэрзэцунг", "Bible translation", "Библийн орчуулга"],
      ["die Kanzlei", "ди канцлай", "chancery", "тамгын газар"],
      ["anschaulich", "аншаулих", "vivid", "тод, дүрслэлтэй"],
      ["der Lückenbüßer", "дэр лүкэнбүүсэр", "stopgap", "түр нөхөгч"],
      ["im Dunkeln tappen", "им дункэльн таппэн", "to be in the dark", "юу ч мэдэхгүй байх"],
    ],
    [
      ["Luther übersetzte das Neue Testament in elf Wochen.", "лутэр үүбэрзэцтэ дас нойэ тэстамэнт ин эльф вохэн", "Лютер Шинэ Гэрээг арван нэгэн долоо хоногт орчуулсан."],
      ["Man muss dem Volk aufs Maul schauen.", "ман мус дэм фольк ауфс мауль шауэн", "Ард түмэн хэрхэн ярьдгийг сонсох хэрэгтэй."],
      ["Die Polizei tappt noch im Dunkeln.", "ди полицай тапт нох им дункэльн", "Цагдаа одоохондоо юу ч мэдэхгүй байна."],
      ["Die beiden sind ein Herz und eine Seele.", "ди байдэн зинт айн хэрц унт айнэ зээлэ", "Тэр хоёр салшгүй дотно."],
    ],
    [
      ["Luther translated the New Testament while hiding in…", "Лютер Шинэ Гэрээг хаана нуугдаж байхдаа орчуулсан бэ?", ["Neuschwanstein", "the Wartburg", "Rome", "Wittenberg prison"], 1],
      ["„dem Volk aufs Maul schauen“ means…", "„dem Volk aufs Maul schauen“ гэдэг нь…", ["to listen to how ordinary people speak", "to look at people's teeth", "to criticise the people", "to feed people"], 0],
      ["„im Dunkeln tappen“ means…", "„im Dunkeln tappen“ гэдэг нь…", ["to dance at night", "to have no clue", "to sleep", "to steal"], 1],
      ["Which technology spread Luther's Bible?", "Ямар технологи Лютерийн Библийг түгээсэн бэ?", ["radio", "printing", "the telegraph", "television"], 1],
    ],
  ),
  L(
    "gc2-lehnwoerter",
    ["Layers of vocabulary: loanwords", "Үгсийн сангийн давхарга: харь үг"],
    ["Latin, French, English — and words from the steppe.", "Латин, франц, англи — мөн тал нутгаас ирсэн үгс."],
    30,
    [
      T(
        "Waves of borrowing",
        "Харь үгийн давалгаа",
        "• Latin (Roman times and the Middle Ages): Mauer (murus), Fenster (fenestra), Straße (strata), Wein (vinum), Kloster, Schule, schreiben. These are Lehnwörter: fully adapted.\n• Greek and Latin (science): Philosophie, Demokratie, Analyse, Theorie.\n• French (17th–18th centuries, when the courts spoke French): Möbel, Etage, Friseur, Cousine, Bagage, elegant, Restaurant, Trottoir (still used in Switzerland).\n• Italian (trade, music, banking): Konto, Bank, Risiko, Oper, Tempo.\n• English (since 1945): Computer, Team, Marketing, Fitness.\n\nGerman has also exported words: Kindergarten, Angst, Zeitgeist, Weltanschauung, Wanderlust, Rucksack, Kitsch, Ersatz.",
        "• Латин (Ромын үе, Дундад зуун): Mauer (murus, хана), Fenster (fenestra, цонх), Straße (strata, гудамж), Wein (vinum, дарс), Kloster, Schule, schreiben. Эдгээр нь Lehnwörter: бүрэн шингэсэн.\n• Грек, латин (шинжлэх ухаан): Philosophie, Demokratie, Analyse, Theorie.\n• Франц (XVII–XVIII зуун, ордныхон францаар ярьдаг байхад): Möbel (тавилга), Etage (давхар), Friseur (үсчин), Cousine, Bagage, elegant, Restaurant, Trottoir (Швейцарьт одоо ч хэрэглэдэг).\n• Итали (худалдаа, хөгжим, банк): Konto, Bank, Risiko, Oper, Tempo.\n• Англи (1945 оноос): Computer, Team, Marketing, Fitness.\n\nГерман хэл ч үг экспортолсон: Kindergarten, Angst, Zeitgeist, Weltanschauung, Wanderlust, Rucksack, Kitsch, Ersatz.",
      ),
      T(
        "Words from the steppe",
        "Тал нутгаас ирсэн үгс",
        "Some German words came from Turkic and Mongolian languages, often via Russian, Polish or other languages:\n• die Horde: from Turkic/Mongolian ordu / орд (the camp of a khan; the „Golden Horde“, die Goldene Horde). In German it now means a wild crowd: eine Horde Kinder.\n• der Khan / Chan: ruler.\n• die Jurte: the felt tent (via Russian юрта).\n• der Tatar (and Tatar as raw minced beef, „Tatarbeefsteak“).\n• der Kumys: fermented mare's milk (айраг).\n• der Schamane / Schamanismus: from Tungusic via Russian.\n\nDschingis Khan is known to every German; there was even a German pop group called „Dschinghis Khan“ (1979).",
        "Зарим герман үг турк, монгол хэлнээс ихэвчлэн орос, польш болон бусад хэлээр дамжин ирсэн:\n• die Horde: турк/монгол ordu / орд (хааны өргөө; „Алтан Орд“, die Goldene Horde). Герман хэлэнд одоо зэрлэг олон түмэн гэсэн утгатай: eine Horde Kinder (бөөн хүүхэд).\n• der Khan / Chan: хаан, захирагч.\n• die Jurte: эсгий гэр (орос юрта-аар дамжин).\n• der Tatar (мөн түүхий татсан үхрийн мах, „Tatarbeefsteak“).\n• der Kumys: айраг.\n• der Schamane / Schamanismus: тунгус хэлнээс оросоор дамжин.\n\nЧингис хааныг (Dschingis Khan) герман хүн бүр мэднэ; „Dschinghis Khan“ нэртэй герман поп хамтлаг хүртэл байсан (1979).",
      ),
      N("Lehnwort (fully integrated: Fenster) vs. Fremdwort (still feels foreign: Restaurant, Computer). The boundary moves over time.", "Lehnwort (бүрэн шингэсэн: Fenster) ба Fremdwort (харийн хэвээр мэдрэгддэг: Restaurant, Computer). Хил хязгаар цаг хугацааны явцад өөрчлөгддөг."),
    ],
    [
      ["das Lehnwort", "дас лээнворт", "loanword (integrated)", "шингэсэн харь үг"],
      ["das Fremdwort", "дас фрэмтворт", "foreign word", "харь үг"],
      ["die Horde", "ди хордэ", "horde", "орд, бөөн хүмүүс"],
      ["entlehnen", "энтлээнэн", "to borrow (a word)", "үг зээлэх"],
      ["die Herkunft", "ди хээркунфт", "origin", "гарал үүсэл"],
      ["der Ursprung", "дэр уршпрунг", "source, origin", "эх сурвалж, үүсэл"],
    ],
    [
      ["Das Wort „Fenster“ stammt aus dem Lateinischen.", "дас ворт фэнстэр штамт аус дэм лятайнишэн", "„Fenster“ гэдэг үг латин хэлнээс гаралтай."],
      ["„Horde“ geht auf das mongolische Wort „ordu“ zurück.", "хордэ гээт ауф дас монгоолишэ ворт орду цурүк", "„Horde“ нь монгол „орд“ гэдэг үгнээс гаралтай."],
      ["Eine Horde Touristen stürmte das Museum.", "айнэ хордэ туристэн штүрмтэ дас музээум", "Бөөн жуулчид музей рүү бөөгнөрөн орж ирэв."],
      ["Viele deutsche Wörter wurden ins Englische entlehnt.", "фиилэ дойчэ вёртэр вурдэн инс энглишэ энтлээнт", "Олон герман үг англи хэлэнд зээлэгдсэн."],
    ],
    [
      ["„die Horde“ comes originally from…", "„die Horde“ анх хаанаас гаралтай вэ?", ["Latin", "Turkic/Mongolian", "French", "English"], 1],
      ["Which word came from French?", "Аль үг франц хэлнээс ирсэн бэ?", ["Fenster", "Möbel", "Konto", "Team"], 1],
      ["German „Kindergarten“ is an example of…", "Германы „Kindergarten“ бол юуны жишээ вэ?", ["a word Germany exported", "a Latin word", "a Mongolian word", "a dialect word"], 0],
      ["A „Lehnwort“ is…", "„Lehnwort“ бол…", ["a word still felt as foreign", "a fully integrated loanword", "an invented word", "a slang word"], 1],
    ],
  ),
  L(
    "gc2-rechtschreibung",
    ["Spelling, the Duden and the spelling reform", "Үсгийн дүрэм, Duden, үсгийн дүрмийн шинэчлэл"],
    ["Who decides correct German, and what changed in 1996 and 2006.", "Зөв герман хэлийг хэн шийддэг, 1996, 2006 онд юу өөрчлөгдсөн бэ."],
    30,
    [
      T(
        "Who decides?",
        "Хэн шийддэг вэ?",
        "German spelling has no academy like French. Since 2004 the Rat für deutsche Rechtschreibung (Council for German Orthography) with members from Germany, Austria, Switzerland, Liechtenstein, Belgium (German-speaking community) and South Tyrol (Italy) sets the official rules. The Duden dictionary (first edition 1880 by Konrad Duden) is the best-known reference, but it follows the Council's rules.\n\nThe Rechtschreibreform of 1996 (revised in 2004 and 2006) caused years of public anger — some newspapers and writers refused it. Main changes:\n• ß after short vowels became ss: daß → dass, Fluß → Fluss (but Straße, Fuß stay, long vowel).\n• Word stems kept consistent: numerieren → nummerieren (Nummer), Gemse → Gämse (Gams).\n• Three equal consonants kept: Schiffahrt → Schifffahrt.\n• More separate writing: radfahren → Rad fahren; kennenlernen / kennen lernen (both allowed).",
        "Герман үсгийн дүрэмд францынх шиг академи байхгүй. 2004 оноос Герман, Австри, Швейцари, Лихтенштейн, Бельги (герман хэлтэй нийгэмлэг), Өмнөд Тирол (Итали)-ын гишүүдтэй Rat für deutsche Rechtschreibung (Герман үсгийн дүрмийн зөвлөл) албан ёсны дүрмийг тогтоодог. Duden толь бичиг (1880 онд Конрад Дуден анх хэвлүүлсэн) хамгийн алдартай лавлах боловч Зөвлөлийн дүрмийг дагадаг.\n\n1996 оны үсгийн дүрмийн шинэчлэл (Rechtschreibreform, 2004, 2006 онд засварласан) олон жил олон нийтийн бухимдлыг төрүүлсэн — зарим сонин, зохиолч хүлээн зөвшөөрөөгүй. Гол өөрчлөлт:\n• Богино эгшгийн дараах ß нь ss болсон: daß → dass, Fluß → Fluss (харин урт эгшигтэй Straße, Fuß хэвээр).\n• Үгийн язгуурыг тууштай болгосон: numerieren → nummerieren (Nummer), Gemse → Gämse (Gams).\n• Гурван ижил гийгүүлэгчийг хадгалсан: Schiffahrt → Schifffahrt.\n• Илүү олон үгийг салгаж бичих болсон: radfahren → Rad fahren; kennenlernen / kennen lernen (хоёулаа зөв).",
      ),
      T(
        "Capital letters and the ß",
        "Том үсэг ба ß",
        "German capitalises all nouns and nominalised words: das Gute, beim Lesen, im Allgemeinen, etwas Neues, nichts Besonderes, am Montagabend, heute Abend.\n\nAdjectives in fixed names are capitalised: der Stille Ozean, das Rote Kreuz, die Deutsche Bahn — but not in ordinary phrases: die erste Hilfe or die Erste Hilfe (both allowed since 2006 for idiomatic units).\n\nThe ß (Eszett) exists only in Germany and Austria; Switzerland writes ss. Since 2017 there is an official capital ẞ (STRAẞE), although STRASSE is also allowed.\n\nPractical tip: when in doubt, check duden.de, which shows the current spelling and its alternatives (the „Duden-Empfehlung“ is marked in yellow).",
        "Герман хэл бүх нэр үг, нэр үг болсон үгийг том үсгээр бичдэг: das Gute (сайн зүйл), beim Lesen (уншиж байхдаа), im Allgemeinen (ерөнхийдөө), etwas Neues (шинэ зүйл), nichts Besonderes (онцгой юм алга), am Montagabend, heute Abend.\n\nТогтсон нэр дэх тэмдэг нэрийг том үсгээр бичнэ: der Stille Ozean (Номхон далай), das Rote Kreuz (Улаан загалмай), die Deutsche Bahn — харин ердийн хэллэгт үгүй: die erste Hilfe эсвэл die Erste Hilfe (2006 оноос хэлцийн нэгжид хоёулаа зөв).\n\nß (Eszett) зөвхөн Герман, Австрид байдаг; Швейцарь ss гэж бичдэг. 2017 оноос албан ёсны том ẞ (STRAẞE) бий, гэхдээ STRASSE гэж бичиж болно.\n\nПрактик зөвлөгөө: эргэлзвэл duden.de-ээс шалга, тэнд одоогийн бичлэг, хувилбаруудыг харуулдаг („Duden-Empfehlung“ шараар тэмдэглэгдсэн).",
      ),
      N("Books printed before 1996 use the old spelling (daß, muß). At C2 you must read both without hesitation.", "1996 оноос өмнө хэвлэгдсэн номууд хуучин бичлэгтэй (daß, muß). C2 түвшинд хоёуланг нь эргэлзээгүй унших ёстой."),
    ],
    [
      ["die Rechtschreibung", "ди рэхтшрайбунг", "spelling, orthography", "үсгийн дүрэм"],
      ["die Großschreibung", "ди гроосшрайбунг", "capitalisation", "том үсгээр бичих"],
      ["die Getrenntschreibung", "ди гэтрэнтшрайбунг", "writing as separate words", "салгаж бичих"],
      ["das Eszett", "дас эсцэт", "the letter ß", "ß үсэг"],
      ["zulässig", "цуулэссих", "permissible", "зөвшөөрөгдөх"],
      ["die Empfehlung", "ди эмпфээлунг", "recommendation", "зөвлөмж"],
    ],
    [
      ["Seit der Reform schreibt man „dass“ mit Doppel-s.", "зайт дэр рэформ шрайпт ман дас мит доппэль-эс", "Шинэчлэлээс хойш „dass“-ийг давхар s-ээр бичдэг."],
      ["Ich wünsche dir alles Gute!", "их вүншэ дир аллэс гуутэ", "Чамд бүх сайн сайхныг хүсье!"],
      ["Beide Schreibweisen sind zulässig.", "байдэ шрайпвайзэн зинт цуулэссих", "Хоёр бичлэг хоёулаа зөвшөөрөгдөнө."],
      ["Wir treffen uns heute Abend.", "вир трэффэн унс хойтэ аабэнт", "Бид өнөө орой уулзана."],
    ],
    [
      ["After the reform, „daß“ is written…", "Шинэчлэлийн дараа „daß“-ийг … гэж бичдэг", ["das", "dass", "daß", "dasz"], 1],
      ["Which is correct?", "Аль нь зөв бэ?", ["heute abend", "heute Abend", "Heute abend", "heuteabend"], 1],
      ["Switzerland writes ß as…", "Швейцарьт ß-г … гэж бичдэг", ["sz", "ss", "s", "z"], 1],
      ["Who sets the official spelling rules today?", "Өнөөдөр албан ёсны үсгийн дүрмийг хэн тогтоодог вэ?", ["the Duden company alone", "the Council for German Orthography", "the Bundestag", "the Goethe-Institut"], 1],
    ],
  ),
  L(
    "gc2-gendern",
    ["Language and society: gender-inclusive German", "Хэл ба нийгэм: хүйсийн тэгш эрхэд нийцсэн герман хэл"],
    ["Lehrer*innen, Studierende, the generic masculine and a heated debate.", "Lehrer*innen, Studierende, ерөнхий эр хүйс ба халуун маргаан."],
    30,
    [
      T(
        "Why German has the problem",
        "Герман хэлэнд яагаад энэ асуудал байгаа вэ",
        "German nouns for people have masculine and feminine forms: der Lehrer / die Lehrerin. Traditionally the masculine plural is used for mixed or unknown groups: „die Lehrer“ (generisches Maskulinum). Critics say this makes women invisible; studies show readers then often imagine men.\n\nForms used today:\n• Paarform (pair form): Lehrerinnen und Lehrer — accepted by everyone, but long.\n• Neutral forms: die Lehrkräfte, die Studierenden, das Kollegium, die Beschäftigten.\n• Gender star, colon, underscore: Lehrer*innen, Lehrer:innen, Lehrer_innen — in speech with a short pause (glottal stop).\n• Binnen-I: LehrerInnen (older).\n\nMongolian has no grammatical gender, so this debate may seem strange — but it is a C2 topic you will meet in universities, media and politics.",
        "Хүнийг заасан герман нэр үг эр, эм хэлбэртэй: der Lehrer / die Lehrerin. Уламжлал ёсоор холимог эсвэл тодорхойгүй бүлэгт эр хүйсийн олон тоог хэрэглэдэг: „die Lehrer“ (generisches Maskulinum, ерөнхий эр хүйс). Шүүмжлэгчид энэ нь эмэгтэйчүүдийг үл харагдах болгодог гэдэг; судалгаагаар уншигчид ихэвчлэн эрэгтэйчүүдийг төсөөлдөг.\n\nӨнөөдөр хэрэглэдэг хэлбэр:\n• Paarform (хос хэлбэр): Lehrerinnen und Lehrer — хүн бүр хүлээн зөвшөөрдөг ч урт.\n• Төвийг сахисан хэлбэр: die Lehrkräfte, die Studierenden, das Kollegium, die Beschäftigten.\n• Хүйсийн од, хоёр цэг, доогуур зураас: Lehrer*innen, Lehrer:innen, Lehrer_innen — ярианд богино завсарлагатай (хоолойн зогсолт).\n• Binnen-I: LehrerInnen (хуучин).\n\nМонгол хэлэнд хэл зүйн хүйс байхгүй тул энэ маргаан хачин санагдаж магадгүй — гэхдээ их сургууль, хэвлэл мэдээлэл, улс төрд тааралдах C2 сэдэв.",
      ),
      T(
        "The debate",
        "Маргаан",
        "Arguments for: language shapes perception; visibility of women and non-binary people; fairness.\nArguments against: grammatical gender is not biological sex; the forms make texts harder to read, especially for learners and people with reading difficulties; the special characters are not part of official spelling.\n\nThe Rat für deutsche Rechtschreibung has so far not included the gender star in the official rules (it calls the characters „nicht Kernbestand der Orthografie“). Several German states have banned them in schools and administrations, while many universities, cities and broadcasters use them.\n\nAt C2 you should be able to (1) recognise all forms, (2) choose a style suitable for the context, and (3) discuss the topic calmly, quoting both sides.",
        "Дэмжих үндэслэл: хэл ойлголтыг хэлбэржүүлдэг; эмэгтэйчүүд болон хоёртын бус хүмүүсийг харагдуулах; шударга байдал.\nЭсэргүүцэх үндэслэл: хэл зүйн хүйс нь биологийн хүйс биш; эдгээр хэлбэр бичвэрийг, ялангуяа суралцагчид, унших бэрхшээлтэй хүмүүст уншихад хүндрүүлдэг; тусгай тэмдэгтүүд албан ёсны үсгийн дүрэмд ордоггүй.\n\nRat für deutsche Rechtschreibung өнөөг хүртэл хүйсийн одыг албан ёсны дүрэмд оруулаагүй (тэмдэгтүүдийг „үсгийн дүрмийн үндсэн хэсэг биш“ гэдэг). Германы хэд хэдэн муж сургууль, захиргаанд тэдгээрийг хориглосон бол олон их сургууль, хот, телевиз радио хэрэглэдэг.\n\nC2 түвшинд та (1) бүх хэлбэрийг таньж, (2) нөхцөлд тохирох хэв маягийг сонгож, (3) хоёр талыг иш татан тайван хэлэлцэж чаддаг байх ёстой.",
      ),
      N("Rules and policies on gendered language keep changing. If you write for an employer or university, ask which style guide (Leitfaden) they follow.", "Хүйсийн хэлний дүрэм, бодлого өөрчлөгдсөөр байна. Ажил олгогч эсвэл их сургуульд бичих бол тэд ямар заавар (Leitfaden) баримталдгийг асуу."),
    ],
    [
      ["das generische Maskulinum", "дас гэнээришэ маскулинум", "generic masculine", "ерөнхий эр хүйс"],
      ["gendern", "жэндэрн", "to use gender-inclusive language", "хүйсийн тэгш хэл хэрэглэх"],
      ["das Gendersternchen", "дас жэндэрштэрнхэн", "gender star (*)", "хүйсийн од (*)"],
      ["die Lehrkraft", "ди лээркрафт", "teacher (neutral)", "багш (төвийг сахисан)"],
      ["sichtbar", "зихтбаар", "visible", "харагдах"],
      ["die Lesbarkeit", "ди лээсбааркайт", "readability", "уншигдах байдал"],
    ],
    [
      ["Liebe Kolleginnen und Kollegen, …", "лиибэ коллээгиннэн унт коллээгэн", "Эрхэм хамт олон, …"],
      ["Die Studierenden protestieren gegen die Gebühren.", "ди штудиирэндэн протэстиирэн гээгэн ди гэбүүрэн", "Оюутнууд төлбөрийг эсэргүүцэж жагсаж байна."],
      ["Ob man gendern sollte, ist umstritten.", "об ман жэндэрн зольтэ ист умштриттэн", "Хүйсийн тэгш хэл хэрэглэх эсэх маргаантай."],
      ["Kritiker bemängeln die schlechtere Lesbarkeit.", "критикэр бэмэнгэльн ди шлэхтэрэ лээсбааркайт", "Шүүмжлэгчид уншигдах байдал муудсаныг шүүмжилдэг."],
    ],
    [
      ["A neutral form for „Lehrer und Lehrerinnen“:", "„Lehrer und Lehrerinnen“-ийн төвийг сахисан хэлбэр:", ["die Lehrkräfte", "die Lehrers", "die Lehrerin", "das Lehren"], 0],
      ["„generisches Maskulinum“ means…", "„generisches Maskulinum“ гэдэг нь…", ["masculine form used for everyone", "only men's names", "male voice", "old grammar"], 0],
      ["Is the gender star part of official spelling (as of the Council's rules)?", "Хүйсийн од албан ёсны үсгийн дүрэмд (Зөвлөлийн дүрмээр) ордог уу?", ["yes, required", "no, not part of the core rules", "only in Austria", "only in poetry"], 1],
      ["„die Studierenden“ is formed from…", "„die Studierenden“ юунаас үүссэн бэ?", ["a participle", "a verb in the past", "an English word", "a diminutive"], 0],
    ],
  ),
];

/* ───────────── Module 2: Literature in the original ───────────── */

const m2 = [
  L(
    "gc2-lyrik-lesen",
    ["Reading poetry: rhythm, rhyme and images", "Яруу найраг унших: хэмнэл, холбоц, дүрслэл"],
    ["The tools to analyse a German poem.", "Герман шүлгийг задлан шинжлэх хэрэгсэл."],
    30,
    [
      T(
        "Form",
        "Хэлбэр",
        "German poetry analysis (Gedichtanalyse) uses fixed terms:\n• Strophe (stanza), Vers (line), lyrisches Ich (the speaker of the poem, not the author!).\n• Metrum (metre): Jambus (da-DUM: „Der Mond ist aufgegangen“), Trochäus (DUM-da), Daktylus (DUM-da-da).\n• Reim (rhyme): Paarreim (aabb), Kreuzreim (abab), umarmender Reim (abba).\n• Forms: Sonett (14 lines), Ballade (a story in verse: Goethe's „Erlkönig“), Volkslied, freie Rhythmen.\n\nGerman is a stressed language like English, so its poetry is built on alternating stressed and unstressed syllables. Mongolian poetry is built differently, especially on alliteration (толгой холбох), which German uses less.",
        "Германы шүлгийн задлан шинжилгээ (Gedichtanalyse) тогтсон нэр томьёо хэрэглэдэг:\n• Strophe (бадаг), Vers (мөр), lyrisches Ich (шүлгийн өгүүлэгч, зохиолч биш!).\n• Metrum (хэмжээ): Jambus (да-ДАМ: „Der Mond ist aufgegangen“), Trochäus (ДАМ-да), Daktylus (ДАМ-да-да).\n• Reim (холбоц): Paarreim (aabb), Kreuzreim (abab), umarmender Reim (abba).\n• Хэлбэр: Sonett (14 мөр), Ballade (шүлэглэсэн түүх: Гётегийн „Erlkönig“), Volkslied (ардын дуу), freie Rhythmen (чөлөөт хэмнэл).\n\nГерман хэл англи хэлтэй адил өргөлттэй хэл тул яруу найраг нь өргөлттэй, өргөлтгүй үеийг ээлжлэн бүтээгддэг. Монгол яруу найраг өөрөөр, ялангуяа толгой холбоц дээр тулгуурладаг бөгөөд герман хэлэнд энэ бага хэрэглэгддэг.",
      ),
      T(
        "Images and sound",
        "Дүрслэл ба авиа",
        "Stilmittel (stylistic devices) you must name and interpret:\n• Metapher: „das Meer der Zeit“; Personifikation: „die Nacht schweigt“; Vergleich (with wie / als ob): „still wie ein Grab“.\n• Alliteration: „Milch und Mehl“; Anapher (repetition at line beginnings); Enjambement (a sentence runs over the line break).\n• Synästhesie (mixing senses): „golden tönt das Horn“; Oxymoron: „bittersüß“, „beredtes Schweigen“.\n• Lautmalerei (onomatopoeia).\n\nAlways connect form and meaning: „Das Enjambement in Vers 3 spiegelt die Unruhe des lyrischen Ichs wider.“ An analysis that only lists devices is B2; C2 explains their effect.",
        "Нэрлэж, тайлбарлах ёстой уран сайхны хэрэглүүр (Stilmittel):\n• Metapher (зүйрлэл): „das Meer der Zeit“ (цаг хугацааны далай); Personifikation (хүншүүлэл): „die Nacht schweigt“ (шөнө чимээгүй байна); Vergleich (адилтгал, wie / als ob-той): „still wie ein Grab“ (булш шиг нам гүм).\n• Alliteration (толгой холбоц): „Milch und Mehl“; Anapher (мөрийн эхэнд давтах); Enjambement (өгүүлбэр мөрийн хилийг давж үргэлжлэх).\n• Synästhesie (мэдрэхүй холих): „golden tönt das Horn“ (бүрээ алтаар эгшиглэнэ); Oxymoron (зөрчилт хослол): „bittersüß“, „beredtes Schweigen“ (үг хэлэх мэт чимээгүй).\n• Lautmalerei (авиа дуурайлга).\n\nХэлбэр, утгыг үргэлж холбо: „Das Enjambement in Vers 3 spiegelt die Unruhe des lyrischen Ichs wider.“ (3-р мөрийн Enjambement шүлгийн өгүүлэгчийн тайван бус байдлыг тусгадаг.) Зөвхөн хэрэглүүрийг жагсаасан задлал бол B2; C2 тэдгээрийн нөлөөг тайлбарладаг.",
      ),
      N("Practise with Eichendorff's „Mondnacht“ (three short stanzas, public domain): find the metre, the rhyme scheme and the Konjunktiv II „als hätt'“.", "Айхендорфын „Mondnacht“ (гурван богино бадаг, нийтийн өмч)-аар дасгал хий: хэмжээ, холбоцын схем, „als hätt'“ гэсэн Konjunktiv II-г ол."),
    ],
    [
      ["die Strophe", "ди штроофэ", "stanza", "бадаг"],
      ["der Vers", "дэр фэрс", "line of verse", "шүлгийн мөр"],
      ["das lyrische Ich", "дас лүүришэ их", "poetic speaker", "шүлгийн өгүүлэгч"],
      ["der Reim", "дэр райм", "rhyme", "холбоц"],
      ["das Stilmittel", "дас штиильмиттэль", "stylistic device", "уран сайхны хэрэглүүр"],
      ["widerspiegeln", "виидэршпиигэльн", "to reflect", "тусгах"],
      ["das Enjambement", "дас аншамбэмаан", "run-on line", "мөр давсан өгүүлбэр"],
    ],
    [
      ["Das Gedicht besteht aus drei Strophen mit Kreuzreim.", "дас гэдихт бэштээт аус драй штроофэн мит кройцрайм", "Шүлэг хөндлөн холбоцтой гурван бадгаас бүрдэнэ."],
      ["Das lyrische Ich sehnt sich nach der Heimat.", "дас лүүришэ их зээнт зих наах дэр хаймаат", "Шүлгийн өгүүлэгч эх нутгаа санагалзаж байна."],
      ["Die Metapher verstärkt den Eindruck der Einsamkeit.", "ди мэтафэр фэрштэркт дээн айндрук дэр айнзаамкайт", "Зүйрлэл ганцаардлын сэтгэгдлийг хүчтэй болгодог."],
      ["Das Oxymoron „bittersüß“ verbindet zwei Gegensätze.", "дас оксюмоорон биттэрзүүс фэрбиндэт цвай гээгэнзэцэ", "„bittersüß“ гэсэн зөрчилт хослол хоёр эсрэг зүйлийг холбодог."],
    ],
    [
      ["The „lyrisches Ich“ is…", "„lyrisches Ich“ бол…", ["the author", "the speaker in the poem", "the reader", "the publisher"], 1],
      ["Rhyme scheme abab is called…", "abab холбоцын схемийг … гэдэг", ["Paarreim", "Kreuzreim", "umarmender Reim", "Schweifreim"], 1],
      ["„beredtes Schweigen“ is an example of…", "„beredtes Schweigen“ бол юуны жишээ вэ?", ["oxymoron", "alliteration", "rhyme", "sonnet"], 0],
      ["A C2 analysis should…", "C2 задлал …", ["only list devices", "explain the effect of the devices", "count the words", "summarise in one word"], 1],
    ],
  ),
  L(
    "gc2-heine",
    ["Heinrich Heine: irony and exile", "Хайнрих Хайне: ёгт ба цөллөг"],
    ["Loreley, the Wintermärchen and the famous line about burning books.", "Лорелей, „Өвлийн үлгэр“, ном шатаах тухай алдартай мөр."],
    30,
    [
      T(
        "A romantic who mocked romanticism",
        "Романтизмыг шоолсон романтик",
        "Heinrich Heine (1797–1856), born into a Jewish family in Düsseldorf, wrote some of the most loved German poems and at the same time destroyed their mood with irony (romantische Ironie). His „Buch der Lieder“ (1827) was set to music by Schubert and Schumann.\n\n„Die Lorelei“ (1824) begins: „Ich weiß nicht, was soll es bedeuten, / Daß ich so traurig bin; / Ein Märchen aus uralten Zeiten, / Das kommt mir nicht aus dem Sinn.“ A siren on a rock above the Rhine sings, and the boatman drowns.\n\nHeine moved to Paris in 1831 and lived there in exile until his death. His works were banned in Prussia.",
        "Дюссельдорфт еврей гэр бүлд төрсөн Хайнрих Хайне (1797–1856) хамгийн хайртай герман шүлгүүдийн заримыг бичиж, тэр даруйдаа уур амьсгалыг нь ёгтоор (romantische Ironie) эвдэж байсан. Түүний „Buch der Lieder“ (Дууны ном, 1827)-ийг Шуберт, Шуман хөгжимжүүлсэн.\n\n„Die Lorelei“ (1824) ингэж эхэлдэг: „Юу гэсэн үг болохыг мэдэхгүй, / Би яагаад ийм гунигтай байгаа юм; / Эртний цагийн нэгэн үлгэр, / Санаанаас минь гардаггүй.“ Рейн мөрний дээрх хадан дээр шидэт бүсгүй дуулж, завьчин живдэг.\n\nХайне 1831 онд Парист нүүж, нас барах хүртлээ цөллөгт амьдарсан. Түүний бүтээлийг Пруссид хориглосон.",
      ),
      T(
        "Political poet",
        "Улс төрийн яруу найрагч",
        "In „Deutschland. Ein Wintermärchen“ (1844) Heine describes a journey home through Germany and mocks censorship, militarism and narrow nationalism. The poem „Nachtgedanken“ begins with the famous lines: „Denk ich an Deutschland in der Nacht, / Dann bin ich um den Schlaf gebracht.“ — still quoted in German newspapers when the country is in crisis.\n\nIn his drama „Almansor“ (1821) a character says: „Das war ein Vorspiel nur, dort wo man Bücher / Verbrennt, verbrennt man auch am Ende Menschen.“ More than a century later, on 10 May 1933, the Nazis burned books — including Heine's — on the Bebelplatz in Berlin. Today a memorial there quotes this line.",
        "„Deutschland. Ein Wintermärchen“ (Герман. Өвлийн үлгэр, 1844)-д Хайне Германаар дамжин гэр лүүгээ хийсэн аяллыг дүрсэлж, цензур, милитаризм, явцуу үндсэрхэг үзлийг шоолдог. „Nachtgedanken“ (Шөнийн бодол) шүлэг алдартай мөрөөр эхэлдэг: „Шөнө Германыг бодоход / Нойр минь хулжина.“ — улс хямралд ороход Германы сонинууд одоо ч иш татдаг.\n\n„Almansor“ (1821) жүжигт нэгэн дүр: „Энэ бол зөвхөн эхлэл байсан, хаана ном / Шатаадаг бол тэнд эцэст нь хүнийг ч шатаадаг.“ гэдэг. Зуун гаруй жилийн дараа, 1933 оны 5-р сарын 10-нд нацистууд Берлиний Бебелийн талбайд номыг — Хайнегийнхыг ч — шатаасан. Өнөөдөр тэнд буй дурсгал энэ мөрийг иш татдаг.",
      ),
      N("Heine's poems are in old spelling (Daß, Thräne). Read them aloud: his German is simple, musical and ideal for C2 listening and pronunciation.", "Хайнегийн шүлгүүд хуучин бичлэгтэй (Daß, Thräne). Чангаар унш: түүний герман хэл энгийн, хөгжимлөг, C2 сонсох, дуудлагад тохиромжтой."),
    ],
    [
      ["die Ironie", "ди ирони", "irony", "ёгт"],
      ["die Zensur", "ди цэнзуур", "censorship", "цензур"],
      ["verbrennen", "фэрбрэннэн", "to burn", "шатаах"],
      ["das Vorspiel", "дас форшпиль", "prelude", "эхлэл, удиртгал"],
      ["traurig", "траурих", "sad", "гунигтай"],
      ["um den Schlaf bringen", "ум дээн шлааф бринэн", "to keep someone awake", "нойргүй болгох"],
    ],
    [
      ["Ich weiß nicht, was soll es bedeuten, dass ich so traurig bin.", "их вайс нихт вас золь эс бэдойтэн дас их зоо траурих бин", "Юу гэсэн үг болохыг мэдэхгүй, би яагаад ийм гунигтай байгаа юм."],
      ["Denk ich an Deutschland in der Nacht, dann bin ich um den Schlaf gebracht.", "дэнк их ан дойчланд ин дэр нахт дан бин их ум дээн шлааф гэбрахт", "Шөнө Германыг бодоход нойр минь хулжина."],
      ["Dort, wo man Bücher verbrennt, verbrennt man auch am Ende Menschen.", "дорт воо ман бүүхэр фэрбрэнт фэрбрэнт ман аух ам эндэ мэншэн", "Ном шатаадаг газар эцэст нь хүнийг ч шатаадаг."],
      ["Heine lebte über zwanzig Jahre im Pariser Exil.", "хайнэ лээптэ үүбэр цванциг яарэ им парийзэр эксиил", "Хайне хорь гаруй жил Парист цөллөгт амьдарсан."],
    ],
    [
      ["„Die Lorelei“ is set on the…", "„Die Lorelei“ хаана өрнөдөг вэ?", ["Danube", "Rhine", "Elbe", "Baltic Sea"], 1],
      ["Heine lived in exile in…", "Хайне хаана цөллөгт амьдарсан бэ?", ["London", "Paris", "Vienna", "Moscow"], 1],
      ["Heine's line about books warns that…", "Хайнегийн номын тухай мөр … гэж анхааруулдаг", ["books are expensive", "burning books leads to burning people", "books are boring", "libraries close at night"], 1],
      ["„romantische Ironie“ means Heine…", "„romantische Ironie“ гэдэг нь Хайне…", ["breaks a romantic mood with irony", "only wrote love poems", "wrote no poems", "translated English poems"], 0],
    ],
  ),
  L(
    "gc2-rilke",
    ["Rilke and the language of things", "Рильке ба юмсын хэл"],
    ["„Der Panther“, the Dinggedicht and letters to a young poet.", "„Ирвэс“, юмсын шүлэг, залуу яруу найрагчид бичсэн захидал."],
    30,
    [
      T(
        "Rainer Maria Rilke (1875–1926)",
        "Райнер Мария Рильке (1875–1926)",
        "Rilke was born in Prague and wrote in German; he lived in Paris, Switzerland and travelled widely. Inspired by the sculptor Auguste Rodin, he developed the Dinggedicht (thing poem): looking at an animal or object so intensely that the poem becomes the thing itself.\n\nThe most famous example, „Der Panther“ (1902), describes a panther in the Paris zoo: „Sein Blick ist vom Vorübergehn der Stäbe / so müd geworden, daß er nichts mehr hält. / Ihm ist, als ob es tausend Stäbe gäbe / und hinter tausend Stäben keine Welt.“\n\nNote the Konjunktiv II „als ob es tausend Stäbe gäbe“: the bars seem endless to the animal, a picture of imprisonment and loss of meaning.",
        "Рильке Прагад төрж, германаар бичсэн; Парис, Швейцарьт амьдарч, олон газар аялсан. Уран барималч Огюст Роденээс санаа авч Dinggedicht (юмсын шүлэг)-ийг хөгжүүлсэн: амьтан эсвэл эд зүйлийг маш гүнзгий ажиглаж, шүлэг өөрөө тэр зүйл болох.\n\nХамгийн алдартай жишээ „Der Panther“ (Ирвэс, 1902) Парисын амьтны хүрээлэн дэх ирвэсийг дүрсэлдэг: „Торны саваа өнгөрөхөөс түүний харц / Маш ядарсан тул юу ч барихгүй болжээ. / Түүнд мянган саваа байгаа мэт / Мянган савааны цаана ертөнц үгүй мэт санагдана.“\n\nKonjunktiv II „als ob es tausend Stäbe gäbe“-г анзаар: амьтанд тор төгсгөлгүй мэт санагдана — хоригдол, утга учраа алдсаны дүрслэл.",
      ),
      T(
        "Letters to a young poet",
        "Залуу яруу найрагчид бичсэн захидал",
        "Rilke's „Briefe an einen jungen Dichter“ (published 1929) are read all over the world. To a young man who asked whether his poems were good, Rilke answered that he should look inward: „Gehen Sie in sich.“ and ask himself „in der stillsten Stunde Ihrer Nacht: muss ich schreiben?“\n\nAnother famous passage: „Haben Sie Geduld gegen alles Ungelöste in Ihrem Herzen und versuchen Sie, die Fragen selbst liebzuhaben.“ (Be patient towards all that is unsolved in your heart and try to love the questions themselves.)\n\nRilke shows that German, often called hard, can be extremely tender and musical.",
        "Рилькегийн „Briefe an einen jungen Dichter“ (Залуу яруу найрагчид бичсэн захидал, 1929 онд хэвлэгдсэн)-ийг дэлхий даяар уншдаг. Шүлэг нь сайн эсэхийг асуусан залууд Рильке дотогшоо харахыг зөвлөсөн: „Gehen Sie in sich.“ (Өөртөө эргэж ор.) мөн „шөнийн хамгийн нам гүм цагт: би бичих ёстой юу?“ гэж өөрөөсөө асуухыг.\n\nӨөр нэгэн алдартай хэсэг: „Haben Sie Geduld gegen alles Ungelöste in Ihrem Herzen und versuchen Sie, die Fragen selbst liebzuhaben.“ (Зүрхэн дэх бүх шийдэгдээгүй зүйлд тэвчээртэй хандаж, асуултуудыг өөрсдийг нь хайрлахыг хичээ.)\n\nРильке ихэвчлэн хэцүү гэгддэг герман хэл маш зөөлөн, хөгжимлөг байж чадахыг харуулдаг.",
      ),
      N("Rilke's „Gehen Sie in sich“ uses the formal Sie even in very personal letters: typical of the time and a good contrast with today's du-culture.", "Рилькегийн „Gehen Sie in sich“ маш хувийн захидалд ч албан Sie хэрэглэсэн: тухайн үеийн онцлог бөгөөд өнөөгийн du соёлтой сайн эсрэгцэл."),
    ],
    [
      ["das Dinggedicht", "дас дингэдихт", "thing poem", "юмсын шүлэг"],
      ["der Stab", "дэр штаап", "bar, rod", "саваа"],
      ["der Blick", "дэр блик", "gaze", "харц"],
      ["die Geduld", "ди гэдульт", "patience", "тэвчээр"],
      ["ungelöst", "унгэлёост", "unsolved", "шийдэгдээгүй"],
      ["zärtlich", "цээртлих", "tender", "зөөлөн, энхрий"],
    ],
    [
      ["Ihm ist, als ob es tausend Stäbe gäbe.", "иим ист альс об эс таузэнт штээбэ гээбэ", "Түүнд мянган саваа байгаа мэт санагдана."],
      ["Haben Sie Geduld mit allem Ungelösten.", "хаабэн зи гэдульт мит аллэм унгэлёостэн", "Шийдэгдээгүй бүхэнд тэвчээртэй хандаарай."],
      ["Versuchen Sie, die Fragen selbst liebzuhaben.", "фэрзуухэн зи ди фраагэн зэльпст лиипцухаабэн", "Асуултуудыг өөрсдийг нь хайрлахыг хичээ."],
      ["Rilke beobachtete den Panther im Pariser Zoo.", "рилькэ бэообахтэтэ дээн пантэр им парийзэр цоо", "Рильке Парисын амьтны хүрээлэнд ирвэсийг ажигласан."],
    ],
    [
      ["A „Dinggedicht“ focuses on…", "„Dinggedicht“ юунд төвлөрдөг вэ?", ["a thing or animal seen intensely", "politics", "a love story", "a joke"], 0],
      ["In „Der Panther“, the bars seem…", "„Der Panther“-т саваанууд … мэт санагдана", ["few", "endless", "golden", "broken"], 1],
      ["„als ob es tausend Stäbe gäbe“ uses…", "„als ob es tausend Stäbe gäbe“ юу хэрэглэсэн бэ?", ["Konjunktiv II", "Imperativ", "Futur I", "Passiv"], 0],
      ["Rilke advises the young poet to…", "Рильке залуу яруу найрагчид … зөвлөдөг", ["publish quickly", "look inward and ask if he must write", "stop writing", "study law"], 1],
    ],
  ),
  L(
    "gc2-prosa-stil",
    ["Analysing prose style", "Зохиолын хэв маягийг задлах"],
    ["Narrative perspective, free indirect speech and sentence rhythm.", "Өгүүлэмжийн өнцөг, чөлөөт шууд бус яриа, өгүүлбэрийн хэмнэл."],
    30,
    [
      T(
        "Narration",
        "Өгүүлэмж",
        "German literary studies distinguish:\n• Erzählperspektive: Innensicht (inside a character's mind) vs. Außensicht (only what can be seen).\n• Erzählverhalten: auktorial (an all-knowing narrator who comments: „Unser Held ahnte nicht, dass …“), personal (we see through one character's eyes), neutral (like a camera).\n• Erlebte Rede (free indirect speech): the narrator's third person and past tense, but the character's thoughts and words: „Morgen würde sie es ihm sagen. Ja, morgen ganz bestimmt.“\n• Innerer Monolog: first person, present tense, the stream of thoughts (Arthur Schnitzler's „Leutnant Gustl“, 1900, is the first German example).\n• Erzählzeit vs. erzählte Zeit: how long it takes to read vs. how much time passes in the story.",
        "Германы уран зохиол судлал дараахыг ялгадаг:\n• Erzählperspektive (өгүүлэмжийн өнцөг): Innensicht (дүрийн оюун санааны дотроос) ба Außensicht (зөвхөн харагдах зүйл).\n• Erzählverhalten (өгүүлэгчийн байр суурь): auktorial (бүгдийг мэддэг, тайлбар хийдэг өгүүлэгч: „Манай баатар … гэдгийг төсөөлөөгүй“), personal (нэг дүрийн нүдээр харна), neutral (камер шиг).\n• Erlebte Rede (чөлөөт шууд бус яриа): өгүүлэгчийн гуравдугаар бие, өнгөрсөн цаг, гэхдээ дүрийн бодол, үг: „Маргааш тэр түүнд хэлнэ. Тийм, маргааш лав.“\n• Innerer Monolog (дотоод монолог): нэгдүгээр бие, одоо цаг, бодлын урсгал (Артур Шницлерийн „Leutnant Gustl“, 1900 — герман хэлний анхны жишээ).\n• Erzählzeit ба erzählte Zeit: унших хугацаа ба түүхэнд өнгөрөх хугацаа.",
      ),
      T(
        "Style at sentence level",
        "Өгүүлбэрийн түвшний хэв маяг",
        "• Hypotaxe: long, nested sentences with subordinate clauses (Thomas Mann, Kleist). They create complexity, distance, irony.\n• Parataxe: short main clauses one after another (Kafka at times, Hemingway-like writers, many contemporary authors). They create tension, simplicity or coldness.\n• Wortwahl (choice of words): archaic, colloquial, technical, dialect?\n• Satzrhythmus: where does the important word fall? German end position of the verb allows suspense: „…, weil er sie, wie er nun endlich begriff, nie geliebt hatte.“\n\nHeinrich von Kleist's novella „Das Erdbeben in Chili“ (1807) begins with a single sentence of over 100 words — an extreme of hypotaxis worth trying to read aloud.",
        "• Hypotaxe (хамаарлын холбоо): гишүүн өгүүлбэр бүхий урт, давхардсан өгүүлбэр (Томас Манн, Кляйст). Нарийн төвөгтэй байдал, зай, ёгт бий болгоно.\n• Parataxe (зэрэгцээ холбоо): ар араасаа ирэх богино гол өгүүлбэр (Кафка заримдаа, Хемингуэй маягийн зохиолчид, олон орчин үеийн зохиолч). Хурцадмал байдал, энгийн байдал эсвэл хүйтэн байдлыг үүсгэнэ.\n• Wortwahl (үгийн сонголт): эртний, ярианы, мэргэжлийн, аялгын уу?\n• Satzrhythmus (өгүүлбэрийн хэмнэл): чухал үг хаана унах вэ? Германы үйл үгийн төгсгөлийн байр хүлээлт үүсгэх боломж олгодог: „…, weil er sie, wie er nun endlich begriff, nie geliebt hatte.“ (… учир нь тэр эцэст нь ойлгосончлон түүнийг хэзээ ч хайрлаж байгаагүй.)\n\nХайнрих фон Кляйстын „Das Erdbeben in Chili“ (Чилийн газар хөдлөлт, 1807) тууж 100 гаруй үгтэй ганц өгүүлбэрээр эхэлдэг — хамаарлын холбооны туйлын жишээ, чангаар уншиж үзэхэд зохистой.",
      ),
      N("In erlebte Rede, look for the Konjunktiv-free „würde“ + infinitive for future-in-the-past and for exclamations or questions without quotation marks.", "Erlebte Rede-д өнгөрсөн дэх ирээдүйг илэрхийлэх „würde“ + инфинитив, хашилтгүй анхаарлын болон асуултын өгүүлбэрийг хай."),
    ],
    [
      ["die Erzählperspektive", "ди эрцээльпэрспэктиивэ", "narrative perspective", "өгүүлэмжийн өнцөг"],
      ["die erlebte Rede", "ди эрлээптэ рээдэ", "free indirect speech", "чөлөөт шууд бус яриа"],
      ["der innere Monolog", "дэр иннэрэ монолоок", "interior monologue", "дотоод монолог"],
      ["die Hypotaxe", "ди хюпотаксэ", "complex subordination", "хамаарлын холбоо"],
      ["die Parataxe", "ди паратаксэ", "parataxis", "зэрэгцээ холбоо"],
      ["die Wortwahl", "ди вортваль", "choice of words", "үгийн сонголт"],
    ],
    [
      ["Der Roman ist aus personaler Perspektive erzählt.", "дэр ромаан ист аус пэрзонаалэр пэрспэктиивэ эрцээльт", "Роман персонал өнцгөөс өгүүлэгддэг."],
      ["Morgen würde sie es ihm sagen. Ja, ganz bestimmt.", "моргэн вүрдэ зи эс иим заагэн яа ганц бэштимт", "Маргааш тэр түүнд хэлнэ. Тийм, лав."],
      ["Die kurzen Hauptsätze erzeugen Spannung.", "ди курцэн хауптзэцэ эрцойгэн шпаннунг", "Богино гол өгүүлбэрүүд хурцадмал байдал үүсгэдэг."],
      ["Kleists Sätze sind lang und kunstvoll verschachtelt.", "кляйстс зэцэ зинт ланг унт кунстфоль фэршахтэльт", "Кляйстын өгүүлбэрүүд урт, уран давхардсан."],
    ],
    [
      ["Free indirect speech in German is…", "Герман хэлэнд чөлөөт шууд бус яриа бол…", ["innerer Monolog", "erlebte Rede", "Dialog", "Zitat"], 1],
      ["An all-knowing, commenting narrator is…", "Бүгдийг мэддэг, тайлбар хийдэг өгүүлэгч…", ["personal", "auktorial", "neutral", "lyrisch"], 1],
      ["„Parataxe“ means…", "„Parataxe“ гэдэг нь…", ["long nested sentences", "short main clauses in a row", "a rhyme", "a dialect"], 1],
      ["The first German interior monologue is by…", "Германы анхны дотоод монологийг хэн бичсэн бэ?", ["Goethe", "Schnitzler", "Grimm", "Luther"], 1],
    ],
  ),
  L(
    "gc2-gegenwartsliteratur",
    ["Contemporary literature and writing between languages", "Орчин үеийн уран зохиол ба хэл хоорондын бичлэг"],
    ["Herta Müller, Yoko Tawada, Saša Stanišić and the Mongolian-German writer Galsan Tschinag.", "Херта Мюллер, Ёоко Тавада, Саша Станишич, монгол-герман зохиолч Галсан Чинаг."],
    30,
    [
      T(
        "Writing in a second language",
        "Хоёр дахь хэлээр бичих",
        "Some of the most interesting German literature today is written by authors whose first language was not German:\n• Herta Müller (Nobel Prize 2009) grew up in the German-speaking minority in Romania; her language is full of strange, precise images born from life under dictatorship („Atemschaukel“).\n• Yoko Tawada writes in Japanese and German and plays with the foreignness of German words.\n• Saša Stanišić („Herkunft“, German Book Prize 2019) came from Bosnia as a child.\n• Emine Sevgi Özdamar, Feridun Zaimoglu and many others write from Turkish-German experience.\n\nThe Adelbert-von-Chamisso-Preis (1985–2017) honoured German-language authors whose first language was another one — named after a French-born German Romantic poet.",
        "Өнөөгийн хамгийн сонирхолтой герман уран зохиолын зарим нь эх хэл нь герман биш зохиолчдын бичсэн бүтээл:\n• Херта Мюллер (Нобелийн шагнал 2009) Румын дахь герман хэлтэй цөөнхөд өссөн; түүний хэл дарангуйллын үеийн амьдралаас төрсөн хачин, нарийн дүрслэлээр дүүрэн („Atemschaukel“ — Амьсгалын дүүжин).\n• Ёоко Тавада япон, герман хэлээр бичиж, герман үгсийн харь байдлаар тоглодог.\n• Саша Станишич („Herkunft“, 2019 оны Германы номын шагнал) Босниас бага насандаа ирсэн.\n• Эмине Севги Өздамар, Феридун Займоглу болон бусад олон хүн турк-германы туршлагаас бичдэг.\n\nАдельберт фон Шамиссогийн шагнал (1985–2017) эх хэл нь өөр байсан герман хэлтэй зохиолчдыг шагнадаг байсан — Францад төрсөн герман романтик яруу найрагчийн нэрээр нэрлэгдсэн.",
      ),
      T(
        "Galsan Tschinag",
        "Галсан Чинаг",
        "Galsan Tschinag (Mongolian: Галсан Чинаг, born in the 1940s) belongs to the Tuvan people of western Mongolia (Bayan-Ölgii). He studied German in Leipzig in the GDR in the 1960s and became a writer in German. His novels and stories, such as „Der blaue Himmel“ (1994) and „Die graue Erde“, describe nomadic life, shamanism and childhood in the Altai mountains — in German.\n\nHe received several German literary awards, including the Adelbert-von-Chamisso-Preis (1992). He is also a shaman and the leader of his people, and he organised a famous caravan bringing his Tuvan people back to their mountain homeland.\n\nFor Mongolian learners he is a living proof: it is possible to write literature in German that is deeply Mongolian.",
        "Галсан Чинаг (1940-өөд онд төрсөн) Монголын баруун хязгаарын (Баян-Өлгий) тува үндэстэнд хамаардаг. 1960-аад онд БНАГУ-ын Лейпцигт герман хэл судалж, герман хэлээр бичдэг зохиолч болсон. „Der blaue Himmel“ (Хөх тэнгэр, 1994), „Die graue Erde“ (Саарал газар) зэрэг роман, өгүүллэгтээ нүүдлийн амьдрал, бөөгийн шашин, Алтайн уулс дахь бага насаа — германаар — дүрсэлдэг.\n\nТэрээр Адельберт фон Шамиссогийн шагнал (1992) зэрэг Германы уран зохиолын хэд хэдэн шагнал хүртсэн. Мөн бөө, ард түмнийхээ удирдагч бөгөөд тува ард түмнээ уулархаг эх нутагт нь буцаан авчирсан алдартай нүүдлийг зохион байгуулсан.\n\nМонгол суралцагчдын хувьд тэр бол амьд нотолгоо: гүн гүнзгий монгол шинжтэй уран зохиолыг герман хэлээр бичих боломжтой.",
      ),
      N("Reading Galsan Tschinag in German and comparing it with your own experience of Mongolia is an ideal C2 project: read, summarise, then write a review (Rezension).", "Галсан Чинагийг германаар уншиж, Монголын тухай өөрийн туршлагатай харьцуулах нь C2-ийн төгс төсөл: уншаад, хураангуйлаад, шүүмж (Rezension) бич."),
    ],
    [
      ["die Gegenwartsliteratur", "ди гээгэнвартслитэратуур", "contemporary literature", "орчин үеийн уран зохиол"],
      ["die Muttersprache", "ди муттэршпраахэ", "mother tongue", "эх хэл"],
      ["die Herkunft", "ди хээркунфт", "origin", "гарал"],
      ["der Nomade", "дэр номаадэ", "nomad", "нүүдэлчин"],
      ["die Rezension", "ди рэцэнзиоон", "review", "шүүмж"],
      ["auszeichnen", "аусцайхнэн", "to award", "шагнах"],
    ],
    [
      ["Galsan Tschinag schreibt auf Deutsch über das Leben der Nomaden.", "гальсан чинаг шрайпт ауф дойч үүбэр дас лээбэн дэр номаадэн", "Галсан Чинаг нүүдэлчдийн амьдралын тухай германаар бичдэг."],
      ["Deutsch ist nicht seine Muttersprache.", "дойч ист нихт зайнэ муттэршпраахэ", "Герман хэл түүний эх хэл биш."],
      ["Sie wurde mit dem Literaturnobelpreis ausgezeichnet.", "зи вурдэ мит дэм литэратуурнообэльпрайс аусгэцайхнэт", "Тэр Уран зохиолын Нобелийн шагналаар шагнуулсан."],
      ["Schreiben Sie eine kurze Rezension des Romans.", "шрайбэн зи айнэ курцэ рэцэнзиоон дэс ромаанс", "Романы тухай богино шүүмж бичнэ үү."],
    ],
    [
      ["Galsan Tschinag studied German in…", "Галсан Чинаг герман хэлийг хаана судалсан бэ?", ["Munich", "Leipzig", "Vienna", "Bonn"], 1],
      ["Galsan Tschinag belongs to which people?", "Галсан Чинаг аль ард түмэнд хамаардаг вэ?", ["Kazakh", "Tuvan", "Buryat", "Khalkha"], 1],
      ["The Chamisso Prize honoured authors…", "Шамиссогийн шагнал … зохиолчдыг шагнадаг байв", ["whose first language was not German", "who write only poetry", "under 20", "from Bavaria"], 0],
      ["„eine Rezension“ is…", "„eine Rezension“ бол…", ["a recession", "a review", "a reception", "a recipe"], 1],
    ],
  ),
];

export const germanC2Part1: Module[] = [
  mod(1, "geschichte-der-sprache", bi("History and layers of the language", "Хэлний түүх ба давхарга"), bi("From Old High German to today, Luther, loanwords (including words from the steppe), spelling and gender-inclusive language.", "Эртний дээд германаас өнөөг хүртэл, Лютер, харь үг (тал нутгаас ирсэн үг ч), үсгийн дүрэм, хүйсийн тэгш хэл."), m1),
  mod(2, "literatur-im-original", bi("Literature in the original", "Уран зохиол эх хэлээр"), bi("Reading poetry, Heine, Rilke, prose style and contemporary writers, including Galsan Tschinag.", "Яруу найраг унших, Хайне, Рильке, зохиолын хэв маяг, Галсан Чинаг зэрэг орчин үеийн зохиолчид."), m2),
];
