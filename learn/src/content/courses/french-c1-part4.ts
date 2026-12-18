import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Advanced C1, modules 7–8 (formal writing; critical reading). For Mongolian speakers. To be checked by a French teacher. */

const m7 = [
  FL(
    "fc1-synthesis-note",
    ["The synthesis (DALF C1 style)", "Синтез (DALF C1 хэлбэр)"],
    ["Combine several documents into one objective, structured text.", "Хэд хэдэн баримт бичгийг нэг бодитой, бүтэцтэй эх болгон нэгтгэх."],
    18,
    [
      T(
        "La synthèse de documents",
        "Баримт бичгийн синтез",
        "In the DALF C1 written exam you read two or three documents (about 1,000 words) and write a synthesis of about 220 words. Rules:\n• Objective: no personal opinion, no « je ».\n• Cross the documents: don't summarise them one by one; organise by ideas.\n• Give it a title and a short introduction presenting the common theme.\n• Use your own words; no quotations.\n• Refer to the documents neutrally: Si le premier document insiste sur…, le second met plutôt l'accent sur… Les deux auteurs s'accordent à dire que… Tandis que l'un…, l'autre…\nPlan: introduction (theme + problématique) → 2 parts (convergences / divergences, or causes / solutions) → short conclusion.",
        "DALF C1-ийн бичгийн шалгалтад та хоёр-гурван баримт бичиг (1000 орчим үг) уншаад 220 орчим үгтэй синтез бичнэ. Дүрэм:\n• Бодитой: хувийн үзэл бодолгүй, « je »-гүй.\n• Баримт бичгүүдийг огтлолцуул: нэг нэгээр нь хураахгүй; санаагаар зохион байгуул.\n• Гарчиг, нийтлэг сэдвийг танилцуулсан богино оршилтой байх.\n• Өөрийн үгээр; ишлэлгүй.\n• Баримт бичгүүдийг саармаг байдлаар дурд: Si le premier document insiste sur…, le second met plutôt l'accent sur… (Эхний баримт бичиг … -ийг онцолж байхад хоёр дахь нь … -ийг илүү тодотгодог) Les deux auteurs s'accordent à dire que… (Хоёр зохиогч … гэдэг дээр санал нийлдэг) Tandis que l'un…, l'autre… (Нэг нь … байхад нөгөө нь…)\нТөлөвлөгөө: оршил (сэдэв + problématique) → 2 хэсэг (нийтлэг / ялгаатай, эсвэл шалтгаан / шийдэл) → богино дүгнэлт.",
      ),
    ],
    [
      ["la synthèse", "ла сэнтэз", "synthesis", "синтез"],
      ["croiser", "круазэ", "to cross, combine", "огтлолцуулах"],
      ["mettre l'accent sur", "мэтр лаксан сюр", "to emphasise", "онцлох"],
      ["s'accorder à dire", "сакордэ а дир", "to agree in saying", "… гэдэг дээр санал нийлэх"],
      ["la convergence", "ла конвэржанс", "convergence, common point", "нийтлэг тал"],
      ["la divergence", "ла дивэржанс", "divergence, difference", "зөрөө"],
    ],
    [
      ["Les deux auteurs s'accordent à dire que l'eau devient rare.", "лэ дө зотөр сакорд а дир кө ло дөвьен рар", "Both authors agree that water is becoming scarce.", "Хоёр зохиогч ус ховордож байна гэдэг дээр санал нийлдэг."],
      ["Si le premier document insiste sur les causes, le second propose des solutions.", "си лө прөмье докюман энсист сюр лэ коз, лө сөгон пропоз дэ солюсьон", "While the first document stresses the causes, the second proposes solutions.", "Эхний баримт бичиг шалтгааныг онцолж байхад хоёр дахь нь шийдэл санал болгодог."],
      ["Tandis que l'un se montre optimiste, l'autre reste prudent.", "тандис кө лэн сө монтр оптимист, лотр рэст прюдан", "While one is optimistic, the other remains cautious.", "Нэг нь өөдрөг байхад нөгөө нь болгоомжтой хэвээр."],
    ],
    [
      ["In a DALF synthesis, you should…", "DALF синтезд та…", [["organise by ideas, crossing the documents", "баримт бичгүүдийг огтлолцуулж санаагаар зохион байгуулах"], ["give your opinion", "өөрийн санаагаа хэлэх"], ["summarise each document separately", "баримт бичиг бүрийг тусад нь хураах"]], 0],
      ["“s'accorder à dire” means…", "“s'accorder à dire” гэдэг нь…", [["to agree in saying", "… гэдэг дээр санал нийлэх"], ["to tune an instrument", "хөгжмийн зэмсэг тааруулах"], ["to argue", "маргах"]], 0],
      ["Quotations in a synthesis are…", "Синтезд ишлэл…", [["to be avoided", "зайлсхийх ёстой"], ["compulsory", "заавал байх ёстой"], ["recommended in every sentence", "өгүүлбэр бүрт зөвлөдөг"]], 0],
    ],
  ),
  FL(
    "fc1-administrative-letters",
    ["Administrative letters", "Захиргааны захидал"],
    ["Writing to the préfecture, a university or a public service.", "Префектур, их сургууль, төрийн үйлчилгээнд бичих."],
    16,
    [
      T(
        "Écrire à l'administration",
        "Захиргаанд бичих",
        "French administration is famous for its paperwork (la paperasse). Letters must be precise and complete.\nHeader: your name, address, reference numbers (numéro de dossier, numéro étranger), the recipient (Préfecture du Rhône, Service des étrangers).\nObjet : Demande de renouvellement de titre de séjour — Dossier n° …\nOpening: J'ai l'honneur de solliciter… / Par la présente, je vous informe que… (I hereby…)\nBody: facts with dates; list of attached documents (pièces jointes: copie du passeport, justificatif de domicile, attestation d'inscription…).\nRequests: Je vous saurais gré de bien vouloir… (I would be grateful if you would…) / Je vous remercie de bien vouloir m'indiquer la marche à suivre (the procedure).\nRecorded delivery: send important letters en recommandé avec accusé de réception (registered, with acknowledgement of receipt).",
        "Францын захиргаа бичиг цаасаараа (la paperasse) алдартай. Захидал нарийн, бүрэн байх ёстой.\нТолгой: нэр, хаяг, лавлах дугаар (numéro de dossier, numéro étranger), хүлээн авагч (Préfecture du Rhône, Service des étrangers — Гадаадын иргэдийн алба).\nObjet : Demande de renouvellement de titre de séjour — Dossier n° … (Оршин суух зөвшөөрөл сунгах хүсэлт)\нЭхлэл: J'ai l'honneur de solliciter… / Par la présente, je vous informe que… (Энэхүү захидлаар танд мэдэгдэж байна…)\нҮндсэн хэсэг: огноотой баримт; хавсралтын жагсаалт (pièces jointes: паспортын хуулбар, оршин суугаа газрын баталгаа, суралцаж буйг гэрчлэх бичиг…).\нХүсэлт: Je vous saurais gré de bien vouloir… (Та … бол би талархах болно) / Je vous remercie de bien vouloir m'indiquer la marche à suivre. (Хийх журмыг зааж өгвөл талархах болно.)\нБүртгэлтэй шуудан: чухал захидлыг en recommandé avec accusé de réception (бүртгэлтэй, хүлээн авсныг баталгаажуулсан) илгээ.",
      ),
    ],
    [
      ["la paperasse", "ла папрас", "paperwork (informal)", "бичиг цаас"],
      ["le titre de séjour", "лө титр дө сэжур", "residence permit", "оршин суух зөвшөөрөл"],
      ["par la présente", "пар ла прэзант", "hereby", "энэхүү захидлаар"],
      ["les pièces jointes", "лэ пьес жуэнт", "enclosures, attachments", "хавсралт"],
      ["je vous saurais gré de", "жө ву сорэ грэ дө", "I would be grateful if you", "та … бол талархах болно"],
      ["en recommandé", "ан рөкомандэ", "by registered mail", "бүртгэлтэй шуудангаар"],
    ],
    [
      ["J'ai l'honneur de solliciter le renouvellement de mon titre de séjour.", "жэ лонөр дө солиситэ лө рөнувэльман дө мон титр дө сэжур", "I hereby request the renewal of my residence permit.", "Оршин суух зөвшөөрлөө сунгуулахыг хүсэх нэр төрийн хэрэг байна."],
      ["Je vous saurais gré de bien vouloir examiner mon dossier.", "жө ву сорэ грэ дө бьен вулуар эгзаминэ мон досье", "I would be grateful if you would examine my file.", "Миний материалыг хянаж үзвэл талархах болно."],
      ["Vous trouverez en pièces jointes les justificatifs demandés.", "ву трувөрэ ан пьес жуэнт лэ жюстификатиф дөмандэ", "Please find enclosed the requested supporting documents.", "Шаардсан нотлох бичгүүдийг хавсаргав."],
    ],
    [
      ["“le titre de séjour” is…", "“le titre de séjour” бол…", [["a residence permit", "оршин суух зөвшөөрөл"], ["a hotel booking", "зочид буудлын захиалга"], ["a holiday title", "амралтын гарчиг"]], 0],
      ["“Je vous saurais gré de…” means…", "“Je vous saurais gré de…” гэдэг нь…", [["I would be grateful if you…", "та … бол талархах болно"], ["I know you are grey", "таныг саарал гэдгийг мэднэ"], ["I'm angry that you…", "та … болохоор ууртай байна"]], 0],
      ["Important letters are sent…", "Чухал захидлыг… илгээдэг", ["en recommandé avec accusé de réception", "par SMS", "sans enveloppe"], 0],
    ],
  ),
  FL(
    "fc1-senior-cover-letter",
    ["An advanced cover letter", "Ахисан түвшний мотивацын захидал"],
    ["Presenting achievements and fit for a senior or international position.", "Ахлах эсвэл олон улсын албан тушаалд амжилт, тохирлоо танилцуулах."],
    16,
    [
      T(
        "Se mettre en valeur",
        "Өөрийгөө үнэлүүлэх",
        "At C1, show results, not duties:\n• Fort(e) de dix années d'expérience dans le secteur minier, j'ai piloté (led) des projets d'un montant de 20 millions d'euros.\n• J'ai contribué à réduire de 30 % les coûts logistiques.\n• Mon parcours m'a permis d'acquérir une solide expertise en…\n• Rompu(e) aux négociations internationales (well versed in), je maîtrise parfaitement…\nShow the link with the company: Votre volonté de vous implanter en Asie centrale rejoint pleinement mon projet professionnel.\nEnd with confidence: Je serais heureux(se) de vous exposer plus en détail, lors d'un entretien, la manière dont je pourrais contribuer au développement de…\nAvoid clichés (dynamique, motivé) without proof.",
        "C1 түвшинд үүргээ биш, үр дүнгээ харуул:\n• Fort(e) de dix années d'expérience dans le secteur minier, j'ai piloté des projets d'un montant de 20 millions d'euros. (Уул уурхайн салбарт арван жилийн туршлагатай, 20 сая еврогийн төслүүдийг удирдсан.)\n• J'ai contribué à réduire de 30 % les coûts logistiques. (Логистикийн зардлыг 30 %-иар бууруулахад хувь нэмэр оруулсан.)\n• Mon parcours m'a permis d'acquérir une solide expertise en… (Замнал маань … -д бат мэргэшил олгосон.)\n• Rompu(e) aux négociations internationales, je maîtrise parfaitement… (Олон улсын хэлэлцээрт туршлагатай, … -ийг төгс эзэмшсэн.)\нКомпанитай холбоогоо харуул: Votre volonté de vous implanter en Asie centrale rejoint pleinement mon projet professionnel. (Төв Азид байр сууриа бэхжүүлэх танай эрмэлзэл миний мэргэжлийн төлөвлөгөөтэй бүрэн нийцэж байна.)\нИтгэлтэй төгсгө: Je serais heureux(se) de vous exposer plus en détail, lors d'un entretien, la manière dont je pourrais contribuer au développement de… (Ярилцлагын үеэр … -ын хөгжилд хэрхэн хувь нэмэр оруулж болохоо дэлгэрэнгүй танилцуулахдаа баяртай байх болно.)\нНотолгоогүй хэвшмэл үгээс (dynamique, motivé) зайлсхий.",
      ),
    ],
    [
      ["fort(e) de", "фор(т) дө", "with (the strength of)", "… -тай, … -д тулгуурлан"],
      ["piloter", "пилотэ", "to lead, steer (a project)", "удирдах"],
      ["l'expertise (f)", "лэкспэртиз", "expertise", "мэргэшил"],
      ["rompu(e) à", "ромпю а", "well versed in", "… -д туршлагатай"],
      ["s'implanter", "сэмплантэ", "to establish oneself", "байр сууриа бэхжүүлэх"],
      ["rejoindre", "рөжуэндр", "to match, tie in with", "нийцэх"],
    ],
    [
      ["J'ai piloté l'ouverture de notre bureau à Oulan-Bator.", "жэ пилотэ лувэртюр дө нотр бюро а улан-батор", "I led the opening of our Ulaanbaatar office.", "Би манай Улаанбаатар дахь оффисыг нээх ажлыг удирдсан."],
      ["Mon parcours m'a permis d'acquérir une solide expertise en énergie.", "мон паркур ма пэрми дакэрир үн солид экспэртиз ан нэнэржи", "My career has given me solid expertise in energy.", "Замнал маань эрчим хүчний салбарт бат мэргэшил олгосон."],
      ["Votre projet rejoint pleinement mes ambitions.", "вотр прожэ рөжуэн плэнман мэ замбисьон", "Your project fully matches my ambitions.", "Танай төсөл миний эрмэлзэлтэй бүрэн нийцэж байна."],
    ],
    [
      ["At C1, a cover letter should emphasise…", "C1 түвшинд мотивацын захидал… онцлох ёстой", [["concrete results and achievements", "бодит үр дүн, амжилт"], ["a list of duties", "үүргийн жагсаалт"], ["hobbies", "хобби"]], 0],
      ["“piloter un projet” means…", "“piloter un projet” гэдэг нь…", [["to lead a project", "төсөл удирдах"], ["to fly a plane for a project", "төслийн төлөө онгоц жолоодох"], ["to test a project", "төсөл туршин үзэх"]], 0],
      ["“rompu aux négociations” means…", "“rompu aux négociations” гэдэг нь…", [["well versed in negotiations", "хэлэлцээрт туршлагатай"], ["broken by negotiations", "хэлэлцээрт хугарсан"], ["new to negotiations", "хэлэлцээрт шинэ"]], 0],
    ],
  ),
  FL(
    "fc1-writing-an-editorial",
    ["Writing an editorial or opinion column", "Редакцийн нийтлэл эсвэл үзэл бодлын булан бичих"],
    ["Take a clear stance with style: hook, thesis, arguments, punchline.", "Хэв маягтайгаар тодорхой байр суурь илэрхийлэх: эхлэл, гол санаа, үндэслэл, хурц төгсгөл."],
    16,
    [
      T(
        "L'éditorial",
        "Редакцийн нийтлэл",
        "Unlike the synthesis, the editorial is personal and committed (engagé).\n• Title: short, striking, often a pun or a question: « Le cachemire, une fibre trop chère pour la steppe ? »\n• Hook: a fact, a scene, a paradox.\n• Thesis stated early and clearly.\n• Two or three arguments, with concrete examples; concede and refute (certes… mais…).\n• Style: rhetorical questions, emphasis (c'est… que), a few strong images, varied sentence length.\n• Ending (la chute): a memorable final sentence, often ironic or a call to action: « La steppe n'attendra pas. »\nTone: firm but not insulting; criticise ideas and decisions, not people.",
        "Синтезээс ялгаатай нь редакцийн нийтлэл хувийн, тууштай (engagé).\n• Гарчиг: богино, гайхмаар, ихэвчлэн үгийн тоглоом эсвэл асуулт: « Le cachemire, une fibre trop chère pour la steppe ? » (Ноолуур — талд хэт үнэтэй утас уу?)\n• Эхлэл: баримт, дүр зураг, парадокс.\n• Гол санааг эрт, тодорхой илэрхийлэх.\n• Бодит жишээтэй хоёр-гурван үндэслэл; хүлээн зөвшөөрч, няцаах (certes… mais…).\n• Хэв маяг: риторик асуулт, онцлох (c'est… que), хэдэн хүчтэй дүрслэл, янз бүрийн урттай өгүүлбэр.\n• Төгсгөл (la chute): санаанд үлдэх эцсийн өгүүлбэр, ихэвчлэн егөөдсөн эсвэл уриалга: « La steppe n'attendra pas. » (Тал хүлээхгүй.)\нӨнгө аяс: тууштай боловч доромжлолгүй; хүнийг биш, санаа, шийдвэрийг шүүмжил.",
      ),
    ],
    [
      ["l'éditorial (m)", "лэдиторьяль", "editorial", "редакцийн нийтлэл"],
      ["engagé(e)", "ангажэ", "committed, taking a stance", "тууштай байр суурьтай"],
      ["la chute", "ла шют", "punchline, ending", "хурц төгсгөл"],
      ["le paradoxe", "лө парадокс", "paradox", "парадокс"],
      ["percutant(e)", "пэркютан(т)", "striking, punchy", "хүчтэй, хурц"],
      ["l'appel à l'action", "лапэль а лаксьон", "call to action", "уриалга"],
    ],
    [
      ["Le cachemire, une fibre trop chère pour la steppe ?", "лө кашмир, үн фибр тро шэр пур ла стэп", "Cashmere: a fibre too costly for the steppe?", "Ноолуур — талд хэт үнэтэй утас уу?"],
      ["C'est maintenant qu'il faut agir, pas dans dix ans.", "сэ мэнтөнан киль фо ажир, па дан ди зан", "It's now that we must act, not in ten years.", "Арван жилийн дараа биш, яг одоо үйлдэх хэрэгтэй."],
      ["La steppe n'attendra pas.", "ла стэп натандра па", "The steppe will not wait.", "Тал хүлээхгүй."],
    ],
    [
      ["An editorial is…", "Редакцийн нийтлэл бол…", [["personal and committed", "хувийн, тууштай"], ["strictly neutral", "хатуу саармаг"], ["a list of facts only", "зөвхөн баримтын жагсаалт"]], 0],
      ["“la chute” of an editorial is…", "Редакцийн нийтлэлийн “la chute” бол…", [["its memorable final sentence", "санаанд үлдэх эцсийн өгүүлбэр"], ["its fall in popularity", "алдар нэрийн уналт"], ["the title", "гарчиг"]], 0],
      ["“percutant” means…", "“percutant” гэдэг нь…", [["striking, punchy", "хүчтэй, хурц"], ["percussive music", "цохилтот хөгжим"], ["boring", "уйтгартай"]], 0],
    ],
  ),
  FL(
    "fc1-common-errors-at-c1",
    ["Proofreading: errors that persist at C1", "Засвар: C1 түвшинд үлддэг алдаа"],
    ["Anglicisms, prepositions, agreements and register slips.", "Англи хэлний нөлөө, угтвар үг, зохицол, түвшний алдаа."],
    14,
    [
      T(
        "Les erreurs tenaces",
        "Тууштай алдаанууд",
        "• Calques from English: ✗ Ça fait du sens → Ça a du sens. ✗ Je suis excité (often sexual!) → J'ai hâte / Je suis enthousiaste. ✗ supporter une équipe is OK, but ✗ supporter une idée → soutenir une idée. ✗ réaliser que → se rendre compte que (réaliser = to carry out, in careful style). ✗ adresser un problème → aborder / traiter un problème.\n• Prepositions: se marier avec (not à), penser à (to think of) vs penser de (opinion: Qu'en penses-tu ?), dépendre de, participer à, s'intéresser à, se souvenir de / se rappeler qqch (✗ se rappeler de).\n• Agreements: participle agreement with avoir (les lettres que j'ai écrites); tout / toute / tous (elles sont toutes contentes).\n• Register: no « ça », « super », « genre » in formal writing; prefer cela, très, par exemple.\n• Typography: space before : ; ! ? in France; « » for quotations; capital letters only for the first word in titles.",
        "• Англиас үгчилсэн: ✗ Ça fait du sens → Ça a du sens (утгатай). ✗ Je suis excité (ихэвчлэн бэлгийн утгатай!) → J'ai hâte / Je suis enthousiaste. ✗ supporter une idée → soutenir une idée (дэмжих; supporter une équipe — зөв). ✗ réaliser que → se rendre compte que (ухаарах; réaliser = хэрэгжүүлэх). ✗ adresser un problème → aborder / traiter un problème (асуудал хөндөх).\n• Угтвар: se marier avec (à биш), penser à (… -ийн тухай бодох) ба penser de (санал: Qu'en penses-tu ?), dépendre de, participer à, s'intéresser à, se souvenir de / se rappeler qqch (✗ se rappeler de).\n• Зохицол: avoir-тэй үйлт нэрийн зохицол (les lettres que j'ai écrites); tout / toute / tous (elles sont toutes contentes).\n• Түвшин: албан бичигт « ça », « super », « genre » бүү хэрэглэ; cela, très, par exemple-г илүүд үз.\n• Үсгийн хэв: Францад : ; ! ?-ийн өмнө зай; ишлэлд « »; гарчгийн зөвхөн эхний үгийг том үсгээр.",
      ),
    ],
    [
      ["le calque", "лө кальк", "calque, literal translation", "үгчилсэн орчуулга"],
      ["avoir du sens", "авуар дү санс", "to make sense", "утгатай байх"],
      ["se rendre compte", "сө рандр конт", "to realise", "ухаарах"],
      ["aborder un problème", "абордэ эн проблэм", "to address a problem", "асуудал хөндөх"],
      ["soutenir", "сутөнир", "to support (an idea)", "дэмжих"],
      ["tenace", "тэнас", "persistent", "тууштай, салдаггүй"],
    ],
    [
      ["Cette décision n'a aucun sens.", "сэт дэсизьон на окэн санс", "This decision makes no sense.", "Энэ шийдвэр ямар ч утгагүй."],
      ["Je me suis rendu compte de mon erreur.", "жө мө сүи рандю конт дө мон нэрөр", "I realised my mistake.", "Би алдаагаа ухаарсан."],
      ["Ce rapport aborde la question de l'eau.", "сө рапор аборд ла кэстьон дө ло", "This report addresses the question of water.", "Энэ тайлан усны асуудлыг хөндөж байна."],
    ],
    [
      ["The correct way to say “it makes sense”:", "“утгатай” гэж хэлэх зөв арга:", ["Ça a du sens.", "Ça fait du sens.", "Ça donne du sens."], 0],
      ["“I realised that…” in careful French:", "Нямбай франц хэлээр “Би … гэдгийг ухаарсан”:", ["Je me suis rendu compte que…", "J'ai réalisé que…", "J'ai réalisé de…"], 0],
      ["Which is correct?", "Аль нь зөв вэ?", ["Je me rappelle cette histoire.", "Je me rappelle de cette histoire.", "Je me souviens cette histoire."], 0],
      ["In French typography, before “?” you put…", "Францын үсгийн хэвд “?”-ийн өмнө…", [["a (thin) space", "(нарийн) зай тавина"], ["nothing", "юу ч тавихгүй"], ["a comma", "таслал тавина"]], 0],
    ],
  ),
];

const m8 = [
  FL(
    "fc1-identifying-thesis-and-structure",
    ["Critical reading: thesis and structure", "Шүүмжлэлтэй уншлага: гол санаа ба бүтэц"],
    ["Find the thesis, map the argument and spot the logical links.", "Гол санааг олж, үндэслэлийн зураглал гаргаж, логик холбоосыг илрүүлэх."],
    16,
    [
      T(
        "Lire en profondeur",
        "Гүнзгий унших",
        "1. Paratext: title, author, date, source, genre (essai, tribune, article scientifique). Who is speaking, to whom, when?\n2. Thesis: often in the introduction or conclusion; look for je pense, il faut, nous devons, or an evaluative word.\n3. The thesis being opposed (la thèse adverse): On prétend souvent que… Certains affirment que… — the author usually refutes it.\n4. Logical structure: underline connectors (or, donc, pourtant, en effet, ainsi) to map the reasoning.\n5. Types of arguments: authority (selon le CNRS…), example, figures, analogy, cause-effect, values.\n6. Your evaluation: Is the reasoning valid? Are the examples representative? What is missing?",
        "1. Хавсралт мэдээлэл: гарчиг, зохиогч, огноо, эх сурвалж, төрөл (essai, tribune, эрдэм шинжилгээний өгүүлэл). Хэн, хэнд, хэзээ ярьж байна?\n2. Гол санаа: ихэвчлэн оршил эсвэл дүгнэлтэд; je pense, il faut, nous devons эсвэл үнэлгээний үгийг хай.\n3. Эсрэгцэж буй санаа (la thèse adverse): On prétend souvent que… Certains affirment que… — зохиогч ихэвчлэн үүнийг няцаана.\n4. Логик бүтэц: үндэслэлийн зураглал гаргахын тулд холбоосуудыг (or, donc, pourtant, en effet, ainsi) зур.\n5. Үндэслэлийн төрөл: эрх мэдэл (selon le CNRS…), жишээ, тоо, аналоги, шалтгаан-үр дагавар, үнэт зүйл.\n6. Таны үнэлгээ: Үндэслэл хүчинтэй юу? Жишээнүүд төлөөлөх чадвартай юу? Юу дутуу байна?",
      ),
    ],
    [
      ["le paratexte", "лө паратэкст", "paratext (title, source…)", "хавсралт мэдээлэл"],
      ["la thèse adverse", "ла тэз адвэрс", "opposing view", "эсрэг санаа"],
      ["l'argument d'autorité", "ларгюман доторитэ", "argument from authority", "эрх мэдлийн үндэслэл"],
      ["l'analogie (f)", "ланаложи", "analogy", "аналоги"],
      ["représentatif / représentative", "рөпрэзантатиф / рөпрэзантатив", "representative", "төлөөлөх чадвартай"],
      ["valide", "валид", "valid", "хүчинтэй"],
    ],
    [
      ["On prétend souvent que les jeunes ne lisent plus.", "он прэтан суван кө лэ жөн нө лиз плю", "People often claim young people no longer read.", "Залуучууд ном уншихаа больсон гэж байнга ярьдаг."],
      ["Or, les chiffres de l'édition jeunesse prouvent le contraire.", "ор, лэ шифр дө лэдисьон жөнэс прув лө контрэр", "Yet the figures for youth publishing prove the opposite.", "Гэтэл хүүхэд залуучуудын номын хэвлэлийн тоо эсрэгийг нь нотолж байна."],
      ["L'exemple choisi n'est pas représentatif.", "лэгзампль шуази нэ па рөпрэзантатиф", "The chosen example isn't representative.", "Сонгосон жишээ төлөөлөх чадваргүй."],
    ],
    [
      ["“On prétend souvent que…” usually introduces…", "“On prétend souvent que…” ихэвчлэн… -ийг оруулдаг", [["the opposing view the author will refute", "зохиогчийн няцаах эсрэг санаа"], ["the author's own thesis", "зохиогчийн өөрийн гол санаа"], ["a statistic", "статистик"]], 0],
      ["“Selon le CNRS…” is an argument from…", "“Selon le CNRS…” бол… -ийн үндэслэл", ["authority", "analogy", "emotion"], 0],
      ["To map the reasoning, you should underline…", "Үндэслэлийн зураглал гаргахын тулд… зурах хэрэгтэй", [["the logical connectors", "логик холбоосуудыг"], ["all the adjectives", "бүх тэмдэг нэрийг"], ["the proper names", "оноосон нэрсийг"]], 0],
    ],
  ),
  FL(
    "fc1-implicit-bias-and-manipulation",
    ["Bias, connotation and manipulation", "Хэвшмэл хандлага, дагалдах утга, манипуляци"],
    ["How word choice reveals a point of view.", "Үгийн сонголт үзэл бодлыг хэрхэн илчилдэг вэ."],
    14,
    [
      T(
        "Les mots ne sont pas neutres",
        "Үгс саармаг биш",
        "Connotation: the same reality, different words:\n• des migrants / des exilés / des clandestins — each word reveals a stance.\n• une réforme / une casse sociale (social demolition); un plan de sauvegarde de l'emploi (= layoffs, euphemism).\n• les forces de l'ordre / la police / « les flics » (familiar).\n• un régime vs un gouvernement; un activiste vs un militant.\nOther techniques: the passive without an agent (Des erreurs ont été commises — by whom?), vague sources (selon certains experts), generalisation (les jeunes, les Français), emotional images, selective statistics, false dilemmas.\nAsk: Quel mot l'auteur a-t-il choisi ? Quel autre mot aurait-il pu choisir ? Qu'est-ce que ce choix révèle ?",
        "Дагалдах утга: нэг бодит байдал, өөр өөр үг:\n• des migrants / des exilés / des clandestins (цагаач / цөллөгч / хууль бус) — үг бүр байр суурийг илчилдэг.\n• une réforme / une casse sociale (нийгмийн сүйрэл); un plan de sauvegarde de l'emploi (= ажлаас халалт, эвфемизм).\n• les forces de l'ordre / la police / « les flics » (дотно).\n• un régime ба un gouvernement; un activiste ба un militant.\нБусад арга: үйлдэгчгүй үйлдэгдэх хэв (Des erreurs ont été commises — хэн гаргасан бэ?), тодорхойгүй эх сурвалж (selon certains experts), ерөнхийлөл (les jeunes, les Français), сэтгэл хөдлөлийн дүрслэл, сонгомол статистик, хуурамч сонголт.\нАсуу: Зохиогч ямар үг сонгосон бэ? Өөр ямар үг сонгож болох байсан бэ? Энэ сонголт юуг илчилж байна?",
      ),
    ],
    [
      ["la connotation", "ла конотасьон", "connotation", "дагалдах утга"],
      ["péjoratif / péjorative", "пэжоратиф / пэжоратив", "pejorative", "доромжилсон утгатай"],
      ["mélioratif / méliorative", "мэльоратиф / мэльоратив", "positive in connotation", "эерэг утгатай"],
      ["le parti pris", "лө парти при", "bias, stance", "талыг барьсан байр суурь"],
      ["sélectif / sélective", "сэлэктиф / сэлэктив", "selective", "сонгомол"],
      ["le faux dilemme", "лө фо дилэм", "false dilemma", "хуурамч сонголт"],
    ],
    [
      ["Des erreurs ont été commises, mais par qui ?", "дэ зэрөр зон этэ комиз, мэ пар ки", "Mistakes were made — but by whom?", "Алдаа гарсан, гэхдээ хэн гаргасан бэ?"],
      ["Le choix du mot « clandestin » révèle un parti pris.", "лө шуа дү мо кландэстэн рэвэль эн парти при", "Choosing the word “clandestin” reveals a bias.", "«clandestin» гэдэг үгийг сонгосон нь талыг барьсныг илчилж байна."],
      ["Ce terme est nettement péjoratif.", "сө тэрм э нэтман пэжоратиф", "This term is clearly pejorative.", "Энэ нэр томьёо илт доромжилсон утгатай."],
    ],
    [
      ["“Des erreurs ont été commises” hides…", "“Des erreurs ont été commises” нь… нуудаг", [["who made the mistakes", "алдааг хэн гаргасныг"], ["what the mistakes were", "алдаа юу байсныг"], ["the date", "огноог"]], 0],
      ["“péjoratif” means…", "“péjoratif” гэдэг нь…", [["with a negative connotation", "сөрөг дагалдах утгатай"], ["neutral", "саармаг"], ["old-fashioned", "хуучирсан"]], 0],
      ["“un parti pris” is…", "“un parti pris” бол…", [["a bias", "талыг барьсан хандлага"], ["a political party", "улс төрийн нам"], ["a decision taken", "гаргасан шийдвэр"]], 0],
    ],
  ),
  FL(
    "fc1-popular-science-reading",
    ["Reading: popular science", "Уншлага: шинжлэх ухааны танин мэдэхүй"],
    ["A science article about dinosaurs of the Gobi and how scientific claims are framed.", "Говийн үлэг гүрвэлийн тухай шинжлэх ухааны нийтлэл ба шинжлэх ухааны мэдэгдлийг хэрхэн илэрхийлдэг."],
    16,
    [
      T(
        "Les dinosaures du Gobi",
        "Говийн үлэг гүрвэлүүд",
        "Le désert de Gobi est l'un des plus riches gisements de fossiles de dinosaures au monde. C'est là qu'en 1923, l'expédition américaine de Roy Chapman Andrews a mis au jour les premiers nids d'œufs de dinosaures reconnus par la science. Depuis, des espèces emblématiques comme le Velociraptor ou le Protoceratops y ont été décrites.\nLa célèbre falaise de Bayanzag, surnommée les « falaises flamboyantes », doit son nom à la couleur orangée de ses roches au coucher du soleil. Les fossiles y sont remarquablement bien conservés : les chercheurs estiment que de nombreux animaux auraient été ensevelis brutalement par des tempêtes de sable ou l'effondrement de dunes.\nCependant, ce patrimoine est menacé par le pillage. Plusieurs squelettes exportés illégalement ont été restitués à la Mongolie ces dernières années, dont un Tarbosaurus rendu par les États-Unis en 2013.",
        "Говь цөл бол дэлхийн үлэг гүрвэлийн чулуужсан ясны хамгийн баялаг ордуудын нэг. 1923 онд Рой Чапман Эндрюсийн Америкийн экспедиц шинжлэх ухаанд хүлээн зөвшөөрөгдсөн анхны үлэг гүрвэлийн өндөгтэй үүрийг яг энд илрүүлсэн. Түүнээс хойш Велоцираптор, Протоцератопс зэрэг бэлгэдэлтэй зүйлүүдийг энд тодорхойлсон.\n«Галтай хад» хэмээн алдаршсан Баянзагийн алдарт хад нар жаргах үеийн чулуулгийнхаа улбар шар өнгөөр нэрээ авсан. Чулуужсан яс маш сайн хадгалагдсан: олон амьтныг элсэн шуурга эсвэл манхан нурж гэнэт булсан бололтой гэж судлаачид үздэг.\нГэвч энэ өв дээрэмд заналхийлэгдэж байна. Хууль бусаар гаргасан хэд хэдэн араг ясыг сүүлийн жилүүдэд Монголд буцаан өгсөн бөгөөд тэдний нэг нь 2013 онд АНУ-аас буцаасан Тарбозавр юм.",
      ),
      N(
        "Notice how science writing marks certainty: facts in the indicative (a mis au jour), hypotheses in the conditional (auraient été ensevelis) after « les chercheurs estiment que ».",
        "Шинжлэх ухааны бичвэр итгэлийн зэргийг хэрхэн тэмдэглэдгийг анзаар: баримт ердийн хэвд (a mis au jour), таамаглал « les chercheurs estiment que »-ийн дараа нөхцөлт хэвд (auraient été ensevelis).",
      ),
    ],
    [
      ["le gisement", "лө жизман", "deposit, site", "орд"],
      ["mettre au jour", "мэтр о жур", "to unearth", "илрүүлэх"],
      ["le nid", "лө ни", "nest", "үүр"],
      ["ensevelir", "ансөвөлир", "to bury", "булах"],
      ["le pillage", "лө пийаж", "looting", "дээрэм"],
      ["restituer", "рэститюэ", "to return, restore", "буцаан өгөх"],
    ],
    [
      ["C'est là qu'on a mis au jour les premiers nids d'œufs de dinosaures.", "сэ ла кон на ми о жур лэ прөмье ни дө зө дө динозор", "That's where the first nests of dinosaur eggs were unearthed.", "Үлэг гүрвэлийн өндөгтэй анхны үүрийг яг энд илрүүлсэн."],
      ["De nombreux animaux auraient été ensevelis par des tempêtes de sable.", "дө номбрө занимо орэ этэ ансөвөли пар дэ тампэт дө сабль", "Many animals were probably buried by sandstorms.", "Олон амьтныг элсэн шуурга булсан бололтой."],
      ["Un Tarbosaurus a été restitué à la Mongolie en 2013.", "эн тарбозорюс а этэ рэститюэ а ла монголи ан дө мийль трэз", "A Tarbosaurus was returned to Mongolia in 2013.", "2013 онд Тарбозаврыг Монголд буцаан өгсөн."],
    ],
    [
      ["What did Andrews' expedition find in 1923?", "1923 онд Эндрюсийн экспедиц юу олсон бэ?", [["the first scientifically recognised dinosaur egg nests", "шинжлэх ухаанд хүлээн зөвшөөрөгдсөн анхны үлэг гүрвэлийн өндөгтэй үүр"], ["the first Tarbosaurus skeleton", "анхны Тарбозаврын араг яс"], ["gold", "алт"]], 0],
      ["Why are the cliffs called “flaming”?", "Хадыг яагаад «галтай» гэдэг вэ?", [["their rocks glow orange at sunset", "нар жаргахад чулуулаг нь улбар шараар гэрэлтдэг"], ["volcanoes", "галт уул"], ["frequent fires", "байнгын түймэр"]], 0],
      ["Why is “auraient été ensevelis” in the conditional?", "“auraient été ensevelis” яагаад нөхцөлт хэвд байна вэ?", [["it's a hypothesis, not a proven fact", "нотлогдсон баримт биш, таамаглал"], ["it's a polite request", "эелдэг хүсэлт"], ["it's in the future", "ирээдүйд"]], 0],
      ["What threatens this heritage?", "Энэ өвд юу заналхийлж байна вэ?", [["looting", "дээрэм"], ["tourism only", "зөвхөн аялал жуулчлал"], ["floods", "үер"]], 0],
    ],
  ),
  FL(
    "fc1-reading-hugo",
    ["Literary reading: Victor Hugo", "Уран зохиолын уншлага: Виктор Юго"],
    ["An excerpt from Les Misérables (1862) and how to analyse literary style.", "«Хөөрхийлөлтэй хүмүүс» (1862)-ийн хэсэг ба уран зохиолын хэв маягийг шинжлэх."],
    18,
    [
      T(
        "Les Misérables — Préface",
        "«Хөөрхийлөлтэй хүмүүс» — Өмнөх үг",
        "Victor Hugo (1802–1885), poet, novelist and politician, opened Les Misérables with this famous preface (public domain):\n\n« Tant qu'il existera, par le fait des lois et des mœurs, une damnation sociale créant artificiellement, en pleine civilisation, des enfers, et compliquant d'une fatalité humaine la destinée qui est divine ; tant que les trois problèmes du siècle, la dégradation de l'homme par le prolétariat, la déchéance de la femme par la faim, l'atrophie de l'enfant par la nuit, ne seront pas résolus ; […] tant qu'il y aura sur la terre ignorance et misère, des livres de la nature de celui-ci pourront ne pas être inutiles. »\n\nAnalysis: one immense sentence; anaphora of « tant que » (as long as); the rule of three (l'homme, la femme, l'enfant) with parallel structures; antithesis (civilisation / enfers, humaine / divine); a modest litotes at the end (« pourront ne pas être inutiles » = will be useful).",
        "Яруу найрагч, зохиолч, улс төрч Виктор Юго (1802–1885) «Хөөрхийлөлтэй хүмүүс»-ийг энэхүү алдарт өмнөх үгээр (нийтийн өмч) нээжээ:\n\n« Хууль, ёс заншлын улмаас соёл иргэншлийн дунд зохиомлоор там бий болгож, бурхнаас заяасан хувь тавиланг хүний хараалаар төвөгшүүлдэг нийгмийн хараал оршсоор байх цагт; зууны гурван асуудал — пролетариатаар эр хүний доройтол, өлсгөлөнгөөр эмэгтэйн уналт, харанхуйгаар хүүхдийн хатингаршил — шийдэгдээгүй байх цагт; […] дэлхий дээр мунхаг ба ядуурал байх цагт энэ мэт ном хэрэггүй биш байж магадгүй. »\n\нШинжилгээ: нэг асар урт өгүүлбэр; « tant que » (… цагт)-гийн анафора; зэрэгцээ бүтэцтэй гурвалсан хэмнэл (эр хүн, эмэгтэй, хүүхэд); антитез (соёл иргэншил / там, хүний / бурхны); төгсгөлд даруу литот (« pourront ne pas être inutiles » = хэрэгтэй байх болно).",
      ),
    ],
    [
      ["tant que", "тан кө", "as long as", "… цагт"],
      ["les mœurs (f)", "лэ мөрс", "customs, morals", "ёс заншил"],
      ["la misère", "ла мизэр", "destitution, poverty", "ядуурал"],
      ["la déchéance", "ла дэшэанс", "decline, downfall", "уналт, доройтол"],
      ["la fatalité", "ла фаталитэ", "fate, inevitability", "хувь заяа"],
      ["inutile", "инютиль", "useless", "хэрэггүй"],
    ],
    [
      ["Tant qu'il y aura sur la terre ignorance et misère…", "тан киль и ора сюр ла тэр иньоранс э мизэр", "As long as there is ignorance and poverty on earth…", "Дэлхий дээр мунхаг ба ядуурал байх цагт…"],
      ["Des livres de la nature de celui-ci pourront ne pas être inutiles.", "дэ ливр дө ла натюр дө сөлюи-си пурон нө па зэтр инютиль", "Books such as this one may not be useless.", "Энэ мэт ном хэрэггүй биш байж магадгүй."],
      ["La phrase repose sur l'anaphore de « tant que ».", "ла фраз рөпоз сюр ланафор дө тан кө", "The sentence rests on the anaphora of “tant que”.", "Өгүүлбэр « tant que »-гийн анафорад тулгуурладаг."],
    ],
    [
      ["Which figure is created by repeating « tant que »?", "« tant que »-г давтаж ямар дүрслэл бүтээсэн бэ?", ["anaphora", "chiasmus", "euphemism"], 0],
      ["What are the three problems of the century, according to Hugo?", "Югогийн хэлснээр зууны гурван асуудал юу вэ?", [["the degradation of man, the downfall of woman, the atrophy of the child", "эр хүний доройтол, эмэгтэйн уналт, хүүхдийн хатингаршил"], ["war, plague and famine", "дайн, тахал, өлсгөлөн"], ["kings, priests and money", "хаад, санваартан, мөнгө"]], 0],
      ["« pourront ne pas être inutiles » is a litotes meaning…", "« pourront ne pas être inutiles » нь… гэсэн утгатай литот", [["they will be useful", "хэрэгтэй байх болно"], ["they are useless", "хэрэггүй"], ["they will be banned", "хориглогдоно"]], 0],
    ],
  ),
  FL(
    "fc1-reading-an-essay",
    ["Reading an argumentative essay", "Үндэслэлт эссэ унших"],
    ["A short essay on translation and identity, with critical questions.", "Орчуулга ба өвөрмөц байдлын тухай богино эссэ, шүүмжлэлтэй асуултуудтай."],
    18,
    [
      T(
        "Traduire, est-ce trahir ?",
        "Орчуулах нь урвах уу?",
        "« Traduttore, traditore » : traducteur, traître. Le proverbe italien est si connu qu'on en oublie de l'interroger. Il repose pourtant sur une illusion, celle d'un texte original parfaitement stable, qu'une traduction ne pourrait que dégrader.\nOr, aucun texte n'existe hors de ses lectures. Lorsque l'épopée mongole de Geser est traduite en français, elle perd sans doute certaines allitérations ; mais elle gagne des lecteurs qui, sans elle, n'en auraient jamais soupçonné l'existence. Peut-on parler de trahison quand l'œuvre survit et circule ?\nCertes, la traduction automatique, devenue omniprésente, renforce l'inquiétude : elle produit des phrases correctes mais souvent plates, sans voix. Mais c'est précisément là que se révèle le rôle du traducteur humain : non pas reproduire des mots, mais recréer une voix.\nTraduire, ce n'est donc pas trahir. C'est choisir — et assumer ses choix.",
        "« Traduttore, traditore » : орчуулагч, урвагч. Италийн энэ зүйр үг маш алдартай тул түүнийг эргэлзэн асуухаа мартдаг. Гэвч энэ нь хуурмаг ойлголтод тулгуурладаг: орчуулга зөвхөн доройтуулж чадах төгс тогтвортой эх бичвэр байдаг гэсэн хуурмаг.\нГэтэл ямар ч эх уншлагаасаа гадуур оршдоггүй. Монголын Гэсэрийн туульсыг франц хэлэнд орчуулахад зарим толгой холбох уран аргаа алдах нь мэдээж; харин түүнгүйгээр оршин буйг нь хэзээ ч мэдэхгүй байх байсан уншигчдыг олж авдаг. Бүтээл амьд үлдэж, тархаж байхад урвалт гэж ярьж болох уу?\нМэдээж хаа сайгүй тархсан машин орчуулга санаа зовнилыг нэмэгдүүлдэг: зөв боловч ихэвчлэн хавтгай, дуу хоолойгүй өгүүлбэр гаргадаг. Гэвч хүн орчуулагчийн үүрэг яг энд илэрдэг: үг хуулбарлах бус, дуу хоолойг дахин бүтээх.\нТиймээс орчуулах нь урвах биш. Энэ бол сонгох — мөн сонголтоо хариуцах явдал.",
      ),
    ],
    [
      ["trahir", "траир", "to betray", "урвах"],
      ["l'épopée (f)", "лэпопэ", "epic", "тууль"],
      ["soupçonner", "супсонэ", "to suspect", "сэжиглэх, таамаглах"],
      ["omniprésent(e)", "омнипрэзан(т)", "omnipresent", "хаа сайгүй"],
      ["plat(e)", "пла(т)", "flat, dull", "хавтгай, уйтгартай"],
      ["assumer", "асюмэ", "to take responsibility for", "хариуцах"],
    ],
    [
      ["Il repose pourtant sur une illusion.", "иль рөпоз пуртан сюр үн илюзьон", "Yet it rests on an illusion.", "Гэвч энэ нь хуурмаг ойлголтод тулгуурладаг."],
      ["Peut-on parler de trahison quand l'œuvre survit et circule ?", "пө-тон парлэ дө траизон кан лөвр сюрви э сиркюль", "Can we speak of betrayal when the work survives and circulates?", "Бүтээл амьд үлдэж, тархаж байхад урвалт гэж ярьж болох уу?"],
      ["Traduire, c'est choisir — et assumer ses choix.", "традюир, сэ шуазир — э асюмэ сэ шуа", "To translate is to choose — and to own one's choices.", "Орчуулах нь сонгох — мөн сонголтоо хариуцах явдал."],
    ],
    [
      ["What is the author's thesis?", "Зохиогчийн гол санаа юу вэ?", [["translating is not betraying but choosing", "орчуулах нь урвах биш, сонгох"], ["translation always betrays", "орчуулга үргэлж урвадаг"], ["machine translation is perfect", "машин орчуулга төгс"]], 0],
      ["Which opposing view does the essay start from?", "Эссэ ямар эсрэг санаанаас эхэлдэг вэ?", [["the proverb “traduttore, traditore”", "«traduttore, traditore» зүйр үг"], ["a statistic about translators", "орчуулагчдын тухай статистик"], ["a quotation from Hugo", "Югогийн ишлэл"]], 0],
      ["What concession does the author make (certes)?", "Зохиогч ямар буулт хийсэн бэ (certes)?", [["machine translation increases the worry", "машин орчуулга санаа зовнилыг нэмэгдүүлдэг"], ["Geser cannot be translated", "Гэсэрийг орчуулах боломжгүй"], ["Italian proverbs are always right", "Италийн зүйр үг үргэлж зөв"]], 0],
      ["What does the author see as the human translator's role?", "Зохиогч хүн орчуулагчийн үүргийг юу гэж үздэг вэ?", [["to recreate a voice", "дуу хоолойг дахин бүтээх"], ["to reproduce words exactly", "үгийг яг хуулбарлах"], ["to correct machines", "машиныг засах"]], 0],
    ],
  ),
];

export const frenchC1Part4: Module[] = [
  mod(7, "formal-writing", ["Formal writing", "Албан бичиг"], ["Synthesis, administrative letters, cover letters, editorials and proofreading.", "Синтез, захиргааны захидал, мотивацын захидал, редакцийн нийтлэл, засвар."], m7),
  mod(8, "critical-reading", ["Critical reading", "Шүүмжлэлтэй уншлага"], ["Thesis and structure, bias, popular science, Victor Hugo and an essay.", "Гол санаа ба бүтэц, хэвшмэл хандлага, шинжлэх ухааны танин мэдэхүй, Виктор Юго, эссэ."], m8),
];
