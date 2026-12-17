import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Advanced C1, modules 7–8, for Mongolian speakers. To be checked by a Spanish teacher.
 * Quotations are only from public-domain authors; later authors are summarised, not quoted.
 */

/* ───────────── Module 7: Science, health and technology ───────────── */

const m7 = [
  L(
    "sc1-salud-y-sanidad",
    ["Health and the health system", "Эрүүл мэнд ба эрүүл мэндийн тогтолцоо"],
    ["Médico de cabecera, receta, baja and describing symptoms precisely.", "Médico de cabecera, receta, baja ба шинж тэмдгийг нарийн тайлбарлах."],
    22,
    [
      T(
        "Using the health system",
        "Эрүүл мэндийн тогтолцоог ашиглах",
        "Spain has a public, largely free Sistema Nacional de Salud. You register at a centro de salud and have a médico de cabecera (family doctor), who sends you to an especialista if needed. A doctor gives you a receta (prescription) and, if you cannot work, la baja (sick leave): estar de baja. Urgencias is the emergency department; the European emergency number is 112.\n\nDescribing symptoms at C1: Tengo un dolor punzante (sharp) / sordo (dull) / que se irradia al brazo. Me mareo al levantarme. Llevo una semana con fiebre intermitente. Soy alérgico a la penicilina.",
        "Испанид нийтийн, ихэвчлэн үнэ төлбөргүй Sistema Nacional de Salud (Үндэсний эрүүл мэндийн тогтолцоо) бий. Centro de salud (эрүүл мэндийн төв)-д бүртгүүлж, médico de cabecera (өрхийн эмч)-тэй болох бөгөөд шаардлагатай бол тэр таныг especialista (нарийн мэргэжлийн эмч) рүү илгээнэ. Эмч receta (жор), ажиллах боломжгүй бол la baja (өвчний чөлөө) өгнө: estar de baja. Urgencias нь яаралтай тусламжийн тасаг; Европын яаралтай дугаар 112.\n\nC1 түвшинд шинж тэмдэг тайлбарлах: Tengo un dolor punzante (хатгаж өвдөх) / sordo (мэдээ муутай өвдөх) / que se irradia al brazo (гар руу дамждаг). Me mareo al levantarme (Босоход толгой эргэдэг). Llevo una semana con fiebre intermitente (Долоо хоног тасалдсан халуурч байна). Soy alérgico a la penicilina.",
      ),
    ],
    [
      ["el médico de cabecera", "эль мэдико дэ кабэсэра", "family doctor", "өрхийн эмч"],
      ["la receta", "ла рэсэта", "prescription", "жор"],
      ["estar de baja", "эстар дэ баха", "to be on sick leave", "өвчний чөлөөтэй байх"],
      ["urgencias", "урхэнсиас", "emergency department", "яаралтай тусламж"],
      ["punzante", "пунсантэ", "sharp, stabbing", "хатгах"],
      ["marearse", "марэарсэ", "to feel dizzy", "толгой эргэх"],
    ],
    [
      ["El médico de cabecera me derivó al cardiólogo.", "эль мэдико дэ кабэсэра мэ дэриво аль кардиолого", "Өрхийн эмч намайг зүрх судасны эмч рүү илгээсэн."],
      ["Estuve de baja dos semanas por una gripe fuerte.", "эстувэ дэ баха дос сэманас пор уна грипэ фуэртэ", "Хүнд томуугийн улмаас хоёр долоо хоног өвчний чөлөөтэй байсан."],
      ["Siento un dolor punzante en el costado.", "сиэнто ун долор пунсантэ эн эль костадо", "Хажуу тал хатгаж өвдөж байна."],
    ],
    [
      ["El médico de cabecera is…", "El médico de cabecera бол…", ["a family doctor", "a surgeon", "a pharmacist", "a head nurse"], 0],
      ["Estar de baja means…", "Estar de baja гэдэг нь…", ["to be on sick leave", "to be short", "to be downstairs", "to be unemployed"], 0],
      ["The European emergency number is…", "Европын яаралтай тусламжийн дугаар…", ["112", "911", "119", "103"], 0],
      ["Un dolor sordo is…", "Un dolor sordo бол…", ["a dull pain", "a sharp pain", "a deaf person", "no pain"], 0],
    ],
  ),
  L(
    "sc1-tecnologia-e-ia",
    ["Technology, data and AI", "Технологи, өгөгдөл ба хиймэл оюун"],
    ["Algorithms, privacy and the debate about artificial intelligence.", "Алгоритм, нууцлал, хиймэл оюуны маргаан."],
    22,
    [
      T(
        "Vocabulary for the debate",
        "Маргааны үгсийн сан",
        "• la inteligencia artificial (IA), el algoritmo, el aprendizaje automático (machine learning), los datos personales, la privacidad, la ciberseguridad, la brecha digital (digital divide).\n• In the European Union, personal data are protected by the RGPD (Reglamento General de Protección de Datos), applied since 2018.\n\nArguments often heard: La IA puede aumentar la productividad y ayudar en la medicina; ahora bien, plantea riesgos de sesgo (bias), desinformación y pérdida de empleos. Arguing at C1 means weighing both: Si bien…, no es menos cierto que…\n\nSpanish prefers its own words where they exist: ordenador/computadora, correo electrónico, contraseña (password), descargar (download), nube (cloud), but also accepts many anglicisms: el software, el hardware, un clic.",
        "• la inteligencia artificial (IA, хиймэл оюун), el algoritmo, el aprendizaje automático (машин сургалт), los datos personales (хувийн мэдээлэл), la privacidad (нууцлал), la ciberseguridad (кибер аюулгүй байдал), la brecha digital (дижитал ялгаа).\n• Европын холбоонд хувийн мэдээллийг 2018 оноос хэрэгжиж буй RGPD (Хувийн мэдээлэл хамгаалах ерөнхий журам) хамгаалдаг.\n\nТүгээмэл үндэслэл: La IA puede aumentar la productividad y ayudar en la medicina; ahora bien, plantea riesgos de sesgo (өрөөсгөл), desinformación y pérdida de empleos. C1 түвшинд маргах гэдэг нь хоёр талыг жиших: Si bien…, no es menos cierto que…\n\nИспани хэл байгаа бол өөрийн үгийг илүүд үздэг: ordenador/computadora, correo electrónico, contraseña (нууц үг), descargar (татаж авах), nube (үүл), гэхдээ олон англи үгийг ч хүлээн авдаг: el software, el hardware, un clic.",
      ),
    ],
    [
      ["el algoritmo", "эль алгоритмо", "algorithm", "алгоритм"],
      ["el sesgo", "эль сэсго", "bias", "өрөөсгөл"],
      ["la privacidad", "ла привасидад", "privacy", "нууцлал"],
      ["la brecha digital", "ла брэча дихиталь", "digital divide", "дижитал ялгаа"],
      ["la contraseña", "ла контрасэнья", "password", "нууц үг"],
      ["descargar", "дэскаргар", "to download", "татаж авах"],
    ],
    [
      ["Los algoritmos pueden reproducir los sesgos de los datos.", "лос алгоритмос пуэдэн рэпродусир лос сэсгос дэ лос датос", "Алгоритм өгөгдлийн өрөөсгөлийг давтаж болно."],
      ["La brecha digital afecta sobre todo a las zonas rurales.", "ла брэча дихиталь афэкта собрэ тодо а лас сонас руралэс", "Дижитал ялгаа ялангуяа хөдөө орон нутагт нөлөөлдөг."],
      ["Nunca compartas tu contraseña.", "нунка компартас ту контрасэнья", "Нууц үгээ хэзээ ч бүү хуваалц."],
    ],
    [
      ["El sesgo means…", "El sesgo гэдэг нь…", ["bias", "safety", "speed", "data"], 0],
      ["La brecha digital is…", "La brecha digital бол…", ["unequal access to technology", "a computer virus", "a broken screen", "a fast network"], 0],
      ["The EU data-protection regulation is called in Spanish…", "ЕХ-ны мэдээлэл хамгаалах журмыг испаниар…", ["RGPD", "IVA", "ONU", "DNI"], 0],
      ["La nube in technology is…", "Технологид la nube бол…", ["the cloud", "a cable", "a password", "a printer"], 0],
    ],
  ),
  L(
    "sc1-medio-ambiente",
    ["Climate and environment", "Уур амьсгал ба байгаль орчин"],
    ["Glaciers, drought, deforestation — and the Mongolian dzud.", "Мөсөн гол, ган, ойн хомсдол ба монгол зуд."],
    23,
    [
      T(
        "Environmental Spanish",
        "Байгаль орчны испани хэл",
        "• el cambio climático, el calentamiento global, las emisiones de gases de efecto invernadero, la huella de carbono, las energías renovables (solar, eólica), la transición energética.\n• la sequía (drought), la desertificación, la deforestación, la pérdida de biodiversidad, el deshielo (melting) de los glaciares.\n\nIn the Spanish-speaking world: Andean glaciers in Peru and Bolivia, a key water source for cities such as La Paz, are shrinking; the Amazon (shared by Peru, Colombia, Ecuador, Bolivia, Venezuela and others) suffers deforestation; Spain faces long droughts.\n\nMongolia: desertificación affects a large share of the land, and the dzud — an extreme winter after a dry summer — can kill millions of animals. In Spanish you can say: un invierno extremo (dzud) que provoca la muerte masiva del ganado.",
        "• el cambio climático (уур амьсгалын өөрчлөлт), el calentamiento global (дэлхийн дулаарал), las emisiones de gases de efecto invernadero (хүлэмжийн хийн ялгарал), la huella de carbono (нүүрстөрөгчийн ул мөр), las energías renovables (сэргээгдэх эрчим хүч: нар, салхи), la transición energética.\n• la sequía (ган), la desertificación (цөлжилт), la deforestación (ойн хомсдол), la pérdida de biodiversidad, el deshielo de los glaciares (мөсөн голын хайлалт).\n\nИспани хэлтэн ертөнцөд: Ла-Пас зэрэг хотуудын усны гол эх үүсвэр болсон Перу, Боливийн Андын мөсөн гол багасаж байна; Амазон (Перу, Колумб, Эквадор, Боливи, Венесуэл болон бусад орон хуваалцдаг) ойн хомсдолд нэрвэгдэж байна; Испани удаан үргэлжлэх ганд өртдөг.\n\nМонгол: цөлжилт газар нутгийн томоохон хэсэгт нөлөөлж, зуд — гантай зуны дараах хатуу өвөл — сая сая малыг хорогдуулж болно. Испаниар: un invierno extremo (dzud) que provoca la muerte masiva del ganado.",
      ),
    ],
    [
      ["la sequía", "ла сэкиа", "drought", "ган"],
      ["la desertificación", "ла дэсэртификасион", "desertification", "цөлжилт"],
      ["el deshielo", "эль дэсьело", "thaw, melting", "хайлалт"],
      ["la huella de carbono", "ла уэлья дэ карбоно", "carbon footprint", "нүүрстөрөгчийн ул мөр"],
      ["la energía eólica", "ла энэрхиа эолика", "wind power", "салхины эрчим хүч"],
      ["el ganado", "эль ганадо", "livestock", "мал"],
    ],
    [
      ["El deshielo de los glaciares amenaza el agua de La Paz.", "эль дэсьело дэ лос глясиарэс амэнаса эль агуа дэ ла пас", "Мөсөн голын хайлалт Ла-Пасын усыг заналхийлж байна."],
      ["En Mongolia, el dzud puede matar a millones de animales.", "эн монголиа, эль дзуд пуэдэ матар а мильонэс дэ анималэс", "Монголд зуд сая сая малыг хорогдуулж болно."],
      ["La energía solar es clave para la transición energética.", "ла энэрхиа солар эс клявэ пара ла трансисион энэрхэтика", "Нарны эрчим хүч эрчим хүчний шилжилтэд гол үүрэгтэй."],
    ],
    [
      ["La sequía is…", "La sequía бол…", ["drought", "flood", "snow", "wind"], 0],
      ["The dzud is…", "Зуд бол…", ["an extreme winter that kills livestock", "a summer festival", "a desert wind", "a river"], 0],
      ["La energía eólica comes from…", "La energía eólica… -аас гардаг", ["the wind", "the sun", "water", "coal"], 0],
      ["Andean glaciers are important for cities because they supply…", "Андын мөсөн гол хотуудад чухал нь… өгдөг", ["water", "oil", "electricity directly", "tourists only"], 0],
    ],
  ),
  L(
    "sc1-pasiva-e-impersonal",
    ["The passive and impersonal se", "Идэвхгүй хэв ба хувь хүнгүй se"],
    ["Ser + participle, se pasiva, se impersonal and dicen que.", "Ser + participio, se pasiva, se impersonal ба dicen que."],
    23,
    [
      T(
        "Four ways to hide the doer",
        "Үйлдэгчийг нуух дөрвөн арга",
        "1. ser + participle (pasiva perifrástica): formal, often in news and history: El puente fue construido en 1890. The participle agrees: Las leyes fueron aprobadas.\n2. se pasiva (pasiva refleja): the most common in everyday Spanish. The verb agrees with the thing: Se vende piso. / Se venden pisos.\n3. se impersonal: no subject at all, verb always singular; used with people introduced by a: Se busca a los responsables. / Se vive bien aquí.\n4. Third person plural or uno: Dicen que va a nevar. / Uno nunca sabe.\n\nA common mistake is the singular in the passive: “Se vende pisos” → correct is “Se venden pisos”. With people (“Se buscan camareros” vs “Se busca camareros”), usage varies; style guides prefer the plural when the noun has no article and no a.\n\nestar + participle shows the result, not the action: La puerta está cerrada (state) vs La puerta fue cerrada por el guardia (action).",
        "1. ser + participio (pasiva perifrástica): албан, мэдээ, түүхэнд түгээмэл: El puente fue construido en 1890. Participio тохирно: Las leyes fueron aprobadas.\n2. se pasiva (pasiva refleja): өдөр тутмын испани хэлэнд хамгийн түгээмэл. Үйл үг зүйлтэйгээ тохирно: Se vende piso. / Se venden pisos.\n3. se impersonal: эзэнгүй, үйл үг үргэлж ганц тоонд; a-гаар орж ирсэн хүнтэй хэрэглэнэ: Se busca a los responsables. / Se vive bien aquí.\n4. Гуравдугаар бие олон тоо эсвэл uno: Dicen que va a nevar. / Uno nunca sabe.\n\nТүгээмэл алдаа нь идэвхгүй хэвд ганц тоо хэрэглэх: «Se vende pisos» → зөв нь «Se venden pisos». Хүний хувьд («Se buscan camareros» эсвэл «Se busca camareros») хэрэглээ олон янз; нэр үг тодорхойлох гишүүнгүй, a-гүй бол хэв маягийн гарын авлага олон тоог илүүд үздэг.\n\nestar + participio нь үйлдлийг биш, үр дүнг харуулна: La puerta está cerrada (байдал), La puerta fue cerrada por el guardia (үйлдэл).",
      ),
    ],
    [
      ["la voz pasiva", "ла вос пасива", "passive voice", "идэвхгүй хэв"],
      ["impersonal", "импэрсональ", "impersonal", "хувь хүнгүй"],
      ["aprobar una ley", "апробар уна лэй", "to pass a law", "хууль батлах"],
      ["el responsable", "эль рэспонсаблэ", "person responsible", "хариуцагч"],
      ["el participio", "эль партисипио", "participle", "үйлт нэр"],
      ["concordar", "конкордар", "to agree (grammar)", "тохирох"],
    ],
    [
      ["Se venden casas en el centro.", "сэ вэндэн касас эн эль сэнтро", "Төвд байшин зарна."],
      ["La catedral fue construida en el siglo XIII.", "ла катэдраль фуэ конструида эн эль сигло трэсэ", "Сүмийг XIII зуунд барьсан."],
      ["Se necesita más tiempo para decidir.", "сэ нэсэсита мас тиэмпо пара дэсидир", "Шийдэхэд илүү цаг хэрэгтэй."],
    ],
    [
      ["Se ___ pisos.", "Se ___ pisos.", ["venden", "vende", "vendido", "vender"], 0],
      ["Las leyes fueron ___.", "Las leyes fueron ___.", ["aprobadas", "aprobado", "aprobados", "aprobando"], 0],
      ["La puerta está cerrada describes…", "La puerta está cerrada нь… -г илэрхийлнэ", ["a state (result)", "an action in progress", "a future plan", "a passive action with an agent"], 0],
      ["Se busca a los responsables is an example of…", "Se busca a los responsables бол… -ын жишээ", ["se impersonal", "ser passive", "a reflexive verb", "a command"], 0],
    ],
  ),
  L(
    "sc1-divulgacion-cientifica",
    ["Popular science: Ramón y Cajal", "Шинжлэх ухааны сурталчилгаа: Рамон и Кахаль"],
    ["Explaining science clearly, with a Spanish Nobel laureate.", "Шинжлэх ухааныг тодорхой тайлбарлах — Испанийн Нобелийн шагналтан."],
    24,
    [
      T(
        "Santiago Ramón y Cajal",
        "Сантьяго Рамон и Кахаль",
        "Santiago Ramón y Cajal (1852–1934) showed that the nervous system is made of separate cells, the neurons — the basis of modern neuroscience. He shared the Nobel Prize in Physiology or Medicine in 1906 with Camillo Golgi, who disagreed with him. Cajal was also a gifted artist: his drawings of neurons are still exhibited today. He wrote advice for young researchers, Reglas y consejos sobre investigación científica (1897).\n\nDivulgación científica means explaining science to the public. Techniques: an analogy (Las neuronas son como árboles: tienen ramas, las dendritas, y un tronco, el axón); a question to open (¿Por qué olvidamos?); a concrete example before the abstract rule; short sentences; defining terms on first use (es decir…, lo que se conoce como…).",
        "Сантьяго Рамон и Кахаль (1852–1934) мэдрэлийн систем нь тусдаа эсүүд — нейронуудаас тогтдог болохыг харуулсан нь орчин үеийн мэдрэл судлалын үндэс болсон. Тэрээр 1906 онд өөртэй нь санал зөрөлддөг Камилло Гольджитай Физиологи, анагаах ухааны Нобелийн шагналыг хуваалцсан. Кахаль бас авъяаслаг зураач байсан: түүний нейроны зургуудыг одоо ч үзэсгэлэнд тавьдаг. Тэрээр залуу судлаачдад зориулсан зөвлөгөө Reglas y consejos sobre investigación científica (1897) бичсэн.\n\nDivulgación científica гэдэг нь шинжлэх ухааныг олон нийтэд тайлбарлах. Арга: зүйрлэл (Las neuronas son como árboles: tienen ramas, las dendritas, y un tronco, el axón — Нейрон модтой адил: мөчир нь дендрит, их бие нь аксон); асуултаар эхлэх (¿Por qué olvidamos? — Бид яагаад мартдаг вэ?); хийсвэр дүрмээс өмнө тодорхой жишээ; богино өгүүлбэр; нэр томьёог анх хэрэглэхдээ тайлбарлах (es decir…, lo que se conoce como…).",
      ),
    ],
    [
      ["la neurona", "ла нэурона", "neuron", "нейрон"],
      ["la divulgación", "ла дивульгасион", "popularisation", "сурталчилгаа, түгээлт"],
      ["la analogía", "ла аналохиа", "analogy", "зүйрлэл"],
      ["el investigador", "эль инвэстигадор", "researcher", "судлаач"],
      ["el sistema nervioso", "эль систэма нэрвиосо", "nervous system", "мэдрэлийн систем"],
      ["galardonado", "галярдонадо", "awarded (a prize)", "шагнагдсан"],
    ],
    [
      ["Cajal fue galardonado con el Premio Nobel en 1906.", "кахаль фуэ галярдонадо кон эль прэмио нобэль эн миль новэсиэнтос сэйс", "Кахаль 1906 онд Нобелийн шагнал хүртсэн."],
      ["Las neuronas se comunican a través de la sinapsis.", "лас нэуронас сэ комуникан а травэс дэ ла синапсис", "Нейронууд синапсаар харилцдаг."],
      ["Una buena analogía hace comprensible lo complejo.", "уна буэна аналохиа асэ компрэнсиблэ ло комплэхо", "Сайн зүйрлэл нарийн төвөгтэй зүйлийг ойлгомжтой болгодог."],
    ],
    [
      ["Ramón y Cajal is famous for showing that the nervous system is made of…", "Рамон и Кахаль мэдрэлийн систем… -аас тогтдгийг харуулснаараа алдартай", ["separate cells (neurons)", "one continuous network", "bones", "water"], 0],
      ["He shared the 1906 Nobel Prize with…", "Тэр 1906 оны Нобелийн шагналыг… -тай хуваалцсан", ["Camillo Golgi", "Marie Curie", "Albert Einstein", "Severo Ochoa"], 0],
      ["La divulgación científica is…", "La divulgación científica бол…", ["explaining science to the public", "a laboratory test", "a scientific prize", "a secret study"], 0],
      ["“Es decir…” helps you…", "«Es decir…» нь… -д тусална", ["define or reformulate a term", "end a talk", "ask a question", "disagree"], 0],
    ],
  ),
];

/* ───────────── Module 8: Literature and culture ───────────── */

const m8 = [
  L(
    "sc1-el-quijote",
    ["Don Quixote", "Дон Кихот"],
    ["“En un lugar de la Mancha…” — reading the first lines.", "«En un lugar de la Mancha…» — эхний мөрүүдийг унших."],
    24,
    [
      T(
        "The novel",
        "Роман",
        "Miguel de Cervantes (1547–1616) published the first part of El ingenioso hidalgo don Quijote de la Mancha in 1605 and the second in 1615. A country gentleman reads so many books of chivalry that he loses his mind, calls himself a knight, and rides out with his squire Sancho Panza. It is often called the first modern novel, and Spanish is sometimes called “la lengua de Cervantes”. 23 April, the date linked with Cervantes's death, is the Día del Libro.\n\nThe opening:\n«En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.»\n\nNote: de cuyo nombre (cuyo again!), no ha mucho tiempo = hace no mucho tiempo (old use of haber), hidalgo = minor nobleman, rocín = a poor horse, galgo = greyhound.",
        "Мигель де Сервантес (1547–1616) El ingenioso hidalgo don Quijote de la Mancha-гийн эхний хэсгийг 1605 онд, хоёрдугаар хэсгийг 1615 онд хэвлүүлсэн. Хөдөөний язгууртан баатарлаг тууж хэт их уншсаар ухаан алдаж, өөрийгөө баатар хэмээн, бараа бологч Санчо Пансатайгаа аян замд гардаг. Үүнийг анхны орчин үеийн роман гэдэг бөгөөд испани хэлийг заримдаа «la lengua de Cervantes» (Сервантесийн хэл) гэдэг. Сервантесийн нас барсантай холбогдох 4-р сарын 23 бол Día del Libro (Номын өдөр).\n\nЭхлэл:\n«En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.»\n(Нэрийг нь дурсахыг хүсэхгүй Ла-Манчагийн нэгэн газар, тун удаагүй өмнө жадаа тавиур дээр тавьсан, хуучин бамбайтай, туранхай морьтой, хурдан тайгатай язгууртан амьдарч байжээ.)\n\nАнхаар: de cuyo nombre (дахин cuyo!), no ha mucho tiempo = hace no mucho tiempo (haber-ийн хуучин хэрэглээ), hidalgo = бага язгууртан, rocín = муу морь, galgo = тайга нохой.",
      ),
    ],
    [
      ["el hidalgo", "эль идальго", "minor nobleman", "бага язгууртан"],
      ["el escudero", "эль эскудэро", "squire", "бараа бологч"],
      ["la caballería", "ла кабальэриа", "chivalry", "баатарлаг ёс"],
      ["el rocín", "эль росин", "nag, poor horse", "муу морь"],
      ["acordarse de", "акордарсэ дэ", "to remember", "санах"],
      ["el molino de viento", "эль молино дэ виэнто", "windmill", "салхин тээрэм"],
    ],
    [
      ["Don Quijote confunde los molinos de viento con gigantes.", "дон кихотэ конфундэ лос молинос дэ виэнто кон хигантэс", "Дон Кихот салхин тээрмийг аварга гэж андуурдаг."],
      ["Sancho Panza representa el sentido común.", "санчо панса рэпрэсэнта эль сэнтидо комун", "Санчо Панса эрүүл саруул ухааныг төлөөлдөг."],
      ["El Día del Libro se celebra el 23 de abril.", "эль диа дэль либро сэ сэлэбра эль вэйнтитрэс дэ абриль", "Номын өдрийг 4-р сарын 23-нд тэмдэглэдэг."],
    ],
    [
      ["The first part of Don Quixote appeared in…", "«Дон Кихот»-ын эхний хэсэг… онд гарсан", ["1605", "1492", "1715", "1898"], 0],
      ["Don Quixote attacks windmills because he thinks they are…", "Дон Кихот салхин тээрэм рүү… гэж бодоод дайрдаг", ["giants", "castles", "enemies' horses", "churches"], 0],
      ["“De cuyo nombre no quiero acordarme” means…", "«De cuyo nombre no quiero acordarme» гэдэг нь…", ["whose name I do not wish to remember", "whose name I forgot", "I want to remember the name", "the name is unknown"], 0],
      ["Sancho Panza is Don Quixote's…", "Санчо Панса бол Дон Кихотын…", ["squire", "horse", "lady", "enemy"], 0],
    ],
  ),
  L(
    "sc1-lorca-y-machado",
    ["Machado and Lorca", "Мачадо ба Лорка"],
    ["“Caminante, no hay camino” and “Verde que te quiero verde”.", "«Caminante, no hay camino» ба «Verde que te quiero verde»."],
    24,
    [
      T(
        "Antonio Machado",
        "Антонио Мачадо",
        "Antonio Machado (1875–1939) wrote simple, deep poems about Castile, time and memory. He died in exile in Collioure, France, weeks after leaving Spain at the end of the Civil War. His best-known lines, from Proverbios y cantares:\n\n«Caminante, son tus huellas\nel camino y nada más;\ncaminante, no hay camino,\nse hace camino al andar.»\n\n(Traveller, your footprints are the road and nothing more; traveller, there is no road, the road is made by walking.)",
        "Антонио Мачадо (1875–1939) Кастиль, цаг хугацаа, дурсамжийн тухай энгийн мөртлөө гүн утгатай шүлэг бичсэн. Иргэний дайны төгсгөлд Испаниас гарснаас хэдэн долоо хоногийн дараа Францын Коллиурт цөллөгт нас барсан. Proverbios y cantares-аас хамгийн алдартай мөрүүд нь:\n\n«Caminante, son tus huellas\nel camino y nada más;\ncaminante, no hay camino,\nse hace camino al andar.»\n\n(Аянчин аа, чиний мөр л зам, өөр юу ч биш; аянчин аа, зам гэж байхгүй, алхаж байж зам бий болдог.)",
      ),
      T(
        "Federico García Lorca",
        "Федерико Гарсиа Лорка",
        "Federico García Lorca (1898–1936), from Granada, belonged to the Generación del 27. His Romancero gitano (1928) mixes folk ballad and bold metaphor; his plays Bodas de sangre and La casa de Bernarda Alba show passion crushed by social rules. He was murdered by Nationalist forces at the start of the Civil War; his remains have never been found.\n\n«Verde que te quiero verde.\nVerde viento. Verdes ramas.\nEl barco sobre la mar\ny el caballo en la montaña.»\n(“Romance sonámbulo”)",
        "Гранадын Федерико Гарсиа Лорка (1898–1936) Generación del 27 (27 оны үеийнхэн)-д багтдаг. Түүний Romancero gitano (1928) ардын баллад, зоримог зүйрлэлийг хослуулсан; Bodas de sangre (Цуст хурим), La casa de Bernarda Alba (Бернарда Альбагийн байшин) жүжгүүд нь нийгмийн дүрэмд дарагдсан хүсэл тэмүүллийг харуулдаг. Иргэний дайны эхэнд үндсэрхэг хүчнийхэн түүнийг хөнөөсөн бөгөөд шарилыг нь одоо ч олоогүй байна.\n\n«Verde que te quiero verde.\nVerde viento. Verdes ramas.\nEl barco sobre la mar\ny el caballo en la montaña.»\n(Ногоон, ногоон гэж чамд хайртай. Ногоон салхи. Ногоон мөчир. Далай дээр завь, уулан дээр морь. — «Нойрмог баллад»)",
      ),
    ],
    [
      ["el caminante", "эль каминантэ", "traveller, walker", "аянчин"],
      ["la huella", "ла уэлья", "footprint", "мөр"],
      ["el romance", "эль романсэ", "ballad (poem)", "баллад (шүлэг)"],
      ["la metáfora", "ла мэтафора", "metaphor", "зүйрлэл"],
      ["el exilio", "эль эксилио", "exile", "цөллөг"],
      ["la rama", "ла рама", "branch", "мөчир"],
    ],
    [
      ["Se hace camino al andar.", "сэ асэ камино аль андар", "Алхаж байж зам бий болдог."],
      ["Lorca usa el color verde como símbolo de deseo y muerte.", "лорка уса эль колор вэрдэ комо симболо дэ дэсэо и муэртэ", "Лорка ногоон өнгийг хүсэл, үхлийн бэлгэдэл болгон хэрэглэдэг."],
      ["Machado murió en el exilio en 1939.", "мачадо мурио эн эль эксилио эн миль новэсиэнтос трэйнта и нуэвэ", "Мачадо 1939 онд цөллөгт нас барсан."],
    ],
    [
      ["“Se hace camino al andar” means…", "«Se hace camino al andar» гэдэг нь…", ["the road is made by walking", "there is a road for everyone", "walking is tiring", "follow the road"], 0],
      ["Lorca belonged to…", "Лорка… -д багтдаг", ["the Generation of '27", "the Golden Age", "the Boom", "Romanticism"], 0],
      ["Where did Machado die?", "Мачадо хаана нас барсан бэ?", ["in exile in France", "in Madrid", "in Mexico", "in Granada"], 0],
      ["La casa de Bernarda Alba is…", "La casa de Bernarda Alba бол…", ["a play by Lorca", "a novel by Cervantes", "a poem by Machado", "a film"], 0],
    ],
  ),
  L(
    "sc1-boom-y-realismo-magico",
    ["The Boom and magical realism", "«Бум» ба ид шидийн реализм"],
    ["García Márquez, Rulfo, Cortázar, Vargas Llosa — summarised, not quoted.", "Гарсиа Маркес, Рульфо, Кортасар, Варгас Льоса — иш татахгүйгээр товчлов."],
    23,
    [
      T(
        "A literary explosion",
        "Уран зохиолын тэсрэлт",
        "In the 1960s Latin American novels reached readers all over the world — the Boom latinoamericano. Key works:\n• Juan Rulfo, Pedro Páramo (1955) — a man goes to his father's village and finds it full of the voices of the dead; a short novel that influenced everyone after it.\n• Julio Cortázar, Rayuela (1963) — a novel that can be read in different orders.\n• Mario Vargas Llosa, La ciudad y los perros (1963); Nobel Prize 2010.\n• Gabriel García Márquez, Cien años de soledad (1967) — seven generations of the Buendía family in the invented town of Macondo; Nobel Prize 1982.\n\nRealismo mágico presents extraordinary events — a woman rising to heaven, rain for four years — in a calm, matter-of-fact voice, as if they were ordinary. Critics debate the label, and many writers rejected it, but it remains the best-known term.",
        "1960-аад онд Латин Америкийн роман дэлхий даяар уншигчдад хүрсэн — Boom latinoamericano. Гол бүтээлүүд:\n• Хуан Рульфо, Pedro Páramo (1955) — эр хүн эцгийнхээ тосгонд очиж, түүнийг үхэгсдийн дуу хоолойгоор дүүрсэн байхыг олж мэддэг; хойч үеийнхэнд нөлөөлсөн богино роман.\n• Хулио Кортасар, Rayuela (1963) — өөр өөр дарааллаар уншиж болох роман.\n• Марио Варгас Льоса, La ciudad y los perros (1963); 2010 оны Нобелийн шагнал.\n• Габриэль Гарсиа Маркес, Cien años de soledad (Зуун жилийн ганцаардал, 1967) — зохиомол Макондо хотын Буэндиа овгийн долоон үе; 1982 оны Нобелийн шагнал.\n\nRealismo mágico (ид шидийн реализм) ер бусын үйл явдлыг — тэнгэрт хөөрөх эмэгтэй, дөрвөн жил орох бороо — энгийн зүйл мэт тайван өгүүлдэг. Шүүмжлэгчид энэ нэрийг маргадаг, олон зохиолч үүнээс татгалзсан ч хамгийн алдартай нэр томьёо хэвээр.",
      ),
    ],
    [
      ["el realismo mágico", "эль рэалисмо махико", "magical realism", "ид шидийн реализм"],
      ["la novela", "ла новэла", "novel", "роман"],
      ["la generación", "ла хэнэрасион", "generation", "үе"],
      ["inventado", "инвэнтадо", "invented", "зохиомол"],
      ["el narrador", "эль наррадор", "narrator", "өгүүлэгч"],
      ["la soledad", "ла солэдад", "solitude, loneliness", "ганцаардал"],
    ],
    [
      ["Macondo es un pueblo inventado por García Márquez.", "макондо эс ун пуэбло инвэнтадо пор гарсиа маркэс", "Макондо бол Гарсиа Маркесийн зохиосон тосгон."],
      ["En el realismo mágico, lo extraordinario parece normal.", "эн эль рэалисмо махико, ло экстраординарио парэсэ нормаль", "Ид шидийн реализмд ер бусын зүйл энгийн мэт санагддаг."],
      ["Rayuela se puede leer en distintos órdenes.", "раюэла сэ пуэдэ лээр эн дистинтос ордэнэс", "«Райуэла»-г өөр өөр дарааллаар уншиж болно."],
    ],
    [
      ["Cien años de soledad was published in…", "«Зуун жилийн ганцаардал»… онд хэвлэгдсэн", ["1967", "1905", "1955", "1982"], 0],
      ["Pedro Páramo was written by…", "Pedro Páramo-г… бичсэн", ["Juan Rulfo", "Julio Cortázar", "Pablo Neruda", "Octavio Paz"], 0],
      ["In magical realism, extraordinary events are told…", "Ид шидийн реализмд ер бусын үйл явдлыг…", ["calmly, as if ordinary", "as a joke", "only in poems", "with scientific explanations"], 0],
      ["García Márquez won the Nobel Prize in…", "Гарсиа Маркес Нобелийн шагналыг… онд хүртсэн", ["1982", "2010", "1967", "1990"], 0],
    ],
  ),
  L(
    "sc1-cine-y-musica",
    ["Cinema and music", "Кино ба хөгжим"],
    ["Almodóvar, del Toro, Cuarón — and flamenco and tango as world heritage.", "Альмодовар, дель Торо, Куарон — дэлхийн өв болсон фламенко, танго."],
    22,
    [
      T(
        "Film",
        "Кино",
        "• Pedro Almodóvar (Spain) — colourful melodramas about women, desire and family; Todo sobre mi madre won the Oscar for best foreign-language film (2000).\n• Guillermo del Toro (Mexico) — dark fairy tales: El laberinto del fauno (2006), set after the Spanish Civil War; The Shape of Water won the Oscar for best picture (2018).\n• Alfonso Cuarón (Mexico) — Roma (2018), a black-and-white film about a domestic worker in 1970s Mexico City.\n\nTalking about film: la trama (plot), el guion (script), el reparto (cast), la banda sonora (soundtrack), rodar (to shoot), estrenarse (to premiere), versión original subtitulada (VOS).",
        "• Педро Альмодовар (Испани) — эмэгтэйчүүд, хүсэл тэмүүлэл, гэр бүлийн тухай өнгөлөг мелодрам; Todo sobre mi madre (Миний ээжийн тухай бүхэн) гадаад хэлний шилдэг киноны Оскар (2000) авсан.\n• Гильермо дель Торо (Мексик) — бараан үлгэр: Испанийн Иргэний дайны дараах үед өрнөдөг El laberinto del fauno (Пан-ын төөрдөг байшин, 2006); The Shape of Water шилдэг киноны Оскар (2018) авсан.\n• Альфонсо Куарон (Мексик) — Roma (2018), 1970-аад оны Мехикогийн гэрийн үйлчлэгчийн тухай хар цагаан кино.\n\nКиноны тухай ярих: la trama (үйл явдал), el guion (зохиол), el reparto (жүжигчид), la banda sonora (дууны бичлэг), rodar (зураг авах), estrenarse (нээлтээ хийх), versión original subtitulada (VOS, хадмалтай эх хувилбар).",
      ),
      T(
        "Music",
        "Хөгжим",
        "UNESCO lists both tango (Argentina and Uruguay, 2009) and flamenco (Spain, 2010) as Intangible Cultural Heritage of Humanity. Flamenco combines cante (song), toque (guitar) and baile (dance), with roots in Andalusian Roma (gitano) culture. Mongolia's morin khuur music and khöömei are on the same UNESCO lists.",
        "ЮНЕСКО танго (Аргентин, Уругвай, 2009), фламенко (Испани, 2010) хоёрыг Хүн төрөлхтний биет бус соёлын өвд бүртгэсэн. Фламенко cante (дуу), toque (гитар), baile (бүжиг)-г хослуулдаг бөгөөд Андалусын цыган (gitano) соёлоос үндэстэй. Монголын морин хуурын урлаг, хөөмий ч ЮНЕСКО-гийн ижил жагсаалтад бий.",
      ),
    ],
    [
      ["la trama", "ла трама", "plot", "үйл явдал"],
      ["el guion", "эль гион", "script", "зохиол"],
      ["el reparto", "эль рэпарто", "cast", "жүжигчид"],
      ["la banda sonora", "ла банда сонора", "soundtrack", "киноны хөгжим"],
      ["estrenarse", "эстрэнарсэ", "to premiere", "нээлтээ хийх"],
      ["el patrimonio", "эль патримонио", "heritage", "өв"],
    ],
    [
      ["La película se estrenó en Cannes.", "ла пэликула сэ эстрэно эн кан", "Кино Каннд нээлтээ хийсэн."],
      ["Prefiero ver las películas en versión original subtitulada.", "прэфиэро вэр лас пэликулас эн вэрсион оригиналь субтитулада", "Би киног хадмалтай эх хувилбараар үзэхийг илүүд үздэг."],
      ["El flamenco es patrimonio cultural inmaterial de la humanidad.", "эль фламэнко эс патримонио культураль инматэриаль дэ ла уманидад", "Фламенко бол хүн төрөлхтний биет бус соёлын өв."],
    ],
    [
      ["El laberinto del fauno was directed by…", "El laberinto del fauno-г… найруулсан", ["Guillermo del Toro", "Pedro Almodóvar", "Alfonso Cuarón", "Luis Buñuel"], 0],
      ["El reparto means…", "El reparto гэдэг нь…", ["the cast", "the plot", "the script", "the director"], 0],
      ["Flamenco combines…", "Фламенко… -г хослуулдаг", ["song, guitar and dance", "only piano", "opera and ballet", "drums and flute only"], 0],
      ["Tango is the heritage of…", "Танго бол… -ын өв", ["Argentina and Uruguay", "Spain and Portugal", "Mexico", "Cuba"], 0],
    ],
  ),
  L(
    "sc1-comentario-de-texto",
    ["Commenting on a literary text", "Уран зохиолын бичвэрт тайлбар хийх"],
    ["Theme, structure, style — the comentario de texto.", "Сэдэв, бүтэц, хэв маяг — comentario de texto."],
    23,
    [
      T(
        "The method",
        "Арга",
        "Spanish schools teach the comentario de texto, a structured analysis:\n1. Localización — author, work, period, movement.\n2. Tema — the main idea in one sentence: El tema del poema es el paso del tiempo.\n3. Estructura — how the text is divided (introducción, desarrollo, desenlace; or stanzas).\n4. Análisis de la forma — figuras retóricas: metáfora, símil (como…), anáfora (repetition at the start of lines), hipérbaton (unusual word order), personificación, antítesis.\n5. Valoración — your reasoned opinion.\n\nApply it to Machado's lines: tema — life is a path we create; figura — the anáfora of “caminante”, the metáfora of the road as life; estructura — two parallel halves.",
        "Испанийн сургуульд comentario de texto буюу бүтэцтэй шинжилгээ заадаг:\n1. Localización — зохиолч, бүтээл, үе, урсгал.\n2. Tema — гол санааг нэг өгүүлбэрээр: El tema del poema es el paso del tiempo (Шүлгийн сэдэв нь цаг хугацааны өнгөрөлт).\n3. Estructura — бичвэр хэрхэн хуваагдсан (оршил, хөгжил, төгсгөл; эсвэл бадаг).\n4. Análisis de la forma — уран илэрхийллийн арга: metáfora (зүйрлэл), símil (como… -тай адилтгал), anáfora (мөрийн эхний давталт), hipérbaton (ер бусын үгийн дараалал), personificación (хүншүүлэл), antítesis (эсрэгцүүлэл).\n5. Valoración — үндэслэлтэй өөрийн үнэлгээ.\n\nМачадогийн мөрүүдэд хэрэглэвэл: сэдэв — амьдрал бол бидний бүтээдэг зам; арга — «caminante»-ийн anáfora, замыг амьдралд зүйрлэсэн metáfora; бүтэц — хоёр зэрэгцээ хагас.",
      ),
    ],
    [
      ["el tema", "эль тэма", "theme", "сэдэв"],
      ["la estrofa", "ла эстрофа", "stanza", "бадаг"],
      ["la anáfora", "ла анафора", "anaphora", "эхний давталт"],
      ["el hipérbaton", "эль ипэрбатон", "hyperbaton", "үгийн дарааллын урвуулалт"],
      ["el símil", "эль симиль", "simile", "адилтгал"],
      ["la valoración", "ла валорасион", "evaluation", "үнэлгээ"],
    ],
    [
      ["El tema central del texto es la búsqueda de la identidad.", "эль тэма сэнтраль дэль тэксто эс ла бускэда дэ ла идэнтидад", "Бичвэрийн гол сэдэв нь өөрийгөө эрэлхийлэх явдал."],
      ["La repetición de “caminante” es una anáfora.", "ла рэпэтисион дэ каминантэ эс уна анафора", "«Caminante»-ийн давталт бол anáfora."],
      ["El poema se divide en dos partes simétricas.", "эль поэма сэ дивидэ эн дос партэс симэтрикас", "Шүлэг хоёр тэгш хэмтэй хэсэгт хуваагддаг."],
    ],
    [
      ["Repeating a word at the start of several lines is…", "Хэд хэдэн мөрийн эхэнд үг давтахыг…", ["anáfora", "hipérbaton", "símil", "antítesis"], 0],
      ["A símil uses…", "Símil нь… хэрэглэдэг", ["como (like)", "no word of comparison", "only verbs", "rhyme"], 0],
      ["The tema should be expressed…", "Сэдвийг… илэрхийлэх ёстой", ["in one clear sentence", "in a full page", "with a quotation only", "as a question"], 0],
      ["Valoración means…", "Valoración гэдэг нь…", ["your reasoned evaluation", "a summary of the plot", "the author's biography", "a translation"], 0],
    ],
  ),
];

export const spanishC1Part5: Module[] = [
  mod(7, "ciencia-salud-y-tecnologia", bi("Science, health and technology", "Шинжлэх ухаан, эрүүл мэнд ба технологи"), bi("The health system, AI and data, climate and environment, the passive and popular science.", "Эрүүл мэндийн тогтолцоо, хиймэл оюун ба өгөгдөл, уур амьсгал ба байгаль орчин, идэвхгүй хэв, шинжлэх ухааны сурталчилгаа."), m7),
  mod(8, "literatura-y-cultura", bi("Literature and culture", "Уран зохиол ба соёл"), bi("Don Quixote, Machado and Lorca, the Boom, cinema and music, and the comentario de texto.", "Дон Кихот, Мачадо ба Лорка, «Бум», кино ба хөгжим, comentario de texto."), m8),
];
