import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Upper Intermediate B2, modules 5–6 (professional communication; formal and informal French). For Mongolian speakers. To be checked by a French teacher. */

const m5 = [
  FL(
    "fb2-formal-letters",
    ["Formal letters", "Албан захидал"],
    ["Layout, openings and the famous French closing formulas.", "Бүтэц, эхлэл ба Францын алдарт төгсгөлийн томьёо."],
    16,
    [
      T(
        "La lettre formelle",
        "Албан захидал",
        "Layout: your details top left; the recipient's details on the right; place and date (Oulan-Bator, le 12 mars 2027); Objet : (subject line); then the greeting.\nGreeting: Madame, / Monsieur, / Madame, Monsieur, (unknown). Madame la Directrice, (to a title). Never “Cher Monsieur” to a stranger.\nOpening: J'ai l'honneur de vous informer que… / Je me permets de vous écrire afin de… / Suite à votre courrier du…, …\nBody: one paragraph per point; use nominalisation and the conditional of politeness.\nClosing formula (one long sentence, repeating the greeting):\n• Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.\n• Veuillez agréer, Monsieur, l'expression de mes sentiments respectueux. (to a superior)\n• Dans l'attente de votre réponse, je vous prie de croire, Madame, Monsieur, à l'assurance de ma considération distinguée.",
        "Бүтэц: таны мэдээлэл зүүн дээд буланд; хүлээн авагчийнх баруун талд; газар, огноо (Oulan-Bator, le 12 mars 2027); Objet : (гарчиг); дараа нь мэндчилгээ.\нМэндчилгээ: Madame, / Monsieur, / Madame, Monsieur, (үл мэдэх). Madame la Directrice, (албан тушаалаар). Танихгүй хүнд хэзээ ч «Cher Monsieur» гэхгүй.\нЭхлэл: J'ai l'honneur de vous informer que… (Танд … -ийг мэдэгдэх нэр төрийн хэрэг байна) / Je me permets de vous écrire afin de… / Suite à votre courrier du…, … (Таны … -ны захидлын дагуу)\нҮндсэн хэсэг: нэг санаанд нэг догол мөр; нэршүүлэлт, эелдгийн нөхцөлт хэв хэрэглэ.\нТөгсгөлийн томьёо (нэг урт өгүүлбэр, мэндчилгээгээ давтана):\n• Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.\n• Veuillez agréer, Monsieur, l'expression de mes sentiments respectueux. (дээд албан тушаалтанд)\n• Dans l'attente de votre réponse, je vous prie de croire, Madame, Monsieur, à l'assurance de ma considération distinguée. (Хариуг тань хүлээж, …)",
      ),
      N(
        "These formulas feel very long, but shortening them to “Cordialement” in a formal letter can seem careless. In emails, “Cordialement” is fine.",
        "Эдгээр томьёо хэт урт санагдах ч албан захидалд «Cordialement» болгож богиносгох нь хайхрамжгүй мэт харагдаж болно. Имэйлд «Cordialement» хэвийн.",
      ),
    ],
    [
      ["l'objet (m)", "лобжэ", "subject (of a letter)", "гарчиг, сэдэв"],
      ["avoir l'honneur de", "авуар лонөр дө", "to have the honour to", "… нэр төрийн хэрэг байх"],
      ["suite à", "сюит а", "following", "… -ын дагуу"],
      ["le courrier", "лө курье", "letter, mail", "захидал"],
      ["agréer", "агрэе", "to accept (formal)", "хүлээн авах (албан)"],
      ["dans l'attente de", "дан латант дө", "awaiting", "… -ыг хүлээж"],
    ],
    [
      ["Suite à votre annonce parue le 3 mai, je me permets de vous écrire.", "сюит а вотр нанонс парю лө труа мэ, жө мө пэрмэ дө ву зэкрир", "Following your advert of 3 May, I am writing to you.", "5-р сарын 3-нд гарсан таны зарын дагуу танд бичиж байна."],
      ["J'ai l'honneur de solliciter un rendez-vous.", "жэ лонөр дө солиситэ эн рандэ-ву", "I have the honour to request a meeting.", "Уулзалтын цаг хүсэх нэр төрийн хэрэг байна."],
      ["Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.", "жө ву при дагрэе, мадам, лэкспрэсьон дө мэ салютасьон дистэнгэ", "Yours faithfully (formal closing).", "Хүндэтгэсэн (албан төгсгөл)."],
    ],
    [
      ["The correct greeting to an unknown recipient:", "Үл мэдэх хүлээн авагчид тохирох мэндчилгээ:", ["Madame, Monsieur,", "Cher Monsieur,", "Salut,"], 0],
      ["“Objet :” in a letter introduces…", "Захидалд “Objet :” нь… -ийг оруулна", [["the subject", "сэдэв"], ["an object you're sending", "илгээж буй зүйл"], ["an objection", "эсэргүүцэл"]], 0],
      ["The closing formula of a formal letter…", "Албан захидлын төгсгөлийн томьёо…", [["repeats the greeting (Madame, Monsieur…)", "мэндчилгээг давтана"], ["is always “Bisous”", "үргэлж «Bisous»"], ["is optional", "заавал биш"]], 0],
    ],
  ),
  FL(
    "fb2-meetings",
    ["Taking part in meetings", "Хуралд оролцох"],
    ["Opening, taking the floor, interrupting politely and summarising.", "Нээх, үг авах, эелдгээр таслах, дүгнэх."],
    14,
    [
      T(
        "Meeting language",
        "Хурлын хэллэг",
        "Chair: Je propose qu'on commence. L'ordre du jour (agenda) comporte trois points. Passons au point suivant. Qui souhaite prendre la parole ?\nTaking the floor: Si je peux me permettre… J'aimerais ajouter quelque chose. Je voudrais revenir sur ce que disait Paul.\nInterrupting: Excusez-moi de vous interrompre, mais… Pardon, juste une précision…\nClarifying: Si je vous ai bien compris, vous voulez dire que… Pourriez-vous préciser ?\nClosing: Pour résumer… On fait le point la semaine prochaine. Qui se charge de (is in charge of) rédiger le compte rendu ?",
        "Даргалагч: Je propose qu'on commence. (Эхэлцгээе.) L'ordre du jour comporte trois points. (Хэлэлцэх асуудал гурван зүйлтэй.) Passons au point suivant. (Дараагийн асуудал руу шилжье.) Qui souhaite prendre la parole ? (Хэн үг хэлэх вэ?)\нҮг авах: Si je peux me permettre… (Зөвшөөрвөл…) J'aimerais ajouter quelque chose. Je voudrais revenir sur ce que disait Paul. (Полын хэлсэн зүйл рүү эргэн оръё.)\нТаслах: Excusez-moi de vous interrompre, mais… (Таны үгийг таслаад уучлаарай, гэхдээ…) Pardon, juste une précision… (Уучлаарай, нэг тодруулга…)\нТодруулах: Si je vous ai bien compris, vous voulez dire que… (Зөв ойлгосон бол та … гэж хэлэх гээд байна уу) Pourriez-vous préciser ? (Тодруулж өгөх үү?)\нХаах: Pour résumer… (Дүгнэвэл…) On fait le point la semaine prochaine. (Ирэх долоо хоногт нөхцөл байдлыг дүгнэнэ.) Qui se charge de rédiger le compte rendu ? (Тэмдэглэлийг хэн бичих вэ?)",
      ),
    ],
    [
      ["l'ordre du jour", "лордр дү жур", "agenda", "хэлэлцэх асуудал"],
      ["prendre la parole", "прандр ла пароль", "to take the floor", "үг хэлэх"],
      ["interrompre", "энтэронпр", "to interrupt", "таслах"],
      ["préciser", "прэсизэ", "to clarify", "тодруулах"],
      ["faire le point", "фэр лө пуэн", "to take stock", "нөхцөл байдлыг дүгнэх"],
      ["le compte rendu", "лө конт рандю", "minutes, report", "тэмдэглэл, тайлан"],
    ],
    [
      ["Excusez-moi de vous interrompre, mais le temps presse.", "экскюзэ-муа дө ву зэнтэронпр, мэ лө тан прэс", "Sorry to interrupt, but time is short.", "Таслаад уучлаарай, гэхдээ цаг давчуу байна."],
      ["Si je vous ai bien compris, le budget est insuffisant.", "си жө ву зэ бьен компри, лө бюджэ э тэнсюфизан", "If I've understood you correctly, the budget is insufficient.", "Зөв ойлгосон бол төсөв хангалтгүй байна."],
      ["Qui se charge du compte rendu ?", "ки сө шарж дү конт рандю", "Who's taking care of the minutes?", "Тэмдэглэлийг хэн хариуцах вэ?"],
    ],
    [
      ["“l'ordre du jour” is…", "“l'ordre du jour” бол…", [["the agenda", "хэлэлцэх асуудал"], ["the order of the day (military)", "өдрийн тушаал"], ["today's date", "өнөөдрийн огноо"]], 0],
      ["To interrupt politely you say…", "Эелдгээр таслахдаа…", ["Excusez-moi de vous interrompre, mais…", "Taisez-vous !", "Ça suffit !"], 0],
      ["“faire le point” means…", "“faire le point” гэдэг нь…", [["to take stock / review the situation", "нөхцөл байдлыг дүгнэх"], ["to make a point in a debate", "маргаанд оноо авах"], ["to stop", "зогсох"]], 0],
    ],
  ),
  FL(
    "fb2-negotiation",
    ["Negotiating", "Хэлэлцээр хийх"],
    ["Proposals, counter-proposals, conditions and reaching an agreement.", "Санал, эсрэг санал, нөхцөл, тохиролцоонд хүрэх."],
    16,
    [
      T(
        "Language of negotiation",
        "Хэлэлцээрийн хэл",
        "Proposing: Nous pourrions envisager… Que diriez-vous de… ? Je vous propose de…\nCountering: Je comprends votre position, cependant… Ce n'est pas tout à fait ce que nous avions prévu. Seriez-vous prêts à… ?\nConditions: À condition que vous… Si vous acceptez…, nous pourrions… Nous serions prêts à baisser le prix, à condition que la commande soit plus importante.\nConceding: Nous pouvons faire un effort sur… C'est notre dernière offre.\nAgreeing: Marché conclu ! (It's a deal!) Nous sommes parvenus à un accord. Il ne reste plus qu'à signer.\nTip: in France, negotiation is often logical and argued; a good argument matters more than warmth.",
        "Санал болгох: Nous pourrions envisager… (… -ийг авч үзэж болох юм) Que diriez-vous de… ? (… -ийн талаар юу гэж бодож байна?) Je vous propose de…\нЭсрэг санал: Je comprends votre position, cependant… (Таны байр суурийг ойлгож байна, гэсэн хэдий ч…) Ce n'est pas tout à fait ce que nous avions prévu. (Энэ бидний төлөвлөсөн зүйл биш.) Seriez-vous prêts à… ? (Та … -д бэлэн үү?)\нНөхцөл: À condition que vous… Si vous acceptez…, nous pourrions… Nous serions prêts à baisser le prix, à condition que la commande soit plus importante. (Захиалга илүү том байх нөхцөлтэйгээр бид үнийг бууруулахад бэлэн.)\нБуулт хийх: Nous pouvons faire un effort sur… (… дээр хөнгөлөлт хийж болно) C'est notre dernière offre. (Энэ бидний сүүлчийн санал.)\нТохирох: Marché conclu ! (Тохирлоо!) Nous sommes parvenus à un accord. (Бид тохиролцоонд хүрлээ.) Il ne reste plus qu'à signer. (Гарын үсэг зурах л үлдлээ.)\нЗөвлөгөө: Францад хэлэлцээр ихэвчлэн логиктой, үндэслэлтэй; дулаахан харилцаанаас сайн үндэслэл чухал.",
      ),
    ],
    [
      ["envisager", "анвизажэ", "to consider", "авч үзэх"],
      ["l'offre (f)", "лофр", "offer", "санал"],
      ["baisser le prix", "бэсэ лө при", "to lower the price", "үнэ буулгах"],
      ["faire un effort", "фэр эн нэфор", "to make a concession", "хөнгөлөлт хийх"],
      ["Marché conclu !", "маршэ конклю", "It's a deal!", "Тохирлоо!"],
      ["parvenir à un accord", "парвөнир а эн накор", "to reach an agreement", "тохиролцоонд хүрэх"],
    ],
    [
      ["Que diriez-vous d'une livraison en deux fois ?", "кө дирье-ву дүн ливрэзон ан дө фуа", "What would you say to delivery in two instalments?", "Хоёр удаагийн хүргэлтийн талаар юу гэж бодож байна?"],
      ["Nous pouvons faire un effort sur le prix si vous payez d'avance.", "ну пуво фэр эн нэфор сюр лө при си ву пэйе даванс", "We can make a concession on price if you pay in advance.", "Урьдчилж төлбөл бид үнэ дээр хөнгөлөлт хийж чадна."],
      ["Parfait, marché conclu !", "парфэ, маршэ конклю", "Perfect, it's a deal!", "Төгс, тохирлоо!"],
    ],
    [
      ["“Que diriez-vous de…?” is used to…", "“Que diriez-vous de…?”-г… хэрэглэнэ", [["make a proposal", "санал тавих"], ["refuse an offer", "саналаас татгалзах"], ["say goodbye", "салах ёс хийх"]], 0],
      ["“C'est notre dernière offre” means…", "“C'est notre dernière offre” гэдэг нь…", [["it's our final offer", "энэ бидний сүүлчийн санал"], ["it's our latest product", "энэ бидний хамгийн сүүлийн бүтээгдэхүүн"], ["it's our first offer", "энэ бидний анхны санал"]], 0],
      ["In French negotiation culture, what tends to matter most?", "Францын хэлэлцээрийн соёлд юу хамгийн чухал байдаг вэ?", [["logical, well-argued reasoning", "логиктой, сайн үндэслэл"], ["gifts", "бэлэг"], ["speaking loudly", "чанга ярих"]], 0],
    ],
  ),
  FL(
    "fb2-presenting-a-project",
    ["Presenting a project", "Төсөл танилцуулах"],
    ["Structure, signposting and describing figures and charts.", "Бүтэц, чиглүүлэх хэллэг, тоо болон графикийг тайлбарлах."],
    16,
    [
      T(
        "Signposting",
        "Чиглүүлэх хэллэг",
        "Introduction: Je vais vous présenter… Mon exposé se divise en trois parties. Dans un premier temps…, dans un deuxième temps…, enfin…\nMoving on: J'en viens maintenant à… Passons à… Comme vous pouvez le voir sur ce graphique…\nFigures: Le chiffre d'affaires (turnover) a augmenté de 15 %. Les ventes ont doublé / ont chuté (fell sharply) / sont restées stables. Près de la moitié (nearly half), un tiers, un quart, environ 2 000.\nConclusion: En résumé… Pour conclure… Je vous remercie de votre attention. Avez-vous des questions ?\nIn French, numbers use a comma for decimals and a space for thousands: 3,5 % ; 12 000.",
        "Оршил: Je vais vous présenter… (Танд … -ийг танилцуулъя) Mon exposé se divise en trois parties. (Миний илтгэл гурван хэсэгтэй.) Dans un premier temps…, dans un deuxième temps…, enfin… (Эхлээд…, дараа нь…, эцэст нь…)\нШилжих: J'en viens maintenant à… (Одоо … руу оръё) Passons à… Comme vous pouvez le voir sur ce graphique… (Энэ график дээрээс харж байгаачлан…)\нТоо: Le chiffre d'affaires a augmenté de 15 %. (Борлуулалтын орлого 15 %-иар өссөн.) Les ventes ont doublé / ont chuté / sont restées stables. (Борлуулалт хоёр дахин өссөн / огцом унасан / тогтвортой байсан.) Près de la moitié (бараг тал), un tiers (гуравны нэг), un quart (дөрөвний нэг), environ 2 000 (2000 орчим).\нДүгнэлт: En résumé… Pour conclure… Je vous remercie de votre attention. (Анхаарал хандуулсанд баярлалаа.) Avez-vous des questions ?\нФранц хэлэнд аравтын бутархайд таслал, мянгатад зай хэрэглэдэг: 3,5 % ; 12 000.",
      ),
    ],
    [
      ["l'exposé (m)", "лэкспозэ", "presentation, talk", "илтгэл"],
      ["le graphique", "лө график", "chart, graph", "график"],
      ["le chiffre d'affaires", "лө шифр дафэр", "turnover, revenue", "борлуулалтын орлого"],
      ["chuter", "шютэ", "to fall sharply", "огцом унах"],
      ["la moitié", "ла муатье", "half", "тал"],
      ["en résumé", "ан рэзюмэ", "in summary", "дүгнэж хэлбэл"],
    ],
    [
      ["Mon exposé se divise en trois parties.", "мон нэкспозэ сө дивиз ан труа парти", "My presentation is divided into three parts.", "Миний илтгэл гурван хэсэгт хуваагдана."],
      ["Comme vous pouvez le voir, les ventes ont doublé en deux ans.", "ком ву пувэ лө вуар, лэ вант зон дублэ ан дө зан", "As you can see, sales doubled in two years.", "Харж байгаачлан борлуулалт хоёр жилд хоёр дахин өссөн."],
      ["Près de la moitié de nos clients viennent d'Asie.", "прэ дө ла муатье дө но клиян вьен дази", "Nearly half of our customers come from Asia.", "Манай үйлчлүүлэгчдийн бараг тал нь Азиас ирдэг."],
    ],
    [
      ["“Les ventes ont chuté” means sales…", "“Les ventes ont chuté” гэдэг нь борлуулалт…", [["fell sharply", "огцом унасан"], ["doubled", "хоёр дахин өссөн"], ["stayed stable", "тогтвортой байсан"]], 0],
      ["“J'en viens maintenant à…” is used to…", "“J'en viens maintenant à…”-г… хэрэглэнэ", [["move on to the next point", "дараагийн санаа руу шилжих"], ["conclude", "дүгнэх"], ["greet the audience", "үзэгчдэд мэндлэх"]], 0],
      ["In French, “3,5 %” is read as…", "Франц хэлэнд “3,5 %”-ийг… гэж уншина", ["trois virgule cinq pour cent", "trois point cinq pour cent", "trente-cinq pour cent"], 0],
    ],
  ),
  FL(
    "fb2-french-workplace-culture",
    ["French workplace culture", "Францын ажлын байрны соёл"],
    ["Hierarchy, lunch, holidays, the right to disconnect and unwritten rules.", "Шатлал, үдийн хоол, амралт, холбоогүй байх эрх ба бичигдээгүй дүрэм."],
    14,
    [
      T(
        "Les codes du travail en France",
        "Францын ажлын соёл",
        "• The legal working week is 35 hours; many managers (cadres) work more but get extra days off (RTT).\n• Five weeks of paid holiday (congés payés) is the legal minimum; August is very quiet.\n• Lunch is important: a real break, often at the canteen or with colleagues; eating at your desk is becoming common but is still seen as a little sad.\n• Since 2017, companies with more than 50 employees must negotiate le droit à la déconnexion — the right not to answer work emails out of hours.\n• Hierarchy can be formal (vous with the boss, titles), but debate in meetings is expected. Criticism is often direct; it's about the idea, not the person.\n• Greetings: bonjour to everyone when you arrive; in some offices, la bise between close colleagues (less since 2020).",
        "• Хуулиар ажлын долоо хоног 35 цаг; олон менежер (cadres) илүү ажилладаг ч нэмэлт амралтын өдөр (RTT) авдаг.\n• Хуулийн доод хэмжээ нь таван долоо хоногийн цалинтай амралт (congés payés); наймдугаар сар маш нам гүм.\n• Үдийн хоол чухал: жинхэнэ завсарлага, ихэвчлэн гуанзанд эсвэл хамт олонтойгоо; ширээн дээрээ хооллох нь түгээмэл болж байгаа ч бага зэрэг гунигтай гэж үздэг.\n• 2017 оноос 50-аас дээш ажилтантай компани le droit à la déconnexion — ажлын бус цагаар ажлын имэйлд хариулахгүй байх эрхийн талаар хэлэлцээр хийх ёстой.\n• Шатлал албан байж болно (даргад vous, цол), гэхдээ хурал дээр маргахыг хүлээдэг. Шүүмжлэл ихэвчлэн шууд; хүний тухай биш, санааны тухай.\n• Мэндчилгээ: ирэхдээ бүгдэд bonjour; зарим оффист ойр хамт олны дунд la bise (хацар үнсэлт; 2020 оноос хойш цөөрсөн).",
      ),
    ],
    [
      ["le cadre", "лө кадр", "manager, executive", "менежер"],
      ["les congés payés", "лэ конжэ пэйе", "paid holiday", "цалинтай амралт"],
      ["la cantine", "ла кантин", "canteen", "гуанз"],
      ["le droit à la déconnexion", "лө друа а ла дэконэксьон", "right to disconnect", "холбоогүй байх эрх"],
      ["la hiérarchie", "ла иерарши", "hierarchy", "шатлал"],
      ["faire la bise", "фэр ла биз", "to greet with cheek kisses", "хацар үнсэлтээр мэндлэх"],
    ],
    [
      ["En France, on a droit à cinq semaines de congés payés.", "ан франс, он на друа а сэнк сөмэн дө конжэ пэйе", "In France you're entitled to five weeks' paid holiday.", "Францад таван долоо хоногийн цалинтай амралт авах эрхтэй."],
      ["Je ne réponds pas aux courriels le week-end : c'est mon droit à la déconnexion.", "жө нө рэпон па о куриэль лө викэнд : сэ мон друа а ла дэконэксьон", "I don't answer emails at weekends: it's my right to disconnect.", "Би амралтын өдөр имэйлд хариулдаггүй: энэ миний холбоогүй байх эрх."],
      ["On déjeune ensemble à la cantine ?", "он дэжөн ансамбль а ла кантин", "Shall we have lunch together at the canteen?", "Гуанзанд хамт үдийн хоол идэх үү?"],
    ],
    [
      ["The legal working week in France is…", "Францад хуулиар ажлын долоо хоног…", ["35 hours", "40 hours", "48 hours"], 0],
      ["“le droit à la déconnexion” protects…", "“le droit à la déconnexion” нь… хамгаалдаг", [["the right not to answer work messages out of hours", "ажлын бус цагаар ажлын мессежэд хариулахгүй байх эрх"], ["the right to free internet", "үнэгүй интернэтийн эрх"], ["the right to strike", "ажил хаях эрх"]], 0],
      ["Criticism in French meetings is often…", "Францын хурал дээрх шүүмжлэл ихэвчлэн…", [["direct, aimed at ideas", "шууд, санаанд чиглэсэн"], ["avoided completely", "огт байхгүй"], ["only written", "зөвхөн бичгээр"]], 0],
    ],
  ),
];

const m6 = [
  FL(
    "fb2-registers-of-french",
    ["Registers: formal, standard and familiar", "Хэлний түвшин: албан, ердийн, дотно"],
    ["Same meaning, three levels: when to use which.", "Нэг утга, гурван түвшин: аль нь хэзээ тохирох вэ."],
    14,
    [
      T(
        "Le registre de langue",
        "Хэлний түвшин",
        "French has clear registers:\n• soutenu (formal / literary): Je n'ai point d'argent. Veuillez patienter. un ouvrage, se rendre, demeurer.\n• courant (standard): Je n'ai pas d'argent. Attendez, s'il vous plaît. un livre, aller, habiter.\n• familier (informal): J'ai pas de fric. Attends deux secondes. un bouquin, se casser (to leave), crécher (to live).\nExamples: la voiture / la bagnole; le travail / le boulot; l'argent / le fric / le pognon; les enfants / les gosses; manger / bouffer; avoir peur / avoir la trouille; un homme / un mec; une femme / une nana.\nUse familier with friends, never in a job interview or a formal letter.",
        "Франц хэл тодорхой түвшинтэй:\n• soutenu (албан / уран зохиолын): Je n'ai point d'argent. Veuillez patienter. (Түр хүлээнэ үү.) un ouvrage (бүтээл), se rendre (очих), demeurer (оршин суух).\n• courant (ердийн): Je n'ai pas d'argent. Attendez, s'il vous plaît. un livre, aller, habiter.\n• familier (дотно): J'ai pas de fric. Attends deux secondes. un bouquin (ном), se casser (явах), crécher (амьдрах).\нЖишээ: la voiture / la bagnole (машин); le travail / le boulot (ажил); l'argent / le fric / le pognon (мөнгө); les enfants / les gosses (хүүхдүүд); manger / bouffer (идэх); avoir peur / avoir la trouille (айх); un homme / un mec (эр хүн); une femme / une nana (эмэгтэй).\нДотно хэллэгийг найзуудтайгаа хэрэглэ, ажлын ярилцлага, албан захидалд хэзээ ч бүү.",
      ),
    ],
    [
      ["le boulot", "лө було", "job, work (informal)", "ажил (ярианы)"],
      ["le fric", "лө фрик", "money (informal)", "мөнгө (ярианы)"],
      ["la bagnole", "ла баньоль", "car (informal)", "машин (ярианы)"],
      ["un bouquin", "эн букэн", "book (informal)", "ном (ярианы)"],
      ["un mec", "эн мэк", "guy (informal)", "залуу (ярианы)"],
      ["avoir la trouille", "авуар ла труй", "to be scared (informal)", "айх (ярианы)"],
    ],
    [
      ["J'ai trop de boulot cette semaine.", "жэ тро дө було сэт сөмэн", "I've got too much work this week.", "Энэ долоо хоногт ажил их байна."],
      ["Veuillez patienter quelques instants.", "вөйе пасьянтэ кэлькө зэнстан", "Please wait a few moments.", "Хэсэг хүлээнэ үү."],
      ["Il a pas de fric pour s'acheter une bagnole.", "иль а па дө фрик пур сашэтэ үн баньоль", "He hasn't got the cash to buy himself a car.", "Түүнд машин авах мөнгө алга."],
    ],
    [
      ["The standard word for “le boulot” is…", "“le boulot”-ийн ердийн үг…", ["le travail", "la boulangerie", "le bureau"], 0],
      ["Which belongs to the formal register?", "Аль нь албан түвшинд хамаарах вэ?", ["Veuillez patienter.", "Attends deux secondes.", "Bouge pas !"], 0],
      ["“avoir la trouille” means…", "“avoir la trouille” гэдэг нь…", [["to be scared", "айх"], ["to be in trouble", "асуудалд орох"], ["to be tired", "ядрах"]], 0],
    ],
  ),
  FL(
    "fb2-spoken-french",
    ["How French is really spoken", "Франц хэлээр бодитоор хэрхэн ярьдаг вэ"],
    ["Dropped ne, on for nous, ellipsis, ça, and filler words.", "Хасагдсан ne, nous-ийн оронд on, товчлол, ça, дүүргэгч үгс."],
    14,
    [
      T(
        "Le français parlé",
        "Ярианы франц хэл",
        "• ne disappears in speech: Je sais pas. C'est pas grave. Il y a pas de problème → Y a pas de souci.\n• on replaces nous: On y va ? On s'est bien amusés.\n• Sounds are swallowed: je suis → chuis; il y a → y a; tu es → t'es; je ne sais pas → chais pas; peut-être → p't-être.\n• Questions without inversion: Tu viens ? Tu fais quoi ? C'est où ?\n• Dislocation (repeating the subject): Mon frère, il habite à Lyon. Ça, je sais pas.\n• Fillers: ben, bah, euh, bon, quoi (at the end), genre (like), du coup (so — very frequent), en fait (actually), voilà.\nYou should understand all this; when speaking, a little du coup and en fait will make you sound natural.",
        "• Ярианд ne алга болдог: Je sais pas. (Мэдэхгүй.) C'est pas grave. (Зүгээр.) Il y a pas de problème → Y a pas de souci. (Асуудалгүй.)\n• nous-ийн оронд on: On y va ? (Явах уу?) On s'est bien amusés. (Бид сайхан зугаацсан.)\n• Авиа залгигдана: je suis → chuis; il y a → y a; tu es → t'es; je ne sais pas → chais pas; peut-être → p't-être.\n• Урвуу байрлалгүй асуулт: Tu viens ? Tu fais quoi ? (Юу хийж байна?) C'est où ? (Хаана вэ?)\n• Өгүүлэгдэхүүнийг давтах: Mon frère, il habite à Lyon. Ça, je sais pas.\n• Дүүргэгч: ben, bah, euh, bon, quoi (төгсгөлд), genre (гэх мэт), du coup (тэгэхээр — маш түгээмэл), en fait (үнэндээ), voilà.\нЭнэ бүгдийг ойлгох хэрэгтэй; ярихдаа бага зэрэг du coup, en fait хэрэглэвэл байгалийн сонсогдоно.",
      ),
    ],
    [
      ["Y a pas de souci.", "я па дө сюси", "No problem.", "Асуудалгүй."],
      ["chais pas", "шэ па", "dunno (je ne sais pas)", "мэдэхгүй (ярианы)"],
      ["du coup", "дү ку", "so, as a result", "тэгэхээр"],
      ["en fait", "ан фэт", "actually", "үнэндээ"],
      ["genre", "жанр", "like (filler)", "гэх мэт (дүүргэгч)"],
      ["T'es où ?", "тэ у", "Where are you?", "Чи хаана байна?"],
    ],
    [
      ["T'es où ? — Chuis dans le métro, j'arrive.", "тэ у — шюи дан лө мэтро, жарив", "Where are you? — I'm on the metro, I'm coming.", "Хаана байна? — Метронд байна, очиж байна."],
      ["Du coup, on fait quoi ce soir ?", "дү ку, он фэ куа сө суар", "So, what are we doing tonight?", "Тэгэхээр өнөө орой юу хийх вэ?"],
      ["En fait, j'ai pas trop compris.", "ан фэт, жэ па тро компри", "Actually, I didn't really understand.", "Үнэндээ сайн ойлгосонгүй."],
    ],
    [
      ["“J'sais pas” is the spoken form of…", "“J'sais pas” бол… -ийн ярианы хэлбэр", ["Je ne sais pas.", "Je suis pas.", "J'ai pas su."], 0],
      ["In speech, “on” usually means…", "Ярианд “on” ихэвчлэн… гэсэн утгатай", [["we", "бид"], ["one / people in general only", "зөвхөн хүмүүс ерөнхийдөө"], ["they", "тэд"]], 0],
      ["“du coup” means…", "“du coup” гэдэг нь…", [["so / as a result", "тэгэхээр"], ["suddenly hit", "гэнэт цохисон"], ["at once", "нэг дор"]], 0],
    ],
  ),
  FL(
    "fb2-slang-and-verlan",
    ["Slang and verlan", "Хар яриа ба верлан"],
    ["Understand young people's French: verlan, abbreviations and common slang.", "Залуусын франц хэлийг ойлгох: верлан, товчлол, түгээмэл хар яриа."],
    14,
    [
      T(
        "Le verlan",
        "Верлан",
        "Verlan (from l'envers, “the reverse”) swaps the syllables of a word:\nfemme → meuf; mec → keum; fou → ouf (C'est ouf ! = It's crazy!); louche → chelou (shady, weird); bizarre → zarbi; fête → teuf; laisse tomber → laisse béton (old).\nAbbreviations: le resto, le ciné, l'appart, la fac (university), le petit-déj, d'acc, à plus (see you later, written A+), sympa, ado (teenager), McDo.\nOther common words: kiffer (to love, like), grave (totally: Je kiffe grave), relou (annoying, verlan of lourd), la flemme (laziness: J'ai la flemme = I can't be bothered), trop (very: C'est trop bien).\nUnderstand it; use it carefully — slang spoken with a foreign accent can sound funny.",
        "Верлан (l'envers буюу «урвуу» гэснээс) үгийн үеийг сольдог:\nfemme → meuf (эмэгтэй); mec → keum (залуу); fou → ouf (C'est ouf ! = Галзуу юм!); louche → chelou (сэжигтэй, хачин); bizarre → zarbi (хачин); fête → teuf (үдэшлэг); laisse tomber → laisse béton (хуучин).\нТовчлол: le resto, le ciné, l'appart (байр), la fac (их сургууль), le petit-déj (өглөөний цай), d'acc (за), à plus (дараа уулзъя, A+ гэж бичнэ), sympa, ado (өсвөр насны), McDo.\нБусад түгээмэл үг: kiffer (дуртай байх), grave (маш: Je kiffe grave), relou (залхуутай, lourd-ийн верлан), la flemme (залхуу: J'ai la flemme = Хийх дургүй байна), trop (маш: C'est trop bien).\нОйлгох хэрэгтэй; болгоомжтой хэрэглэ — гадаад аялгатай хар яриа хөгжилтэй сонсогдож болно.",
      ),
    ],
    [
      ["C'est ouf !", "сэ туф", "It's crazy! (verlan of fou)", "Галзуу юм!"],
      ["chelou", "шөлу", "weird, shady (verlan)", "хачин, сэжигтэй"],
      ["kiffer", "кифэ", "to love, really like", "маш их дуртай байх"],
      ["avoir la flemme", "авуар ла флэм", "can't be bothered", "хийх дургүй байх"],
      ["la fac", "ла фак", "university (informal)", "их сургууль (ярианы)"],
      ["À plus !", "а плюс", "See you later!", "Дараа уулзъя!"],
    ],
    [
      ["Ce concert, c'était ouf !", "сө консэр, сэтэ туф", "That concert was crazy!", "Тэр тоглолт галзуу байсан!"],
      ["J'ai la flemme d'aller à la fac aujourd'hui.", "жэ ла флэм дале а ла фак ожурдюи", "I can't be bothered to go to uni today.", "Өнөөдөр сургууль явах дургүй байна."],
      ["Il est un peu chelou, ce mec.", "иль э тэн пө шөлу, сө мэк", "He's a bit weird, that guy.", "Тэр залуу жаахан хачин юм."],
    ],
    [
      ["“meuf” is verlan for…", "“meuf” нь… -ийн верлан", ["femme", "mère", "neuf"], 0],
      ["“J'ai la flemme” means…", "“J'ai la flemme” гэдэг нь…", [["I can't be bothered", "хийх дургүй байна"], ["I'm on fire", "би шатаж байна"], ["I'm in love", "би дурласан"]], 0],
      ["“C'est trop bien” means…", "“C'est trop bien” гэдэг нь…", [["it's really great", "үнэхээр гоё"], ["it's too good to be true", "хэт сайн тул итгэмээргүй"], ["it's too much", "хэтэрхий их"]], 0],
    ],
  ),
  FL(
    "fb2-tu-or-vous-revisited",
    ["Tu or vous? The finer points", "Tu уу, vous уу? Нарийн тал"],
    ["Switching from vous to tu, workplaces, generations and regions.", "vous-ээс tu руу шилжих, ажлын байр, үеийнхэн, бүс нутаг."],
    14,
    [
      T(
        "Le tutoiement et le vouvoiement",
        "Tu ба vous",
        "• Switching: usually the older or higher-ranking person proposes: On peut se tutoyer ? / On se dit tu ? Refusing is rare but possible.\n• Work: start-ups and young companies often use tu with everyone, including the boss; banks, law firms and administrations stay with vous.\n• Generations: young people use tu among themselves immediately, even with strangers of their age.\n• Family: children say tu to parents; in a few traditional families, vous to grandparents.\n• Regions: in Quebec, tu is much more common, even with shop staff; in Belgium and Switzerland, usage is close to France.\n• Mixed: some colleagues say vous but use first names (vouvoiement + prénom).\nWhen in doubt, use vous and wait.",
        "• Шилжих: ихэвчлэн ахмад эсвэл дээд албан тушаалтан санал болгоно: On peut se tutoyer ? / On se dit tu ? (Бие биедээ tu гэх үү?) Татгалзах нь ховор боловч боломжтой.\n• Ажил: стартап, залуу компаниуд дарга зэрэг бүгдэд tu хэрэглэдэг; банк, хуулийн фирм, төрийн байгууллага vous хэвээр.\n• Үеийнхэн: залуучууд хоорондоо, тэр байтугай үл таних үе тэнгийнхэндээ шууд tu хэрэглэдэг.\n• Гэр бүл: хүүхдүүд эцэг эхдээ tu; цөөн уламжлалт гэр бүлд эмээ өвөөдөө vous.\n• Бүс нутаг: Квебект tu илүү түгээмэл, дэлгүүрийн ажилтанд ч; Бельги, Швейцарьт Францтай ойролцоо.\n• Холимог: зарим хамт олон vous хэрэглэдэг ч нэрээр нь дууддаг (vouvoiement + prénom).\нЭргэлзвэл vous хэрэглээд хүлээ.",
      ),
    ],
    [
      ["tutoyer", "тютуайе", "to say tu", "tu гэж хандах"],
      ["vouvoyer", "вувуайе", "to say vous", "vous гэж хандах"],
      ["le prénom", "лө прэном", "first name", "өөрийн нэр"],
      ["la start-up", "ла стартап", "start-up", "стартап"],
      ["la génération", "ла жэнэрасьон", "generation", "үе"],
      ["dans le doute", "дан лө дут", "when in doubt", "эргэлзвэл"],
    ],
    [
      ["On peut se tutoyer, si tu veux.", "он пө сө тютуайе, си тү вө", "We can say tu to each other, if you like.", "Хүсвэл бие биедээ tu гэж болно."],
      ["Dans ma banque, tout le monde se vouvoie.", "дан ма банк, ту лө монд сө вувуа", "In my bank everyone says vous.", "Манай банкинд бүгд бие биедээ vous гэдэг."],
      ["Dans le doute, vouvoyez !", "дан лө дут, вувуайе", "When in doubt, use vous!", "Эргэлзвэл vous хэрэглээрэй!"],
    ],
    [
      ["Who usually proposes switching to tu?", "tu руу шилжихийг ихэвчлэн хэн санал болгодог вэ?", [["the older or higher-ranking person", "ахмад эсвэл дээд албан тушаалтан"], ["the younger person", "залуу нь"], ["nobody, it just happens", "хэн ч биш, өөрөө болно"]], 0],
      ["Where is tu especially common, even with shop staff?", "tu хаана ялангуяа түгээмэл, дэлгүүрийн ажилтанд ч гэсэн?", ["Quebec", "Paris", "Geneva"], 0],
      ["“vouvoyer” means…", "“vouvoyer” гэдэг нь…", [["to say vous", "vous гэж хандах"], ["to travel", "аялах"], ["to vote", "санал өгөх"]], 0],
    ],
  ),
  FL(
    "fb2-francophone-variation",
    ["French around the world", "Дэлхий дээрх франц хэл"],
    ["Belgian, Swiss, Quebec and African French: numbers, words and accents.", "Бельги, Швейцарь, Квебек, Африкийн франц хэл: тоо, үг, аялга."],
    14,
    [
      T(
        "La francophonie",
        "Франкофони",
        "• Belgium and Switzerland: septante (70), nonante (90) — Switzerland also huitante (80) in some cantons. Belgians say déjeuner for breakfast, dîner for lunch, souper for dinner (as in old French). Swiss: un natel (mobile phone).\n• Quebec: a distinctive accent and many original words: le char (car), magasiner (to shop), la fin de semaine (weekend), le courriel, le dépanneur (corner shop), c'est plate (it's boring), présentement (now). Anglicisms are avoided in writing but common in speech.\n• Africa: more than half of French speakers live in Africa. Local words: une essencerie (petrol station, Senegal), un maquis (open-air restaurant, Côte d'Ivoire), enceinter, deuxième bureau (mistress)…\nAll are correct French. The organisation of French-speaking countries is the OIF (Organisation internationale de la Francophonie).",
        "• Бельги, Швейцарь: septante (70), nonante (90) — Швейцарийн зарим кантонд мөн huitante (80). Бельгичүүд өглөөний цайг déjeuner, үдийн хоолыг dîner, оройн хоолыг souper гэдэг (хуучин франц хэлэнд байсан шиг). Швейцарь: un natel (гар утас).\n• Квебек: өвөрмөц аялга, олон өвөрмөц үг: le char (машин), magasiner (дэлгүүр хэсэх), la fin de semaine (амралтын өдрүүд), le courriel, le dépanneur (булангийн дэлгүүр), c'est plate (уйтгартай), présentement (одоо). Англи үгийг бичгээр зайлсхийдэг ч ярианд түгээмэл.\n• Африк: франц хэлтнүүдийн талаас илүү нь Африкт амьдардаг. Нутгийн үгс: une essencerie (шатахуун түгээх станц, Сенегал), un maquis (задгай ресторан, Кот-д'Ивуар), enceinter, deuxième bureau (амраг)…\нБүгд зөв франц хэл. Франц хэлтэй орнуудын байгууллага бол OIF (Франкофонийн олон улсын байгууллага).",
      ),
      N(
        "This course teaches the standard French of France as a model, but you will be understood everywhere — and should recognise these differences.",
        "Энэ сургалт Францын стандарт франц хэлийг үлгэр болгон заадаг ч та хаа сайгүй ойлгогдоно — эдгээр ялгааг таньж мэдэх хэрэгтэй.",
      ),
    ],
    [
      ["septante", "сэптант", "seventy (Belgium, Switzerland)", "далан (Бельги, Швейцарь)"],
      ["nonante", "нонант", "ninety (Belgium, Switzerland)", "ер (Бельги, Швейцарь)"],
      ["magasiner", "магазинэ", "to go shopping (Quebec)", "дэлгүүр хэсэх (Квебек)"],
      ["le dépanneur", "лө дэпанөр", "corner shop (Quebec)", "булангийн дэлгүүр (Квебек)"],
      ["la fin de semaine", "ла фэн дө сөмэн", "weekend (Quebec)", "амралтын өдрүүд (Квебек)"],
      ["la francophonie", "ла франкофони", "the French-speaking world", "франц хэлтэй ертөнц"],
    ],
    [
      ["À Bruxelles, on dit nonante-deux au lieu de quatre-vingt-douze.", "а брюсэль, он ди нонант-дө о льө дө катрө-вэн-дуз", "In Brussels they say nonante-deux instead of quatre-vingt-douze.", "Брюссельд quatre-vingt-douze-ийн оронд nonante-deux гэдэг."],
      ["Cette fin de semaine, on va magasiner à Montréal.", "сэт фэн дө сөмэн, он ва магазинэ а монрэаль", "This weekend we're going shopping in Montreal.", "Энэ амралтын өдрүүдэд Монреальд дэлгүүр хэснэ."],
      ["Plus de la moitié des francophones vivent en Afrique.", "плюс дө ла муатье дэ франкофон вив ан нафрик", "More than half of French speakers live in Africa.", "Франц хэлтнүүдийн талаас илүү нь Африкт амьдардаг."],
    ],
    [
      ["In Belgium, 90 is…", "Бельгид 90 бол…", ["nonante", "quatre-vingt-dix", "neufante"], 0],
      ["In Quebec, “le char” is…", "Квебект “le char” бол…", [["a car", "машин"], ["a cat", "муур"], ["a chair", "сандал"]], 0],
      ["Where do most French speakers live?", "Франц хэлтнүүдийн ихэнх нь хаана амьдардаг вэ?", ["Africa", "France", "Canada"], 0],
      ["A Belgian “dîner” is…", "Бельгийн “dîner” бол…", [["lunch", "үдийн хоол"], ["dinner", "оройн хоол"], ["breakfast", "өглөөний цай"]], 0],
    ],
  ),
];

export const frenchB2Part3: Module[] = [
  mod(5, "professional-communication", ["Professional communication", "Мэргэжлийн харилцаа"], ["Formal letters, meetings, negotiation, presentations and workplace culture.", "Албан захидал, хурал, хэлэлцээр, илтгэл, ажлын байрны соёл."], m5),
  mod(6, "formal-and-informal-french", ["Formal and informal French", "Албан ба дотно франц хэл"], ["Registers, spoken French, slang, tu and vous, and Francophone variation.", "Хэлний түвшин, ярианы хэл, хар яриа, tu ба vous, франкофони дахь ялгаа."], m6),
];
