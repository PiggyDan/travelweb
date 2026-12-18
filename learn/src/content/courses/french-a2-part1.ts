import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Elementary A2, modules 1–2 (the past; plans and the future). For Mongolian speakers. To be checked by a French teacher. */

const m1 = [
  FL(
    "fa2-passe-compose-avoir",
    ["The passé composé with avoir", "Avoir-той passé composé"],
    ["Say what you did: j'ai mangé, nous avons visité.", "Хийсэн зүйлээ хэлэх: j'ai mangé, nous avons visité."],
    16,
    [
      T(
        "How it is made",
        "Хэрхэн бүтдэг вэ",
        "The passé composé is the everyday past tense of spoken French: “I ate, I have eaten”. It has two parts: avoir in the present + the past participle.\n• -er verbs → -é: manger → mangé, parler → parlé, visiter → visité.\n• -ir verbs → -i: finir → fini, choisir → choisi, dormir → dormi.\n• many -re verbs → -u: attendre → attendu, vendre → vendu, répondre → répondu.\n\nj'ai mangé, tu as mangé, il/elle/on a mangé, nous avons mangé, vous avez mangé, ils/elles ont mangé.\nMongolian adds a past ending to the verb (идсэн); French adds a helping verb in front.",
        "Passé composé бол франц ярианы өдөр тутмын өнгөрсөн цаг: «би идсэн». Хоёр хэсэгтэй: одоо цагийн avoir + өнгөрсөн цагийн нэр үйл (participe passé).\n• -er үйл үг → -é: manger → mangé, parler → parlé, visiter → visité.\n• -ir үйл үг → -i: finir → fini, choisir → choisi, dormir → dormi.\n• олон -re үйл үг → -u: attendre → attendu, vendre → vendu, répondre → répondu.\n\nj'ai mangé, tu as mangé, il/elle/on a mangé, nous avons mangé, vous avez mangé, ils/elles ont mangé.\нМонгол хэл үйл үгэнд өнгөрсөн цагийн нөхцөл залгадаг (идсэн); франц хэл урд нь туслах үйл үг нэмдэг.",
      ),
      N(
        "The participle mangé sounds exactly like the infinitive manger (манжэ). Listen for the helping verb: j'ai mangé (past) — je vais manger (future).",
        "Mangé нэр үйл manger үйл үгтэй яг адилхан сонсогдоно (манжэ). Туслах үйл үгийг анхааран сонс: j'ai mangé (өнгөрсөн) — je vais manger (ирээдүй).",
      ),
    ],
    [
      ["hier", "ийер", "yesterday", "өчигдөр"],
      ["visiter", "визитэ", "to visit (a place)", "үзэх, очих (газар)"],
      ["finir", "финир", "to finish", "дуусгах"],
      ["attendre", "атандр", "to wait (for)", "хүлээх"],
      ["choisir", "шуазир", "to choose", "сонгох"],
      ["le week-end dernier", "лө викэнд дэрнье", "last weekend", "өнгөрсөн амралтын өдрүүдэд"],
    ],
    [
      ["Hier, j'ai visité le musée d'Orsay.", "ийер, жэ визитэ лө мүзэ дорсэ", "Yesterday I visited the Musée d'Orsay.", "Өчигдөр би Орсэ музейг үзсэн."],
      ["Nous avons attendu le bus pendant vingt minutes.", "ну завон атандү лө бүс пандан вэн минүт", "We waited for the bus for twenty minutes.", "Бид автобусыг хорин минут хүлээсэн."],
      ["Tu as fini tes devoirs ?", "тү а фини тэ дөвуар", "Have you finished your homework?", "Чи гэрийн даалгавраа дуусгасан уу?"],
    ],
    [
      ["The participle of “parler” is…", "“parler”-ийн нэр үйл…", ["parlé", "parli", "parlu"], 0],
      ["“Nous ___ choisi un restaurant.”", "“Nous ___ choisi un restaurant.”", ["avons", "sommes", "allons"], 0],
      ["The participle of “attendre” is…", "“attendre”-ийн нэр үйл…", ["attendu", "attendé", "attendi"], 0],
      ["“J'ai mangé” means…", "“J'ai mangé” гэдэг нь…", [["I ate / I have eaten", "би идсэн"], ["I am eating", "би идэж байна"], ["I will eat", "би идэх болно"]], 0],
    ],
  ),
  FL(
    "fa2-irregular-participles",
    ["Irregular past participles", "Дүрмийн бус нэр үйл"],
    ["Fait, pris, vu, eu, été, bu, lu, dit, écrit, mis.", "Fait, pris, vu, eu, été, bu, lu, dit, écrit, mis."],
    15,
    [
      T(
        "Learn them in groups",
        "Бүлгээр нь цээжил",
        "The most common verbs have irregular participles. Group them by sound:\n• -u: avoir → eu (ү), boire → bu, lire → lu, voir → vu, pouvoir → pu, vouloir → voulu, devoir → dû, savoir → su, connaître → connu, venir → venu.\n• -is / -it: prendre → pris (also apprendre → appris, comprendre → compris), mettre → mis, dire → dit, écrire → écrit, faire → fait.\n• être → été; naître → né; mourir → mort; ouvrir → ouvert.\n\nJ'ai eu un problème. J'ai été malade. Il a fait beau. Elle a pris le train. On a vu un film. J'ai lu ce livre.",
        "Хамгийн түгээмэл үйл үгс дүрмийн бус нэр үйлтэй. Дуудлагаар нь бүлэглэ:\n• -u: avoir → eu (ү), boire → bu, lire → lu, voir → vu, pouvoir → pu, vouloir → voulu, devoir → dû, savoir → su, connaître → connu, venir → venu.\n• -is / -it: prendre → pris (мөн apprendre → appris, comprendre → compris), mettre → mis, dire → dit, écrire → écrit, faire → fait.\n• être → été; naître → né; mourir → mort; ouvrir → ouvert.\n\nJ'ai eu un problème. (Надад асуудал гарсан.) J'ai été malade. (Би өвчтэй байсан.) Il a fait beau. (Цаг сайхан байсан.) Elle a pris le train. On a vu un film. J'ai lu ce livre.",
      ),
    ],
    [
      ["faire → fait", "фэр → фэ", "to do → done", "хийх → хийсэн"],
      ["prendre → pris", "прандр → при", "to take → taken", "авах → авсан"],
      ["voir → vu", "вуар → вү", "to see → seen", "харах → харсан"],
      ["boire → bu", "буар → бү", "to drink → drunk", "уух → уусан"],
      ["écrire → écrit", "экрир → экри", "to write → written", "бичих → бичсэн"],
      ["mettre → mis", "мэтр → ми", "to put → put", "тавих → тавьсан"],
    ],
    [
      ["Il a fait très chaud hier.", "иль а фэ трэ шо ийер", "It was very hot yesterday.", "Өчигдөр маш халуун байсан."],
      ["J'ai pris un taxi pour aller à l'aéroport.", "жэ при эн такси пур алэ а лаэропор", "I took a taxi to go to the airport.", "Би нисэх онгоцны буудал руу такси барьж явсан."],
      ["Vous avez vu le dernier film de Luc Besson ?", "ву завэ вү лө дэрнье фильм дө лүк бэсон", "Have you seen Luc Besson's latest film?", "Та Люк Бессоны хамгийн сүүлийн киног үзсэн үү?"],
    ],
    [
      ["The participle of “faire” is…", "“faire”-ийн нэр үйл…", ["fait", "fairé", "fu"], 0],
      ["“Elle a ___ une lettre.” (écrire)", "“Elle a ___ une lettre.” (écrire)", ["écrit", "écrivé", "écru"], 0],
      ["“J'ai ___ un café.” (boire)", "“J'ai ___ un café.” (boire)", ["bu", "boiré", "bois"], 0],
      ["“eu” is the participle of…", "“eu” бол… -ийн нэр үйл", ["avoir", "être", "aller"], 0],
    ],
  ),
  FL(
    "fa2-passe-compose-etre",
    ["The passé composé with être", "Être-тэй passé composé"],
    ["Verbs of movement and change take être — and agree like adjectives.", "Хөдөлгөөн, өөрчлөлтийн үйл үгс être авч, тэмдэг нэр шиг зохицно."],
    17,
    [
      T(
        "The house of être",
        "Être-ийн байшин",
        "About fifteen verbs, mostly about moving from one place or state to another, use être instead of avoir. Imagine a house: you arrive (arriver), go in (entrer), go up (monter), stay (rester), come down (descendre), fall (tomber), go out (sortir), leave (partir), go (aller), come (venir), return (revenir, retourner, rentrer), are born (naître) and die (mourir). Also passer (to pass by).\n\nWith être the participle agrees with the subject, like an adjective: add -e for feminine, -s for plural.\n• il est allé, elle est allée, ils sont allés, elles sont allées.\n• Saraa est arrivée à Paris en mai. Nous sommes partis à 8 heures.\nIn speech most of these endings are silent: allé, allée, allés all sound алэ.",
        "Нэг газраас нөгөөд, нэг байдлаас нөгөөд шилжих тухай арван тав орчим үйл үг avoir-ын оронд être хэрэглэдэг. Байшин төсөөл: ирэх (arriver), орох (entrer), өгсөх (monter), үлдэх (rester), буух (descendre), унах (tomber), гарах (sortir), явах (partir), очих (aller), ирэх (venir), буцах (revenir, retourner, rentrer), төрөх (naître), нас барах (mourir). Мөн passer (дайрч өнгөрөх).\n\nÊtre-тэй үед нэр үйл тэмдэг нэр шиг эзэн биетэйгээ зохицно: эм хүйст -e, олон тоонд -s нэмнэ.\n• il est allé, elle est allée, ils sont allés, elles sont allées.\n• Saraa est arrivée à Paris en mai. (Сараа 5-р сард Парист ирсэн.) Nous sommes partis à 8 heures.\нЯрианд эдгээр төгсгөлийн ихэнх нь дуудагдахгүй: allé, allée, allés бүгд алэ гэж сонсогдоно.",
      ),
    ],
    [
      ["arriver", "аривэ", "to arrive", "ирэх"],
      ["partir", "партир", "to leave", "явах, гарах"],
      ["rentrer", "рантрэ", "to come / go home", "гэртээ харих"],
      ["tomber", "томбэ", "to fall", "унах"],
      ["naître → né", "нэтр → нэ", "to be born → born", "төрөх → төрсөн"],
      ["rester", "рэстэ", "to stay", "үлдэх"],
    ],
    [
      ["Je suis né en 2001 à Darkhan.", "жө сүи нэ ан дө миль э эн а дархан", "I was born in 2001 in Darkhan.", "Би 2001 онд Дарханд төрсөн."],
      ["Elle est rentrée tard hier soir.", "эль э рантрэ тар ийер суар", "She came home late last night.", "Тэр өчигдөр орой оройтож гэртээ ирсэн."],
      ["Nous sommes restés trois jours à Lyon.", "ну сом рэстэ труа жур а лион", "We stayed three days in Lyon.", "Бид Лионд гурван хоног байсан."],
    ],
    [
      ["“Hier, je ___ allé au cinéma.”", "“Hier, je ___ allé au cinéma.”", ["suis", "ai", "vais"], 0],
      ["Marie (f) ___ partie à 9 heures.", "Marie (эм) ___ partie à 9 heures.", ["est", "a", "sont"], 0],
      ["“They (f) arrived” is…", "“Тэд (эм) ирсэн” бол…", ["elles sont arrivées", "elles ont arrivé", "elles sont arrivé"], 0],
      ["Which verb uses être in the passé composé?", "Аль үйл үг passé composé-д être авдаг вэ?", ["venir", "manger", "voir"], 0],
    ],
  ),
  FL(
    "fa2-past-time-markers-negation",
    ["Talking about the past: time words and negation", "Өнгөрсний тухай: цагийн үгс, үгүйсгэл"],
    ["Hier, la semaine dernière, il y a deux ans; ne… pas, jamais, déjà.", "Hier, la semaine dernière, il y a deux ans; ne… pas, jamais, déjà."],
    15,
    [
      T(
        "When?",
        "Хэзээ?",
        "• hier (yesterday), avant-hier (the day before yesterday), hier soir (last night)\n• la semaine dernière, le mois dernier, l'année dernière (last week / month / year)\n• il y a + time = ago: il y a deux jours (two days ago), il y a dix ans (ten years ago)\n• en 2020 (in 2020), en mars (in March), pendant les vacances (during the holidays)\n• d'abord, ensuite, puis, après, enfin — to tell a story in order.",
        "• hier (өчигдөр), avant-hier (уржигдар), hier soir (өчигдөр орой)\n• la semaine dernière, le mois dernier, l'année dernière (өнгөрсөн долоо хоног / сар / жил)\n• il y a + хугацаа = …-ийн өмнө: il y a deux jours (хоёр өдрийн өмнө), il y a dix ans (арван жилийн өмнө)\n• en 2020 (2020 онд), en mars (3-р сард), pendant les vacances (амралтын үеэр)\n• d'abord, ensuite, puis, après, enfin — түүхийг дарааллаар нь ярихад.",
      ),
      T(
        "Negation in the past",
        "Өнгөрсөн цагийн үгүйсгэл",
        "Ne … pas goes around the helping verb, not the participle:\nJe n'ai pas mangé. Elle n'est pas venue. Nous ne sommes pas sortis.\nOther negatives work the same way: Je n'ai jamais vu la mer (I have never seen the sea). Il n'a rien dit (he said nothing). Tu as déjà visité Paris ? — Oui, déjà deux fois. / Non, pas encore (not yet).",
        "Ne … pas нь нэр үйлийг биш, туслах үйл үгийг хүрээлнэ:\nJe n'ai pas mangé. (Би идээгүй.) Elle n'est pas venue. Nous ne sommes pas sortis.\нБусад үгүйсгэл ч ижил: Je n'ai jamais vu la mer (Би хэзээ ч далай харж байгаагүй). Il n'a rien dit (Тэр юу ч хэлээгүй). Tu as déjà visité Paris ? (Чи Парист очиж үзсэн үү?) — Oui, déjà deux fois. (Тийм, хоёр удаа.) / Non, pas encore (Үгүй, хараахан).",
      ),
    ],
    [
      ["il y a deux ans", "иль и а дө зан", "two years ago", "хоёр жилийн өмнө"],
      ["l'année dernière", "ланэ дэрньер", "last year", "өнгөрсөн жил"],
      ["déjà", "дэжа", "already; ever", "аль хэдийн; …-ж байсан"],
      ["jamais", "жамэ", "never", "хэзээ ч"],
      ["pas encore", "па занкор", "not yet", "хараахан үгүй"],
      ["rien", "рьен", "nothing", "юу ч"],
    ],
    [
      ["Je suis arrivé en France il y a trois mois.", "жө сүи зариве ан франс иль и а труа муа", "I arrived in France three months ago.", "Би Францад гурван сарын өмнө ирсэн."],
      ["Je n'ai jamais mangé d'escargots.", "жө нэ жамэ манжэ дэскарго", "I have never eaten snails.", "Би хэзээ ч эмгэн хумс идэж байгаагүй."],
      ["Elle n'est pas encore rentrée.", "эль нэ па занкор рантрэ", "She hasn't come home yet.", "Тэр хараахан гэртээ ирээгүй."],
    ],
    [
      ["“two days ago” is…", "“хоёр өдрийн өмнө” бол…", ["il y a deux jours", "dans deux jours", "pendant deux jours"], 0],
      ["“I didn't eat” is…", "“Би идээгүй” бол…", ["Je n'ai pas mangé.", "Je n'ai mangé pas.", "Je ne pas ai mangé."], 0],
      ["“Je n'ai jamais vu la mer” means…", "“Je n'ai jamais vu la mer” гэдэг нь…", [["I have never seen the sea", "Би хэзээ ч далай харж байгаагүй"], ["I saw the sea once", "Би нэг удаа далай харсан"], ["I don't want to see the sea", "Би далай харахыг хүсэхгүй"]], 0],
      ["“pas encore” means…", "“pas encore” гэдэг нь…", [["not yet", "хараахан үгүй"], ["never", "хэзээ ч"], ["again", "дахин"]], 0],
    ],
  ),
  FL(
    "fa2-reading-my-weekend",
    ["Reading: Bolor's weekend in Lyon", "Уншлага: Болорын Лион дахь амралт"],
    ["Read a short story in the passé composé and answer questions.", "Passé composé-оор бичсэн богино өгүүллэг уншаад асуултад хариул."],
    16,
    [
      T(
        "Le week-end de Bolor",
        "Болорын амралтын өдрүүд",
        "Samedi dernier, Bolor est partie à Lyon avec son amie Claire. Elles ont pris le TGV à 8 heures et elles sont arrivées à 10 heures. D'abord, elles ont visité la vieille ville et elles sont montées à la basilique de Fourvière. À midi, elles ont mangé dans un bouchon, un petit restaurant typique de Lyon. Bolor a goûté la quenelle, mais elle n'a pas aimé l'andouillette ! L'après-midi, il a plu, alors elles sont allées au musée des Confluences. Le soir, elles ont dîné chez les parents de Claire. Dimanche, elles sont rentrées à Paris, fatiguées mais contentes.",
        "Өнгөрсөн Бямба гарагт Болор найз Клэртэйгээ Лион руу явсан. Тэд 8 цагт TGV галт тэргэнд суугаад 10 цагт хүрсэн. Эхлээд тэд хуучин хотыг үзэж, Фурвьерийн сүм рүү өгссөн. Үд дунд тэд Лионы өвөрмөц жижиг ресторан bouchon-д хооллосон. Болор кенель амталсан ч андуйеттэд дургүй байсан! Үдээс хойш бороо орсон тул тэд Конфлюансын музей рүү явсан. Орой нь тэд Клэрийн эцэг эхийнд оройн хоол идсэн. Ням гарагт тэд ядарсан ч сэтгэл хангалуун Парис руу буцсан.",
      ),
      N(
        "Find all the verbs with être in the story. Why do they end in -e or -es? (Bolor and Claire are women.)",
        "Өгүүллэгээс être-тэй бүх үйл үгийг ол. Тэд яагаад -e эсвэл -es-ээр төгссөн бэ? (Болор, Клэр хоёр эмэгтэй.)",
      ),
    ],
    [
      ["la vieille ville", "ла вьей виль", "the old town", "хуучин хот"],
      ["goûter", "гутэ", "to taste", "амтлах"],
      ["il a plu", "иль а плү", "it rained", "бороо орсон"],
      ["alors", "алор", "so, then", "тиймээс"],
      ["chez", "шэ", "at the home of", "…-ийнд"],
      ["le bouchon", "лө бушон", "typical Lyon restaurant", "Лионы уламжлалт ресторан"],
    ],
    [
      ["Elles ont pris le TGV à huit heures.", "эль зон при лө тэжэвэ а уит өр", "They took the TGV at eight o'clock.", "Тэд 8 цагт TGV-д суусан."],
      ["Il a plu, alors elles sont allées au musée.", "иль а плү, алор эль сон талэ о мүзэ", "It rained, so they went to the museum.", "Бороо орсон тул тэд музей рүү явсан."],
      ["Bolor n'a pas aimé l'andouillette.", "болор на па эмэ ландуйет", "Bolor didn't like the andouillette.", "Болор андуйеттэд дургүй байсан."],
    ],
    [
      ["How did Bolor and Claire travel to Lyon?", "Болор, Клэр хоёр Лион руу юугаар явсан бэ?", [["by TGV (train)", "TGV галт тэргээр"], ["by car", "машинаар"], ["by plane", "онгоцоор"]], 0],
      ["What did they do when it rained?", "Бороо ороход тэд юу хийсэн бэ?", [["they went to a museum", "музей рүү явсан"], ["they went home", "гэртээ харьсан"], ["they slept", "унтсан"]], 0],
      ["Where did they have dinner on Saturday?", "Бямба гарагт тэд хаана оройн хоол идсэн бэ?", [["at Claire's parents' home", "Клэрийн эцэг эхийнд"], ["in a bouchon", "bouchon-д"], ["on the train", "галт тэргэнд"]], 0],
      ["Why is it “elles sont arrivées” with -es?", "Яагаад “elles sont arrivées” -es-тэй вэ?", [["être + two women: feminine plural", "être + хоёр эмэгтэй: эм хүйс олон тоо"], ["because of avoir", "avoir-ын улмаас"], ["it is a mistake", "алдаа"]], 0],
    ],
  ),
];

const m2 = [
  FL(
    "fa2-futur-proche",
    ["The near future: aller + infinitive", "Ойрын ирээдүй: aller + үйлийн тодорхойгүй хэлбэр"],
    ["Je vais partir, on va manger — plans and predictions.", "Je vais partir, on va manger — төлөвлөгөө ба таамаг."],
    14,
    [
      T(
        "Aller + infinitive",
        "Aller + тодорхойгүй хэлбэр",
        "The easiest way to talk about the future: aller in the present + an infinitive.\nje vais partir, tu vas voir, il va pleuvoir, nous allons manger, vous allez aimer, ils vont venir.\n• Plans: Ce soir, je vais regarder un film. L'année prochaine, nous allons visiter la France.\n• Predictions from what you see: Regarde le ciel, il va pleuvoir !\nNegation goes around aller: Je ne vais pas sortir ce soir.\nTime words: ce soir, demain, après-demain, la semaine prochaine, l'été prochain, dans deux jours (in two days).",
        "Ирээдүйн тухай ярих хамгийн хялбар арга: одоо цагийн aller + тодорхойгүй хэлбэр.\nje vais partir, tu vas voir, il va pleuvoir, nous allons manger, vous allez aimer, ils vont venir.\n• Төлөвлөгөө: Ce soir, je vais regarder un film. (Өнөө орой би кино үзнэ.) L'année prochaine, nous allons visiter la France.\n• Харж буй зүйлээс гаргах таамаг: Regarde le ciel, il va pleuvoir ! (Тэнгэр хар, бороо орох нь!)\нҮгүйсгэл aller-ыг хүрээлнэ: Je ne vais pas sortir ce soir.\нЦагийн үгс: ce soir, demain, après-demain (нөгөөдөр), la semaine prochaine, l'été prochain, dans deux jours (хоёр өдрийн дараа).",
      ),
    ],
    [
      ["demain", "дөмэн", "tomorrow", "маргааш"],
      ["la semaine prochaine", "ла сөмэн прошэн", "next week", "ирэх долоо хоног"],
      ["dans deux jours", "дан дө жур", "in two days", "хоёр өдрийн дараа"],
      ["ce soir", "сө суар", "this evening, tonight", "өнөө орой"],
      ["pleuvoir", "плөвуар", "to rain", "бороо орох"],
      ["déménager", "дэмэнажэ", "to move house", "нүүх"],
    ],
    [
      ["Demain, je vais travailler à la maison.", "дөмэн, жө вэ травайе а ла мэзон", "Tomorrow I'm going to work at home.", "Маргааш би гэрээсээ ажиллана."],
      ["Ils vont déménager à Bordeaux en septembre.", "иль вон дэмэнажэ а бордо ан сэптанбр", "They're going to move to Bordeaux in September.", "Тэд 9-р сард Бордо руу нүүнэ."],
      ["Je ne vais pas sortir, il va neiger.", "жө нө вэ па сортир, иль ва нэжэ", "I'm not going out, it's going to snow.", "Би гарахгүй, цас орох нь."],
    ],
    [
      ["“We are going to eat” is…", "“Бид идэх гэж байна” бол…", ["Nous allons manger.", "Nous avons mangé.", "Nous mangeons allé."], 0],
      ["“Il ___ pleuvoir.”", "“Il ___ pleuvoir.”", ["va", "vais", "vont"], 0],
      ["“I'm not going to come” is…", "“Би ирэхгүй” бол…", ["Je ne vais pas venir.", "Je vais ne pas venir pas.", "Je ne viens allé pas."], 0],
      ["“dans deux jours” means…", "“dans deux jours” гэдэг нь…", [["in two days (from now)", "хоёр өдрийн дараа"], ["two days ago", "хоёр өдрийн өмнө"], ["for two days", "хоёр өдрийн турш"]], 0],
    ],
  ),
  FL(
    "fa2-wishes-and-desires",
    ["Wishes: je voudrais, j'aimerais, j'ai envie de", "Хүсэл: je voudrais, j'aimerais, j'ai envie de"],
    ["Say politely what you want and what you feel like doing.", "Хүсэж буй зүйлээ, хийх дуртай байгаагаа эелдгээр хэлэх."],
    13,
    [
      T(
        "Polite and casual wishes",
        "Эелдэг ба энгийн хүсэл",
        "• Je veux (I want) can sound too strong with strangers. Prefer the conditional forms:\n• Je voudrais un renseignement. — I would like some information.\n• J'aimerais visiter le Louvre. — I would like to visit the Louvre.\n• Avoir envie de = to feel like: J'ai envie d'une glace. Tu as envie d'aller au cinéma ?\n• Ça te dit de… ? (informal) — Do you fancy…? Ça te dit de manger chinois ce soir ?\n• Mon rêve, c'est de… — My dream is to… Mon rêve, c'est de vivre à Paris.",
        "• Je veux (би хүсэж байна) танихгүй хүнтэй хэтэрхий хүчтэй сонсогдож болно. Нөхцөлт хэлбэрийг илүүд үз:\n• Je voudrais un renseignement. — Би лавлагаа авмаар байна.\n• J'aimerais visiter le Louvre. — Би Луврыг үзмээр байна.\n• Avoir envie de = …-хийх дуртай байх, хүсэл төрөх: J'ai envie d'une glace. (Зайрмаг идмээр байна.) Tu as envie d'aller au cinéma ?\n• Ça te dit de… ? (дотно) — …-х уу? Ça te dit de manger chinois ce soir ? (Өнөө орой хятад хоол идэх үү?)\n• Mon rêve, c'est de… — Миний мөрөөдөл бол… Mon rêve, c'est de vivre à Paris.",
      ),
    ],
    [
      ["je voudrais", "жө вудрэ", "I would like", "би …-маар байна"],
      ["j'aimerais", "жэмэрэ", "I would like (to)", "би …-маар байна"],
      ["avoir envie de", "авуар анви дө", "to feel like", "…-х хүсэл төрөх"],
      ["le rêve", "лө рэв", "dream", "мөрөөдөл"],
      ["un renseignement", "эн рансэньман", "a piece of information", "лавлагаа"],
      ["une glace", "үн глас", "an ice cream", "зайрмаг"],
    ],
    [
      ["J'aimerais apprendre à faire des crêpes.", "жэмэрэ апрандр а фэр дэ крэп", "I'd like to learn to make crêpes.", "Би бин хийж сурмаар байна."],
      ["Tu as envie d'aller à la plage ?", "тү а анви далэ а ла плаж", "Do you feel like going to the beach?", "Чи далайн эрэг рүү явмаар байна уу?"],
      ["Mon rêve, c'est de voyager en Provence.", "мон рэв, сэ дө вуаяжэ ан прованс", "My dream is to travel in Provence.", "Миний мөрөөдөл бол Провансаар аялах."],
    ],
    [
      ["The most polite way to ask in a shop:", "Дэлгүүрт хамгийн эелдгээр асуух:", ["Je voudrais…", "Je veux…", "Donne-moi…"], 0],
      ["“J'ai envie de dormir” means…", "“J'ai envie de dormir” гэдэг нь…", [["I feel like sleeping", "Унтмаар байна"], ["I slept", "Би унтсан"], ["I must sleep", "Би унтах ёстой"]], 0],
      ["“Ça te dit de…?” is…", "“Ça te dit de…?” бол…", [["an informal invitation", "дотно урилга"], ["a formal order", "албан тушаал"], ["a complaint", "гомдол"]], 0],
    ],
  ),
  FL(
    "fa2-invitations-and-plans",
    ["Invitations: accept, decline, meet", "Урилга: зөвшөөрөх, татгалзах, уулзах"],
    ["Invite a friend, agree a time and place, or say no politely.", "Найзаа урих, цаг газраа тохирох, эсвэл эелдгээр татгалзах."],
    14,
    [
      T(
        "Useful phrases",
        "Хэрэгтэй хэллэгүүд",
        "Inviting: Tu es libre samedi ? — Are you free on Saturday? / On va au concert ensemble ? / Je t'invite à dîner. (I'm inviting you — usually means I'll pay.)\nAccepting: Avec plaisir ! — With pleasure! / Bonne idée ! / D'accord, ça marche ! (OK, that works.)\nDeclining: Désolé(e), je ne peux pas, je dois travailler. / C'est dommage, je suis déjà pris(e). / Une autre fois, peut-être ?\nMeeting: On se retrouve où ? À quelle heure ? — Devant le cinéma, à 19 heures. / Rendez-vous à la sortie du métro.",
        "Урих: Tu es libre samedi ? — Бямба гарагт завтай юу? / On va au concert ensemble ? / Je t'invite à dîner. (Би чамайг оройн хоолонд урьж байна — ихэвчлэн би төлнө гэсэн үг.)\нЗөвшөөрөх: Avec plaisir ! — Дуртайяа! / Bonne idée ! / D'accord, ça marche ! (За, болно.)\нТатгалзах: Désolé(e), je ne peux pas, je dois travailler. (Уучлаарай, чадахгүй нь, ажиллах ёстой.) / C'est dommage, je suis déjà pris(e). (Харамсалтай, би завгүй байна.) / Une autre fois, peut-être ? (Өөр удаа юм уу?)\нУулзах: On se retrouve où ? À quelle heure ? — Devant le cinéma, à 19 heures. / Rendez-vous à la sortie du métro.",
      ),
      N(
        "“Je t'invite” in France usually means the person inviting pays. If you want to share, say: On partage ?",
        "Францад «Je t'invite» гэвэл ихэвчлэн урьсан хүн төлнө. Хуваая гэвэл: On partage ?",
      ),
    ],
    [
      ["libre", "либр", "free (not busy)", "завтай, чөлөөтэй"],
      ["avec plaisir", "авэк плэзир", "with pleasure", "дуртайяа"],
      ["d'accord", "дакор", "OK, agreed", "за, тохиролцлоо"],
      ["c'est dommage", "сэ домаж", "what a pity", "харамсалтай"],
      ["se retrouver", "сө рөтрувэ", "to meet up", "уулзах"],
      ["le rendez-vous", "лө рандэ-ву", "appointment, meeting", "уулзалт, цаг товлол"],
    ],
    [
      ["Tu es libre vendredi soir ? — Oui, avec plaisir !", "тү э либр вандрөди суар — уи, авэк плэзир", "Are you free on Friday evening? — Yes, with pleasure!", "Баасан орой завтай юу? — Тийм, дуртайяа!"],
      ["Désolée, je ne peux pas, je dois étudier.", "дэзолэ, жө нө пө па, жө дуа этүдье", "Sorry, I can't, I have to study.", "Уучлаарай, чадахгүй нь, хичээл хийх ёстой."],
      ["On se retrouve devant la gare à sept heures ?", "он сө рөтрув дөван ла гар а сэт өр", "Shall we meet in front of the station at seven?", "Долоон цагт буудлын өмнө уулзах уу?"],
    ],
    [
      ["To accept an invitation you say…", "Урилгыг зөвшөөрөхөд…", ["Avec plaisir !", "C'est dommage.", "Je suis déjà pris."], 0],
      ["“C'est dommage” means…", "“C'est dommage” гэдэг нь…", [["what a pity", "харамсалтай"], ["it's dangerous", "аюултай"], ["it's free", "үнэгүй"]], 0],
      ["“On se retrouve où ?” asks…", "“On se retrouve où ?” гэдэг нь… асууж байна", [["where shall we meet?", "хаана уулзах вэ?"], ["what time is it?", "хэдэн цаг болж байна?"], ["who is coming?", "хэн ирэх вэ?"]], 0],
      ["“Je t'invite” usually means…", "“Je t'invite” ихэвчлэн… гэсэн үг", [["I'm paying", "би төлнө"], ["you pay", "чи төлнө"], ["we split the bill", "хуваая"]], 0],
    ],
  ),
  FL(
    "fa2-modal-verbs",
    ["Can, must, want, know how: modal verbs", "Чадах, ёстой, хүсэх, мэдэх: модаль үйл үг"],
    ["Pouvoir, devoir, vouloir, savoir + infinitive; il faut.", "Pouvoir, devoir, vouloir, savoir + тодорхойгүй хэлбэр; il faut."],
    15,
    [
      T(
        "Four verbs + infinitive",
        "Дөрвөн үйл үг + тодорхойгүй хэлбэр",
        "• pouvoir (can, may): je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent. Je peux entrer ?\n• devoir (must, have to): je dois, tu dois, il doit, nous devons, vous devez, ils doivent. Je dois partir.\n• vouloir (to want): je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.\n• savoir (to know how): je sais, tu sais, il sait, nous savons, vous savez, ils savent. Je sais nager (I can swim — I know how).\n\nCareful: pouvoir = can (possible/allowed), savoir = can (skill). Je ne peux pas nager aujourd'hui, j'ai mal au bras. — Je ne sais pas nager.\nIl faut + infinitive = one must, it is necessary (no person): Il faut réserver. Il ne faut pas fumer ici.",
        "• pouvoir (чадах, болох): je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent. Je peux entrer ? (Орж болох уу?)\n• devoir (ёстой): je dois, tu dois, il doit, nous devons, vous devez, ils doivent. Je dois partir. (Би явах ёстой.)\n• vouloir (хүсэх): je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.\n• savoir (чаддаг, мэддэг): je sais, tu sais, il sait, nous savons, vous savez, ils savent. Je sais nager (Би сэлж чаддаг — сурсан).\n\нАнхаар: pouvoir = боломжтой, зөвшөөрөгдсөн; savoir = ур чадвар. Je ne peux pas nager aujourd'hui, j'ai mal au bras. (Өнөөдөр сэлж чадахгүй, гар өвдөж байна.) — Je ne sais pas nager. (Би сэлж мэдэхгүй.)\nIl faut + тодорхойгүй хэлбэр = …-х хэрэгтэй (хүнгүй): Il faut réserver. (Захиалах хэрэгтэй.) Il ne faut pas fumer ici. (Энд тамхи татаж болохгүй.)",
      ),
    ],
    [
      ["pouvoir", "пувуар", "can, to be able", "чадах, болох"],
      ["devoir", "дөвуар", "must, to have to", "ёстой"],
      ["savoir", "савуар", "to know (how)", "мэдэх, чаддаг"],
      ["il faut", "иль фо", "it is necessary", "хэрэгтэй"],
      ["nager", "нажэ", "to swim", "сэлэх"],
      ["conduire", "кондюир", "to drive", "жолоодох"],
    ],
    [
      ["Vous pouvez m'aider, s'il vous plaît ?", "ву пувэ мэдэ, силь ву плэ", "Can you help me, please?", "Та надад тусалж чадах уу?"],
      ["Mon frère sait conduire, mais il n'a pas de voiture.", "мон фрэр сэ кондюир, мэ зиль на па дө вуатүр", "My brother can drive, but he hasn't got a car.", "Ах маань машин барьж чаддаг ч машингүй."],
      ["Il faut acheter les billets avant.", "иль фо аштэ лэ бийе аван", "You have to buy the tickets in advance.", "Тасалбарыг урьдчилан авах хэрэгтэй."],
    ],
    [
      ["“I can swim” (I know how) is…", "“Би сэлж чаддаг” (сурсан) бол…", ["Je sais nager.", "Je peux nager.", "Je dois nager."], 0],
      ["“Nous ___ partir à 8 heures.” (devoir)", "“Nous ___ partir à 8 heures.” (devoir)", ["devons", "doivent", "devez"], 0],
      ["“Il ne faut pas fumer” means…", "“Il ne faut pas fumer” гэдэг нь…", [["you must not smoke", "тамхи татаж болохгүй"], ["he doesn't smoke", "тэр тамхи татдаггүй"], ["it's not cold", "хүйтэн биш"]], 0],
      ["“Ils ___ venir ?” (pouvoir)", "“Ils ___ venir ?” (pouvoir)", ["peuvent", "pouvent", "peut"], 0],
    ],
  ),
  FL(
    "fa2-conversation-weekend-plans",
    ["Conversation: plans for the weekend", "Яриа: амралтын өдрийн төлөвлөгөө"],
    ["Listen to two friends making plans, then practise.", "Хоёр найз төлөвлөгөө гаргаж буйг сонсоод дадлага хий."],
    15,
    [
      T(
        "Au téléphone",
        "Утсаар",
        "Tom : Salut Naraa ! Qu'est-ce que tu vas faire ce week-end ?\nNaraa : Samedi matin, je dois travailler. Mais l'après-midi, je suis libre. Pourquoi ?\nTom : Il y a un marché de Noël à la Défense. Ça te dit d'y aller ?\nNaraa : Bonne idée ! On se retrouve à quelle heure ?\nTom : Vers quinze heures, à la sortie du métro ?\nNaraa : D'accord. Et le soir, on peut manger ensemble ?\nTom : Désolé, samedi soir je ne peux pas, je vais au concert avec mon frère. Mais dimanche midi, je t'invite au restaurant !\nNaraa : Super, avec plaisir ! À samedi alors.\nTom : À samedi !",
        "Том: Сайн уу, Нараа! Энэ амралтаар юу хийх вэ?\нНараа: Бямбын өглөө ажиллах ёстой. Харин үдээс хойш завтай. Яагаад?\нТом: Дефанс дээр Зул сарын үзэсгэлэн худалдаа болж байна. Очих уу?\нНараа: Сайхан санаа! Хэдэн цагт уулзах вэ?\нТом: Арван тав орчимд, метроны гарцан дээр?\нНараа: За. Орой хамт хоол идэж болох уу?\нТом: Уучлаарай, Бямбын орой чадахгүй, ахтайгаа концерт явна. Харин Ням гарагийн үдээр би чамайг ресторанд урья!\нНараа: Гоё, дуртайяа! Тэгвэл Бямба гарагт уулзъя.\нТом: Бямба гарагт уулзъя!",
      ),
      N(
        "Practise: change the days and places and play both roles aloud. Use je vais…, je dois…, je peux…, on se retrouve…",
        "Дадлага: өдөр, газрыг нь өөрчлөөд хоёр дүрийг чангаар тогло. je vais…, je dois…, je peux…, on se retrouve… хэрэглэ.",
      ),
    ],
    [
      ["vers quinze heures", "вэр кэнз өр", "at around 3 p.m.", "15 цаг орчимд"],
      ["la sortie", "ла сорти", "exit", "гарц"],
      ["ensemble", "ансамбль", "together", "хамт"],
      ["super", "сүпэр", "great", "гоё, гайхалтай"],
      ["À samedi !", "а самди", "See you on Saturday!", "Бямба гарагт уулзъя!"],
      ["y (aller)", "и (алэ)", "there (to go there)", "тийшээ (очих)"],
    ],
    [
      ["Qu'est-ce que tu vas faire ce week-end ?", "кэс кө тү ва фэр сө викэнд", "What are you going to do this weekend?", "Энэ амралтаар юу хийх вэ?"],
      ["Samedi soir, je ne peux pas.", "самди суар, жө нө пө па", "On Saturday evening I can't.", "Бямбын орой би чадахгүй."],
      ["Ça te dit d'y aller ?", "са тө ди ди алэ", "Do you fancy going there?", "Тийшээ очих уу?"],
    ],
    [
      ["What does Naraa have to do on Saturday morning?", "Нараа Бямбын өглөө юу хийх ёстой вэ?", [["work", "ажиллах"], ["go to a concert", "концерт явах"], ["visit her parents", "эцэг эхтэйгээ уулзах"]], 0],
      ["Where will they meet?", "Тэд хаана уулзах вэ?", [["at the metro exit", "метроны гарцан дээр"], ["at a restaurant", "ресторанд"], ["at home", "гэрт"]], 0],
      ["Why can't Tom eat with Naraa on Saturday evening?", "Том яагаад Бямбын орой Нараатай хоол идэж чадахгүй вэ?", [["he is going to a concert with his brother", "ахтайгаа концерт явна"], ["he has to work", "ажиллах ёстой"], ["he is ill", "өвчтэй"]], 0],
      ["Who will pay on Sunday?", "Ням гарагт хэн төлөх вэ?", [["Tom (je t'invite)", "Том (je t'invite)"], ["Naraa", "Нараа"], ["they will share", "хуваана"]], 0],
    ],
  ),
];

export const frenchA2Part1: Module[] = [
  mod(1, "the-past-passe-compose", ["The past: the passé composé", "Өнгөрсөн цаг: passé composé"], ["Say what you did, with avoir and être.", "avoir, être-тэйгээр хийсэн зүйлээ хэлэх."], m1),
  mod(2, "plans-and-the-near-future", ["Plans and the near future", "Төлөвлөгөө ба ойрын ирээдүй"], ["Aller + infinitive, wishes, invitations and modal verbs.", "Aller + тодорхойгүй хэлбэр, хүсэл, урилга, модаль үйл үг."], m2),
];
