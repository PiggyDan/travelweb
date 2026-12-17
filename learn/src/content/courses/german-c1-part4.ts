import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C1 (Advanced, Goethe-Zertifikat C1 level), modules 7–8, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 7: History and memory ───────────── */

const m7 = [
  L(
    "gc1-weimar",
    ["The Weimar Republic", "Веймарын бүгд найрамдах улс"],
    ["Germany's first democracy, 1918–1933: hope, crisis and collapse.", "Германы анхны ардчилал, 1918–1933: итгэл найдвар, хямрал, сүйрэл."],
    25,
    [
      T(
        "A democracy born in defeat",
        "Ялагдлаас төрсөн ардчилал",
        "After the First World War the emperor (Kaiser Wilhelm II) abdicated in November 1918, and a republic was proclaimed. Its constitution was written in the city of Weimar in 1919, hence the name Weimarer Republik.\n\nIt faced enormous problems:\n• the Treaty of Versailles (Versailler Vertrag) with reparations, which many Germans felt was a humiliation;\n• the hyperinflation of 1923, when a loaf of bread cost billions of marks;\n• political violence from the extreme left and right;\n• the world economic crisis from 1929 (Weltwirtschaftskrise) with mass unemployment.\n\nAt the same time the „Goldene Zwanziger“ (Golden Twenties) brought a cultural boom: Bauhaus architecture, cinema (Metropolis), cabaret and the Berlin of Brecht and Marlene Dietrich.",
        "Дэлхийн нэгдүгээр дайны дараа 1918 оны 11-р сард эзэн хаан (Kaiser Wilhelm II) хаан ширээнээс буусан бөгөөд бүгд найрамдах улс тунхаглагдсан. Үндсэн хуулийг нь 1919 онд Веймар хотод бичсэн тул Weimarer Republik гэж нэрлэгдсэн.\n\nАсар их бэрхшээлтэй тулгарсан:\n• олон германчууд доромжлол гэж үзсэн нөхөн төлбөртэй Версалийн гэрээ (Versailler Vertrag);\n• нэг талх хэдэн тэрбум марк болсон 1923 оны хэт инфляци;\n• хэт зүүн ба хэт барууны улс төрийн хүчирхийлэл;\n• 1929 оноос эхэлсэн дэлхийн эдийн засгийн хямрал (Weltwirtschaftskrise), олон нийтийн ажилгүйдэл.\n\nҮүний зэрэгцээ „Goldene Zwanziger“ (Алтан хорьдугаар он) соёлын өсөлт авчирсан: Баухаус архитектур, кино (Metropolis), кабаре, Брехт, Марлен Дитрихийн Берлин.",
      ),
      T(
        "Why did it fail?",
        "Яагаад бүтэлгүйтсэн бэ?",
        "Historians name several causes: weak support for democracy among elites, the army and the courts („Republik ohne Republikaner“), the economic crisis, a constitution that allowed the president to rule by emergency decree (Artikel 48), and the split between democratic parties.\n\nOn 30 January 1933 President Hindenburg appointed Adolf Hitler Reichskanzler. Within months, democracy was destroyed.\n\nThe lessons of Weimar shaped the Grundgesetz of 1949: a strong constitutional court, the five-percent threshold, a weak president and the idea of „wehrhafte Demokratie“ (a democracy that can defend itself).",
        "Түүхчид хэд хэдэн шалтгааныг нэрлэдэг: элит, арми, шүүхийн ардчиллыг сул дэмжсэн („Republik ohne Republikaner“ — бүгд найрамдагчгүй бүгд найрамдах улс), эдийн засгийн хямрал, ерөнхийлөгчид онц байдлын зарлигаар засаглах эрх олгосон үндсэн хууль (48-р зүйл), ардчилсан намуудын хуваагдал.\n\n1933 оны 1-р сарын 30-нд Ерөнхийлөгч Хинденбург Адольф Гитлерийг Рейхийн канцлераар томилсон. Хэдхэн сарын дотор ардчилал устгагдсан.\n\nВеймарын сургамж 1949 оны Үндсэн хуулийг тодорхойлсон: хүчтэй үндсэн хуулийн шүүх, таван хувийн босго, сул ерөнхийлөгч, „wehrhafte Demokratie“ (өөрийгөө хамгаалж чадах ардчилал)-ийн санаа.",
      ),
      N("„Weimarer Verhältnisse“ (Weimar conditions) is still used today as a warning about political instability.", "„Weimarer Verhältnisse“ (Веймарын нөхцөл байдал) гэдгийг өнөөдөр ч улс төрийн тогтворгүй байдлын тухай сэрэмжлүүлэг болгон хэрэглэдэг."),
    ],
    [
      ["abdanken", "апданкэн", "to abdicate", "хаан ширээнээс буух"],
      ["die Reparationen", "ди рэпарациоонэн", "reparations", "дайны нөхөн төлбөр"],
      ["die Hyperinflation", "ди хюпэринфляциоон", "hyperinflation", "хэт инфляци"],
      ["die Weltwirtschaftskrise", "ди вэльтвиртшафтскриизэ", "Great Depression", "дэлхийн эдийн засгийн хямрал"],
      ["die Notverordnung", "ди ноотфэрордунг", "emergency decree", "онц байдлын зарлиг"],
      ["wehrhaft", "веерхафт", "able to defend itself", "өөрийгөө хамгаалах чадвартай"],
    ],
    [
      ["Im Jahr 1923 kostete ein Brot Milliarden Mark.", "им яар нойнцээнхундэрт драйунтцванциг костэтэ айн броот миллиардэн марк", "1923 онд нэг талх хэдэн тэрбум марк байсан."],
      ["Die Weimarer Republik scheiterte an vielen Krisen.", "ди ваймарэр рэпублик шайтэртэ ан фиилэн криизэн", "Веймарын бүгд найрамдах улс олон хямралаас болж сүйрсэн."],
      ["Die Zwanzigerjahre waren kulturell sehr lebendig.", "ди цванцигэрйаарэ ваарэн культурэль зээр лэбэндих", "Хорьдугаар он соёлын хувьд их идэвхтэй байсан."],
      ["Das Grundgesetz zog Lehren aus Weimar.", "дас грунтгэзэц цоок лээрэн аус ваймар", "Үндсэн хууль Веймараас сургамж авсан."],
    ],
    [
      ["The Weimar constitution was written in…", "Веймарын үндсэн хуулийг хаана бичсэн бэ?", ["Berlin", "Weimar", "Bonn", "Munich"], 1],
      ["The hyperinflation peaked in…", "Хэт инфляци хэзээ оргилдоо хүрсэн бэ?", ["1919", "1923", "1929", "1933"], 1],
      ["„Republik ohne Republikaner“ means…", "„Republik ohne Republikaner“ гэдэг нь…", ["many parties", "a republic with few real supporters", "a monarchy", "a rich republic"], 1],
      ["Hitler became chancellor on…", "Гитлер хэзээ канцлер болсон бэ?", ["30 January 1933", "9 November 1918", "8 May 1945", "1 September 1939"], 0],
    ],
  ),
  L(
    "gc1-ns-zeit-erinnerung",
    ["National Socialism and the culture of remembrance", "Үндэсний социализм ба дурсамжийн соёл"],
    ["The dictatorship, the Holocaust and how Germany confronts its past.", "Дарангуйлал, Холокост, Герман өнгөрсөнтэйгээ хэрхэн нүүр тулдаг вэ."],
    30,
    [
      T(
        "Dictatorship, war and genocide",
        "Дарангуйлал, дайн, хоморголон устгал",
        "From 1933 the Nazis (NSDAP) turned Germany into a dictatorship: other parties were banned, opponents were sent to concentration camps, the press was controlled. Jews were deprived of their rights (Nürnberger Gesetze 1935) and attacked in the pogrom of 9 November 1938 (Novemberpogrome).\n\nGermany started the Second World War on 1 September 1939 by invading Poland. About six million European Jews were murdered in the Holocaust (Hebrew: Shoah), as well as Sinti and Roma, disabled people and many others. The war in Europe ended with Germany's unconditional surrender on 8 May 1945.\n\nThere was also resistance, for example the student group „Weiße Rose“ (Sophie and Hans Scholl) and the officers of the 20 July 1944 plot.",
        "1933 оноос нацистууд (NSDAP) Германыг дарангуйлалд шилжүүлсэн: бусад намыг хориглож, эсэргүүцэгчдийг хорих лагерьт илгээж, хэвлэлийг хянасан. Еврейчүүдийг эрхээ хасаж (1935 оны Нюрнбергийн хууль), 1938 оны 11-р сарын 9-ний погромд (Novemberpogrome) халдсан.\n\nГерман 1939 оны 9-р сарын 1-нд Польш руу довтолж Дэлхийн хоёрдугаар дайныг эхлүүлсэн. Холокостод (еврей хэлээр Шоа) Европын зургаан сая орчим еврей, мөн цыган (Sinti, Roma), хөгжлийн бэрхшээлтэй хүмүүс болон бусад олон хүн алагдсан. Европ дахь дайн 1945 оны 5-р сарын 8-нд Германы болзолгүй бууж өгснөөр дууссан.\n\nЭсэргүүцэл ч байсан, жишээ нь „Weiße Rose“ (Цагаан сарнай) оюутны бүлэг (Софи, Ханс Шолль), 1944 оны 7-р сарын 20-ны хуйвалдааны офицерууд.",
      ),
      T(
        "Vergangenheitsbewältigung",
        "Өнгөрсөнтэйгээ нүүр тулах",
        "Vergangenheitsbewältigung (coming to terms with the past) and Erinnerungskultur (culture of remembrance) are central to modern German identity. It did not happen at once: in the 1950s many wanted to forget; the Frankfurt Auschwitz trials (1963–65) and the student movement of 1968 forced a public reckoning.\n\nToday:\n• Memorials such as the Denkmal für die ermordeten Juden Europas in Berlin and former camps like Dachau and Buchenwald.\n• Stolpersteine: small brass stones in the pavement in front of houses where victims lived.\n• Denying the Holocaust is a crime in Germany (Volksverhetzung).\n• 27 January (liberation of Auschwitz, 1945) is a day of remembrance.\n\nThe phrase „Nie wieder!“ (Never again!) summarises this attitude.",
        "Vergangenheitsbewältigung (өнгөрсөнтэйгээ нүүр тулах) ба Erinnerungskultur (дурсамжийн соёл) нь орчин үеийн Германы өвөрмөц байдлын цөм. Энэ нэг дор болоогүй: 1950-иад онд олон хүн мартахыг хүсдэг байв; Франкфуртын Освенцимын шүүх хурал (1963–65), 1968 оны оюутны хөдөлгөөн нийтээр дүгнэлт хийхэд хүргэсэн.\n\nӨнөөдөр:\n• Берлин дэх Европын алагдсан еврейчүүдийн хөшөө (Denkmal für die ermordeten Juden Europas), Дахау, Бухенвальд зэрэг хуучин лагериуд.\n• Stolpersteine (бүдрэх чулуу): хохирогчдын амьдарч байсан байшингийн өмнөх явган замд суулгасан жижиг гуулин чулуу.\n• Германд Холокостыг үгүйсгэх нь гэмт хэрэг (Volksverhetzung).\n• 1-р сарын 27 (1945 онд Освенцимийг чөлөөлсөн өдөр) бол дурсах өдөр.\n\n„Nie wieder!“ (Дахиж хэзээ ч үгүй!) гэсэн хэллэг энэ хандлагыг нэгтгэн илэрхийлдэг.",
      ),
      N("This is a serious topic in Germany. Avoid jokes or casual comparisons with the Nazi period; they cause real offence.", "Энэ бол Германд ноцтой сэдэв. Нацист үетэй хийсэн онигоо, хөнгөн харьцуулалтаас зайлсхий; хүмүүсийг үнэхээр гомдооно."),
    ],
    [
      ["die Diktatur", "ди диктатуур", "dictatorship", "дарангуйлал"],
      ["das Konzentrationslager (KZ)", "дас концэнтрациоонслаагэр", "concentration camp", "хорих лагерь"],
      ["der Widerstand", "дэр виидэрштант", "resistance", "эсэргүүцэл"],
      ["die Vergangenheitsbewältigung", "ди фэргангэнхайтсбэвэльтигунг", "coming to terms with the past", "өнгөрсөнтэйгээ нүүр тулах"],
      ["die Erinnerungskultur", "ди эриннэрунгскультуур", "culture of remembrance", "дурсамжийн соёл"],
      ["das Denkmal", "дас дэнкмаал", "memorial, monument", "хөшөө дурсгал"],
      ["der Stolperstein", "дэр штольпэрштайн", "memorial stone in the pavement", "бүдрэх чулуу (дурсгалын чулуу)"],
    ],
    [
      ["Der Zweite Weltkrieg endete in Europa am 8. Mai 1945.", "дэр цвайтэ вэльткриик эндэтэ ин ойроопа ам ахтэн май нойнцээнхундэртфүнфунтфиирцих", "Дэлхийн хоёрдугаар дайн Европт 1945 оны 5-р сарын 8-нд дууссан."],
      ["Vor diesem Haus liegen drei Stolpersteine.", "фоор диизэм хаус лийгэн драй штольпэрштайнэ", "Энэ байшингийн өмнө гурван дурсгалын чулуу бий."],
      ["Die Weiße Rose leistete Widerstand gegen das Regime.", "ди вайсэ роозэ лайстэтэ виидэрштант гээгэн дас рэжиим", "Цагаан сарнай дэглэмийг эсэргүүцсэн."],
      ["Erinnerung ist eine Verantwortung für die Zukunft.", "эриннэрунг ист айнэ фэрантвортунг фүр ди цукунфт", "Дурсамж бол ирээдүйн өмнө хүлээх хариуцлага."],
    ],
    [
      ["„Stolpersteine“ are…", "„Stolpersteine“ бол…", ["dangerous steps", "brass memorial stones for victims", "tourist souvenirs", "street names"], 1],
      ["„Vergangenheitsbewältigung“ means…", "„Vergangenheitsbewältigung“ гэдэг нь…", ["forgetting the past", "coming to terms with the past", "history homework", "a museum ticket"], 1],
      ["The „Weiße Rose“ was…", "„Weiße Rose“ бол…", ["a Nazi party group", "a student resistance group", "a flower shop", "a newspaper"], 1],
      ["27 January is remembered because…", "1-р сарын 27-ныг … учир дурсдаг", ["the Wall fell", "Auschwitz was liberated", "the war started", "the Basic Law was signed"], 1],
    ],
  ),
  L(
    "gc1-ddr-und-mongolei",
    ["The GDR and the Mongolian connection", "БНАГУ ба Монголтой холбоо"],
    ["Life in East Germany and why so many Mongolians speak German.", "Зүүн Германы амьдрал, яагаад олон монгол хүн герман хэлтэй вэ."],
    25,
    [
      T(
        "Two German states",
        "Хоёр герман улс",
        "In 1949 two states were founded: the Federal Republic of Germany (BRD) in the west and the German Democratic Republic (DDR) in the east, a socialist state under the SED party and the influence of the Soviet Union.\n\nLife in the GDR: secure jobs, cheap rents and childcare, but no free elections, a planned economy with shortages (waiting years for a Trabant car), travel only to socialist countries, and surveillance by the Stasi (Ministerium für Staatssicherheit), which had a huge network of informal informers (inoffizielle Mitarbeiter, IM).\n\nThe Berlin Wall was built in 1961 to stop people leaving. More than a hundred people died trying to cross it.",
        "1949 онд хоёр улс байгуулагдсан: баруунд Холбооны Бүгд Найрамдах Герман Улс (BRD), зүүнд SED намын удирдлага, Зөвлөлт Холбоот Улсын нөлөөн дор социалист улс болох Бүгд Найрамдах Ардчилсан Герман Улс (DDR).\n\nБНАГУ-ын амьдрал: баталгаатай ажил, хямд түрээс, хүүхэд асрах үйлчилгээ, гэхдээ чөлөөт сонгууль байгаагүй, хомсдолтой төлөвлөгөөт эдийн засаг (Трабант машинаа олон жил хүлээх), зөвхөн социалист орон руу аялах, Stasi (Төрийн аюулгүй байдлын яам)-ийн тандалт; Stasi албан бус мэдээлэгчдийн (inoffizielle Mitarbeiter, IM) асар том сүлжээтэй байв.\n\nХүмүүсийг гарахаас сэргийлж 1961 онд Берлиний ханыг барьсан. Түүнийг давах гэж зуу гаруй хүн амиа алдсан.",
      ),
      T(
        "Mongolia and the GDR",
        "Монгол ба БНАГУ",
        "As fellow members of the socialist camp (and of the Comecon from 1962), Mongolia and the GDR were close partners. Thousands of Mongolians studied at GDR universities and technical schools or trained and worked in East German factories from the 1960s to 1990. Many of today's Mongolian engineers, doctors, geologists and politicians learned German there.\n\nGDR specialists also worked in Mongolia: the carpet factory and meat combine in Ulaanbaatar, geological surveys and the Darkhan region had East German involvement. „DDR-Mongolen“ is an informal name for Mongolians with this background.\n\nAfter 1990 these ties became a foundation for the relations with united Germany. For many Mongolian families, German is a language of grandparents.",
        "Социалист лагерийн (1962 оноос ЭЗХТЗ-ийн) гишүүд болох Монгол, БНАГУ ойр дотно түншүүд байв. 1960-аад оноос 1990 он хүртэл мянга мянган монгол хүн БНАГУ-ын их сургууль, техникумд суралцаж, эсвэл Зүүн Германы үйлдвэрт мэргэжил эзэмшиж ажилласан. Өнөөгийн Монголын олон инженер, эмч, геологич, улс төрч тэнд герман хэл сурсан.\n\nБНАГУ-ын мэргэжилтнүүд ч Монголд ажилласан: Улаанбаатарын хивсний үйлдвэр, махны комбинат, геологийн судалгаа, Дарханы бүсэд Зүүн Германы оролцоо байсан. „DDR-Mongolen“ бол ийм туршлагатай монголчуудын албан бус нэр.\n\n1990 оноос хойш эдгээр холбоо нэгдсэн Германтай харилцах үндэс болсон. Олон монгол гэр бүлийн хувьд герман хэл бол өвөө эмээгийн хэл.",
      ),
      N("Ask older relatives or neighbours who studied in the GDR to tell their story in German: it is wonderful speaking practice.", "БНАГУ-д суралцсан ахмад хамаатан, хөршөөсөө түүхээ германаар ярихыг хүс: энэ бол ярианы гайхалтай дасгал."),
    ],
    [
      ["die DDR", "ди дэ-дэ-эр", "GDR, East Germany", "БНАГУ"],
      ["die Planwirtschaft", "ди плаанвиртшафт", "planned economy", "төлөвлөгөөт эдийн засаг"],
      ["die Stasi", "ди штаази", "GDR secret police", "БНАГУ-ын нууц цагдаа"],
      ["die Mauer", "ди мауэр", "wall", "хана"],
      ["der Mangel", "дэр мангэль", "shortage", "хомсдол"],
      ["die Zusammenarbeit", "ди цузаммэнарбайт", "cooperation", "хамтын ажиллагаа"],
    ],
    [
      ["Mein Großvater hat in Leipzig studiert.", "майн гроосфаатэр хат ин ляйпциг штудиирт", "Өвөө маань Лейпцигт суралцсан."],
      ["Die Mauer wurde 1961 gebaut.", "ди мауэр вурдэ нойнцээнхундэртайнунтзэхцих гэбаут", "Ханыг 1961 онд барьсан."],
      ["Die Stasi überwachte Millionen Menschen.", "ди штаази үүбэрвахтэ миллиоонэн мэншэн", "Stasi сая сая хүнийг тандаж байсан."],
      ["Die Zusammenarbeit zwischen beiden Ländern war eng.", "ди цузаммэнарбайт цвишэн байдэн лэндэрн ваар энг", "Хоёр орны хамтын ажиллагаа ойр дотно байсан."],
    ],
    [
      ["The Stasi was…", "Stasi бол…", ["a car", "the GDR secret police", "a university", "a party"], 1],
      ["The Berlin Wall was built in…", "Берлиний ханыг хэзээ барьсан бэ?", ["1949", "1961", "1989", "1990"], 1],
      ["Why do many older Mongolians speak German?", "Яагаад олон ахмад монгол хүн герман хэлтэй вэ?", ["German TV", "They studied or worked in the GDR", "German is taught in all schools", "It is close to Mongolian"], 1],
      ["„die Planwirtschaft“ is…", "„die Planwirtschaft“ бол…", ["a market economy", "a planned economy", "a plan for a holiday", "a garden"], 1],
    ],
  ),
  L(
    "gc1-wende-einheit",
    ["The Wende and reunification", "Эргэлт ба нэгдэл"],
    ["1989–1990: peaceful revolution, the fall of the Wall and German unity.", "1989–1990: тайван хувьсгал, хана нурсан нь, Германы нэгдэл."],
    25,
    [
      T(
        "The peaceful revolution",
        "Тайван хувьсгал",
        "In 1989 change swept through Eastern Europe. In the GDR, thousands fled via Hungary; others stayed and protested. Every Monday after prayers in the Nikolaikirche in Leipzig, people marched with candles: the Montagsdemonstrationen. Their slogan: „Wir sind das Volk!“ (We are the people!). On 9 October 1989, 70,000 people marched in Leipzig and the state did not shoot.\n\nOn 9 November 1989, after a confused press conference by politburo member Günter Schabowski („Das tritt nach meiner Kenntnis … sofort, unverzüglich“), crowds gathered at the border crossings and the guards opened the Wall.\n\nMongolia had its own democratic revolution in the same period: in winter 1989–1990 young Mongolians demonstrated on Sükhbaatar Square, which led to the first free elections in 1990.",
        "1989 онд Зүүн Европыг өөрчлөлт хамарсан. БНАГУ-аас мянга мянган хүн Унгараар дамжин дүрвэсэн; бусад нь үлдэж жагсав. Лейпцигийн Николаикирхед даваа гараг бүр мөргөлийн дараа хүмүүс лаа барин жагсдаг байв: Montagsdemonstrationen (Даваа гарагийн жагсаал). Тэдний уриа: „Wir sind das Volk!“ (Ард түмэн бол бид!). 1989 оны 10-р сарын 9-нд Лейпцигт 70,000 хүн жагссан ч төр буудсангүй.\n\n1989 оны 11-р сарын 9-нд Улс төрийн товчооны гишүүн Гюнтер Шабовскийн будлиантай хэвлэлийн бага хурлын дараа („Миний мэдэж байгаагаар … шууд, нэн даруй хүчин төгөлдөр болно“) хилийн боомтуудад олон хүн цугларч, харуулууд ханыг нээсэн.\n\nМонгол ч яг энэ үед өөрийн ардчилсан хувьсгалтай болсон: 1989–1990 оны өвөл залуу монголчууд Сүхбаатарын талбайд жагсаж, 1990 оны анхны чөлөөт сонгуульд хүргэсэн.",
      ),
      T(
        "Unity and its challenges",
        "Нэгдэл ба түүний сорилт",
        "On 3 October 1990 the GDR joined the Federal Republic: the Wiedervereinigung (reunification). 3 October is now the Tag der Deutschen Einheit, the national holiday.\n\nThe Treuhand agency privatised or closed East German companies; many people lost their jobs. Billions were invested in roads, housing and city centres („Aufbau Ost“), financed partly by the Solidaritätszuschlag (solidarity tax).\n\nEven today there are differences between east and west in wages, wealth and voting behaviour, and words like Ossi and Wessi or the „Mauer in den Köpfen“ (the wall in people's heads) are still heard. Ostalgie is nostalgia for aspects of GDR life.",
        "1990 оны 10-р сарын 3-нд БНАГУ Холбооны Бүгд Найрамдах Улсад нэгдсэн: Wiedervereinigung (дахин нэгдэл). 10-р сарын 3 нь одоо Германы нэгдлийн өдөр (Tag der Deutschen Einheit), үндэсний баяр.\n\nTreuhand агентлаг Зүүн Германы компаниудыг хувьчилж эсвэл хаасан; олон хүн ажилгүй болсон. Зам, орон сууц, хотын төвд олон тэрбумыг хөрөнгө оруулсан („Aufbau Ost“), хэсэгчлэн эв санааны татвараар (Solidaritätszuschlag) санхүүжүүлсэн.\n\nӨнөөдөр ч зүүн, барууны хооронд цалин, хөрөнгө, сонгуулийн зан төлөвт ялгаа бий бөгөөд Ossi, Wessi зэрэг үг, „Mauer in den Köpfen“ (толгой доторх хана) гэсэн хэллэг сонсогдсоор байна. Ostalgie бол БНАГУ-ын амьдралын зарим талыг санагалзах явдал.",
      ),
      N("Wende (turn) is the usual German word for the events of 1989–90. Many East Germans prefer „friedliche Revolution“ (peaceful revolution).", "Wende (эргэлт) бол 1989–90 оны үйл явдлын түгээмэл герман нэр. Олон зүүн германчууд „friedliche Revolution“ (тайван хувьсгал) гэхийг илүүд үздэг."),
    ],
    [
      ["die Wende", "ди вэндэ", "turning point (1989–90)", "эргэлт (1989–90)"],
      ["die Wiedervereinigung", "ди виидэрфэрайнигунг", "reunification", "дахин нэгдэл"],
      ["die Einheit", "ди айнхайт", "unity", "нэгдэл, эв нэгдэл"],
      ["friedlich", "фриитлих", "peaceful", "тайван"],
      ["der Mauerfall", "дэр мауэрфаль", "fall of the Wall", "хана нурсан нь"],
      ["die Ostalgie", "ди осталгии", "nostalgia for the GDR", "БНАГУ-г санагалзах"],
    ],
    [
      ["„Wir sind das Volk!“ riefen die Demonstranten.", "вир зинт дас фольк рийфэн ди дэмонстрантэн", "„Ард түмэн бол бид!“ гэж жагсагчид хашгирав."],
      ["Die Mauer fiel am 9. November 1989.", "ди мауэр фиил ам нойнтэн новэмбэр нойнцээнхундэртнойнунтахтцих", "Хана 1989 оны 11-р сарын 9-нд нурсан."],
      ["Der 3. Oktober ist der Tag der Deutschen Einheit.", "дэр дриттэ октообэр ист дэр таак дэр дойчэн айнхайт", "10-р сарын 3 бол Германы нэгдлийн өдөр."],
      ["Auch die Mongolei erlebte 1990 eine friedliche Revolution.", "аух ди монголай эрлээптэ нойнцээнхундэртнойнцих айнэ фриитлихэ рэволюциоон", "Монгол ч 1990 онд тайван хувьсгал туулсан."],
    ],
    [
      ["The Montagsdemonstrationen took place mainly in…", "Даваа гарагийн жагсаал гол төлөв хаана болсон бэ?", ["Munich", "Leipzig", "Hamburg", "Bonn"], 1],
      ["German Unity Day is on…", "Германы нэгдлийн өдөр хэзээ вэ?", ["9 November", "3 October", "1 May", "8 May"], 1],
      ["„Ostalgie“ means…", "„Ostalgie“ гэдэг нь…", ["fear of the East", "nostalgia for aspects of GDR life", "a disease", "travel to Asia"], 1],
      ["„Wir sind das Volk!“ was the slogan of…", "„Wir sind das Volk!“ хэний уриа байсан бэ?", ["the Stasi", "the GDR protesters", "the Kaiser", "the Treuhand"], 1],
    ],
  ),
  L(
    "gc1-europa",
    ["Germany in Europe", "Европ дахь Герман"],
    ["From enemies to partners: the EU, the euro and Germany's role today.", "Дайснаас түнш хүртэл: ЕХ, евро, Германы өнөөгийн үүрэг."],
    25,
    [
      T(
        "Building Europe",
        "Европыг бүтээх",
        "After two world wars, France and Germany decided to bind their economies together so that war between them would become impossible. Milestones:\n• 1951: European Coal and Steel Community (Montanunion).\n• 1957: Treaties of Rome — the European Economic Community, with Germany as a founding member.\n• 1963: Élysée Treaty of Franco-German friendship.\n• 1993: European Union (Maastricht).\n• 1995: the Schengen area without border controls.\n• 2002: the euro replaced the Deutsche Mark.\n\nToday Germany is the most populous EU member and its biggest economy. It is often called the EU's „Motor“ together with France, but also criticised for its dominance, for example during the euro crisis.",
        "Хоёр дэлхийн дайны дараа Франц, Герман хоорондоо дайн гарах боломжгүй болгохын тулд эдийн засгаа уялдуулахаар шийдсэн. Түүхэн үе шат:\n• 1951: Европын нүүрс, гангийн нийгэмлэг (Montanunion).\n• 1957: Ромын гэрээ — Европын эдийн засгийн нийгэмлэг, Герман үүсгэн байгуулагч гишүүн.\n• 1963: Франц-Германы найрамдлын Елисейн гэрээ.\n• 1993: Европын холбоо (Маастрихт).\n• 1995: хилийн хяналтгүй Шенгений бүс.\n• 2002: евро Германы маркийг сольсон.\n\nӨнөөдөр Герман бол ЕХ-ны хамгийн олон хүн амтай, хамгийн том эдийн засагтай гишүүн. Францтай хамт ЕХ-ны „хөдөлгүүр“ гэгддэг ч жишээ нь евро хямралын үеэр давамгайллаараа шүүмжлэгдэж байсан.",
      ),
      T(
        "Talking about Europe",
        "Европын тухай ярих",
        "Useful vocabulary: der Mitgliedstaat (member state), das Europäische Parlament, die Europäische Kommission, die Freizügigkeit (freedom of movement), der Binnenmarkt (single market), die Osterweiterung (eastern enlargement, 2004), der Brexit, die Souveränität.\n\nFor Mongolians: a Schengen visa issued by Germany allows travel to the whole Schengen area for short stays. The EU is also one of Mongolia's development partners and offers trade preferences (GSP+).\n\nDiscussion question: „Mehr Europa oder mehr nationale Souveränität?“ — a classic C1 topic.",
        "Хэрэгтэй үг: der Mitgliedstaat (гишүүн улс), das Europäische Parlament, die Europäische Kommission, die Freizügigkeit (чөлөөтэй зорчих эрх), der Binnenmarkt (дотоод нэгдсэн зах зээл), die Osterweiterung (зүүн тийш тэлэлт, 2004), der Brexit, die Souveränität (бүрэн эрхт байдал).\n\nМонголчуудад: Германаас олгосон Шенгений виз богино хугацаагаар Шенгений бүх бүсэд зорчих боломж олгоно. ЕХ мөн Монголын хөгжлийн түншүүдийн нэг бөгөөд худалдааны хөнгөлөлт (GSP+) санал болгодог.\n\nХэлэлцүүлгийн асуулт: „Mehr Europa oder mehr nationale Souveränität?“ (Илүү их Европ уу, илүү их үндэсний бүрэн эрхт байдал уу?) — C1-ийн сонгодог сэдэв.",
      ),
      N("Germans often say „Europa“ when they mean the EU: „Das muss auf europäischer Ebene geregelt werden.“ (This must be regulated at European level.)", "Германчууд ЕХ-г хэлэхдээ ихэвчлэн „Europa“ гэдэг: „Das muss auf europäischer Ebene geregelt werden.“ (Үүнийг Европын түвшинд зохицуулах ёстой.)"),
    ],
    [
      ["der Mitgliedstaat", "дэр митглиитштаат", "member state", "гишүүн улс"],
      ["der Binnenmarkt", "дэр биннэнмаркт", "single market", "дотоод нэгдсэн зах зээл"],
      ["die Freizügigkeit", "ди фрайцүүгихкайт", "freedom of movement", "чөлөөтэй зорчих эрх"],
      ["die Erweiterung", "ди эрвайтэрунг", "enlargement", "тэлэлт"],
      ["die Ebene", "ди ээбэнэ", "level", "түвшин"],
      ["die Souveränität", "ди зувэрэнитээт", "sovereignty", "бүрэн эрхт байдал"],
    ],
    [
      ["Deutschland ist ein Gründungsmitglied der EU.", "дойчланд ист айн грүндунгсмитглиит дэр ээ-уу", "Герман бол ЕХ-ны үүсгэн байгуулагч гишүүн."],
      ["Seit 2002 bezahlt man in Deutschland mit Euro.", "зайт цвайтаузэнтцвай бэцаальт ман ин дойчланд мит ойро", "2002 оноос Германд евроор төлдөг."],
      ["Das muss auf europäischer Ebene geregelt werden.", "дас мус ауф ойропээишэр ээбэнэ гэрээгэльт вэрдэн", "Үүнийг Европын түвшинд зохицуулах ёстой."],
      ["Mit einem Schengen-Visum kann ich nach Frankreich reisen.", "мит айнэм шэнгэн-виизум кан их наах франкрайх райзэн", "Шенгений визээр би Франц руу аялж чадна."],
    ],
    [
      ["The euro replaced the D-Mark in…", "Евро Германы маркийг хэзээ сольсон бэ?", ["1990", "2002", "1957", "2010"], 1],
      ["The Élysée Treaty (1963) is about friendship between Germany and…", "Елисейн гэрээ (1963) Герман ба … -ын найрамдлын тухай", ["Britain", "France", "Poland", "Italy"], 1],
      ["„die Freizügigkeit“ in the EU means…", "ЕХ-д „die Freizügigkeit“ гэдэг нь…", ["free movement of people", "free food", "free time", "free trains"], 0],
      ["„auf europäischer Ebene“ =", "„auf europäischer Ebene“ =", ["on a European plain", "at European level", "in Europe's mountains", "on the euro coin"], 1],
    ],
  ),
];

/* ───────────── Module 8: Literature ───────────── */

const m8 = [
  L(
    "gc1-goethe-schiller",
    ["Goethe and Schiller", "Гёте ба Шиллер"],
    ["Weimar Classicism, Faust and the ideals of freedom and humanity.", "Веймарын сонгодог үзэл, Фауст, эрх чөлөө, хүмүүнлэгийн үзэл санаа."],
    30,
    [
      T(
        "Johann Wolfgang von Goethe (1749–1832)",
        "Иоганн Вольфганг фон Гёте (1749–1832)",
        "Goethe is the most famous German writer; the Goethe-Institut, which runs the Goethe exams, is named after him. Poet, novelist, scientist and minister in Weimar, he wrote:\n• „Die Leiden des jungen Werthers“ (1774): a novel in letters about unhappy love; it made him famous across Europe (Sturm und Drang).\n• „Faust“ (Part I 1808, Part II 1832): the scholar Faust makes a pact with the devil Mephisto in exchange for knowledge and experience. Famous lines: „Da steh ich nun, ich armer Tor! / Und bin so klug als wie zuvor.“ and „Zwei Seelen wohnen, ach! in meiner Brust.“\n• Poems such as „Erlkönig“ and „Wandrers Nachtlied“ („Über allen Gipfeln / Ist Ruh“).\n\nThe adjective „faustisch“ describes an endless striving for knowledge at any price.",
        "Гёте бол хамгийн алдартай герман зохиолч; Goethe шалгалтыг зохион байгуулдаг Гёте институт түүний нэрээр нэрлэгдсэн. Яруу найрагч, зохиолч, эрдэмтэн, Веймарын сайд байсан тэрээр:\n• „Die Leiden des jungen Werthers“ (Залуу Вертерийн зовлон, 1774): аз жаргалгүй хайрын тухай захидал хэлбэрийн роман; түүнийг Европ даяар алдаршуулсан (Sturm und Drang).\n• „Faust“ (I хэсэг 1808, II хэсэг 1832): эрдэмтэн Фауст мэдлэг, туршлагын төлөө чөтгөр Мефистотой гэрээ байгуулдаг. Алдартай мөр: „Da steh ich nun, ich armer Tor! / Und bin so klug als wie zuvor.“ (Энд би, хөөрхий тэнэг, зогсож байна! / Урьдын адил л ухаантай.) ба „Zwei Seelen wohnen, ach! in meiner Brust.“ (Ай, миний цээжинд хоёр сүнс оршино.)\n• „Erlkönig“, „Wandrers Nachtlied“ („Über allen Gipfeln / Ist Ruh“ — Бүх оргилын дээгүүр / Амар амгалан) зэрэг шүлэг.\n\n„faustisch“ гэсэн тэмдэг нэр нь ямар ч үнээр хамаагүй мэдлэгийн төлөөх төгсгөлгүй тэмүүллийг тодорхойлдог.",
      ),
      T(
        "Friedrich Schiller (1759–1805)",
        "Фридрих Шиллер (1759–1805)",
        "Schiller was Goethe's friend and partner in Weimar Classicism (Weimarer Klassik). His theme is freedom:\n• „Die Räuber“ (1781): a rebellious drama of the Sturm und Drang.\n• „Wilhelm Tell“ (1804): the Swiss hero who fights a tyrant; Swiss and Germans still quote it.\n• „Ode an die Freude“ (1785): the poem Beethoven set to music in his Ninth Symphony; it is now the anthem of the European Union: „Alle Menschen werden Brüder“.\n\nThe Goethe-Schiller monument in front of the theatre in Weimar shows the two friends side by side. Their ideal: Humanität, education of the whole person, and harmony between reason and feeling.",
        "Шиллер бол Гётегийн найз, Веймарын сонгодог үзлийн (Weimarer Klassik) хамтрагч. Түүний сэдэв бол эрх чөлөө:\n• „Die Räuber“ (Дээрэмчид, 1781): Sturm und Drang-ийн тэрслүү жүжиг.\n• „Wilhelm Tell“ (1804): дарангуйлагчтай тэмцдэг Швейцарийн баатар; швейцарь, германчууд одоо ч ишлэл татдаг.\n• „Ode an die Freude“ (Баяр баясгалангийн дуулал, 1785): Бетховен Есдүгээр симфонидоо хөгжимжүүлсэн шүлэг; одоо Европын холбооны сүлд дуу: „Alle Menschen werden Brüder“ (Бүх хүн ах дүү болно).\n\nВеймарын театрын өмнөх Гёте-Шиллерийн хөшөө хоёр найзыг зэрэгцүүлэн дүрсэлдэг. Тэдний үзэл санаа: хүмүүнлэг (Humanität), хүнийг бүхэлд нь хүмүүжүүлэх, оюун ухаан ба мэдрэмжийн эв нэгдэл.",
      ),
      N("Goethe's „Erlkönig“ is a short ballad (32 lines). Read it aloud: it is excellent practice for rhythm and the Konjunktiv-free storytelling of poems.", "Гётегийн „Erlkönig“ бол богино баллад (32 мөр). Чангаар унш: хэмнэл, шүлгийн өгүүлэмжид маш сайн дасгал болно."),
    ],
    [
      ["das Drama", "дас драама", "drama, play", "жүжиг"],
      ["die Ballade", "ди баллаадэ", "ballad", "баллад"],
      ["die Klassik", "ди классик", "classicism", "сонгодог үе"],
      ["der Pakt", "дэр пакт", "pact", "гэрээ, тохироо"],
      ["das Streben", "дас штрээбэн", "striving", "тэмүүлэл"],
      ["die Freude", "ди фройдэ", "joy", "баяр баясгалан"],
    ],
    [
      ["Zwei Seelen wohnen, ach! in meiner Brust.", "цвай зээлэн воонэн ах ин майнэр бруст", "Ай, миний цээжинд хоёр сүнс оршино."],
      ["Faust schließt einen Pakt mit dem Teufel.", "фауст шлиист айнэн пакт мит дэм тойфэль", "Фауст чөтгөртэй гэрээ байгуулдаг."],
      ["Alle Menschen werden Brüder.", "аллэ мэншэн вэрдэн брүүдэр", "Бүх хүн ах дүү болно."],
      ["Über allen Gipfeln ist Ruh.", "үүбэр аллэн гипфэльн ист руу", "Бүх оргилын дээгүүр амар амгалан."],
    ],
    [
      ["Who wrote „Faust“?", "„Faust“-ыг хэн бичсэн бэ?", ["Schiller", "Goethe", "Kafka", "Brecht"], 1],
      ["Schiller's „Ode an die Freude“ is now…", "Шиллерийн „Ode an die Freude“ одоо…", ["the German anthem", "the EU anthem", "a children's song", "a film"], 1],
      ["„faustisch“ describes…", "„faustisch“ юуг тодорхойлдог вэ?", ["laziness", "endless striving for knowledge", "a fist fight", "a happy ending"], 1],
      ["„Wilhelm Tell“ is a hero from…", "„Wilhelm Tell“ хаанахын баатар вэ?", ["Austria", "Switzerland", "Bavaria", "Prussia"], 1],
    ],
  ),
  L(
    "gc1-romantik-maerchen",
    ["Romanticism and the Brothers Grimm", "Романтизм ба Гримм ах дүүс"],
    ["Longing, nature, night and the fairy tales that the whole world knows.", "Санагалзал, байгаль, шөнө, дэлхий даяар мэддэг үлгэрүүд."],
    25,
    [
      T(
        "German Romanticism",
        "Германы романтизм",
        "Romanticism (Romantik, about 1795–1848) was a reaction against pure reason. Its themes: Sehnsucht (longing), nature, night, dreams, the Middle Ages, folk songs and the mysterious. Its symbol is the „blaue Blume“ (blue flower) from Novalis, the longing for the infinite.\n\nKey figures: Novalis, Joseph von Eichendorff („Mondnacht“), E. T. A. Hoffmann (uncanny tales, „Der Sandmann“), Heinrich Heine (who also mocked Romanticism with irony: „Die Lorelei“).\n\nIn painting, Caspar David Friedrich's „Wanderer über dem Nebelmeer“ shows the romantic figure looking into vast nature. The word Wanderlust comes from this spirit.",
        "Романтизм (Romantik, ойролцоогоор 1795–1848) нь цэвэр оюун ухааны эсрэг хариу үйлдэл байсан. Сэдэв нь: Sehnsucht (санагалзал), байгаль, шөнө, зүүд, Дундад зуун, ардын дуу, нууцлаг зүйл. Түүний бэлгэдэл бол Новалисын „blaue Blume“ (цэнхэр цэцэг), хязгааргүй зүйлийг санагалзах сэтгэл.\n\nГол төлөөлөгчид: Новалис, Йозеф фон Айхендорф („Mondnacht“ — Сарны шөнө), Э. Т. А. Хоффман (айдас төрүүлэх өгүүллэг, „Der Sandmann“), Хайнрих Хайне (романтизмыг ёгтоор шоолсон: „Die Lorelei“).\n\nУран зурагт Каспар Давид Фридрихийн „Манантай далайн дээрх аянчин“ уудам байгалийг ширтэх романтик дүрийг харуулдаг. Wanderlust (аялах хүсэл) гэдэг үг энэ сэтгэлгээнээс гаралтай.",
      ),
      T(
        "The Brothers Grimm",
        "Гримм ах дүүс",
        "Jacob and Wilhelm Grimm collected folk tales and published them as „Kinder- und Hausmärchen“ (1812–1815): Rotkäppchen (Little Red Riding Hood), Hänsel und Gretel, Aschenputtel (Cinderella), Schneewittchen, Rapunzel, Dornröschen. These stories have been translated into over 160 languages.\n\nThe Grimms were also great linguists: Jacob Grimm described the sound changes of Germanic languages (Grimm's Law), and the brothers began the huge „Deutsches Wörterbuch“, which was completed only in 1961.\n\nFairy-tale language: „Es war einmal …“ (Once upon a time…) and „Und wenn sie nicht gestorben sind, dann leben sie noch heute.“ (And if they haven't died, they are still alive today = happily ever after.)",
        "Якоб, Вильгельм Гримм ардын үлгэр цуглуулж, „Kinder- und Hausmärchen“ (Хүүхэд, гэр бүлийн үлгэр, 1812–1815) нэрээр хэвлүүлсэн: Rotkäppchen (Улаан малгайт), Hänsel und Gretel, Aschenputtel (Үнсгэлжин), Schneewittchen (Цасан цагаан), Rapunzel, Dornröschen (Нойрсож буй гүнж). Эдгээр үлгэрийг 160 гаруй хэлэнд орчуулсан.\n\nГриммүүд бас агуу хэл шинжээчид байв: Якоб Гримм герман хэлүүдийн авианы өөрчлөлтийг тодорхойлсон (Гриммийн хууль), ах дүү хоёр асар том „Deutsches Wörterbuch“ (Герман толь бичиг)-ийг эхлүүлсэн бөгөөд зөвхөн 1961 онд дуусгасан.\n\nҮлгэрийн хэл: „Es war einmal …“ (Эрт урьд цагт …) ба „Und wenn sie nicht gestorben sind, dann leben sie noch heute.“ (Хэрэв тэд үхээгүй бол өнөөдөр ч амьдарсаар л байгаа = аз жаргалтай амьдарсан гэдэг.)",
      ),
      N("Fairy tales use the Präteritum throughout. Reading one Grimm tale a week is an easy way to master strong verbs in the past.", "Үлгэрт бүхэлдээ Präteritum хэрэглэдэг. Долоо хоногт нэг Гриммийн үлгэр унших нь хүчтэй үйл үгийн өнгөрсөн цагийг эзэмших хялбар арга."),
    ],
    [
      ["die Sehnsucht", "ди зээнзухт", "longing", "санагалзал"],
      ["das Märchen", "дас мээрхэн", "fairy tale", "үлгэр"],
      ["die Wanderlust", "ди вандэрлуст", "desire to travel", "аялах хүсэл"],
      ["unheimlich", "унхаймлих", "uncanny, eerie", "аймшигтай, хачин"],
      ["der Nebel", "дэр нээбэль", "fog", "манан"],
      ["das Wörterbuch", "дас вёртэрбуух", "dictionary", "толь бичиг"],
    ],
    [
      ["Es war einmal ein kleines Mädchen.", "эс ваар айнмаал айн кляйнэс мээтхэн", "Эрт урьд цагт нэгэн бяцхан охин байжээ."],
      ["Die Romantiker suchten die blaue Blume.", "ди роомантикэр зуухтэн ди блауэ блуумэ", "Романтикууд цэнхэр цэцгийг эрэлхийлдэг байв."],
      ["Ich habe Sehnsucht nach der Steppe.", "их хаабэ зээнзухт наах дэр штэппэ", "Би тал нутгаа санаж байна."],
      ["Und wenn sie nicht gestorben sind, dann leben sie noch heute.", "унт вэн зи нихт гэшторбэн зинт дан лээбэн зи нох хойтэ", "Тэд үхээгүй бол өнөөдөр ч амьдарсаар байгаа."],
    ],
    [
      ["„Sehnsucht“ is a key romantic idea meaning…", "„Sehnsucht“ бол … гэсэн утгатай романтизмын гол санаа", ["hatred", "longing", "laughter", "work"], 1],
      ["The symbol of German Romanticism is the…", "Германы романтизмын бэлгэдэл бол…", ["red rose", "blue flower", "golden apple", "black eagle"], 1],
      ["„Aschenputtel“ is…", "„Aschenputtel“ бол…", ["Snow White", "Cinderella", "Rapunzel", "Red Riding Hood"], 1],
      ["German fairy tales begin with…", "Герман үлгэр … эхэлдэг", ["Es war einmal …", "Guten Tag …", "Hallo …", "Am Anfang …"], 0],
    ],
  ),
  L(
    "gc1-kafka",
    ["Franz Kafka", "Франц Кафка"],
    ["Die Verwandlung, Der Process and the meaning of „kafkaesk“.", "Die Verwandlung, Der Process ба „kafkaesk“ гэдгийн утга."],
    30,
    [
      T(
        "A Prague writer in German",
        "Германаар бичсэн Прагийн зохиолч",
        "Franz Kafka (1883–1924) was a Jewish writer from Prague who wrote in German and worked at an insurance office. He published little in his lifetime and asked his friend Max Brod to burn his manuscripts. Brod refused, so we have Kafka's great novels.\n\n• „Die Verwandlung“ (The Metamorphosis, 1915) begins: „Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.“ His first worry is not his body but missing his train to work.\n• „Der Process“ (The Trial, published 1925): Josef K. is arrested one morning without having done anything wrong and never learns what he is accused of.\n• „Das Schloss“ (The Castle): a land surveyor tries in vain to reach the authorities in a castle.",
        "Франц Кафка (1883–1924) бол германаар бичиж, даатгалын албанд ажиллаж байсан Прагийн еврей зохиолч. Амьд ахуйдаа бага хэвлүүлж, найз Макс Бродоосоо гар бичмэлээ шатаахыг хүссэн. Брод татгалзсан тул бид Кафкагийн агуу романуудтай болсон.\n\n• „Die Verwandlung“ (Хувирал, 1915) ингэж эхэлдэг: „Нэгэн өглөө Грегор Замза тайван бус зүүднээсээ сэрэхэд орон дээрээ аймшигт том хорхой болон хувирсан байхыг олж харав.“ Түүний анхны санаа зовнил бие нь биш, ажилдаа явах галт тэргээ хоцрох явдал.\n• „Der Process“ (Шүүх хурал, 1925 онд хэвлэгдсэн): Йозеф К. нэгэн өглөө буруу зүйл хийгээгүй атлаа баривчлагдаж, юугаар буруутгагдаж байгаагаа хэзээ ч мэддэггүй.\n• „Das Schloss“ (Шилтгээн): газар хэмжигч шилтгээн дэх эрх баригчдад хүрэхийг дэмий оролддог.",
      ),
      T(
        "kafkaesk",
        "kafkaesk",
        "The adjective „kafkaesk“ (Kafkaesque) has entered many languages. It describes a situation that is absurd, threatening and controlled by an anonymous, incomprehensible bureaucracy: „Der Behördengang war kafkaesk: Für Formular A brauchte ich Formular B, und für B brauchte ich A.“\n\nKafka's style is surprisingly clear and precise: simple sentences, official vocabulary and a calm tone describing impossible events. This contrast creates the uncanny effect.\n\nReading tip: start with the short texts „Vor dem Gesetz“ (one page) and „Gibs auf!“ (a few lines). They are perfect for C1 learners.",
        "„kafkaesk“ (кафкаеск) гэсэн тэмдэг нэр олон хэлэнд нэвтэрсэн. Нэргүй, ойлгомжгүй хүнд суртлын хяналтад байгаа утгагүй, аюултай нөхцөл байдлыг тодорхойлдог: „Der Behördengang war kafkaesk: Für Formular A brauchte ich Formular B, und für B brauchte ich A.“ (Албан газар явах нь кафкаеск байлаа: А маягтад Б маягт хэрэгтэй, Б-д А хэрэгтэй.)\n\nКафкагийн хэв маяг гайхмаар ойлгомжтой, нарийн: энгийн өгүүлбэр, албан үг, боломжгүй үйл явдлыг тайван өнгөөр дүрсэлдэг. Энэ эсрэгцэл нь аймшигт сэтгэгдэл төрүүлдэг.\n\nУнших зөвлөгөө: „Vor dem Gesetz“ (Хуулийн өмнө, нэг хуудас), „Gibs auf!“ (Боль!, хэдхэн мөр) богино бичвэрээс эхэл. C1 суралцагчдад төгс тохирно.",
      ),
      N("Kafka's own spelling „Der Process“ is used in critical editions; many books print the modern spelling „Der Prozess“.", "Шүүмжлэлт хэвлэлд Кафкагийн өөрийн бичсэн „Der Process“-ийг хэрэглэдэг; олон номонд орчин үеийн „Der Prozess“ бичлэгийг хэвлэдэг."),
    ],
    [
      ["die Verwandlung", "ди фэрвандлунг", "transformation", "хувирал"],
      ["das Ungeziefer", "дас унгэциифэр", "vermin", "хортон шавьж"],
      ["verhaften", "фэрхафтэн", "to arrest", "баривчлах"],
      ["kafkaesk", "кафкаэск", "Kafkaesque", "кафкаеск, утгагүй хүнд сурталтай"],
      ["das Manuskript", "дас манускрипт", "manuscript", "гар бичмэл"],
      ["absurd", "апзурт", "absurd", "утгагүй"],
    ],
    [
      ["Gregor Samsa wachte als Käfer auf.", "грээгор замза вахтэ альс кээфэр ауф", "Грегор Замза цох болон сэрэв."],
      ["Josef K. wurde eines Morgens verhaftet.", "йоозэф каа вурдэ айнэс моргэнс фэрхафтэт", "Йозеф К. нэгэн өглөө баривчлагдав."],
      ["Die Situation auf dem Amt war völlig kafkaesk.", "ди зитуациоон ауф дэм амт ваар фёллих кафкаэск", "Албан газар дахь нөхцөл байдал бүрэн кафкаеск байв."],
      ["Max Brod verbrannte die Manuskripte nicht.", "макс броот фэрбрантэ ди манускриптэ нихт", "Макс Брод гар бичмэлүүдийг шатаагаагүй."],
    ],
    [
      ["Kafka was born in…", "Кафка хаана төрсөн бэ?", ["Berlin", "Vienna", "Prague", "Munich"], 2],
      ["In „Die Verwandlung“, Gregor turns into…", "„Die Verwandlung“-д Грегор … болон хувирдаг", ["a bird", "a huge insect", "a wolf", "a stone"], 1],
      ["„kafkaesk“ describes…", "„kafkaesk“ юуг тодорхойлдог вэ?", ["a happy holiday", "absurd, threatening bureaucracy", "delicious food", "a love story"], 1],
      ["Why do we have Kafka's novels?", "Яагаад бидэнд Кафкагийн романууд байгаа вэ?", ["He published them all", "Max Brod did not burn them", "They were found in 2000", "His wife wrote them"], 1],
    ],
  ),
  L(
    "gc1-brecht-mann",
    ["Thomas Mann and Bertolt Brecht", "Томас Манн ба Бертольт Брехт"],
    ["The great novel and the epic theatre of the 20th century.", "XX зууны агуу роман ба эпик театр."],
    30,
    [
      T(
        "Thomas Mann (1875–1955)",
        "Томас Манн (1875–1955)",
        "Thomas Mann won the Nobel Prize for Literature in 1929, mainly for „Buddenbrooks“ (1901), the story of the decline of a merchant family in Lübeck over four generations. Other works: „Der Zauberberg“ (The Magic Mountain), set in a Swiss sanatorium before the First World War, and the novella „Der Tod in Venedig“.\n\nHis style is famous for very long, ironic and perfectly balanced sentences — a real C1/C2 challenge. Mann emigrated in 1933 and spoke against Hitler on the BBC („Deutsche Hörer!“). He said: „Wo ich bin, ist die deutsche Kultur.“ (Where I am, German culture is.)",
        "Томас Манн 1929 онд Уран зохиолын Нобелийн шагнал хүртсэн, гол төлөв Любек хотын худалдаачин гэр бүлийн дөрвөн үеийн уналтын түүх болох „Buddenbrooks“ (Будденброкууд, 1901)-ийн төлөө. Бусад бүтээл: Дэлхийн нэгдүгээр дайны өмнөх Швейцарийн сувиллын газарт өрнөдөг „Der Zauberberg“ (Шидэт уул), „Der Tod in Venedig“ (Венецид үхэх) тууж.\n\nТүүний хэв маяг маш урт, ёгтлол бүхий, төгс тэнцвэртэй өгүүлбэрээрээ алдартай — жинхэнэ C1/C2 сорилт. Манн 1933 онд цагаачилж, BBC-ээр Гитлерийн эсрэг үг хэлсэн („Deutsche Hörer!“ — Герман сонсогчид оо!). Тэр: „Wo ich bin, ist die deutsche Kultur.“ (Би хаана байна, Германы соёл тэнд байна.) гэсэн.",
      ),
      T(
        "Bertolt Brecht (1898–1956)",
        "Бертольт Брехт (1898–1956)",
        "Brecht changed world theatre with his „episches Theater“ (epic theatre). He did not want the audience to cry with the hero; he wanted them to think. Through the Verfremdungseffekt (alienation effect) — songs, signs, actors speaking to the audience — the spectator keeps a critical distance.\n\nFamous plays: „Die Dreigroschenoper“ (The Threepenny Opera, 1928, with music by Kurt Weill and the song of „Mackie Messer“), „Mutter Courage und ihre Kinder“ (about a woman who profits from war and loses her children), „Leben des Galilei“.\n\nQuotes: „Erst kommt das Fressen, dann kommt die Moral.“ (First comes food, then morality.) / „Unglücklich das Land, das Helden nötig hat.“ (Unhappy the land that needs heroes.)\n\nAfter exile in the USA he returned to East Berlin and founded the Berliner Ensemble.",
        "Брехт өөрийн „episches Theater“ (эпик театр)-аар дэлхийн театрыг өөрчилсөн. Тэр үзэгчдийг баатартай хамт уйлуулахыг биш, бодуулахыг хүсдэг байв. Verfremdungseffekt (хөндийрүүлэх нөлөө) — дуу, самбар, жүжигчин үзэгчидтэй шууд ярих — тусламжтайгаар үзэгч шүүмжлэлтэй зай барина.\n\nАлдартай жүжиг: „Die Dreigroschenoper“ (Гурван пенсийн дуурь, 1928, Курт Вайлын хөгжим, „Mackie Messer“ дуутай), „Mutter Courage und ihre Kinder“ (дайнаас ашиг олж, хүүхдүүдээ алддаг эмэгтэйн тухай), „Leben des Galilei“ (Галилейн амьдрал).\n\nИшлэл: „Erst kommt das Fressen, dann kommt die Moral.“ (Эхлээд хоол, дараа нь ёс суртахуун.) / „Unglücklich das Land, das Helden nötig hat.“ (Баатар хэрэгтэй орон золгүй.)\n\nАНУ-д цөлөгдсөний дараа Зүүн Берлинд буцаж ирээд Berliner Ensemble-ийг үүсгэн байгуулсан.",
      ),
      N("„Fressen“ is the verb for animals eating; Brecht uses it on purpose for people to shock the audience.", "„Fressen“ бол амьтан идэхийг хэлдэг үйл үг; Брехт үзэгчдийг цочроохын тулд хүнд зориуд хэрэглэсэн."),
    ],
    [
      ["der Roman", "дэр ромаан", "novel", "роман"],
      ["der Niedergang", "дэр ниидэргант", "decline", "уналт"],
      ["das Exil", "дас эксиил", "exile", "цөллөг"],
      ["die Verfremdung", "ди фэрфрэмдунг", "alienation", "хөндийрүүлэлт"],
      ["der Zuschauer", "дэр цуушауэр", "spectator", "үзэгч"],
      ["der Held", "дэр хэльт", "hero", "баатар"],
    ],
    [
      ["Thomas Mann erhielt 1929 den Nobelpreis.", "тоомас ман эрхиильт нойнцээнхундэртнойнунтцванцих дээн нообэльпрайс", "Томас Манн 1929 онд Нобелийн шагнал хүртсэн."],
      ["Brecht wollte, dass die Zuschauer kritisch denken.", "брэхт вольтэ дас ди цуушауэр критиш дэнкэн", "Брехт үзэгчдийг шүүмжлэлтэйгээр бодохыг хүсдэг байв."],
      ["Unglücklich das Land, das Helden nötig hat.", "унглүклих дас ланд дас хэльдэн нёотих хат", "Баатар хэрэгтэй орон золгүй."],
      ["Viele Schriftsteller gingen 1933 ins Exil.", "фиилэ шрифтштэллэр гингэн нойнцээнхундэртдрайунтдрайсих инс эксиил", "1933 онд олон зохиолч цөллөгт явсан."],
    ],
    [
      ["„Buddenbrooks“ is about…", "„Buddenbrooks“ юуны тухай вэ?", ["a war", "the decline of a merchant family", "a trip to Venice", "a detective"], 1],
      ["Brecht's theatre wanted the audience to…", "Брехтийн театр үзэгчдийг … хүсдэг байв", ["cry with the hero", "think critically", "sleep", "sing along only"], 1],
      ["„Die Dreigroschenoper“ was written by…", "„Die Dreigroschenoper“-ийг хэн бичсэн бэ?", ["Thomas Mann", "Brecht", "Goethe", "Kafka"], 1],
      ["The Verfremdungseffekt creates…", "Verfremdungseffekt юуг бий болгодог вэ?", ["critical distance", "total illusion", "silence", "a happy ending"], 0],
    ],
  ),
  L(
    "gc1-literatur-nach-1945",
    ["Literature after 1945 and reading strategies", "1945 оноос хойшх уран зохиол ба унших арга"],
    ["Trümmerliteratur, Gruppe 47, Nobel laureates and how to read a literary text.", "Нурангийн уран зохиол, Gruppe 47, Нобелийн шагналтнууд, уран зохиолын бичвэрийг хэрхэн унших."],
    30,
    [
      T(
        "From the ruins to the present",
        "Нурангиас өнөөг хүртэл",
        "• Trümmerliteratur (literature of the ruins): Wolfgang Borchert's „Draußen vor der Tür“ (1947) and Heinrich Böll's short stories describe soldiers coming home to destroyed cities.\n• Gruppe 47: a circle of writers (Böll, Günter Grass, Ingeborg Bachmann) who renewed German literature. Grass's „Die Blechtrommel“ (The Tin Drum, 1959) tells history through a boy who refuses to grow.\n• Nobel laureates in literature since 1945 include Heinrich Böll (1972), Günter Grass (1999), Elfriede Jelinek (Austria, 2004), Herta Müller (2009, about life under Ceaușescu's dictatorship in Romania) and Peter Handke (Austria, 2019).\n• Contemporary: Daniel Kehlmann („Die Vermessung der Welt“), Juli Zeh, Saša Stanišić („Herkunft“), Jenny Erpenbeck.",
        "• Trümmerliteratur (нурангийн уран зохиол): Вольфганг Борхертын „Draußen vor der Tür“ (Үүдний гадна, 1947), Хайнрих Бөллийн өгүүллэгүүд сүйрсэн хотууд руу эргэж ирсэн цэргүүдийг дүрсэлдэг.\n• Gruppe 47: герман уран зохиолыг шинэчилсэн зохиолчдын хүрээлэл (Бөлл, Гюнтер Грасс, Ингеборг Бахманн). Грассын „Die Blechtrommel“ (Цагаан тугалган бөмбөр, 1959) өсөхөөс татгалздаг хүүгээр дамжуулан түүхийг өгүүлдэг.\n• 1945 оноос хойшх Уран зохиолын Нобелийн шагналтнууд: Хайнрих Бөлл (1972), Гюнтер Грасс (1999), Эльфриде Елинек (Австри, 2004), Херта Мюллер (2009, Румын дахь Чаушескугийн дарангуйллын үеийн амьдралын тухай), Петер Хандке (Австри, 2019).\n• Орчин үеийн: Даниэль Кельман („Die Vermessung der Welt“ — Дэлхийг хэмжих нь), Юли Цэ, Саша Станишич („Herkunft“ — Гарал), Женни Эрпенбек.",
      ),
      T(
        "How to read a literary text at C1",
        "C1 түвшинд уран зохиолын бичвэрийг хэрхэн унших вэ",
        "1. First reading: understand the situation — Wer? Wo? Wann? Was passiert?\n2. Narrator: Ich-Erzähler (first person) or Er-Erzähler (third person)? Does the narrator know everything (auktorial) or only one character's view (personal)?\n3. Language: short or long sentences, dialogue, repetition, images (Metapher, Vergleich), irony.\n4. Effect and meaning: What does the text want to show? What is left open?\n\nUseful phrases for talking about a text:\n• Der Text handelt von … / Im Mittelpunkt steht …\n• Die Erzählung spielt in …\n• Auffällig ist die Verwendung von …\n• Dadurch entsteht der Eindruck, dass …\n• Der Autor kritisiert damit …",
        "1. Анхны уншлага: нөхцөл байдлыг ойлго — Хэн? Хаана? Хэзээ? Юу болж байна?\n2. Өгүүлэгч: Ich-Erzähler (нэгдүгээр биеийн) эсвэл Er-Erzähler (гуравдугаар биеийн)? Өгүүлэгч бүгдийг мэддэг үү (auktorial) эсвэл зөвхөн нэг дүрийн өнцгөөс (personal)?\n3. Хэл: богино эсвэл урт өгүүлбэр, харилцан яриа, давталт, дүрслэл (Metapher зүйрлэл, Vergleich адилтгал), ёгт.\n4. Нөлөө ба утга: Бичвэр юуг харуулахыг хүсэж байна? Юу нээлттэй үлдсэн бэ?\n\nБичвэрийн тухай ярихад хэрэгтэй хэллэг:\n• Der Text handelt von … (Бичвэр … -ийн тухай.) / Im Mittelpunkt steht … (Гол нь …)\n• Die Erzählung spielt in … (Өгүүллэг … -д өрнөнө.)\n• Auffällig ist die Verwendung von … (… -ын хэрэглээ анхаарал татна.)\n• Dadurch entsteht der Eindruck, dass … (Үүний улмаас … гэсэн сэтгэгдэл төрнө.)\n• Der Autor kritisiert damit … (Зохиолч үүгээр … -ыг шүүмжилж байна.)",
      ),
      N("Saša Stanišić came to Germany as a refugee child from Bosnia and now writes prize-winning German. His story shows that German literature is also written by people with other mother tongues.", "Саша Станишич Босниас дүрвэгч хүүхэд байхдаа Германд ирж, одоо шагналт герман зохиол бичдэг. Түүний түүх герман уран зохиолыг өөр эх хэлтэй хүмүүс ч бичдэгийг харуулдаг."),
    ],
    [
      ["die Trümmer", "ди трүммэр", "ruins, rubble", "нуранги"],
      ["der Erzähler", "дэр эрцээлэр", "narrator", "өгүүлэгч"],
      ["die Erzählung", "ди эрцээлунг", "story, narrative", "өгүүллэг"],
      ["die Metapher", "ди мэтафэр", "metaphor", "зүйрлэл"],
      ["handeln von", "хандэльн фон", "to be about", "-ийн тухай байх"],
      ["der Eindruck", "дэр айндрук", "impression", "сэтгэгдэл"],
    ],
    [
      ["Der Roman handelt von einer Familie in Danzig.", "дэр ромаан хандэльт фон айнэр фамиилиэ ин данциг", "Роман Данциг дахь нэгэн гэр бүлийн тухай."],
      ["Die Geschichte wird von einem Ich-Erzähler erzählt.", "ди гэшихтэ вирт фон айнэм их-эрцээлэр эрцээльт", "Түүхийг нэгдүгээр биеийн өгүүлэгч өгүүлдэг."],
      ["Dadurch entsteht ein Eindruck von Einsamkeit.", "дадурх энтштээт айн айндрук фон айнзаамкайт", "Үүний улмаас ганцаардлын сэтгэгдэл төрдөг."],
      ["Herta Müller erhielt 2009 den Literaturnobelpreis.", "хэрта мүллэр эрхиильт цвайтаузэнтнойн дээн литэратуурнообэльпрайс", "Херта Мюллер 2009 онд Уран зохиолын Нобелийн шагнал хүртсэн."],
    ],
    [
      ["„Die Blechtrommel“ is by…", "„Die Blechtrommel“ хэний бүтээл вэ?", ["Böll", "Grass", "Brecht", "Kehlmann"], 1],
      ["„Trümmerliteratur“ deals with…", "„Trümmerliteratur“ юуг авч үздэг вэ?", ["the post-war ruins", "science fiction", "fairy tales", "Romantic nature"], 0],
      ["An „Ich-Erzähler“ tells the story in…", "„Ich-Erzähler“ түүхийг … өгүүлдэг", ["the first person", "the third person", "dialogue only", "verse only"], 0],
      ["„Der Text handelt von …“ means…", "„Der Text handelt von …“ гэдэг нь…", ["The text sells …", "The text is about …", "The text acts …", "The text ends …"], 1],
    ],
  ),
];

export const germanC1Part4: Module[] = [
  mod(7, "geschichte-und-erinnerung", bi("History and memory", "Түүх ба дурсамж"), bi("Weimar, National Socialism and remembrance, the GDR and Mongolia, reunification and Germany in Europe.", "Веймар, үндэсний социализм ба дурсамж, БНАГУ ба Монгол, дахин нэгдэл, Европ дахь Герман."), m7),
  mod(8, "literatur", bi("Literature", "Уран зохиол"), bi("Goethe and Schiller, Romanticism and the Grimms, Kafka, Thomas Mann and Brecht, literature after 1945.", "Гёте, Шиллер, романтизм, Гримм ах дүүс, Кафка, Томас Манн, Брехт, 1945 оноос хойшх уран зохиол."), m8),
];
