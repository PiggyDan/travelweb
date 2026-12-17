import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C2 (Mastery, Goethe-Zertifikat C2 level), modules 5–6, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 5: Philosophy and key German ideas ───────────── */

const m5 = [
  L(
    "gc2-kant-aufklaerung",
    ["Kant and the Enlightenment", "Кант ба Гэгээрэл"],
    ["„Sapere aude!“ — reading a classic philosophical text in German.", "„Sapere aude!“ — сонгодог философийн бичвэрийг германаар унших."],
    30,
    [
      T(
        "What is Enlightenment?",
        "Гэгээрэл гэж юу вэ?",
        "Immanuel Kant (1724–1804) lived all his life in Königsberg (today Kaliningrad, Russia). In 1784 he answered the question „Was ist Aufklärung?“ with one of the most quoted sentences in German:\n\n„Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. … Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!“\n\nKey words: Unmündigkeit (immaturity, not being of age), selbstverschuldet (self-inflicted), sich (+ Gen) bedienen (to make use of — an old structure with the genitive), Verstand (understanding, reason).\n\nKant blames „Faulheit und Feigheit“ (laziness and cowardice) for the fact that so many people remain immature.",
        "Иммануил Кант (1724–1804) насан туршдаа Кёнигсбергт (өнөөгийн Калининград, Орос) амьдарсан. 1784 онд „Гэгээрэл гэж юу вэ?“ гэсэн асуултад герман хэлний хамгийн их иш татагддаг өгүүлбэрүүдийн нэгээр хариулсан:\n\n„Гэгээрэл бол хүн өөрийн буруугаас үүдсэн насанд хүрээгүй байдлаасаа гарах явдал. Насанд хүрээгүй байдал гэдэг бол өөр хэн нэгний удирдлагагүйгээр өөрийн оюун ухааныг ашиглаж чадахгүй байх. … Sapere aude! Өөрийн оюун ухаанаа ашиглах зоригтой бай!“\n\nГол үг: Unmündigkeit (насанд хүрээгүй, бие даагаагүй байдал), selbstverschuldet (өөрийн буруугаас үүдсэн), sich (+ Gen) bedienen (ашиглах — Genitiv-тай хуучин бүтэц), Verstand (ухаан, оюун).\n\nОлон хүн насанд хүрээгүй хэвээр байдгийн шалтгааныг Кант „Faulheit und Feigheit“ (залхуу, хулчгар байдал) гэж үздэг.",
      ),
      T(
        "Kant's legacy in German",
        "Кантын өв герман хэлэнд",
        "• Der kategorische Imperativ: „Handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, dass sie ein allgemeines Gesetz werde.“ (Act only according to that maxim by which you can at the same time will that it should become a universal law.) Note Konjunktiv I „werde“.\n• Kant's works: „Kritik der reinen Vernunft“ (1781), „Zum ewigen Frieden“ (1795) — an early plan for a league of nations.\n• Pflicht (duty), Vernunft (reason), Würde (dignity), Autonomie: these concepts shaped the Grundgesetz („Die Würde des Menschen ist unantastbar“).\n\nPhilosophical German is famous for long nominal sentences. The skill is to break them down calmly, as you learned with extended attributes.",
        "• Der kategorische Imperativ (категорийн императив): „Handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, dass sie ein allgemeines Gesetz werde.“ (Зөвхөн нийтийн хууль болохыг нь зэрэг хүсэж чадах тэр зарчмын дагуу үйлд.) Konjunktiv I „werde“-г анзаар.\n• Кантын бүтээл: „Kritik der reinen Vernunft“ (Цэвэр ухааны шүүмж, 1781), „Zum ewigen Frieden“ (Мөнхийн энх тайвны тухай, 1795) — үндэстнүүдийн холбооны эртний төлөвлөгөө.\n• Pflicht (үүрэг), Vernunft (оюун ухаан), Würde (нэр төр), Autonomie: эдгээр ойлголт Үндсэн хуулийг хэлбэржүүлсэн („Хүний нэр төр халдашгүй“).\n\nФилософийн герман хэл урт нэрийн өгүүлбэрээрээ алдартай. Өргөтгөсөн тодотголтой сурсан шигээ тэдгээрийг тайван задлах нь ур чадвар юм.",
      ),
      N("„sich seines Verstandes bedienen“: verbs with a genitive object (sich bedienen, sich erinnern + Gen, gedenken) are rare today but typical of elevated style.", "„sich seines Verstandes bedienen“: Genitiv тусагдахуунтай үйл үг (sich bedienen, sich erinnern + Gen, gedenken) өнөөдөр ховор ч өндөр хэв маягийн онцлог."),
    ],
    [
      ["die Aufklärung", "ди ауфклээрунг", "Enlightenment; explanation", "Гэгээрэл; тайлбар"],
      ["die Unmündigkeit", "ди унмүндихкайт", "immaturity, dependence", "бие даагаагүй байдал"],
      ["der Verstand", "дэр фэрштант", "understanding, intellect", "оюун ухаан"],
      ["die Vernunft", "ди фэрнунфт", "reason", "ухаан, сэтгэлгээ"],
      ["die Pflicht", "ди пфлихт", "duty", "үүрэг"],
      ["sich bedienen (+ Gen)", "зих бэдиинэн", "to make use of", "ашиглах"],
    ],
    [
      ["Habe Mut, dich deines eigenen Verstandes zu bedienen!", "хаабэ муут дих дайнэс айгэнэн фэрштандэс цу бэдиинэн", "Өөрийн оюун ухаанаа ашиглах зоригтой бай!"],
      ["Kant lebte sein ganzes Leben in Königsberg.", "кант лээптэ зайн ганцэс лээбэн ин кёонигсбэрк", "Кант насан туршдаа Кёнигсбергт амьдарсан."],
      ["Der kategorische Imperativ ist ein Prinzip der Ethik.", "дэр катэгоориишэ импэратииф ист айн принциип дэр ээтик", "Категорийн императив бол ёс зүйн зарчим."],
      ["Faulheit und Feigheit sind die Ursachen der Unmündigkeit.", "фаульхайт унт файгхайт зинт ди уурзахэн дэр унмүндихкайт", "Залхуу, хулчгар байдал нь бие даагаагүй байдлын шалтгаан."],
    ],
    [
      ["Kant defined Enlightenment as leaving…", "Кант Гэгээрлийг … -аас гарах гэж тодорхойлсон", ["one's homeland", "self-inflicted immaturity", "the church", "school"], 1],
      ["„Sapere aude“ means…", "„Sapere aude“ гэдэг нь…", ["Dare to know / use your own reason", "Know your place", "Listen to authority", "Wise words"], 0],
      ["„sich bedienen“ takes which case?", "„sich bedienen“ ямар тийн ялгалтай вэ?", ["Akkusativ", "Dativ", "Genitiv", "Nominativ"], 2],
      ["„Zum ewigen Frieden“ is about…", "„Zum ewigen Frieden“ юуны тухай вэ?", ["a peace plan among nations", "a love story", "religion", "economics"], 0],
    ],
  ),
  L(
    "gc2-hegel-marx-nietzsche",
    ["Hegel, Marx and Nietzsche", "Гегель, Маркс, Ницше"],
    ["Dialectics, alienation and „Gott ist tot“: three thinkers who changed the world.", "Диалектик, хөндийрөл, „Бурхан үхсэн“: дэлхийг өөрчилсөн гурван сэтгэгч."],
    30,
    [
      T(
        "Hegel and Marx",
        "Гегель ба Маркс",
        "Georg Wilhelm Friedrich Hegel (1770–1831) saw history as the development of the spirit (Geist) through contradictions: Dialektik. A popular (simplified) formula: These – Antithese – Synthese. His word „aufheben“ has three meanings at once: to cancel, to preserve and to lift up — a typical example of German's philosophical richness.\n\nKarl Marx (1818–1883), born in Trier, turned Hegel's dialectics into historical materialism. With Friedrich Engels he wrote the „Manifest der Kommunistischen Partei“ (1848): „Proletarier aller Länder, vereinigt euch!“ and „Das Kapital“ (1867). Key terms: Entfremdung (alienation), Mehrwert (surplus value), Klassenkampf (class struggle), Produktionsmittel.\n\nFor Mongolia, Marx's ideas defined seventy years of history (1921–1990). Many Mongolians read these terms first in Russian; in German they are the originals.",
        "Георг Вильгельм Фридрих Гегель (1770–1831) түүхийг зөрчлөөр дамжин хөгжих сүнсний (Geist) хөгжил гэж үзсэн: Dialektik. Түгээмэл (хялбарчилсан) томьёо: These – Antithese – Synthese. Түүний „aufheben“ гэдэг үг зэрэг гурван утгатай: цуцлах, хадгалах, өргөх — герман хэлний философийн баялгийн ердийн жишээ.\n\nТрир хотод төрсөн Карл Маркс (1818–1883) Гегелийн диалектикийг түүхэн материализм болгон хувиргасан. Фридрих Энгельстэй хамт „Коммунист намын тунхаг“ (1848): „Бүх орны пролетари нар нэгдэгтүн!“ болон „Капитал“ (1867)-ыг бичсэн. Гол нэр томьёо: Entfremdung (хөндийрөл), Mehrwert (нэмүү өртөг), Klassenkampf (ангийн тэмцэл), Produktionsmittel (үйлдвэрлэлийн хэрэгсэл).\n\nМонголын хувьд Марксын санаа далан жилийн түүхийг (1921–1990) тодорхойлсон. Олон монгол хүн эдгээр нэр томьёог анх оросоор уншсан; германаар бол эдгээр нь эх хувь.",
      ),
      T(
        "Nietzsche",
        "Ницше",
        "Friedrich Nietzsche (1844–1900) wrote in a brilliant, aphoristic style. Famous ideas:\n• „Gott ist tot“ (Die fröhliche Wissenschaft, 1882): the end of traditional values, which humans must now create themselves.\n• Der Übermensch, der Wille zur Macht, die ewige Wiederkunft (eternal return).\n• Umwertung aller Werte (revaluation of all values).\n\nQuotes still used daily: „Was mich nicht umbringt, macht mich stärker.“ / „Wer ein Warum zum Leben hat, erträgt fast jedes Wie.“\n\nNietzsche's sister edited his works in a nationalist and antisemitic spirit after his illness; the Nazis later misused him. Modern editions restore his own texts. A C2 reader distinguishes the philosopher from his misuse.",
        "Фридрих Ницше (1844–1900) гайхалтай, афоризм хэв маягаар бичсэн. Алдартай санаа:\n• „Gott ist tot“ (Бурхан үхсэн; Die fröhliche Wissenschaft — Хөгжилтэй шинжлэх ухаан, 1882): уламжлалт үнэт зүйлсийн төгсгөл, одоо хүн өөрөө бүтээх ёстой.\n• Der Übermensch (дээд хүн), der Wille zur Macht (эрх мэдлийн хүсэл), die ewige Wiederkunft (мөнхийн эргэн ирэлт).\n• Umwertung aller Werte (бүх үнэт зүйлийг дахин үнэлэх).\n\nӨдөр бүр хэрэглэгддэг ишлэл: „Was mich nicht umbringt, macht mich stärker.“ (Намайг алаагүй зүйл намайг хүчирхэг болгодог.) / „Wer ein Warum zum Leben hat, erträgt fast jedes Wie.“ (Амьдрах „яагаад“-тай хүн бараг ямар ч „хэрхэн“-ийг тэсвэрлэнэ.)\n\nНицшег өвчилсний дараа эгч нь түүний бүтээлийг үндсэрхэг, еврейн эсрэг үзлээр засварласан; нацистууд хожим түүнийг буруугаар ашигласан. Орчин үеийн хэвлэлүүд түүний өөрийн бичвэрийг сэргээдэг. C2 уншигч философичийг түүнийг буруугаар ашигласнаас ялгадаг.",
      ),
      N("„aufheben“ in daily life: „Ich hebe den Brief auf“ (keep), „Das Verbot wurde aufgehoben“ (cancelled), „Er hebt den Stift auf“ (picks up). Hegel uses all three at once.", "Өдөр тутамд „aufheben“: „Ich hebe den Brief auf“ (хадгалах), „Das Verbot wurde aufgehoben“ (цуцлах), „Er hebt den Stift auf“ (өргөж авах). Гегель гурвуулыг нь зэрэг хэрэглэдэг."),
    ],
    [
      ["die Dialektik", "ди диалэктик", "dialectics", "диалектик"],
      ["aufheben", "ауфхээбэн", "to cancel / preserve / lift", "цуцлах / хадгалах / өргөх"],
      ["die Entfremdung", "ди энтфрэмдунг", "alienation", "хөндийрөл"],
      ["der Klassenkampf", "дэр классэнкампф", "class struggle", "ангийн тэмцэл"],
      ["der Wert", "дэр вээрт", "value", "үнэт зүйл"],
      ["ertragen", "эртраагэн", "to bear, to endure", "тэвчих"],
    ],
    [
      ["Proletarier aller Länder, vereinigt euch!", "пролэтаариэр аллэр лэндэр фэрайнигт ойх", "Бүх орны пролетари нар нэгдэгтүн!"],
      ["Was mich nicht umbringt, macht mich stärker.", "вас мих нихт умбринт махт мих штэркэр", "Намайг алаагүй зүйл намайг хүчирхэг болгодог."],
      ["Wer ein Warum zum Leben hat, erträgt fast jedes Wie.", "вээр айн варум цум лээбэн хат эртрээкт фаст йээдэс вии", "Амьдрах „яагаад“-тай хүн бараг ямар ч „хэрхэн“-ийг тэсвэрлэнэ."],
      ["Das Gesetz wurde letztes Jahr aufgehoben.", "дас гэзэц вурдэ лэцтэс яар ауфгэхоопэн", "Хуулийг өнгөрсөн жил хүчингүй болгосон."],
    ],
    [
      ["Hegel's „aufheben“ means…", "Гегелийн „aufheben“ гэдэг нь…", ["only 'to cancel'", "to cancel, preserve and lift at once", "to sleep", "to eat"], 1],
      ["The Communist Manifesto was written by Marx and…", "Коммунист намын тунхагийг Маркс ба … бичсэн", ["Hegel", "Engels", "Nietzsche", "Kant"], 1],
      ["„Gott ist tot“ is a phrase of…", "„Gott ist tot“ хэний хэллэг вэ?", ["Luther", "Nietzsche", "Goethe", "Marx"], 1],
      ["„die Entfremdung“ =", "„die Entfremdung“ =", ["alienation", "friendship", "travel", "freedom"], 0],
    ],
  ),
  L(
    "gc2-arendt-habermas",
    ["Arendt and Habermas: thinking after 1945", "Арендт ба Хабермас: 1945 оноос хойшх сэтгэлгээ"],
    ["The banality of evil, public discourse and the constitutional patriotism.", "Хорон муугийн энгийн байдал, олон нийтийн яриа хэлэлцээ, үндсэн хуулийн эх оронч үзэл."],
    30,
    [
      T(
        "Hannah Arendt (1906–1975)",
        "Ханна Арендт (1906–1975)",
        "Hannah Arendt, a Jewish philosopher from Königsberg and Hanover, fled Germany in 1933 and became an American citizen. She wrote „Elemente und Ursprünge totaler Herrschaft“ (The Origins of Totalitarianism).\n\nReporting on the trial of the Nazi organiser Adolf Eichmann in Jerusalem (1961), she coined the phrase „die Banalität des Bösen“ (the banality of evil): great crimes can be committed by ordinary bureaucrats who do not think about what they do. The idea caused fierce controversy.\n\nIn a famous TV interview with Günter Gaus (1964) she said that what remained for her of pre-Hitler Europe was „die Muttersprache“: „Es ist ja nicht die deutsche Sprache, die verrückt geworden ist.“ (After all, it wasn't the German language that went mad.)",
        "Кёнигсберг, Ганноверийн еврей философич Ханна Арендт 1933 онд Германаас дүрвэж, Америкийн иргэн болсон. „Elemente und Ursprünge totaler Herrschaft“ (Тоталитаризмын үүсэл)-ийг бичсэн.\n\nИерусалимд нацистын зохион байгуулагч Адольф Эйхманы шүүх хурлын (1961) тухай мэдээлэхдээ „die Banalität des Bösen“ (хорон муугийн энгийн байдал) гэсэн хэллэгийг гаргасан: агуу гэмт хэргийг хийж буй зүйлээ боддоггүй энгийн хүнд суртлынхан үйлдэж чадна. Энэ санаа ширүүн маргаан үүсгэсэн.\n\nГюнтер Гаустай хийсэн алдартай телевизийн ярилцлагадаа (1964) Гитлерээс өмнөх Европоос түүнд үлдсэн зүйл бол „эх хэл“ гэж хэлсэн: „Es ist ja nicht die deutsche Sprache, die verrückt geworden ist.“ (Эцсийн эцэст галзуурсан нь герман хэл биш шүү дээ.)",
      ),
      T(
        "Jürgen Habermas (born 1929)",
        "Юрген Хабермас (1929 онд төрсөн)",
        "Jürgen Habermas is the best-known living German philosopher (Frankfurt School). Key ideas:\n• Öffentlichkeit (the public sphere): democracy needs a space where citizens debate freely („Strukturwandel der Öffentlichkeit“, 1962).\n• Kommunikatives Handeln: people can reach agreement through rational discussion — „der zwanglose Zwang des besseren Arguments“ (the unforced force of the better argument).\n• Verfassungspatriotismus (constitutional patriotism): loyalty not to an ethnic nation but to the values of the constitution — an answer to German nationalism after 1945.\n\nHis German is notoriously difficult. A C2 test: read one paragraph of Habermas and summarise it in three simple sentences.",
        "Юрген Хабермас бол хамгийн алдартай амьд герман философич (Франкфуртын сургууль). Гол санаа:\n• Öffentlichkeit (олон нийтийн орон зай): ардчилалд иргэд чөлөөтэй хэлэлцэх орон зай хэрэгтэй („Strukturwandel der Öffentlichkeit“, 1962).\n• Kommunikatives Handeln (харилцааны үйлдэл): хүмүүс оновчтой хэлэлцүүлгээр тохиролцоонд хүрч чадна — „der zwanglose Zwang des besseren Arguments“ (илүү сайн үндэслэлийн албадлагагүй хүч).\n• Verfassungspatriotismus (үндсэн хуулийн эх оронч үзэл): угсаатны үндэстэнд биш, үндсэн хуулийн үнэт зүйлсэд үнэнч байх — 1945 оноос хойшх германы үндсэрхэг үзэлд өгсөн хариу.\n\nТүүний герман хэл хэцүү гэдгээрээ алдартай. C2 сорилт: Хабермасын нэг догол мөрийг уншаад гурван энгийн өгүүлбэрээр хураангуйл.",
      ),
      N("Arendt's interview with Gaus („Zur Person“, 1964) is available online. Listen to her clear, slightly old-fashioned German: excellent C2 listening practice.", "Арендтын Гаустай хийсэн ярилцлага („Zur Person“, 1964) онлайнаар бий. Түүний тодорхой, бага зэрэг хуучинсаг герман хэлийг сонс: C2 сонсголын гайхалтай дасгал."),
    ],
    [
      ["die Banalität", "ди баналитээт", "banality", "энгийн, жирийн байдал"],
      ["das Böse", "дас бёозэ", "evil", "хорон муу"],
      ["die Öffentlichkeit", "ди ёффэнтлихкайт", "the public, public sphere", "олон нийт"],
      ["der Zwang", "дэр цванг", "compulsion, force", "албадлага"],
      ["die Herrschaft", "ди хэршафт", "rule, domination", "ноёрхол, засаглал"],
      ["verrückt", "фэррүкт", "mad, crazy", "галзуу"],
    ],
    [
      ["Arendt sprach von der Banalität des Bösen.", "арэнт шпраах фон дэр баналитээт дэс бёозэн", "Арендт хорон муугийн энгийн байдлын тухай ярьсан."],
      ["Es ist ja nicht die deutsche Sprache, die verrückt geworden ist.", "эс ист яа нихт ди дойчэ шпраахэ ди фэррүкт гэвордэн ист", "Эцсийн эцэст галзуурсан нь герман хэл биш шүү дээ."],
      ["Demokratie braucht eine kritische Öffentlichkeit.", "дэмократии браухт айнэ критишэ ёффэнтлихкайт", "Ардчилалд шүүмжлэлт олон нийт хэрэгтэй."],
      ["Es zählt der zwanglose Zwang des besseren Arguments.", "эс цээльт дэр цванглоозэ цванг дэс бэссэрэн аргумэнтс", "Илүү сайн үндэслэлийн албадлагагүй хүч л чухал."],
    ],
    [
      ["„die Banalität des Bösen“ was coined by…", "„die Banalität des Bösen“-ийг хэн гаргасан бэ?", ["Habermas", "Arendt", "Kant", "Brecht"], 1],
      ["„Verfassungspatriotismus“ is loyalty to…", "„Verfassungspatriotismus“ нь … -д үнэнч байх", ["an ethnic nation", "the values of the constitution", "a king", "a party"], 1],
      ["„Öffentlichkeit“ means…", "„Öffentlichkeit“ гэдэг нь…", ["the public sphere", "openness of a door", "office hours", "publication date"], 0],
      ["Arendt reported on the trial of…", "Арендт хэний шүүх хурлын тухай мэдээлсэн бэ?", ["Hitler", "Eichmann", "Göring", "Honecker"], 1],
    ],
  ),
  L(
    "gc2-unuebersetzbare-woerter",
    ["„Untranslatable“ German words", "„Орчуулагдашгүй“ герман үгс"],
    ["Heimat, Gemütlichkeit, Sehnsucht, Schadenfreude, Feierabend — and their Mongolian cousins.", "Heimat, Gemütlichkeit, Sehnsucht, Schadenfreude, Feierabend — ба тэдний монгол төрөл."],
    30,
    [
      T(
        "Words that carry a culture",
        "Соёл тээсэн үгс",
        "Some German words have no exact equivalent and are often borrowed into other languages:\n• Heimat: home, homeland, the place of belonging — emotional, sometimes politically loaded; Germany even has a „Heimatministerium“.\n• Gemütlichkeit: cosiness, warmth, relaxed togetherness (a café, candles, friends).\n• Sehnsucht: deep longing for something far away or lost.\n• Fernweh: longing for faraway places (the opposite of Heimweh, homesickness).\n• Schadenfreude: joy at another's misfortune.\n• Zeitgeist: the spirit of the time.\n• Weltschmerz: sadness about the state of the world.\n• Torschlusspanik: panic that time is running out (to marry, to have children…).\n• Fremdschämen: being embarrassed on behalf of someone else.",
        "Зарим герман үг яг дүйцэлгүй бөгөөд ихэвчлэн бусад хэлэнд зээлэгддэг:\n• Heimat: гэр, эх нутаг, харьяалагдах газар — сэтгэл хөдлөлтэй, заримдаа улс төрийн өнгөтэй; Германд бүр „Heimatministerium“ бий.\n• Gemütlichkeit: дулаан тухтай байдал, тайван хамт байх (кафе, лаа, найзууд).\n• Sehnsucht: хол буюу алдсан зүйлийг гүн санагалзах.\n• Fernweh: алс холын газрыг санагалзах (Heimweh буюу гэрээ санахын эсрэг).\n• Schadenfreude: бусдын зовлонд баярлах.\n• Zeitgeist: цаг үеийн сүнс.\n• Weltschmerz: дэлхийн байдалд гуних.\n• Torschlusspanik: цаг дуусч байна гэсэн сандрал (гэрлэх, хүүхэдтэй болох …).\n• Fremdschämen: бусдын өмнөөс ичих.",
      ),
      T(
        "Mongolian equivalents?",
        "Монгол дүйцэл байдаг уу?",
        "Mongolian has its own culture-bound words that German lacks:\n• нутаг: close to Heimat, but tied to land, pasture and birthplace; „нутаг усандаа“.\n• хөдөө: the countryside, but with the freedom and space of the steppe, not „das Land“ with fields and villages.\n• бууз, айраг, гэр: realia (see C1 module 10).\n• санаа зовох / сэтгэл: whole families of emotion words with no neat German match.\n\nA C2 translator does not search for a single word but explains, paraphrases or keeps the original with a short explanation: „sein nutag — das Weideland seiner Kindheit, das für Mongolen mehr ist als Heimat“.",
        "Монгол хэлэнд германд байхгүй өөрийн соёлтой холбоотой үгс бий:\n• нутаг: Heimat-тай ойр ч газар, бэлчээр, төрсөн газартай холбоотой; „нутаг усандаа“.\n• хөдөө: хөдөө нутаг, гэхдээ тал нутгийн эрх чөлөө, уудам орон зайтай, тариалан, тосгонтой „das Land“ биш.\n• бууз, айраг, гэр: реали (C1-ийн 10-р бүлгийг үз).\n• санаа зовох / сэтгэл: германд яг тохирох үггүй сэтгэл хөдлөлийн бүхэл бүтэн үгсийн бүлэг.\n\nC2 орчуулагч ганц үг хайдаггүй, харин тайлбарлах, тойруулан хэлэх, эсвэл эх үгийг богино тайлбартай хадгалдаг: „sein nutag — das Weideland seiner Kindheit, das für Mongolen mehr ist als Heimat“ (түүний нутаг — монголчуудад Heimat-аас илүү утгатай бага насны бэлчээр).",
      ),
      N("C2 speaking topic: „Welches Wort Ihrer Muttersprache würden Sie gern ins Deutsche exportieren — und warum?“", "C2 ярианы сэдэв: „Эх хэлнийхээ аль үгийг герман хэлэнд экспортлохыг хүсэх вэ — яагаад?“"),
    ],
    [
      ["die Heimat", "ди хаймаат", "home, homeland", "эх нутаг, төрсөн нутаг"],
      ["die Gemütlichkeit", "ди гэмүүтлихкайт", "cosiness", "дулаан тухтай байдал"],
      ["das Fernweh", "дас фэрнвээ", "longing for faraway places", "алс холыг санагалзах"],
      ["das Heimweh", "дас хаймвээ", "homesickness", "гэрээ санах"],
      ["die Schadenfreude", "ди шаадэнфройдэ", "malicious joy", "бусдын зовлонд баярлах"],
      ["der Zeitgeist", "дэр цайтгайст", "spirit of the time", "цаг үеийн сүнс"],
      ["fremdschämen", "фрэмтшээмэн", "to be embarrassed for someone", "бусдын өмнөөс ичих"],
    ],
    [
      ["Im Winter habe ich oft Heimweh nach der Mongolei.", "им винтэр хаабэ их офт хаймвээ наах дэр монголай", "Өвлийн улиралд би Монголоо их санадаг."],
      ["Bei Kerzenlicht und Tee wird es richtig gemütlich.", "бай кэрцэнлихт унт тээ вирт эс рихтих гэмүүтлих", "Лааны гэрэл, цайтай бол үнэхээр тухтай болно."],
      ["Seit meiner Kindheit habe ich Fernweh.", "зайт майнэр киндхайт хаабэ их фэрнвээ", "Бага наснаасаа би алс холыг санагалздаг."],
      ["Bei dieser Rede musste ich mich fremdschämen.", "бай диизэр рээдэ мустэ их мих фрэмтшээмэн", "Энэ илтгэлийг сонсоод би түүний өмнөөс ичсэн."],
    ],
    [
      ["„Fernweh“ is the opposite of…", "„Fernweh“ бол … -ийн эсрэг", ["Heimweh", "Schadenfreude", "Zeitgeist", "Gemütlichkeit"], 0],
      ["„Schadenfreude“ means…", "„Schadenfreude“ гэдэг нь…", ["joy at another's misfortune", "fear of damage", "insurance", "kindness"], 0],
      ["„Torschlusspanik“ is panic that…", "„Torschlusspanik“ бол … гэсэн сандрал", ["the door is locked", "time is running out", "the train is late", "you lost your key"], 1],
      ["The best way to translate „нутаг“ into German is often…", "„нутаг“-ийг германаар орчуулах хамгийн сайн арга ихэвчлэн…", ["always 'Land'", "to keep it and explain it", "to leave it out", "'Stadt'"], 1],
    ],
  ),
  L(
    "gc2-philosophischer-essay",
    ["Writing a philosophical essay", "Философийн эссэ бичих"],
    ["From a question to a reasoned position: the German Essay tradition.", "Асуултаас үндэслэлтэй байр суурь хүртэл: Германы эссэгийн уламжлал."],
    30,
    [
      T(
        "The essay as an attempt",
        "Оролдлого болох эссэ",
        "„Essay“ comes from French „essai“: an attempt. Unlike the strict Erörterung, a German essay may think aloud, test ideas, use examples from literature and life and even end with an open question. It still needs clear logic.\n\nTypical structure:\n1. A question that is really open: „Macht Technik uns freier?“ „Braucht der Mensch Heimat?“\n2. Clarification of the key terms (Begriffsklärung): „Was heißt hier ‚frei‘?“\n3. Positions of thinkers (Kant, Arendt, a Mongolian proverb…) and your critique.\n4. Your own position, carefully limited: „Zumindest in einem Punkt …“\n5. An outlook or open question.",
        "„Essay“ нь франц „essai“ буюу оролдлого гэсэн үгнээс гаралтай. Хатуу Erörterung-аас ялгаатай нь герман эссэ чангаар сэтгэж, санааг туршиж, уран зохиол, амьдралын жишээ ашиглаж, бүр нээлттэй асуултаар төгсөж болно. Гэхдээ тодорхой логик хэрэгтэй хэвээр.\n\nЕрдийн бүтэц:\n1. Үнэхээр нээлттэй асуулт: „Технологи биднийг илүү эрх чөлөөтэй болгодог уу?“ „Хүнд нутаг хэрэгтэй юу?“\n2. Гол ойлголтыг тодруулах (Begriffsklärung): „Энд ‚эрх чөлөөтэй‘ гэж юуг хэлж байна вэ?“\n3. Сэтгэгчдийн байр суурь (Кант, Арендт, монгол зүйр үг …) ба таны шүүмж.\n4. Болгоомжтой хязгаарласан өөрийн байр суурь: „Zumindest in einem Punkt …“ (Наад зах нь нэг зүйлд …)\n5. Ирээдүйн төсөөлөл эсвэл нээлттэй асуулт.",
      ),
      T(
        "Language of reflection",
        "Эргэцүүллийн хэл",
        "• Defining: „Unter … verstehe ich im Folgenden …“ (By … I shall understand…)\n• Distinguishing: „Hier gilt es zu unterscheiden zwischen … und …“\n• Conceding: „Zwar …, doch …“ / „Gewiss lässt sich einwenden, dass …“\n• Thinking a possibility through: „Angenommen, … — was folgte daraus?“ (Konjunktiv II)\n• Taking a stand: „Mir scheint, dass …“ / „Ich neige zu der Auffassung, dass …“\n• Leaving open: „Ob … , bleibt eine offene Frage.“\n\nThe Goethe C2 writing exam includes a reflective text of this kind. Quality of thought and precision of language count equally.",
        "• Тодорхойлох: „Unter … verstehe ich im Folgenden …“ (Цаашид … гэдэгт би … -ыг ойлгоно.)\n• Ялгах: „Hier gilt es zu unterscheiden zwischen … und …“ (Энд … ба … -ыг ялгах хэрэгтэй.)\n• Хүлээн зөвшөөрөх: „Zwar …, doch …“ (Тийм ч гэсэн …) / „Gewiss lässt sich einwenden, dass …“ (… гэж эсэргүүцэж болох нь мэдээж.)\n• Боломжийг бодож үзэх: „Angenommen, … — was folgte daraus?“ (… гэж үзье — үүнээс юу гарах вэ? Konjunktiv II)\n• Байр суурь илэрхийлэх: „Mir scheint, dass …“ / „Ich neige zu der Auffassung, dass …“ (Би … гэсэн байр сууриас хандах хандлагатай.)\n• Нээлттэй орхих: „Ob … , bleibt eine offene Frage.“ (… эсэх нь нээлттэй асуулт хэвээр.)\n\nGoethe C2 бичгийн шалгалтад ийм төрлийн эргэцүүллийн бичвэр ордог. Сэтгэлгээний чанар, хэлний нарийвчлал адил тоологдоно.",
      ),
      N("Practise: write 400 words on „Braucht der Mensch Heimat?“, using Kant's Mündigkeit, the German Heimat and the Mongolian нутаг.", "Дасгал: Кантын Mündigkeit, германы Heimat, монгол нутаг ойлголтыг ашиглан „Хүнд нутаг хэрэгтэй юу?“ сэдвээр 400 үг бич."),
    ],
    [
      ["der Essay", "дэр эссэй", "essay", "эссэ"],
      ["die Begriffsklärung", "ди бэгрифсклээрунг", "clarifying terms", "ойлголтыг тодруулах"],
      ["unterscheiden", "унтэршайдэн", "to distinguish", "ялгах"],
      ["einwenden", "айнвэндэн", "to object", "эсэргүүцэх"],
      ["angenommen", "ангэноммэн", "supposing", "гэж үзье"],
      ["neigen zu", "найгэн цу", "to tend towards", "хандлагатай байх"],
    ],
    [
      ["Unter Freiheit verstehe ich im Folgenden die Möglichkeit zu wählen.", "унтэр фрайхайт фэрштээ их им фольгэндэн ди мёоглихкайт цу вээлэн", "Цаашид эрх чөлөө гэдэгт би сонгох боломжийг ойлгоно."],
      ["Hier gilt es zu unterscheiden zwischen Wissen und Meinung.", "хиир гильт эс цу унтэршайдэн цвишэн виссэн унт майнунг", "Энд мэдлэг ба үзэл бодлыг ялгах хэрэгтэй."],
      ["Angenommen, wir hätten keine Heimat — was folgte daraus?", "ангэноммэн вир хэттэн кайнэ хаймаат вас фольгтэ дараус", "Бидэнд нутаг байхгүй гэж үзье — үүнээс юу гарах вэ?"],
      ["Ob Technik uns freier macht, bleibt eine offene Frage.", "об тэхник унс фрайэр махт блайпт айнэ оффэнэ фраагэ", "Технологи биднийг илүү эрх чөлөөтэй болгодог эсэх нь нээлттэй асуулт хэвээр."],
    ],
    [
      ["„Essay“ originally means…", "„Essay“ анх … гэсэн утгатай", ["an attempt", "a test", "a story", "a letter"], 0],
      ["„Unter … verstehe ich …“ is used to…", "„Unter … verstehe ich …“-ийг … хэрэглэдэг", ["define a term", "end the essay", "greet the reader", "give statistics"], 0],
      ["„Angenommen, …“ introduces…", "„Angenommen, …“ юуг оруулдаг вэ?", ["a hypothesis", "a quotation", "a date", "an apology"], 0],
      ["Compared with an Erörterung, an essay may…", "Erörterung-тэй харьцуулахад эссэ…", ["have no logic", "think aloud and end with an open question", "only list facts", "be only 50 words"], 1],
    ],
  ),
];

/* ───────────── Module 6: Legal, diplomatic and economic German ───────────── */

const m6 = [
  L(
    "gc2-juristendeutsch",
    ["Legal German", "Хуулийн герман хэл"],
    ["Paragraphs, Absätze, the language of laws and court decisions.", "Зүйл, хэсэг, хууль ба шүүхийн шийдвэрийн хэл."],
    30,
    [
      T(
        "How laws are written",
        "Хуулийг хэрхэн бичдэг вэ",
        "German laws are divided into Paragrafen (§) — in the constitution Artikel (Art.) — and these into Absätze (Abs.) and Sätze (S.): „§ 823 Abs. 1 BGB“. Main codes: BGB (Bürgerliches Gesetzbuch, civil code, 1900), StGB (Strafgesetzbuch, criminal code), GG (Grundgesetz).\n\nLegal style:\n• Conditional structure: Tatbestand → Rechtsfolge: „Wer vorsätzlich oder fahrlässig … verletzt, ist … zum Ersatz des daraus entstehenden Schadens verpflichtet.“ (§ 823 BGB)\n• „Wer …, wird … bestraft“: the typical criminal law sentence.\n• Precise distinctions: vorsätzlich (intentionally) vs. fahrlässig (negligently); Besitz (possession) vs. Eigentum (ownership); Mord (murder) vs. Totschlag (manslaughter).\n• Modal meanings: „ist verpflichtet“ (must), „kann“ (may — discretion), „soll“ (should, normally must).",
        "Германы хуулийг Paragrafen (§) — үндсэн хуульд Artikel (Art.) — болгон, тэдгээрийг Absätze (Abs., хэсэг), Sätze (S., өгүүлбэр) болгон хуваадаг: „§ 823 Abs. 1 BGB“. Гол хуулиуд: BGB (Bürgerliches Gesetzbuch, Иргэний хууль, 1900), StGB (Strafgesetzbuch, Эрүүгийн хууль), GG (Grundgesetz, Үндсэн хууль).\n\nХуулийн хэв маяг:\n• Нөхцөлт бүтэц: Tatbestand (бүрэлдэхүүн) → Rechtsfolge (хуулийн үр дагавар): „Wer vorsätzlich oder fahrlässig … verletzt, ist … zum Ersatz des daraus entstehenden Schadens verpflichtet.“ (Хэн санаатай эсвэл болгоомжгүйгээр … зөрчсөн бол үүнээс үүдэх хохирлыг нөхөн төлөх үүрэгтэй; § 823 BGB)\n• „Wer …, wird … bestraft“ (Хэн …, тэр … шийтгэгдэнэ): эрүүгийн хуулийн ердийн өгүүлбэр.\n• Нарийн ялгаа: vorsätzlich (санаатай) ба fahrlässig (болгоомжгүй); Besitz (эзэмшил) ба Eigentum (өмч); Mord (санаатай алах) ба Totschlag (хүн алах).\n• Модаль утга: „ist verpflichtet“ (заавал), „kann“ (болно — үзэмжээр), „soll“ (ёстой, ихэвчлэн заавал).",
      ),
      T(
        "Court decisions",
        "Шүүхийн шийдвэр",
        "A judgement (Urteil) has: Rubrum (parties), Tenor (the decision: „Die Klage wird abgewiesen.“), Tatbestand (facts), Entscheidungsgründe (reasons). Courts speak „Im Namen des Volkes“.\n\nKey vocabulary: der Kläger / die Klägerin (plaintiff), der / die Beklagte (defendant in civil cases), der / die Angeklagte (accused in criminal cases), die Klage einreichen (to file a suit), Berufung / Revision einlegen (to appeal), der Vergleich (settlement), die Verjährung (statute of limitations), rechtskräftig (final, legally binding).\n\nLegal German is hard even for Germans; „Juristendeutsch“ is a byword for incomprehensibility. Many courts and ministries now work on „bürgernahe Sprache“ (citizen-friendly language).",
        "Шүүхийн шийдвэр (Urteil)-д: Rubrum (талууд), Tenor (шийдвэр: „Die Klage wird abgewiesen.“ — Нэхэмжлэлийг хэрэгсэхгүй болгов.), Tatbestand (баримт), Entscheidungsgründe (үндэслэл) байна. Шүүх „Ард түмний нэрийн өмнөөс“ (Im Namen des Volkes) ярьдаг.\n\nГол үг: der Kläger / die Klägerin (нэхэмжлэгч), der / die Beklagte (иргэний хэргийн хариуцагч), der / die Angeklagte (эрүүгийн хэргийн шүүгдэгч), die Klage einreichen (нэхэмжлэл гаргах), Berufung / Revision einlegen (давж заалдах), der Vergleich (эвлэрэл), die Verjährung (хөөн хэлэлцэх хугацаа), rechtskräftig (хүчин төгөлдөр, эцсийн).\n\nХуулийн герман хэл германчуудад ч хэцүү; „Juristendeutsch“ гэдэг нь ойлгомжгүй байдлын ижил утгатай үг. Олон шүүх, яам одоо „bürgernahe Sprache“ (иргэнд ойр хэл) дээр ажиллаж байна.",
      ),
      N("This lesson is for understanding legal language. For a real legal problem in Germany, consult a lawyer (Rechtsanwalt) or a Verbraucherzentrale.", "Энэ хичээл хуулийн хэлийг ойлгоход зориулагдсан. Германд бодит хуулийн асуудал гарвал өмгөөлөгч (Rechtsanwalt) эсвэл хэрэглэгчийн төвд (Verbraucherzentrale) хандаарай."),
    ],
    [
      ["vorsätzlich", "форзэцлих", "intentionally", "санаатай"],
      ["fahrlässig", "фаарлэссих", "negligent(ly)", "болгоомжгүй"],
      ["der Kläger", "дэр клээгэр", "plaintiff", "нэхэмжлэгч"],
      ["der Angeklagte", "дэр ангэклаактэ", "the accused", "шүүгдэгч"],
      ["das Urteil", "дас уртайль", "judgement", "шүүхийн шийдвэр"],
      ["rechtskräftig", "рэхтскрэфтих", "legally binding, final", "хүчин төгөлдөр болсон"],
      ["das Eigentum", "дас айгэнтуум", "ownership, property", "өмч"],
    ],
    [
      ["Die Klage wurde abgewiesen.", "ди клаагэ вурдэ апгэвиизэн", "Нэхэмжлэлийг хэрэгсэхгүй болгов."],
      ["Wer vorsätzlich einen Schaden verursacht, muss ihn ersetzen.", "вээр форзэцлих айнэн шаадэн фэрурзахт мус иин эрзэцэн", "Санаатайгаар хохирол учруулсан хүн түүнийг нөхөн төлөх ёстой."],
      ["Das Urteil ist noch nicht rechtskräftig.", "дас уртайль ист нох нихт рэхтскрэфтих", "Шийдвэр одоогоор хүчин төгөлдөр болоогүй."],
      ["Der Angeklagte legte Berufung ein.", "дэр ангэклаактэ лээктэ бэруфунг айн", "Шүүгдэгч давж заалдсан."],
    ],
    [
      ["„§ 823 Abs. 1 BGB“ — „Abs.“ means…", "„§ 823 Abs. 1 BGB“ — „Abs.“ гэдэг нь…", ["Abschnitt / paragraph section (Absatz)", "address", "absent", "absolute"], 0],
      ["„fahrlässig“ means…", "„fahrlässig“ гэдэг нь…", ["intentionally", "negligently", "fast", "legally"], 1],
      ["The accused in a criminal case is…", "Эрүүгийн хэргийн шүүгдэгч…", ["der Kläger", "der Angeklagte", "der Richter", "der Zeuge"], 1],
      ["„Besitz“ vs. „Eigentum“: ownership is…", "„Besitz“ ба „Eigentum“: өмч нь…", ["Besitz", "Eigentum", "both", "neither"], 1],
    ],
  ),
  L(
    "gc2-vertraege",
    ["Reading contracts", "Гэрээ унших"],
    ["Rental, employment and purchase contracts: clauses and pitfalls.", "Түрээс, хөдөлмөр, худалдааны гэрээ: заалт ба занга."],
    30,
    [
      T(
        "Structure of a contract",
        "Гэрээний бүтэц",
        "A German contract (Vertrag) usually contains:\n• Vertragsparteien: „zwischen … (nachfolgend „Vermieter“) und … (nachfolgend „Mieter“)“\n• Vertragsgegenstand (subject of the contract): „Gegenstand dieses Vertrages ist …“\n• Pflichten der Parteien, Vergütung / Miete, Laufzeit (term), Kündigung (termination), Haftung (liability), Gerichtsstand (place of jurisdiction).\n• Salvatorische Klausel (severability clause): „Sollte eine Bestimmung dieses Vertrages unwirksam sein, so bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.“\n• Schriftformklausel: „Änderungen bedürfen der Schriftform.“ (Changes must be in writing.)\n\nNote the formal constructions: „nachfolgend“, „vorstehend“ (above), „unberührt bleiben“ (remain unaffected), „bedürfen + Gen“.",
        "Германы гэрээ (Vertrag)-нд ихэвчлэн:\n• Vertragsparteien (гэрээний талууд): „… (цаашид „Түрээслүүлэгч“) ба … (цаашид „Түрээслэгч“) хооронд“\n• Vertragsgegenstand (гэрээний зүйл): „Энэ гэрээний зүйл нь …“\n• Талуудын үүрэг, Vergütung / Miete (хөлс / түрээс), Laufzeit (хугацаа), Kündigung (цуцлалт), Haftung (хариуцлага), Gerichtsstand (харьяалах шүүх).\n• Salvatorische Klausel (хэсэгчлэн хүчингүй болох заалт): „Энэ гэрээний аль нэг заалт хүчингүй болсон тохиолдолд бусад заалтын хүчин төгөлдөр байдалд нөлөөлөхгүй.“\n• Schriftformklausel: „Änderungen bedürfen der Schriftform.“ (Өөрчлөлтийг бичгээр хийнэ.)\n\nАлбан бүтцийг анзаар: „nachfolgend“ (цаашид), „vorstehend“ (дээр дурдсан), „unberührt bleiben“ (нөлөөлөхгүй хэвээр байх), „bedürfen + Gen“ (шаардах).",
      ),
      T(
        "Typical traps",
        "Түгээмэл занга",
        "• Mietvertrag: Kaution (deposit — legally max. three months' net rent), Nebenkosten (utilities) and their annual statement (Nebenkostenabrechnung), Schönheitsreparaturen (decorating when moving out — many such clauses are invalid), Staffelmiete / Indexmiete (rent rising by steps or with inflation).\n• Arbeitsvertrag: Probezeit, Kündigungsfrist, Überstunden („mit dem Gehalt abgegolten“ — paid with the salary: check!), Wettbewerbsverbot (non-compete).\n• Kaufvertrag / online: Widerrufsrecht (14-day right of withdrawal for online purchases in the EU), Gewährleistung (statutory warranty, 2 years for new goods) vs. Garantie (voluntary guarantee).\n• Kleingedrucktes (small print) and AGB (Allgemeine Geschäftsbedingungen, terms and conditions).\n\nRule: „Erst lesen, dann unterschreiben.“",
        "• Mietvertrag (түрээсийн гэрээ): Kaution (барьцаа — хуулиар хамгийн ихдээ гурван сарын цэвэр түрээс), Nebenkosten (нийтийн үйлчилгээний зардал), түүний жилийн тооцоо (Nebenkostenabrechnung), Schönheitsreparaturen (нүүхдээ засвар хийх — ийм олон заалт хүчингүй), Staffelmiete / Indexmiete (шатлан эсвэл инфляциар өсөх түрээс).\n• Arbeitsvertrag (хөдөлмөрийн гэрээ): Probezeit, Kündigungsfrist, Überstunden („mit dem Gehalt abgegolten“ — илүү цагийг цалинд оруулсан: шалга!), Wettbewerbsverbot (өрсөлдөхийг хориглох).\n• Kaufvertrag / онлайн: Widerrufsrecht (ЕХ-д онлайн худалдан авалтыг 14 хоногт буцаах эрх), Gewährleistung (хуулийн баталгаа, шинэ бараанд 2 жил) ба Garantie (сайн дурын баталгаа).\n• Kleingedrucktes (жижиг үсгээр бичсэн хэсэг), AGB (Allgemeine Geschäftsbedingungen, ерөнхий нөхцөл).\n\nДүрэм: „Эхлээд унш, дараа нь гарын үсэг зур.“",
      ),
      N("Rules such as the deposit limit or warranty periods can change and depend on the case. Tenants' associations (Mieterverein) give cheap advice in Germany.", "Барьцааны хязгаар, баталгааны хугацаа зэрэг дүрэм өөрчлөгдөж, тохиолдлоос хамаарч болно. Германд түрээслэгчдийн холбоо (Mieterverein) хямд зөвлөгөө өгдөг."),
    ],
    [
      ["der Vertrag", "дэр фэртраак", "contract", "гэрээ"],
      ["die Kaution", "ди кауциоон", "deposit", "барьцаа мөнгө"],
      ["die Haftung", "ди хафтунг", "liability", "хариуцлага"],
      ["unwirksam", "унвирксаам", "invalid", "хүчингүй"],
      ["das Widerrufsrecht", "дас виидэрруфсрэхт", "right of withdrawal", "буцаах эрх"],
      ["das Kleingedruckte", "дас кляйнгэдруктэ", "small print", "жижиг үсгээр бичсэн хэсэг"],
    ],
    [
      ["Änderungen dieses Vertrages bedürfen der Schriftform.", "эндэрунгэн диизэс фэртраагэс бэдүрфэн дэр шрифтформ", "Энэ гэрээний өөрчлөлтийг бичгээр хийнэ."],
      ["Die Kaution beträgt drei Nettokaltmieten.", "ди кауциоон бэтрээкт драй нэттокальтмиитэн", "Барьцаа нь гурван сарын цэвэр түрээс."],
      ["Die übrigen Bestimmungen bleiben unberührt.", "ди үүбригэн бэштиммунгэн блайбэн унбэрүүрт", "Бусад заалт нөлөөлөлгүй хэвээр үлдэнэ."],
      ["Lesen Sie immer auch das Kleingedruckte.", "лээзэн зи иммэр аух дас кляйнгэдруктэ", "Жижиг үсгээр бичсэн хэсгийг ч үргэлж уншаарай."],
    ],
    [
      ["A „salvatorische Klausel“ says that…", "„salvatorische Klausel“ … гэж заадаг", ["one invalid clause does not invalidate the rest", "the contract ends today", "the price doubles", "nobody is liable"], 0],
      ["„Änderungen bedürfen der Schriftform“ means changes…", "„Änderungen bedürfen der Schriftform“ — өөрчлөлтийг…", ["are forbidden", "must be in writing", "are free", "are oral"], 1],
      ["„die Kaution“ is…", "„die Kaution“ бол…", ["caution sign", "deposit", "contract", "rent increase"], 1],
      ["„Gewährleistung“ is…", "„Gewährleistung“ бол…", ["a voluntary guarantee", "the statutory warranty", "a discount", "a delivery date"], 1],
    ],
  ),
  L(
    "gc2-diplomatie",
    ["Diplomatic German", "Дипломат герман хэл"],
    ["Communiqués, protocol and the art of saying no politely.", "Мэдэгдэл, протокол, эелдгээр татгалзах урлаг."],
    30,
    [
      T(
        "The language of diplomacy",
        "Дипломатын хэл",
        "Diplomatic language is extremely indirect and coded:\n• „offener und konstruktiver Meinungsaustausch“ = they disagreed.\n• „Die Gespräche fanden in einer freundschaftlichen Atmosphäre statt.“ = no conflict.\n• „Wir nehmen die Entwicklung mit Sorge zur Kenntnis.“ = we strongly disapprove.\n• „Wir verurteilen aufs Schärfste …“ = the strongest condemnation.\n• „Die Bundesregierung bestellte den Botschafter ein.“ = the ambassador was summoned (a sign of protest).\n\nForms of address: Exzellenz (ambassadors), Herr Bundespräsident, Frau Bundeskanzlerin / Herr Bundeskanzler, Herr Minister.\n\nDocuments: das Kommuniqué, die Gemeinsame Erklärung (joint declaration), das Abkommen (agreement), der Staatsbesuch (state visit), die Verbalnote (diplomatic note).",
        "Дипломатын хэл маш шууд бус, кодлогдсон:\n• „offener und konstruktiver Meinungsaustausch“ (нээлттэй, бүтээлч санал солилцоо) = санал зөрөлдсөн.\n• „Die Gespräche fanden in einer freundschaftlichen Atmosphäre statt.“ (Яриа хэлэлцээ найрсаг уур амьсгалд болов.) = зөрчилгүй.\n• „Wir nehmen die Entwicklung mit Sorge zur Kenntnis.“ (Бид энэ үйл явдлыг санаа зовнилтойгоор анхааралдаа авч байна.) = эрс дургүйцэж байна.\n• „Wir verurteilen aufs Schärfste …“ (Бид … -ыг хамгийн хатуугаар буруушааж байна) = хамгийн хүчтэй буруушаалт.\n• „Die Bundesregierung bestellte den Botschafter ein.“ (Засгийн газар элчин сайдыг дуудсан.) = эсэргүүцлийн шинж тэмдэг.\n\nХандах хэлбэр: Exzellenz (элчин сайдад), Herr Bundespräsident, Frau Bundeskanzlerin / Herr Bundeskanzler, Herr Minister.\n\nБаримт бичиг: das Kommuniqué (мэдэгдэл), die Gemeinsame Erklärung (хамтарсан тунхаглал), das Abkommen (хэлэлцээр), der Staatsbesuch (төрийн айлчлал), die Verbalnote (дипломат нот).",
      ),
      T(
        "Germany–Mongolia in diplomatic language",
        "Дипломат хэлээр Герман–Монгол",
        "German–Mongolian relations are often described with fixed phrases: „vertrauensvolle Partnerschaft“, „langjährige Freundschaft“, „strategische Partnerschaft“ (the two countries agreed one during the 2020s — check the current status), „Mongolei als Demokratie in einer schwierigen Nachbarschaft“, „dritter Nachbar“.\n\nThe Mongolian „Third Neighbour policy“ (гуравдагч хөрш) — partners beyond Russia and China, such as Germany, Japan, the USA and the EU — is a favourite topic of German diplomats and journalists.\n\nWriting task: draft a short joint press statement (Gemeinsame Presseerklärung) after an imagined visit of a German minister to Ulaanbaatar, using at least five diplomatic phrases.",
        "Герман–Монголын харилцааг ихэвчлэн тогтсон хэллэгээр тодорхойлдог: „vertrauensvolle Partnerschaft“ (итгэлцэлд суурилсан түншлэл), „langjährige Freundschaft“ (олон жилийн нөхөрлөл), „strategische Partnerschaft“ (стратегийн түншлэл; хоёр улс 2020-иод онд тохиролцсон — одоогийн байдлыг шалга), „Mongolei als Demokratie in einer schwierigen Nachbarschaft“ (хүнд хөршлөлд буй ардчилал болох Монгол), „dritter Nachbar“ (гуравдагч хөрш).\n\nМонголын „Гуравдагч хөршийн бодлого“ — Орос, Хятадаас гадна Герман, Япон, АНУ, ЕХ зэрэг түншүүд — Германы дипломатч, сэтгүүлчдийн дуртай сэдэв.\n\nБичих даалгавар: Германы сайдын Улаанбаатарт хийсэн төсөөллийн айлчлалын дараах богино хамтарсан хэвлэлийн мэдэгдэл (Gemeinsame Presseerklärung)-ийн төслийг дор хаяж таван дипломат хэллэг ашиглан бич.",
      ),
      N("Diplomatic phrases are also useful in business: „Wir nehmen Ihre Bedenken ernst und werden sie sorgfältig prüfen“ often means „probably no“.", "Дипломат хэллэг бизнест ч хэрэгтэй: „Wir nehmen Ihre Bedenken ernst und werden sie sorgfältig prüfen“ (Таны санаа зовнилыг ноцтой авч, нягт судална) нь ихэвчлэн „магадгүй үгүй“ гэсэн утгатай."),
    ],
    [
      ["der Botschafter", "дэр боотшафтэр", "ambassador", "элчин сайд"],
      ["einbestellen", "айнбэштэллэн", "to summon (an ambassador)", "дуудах"],
      ["verurteilen", "фэрууртайлэн", "to condemn", "буруушаах"],
      ["das Abkommen", "дас апкоммэн", "agreement", "хэлэлцээр"],
      ["der Staatsbesuch", "дэр штаатсбэзуух", "state visit", "төрийн айлчлал"],
      ["zur Kenntnis nehmen", "цуур кэнтнис нээмэн", "to take note of", "анхааралдаа авах"],
    ],
    [
      ["Die Gespräche fanden in einer freundschaftlichen Atmosphäre statt.", "ди гэшпрээхэ фандэн ин айнэр фройнтшафтлихэн атмосфээрэ штат", "Яриа хэлэлцээ найрсаг уур амьсгалд болов."],
      ["Wir nehmen diese Entwicklung mit Sorge zur Kenntnis.", "вир нээмэн диизэ энтвиклунг мит зоргэ цуур кэнтнис", "Бид энэ үйл явдлыг санаа зовнилтойгоор анхааралдаа авч байна."],
      ["Das Auswärtige Amt bestellte den Botschafter ein.", "дас аусвэртигэ амт бэштэльтэ дээн боотшафтэр айн", "Гадаад хэргийн яам элчин сайдыг дуудсан."],
      ["Beide Länder verbindet eine langjährige Freundschaft.", "байдэ лэндэр фэрбиндэт айнэ лангйээригэ фройнтшафт", "Хоёр орныг олон жилийн нөхөрлөл холбодог."],
    ],
    [
      ["„offener und konstruktiver Meinungsaustausch“ usually means…", "„offener und konstruktiver Meinungsaustausch“ ихэвчлэн…", ["they agreed on everything", "they disagreed", "they had dinner", "nothing happened"], 1],
      ["Summoning an ambassador is a sign of…", "Элчин сайдыг дуудах нь … шинж тэмдэг", ["friendship", "protest", "a party", "a holiday"], 1],
      ["Ambassadors are addressed as…", "Элчин сайдад … гэж хандана", ["Majestät", "Exzellenz", "Hochwürden", "Herr Doktor only"], 1],
      ["Mongolia's „Third Neighbour“ policy concerns partners beyond…", "Монголын „Гуравдагч хөрш“ бодлого … -аас гадна түншүүдийг хамардаг", ["Japan and Korea", "Russia and China", "the EU", "Kazakhstan"], 1],
    ],
  ),
  L(
    "gc2-wirtschaftsdeutsch",
    ["Economic and financial German", "Эдийн засаг, санхүүгийн герман хэл"],
    ["Annual reports, the stock market and the language of central banks.", "Жилийн тайлан, хөрөнгийн бирж, төв банкны хэл."],
    30,
    [
      T(
        "Reading a company report",
        "Компанийн тайлан унших",
        "A Geschäftsbericht (annual report) contains: Bilanz (balance sheet), Gewinn- und Verlustrechnung (income statement), Umsatz (turnover), Gewinn / Verlust (profit / loss), EBIT, Eigenkapital (equity), Verbindlichkeiten (liabilities), Abschreibungen (depreciation), Dividende.\n\nTypical sentences:\n• „Der Umsatz stieg im Vergleich zum Vorjahr um 4,2 Prozent auf 12,3 Milliarden Euro.“\n• „Das operative Ergebnis blieb hinter den Erwartungen zurück.“\n• „Für das laufende Geschäftsjahr rechnen wir mit einem moderaten Wachstum.“\n• „Die Prognose wurde nach unten korrigiert.“ (= bad news, said softly)\n\nCompanies love positive verbs: „steigern“, „ausbauen“, „sich behaupten“ (to hold one's ground).",
        "Geschäftsbericht (жилийн тайлан)-д: Bilanz (баланс), Gewinn- und Verlustrechnung (орлогын тайлан), Umsatz (борлуулалт), Gewinn / Verlust (ашиг / алдагдал), EBIT, Eigenkapital (өөрийн хөрөнгө), Verbindlichkeiten (өр төлбөр), Abschreibungen (элэгдэл), Dividende (ногдол ашиг) байна.\n\nЕрдийн өгүүлбэр:\n• „Der Umsatz stieg im Vergleich zum Vorjahr um 4,2 Prozent auf 12,3 Milliarden Euro.“ (Борлуулалт өмнөх онтой харьцуулахад 4.2%-иар өсөж 12.3 тэрбум евро болсон.)\n• „Das operative Ergebnis blieb hinter den Erwartungen zurück.“ (Үйл ажиллагааны үр дүн хүлээлтээс доогуур байлаа.)\n• „Für das laufende Geschäftsjahr rechnen wir mit einem moderaten Wachstum.“ (Энэ санхүүгийн жилд дунд зэргийн өсөлт хүлээж байна.)\n• „Die Prognose wurde nach unten korrigiert.“ (Таамгийг доош нь засварлав. = муу мэдээ, зөөлөн хэлсэн)\n\nКомпаниуд эерэг үйл үгэнд дуртай: „steigern“ (нэмэгдүүлэх), „ausbauen“ (өргөжүүлэх), „sich behaupten“ (байр сууриа хадгалах).",
      ),
      T(
        "Markets and central banks",
        "Зах зээл ба төв банк",
        "Börse (stock exchange, the biggest in Frankfurt), der DAX (German share index), die Aktie (share), der Aktionär (shareholder), der Kurs (price), Kursgewinne / Kursverluste, die Anleihe (bond), die Rendite (yield).\n\nThe European Central Bank (Europäische Zentralbank, EZB) is in Frankfurt; the Deutsche Bundesbank is part of the euro system. Their language is famous for caution: „Der EZB-Rat hat beschlossen, die Leitzinsen unverändert zu lassen.“ / „Die Inflationsrisiken sind weiterhin aufwärtsgerichtet.“\n\nGermans are traditionally savers (Sparer) and fear inflation because of the hyperinflation of 1923. „Stabilität“ is a key word in German economic language.",
        "Börse (хөрөнгийн бирж, хамгийн том нь Франкфуртад), der DAX (Германы хувьцааны индекс), die Aktie (хувьцаа), der Aktionär (хувьцаа эзэмшигч), der Kurs (ханш), Kursgewinne / Kursverluste (ханшийн өсөлт / уналт), die Anleihe (бонд), die Rendite (өгөөж).\n\nЕвропын Төв банк (Europäische Zentralbank, EZB) Франкфуртад байрладаг; Deutsche Bundesbank нь евро системийн нэг хэсэг. Тэдний хэл болгоомжлолоороо алдартай: „Der EZB-Rat hat beschlossen, die Leitzinsen unverändert zu lassen.“ (ЕТБ-ны Зөвлөл бодлогын хүүг өөрчлөхгүй байхаар шийдвэрлэв.) / „Die Inflationsrisiken sind weiterhin aufwärtsgerichtet.“ (Инфляцийн эрсдэл дээшлэх чиглэлтэй хэвээр байна.)\n\nГерманчууд уламжлалт хуримтлуулагчид (Sparer) бөгөөд 1923 оны хэт инфляциас болж инфляциас айдаг. „Stabilität“ (тогтвортой байдал) бол Германы эдийн засгийн хэлний гол үг.",
      ),
      N("„nach unten korrigiert“, „hinter den Erwartungen zurückgeblieben“, „herausforderndes Umfeld“: three classic euphemisms for bad business results.", "„nach unten korrigiert“, „hinter den Erwartungen zurückgeblieben“, „herausforderndes Umfeld“ (хүнд орчин): бизнесийн муу үр дүнгийн сонгодог гурван эвфемизм."),
    ],
    [
      ["der Umsatz", "дэр умзац", "turnover, sales", "борлуулалт"],
      ["die Bilanz", "ди биланц", "balance sheet; outcome", "баланс; үр дүн"],
      ["die Aktie", "ди акциэ", "share", "хувьцаа"],
      ["der Leitzins", "дэр лайтцинс", "key interest rate", "бодлогын хүү"],
      ["die Rendite", "ди рэндиитэ", "yield, return", "өгөөж"],
      ["die Prognose", "ди прогноозэ", "forecast", "таамаг"],
    ],
    [
      ["Der Umsatz stieg um 4,2 Prozent.", "дэр умзац штииг ум фиир комма цвай процэнт", "Борлуулалт 4.2%-иар өссөн."],
      ["Die Prognose wurde nach unten korrigiert.", "ди прогноозэ вурдэ наах унтэн корригиирт", "Таамгийг доош нь засварласан."],
      ["Die EZB lässt die Leitzinsen unverändert.", "ди ээ-цэт-бээ лэст ди лайтцинзэн унфэрэндэрт", "ЕТБ бодлогын хүүг өөрчлөхгүй байна."],
      ["Das Unternehmen bewegt sich in einem herausfordernden Umfeld.", "дас унтэрнээмэн бэвээкт зих ин айнэм хэраусфордэрндэн умфэльт", "Компани хүнд орчинд үйл ажиллагаа явуулж байна."],
    ],
    [
      ["„der Umsatz“ is…", "„der Umsatz“ бол…", ["profit", "turnover / sales", "tax", "debt"], 1],
      ["„Die Prognose wurde nach unten korrigiert“ is…", "„Die Prognose wurde nach unten korrigiert“ бол…", ["good news", "bad news said softly", "a joke", "a legal term"], 1],
      ["The ECB is located in…", "ЕТБ хаана байрладаг вэ?", ["Berlin", "Frankfurt", "Brussels", "Munich"], 1],
      ["„der Leitzins“ is…", "„der Leitzins“ бол…", ["the key interest rate", "a leader's salary", "rent", "tax rate"], 0],
    ],
  ),
  L(
    "gc2-fachtexte-zusammenfassen",
    ["Summarising specialist texts", "Мэргэжлийн бичвэрийг хураангуйлах"],
    ["Condense law, economics and science for a general reader.", "Хууль, эдийн засаг, шинжлэх ухааныг энгийн уншигчид товчлох."],
    30,
    [
      T(
        "From expert to everyone",
        "Мэргэжилтнээс бүх хүнд",
        "A C2 user can take a difficult specialist text (a court decision, an economic report, a scientific study) and explain it to non-experts — in German this is called „allgemeinverständlich zusammenfassen“.\n\nSteps:\n1. Identify the core statement (Kernaussage): what is decided, found or claimed?\n2. Remove technical detail that does not change the meaning.\n3. Translate terms: „Die Klage wurde abgewiesen“ → „Das Gericht gab dem Kläger nicht recht.“ / „Die Inflation ist rückläufig“ → „Die Preise steigen langsamer.“\n4. Keep important limits: „vorläufig“, „unter bestimmten Bedingungen“, „laut der Studie“.\n5. Mark sources and reported speech (Konjunktiv I).",
        "C2 хэрэглэгч хэцүү мэргэжлийн бичвэр (шүүхийн шийдвэр, эдийн засгийн тайлан, шинжлэх ухааны судалгаа)-ийг авч мэргэжлийн бус хүмүүст тайлбарлаж чаддаг — германаар үүнийг „allgemeinverständlich zusammenfassen“ (бүгдэд ойлгомжтой хураангуйлах) гэдэг.\n\nАлхам:\n1. Гол санааг (Kernaussage) тодорхойл: юу шийдэгдсэн, илэрсэн эсвэл мэдэгдсэн бэ?\n2. Утгыг өөрчлөхгүй мэргэжлийн нарийн зүйлийг хас.\n3. Нэр томьёог орчуул: „Die Klage wurde abgewiesen“ → „Das Gericht gab dem Kläger nicht recht.“ (Шүүх нэхэмжлэгчийг зөв гэж үзээгүй.) / „Die Inflation ist rückläufig“ → „Die Preise steigen langsamer.“ (Үнэ удаан өсөж байна.)\n4. Чухал хязгаарлалтыг хадгал: „vorläufig“ (түр), „unter bestimmten Bedingungen“ (тодорхой нөхцөлд), „laut der Studie“ (судалгааны дагуу).\n5. Эх сурвалж, шууд бус яриаг тэмдэглэ (Konjunktiv I).",
      ),
      T(
        "Model summary",
        "Жишиг хураангуй",
        "Original (economic report, simplified): „Vor dem Hintergrund eines anhaltend schwachen Exportgeschäfts sowie gestiegener Energiekosten verzeichnete das verarbeitende Gewerbe im dritten Quartal einen Rückgang der Produktion um 1,8 Prozent gegenüber dem Vorquartal.“\n\nSummary for everyone: „Die Industrie hat im Sommer weniger produziert als im Frühjahr, und zwar 1,8 Prozent weniger. Gründe sind, dass das Ausland weniger deutsche Waren kauft und Energie teurer geworden ist.“\n\nNotice: Vorquartal → im Frühjahr; verarbeitendes Gewerbe → die Industrie; verzeichnete einen Rückgang → hat weniger produziert. The facts remain exactly the same.",
        "Эх бичвэр (эдийн засгийн тайлан, хялбарчилсан): „Экспортын үйл ажиллагаа сул хэвээр байгаа, эрчим хүчний зардал өссөн нөхцөлд боловсруулах үйлдвэрлэл гуравдугаар улиралд өмнөх улиралтай харьцуулахад үйлдвэрлэлээ 1.8%-иар бууруулсан.“\n\nБүгдэд зориулсан хураангуй: „Die Industrie hat im Sommer weniger produziert als im Frühjahr, und zwar 1,8 Prozent weniger. Gründe sind, dass das Ausland weniger deutsche Waren kauft und Energie teurer geworden ist.“ (Үйлдвэр зун хаврынхаас бага, тодруулбал 1.8%-иар бага үйлдвэрлэсэн. Шалтгаан нь гадаад орнууд Германы барааг бага худалдан авч, эрчим хүч үнэтэй болсон.)\n\nАнзаар: Vorquartal → im Frühjahr; verarbeitendes Gewerbe → die Industrie; verzeichnete einen Rückgang → hat weniger produziert. Баримт яг хэвээрээ.",
      ),
      N("This skill is tested in the Goethe C2 exam and is valuable in jobs as a translator, journalist or in international organisations in Ulaanbaatar.", "Энэ ур чадварыг Goethe C2 шалгалтад шалгадаг бөгөөд орчуулагч, сэтгүүлч, Улаанбаатар дахь олон улсын байгууллагын ажилд үнэ цэнэтэй."),
    ],
    [
      ["allgemeinverständlich", "альгэмайнфэрштэнтлих", "understandable for everyone", "бүгдэд ойлгомжтой"],
      ["die Kernaussage", "ди кэрнаусзаагэ", "core statement", "гол санаа"],
      ["verzeichnen", "фэрцайхнэн", "to record, to register", "бүртгэх, тэмдэглэх"],
      ["rückläufig", "рүклойфих", "declining", "буурч буй"],
      ["vorläufig", "форлойфих", "provisional", "түр зуурын"],
      ["das Quartal", "дас кварталь", "quarter (of a year)", "улирал"],
    ],
    [
      ["Die Kernaussage der Studie ist eindeutig.", "ди кэрнаусзаагэ дэр штудиэ ист айндойтих", "Судалгааны гол санаа тодорхой."],
      ["Die Inflation ist rückläufig.", "ди инфляциоон ист рүклойфих", "Инфляци буурч байна."],
      ["Das Ergebnis ist nur vorläufig.", "дас эргээпнис ист нуур форлойфих", "Үр дүн зөвхөн түр зуурынх."],
      ["Fassen Sie den Text allgemeinverständlich zusammen.", "фассэн зи дээн тэкст альгэмайнфэрштэнтлих цузаммэн", "Бичвэрийг бүгдэд ойлгомжтой хураангуйлна уу."],
    ],
    [
      ["„rückläufig“ means…", "„rückläufig“ гэдэг нь…", ["rising", "declining", "running back home", "stable"], 1],
      ["„Die Klage wurde abgewiesen“ in simple German:", "„Die Klage wurde abgewiesen“ энгийн герман хэлээр:", ["Das Gericht gab dem Kläger nicht recht.", "Der Kläger hat gewonnen.", "Die Klage ist neu.", "Es gibt kein Gericht."], 0],
      ["When summarising, you must keep…", "Хураангуйлахдаа … хадгалах ёстой", ["every technical term", "important limits like 'vorläufig'", "all numbers in words", "the original length"], 1],
      ["„das Quartal“ is…", "„das Quartal“ бол…", ["a city district", "a quarter of a year", "a quarterly magazine only", "a coin"], 1],
    ],
  ),
];

export const germanC2Part3: Module[] = [
  mod(5, "philosophie-und-schluesselbegriffe", bi("Philosophy and key German ideas", "Философи ба германы гол ойлголтууд"), bi("Kant, Hegel, Marx, Nietzsche, Arendt and Habermas, „untranslatable“ words and the philosophical essay.", "Кант, Гегель, Маркс, Ницше, Арендт, Хабермас, „орчуулагдашгүй“ үгс, философийн эссэ."), m5),
  mod(6, "recht-diplomatie-wirtschaft", bi("Legal, diplomatic and economic German", "Хууль, дипломат, эдийн засгийн герман хэл"), bi("Laws and court decisions, contracts, diplomatic language, economic reports and summarising specialist texts.", "Хууль ба шүүхийн шийдвэр, гэрээ, дипломат хэл, эдийн засгийн тайлан, мэргэжлийн бичвэрийг хураангуйлах."), m6),
];
