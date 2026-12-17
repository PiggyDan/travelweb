import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Mastery C2, modules 5–6, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 5: Rhetoric and oratory ───────────── */

const m5 = [
  L(
    "sc2-figuras-retoricas",
    ["Rhetorical figures", "Уран илэрхийллийн арга"],
    ["Metonymy, litotes, oxymoron, chiasmus and more.", "Метоними, литот, оксюморон, хиазм гэх мэт."],
    23,
    [
      T(
        "Beyond metaphor",
        "Зүйрлэлээс цааш",
        "• Metonimia — naming something by a related thing: Leí a Cervantes (his works); La Moncloa anunció… (the Spanish government).\n• Sinécdoque — part for the whole: Hay cuatro bocas que alimentar.\n• Hipérbole — exaggeration: Te lo he dicho mil veces.\n• Lítote — saying less by denying the opposite: No es tonto (he is quite clever).\n• Ironía — saying the opposite of what you mean: ¡Qué día tan bonito! (in a storm).\n• Oxímoron — opposite words together: un silencio atronador, la soledad sonora.\n• Paradoja — an apparent contradiction with a truth inside: Vivo sin vivir en mí (Santa Teresa).\n• Quiasmo — A-B / B-A: Ni son todos los que están, ni están todos los que son.\n• Gradación — a rising series: Acude, corre, vuela.\n• Pregunta retórica — a question that expects no answer: ¿Hasta cuándo vamos a esperar?",
        "• Metonimia — холбоотой зүйлээр нэрлэх: Leí a Cervantes (түүний бүтээлүүдийг); La Moncloa anunció… (Испанийн засгийн газар).\n• Sinécdoque — хэсгээр бүхлийг: Hay cuatro bocas que alimentar (Тэжээх дөрвөн ам бий).\n• Hipérbole — хэтрүүлэл: Te lo he dicho mil veces.\n• Lítote — эсрэгийг нь үгүйсгэж бага хэлэх: No es tonto (нэлээн ухаантай).\n• Ironía — хэлэх гэснийхээ эсрэгийг хэлэх: ¡Qué día tan bonito! (шуурганд).\n• Oxímoron — эсрэг утгатай үгсийг хамт: un silencio atronador (нүргэлсэн чимээгүй), la soledad sonora.\n• Paradoja — дотроо үнэн агуулсан илэрхий зөрчил: Vivo sin vivir en mí (Гэгээн Тереза).\n• Quiasmo — A-B / B-A: Ni son todos los que están, ni están todos los que son.\n• Gradación — өсөх цуваа: Acude, corre, vuela.\n• Pregunta retórica — хариулт хүлээдэггүй асуулт: ¿Hasta cuándo vamos a esperar?",
      ),
    ],
    [
      ["la metonimia", "ла мэтонимиа", "metonymy", "метоними"],
      ["la hipérbole", "ла ипэрболэ", "hyperbole", "хэтрүүлэл"],
      ["la lítote", "ла литотэ", "litotes", "литот"],
      ["el oxímoron", "эль оксиморон", "oxymoron", "оксюморон"],
      ["el quiasmo", "эль киасмо", "chiasmus", "хиазм"],
      ["la paradoja", "ла парадоха", "paradox", "парадокс"],
    ],
    [
      ["Se hizo un silencio atronador.", "сэ исо ун силэнсио атронадор", "Нүргэлсэн чимээгүй байдал тогтлоо."],
      ["No está nada mal tu español.", "но эста нада маль ту эспаньоль", "Чиний испани хэл огт муу биш (сайн байна)."],
      ["La Moncloa ha anunciado nuevas medidas.", "ла монклоа а анунсиадо нуэвас мэдидас", "Засгийн газар шинэ арга хэмжээ зарласан."],
    ],
    [
      ["“Un silencio atronador” is…", "«Un silencio atronador» бол…", ["an oxymoron", "a hyperbole", "a litotes", "a metonymy"], 0],
      ["“Leí a Cervantes” (his books) is…", "«Leí a Cervantes» (түүний номыг) бол…", ["metonymy", "irony", "chiasmus", "paradox"], 0],
      ["“No es tonto” meaning “he is clever” is…", "«No es tonto» гэдгийг «ухаантай» гэж хэлэх нь…", ["litotes", "hyperbole", "oxymoron", "gradation"], 0],
      ["“Ni son todos los que están, ni están todos los que son” is…", "«Ni son todos los que están, ni están todos los que son» бол…", ["a chiasmus", "a simile", "an onomatopoeia", "a synecdoche"], 0],
    ],
  ),
  L(
    "sc2-grandes-discursos",
    ["Great speeches and letters", "Агуу илтгэл ба захидал"],
    ["Bolívar's Jamaica Letter and the art of persuasion.", "Боливарын Ямайкийн захидал ба ятгах урлаг."],
    23,
    [
      T(
        "The Carta de Jamaica",
        "Ямайкийн захидал",
        "In 1815, in exile in Jamaica, Simón Bolívar wrote a long letter analysing the independence struggle and imagining the future of Spanish America. It is a model of political prose:\n\n«Yo deseo más que otro alguno ver formarse en América la más grande nación del mundo, menos por su extensión y riquezas que por su libertad y gloria.»\n\nNotice the devices: the emphatic yo… más que otro alguno; the superlative la más grande nación; the balance menos por… que por…, with two pairs (extensión y riquezas / libertad y gloria). This balance of paired ideas (bimembración) is typical of Spanish oratory.\n\nIn the 20th century, the parliamentary speeches of Clara Campoamor in 1931, defending women's right to vote in the Spanish Second Republic, became another landmark of Spanish oratory.",
        "1815 онд Ямайкад цөллөгт байхдаа Симон Боливар тусгаар тогтнолын тэмцлийг шинжилж, Испанийн Америкийн ирээдүйг төсөөлсөн урт захидал бичсэн. Энэ бол улс төрийн зохиолын загвар:\n\n«Yo deseo más que otro alguno ver formarse en América la más grande nación del mundo, menos por su extensión y riquezas que por su libertad y gloria.»\n(Би Америкт дэлхийн хамгийн агуу үндэстэн бий болохыг хэнээс ч илүү хүсэж байна — газар нутаг, баялгаараа биш, эрх чөлөө, алдраараа.)\n\nАргуудыг анхаар: онцолсон yo… más que otro alguno; дээд зэргийн la más grande nación; хоёр хосыг (extensión y riquezas / libertad y gloria) тэнцвэржүүлсэн menos por… que por…. Хос санааг тэнцвэржүүлэх (bimembración) нь испани уран илтгэлд түгээмэл.\n\nXX зуунд Клара Кампоаморын 1931 онд Испанийн Хоёрдугаар Бүгд Найрамдах Улсад эмэгтэйчүүдийн сонгох эрхийг хамгаалсан парламентын илтгэлүүд испани уран илтгэлийн бас нэг чухал үйл явдал болсон.",
      ),
    ],
    [
      ["la oratoria", "ла оратория", "oratory", "уран илтгэх урлаг"],
      ["el discurso", "эль дискурсо", "speech", "илтгэл"],
      ["persuadir", "пэрсуадир", "to persuade", "ятгах"],
      ["el sufragio", "эль суфрахио", "suffrage, vote", "сонгох эрх"],
      ["la bimembración", "ла бимэмбрасион", "paired structure", "хос бүтэц"],
      ["la gloria", "ла глория", "glory", "алдар"],
    ],
    [
      ["Bolívar escribió la Carta de Jamaica en 1815.", "боливар эскрибио ла карта дэ хамайка эн миль очосиэнтос кинсэ", "Боливар Ямайкийн захидлыг 1815 онд бичсэн."],
      ["Un buen discurso persuade con razones y emociones.", "ун буэн дискурсо пэрсуадэ кон разонэс и эмосионэс", "Сайн илтгэл үндэслэл, сэтгэл хөдлөлөөр ятгадаг."],
      ["Clara Campoamor defendió el sufragio femenino.", "клара кампоамор дэфэндио эль суфрахио фэмэнино", "Клара Кампоамор эмэгтэйчүүдийн сонгох эрхийг хамгаалсан."],
    ],
    [
      ["Bolívar wrote the Jamaica Letter while…", "Боливар Ямайкийн захидлыг… бичсэн", ["in exile in Jamaica", "president of Mexico", "in prison in Spain", "a child"], 0],
      ["Bolívar wanted America to be great “menos por su extensión… que por…”", "Боливар Америкийг «menos por su extensión… que por…» агуу байгаасай гэж хүссэн", ["su libertad y gloria", "su oro", "su ejército", "su rey"], 0],
      ["Clara Campoamor is remembered for defending…", "Клара Кампоамор… -г хамгаалснаараа дурсагддаг", ["women's right to vote", "the monarchy", "the Church", "colonialism"], 0],
      ["Bimembración means…", "Bimembración гэдэг нь…", ["balanced paired structures", "two speakers", "a bilingual speech", "a short speech"], 0],
    ],
  ),
  L(
    "sc2-falacias",
    ["Arguments and fallacies", "Үндэслэл ба хуурмаг үндэслэл"],
    ["Ad hominem, straw man, false dilemma — recognise and name them.", "Ad hominem, сүрэл хүн, хуурамч сонголт — таньж нэрлэх."],
    23,
    [
      T(
        "Common fallacies",
        "Түгээмэл хуурмаг үндэслэл",
        "• Ad hominem — attacking the person, not the argument: ¿Qué va a saber él, si no terminó la carrera?\n• Hombre de paja (straw man) — distorting the opponent's view: «Quieren regular el turismo» → «Quieren prohibir que venga nadie».\n• Falso dilema — only two options when there are more: O estás conmigo o estás contra mí.\n• Pendiente resbaladiza (slippery slope): Si permitimos esto, mañana todo estará permitido.\n• Generalización apresurada: Conocí a dos argentinos impuntuales; todos son así.\n• Apelación a la autoridad irrelevante: Lo dijo un actor famoso, así que es verdad.\n• Post hoc: Después de la nueva ley subió el paro; por tanto, la ley causó el paro.\n\nPhrases to answer: Eso es un argumento ad hominem; hablemos de los datos. / No he dicho eso; lo que he dicho es… / Hay más opciones que esas dos.",
        "• Ad hominem — үндэслэлийг биш хүнийг довтлох: ¿Qué va a saber él, si no terminó la carrera? (Тэр их сургуулиа ч төгсөөгүй, юу мэдэх юм бэ?)\n• Hombre de paja (сүрэл хүн) — эсрэг талын санааг гажуудуулах: «Аялал жуулчлалыг зохицуулахыг хүсч байна» → «Хэнийг ч ирүүлэхгүй гэж байна».\n• Falso dilema — олон сонголт байхад хоёрхон гэж үзэх: O estás conmigo o estás contra mí.\n• Pendiente resbaladiza (халтиргаатай налуу): Si permitimos esto, mañana todo estará permitido.\n• Generalización apresurada (яаруу ерөнхийлөл): Conocí a dos argentinos impuntuales; todos son así.\n• Хамааралгүй эрх мэдэлд хандах: Lo dijo un actor famoso, así que es verdad.\n• Post hoc: Шинэ хуулийн дараа ажилгүйдэл өссөн; тиймээс хууль ажилгүйдэл үүсгэсэн.\n\nХариулах хэллэг: Eso es un argumento ad hominem; hablemos de los datos. / No he dicho eso; lo que he dicho es… / Hay más opciones que esas dos.",
      ),
    ],
    [
      ["la falacia", "ла фаласиа", "fallacy", "хуурмаг үндэслэл"],
      ["el hombre de paja", "эль омбрэ дэ паха", "straw man", "сүрэл хүн"],
      ["el falso dilema", "эль фальсо дилэма", "false dilemma", "хуурамч сонголт"],
      ["la pendiente resbaladiza", "ла пэндиэнтэ рэсбаладиса", "slippery slope", "халтиргаатай налуу"],
      ["apresurado", "апрэсурадо", "hasty", "яаруу"],
      ["refutar", "рэфутар", "to refute", "няцаах"],
    ],
    [
      ["Eso es una falacia: no ataques a la persona, refuta su argumento.", "эсо эс уна фаласиа: но атакэс а ла пэрсона, рэфута су аргумэнто", "Энэ бол хуурмаг үндэслэл: хүнийг биш, үндэслэлийг нь няцаа."],
      ["No he dicho eso; lo que he dicho es que hay que regularlo.", "но э дичо эсо; ло кэ э дичо эс кэ ай кэ рэгуларло", "Би тэгж хэлээгүй; миний хэлсэн зүйл бол зохицуулах хэрэгтэй гэсэн."],
      ["Hay más opciones que esas dos.", "ай мас опсионэс кэ эсас дос", "Тэр хоёроос өөр сонголт бий."],
    ],
    [
      ["“O estás conmigo o estás contra mí” is…", "«O estás conmigo o estás contra mí» бол…", ["a false dilemma", "an ad hominem", "a straw man", "a valid argument"], 0],
      ["Attacking the person instead of the argument is…", "Үндэслэлийн оронд хүнийг довтлох нь…", ["ad hominem", "post hoc", "slippery slope", "chiasmus"], 0],
      ["Distorting your opponent's view is…", "Эсрэг талын санааг гажуудуулах нь…", ["a straw man", "litotes", "a false dilemma", "hyperbole"], 0],
      ["Refutar means…", "Refutar гэдэг нь…", ["to refute", "to refuse a gift", "to repeat", "to reform"], 0],
    ],
  ),
  L(
    "sc2-escribir-un-discurso",
    ["Writing a speech", "Илтгэл бичих"],
    ["Exordio, narración, argumentación, peroración.", "Exordio, narración, argumentación, peroración."],
    23,
    [
      T(
        "Classical structure, modern use",
        "Сонгодог бүтэц, орчин үеийн хэрэглээ",
        "Classical rhetoric divides a speech into:\n1. Exordio — win the audience's goodwill: thank, greet, tell a short story.\n2. Narración — present the facts.\n3. Argumentación — prove your point and answer objections.\n4. Peroración — the emotional close: sum up and call to action.\n\nTechniques for the ear: the tricolon (three parallel parts: Vine, vi, vencí); repeat a key phrase; short sentences after long ones; concrete images; a pause before the key idea.\n\nFor a toast or ceremony: Queridos amigos, … / Permítanme unas palabras… / Quisiera levantar mi copa por… / ¡Por los novios!\n\nMongolian speeches (үг хэлэх) at weddings and festivals also follow fixed formulas and blessings (ерөөл); comparing the two traditions is a good exercise.",
        "Сонгодог уран илтгэл илтгэлийг дараах хэсэгт хуваадаг:\n1. Exordio — сонсогчдын сэтгэлийг татах: талархах, мэндлэх, богино түүх ярих.\n2. Narración — баримтыг танилцуулах.\n3. Argumentación — санаагаа нотолж, эсэргүүцэлд хариулах.\n4. Peroración — сэтгэл хөдлөлийн төгсгөл: дүгнэж, үйлдэлд уриалах.\n\nЧихэнд зориулсан арга: tricolon (гурван зэрэгцээ хэсэг: Vine, vi, vencí — Ирлээ, харлаа, яллаа); гол хэллэгийг давтах; урт өгүүлбэрийн дараа богино; тодорхой дүрслэл; гол санааны өмнө түр завсарлах.\n\nХундага өргөх, ёслолд: Queridos amigos, … / Permítanme unas palabras… / Quisiera levantar mi copa por… / ¡Por los novios!\n\nМонголын хурим, баярын үг хэлэх ч тогтсон хэлбэр, ерөөлтэй; хоёр уламжлалыг харьцуулах нь сайн дасгал.",
      ),
    ],
    [
      ["el exordio", "эль эксордио", "opening (of a speech)", "оршил (илтгэлийн)"],
      ["la peroración", "ла пэрорасион", "closing appeal", "төгсгөлийн уриалга"],
      ["el brindis", "эль бриндис", "toast", "хундага өргөх үг"],
      ["los novios", "лос новиос", "bride and groom", "сүйт залуу, бэр"],
      ["el tricolon", "эль триколон", "three-part structure", "гурван хэсэгт бүтэц"],
      ["la pausa", "ла пауса", "pause", "завсарлага"],
    ],
    [
      ["Permítanme unas palabras antes de la cena.", "пэрмитанмэ унас палабрас антэс дэ ла сэна", "Оройн хоолны өмнө хэдэн үг хэлэхийг зөвшөөрнө үү."],
      ["Quisiera levantar mi copa por los novios.", "кисиэра лэвантар ми копа пор лос новиос", "Сүйт залуу, бэрийн төлөө хундага өргөмөөр байна."],
      ["Una pausa antes de la idea clave aumenta su fuerza.", "уна пауса антэс дэ ла идэа клявэ аумэнта су фуэрса", "Гол санааны өмнөх завсарлага түүний хүчийг нэмэгдүүлдэг."],
    ],
    [
      ["The peroración is…", "Peroración бол…", ["the emotional closing of a speech", "the opening", "the list of facts", "a question"], 0],
      ["“Vine, vi, vencí” is an example of…", "«Vine, vi, vencí» бол… -ын жишээ", ["a tricolon", "an oxymoron", "a litotes", "a metonymy"], 0],
      ["Un brindis is…", "Un brindis бол…", ["a toast", "a wedding dress", "a gift", "a dance"], 0],
      ["The exordio aims to…", "Exordio нь… зорьдог", ["win the audience's goodwill", "end the speech", "present statistics", "insult opponents"], 0],
    ],
  ),
  L(
    "sc2-debate-espontaneo",
    ["Spontaneous debate", "Шууд мэтгэлцээн"],
    ["Interrupting, holding the floor and conceding with style.", "Таслах, үгээ хадгалах, сайхан буулт хийх."],
    22,
    [
      T(
        "Managing the conversation",
        "Яриаг удирдах",
        "In Spanish-speaking debates people overlap more than in many cultures; interrupting politely is a skill.\n• Interrupting: Perdone que le interrumpa, pero… / Si me permite un inciso… / Un momento, ahí no estoy de acuerdo.\n• Keeping the floor: Déjeme terminar, por favor. / Enseguida le cedo la palabra.\n• Returning to the point: Volviendo a lo que decía… / Eso es otro tema.\n• Asking for precision: ¿Qué entiende usted exactamente por…? / ¿Podría darme un ejemplo concreto?\n• Conceding elegantly: Le concedo eso. / En eso tiene toda la razón; sin embargo…\n• Irony and humour, carefully: No sabía que fuera usted experto en economía.\n\nIn the DELE C2 speaking paper you discuss a topic with the examiner and must defend and adapt your position.",
        "Испани хэлтэн мэтгэлцээнд олон соёлоос илүү давхцан ярьдаг; эелдгээр таслах нь ур чадвар.\n• Таслах: Perdone que le interrumpa, pero… / Si me permite un inciso… / Un momento, ahí no estoy de acuerdo.\n• Үгээ хадгалах: Déjeme terminar, por favor. / Enseguida le cedo la palabra.\n• Гол сэдэвт буцах: Volviendo a lo que decía… / Eso es otro tema.\n• Тодруулах: ¿Qué entiende usted exactamente por…? / ¿Podría darme un ejemplo concreto?\n• Сайхан буулт: Le concedo eso. / En eso tiene toda la razón; sin embargo…\n• Ёжлол, хошигнол, болгоомжтой: No sabía que fuera usted experto en economía.\n\nDELE C2-ийн ярианы шалгалтад шалгагчтай сэдэв хэлэлцэж, байр сууриа хамгаалж, тохируулах ёстой.",
      ),
    ],
    [
      ["interrumpir", "интэррумпир", "to interrupt", "таслах"],
      ["el inciso", "эль инсисо", "aside, brief remark", "хажуугийн тайлбар"],
      ["ceder la palabra", "сэдэр ла палабра", "to give the floor", "үг өгөх"],
      ["conceder", "консэдэр", "to concede", "зөвшөөрөх, буулт хийх"],
      ["concreto", "конкрэто", "concrete, specific", "тодорхой"],
      ["la postura", "ла постура", "position, stance", "байр суурь"],
    ],
    [
      ["Perdone que le interrumpa, pero los datos dicen otra cosa.", "пэрдонэ кэ лэ интэррумпа, пэро лос датос дисэн отра коса", "Таслах уучлаарай, гэхдээ өгөгдөл өөр зүйл хэлж байна."],
      ["Déjeme terminar y enseguida le cedo la palabra.", "дэхэмэ тэрминар и энсэгида лэ сэдо ла палабра", "Намайг дуусгахыг зөвшөөрнө үү, тэгээд шууд танд үг өгье."],
      ["Le concedo eso, pero mi postura no cambia.", "лэ консэдо эсо, пэро ми постура но камбиа", "Үүнийг зөвшөөрч байна, гэхдээ миний байр суурь өөрчлөгдөхгүй."],
    ],
    [
      ["A polite way to interrupt is…", "Эелдгээр таслах арга…", ["Perdone que le interrumpa, pero…", "¡Cállese!", "No me importa.", "Adiós."], 0],
      ["“Déjeme terminar” means…", "«Déjeme terminar» гэдэг нь…", ["let me finish", "let me go", "stop talking", "I give up"], 0],
      ["Ceder la palabra means…", "Ceder la palabra гэдэг нь…", ["to give someone the floor", "to forget a word", "to translate", "to promise"], 0],
      ["“Le concedo eso” is used to…", "«Le concedo eso»-г… хэрэглэнэ", ["concede a point", "end the debate", "insult", "ask for data"], 0],
    ],
  ),
];

/* ───────────── Module 6: Journalism and editing ───────────── */

const m6 = [
  L(
    "sc2-generos-periodisticos",
    ["Journalistic genres", "Сэтгүүл зүйн төрлүүд"],
    ["Noticia, reportaje, crónica, entrevista, columna, editorial.", "Мэдээ, сурвалжлага, кроника, ярилцлага, булан, редакцийн нийтлэл."],
    22,
    [
      T(
        "Information and opinion",
        "Мэдээлэл ба үзэл бодол",
        "Information genres:\n• la noticia — the inverted pyramid (pirámide invertida): the most important facts first, answering qué, quién, cuándo, dónde, cómo y por qué (las seis W in journalism schools).\n• el reportaje — longer, researched, with several sources and voices.\n• la entrevista — question and answer, or a profile.\n\nMixed:\n• la crónica — a narrated account by a witness, with personal style; a strong Latin American tradition.\n\nOpinion:\n• el editorial — the newspaper's own unsigned opinion.\n• la columna / el artículo de opinión — a signed personal view.\n• la crítica / reseña — evaluation of a book, film or show.\n• la carta al director — a reader's letter.",
        "Мэдээллийн төрөл:\n• la noticia — урвуу пирамид (pirámide invertida): хамгийн чухал баримтыг эхэнд, qué, quién, cuándo, dónde, cómo y por qué (юу, хэн, хэзээ, хаана, хэрхэн, яагаад)-д хариулна.\n• el reportaje — урт, судалгаатай, олон эх сурвалж, дуу хоолойтой.\n• la entrevista — асуулт хариулт, эсвэл хүний хөрөг.\n\nХолимог:\n• la crónica — гэрчийн өгүүлсэн, хувийн хэв маягтай тайлбар; Латин Америкийн хүчтэй уламжлал.\n\nҮзэл бодол:\n• el editorial — сонины өөрийн гарын үсэггүй байр суурь.\n• la columna / el artículo de opinión — гарын үсэгтэй хувийн үзэл.\n• la crítica / reseña — ном, кино, тоглолтын үнэлгээ.\n• la carta al director — уншигчийн захидал.",
      ),
    ],
    [
      ["la pirámide invertida", "ла пирамидэ инвэртида", "inverted pyramid", "урвуу пирамид"],
      ["el reportaje", "эль рэпортахэ", "feature, report", "сурвалжлага"],
      ["la crónica", "ла кроника", "chronicle (narrative journalism)", "кроника"],
      ["el editorial", "эль эдиториаль", "editorial", "редакцийн нийтлэл"],
      ["el titular", "эль титуляр", "headline", "гарчиг"],
      ["la entradilla", "ла энтрадилья", "lead paragraph", "оршил догол мөр"],
    ],
    [
      ["La noticia sigue la estructura de la pirámide invertida.", "ла нотисиа сигэ ла эструктура дэ ла пирамидэ инвэртида", "Мэдээ урвуу пирамидын бүтцийг дагадаг."],
      ["El editorial expresa la opinión del periódico.", "эль эдиториаль экспрэса ла опинион дэль пэриодико", "Редакцийн нийтлэл сонины байр суурийг илэрхийлдэг."],
      ["La crónica combina información y estilo personal.", "ла кроника комбина информасион и эстило пэрсональ", "Кроника мэдээлэл, хувийн хэв маягийг хослуулдаг."],
    ],
    [
      ["The inverted pyramid puts first…", "Урвуу пирамид эхэнд нь…", ["the most important facts", "background history", "the journalist's opinion", "a joke"], 0],
      ["An unsigned article with the newspaper's opinion is…", "Сонины байр суурийг илэрхийлсэн гарын үсэггүй нийтлэл…", ["el editorial", "la crónica", "la entrevista", "el reportaje"], 0],
      ["La crónica is…", "La crónica бол…", ["a narrated account with personal style", "a list of numbers", "an advertisement", "a weather report"], 0],
      ["La entradilla is…", "La entradilla бол…", ["the lead paragraph", "the last line", "the photo", "the price"], 0],
    ],
  ),
  L(
    "sc2-titulares",
    ["Headline Spanish", "Гарчгийн испани хэл"],
    ["Present for the past, no articles and the infinitive of the future.", "Өнгөрсөнд одоо цаг, тодорхойлох гишүүнгүй, ирээдүйн infinitivo."],
    21,
    [
      T(
        "Headline grammar",
        "Гарчгийн дүрэм",
        "Headlines have their own grammar:\n• Present tense for past events: El Gobierno aprueba la reforma (yesterday).\n• Articles dropped: Incendio en un hotel de Valencia.\n• Past participle for the passive: Detenido un hombre por robar en un museo.\n• Infinitive with a for plans: El ayuntamiento, a reducir el tráfico.\n• Colon for quotes or sources: Ministra de Sanidad: «La campaña ha sido un éxito».\n• Puns and allusions to songs, films and proverbs are common in features: Ojos que no ven, satélites que sí.\n\nThe antetítulo (above) and subtítulo (below) add context. Many style guides discourage the conditional of rumour in headlines (El ministro habría…).",
        "Гарчиг өөрийн дүрэмтэй:\n• Өнгөрсөн үйл явдалд одоо цаг: El Gobierno aprueba la reforma (өчигдөр).\n• Тодорхойлох гишүүнийг орхих: Incendio en un hotel de Valencia.\n• Идэвхгүй хэвд participio: Detenido un hombre por robar en un museo.\n• Төлөвлөгөөнд a-тай infinitivo: El ayuntamiento, a reducir el tráfico.\n• Иш татах, эх сурвалжид хоёр цэг: Ministra de Sanidad: «La campaña ha sido un éxito».\n• Тусгай нийтлэлд дуу, кино, зүйр үгийн тоглоом түгээмэл: Ojos que no ven, satélites que sí.\n\nAntetítulo (дээр), subtítulo (доор) нэмэлт мэдээлэл өгнө. Олон хэв маягийн гарын авлага гарчигт цуурхлын condicional (El ministro habría…) хэрэглэхээс сэрэмжлүүлдэг.",
      ),
    ],
    [
      ["el antetítulo", "эль антэтитуло", "kicker (above headline)", "дээд гарчиг"],
      ["el subtítulo", "эль субтитуло", "subheading", "дэд гарчиг"],
      ["detenido", "дэтэнидо", "arrested", "баривчлагдсан"],
      ["el ayuntamiento", "эль аюнтамиэнто", "city council", "хотын захиргаа"],
      ["el juego de palabras", "эль хуэго дэ палабрас", "pun", "үгийн тоглоом"],
      ["la alusión", "ла алусион", "allusion", "сануулга"],
    ],
    [
      ["Detenidos tres jóvenes por un robo en Madrid.", "дэтэнидос трэс ховэнэс пор ун робо эн мадрид", "Мадридад хулгай хийсэн гурван залуу баривчлагдав."],
      ["Mongolia celebra el Naadam con récord de visitantes.", "монголиа сэлэбра эль наадам кон рэкорд дэ визитантэс", "Монгол Наадмыг жуулчдын дээд амжилттай тэмдэглэв."],
      ["El ayuntamiento, a prohibir los coches en el centro.", "эль аюнтамиэнто, а проибир лос кочэс эн эль сэнтро", "Хотын захиргаа төвд машин хориглохоор боллоо."],
    ],
    [
      ["Headlines often use the present tense for…", "Гарчиг ихэвчлэн… -д одоо цаг хэрэглэдэг", ["past events", "only future plans", "opinions", "questions"], 0],
      ["“Detenido un hombre…” uses…", "«Detenido un hombre…» нь… хэрэглэсэн", ["a participle for the passive", "the future", "the imperative", "the subjunctive"], 0],
      ["“El ayuntamiento, a reducir el tráfico” announces…", "«El ayuntamiento, a reducir el tráfico» нь… зарлаж байна", ["a plan", "a past event", "a mistake", "a question"], 0],
      ["El antetítulo is placed…", "El antetítulo… байрлана", ["above the headline", "below the text", "in the photo", "at the end"], 0],
    ],
  ),
  L(
    "sc2-correccion-de-estilo",
    ["Style editing", "Хэв маягийн засвар"],
    ["Redundancies, the gerund of posteriority and en base a.", "Илүүц үг, дараах үйлийн gerundio ба en base a."],
    23,
    [
      T(
        "What a corrector de estilo removes",
        "Хэв маягийн редакторын арилгадаг зүйл",
        "• Redundancias (pleonasms): subir arriba, bajar abajo, volver a repetir, lapso de tiempo, hace dos años atrás, prever con antelación. In literature some are deliberate; in reports, cut them.\n• Gerundio de posterioridad — using the gerund for an action that happens after: “Chocó con un árbol, muriendo al instante” → Chocó con un árbol y murió al instante.\n• Gerundio del BOE (as an adjective): “una ley regulando…” → una ley que regula…\n• Long noun chains and empty verbs: “proceder a la realización de” → realizar.\n• “En base a”: style guides have long recommended sobre la base de, con base en, a partir de or según.\n• Muletillas (verbal crutches) in transcribed speech: o sea, en plan, bueno, digamos.\n• Unnecessary anglicisms: “hacer sentido” → tener sentido; “aplicar para un trabajo” → solicitar un trabajo.\n\nThe principle: claridad, precisión, economía.",
        "• Redundancias (илүүц үг): subir arriba (дээшээ өгсөх), bajar abajo, volver a repetir, lapso de tiempo, hace dos años atrás, prever con antelación. Уран зохиолд зарим нь зориудын; тайланд хасна.\n• Gerundio de posterioridad — дараа нь болох үйлд gerundio хэрэглэх: «Chocó con un árbol, muriendo al instante» → Chocó con un árbol y murió al instante.\n• Gerundio del BOE (тэмдэг нэрийн үүргээр): «una ley regulando…» → una ley que regula…\n• Урт нэр үгийн гинж, хоосон үйл үг: «proceder a la realización de» → realizar.\n• «En base a»: хэв маягийн гарын авлагууд удаан хугацаанд sobre la base de, con base en, a partir de эсвэл según-г зөвлөсөөр ирсэн.\n• Буулгасан ярианы muletillas (хэвшмэл дүүргэгч): o sea, en plan, bueno, digamos.\n• Шаардлагагүй англи үг: «hacer sentido» → tener sentido; «aplicar para un trabajo» → solicitar un trabajo.\n\nЗарчим: claridad, precisión, economía (тодорхой, нарийн, хэмнэлттэй).",
      ),
    ],
    [
      ["la redundancia", "ла рэдундансиа", "redundancy", "илүүц үг"],
      ["el corrector de estilo", "эль коррэктор дэ эстило", "copy editor", "хэв маягийн редактор"],
      ["la muletilla", "ла мулэтилья", "verbal crutch, filler", "хэвшмэл дүүргэгч үг"],
      ["el anglicismo", "эль англисисмо", "anglicism", "англи үг"],
      ["solicitar", "солиситар", "to apply for", "хүсэлт гаргах"],
      ["la economía del lenguaje", "ла экономиа дэль лэнгуахэ", "economy of language", "хэлний хэмнэлт"],
    ],
    [
      ["Hace dos años vivía en Lima.", "асэ дос аньос вивиа эн лима", "Хоёр жилийн өмнө Лимад амьдардаг байсан."],
      ["Solicité un puesto en una empresa de turismo.", "солиситэ ун пуэсто эн уна эмпрэса дэ туризмо", "Аялал жуулчлалын компанид ажлын байранд хүсэлт гаргасан."],
      ["Esa explicación no tiene sentido.", "эса экспликасион но тиэнэ сэнтидо", "Тэр тайлбар утгагүй."],
    ],
    [
      ["Which is a redundancy?", "Аль нь илүүц үг вэ?", ["subir arriba", "subir la escalera", "bajar la voz", "volver a casa"], 0],
      ["“Chocó con un árbol, muriendo al instante” is criticised because…", "«Chocó con un árbol, muriendo al instante»-г шүүмжилдэг нь…", ["the gerund expresses a later action", "chocar is wrong", "it has no verb", "árbol is masculine"], 0],
      ["A better translation of “to apply for a job” is…", "«Ажилд хүсэлт гаргах»-ын илүү сайн орчуулга…", ["solicitar un trabajo", "aplicar para un trabajo", "hacer aplicación", "aplicarse un trabajo"], 0],
      ["Una muletilla is…", "Una muletilla бол…", ["a filler word like o sea", "a crutch for walking", "a headline", "a proverb"], 0],
    ],
  ),
  L(
    "sc2-fundeu-y-manuales",
    ["Style guides and doubts", "Хэв маягийн гарын авлага ба эргэлзээ"],
    ["FundéuRAE, the DPD and newspaper style books.", "FundéuRAE, DPD ба сонины хэв маягийн ном."],
    21,
    [
      T(
        "Where professionals check",
        "Мэргэжилтнүүдийн шалгадаг газар",
        "• Diccionario de la lengua española (DLE) — the academies' dictionary, free online.\n• Diccionario panhispánico de dudas (DPD) — answers about doubtful usage across countries.\n• FundéuRAE (Fundación del Español Urgente) — founded by the news agency EFE, now linked to the RAE; publishes short daily recommendations for journalists (how to write new words, foreign names, current events) and chooses a palabra del año.\n• Libros de estilo of newspapers and agencies (El País, EFE, and others in Latin America) — house rules for spelling of names, numbers, titles, gender-fair language.\n\nA C2 writer does not memorise every rule but knows where to check and why a rule exists.",
        "• Diccionario de la lengua española (DLE) — академиудын толь, онлайнаар үнэгүй.\n• Diccionario panhispánico de dudas (DPD) — орон бүрийн эргэлзээтэй хэрэглээний талаар хариулдаг.\n• FundéuRAE (Яаралтай испани хэлний сан) — EFE мэдээллийн агентлагийн үүсгэн байгуулсан, одоо RAE-тай холбоотой; сэтгүүлчдэд зориулж өдөр бүр богино зөвлөмж (шинэ үг, гадаад нэр, үйл явдлыг хэрхэн бичих) нийтэлж, palabra del año (оны үг)-г сонгодог.\n• Сонин, агентлагуудын libros de estilo (El País, EFE болон Латин Америкийн бусад) — нэр, тоо, цол, хүйсийн тэгш хэлний дотоод дүрэм.\n\nC2 зохиогч бүх дүрмийг цээжлэхгүй ч хаанаас шалгахаа, дүрэм яагаад байдгийг мэддэг.",
      ),
      N("How do you write Mongolian names in Spanish? Fundéu-style practice: Ulán Bator (traditional) or Ulaanbaatar, Gengis Kan, Naadam. Check a current style guide and be consistent.", "Монгол нэрийг испаниар хэрхэн бичих вэ? Fundéu-гийн практик: Ulán Bator (уламжлалт) эсвэл Ulaanbaatar, Gengis Kan, Naadam. Одоогийн гарын авлагаас шалгаж, тогтвортой бай."),
    ],
    [
      ["la duda", "ла дуда", "doubt", "эргэлзээ"],
      ["el libro de estilo", "эль либро дэ эстило", "style book", "хэв маягийн ном"],
      ["la recomendación", "ла рэкомэндасион", "recommendation", "зөвлөмж"],
      ["coherente", "коэрэнтэ", "consistent", "тогтвортой"],
      ["la agencia de noticias", "ла ахэнсиа дэ нотисиас", "news agency", "мэдээллийн агентлаг"],
      ["consultar", "консультар", "to look up, consult", "лавлах"],
    ],
    [
      ["Si tienes dudas, consulta el Diccionario panhispánico de dudas.", "си тиэнэс дудас, консульта эль диксионарио панэспанико дэ дудас", "Эргэлзвэл Диксионарио панэспанико де дудас-аас лавла."],
      ["El libro de estilo indica cómo escribir los nombres extranjeros.", "эль либро дэ эстило индика комо эскрибир лос номбрэс экстранхэрос", "Хэв маягийн ном гадаад нэрийг хэрхэн бичихийг заадаг."],
      ["Lo importante es ser coherente en todo el texto.", "ло импортантэ эс сэр коэрэнтэ эн тодо эль тэксто", "Чухал нь бүх бичвэрт тогтвортой байх."],
    ],
    [
      ["The DPD answers questions about…", "DPD… -ын талаар хариулдаг", ["doubtful usage", "pronunciation of English", "history", "economics"], 0],
      ["FundéuRAE was founded by…", "FundéuRAE-г… үүсгэн байгуулсан", ["the news agency EFE", "a football club", "the United Nations", "a TV channel in Mexico"], 0],
      ["A libro de estilo is…", "Libro de estilo бол…", ["a publication's house rules", "a novel", "a fashion magazine", "a grammar exam"], 0],
      ["When writing foreign names, the key is to be…", "Гадаад нэр бичихэд гол нь… байх", ["consistent", "creative", "random", "brief"], 0],
    ],
  ),
  L(
    "sc2-cronica-y-columna",
    ["Writing a crónica and a column", "Кроника ба булан бичих"],
    ["Voice, scene and argument in narrative journalism.", "Өгүүлэмж сэтгүүл зүй дэх дуу хоолой, үзэгдэл, үндэслэл."],
    24,
    [
      T(
        "The crónica",
        "Кроника",
        "Latin America has a strong tradition of crónica: true stories told with literary tools — scene, dialogue, detail, the narrator's presence. García Márquez's Relato de un náufrago (first published as newspaper chapters in 1955) is a classic example; today many magazines publish long crónicas.\n\nA crónica opening (written for this course):\n«A las seis de la mañana, cuando el termómetro marca treinta grados bajo cero, Bat-Erdene ya ha ordeñado a las yeguas. No habla mucho. Señala el horizonte blanco y dice una sola palabra: zud.»\n\nThe column: one idea, a personal voice, a surprising start, a clear position, and a final line that stays with the reader. 600–800 words is typical.",
        "Латин Америкт кроникийн хүчтэй уламжлал бий: уран зохиолын хэрэглүүр — үзэгдэл, яриа, нарийн ширийн, өгүүлэгчийн оролцоо — ашиглан өгүүлсэн бодит түүх. Гарсиа Маркесийн Relato de un náufrago (1955 онд анх сонинд бүлэг бүлгээр хэвлэгдсэн) сонгодог жишээ; өнөөдөр олон сэтгүүл урт кроника нийтэлдэг.\n\nКроникийн эхлэл (энэ сургалтад зориулж бичсэн):\n«A las seis de la mañana, cuando el termómetro marca treinta grados bajo cero, Bat-Erdene ya ha ordeñado a las yeguas. No habla mucho. Señala el horizonte blanco y dice una sola palabra: zud.»\n(Өглөөний зургаан цагт, хэм хасах гучин градус заахад Бат-Эрдэнэ гүүгээ саачихсан байна. Тэр их ярьдаггүй. Цагаан тэнгэрийн хаяаг заагаад ганцхан үг хэлнэ: зуд.)\n\nБулан: нэг санаа, хувийн дуу хоолой, гэнэтийн эхлэл, тодорхой байр суурь, уншигчийн сэтгэлд үлдэх сүүлчийн мөр. Ихэвчлэн 600–800 үг.",
      ),
    ],
    [
      ["el náufrago", "эль науфраго", "shipwrecked person", "хөлөг сүйрэгч"],
      ["la escena", "ла эсэна", "scene", "үзэгдэл"],
      ["ordeñar", "ордэньяр", "to milk", "саах"],
      ["la yegua", "ла еэгуа", "mare", "гүү"],
      ["el columnista", "эль колумниста", "columnist", "булангийн зохиогч"],
      ["el remate", "эль рэматэ", "final punch (of a text)", "төгсгөлийн цохилт"],
    ],
    [
      ["Bat-Erdene ya ha ordeñado a las yeguas.", "бат-эрдэнэ я а ордэньядо а лас еэгуас", "Бат-Эрдэнэ гүүгээ саачихсан байна."],
      ["Una buena crónica empieza con una escena.", "уна буэна кроника эмпиэса кон уна эсэна", "Сайн кроника үзэгдлээр эхэлдэг."],
      ["El remate de la columna fue memorable.", "эль рэматэ дэ ла колумна фуэ мэмораблэ", "Булангийн төгсгөл мартагдашгүй байв."],
    ],
    [
      ["A crónica uses…", "Кроника… хэрэглэдэг", ["literary tools to tell a true story", "only statistics", "fiction presented as fact", "only interviews"], 0],
      ["Relato de un náufrago is by…", "Relato de un náufrago-г… бичсэн", ["García Márquez", "Borges", "Bolaño", "Neruda"], 0],
      ["A column typically has…", "Булан ихэвчлэн… -тай", ["one idea and a personal voice", "ten unrelated topics", "no opinion", "only quotations"], 0],
      ["El remate is…", "El remate бол…", ["the final punch of a text", "the title", "the photo", "the author's name"], 0],
    ],
  ),
];

export const spanishC2Part3: Module[] = [
  mod(5, "retorica-y-oratoria", bi("Rhetoric and oratory", "Уран илтгэх урлаг"), bi("Rhetorical figures, great speeches, fallacies, writing a speech and spontaneous debate.", "Уран илэрхийллийн арга, агуу илтгэл, хуурмаг үндэслэл, илтгэл бичих, шууд мэтгэлцээн."), m5),
  mod(6, "periodismo-y-edicion", bi("Journalism and editing", "Сэтгүүл зүй ба редакторлол"), bi("Journalistic genres, headlines, style editing, style guides, the crónica and the column.", "Сэтгүүл зүйн төрөл, гарчиг, хэв маягийн засвар, гарын авлага, кроника ба булан."), m6),
];
