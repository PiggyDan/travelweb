import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Intermediate B1, modules 5–6 (the future; the conditional). For Mongolian speakers. To be checked by a French teacher. */

const m5 = [
  FL(
    "fb1-futur-simple",
    ["The futur simple", "Futur simple (энгийн ирээдүй цаг)"],
    ["Form the simple future of regular verbs and use it for predictions and promises.", "Дүрмийн үйл үгийн энгийн ирээдүй цагийг үүсгэж, таамаг, амлалтад хэрэглэх."],
    16,
    [
      T(
        "Formation",
        "Үүсгэх",
        "Infinitive + -ai, -as, -a, -ons, -ez, -ont (the endings look like avoir!).\nparler → je parlerai, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront.\nfinir → je finirai. Verbs in -re drop the final e: prendre → je prendrai, écrire → j'écrirai.\nThe stem always ends in -r-, which you can hear: je parlerai [парлөрэ].",
        "Үйлийн эх + -ai, -as, -a, -ons, -ez, -ont (нөхцлүүд нь avoir-тэй төстэй!).\nparler → je parlerai, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront.\nfinir → je finirai. -re-ээр төгссөн үйл үг эцсийн e-гээ гээнэ: prendre → je prendrai, écrire → j'écrirai.\нҮндэс нь үргэлж -r-ээр төгсөх бөгөөд сонсогддог: je parlerai [парлөрэ].",
      ),
      T(
        "Near future or simple future?",
        "Ойрын ирээдүй үү, энгийн ирээдүй юү?",
        "• Futur proche (je vais partir): close, planned, already decided, very common in speech.\n• Futur simple (je partirai): more distant or less certain, predictions, promises, formal style, and weather forecasts.\n• Demain, il fera beau sur toute la France. Je te promets que je t'écrirai. Un jour, j'habiterai à Paris.",
        "• Futur proche (je vais partir): ойрын, төлөвлөсөн, шийдсэн, ярианд маш түгээмэл.\n• Futur simple (je partirai): холын эсвэл тодорхой бус, таамаг, амлалт, албан хэв маяг, цаг агаарын мэдээ.\n• Demain, il fera beau sur toute la France. (Маргааш Франц даяар цаг сайхан байна.) Je te promets que je t'écrirai. (Чамд бичнэ гэж амлаж байна.) Un jour, j'habiterai à Paris. (Хэзээ нэгэн цагт Парист амьдарна.)",
      ),
    ],
    [
      ["un jour", "эн жур", "one day (future)", "хэзээ нэгэн цагт"],
      ["promettre", "промэтр", "to promise", "амлах"],
      ["prochainement", "прошэнман", "soon, shortly", "удахгүй"],
      ["dans dix ans", "дан ди зан", "in ten years", "арван жилийн дараа"],
      ["la prévision", "ла прэвизьон", "forecast", "урьдчилсан мэдээ"],
      ["à l'avenir", "а лавөнир", "in the future", "ирээдүйд"],
    ],
    [
      ["Je te promets que je t'écrirai chaque semaine.", "жө тө промэ кө жө тэкрирэ шак сөмэн", "I promise I'll write to you every week.", "Чамд долоо хоног бүр бичнэ гэж амлаж байна."],
      ["Dans dix ans, nous parlerons tous plusieurs langues.", "дан ди зан, ну парлөрон тус плюзьөр ланг", "In ten years we will all speak several languages.", "Арван жилийн дараа бид бүгд хэд хэдэн хэлээр ярина."],
      ["À l'avenir, les voitures rouleront à l'électricité.", "а лавөнир, лэ вуатүр рулөрон а лэлэктриситэ", "In the future, cars will run on electricity.", "Ирээдүйд машинууд цахилгаанаар явна."],
    ],
    [
      ["Futur simple of “parler”, nous…", "“parler”-ийн futur simple, nous…", ["parlerons", "parlions", "parlerions"], 0],
      ["Futur simple of “prendre”, je…", "“prendre”-ийн futur simple, je…", ["prendrai", "prenderai", "prendrais"], 0],
      ["Which is typical of weather forecasts?", "Цаг агаарын мэдээнд аль нь түгээмэл вэ?", ["Il pleuvra demain.", "Il a plu demain.", "Il pleuvait demain."], 0],
    ],
  ),
  FL(
    "fb1-irregular-futures",
    ["Irregular futures", "Дүрмийн бус ирээдүй цаг"],
    ["Être, avoir, aller, faire, venir, voir, pouvoir, vouloir, devoir, savoir.", "Être, avoir, aller, faire, venir, voir, pouvoir, vouloir, devoir, savoir."],
    14,
    [
      T(
        "Irregular stems",
        "Дүрмийн бус үндэс",
        "The endings never change; only the stem does:\nêtre → je serai · avoir → j'aurai · aller → j'irai · faire → je ferai · venir → je viendrai · tenir → je tiendrai · voir → je verrai · envoyer → j'enverrai · pouvoir → je pourrai · vouloir → je voudrai · devoir → je devrai · savoir → je saurai · falloir → il faudra · pleuvoir → il pleuvra.\nSpelling changes: acheter → j'achèterai, appeler → j'appellerai, payer → je paierai.\nLearn them as a song: serai, aurai, irai, ferai…",
        "Нөхцөл хэзээ ч өөрчлөгдөхгүй; зөвхөн үндэс өөрчлөгдөнө:\nêtre → je serai · avoir → j'aurai · aller → j'irai · faire → je ferai · venir → je viendrai · tenir → je tiendrai · voir → je verrai · envoyer → j'enverrai · pouvoir → je pourrai · vouloir → je voudrai · devoir → je devrai · savoir → je saurai · falloir → il faudra · pleuvoir → il pleuvra.\нБичлэгийн өөрчлөлт: acheter → j'achèterai, appeler → j'appellerai, payer → je paierai.\нДуу шиг цээжил: serai, aurai, irai, ferai…",
      ),
    ],
    [
      ["je serai", "жө сөрэ", "I will be", "би … байх болно"],
      ["j'aurai", "жорэ", "I will have", "надад … байх болно"],
      ["j'irai", "жирэ", "I will go", "би явна"],
      ["je ferai", "жө фөрэ", "I will do", "би хийнэ"],
      ["je verrai", "жө вэрэ", "I will see", "би харна"],
      ["il faudra", "иль фодра", "it will be necessary", "… хэрэгтэй болно"],
    ],
    [
      ["L'année prochaine, j'irai en France pour mes études.", "лане прошэн, жирэ ан франс пур мэ зэтюд", "Next year I'll go to France for my studies.", "Ирэх жил би сургуулиа хийхээр Франц явна."],
      ["On verra ! Ça dépendra du temps.", "он вэра ! са дэпандра дү тан", "We'll see! It'll depend on the weather.", "Харъя даа! Цаг агаараас шалтгаална."],
      ["Il faudra arriver une heure avant le départ.", "иль фодра аривэ үн өр аван лө дэпар", "You will need to arrive an hour before departure.", "Хөдлөхөөс нэг цагийн өмнө ирэх хэрэгтэй болно."],
    ],
    [
      ["Futur of “être”, nous…", "“être”-ийн ирээдүй, nous…", ["serons", "étrons", "serions"], 0],
      ["Futur of “aller”, ils…", "“aller”-ийн ирээдүй, ils…", ["iront", "alleront", "vont"], 0],
      ["Futur of “voir”, tu…", "“voir”-ийн ирээдүй, tu…", ["verras", "voiras", "voyeras"], 0],
      ["Futur of “savoir”, je…", "“savoir”-ийн ирээдүй, je…", ["saurai", "savoirai", "saverai"], 0],
    ],
  ),
  FL(
    "fb1-si-and-quand-with-the-future",
    ["Si and quand with the future", "Si ба quand ирээдүй цагтай"],
    ["Real conditions: si + present → future; quand + future.", "Бодит нөхцөл: si + одоо цаг → ирээдүй; quand + ирээдүй."],
    14,
    [
      T(
        "Two important rules",
        "Хоёр чухал дүрэм",
        "1. Si + present, future: S'il fait beau demain, nous irons à la plage. Never put the future after si in this meaning: ✗ s'il fera beau.\n   The second part can also be an imperative or present: Si tu as le temps, appelle-moi.\n2. Quand / lorsque / dès que (as soon as) + future when the action is in the future (unlike English!): Quand je serai à Paris, je t'appellerai. (When I am in Paris…) Dès que j'aurai mon visa, je réserverai le billet.",
        "1. Si + одоо цаг, ирээдүй цаг: S'il fait beau demain, nous irons à la plage. (Маргааш цаг сайхан байвал бид далайн эрэг явна.) Энэ утгаар si-ийн дараа хэзээ ч ирээдүй цаг тавихгүй: ✗ s'il fera beau.\n   Хоёр дахь хэсэг нь захирах эсвэл одоо цаг байж болно: Si tu as le temps, appelle-moi. (Завтай бол над руу залга.)\n2. Quand / lorsque / dès que (… мөчөөс) + ирээдүй цаг, хэрэв үйлдэл ирээдүйд бол (англи хэлнээс ялгаатай!): Quand je serai à Paris, je t'appellerai. (Парист очихоороо чам руу залгана.) Dès que j'aurai mon visa, je réserverai le billet. (Визээ авмагц тасалбар захиална.)",
      ),
    ],
    [
      ["si", "си", "if", "хэрэв"],
      ["dès que", "дэ кө", "as soon as", "…-магц"],
      ["lorsque", "лорскө", "when (formal)", "…үед"],
      ["le visa", "лө виза", "visa", "виз"],
      ["obtenir", "оптөнир", "to obtain", "авах, олж авах"],
      ["à condition de", "а кондисьон дө", "provided that", "… нөхцөлтэйгээр"],
    ],
    [
      ["Si tu viens en Mongolie, je te montrerai le lac Khövsgöl.", "си тү вьен ан монголи, жө тө монтрөрэ лө лак хөвсгөл", "If you come to Mongolia, I'll show you Lake Khövsgöl.", "Монголд ирвэл би чамд Хөвсгөл нуурыг үзүүлнэ."],
      ["Quand j'aurai fini mes études, je chercherai du travail.", "кан жорэ фини мэ зэтюд, жө шэршөрэ дү травай", "When I've finished my studies, I'll look for a job.", "Сургуулиа төгсөхөөрөө ажил хайна."],
      ["Dès que j'arriverai, je t'enverrai un message.", "дэ кө жаривөрэ, жө танвэрэ эн мэсаж", "As soon as I arrive, I'll send you a message.", "Хүрмэгцээ чам руу мессеж илгээнэ."],
    ],
    [
      ["“S'il ___ demain, je resterai à la maison.”", "“S'il ___ demain, je resterai à la maison.”", ["pleut", "pleuvra", "pleuvrait"], 0],
      ["“Quand je ___ grand, je serai pilote.”", "“Quand je ___ grand, je serai pilote.”", ["serai", "suis", "serais"], 0],
      ["“dès que” means…", "“dès que” гэдэг нь…", [["as soon as", "…-магц"], ["unless", "…-аас бусад"], ["because", "учир нь"]], 0],
    ],
  ),
  FL(
    "fb1-predictions-and-plans",
    ["Predictions, hopes and plans", "Таамаг, найдвар, төлөвлөгөө"],
    ["Talk about the future with nuance: certainty, probability and hope.", "Ирээдүйн тухай нарийн ярих: итгэл, магадлал, найдвар."],
    14,
    [
      T(
        "How sure are you?",
        "Хэр итгэлтэй байна вэ?",
        "• Certain: Je suis sûr(e) que… Il est certain que… + future.\n• Probable: Il est probable que… Je pense que… Sans doute (probably!) — note: sans doute means probably, sans aucun doute means without any doubt.\n• Possible: Peut-être que… Il se peut que… (+ subjunctive, B2). Ça se pourrait.\n• Hope: J'espère que + future: J'espère que tu viendras.\n• Plans: J'ai l'intention de… (I intend to) Je compte + infinitive (I plan to) Mon projet, c'est de…",
        "• Итгэлтэй: Je suis sûr(e) que… Il est certain que… + ирээдүй цаг.\n• Магадлалтай: Il est probable que… Je pense que… Sans doute (магадгүй!) — анхаар: sans doute бол магадгүй, sans aucun doute бол ямар ч эргэлзээгүй.\n• Боломжтой: Peut-être que… Il se peut que… (+ subjonctif, B2). Ça se pourrait. (Тийм байж магадгүй.)\n• Найдвар: J'espère que + ирээдүй: J'espère que tu viendras. (Чамайг ирнэ гэж найдаж байна.)\n• Төлөвлөгөө: J'ai l'intention de… (… бодолтой байна) Je compte + үйлийн эх (… төлөвлөж байна) Mon projet, c'est de… (Миний төлөвлөгөө бол…)",
      ),
    ],
    [
      ["sans doute", "сан дут", "probably", "магадгүй"],
      ["sans aucun doute", "сан зокэн дут", "without any doubt", "ямар ч эргэлзээгүй"],
      ["avoir l'intention de", "авуар лэнтансьон дө", "to intend to", "… бодолтой байх"],
      ["compter + inf.", "контэ", "to plan to", "… төлөвлөх"],
      ["espérer", "эспэрэ", "to hope", "найдах"],
      ["le projet", "лө прожэ", "plan, project", "төлөвлөгөө, төсөл"],
    ],
    [
      ["J'espère que tu réussiras ton examen.", "жэспэр кө тү рэюсира тон нэгзамэн", "I hope you'll pass your exam.", "Чамайг шалгалтандаа тэнцэнэ гэж найдаж байна."],
      ["Je compte ouvrir un restaurant mongol à Lyon.", "жө конт уврир эн рэсторан монголь а лион", "I plan to open a Mongolian restaurant in Lyon.", "Би Лионд монгол ресторан нээхээр төлөвлөж байна."],
      ["Il viendra sans doute demain.", "иль вьендра сан дут дөмэн", "He'll probably come tomorrow.", "Тэр маргааш ирэх байх."],
    ],
    [
      ["“sans doute” means…", "“sans doute” гэдэг нь…", [["probably", "магадгүй"], ["without any doubt", "ямар ч эргэлзээгүй"], ["never", "хэзээ ч"]], 0],
      ["“J'espère que tu ___.” (venir)", "“J'espère que tu ___.” (venir)", ["viendras", "viens", "viendrais"], 0],
      ["“Je compte partir en mai” means…", "“Je compte partir en mai” гэдэг нь…", [["I plan to leave in May", "тавдугаар сард явахаар төлөвлөж байна"], ["I count the days to May", "тавдугаар сар хүртэл өдөр тоолж байна"], ["I left in May", "тавдугаар сард явсан"]], 0],
    ],
  ),
  FL(
    "fb1-conversation-dreams-for-the-future",
    ["Conversation: dreams for the future", "Яриа: ирээдүйн мөрөөдөл"],
    ["Two students in Grenoble talk about life after their degree.", "Гренобль дахь хоёр оюутан төгссөнийхөө дараах амьдралын тухай ярьж байна."],
    16,
    [
      T(
        "Après le diplôme",
        "Дипломын дараа",
        "Clara : Alors, Enkhjin, qu'est-ce que tu feras après ton master ?\nEnkhjin : Je rentrerai sans doute en Mongolie. J'ai l'intention de travailler dans les énergies renouvelables : chez nous, il y a du soleil et du vent presque toute l'année !\nClara : C'est génial. Et si tu ne trouves pas de travail tout de suite ?\nEnkhjin : Je créerai ma propre entreprise. Quand j'aurai assez d'expérience, j'installerai des panneaux solaires pour les familles nomades.\nClara : Moi, je ne sais pas encore. Peut-être que je ferai un doctorat… ou que je partirai un an en Asie.\nEnkhjin : Si tu viens en Mongolie, je t'accueillerai, promis !\nClara : Alors on verra… mais je crois que je viendrai !",
        "Клара: За, Энхжин, магистраа төгсөөд юу хийх вэ?\нЭнхжин: Монголдоо буцах байх. Сэргээгдэх эрчим хүчний салбарт ажиллах бодолтой: манайд нар, салхи бараг жилийн турш байдаг!\нКлара: Гайхалтай. Тэгээд шууд ажил олдохгүй бол?\нЭнхжин: Өөрийн компаниа байгуулна. Хангалттай туршлагатай болохоороо нүүдэлчин айлуудад нарны хавтан суурилуулна.\нКлара: Би одоохондоо мэдэхгүй байна. Магадгүй доктор хамгаална… эсвэл Ази руу нэг жил явна.\нЭнхжин: Монголд ирвэл би чамайг хүлээж авна, амлая!\нКлара: Тэгвэл харъя… гэхдээ ирэх байх гэж бодож байна!",
      ),
    ],
    [
      ["les énergies renouvelables", "лэ зэнэржи рөнувлабль", "renewable energy", "сэргээгдэх эрчим хүч"],
      ["créer", "крэе", "to create, set up", "байгуулах"],
      ["le panneau solaire", "лө пано солэр", "solar panel", "нарны хавтан"],
      ["le doctorat", "лө доктора", "PhD", "докторын зэрэг"],
      ["accueillir", "акөйир", "to welcome, host", "хүлээн авах"],
      ["promis !", "проми", "promise!", "амлая!"],
    ],
    [
      ["Qu'est-ce que tu feras après ton master ?", "кэс кө тү фөра апрэ тон мастэр", "What will you do after your master's?", "Магистраа төгсөөд юу хийх вэ?"],
      ["Je créerai ma propre entreprise.", "жө крэрэ ма пропр антрөприз", "I'll set up my own company.", "Өөрийн компаниа байгуулна."],
      ["Si tu viens en Mongolie, je t'accueillerai.", "си тү вьен ан монголи, жө такөйөрэ", "If you come to Mongolia, I'll host you.", "Монголд ирвэл би чамайг хүлээж авна."],
    ],
    [
      ["Which field does Enkhjin want to work in?", "Энхжин аль салбарт ажиллахыг хүсэж байна вэ?", [["renewable energy", "сэргээгдэх эрчим хүч"], ["tourism", "аялал жуулчлал"], ["banking", "банк"]], 0],
      ["What will she do if she doesn't find a job?", "Ажил олдохгүй бол тэр юу хийх вэ?", [["set up her own company", "өөрийн компани байгуулах"], ["stay in France", "Францад үлдэх"], ["do a PhD", "доктор хамгаалах"]], 0],
      ["What are Clara's options?", "Кларагийн сонголтууд юу вэ?", [["a PhD or a year in Asia", "доктор эсвэл Азид нэг жил"], ["working in a bank", "банкинд ажиллах"], ["moving to Mongolia forever", "Монгол руу бүр мөсөн нүүх"]], 0],
    ],
  ),
];

const m6 = [
  FL(
    "fb1-conditionnel-present",
    ["The present conditional", "Conditionnel présent (нөхцөлт хэв)"],
    ["Form the conditional: future stem + imparfait endings.", "Нөхцөлт хэвийг үүсгэх: ирээдүйн үндэс + imparfait-ийн нөхцөл."],
    16,
    [
      T(
        "Formation",
        "Үүсгэх",
        "Take the future stem and add the imparfait endings -ais, -ais, -ait, -ions, -iez, -aient.\nparler → je parlerais, tu parlerais, il parlerait, nous parlerions, vous parleriez, ils parleraient.\nIrregular stems are the same as in the future: je serais, j'aurais, j'irais, je ferais, je pourrais, je voudrais, je devrais, il faudrait, je viendrais, je verrais, je saurais.\nCareful: je parlerai (future) and je parlerais (conditional) sound almost the same — the difference [э] / [ɛ] is small and many French speakers no longer make it. The context decides.",
        "Ирээдүйн үндэс аваад imparfait-ийн нөхцөл -ais, -ais, -ait, -ions, -iez, -aient нэмнэ.\nparler → je parlerais, tu parlerais, il parlerait, nous parlerions, vous parleriez, ils parleraient.\нДүрмийн бус үндэс нь ирээдүйтэй адил: je serais, j'aurais, j'irais, je ferais, je pourrais, je voudrais, je devrais, il faudrait, je viendrais, je verrais, je saurais.\нАнхаар: je parlerai (ирээдүй) ба je parlerais (нөхцөлт) бараг адилхан сонсогдоно — ялгаа нь маш бага бөгөөд олон франц хүн одоо ялгадаггүй. Агуулгаар нь ялгана.",
      ),
    ],
    [
      ["je voudrais", "жө вудрэ", "I would like", "би … хүсэж байна"],
      ["je pourrais", "жө пурэ", "I could", "би … чадах байсан"],
      ["je devrais", "жө дөврэ", "I should", "би … ёстой"],
      ["il faudrait", "иль фодрэ", "it would be necessary", "… хэрэгтэй байх"],
      ["j'aimerais", "жэмөрэ", "I would like/love", "би … хүсэх байсан"],
      ["ce serait", "сө сөрэ", "it would be", "энэ … байх байсан"],
    ],
    [
      ["J'aimerais vivre au bord de la mer.", "жэмөрэ вивр о бор дө ла мэр", "I would love to live by the sea.", "Би далайн эрэгт амьдармаар байна."],
      ["Ce serait plus simple en train.", "сө сөрэ плю сэмпль ан трэн", "It would be simpler by train.", "Галт тэргээр явбал илүү хялбар байх байсан."],
      ["Nous pourrions nous retrouver à la gare.", "ну пурьон ну рөтрувэ а ла гар", "We could meet at the station.", "Бид буудал дээр уулзаж болох юм."],
    ],
    [
      ["Conditional of “aimer”, je…", "“aimer”-ийн нөхцөлт хэв, je…", ["aimerais", "aimerai", "aimais"], 0],
      ["Conditional of “être”, ce…", "“être”-ийн нөхцөлт хэв, ce…", ["serait", "sera", "était"], 0],
      ["Conditional of “pouvoir”, vous…", "“pouvoir”-ийн нөхцөлт хэв, vous…", ["pourriez", "pouviez", "pourrez"], 0],
      ["The conditional is made of…", "Нөхцөлт хэв… -ээс бүрдэнэ", [["future stem + imparfait endings", "ирээдүйн үндэс + imparfait-ийн нөхцөл"], ["present stem + future endings", "одоогийн үндэс + ирээдүйн нөхцөл"], ["avoir + participle", "avoir + үйлт нэр"]], 0],
    ],
  ),
  FL(
    "fb1-polite-requests-and-advice",
    ["Polite requests, wishes and advice", "Эелдэг хүсэлт, хүсэл, зөвлөгөө"],
    ["The conditional of politeness and tu devrais / à ta place.", "Эелдгийн нөхцөлт хэв ба tu devrais / à ta place."],
    14,
    [
      T(
        "Softer French",
        "Зөөлөн франц хэл",
        "The conditional makes requests polite:\n• Je veux → Je voudrais un café. Pouvez-vous → Pourriez-vous m'aider ? Avez-vous → Auriez-vous un moment ?\n• Ça vous dérangerait de fermer la fenêtre ? (Would you mind…?)\nWishes: J'aimerais bien… Ça me plairait de… (I'd like to…) Je rêverais de… (I'd dream of…)\nAdvice:\n• Tu devrais / Vous devriez + infinitive: Tu devrais te reposer.\n• Tu ferais mieux de… (you'd better)\n• À ta place, je… (If I were you): À ta place, je prendrais le train.\n• Il vaudrait mieux + infinitive (It would be better to).",
        "Нөхцөлт хэв хүсэлтийг эелдэг болгоно:\n• Je veux → Je voudrais un café. Pouvez-vous → Pourriez-vous m'aider ? (Надад тусалж болох уу?) Avez-vous → Auriez-vous un moment ? (Танд завтай мөч байна уу?)\n• Ça vous dérangerait de fermer la fenêtre ? (Цонх хаавал танд саад болох уу?)\нХүсэл: J'aimerais bien… Ça me plairait de… (… хийвэл таатай байх байсан) Je rêverais de… (… -ийг мөрөөдөх байсан)\нЗөвлөгөө:\n• Tu devrais / Vous devriez + үйлийн эх: Tu devrais te reposer. (Чи амрах хэрэгтэй.)\n• Tu ferais mieux de… (… хийсэн нь дээр)\n• À ta place, je… (Би чиний оронд байсан бол…): À ta place, je prendrais le train.\n• Il vaudrait mieux + үйлийн эх (… нь дээр байх).",
      ),
    ],
    [
      ["Pourriez-vous… ?", "пурье-ву", "Could you…?", "Та … болох уу?"],
      ["Ça vous dérangerait de… ?", "са ву дэранжөрэ дө", "Would you mind…?", "… бол танд саад болох уу?"],
      ["tu devrais", "тү дөврэ", "you should", "чи … ёстой"],
      ["à ta place", "а та плас", "if I were you", "чиний оронд байсан бол"],
      ["il vaudrait mieux", "иль водрэ мьө", "it would be better", "… нь дээр байх"],
      ["tu ferais mieux de", "тү фөрэ мьө дө", "you'd better", "… -сан нь дээр"],
    ],
    [
      ["Pourriez-vous parler un peu plus lentement ?", "пурье-ву парлэ эн пө плю лантман", "Could you speak a little more slowly?", "Арай удаан ярьж болох уу?"],
      ["À ta place, je réserverais tout de suite.", "а та плас, жө рэзэрвөрэ ту дө сюит", "If I were you, I'd book right away.", "Би чиний оронд байсан бол шууд захиалах байсан."],
      ["Il vaudrait mieux partir avant la nuit.", "иль водрэ мьө партир аван ла нюи", "It would be better to leave before dark.", "Харанхуй болохоос өмнө явсан нь дээр байх."],
    ],
    [
      ["The most polite way to ask:", "Хамгийн эелдэг хүсэлт:", ["Pourriez-vous m'aider ?", "Aidez-moi !", "Tu peux m'aider ?"], 0],
      ["“À ta place, je…” is used to…", "“À ta place, je…”-г… хэрэглэнэ", [["give advice", "зөвлөгөө өгөх"], ["describe a place", "газар тайлбарлах"], ["apologise", "уучлалт гуйх"]], 0],
      ["“Tu ___ voir un médecin.” (should)", "“Tu ___ voir un médecin.” (ёстой)", ["devrais", "devras", "dois avoir"], 0],
    ],
  ),
  FL(
    "fb1-hypotheses-si-imparfait",
    ["Hypotheses: si + imparfait → conditional", "Таамаглал: si + imparfait → нөхцөлт хэв"],
    ["Imagine unreal or unlikely situations: Si j'étais riche…", "Бодит бус эсвэл магадлал багатай нөхцөлийг төсөөлөх: Si j'étais riche…"],
    16,
    [
      T(
        "Unreal in the present",
        "Одоогийн бодит бус байдал",
        "Si + imparfait, conditional present:\n• Si j'avais le temps, j'apprendrais le japonais. (I don't have time.)\n• Si j'étais toi, je ne dirais rien.\n• Qu'est-ce que tu ferais si tu gagnais au loto ?\nCompare the three types you know:\n1. Si tu viens, je serai content. (real, possible)\n2. Si tu venais, je serais content. (unlikely or imaginary)\nNever put the conditional after si: ✗ si j'aurais.\nMongolian -вал/-вэл covers both; French distinguishes with the tense.",
        "Si + imparfait, conditionnel présent:\n• Si j'avais le temps, j'apprendrais le japonais. (Цаг байсан бол япон хэл сурах байсан. — цаг алга.)\n• Si j'étais toi, je ne dirais rien. (Би чиний оронд байсан бол юу ч хэлэхгүй байсан.)\n• Qu'est-ce que tu ferais si tu gagnais au loto ? (Сугалаанд хожвол чи юу хийх байсан бэ?)\нМэдэх хоёр төрлөө харьцуул:\n1. Si tu viens, je serai content. (бодит, боломжтой)\n2. Si tu venais, je serais content. (магадлал бага эсвэл төсөөллийн)\nsi-ийн дараа хэзээ ч нөхцөлт хэв тавихгүй: ✗ si j'aurais.\нМонгол хэлний -вал/-вэл хоёуланг нь илэрхийлдэг; франц хэл цагаар ялгадаг.",
      ),
      N(
        "A typical French error to avoid, even heard from natives: « si j'aurais su ». The correct form is « si j'avais su ».",
        "Франц хүмүүсээс ч сонсогддог түгээмэл алдаа: « si j'aurais su ». Зөв хэлбэр нь « si j'avais su ».",
      ),
    ],
    [
      ["gagner au loto", "ганье о лото", "to win the lottery", "сугалаанд хожих"],
      ["riche", "риш", "rich", "баян"],
      ["imaginer", "имажинэ", "to imagine", "төсөөлөх"],
      ["le tour du monde", "лө тур дү монд", "trip around the world", "дэлхийг тойрох аялал"],
      ["aider", "эдэ", "to help", "туслах"],
      ["si j'étais toi", "си жэтэ туа", "if I were you", "би чиний оронд байсан бол"],
    ],
    [
      ["Si j'étais riche, je ferais le tour du monde.", "си жэтэ риш, жө фөрэ лө тур дү монд", "If I were rich, I'd travel around the world.", "Баян байсан бол дэлхийг тойрон аялах байсан."],
      ["Qu'est-ce que tu ferais si tu gagnais au loto ?", "кэс кө тү фөрэ си тү ганье о лото", "What would you do if you won the lottery?", "Сугалаанд хожвол чи юу хийх байсан бэ?"],
      ["S'il parlait français, il trouverait du travail à Genève.", "силь парлэ франсэ, иль трувөрэ дү травай а жөнэв", "If he spoke French, he'd find work in Geneva.", "Франц хэлээр ярьдаг байсан бол Женевт ажил олох байсан."],
    ],
    [
      ["“Si j'___ le temps, je lirais plus.”", "“Si j'___ le temps, je lirais plus.”", ["avais", "aurais", "aurai"], 0],
      ["“Si tu venais, je ___ content.”", "“Si tu venais, je ___ content.”", ["serais", "serai", "suis"], 0],
      ["Which is correct?", "Аль нь зөв вэ?", ["Si j'avais su…", "Si j'aurais su…", "Si j'aurai su…"], 0],
      ["“Si tu viens, je serai content” expresses…", "“Si tu viens, je serai content” нь… илэрхийлнэ", [["a real possibility", "бодит боломж"], ["an impossible dream", "боломжгүй мөрөөдөл"], ["a past regret", "өнгөрсний харамсал"]], 0],
    ],
  ),
  FL(
    "fb1-reported-information",
    ["The conditional for unconfirmed news", "Батлагдаагүй мэдээний нөхцөлт хэв"],
    ["How French journalists use the conditional: selon…, il y aurait…", "Франц сэтгүүлчид нөхцөлт хэвийг хэрхэн хэрэглэдэг: selon…, il y aurait…"],
    14,
    [
      T(
        "Information not confirmed",
        "Батлагдаагүй мэдээлэл",
        "In the news, the conditional shows that the information is not (yet) confirmed:\n• Selon la police, l'accident aurait fait trois blessés. (According to the police, the accident reportedly injured three people.)\n• Le président serait en visite à Oulan-Bator la semaine prochaine.\n• Il y aurait plus de 3 000 personnes à la manifestation.\nUseful source phrases: selon…, d'après…, de source sûre (from a reliable source), il paraît que… (spoken: apparently).\nWhen you read Le Monde or listen to France Info, the conditional is a signal: be careful, it's a claim.",
        "Мэдээнд нөхцөлт хэв нь мэдээлэл (хараахан) батлагдаагүйг харуулна:\n• Selon la police, l'accident aurait fait trois blessés. (Цагдаагийн мэдээлснээр осолд гурван хүн гэмтсэн бололтой.)\n• Le président serait en visite à Oulan-Bator la semaine prochaine. (Ерөнхийлөгч ирэх долоо хоногт Улаанбаатарт айлчлах гэж байгаа бололтой.)\n• Il y aurait plus de 3 000 personnes à la manifestation. (Жагсаалд 3000 гаруй хүн байгаа бололтой.)\нЭх сурвалжийн хэллэг: selon… (…-ын мэдээлснээр), d'après…, de source sûre (найдвартай эх сурвалжаас), il paraît que… (яриандаа: … гэсэн).\nLe Monde уншиж эсвэл France Info сонсоход нөхцөлт хэв бол анхааруулга: энэ бол мэдэгдэл, баримт биш.",
      ),
    ],
    [
      ["selon", "сөлон", "according to", "… -ын мэдээлснээр"],
      ["le blessé", "лө блэсэ", "injured person", "гэмтсэн хүн"],
      ["la manifestation", "ла манифэстасьон", "demonstration (protest)", "жагсаал"],
      ["il paraît que", "иль парэ кө", "apparently", "… гэсэн"],
      ["confirmer", "конфирмэ", "to confirm", "батлах"],
      ["la source", "ла сурс", "source", "эх сурвалж"],
    ],
    [
      ["Selon nos informations, le ministre démissionnerait demain.", "сөлон но зэнформасьон, лө министр дэмисьонөрэ дөмэн", "According to our information, the minister may resign tomorrow.", "Бидний мэдээллээр сайд маргааш огцрох бололтой."],
      ["Il paraît qu'il va neiger ce week-end.", "иль парэ киль ва нэжэ сө викэнд", "Apparently it's going to snow this weekend.", "Энэ амралтын өдрүүдэд цас орно гэсэн."],
      ["L'incendie aurait commencé dans la cuisine.", "лэнсанди орэ комансэ дан ла кюизин", "The fire reportedly started in the kitchen.", "Гал тогооны өрөөнөөс гал гарсан бололтой."],
    ],
    [
      ["In the news, “le ministre serait malade” means…", "Мэдээнд “le ministre serait malade” гэдэг нь…", [["the minister is reportedly ill", "сайд өвчтэй бололтой"], ["the minister would be ill", "сайд өвдөх байсан"], ["the minister was ill", "сайд өвчтэй байсан"]], 0],
      ["“il paraît que” means…", "“il paraît que” гэдэг нь…", [["apparently", "… гэсэн"], ["it appears on screen", "дэлгэцэнд гарч байна"], ["it's certain that", "гарцаагүй"]], 0],
      ["“selon” means…", "“selon” гэдэг нь…", [["according to", "… -ын мэдээлснээр"], ["alone", "ганцаараа"], ["since", "… -аас хойш"]], 0],
    ],
  ),
  FL(
    "fb1-reading-what-would-you-do",
    ["Reading: what would you do with a free year?", "Уншлага: нэг жил чөлөөтэй байвал юу хийх вэ?"],
    ["Three people answer a magazine survey using the conditional.", "Гурван хүн сэтгүүлийн судалгаанд нөхцөлт хэвээр хариулж байна."],
    16,
    [
      T(
        "Une année sabbatique",
        "Чөлөөт жил",
        "Le magazine « Vivre mieux » a posé une question à ses lecteurs : « Si vous aviez une année entière de liberté, qu'est-ce que vous feriez ? »\nMarc, 45 ans, comptable : « Je partirais avec mes enfants en camping-car à travers l'Europe. On apprendrait l'histoire sur place, ce serait la meilleure école. »\nSolongo, 29 ans, infirmière : « Moi, je ferais du bénévolat dans un hôpital en Afrique de l'Ouest. J'améliorerais mon français et je me sentirais utile. »\nAnnie, 67 ans, retraitée : « J'écrirais enfin le roman que j'ai dans la tête depuis trente ans ! Je louerais une petite maison en Bretagne, face à la mer, et je n'aurais pas de téléphone. »\nEt vous ? Écrivez-nous !",
        "«Илүү сайн амьдрал» сэтгүүл уншигчдаасаа асуулт асуужээ: «Хэрэв танд бүтэн жилийн эрх чөлөө байсан бол юу хийх байсан бэ?»\нМарк, 45, нягтлан: «Би хүүхдүүдтэйгээ кемпинг машинаар Европыг туулах байсан. Бид түүхийг газар дээр нь сурах байсан, энэ хамгийн сайн сургууль байх байлаа.»\нСолонго, 29, сувилагч: «Би Баруун Африкийн эмнэлэгт сайн дурын ажил хийх байсан. Франц хэлээ сайжруулж, өөрийгөө хэрэгтэй хүн гэж мэдрэх байсан.»\нАнни, 67, тэтгэвэрт: «Гучин жил толгойд минь байгаа романаа эцэст нь бичих байсан! Бретаньд далай руу харсан жижиг байшин түрээслээд, утасгүй байх байсан.»\нТа тэгвэл? Бидэнд бичээрэй!",
      ),
    ],
    [
      ["l'année sabbatique", "лане сабатик", "gap year, sabbatical", "чөлөөт жил"],
      ["le lecteur / la lectrice", "лө лэктөр / ла лэктрис", "reader", "уншигч"],
      ["le bénévolat", "лө бэнэвола", "volunteering", "сайн дурын ажил"],
      ["utile", "ютиль", "useful", "хэрэгтэй"],
      ["le roman", "лө роман", "novel", "роман"],
      ["sur place", "сюр плас", "on the spot, on site", "газар дээр нь"],
    ],
    [
      ["Je partirais avec mes enfants en camping-car.", "жө партирэ авэк мэ занфан ан кампинг-кар", "I'd leave with my children in a camper van.", "Би хүүхдүүдтэйгээ кемпинг машинаар явах байсан."],
      ["Je ferais du bénévolat dans un hôpital.", "жө фөрэ дү бэнэвола дан зэн нопиталь", "I'd volunteer in a hospital.", "Би эмнэлэгт сайн дурын ажил хийх байсан."],
      ["Je n'aurais pas de téléphone.", "жө норэ па дө тэлэфон", "I wouldn't have a phone.", "Надад утас байхгүй байх байсан."],
    ],
    [
      ["Why would Marc travel with his children?", "Марк яагаад хүүхдүүдтэйгээ аялах байсан бэ?", [["to learn history on the spot", "түүхийг газар дээр нь сурахын тулд"], ["to visit family", "хамаатнууддаа очихын тулд"], ["to find a new job", "шинэ ажил олохын тулд"]], 0],
      ["What would Solongo do?", "Солонго юу хийх байсан бэ?", [["volunteer in a hospital in West Africa", "Баруун Африкийн эмнэлэгт сайн дурын ажил"], ["write a novel", "роман бичих"], ["travel by camper van", "кемпинг машинаар аялах"]], 0],
      ["How long has Annie had her novel in her head?", "Анни романаа хэр удаан толгойдоо тээсэн бэ?", [["thirty years", "гучин жил"], ["three years", "гурван жил"], ["since last summer", "өнгөрсөн зунаас"]], 0],
      ["Which tense dominates the answers?", "Хариултуудад аль цаг давамгайлж байна вэ?", ["the conditional", "the passé composé", "the imparfait"], 0],
    ],
  ),
];

export const frenchB1Part3: Module[] = [
  mod(5, "the-future", ["The future", "Ирээдүй цаг"], ["Futur simple, irregular stems, si and quand, plans and predictions.", "Futur simple, дүрмийн бус үндэс, si ба quand, төлөвлөгөө, таамаг."], m5),
  mod(6, "the-conditional", ["The conditional", "Нөхцөлт хэв"], ["Politeness, advice, hypotheses and unconfirmed news.", "Эелдэг байдал, зөвлөгөө, таамаглал, батлагдаагүй мэдээ."], m6),
];
