import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Upper Intermediate B2, modules 9–10 (essays and reports; review and B2 assessment). For Mongolian speakers. To be checked by a French teacher. */

const m9 = [
  FL(
    "fb2-essay-structure",
    ["The structure of an argumentative essay", "Үндэслэлт эссэгийн бүтэц"],
    ["Introduction, two or three parts, conclusion: the French way.", "Оршил, хоёр эсвэл гурван хэсэг, дүгнэлт: францын арга."],
    18,
    [
      T(
        "Le plan",
        "Төлөвлөгөө",
        "French essays (like the DELF B2 production écrite) value a clear, visible plan.\n• Introduction: hook (une accroche), present the topic, ask the question (la problématique), announce the plan.\n• Development: 2 or 3 parts, each with one main idea, arguments and examples. Common plans:\n  – dialectique: pour / contre / synthèse;\n  – analytique: causes / conséquences / solutions;\n  – thématique: aspects économique / social / écologique.\n• Transitions between parts: Nous avons vu que… Voyons maintenant…\n• Conclusion: sum up, answer the question, open (une ouverture) onto a wider issue.\nEach paragraph: idée principale → argument → exemple → mini-conclusion.",
        "Францын эссэ (DELF B2-ын production écrite шиг) тодорхой, харагдахуйц төлөвлөгөөг үнэлдэг.\n• Оршил: анхаарал татах өгүүлбэр (une accroche), сэдвийг танилцуулах, асуулт тавих (la problématique), төлөвлөгөөг зарлах.\n• Үндсэн хэсэг: 2–3 хэсэг, тус бүр нэг гол санаа, үндэслэл, жишээтэй. Түгээмэл төлөвлөгөө:\n  – диалектик: дэмжих / эсэргүүцэх / нэгтгэл;\n  – задлан шинжлэх: шалтгаан / үр дагавар / шийдэл;\n  – сэдэвчилсэн: эдийн засаг / нийгэм / экологийн тал.\n• Хэсгүүдийн хоорондох шилжилт: Nous avons vu que… Voyons maintenant… (… -ийг харлаа. Одоо … -ийг харъя.)\n• Дүгнэлт: хураах, асуултад хариулах, илүү өргөн асуудал руу нээх (une ouverture).\нДогол мөр бүр: гол санаа → үндэслэл → жишээ → бага дүгнэлт.",
      ),
    ],
    [
      ["l'accroche (f)", "лакрош", "hook, opening line", "анхаарал татах эхлэл"],
      ["la problématique", "ла проблэматик", "central question", "гол асуулт"],
      ["le plan", "лө план", "outline, structure", "төлөвлөгөө"],
      ["la synthèse", "ла сэнтэз", "synthesis", "нэгтгэл"],
      ["la transition", "ла транзисьон", "transition", "шилжилт"],
      ["l'ouverture (f)", "лувэртюр", "opening (onto a wider question)", "нээлт (өргөн асуудал руу)"],
    ],
    [
      ["Dans un premier temps, nous verrons les avantages du nomadisme.", "дан зэн прөмье тан, ну вэрон лэ завантаж дү номадизм", "First, we will look at the advantages of nomadism.", "Эхлээд нүүдлийн амьдралын давуу талыг авч үзнэ."],
      ["Nous avons vu que… Voyons maintenant les limites de cette idée.", "ну завон вү кө… вуайон мэнтөнан лэ лимит дө сэт идэ", "We have seen that… Let us now look at the limits of this idea.", "Бид … -ийг харлаа. Одоо энэ санааны хязгаарыг харъя."],
      ["Pour conclure, il semble que la solution passe par l'éducation.", "пур конклюр, иль самбль кө ла солюсьон пас пар лэдюкасьон", "To conclude, it seems the solution lies in education.", "Дүгнэж хэлэхэд, шийдэл нь боловсролоор дамждаг бололтой."],
    ],
    [
      ["“la problématique” is…", "“la problématique” бол…", [["the central question the essay answers", "эссэгийн хариулах гол асуулт"], ["a list of problems", "асуудлын жагсаалт"], ["a grammar mistake", "дүрмийн алдаа"]], 0],
      ["A dialectical plan is…", "Диалектик төлөвлөгөө бол…", ["for / against / synthesis", "causes / consequences / solutions", "past / present / future"], 0],
      ["“une ouverture” in the conclusion…", "Дүгнэлт дэх “une ouverture”…", [["opens onto a wider question", "илүү өргөн асуулт руу нээнэ"], ["repeats the introduction", "оршлыг давтана"], ["thanks the reader", "уншигчдад талархана"]], 0],
    ],
  ),
  FL(
    "fb2-introductions-and-conclusions",
    ["Writing introductions and conclusions", "Оршил ба дүгнэлт бичих"],
    ["Model sentences and a full example on tourism in Mongolia.", "Загвар өгүүлбэр ба Монголын аялал жуулчлалын тухай бүрэн жишээ."],
    16,
    [
      T(
        "Un exemple",
        "Жишээ",
        "Sujet : Le tourisme est-il une chance pour la Mongolie ?\n\nIntroduction : Chaque été, des dizaines de milliers de voyageurs viennent découvrir les steppes mongoles. Le tourisme est souvent présenté comme une source de richesse pour les pays en développement. Mais peut-il se développer sans menacer la culture nomade et l'environnement ? Nous verrons d'abord les bénéfices du tourisme, puis ses dangers, avant de proposer quelques pistes pour un tourisme durable.\n\nConclusion : En définitive, le tourisme représente une chance réelle pour la Mongolie, à condition qu'il reste maîtrisé. Les revenus qu'il apporte ne doivent pas se faire au détriment des éleveurs ni des paysages. Reste à savoir si les autorités et les voyageurs eux-mêmes sauront faire les bons choix.",
        "Сэдэв: Аялал жуулчлал Монголд боломж мөн үү?\n\нОршил: Зун бүр олон арван мянган аялагч Монголын тал нутгийг танихаар ирдэг. Аялал жуулчлалыг хөгжиж буй орнуудын баялгийн эх үүсвэр гэж ихэвчлэн танилцуулдаг. Гэвч нүүдлийн соёл, байгаль орчинд заналхийлэлгүйгээр хөгжиж чадах уу? Бид эхлээд аялал жуулчлалын ашиг тусыг, дараа нь аюулыг авч үзээд, тогтвортой аялал жуулчлалын хэдэн чиглэл санал болгоно.\n\нДүгнэлт: Эцсийн эцэст, аялал жуулчлал хяналттай байх нөхцөлд Монголд бодит боломж юм. Түүний авчрах орлого малчид болон байгалийн үзэмжийн хохирлоор бий болох ёсгүй. Эрх баригчид болон аялагчид өөрсдөө зөв сонголт хийж чадах эсэх нь асуулт хэвээр байна.",
      ),
      N(
        "Useful formulas: En définitive / En somme / Au terme de cette réflexion (conclusion). Reste à savoir si… is an elegant way to open the question.",
        "Хэрэгтэй томьёо: En définitive / En somme / Au terme de cette réflexion (дүгнэлт). Reste à savoir si… (… эсэх нь асуулт хэвээр) нь асуултыг нээх гоё арга.",
      ),
    ],
    [
      ["en définitive", "ан дэфинитив", "ultimately, in the end", "эцсийн эцэст"],
      ["maîtrisé(e)", "мэтризэ", "controlled", "хяналттай"],
      ["au détriment de", "о дэтримэн дө", "at the expense of", "… -ын хохиролд"],
      ["la piste", "ла пист", "lead, avenue (idea)", "чиглэл, санаа"],
      ["les revenus (m)", "лэ рөвөню", "income, revenue", "орлого"],
      ["reste à savoir si", "рэст а савуар си", "it remains to be seen whether", "… эсэх нь асуулт хэвээр"],
    ],
    [
      ["Le tourisme est une chance, à condition qu'il reste maîtrisé.", "лө туризм э тюн шанс, а кондисьон киль рэст мэтризэ", "Tourism is an opportunity, provided it stays under control.", "Аялал жуулчлал хяналттай байх нөхцөлд боломж юм."],
      ["Cela ne doit pas se faire au détriment des éleveurs.", "сөла нө дуа па сө фэр о дэтримэн дэ зэлөвөр", "This must not happen at the expense of herders.", "Энэ нь малчдын хохиролд хийгдэх ёсгүй."],
      ["Reste à savoir si les voyageurs sauront faire les bons choix.", "рэст а савуар си лэ вуаяжөр сорон фэр лэ бон шуа", "It remains to be seen whether travellers will make the right choices.", "Аялагчид зөв сонголт хийж чадах эсэх нь асуулт хэвээр."],
    ],
    [
      ["What does the introduction end with?", "Оршил юугаар төгсдөг вэ?", [["the announcement of the plan", "төлөвлөгөөг зарлах"], ["a personal story", "хувийн түүх"], ["a statistic", "статистик"]], 0],
      ["“au détriment de” means…", "“au détriment de” гэдэг нь…", [["at the expense of", "… -ын хохиролд"], ["in favour of", "… -ын талд"], ["instead of", "… -ын оронд"]], 0],
      ["What is the essay's answer to the question?", "Эссэ асуултад ямар хариулт өгсөн бэ?", [["yes, provided tourism stays under control", "тийм, хяналттай байх нөхцөлд"], ["no, tourism should be banned", "үгүй, хориглох хэрэгтэй"], ["it has no opinion", "үзэл бодолгүй"]], 0],
    ],
  ),
  FL(
    "fb2-writing-a-report",
    ["Writing a report (compte rendu)", "Тайлан бичих (compte rendu)"],
    ["Objective, structured, impersonal: reporting on a meeting or event.", "Бодитой, бүтэцтэй, хувь хүнгүй: хурал эсвэл арга хэмжээний тайлан."],
    16,
    [
      T(
        "Le compte rendu",
        "Тайлан",
        "A compte rendu reports facts objectively, without personal opinion.\nStructure: title, date and place, participants (présents / excusés — apologies), agenda, points discussed with decisions, actions (qui fait quoi, pour quand), date of the next meeting.\nStyle: present tense or passé composé; impersonal and passive constructions (Il a été décidé que… / Il est rappelé que…); reporting verbs (Le directeur a souligné que… Les participants ont convenu de… Mme Bat a proposé de…); nominalisation (Validation du budget. Report de la date.).\nAvoid je, emotional adjectives and spoken words.",
        "Тайлан нь баримтыг хувийн үзэл бодолгүйгээр бодитой мэдээлдэг.\нБүтэц: гарчиг, огноо ба газар, оролцогчид (présents / excusés — ирээгүй, уучлал хүссэн), хэлэлцэх асуудал, шийдвэртэй хэлэлцсэн асуудлууд, үүрэг (хэн юуг, хэзээ гэхэд), дараагийн хурлын огноо.\нХэв маяг: одоо цаг эсвэл passé composé; хувь хүнгүй ба үйлдэгдэх бүтэц (Il a été décidé que… — … гэж шийдвэрлэсэн / Il est rappelé que… — … -ийг сануулав); дамжуулах үйл үг (Le directeur a souligné que… Les participants ont convenu de… (… -д тохиролцов) Mme Bat a proposé de…); нэршүүлэлт (Validation du budget. — Төсөв батлав. Report de la date. — Огноо хойшлов.).\nje, сэтгэл хөдлөлийн тэмдэг нэр, ярианы үгээс зайлсхий.",
      ),
    ],
    [
      ["le compte rendu", "лө конт рандю", "report, minutes", "тайлан, тэмдэглэл"],
      ["excusé(e)", "экскюзэ", "absent with apologies", "чөлөөтэй (ирээгүй)"],
      ["convenir de", "конвөнир дө", "to agree on", "тохиролцох"],
      ["la validation", "ла валидасьон", "approval", "батлах"],
      ["le report", "лө рөпор", "postponement", "хойшлуулах"],
      ["Il a été décidé que", "иль а этэ дэсидэ кө", "It was decided that", "… гэж шийдвэрлэсэн"],
    ],
    [
      ["Il a été décidé de reporter la conférence au mois de mai.", "иль а этэ дэсидэ дө рөпортэ ла конфэранс о муа дө мэ", "It was decided to postpone the conference to May.", "Хурлыг тавдугаар сар хүртэл хойшлуулахаар шийдвэрлэв."],
      ["Les participants ont convenu de se réunir chaque mois.", "лэ партисипан зон конвөню дө сө рэюнир шак муа", "The participants agreed to meet every month.", "Оролцогчид сар бүр уулзахаар тохиролцов."],
      ["Mme Bat a souligné l'importance de la formation.", "мадам бат а сулинье лэмпортанс дө ла формасьон", "Ms Bat stressed the importance of training.", "Хатагтай Бат сургалтын ач холбогдлыг онцлов."],
    ],
    [
      ["A compte rendu should be…", "Тайлан… байх ёстой", [["objective and impersonal", "бодитой, хувь хүнгүй"], ["funny and personal", "хөгжилтэй, хувийн"], ["written in the future", "ирээдүй цагаар бичсэн"]], 0],
      ["“excusé” in a list of participants means…", "Оролцогчдын жагсаалтад “excusé” гэдэг нь…", [["absent with apologies", "чөлөө авсан, ирээгүй"], ["forgiven", "уучлагдсан"], ["late", "хоцорсон"]], 0],
      ["“Report de la réunion” means…", "“Report de la réunion” гэдэг нь…", [["postponement of the meeting", "хурлыг хойшлуулав"], ["report of the meeting", "хурлын тайлан"], ["cancellation", "цуцлалт"]], 0],
    ],
  ),
  FL(
    "fb2-formal-complaint-letter",
    ["A formal letter of complaint", "Албан гомдлын захидал"],
    ["A model letter: facts, consequences, demand and deadline.", "Загвар захидал: баримт, үр дагавар, шаардлага, хугацаа."],
    16,
    [
      T(
        "Modèle",
        "Загвар",
        "Objet : Réclamation — commande n° 45812\n\nMadame, Monsieur,\nLe 4 février dernier, j'ai commandé sur votre site un ordinateur portable d'une valeur de 899 euros, dont la livraison était garantie sous cinq jours ouvrés. Or, à ce jour, soit trois semaines plus tard, je n'ai toujours rien reçu, malgré deux relances par courriel restées sans réponse.\nCe retard m'a causé un préjudice important, puisque j'avais besoin de cet appareil pour un concours professionnel.\nPar conséquent, je vous demande de bien vouloir procéder au remboursement intégral de ma commande dans un délai de huit jours à compter de la réception de ce courrier. À défaut, je me verrai contraint(e) de saisir le médiateur de la consommation.\nDans l'attente d'une réponse rapide, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
        "Гарчиг: Гомдол — 45812 тоот захиалга\n\нЭрхэм хатагтай, ноён,\нӨнгөрсөн хоёрдугаар сарын 4-нд би танай сайтаас 899 еврогийн үнэтэй зөөврийн компьютер захиалсан бөгөөд таван ажлын өдөрт хүргэнэ гэж баталгаажуулсан байсан. Гэтэл өнөөдрийг хүртэл буюу гурван долоо хоногийн дараа ч хариугүй үлдсэн хоёр удаагийн имэйл сануулгыг үл харгалзан би юу ч хүлээж аваагүй байна.\нМэргэжлийн уралдаанд энэ төхөөрөмж хэрэгтэй байсан тул энэ саатал надад ихээхэн хохирол учруулсан.\нИймд энэ захидлыг хүлээн авснаас хойш найман хоногийн дотор захиалгын төлбөрийг бүрэн буцаан олгохыг хүсье. Эс бөгөөс би хэрэглэгчийн эвлэрүүлэгчид хандахаас өөр аргагүй болно.\нШуурхай хариуг тань хүлээж, хүндэтгэсэн…",
      ),
    ],
    [
      ["la relance", "ла рөланс", "reminder, follow-up", "сануулга"],
      ["le préjudice", "лө прэжюдис", "harm, damage", "хохирол"],
      ["le remboursement intégral", "лө рамбурсөман энтэграль", "full refund", "бүрэн буцаалт"],
      ["à compter de", "а контэ дө", "from (a date)", "… -аас эхлэн"],
      ["à défaut", "а дэфо", "failing that", "эс бөгөөс"],
      ["saisir le médiateur", "сэзир лө мэдьятөр", "to refer to the ombudsman", "эвлэрүүлэгчид хандах"],
    ],
    [
      ["À ce jour, je n'ai toujours rien reçu.", "а сө жур, жө нэ тужур рьен рөсү", "To date, I still haven't received anything.", "Өнөөдрийг хүртэл юу ч хүлээж аваагүй байна."],
      ["Je vous demande de bien vouloir procéder au remboursement.", "жө ву дөманд дө бьен вулуар просэдэ о рамбурсөман", "I kindly ask you to proceed with the refund.", "Төлбөрийг буцаан олгохыг хүсье."],
      ["À défaut, je me verrai contraint de saisir le médiateur.", "а дэфо, жө мө вэрэ контрэн дө сэзир лө мэдьятөр", "Failing that, I will be forced to refer the matter to the ombudsman.", "Эс бөгөөс эвлэрүүлэгчид хандахаас өөр аргагүй болно."],
    ],
    [
      ["“à défaut” means…", "“à défaut” гэдэг нь…", [["failing that", "эс бөгөөс"], ["by default settings", "анхдагч тохиргоогоор"], ["with a defect", "гэмтэлтэй"]], 0],
      ["What does the writer demand?", "Бичигч юу шаардаж байна вэ?", [["a full refund within eight days", "найман хоногт бүрэн буцаалт"], ["a new computer", "шинэ компьютер"], ["an apology only", "зөвхөн уучлал"]], 0],
      ["“Or” in “Or, à ce jour…” introduces…", "“Or, à ce jour…” дахь “Or” нь… -ийг оруулна", [["a contrasting fact", "эсрэг баримт"], ["an alternative", "өөр сонголт"], ["gold", "алт"]], 0],
    ],
  ),
  FL(
    "fb2-writing-a-review",
    ["Writing a review", "Шүүмж бичих"],
    ["Present, evaluate and recommend a book, film or exhibition.", "Ном, кино, үзэсгэлэнг танилцуулж, үнэлж, санал болгох."],
    14,
    [
      T(
        "La critique",
        "Шүүмж",
        "1. Present the work: title, author, genre, context. « Paru en 2023, le roman de… raconte l'histoire de… »\n2. Summarise briefly (without spoiling the end — sans divulgâcher, Quebec word now common).\n3. Evaluate with arguments: Ce qui fait la force du livre, c'est… On peut regretter que… (+ subjunctive) Le seul bémol (the only drawback) : …\n4. Recommend: Je recommande vivement ce film à… À voir absolument ! À éviter. À lire si vous aimez…\nAdjectives: émouvant, drôle, haletant (breathless, gripping), subtil, ennuyeux, prévisible (predictable), réussi (successful), raté (failed).",
        "1. Бүтээлийг танилцуулах: гарчиг, зохиолч, төрөл, нөхцөл. « Paru en 2023, le roman de… raconte l'histoire de… » (2023 онд хэвлэгдсэн … -ын роман … -ын түүхийг өгүүлдэг.)\n2. Товч хураах (төгсгөлийг нь задлахгүй — sans divulgâcher, Квебекийн үг одоо түгээмэл).\n3. Үндэслэлтэй үнэлэх: Ce qui fait la force du livre, c'est… (Номын хүч нь…) On peut regretter que… (+ subjonctif) (… нь харамсалтай) Le seul bémol : … (Цорын ганц сул тал: …)\n4. Санал болгох: Je recommande vivement ce film à… (Энэ киног … -д чин сэтгэлээсээ санал болгож байна) À voir absolument ! (Заавал үз!) À éviter. (Зайлсхий.) À lire si vous aimez… (Хэрэв та … -д дуртай бол унш.)\нТэмдэг нэр: émouvant (сэтгэл хөдөлгөм), drôle, haletant (амьсгаа давхцуулам), subtil (нарийн), ennuyeux, prévisible (урьдчилан таамаглахуйц), réussi (амжилттай), raté (бүтэлгүй).",
      ),
    ],
    [
      ["paru(e)", "парю", "published", "хэвлэгдсэн"],
      ["divulgâcher", "дивюльгашэ", "to spoil (the ending)", "төгсгөлийг задлах"],
      ["le bémol", "лө бэмоль", "drawback (lit. flat in music)", "сул тал"],
      ["vivement", "вивман", "strongly, warmly", "чин сэтгэлээсээ"],
      ["haletant(e)", "альтан(т)", "gripping, breathless", "амьсгаа давхцуулам"],
      ["prévisible", "прэвизибль", "predictable", "урьдчилан таамаглахуйц"],
    ],
    [
      ["Paru en 2023, ce roman raconte la vie d'une famille nomade.", "парю ан дө мийль вэнт-труа, сө роман ракон ла ви дүн фамий номад", "Published in 2023, this novel tells the life of a nomadic family.", "2023 онд хэвлэгдсэн энэ роман нүүдэлчин гэр бүлийн амьдралыг өгүүлдэг."],
      ["Le seul bémol : la fin est un peu prévisible.", "лө сөль бэмоль : ла фэн э тэн пө прэвизибль", "The only drawback: the ending is a bit predictable.", "Цорын ганц сул тал: төгсгөл нь жаахан таамаглахуйц."],
      ["Je recommande vivement cette exposition. À voir absolument !", "жө рөкоманд вивман сэт экспозисьон. а вуар абсолюман", "I strongly recommend this exhibition. A must-see!", "Энэ үзэсгэлэнг чин сэтгэлээсээ санал болгож байна. Заавал үз!"],
    ],
    [
      ["“le seul bémol” means…", "“le seul bémol” гэдэг нь…", [["the only drawback", "цорын ганц сул тал"], ["the only song", "цорын ганц дуу"], ["the best part", "хамгийн сайн хэсэг"]], 0],
      ["“prévisible” means…", "“prévisible” гэдэг нь…", [["predictable", "урьдчилан таамаглахуйц"], ["visible", "харагдахуйц"], ["preventable", "урьдчилан сэргийлэх боломжтой"]], 0],
      ["“On peut regretter que la fin ___ si rapide.”", "“On peut regretter que la fin ___ si rapide.”", ["soit", "est", "sera"], 0],
    ],
  ),
];

const m10 = [
  FL(
    "fb2-review-subjunctive",
    ["Review: the subjunctive", "Давтлага: subjonctif"],
    ["All the triggers in one place, with common traps.", "Бүх өдөөгч нэг дор, түгээмэл занга."],
    16,
    [
      T(
        "Subjunctive checklist",
        "Subjonctif-ийн жагсаалт",
        "Subjunctive after:\n• will and wishes: vouloir, souhaiter, préférer, exiger, demander que…\n• necessity: il faut, il est nécessaire / important / essentiel que, il vaut mieux que…\n• emotion: être content / triste / surpris que, avoir peur que, regretter que, c'est dommage que…\n• doubt and possibility: douter que, il est possible que, il se peut que, ne pas penser / croire que…\n• conjunctions: bien que, quoique, pour que, afin que, avant que, jusqu'à ce que, à condition que, à moins que, sans que, de peur que.\nIndicative after: penser / croire que (positive), espérer que, il est probable que, être sûr que, après que, parce que, pendant que, même si.\nSame subject → infinitive: Je veux partir; avant de partir; pour partir.",
        "Subjonctif дараах тохиолдолд:\n• хүсэл: vouloir, souhaiter, préférer, exiger, demander que…\n• шаардлага: il faut, il est nécessaire / important / essentiel que, il vaut mieux que…\n• мэдрэмж: être content / triste / surpris que, avoir peur que, regretter que, c'est dommage que…\n• эргэлзээ ба боломж: douter que, il est possible que, il se peut que, ne pas penser / croire que…\n• холбоос: bien que, quoique, pour que, afin que, avant que, jusqu'à ce que, à condition que, à moins que, sans que, de peur que.\нЕрдийн хэв дараах тохиолдолд: penser / croire que (батлах), espérer que, il est probable que, être sûr que, après que, parce que, pendant que, même si.\нНэг өгүүлэгдэхүүн → үйлийн эх: Je veux partir; avant de partir; pour partir.",
      ),
    ],
    [
      ["le déclencheur", "лө дэкланшөр", "trigger", "өдөөгч"],
      ["le piège", "лө пьеж", "trap", "занга"],
      ["affirmatif / négatif", "афирматиф / нэгатиф", "affirmative / negative", "батлах / үгүйсгэх"],
      ["le mode", "лө мод", "mood (grammar)", "хэв"],
      ["la conjonction", "ла конжонксьон", "conjunction", "холбоос"],
      ["vérifier", "вэрифие", "to check", "шалгах"],
    ],
    [
      ["Je ne suis pas sûr qu'il ait compris.", "жө нө сүи па сюр киль э компри", "I'm not sure he understood.", "Тэр ойлгосон гэдэгт эргэлзэж байна."],
      ["Bien qu'elle soit fatiguée, elle continue.", "бьен кэль суа фатигэ, эль континю", "Although she's tired, she keeps going.", "Ядарсан ч тэр үргэлжлүүлж байна."],
      ["J'espère qu'il fera beau et que nous pourrons sortir.", "жэспэр киль фөра бо э кө ну пурон сортир", "I hope the weather will be fine and we'll be able to go out.", "Цаг сайхан болж, бид гарч чадна гэж найдаж байна."],
    ],
    [
      ["“Je doute qu'il ___ la vérité.” (dire)", "“Je doute qu'il ___ la vérité.” (dire)", ["dise", "dit", "dira"], 0],
      ["“Je suis sûr qu'il ___ la vérité.” (dire)", "“Je suis sûr qu'il ___ la vérité.” (dire)", ["dit", "dise", "disait dire"], 0],
      ["“Partons avant qu'il ___ trop tard.” (être)", "“Partons avant qu'il ___ trop tard.” (être)", ["ne soit", "est", "sera"], 0],
      ["“Après qu'il ___ parti, on a fermé.” (formal)", "“Après qu'il ___ parti, on a fermé.” (албан)", ["est", "soit", "serait"], 0],
    ],
  ),
  FL(
    "fb2-review-tenses-and-reported-speech",
    ["Review: tenses, passive and reported speech", "Давтлага: цаг, үйлдэгдэх хэв, шууд бус яриа"],
    ["Transform sentences across tenses, voices and speech types.", "Өгүүлбэрийг цаг, хэв, ярианы төрлөөр хувиргах."],
    16,
    [
      T(
        "Transformations",
        "Хувиргалт",
        "1. Si clauses: Si tu pars → tu arriveras (possible); Si tu partais → tu arriverais (imaginary); Si tu étais parti → tu serais arrivé (impossible past).\n2. Futur antérieur after quand / dès que: Quand j'aurai fini, je t'appellerai.\n3. Passive: On a construit le pont en 1920 → Le pont a été construit en 1920.\n4. Reported speech (past): « Je partirai demain » → Il a dit qu'il partirait le lendemain. « Tu as fini ? » → Il m'a demandé si j'avais fini. « Que veux-tu ? » → Il m'a demandé ce que je voulais.\n5. Past conditional for regret and unconfirmed news: J'aurais dû… Le suspect aurait quitté le pays.",
        "1. Si өгүүлбэр: Si tu pars → tu arriveras (боломжтой); Si tu partais → tu arriverais (төсөөллийн); Si tu étais parti → tu serais arrivé (боломжгүй өнгөрсөн).\n2. quand / dès que-ийн дараа futur antérieur: Quand j'aurai fini, je t'appellerai.\n3. Үйлдэгдэх хэв: On a construit le pont en 1920 → Le pont a été construit en 1920.\n4. Шууд бус яриа (өнгөрсөн): « Je partirai demain » → Il a dit qu'il partirait le lendemain. « Tu as fini ? » → Il m'a demandé si j'avais fini. « Que veux-tu ? » → Il m'a demandé ce que je voulais.\n5. Харамсал, батлагдаагүй мэдээнд өнгөрсөн нөхцөлт: J'aurais dû… Le suspect aurait quitté le pays. (Сэжигтэн улсаас гарсан бололтой.)",
      ),
    ],
    [
      ["transformer", "трансформэ", "to transform", "хувиргах"],
      ["le suspect", "лө сюспэ", "suspect", "сэжигтэн"],
      ["quitter", "китэ", "to leave", "орхих, гарах"],
      ["le pont", "лө пон", "bridge", "гүүр"],
      ["la voix passive", "ла вуа пасив", "passive voice", "үйлдэгдэх хэв"],
      ["le temps", "лө тан", "tense; time; weather", "цаг; хугацаа; цаг агаар"],
    ],
    [
      ["Il m'a demandé si j'avais déjà visité Paris.", "иль ма дөмандэ си жавэ дэжа визитэ пари", "He asked me if I had already visited Paris.", "Тэр намайг Парист очиж байсан эсэхийг асуусан."],
      ["Si j'avais réservé plus tôt, j'aurais payé moins cher.", "си жавэ рэзэрвэ плю то, жорэ пэйе муэн шэр", "If I'd booked earlier, I'd have paid less.", "Эрт захиалсан бол бага төлөх байсан."],
      ["Les résultats seront annoncés dès que le jury aura délibéré.", "лэ рэзюльта сөрон занонсэ дэ кө лө жюри ора дэлибэрэ", "The results will be announced as soon as the jury has deliberated.", "Шүүгчид хэлэлцэж дуусмагц дүнг зарлана."],
    ],
    [
      ["« Où vas-tu ? » → Elle m'a demandé ___.", "« Où vas-tu ? » → Elle m'a demandé ___.", ["où j'allais", "où vas-tu", "si j'allais où"], 0],
      ["“Si nous ___ le bus, nous serions déjà arrivés.” (prendre)", "“Si nous ___ le bus, nous serions déjà arrivés.” (prendre)", ["avions pris", "prenions", "aurions pris"], 0],
      ["“On publiera les résultats demain.” → passive:", "“On publiera les résultats demain.” → үйлдэгдэх:", ["Les résultats seront publiés demain.", "Les résultats sont publiés demain.", "Les résultats seraient publié demain."], 0],
      ["“Dès que tu ___, appelle-moi.” (arriver — completed first)", "“Dès que tu ___, appelle-moi.” (arriver — эхэлж дуусна)", ["seras arrivé", "arrives", "es arrivé"], 0],
    ],
  ),
  FL(
    "fb2-listening-practice",
    ["Listening practice: a podcast on slow travel", "Сонсгол: удаан аяллын тухай подкаст"],
    ["Follow an opinion podcast and identify arguments and attitudes.", "Үзэл бодлын подкастыг дагаж, үндэслэл, хандлагыг тодорхойлох."],
    16,
    [
      T(
        "« Voyager moins, voyager mieux »",
        "«Бага аял, сайн аял»",
        "Listen to the examples first, then read.\n\nAujourd'hui, on parle du « slow travel ». Prendre le train plutôt que l'avion, rester trois semaines au même endroit plutôt que de visiter dix villes… Certes, cette façon de voyager demande du temps, et tout le monde n'a pas cinq semaines de congés. Mais est-ce vraiment un luxe ? Selon une étude récente, un trajet Paris-Marseille en train émettrait environ cinquante fois moins de CO2 qu'en avion. Et puis, ce qui me frappe, c'est que les voyageurs lents racontent des souvenirs plus riches : une conversation dans un café, un marché découvert par hasard. Bien sûr, pour aller en Mongolie, il faudra bien prendre l'avion — à moins que vous ne soyez prêts à passer une semaine dans le Transsibérien ! Mon conseil : partez moins souvent, mais plus longtemps.",
        "Эхлээд жишээнүүдийг сонсоод дараа нь унш.\n\нӨнөөдөр «удаан аялал»-ын тухай ярья. Онгоцны оронд галт тэргээр явах, арван хот үзэхийн оронд нэг газар гурван долоо хоног байх… Мэдээж ингэж аялахад цаг хугацаа шаардагдах бөгөөд хүн бүр таван долоо хоногийн амралттай байдаггүй. Гэвч энэ үнэхээр тансаглал мөн үү? Саяхны нэгэн судалгаагаар Парис-Марсель хооронд галт тэргээр явах нь онгоцноос тавь орчим дахин бага CO2 ялгаруулдаг бололтой. Мөн намайг гайхшруулдаг зүйл нь удаан аялагчид илүү баялаг дурсамж ярьдаг: кафед хийсэн яриа, санамсаргүй олсон зах. Мэдээж Монгол руу явахын тулд онгоц л хэрэгтэй — хэрэв та Транссибирийн галт тэргэнд долоо хоног өнгөрөөхөд бэлэн биш л бол! Миний зөвлөгөө: цөөн, гэхдээ удаан аял.",
      ),
    ],
    [
      ["plutôt que", "плюто кө", "rather than", "… -аас илүү, оронд"],
      ["le luxe", "лө люкс", "luxury", "тансаглал"],
      ["émettre", "эмэтр", "to emit", "ялгаруулах"],
      ["le trajet", "лө тражэ", "journey, trip", "зам, аялал"],
      ["par hasard", "пар азар", "by chance", "санамсаргүй"],
      ["frapper", "фрапэ", "to strike (impress)", "гайхшруулах"],
    ],
    [
      ["Prendre le train plutôt que l'avion.", "прандр лө трэн плюто кө лавьон", "Taking the train rather than the plane.", "Онгоцны оронд галт тэргээр явах."],
      ["Ce qui me frappe, c'est que les voyageurs lents racontent des souvenirs plus riches.", "сө ки мө фрап, сэ кө лэ вуаяжөр лан ракон дэ сувөнир плю риш", "What strikes me is that slow travellers tell richer memories.", "Намайг гайхшруулдаг нь удаан аялагчид илүү баялаг дурсамж ярьдаг."],
      ["Partez moins souvent, mais plus longtemps.", "партэ муэн суван, мэ плю лонтан", "Travel less often, but for longer.", "Цөөн, гэхдээ удаан аял."],
    ],
    [
      ["What does the speaker concede (certes)?", "Илтгэгч юуг хүлээн зөвшөөрч байна вэ (certes)?", [["slow travel takes time and not everyone has long holidays", "удаан аялал цаг шаарддаг, хүн бүр урт амралттай биш"], ["trains are expensive", "галт тэрэг үнэтэй"], ["slow travel is boring", "удаан аялал уйтгартай"]], 0],
      ["Why is “émettrait” in the conditional?", "“émettrait” яагаад нөхцөлт хэвд байна вэ?", [["the figure comes from a study (reported information)", "тоо нь судалгаанаас (дамжуулсан мэдээлэл)"], ["it's a polite request", "эелдэг хүсэлт"], ["it's an impossible past", "боломжгүй өнгөрсөн"]], 0],
      ["What is the speaker's overall attitude?", "Илтгэгчийн ерөнхий хандлага юу вэ?", [["in favour of slow travel", "удаан аяллыг дэмждэг"], ["against all travel", "бүх аяллыг эсэргүүцдэг"], ["neutral, no opinion", "саармаг, үзэл бодолгүй"]], 0],
      ["“à moins que vous ne soyez prêts” — the ne is…", "“à moins que vous ne soyez prêts” — ne нь…", [["expletive (no negative meaning)", "утгагүй (үгүйсгэх утгагүй)"], ["a negation", "үгүйсгэл"], ["a mistake", "алдаа"]], 0],
    ],
  ),
  FL(
    "fb2-reading-practice",
    ["Reading practice: an opinion piece", "Уншлага: үзэл бодлын нийтлэл"],
    ["A tribune on learning foreign languages at school.", "Сургуульд гадаад хэл сурах тухай tribune."],
    18,
    [
      T(
        "Tribune : « Apprendre deux langues étrangères n'est pas un luxe »",
        "Tribune: «Хоёр гадаад хэл сурах нь тансаглал биш»",
        "On entend souvent dire que les élèves français sont « nuls en langues ». Les classements internationaux semblent le confirmer. Pourtant, il serait injuste d'accuser les élèves : c'est notre façon d'enseigner qu'il faut interroger.\nD'abord, les classes sont trop chargées pour que chacun puisse parler. Ensuite, on privilégie encore la grammaire écrite au détriment de l'oral. Enfin, les élèves ont rarement l'occasion de rencontrer des locuteurs natifs.\nCertes, des progrès ont été faits : les échanges Erasmus se sont multipliés et les séries en version originale sont accessibles à tous. Mais tant que l'école ne fera pas de la pratique orale une priorité, les inégalités persisteront : les enfants qui voyagent avec leurs parents continueront de mieux parler que les autres.\nDans un monde où l'on travaille avec Séoul, Nairobi ou Oulan-Bator, apprendre deux langues étrangères n'est pas un luxe : c'est une nécessité.",
        "Францын сурагчид «хэлэнд муу» гэж байнга сонсогддог. Олон улсын эрэмбэ үүнийг баталж байгаа мэт. Гэсэн хэдий ч сурагчдыг буруутгах нь шударга бус: асуух ёстой зүйл бол бидний заах арга юм.\нНэгдүгээрт, анги хэт дүүрэн тул хүн бүр ярьж чадахгүй. Хоёрдугаарт, ярианы хэлний оронд бичгийн дүрмийг илүүд үзсээр байна. Эцэст нь, сурагчид эх хэлтэй хүнтэй уулзах боломж ховор.\нМэдээж ахиц гарсан: Эразмус солилцоо олширч, эх хэлээрх цувралууд хүн бүрт хүртээмжтэй болсон. Гэвч сургууль ярианы дадлагыг тэргүүлэх зорилт болгохгүй л бол тэгш бус байдал үргэлжилнэ: эцэг эхтэйгээ аялдаг хүүхдүүд бусдаасаа илүү сайн ярьсаар байх болно.\нСөүл, Найроби, Улаанбаатартай хамтран ажилладаг ертөнцөд хоёр гадаад хэл сурах нь тансаглал биш: хэрэгцээ юм.",
      ),
    ],
    [
      ["le classement", "лө класман", "ranking", "эрэмбэ"],
      ["injuste", "энжюст", "unfair", "шударга бус"],
      ["chargé(e)", "шаржэ", "overloaded, full", "дүүрэн, ачаалалтай"],
      ["privilégier", "привилэжье", "to favour", "илүүд үзэх"],
      ["le locuteur natif", "лө локютөр натиф", "native speaker", "эх хэлтэн"],
      ["les inégalités (f)", "лэ зинэгалитэ", "inequalities", "тэгш бус байдал"],
    ],
    [
      ["Il serait injuste d'accuser les élèves.", "иль сөрэ энжюст даккюзэ лэ зэлэв", "It would be unfair to blame the pupils.", "Сурагчдыг буруутгах нь шударга бус байх болно."],
      ["Les classes sont trop chargées pour que chacun puisse parler.", "лэ клас сон тро шаржэ пур кө шакэн пюис парлэ", "Classes are too full for everyone to be able to speak.", "Анги хэт дүүрэн тул хүн бүр ярьж чадахгүй."],
      ["Apprendre deux langues étrangères n'est pas un luxe.", "апрандр дө ланг этранжэр нэ па зэн люкс", "Learning two foreign languages isn't a luxury.", "Хоёр гадаад хэл сурах нь тансаглал биш."],
    ],
    [
      ["According to the author, who is to blame?", "Зохиогчийн үзэж буйгаар хэн буруутай вэ?", [["the way languages are taught", "хэл заах арга"], ["the pupils", "сурагчид"], ["the parents", "эцэг эх"]], 0],
      ["Which progress does the author concede?", "Зохиогч ямар ахицыг хүлээн зөвшөөрч байна вэ?", [["more Erasmus exchanges and access to original-version series", "Эразмус солилцоо олширч, эх хэлээрх цувралд хүртээмжтэй болсон"], ["smaller classes", "жижиг анги"], ["more native teachers", "илүү олон эх хэлтэн багш"]], 0],
      ["What inequality will persist, according to the text?", "Эхийн дагуу ямар тэгш бус байдал үргэлжлэх вэ?", [["children who travel with parents will speak better", "эцэг эхтэйгээ аялдаг хүүхдүүд илүү сайн ярина"], ["boys will speak better than girls", "хөвгүүд охидоос илүү сайн ярина"], ["cities will have fewer teachers", "хотуудад багш цөөн байна"]], 0],
      ["What type of text is a “tribune”?", "“tribune” ямар төрлийн эх вэ?", [["an opinion piece", "үзэл бодлын нийтлэл"], ["a news brief", "богино мэдээ"], ["an interview", "ярилцлага"]], 0],
    ],
  ),
  FL(
    "b2-assessment",
    ["B2 assessment", "B2 шалгалт"],
    ["Fifteen questions on the whole level. Pass with 70%.", "Түвшний бүх агуулгаар арван таван асуулт. 70%-иар тэнцэнэ."],
    30,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This assessment covers the subjunctive and its triggers, the past conditional and all si clauses, the futur antérieur, the passive and its alternatives, reported speech, concessive and conditional conjunctions, participle clauses and nominalisation, registers and spoken French, and the language of debates, media, professional letters and essays. You can retake it as many times as you like. A score of 70% or more shows you are ready for C1.",
        "Энэ шалгалт subjonctif ба түүний өдөөгч, өнгөрсөн нөхцөлт ба бүх si өгүүлбэр, futur antérieur, үйлдэгдэх хэв ба түүний орлуулга, шууд бус яриа, буулт ба нөхцөлийн холбоос, үйлт нэрийн бүтэц ба нэршүүлэлт, хэлний түвшин ба ярианы хэл, мөн мэтгэлцээн, хэвлэл мэдээлэл, албан захидал, эссэгийн хэлийг хамарна. Хэдэн ч удаа дахин өгч болно. 70% ба түүнээс дээш оноо нь та C1-д бэлэн гэдгийг харуулна.",
      ),
    ],
    [],
    [],
    [
      ["“Il faut que vous ___ ce formulaire.” (remplir)", "“Il faut que vous ___ ce formulaire.” (remplir)", ["remplissiez", "remplissez", "remplirez"], 0],
      ["“Je ne pense pas qu'il ___ venir.” (pouvoir)", "“Je ne pense pas qu'il ___ venir.” (pouvoir)", ["puisse", "peut", "pourra"], 0],
      ["“J'espère que tu ___ à ma fête samedi.” (venir)", "“J'espère que tu ___ à ma fête samedi.” (venir)", ["viendras", "viennes", "viendrais"], 0],
      ["“Bien qu'il ___ riche, il vit simplement.”", "“Bien qu'il ___ riche, il vit simplement.”", ["soit", "est", "serait"], 0],
      ["“Si j'avais su, je ___.” (venir)", "“Si j'avais su, je ___.” (venir)", ["serais venu", "viendrais", "suis venu"], 0],
      ["“Quand vous ___ votre diplôme, vous pourrez postuler.” (obtenir)", "“Quand vous ___ votre diplôme, vous pourrez postuler.” (obtenir)", ["aurez obtenu", "obtenez", "auriez obtenu"], 0],
      ["“Le musée ___ en 1793.” (ouvrir, passive)", "“Le musée ___ en 1793.” (ouvrir, үйлдэгдэх)", ["a été ouvert", "est ouvert par", "s'est ouvert par"], 0],
      ["“I had my car repaired” is…", "“Би машинаа засуулсан” бол…", ["J'ai fait réparer ma voiture.", "J'ai été réparé ma voiture.", "Je me suis réparé la voiture."], 0],
      ["« Tu viendras demain ? » → Il m'a demandé ___.", "« Tu viendras demain ? » → Il m'a demandé ___.", ["si je viendrais le lendemain", "si je viendrai demain", "que je viendrais demain"], 0],
      ["“Je te prête ce livre, à condition que tu me le ___.” (rendre)", "“Je te prête ce livre, à condition que tu me le ___.” (rendre)", ["rendes", "rends", "rendras"], 0],
      ["“___ terminé son discours, le ministre est parti.”", "“___ terminé son discours, le ministre est parti.”", ["Ayant", "Étant", "En ayant pas"], 0],
      ["Noun from “fermer”:", "“fermer”-ээс үүсэх нэр үг:", ["la fermeture", "le fermement", "la fermation"], 0],
      ["Which belongs to the familiar register?", "Аль нь дотно түвшинд хамаарах вэ?", ["J'ai pas de fric.", "Je n'ai point d'argent.", "Je ne dispose pas de fonds."], 0],
      ["“Certes…, mais…” is used to…", "“Certes…, mais…”-г… хэрэглэнэ", [["concede and then refute", "хүлээн зөвшөөрөөд, дараа нь няцаах"], ["give an example", "жишээ өгөх"], ["greet formally", "албан ёсоор мэндлэх"]], 0],
      ["In a news report, “le ministre aurait démissionné” means…", "Мэдээнд “le ministre aurait démissionné” гэдэг нь…", [["the minister has reportedly resigned", "сайд огцорсон бололтой"], ["the minister should have resigned", "сайд огцрох ёстой байсан"], ["the minister will resign", "сайд огцорно"]], 0],
    ],
  ),
];

export const frenchB2Part5: Module[] = [
  mod(9, "essays-and-reports", ["Essays, reports and reviews", "Эссэ, тайлан, шүүмж"], ["Argumentative essays, reports, complaint letters and reviews.", "Үндэслэлт эссэ, тайлан, гомдлын захидал, шүүмж."], m9),
  mod(10, "b2-review-and-assessment", ["Review and B2 assessment", "Давтлага ба B2 шалгалт"], ["Subjunctive, tenses and reported speech, listening, reading and the B2 test.", "Subjonctif, цаг ба шууд бус яриа, сонсгол, уншлага, B2 шалгалт."], m10),
];
