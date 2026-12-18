import type { Module } from "../types";
import { FL, mod, T } from "./french-common";

/* French — Upper Intermediate B2, modules 7–8 (debates; media comprehension). For Mongolian speakers. To be checked by a French teacher. */

const m7 = [
  FL(
    "fb2-debate-language",
    ["The language of debate", "Мэтгэлцээний хэл"],
    ["Stating a thesis, supporting it and challenging the other side.", "Үндсэн санаагаа илэрхийлж, дэмжиж, эсрэг талыг сорих."],
    16,
    [
      T(
        "Argumenter",
        "Үндэслэх",
        "Stating your position: Je suis fermement convaincu(e) que… Je défends l'idée selon laquelle… Ma position est claire : …\nSupporting: Prenons l'exemple de… Les chiffres montrent que… Il suffit de regarder… Comme le souligne (as … points out) le sociologue…\nChallenging: Permettez-moi de vous contredire. Ce raisonnement ne tient pas (doesn't hold up). Vous confondez deux choses. Où sont les preuves ? C'est une généralisation abusive.\nKeeping the floor: Laissez-moi finir, s'il vous plaît. Je n'ai pas terminé.\nCalming things down: Je crois que nous sommes d'accord sur l'essentiel. Revenons au sujet.",
        "Байр сууриа илэрхийлэх: Je suis fermement convaincu(e) que… (Би … гэдэгт бат итгэлтэй байна.) Je défends l'idée selon laquelle… (… гэсэн санааг хамгаалж байна.) Ma position est claire : …\нДэмжих: Prenons l'exemple de… (… -ийн жишээг авъя.) Les chiffres montrent que… (Тоо … -ийг харуулж байна.) Il suffit de regarder… (… -ийг харахад л хангалттай.) Comme le souligne le sociologue… (Социологчийн онцолсончлон…)\нСорих: Permettez-moi de vous contredire. (Таныг няцаахыг зөвшөөрнө үү.) Ce raisonnement ne tient pas. (Энэ үндэслэл тогтохгүй.) Vous confondez deux choses. (Та хоёр зүйлийг хольж байна.) Où sont les preuves ? (Нотлох баримт хаана байна?) C'est une généralisation abusive. (Энэ бол хэт ерөнхийлөл.)\нҮгээ хадгалах: Laissez-moi finir, s'il vous plaît. (Дуусгая.) Je n'ai pas terminé.\нТайвшруулах: Je crois que nous sommes d'accord sur l'essentiel. (Гол зүйл дээр санал нийлж байгаа гэж бодож байна.) Revenons au sujet. (Сэдэв рүүгээ эргэн оръё.)",
      ),
    ],
    [
      ["fermement", "фэрмөман", "firmly", "бат"],
      ["souligner", "сулинье", "to emphasise, point out", "онцлох"],
      ["contredire", "контрөдир", "to contradict", "няцаах"],
      ["le raisonnement", "лө рэзонман", "reasoning", "үндэслэл"],
      ["la preuve", "ла прөв", "proof, evidence", "нотлох баримт"],
      ["confondre", "конфондр", "to confuse, mix up", "андуурах, холих"],
    ],
    [
      ["Je défends l'idée selon laquelle l'éducation doit être gratuite.", "жө дэфан лидэ сөлон лакэль лэдюкасьон дуа этр гратюит", "I defend the idea that education must be free.", "Боловсрол үнэгүй байх ёстой гэсэн санааг би хамгаалж байна."],
      ["Ce raisonnement ne tient pas : vous confondez cause et conséquence.", "сө рэзонман нө тьен па : ву конфондэ коз э консэканс", "That reasoning doesn't hold: you're confusing cause and effect.", "Энэ үндэслэл тогтохгүй: та шалтгаан, үр дагаврыг хольж байна."],
      ["Laissez-moi finir, s'il vous plaît.", "лэсэ-муа финир, силь ву плэ", "Let me finish, please.", "Дуусгая, гуйя."],
    ],
    [
      ["“Ce raisonnement ne tient pas” means…", "“Ce raisonnement ne tient pas” гэдэг нь…", [["this reasoning doesn't hold up", "энэ үндэслэл тогтохгүй"], ["this reasoning is too long", "энэ үндэслэл хэт урт"], ["I don't hold this opinion", "би энэ бодолгүй"]], 0],
      ["To ask for evidence you say…", "Нотлох баримт шаардахдаа…", ["Où sont les preuves ?", "Où est la sortie ?", "Quelle heure est-il ?"], 0],
      ["“Revenons au sujet” is used to…", "“Revenons au sujet”-г… хэрэглэнэ", [["bring the debate back to the topic", "мэтгэлцээнийг сэдэв рүү буцаах"], ["end the meeting", "хурлыг хаах"], ["change the subject", "сэдэв солих"]], 0],
    ],
  ),
  FL(
    "fb2-counterarguments-and-nuance",
    ["Counterarguments and nuance", "Эсрэг үндэслэл ба нарийн ялгаа"],
    ["Concede, refute and nuance like a skilled debater.", "Чадварлаг мэтгэлцэгч шиг буулт хийх, няцаах, зөөлрүүлэх."],
    16,
    [
      T(
        "Concession + refutation",
        "Буулт + няцаалт",
        "A strong pattern: concede a point, then refute it.\n• Certes, …, mais… (Admittedly…, but…): Certes, la voiture électrique pollue moins, mais sa batterie pose problème.\n• Il est vrai que… Néanmoins…\n• On pourrait objecter que… Or (yet, now — logical)… : On pourrait objecter que c'est cher. Or, à long terme, c'est plus économique.\n• Contrairement à ce qu'on pense souvent, …\nNuancing: dans une certaine mesure (to some extent), en partie, plus ou moins, il faut nuancer, tout dépend de…, ce n'est pas si simple.\nAvoid absolute words (toujours, jamais, tout le monde) — they make arguments easy to attack.",
        "Хүчтэй загвар: нэг санааг хүлээн зөвшөөрч, дараа нь няцаах.\n• Certes, …, mais… (Мэдээж…, гэхдээ…): Certes, la voiture électrique pollue moins, mais sa batterie pose problème. (Мэдээж цахилгаан машин бага бохирдуулдаг, гэхдээ батерей нь асуудалтай.)\n• Il est vrai que… Néanmoins…\n• On pourrait objecter que… Or… (… гэж эсэргүүцэж болох юм. Гэтэл…): On pourrait objecter que c'est cher. Or, à long terme, c'est plus économique. (Үнэтэй гэж эсэргүүцэж болох юм. Гэтэл урт хугацаандаа илүү хэмнэлттэй.)\n• Contrairement à ce qu'on pense souvent, … (Олон хүний боддогоос ялгаатай нь…)\нЗөөлрүүлэх: dans une certaine mesure (тодорхой хэмжээнд), en partie (хэсэгчлэн), plus ou moins (их бага хэмжээгээр), il faut nuancer (нарийвчлах хэрэгтэй), tout dépend de… (бүх зүйл … -аас шалтгаална), ce n'est pas si simple (тийм энгийн биш).\нТуйлын үгсээс зайлсхий (toujours, jamais, tout le monde) — үндэслэлийг амархан довтлогдохоор болгодог.",
      ),
    ],
    [
      ["certes", "сэрт", "admittedly, certainly", "мэдээж"],
      ["objecter", "обжэктэ", "to object", "эсэргүүцэх"],
      ["or", "ор", "yet, now (logical)", "гэтэл"],
      ["nuancer", "нюансэ", "to qualify, nuance", "нарийвчлах"],
      ["dans une certaine mesure", "дан зүн сэртэн мөзюр", "to a certain extent", "тодорхой хэмжээнд"],
      ["contrairement à", "контрэрөман а", "contrary to", "… -аас ялгаатай нь"],
    ],
    [
      ["Certes, le télétravail est pratique, mais il isole les salariés.", "сэрт, лө тэлэтравай э практик, мэ иль изоль лэ салярье", "Admittedly, remote work is practical, but it isolates employees.", "Мэдээж зайнаас ажиллах нь тохиромжтой, гэхдээ ажилтныг тусгаарладаг."],
      ["Contrairement à ce qu'on pense, le désert de Gobi n'est pas tout en sable.", "контрэрөман а сө кон пэнс, лө дэзэр дө гоби нэ па ту тан сабль", "Contrary to what people think, the Gobi isn't all sand.", "Олон хүний боддогоос ялгаатай нь Говь бүхэлдээ элс биш."],
      ["Je suis d'accord dans une certaine mesure, mais il faut nuancer.", "жө сүи дакор дан зүн сэртэн мөзюр, мэ иль фо нюансэ", "I agree to a certain extent, but it needs qualifying.", "Тодорхой хэмжээнд санал нийлж байна, гэхдээ нарийвчлах хэрэгтэй."],
    ],
    [
      ["“Certes…, mais…” is used to…", "“Certes…, mais…”-г… хэрэглэнэ", [["concede a point and then refute it", "санааг хүлээн зөвшөөрч, дараа нь няцаах"], ["list examples", "жишээ жагсаах"], ["conclude", "дүгнэх"]], 0],
      ["In argumentation, “or” means…", "Үндэслэлд “or” гэдэг нь…", [["yet / now (introducing a decisive fact)", "гэтэл (шийдвэрлэх баримт оруулах)"], ["gold", "алт"], ["or (alternative)", "эсвэл"]], 0],
      ["Why avoid words like “toujours” and “jamais” in a debate?", "Мэтгэлцээнд яагаад “toujours”, “jamais” гэх мэт үгээс зайлсхийх вэ?", [["they make arguments easy to attack", "үндэслэлийг амархан довтлогдохоор болгодог"], ["they are informal", "ярианы үг учраас"], ["they are hard to pronounce", "дуудахад хэцүү учраас"]], 0],
    ],
  ),
  FL(
    "fb2-persuasion-techniques",
    ["Persuasion techniques", "Итгүүлэх арга"],
    ["Rhetorical questions, emphasis with c'est… qui, and appeals to the audience.", "Риторик асуулт, c'est… qui-гээр онцлох, сонсогчдод хандах."],
    14,
    [
      T(
        "Convaincre et persuader",
        "Итгүүлэх, ятгах",
        "French distinguishes convaincre (to convince with reason) and persuader (to persuade with emotion).\n• Rhetorical questions: Peut-on vraiment accepter que… ? Qui n'a jamais rêvé de… ?\n• Emphasis (mise en relief): C'est l'éducation qui changera le pays. Ce qui me choque, c'est… Ce dont nous avons besoin, c'est…\n• Rule of three: Il faut agir vite, agir ensemble, agir maintenant.\n• Including the audience: Nous savons tous que… Imaginez un instant…\n• Strong adverbs: absolument, incontestablement, sans aucun doute.\nBe aware of manipulation: false dilemmas (soit… soit…), appeals to fear, and attacks on the person (les attaques ad hominem).",
        "Франц хэл convaincre (оюун ухаанаар итгүүлэх), persuader (сэтгэл хөдлөлөөр ятгах) хоёрыг ялгадаг.\n• Риторик асуулт: Peut-on vraiment accepter que… ? (… -ийг үнэхээр зөвшөөрч болох уу?) Qui n'a jamais rêvé de… ? (… -ийг хэн мөрөөдөж байгаагүй вэ?)\n• Онцлох (mise en relief): C'est l'éducation qui changera le pays. (Улс орныг боловсрол л өөрчилнө.) Ce qui me choque, c'est… (Намайг цочирдуулж буй зүйл бол…) Ce dont nous avons besoin, c'est… (Бидэнд хэрэгтэй зүйл бол…)\n• Гурвын дүрэм: Il faut agir vite, agir ensemble, agir maintenant. (Хурдан, хамтдаа, одоо үйлдэх хэрэгтэй.)\n• Сонсогчдыг оролцуулах: Nous savons tous que… (Бид бүгд мэднэ…) Imaginez un instant… (Түр төсөөлөөд үз…)\n• Хүчтэй дайвар үг: absolument, incontestablement (маргаангүй), sans aucun doute.\нМанипуляциас болгоомжил: хуурамч сонголт (soit… soit…), айдсанд хандах, хүнийг дайрах (les attaques ad hominem).",
      ),
    ],
    [
      ["convaincre", "конвэнкр", "to convince (by reason)", "итгүүлэх"],
      ["persuader", "пэрсюадэ", "to persuade (by emotion)", "ятгах"],
      ["la mise en relief", "ла миз ан рөльеф", "emphasis, highlighting", "онцлох"],
      ["incontestablement", "энконтэстаблөман", "indisputably", "маргаангүй"],
      ["agir", "ажир", "to act", "үйлдэх"],
      ["la manipulation", "ла манипюласьон", "manipulation", "манипуляци"],
    ],
    [
      ["C'est la jeunesse qui construira l'avenir.", "сэ ла жөнэс ки конструира лавөнир", "It's the young who will build the future.", "Ирээдүйг залуучууд л бүтээнэ."],
      ["Ce dont nous avons besoin, c'est de courage.", "сө дон ну завон бөзуэн, сэ дө куранж", "What we need is courage.", "Бидэнд хэрэгтэй зүйл бол зориг."],
      ["Imaginez un instant une ville sans voitures.", "имажинэ эн нэнстан үн виль сан вуатүр", "Imagine for a moment a city without cars.", "Машингүй хотыг түр төсөөлөөд үз."],
    ],
    [
      ["“C'est le prix qui me dérange” is an example of…", "“C'est le prix qui me dérange” бол… -ийн жишээ", [["emphasis (mise en relief)", "онцлох (mise en relief)"], ["a rhetorical question", "риторик асуулт"], ["the passive", "үйлдэгдэх хэв"]], 0],
      ["“persuader” appeals mainly to…", "“persuader” гол төлөв… -д ханддаг", [["emotion", "сэтгэл хөдлөл"], ["statistics", "статистик"], ["the law", "хууль"]], 0],
      ["An “attaque ad hominem” attacks…", "“attaque ad hominem” нь… -ийг дайрдаг", [["the person rather than the argument", "үндэслэл биш хүнийг"], ["the statistics", "статистикийг"], ["the audience", "сонсогчдыг"]], 0],
    ],
  ),
  FL(
    "fb2-debate-ai-and-work",
    ["Conversation: will AI take our jobs?", "Яриа: хиймэл оюун бидний ажлыг авах уу?"],
    ["A radio debate between an economist and a trade unionist.", "Эдийн засагч, үйлдвэрчний эвлэлийн төлөөлөгч хоёрын радио мэтгэлцээн."],
    18,
    [
      T(
        "Le débat",
        "Мэтгэлцээн",
        "Animatrice : L'intelligence artificielle va-t-elle supprimer nos emplois ? Madame Duval, vous êtes économiste.\nÉconomiste : Je ne crois pas qu'il faille avoir peur. Certes, certains métiers vont disparaître, mais l'histoire montre que chaque révolution technologique a créé plus d'emplois qu'elle n'en a détruit.\nSyndicaliste : Permettez-moi de vous contredire. Ce raisonnement ne tient plus : cette fois, ce sont aussi les métiers qualifiés qui sont menacés — traducteurs, comptables, juristes…\nÉconomiste : Il faut nuancer. L'IA remplace des tâches, pas des métiers entiers. Un comptable qui utilise l'IA sera plus productif.\nSyndicaliste : Plus productif… ou moins nombreux ! Ce dont nous avons besoin, c'est d'une vraie politique de formation, pour que personne ne soit laissé de côté.\nÉconomiste : Là-dessus, nous sommes d'accord.",
        "Хөтлөгч: Хиймэл оюун бидний ажлын байрыг устгах уу? Хатагтай Дюваль, та эдийн засагч.\нЭдийн засагч: Айх хэрэгтэй гэж бодохгүй байна. Мэдээж зарим мэргэжил алга болно, гэхдээ түүх харуулдаг: технологийн хувьсгал бүр устгаснаасаа илүү ажлын байр бий болгосон.\нҮйлдвэрчний эвлэлийн төлөөлөгч: Таныг няцаахыг зөвшөөрнө үү. Энэ үндэслэл одоо тогтохгүй: энэ удаа мэргэшсэн мэргэжлүүд ч бас заналхийлэлд байна — орчуулагч, нягтлан, хуульч…\нЭдийн засагч: Нарийвчлах хэрэгтэй. Хиймэл оюун бүхэл мэргэжлийг биш, ажлын даалгаврыг орлодог. Хиймэл оюун ашигладаг нягтлан илүү бүтээмжтэй болно.\нҮЭ-ийн төлөөлөгч: Илүү бүтээмжтэй… эсвэл цөөн тоотой! Бидэнд хэрэгтэй зүйл бол хэнийг ч хоцроохгүйн тулд жинхэнэ сургалтын бодлого.\нЭдийн засагч: Энэ дээр бид санал нийлж байна.",
      ),
    ],
    [
      ["supprimer", "сюпримэ", "to eliminate, cut", "устгах, цомхотгох"],
      ["l'emploi (m)", "ланплуа", "job, employment", "ажлын байр"],
      ["le syndicaliste", "лө сэндикалист", "trade unionist", "үйлдвэрчний эвлэлийн төлөөлөгч"],
      ["menacé(e)", "мөнасэ", "threatened", "заналхийлэлд орсон"],
      ["la tâche", "ла таш", "task", "даалгавар"],
      ["laisser de côté", "лэсэ дө котэ", "to leave behind", "хоцроох"],
    ],
    [
      ["Je ne crois pas qu'il faille avoir peur.", "жө нө круа па киль фай авуар пөр", "I don't think we need to be afraid.", "Айх хэрэгтэй гэж бодохгүй байна."],
      ["L'IA remplace des tâches, pas des métiers entiers.", "лиа рамплас дэ таш, па дэ мэтье антье", "AI replaces tasks, not whole jobs.", "Хиймэл оюун бүхэл мэргэжлийг биш, даалгаврыг орлодог."],
      ["Il faut que personne ne soit laissé de côté.", "иль фо кө пэрсон нө суа лэсэ дө котэ", "No one must be left behind.", "Хэнийг ч хоцроож болохгүй."],
    ],
    [
      ["What is the economist's main argument?", "Эдийн засагчийн гол үндэслэл юу вэ?", [["past technological revolutions created more jobs than they destroyed", "өмнөх технологийн хувьсгалууд устгаснаасаа илүү ажлын байр бий болгосон"], ["AI is too expensive", "хиймэл оюун хэт үнэтэй"], ["AI doesn't work", "хиймэл оюун ажилладаггүй"]], 0],
      ["What is new “this time”, according to the trade unionist?", "Үйлдвэрчний эвлэлийн төлөөлөгчийн үзэж буйгаар «энэ удаа» юу шинэ вэ?", [["skilled jobs are also threatened", "мэргэшсэн ажил ч заналхийлэлд байна"], ["factories are closing", "үйлдвэрүүд хаагдаж байна"], ["salaries are rising", "цалин өсөж байна"]], 0],
      ["“qu'il faille” is the subjunctive of…", "“qu'il faille” бол… -ийн subjonctif", ["falloir", "faillir", "faire"], 0],
      ["On what do they finally agree?", "Тэд эцэст нь юун дээр санал нийлсэн бэ?", [["the need for a real training policy", "жинхэнэ сургалтын бодлогын хэрэгцээ"], ["banning AI", "хиймэл оюуныг хориглох"], ["working fewer hours", "цөөн цаг ажиллах"]], 0],
    ],
  ),
  FL(
    "fb2-listening-radio-debate-strategies",
    ["Listening strategies for debates and radio", "Мэтгэлцээн, радио сонсох стратеги"],
    ["Follow fast speech: key words, connectors and who thinks what.", "Хурдан яриаг дагах: гол үгс, холбоос, хэн юу бодож байгаа."],
    14,
    [
      T(
        "How to listen",
        "Хэрхэн сонсох вэ",
        "1. Before listening: read the title, guess the vocabulary. Who is speaking? What is their role?\n2. Listen for connectors — they announce the direction: mais, pourtant, certes (a turn is coming), donc, c'est pourquoi (a conclusion), d'abord, ensuite (a list).\n3. Note positions, not every word: draw two columns, pour / contre.\n4. Watch for stress and repetition: what a speaker repeats is their main idea.\n5. Accept that you won't understand 100 %. At B2, aim to understand the main arguments and the speakers' attitudes.\nGood practice sources: France Culture (debates), France Inter « Le Téléphone sonne », RFI, TV5Monde « 7 jours sur la planète ».",
        "1. Сонсохоос өмнө: гарчгийг уншиж, үгсийг таамагла. Хэн ярьж байна? Түүний үүрэг юу вэ?\n2. Холбоос сонс — тэд чиглэлийг зарладаг: mais, pourtant, certes (эргэлт ирж байна), donc, c'est pourquoi (дүгнэлт), d'abord, ensuite (жагсаалт).\n3. Үг бүрийг биш, байр суурийг тэмдэглэ: pour / contre гэсэн хоёр багана зур.\n4. Өргөлт, давталтад анхаар: илтгэгчийн давтаж буй зүйл бол түүний гол санаа.\n5. 100 % ойлгохгүй гэдгийг хүлээн зөвшөөр. B2 түвшинд гол үндэслэл, илтгэгчдийн хандлагыг ойлгохыг зорь.\нДадлагын сайн эх сурвалж: France Culture (мэтгэлцээн), France Inter « Le Téléphone sonne », RFI, TV5Monde « 7 jours sur la planète ».",
      ),
    ],
    [
      ["l'auditeur / l'auditrice", "лодитөр / лодитрис", "listener", "сонсогч"],
      ["l'émission (f)", "лэмисьон", "programme, broadcast", "нэвтрүүлэг"],
      ["l'animateur / l'animatrice", "ланиматөр / ланиматрис", "host, presenter", "хөтлөгч"],
      ["l'invité(e)", "лэнвитэ", "guest", "зочин"],
      ["pour / contre", "пур / контр", "for / against", "дэмжих / эсэргүүцэх"],
      ["le point de vue", "лө пуэн дө вү", "viewpoint", "үзэл бодол"],
    ],
    [
      ["Dans cette émission, les auditeurs peuvent poser leurs questions.", "дан сэт эмисьон, лэ зодитөр пөв позэ лөр кэстьон", "In this programme, listeners can ask their questions.", "Энэ нэвтрүүлэгт сонсогчид асуултаа тавьж болно."],
      ["Notre invitée est spécialiste de l'Asie centrale.", "нотр энвитэ э спэсьялист дө лази сантраль", "Our guest is a specialist in Central Asia.", "Манай зочин Төв Азийн мэргэжилтэн."],
      ["Notez les arguments pour et contre.", "нотэ лэ заргюман пур э контр", "Note the arguments for and against.", "Дэмжих, эсэргүүцэх үндэслэлүүдийг тэмдэглэ."],
    ],
    [
      ["Hearing “certes” announces…", "“certes”-ийг сонсох нь… -ийг зарладаг", [["a concession, then a turn (mais)", "буулт, дараа нь эргэлт (mais)"], ["a conclusion", "дүгнэлт"], ["a joke", "хошигнол"]], 0],
      ["At B2, the realistic goal is to understand…", "B2 түвшинд бодит зорилго нь… ойлгох", [["the main arguments and attitudes", "гол үндэслэл, хандлагыг"], ["every single word", "үг бүрийг"], ["only the numbers", "зөвхөн тоог"]], 0],
      ["“l'animatrice” is…", "“l'animatrice” бол…", [["the (female) host", "хөтлөгч (эм)"], ["an animal doctor", "малын эмч"], ["a cartoonist", "хүүхэлдэйн киноны зураач"]], 0],
    ],
  ),
];

const m8 = [
  FL(
    "fb2-radio-news",
    ["Understanding the radio news", "Радио мэдээ ойлгох"],
    ["The structure and typical vocabulary of a French news bulletin.", "Францын мэдээний бүтэц ба түгээмэл үгс."],
    16,
    [
      T(
        "Le journal de 8 heures",
        "8 цагийн мэдээ",
        "Listen to the examples first, then read.\n\nIl est 8 heures, voici les titres de l'actualité.\nPolitique : le Premier ministre a présenté hier soir son projet de réforme des retraites ; les syndicats appellent à une journée de mobilisation jeudi.\nInternational : le président français est arrivé ce matin à Oulan-Bator pour une visite officielle de deux jours, centrée sur l'énergie et les minerais critiques.\nSociété : la canicule se poursuit dans le sud du pays ; 34 départements sont placés en vigilance orange.\nSport : victoire de l'équipe de France de judo aux championnats d'Europe.\nTypical features: present tense and passé composé, nominalisation, numbers and places first, the conditional for unconfirmed facts.",
        "Эхлээд жишээнүүдийг сонсоод дараа нь унш.\n\n8 цаг боллоо, мэдээний гол сэдвүүд.\нУлс төр: Ерөнхий сайд өчигдөр орой тэтгэврийн шинэчлэлийн төслөө танилцуулав; үйлдвэрчний эвлэлүүд пүрэв гарагт жагсаалд уриалж байна.\нОлон улс: Францын ерөнхийлөгч эрчим хүч, чухал ашигт малтмалд төвлөрсөн хоёр өдрийн албан ёсны айлчлал хийхээр өнөө өглөө Улаанбаатарт хүрэлцэн ирэв.\нНийгэм: улсын өмнөд хэсэгт халуун давалгаа үргэлжилж байна; 34 департаментад улбар шар түвшний сэрэмжлүүлэг зарлав.\нСпорт: Францын жүдогийн шигшээ баг Европын аварга шалгаруулах тэмцээнд ялалт байгуулав.\нОнцлог: одоо цаг ба passé composé, нэршүүлэлт, тоо ба газрыг эхэнд, батлагдаагүй баримтад нөхцөлт хэв.",
      ),
    ],
    [
      ["l'actualité (f)", "лактюалитэ", "current affairs, news", "цаг үеийн мэдээ"],
      ["la réforme des retraites", "ла рэформ дэ рөтрэт", "pension reform", "тэтгэврийн шинэчлэл"],
      ["la mobilisation", "ла мобилизасьон", "protest action, mobilisation", "жагсаал, хөдөлгөөн"],
      ["la canicule", "ла каникюль", "heatwave", "халуун давалгаа"],
      ["la vigilance orange", "ла вижиланс оранж", "orange (amber) alert", "улбар шар сэрэмжлүүлэг"],
      ["les minerais critiques", "лэ минэрэ критик", "critical minerals", "чухал ашигт малтмал"],
    ],
    [
      ["Voici les titres de l'actualité.", "вуаси лэ титр дө лактюалитэ", "Here are the news headlines.", "Мэдээний гол сэдвүүд."],
      ["Les syndicats appellent à une journée de mobilisation.", "лэ сэндика апэль а үн журнэ дө мобилизасьон", "The unions are calling for a day of protest.", "Үйлдвэрчний эвлэлүүд жагсаалын өдөрт уриалж байна."],
      ["La canicule se poursuit dans le sud du pays.", "ла каникюль сө пурсюи дан лө сюд дү пэи", "The heatwave continues in the south of the country.", "Улсын өмнөд хэсэгт халуун давалгаа үргэлжилж байна."],
    ],
    [
      ["Why is the French president in Ulaanbaatar?", "Францын ерөнхийлөгч Улаанбаатарт яагаад байна вэ?", [["an official visit on energy and critical minerals", "эрчим хүч, чухал ашигт малтмалын албан айлчлал"], ["a judo championship", "жүдогийн аварга шалгаруулах тэмцээн"], ["a holiday", "амралт"]], 0],
      ["“la canicule” is…", "“la canicule” бол…", [["a heatwave", "халуун давалгаа"], ["a dog show", "нохойн үзэсгэлэн"], ["a canal", "суваг"]], 0],
      ["What are the unions doing?", "Үйлдвэрчний эвлэлүүд юу хийж байна вэ?", [["calling for a day of protest on Thursday", "пүрэв гарагт жагсаалд уриалж байна"], ["signing the reform", "шинэчлэлд гарын үсэг зурж байна"], ["going on holiday", "амралтаа авч байна"]], 0],
    ],
  ),
  FL(
    "fb2-press-article-analysis",
    ["Analysing a press article", "Хэвлэлийн нийтлэлд дүн шинжилгээ хийх"],
    ["Headline, chapô, body, quotes: how a French article is built.", "Гарчиг, chapô, үндсэн хэсэг, иш татах: франц нийтлэл хэрхэн бүтдэг вэ."],
    16,
    [
      T(
        "Anatomy of an article",
        "Нийтлэлийн бүтэц",
        "• le titre (headline), often nominal or a play on words.\n• le chapô (standfirst): a short bold paragraph summarising the article — read it first.\n• le corps de l'article: from the most important to the least (the inverted pyramid).\n• les intertitres (subheadings), les citations (quotes) introduced by verbs like affirmer, estimer (to consider), déplorer (to deplore), reconnaître, se féliciter de (to welcome).\n• Article types: la brève (short news item), le reportage, l'enquête (investigation), l'éditorial (opinion of the paper), la tribune (opinion piece by an outside author), la chronique (regular column).\nAsk yourself: Qui parle ? Est-ce un fait ou une opinion ? Quelles sources ?",
        "• le titre (гарчиг), ихэвчлэн нэр үгийн хэлбэртэй эсвэл үгийн тоглоом.\n• le chapô: нийтлэлийг товчлон хураасан тод богино догол мөр — эхэлж унш.\n• le corps de l'article: хамгийн чухлаас хамгийн бага чухал руу (урвуу пирамид).\n• les intertitres (дэд гарчиг), les citations (ишлэл) — affirmer (батлах), estimer (үзэх), déplorer (харамсах), reconnaître (хүлээн зөвшөөрөх), se féliciter de (баярлах) зэрэг үйл үгээр оруулна.\n• Нийтлэлийн төрөл: la brève (богино мэдээ), le reportage (сурвалжлага), l'enquête (эрэн сурвалжлага), l'éditorial (сонины байр суурь), la tribune (гадны зохиогчийн нийтлэл), la chronique (байнгын булан).\нӨөрөөсөө асуу: Хэн ярьж байна? Баримт уу, үзэл бодол уу? Ямар эх сурвалж вэ?",
      ),
    ],
    [
      ["le chapô", "лө шапо", "standfirst, lead paragraph", "оршил догол мөр"],
      ["la citation", "ла ситасьон", "quotation", "ишлэл"],
      ["l'enquête (f)", "ланкэт", "investigation", "эрэн сурвалжлага"],
      ["la tribune", "ла трибюн", "opinion piece", "үзэл бодлын нийтлэл"],
      ["estimer", "эстимэ", "to consider, believe", "үзэх"],
      ["déplorer", "дэплорэ", "to deplore, regret", "харамсах"],
    ],
    [
      ["Le ministre estime que la réforme est indispensable.", "лө министр эстим кө ла рэформ э тэндиспансабль", "The minister considers the reform essential.", "Сайд шинэчлэлийг зайлшгүй гэж үзэж байна."],
      ["L'association déplore le manque de moyens.", "лассосьясьон дэплор лө манк дө муайэн", "The association deplores the lack of resources.", "Холбоо хөрөнгө дутмаг байгаад харамсаж байна."],
      ["Lisez d'abord le chapô : il résume l'article.", "лизэ дабор лө шапо : иль рэзюм лартикль", "Read the standfirst first: it summarises the article.", "Эхлээд оршил догол мөрийг унш: тэр нийтлэлийг хураана."],
    ],
    [
      ["“la tribune” is…", "“la tribune” бол…", [["an opinion piece by an outside author", "гадны зохиогчийн үзэл бодлын нийтлэл"], ["a short news item", "богино мэдээ"], ["the front page", "нүүр хуудас"]], 0],
      ["The inverted pyramid means…", "Урвуу пирамид гэдэг нь…", [["most important information first", "хамгийн чухал мэдээлэл эхэнд"], ["the conclusion first, then the title", "дүгнэлт эхэнд, дараа нь гарчиг"], ["the article is triangular", "нийтлэл гурвалжин хэлбэртэй"]], 0],
      ["“se féliciter de” means…", "“se féliciter de” гэдэг нь…", [["to welcome, be pleased about", "баярлах, сэтгэл хангалуун байх"], ["to congratulate yourself on your birthday", "өөрийгөө төрсөн өдрөөр нь баярлуулах"], ["to complain", "гомдоллох"]], 0],
    ],
  ),
  FL(
    "fb2-interviews-and-portraits",
    ["Reading: an interview with a Mongolian throat singer", "Уншлага: монгол хөөмийчтэй хийсэн ярилцлага"],
    ["A magazine interview: questions, answers and the interviewer's framing.", "Сэтгүүлийн ярилцлага: асуулт, хариулт ба сэтгүүлчийн хүрээлэл."],
    16,
    [
      T(
        "« Le khöömii, c'est le souffle de la steppe »",
        "«Хөөмий бол талын амьсгал»",
        "Il a joué à la Philharmonie de Paris et au festival des Vieilles Charrues. À 31 ans, Erdenebat fait découvrir le khöömii, le chant diphonique mongol inscrit au patrimoine immatériel de l'UNESCO, au public français.\n— Comment avez-vous appris le khöömii ?\n— Dans la province de Khovd, où je suis né. Mon oncle chantait en gardant les chevaux. Enfant, j'essayais d'imiter le vent et la rivière, comme lui.\n— Le public français comprend-il cette musique ?\n— Au début, les gens sont surpris : ils n'arrivent pas à croire qu'une seule personne produise deux sons à la fois ! Mais très vite, ils ferment les yeux et voyagent. La musique n'a pas besoin de traduction.\n— Quels sont vos projets ?\n— J'aimerais enregistrer un album avec des musiciens bretons. Il y a des ressemblances étonnantes entre nos chants.",
        "Тэр Парисын Филармони болон Вьей Шаррю наадамд тоглосон. 31 настай Эрдэнэбат ЮНЕСКО-гийн биет бус өвд бүртгэгдсэн монгол хоолойн урлаг болох хөөмийг франц үзэгчдэд таниулж байна.\n— Та хөөмийг хэрхэн сурсан бэ?\n— Төрсөн нутаг Ховд аймагтаа. Авга ах маань адуу хариулахдаа дуулдаг байсан. Багадаа би түүн шиг салхи, голын дууг дууриахыг оролддог байсан.\n— Франц үзэгчид энэ хөгжмийг ойлгодог уу?\n— Эхэндээ хүмүүс гайхдаг: нэг хүн хоёр дууг зэрэг гаргаж чадна гэдэгт итгэж чаддаггүй! Гэвч удалгүй нүдээ аниад аялж эхэлдэг. Хөгжимд орчуулга хэрэггүй.\n— Ямар төлөвлөгөөтэй байна вэ?\n— Бретань хөгжимчидтэй цомог бичүүлмээр байна. Бидний дуунуудын хооронд гайхалтай төстэй тал бий.",
      ),
    ],
    [
      ["le chant diphonique", "лө шан дифоник", "overtone (throat) singing", "хөөмий"],
      ["le patrimoine immatériel", "лө патримуан иматэрьель", "intangible heritage", "биет бус өв"],
      ["le souffle", "лө суфль", "breath", "амьсгал"],
      ["enregistrer", "анрөжистрэ", "to record", "бичүүлэх"],
      ["la ressemblance", "ла рөсамбланс", "similarity", "төстэй тал"],
      ["faire découvrir", "фэр дэкуврир", "to introduce (someone to)", "таниулах"],
    ],
    [
      ["Mon oncle chantait en gardant les chevaux.", "мон нонкль шантэ ан гардан лэ шөво", "My uncle used to sing while watching the horses.", "Авга ах маань адуу хариулангаа дуулдаг байсан."],
      ["Ils n'arrivent pas à croire qu'une seule personne produise deux sons.", "иль нарив па а круар кюн сөль пэрсон продюиз дө сон", "They can't believe one person can produce two sounds.", "Нэг хүн хоёр дуу гаргаж чадна гэдэгт тэд итгэж чаддаггүй."],
      ["La musique n'a pas besoin de traduction.", "ла мюзик на па бөзуэн дө традюксьон", "Music needs no translation.", "Хөгжимд орчуулга хэрэггүй."],
    ],
    [
      ["Where did Erdenebat learn khöömii?", "Эрдэнэбат хөөмийг хаана сурсан бэ?", [["in Khovd province, from his uncle", "Ховд аймагт, авга ахаасаа"], ["at a Paris conservatory", "Парисын консерваторид"], ["in Brittany", "Бретаньд"]], 0],
      ["Why is the French public surprised at first?", "Франц үзэгчид эхэндээ яагаад гайхдаг вэ?", [["one person produces two sounds at once", "нэг хүн хоёр дууг зэрэг гаргадаг"], ["the songs are very long", "дуунууд маш урт"], ["the singer speaks French", "дуучин франц хэлээр ярьдаг"]], 0],
      ["“produise” is in the subjunctive because…", "“produise” subjonctif-т байгаа нь…", [["it follows a negative belief (ils n'arrivent pas à croire que)", "үгүйсгэсэн итгэлийн дараа (ils n'arrivent pas à croire que)"], ["it is in the past", "өнгөрсөн цагт учраас"], ["it follows quand", "quand-ийн дараа учраас"]], 0],
      ["What is his next project?", "Түүний дараагийн төсөл юу вэ?", [["an album with Breton musicians", "Бретань хөгжимчидтэй цомог"], ["a tour in Japan", "Японд аялан тоглолт"], ["teaching in Khovd", "Ховдод багшлах"]], 0],
    ],
  ),
  FL(
    "fb2-film-and-series",
    ["French cinema and series", "Францын кино ба цуврал"],
    ["Talking about films, and the vocabulary of reviews.", "Киноны тухай ярих, шүүмжийн үгс."],
    14,
    [
      T(
        "Parler d'un film",
        "Киноны тухай ярих",
        "Vocabulary: le réalisateur / la réalisatrice (director), le scénario (script), l'intrigue (plot), le personnage principal, l'interprétation (acting), la bande-annonce (trailer), la bande originale (soundtrack), en version originale sous-titrée (VOST), le dénouement (ending), le rebondissement (twist).\nGenres: le drame, la comédie, le polar (crime film), le film d'animation, le documentaire, le film d'auteur (art-house).\nJudging: Le film est bouleversant (deeply moving) / captivant / poignant / décevant / bourré de clichés (full of clichés). Les acteurs jouent juste (act convincingly). On s'ennuie un peu au milieu.\nFrench series learners like: « Dix pour cent » (Call My Agent!), « Lupin », « Le Bureau des légendes ». Use French subtitles, not English ones.",
        "Үгс: le réalisateur / la réalisatrice (найруулагч), le scénario (зохиол), l'intrigue (үйл явдал), le personnage principal (гол дүр), l'interprétation (жүжиглэлт), la bande-annonce (трейлер), la bande originale (киноны хөгжим), en version originale sous-titrée (VOST, эх хэлээр хадмалтай), le dénouement (төгсгөл), le rebondissement (гэнэтийн эргэлт).\нТөрөл: le drame, la comédie, le polar (гэмт хэргийн кино), le film d'animation (хүүхэлдэйн), le documentaire (баримтат), le film d'auteur (авторын кино).\нҮнэлэх: Le film est bouleversant (сэтгэл догдлуулам) / captivant (татах чадвартай) / poignant (зүрх шимшрүүлэм) / décevant / bourré de clichés (хэвшмэл зүйлээр дүүрэн). Les acteurs jouent juste. (Жүжигчид үнэмшилтэй тоглодог.) On s'ennuie un peu au milieu. (Дунд хэсэгт бага зэрэг уйддаг.)\нСуралцагчдын дуртай франц цувралууд: « Dix pour cent », « Lupin », « Le Bureau des légendes ». Англи биш франц хадмал ашигла.",
      ),
    ],
    [
      ["le réalisateur", "лө рэализатөр", "film director", "найруулагч"],
      ["l'intrigue (f)", "лэнтриг", "plot", "үйл явдал"],
      ["la bande-annonce", "ла банд-анонс", "trailer", "трейлер"],
      ["le polar", "лө полар", "crime film / novel", "гэмт хэргийн кино"],
      ["bouleversant(e)", "булвэрсан(т)", "deeply moving", "сэтгэл догдлуулам"],
      ["le rebondissement", "лө рөбондисман", "plot twist", "гэнэтийн эргэлт"],
    ],
    [
      ["J'ai vu ce film en VOST, c'était bouleversant.", "жэ вү сө фильм ан вэ-о-эс-тэ, сэтэ булвэрсан", "I saw this film in the original with subtitles; it was deeply moving.", "Энэ киног эх хэлээр нь хадмалтай үзсэн, сэтгэл догдлуулам байлаа."],
      ["L'intrigue est captivante, avec plein de rebondissements.", "лэнтриг э каптивант, авэк плэн дө рөбондисман", "The plot is gripping, with lots of twists.", "Үйл явдал нь татах чадвартай, гэнэтийн эргэлт ихтэй."],
      ["Les acteurs jouent juste, mais la fin est décevante.", "лэ зактөр жу жюст, мэ ла фэн э дэсөвант", "The actors are convincing, but the ending is disappointing.", "Жүжигчид үнэмшилтэй тоглодог ч төгсгөл нь сэтгэл дундуур."],
    ],
    [
      ["“VOST” means…", "“VOST” гэдэг нь…", [["original version with subtitles", "эх хэлээр хадмалтай"], ["dubbed into French", "франц хэлээр хөрвүүлсэн"], ["silent film", "дуугүй кино"]], 0],
      ["“un polar” is…", "“un polar” бол…", [["a crime film or novel", "гэмт хэргийн кино эсвэл роман"], ["a film about the North Pole", "Хойд туйлын тухай кино"], ["a documentary", "баримтат кино"]], 0],
      ["“Les acteurs jouent juste” means…", "“Les acteurs jouent juste” гэдэг нь…", [["the actors are convincing", "жүжигчид үнэмшилтэй тоглодог"], ["the actors only just play", "жүжигчид арай л тоглодог"], ["the actors play fair", "жүжигчид шударга тоглодог"]], 0],
    ],
  ),
  FL(
    "fb2-online-media-and-fake-news",
    ["Online media and fake news", "Онлайн хэвлэл ба худал мэдээ"],
    ["Checking sources and the vocabulary of misinformation.", "Эх сурвалж шалгах ба ташаа мэдээллийн үгс."],
    14,
    [
      T(
        "S'informer en ligne",
        "Онлайнаар мэдээлэл авах",
        "Vocabulary: une infox (official French for fake news) / une fake news, la désinformation, une rumeur, un canular (hoax), le complotisme (conspiracy thinking), vérifier une source, recouper (to cross-check), le fact-checking (la vérification des faits), un site fiable / douteux (reliable / dubious), l'algorithme, la bulle de filtres (filter bubble).\nFrench fact-checking services: AFP Factuel, Les Décodeurs (Le Monde), Libération CheckNews.\nCheck: Qui est l'auteur ? Quelle est la date ? D'autres médias en parlent-ils ? L'image a-t-elle été sortie de son contexte ? Le titre est-il trop sensationnel ?",
        "Үгс: une infox (худал мэдээний албан франц үг) / une fake news, la désinformation (ташаа мэдээлэл), une rumeur (цуурхал), un canular (хуурамч явдал), le complotisme (хуйвалдааны онол), vérifier une source (эх сурвалж шалгах), recouper (давхар шалгах), le fact-checking (la vérification des faits — баримт шалгах), un site fiable / douteux (найдвартай / эргэлзээтэй сайт), l'algorithme, la bulle de filtres (шүүлтүүрийн бөмбөлөг).\нФранцын баримт шалгах үйлчилгээ: AFP Factuel, Les Décodeurs (Le Monde), Libération CheckNews.\нШалга: Зохиогч хэн бэ? Огноо нь хэзээ вэ? Бусад хэвлэл энэ талаар ярьж байна уу? Зургийг агуулгаас нь салгасан уу? Гарчиг нь хэт шуугиантай юу?",
      ),
    ],
    [
      ["l'infox (f)", "лэнфокс", "fake news", "худал мэдээ"],
      ["la rumeur", "ла рюмөр", "rumour", "цуурхал"],
      ["recouper", "рөкупэ", "to cross-check", "давхар шалгах"],
      ["fiable", "фиябль", "reliable", "найдвартай"],
      ["douteux / douteuse", "дутө / дутөз", "dubious", "эргэлзээтэй"],
      ["sortir de son contexte", "сортир дө сон контэкст", "to take out of context", "агуулгаас нь салгах"],
    ],
    [
      ["Avant de partager une information, il faut la recouper.", "аван дө партажэ үн нэнформасьон, иль фо ла рөкупэ", "Before sharing information, you should cross-check it.", "Мэдээлэл хуваалцахаасаа өмнө давхар шалгах хэрэгтэй."],
      ["Cette photo a été sortie de son contexte.", "сэт фото а этэ сорти дө сон контэкст", "This photo was taken out of context.", "Энэ зургийг агуулгаас нь салгасан."],
      ["Ce site n'est pas fiable, ses sources sont douteuses.", "сө сит нэ па фиябль, сэ сурс сон дутөз", "This site isn't reliable; its sources are dubious.", "Энэ сайт найдвартай биш, эх сурвалж нь эргэлзээтэй."],
    ],
    [
      ["The official French word for “fake news” is…", "“fake news”-ийн албан ёсны франц үг…", ["une infox", "un canular", "une brève"], 0],
      ["“recouper” means…", "“recouper” гэдэг нь…", [["to cross-check", "давхар шалгах"], ["to cut again", "дахин зүсэх"], ["to recover", "сэргэх"]], 0],
      ["Which question is NOT useful for checking a source?", "Аль асуулт эх сурвалж шалгахад хэрэггүй вэ?", [["Do I like the author's photo?", "Зохиогчийн зураг надад таалагдаж байна уу?"], ["What is the date?", "Огноо нь хэзээ вэ?"], ["Do other media report it?", "Бусад хэвлэл мэдээлж байна уу?"]], 0],
    ],
  ),
];

export const frenchB2Part4: Module[] = [
  mod(7, "debates", ["Debates", "Мэтгэлцээн"], ["Arguing, counter-arguing, persuading and a radio debate.", "Үндэслэх, эсрэг үндэслэл, ятгах, радио мэтгэлцээн."], m7),
  mod(8, "media-comprehension", ["Media comprehension", "Хэвлэл мэдээллийг ойлгох"], ["Radio news, press articles, interviews, cinema and online information.", "Радио мэдээ, хэвлэлийн нийтлэл, ярилцлага, кино, онлайн мэдээлэл."], m8),
];
