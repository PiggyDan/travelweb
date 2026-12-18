import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Intermediate B1, modules 1–2 (telling stories in the past; opinions and arguments). For Mongolian speakers. To be checked by a French teacher. */

const m1 = [
  FL(
    "fb1-the-imparfait",
    ["The imparfait", "Imparfait (үргэлжилсэн өнгөрсөн цаг)"],
    ["How to form the imparfait and when to use it: description, habits, background.", "Imparfait-ийг хэрхэн үүсгэх, хэзээ хэрэглэх: дүрслэл, зуршил, орчин."],
    16,
    [
      T(
        "Formation",
        "Үүсгэх",
        "Take the nous form of the present, remove -ons, add -ais, -ais, -ait, -ions, -iez, -aient.\nparler → nous parlons → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient.\nfinir → nous finissons → je finissais. prendre → nous prenons → je prenais. faire → nous faisons → je faisais.\nOnly one exception: être → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient.\nThe endings -ais, -ait, -aient all sound the same [э].",
        "Одоо цагийн nous хэлбэрээс -ons-ийг хасаад -ais, -ais, -ait, -ions, -iez, -aient нэмнэ.\nparler → nous parlons → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient.\nfinir → nous finissons → je finissais. prendre → nous prenons → je prenais. faire → nous faisons → je faisais.\нГанц үл хамаарах нь: être → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient.\n-ais, -ait, -aient нөхцлүүд бүгд адилхан [э] гэж дуудагдана.",
      ),
      T(
        "Uses",
        "Хэрэглээ",
        "1. Description in the past (people, places, weather, feelings): Il faisait froid. La yourte était chaude. J'étais fatigué.\n2. Habits and repeated actions: Quand j'étais petit, je passais l'été à la campagne. Le dimanche, on mangeait chez ma grand-mère.\n3. An action in progress (the background): Je dormais quand le téléphone a sonné.\nMongolian often uses -даг байсан / -ж байсан for these meanings: явдаг байсан = j'allais.",
        "1. Өнгөрсөн үеийн дүрслэл (хүн, газар, цаг агаар, мэдрэмж): Il faisait froid. (Хүйтэн байсан.) La yourte était chaude. J'étais fatigué.\n2. Зуршил, давтагдсан үйлдэл: Quand j'étais petit, je passais l'été à la campagne. (Бага байхдаа зуныг хөдөө өнгөрөөдөг байсан.) Le dimanche, on mangeait chez ma grand-mère.\n3. Үргэлжилж байсан үйлдэл (орчин, дэвсгэр): Je dormais quand le téléphone a sonné. (Утас дуугарахад би унтаж байсан.)\нМонгол хэлэнд эдгээр утгыг ихэвчлэн -даг байсан / -ж байсан-аар илэрхийлдэг: явдаг байсан = j'allais.",
      ),
    ],
    [
      ["autrefois", "отрөфуа", "in the past, formerly", "эрт дээр үед"],
      ["d'habitude", "дабитүд", "usually", "ихэвчлэн"],
      ["quand j'étais petit(e)", "кан жэтэ пөти(т)", "when I was little", "намайг бага байхад"],
      ["la campagne", "ла канпань", "the countryside", "хөдөө"],
      ["chaque été", "шак этэ", "every summer", "зун бүр"],
      ["à l'époque", "а лэпок", "at the time, back then", "тэр үед"],
    ],
    [
      ["Quand j'étais petite, j'habitais à Erdenet.", "кан жэтэ пөтит, жабитэ а эрдэнэт", "When I was little I lived in Erdenet.", "Намайг бага байхад Эрдэнэтэд амьдардаг байсан."],
      ["Chaque été, nous allions chez mes grands-parents.", "шак этэ, ну залион шэ мэ гран-паран", "Every summer we went to my grandparents'.", "Зун бүр бид өвөө эмээгийндээ очдог байсан."],
      ["Il neigeait et tout le monde dormait.", "иль нэжэ э ту лө монд дормэ", "It was snowing and everyone was sleeping.", "Цас орж, бүгд унтаж байсан."],
    ],
    [
      ["The imparfait of “nous finissons” → je…", "“nous finissons”-ийн imparfait → je…", ["finissais", "finirais", "finissions"], 0],
      ["The imparfait of être, il…", "être-ийн imparfait, il…", ["était", "étant", "êtait"], 0],
      ["Which sentence describes a past habit?", "Аль өгүүлбэр өнгөрсөн зуршлыг илэрхийлж байна вэ?", ["Le samedi, je jouais au foot.", "Samedi, j'ai joué au foot.", "Samedi, je vais jouer au foot."], 0],
      ["“Il faisait beau” means…", "“Il faisait beau” гэдэг нь…", [["the weather was nice", "цаг агаар сайхан байсан"], ["he made something beautiful", "тэр гоё юм хийсэн"], ["it will be nice", "сайхан болно"]], 0],
    ],
  ),
  FL(
    "fb1-imparfait-or-passe-compose",
    ["Imparfait or passé composé?", "Imparfait уу, passé composé юу?"],
    ["Background and events: the key choice of French storytelling.", "Дэвсгэр ба үйл явдал: франц хүүрнэлийн гол сонголт."],
    18,
    [
      T(
        "Scene and action",
        "Дэвсгэр ба үйлдэл",
        "Think of a film. The imparfait is the scenery and what was going on; the passé composé is what happens — the events that move the story forward.\n• Il pleuvait (scene). Je marchais dans la rue (in progress). Soudain, j'ai vu un vieil ami (event).\n• Imparfait: c'était, il y avait, il faisait, j'avais faim, je voulais… (states, feelings, habits).\n• Passé composé: soudain, tout à coup, un jour, à ce moment-là, ensuite… (completed actions, a precise moment, a sequence).\nThe same verb can take both: J'étais malade (state) / J'ai été malade pendant trois jours (a closed period).",
        "Киног бодоорой. Imparfait бол тайз засал, тухайн үед болж байсан зүйл; passé composé бол болсон явдал — түүхийг урагшлуулдаг үйл явдлууд.\n• Il pleuvait (дэвсгэр). Je marchais dans la rue (үргэлжилж байсан). Soudain, j'ai vu un vieil ami (үйл явдал). — Бороо орж байсан. Би гудамжаар алхаж явсан. Гэнэт хуучин найзаа харсан.\n• Imparfait: c'était, il y avait, il faisait, j'avais faim, je voulais… (төлөв, мэдрэмж, зуршил).\n• Passé composé: soudain, tout à coup, un jour, à ce moment-là, ensuite… (дууссан үйлдэл, тодорхой агшин, дараалал).\нНэг үйл үг хоёуланд нь орж болно: J'étais malade (төлөв) / J'ai été malade pendant trois jours (хаалттай хугацаа).",
      ),
      N(
        "Test: can you answer “and then what happened?” If the verb answers it, use the passé composé.",
        "Шалгах арга: «тэгээд юу болсон бэ?» гэсэн асуултад хариулж байвал passé composé хэрэглэ.",
      ),
    ],
    [
      ["soudain", "судэн", "suddenly", "гэнэт"],
      ["tout à coup", "ту та ку", "all of a sudden", "гэнэтхэн"],
      ["un jour", "эн жур", "one day", "нэгэн өдөр"],
      ["à ce moment-là", "а сө моман-ла", "at that moment", "яг тэр мөчид"],
      ["pendant que", "пандан кө", "while", "…-ж байхад"],
      ["se rendre compte", "сө рандр конт", "to realise", "ухаарах"],
    ],
    [
      ["Je regardais la télé quand mon frère est arrivé.", "жө рөгардэ ла тэлэ кан мон фрэр э тарива", "I was watching TV when my brother arrived.", "Ах маань ирэхэд би зурагт үзэж байсан."],
      ["Il faisait nuit et il y avait beaucoup de vent.", "иль фөзэ нюи э иль и авэ боку дө ван", "It was dark and there was a lot of wind.", "Харанхуй, их салхитай байсан."],
      ["Tout à coup, la lumière s'est éteinte.", "ту та ку, ла люмьер сэ тэтэнт", "All of a sudden the light went out.", "Гэнэт гэрэл унтарчихсан."],
    ],
    [
      ["“Quand je suis arrivé, il ___.” (pleuvoir)", "“Quand je suis arrivé, il ___.” (pleuvoir)", ["pleuvait", "a plu", "pleut"], 0],
      ["“Je dormais quand le téléphone ___.”", "“Je dormais quand le téléphone ___.”", ["a sonné", "sonnait", "sonne"], 0],
      ["Which tense describes the scenery of a story?", "Түүхийн дэвсгэрийг аль цаг дүрсэлдэг вэ?", ["the imparfait", "the passé composé", "the near future"], 0],
      ["“Un jour, je ___ un loup dans la steppe.” (voir)", "“Un jour, je ___ un loup dans la steppe.” (voir)", ["ai vu", "voyais", "vois"], 0],
    ],
  ),
  FL(
    "fb1-plus-que-parfait",
    ["The plus-que-parfait: one step further back", "Plus-que-parfait: нэг алхам өмнө"],
    ["Say what had already happened before another past event.", "Өөр нэг өнгөрсөн үйл явдлаас өмнө аль хэдийн болсон зүйлийг хэлэх."],
    14,
    [
      T(
        "Had done",
        "…-сан байсан",
        "Form: avoir or être in the imparfait + past participle. The same helping verb and agreement rules as the passé composé.\n• J'avais fini. Tu avais mangé. Elle était partie. Nous nous étions levés.\nUse it for an action that happened before another past action:\n• Quand je suis arrivé à la gare, le train était déjà parti. (The train left first.)\n• Elle m'a dit qu'elle avait perdu son passeport.\n• Si seulement j'avais su ! (If only I had known!)",
        "Үүсгэх: imparfait-д байгаа avoir эсвэл être + өнгөрсөн цагийн үйлт нэр. Туслах үйл үг ба зохицлын дүрэм нь passé composé-тэй ижил.\n• J'avais fini. Tu avais mangé. Elle était partie. Nous nous étions levés.\нӨөр нэг өнгөрсөн үйлдлээс өмнө болсон үйлдлийг илэрхийлнэ:\n• Quand je suis arrivé à la gare, le train était déjà parti. (Намайг буудалд хүрэхэд галт тэрэг аль хэдийн явчихсан байсан.)\n• Elle m'a dit qu'elle avait perdu son passeport. (Тэр паспортоо гээчихсэн гэж надад хэлсэн.)\n• Si seulement j'avais su ! (Мэдсэн бол!)",
      ),
    ],
    [
      ["déjà", "дэжа", "already", "аль хэдийн"],
      ["pas encore", "па занкор", "not yet", "хараахан…гүй"],
      ["auparavant", "опараван", "beforehand", "өмнө нь"],
      ["oublier", "ублие", "to forget", "мартах"],
      ["perdre", "пэрдр", "to lose", "гээх"],
      ["si seulement", "си сөльман", "if only", "…сан бол"],
    ],
    [
      ["Quand nous sommes arrivés, le film avait déjà commencé.", "кан ну сом заривэ, лө фильм авэ дэжа комансэ", "When we arrived the film had already started.", "Биднийг очиход кино аль хэдийн эхэлчихсэн байсан."],
      ["Il n'avait jamais vu la mer avant ce voyage.", "иль навэ жамэ вү ла мэр аван сө вуаяж", "He had never seen the sea before this trip.", "Тэр энэ аяллаас өмнө хэзээ ч далай харж байгаагүй."],
      ["Elle était partie sans dire au revoir.", "эль этэ парти сан дир о рөвуар", "She had left without saying goodbye.", "Тэр баяртай гэлгүй явчихсан байсан."],
    ],
    [
      ["Form of the plus-que-parfait:", "Plus-que-parfait-ийн бүтэц:", ["avoir/être in the imparfait + participle", "avoir/être in the present + participle", "infinitive + -ait"], 0],
      ["“Je ne pouvais pas entrer : j'___ mes clés.”", "“Je ne pouvais pas entrer : j'___ mes clés.”", ["avais oublié", "ai oublié", "oubliais"], 0],
      ["“Ils ___ partis avant midi.”", "“Ils ___ partis avant midi.”", ["étaient", "avaient", "sont été"], 0],
    ],
  ),
  FL(
    "fb1-telling-a-story",
    ["Telling a story: order and connectors", "Түүх ярих: дараалал ба холбоос"],
    ["Structure an anecdote with d'abord, ensuite, finalement and time expressions.", "Явдлыг d'abord, ensuite, finalement, цагийн хэллэгээр бүтэцтэй ярих."],
    14,
    [
      T(
        "Building an anecdote",
        "Явдал бүтээх",
        "1. Set the scene (imparfait): C'était en 2019, j'étais en vacances à Lyon…\n2. Events in order (passé composé): d'abord, puis, ensuite, après, alors.\n3. Something unexpected: soudain, tout à coup, à ce moment-là.\n4. The end: finalement, enfin, au bout du compte (in the end), heureusement / malheureusement.\nTime expressions: il y a deux ans (two years ago), la veille (the day before), le lendemain (the next day), ce jour-là (that day), quelques minutes plus tard.\nReactions of the listener: Ah bon ? Et alors ? Sans blague ! (No kidding!) C'est pas vrai !",
        "1. Дэвсгэрийг тавих (imparfait): C'était en 2019, j'étais en vacances à Lyon… (2019 он байсан, би Лионд амарч байсан…)\n2. Дараалсан үйл явдал (passé composé): d'abord (эхлээд), puis, ensuite (дараа нь), après, alors (тэгээд).\n3. Санаандгүй зүйл: soudain, tout à coup, à ce moment-là.\n4. Төгсгөл: finalement, enfin (эцэст нь), au bout du compte (эцсийн эцэст), heureusement (азаар) / malheureusement (харамсалтай нь).\нЦагийн хэллэг: il y a deux ans (хоёр жилийн өмнө), la veille (өмнөх өдөр), le lendemain (маргааш нь), ce jour-là (тэр өдөр), quelques minutes plus tard (хэдэн минутын дараа).\нСонсогчийн хариу үйлдэл: Ah bon ? (Тийм үү?) Et alors ? (Тэгээд?) Sans blague ! (Худлаа!) C'est pas vrai ! (Ёстой юу!)",
      ),
    ],
    [
      ["d'abord", "дабор", "first", "эхлээд"],
      ["ensuite", "ансюит", "then, next", "дараа нь"],
      ["le lendemain", "лө ландмэн", "the next day", "маргааш нь"],
      ["la veille", "ла вэй", "the day before", "өмнөх өдөр"],
      ["heureusement", "өрөзман", "fortunately", "азаар"],
      ["finalement", "финальман", "in the end", "эцэст нь"],
    ],
    [
      ["Il y a deux ans, je voyageais seul dans le Gobi.", "иль и а дө зан, жө вуаяжэ сөль дан лө гоби", "Two years ago I was travelling alone in the Gobi.", "Хоёр жилийн өмнө би Говьд ганцаараа аялж байсан."],
      ["D'abord, ma voiture est tombée en panne, ensuite il a commencé à pleuvoir.", "дабор, ма вуатүр э томбэ ан пан, ансюит иль а комансэ а плөвуар", "First my car broke down, then it started to rain.", "Эхлээд машин маань эвдэрч, дараа нь бороо орж эхэлсэн."],
      ["Heureusement, un berger m'a invité dans sa yourte.", "өрөзман, эн бэржэ ма энвитэ дан са юрт", "Fortunately a herder invited me into his ger.", "Азаар нэг малчин намайг гэртээ урьсан."],
    ],
    [
      ["“le lendemain” means…", "“le lendemain” гэдэг нь…", [["the next day", "маргааш нь"], ["the day before", "өмнөх өдөр"], ["the weekend", "амралтын өдөр"]], 0],
      ["Which word introduces something unexpected?", "Аль үг санаандгүй зүйлийг оруулж ирдэг вэ?", ["soudain", "d'abord", "d'habitude"], 0],
      ["“Sans blague !” expresses…", "“Sans blague !” нь… илэрхийлнэ", [["surprise", "гайхшрал"], ["anger", "уур"], ["boredom", "уйтгар"]], 0],
    ],
  ),
  FL(
    "fb1-reading-a-childhood-memory",
    ["Reading: a childhood memory", "Уншлага: бага насны дурсамж"],
    ["A short text mixing the imparfait, the passé composé and the plus-que-parfait.", "Imparfait, passé composé, plus-que-parfait холилдсон богино эх."],
    16,
    [
      T(
        "Le cheval de mon grand-père",
        "Өвөөгийн морь",
        "Quand j'avais huit ans, je passais tous mes étés chez mon grand-père, dans la province d'Arkhangai. Il avait un cheval blanc qui s'appelait Tsagaan. Chaque matin, je me levais très tôt pour le regarder boire à la rivière. Je n'avais pas le droit de le monter : mon grand-père disait qu'il était trop rapide pour un enfant.\nUn matin d'août, tout le monde dormait encore. J'ai pris la selle, je suis sorti sans bruit et je suis monté sur Tsagaan. Pendant quelques minutes, j'étais le roi de la steppe ! Puis le cheval a vu un chien, il a eu peur et je suis tombé dans l'herbe.\nQuand je suis rentré, mon grand-père m'attendait devant la yourte. Il avait tout vu. Il n'a pas crié : il a seulement souri et il a dit : « Demain, je vais t'apprendre à monter. »",
        "Намайг найман настай байхад би зун бүрийг Архангай аймагт өвөөгийндөө өнгөрөөдөг байлаа. Тэр Цагаан гэдэг цагаан морьтой байсан. Өглөө бүр би түүнийг голоос ус ууж байхыг харахаар маш эрт босдог байв. Надад түүнийг унахыг зөвшөөрдөггүй байсан: өвөө маань хүүхдэд хэт хурдан гэдэг байлаа.\нНаймдугаар сарын нэгэн өглөө бүгд унтаж байлаа. Би эмээл аваад чимээгүй гарч, Цагаан дээр мордсон. Хэдэн минутын турш би талын хаан байлаа! Тэгтэл морь нохой хараад айж, би өвсөн дээр унасан.\нНамайг буцаж ирэхэд өвөө гэрийн өмнө намайг хүлээж байв. Тэр бүгдийг харсан байлаа. Тэр хашгирсангүй: зүгээр л инээмсэглээд «Маргааш би чамд морь унахыг заана» гэв.",
      ),
    ],
    [
      ["la selle", "ла сэль", "saddle", "эмээл"],
      ["monter (à cheval)", "монтэ (а шөваль)", "to ride (a horse)", "(морь) унах"],
      ["sans bruit", "сан брюи", "without a sound", "чимээгүй"],
      ["avoir le droit de", "авуар лө друа дө", "to be allowed to", "…хийх эрхтэй байх"],
      ["tomber", "томбэ", "to fall", "унах"],
      ["sourire", "сурир", "to smile", "инээмсэглэх"],
    ],
    [
      ["Je n'avais pas le droit de le monter.", "жө навэ па лө друа дө лө монтэ", "I wasn't allowed to ride him.", "Надад түүнийг унахыг зөвшөөрдөггүй байсан."],
      ["Il avait tout vu.", "иль авэ ту вү", "He had seen everything.", "Тэр бүгдийг харсан байлаа."],
      ["Demain, je vais t'apprendre à monter.", "дөмэн, жө вэ тапрандр а монтэ", "Tomorrow I'm going to teach you to ride.", "Маргааш би чамд морь унахыг заана."],
    ],
    [
      ["Why was the boy not allowed to ride Tsagaan?", "Хүүг яагаад Цагааныг унуулдаггүй байсан бэ?", [["the horse was too fast for a child", "морь хүүхдэд хэт хурдан байсан"], ["the horse was ill", "морь өвчтэй байсан"], ["he had no saddle", "эмээлгүй байсан"]], 0],
      ["Why did the horse get frightened?", "Морь яагаад айсан бэ?", [["it saw a dog", "нохой харсан"], ["it heard thunder", "аянга сонссон"], ["the boy shouted", "хүү хашгирсан"]], 0],
      ["“Il avait tout vu” is in the…", "“Il avait tout vu” нь… цагт байна", ["plus-que-parfait", "imparfait", "passé composé"], 0],
      ["How did the grandfather react?", "Өвөө хэрхэн хариу үйлдэл үзүүлсэн бэ?", [["he smiled and offered to teach him", "инээмсэглээд заахаа хэлсэн"], ["he shouted", "хашгирсан"], ["he sold the horse", "морио зарсан"]], 0],
    ],
  ),
];

const m2 = [
  FL(
    "fb1-expressing-opinions",
    ["Expressing and justifying opinions", "Санал бодлоо илэрхийлж, үндэслэх"],
    ["Beyond je pense que: degrees of certainty and reasons.", "je pense que-ээс цааш: итгэлийн зэрэг ба үндэслэл."],
    16,
    [
      T(
        "Opinion phrases",
        "Санал илэрхийлэх хэллэг",
        "• Je pense / crois / trouve que… — I think…\n• Il me semble que… — It seems to me…\n• Selon moi / D'après moi / Pour moi, … — In my view…\n• Je suis convaincu(e) / persuadé(e) que… — I'm convinced…\n• Je doute que… / Je ne pense pas que… + subjunctive (you will study it at B2): Je ne pense pas que ce soit vrai.\nJustify: parce que, car (written), puisque (since — the reason is known), étant donné que (given that), grâce à (thanks to, positive), à cause de (because of, negative).\n• Grâce à Internet, on peut apprendre partout. À cause de la pollution, l'air d'Oulan-Bator est mauvais en hiver.",
        "• Je pense / crois / trouve que… — Би … гэж бодож байна.\n• Il me semble que… — Надад … санагдаж байна.\n• Selon moi / D'après moi / Pour moi, … — Миний үзэж байгаагаар…\n• Je suis convaincu(e) / persuadé(e) que… — Би … гэдэгт итгэлтэй байна.\n• Je doute que… / Je ne pense pas que… + subjonctif (B2-т судална): Je ne pense pas que ce soit vrai. (Үнэн гэж бодохгүй байна.)\нҮндэслэх: parce que, car (бичгийн), puisque (учир нь — шалтгаан нь мэдэгдэж байгаа), étant donné que (… гэдгийг харгалзвал), grâce à (…-ын ачаар, эерэг), à cause de (…-аас болж, сөрөг).\n• Grâce à Internet, on peut apprendre partout. (Интернэтийн ачаар хаана ч сурч болно.) À cause de la pollution, l'air d'Oulan-Bator est mauvais en hiver. (Бохирдлоос болж Улаанбаатарын агаар өвөл муу байдаг.)",
      ),
    ],
    [
      ["selon moi", "сөлон муа", "in my view", "миний бодлоор"],
      ["il me semble que", "иль мө сэмбль кө", "it seems to me that", "надад … санагдаж байна"],
      ["convaincu(e)", "конвэнкү", "convinced", "итгэлтэй"],
      ["grâce à", "грас а", "thanks to", "…-ын ачаар"],
      ["à cause de", "а коз дө", "because of", "…-аас болж"],
      ["puisque", "пюискө", "since (known reason)", "учир нь, …болохоор"],
    ],
    [
      ["Selon moi, les transports publics devraient être gratuits.", "сөлон муа, лэ транспор пюблик дөврэ этр гратюи", "In my view public transport should be free.", "Миний бодлоор нийтийн тээвэр үнэгүй байх ёстой."],
      ["Grâce à mon professeur, j'ai réussi l'examen.", "грас а мон профэсөр, жэ рэюси лэгзамэн", "Thanks to my teacher I passed the exam.", "Багшийнхаа ачаар би шалгалтад тэнцсэн."],
      ["Puisque tu es libre, viens avec nous !", "пюискө тү э либр, вьен авэк ну", "Since you're free, come with us!", "Чи завтай юм чинь бидэнтэй яв!"],
    ],
    [
      ["Which connector introduces a negative cause?", "Аль холбоос сөрөг шалтгааныг оруулдаг вэ?", ["à cause de", "grâce à", "pour"], 0],
      ["“Il me semble que…” means…", "“Il me semble que…” гэдэг нь…", [["it seems to me that…", "надад … санагдаж байна"], ["he resembles me", "тэр надтай адилхан"], ["I'm sure that…", "би итгэлтэй байна"]], 0],
      ["“___ tu as faim, mange quelque chose !” (since — known reason)", "“___ tu as faim, mange quelque chose !” (… болохоор)", ["Puisque", "À cause de", "Grâce à"], 0],
    ],
  ),
  FL(
    "fb1-agreeing-and-disagreeing",
    ["Agreeing, disagreeing and nuancing", "Санал нийлэх, эс нийлэх, зөөлрүүлэх"],
    ["Polite ways to agree partly, disagree and concede a point.", "Хэсэгчлэн санал нийлэх, эсэргүүцэх, буулт хийх эелдэг арга."],
    14,
    [
      T(
        "Degrees of agreement",
        "Санал нийлэлтийн зэрэг",
        "• Full: Je suis tout à fait d'accord. Absolument. Exactement. C'est clair.\n• Partial: Je suis d'accord avec toi sur ce point, mais… Oui, c'est vrai, mais… Dans un sens, tu as raison.\n• Disagree politely: Je ne suis pas tout à fait d'accord. Je ne vois pas les choses comme ça. Je comprends ton point de vue, mais…\n• Strong: Pas du tout ! Absolument pas ! C'est faux.\n• Concede: Je reconnais que… (I admit that) Il est vrai que… mais… Tu n'as pas tort. (You're not wrong.)\nIn France, lively disagreement in conversation is normal and not rude — debating is a sign of interest.",
        "• Бүрэн: Je suis tout à fait d'accord. Absolument. Exactement. C'est clair. (Бүрэн санал нийлж байна. Яг тийм.)\n• Хэсэгчлэн: Je suis d'accord avec toi sur ce point, mais… (Энэ талаар санал нийлж байна, гэхдээ…) Oui, c'est vrai, mais… Dans un sens, tu as raison. (Нэг талаараа чиний зөв.)\n• Эелдэгээр эсэргүүцэх: Je ne suis pas tout à fait d'accord. Je ne vois pas les choses comme ça. (Би тэгж харахгүй байна.) Je comprends ton point de vue, mais…\n• Хатуу: Pas du tout ! Absolument pas ! C'est faux. (Огт үгүй! Буруу.)\n• Буулт хийх: Je reconnais que… (… гэдгийг хүлээн зөвшөөрч байна) Il est vrai que… mais… Tu n'as pas tort. (Чи буруу биш.)\нФранцад ярианы үеэр идэвхтэй маргах нь хэвийн, бүдүүлэг биш — маргах нь сонирхлын илрэл.",
      ),
    ],
    [
      ["tout à fait", "ту та фэ", "completely, absolutely", "бүрэн, туйлын"],
      ["le point de vue", "лө пуэн дө вү", "point of view", "үзэл бодол"],
      ["reconnaître", "рөконэтр", "to admit, recognise", "хүлээн зөвшөөрөх"],
      ["dans un sens", "дан зэн санс", "in a way", "нэг талаараа"],
      ["pas du tout", "па дү ту", "not at all", "огт үгүй"],
      ["avoir tort", "авуар тор", "to be wrong", "буруу байх"],
    ],
    [
      ["Je comprends ton point de vue, mais je ne suis pas d'accord.", "жө компран тон пуэн дө вү, мэ жө нө сүи па дакор", "I understand your point of view, but I don't agree.", "Чиний үзэл бодлыг ойлгож байна, гэхдээ санал нийлэхгүй байна."],
      ["Je reconnais que c'est cher, mais la qualité est excellente.", "жө рөконэ кө сэ шэр, мэ ла калитэ э тэксэлант", "I admit it's expensive, but the quality is excellent.", "Үнэтэй гэдгийг хүлээн зөвшөөрч байна, гэхдээ чанар нь маш сайн."],
      ["Dans un sens, tu n'as pas tort.", "дан зэн санс, тү на па тор", "In a way, you're not wrong.", "Нэг талаараа чи буруу биш."],
    ],
    [
      ["Which phrase shows partial agreement?", "Аль хэллэг хэсэгчилсэн санал нийлэлтийг харуулна вэ?", ["Oui, c'est vrai, mais…", "Absolument pas !", "Exactement."], 0],
      ["“Tu n'as pas tort” means…", "“Tu n'as pas tort” гэдэг нь…", [["you're not wrong", "чи буруу биш"], ["you're wrong", "чи буруу"], ["you have no time", "чамд цаг алга"]], 0],
      ["In France, debating in conversation is generally seen as…", "Францад ярианы үеэр маргахыг ерөнхийдөө… гэж үздэг", [["normal and a sign of interest", "хэвийн, сонирхлын илрэл"], ["very rude", "маш бүдүүлэг"], ["forbidden at dinner", "оройн хоолны үеэр хориотой"]], 0],
    ],
  ),
  FL(
    "fb1-logical-connectors",
    ["Logical connectors: but, however, so, therefore", "Логик холбоос: гэхдээ, гэсэн хэдий ч, тиймээс"],
    ["Link ideas with mais, pourtant, cependant, donc, alors, c'est pourquoi.", "Санаануудыг mais, pourtant, cependant, donc, alors, c'est pourquoi-гаар холбох."],
    14,
    [
      T(
        "Linking ideas",
        "Санаа холбох",
        "• Addition: et, aussi, en plus, de plus (moreover), d'ailleurs (besides).\n• Opposition: mais, pourtant (yet), cependant / toutefois (however, formal), par contre (on the other hand, spoken), alors que (whereas).\n• Consequence: donc, alors, c'est pourquoi (that's why), par conséquent (consequently, formal), si bien que (so that).\n• Example: par exemple, notamment (in particular), comme.\n• Conclusion: bref (in short, spoken), en somme, pour conclure.\nPlace: donc often comes after the verb: Il pleut, je reste donc à la maison.",
        "• Нэмэх: et, aussi, en plus, de plus (түүнээс гадна), d'ailleurs (дээр нь).\n• Эсрэгцүүлэх: mais, pourtant (гэсэн ч), cependant / toutefois (гэсэн хэдий ч, албан), par contre (харин, ярианы), alors que (харин…, гэтэл).\n• Үр дагавар: donc, alors (тиймээс), c'est pourquoi (тийм учраас), par conséquent (үүний үр дүнд, албан), si bien que (тэгснээр).\n• Жишээ: par exemple, notamment (ялангуяа), comme.\n• Дүгнэлт: bref (товчхондоо, ярианы), en somme, pour conclure.\нБайрлал: donc ихэвчлэн үйл үгийн дараа орно: Il pleut, je reste donc à la maison. (Бороо орж байгаа тул гэртээ үлдэнэ.)",
      ),
    ],
    [
      ["pourtant", "пуртан", "yet, and yet", "гэсэн ч"],
      ["cependant", "сөпандан", "however", "гэсэн хэдий ч"],
      ["par contre", "пар контр", "on the other hand", "харин"],
      ["c'est pourquoi", "сэ пуркуа", "that's why", "тийм учраас"],
      ["de plus", "дө плюс", "moreover", "түүнээс гадна"],
      ["notamment", "нотаман", "in particular", "ялангуяа"],
    ],
    [
      ["Il a beaucoup travaillé ; pourtant, il a raté l'examen.", "иль а боку травайе ; пуртан, иль а ратэ лэгзамэн", "He worked hard; yet he failed the exam.", "Тэр их хичээсэн; гэсэн ч шалгалтад унасан."],
      ["Le loyer est cher. Par contre, l'appartement est très grand.", "лө луайе э шэр. пар контр, лапартөман э трэ гран", "The rent is high. On the other hand, the flat is very big.", "Түрээс үнэтэй. Харин байр нь маш том."],
      ["J'adore les langues, c'est pourquoi j'apprends le français.", "жадор лэ ланг, сэ пуркуа жапран лө франсэ", "I love languages, that's why I'm learning French.", "Би хэлэнд дуртай, тийм учраас франц хэл сурч байна."],
    ],
    [
      ["Which connector expresses consequence?", "Аль холбоос үр дагаврыг илэрхийлдэг вэ?", ["par conséquent", "pourtant", "par exemple"], 0],
      ["“Il fait froid, ___ il ne porte pas de manteau.”", "“Il fait froid, ___ il ne porte pas de manteau.”", ["pourtant", "donc", "de plus"], 0],
      ["“notamment” means…", "“notamment” гэдэг нь…", [["in particular", "ялангуяа"], ["notably absent", "мэдэгдэхүйц байхгүй"], ["at night", "шөнө"]], 0],
    ],
  ),
  FL(
    "fb1-structuring-an-argument",
    ["Structuring a short argument", "Богино үндэслэл бүтэцлэх"],
    ["Present two sides and conclude: a B1 written and spoken skill.", "Хоёр талыг танилцуулж дүгнэх: B1 бичгийн болон ярианы чадвар."],
    16,
    [
      T(
        "A simple plan",
        "Энгийн төлөвлөгөө",
        "1. Introduce the topic: Aujourd'hui, de plus en plus de gens… On se demande souvent si…\n2. Arguments for: D'un côté (on one hand), … En effet (indeed), … Premièrement / Deuxièmement…\n3. Arguments against: D'un autre côté, … Cependant, … Il ne faut pas oublier que…\n4. Your opinion and conclusion: À mon avis, … Pour conclure / En conclusion, …\nKeep sentences short and clear. One idea per paragraph, each with an example.",
        "1. Сэдвийг танилцуулах: Aujourd'hui, de plus en plus de gens… (Өнөөдөр улам олон хүн…) On se demande souvent si… (… эсэхийг байнга асуудаг.)\n2. Дэмжих үндэслэл: D'un côté (нэг талаас), … En effet (үнэхээр), … Premièrement / Deuxièmement (нэгдүгээрт / хоёрдугаарт)…\n3. Эсрэг үндэслэл: D'un autre côté (нөгөө талаас), … Cependant, … Il ne faut pas oublier que… (… гэдгийг мартаж болохгүй.)\n4. Өөрийн санал ба дүгнэлт: À mon avis, … Pour conclure / En conclusion, …\нӨгүүлбэрээ богино, тодорхой байлга. Нэг догол мөрөнд нэг санаа, тус бүр жишээтэй.",
      ),
    ],
    [
      ["d'un côté… d'un autre côté", "дэн котэ… дэн нотр котэ", "on one hand… on the other", "нэг талаас… нөгөө талаас"],
      ["en effet", "ан нэфэ", "indeed", "үнэхээр, учир нь"],
      ["premièrement", "прөмьермөман", "firstly", "нэгдүгээрт"],
      ["l'avantage (m)", "лавантаж", "advantage", "давуу тал"],
      ["l'inconvénient (m)", "лэнконвэньян", "disadvantage", "сул тал"],
      ["en conclusion", "ан конклюзьон", "in conclusion", "дүгнэж хэлэхэд"],
    ],
    [
      ["D'un côté, le télétravail fait gagner du temps.", "дэн котэ, лө тэлэтравай фэ ганье дү тан", "On the one hand, working from home saves time.", "Нэг талаас, гэрээсээ ажиллах нь цаг хэмнэдэг."],
      ["D'un autre côté, on se sent parfois isolé.", "дэн нотр котэ, он сө сан парфуа изолэ", "On the other hand, you sometimes feel isolated.", "Нөгөө талаас, заримдаа ганцаардмал мэдрэгддэг."],
      ["En conclusion, il faut trouver un équilibre.", "ан конклюзьон, иль фо трувэ эн нэкилибр", "In conclusion, a balance must be found.", "Дүгнэж хэлэхэд, тэнцвэр олох хэрэгтэй."],
    ],
    [
      ["“l'inconvénient” means…", "“l'inconvénient” гэдэг нь…", [["disadvantage", "сул тал"], ["inconvenience store", "дэлгүүр"], ["agreement", "тохиролцоо"]], 0],
      ["Which phrase introduces the opposing side?", "Аль хэллэг эсрэг талыг танилцуулдаг вэ?", ["D'un autre côté", "Premièrement", "En effet"], 0],
      ["“En effet” is used to…", "“En effet”-ийг… хэрэглэнэ", [["confirm or explain the previous idea", "өмнөх санааг баталж, тайлбарлах"], ["introduce a contrast", "эсрэгцүүлэл оруулах"], ["end the text", "эхийг дуусгах"]], 0],
    ],
  ),
  FL(
    "fb1-conversation-social-media",
    ["Conversation: are social networks good for us?", "Яриа: олон нийтийн сүлжээ бидэнд ашигтай юу?"],
    ["Listen to Nomin and Julien discussing screens and social media.", "Номин, Жюльен хоёрын дэлгэц, олон нийтийн сүлжээний тухай яриаг сонс."],
    16,
    [
      T(
        "Un débat entre amis",
        "Найзуудын маргаан",
        "Julien : Tu as vu ? Je passe quatre heures par jour sur mon téléphone. C'est fou !\nNomin : Moi aussi, mais je ne trouve pas ça si grave. Grâce aux réseaux sociaux, je parle tous les jours avec ma famille en Mongolie.\nJulien : D'accord, c'est un avantage. Mais on compare toujours sa vie à celle des autres, et ça rend les gens tristes.\nNomin : Je reconnais que c'est vrai pour certains. Par contre, on y apprend aussi beaucoup de choses : moi, je suis des comptes pour apprendre le français !\nJulien : Bon, tu n'as pas tort. Le problème, c'est peut-être le temps, pas les réseaux eux-mêmes.\nNomin : Exactement. Alors, on essaie une semaine avec une heure par jour maximum ?\nJulien : Pari tenu !",
        "Жюльен: Харсан уу? Би өдөрт дөрвөн цагийг утсан дээрээ өнгөрөөдөг юм байна. Галзуу юм!\нНомин: Би ч гэсэн, гэхдээ тийм ноцтой гэж бодохгүй байна. Олон нийтийн сүлжээний ачаар Монгол дахь гэр бүлтэйгээ өдөр бүр ярьдаг.\нЖюльен: За, энэ давуу тал. Гэхдээ хүмүүс амьдралаа үргэлж бусдынхтай харьцуулж, гуниглах болдог.\нНомин: Зарим хүний хувьд үнэн гэдгийг хүлээн зөвшөөрч байна. Харин тэндээс бас их юм сурдаг: би франц хэл сурахын тулд хэд хэдэн хуудас дагадаг!\нЖюльен: За, чи буруу биш. Асуудал нь сүлжээ өөрөө биш, магадгүй цаг хугацаа юм.\нНомин: Яг тийм. Тэгвэл нэг долоо хоног өдөрт хамгийн ихдээ нэг цагаар туршиж үзэх үү?\нЖюльен: Бооцоо тавилаа!",
      ),
    ],
    [
      ["les réseaux sociaux", "лэ рэзо сосьо", "social networks", "олон нийтийн сүлжээ"],
      ["c'est fou", "сэ фу", "it's crazy", "галзуу юм"],
      ["comparer", "компарэ", "to compare", "харьцуулах"],
      ["suivre un compte", "сюивр эн конт", "to follow an account", "хуудас дагах"],
      ["rendre triste", "рандр трист", "to make sad", "гунигтай болгох"],
      ["Pari tenu !", "пари төнү", "You're on! (bet accepted)", "Бооцоо тавилаа!"],
    ],
    [
      ["Grâce aux réseaux sociaux, je parle avec ma famille.", "грас о рэзо сосьо, жө парль авэк ма фамий", "Thanks to social networks I talk with my family.", "Олон нийтийн сүлжээний ачаар гэр бүлтэйгээ ярьдаг."],
      ["On compare toujours sa vie à celle des autres.", "он компар тужур са ви а сэль дэ зотр", "People always compare their life to others'.", "Хүмүүс амьдралаа үргэлж бусдынхтай харьцуулдаг."],
      ["Le problème, c'est peut-être le temps.", "лө проблэм, сэ пөтэтр лө тан", "The problem is perhaps the time.", "Асуудал нь магадгүй цаг хугацаа юм."],
    ],
    [
      ["What advantage does Nomin mention first?", "Номин ямар давуу талыг эхэлж дурдсан бэ?", [["talking with her family in Mongolia", "Монгол дахь гэр бүлтэйгээ ярих"], ["finding a job", "ажил олох"], ["watching films", "кино үзэх"]], 0],
      ["What negative point does Julien raise?", "Жюльен ямар сөрөг талыг дурдсан бэ?", [["people compare their lives and feel sad", "хүмүүс амьдралаа харьцуулж гунигладаг"], ["phones are expensive", "утас үнэтэй"], ["it's bad for your eyes", "нүдэнд муу"]], 0],
      ["What do they agree to try?", "Тэд юуг туршихаар тохирсон бэ?", [["one hour a day maximum for a week", "долоо хоног өдөрт дээд тал нь нэг цаг"], ["no phone at all for a month", "нэг сар огт утасгүй"], ["deleting their accounts", "хуудсаа устгах"]], 0],
      ["“celle des autres” replaces…", "“celle des autres” нь… -ийг орлож байна", [["la vie (life)", "la vie (амьдрал)"], ["le téléphone", "le téléphone (утас)"], ["la famille", "la famille (гэр бүл)"]], 0],
    ],
  ),
];

export const frenchB1Part1: Module[] = [
  mod(1, "telling-stories-in-the-past", ["Telling stories in the past", "Өнгөрсөн цагт түүх ярих"], ["Imparfait, passé composé and plus-que-parfait.", "Imparfait, passé composé, plus-que-parfait."], m1),
  mod(2, "opinions-and-arguments", ["Opinions and arguments", "Санал бодол ба үндэслэл"], ["Give, justify and debate opinions.", "Санал бодлоо илэрхийлж, үндэслэж, маргах."], m2),
];
