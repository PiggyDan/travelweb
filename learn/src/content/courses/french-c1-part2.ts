import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Advanced C1, modules 3–4 (complex grammar; academic French). For Mongolian speakers. To be checked by a French teacher. */

const m3 = [
  FL(
    "fc1-past-subjunctive-and-relatives",
    ["Past subjunctive and the subjunctive in relative clauses", "Өнгөрсөн subjonctif ба харьцангуй өгүүлбэр дэх subjonctif"],
    ["Que j'aie fini; le seul qui sache; je cherche quelqu'un qui puisse…", "Que j'aie fini; le seul qui sache; je cherche quelqu'un qui puisse…"],
    16,
    [
      T(
        "Past subjunctive",
        "Өнгөрсөн subjonctif",
        "Form: avoir / être in the subjunctive + past participle: que j'aie fini, qu'elle soit partie.\nUse it when the action of the subordinate clause is completed before the main one: Je suis content que tu aies réussi. Bien qu'il soit arrivé tôt, il n'a pas trouvé de place. Je doute qu'ils aient compris.",
        "Үүсгэх: subjonctif-т байгаа avoir / être + өнгөрсөн үйлт нэр: que j'aie fini, qu'elle soit partie.\нГишүүн өгүүлбэрийн үйлдэл гол үйлдлээс өмнө дууссан бол хэрэглэнэ: Je suis content que tu aies réussi. (Чамайг амжилтад хүрсэнд баяртай байна.) Bien qu'il soit arrivé tôt, il n'a pas trouvé de place. Je doute qu'ils aient compris. (Тэднийг ойлгосон гэдэгт эргэлзэж байна.)",
      ),
      T(
        "Subjunctive in relative clauses",
        "Харьцангуй өгүүлбэр дэх subjonctif",
        "The subjunctive appears in a relative clause when:\n• the existence of the thing is uncertain or desired: Je cherche un appartement qui soit calme. (I don't know if one exists.) Compare: J'ai trouvé un appartement qui est calme.\n• after a superlative or le seul, le premier, le dernier, l'unique: C'est le meilleur film que j'aie jamais vu. Tu es la seule personne qui me comprenne.\n• after a negative or a question: Il n'y a personne qui sache la réponse. Connaissez-vous quelqu'un qui puisse m'aider ?",
        "Харьцангуй өгүүлбэрт subjonctif гарна:\n• зүйл оршин байгаа нь тодорхой бус эсвэл хүсэгдэж буй бол: Je cherche un appartement qui soit calme. (Нам гүм байр хайж байна — байгаа эсэхийг мэдэхгүй.) Харьцуул: J'ai trouvé un appartement qui est calme.\n• хамгийн дээд зэрэг эсвэл le seul, le premier, le dernier, l'unique-ийн дараа: C'est le meilleur film que j'aie jamais vu. (Миний үзсэн хамгийн сайн кино.) Tu es la seule personne qui me comprenne.\n• үгүйсгэл эсвэл асуултын дараа: Il n'y a personne qui sache la réponse. Connaissez-vous quelqu'un qui puisse m'aider ?",
      ),
    ],
    [
      ["que j'aie fini", "кө жэ фини", "that I have finished", "намайг дуусгасныг"],
      ["qu'elle soit partie", "кэль суа парти", "that she has left", "түүнийг явсныг"],
      ["le seul qui", "лө сөль ки", "the only one who", "цорын ганц …"],
      ["jamais", "жамэ", "ever / never", "хэзээ ч"],
      ["exister", "эгзистэ", "to exist", "оршин байх"],
      ["calme", "кальм", "quiet, calm", "нам гүм"],
    ],
    [
      ["C'est le plus beau paysage que j'aie jamais vu.", "сэ лө плю бо пэизаж кө жэ жамэ вү", "It's the most beautiful landscape I have ever seen.", "Миний үзсэн хамгийн үзэсгэлэнтэй байгаль."],
      ["Je cherche un collègue qui sache parler mongol.", "жө шэрш эн колэг ки саш парлэ монголь", "I'm looking for a colleague who can speak Mongolian.", "Монголоор ярьж чадах хамт ажиллагч хайж байна."],
      ["Je regrette que vous n'ayez pas pu venir.", "жө рөгрэт кө ву нэйе па пү вөнир", "I'm sorry you weren't able to come.", "Таныг ирж чадаагүйд харамсаж байна."],
    ],
    [
      ["“C'est le meilleur livre que j'___ lu.”", "“C'est le meilleur livre que j'___ lu.”", ["aie jamais", "ai jamais eu", "avais"], 0],
      ["“Je cherche un hôtel qui ___ un parking.” (unknown if it exists)", "“Je cherche un hôtel qui ___ un parking.” (байгаа эсэх нь тодорхойгүй)", ["ait", "a", "aura"], 0],
      ["“Je suis heureux que tu ___ venu hier.”", "“Je suis heureux que tu ___ venu hier.”", ["sois", "es", "serais"], 0],
    ],
  ),
  FL(
    "fc1-negation-and-ne-expletif",
    ["Advanced negation and the ne explétif", "Ахисан үгүйсгэл ба ne explétif"],
    ["Ne… guère, ne… que, ni… ni, sans… aucun, and the ne that isn't negative.", "Ne… guère, ne… que, ni… ni, sans… aucun ба үгүйсгэх утгагүй ne."],
    14,
    [
      T(
        "Negations",
        "Үгүйсгэл",
        "• ne… guère = hardly (formal): Il n'a guère dormi.\n• ne… que = only (restriction, not negation): Je n'ai que dix euros. = J'ai seulement dix euros.\n• ne… ni… ni = neither… nor: Il ne boit ni thé ni café.\n• ne… nullement / aucunement = not at all (formal).\n• ne… plus jamais rien = never anything again: Je ne dirai plus jamais rien.\n• Without pas in formal style with pouvoir, savoir, oser, cesser: Je ne saurais vous dire. Il ne cesse de pleuvoir.\nNe explétif — a ne with no negative meaning, in formal French after: avant que, à moins que, de peur que, craindre que, empêcher que, and comparisons: Partez avant qu'il ne pleuve. Il est plus intelligent qu'on ne le pense. It is optional and often dropped in speech.",
        "• ne… guère = арай л, бараг… -гүй (албан): Il n'a guère dormi. (Тэр бараг унтаагүй.)\n• ne… que = зөвхөн (хязгаарлалт, үгүйсгэл биш): Je n'ai que dix euros. = J'ai seulement dix euros.\n• ne… ni… ni = … ч биш … ч биш: Il ne boit ni thé ni café. (Тэр цай ч, кофе ч уудаггүй.)\n• ne… nullement / aucunement = огт … -гүй (албан).\n• ne… plus jamais rien = дахиж хэзээ ч юу ч … -гүй: Je ne dirai plus jamais rien.\n• Албан хэв маягт pouvoir, savoir, oser, cesser-тэй pas-гүй: Je ne saurais vous dire. (Би танд хэлж чадахгүй.) Il ne cesse de pleuvoir. (Бороо тасралтгүй орж байна.)\nNe explétif — үгүйсгэх утгагүй ne, албан франц хэлэнд: avant que, à moins que, de peur que, craindre que, empêcher que болон харьцуулалтын дараа: Partez avant qu'il ne pleuve. (Бороо орохоос өмнө яваарай.) Il est plus intelligent qu'on ne le pense. (Тэр бидний боддогоос илүү ухаантай.) Заавал биш, ярианд ихэвчлэн хасагддаг.",
      ),
    ],
    [
      ["ne… guère", "нө… гэр", "hardly", "бараг… -гүй"],
      ["ne… que", "нө… кө", "only", "зөвхөн"],
      ["ne… ni… ni", "нө… ни… ни", "neither… nor", "… ч … ч биш"],
      ["nullement", "нюльман", "not at all", "огт"],
      ["Je ne saurais dire.", "жө нө сорэ дир", "I couldn't say.", "Би хэлж чадахгүй."],
      ["ne cesser de", "нө сэсэ дө", "to keep on (doing)", "тасралтгүй …"],
    ],
    [
      ["Il n'y avait guère de monde au concert.", "иль ни авэ гэр дө монд о консэр", "There was hardly anyone at the concert.", "Тоглолтод бараг хүн байгаагүй."],
      ["Je n'ai que deux jours de congé.", "жө нэ кө дө жур дө конжэ", "I only have two days off.", "Надад ердөө хоёр өдрийн чөлөө байна."],
      ["Le prix est plus élevé qu'on ne le croit.", "лө при э плю зэлөвэ кон нө лө круа", "The price is higher than people think.", "Үнэ хүмүүсийн боддогоос өндөр."],
    ],
    [
      ["“Je n'ai que cinq minutes” means…", "“Je n'ai que cinq minutes” гэдэг нь…", [["I only have five minutes", "надад ердөө таван минут байна"], ["I don't have five minutes", "надад таван минут байхгүй"], ["I have more than five minutes", "надад таван минутаас илүү байна"]], 0],
      ["In “Partez avant qu'il ne pleuve”, the ne is…", "“Partez avant qu'il ne pleuve”-д ne нь…", [["expletive, with no negative meaning", "утгагүй, үгүйсгэх утгагүй"], ["a negation: it won't rain", "үгүйсгэл: бороо орохгүй"], ["a mistake", "алдаа"]], 0],
      ["“Elle ne mange ___ viande ___ poisson.”", "“Elle ne mange ___ viande ___ poisson.”", ["ni… ni", "pas… pas", "que… que"], 0],
    ],
  ),
  FL(
    "fc1-inversion",
    ["Inversion in formal French", "Албан франц хэл дэх урвуу байрлал"],
    ["After peut-être, aussi, ainsi, à peine, sans doute, and in quoted speech.", "peut-être, aussi, ainsi, à peine, sans doute-ийн дараа ба ишлэлд."],
    14,
    [
      T(
        "Subject-verb inversion",
        "Өгүүлэгдэхүүн-үйл үгийн урвуу байрлал",
        "In formal French, some adverbs at the start of a sentence trigger inversion:\n• Peut-être a-t-il raison. (= Il a peut-être raison. / Peut-être qu'il a raison.)\n• Sans doute faudra-t-il attendre.\n• Aussi (= therefore, at the start) : Le budget est limité ; aussi devons-nous faire des choix.\n• Ainsi (= thus) : Ainsi s'achève notre visite.\n• À peine (hardly) : À peine était-il arrivé qu'il est reparti.\n• Encore (= even so) : Encore faut-il le prouver. (That still needs proving.)\nIn quoted speech (incise): « Je viendrai », a-t-il dit. « Pourquoi ? » demanda-t-elle.\nIn relative clauses, for balance: la maison qu'ont construite mes grands-parents.",
        "Албан франц хэлэнд өгүүлбэрийн эхэнд байгаа зарим дайвар үг урвуу байрлал үүсгэнэ:\n• Peut-être a-t-il raison. (= Il a peut-être raison. / Peut-être qu'il a raison. — Магадгүй тэр зөв.)\n• Sans doute faudra-t-il attendre. (Хүлээх хэрэгтэй болох байх.)\n• Aussi (= тиймээс, эхэнд): Le budget est limité ; aussi devons-nous faire des choix. (Төсөв хязгаарлагдмал; тиймээс бид сонголт хийх ёстой.)\n• Ainsi (= ийнхүү): Ainsi s'achève notre visite. (Ийнхүү бидний айлчлал өндөрлөв.)\n• À peine (дөнгөж): À peine était-il arrivé qu'il est reparti. (Тэр дөнгөж ирээд л буцаад явчихсан.)\n• Encore (= гэсэн ч): Encore faut-il le prouver. (Гэсэн ч үүнийг нотлох хэрэгтэй.)\нИшлэлд (incise): « Je viendrai », a-t-il dit. « Pourquoi ? » demanda-t-elle.\нХарьцангуй өгүүлбэрт тэнцвэрийн үүднээс: la maison qu'ont construite mes grands-parents. (өвөө эмээгийн маань барьсан байшин)",
      ),
      N(
        "Careful: aussi at the start of a sentence means therefore, not also.",
        "Анхаар: өгүүлбэрийн эхэнд aussi нь «бас» биш «тиймээс» гэсэн утгатай.",
      ),
    ],
    [
      ["peut-être", "пөтэтр", "perhaps", "магадгүй"],
      ["aussi (+ inversion)", "оси", "therefore", "тиймээс"],
      ["ainsi", "энси", "thus", "ийнхүү"],
      ["à peine", "а пэн", "hardly, barely", "дөнгөж"],
      ["s'achever", "сашөвэ", "to come to an end", "өндөрлөх"],
      ["encore faut-il", "анкор фо-тиль", "it still remains to", "гэсэн ч … хэрэгтэй"],
    ],
    [
      ["Peut-être devrions-nous reporter la réunion.", "пөтэтр дөвриён-ну рөпортэ ла рэюньон", "Perhaps we should postpone the meeting.", "Магадгүй бид хурлыг хойшлуулах хэрэгтэй."],
      ["À peine avions-nous commencé qu'il s'est mis à pleuvoir.", "а пэн авьон-ну комансэ киль сэ ми за плөвуар", "We had barely started when it began to rain.", "Бид дөнгөж эхэлтэл бороо орж эхэлсэн."],
      ["« C'est impossible », répondit-elle.", "сэ тэмпосибль, рэпонди-тэль", "“It's impossible,” she replied.", "«Боломжгүй» гэж тэр хариулав."],
    ],
    [
      ["Formal version of “Il a peut-être tort”:", "“Il a peut-être tort”-ын албан хувилбар:", ["Peut-être a-t-il tort.", "Peut-être il a tort.", "Peut-être a-il tort."], 0],
      ["At the start of a sentence with inversion, “aussi” means…", "Өгүүлбэрийн эхэнд урвуу байрлалтай “aussi” нь…", [["therefore", "тиймээс"], ["also", "бас"], ["although", "хэдий ч"]], 0],
      ["“À peine était-elle partie que…” means…", "“À peine était-elle partie que…” гэдэг нь…", [["she had barely left when…", "тэр дөнгөж явтал…"], ["she left with pain", "тэр өвдөж явсан"], ["she hadn't left yet", "тэр хараахан яваагүй байсан"]], 0],
    ],
  ),
  FL(
    "fc1-past-participle-agreement",
    ["Past participle agreement: the hard cases", "Өнгөрсөн үйлт нэрийн зохицол: хэцүү тохиолдлууд"],
    ["Avoir with a preceding object, pronominal verbs, and the famous exceptions.", "Өмнө байрласан тусагдахуунтай avoir, өөртөө чиглэсэн үйл үг, алдарт үл хамаарах."],
    16,
    [
      T(
        "The rules",
        "Дүрэм",
        "1. With être: agreement with the subject: Elles sont parties.\n2. With avoir: agreement with the direct object only if it comes before the verb: J'ai acheté des pommes (no agreement). Les pommes que j'ai achetées. Je les ai mangées. Quelles photos as-tu prises ?\n   No agreement with en: Des pommes ? J'en ai mangé.\n3. Pronominal verbs: agreement with the direct object when it is before:\n• Elle s'est lavée. (se = direct object → agreement)\n• Elle s'est lavé les mains. (direct object = les mains, after → no agreement)\n• Ils se sont parlé. (parler à → se is indirect → no agreement); also se téléphoner, se sourire, se succéder, se plaire.\n4. fait + infinitive never agrees: Elle s'est fait couper les cheveux. Les maisons qu'il a fait construire.\nThe agreement is often silent but audible with -s, -t participles: prise, faite, écrite, mise.",
        "1. être-тэй: өгүүлэгдэхүүнтэй зохицно: Elles sont parties.\n2. avoir-тэй: шууд тусагдахуун үйл үгийн өмнө байвал л зохицно: J'ai acheté des pommes (зохицохгүй). Les pommes que j'ai achetées. Je les ai mangées. Quelles photos as-tu prises ?\n   en-тэй зохицохгүй: Des pommes ? J'en ai mangé.\n3. Өөртөө чиглэсэн үйл үг: шууд тусагдахуун өмнө байвал зохицно:\n• Elle s'est lavée. (se = шууд тусагдахуун → зохицно)\n• Elle s'est lavé les mains. (шууд тусагдахуун = les mains, ард → зохицохгүй)\n• Ils se sont parlé. (parler à → se нь шууд бус → зохицохгүй); мөн se téléphoner, se sourire, se succéder, se plaire.\n4. fait + үйлийн эх хэзээ ч зохицохгүй: Elle s'est fait couper les cheveux. Les maisons qu'il a fait construire.\нЗохицол ихэвчлэн сонсогддоггүй ч -s, -t-ээр төгссөн үйлт нэрт сонсогдоно: prise, faite, écrite, mise.",
      ),
    ],
    [
      ["l'accord (m)", "лакор", "agreement (grammar)", "зохицол"],
      ["le complément d'objet direct", "лө комплеман добжэ дирэкт", "direct object", "шууд тусагдахуун"],
      ["précéder", "прэсэдэ", "to precede", "өмнө байрлах"],
      ["se succéder", "сө сюксэдэ", "to follow one another", "дараалан солигдох"],
      ["la lettre écrite", "ла лэтр экрит", "the written letter", "бичсэн захидал"],
      ["muet / muette", "мюэ / мюэт", "silent", "дуугүй"],
    ],
    [
      ["La lettre que j'ai écrite est partie ce matin.", "ла лэтр кө жэ экрит э парти сө матэн", "The letter I wrote went this morning.", "Миний бичсэн захидал өнөө өглөө явсан."],
      ["Elles se sont téléphoné hier soir.", "эль сө сон тэлэфонэ ийер суар", "They phoned each other last night.", "Тэд өчигдөр орой бие бие рүүгээ залгасан."],
      ["Quelles décisions avez-vous prises ?", "кэль дэсизьон авэ-ву приз", "What decisions have you taken?", "Та ямар шийдвэрүүд гаргасан бэ?"],
    ],
    [
      ["“Les fleurs que tu m'as ___ sont belles.” (offrir)", "“Les fleurs que tu m'as ___ sont belles.” (offrir)", ["offertes", "offert", "offerts"], 0],
      ["“Elle s'est ___ les cheveux.” (laver)", "“Elle s'est ___ les cheveux.” (laver)", ["lavé", "lavée", "lavées"], 0],
      ["“Ils se sont ___ toute la soirée.” (parler)", "“Ils se sont ___ toute la soirée.” (parler)", ["parlé", "parlés", "parlée"], 0],
      ["“Des gâteaux ? J'en ai ___ trois.” (manger)", "“Des gâteaux ? J'en ai ___ trois.” (manger)", ["mangé", "mangés", "mangées"], 0],
    ],
  ),
  FL(
    "fc1-causative-and-perception",
    ["Faire faire, laisser and verbs of perception", "Faire faire, laisser ба мэдрэхүйн үйл үг"],
    ["Causative constructions and infinitive clauses: je le fais réparer, je les entends chanter.", "Шалтгаант бүтэц ба үйлийн эхийн бүтэц: je le fais réparer, je les entends chanter."],
    14,
    [
      T(
        "Causative faire",
        "Шалтгаант faire",
        "faire + infinitive = to have something done / make someone do:\n• Je fais réparer ma voiture. (I have my car repaired.)\n• Le professeur fait lire les élèves. (makes the pupils read)\n• With two objects, the person becomes indirect: Je fais lire ce livre à mes élèves → Je le leur fais lire.\n• Pronouns go before faire: Je la fais réparer. Fais-le venir !\nlaisser + infinitive = to let: Laisse-moi parler. Il a laissé tomber son téléphone. (to drop)\nVerbs of perception (voir, entendre, regarder, écouter, sentir) + infinitive: J'entends les oiseaux chanter / J'entends chanter les oiseaux. Je l'ai vu partir.\nIdioms: faire savoir (to let know), faire remarquer (to point out), faire semblant de (to pretend), laisser tomber (to give up).",
        "faire + үйлийн эх = ямар нэг зүйлийг хийлгэх / хэн нэгнийг хийлгэх:\n• Je fais réparer ma voiture. (Би машинаа засуулж байна.)\n• Le professeur fait lire les élèves. (Багш сурагчдыг уншуулж байна.)\n• Хоёр тусагдахуунтай үед хүн нь шууд бус болно: Je fais lire ce livre à mes élèves → Je le leur fais lire.\n• Төлөөний үг faire-ийн өмнө: Je la fais réparer. Fais-le venir ! (Түүнийг ир гэж хэл!)\nlaisser + үйлийн эх = зөвшөөрөх, тавих: Laisse-moi parler. (Намайг ярихыг зөвшөөр.) Il a laissé tomber son téléphone. (Утсаа унагасан.)\нМэдрэхүйн үйл үг (voir, entendre, regarder, écouter, sentir) + үйлийн эх: J'entends les oiseaux chanter / J'entends chanter les oiseaux. (Шувууд жиргэхийг сонсож байна.) Je l'ai vu partir. (Түүнийг явахыг харсан.)\нХэлц: faire savoir (мэдэгдэх), faire remarquer (анхааруулах), faire semblant de (дүр эсгэх), laisser tomber (орхих, больж өгөх).",
      ),
    ],
    [
      ["faire réparer", "фэр рэпарэ", "to have repaired", "засуулах"],
      ["laisser tomber", "лэсэ томбэ", "to drop; to give up", "унагах; орхих"],
      ["faire semblant de", "фэр самблан дө", "to pretend to", "дүр эсгэх"],
      ["faire savoir", "фэр савуар", "to let know", "мэдэгдэх"],
      ["faire remarquer", "фэр рөмаркэ", "to point out", "анхааруулах"],
      ["entendre chanter", "антандр шантэ", "to hear (someone) sing", "дуулахыг сонсох"],
    ],
    [
      ["Nous avons fait construire une yourte dans le jardin.", "ну завон фэ констрюир үн юрт дан лө жардэн", "We had a ger built in the garden.", "Бид цэцэрлэгтээ гэр бариулсан."],
      ["Il fait semblant de ne pas comprendre.", "иль фэ самблан дө нө па компрандр", "He's pretending not to understand.", "Тэр ойлгохгүй байгаа дүр эсгэж байна."],
      ["Je les ai entendus rentrer à deux heures du matin.", "жө лэ зэ антандю рантрэ а дө зөр дү матэн", "I heard them come home at two in the morning.", "Шөнийн хоёр цагт тэднийг орж ирэхийг сонссон."],
    ],
    [
      ["“I'm having my flat painted” is…", "“Би байраа будуулж байна” бол…", ["Je fais peindre mon appartement.", "Je peins mon appartement par.", "Je suis peint mon appartement."], 0],
      ["“Il a laissé tomber ses études” means…", "“Il a laissé tomber ses études” гэдэг нь…", [["he gave up his studies", "тэр сургуулиа орхисон"], ["he dropped his books", "тэр номоо унагасан"], ["he let his studies grow", "тэр сургуулиа хөгжүүлсэн"]], 0],
      ["“Je fais lire ce texte à Paul” → “Je ___ fais lire.”", "“Je fais lire ce texte à Paul” → “Je ___ fais lire.”", ["le lui", "lui le", "le le"], 0],
    ],
  ),
];

const m4 = [
  FL(
    "fc1-academic-vocabulary",
    ["Academic vocabulary", "Эрдэм шинжилгээний үгсийн сан"],
    ["The verbs, nouns and connectors of university French.", "Их сургуулийн франц хэлний үйл үг, нэр үг, холбоос."],
    16,
    [
      T(
        "Le vocabulaire universitaire",
        "Их сургуулийн үгсийн сан",
        "Verbs for analysis: analyser, examiner, étudier, mettre en évidence (to bring to light), démontrer, illustrer, souligner, nuancer, remettre en question (to question), aborder (to address a topic), se pencher sur (to look into), s'appuyer sur (to draw on).\nNouns: l'hypothèse, la démarche (approach), la méthode, le corpus, les données (data), l'enjeu (what is at stake), le cadre théorique, la problématique, le constat (observation, finding).\nConnectors: en effet, en outre (furthermore), par ailleurs (moreover; on another note), en revanche (on the other hand), dès lors (from then on; consequently), autrement dit (in other words), en d'autres termes, à cet égard (in this respect).\nUniversity life: le cours magistral (lecture), les travaux dirigés (TD, seminars), le mémoire (dissertation), la soutenance (viva), le directeur / la directrice de recherche.",
        "Шинжилгээний үйл үг: analyser, examiner, étudier, mettre en évidence (илрүүлэх), démontrer (нотлох), illustrer, souligner, nuancer, remettre en question (эргэлзээнд оруулах), aborder (сэдэв хөндөх), se pencher sur (судлах), s'appuyer sur (… -д тулгуурлах).\нНэр үг: l'hypothèse (таамаглал), la démarche (хандлага, арга зам), la méthode, le corpus (судалгааны материал), les données (өгөгдөл), l'enjeu (хувь заяаны асуудал), le cadre théorique (онолын хүрээ), la problématique, le constat (тогтоосон баримт).\нХолбоос: en effet, en outre (түүнээс гадна), par ailleurs (мөн; өөр талаас), en revanche (харин), dès lors (тэр цагаас; тиймээс), autrement dit (өөрөөр хэлбэл), en d'autres termes, à cet égard (энэ талаар).\нИх сургуулийн амьдрал: le cours magistral (лекц), les travaux dirigés (TD, семинар), le mémoire (дипломын ажил), la soutenance (хамгаалалт), le directeur / la directrice de recherche (удирдагч).",
      ),
    ],
    [
      ["mettre en évidence", "мэтр ан нэвиданс", "to highlight, reveal", "илрүүлэх"],
      ["se pencher sur", "сө панше сюр", "to look into", "судлах"],
      ["l'enjeu (m)", "ланжө", "the stakes, key issue", "гол асуудал"],
      ["en outre", "ан нутр", "furthermore", "түүнээс гадна"],
      ["en revanche", "ан рөванш", "on the other hand", "харин"],
      ["le mémoire", "лө мэмуар", "dissertation, thesis", "дипломын ажил"],
    ],
    [
      ["Cette étude met en évidence le rôle des femmes dans l'économie nomade.", "сэт этюд мэ тан нэвиданс лө роль дэ фам дан лэкономи номад", "This study highlights the role of women in the nomadic economy.", "Энэ судалгаа нүүдлийн эдийн засаг дахь эмэгтэйчүүдийн үүргийг илрүүлжээ."],
      ["En revanche, les données sur le Gobi restent rares.", "ан рөванш, лэ донэ сюр лө гоби рэст рар", "On the other hand, data on the Gobi remain scarce.", "Харин Говийн тухай өгөгдөл ховор хэвээр байна."],
      ["Je soutiens mon mémoire en juin.", "жө сутьен мон мэмуар ан жюэн", "I'm defending my dissertation in June.", "Би зургадугаар сард дипломын ажлаа хамгаална."],
    ],
    [
      ["“l'enjeu” means…", "“l'enjeu” гэдэг нь…", [["what is at stake, the key issue", "гол асуудал, хувь заяа"], ["the game", "тоглоом"], ["the youth", "залуучууд"]], 0],
      ["“le mémoire” (masculine) is…", "“le mémoire” (эр үг) бол…", [["a dissertation", "дипломын ажил"], ["memory", "ой санамж"], ["a memorial", "дурсгал"]], 0],
      ["Which connector means “furthermore”?", "Аль холбоос «түүнээс гадна» гэсэн утгатай вэ?", ["en outre", "en revanche", "autrement dit"], 0],
    ],
  ),
  FL(
    "fc1-citing-sources",
    ["Citing and reporting sources", "Эх сурвалж иш татах, дамжуулах"],
    ["Selon X, comme le note Y, d'après les travaux de Z…", "Selon X, comme le note Y, d'après les travaux de Z…"],
    14,
    [
      T(
        "Reporting other voices",
        "Бусдын дуу хоолойг дамжуулах",
        "Neutral: selon / d'après / pour X, … ; X affirme / indique / note / observe que…\nAgreeing: comme le montre / le souligne / le rappelle (as X reminds us) X, …\nDistancing (you don't endorse it): X prétend que… / selon X, il s'agirait de… (conditional) / X soutient la thèse selon laquelle…\nCriticising: X néglige (overlooks)… / X a tendance à surestimer… / On peut reprocher à X de…\nQuotation: « … » (French guillemets with spaces), and in brackets (Dupont, 2019, p. 42). Plagiarism (le plagiat) is taken very seriously in French universities.\nVerbs of saying build an argument: X avance (puts forward), suggère, conteste (disputes), réfute, nuance, admet.",
        "Саармаг: selon / d'après / pour X, … (X-ийн хэлснээр…); X affirme / indique / note / observe que… (X … гэж тэмдэглэв)\нСанал нийлэх: comme le montre / le souligne / le rappelle X, … (X-ийн сануулсанчлан…)\нЗайгаа барих (дэмжихгүй): X prétend que… (X … гэж зүтгэдэг) / selon X, il s'agirait de… (нөхцөлт хэв) / X soutient la thèse selon laquelle… (X … гэсэн байр суурийг баримталдаг)\нШүүмжлэх: X néglige… (X … -ийг анхаардаггүй) / X a tendance à surestimer… (X … -ийг хэт үнэлэх хандлагатай) / On peut reprocher à X de… (X-ийг … гэж зэмлэж болно)\нИшлэл: « … » (зайтай франц хашилт), хаалтанд (Dupont, 2019, p. 42). Францын их сургуулиуд хулгайн бүтээлийг (le plagiat) маш ноцтой авч үздэг.\нЯрих үйл үг үндэслэлийг бүтээдэг: X avance (дэвшүүлдэг), suggère, conteste (маргадаг), réfute (няцаадаг), nuance, admet (хүлээн зөвшөөрдөг).",
      ),
    ],
    [
      ["d'après", "дапрэ", "according to", "… -ын хэлснээр"],
      ["rappeler", "раплэ", "to remind, recall", "сануулах"],
      ["soutenir une thèse", "сутөнир үн тэз", "to argue a position", "байр суурь баримтлах"],
      ["négliger", "нэглижэ", "to overlook, neglect", "анхаарахгүй орхих"],
      ["contester", "контэстэ", "to dispute", "маргах"],
      ["le plagiat", "лө плажья", "plagiarism", "хулгайн бүтээл"],
    ],
    [
      ["Comme le rappelle l'historien, l'Empire mongol favorisait le commerce.", "ком лө рапэль листорьен, ланпир монголь фаворизэ лө комэрс", "As the historian reminds us, the Mongol Empire favoured trade.", "Түүхчийн сануулсанчлан Монголын эзэнт гүрэн худалдааг дэмждэг байв."],
      ["Certains chercheurs contestent cette interprétation.", "сэртэн шэршөр контэст сэт энтэрпрэтасьон", "Some researchers dispute this interpretation.", "Зарим судлаач энэ тайлбартай маргадаг."],
      ["Selon l'auteur, il s'agirait d'une erreur de traduction.", "сөлон лотөр, иль сажирэ дүн нэрөр дө традюксьон", "According to the author, it would be a translation error.", "Зохиогчийн хэлснээр энэ орчуулгын алдаа бололтой."],
    ],
    [
      ["Which verb shows the writer does NOT endorse the claim?", "Аль үйл үг бичигч мэдэгдлийг дэмжихгүй байгааг харуулдаг вэ?", ["prétendre", "rappeler", "montrer"], 0],
      ["“contester” means…", "“contester” гэдэг нь…", [["to dispute", "маргах"], ["to take part in a contest", "уралдаанд оролцох"], ["to confirm", "батлах"]], 0],
      ["French quotation marks look like…", "Франц хашилт… хэлбэртэй", ["« … »", "“…”", "'…'"], 0],
    ],
  ),
  FL(
    "fc1-the-dissertation",
    ["The French dissertation: thèse, antithèse, synthèse", "Францын диссертаци: тэз, антитэз, синтез"],
    ["The classic academic essay, from problématique to ouverture.", "Сонгодог эрдэм шинжилгээний эссэ, problématique-ээс ouverture хүртэл."],
    18,
    [
      T(
        "La dissertation",
        "Диссертаци",
        "French students write dissertations from the lycée (philosophy) to university. The dialectical plan:\nI. Thèse — the obvious answer, with arguments and examples.\nII. Antithèse — its limits, counter-arguments.\nIII. Synthèse — a new, deeper answer that goes beyond the contradiction (not a compromise “a bit of both”).\nIntroduction: amorce (hook), définition des termes du sujet, problématique, annonce du plan.\nEach part: an introductory sentence, 2–3 sub-parts (argument + example + analysis), a transition.\nConclusion: bilan (summary), réponse à la problématique, ouverture.\nExample subject: « Peut-on être libre sans les autres ? » — I. La liberté semble supposer l'indépendance… II. Pourtant, c'est par les autres que je deviens libre (langage, éducation)… III. La vraie liberté est une liberté partagée.",
        "Францын оюутнууд лицейгээс (философи) их сургууль хүртэл диссертаци бичдэг. Диалектик төлөвлөгөө:\nI. Тэз — ойлгомжтой хариулт, үндэслэл, жишээтэй.\nII. Антитэз — түүний хязгаар, эсрэг үндэслэл.\nIII. Синтез — зөрчлийг давсан шинэ, гүнзгий хариулт («аль алинаас нь бага зэрэг» гэсэн буулт биш).\нОршил: amorce (анхаарал татах), сэдвийн нэр томьёог тодорхойлох, problématique, төлөвлөгөөг зарлах.\нХэсэг бүр: оршил өгүүлбэр, 2–3 дэд хэсэг (үндэслэл + жишээ + шинжилгээ), шилжилт.\нДүгнэлт: bilan (хураангуй), problématique-д хариулах, ouverture.\нЖишээ сэдэв: « Peut-on être libre sans les autres ? » (Бусдыг үгүйлж эрх чөлөөтэй байж болох уу?) — I. Эрх чөлөө бие даасан байдлыг шаарддаг мэт… II. Гэсэн хэдий ч би бусдаар дамжиж эрх чөлөөтэй болдог (хэл, боловсрол)… III. Жинхэнэ эрх чөлөө бол хуваалцсан эрх чөлөө.",
      ),
    ],
    [
      ["la thèse", "ла тэз", "thesis (position)", "тэз, байр суурь"],
      ["l'antithèse (f)", "лантитэз", "antithesis", "антитэз"],
      ["la synthèse", "ла сэнтэз", "synthesis", "синтез"],
      ["l'amorce (f)", "ламорс", "opening hook", "эхлэл"],
      ["dépasser", "дэпасэ", "to go beyond", "давах"],
      ["le bilan", "лө билан", "summary, assessment", "дүгнэлт, тойм"],
    ],
    [
      ["La synthèse doit dépasser la contradiction.", "ла сэнтэз дуа дэпасэ ла контрадиксьон", "The synthesis must go beyond the contradiction.", "Синтез зөрчлийг давах ёстой."],
      ["Il convient d'abord de définir les termes du sujet.", "иль конвьен дабор дө дэфинир лэ тэрм дү сюжэ", "We must first define the terms of the subject.", "Эхлээд сэдвийн нэр томьёог тодорхойлох хэрэгтэй."],
      ["Peut-on être libre sans les autres ?", "пө-тон этр либр сан лэ зотр", "Can one be free without others?", "Бусдыг үгүйлж эрх чөлөөтэй байж болох уу?"],
    ],
    [
      ["The synthesis in a French dissertation should be…", "Францын диссертацийн синтез… байх ёстой", [["a deeper answer beyond the contradiction", "зөрчлийг давсан гүнзгий хариулт"], ["a simple compromise", "энгийн буулт"], ["a repeat of the thesis", "тэзийн давталт"]], 0],
      ["Which comes in the introduction?", "Аль нь оршилд ордог вэ?", ["the problématique and the announcement of the plan", "the bilan", "the ouverture only"], 0],
      ["“Il convient de…” means…", "“Il convient de…” гэдэг нь…", [["it is appropriate / we should…", "… хэрэгтэй, зохимжтой"], ["it is convenient for transport", "тээвэрт тохиромжтой"], ["it is forbidden to…", "… хориотой"]], 0],
    ],
  ),
  FL(
    "fc1-writing-an-abstract",
    ["Writing an abstract and summarising a text", "Хураангуй бичих ба эхийг товчлох"],
    ["Le résumé: shortening a text to a quarter without betraying it.", "Le résumé: эхийг урвалгүйгээр дөрөвний нэг болгож товчлох."],
    16,
    [
      T(
        "Le résumé de texte",
        "Эхийн товчлол",
        "The French résumé (a classic exam exercise) reduces a text to about a quarter of its length, following the author's order and point of view — without quoting, without adding your opinion, and without writing « l'auteur dit que ».\nMethod:\n1. Read twice; identify the thesis and the logical structure (connectors!).\n2. Remove examples, repetitions and digressions.\n3. Reformulate with your own words, using nominalisation and precise connectors.\n4. Count the words (± 10 % is usually tolerated).\nAn academic abstract (le résumé d'article) is different: it presents the objective, the method, the results and the conclusion in 150–250 words: Cet article examine… À partir d'un corpus de…, nous montrons que… Les résultats suggèrent que…",
        "Францын résumé (шалгалтын сонгодог дасгал) нь эхийг зохиогчийн дараалал, үзэл бодлыг дагаж — иш татахгүй, өөрийн санааг нэмэхгүй, « l'auteur dit que » гэж бичихгүйгээр — дөрөвний нэг орчим болгож товчилдог.\нАрга:\n1. Хоёр удаа унш; гол санаа ба логик бүтцийг (холбоосууд!) тодорхойл.\n2. Жишээ, давталт, хажуугийн санааг хас.\n3. Өөрийн үгээр, нэршүүлэлт, нарийн холбоос ашиглан дахин найруул.\n4. Үгээ тоол (± 10 % ихэвчлэн зөвшөөрөгддөг).\нЭрдэм шинжилгээний хураангуй (le résumé d'article) өөр: зорилго, арга, үр дүн, дүгнэлтийг 150–250 үгээр танилцуулна: Cet article examine… (Энэ өгүүлэл … -ийг судална) À partir d'un corpus de…, nous montrons que… (… -ын материалд тулгуурлан … -ийг харуулна) Les résultats suggèrent que… (Үр дүн … -ийг илтгэж байна)",
      ),
    ],
    [
      ["le résumé", "лө рэзюмэ", "summary, abstract", "хураангуй"],
      ["reformuler", "рөформюлэ", "to rephrase", "дахин найруулах"],
      ["la digression", "ла дигрэсьон", "digression", "хажуугийн санаа"],
      ["fidèle à", "фидэль а", "faithful to", "… -д үнэнч"],
      ["le corpus", "лө корпюс", "corpus, body of material", "судалгааны материал"],
      ["suggérer", "сюгжэрэ", "to suggest", "илтгэх, санал болгох"],
    ],
    [
      ["Le résumé doit rester fidèle à la pensée de l'auteur.", "лө рэзюмэ дуа рэстэ фидэль а ла пансэ дө лотөр", "The summary must remain faithful to the author's thought.", "Хураангуй зохиогчийн бодолд үнэнч байх ёстой."],
      ["Cet article examine l'évolution du nomadisme depuis 1990.", "сэт артикль эгзамин лэволюсьон дү номадизм дөпюи мийль нөф сан катрө-вэн-ди", "This article examines the evolution of nomadism since 1990.", "Энэ өгүүлэл 1990 оноос хойших нүүдэлчин ёсны хувьслыг судална."],
      ["Les résultats suggèrent que les jeunes reviennent à la steppe.", "лэ рэзюльта сюгжэр кө лэ жөн рөвьен а ла стэп", "The results suggest that young people are returning to the steppe.", "Үр дүн залуучууд тал руу эргэн ирж байгааг илтгэж байна."],
    ],
    [
      ["In a French résumé de texte, you should…", "Францын résumé de texte-д та…", [["follow the author's order without adding your opinion", "өөрийн санаагүйгээр зохиогчийн дарааллыг дагах"], ["give your opinion at the end", "төгсгөлд санаагаа хэлэх"], ["quote the best sentences", "хамгийн сайн өгүүлбэрийг иш татах"]], 0],
      ["A résumé usually reduces a text to about…", "Résumé ихэвчлэн эхийг… орчим болгож товчилдог", ["a quarter", "a half", "a tenth"], 0],
      ["An academic abstract presents…", "Эрдэм шинжилгээний хураангуй… танилцуулдаг", [["objective, method, results and conclusion", "зорилго, арга, үр дүн, дүгнэлт"], ["only the title", "зөвхөн гарчиг"], ["the author's biography", "зохиогчийн намтар"]], 0],
    ],
  ),
  FL(
    "fc1-academic-email",
    ["Writing to a professor", "Профессорт бичих"],
    ["Asking for supervision, an extension or a recommendation letter.", "Удирдлага, хугацаа сунгах, тодорхойлолт хүсэх."],
    14,
    [
      T(
        "Le courriel universitaire",
        "Их сургуулийн имэйл",
        "Address: Madame la Professeure / Monsieur le Professeur, or simply Madame, / Monsieur, (never just Bonjour + first name).\nIntroduce yourself: Je suis étudiante en deuxième année de master de linguistique, inscrite dans votre séminaire du mardi.\nRequest (conditional + formulas): Je me permets de vous solliciter afin de… / Accepteriez-vous de diriger mon mémoire ? / Serait-il possible de bénéficier d'un délai supplémentaire de quelques jours ? / Pourriez-vous, si vos obligations vous le permettent, me rédiger une lettre de recommandation ?\nJustify briefly, attach documents (Vous trouverez ci-joint…), thank: En vous remerciant par avance de l'attention que vous porterez à ma demande, …\nClose: Je vous prie d'agréer, Madame la Professeure, l'expression de mes salutations respectueuses.",
        "Хандах: Madame la Professeure / Monsieur le Professeur, эсвэл зүгээр Madame, / Monsieur, (хэзээ ч зүгээр Bonjour + нэр биш).\нӨөрийгөө танилцуулах: Je suis étudiante en deuxième année de master de linguistique, inscrite dans votre séminaire du mardi. (Би хэл шинжлэлийн магистрын хоёрдугаар курсын оюутан, таны мягмар гарагийн семинарт бүртгэлтэй.)\нХүсэлт (нөхцөлт хэв + томьёо): Je me permets de vous solliciter afin de… (… -ийн тулд танд хандахыг зөвшөөрнө үү) / Accepteriez-vous de diriger mon mémoire ? (Миний дипломын ажлыг удирдахыг зөвшөөрөх үү?) / Serait-il possible de bénéficier d'un délai supplémentaire de quelques jours ? (Хэдэн өдрийн нэмэлт хугацаа авах боломжтой юу?) / Pourriez-vous, si vos obligations vous le permettent, me rédiger une lettre de recommandation ? (Завтай бол надад тодорхойлолт бичиж өгөх үү?)\нТовч үндэслэх, хавсаргах (Vous trouverez ci-joint…), талархах: En vous remerciant par avance de l'attention que vous porterez à ma demande, … (Хүсэлтэд минь анхаарал хандуулсанд урьдчилан талархаж…)\нТөгсгөх: Je vous prie d'agréer, Madame la Professeure, l'expression de mes salutations respectueuses.",
      ),
      N(
        "French universities write Professeure in the feminine; many institutions now also use inclusive forms. Follow the style of the person you write to.",
        "Францын их сургуулиуд эм хүйсийг Professeure гэж бичдэг; олон байгууллага одоо хүйсийн хамааралгүй хэлбэр хэрэглэдэг. Бичиж буй хүнийхээ хэв маягийг дага.",
      ),
    ],
    [
      ["solliciter", "солиситэ", "to request, approach", "хүсэх, хандах"],
      ["diriger un mémoire", "дирижэ эн мэмуар", "to supervise a dissertation", "дипломын ажил удирдах"],
      ["le délai supplémentaire", "лө дэлэ сюплемантэр", "extension (deadline)", "нэмэлт хугацаа"],
      ["la lettre de recommandation", "ла лэтр дө рөкомандасьон", "recommendation letter", "тодорхойлолт"],
      ["par avance", "пар аванс", "in advance", "урьдчилан"],
      ["inscrit(e)", "энскри(т)", "registered, enrolled", "бүртгэлтэй"],
    ],
    [
      ["Accepteriez-vous de diriger mon mémoire sur le chamanisme mongol ?", "аксэптөрье-ву дө дирижэ мон мэмуар сюр лө шаманизм монголь", "Would you agree to supervise my dissertation on Mongolian shamanism?", "Монгол бөө мөргөлийн тухай миний дипломын ажлыг удирдахыг зөвшөөрөх үү?"],
      ["Serait-il possible de bénéficier d'un délai supplémentaire ?", "сөрэ-тиль посибль дө бэнэфисье дэн дэлэ сюплемантэр", "Would it be possible to have an extension?", "Нэмэлт хугацаа авах боломжтой юу?"],
      ["En vous remerciant par avance de votre aide, …", "ан ву рөмэрсьян пар аванс дө вотр нэд", "Thanking you in advance for your help, …", "Тусламж үзүүлсэнд тань урьдчилан талархаж…"],
    ],
    [
      ["The right way to address a professor by email:", "Профессорт имэйлээр хандах зөв арга:", ["Madame la Professeure,", "Salut Claire,", "Hé Prof !"], 0],
      ["“un délai supplémentaire” is…", "“un délai supplémentaire” бол…", [["an extension of the deadline", "хугацааны сунгалт"], ["an extra delay on a train", "галт тэрэгний нэмэлт саатал"], ["a supplement", "нэмэлт материал"]], 0],
      ["Why use the conditional in such emails?", "Ийм имэйлд яагаад нөхцөлт хэв хэрэглэдэг вэ?", [["for politeness", "эелдэг байхын тулд"], ["to talk about the past", "өнгөрсний тухай ярихын тулд"], ["because it's shorter", "богино учраас"]], 0],
    ],
  ),
];

export const frenchC1Part2: Module[] = [
  mod(3, "complex-grammar", ["Complex grammar", "Нийлмэл дүрэм"], ["Past subjunctive, advanced negation, inversion, agreement and causatives.", "Өнгөрсөн subjonctif, ахисан үгүйсгэл, урвуу байрлал, зохицол, шалтгаант бүтэц."], m3),
  mod(4, "academic-french", ["Academic French", "Эрдэм шинжилгээний франц хэл"], ["Vocabulary, sources, the dissertation, summaries and academic emails.", "Үгсийн сан, эх сурвалж, диссертаци, хураангуй, их сургуулийн имэйл."], m4),
];
