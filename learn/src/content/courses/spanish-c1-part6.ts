import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Advanced C1, modules 9–10, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 9: Idioms and natural Spanish ───────────── */

const m9 = [
  L(
    "sc1-modismos",
    ["Everyday idioms", "Өдөр тутмын хэлц"],
    ["Meter la pata, tomar el pelo, ponerse las pilas.", "Meter la pata, tomar el pelo, ponerse las pilas."],
    22,
    [
      T(
        "Idioms with the body and objects",
        "Бие, эд зүйлтэй хэлц",
        "• meter la pata — to put your foot in it, make a blunder.\n• tomar el pelo a alguien — to pull someone's leg, tease.\n• estar en las nubes — to be daydreaming.\n• no tener pelos en la lengua — to speak frankly.\n• costar un ojo de la cara — to cost a fortune.\n• ser pan comido — to be a piece of cake.\n• ponerse las pilas — to get going, make an effort (literally “put your batteries in”).\n• estar hasta las narices — to be fed up.\n• echar una mano — to lend a hand.\n• dar en el clavo — to hit the nail on the head.\n\nIdioms are informal; use them in conversation and personal writing, not in a formal report.",
        "• meter la pata — алдаа гаргах, «хөлөө хутгах».\n• tomar el pelo a alguien — хэн нэгнийг шоглох.\n• estar en las nubes — мөрөөдөлд автах, «үүлэн дунд байх».\n• no tener pelos en la lengua — илэн далангүй ярих.\n• costar un ojo de la cara — маш үнэтэй байх («нүүрний нэг нүд үнэтэй»).\n• ser pan comido — маш амархан байх.\n• ponerse las pilas — идэвхжих, хичээх (шууд утга нь «зай батарейгаа хийх»).\n• estar hasta las narices — уйдах, залхах.\n• echar una mano — тус болох.\n• dar en el clavo — яг онох.\n\nХэлц албан бус; ярианд, хувийн бичигт хэрэглэ, албан тайланд биш.",
      ),
      N("Mongolian has its own body idioms: «гар бариа», «нүүр бардам», «хэл ам». Translating idioms means finding the meaning, not the body part.", "Монгол хэлэнд ч биеийн хэлц бий: «гар бариа», «нүүр бардам», «хэл ам». Хэлц орчуулах гэдэг нь биеийн хэсгийг бус, утгыг олох явдал."),
    ],
    [
      ["meter la pata", "мэтэр ла пата", "to make a blunder", "алдаа гаргах"],
      ["tomar el pelo", "томар эль пэло", "to tease, pull someone's leg", "шоглох"],
      ["ser pan comido", "сэр пан комидо", "to be very easy", "маш амархан байх"],
      ["ponerse las pilas", "понэрсэ лас пилас", "to get going", "идэвхжих"],
      ["echar una mano", "эчар уна мано", "to lend a hand", "тус болох"],
      ["dar en el clavo", "дар эн эль клаво", "to hit the nail on the head", "яг онох"],
    ],
    [
      ["Metí la pata: le pregunté por su ex en la boda.", "мэти ла пата: лэ прэгунтэ пор су экс эн ла бода", "Алдаа гаргачихлаа: хурим дээр түүний хуучин хосын тухай асуучихсан."],
      ["Si quieres aprobar, tienes que ponerte las pilas.", "си киэрэс апробар, тиэнэс кэ понэртэ лас пилас", "Тэнцэхийг хүсвэл хичээх хэрэгтэй."],
      ["¿Me echas una mano con la mudanza?", "мэ эчас уна мано кон ла муданса", "Нүүхэд надад тусалж чадах уу?"],
    ],
    [
      ["Meter la pata means…", "Meter la pata гэдэг нь…", ["to make a blunder", "to walk fast", "to kick a ball", "to dance"], 0],
      ["“Este examen es pan comido” means the exam is…", "«Este examen es pan comido» гэдэг нь шалгалт…", ["very easy", "about food", "very long", "cancelled"], 0],
      ["Someone who no tiene pelos en la lengua…", "No tiene pelos en la lengua хүн…", ["speaks frankly", "is bald", "cannot speak", "lies often"], 0],
      ["Costar un ojo de la cara means…", "Costar un ojo de la cara гэдэг нь…", ["to be very expensive", "to hurt your eye", "to be cheap", "to be beautiful"], 0],
    ],
  ),
  L(
    "sc1-refranes",
    ["Proverbs", "Зүйр цэцэн үг"],
    ["Más vale tarde que nunca — and their Mongolian cousins.", "Más vale tarde que nunca — монгол дүйцэлтэй нь."],
    21,
    [
      T(
        "Common refranes",
        "Түгээмэл зүйр үг",
        "• Más vale tarde que nunca. — Better late than never.\n• A quien madruga, Dios le ayuda. — The early bird catches the worm.\n• En boca cerrada no entran moscas. — Keep your mouth shut and you won't get into trouble.\n• Dime con quién andas y te diré quién eres. — You are judged by the company you keep.\n• No hay mal que por bien no venga. — Every cloud has a silver lining.\n• Más vale pájaro en mano que ciento volando. — A bird in the hand is worth two in the bush.\n• Ojos que no ven, corazón que no siente. — What the eye doesn't see, the heart doesn't grieve over.\n\nSpeakers often say only the first half: «Ya sabes: a quien madruga…» Using a refrán well shows real fluency; using too many sounds old-fashioned.",
        "• Más vale tarde que nunca. — Хэзээ ч үгүйгээс оройтсон нь дээр.\n• A quien madruga, Dios le ayuda. — Эрт боссон шувуу хоолтой.\n• En boca cerrada no entran moscas. — Хаалттай аманд ялаа орохгүй (дуугүй бол асуудалгүй).\n• Dime con quién andas y te diré quién eres. — Нөхрийг нь хараад хүнийг таньдаг.\n• No hay mal que por bien no venga. — Муугийн цаана сайн бий.\n• Más vale pájaro en mano que ciento volando. — Гартаа байгаа нэг шувуу нисэж буй зуунаас дээр.\n• Ojos que no ven, corazón que no siente. — Нүд үзэхгүй бол зүрх зовохгүй.\n\nЯрьж буй хүмүүс ихэвчлэн эхний хагасыг л хэлдэг: «Ya sabes: a quien madruga…» Зүйр үгийг зөв хэрэглэх нь жинхэнэ чөлөөтэй байдлыг харуулдаг; хэт олныг хэрэглэвэл хуучирсан сонсогдоно.",
      ),
    ],
    [
      ["el refrán", "эль рэфран", "proverb", "зүйр үг"],
      ["madrugar", "мадругар", "to get up early", "эрт босох"],
      ["la mosca", "ла моска", "fly", "ялаа"],
      ["más vale", "мас валэ", "it is better", "… нь дээр"],
      ["el pájaro", "эль пахаро", "bird", "шувуу"],
      ["andar con", "андар кон", "to hang around with", "… -тай нөхөрлөх"],
    ],
    [
      ["Llegó con una hora de retraso, pero más vale tarde que nunca.", "льего кон уна ора дэ рэтрасо, пэро мас валэ тардэ кэ нунка", "Нэг цаг хоцорч ирсэн ч хэзээ ч үгүйгээс дээр."],
      ["Perdí el trabajo, pero encontré uno mejor: no hay mal que por bien no venga.", "пэрди эль трабахо, пэро энконтрэ уно мэхор: но ай маль кэ пор биэн но вэнга", "Ажлаа алдсан ч илүү сайныг олсон: муугийн цаана сайн бий."],
      ["Mejor no digas nada; en boca cerrada no entran moscas.", "мэхор но дигас нада; эн бока сэррада но энтран москас", "Юу ч хэлэхгүй байсан нь дээр; хаалттай аманд ялаа орохгүй."],
    ],
    [
      ["“A quien madruga, Dios le ayuda” praises…", "«A quien madruga, Dios le ayuda» нь… -г магтдаг", ["getting up early and working hard", "sleeping late", "praying", "eating well"], 0],
      ["“No hay mal que por bien no venga” means…", "«No hay mal que por bien no venga» гэдэг нь…", ["something good can come from bad", "bad things never end", "everything is bad", "good people never suffer"], 0],
      ["The English equivalent of “Más vale pájaro en mano…” is…", "«Más vale pájaro en mano…»-ийн англи дүйцэл…", ["A bird in the hand is worth two in the bush", "Birds of a feather flock together", "Kill two birds with one stone", "The early bird catches the worm"], 0],
      ["Using too many proverbs can sound…", "Хэт олон зүйр үг хэрэглэвэл… сонсогдож болно", ["old-fashioned", "very modern", "rude", "academic"], 0],
    ],
  ),
  L(
    "sc1-colocaciones",
    ["Collocations", "Тогтвортой хоршоо үг"],
    ["Tomar una decisión, prestar atención, correr un riesgo.", "Tomar una decisión, prestar atención, correr un riesgo."],
    22,
    [
      T(
        "Words that go together",
        "Хамт явдаг үгс",
        "Collocations are pairs that native speakers prefer, even when another combination would be logical:\n• tomar una decisión (not “hacer una decisión”), tomar medidas, tomar en serio.\n• prestar atención, prestar ayuda.\n• hacer caso (a alguien) — to pay attention to someone's advice.\n• dar un paseo, dar las gracias, dar una vuelta, dar por sentado (take for granted).\n• poner en marcha (launch), poner de manifiesto (make evident), poner en duda.\n• correr un riesgo, correr prisa (be urgent).\n• sacar conclusiones, sacar una foto, sacar buena nota.\n• llevar a cabo, llevar la razón (Spain) / tener razón.\n• Adjective collocations: lluvia torrencial, error garrafal (huge mistake), rotundo éxito / fracaso rotundo, firme convicción.\n\nAt C1, examiners reward natural collocations more than rare words.",
        "Тогтвортой хоршоо гэдэг нь өөр хослол логиктой байсан ч төрөлх хэлтнүүдийн илүүд үздэг хослол:\n• tomar una decisión (шийдвэр гаргах, «hacer una decisión» биш), tomar medidas (арга хэмжээ авах), tomar en serio (нухацтай хандах).\n• prestar atención (анхаарал хандуулах), prestar ayuda.\n• hacer caso (a alguien) — хэн нэгний зөвлөгөөг дагах.\n• dar un paseo (зугаалах), dar las gracias, dar una vuelta, dar por sentado (мэдээж гэж үзэх).\n• poner en marcha (эхлүүлэх), poner de manifiesto (илрүүлэх), poner en duda (эргэлзээ төрүүлэх).\n• correr un riesgo (эрсдэл хүлээх), correr prisa (яаралтай байх).\n• sacar conclusiones (дүгнэлт хийх), sacar una foto, sacar buena nota (сайн дүн авах).\n• llevar a cabo, llevar la razón (Испани) / tener razón.\n• Тэмдэг нэрийн хоршоо: lluvia torrencial (аадар бороо), error garrafal (асар том алдаа), rotundo éxito / fracaso rotundo, firme convicción.\n\nC1 шалгагчид ховор үгнээс илүү байгалийн хоршоо үгийг үнэлдэг.",
      ),
    ],
    [
      ["la colocación", "ла колокасион", "collocation", "тогтвортой хоршоо"],
      ["hacer caso", "асэр касо", "to heed, listen to", "дагах, анхаарах"],
      ["dar por sentado", "дар пор сэнтадо", "to take for granted", "мэдээж гэж үзэх"],
      ["poner en marcha", "понэр эн марча", "to launch, start", "эхлүүлэх"],
      ["correr un riesgo", "коррэр ун риэсго", "to run a risk", "эрсдэл хүлээх"],
      ["garrafal", "гаррафаль", "huge (mistake)", "асар том (алдаа)"],
    ],
    [
      ["El gobierno tomó medidas urgentes.", "эль гобиэрно томо мэдидас урхэнтэс", "Засгийн газар яаралтай арга хэмжээ авсан."],
      ["Nunca me hace caso cuando le doy un consejo.", "нунка мэ асэ касо куандо лэ дой ун консэхо", "Зөвлөгөө өгөхөд тэр намайг хэзээ ч тоодоггүй."],
      ["La empresa puso en marcha un nuevo proyecto.", "ла эмпрэса пусо эн марча ун нуэво проекто", "Компани шинэ төсөл эхлүүлсэн."],
    ],
    [
      ["The natural collocation is…", "Байгалийн хоршоо нь…", ["tomar una decisión", "hacer una decisión", "dar una decisión", "poner una decisión"], 0],
      ["“Pay attention” in Spanish is…", "«Анхаарал хандуул» испаниар…", ["prestar atención", "dar atención", "tomar atención", "sacar atención"], 0],
      ["Un error garrafal is…", "Un error garrafal бол…", ["a huge mistake", "a small mistake", "a typing error", "a joke"], 0],
      ["Dar por sentado means…", "Dar por sentado гэдэг нь…", ["to take for granted", "to sit down", "to give a seat", "to finish"], 0],
    ],
  ),
  L(
    "sc1-falsos-amigos",
    ["False friends", "Хуурамч дүйцэл"],
    ["Embarazada is not embarrassed.", "Embarazada гэдэг нь «ичсэн» биш."],
    21,
    [
      T(
        "Spanish–English traps",
        "Испани-англи урхи",
        "Many Mongolians learn English first, so English can mislead:\n• embarazada = pregnant (embarrassed = avergonzado).\n• actualmente = currently (actually = en realidad).\n• constipado = having a cold (constipated = estreñido).\n• éxito = success (exit = salida).\n• librería = bookshop (library = biblioteca).\n• carpeta = folder (carpet = alfombra).\n• sensible = sensitive (sensible = sensato).\n• realizar = carry out (realise = darse cuenta).\n• asistir = attend (assist = ayudar).\n• molestar = bother (not molest).\n\nRussian, which many Mongolians know, has its own traps: Spanish “simpático” means nice/friendly, close to Russian «симпатичный» only partly — in Russian it often means good-looking.",
        "Олон монгол хүн англи хэлийг түрүүлж сурдаг тул англи хэл төөрөгдүүлж болно:\n• embarazada = жирэмсэн («ичсэн» = avergonzado).\n• actualmente = одоогоор («үнэндээ» = en realidad).\n• constipado = ханиад хүрсэн («өтгөн хатсан» = estreñido).\n• éxito = амжилт («гарц» = salida).\n• librería = номын дэлгүүр («номын сан» = biblioteca).\n• carpeta = хавтас («хивс» = alfombra).\n• sensible = мэдрэмтгий («ухаалаг» = sensato).\n• realizar = гүйцэтгэх («ухаарах» = darse cuenta).\n• asistir = оролцох, ирэх («туслах» = ayudar).\n• molestar = төвөг удах.\n\nОлон монгол хүний мэддэг орос хэл ч урхитай: испани «simpático» нь эелдэг, найрсаг гэсэн утгатай, орос «симпатичный»-тэй зөвхөн хэсэгчлэн ойр — орос хэлэнд ихэвчлэн царайлаг гэсэн утгатай.",
      ),
    ],
    [
      ["embarazada", "эмбарасада", "pregnant", "жирэмсэн"],
      ["actualmente", "актуальмэнтэ", "currently", "одоогоор"],
      ["constipado", "констипадо", "having a cold", "ханиад хүрсэн"],
      ["la librería", "ла либрэриа", "bookshop", "номын дэлгүүр"],
      ["sensible", "сэнсиблэ", "sensitive", "мэдрэмтгий"],
      ["darse cuenta", "дарсэ куэнта", "to realise", "ухаарах"],
    ],
    [
      ["Mi hermana está embarazada de cinco meses.", "ми эрмана эста эмбарасада дэ синко мэсэс", "Миний эгч таван сартай жирэмсэн."],
      ["Actualmente vivo en Madrid.", "актуальмэнтэ виво эн мадрид", "Одоогоор Мадридад амьдардаг."],
      ["No me di cuenta de la hora.", "но мэ ди куэнта дэ ла ора", "Цаг хэд болсныг анзаарсангүй."],
    ],
    [
      ["Estoy constipado means…", "Estoy constipado гэдэг нь…", ["I have a cold", "I am constipated", "I am busy", "I am confused"], 0],
      ["“I didn't realise” in Spanish is…", "«Ухаараагүй» испаниар…", ["No me di cuenta", "No realicé", "No me realicé", "No sensé"], 0],
      ["La librería is…", "La librería бол…", ["a bookshop", "a library", "a bookshelf", "a free shop"], 0],
      ["Actualmente means…", "Actualmente гэдэг нь…", ["currently", "actually", "accurately", "finally"], 0],
    ],
  ),
  L(
    "sc1-coloquial-por-paises",
    ["Slang across the Spanish-speaking world", "Испани хэлтэн ертөнцийн ярианы үгс"],
    ["Guay, chido, chévere, bacán — one idea, many countries.", "Guay, chido, chévere, bacán — нэг санаа, олон орон."],
    21,
    [
      T(
        "“Cool” and “mate”",
        "«Гоё» ба «найз»",
        "• Cool / great: guay (Spain), chido / padre (Mexico), chévere (Venezuela, Colombia, Peru, the Caribbean), bacán (Chile, Peru), copado / genial (Argentina).\n• Friend / mate: tío, tía (Spain), güey (Mexico, very informal), pana (Venezuela, Ecuador), parce / parcero (Colombia), che and pibe (Argentina).\n• OK: vale (Spain), órale (Mexico), dale (Argentina, Uruguay, Cuba and elsewhere).\n• Money: pasta (Spain), lana (Mexico), plata (much of South America).\n• Work: curro (Spain), chamba (Mexico, Peru), laburo (Argentina).\n\nA word that is harmless in one country can be rude in another. Learn slang by listening, and use it only with people you know well.",
        "• Гоё / сайхан: guay (Испани), chido / padre (Мексик), chévere (Венесуэл, Колумб, Перу, Карибын тэнгис), bacán (Чили, Перу), copado / genial (Аргентин).\n• Найз: tío, tía (Испани), güey (Мексик, маш албан бус), pana (Венесуэл, Эквадор), parce / parcero (Колумб), che ба pibe (Аргентин).\n• За: vale (Испани), órale (Мексик), dale (Аргентин, Уругвай, Куба болон бусад).\n• Мөнгө: pasta (Испани), lana (Мексик), plata (Өмнөд Америкийн ихэнх нь).\n• Ажил: curro (Испани), chamba (Мексик, Перу), laburo (Аргентин).\n\nНэг оронд хор хөнөөлгүй үг өөр оронд бүдүүлэг байж болно. Ярианы үгийг сонсож сур, зөвхөн сайн танил хүмүүстэйгээ хэрэглэ.",
      ),
    ],
    [
      ["guay", "гуай", "cool (Spain)", "гоё (Испани)"],
      ["chévere", "чэвэрэ", "great (Caribbean, Andes)", "гоё (Карибын тэнгис, Анд)"],
      ["chido", "чидо", "cool (Mexico)", "гоё (Мексик)"],
      ["la plata", "ла плата", "money (South America)", "мөнгө (Өмнөд Америк)"],
      ["el curro", "эль курро", "job (Spain, informal)", "ажил (Испани, ярианы)"],
      ["vale", "валэ", "OK (Spain)", "за (Испани)"],
    ],
    [
      ["¡Qué guay tu chaqueta, tía!", "кэ гуай ту чакэта, тиа", "Хүрэм чинь ямар гоё юм бэ, найз аа!"],
      ["Está chido el concierto, güey.", "эста чидо эль консиэрто, гуэй", "Тоглолт гоё байна, найз аа."],
      ["No tengo plata para el viaje.", "но тэнго плата пара эль виахэ", "Аялалд мөнгө алга."],
    ],
    [
      ["Chido is typical of…", "Chido нь… -д түгээмэл", ["Mexico", "Spain", "Argentina", "Chile"], 0],
      ["In much of South America, plata means…", "Өмнөд Америкийн ихэнх нутагт plata гэдэг нь…", ["money", "silver only", "a plate", "a party"], 0],
      ["“Vale” is a typical OK in…", "«Vale» нь… -д түгээмэл «за»", ["Spain", "Mexico", "Colombia", "Cuba"], 0],
      ["The best way to learn slang is…", "Ярианы үгийг сурах хамгийн сайн арга…", ["listening and using it with friends", "using it in exams", "writing it in formal letters", "avoiding all native speakers"], 0],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "sc1-el-dele-c1",
    ["The DELE C1 exam", "DELE C1 шалгалт"],
    ["Four papers, integrated skills and how to prepare.", "Дөрвөн шалгалт, нэгдсэн чадвар, хэрхэн бэлтгэх вэ."],
    20,
    [
      T(
        "Structure",
        "Бүтэц",
        "The DELE (Diplomas de Español como Lengua Extranjera) are official diplomas issued by the Instituto Cervantes on behalf of Spain's Ministry of Education; they do not expire. The C1 exam has four papers:\n1. Comprensión de lectura y uso de la lengua.\n2. Comprensión auditiva y uso de la lengua.\n3. Destrezas integradas: comprensión auditiva y expresión e interacción escritas — you listen and then write.\n4. Destrezas integradas: comprensión de lectura y expresión e interacción orales — you read, present and discuss.\n\nThe papers are grouped, and you must reach a minimum in each group as well as the overall pass mark. Check the current rules on the Instituto Cervantes website before you register. The SIELE is a newer, computer-based alternative.",
        "DELE (Diplomas de Español como Lengua Extranjera) бол Испанийн Боловсролын яамны нэрийн өмнөөс Instituto Cervantes-ийн олгодог албан ёсны диплом; хүчинтэй хугацаа дуусдаггүй. C1 шалгалт дөрвөн хэсэгтэй:\n1. Comprensión de lectura y uso de la lengua (унших ба хэлний хэрэглээ).\n2. Comprensión auditiva y uso de la lengua (сонсох ба хэлний хэрэглээ).\n3. Destrezas integradas: comprensión auditiva y expresión e interacción escritas — сонсоод бичнэ.\n4. Destrezas integradas: comprensión de lectura y expresión e interacción orales — уншиж, илтгэж, хэлэлцэнэ.\n\nХэсгүүд бүлэглэгдсэн бөгөөд нийт тэнцэх онооноос гадна бүлэг бүрт доод оноо авах ёстой. Бүртгүүлэхээсээ өмнө Instituto Cervantes-ийн вэбсайтаас одоогийн журмыг шалгаарай. SIELE бол компьютерээр өгдөг шинэ хувилбар.",
      ),
    ],
    [
      ["el diploma", "эль диплома", "diploma", "диплом"],
      ["la comprensión auditiva", "ла компрэнсион аудитива", "listening comprehension", "сонсох чадвар"],
      ["las destrezas integradas", "лас дэстрэсас интэградас", "integrated skills", "нэгдсэн чадвар"],
      ["inscribirse", "инскрибирсэ", "to register", "бүртгүүлэх"],
      ["aprobar", "апробар", "to pass", "тэнцэх"],
      ["la convocatoria", "ла конвокатория", "exam session", "шалгалтын ээлж"],
    ],
    [
      ["Me inscribí en la convocatoria de mayo.", "мэ инскриби эн ла конвокатория дэ майо", "Би 5-р сарын шалгалтад бүртгүүлсэн."],
      ["El diploma DELE no caduca.", "эль диплома дэлэ но кадука", "DELE диплом хүчингүй болдоггүй."],
      ["En la prueba 3 escuchas una conferencia y luego escribes.", "эн ла пруэба трэс эскучас уна конфэрэнсиа и луэго эскрибэс", "3-р шалгалтад лекц сонсоод дараа нь бичнэ."],
    ],
    [
      ["DELE diplomas are issued by…", "DELE дипломыг… олгодог", ["the Instituto Cervantes (for Spain's Ministry of Education)", "the RAE", "the European Union", "any university"], 0],
      ["DELE diplomas…", "DELE диплом…", ["do not expire", "expire after two years", "must be renewed yearly", "are only valid in Spain"], 0],
      ["Destrezas integradas means you…", "Destrezas integradas гэдэг нь та…", ["combine skills, e.g. listen and then write", "only read", "only speak", "only do grammar"], 0],
      ["La convocatoria is…", "La convocatoria бол…", ["an exam session", "a certificate", "a teacher", "a textbook"], 0],
    ],
  ),
  L(
    "sc1-mediacion",
    ["Mediation", "Зуучлах"],
    ["Passing information between texts, people and languages.", "Бичвэр, хүн, хэлний хооронд мэдээлэл дамжуулах."],
    22,
    [
      T(
        "What mediation is",
        "Зуучлал гэж юу вэ",
        "The Common European Framework includes mediation: helping someone understand a text or another person. Examples: explaining a Spanish rental contract to a Mongolian friend; summarising a Mongolian news story for a Spanish colleague; helping two people with different opinions reach an agreement.\n\nUseful phrases: Lo que quiere decir es que… / En pocas palabras… / El texto plantea tres ideas principales… / Si lo he entendido bien, ustedes coinciden en… / Para que quede claro… / Una manera de verlo sería…\n\nGood mediation is selective: you choose what the listener needs, simplify without changing the meaning, and keep your own opinion separate.",
        "Европын хэлний нийтлэг хүрээнд зуучлал багтдаг: хэн нэгэнд бичвэр эсвэл өөр хүнийг ойлгоход туслах. Жишээ: испани түрээсийн гэрээг монгол найздаа тайлбарлах; монгол мэдээг испани хамтран ажиллагчдаа хураангуйлж өгөх; өөр үзэлтэй хоёр хүнийг тохиролцоход туслах.\n\nХэрэгтэй хэллэг: Lo que quiere decir es que… / En pocas palabras… / El texto plantea tres ideas principales… / Si lo he entendido bien, ustedes coinciden en… / Para que quede claro… / Una manera de verlo sería…\n\nСайн зуучлал сонгомол: сонсогчид юу хэрэгтэйг сонгож, утгыг өөрчлөхгүйгээр хялбарчилж, өөрийн үзлийг тусад нь байлгана.",
      ),
    ],
    [
      ["la mediación", "ла мэдиасион", "mediation", "зуучлал"],
      ["el contrato de alquiler", "эль контрато дэ алькилер", "rental contract", "түрээсийн гэрээ"],
      ["coincidir en", "коинсидир эн", "to agree on", "… -д санал нийлэх"],
      ["simplificar", "симплификар", "to simplify", "хялбарчлах"],
      ["en pocas palabras", "эн покас палабрас", "in a few words", "товчхондоо"],
      ["la fianza", "ла фианса", "deposit (rent)", "барьцаа мөнгө"],
    ],
    [
      ["En pocas palabras, tienes que pagar dos meses de fianza.", "эн покас палабрас, тиэнэс кэ пагар дос мэсэс дэ фианса", "Товчхондоо, чи хоёр сарын барьцаа төлөх ёстой."],
      ["Lo que quiere decir es que no está de acuerdo con el precio.", "ло кэ киэрэ дэсир эс кэ но эста дэ акуэрдо кон эль прэсио", "Түүний хэлэх гэсэн зүйл бол үнэтэй санал нийлэхгүй байгаа явдал."],
      ["Si lo he entendido bien, ustedes coinciden en el objetivo.", "си ло э энтэндидо биэн, устэдэс коинсидэн эн эль обхэтиво", "Хэрэв би зөв ойлгосон бол та нар зорилгын хувьд санал нэг байна."],
    ],
    [
      ["Mediation means…", "Зуучлал гэдэг нь…", ["helping someone understand a text or person", "translating every word", "giving your own opinion", "correcting grammar"], 0],
      ["Good mediation is…", "Сайн зуучлал…", ["selective and faithful to the meaning", "always word for word", "full of your opinions", "as long as possible"], 0],
      ["La fianza is…", "La fianza бол…", ["a deposit", "a fine", "a landlord", "a monthly rent"], 0],
      ["En pocas palabras introduces…", "En pocas palabras нь… -г эхлүүлнэ", ["a short summary", "a long story", "a question", "a list of words"], 0],
    ],
  ),
  L(
    "sc1-ensayo-argumentativo",
    ["The argumentative essay", "Үндэслэлтэй эссэ"],
    ["Thesis, arguments, counter-argument and conclusion — with a model.", "Үндсэн санаа, үндэслэл, эсрэг үндэслэл, дүгнэлт — загвартай."],
    25,
    [
      T(
        "Model essay",
        "Загвар эссэ",
        "(Written for this course.) ¿Debe Mongolia limitar el turismo en sus parques nacionales?\n\n«En los últimos años, el número de visitantes en lugares como el lago Khövsgöl ha crecido de forma notable. Si bien el turismo aporta ingresos a las familias locales, considero que es necesario regularlo.\n\nEn primer lugar, la presión sobre ecosistemas frágiles es evidente: basura, erosión y agua contaminada. En segundo lugar, un turismo masivo y barato deja pocos beneficios en las comunidades nómadas, ya que gran parte del gasto se queda en agencias de la capital.\n\nCabe objetar que limitar el acceso reduciría los ingresos. No obstante, la experiencia de otros países demuestra que un número controlado de visitantes, con tasas razonables, puede generar más ingresos por persona y proteger el entorno.\n\nEn definitiva, no se trata de cerrar los parques, sino de gestionarlos de manera que el turismo sea sostenible.»\n\nNotice: thesis in paragraph 1 (considero que…), two arguments with markers, a counter-argument introduced and answered (Cabe objetar que… No obstante…), a conclusion that restates the thesis with no se trata de… sino de…",
        "(Энэ сургалтад зориулж бичсэн.) Монгол үндэсний цэцэрлэгт хүрээлэнгүүддээ аялал жуулчлалыг хязгаарлах ёстой юу?\n\nТовч утга: Хөвсгөл нуур зэрэг газарт жуулчдын тоо мэдэгдэхүйц өссөн. Аялал жуулчлал нутгийн айлуудад орлого авчирдаг ч зохицуулах шаардлагатай гэж зохиогч үзэж байна. Нэгдүгээрт, эмзэг экосистемд үзүүлэх дарамт (хог, элэгдэл, бохирдсон ус). Хоёрдугаарт, олон нийтийн хямд аялал нүүдэлчдэд бага ашиг үлдээдэг, зардлын ихэнх нь нийслэлийн агентлагт үлддэг. Хязгаарлах нь орлогыг бууруулна гэж эсэргүүцэж болох ч хяналттай тоо, боломжийн хураамж нэг хүнд ногдох орлогыг нэмэгдүүлж, байгалийг хамгаалж чадна. Эцэст нь, гол нь цэцэрлэгт хүрээлэнг хаах биш, тогтвортой байдлаар удирдах явдал.\n\nАнхаар: 1-р догол мөрөнд үндсэн санаа (considero que…), холбоостой хоёр үндэслэл, танилцуулж хариулсан эсрэг үндэслэл (Cabe objetar que… No obstante…), no se trata de… sino de…-ээр үндсэн санааг дахин илэрхийлсэн дүгнэлт.",
      ),
    ],
    [
      ["la tesis", "ла тэсис", "thesis, main claim", "үндсэн санаа"],
      ["objetar", "обхэтар", "to object", "эсэргүүцэх"],
      ["gestionar", "хэстионар", "to manage", "удирдах"],
      ["el ecosistema", "эль экосистэма", "ecosystem", "экосистем"],
      ["la tasa", "ла таса", "fee, rate", "хураамж"],
      ["no se trata de", "но сэ трата дэ", "it is not a matter of", "асуудал нь … биш"],
    ],
    [
      ["Considero que es necesario regular el turismo.", "консидэро кэ эс нэсэсарио рэгулар эль туризмо", "Аялал жуулчлалыг зохицуулах шаардлагатай гэж үзэж байна."],
      ["Cabe objetar que la medida reduciría los ingresos.", "кабэ обхэтар кэ ла мэдида рэдусириа лос ингрэсос", "Энэ арга хэмжээ орлогыг бууруулна гэж эсэргүүцэж болно."],
      ["No se trata de prohibir, sino de gestionar mejor.", "но сэ трата дэ проибир, сино дэ хэстионар мэхор", "Хориглох биш, илүү сайн удирдах тухай асуудал."],
    ],
    [
      ["Where should the thesis appear?", "Үндсэн санаа хаана байх ёстой вэ?", ["in the first paragraph", "only in the title", "only at the end", "nowhere"], 0],
      ["“Cabe objetar que…” introduces…", "«Cabe objetar que…» нь… -г эхлүүлнэ", ["a counter-argument", "the conclusion", "an example", "the title"], 0],
      ["“No se trata de A, sino de B” means…", "«No se trata de A, sino de B» гэдэг нь…", ["it is not about A but about B", "A and B are the same", "A is better than B", "neither A nor B"], 0],
      ["Gestionar means…", "Gestionar гэдэг нь…", ["to manage", "to guess", "to gesture", "to digest"], 0],
    ],
  ),
  L(
    "sc1-final-test",
    ["C1 final test", "C1 эцсийн шалгалт"],
    ["Twelve questions across the whole level.", "Бүх түвшнийг хамарсан арван хоёр асуулт."],
    20,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This test covers varieties of Spanish, advanced grammar, academic writing, society, history, the city, science, literature and idioms. Aim for 9 out of 12 or more. Review any module where you miss a question.",
        "Энэ шалгалт испани хэлний хувилбар, ахисан дүрэм, эрдэм шинжилгээний бичиг, нийгэм, түүх, хот, шинжлэх ухаан, уран зохиол, хэлцийг хамарна. 12-оос 9 буюу түүнээс дээш оноо авахыг зорь. Алдсан асуултынхаа модулийг давт.",
      ),
    ],
    [
      ["el repaso", "эль рэпасо", "review", "давтлага"],
      ["la puntuación", "ла пунтуасион", "score", "оноо"],
      ["el nivel", "эль нивэль", "level", "түвшин"],
      ["superar", "супэрар", "to pass, overcome", "даван туулах"],
      ["el punto débil", "эль пунто дэбиль", "weak point", "сул тал"],
      ["repasar", "рэпасар", "to review", "давтах"],
    ],
    [
      ["Repasa los módulos en los que fallaste.", "рэпаса лос модулос эн лос кэ фальястэ", "Алдсан модулиудаа давт."],
      ["Has superado el nivel C1. ¡Enhorabuena!", "ас супэрадо эль нивэль сэ уно. энорабуэна", "Та C1 түвшинг давлаа. Баяр хүргэе!"],
      ["Mi punto débil es el subjuntivo.", "ми пунто дэбиль эс эль субхунтиво", "Миний сул тал бол subjuntivo."],
    ],
    [
      ["In Argentina, “you are” (informal) is…", "Аргентинд «чи … байна» (албан бус)…", ["vos sos", "tú eres", "vosotros sois", "usted es"], 0],
      ["“Serán las diez” (with no watch) means…", "«Serán las diez» (цаггүй үед) гэдэг нь…", ["it is probably ten o'clock", "it will be ten tomorrow", "it was ten", "they are ten people"], 0],
      ["No creo que ___ razón.", "No creo que ___ razón.", ["tenga", "tiene", "tendrá", "tenía"], 0],
      ["Aunque llueva mañana, iremos. The subjunctive shows…", "Aunque llueva mañana, iremos. Subjuntivo нь… -г харуулна", ["a possibility", "a known fact", "a past habit", "an order"], 0],
      ["De haberlo sabido… means…", "De haberlo sabido… гэдэг нь…", ["If I had known…", "Because I knew…", "When I know…", "Although I know…"], 0],
      ["La ciudad ___ habitantes conozco…", "La ciudad ___ habitantes conozco…", ["cuyos", "cuya", "cuyo", "que sus"], 0],
      ["De ahí que is followed by…", "De ahí que-ийн дараа…", ["the subjunctive", "the indicative", "the infinitive", "the future"], 0],
      ["Tenochtitlan fell in…", "Теночтитлан… онд унасан", ["1521", "1492", "1810", "1936"], 0],
      ["Se ___ pisos.", "Se ___ pisos.", ["venden", "vende", "vendido", "vender"], 0],
      ["“En un lugar de la Mancha…” opens…", "«En un lugar de la Mancha…» нь… -ын эхлэл", ["Don Quixote", "Cien años de soledad", "Bodas de sangre", "Pedro Páramo"], 0],
      ["Meter la pata means…", "Meter la pata гэдэг нь…", ["to make a blunder", "to run fast", "to cook meat", "to dance"], 0],
      ["Embarazada means…", "Embarazada гэдэг нь…", ["pregnant", "embarrassed", "embraced", "tired"], 0],
    ],
  ),
  L(
    "sc1-next-steps-c2",
    ["Next steps: C2", "Дараагийн алхам: C2"],
    ["From advanced to mastery.", "Ахисан шатнаас төгс эзэмшил рүү."],
    12,
    [
      T(
        "Keep going",
        "Үргэлжлүүл",
        "C1 means you can study, work and argue in Spanish. To keep improving: read one opinion column a day (El País, La Nación, El Tiempo), listen to radio and podcasts from different countries, watch films in versión original, and write something every week — a review, a letter, a short essay.\n\nIn C2 you will study the history of the language from Latin to today, grammar at the level of precision, Golden Age and modern literature in the original, rhetoric, journalism and editing, legal and economic Spanish, language variation and inclusive language, and translation between Spanish and Mongolian.",
        "C1 гэдэг нь та испани хэлээр суралцаж, ажиллаж, маргаж чадна гэсэн үг. Цаашид сайжрахын тулд: өдөр бүр нэг үзэл бодлын булан (El País, La Nación, El Tiempo) унш, өөр өөр орны радио, подкаст сонс, киног эх хэлээр нь үз, долоо хоног бүр ямар нэг зүйл — шүүмж, захидал, богино эссэ бич.\n\nC2-т латинаас өнөөг хүртэлх хэлний түүх, нарийвчилсан дүрэм, Алтан зууны болон орчин үеийн уран зохиолыг эхээр нь, уран илтгэл, сэтгүүл зүй ба редакторлол, хууль, эдийн засгийн испани хэл, хэлний хувилбар ба оролцоог хангасан хэл, испани-монгол орчуулгыг судална.",
      ),
      N("¡Enhorabuena! C1 is the level of most university programmes taught in Spanish.", "¡Enhorabuena! C1 бол испани хэлээр заадаг ихэнх их сургуулийн хөтөлбөрийн шаардлагатай түвшин."),
    ],
    [
      ["la columna de opinión", "ла колумна дэ опинион", "opinion column", "үзэл бодлын булан"],
      ["el dominio", "эль доминио", "mastery, command", "эзэмшил"],
      ["perfeccionar", "пэрфэксионар", "to perfect", "төгөлдөржүүлэх"],
      ["la constancia", "ла констансиа", "perseverance", "тууштай байдал"],
      ["la meta", "ла мэта", "goal", "зорилго"],
      ["el Siglo de Oro", "эль сигло дэ оро", "the Golden Age", "Алтан зуун"],
    ],
    [
      ["Mi meta es alcanzar el nivel C2.", "ми мэта эс альсансар эль нивэль сэ дос", "Миний зорилго бол C2 түвшинд хүрэх."],
      ["Leo una columna de opinión cada día.", "лэо уна колумна дэ опинион када диа", "Өдөр бүр нэг үзэл бодлын булан уншдаг."],
      ["Con constancia todo es posible.", "кон констансиа тодо эс посиблэ", "Тууштай байвал бүх зүйл боломжтой."],
    ],
    [
      ["A good daily habit at C1 is…", "C1 түвшний өдөр тутмын сайн дадал…", ["reading an opinion column", "learning the alphabet", "only watching dubbed films", "avoiding writing"], 0],
      ["C2 includes…", "C2-т… багтана", ["the history of the language and literature in the original", "numbers 1–10", "greetings", "the alphabet"], 0],
      ["La constancia means…", "La constancia гэдэг нь…", ["perseverance", "a certificate", "a constant number", "a constitution"], 0],
      ["El Siglo de Oro is…", "El Siglo de Oro бол…", ["the Golden Age of Spanish literature", "a gold mine", "the 21st century", "a prize"], 0],
    ],
  ),
];

export const spanishC1Part6: Module[] = [
  mod(9, "expresion-idiomatica", bi("Idioms and natural Spanish", "Хэлц ба байгалийн испани хэл"), bi("Idioms, proverbs, collocations, false friends and slang across countries.", "Хэлц, зүйр үг, тогтвортой хоршоо, хуурамч дүйцэл, орон бүрийн ярианы үг."), m9),
  mod(10, "repaso-y-evaluacion", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("The DELE C1, mediation, the argumentative essay, the final test and next steps to C2.", "DELE C1, зуучлал, үндэслэлтэй эссэ, эцсийн шалгалт, C2 руу хийх алхам."), m10),
];
