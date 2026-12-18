import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Upper Intermediate B2, modules 3–4 (passive and reported speech; complex sentences). For Mongolian speakers. To be checked by a French teacher. */

const m3 = [
  FL(
    "fb2-the-passive",
    ["The passive voice", "Үйлдэгдэх хэв"],
    ["Être + past participle in all tenses, with par or de.", "Бүх цагт être + өнгөрсөн үйлт нэр, par эсвэл de-тэй."],
    16,
    [
      T(
        "Forming the passive",
        "Үйлдэгдэх хэвийг үүсгэх",
        "Only verbs with a direct object can become passive. The tense is carried by être; the participle agrees with the subject:\n• present: La loi est votée par le Parlement.\n• passé composé: Le pont a été construit en 1920.\n• futur: Les résultats seront publiés demain.\n• subjunctive: Il faut que le dossier soit envoyé.\nAgent: par (actions): Ce tableau a été peint par Monet. de (states, feelings, description): Il est aimé de tous. La place est entourée d'arbres.\nFrench uses the passive less than English. It often prefers on: On a volé ma voiture (rather than Ma voiture a été volée).",
        "Зөвхөн шууд тусагдахуунтай үйл үг үйлдэгдэх хэвд орж болно. Цагийг être илэрхийлж, үйлт нэр өгүүлэгдэхүүнтэй зохицно:\n• одоо: La loi est votée par le Parlement. (Хуулийг парламент баталдаг.)\n• passé composé: Le pont a été construit en 1920. (Гүүрийг 1920 онд барьсан.)\n• ирээдүй: Les résultats seront publiés demain. (Дүнг маргааш нийтэлнэ.)\n• subjonctif: Il faut que le dossier soit envoyé.\нҮйлдэгч: par (үйлдэл): Ce tableau a été peint par Monet. de (төлөв, мэдрэмж, дүрслэл): Il est aimé de tous. (Түүнийг бүгд хайрладаг.) La place est entourée d'arbres. (Талбайг мод хүрээлсэн.)\нФранц хэл англиас бага үйлдэгдэх хэв хэрэглэдэг. Ихэвчлэн on-ийг илүүд үздэг: On a volé ma voiture (Ma voiture a été volée-ээс илүү).",
      ),
    ],
    [
      ["voter", "вотэ", "to vote, pass (a law)", "санал өгөх, батлах"],
      ["construire", "констрюир", "to build", "барих"],
      ["publier", "пюблие", "to publish", "нийтлэх"],
      ["entouré(e) de", "антурэ дө", "surrounded by", "… -аар хүрээлэгдсэн"],
      ["peindre", "пэндр", "to paint", "зурах, будах"],
      ["fonder", "фондэ", "to found", "үүсгэн байгуулах"],
    ],
    [
      ["Oulan-Bator a été fondée en 1639.", "улан-батор а этэ фондэ ан сэз сан трант-нөф", "Ulaanbaatar was founded in 1639.", "Улаанбаатар 1639 онд байгуулагдсан."],
      ["Les candidats seront informés par courriel.", "лэ кандида сөрон тэнформэ пар куриэль", "Candidates will be informed by email.", "Нэр дэвшигчдэд имэйлээр мэдэгдэнэ."],
      ["Ce professeur est respecté de tous ses élèves.", "сө профэсөр э рэспэктэ дө тус сэ зэлэв", "This teacher is respected by all his pupils.", "Энэ багшийг бүх сурагчид нь хүндэлдэг."],
    ],
    [
      ["“On a réparé la route.” → passive:", "“On a réparé la route.” → үйлдэгдэх хэв:", ["La route a été réparée.", "La route est réparé.", "La route a réparée."], 0],
      ["Which preposition for a feeling? “Elle est admirée ___ ses collègues.”", "Мэдрэмжид аль угтвар? “Elle est admirée ___ ses collègues.”", ["de", "par", "à"], 0],
      ["Future passive: “Le contrat ___ signé demain.”", "Ирээдүйн үйлдэгдэх: “Le contrat ___ signé demain.”", ["sera", "a été", "serait été"], 0],
    ],
  ),
  FL(
    "fb2-alternatives-to-the-passive",
    ["Alternatives to the passive: on, se faire, pronominal verbs", "Үйлдэгдэх хэвийн орлуулга: on, se faire, өөртөө чиглэсэн үйл үг"],
    ["Ça se mange, il s'est fait voler, on dit que…", "Ça se mange, il s'est fait voler, on dit que…"],
    14,
    [
      T(
        "Three alternatives",
        "Гурван орлуулга",
        "1. on: On parle français au Québec. On m'a dit que… (I was told that…)\n2. Passive pronominal (se + verb), for general truths and usage: Le vin blanc se boit frais. Ça ne se fait pas. (That isn't done.) Ce mot s'écrit avec deux l. Les billets se vendent en ligne.\n3. se faire / se voir + infinitive, when something happens to someone (often negative): Il s'est fait voler son portefeuille. (He had his wallet stolen.) Elle s'est fait opérer. Je me suis fait couper les cheveux. (I had my hair cut.) Il s'est vu refuser l'entrée. (He was refused entry.)",
        "1. on: On parle français au Québec. (Квебект франц хэлээр ярьдаг.) On m'a dit que… (Надад … гэж хэлсэн.)\n2. Өөртөө чиглэсэн үйлдэгдэх хэлбэр (se + үйл үг), ерөнхий үнэн ба хэрэглээнд: Le vin blanc se boit frais. (Цагаан дарсыг хүйтнээр уудаг.) Ça ne se fait pas. (Тэгдэггүй юм.) Ce mot s'écrit avec deux l. (Энэ үгийг хоёр l-ээр бичдэг.) Les billets se vendent en ligne. (Тасалбар онлайнаар зарагддаг.)\n3. se faire / se voir + үйлийн эх, хэн нэгэнд ямар нэг зүйл тохиолдоход (ихэвчлэн сөрөг): Il s'est fait voler son portefeuille. (Түүний түрийвчийг хулгайлуулсан.) Elle s'est fait opérer. (Тэр мэс засал хийлгэсэн.) Je me suis fait couper les cheveux. (Би үсээ засуулсан.) Il s'est vu refuser l'entrée. (Түүнийг оруулахаас татгалзсан.)",
      ),
    ],
    [
      ["Ça ne se fait pas.", "са нө сө фэ па", "That isn't done.", "Тэгдэггүй юм."],
      ["se faire voler", "сө фэр волэ", "to be robbed", "хулгайд алдах"],
      ["le portefeuille", "лө портөфөй", "wallet", "түрийвч"],
      ["se faire opérer", "сө фэр опэрэ", "to have an operation", "мэс засал хийлгэх"],
      ["s'écrire", "сэкрир", "to be written / spelled", "бичигдэх"],
      ["se vendre", "сө вандр", "to be sold", "зарагдах"],
    ],
    [
      ["Il s'est fait voler son téléphone dans le métro.", "иль сэ фэ волэ сон тэлэфон дан лө мэтро", "He had his phone stolen on the metro.", "Тэр метронд утсаа хулгайлуулсан."],
      ["En France, le fromage se mange avant le dessert.", "ан франс, лө фромаж сө манж аван лө дэсэр", "In France cheese is eaten before dessert.", "Францад бяслагийг амттаны өмнө иддэг."],
      ["On m'a dit que le musée était fermé le mardi.", "он ма ди кө лө мюзэ этэ фэрмэ лө марди", "I was told the museum was closed on Tuesdays.", "Музей мягмар гарагт хаалттай гэж надад хэлсэн."],
    ],
    [
      ["“I had my hair cut” is…", "“Би үсээ засуулсан” бол…", ["Je me suis fait couper les cheveux.", "J'ai été coupé les cheveux.", "Je me suis coupé les cheveux par."], 0],
      ["“Ça ne se dit pas” means…", "“Ça ne se dit pas” гэдэг нь…", [["you don't say that", "тэгж хэлдэггүй"], ["it doesn't speak", "энэ ярьдаггүй"], ["nobody told me", "надад хэн ч хэлээгүй"]], 0],
      ["“Il s'est vu refuser son visa” means…", "“Il s'est vu refuser son visa” гэдэг нь…", [["he was refused his visa", "түүнд виз олгохоос татгалзсан"], ["he saw his visa", "тэр визээ харсан"], ["he refused the visa", "тэр визээс татгалзсан"]], 0],
    ],
  ),
  FL(
    "fb2-reported-speech-statements",
    ["Reported speech: statements and orders", "Шууд бус яриа: мэдэгдэл ба тушаал"],
    ["Il dit que…, il m'a demandé de…, and the changes of person and time.", "Il dit que…, il m'a demandé de…, хүн ба цагийн өөрчлөлт."],
    16,
    [
      T(
        "From direct to indirect",
        "Шууднаас шууд бус руу",
        "Statements: dire / affirmer / expliquer / annoncer que + clause.\n• « Je suis fatigué. » → Il dit qu'il est fatigué. → Il a dit qu'il était fatigué.\nOrders and requests: demander / dire / conseiller à quelqu'un de + infinitive.\n• « Ferme la porte ! » → Il m'a demandé de fermer la porte.\n• « Ne parlez pas ! » → Il nous a dit de ne pas parler.\nWith a past main verb, time words change too:\naujourd'hui → ce jour-là; hier → la veille; demain → le lendemain; la semaine prochaine → la semaine suivante; il y a deux jours → deux jours plus tôt; maintenant → à ce moment-là; ici → là.",
        "Мэдэгдэл: dire / affirmer / expliquer / annoncer que + өгүүлбэр.\n• « Je suis fatigué. » → Il dit qu'il est fatigué. → Il a dit qu'il était fatigué. (Тэр ядарсан гэж хэлсэн.)\нТушаал ба хүсэлт: demander / dire / conseiller à quelqu'un de + үйлийн эх.\n• « Ferme la porte ! » → Il m'a demandé de fermer la porte. (Тэр надаас хаалгаа хаахыг хүссэн.)\n• « Ne parlez pas ! » → Il nous a dit de ne pas parler. (Тэр биднийг битгий ярь гэсэн.)\нГол үйл үг өнгөрсөн цагт байвал цагийн үгс ч өөрчлөгдөнө:\naujourd'hui → ce jour-là (тэр өдөр); hier → la veille (өмнөх өдөр); demain → le lendemain (дараагийн өдөр); la semaine prochaine → la semaine suivante (дараагийн долоо хоног); il y a deux jours → deux jours plus tôt (хоёр өдрийн өмнө); maintenant → à ce moment-là; ici → là.",
      ),
    ],
    [
      ["le discours indirect", "лө дискур эндирэкт", "reported speech", "шууд бус яриа"],
      ["expliquer", "эксплике", "to explain", "тайлбарлах"],
      ["conseiller de", "консэйе дө", "to advise to", "… -ыг зөвлөх"],
      ["la veille", "ла вэй", "the day before", "өмнөх өдөр"],
      ["le lendemain", "лө ландмэн", "the following day", "дараагийн өдөр"],
      ["suivant(e)", "сюиван(т)", "following", "дараагийн"],
    ],
    [
      ["Elle m'a dit qu'elle partirait le lendemain.", "эль ма ди кэль партирэ лө ландмэн", "She told me she would leave the next day.", "Тэр дараагийн өдөр нь явна гэж надад хэлсэн."],
      ["Le médecin m'a conseillé de me reposer.", "лө мэдсэн ма консэйе дө мө рөпозэ", "The doctor advised me to rest.", "Эмч надад амрахыг зөвлөсөн."],
      ["Il a expliqué qu'il avait raté son train la veille.", "иль а эксплике киль авэ ратэ сон трэн ла вэй", "He explained he had missed his train the day before.", "Тэр өмнөх өдөр нь галт тэрэгнээсээ хоцорсон гэж тайлбарласан."],
    ],
    [
      ["« Je viendrai demain. » → Il a dit qu'il ___ le lendemain.", "« Je viendrai demain. » → Il a dit qu'il ___ le lendemain.", ["viendrait", "viendra", "venait"], 0],
      ["« Asseyez-vous ! » → Il nous a demandé ___.", "« Asseyez-vous ! » → Il nous a demandé ___.", ["de nous asseoir", "que nous asseyons", "nous asseoir"], 0],
      ["In reported speech, “hier” becomes…", "Шууд бус яриад “hier” нь… болно", ["la veille", "le lendemain", "ce jour-là"], 0],
    ],
  ),
  FL(
    "fb2-reported-questions",
    ["Reported questions", "Шууд бус асуулт"],
    ["Il m'a demandé si…, ce que…, où…, pourquoi…", "Il m'a demandé si…, ce que…, où…, pourquoi…"],
    14,
    [
      T(
        "Questions in reported speech",
        "Шууд бус ярианы асуулт",
        "No inversion, no est-ce que, no question mark:\n• Yes/no questions → si: « Tu viens ? » → Il m'a demandé si je venais.\n• Qu'est-ce que / que → ce que: « Qu'est-ce que tu fais ? » → Il m'a demandé ce que je faisais.\n• Qu'est-ce qui → ce qui: « Qu'est-ce qui se passe ? » → Il a demandé ce qui se passait.\n• Question words stay: où, quand, comment, pourquoi, combien, qui, quel: « Où habites-tu ? » → Elle m'a demandé où j'habitais.\nAlso: se demander (to wonder): Je me demande s'il viendra. Je ne sais pas ce qu'il veut.",
        "Урвуу байрлал, est-ce que, асуултын тэмдэг байхгүй:\n• Тийм/үгүй асуулт → si: « Tu viens ? » → Il m'a demandé si je venais. (Тэр намайг ирэх эсэхийг асуусан.)\n• Qu'est-ce que / que → ce que: « Qu'est-ce que tu fais ? » → Il m'a demandé ce que je faisais. (Юу хийж байгааг минь асуусан.)\n• Qu'est-ce qui → ce qui: « Qu'est-ce qui se passe ? » → Il a demandé ce qui se passait. (Юу болж байгааг асуусан.)\n• Асуух үгс хэвээр үлдэнэ: où, quand, comment, pourquoi, combien, qui, quel: « Où habites-tu ? » → Elle m'a demandé où j'habitais.\нМөн: se demander (гайхах, бодох): Je me demande s'il viendra. (Тэр ирэх болов уу гэж бодож байна.) Je ne sais pas ce qu'il veut. (Түүний юу хүсэж байгааг мэдэхгүй.)",
      ),
    ],
    [
      ["se demander", "сө дөмандэ", "to wonder", "гайхах, эргэцүүлэх"],
      ["ce que", "сө кө", "what (object)", "юу (тусагдахуун)"],
      ["ce qui", "сө ки", "what (subject)", "юу (өгүүлэгдэхүүн)"],
      ["savoir si", "савуар си", "to know whether", "… эсэхийг мэдэх"],
      ["se passer", "сө пасэ", "to happen", "болох, тохиолдох"],
      ["vouloir savoir", "вулуар савуар", "to want to know", "мэдэхийг хүсэх"],
    ],
    [
      ["Le douanier m'a demandé ce que j'avais dans ma valise.", "лө дуанье ма дөмандэ сө кө жавэ дан ма вализ", "The customs officer asked me what I had in my suitcase.", "Гаалийн ажилтан чемоданд минь юу байгааг асуусан."],
      ["Je me demande si elle a reçu ma lettre.", "жө мө дөманд си эль а рөсү ма лэтр", "I wonder if she received my letter.", "Тэр миний захидлыг авсан болов уу гэж бодож байна."],
      ["Ils voulaient savoir pourquoi le vol était annulé.", "иль вулэ савуар пуркуа лө воль этэ танюлэ", "They wanted to know why the flight was cancelled.", "Тэд нислэг яагаад цуцлагдсаныг мэдэхийг хүссэн."],
    ],
    [
      ["« Tu as faim ? » → Il m'a demandé ___ j'avais faim.", "« Tu as faim ? » → Il m'a demandé ___ j'avais faim.", ["si", "que", "ce que"], 0],
      ["« Qu'est-ce que tu veux ? » → Elle m'a demandé ___ je voulais.", "« Qu'est-ce que tu veux ? » → Elle m'a demandé ___ je voulais.", ["ce que", "qu'est-ce que", "ce qui"], 0],
      ["« Qu'est-ce qui ne va pas ? » → Il a demandé ___ n'allait pas.", "« Qu'est-ce qui ne va pas ? » → Il a demandé ___ n'allait pas.", ["ce qui", "ce que", "qui"], 0],
    ],
  ),
  FL(
    "fb2-listening-reporting-an-interview",
    ["Listening: reporting an interview", "Сонсгол: ярилцлагыг дамжуулах"],
    ["A journalist interviews a Mongolian chef in Paris; then report what was said.", "Сэтгүүлч Парис дахь монгол тогоочоос ярилцлага авна; дараа нь хэлсэн зүйлийг дамжуул."],
    16,
    [
      T(
        "L'interview",
        "Ярилцлага",
        "Listen to the examples first, then read.\n\nJournaliste : Pourquoi avez-vous ouvert un restaurant mongol à Paris ?\nChef Naran : Parce que les Parisiens ne connaissaient que le « barbecue mongol », qui n'a rien de mongol ! Je voulais leur montrer notre vraie cuisine.\nJournaliste : Qu'est-ce qui plaît le plus à vos clients ?\nChef Naran : Les buuz, sans hésiter. Et le thé au lait salé les surprend toujours.\nJournaliste : Avez-vous des projets ?\nChef Naran : Oui, j'ouvrirai un deuxième restaurant à Lyon l'année prochaine.\n\nReported version: Le journaliste a demandé au chef pourquoi il avait ouvert un restaurant mongol à Paris. Il a répondu que les Parisiens ne connaissaient que le « barbecue mongol » et qu'il voulait leur montrer la vraie cuisine de son pays. Il a ajouté que ce qui plaisait le plus, c'étaient les buuz, et qu'il ouvrirait un deuxième restaurant à Lyon l'année suivante.",
        "Эхлээд жишээнүүдийг сонсоод дараа нь унш.\n\нСэтгүүлч: Та яагаад Парист монгол ресторан нээсэн бэ?\нТогооч Наран: Учир нь парисчууд зөвхөн «монгол шарсан мах» гэдгийг л мэддэг байсан, гэтэл тэр огт монгол биш! Би тэдэнд жинхэнэ хоолоо үзүүлмээр байсан.\нСэтгүүлч: Үйлчлүүлэгчдэд тань юу хамгийн их таалагддаг вэ?\нТогооч Наран: Бууз, эргэлзээгүй. Мөн давстай сүүтэй цай тэднийг үргэлж гайхшруулдаг.\нСэтгүүлч: Төлөвлөгөө байна уу?\нТогооч Наран: Тийм, ирэх жил Лионд хоёр дахь ресторанаа нээнэ.\n\нШууд бус хувилбар: Сэтгүүлч тогоочоос яагаад Парист монгол ресторан нээснийг асуув. Тэр парисчууд зөвхөн «монгол шарсан мах» мэддэг байсан бөгөөд эх орныхоо жинхэнэ хоолыг үзүүлэхийг хүссэн гэж хариулав. Хамгийн их таалагддаг нь бууз бөгөөд дараа жил нь Лионд хоёр дахь ресторанаа нээнэ гэж нэмж хэлэв.",
      ),
    ],
    [
      ["répondre", "рэпондр", "to answer", "хариулах"],
      ["ajouter", "ажутэ", "to add", "нэмэх"],
      ["sans hésiter", "сан зэзитэ", "without hesitation", "эргэлзээгүй"],
      ["le thé au lait salé", "лө тэ о лэ салэ", "salted milk tea", "давстай сүүтэй цай"],
      ["surprendre", "сюрпрандр", "to surprise", "гайхшруулах"],
      ["n'avoir rien de", "навуар рьен дө", "to have nothing of", "… -тэй огт хамаагүй"],
    ],
    [
      ["Les Parisiens ne connaissaient que le « barbecue mongol ».", "лэ паризьен нө конэсэ кө лө барбөкю монголь", "Parisians only knew “Mongolian barbecue”.", "Парисчууд зөвхөн «монгол шарсан мах»-ыг мэддэг байсан."],
      ["Il a répondu qu'il voulait leur montrer la vraie cuisine.", "иль а рэпонди киль вулэ лөр монтрэ ла врэ кюизин", "He answered that he wanted to show them the real cuisine.", "Тэр тэдэнд жинхэнэ хоолыг үзүүлэхийг хүссэн гэж хариулсан."],
      ["Il a ajouté qu'il ouvrirait un restaurant à Lyon.", "иль а ажутэ киль уврирэ эн рэсторан а лион", "He added that he would open a restaurant in Lyon.", "Тэр Лионд ресторан нээнэ гэж нэмж хэлсэн."],
    ],
    [
      ["Why did Naran open the restaurant?", "Наран яагаад ресторан нээсэн бэ?", [["to show Parisians real Mongolian cuisine", "парисчуудад жинхэнэ монгол хоол үзүүлэхийн тулд"], ["because Paris has many Mongolians", "Парист монгол хүн олон учраас"], ["because barbecue is popular", "шарсан мах алдартай учраас"]], 0],
      ["What always surprises the customers?", "Үйлчлүүлэгчдийг юу үргэлж гайхшруулдаг вэ?", [["salted milk tea", "давстай сүүтэй цай"], ["the buuz", "бууз"], ["the prices", "үнэ"]], 0],
      ["“l'année prochaine” in reported speech (past) becomes…", "Шууд бус ярианд (өнгөрсөн) “l'année prochaine” нь… болно", ["l'année suivante", "l'année dernière", "cette année"], 0],
      ["“j'ouvrirai” in reported speech (past) becomes…", "Шууд бус ярианд (өнгөрсөн) “j'ouvrirai” нь… болно", ["il ouvrirait", "il ouvrira", "il ouvrait"], 0],
    ],
  ),
];

const m4 = [
  FL(
    "fb2-concession-bien-que",
    ["Concession: bien que, quoique, quoi que", "Буулт: bien que, quoique, quoi que"],
    ["Although, whatever, however: concessive structures with the subjunctive.", "Хэдий ч, юу ч … , хичнээн ч: subjonctif-тэй буултын бүтэц."],
    16,
    [
      T(
        "Although",
        "Хэдий ч",
        "• bien que / quoique + subjunctive (although): Bien qu'il soit malade, il travaille. Quoiqu'elle ait peu d'argent, elle voyage beaucoup.\n• quoi que (in two words) + subjunctive = whatever: Quoi que tu fasses, je t'aiderai.\n• qui que = whoever; où que = wherever: Où que tu ailles, appelle-moi.\n• si / aussi + adjective + que + subjunctive (however): Si difficile que ce soit, il faut essayer.\n• même si + indicative, malgré + noun, avoir beau + infinitive (B1 review).\n• pourtant, néanmoins (nevertheless), toutefois, il n'empêche que (all the same).",
        "• bien que / quoique + subjonctif (хэдий ч): Bien qu'il soit malade, il travaille. (Өвчтэй ч ажиллаж байна.) Quoiqu'elle ait peu d'argent, elle voyage beaucoup.\n• quoi que (хоёр үгээр) + subjonctif = юу ч … -сан: Quoi que tu fasses, je t'aiderai. (Юу ч хийсэн би чамд тусална.)\n• qui que = хэн ч; où que = хаана ч: Où que tu ailles, appelle-moi. (Хаашаа ч явсан над руу залга.)\n• si / aussi + тэмдэг нэр + que + subjonctif (хичнээн … ч): Si difficile que ce soit, il faut essayer. (Хичнээн хэцүү байсан ч оролдох хэрэгтэй.)\n• même si + ердийн хэв, malgré + нэр үг, avoir beau + үйлийн эх (B1 давтлага).\n• pourtant, néanmoins (гэсэн хэдий ч), toutefois, il n'empêche que (ямар ч байсан).",
      ),
      N(
        "quoique (one word) = although; quoi que (two words) = whatever. Both take the subjunctive.",
        "quoique (нэг үг) = хэдий ч; quoi que (хоёр үг) = юу ч. Хоёулаа subjonctif авна.",
      ),
    ],
    [
      ["bien que", "бьен кө", "although", "хэдий ч"],
      ["quoi que", "куа кө", "whatever", "юу ч … -сан"],
      ["où que", "у кө", "wherever", "хаана ч"],
      ["néanmoins", "нэанмуэн", "nevertheless", "гэсэн хэдий ч"],
      ["il n'empêche que", "иль нанпэш кө", "all the same", "ямар ч байсан"],
      ["toutefois", "тутфуа", "however", "гэсэн ч"],
    ],
    [
      ["Bien qu'il fasse froid, les enfants jouent dehors.", "бьен киль фас фруа, лэ занфан жу дөор", "Although it's cold, the children are playing outside.", "Хүйтэн байгаа ч хүүхдүүд гадаа тоглож байна."],
      ["Quoi que tu dises, je ne changerai pas d'avis.", "куа кө тү диз, жө нө шанжөрэ па дави", "Whatever you say, I won't change my mind.", "Чи юу ч хэлсэн би бодлоо өөрчлөхгүй."],
      ["Si étrange que cela paraisse, c'est vrai.", "си этранж кө сөла парэс, сэ врэ", "However strange it may seem, it's true.", "Хичнээн хачин санагдсан ч үнэн."],
    ],
    [
      ["“Bien qu'il ___ tard, nous continuons.” (être)", "“Bien qu'il ___ tard, nous continuons.” (être)", ["soit", "est", "sera"], 0],
      ["“___ tu fasses, fais-le bien.” (whatever)", "“___ tu fasses, fais-le bien.” (юу ч)", ["Quoi que", "Quoique", "Bien que"], 0],
      ["“Même si” takes…", "“Même si”…", [["the indicative", "ердийн хэв авна"], ["the subjunctive", "subjonctif авна"], ["the infinitive", "үйлийн эх авна"]], 0],
      ["“néanmoins” means…", "“néanmoins” гэдэг нь…", [["nevertheless", "гэсэн хэдий ч"], ["at least", "наад зах нь"], ["neither", "аль нь ч биш"]], 0],
    ],
  ),
  FL(
    "fb2-conditions-and-hypotheses",
    ["Conditions: à condition que, à moins que, au cas où", "Нөхцөл: à condition que, à moins que, au cas où"],
    ["Provided that, unless, in case: which mood goes with which conjunction.", "… нөхцөлтэйгээр, … -аас бусад тохиолдолд, хэрэв … бол: аль холбоос аль хэвтэй вэ."],
    14,
    [
      T(
        "Expressing conditions",
        "Нөхцөл илэрхийлэх",
        "• à condition que + subjunctive (provided that): Je te prête ma voiture à condition que tu sois prudent. Same subject: à condition de + infinitive.\n• à moins que (ne) + subjunctive (unless): Nous partirons à 8 h, à moins qu'il (ne) pleuve. The ne here is optional and has no negative meaning (ne explétif).\n• pourvu que + subjunctive (as long as; also “let's hope”): Pourvu qu'il fasse beau demain !\n• au cas où + conditional (in case): Prends un parapluie au cas où il pleuvrait.\n• en cas de + noun: En cas d'urgence, appelez le 112.\n• sinon (otherwise): Dépêche-toi, sinon on va rater le train.",
        "• à condition que + subjonctif (… нөхцөлтэйгээр): Je te prête ma voiture à condition que tu sois prudent. (Болгоомжтой байх нөхцөлтэйгээр машинаа зээлүүлье.) Нэг өгүүлэгдэхүүн бол: à condition de + үйлийн эх.\n• à moins que (ne) + subjonctif (… -аас бусад тохиолдолд): Nous partirons à 8 h, à moins qu'il (ne) pleuve. (Бороо орохгүй л бол 8 цагт гарна.) Энд ne заавал биш бөгөөд үгүйсгэх утгагүй (ne explétif).\n• pourvu que + subjonctif (… л бол; мөн «… болоосой»): Pourvu qu'il fasse beau demain ! (Маргааш цаг сайхан болоосой!)\n• au cas où + нөхцөлт хэв (хэрэв … бол гэж): Prends un parapluie au cas où il pleuvrait. (Бороо орох вий гээд шүхэр ав.)\n• en cas de + нэр үг: En cas d'urgence, appelez le 112. (Яаралтай үед 112 руу залга.)\n• sinon (эс бөгөөс): Dépêche-toi, sinon on va rater le train. (Яар, эс бөгөөс галт тэрэгнээсээ хоцорно.)",
      ),
    ],
    [
      ["à condition que", "а кондисьон кө", "provided that", "… нөхцөлтэйгээр"],
      ["à moins que", "а муэн кө", "unless", "… -аас бусад тохиолдолд"],
      ["pourvu que", "пурвү кө", "as long as; let's hope", "… л бол; … болоосой"],
      ["au cas où", "о ка у", "in case", "хэрэв … бол гэж"],
      ["en cas d'urgence", "ан ка дюржанс", "in an emergency", "яаралтай үед"],
      ["sinon", "синон", "otherwise", "эс бөгөөс"],
    ],
    [
      ["J'accepte, à condition que vous me payiez d'avance.", "жаксэпт, а кондисьон кө ву мө пэйе даванс", "I accept, provided you pay me in advance.", "Урьдчилж төлөх нөхцөлтэйгээр би зөвшөөрч байна."],
      ["Pourvu qu'il n'y ait pas de neige sur la route !", "пурвү киль ни э па дө нэж сюр ла рут", "Let's hope there's no snow on the road!", "Зам дээр цас байхгүй байгаасай!"],
      ["Garde mon numéro au cas où tu aurais un problème.", "гард мон нюмэро о ка у тү орэ эн проблэм", "Keep my number in case you have a problem.", "Асуудал гарвал гэж миний дугаарыг хадгал."],
    ],
    [
      ["“au cas où” is followed by…", "“au cas où”-гийн дараа… ирнэ", [["the conditional", "нөхцөлт хэв"], ["the subjunctive", "subjonctif"], ["a noun", "нэр үг"]], 0],
      ["“Je viendrai, à moins que je ___ malade.”", "“Je viendrai, à moins que je ___ malade.”", ["sois", "suis", "serais"], 0],
      ["“Pourvu qu'il fasse beau !” means…", "“Pourvu qu'il fasse beau !” гэдэг нь…", [["let's hope the weather is nice!", "цаг сайхан болоосой!"], ["it's nice, provided…", "сайхан байна, хэрэв…"], ["he made it nice", "тэр сайхан болгосон"]], 0],
    ],
  ),
  FL(
    "fb2-subjunctive-conjunctions",
    ["Time and purpose with the subjunctive", "Subjonctif-тэй цаг ба зорилго"],
    ["Avant que, jusqu'à ce que, en attendant que, pour que, afin que, de peur que.", "Avant que, jusqu'à ce que, en attendant que, pour que, afin que, de peur que."],
    14,
    [
      T(
        "Conjunctions + subjunctive",
        "Холбоос + subjonctif",
        "Time:\n• avant que (ne) — before: Rentre avant qu'il (ne) fasse nuit. Same subject: avant de + infinitive.\n• jusqu'à ce que — until: Attends ici jusqu'à ce que je revienne.\n• en attendant que — while waiting for: Lis un livre en attendant que le train arrive.\nBut après que takes the indicative (the action is real): Après qu'il est parti, on a rangé. (Many French speakers use the subjunctive here; formally, use the indicative.)\nPurpose:\n• pour que / afin que — so that: Je parle lentement pour que tu comprennes.\n• de peur que / de crainte que (ne) — for fear that: Il cache son argent de peur qu'on (ne) le vole.\n• sans que — without: Il est parti sans que je le voie.",
        "Цаг:\n• avant que (ne) — … -аас өмнө: Rentre avant qu'il (ne) fasse nuit. (Харанхуй болохоос өмнө гэртээ ир.) Нэг өгүүлэгдэхүүн бол: avant de + үйлийн эх.\n• jusqu'à ce que — … хүртэл: Attends ici jusqu'à ce que je revienne. (Намайг буцаж иртэл энд хүлээ.)\n• en attendant que — … -ыг хүлээх зуур: Lis un livre en attendant que le train arrive.\нГэхдээ après que нь ердийн хэв авна (үйлдэл бодитой): Après qu'il est parti, on a rangé. (Олон франц хүн энд subjonctif хэрэглэдэг ч албан ёсоор ердийн хэв.)\нЗорилго:\n• pour que / afin que — … -ын тулд: Je parle lentement pour que tu comprennes. (Чамайг ойлгохын тулд удаан ярьж байна.)\n• de peur que / de crainte que (ne) — … вий гэж айж: Il cache son argent de peur qu'on (ne) le vole. (Хулгайлуулах вий гэж мөнгөө нуудаг.)\n• sans que — … -гүйгээр: Il est parti sans que je le voie. (Намайг харалгүй байхад явчихсан.)",
      ),
    ],
    [
      ["avant que", "аван кө", "before", "… -аас өмнө"],
      ["jusqu'à ce que", "жюска сө кө", "until", "… хүртэл"],
      ["en attendant que", "ан натандан кө", "while waiting for", "… -ыг хүлээх зуур"],
      ["pour que", "пур кө", "so that", "… -ын тулд"],
      ["de peur que", "дө пөр кө", "for fear that", "… вий гэж айж"],
      ["sans que", "сан кө", "without", "… -гүйгээр"],
    ],
    [
      ["Je t'explique encore une fois pour que tu comprennes bien.", "жө тэксплик анкор үн фуа пур кө тү компрэн бьен", "I'll explain again so that you understand well.", "Чамайг сайн ойлгохын тулд дахин нэг удаа тайлбарлая."],
      ["Restez assis jusqu'à ce que l'avion soit arrêté.", "рэстэ заси жюска сө кө лавьон суа тарэтэ", "Remain seated until the plane has stopped.", "Онгоц зогстол суудалдаа сууна уу."],
      ["Il est sorti sans que personne le remarque.", "иль э сорти сан кө пэрсон лө рөмарк", "He went out without anyone noticing him.", "Хэн ч анзааралгүй байхад тэр гарчихсан."],
    ],
    [
      ["“Finis ton travail avant que les invités ___.” (arriver)", "“Finis ton travail avant que les invités ___.” (arriver)", ["arrivent", "arriveront", "arrivaient"], 0],
      ["“Je parle fort pour que tout le monde m'___.” (entendre)", "“Je parle fort pour que tout le monde m'___.” (entendre)", ["entende", "entend", "entendra"], 0],
      ["Formally, “après que” takes…", "Албан ёсоор “après que”…", [["the indicative", "ердийн хэв авна"], ["the subjunctive", "subjonctif авна"], ["the conditional", "нөхцөлт хэв авна"]], 0],
      ["Same subject: “Je mange ___ partir.”", "Нэг өгүүлэгдэхүүн: “Je mange ___ partir.”", ["avant de", "avant que", "avant"], 0],
    ],
  ),
  FL(
    "fb2-participle-clauses",
    ["Participle clauses", "Үйлт нэрийн бүтэц"],
    ["Participe présent, past participle and ayant / étant + participle in writing.", "Бичгийн хэлэнд participe présent, өнгөрсөн үйлт нэр ба ayant / étant + үйлт нэр."],
    14,
    [
      T(
        "Compact written French",
        "Товч бичгийн хэл",
        "The participe présent (-ant without en) replaces a relative or causal clause, mostly in writing. It does not agree:\n• Les étudiants souhaitant participer doivent s'inscrire. (= qui souhaitent)\n• Ne connaissant personne, il est resté seul. (= comme il ne connaissait personne)\nCompound form, for an earlier action: ayant / étant + participle:\n• Ayant fini son travail, elle est partie. (Having finished…)\n• Étant arrivés en retard, nous avons manqué le début.\nThe past participle alone: Arrivée à Paris, elle a appelé sa mère. Fatigué, il s'est couché tôt.\nAdjective vs participle: une histoire fatigante (adjective, agrees) ≠ en fatiguant (gérondif). Some spellings differ: fatiguant (participle) / fatigant (adjective); convainquant / convaincant.",
        "Participe présent (en-гүй -ant) харьцангуй эсвэл шалтгааны өгүүлбэрийг орлоно, ихэвчлэн бичгийн хэлэнд. Зохицохгүй:\n• Les étudiants souhaitant participer doivent s'inscrire. (Оролцохыг хүссэн оюутнууд бүртгүүлэх ёстой. = qui souhaitent)\n• Ne connaissant personne, il est resté seul. (Хэнийг ч танихгүй байсан тул ганцаараа үлдсэн.)\нНийлмэл хэлбэр, өмнөх үйлдэлд: ayant / étant + үйлт нэр:\n• Ayant fini son travail, elle est partie. (Ажлаа дуусгаад тэр явсан.)\n• Étant arrivés en retard, nous avons manqué le début. (Хоцорч ирсэн тул эхлэлийг нь алдсан.)\нӨнгөрсөн үйлт нэр ганцаараа: Arrivée à Paris, elle a appelé sa mère. (Парист хүрээд ээж рүүгээ залгасан.) Fatigué, il s'est couché tôt.\нТэмдэг нэр ба үйлт нэр: une histoire fatigante (тэмдэг нэр, зохицно) ≠ en fatiguant (gérondif). Зарим бичлэг ялгаатай: fatiguant (үйлт нэр) / fatigant (тэмдэг нэр); convainquant / convaincant.",
      ),
    ],
    [
      ["souhaitant", "суэтан", "wishing", "хүссэн"],
      ["ayant fini", "эйан фини", "having finished", "дуусгаад"],
      ["étant donné", "этан донэ", "given", "… -ийг харгалзан"],
      ["s'inscrire", "сэнскрир", "to register", "бүртгүүлэх"],
      ["manquer", "манкэ", "to miss", "алдах"],
      ["convaincant(e)", "конвэнкан(т)", "convincing", "үнэмшилтэй"],
    ],
    [
      ["Ayant perdu ses clés, il a dormi chez un ami.", "эйан пэрдү сэ клэ, иль а дорми шэ зэн нами", "Having lost his keys, he slept at a friend's.", "Түлхүүрээ гээсэн тул найзындаа хоносон."],
      ["Les personnes ne parlant pas français peuvent demander un interprète.", "лэ пэрсон нө парлан па франсэ пөв дөмандэ эн нэнтэрпрэт", "People who don't speak French may ask for an interpreter.", "Франц хэлгүй хүмүүс хэлмэрч хүсч болно."],
      ["Arrivée à l'aéroport, elle a découvert que son vol était annulé.", "аривэ а лаэропор, эль а дэкувэр кө сон воль этэ танюлэ", "On arriving at the airport, she found her flight was cancelled.", "Нисэх буудалд хүрээд нислэг нь цуцлагдсаныг мэдсэн."],
    ],
    [
      ["“Ayant terminé” means…", "“Ayant terminé” гэдэг нь…", [["having finished", "дуусгаад"], ["while finishing", "дуусгангаа"], ["to finish", "дуусгах"]], 0],
      ["Which is the adjective? “Ce voyage était très ___.”", "Аль нь тэмдэг нэр вэ? “Ce voyage était très ___.”", ["fatigant", "fatiguant", "en fatiguant"], 0],
      ["“Ne sachant pas quoi faire, il a appelé sa mère.” — the participle expresses…", "“Ne sachant pas quoi faire, il a appelé sa mère.” — үйлт нэр… илэрхийлнэ", [["cause", "шалтгаан"], ["purpose", "зорилго"], ["opposition", "эсрэгцүүлэл"]], 0],
    ],
  ),
  FL(
    "fb2-nominalisation",
    ["Nominalisation: turning verbs into nouns", "Нэршүүлэх: үйл үгийг нэр үг болгох"],
    ["The key to headlines, reports and formal French.", "Гарчиг, тайлан, албан франц хэлний түлхүүр."],
    14,
    [
      T(
        "From verb to noun",
        "Үйл үгээс нэр үг рүү",
        "Formal and journalistic French prefers nouns to verbs:\n• Les prix augmentent → l'augmentation des prix.\n• Le gouvernement a décidé → la décision du gouvernement.\n• On a fermé l'usine → la fermeture de l'usine.\nCommon suffixes: -tion / -sion (réduire → la réduction), -ment (changer → le changement), -age (nettoyer → le nettoyage), -ure (ouvrir → l'ouverture), -ée (arriver → l'arrivée), -ance / -ence (naître → la naissance).\nHeadline style: Grève à la SNCF : perturbations sur le réseau. Hausse du prix de l'essence. Arrivée du président à Oulan-Bator.",
        "Албан болон сэтгүүлзүйн франц хэл үйл үгээс нэр үгийг илүүд үздэг:\n• Les prix augmentent → l'augmentation des prix. (Үнийн өсөлт.)\n• Le gouvernement a décidé → la décision du gouvernement. (Засгийн газрын шийдвэр.)\n• On a fermé l'usine → la fermeture de l'usine. (Үйлдвэрийн хаалт.)\нТүгээмэл дагавар: -tion / -sion (réduire → la réduction), -ment (changer → le changement), -age (nettoyer → le nettoyage), -ure (ouvrir → l'ouverture), -ée (arriver → l'arrivée), -ance / -ence (naître → la naissance).\нГарчгийн хэв маяг: Grève à la SNCF : perturbations sur le réseau. (SNCF-д ажил хаялт: сүлжээнд саатал.) Hausse du prix de l'essence. (Бензиний үнэ өсөв.) Arrivée du président à Oulan-Bator. (Ерөнхийлөгч Улаанбаатарт ирэв.)",
      ),
    ],
    [
      ["l'augmentation (f)", "логмантасьон", "increase", "өсөлт"],
      ["la hausse", "ла ос", "rise", "өсөлт"],
      ["la baisse", "ла бэс", "fall, drop", "бууралт"],
      ["la fermeture", "ла фэрмөтюр", "closure", "хаалт"],
      ["la perturbation", "ла пэртюрбасьон", "disruption", "саатал"],
      ["la naissance", "ла нэсанс", "birth", "төрөлт"],
    ],
    [
      ["Hausse du chômage chez les jeunes.", "ос дү шомаж шэ лэ жөн", "Rise in youth unemployment.", "Залуучуудын ажилгүйдэл өсөв."],
      ["La fermeture de l'aéroport est due à la tempête.", "ла фэрмөтюр дө лаэропор э дю а ла тампэт", "The closure of the airport is due to the storm.", "Нисэх буудал хаагдсан нь шуурганаас болсон."],
      ["L'ouverture du musée est prévue en juin.", "лувэртюр дү мюзэ э прэвю ан жюэн", "The museum's opening is planned for June.", "Музейг зургадугаар сард нээхээр төлөвлөж байна."],
    ],
    [
      ["Noun from “réduire”:", "“réduire”-ээс үүсэх нэр үг:", ["la réduction", "le réduisement", "la réduite"], 0],
      ["Noun from “arriver”:", "“arriver”-ээс үүсэх нэр үг:", ["l'arrivée", "l'arrivement", "l'arrivation"], 0],
      ["“Baisse des températures” means…", "“Baisse des températures” гэдэг нь…", [["temperatures fall", "температур буурав"], ["temperatures rise", "температур өсөв"], ["temperatures are stable", "температур тогтвортой"]], 0],
    ],
  ),
];

export const frenchB2Part2: Module[] = [
  mod(3, "passive-and-reported-speech", ["Passive and reported speech", "Үйлдэгдэх хэв ба шууд бус яриа"], ["Passive voice, its alternatives, and reporting statements and questions.", "Үйлдэгдэх хэв, түүний орлуулга, мэдэгдэл ба асуултыг дамжуулах."], m3),
  mod(4, "complex-sentences", ["Complex sentences", "Нийлмэл өгүүлбэр"], ["Concession, conditions, subjunctive conjunctions, participles and nominalisation.", "Буулт, нөхцөл, subjonctif-тэй холбоос, үйлт нэр, нэршүүлэх."], m4),
];
