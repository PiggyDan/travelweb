import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Upper Intermediate B2, modules 1–2 (subjunctive foundations; advanced tenses). For Mongolian speakers. To be checked by a French teacher. */

const m1 = [
  FL(
    "fb2-subjunctive-formation",
    ["The subjunctive: regular forms", "Subjonctif: дүрмийн хэлбэр"],
    ["What the subjunctive is and how to form it from ils in the present.", "Subjonctif гэж юу вэ, одоо цагийн ils хэлбэрээс хэрхэн үүсгэх вэ."],
    18,
    [
      T(
        "A mood, not a tense",
        "Цаг биш, хэв",
        "The indicative presents facts. The subjunctive (le subjonctif) presents an action seen through someone's will, feeling, doubt or necessity. It almost always appears after que in a subordinate clause: Il faut que tu viennes. Je veux qu'il parte.\nFormation: take the ils form of the present, remove -ent, add -e, -es, -e, -ions, -iez, -ent.\nparler → ils parlent → que je parle, que tu parles, qu'il parle, que nous parlions, que vous parliez, qu'ils parlent.\nfinir → ils finissent → que je finisse. partir → ils partent → que je parte. prendre → ils prennent → que je prenne, que nous prenions. venir → ils viennent → que je vienne, que nous venions.\nThe nous and vous forms look like the imparfait.",
        "Ердийн хэв (indicatif) баримтыг илэрхийлдэг. Subjonctif нь хэн нэгний хүсэл, мэдрэмж, эргэлзээ, шаардлагаар дамжуулан харсан үйлдлийг илэрхийлнэ. Бараг үргэлж que-ийн дараа гишүүн өгүүлбэрт гарна: Il faut que tu viennes. (Чи ирэх хэрэгтэй.) Je veux qu'il parte. (Түүнийг явахыг хүсэж байна.)\нҮүсгэх: одоо цагийн ils хэлбэрээс -ent хасаад -e, -es, -e, -ions, -iez, -ent нэмнэ.\nparler → ils parlent → que je parle, que tu parles, qu'il parle, que nous parlions, que vous parliez, qu'ils parlent.\nfinir → ils finissent → que je finisse. partir → ils partent → que je parte. prendre → ils prennent → que je prenne, que nous prenions. venir → ils viennent → que je vienne, que nous venions.\nnous, vous хэлбэр нь imparfait-тэй адилхан.",
      ),
      N(
        "Mongolian has no exact equivalent; think of -аасай / -г хүсэх / -х хэрэгтэй: Чамайг ирээсэй = Je veux que tu viennes.",
        "Монгол хэлэнд яг адил хэлбэр байхгүй; -аасай / -г хүсэх / -х хэрэгтэй гэдгийг бодоорой: Чамайг ирээсэй = Je veux que tu viennes.",
      ),
    ],
    [
      ["le subjonctif", "лө сюбжонктиф", "the subjunctive", "subjonctif хэв"],
      ["il faut que", "иль фо кө", "it is necessary that", "… хэрэгтэй"],
      ["vouloir que", "вулуар кө", "to want (someone to)", "… -ыг хүсэх"],
      ["que je parte", "кө жө парт", "that I leave", "намайг явахыг"],
      ["que tu viennes", "кө тү вьен", "that you come", "чамайг ирэхийг"],
      ["que nous prenions", "кө ну прөньон", "that we take", "биднийг авахыг"],
    ],
    [
      ["Il faut que tu finisses ce rapport avant lundi.", "иль фо кө тү финис сө рапор аван лэнди", "You must finish this report before Monday.", "Чи энэ тайланг даваа гарагаас өмнө дуусгах хэрэгтэй."],
      ["Mes parents veulent que je rentre en Mongolie.", "мэ паран вөль кө жө рантр ан монголи", "My parents want me to come back to Mongolia.", "Аав ээж маань намайг Монголдоо буцаасай гэж хүсдэг."],
      ["Il faut que nous prenions une décision.", "иль фо кө ну прөньон үн дэсизьон", "We need to make a decision.", "Бид шийдвэр гаргах хэрэгтэй."],
    ],
    [
      ["Subjunctive of “parler”, que tu…", "“parler”-ийн subjonctif, que tu…", ["parles", "parlais", "parleras"], 0],
      ["The subjunctive stem comes from the present form of…", "Subjonctif-ийн үндэс одоо цагийн… хэлбэрээс гардаг", ["ils", "nous", "je"], 0],
      ["“Il faut que je ___.” (partir)", "“Il faut que je ___.” (partir)", ["parte", "pars", "partirai"], 0],
      ["Subjunctive of “prendre”, que nous…", "“prendre”-ийн subjonctif, que nous…", ["prenions", "prennions", "prenons"], 0],
    ],
  ),
  FL(
    "fb2-irregular-subjunctives",
    ["Irregular subjunctives", "Дүрмийн бус subjonctif"],
    ["Être, avoir, aller, faire, pouvoir, savoir, vouloir and valoir.", "Être, avoir, aller, faire, pouvoir, savoir, vouloir, valoir."],
    16,
    [
      T(
        "The eight to know",
        "Мэдэх ёстой найм",
        "• être: que je sois, tu sois, il soit, nous soyons, vous soyez, ils soient\n• avoir: que j'aie, tu aies, il ait, nous ayons, vous ayez, ils aient\n• aller: que j'aille, nous allions, ils aillent\n• faire: que je fasse, nous fassions\n• pouvoir: que je puisse, nous puissions\n• savoir: que je sache, nous sachions\n• vouloir: que je veuille, nous voulions, ils veuillent\n• valoir: qu'il vaille (mieux)\nAlso falloir → qu'il faille, pleuvoir → qu'il pleuve.\nThe famous formula “Veuillez agréer…” in letters is the imperative of vouloir, built on the subjunctive stem.",
        "• être: que je sois, tu sois, il soit, nous soyons, vous soyez, ils soient\n• avoir: que j'aie, tu aies, il ait, nous ayons, vous ayez, ils aient\n• aller: que j'aille, nous allions, ils aillent\n• faire: que je fasse, nous fassions\n• pouvoir: que je puisse, nous puissions\n• savoir: que je sache, nous sachions\n• vouloir: que je veuille, nous voulions, ils veuillent\n• valoir: qu'il vaille (mieux)\нМөн falloir → qu'il faille, pleuvoir → qu'il pleuve.\нАлбан захидлын алдарт «Veuillez agréer…» томьёо нь subjonctif-ийн үндэс дээр тогтсон vouloir-ийн захирах хэлбэр.",
      ),
    ],
    [
      ["que je sois", "кө жө суа", "that I be", "намайг … байхыг"],
      ["que j'aie", "кө жэ", "that I have", "надад … байхыг"],
      ["que j'aille", "кө жай", "that I go", "намайг явахыг"],
      ["que je fasse", "кө жө фас", "that I do", "намайг хийхийг"],
      ["que je puisse", "кө жө пюис", "that I can", "намайг чадахыг"],
      ["que je sache", "кө жө саш", "that I know", "намайг мэдэхийг"],
    ],
    [
      ["Il faut que tu sois à l'heure demain.", "иль фо кө тү суа а лөр дөмэн", "You must be on time tomorrow.", "Чи маргааш цагтаа байх ёстой."],
      ["Je veux que vous fassiez attention.", "жө вө кө ву фасье атансьон", "I want you to be careful.", "Та нарыг болгоомжтой байгаасай гэж хүсэж байна."],
      ["Il est important que tout le monde sache la vérité.", "иль э тэмпортан кө ту лө монд саш ла вэритэ", "It's important that everyone knows the truth.", "Бүгд үнэнийг мэдэх нь чухал."],
    ],
    [
      ["Subjunctive of “être”, qu'ils…", "“être”-ийн subjonctif, qu'ils…", ["soient", "sont", "soyent"], 0],
      ["Subjunctive of “avoir”, que nous…", "“avoir”-ийн subjonctif, que nous…", ["ayons", "avons", "ayions"], 0],
      ["Subjunctive of “aller”, que j'…", "“aller”-ийн subjonctif, que j'…", ["aille", "alle", "aillais"], 0],
      ["Subjunctive of “pouvoir”, que tu…", "“pouvoir”-ийн subjonctif, que tu…", ["puisses", "peux", "pourrais"], 0],
    ],
  ),
  FL(
    "fb2-subjunctive-will-and-necessity",
    ["Subjunctive after will, necessity and advice", "Хүсэл, шаардлага, зөвлөгөөний дараах subjonctif"],
    ["Vouloir que, exiger que, il est nécessaire que, il vaut mieux que.", "Vouloir que, exiger que, il est nécessaire que, il vaut mieux que."],
    16,
    [
      T(
        "Triggers",
        "Өдөөгч хэллэг",
        "Will and wishes: vouloir que, souhaiter que, désirer que, préférer que, aimer que.\nOrders, permission, refusal: exiger que (to demand), demander que, ordonner que, permettre que, accepter que, refuser que, interdire que.\nNecessity and advice: il faut que, il est nécessaire / indispensable / essentiel que, il vaut mieux que, il est important que.\nKey rule: the subjunctive is used only when the two subjects are different. Same subject → infinitive:\n• Je veux partir. (I want to leave.) ✗ Je veux que je parte.\n• Je veux que tu partes. (I want you to leave.)\nNote: espérer que takes the indicative: J'espère que tu viendras.",
        "Хүсэл: vouloir que, souhaiter que (хүсэх, ерөөх), désirer que, préférer que, aimer que.\нТушаал, зөвшөөрөл, татгалзал: exiger que (шаардах), demander que, ordonner que, permettre que, accepter que, refuser que, interdire que (хориглох).\нШаардлага ба зөвлөгөө: il faut que, il est nécessaire / indispensable / essentiel que, il vaut mieux que (… нь дээр), il est important que.\нГол дүрэм: subjonctif-ийг зөвхөн хоёр өөр өгүүлэгдэхүүнтэй үед хэрэглэнэ. Нэг өгүүлэгдэхүүн → үйлийн эх:\n• Je veux partir. (Би явмаар байна.) ✗ Je veux que je parte.\n• Je veux que tu partes. (Чамайг яваасай гэж хүсэж байна.)\нАнхаар: espérer que ердийн хэвтэй: J'espère que tu viendras.",
      ),
    ],
    [
      ["souhaiter", "суэтэ", "to wish", "хүсэх, ерөөх"],
      ["exiger", "эгзижэ", "to demand", "шаардах"],
      ["interdire", "энтэрдир", "to forbid", "хориглох"],
      ["indispensable", "эндиспансабль", "essential", "зайлшгүй"],
      ["il vaut mieux que", "иль во мьө кө", "it's better that", "… нь дээр"],
      ["permettre", "пэрмэтр", "to allow", "зөвшөөрөх"],
    ],
    [
      ["Le directeur exige que le rapport soit prêt ce soir.", "лө дирэктөр эгзиж кө лө рапор суа прэ сө суар", "The director demands that the report be ready tonight.", "Захирал тайланг өнөө орой бэлэн байхыг шаардаж байна."],
      ["Il vaut mieux que tu prennes un taxi.", "иль во мьө кө тү прэн эн такси", "It's better that you take a taxi.", "Чи такси авсан нь дээр."],
      ["Je souhaite que vous passiez de bonnes fêtes.", "жө суэт кө ву пасье дө бон фэт", "I wish you happy holidays.", "Танд сайхан баяр өнгөрүүлэхийг хүсье."],
    ],
    [
      ["“Je veux ___.” (I want to leave)", "“Je veux ___.” (Би явмаар байна)", ["partir", "que je parte", "que je pars"], 0],
      ["“Je veux que tu ___ la vérité.” (dire)", "“Je veux que tu ___ la vérité.” (dire)", ["dises", "dis", "diras"], 0],
      ["“J'espère que tu ___ bien.” (aller)", "“J'espère que tu ___ bien.” (aller)", ["vas", "ailles", "allais"], 0],
      ["“Il est essentiel que vous ___ ce document.” (lire)", "“Il est essentiel que vous ___ ce document.” (lire)", ["lisiez", "lisez", "lirez"], 0],
    ],
  ),
  FL(
    "fb2-subjunctive-emotion-and-doubt",
    ["Subjunctive after emotion and doubt", "Мэдрэмж, эргэлзээний дараах subjonctif"],
    ["Je suis content que, j'ai peur que, je doute que, je ne pense pas que.", "Je suis content que, j'ai peur que, je doute que, je ne pense pas que."],
    16,
    [
      T(
        "Feelings and uncertainty",
        "Мэдрэмж ба тодорхой бус байдал",
        "Emotion: être content / heureux / triste / désolé / surpris / déçu que, avoir peur que, regretter que, c'est dommage que (it's a pity), ça m'étonne que.\n• Je suis ravie que tu sois là. C'est dommage qu'il pleuve.\nDoubt and possibility: douter que, il est possible que, il se peut que, il est peu probable que, il semble que.\nOpinion in the negative or a question → subjunctive; in the affirmative → indicative:\n• Je pense qu'il a raison. / Je ne pense pas qu'il ait raison. / Penses-tu qu'il ait raison ?\n• Je suis sûr qu'il viendra. / Je ne suis pas sûr qu'il vienne.\nBut: il est probable que + indicative (probability is close to certainty).",
        "Мэдрэмж: être content / heureux / triste / désolé / surpris / déçu que (баяртай / гунигтай / харамсалтай / гайхсан / урам хугарсан), avoir peur que (айх), regretter que (харамсах), c'est dommage que (харамсалтай нь), ça m'étonne que (гайхаж байна).\n• Je suis ravie que tu sois là. (Чамайг энд байгаад баяртай байна.) C'est dommage qu'il pleuve. (Бороо орж байгаа нь харамсалтай.)\нЭргэлзээ ба боломж: douter que, il est possible que, il se peut que, il est peu probable que, il semble que.\нҮгүйсгэсэн эсвэл асуусан санал → subjonctif; батлахад → ердийн хэв:\n• Je pense qu'il a raison. / Je ne pense pas qu'il ait raison. / Penses-tu qu'il ait raison ?\n• Je suis sûr qu'il viendra. / Je ne suis pas sûr qu'il vienne.\нГэхдээ: il est probable que + ердийн хэв (магадлал нь баттай байдалд ойр).",
      ),
    ],
    [
      ["ravi(e)", "рави", "delighted", "маш баяртай"],
      ["c'est dommage que", "сэ домаж кө", "it's a pity that", "харамсалтай нь"],
      ["douter", "дутэ", "to doubt", "эргэлзэх"],
      ["il se peut que", "иль сө пө кө", "it may be that", "магадгүй"],
      ["déçu(e)", "дэсү", "disappointed", "урам хугарсан"],
      ["étonner", "этонэ", "to surprise", "гайхшруулах"],
    ],
    [
      ["Je suis désolé que tu ne puisses pas venir.", "жө сүи дэзолэ кө тү нө пюис па вөнир", "I'm sorry you can't come.", "Чамайг ирж чадахгүй байгаад харамсаж байна."],
      ["Je doute qu'il sache conduire.", "жө дут киль саш кондюир", "I doubt he can drive.", "Тэр машин жолоодож чадна гэдэгт эргэлзэж байна."],
      ["Il se peut qu'il neige à Pâques.", "иль сө пө киль нэж а пак", "It may snow at Easter.", "Улаан өндөгний баяраар цас орж магадгүй."],
    ],
    [
      ["“Je ne crois pas qu'il ___ raison.”", "“Je ne crois pas qu'il ___ raison.”", ["ait", "a", "aura"], 0],
      ["“Je crois qu'il ___ raison.”", "“Je crois qu'il ___ raison.”", ["a", "ait", "avait eu"], 0],
      ["“C'est dommage que tu ___ partir.” (devoir)", "“C'est dommage que tu ___ partir.” (devoir)", ["doives", "dois", "devras"], 0],
      ["Which takes the indicative?", "Аль нь ердийн хэвтэй вэ?", ["il est probable que", "il est possible que", "il se peut que"], 0],
    ],
  ),
  FL(
    "fb2-subjunctive-or-indicative",
    ["Subjunctive or indicative? Practice", "Subjonctif уу, ердийн хэв үү? Дасгал"],
    ["A guided reading where you decide, then check.", "Өөрөө шийдээд дараа нь шалгах удирдлагатай уншлага."],
    16,
    [
      T(
        "Un message de la directrice",
        "Захирлын мессеж",
        "Chers collègues,\nJe suis heureuse que notre projet avec l'Université nationale de Mongolie soit enfin accepté. Il est essentiel que chacun connaisse son rôle avant le départ de la délégation. Je sais que vous avez beaucoup de travail, mais il faut que les documents soient prêts vendredi.\nJe ne pense pas que nous ayons besoin d'un interprète pour toutes les réunions : je crois que la plupart de nos partenaires parlent français ou anglais. Il est toutefois possible que certains entretiens aient lieu en mongol. Je souhaite donc que Madame Ganbold, qui parle les deux langues, puisse nous accompagner.\nJ'espère que ce voyage sera le début d'une longue collaboration.\nBien cordialement,\nHélène Marchand",
        "Эрхэм хамт олон оо,\нМонгол Улсын Их Сургуультай хийх бидний төсөл эцэст нь батлагдсанд би баяртай байна. Төлөөлөгчид явахаас өмнө хүн бүр үүргээ мэдэх нь чухал. Та бүхэнд ажил их байгааг би мэдэж байгаа ч бичиг баримт баасан гаригт бэлэн байх хэрэгтэй.\нБүх хурлын үеэр орчуулагч хэрэгтэй гэж бодохгүй байна: түншүүдийн маань ихэнх нь франц эсвэл англиар ярьдаг гэж бодож байна. Гэсэн хэдий ч зарим ярилцлага монгол хэлээр явагдаж магадгүй. Тиймээс хоёр хэлийг хоёуланг нь мэддэг хатагтай Ганболдыг бидэнтэй хамт явж чадаасай гэж хүсэж байна.\нЭнэ аялал урт хугацааны хамтын ажиллагааны эхлэл болно гэж найдаж байна.\нХүндэтгэсэн,\нЭлэн Маршан",
      ),
      N(
        "Count the forms: soit, connaisse, soient, ayons, aient, puisse are subjunctive. avez, parlent, sera are indicative — after je sais que, je crois que and j'espère que.",
        "Хэлбэрүүдийг тоол: soit, connaisse, soient, ayons, aient, puisse нь subjonctif. avez, parlent, sera нь ердийн хэв — je sais que, je crois que, j'espère que-ийн дараа.",
      ),
    ],
    [
      ["la délégation", "ла дэлэгасьон", "delegation", "төлөөлөгчид"],
      ["chacun(e)", "шакэн", "each one, everyone", "хүн бүр"],
      ["l'interprète", "лэнтэрпрэт", "interpreter", "хэлмэрч"],
      ["avoir lieu", "авуар льө", "to take place", "болох, явагдах"],
      ["accompagner", "акомпанье", "to accompany", "дагалдах"],
      ["la collaboration", "ла колаборасьон", "collaboration", "хамтын ажиллагаа"],
    ],
    [
      ["Il est essentiel que chacun connaisse son rôle.", "иль э тэсансьель кө шакэн конэс сон роль", "It's essential that everyone knows their role.", "Хүн бүр үүргээ мэдэх нь чухал."],
      ["Il est possible que certains entretiens aient lieu en mongol.", "иль э посибль кө сэртэн зантрөтьен э льө ан монголь", "Some interviews may take place in Mongolian.", "Зарим ярилцлага монгол хэлээр явагдаж магадгүй."],
      ["J'espère que ce voyage sera le début d'une longue collaboration.", "жэспэр кө сө вуаяж сөра лө дэбю дүн лонг колаборасьон", "I hope this trip will be the start of a long collaboration.", "Энэ аялал урт хамтын ажиллагааны эхлэл болно гэж найдаж байна."],
    ],
    [
      ["Why is “soit” in the subjunctive in the first sentence?", "Эхний өгүүлбэрт “soit” яагаад subjonctif-т байна вэ?", [["after an emotion (je suis heureuse que)", "мэдрэмжийн дараа (je suis heureuse que)"], ["after je sais que", "je sais que-ийн дараа"], ["because it is in the future", "ирээдүйд болохоор"]], 0],
      ["Why is “avez” in the indicative?", "“avez” яагаад ердийн хэвд байна вэ?", [["after je sais que (a fact)", "je sais que-ийн дараа (баримт)"], ["after il faut que", "il faut que-ийн дараа"], ["it is a question", "асуулт учраас"]], 0],
      ["“Je ne pense pas que nous ___ besoin…”", "“Je ne pense pas que nous ___ besoin…”", ["ayons", "avons", "aurons"], 0],
      ["Who should accompany the delegation?", "Төлөөлөгчдийг хэн дагалдах ёстой вэ?", [["Ms Ganbold, who speaks both languages", "хоёр хэл мэддэг хатагтай Ганболд"], ["a professional interpreter from Paris", "Парисаас мэргэжлийн хэлмэрч"], ["the director alone", "зөвхөн захирал"]], 0],
    ],
  ),
];

const m2 = [
  FL(
    "fb2-conditionnel-passe",
    ["The past conditional", "Conditionnel passé (өнгөрсөн нөхцөлт)"],
    ["Would have done: regrets, reproaches and unconfirmed past news.", "… хийх байсан: харамсал, зэмлэл, батлагдаагүй өнгөрсөн мэдээ."],
    16,
    [
      T(
        "Formation and uses",
        "Үүсгэх ба хэрэглэх",
        "Form: avoir / être in the conditional + past participle: j'aurais aimé, tu aurais dû, elle serait venue, nous nous serions levés.\nUses:\n• Regret: J'aurais aimé être médecin. (I would have liked…)\n• Reproach: Tu aurais dû me prévenir ! (You should have warned me!) Vous auriez pu appeler.\n• Unconfirmed past information (journalism): Selon des témoins, le conducteur aurait perdu le contrôle du véhicule.\n• Unreal past (next lesson): Si j'avais su, je serais venu.",
        "Үүсгэх: нөхцөлт хэвтэй avoir / être + өнгөрсөн үйлт нэр: j'aurais aimé, tu aurais dû, elle serait venue, nous nous serions levés.\нХэрэглээ:\n• Харамсал: J'aurais aimé être médecin. (Эмч болохыг хүсэх байсан.)\n• Зэмлэл: Tu aurais dû me prévenir ! (Чи надад анхааруулах ёстой байсан!) Vous auriez pu appeler. (Та залгаж болох л байсан.)\n• Батлагдаагүй өнгөрсөн мэдээлэл (сэтгүүл зүй): Selon des témoins, le conducteur aurait perdu le contrôle du véhicule. (Гэрчүүдийн хэлснээр жолооч машины хяналтаа алдсан бололтой.)\n• Өнгөрсөн бодит бус байдал (дараагийн хичээл): Si j'avais su, je serais venu.",
      ),
    ],
    [
      ["j'aurais aimé", "жорэ эмэ", "I would have liked", "би … хүсэх байсан"],
      ["tu aurais dû", "тү орэ дү", "you should have", "чи … ёстой байсан"],
      ["vous auriez pu", "ву зорье пү", "you could have", "та … чадах л байсан"],
      ["prévenir", "прэвөнир", "to warn, let know", "анхааруулах, мэдэгдэх"],
      ["le témoin", "лө тэмуэн", "witness", "гэрч"],
      ["le regret", "лө рөгрэ", "regret", "харамсал"],
    ],
    [
      ["J'aurais aimé apprendre le français plus tôt.", "жорэ эмэ апрандр лө франсэ плю то", "I would have liked to learn French earlier.", "Франц хэлийг эрт сурсан бол гэж харамсдаг."],
      ["Tu aurais dû me dire que tu étais malade.", "тү орэ дү мө дир кө тү этэ малад", "You should have told me you were ill.", "Чи өвчтэй байснаа надад хэлэх ёстой байсан."],
      ["Le voleur serait entré par la fenêtre.", "лө волөр сөрэ антрэ пар ла фөнэтр", "The thief apparently got in through the window.", "Хулгайч цонхоор орсон бололтой."],
    ],
    [
      ["“You should have called” is…", "“Чи залгах ёстой байсан” бол…", ["Tu aurais dû appeler.", "Tu devrais appeler.", "Tu as dû appeler."], 0],
      ["Past conditional of “venir”, elle…", "“venir”-ийн өнгөрсөн нөхцөлт, elle…", ["serait venue", "aurait venu", "serait venu"], 0],
      ["In a news report, “il aurait fui” means…", "Мэдээнд “il aurait fui” гэдэг нь…", [["he reportedly fled", "тэр зугтсан бололтой"], ["he would flee", "тэр зугтах байсан"], ["he had fled", "тэр зугтчихсан байсан"]], 0],
    ],
  ),
  FL(
    "fb2-three-si-clauses",
    ["The three kinds of si clauses", "Si өгүүлбэрийн гурван төрөл"],
    ["Real, imaginary and impossible past conditions, and mixed cases.", "Бодит, төсөөллийн, боломжгүй өнгөрсөн нөхцөл, холимог тохиолдол."],
    16,
    [
      T(
        "Three patterns",
        "Гурван загвар",
        "1. Possible: si + présent → futur / présent / impératif. Si tu travailles, tu réussiras.\n2. Imaginary present or future: si + imparfait → conditionnel présent. Si tu travaillais, tu réussirais.\n3. Impossible past: si + plus-que-parfait → conditionnel passé. Si tu avais travaillé, tu aurais réussi. (but you didn't)\nMixed: past condition, present result: Si j'avais pris le train de 8 h, je serais déjà à Lyon. Present condition, past result: Si j'étais plus prudent, je n'aurais pas eu cet accident.\nNever a future or conditional right after si (in this meaning).",
        "1. Боломжтой: si + одоо → ирээдүй / одоо / захирах. Si tu travailles, tu réussiras. (Хичээвэл амжилтад хүрнэ.)\n2. Төсөөллийн одоо эсвэл ирээдүй: si + imparfait → нөхцөлт одоо. Si tu travaillais, tu réussirais. (Хичээдэг байсан бол амжилтад хүрэх байсан.)\n3. Боломжгүй өнгөрсөн: si + plus-que-parfait → нөхцөлт өнгөрсөн. Si tu avais travaillé, tu aurais réussi. (Хичээсэн бол амжилтад хүрэх байсан — гэвч хичээгээгүй.)\нХолимог: өнгөрсөн нөхцөл, одоогийн үр дүн: Si j'avais pris le train de 8 h, je serais déjà à Lyon. (8 цагийн галт тэргэнд суусан бол одоо Лионд байх байсан.) Одоогийн нөхцөл, өнгөрсөн үр дүн: Si j'étais plus prudent, je n'aurais pas eu cet accident. (Илүү болгоомжтой хүн байсан бол энэ осолд орохгүй байсан.)\нЭнэ утгаар si-ийн шууд дараа ирээдүй эсвэл нөхцөлт хэв хэзээ ч тавихгүй.",
      ),
    ],
    [
      ["prudent(e)", "прюдан(т)", "careful", "болгоомжтой"],
      ["l'accident (m)", "лаксидан", "accident", "осол"],
      ["réussir", "рэюсир", "to succeed", "амжилтад хүрэх"],
      ["rater", "ратэ", "to miss, fail", "алдах, хоцрох"],
      ["déjà", "дэжа", "already", "аль хэдийн"],
      ["si j'avais su", "си жавэ сү", "if I had known", "мэдсэн бол"],
    ],
    [
      ["Si j'avais su, je ne serais pas venu.", "си жавэ сү, жө нө сөрэ па вөнү", "If I had known, I wouldn't have come.", "Мэдсэн бол ирэхгүй байсан."],
      ["Si nous étions partis plus tôt, nous n'aurions pas raté l'avion.", "си ну зэтьон парти плю то, ну норьон па ратэ лавьон", "If we had left earlier, we wouldn't have missed the plane.", "Эрт гарсан бол онгоцноосоо хоцрохгүй байсан."],
      ["Si j'avais accepté ce poste, je vivrais à Genève aujourd'hui.", "си жавэ аксэптэ сө пост, жө виврэ а жөнэв ожурдюи", "If I had accepted that job, I'd be living in Geneva today.", "Тэр ажлыг хүлээж авсан бол өнөөдөр Женевт амьдарч байх байсан."],
    ],
    [
      ["“Si tu m'avais appelé, je ___.” (venir)", "“Si tu m'avais appelé, je ___.” (venir)", ["serais venu", "viendrais", "viendrai"], 0],
      ["“Si j'___ riche, j'achèterais une yourte en Bretagne.”", "“Si j'___ riche, j'achèterais une yourte en Bretagne.”", ["étais", "serais", "avais été"], 0],
      ["“Si tu ___ plus tôt, tu ne serais pas fatigué maintenant.” (se coucher)", "“Si tu ___ plus tôt, tu ne serais pas fatigué maintenant.” (se coucher)", ["t'étais couché", "te couchais", "te serais couché"], 0],
      ["Type 3 (impossible past) uses…", "3-р төрөл (боломжгүй өнгөрсөн)…", ["si + plus-que-parfait → conditionnel passé", "si + imparfait → conditionnel présent", "si + présent → futur"], 0],
    ],
  ),
  FL(
    "fb2-futur-anterieur",
    ["The futur antérieur", "Futur antérieur (өмнөх ирээдүй)"],
    ["Will have done: an action finished before another future moment.", "… хийчихсэн байх болно: ирээдүйн өөр агшинаас өмнө дуусах үйлдэл."],
    14,
    [
      T(
        "Formation and uses",
        "Үүсгэх ба хэрэглэх",
        "Form: avoir / être in the futur simple + past participle: j'aurai fini, elle sera partie, nous nous serons installés.\nUses:\n• Completed before a future point: À 18 h, j'aurai terminé. D'ici juin, nous aurons fini les travaux.\n• After quand, dès que, lorsque, une fois que, aussitôt que: Quand tu auras fini, tu pourras sortir. Dès que j'aurai reçu ton message, je réserverai.\n• Supposition about the past: Il n'est pas là ? Il aura oublié le rendez-vous. (He must have forgotten.)",
        "Үүсгэх: futur simple-тэй avoir / être + өнгөрсөн үйлт нэр: j'aurai fini, elle sera partie, nous nous serons installés.\нХэрэглээ:\n• Ирээдүйн тодорхой цэгээс өмнө дуусах: À 18 h, j'aurai terminé. (18 цаг гэхэд би дуусгачихсан байна.) D'ici juin, nous aurons fini les travaux. (Зургадугаар сар гэхэд засвараа дуусгачихсан байна.)\n• quand, dès que, lorsque, une fois que (… -сны дараа), aussitôt que-ийн дараа: Quand tu auras fini, tu pourras sortir. (Дуусгасныхаа дараа гарч болно.) Dès que j'aurai reçu ton message, je réserverai.\n• Өнгөрсний тухай таамаг: Il n'est pas là ? Il aura oublié le rendez-vous. (Тэр байхгүй юу? Уулзалтаа мартсан байх.)",
      ),
    ],
    [
      ["d'ici (juin)", "диси (жюэн)", "by (June)", "(6-р сар) гэхэд"],
      ["une fois que", "үн фуа кө", "once", "… -сны дараа"],
      ["aussitôt que", "осито кө", "as soon as", "… -магц"],
      ["terminer", "тэрминэ", "to finish", "дуусгах"],
      ["les travaux (m)", "лэ траво", "building works", "засвар, барилгын ажил"],
      ["recevoir", "рөсөвуар", "to receive", "хүлээн авах"],
    ],
    [
      ["Quand tu auras fini tes devoirs, on ira au parc.", "кан тү ора фини тэ дөвуар, он ира о парк", "When you've finished your homework, we'll go to the park.", "Гэрийн даалгавраа дуусгасны дараа цэцэрлэгт хүрээлэн явна."],
      ["D'ici 2030, la ville aura construit une nouvelle ligne de métro.", "диси дө мийль трант, ла виль ора констрюи үн нувэль линь дө мэтро", "By 2030 the city will have built a new metro line.", "2030 он гэхэд хот шинэ метроны шугам барьчихсан байна."],
      ["Elle est en retard ; elle aura raté son bus.", "эль э тан рөтар ; эль ора ратэ сон бүс", "She's late; she must have missed her bus.", "Тэр хоцорч байна; автобуснаасаа хоцорсон байх."],
    ],
    [
      ["“Dès que j'___ mon diplôme, je chercherai du travail.” (obtenir)", "“Dès que j'___ mon diplôme, je chercherai du travail.” (obtenir)", ["aurai obtenu", "obtiens", "ai obtenu"], 0],
      ["Futur antérieur of “partir”, ils…", "“partir”-ийн futur antérieur, ils…", ["seront partis", "auront parti", "seraient partis"], 0],
      ["“Il aura oublié” can express…", "“Il aura oublié” нь… илэрхийлж болно", [["a supposition about the past", "өнгөрсний тухай таамаг"], ["an order", "тушаал"], ["a habit", "зуршил"]], 0],
    ],
  ),
  FL(
    "fb2-sequence-of-tenses",
    ["Sequence of tenses", "Цагийн зохицол"],
    ["How tenses shift when the main verb is in the past.", "Гол үйл үг өнгөрсөн цагт байхад цагууд хэрхэн шилждэг вэ."],
    14,
    [
      T(
        "La concordance des temps",
        "Цагийн зохицол",
        "When the main verb is in a past tense, the subordinate verb moves back:\n• present → imparfait: Il dit qu'il est fatigué → Il a dit qu'il était fatigué.\n• passé composé → plus-que-parfait: Elle dit qu'elle a fini → Elle a dit qu'elle avait fini.\n• futur → conditionnel présent: Je pense qu'il viendra → Je pensais qu'il viendrait.\n• futur antérieur → conditionnel passé: Il dit qu'il aura fini → Il a dit qu'il aurait fini.\nThe “future in the past” (conditional) is very common: Je savais que tu réussirais.",
        "Гол үйл үг өнгөрсөн цагт байвал гишүүн өгүүлбэрийн үйл үг нэг шат хойшилно:\n• одоо → imparfait: Il dit qu'il est fatigué → Il a dit qu'il était fatigué. (Тэр ядарсан гэж хэлсэн.)\n• passé composé → plus-que-parfait: Elle dit qu'elle a fini → Elle a dit qu'elle avait fini.\n• ирээдүй → нөхцөлт одоо: Je pense qu'il viendra → Je pensais qu'il viendrait. (Тэр ирнэ гэж бодож байсан.)\n• futur antérieur → нөхцөлт өнгөрсөн: Il dit qu'il aura fini → Il a dit qu'il aurait fini.\n«Өнгөрсөн дэх ирээдүй» (нөхцөлт хэв) маш түгээмэл: Je savais que tu réussirais. (Чамайг амжилтад хүрнэ гэдгийг мэдэж байсан.)",
      ),
    ],
    [
      ["la concordance des temps", "ла конкорданс дэ тан", "sequence of tenses", "цагийн зохицол"],
      ["annoncer", "анансэ", "to announce", "зарлах"],
      ["promettre", "промэтр", "to promise", "амлах"],
      ["affirmer", "афирмэ", "to state, claim", "батлан хэлэх"],
      ["prévoir", "прэвуар", "to forecast, plan", "урьдчилан харах"],
      ["supposer", "сюпозэ", "to assume", "таамаглах"],
    ],
    [
      ["Il m'a promis qu'il m'appellerait.", "иль ма проми киль мапэльрэ", "He promised me he would call me.", "Тэр над руу залгана гэж амласан."],
      ["Elle a affirmé qu'elle n'avait rien vu.", "эль а афирмэ кэль навэ рьен вү", "She stated that she had seen nothing.", "Тэр юу ч хараагүй гэж батлан хэлсэн."],
      ["La météo avait prévu qu'il ferait beau.", "ла мэтэо авэ прэвү киль фөрэ бо", "The forecast had said the weather would be fine.", "Цаг агаарын мэдээ сайхан байна гэж таамагласан байсан."],
    ],
    [
      ["“Il dit qu'il partira.” → “Il a dit qu'il ___.”", "“Il dit qu'il partira.” → “Il a dit qu'il ___.”", ["partirait", "partira", "partait"], 0],
      ["“Elle dit qu'elle est malade.” → “Elle a dit qu'elle ___ malade.”", "“Elle dit qu'elle est malade.” → “Elle a dit qu'elle ___ malade.”", ["était", "est", "serait"], 0],
      ["“Ils disent qu'ils ont gagné.” → “Ils ont dit qu'ils ___ gagné.”", "“Ils disent qu'ils ont gagné.” → “Ils ont dit qu'ils ___ gagné.”", ["avaient", "ont", "auraient"], 0],
    ],
  ),
  FL(
    "fb2-reading-a-letter-of-regrets",
    ["Reading: a letter of regrets", "Уншлага: харамслын захидал"],
    ["An old man writes to his grandson about the choices of his life.", "Өвгөн ач хүүдээ амьдралынхаа сонголтуудын тухай бичжээ."],
    16,
    [
      T(
        "Lettre à mon petit-fils",
        "Ач хүүдээ бичсэн захидал",
        "Mon cher Tömör,\nTu m'as demandé l'autre jour si je regrettais quelque chose. J'y ai beaucoup pensé. À vingt ans, on m'a proposé une bourse pour étudier à Leningrad. J'ai refusé, parce que ma mère était malade et qu'il fallait que quelqu'un s'occupe du troupeau. Si j'étais parti, je serais peut-être devenu ingénieur, j'aurais vu d'autres pays… mais je n'aurais pas rencontré ta grand-mère au Naadam de 1968.\nJ'aurais aimé apprendre plus de langues, c'est vrai. C'est pourquoi je suis si fier que tu étudies le français. Promets-moi une chose : quand tu auras terminé tes études, ne choisis pas ce que les autres attendent de toi. Choisis ce qui te rend vivant.\nJe t'embrasse,\nTon grand-père",
        "Хайрт Төмөр минь,\нЧи өнгөрсөн өдөр намайг ямар нэг зүйлд харамсдаг эсэхийг асуусан. Би энэ талаар их бодсон. Хорин настайд надад Ленинградад суралцах тэтгэлэг санал болгосон. Ээж маань өвчтэй, хэн нэгэн малаа хариулах шаардлагатай байсан тул би татгалзсан. Хэрэв явсан бол магадгүй инженер болж, өөр орнуудыг үзэх байсан… гэхдээ 1968 оны Наадам дээр эмээтэй чинь танилцахгүй байсан.\нОлон хэл сурсан бол гэж харамсдаг нь үнэн. Тийм учраас чамайг франц хэл сурч байгаад би маш их бахархаж байна. Надад нэг зүйл амлаач: сургуулиа төгсөхөөрөө бусдын хүлээлтийг бүү сонго. Чамайг амьд байлгадаг зүйлийг сонго.\нЧамайг тэвэрье,\нӨвөө чинь",
      ),
    ],
    [
      ["la bourse", "ла бурс", "scholarship", "тэтгэлэг"],
      ["s'occuper de", "сокюпэ дө", "to look after", "хариуцах, асрах"],
      ["attendre de quelqu'un", "атандр дө кэлькэн", "to expect from someone", "хэн нэгнээс хүлээх"],
      ["vivant(e)", "виван(т)", "alive", "амьд"],
      ["Je t'embrasse", "жө танбрас", "Love, (letter closing)", "Чамайг тэвэрье"],
      ["refuser", "рөфюзэ", "to refuse", "татгалзах"],
    ],
    [
      ["Si j'étais parti, je serais peut-être devenu ingénieur.", "си жэтэ парти, жө сөрэ пөтэтр дөвөнү энжэньөр", "If I had left, I might have become an engineer.", "Явсан бол магадгүй инженер болох байсан."],
      ["Je suis si fier que tu étudies le français.", "жө сүи си фьер кө тү этюди лө франсэ", "I'm so proud that you're studying French.", "Чамайг франц хэл сурч байгаад би маш их бахархаж байна."],
      ["Quand tu auras terminé tes études, choisis ce qui te rend vivant.", "кан тү ора тэрминэ тэ зэтюд, шуази сө ки тө ран виван", "When you've finished your studies, choose what makes you feel alive.", "Сургуулиа төгсөхөөрөө чамайг амьд байлгадаг зүйлийг сонго."],
    ],
    [
      ["Why did the grandfather refuse the scholarship?", "Өвөө яагаад тэтгэлгээс татгалзсан бэ?", [["his mother was ill and someone had to look after the herd", "ээж нь өвчтэй, малаа хариулах хүн хэрэгтэй байсан"], ["he didn't like Leningrad", "Ленинградад дургүй байсан"], ["he failed the exam", "шалгалтад унасан"]], 0],
      ["What would he NOT have done if he had left?", "Явсан бол тэр юуг хийхгүй байсан бэ?", [["met his wife at the 1968 Naadam", "1968 оны Наадамд эхнэртэйгээ танилцах"], ["become an engineer", "инженер болох"], ["see other countries", "өөр орнууд үзэх"]], 0],
      ["“que tu étudies” is subjunctive because it follows…", "“que tu étudies” нь… -ийн дараа ирсэн тул subjonctif", [["an emotion (je suis fier que)", "мэдрэмж (je suis fier que)"], ["a fact", "баримт"], ["quand", "quand"]], 0],
      ["What is his advice?", "Түүний зөвлөгөө юу вэ?", [["choose what makes you feel alive", "амьд байлгадаг зүйлээ сонго"], ["become an engineer", "инженер бол"], ["come back to the countryside", "хөдөө буц"]], 0],
    ],
  ),
];

export const frenchB2Part1: Module[] = [
  mod(1, "subjunctive-foundations", ["Subjunctive foundations", "Subjonctif-ийн үндэс"], ["Forms, triggers and the choice between subjunctive and indicative.", "Хэлбэр, өдөөгч, subjonctif ба ердийн хэвийн сонголт."], m1),
  mod(2, "advanced-tenses", ["Advanced tenses", "Ахисан түвшний цагууд"], ["Past conditional, si clauses, futur antérieur and sequence of tenses.", "Өнгөрсөн нөхцөлт, si өгүүлбэр, futur antérieur, цагийн зохицол."], m2),
];
