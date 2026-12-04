import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* German — A2, modules 2–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a German teacher. */

/* ───────────── Module 2: Plans and the future ───────────── */

const future = lesson(
  "die-zukunft",
  bi("The future: morgen, nächstes Jahr", "Ирээдүй цаг: morgen, nächstes Jahr"),
  bi("Talk about tomorrow and next year with the present tense or werden.", "Маргааш, ирэх жилийн тухай одоо цаг эсвэл werden-ээр ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Present tense + a time word", "Одоо цаг + цагийн үг"),
        bi(
          "In everyday German you usually talk about the future with the normal present tense and a time word: Morgen fahre ich nach Hamburg (Tomorrow I'm going to Hamburg). Nächste Woche habe ich Urlaub (Next week I'm on holiday).\n\nTime words: morgen (tomorrow), übermorgen (the day after tomorrow), nächste Woche (next week), nächsten Monat (next month), nächstes Jahr (next year), in zwei Tagen (in two days), bald (soon), später (later).",
          "Өдөр тутмын герман хэлэнд ирээдүйг ихэвчлэн энгийн одоо цаг + цагийн үгээр илэрхийлдэг: Morgen fahre ich nach Hamburg (Маргааш би Гамбург руу явна). Nächste Woche habe ich Urlaub (Ирэх долоо хоногт би амарна).\n\nЦагийн үгс: morgen (маргааш), übermorgen (нөгөөдөр), nächste Woche (ирэх долоо хоног), nächsten Monat (ирэх сар), nächstes Jahr (ирэх жил), in zwei Tagen (хоёр өдрийн дараа), bald (удахгүй), später (дараа нь).",
        ),
      ),
      text(
        bi("werden + infinitive at the end", "werden + үйл үгийн үндсэн хэлбэр төгсгөлд"),
        bi(
          "For plans, promises and predictions you can also use werden (in second place) + the infinitive at the END:\n\nich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden\n\nNächstes Jahr werde ich in Wien studieren. Es wird morgen regnen (It will rain tomorrow).",
          "Төлөвлөгөө, амлалт, таамаглалд werden (хоёрдугаар байранд) + үйл үгийн үндсэн хэлбэр (ТӨГСГӨЛД) хэрэглэж болно:\n\nich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden\n\nNächstes Jahr werde ich in Wien studieren (Ирэх жил би Венад суралцана). Es wird morgen regnen (Маргааш бороо орно).",
        ),
      ),
      note(bi("Remember the time word at the start: the verb stays in second place, so the subject comes after it: Morgen fahre ich…", "Цагийн үг эхэнд орвол үйл үг хоёрдугаар байрандаа үлдэж, эзэн бие түүний ард орно: Morgen fahre ich…")),
    ],
    vocabulary: [
      w("morgen", "моргэн", "tomorrow", "маргааш"),
      w("übermorgen", "юүбэрморгэн", "the day after tomorrow", "нөгөөдөр"),
      w("nächste Woche", "нэхстэ вохэ", "next week", "ирэх долоо хоног"),
      w("nächstes Jahr", "нэхстэс яр", "next year", "ирэх жил"),
      w("in zwei Tagen", "ин цвай тааген", "in two days", "хоёр өдрийн дараа"),
      w("bald", "бальт", "soon", "удахгүй"),
      w("später", "шпэтэр", "later", "дараа нь"),
      w("werden", "вэрдэн", "will (future)", "…на/нэ (ирээдүй цаг)"),
    ],
    examples: [
      ex("Morgen fahre ich nach Hamburg.", "моргэн фаарэ их нах хамбург", "Маргааш би Гамбург руу явна."),
      ex("Nächstes Jahr werde ich in Wien studieren.", "нэхстэс яр вэрдэ их ин вийн штудийрэн", "Ирэх жил би Венад суралцана."),
      ex("Es wird morgen regnen.", "эс вирт моргэн рээгнэн", "Маргааш бороо орно."),
      ex("Was machst du übermorgen?", "вас махст ду юүбэрморгэн?", "Чи нөгөөдөр юу хийх вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("ich ___ (werden)", "ich ___ (werden)"), [bi("wird", "wird"), bi("werde", "werde"), bi("wirst", "wirst")], 1),
      q("q2", bi("Where does the infinitive go with werden?", "werden-тэй өгүүлбэрт үндсэн хэлбэрийн үйл үг хаана ордог вэ?"), [bi("At the end", "Төгсгөлд"), bi("Right after werden", "werden-ий яг ард"), bi("At the start", "Эхэнд")], 0),
      q("q3", bi("“Ирэх жил” is…", "“Ирэх жил” нь…"), [bi("letztes Jahr", "letztes Jahr"), bi("vor einem Jahr", "vor einem Jahr"), bi("nächstes Jahr", "nächstes Jahr")], 2),
      q("q4", bi("Morgen ___ nach Hamburg.", "Morgen ___ nach Hamburg."), [bi("ich fahre", "ich fahre"), bi("fahre ich", "fahre ich"), bi("fahren ich", "fahren ich")], 1, bi("After a time word the verb comes second, then the subject.", "Цагийн үгийн дараа үйл үг хоёрдугаарт, дараа нь эзэн бие.")),
    ]),
  },
);

const moechte = lesson(
  "ich-moechte",
  bi("I'd like to: möchte", "Би …-маар байна: möchte"),
  bi("Say politely what you want with möchte, hätte gern and würde gern.", "möchte, hätte gern, würde gern-ээр хүслээ эелдгээр хэлэх."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("möchte", "möchte"),
        bi(
          "möchte (would like) is the polite way to say what you want:\n\nich möchte, du möchtest, er/sie/es möchte, wir möchten, ihr möchtet, sie/Sie möchten\n\nWith a thing (accusative): Ich möchte einen Kaffee. With an action, the second verb goes to the END in the infinitive: Ich möchte ein Auto kaufen. Wir möchten in die Schweiz reisen.",
          "möchte (…-маар байна) нь хүслээ эелдгээр хэлэх хэлбэр:\n\nich möchte, du möchtest, er/sie/es möchte, wir möchten, ihr möchtet, sie/Sie möchten\n\nЮмтай (заахын тийн ялгал): Ich möchte einen Kaffee (Би кофе авмаар байна). Үйлдэлтэй бол хоёр дахь үйл үг үндсэн хэлбэрээрээ ТӨГСГӨЛД орно: Ich möchte ein Auto kaufen (Би машин авмаар байна). Wir möchten in die Schweiz reisen (Бид Швейцарь руу аялмаар байна).",
        ),
      ),
      text(
        bi("Even more polite", "Илүү эелдэг"),
        bi(
          "In a café or shop you will also hear: Ich hätte gern ein Wasser (I'd like a water). For wishes and dreams: Ich würde gern nach Österreich fahren (I'd love to go to Austria). Avoid “Ich will…” when ordering: it sounds like a demand.",
          "Кафе, дэлгүүрт бас: Ich hätte gern ein Wasser (Надад нэг ус өгөөч) гэж хэлдэг. Хүсэл мөрөөдөлд: Ich würde gern nach Österreich fahren (Би Австри руу явмаар байна). Захиалахдаа “Ich will…” гэж бүү хэлээрэй: шаардаж байгаа мэт сонсогдоно.",
        ),
      ),
    ],
    vocabulary: [
      w("ich möchte", "их мөхтэ", "I would like", "би …-маар байна"),
      w("Ich hätte gern…", "их хэттэ гэрн", "I'd like… (ordering)", "надад … өгөөч"),
      w("Ich würde gern…", "их вүрдэ гэрн", "I'd love to…", "би …-маар байна (мөрөөдөл)"),
      w("gern", "гэрн", "gladly, with pleasure", "дуртай, баяртай"),
      w("reisen", "райзэн", "to travel", "аялах"),
      w("lernen", "лэрнэн", "to learn", "сурах"),
      w("die Schweiz", "ди швайц", "Switzerland", "Швейцарь"),
      w("Österreich", "өстэррайх", "Austria", "Австри"),
    ],
    examples: [
      ex("Ich möchte einen Kaffee, bitte.", "их мөхтэ айнэн кафээ, биттэ", "Би нэг кофе авъя."),
      ex("Möchtest du etwas trinken?", "мөхтэст ду этвас тринкэн?", "Чи юм уух уу?"),
      ex("Wir möchten in die Schweiz reisen.", "вир мөхтэн ин ди швайц райзэн", "Бид Швейцарь руу аялмаар байна."),
      ex("Ich hätte gern ein Wasser.", "их хэттэ гэрн айн вассэр", "Надад нэг ус өгөөч."),
      ex("Ich würde gern Deutsch lernen.", "их вүрдэ гэрн дойч лэрнэн", "Би герман хэл сурмаар байна."),
    ],
    quiz: quiz([
      q("q1", bi("du ___ (möchten)", "du ___ (möchten)"), [bi("möchte", "möchte"), bi("möchtet", "möchtet"), bi("möchtest", "möchtest")], 2),
      q("q2", bi("Ich möchte Deutsch ___.", "Ich möchte Deutsch ___."), [bi("lerne", "lerne"), bi("lernen", "lernen"), bi("gelernt", "gelernt")], 1),
      q("q3", bi("The most polite way to order in a café:", "Кафед хамгийн эелдгээр захиалах нь:"), [bi("Ich hätte gern einen Kaffee.", "Ich hätte gern einen Kaffee."), bi("Ich will einen Kaffee.", "Ich will einen Kaffee."), bi("Kaffee!", "Kaffee!")], 0),
    ]),
  },
);

const plans = lesson(
  "plaene-machen",
  bi("Making plans: wollen and separable verbs", "Төлөвлөгөө гаргах: wollen ба салдаг үйл үг"),
  bi("Holidays, weekends and trips.", "Амралт, амралтын өдөр, аялал."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("wollen: to want, to plan to", "wollen: хүсэх, …-хаар төлөвлөх"),
        bi(
          "wollen is stronger than möchte and is used for firm plans:\n\nich will, du willst, er/sie/es will, wir wollen, ihr wollt, sie/Sie wollen\n\nIm Sommer wollen wir in die Berge fahren (In summer we want to go to the mountains). Like all modal verbs, wollen is in second place and the other verb goes to the end.",
          "wollen нь möchte-ээс хүчтэй, тодорхой төлөвлөгөөнд хэрэглэнэ:\n\nich will, du willst, er/sie/es will, wir wollen, ihr wollt, sie/Sie wollen\n\nIm Sommer wollen wir in die Berge fahren (Зун бид уул руу явах гэж байна). Бүх модаль үйл үгийн адил wollen хоёрдугаар байранд, нөгөө үйл үг төгсгөлд орно.",
        ),
      ),
      text(
        bi("Separable verbs", "Салдаг үйл үг (trennbare Verben)"),
        bi(
          "Many plan verbs have a prefix that separates and jumps to the END in the present tense: vorhaben (to plan): Was hast du am Wochenende vor? mitkommen (to come along): Kommst du mit? anrufen (to call): Ich rufe dich morgen an. abfahren (to depart): Der Zug fährt um acht Uhr ab.\n\nWith a modal verb the prefix stays joined: Ich will dich morgen anrufen.",
          "Төлөвлөгөөний олон үйл үг салдаг угтвартай: одоо цагт угтвар нь ТӨГСГӨЛ рүү үсэрнэ: vorhaben (төлөвлөх): Was hast du am Wochenende vor? mitkommen (хамт явах): Kommst du mit? anrufen (утасдах): Ich rufe dich morgen an. abfahren (хөдлөх): Der Zug fährt um acht Uhr ab.\n\nМодаль үйл үгтэй бол угтвар салахгүй: Ich will dich morgen anrufen.",
        ),
      ),
    ],
    vocabulary: [
      w("wollen", "воллэн", "to want, to plan to", "хүсэх, …-хаар төлөвлөх"),
      w("vorhaben", "форхаабэн", "to plan, to have planned", "төлөвлөх"),
      w("mitkommen", "миткоммэн", "to come along", "хамт явах"),
      w("anrufen", "анруфэн", "to call (phone)", "утасдах"),
      w("abfahren", "апфаарэн", "to depart", "хөдлөх, гарах"),
      w("der Urlaub", "дэр урлауп", "holiday, vacation", "амралт"),
      w("in die Berge", "ин ди бэргэ", "to the mountains", "уул руу"),
      w("an den See", "ан дэн зээ", "to the lake", "нуур руу"),
    ],
    examples: [
      ex("Was hast du am Wochenende vor?", "вас хаст ду ам вохэнэндэ фор?", "Чи амралтын өдрөөр юу хийхээр төлөвлөж байна?"),
      ex("Im Sommer wollen wir in die Berge fahren.", "им зоммэр воллэн вир ин ди бэргэ фаарэн", "Зун бид уул руу явах гэж байна."),
      ex("Kommst du mit?", "комст ду мит?", "Чи хамт явах уу?"),
      ex("Der Zug fährt um acht Uhr ab.", "дэр цуг фэрт ум ахт уур ап", "Галт тэрэг найман цагт хөдөлнө."),
    ],
    quiz: quiz([
      q("q1", bi("Ich ___ nach Salzburg fahren.", "Ich ___ nach Salzburg fahren."), [bi("willst", "willst"), bi("will", "will"), bi("wollen", "wollen")], 1),
      q("q2", bi("“Би маргааш чам руу утасдана” is…", "“Би маргааш чам руу утасдана” нь…"), [bi("Ich anrufe dich morgen.", "Ich anrufe dich morgen."), bi("Ich rufe an dich morgen.", "Ich rufe an dich morgen."), bi("Ich rufe dich morgen an.", "Ich rufe dich morgen an.")], 2),
      q("q3", bi("Kommst du ___?", "Kommst du ___?"), [bi("mit", "mit"), bi("ab", "ab"), bi("vor", "vor")], 0),
    ]),
  },
);

const koennenDuerfen = lesson(
  "koennen-und-duerfen",
  bi("Can and may: können and dürfen", "Чадах ба болох: können ба dürfen"),
  bi("Ability and permission, and where the verbs go.", "Чадвар, зөвшөөрөл ба үйл үгийн байр."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("können and dürfen", "können ба dürfen"),
        bi(
          "können = can (ability, possibility): ich kann, du kannst, er/sie/es kann, wir können, ihr könnt, sie/Sie können.\ndürfen = may, be allowed to (permission): ich darf, du darfst, er/sie/es darf, wir dürfen, ihr dürft, sie/Sie dürfen.\n\nNote: ich and er/sie/es have the same form and no ending: ich kann, er kann.",
          "können = чадах (чадвар, боломж): ich kann, du kannst, er/sie/es kann, wir können, ihr könnt, sie/Sie können.\ndürfen = …-ж болох (зөвшөөрөл): ich darf, du darfst, er/sie/es darf, wir dürfen, ihr dürft, sie/Sie dürfen.\n\nАнхаар: ich болон er/sie/es нэг ижил хэлбэртэй, нөхцөлгүй: ich kann, er kann.",
        ),
      ),
      text(
        bi("Word order with modal verbs", "Модаль үйл үгтэй өгүүлбэрийн дараалал"),
        bi(
          "The modal verb is in second place, the main verb at the END. nicht usually goes just before the infinitive: Ich kann heute nicht kommen. In a yes/no question the modal comes first: Darf ich hier fotografieren?\n\nman (one, people) is common with dürfen for rules: Hier darf man nicht rauchen (You can't smoke here).",
          "Модаль үйл үг хоёрдугаар байранд, үндсэн үйл үг ТӨГСГӨЛД. nicht ихэвчлэн үндсэн хэлбэрийн өмнө орно: Ich kann heute nicht kommen (Би өнөөдөр ирж чадахгүй). Тийм/үгүй асуултад модаль үйл үг эхэнд: Darf ich hier fotografieren? (Энд зураг авч болох уу?)\n\nДүрэм журам хэлэхэд man (хүн, хүмүүс) үгийг dürfen-тэй их хэрэглэнэ: Hier darf man nicht rauchen (Энд тамхи татаж болохгүй).",
        ),
      ),
    ],
    vocabulary: [
      w("können", "көннэн", "can, to be able to", "чадах"),
      w("dürfen", "дюрфэн", "may, to be allowed to", "…-ж болох"),
      w("man", "ман", "one, people (in general)", "хүн, хүмүүс (ерөнхийд)"),
      w("schwimmen", "швиммэн", "to swim", "сэлэх"),
      w("Auto fahren", "ауто фаарэн", "to drive a car", "машин барих"),
      w("rauchen", "раухэн", "to smoke", "тамхи татах"),
      w("parken", "паркэн", "to park", "машин тавих"),
      w("fotografieren", "фотографийрэн", "to take photos", "зураг авах"),
    ],
    examples: [
      ex("Ich kann gut schwimmen.", "их кан гуут швиммэн", "Би сайн сэлж чадна."),
      ex("Kannst du Auto fahren?", "канст ду ауто фаарэн?", "Чи машин барьж чадах уу?"),
      ex("Darf ich hier fotografieren?", "дарф их хийр фотографийрэн?", "Энд зураг авч болох уу?"),
      ex("Hier darf man nicht parken.", "хийр дарф ман нихт паркэн", "Энд машин тавьж болохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("du ___ (können)", "du ___ (können)"), [bi("kann", "kann"), bi("könnt", "könnt"), bi("kannst", "kannst")], 2),
      q("q2", bi("“Энд зураг авч болох уу?” is…", "“Энд зураг авч болох уу?” нь…"), [bi("Darf ich hier fotografieren?", "Darf ich hier fotografieren?"), bi("Ich darf hier fotografieren?", "Ich darf hier fotografieren?"), bi("Darf hier ich fotografieren?", "Darf hier ich fotografieren?")], 0),
      q("q3", bi("Which word order is right?", "Аль нь зөв дараалалтай вэ?"), [bi("Ich kann nicht kommen heute.", "Ich kann nicht kommen heute."), bi("Ich kann heute nicht kommen.", "Ich kann heute nicht kommen."), bi("Ich heute kann nicht kommen.", "Ich heute kann nicht kommen.")], 1),
    ]),
  },
);

const meetingFriend = lesson(
  "gespraech-treffen-mit-einer-freundin",
  bi("Conversation: meeting a friend", "Яриа: найзтайгаа уулзах"),
  bi("Invite, agree a time, accept or decline.", "Урих, цаг тохирох, зөвшөөрөх, татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Anna: Hallo Tuya! Hast du am Samstag Zeit?\nTuya: Am Samstag? Ja, warum?\nAnna: Ich möchte ins Kino gehen. Kommst du mit?\nTuya: Gern! Wann treffen wir uns?\nAnna: Um sieben vor dem Kino?\nTuya: Um sieben kann ich leider nicht. Ich muss bis halb sieben arbeiten. Geht es um acht?\nAnna: Ja, kein Problem. Dann bis Samstag!\nTuya: Bis Samstag! Tschüss!",
          "Anna: Hallo Tuya! Hast du am Samstag Zeit? (Бямба гаригт завтай юу?)\nTuya: Am Samstag? Ja, warum? (Бямбад уу? Тийм, яасан?)\nAnna: Ich möchte ins Kino gehen. Kommst du mit? (Кино үзмээр байна. Хамт явах уу?)\nTuya: Gern! Wann treffen wir uns? (Дуртай! Хэдэн цагт уулзах вэ?)\nAnna: Um sieben vor dem Kino? (Долоон цагт кино театрын гадаа?)\nTuya: Um sieben kann ich leider nicht. Ich muss bis halb sieben arbeiten. Geht es um acht? (Харамсалтай нь долоон цагт болохгүй. Зургаа хагас хүртэл ажиллах ёстой. Найман цагт болох уу?)\nAnna: Ja, kein Problem. Dann bis Samstag! (Тэгье, асуудалгүй. Бямбад уулзъя!)\nTuya: Bis Samstag! Tschüss! (Бямбад уулзъя! Баяртай!)",
        ),
      ),
      note(bi("Careful: halb sieben means 6:30 (half way TO seven), not 7:30.", "Анхаар: halb sieben нь 6:30 (долоо хүрэхэд хагас дутуу), 7:30 биш.")),
    ],
    vocabulary: [
      w("Hast du Zeit?", "хаст ду цайт?", "Are you free?", "Чи завтай юу?"),
      w("am Samstag", "ам замстаг", "on Saturday", "бямба гаригт"),
      w("ins Kino gehen", "инс кийно гээн", "to go to the cinema", "кино үзэхээр явах"),
      w("sich treffen", "зих трэффэн", "to meet", "уулзах"),
      w("leider", "лайдэр", "unfortunately", "харамсалтай нь"),
      w("Geht es um acht?", "гээт эс ум ахт?", "Does eight o'clock work?", "Найман цагт болох уу?"),
      w("halb sieben", "хальп зийбэн", "half past six", "зургаа хагас (6:30)"),
      w("Bis Samstag!", "бис замстаг", "See you on Saturday!", "Бямбад уулзъя!"),
    ],
    examples: [
      ex("Hast du am Samstag Zeit?", "хаст ду ам замстаг цайт?", "Чи бямба гаригт завтай юу?"),
      ex("Um sieben kann ich leider nicht.", "ум зийбэн кан их лайдэр нихт", "Харамсалтай нь долоон цагт би болохгүй."),
      ex("Wann treffen wir uns?", "ван трэффэн вир унс?", "Бид хэзээ уулзах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Where does Anna want to go?", "Анна хаашаа явахыг хүсэж байна?"), [bi("To the theatre", "Театр"), bi("To the cinema", "Кино театр"), bi("To the park", "Цэцэрлэгт хүрээлэн")], 1),
      q("q2", bi("When do they meet?", "Тэд хэдэн цагт уулзах вэ?"), [bi("At eight", "Найман цагт"), bi("At seven", "Долоон цагт"), bi("At half past six", "Зургаа хагаст")], 0),
      q("q3", bi("Why can't Tuya come at seven?", "Яагаад Туяа долоон цагт ирж чадахгүй вэ?"), [bi("She is ill", "Өвчтэй"), bi("She has no money", "Мөнгөгүй"), bi("She works until 6:30", "6:30 хүртэл ажилладаг")], 2),
    ]),
  },
);

/* ───────────── Module 3: Shopping and comparing ───────────── */

const clothes = lesson(
  "kleidung-und-groessen",
  bi("Clothes and sizes", "Хувцас ба хэмжээ"),
  bi("Ask for a size and a colour.", "Хэмжээ, өнгө асуух."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("What are you looking for?", "Та юу хайж байна вэ?"),
        bi(
          "After suchen (look for), kaufen (buy) and nehmen (take), use the accusative: der → einen, die → eine, das → ein:\nIch suche einen Pullover. Ich suche eine Jacke. Ich suche ein Hemd. Plural: Ich suche Schuhe.\n\nSizes: Welche Größe haben Sie? – Ich habe Größe 38 (achtunddreißig). Shoes: Ich habe Schuhgröße 40. Colours: Haben Sie die Hose auch in Schwarz / in Blau?",
          "suchen (хайх), kaufen (худалдаж авах), nehmen (авах)-ийн дараа заахын тийн ялгал: der → einen, die → eine, das → ein:\nIch suche einen Pullover. Ich suche eine Jacke. Ich suche ein Hemd. Олон тоо: Ich suche Schuhe.\n\nХэмжээ: Welche Größe haben Sie? (Та ямар хэмжээ өмсдөг вэ?) – Ich habe Größe 38. Гутал: Ich habe Schuhgröße 40. Өнгө: Haben Sie die Hose auch in Schwarz / in Blau? (Энэ өмд хар / цэнхэр өнгөөр бас байна уу?)",
        ),
      ),
      note(bi("zu = too: zu groß (too big), zu klein (too small), zu eng (too tight), zu teuer (too expensive).", "zu = хэтэрхий: zu groß (хэтэрхий том), zu klein (хэтэрхий жижиг), zu eng (хэтэрхий бариу), zu teuer (хэтэрхий үнэтэй).")),
    ],
    vocabulary: [
      w("die Hose", "ди хоозэ", "trousers", "өмд"),
      w("das Hemd", "дас хэмт", "shirt", "цамц (эрэгтэй)"),
      w("die Jacke", "ди якэ", "jacket", "хүрэм"),
      w("der Pullover", "дэр пуловэр", "jumper, sweater", "ноосон цамц"),
      w("das Kleid", "дас клайт", "dress", "даашинз"),
      w("die Schuhe", "ди шуэ", "shoes", "гутал"),
      w("der Mantel", "дэр мантэль", "coat", "пальто"),
      w("die Größe", "ди грөөсэ", "size", "хэмжээ"),
      w("passen", "пассэн", "to fit", "таарах"),
    ],
    examples: [
      ex("Ich suche eine Jacke.", "их зухэ айнэ якэ", "Би хүрэм хайж байна."),
      ex("Welche Größe haben Sie?", "вэльхэ грөөсэ хаабэн зи?", "Та ямар хэмжээ өмсдөг вэ?"),
      ex("Haben Sie die Hose auch in Schwarz?", "хаабэн зи ди хоозэ аух ин шварц?", "Энэ өмд хар өнгөөр бас байна уу?"),
      ex("Der Pullover ist zu klein.", "дэр пуловэр ист цу кляйн", "Энэ ноосон цамц хэтэрхий жижиг байна."),
    ],
    quiz: quiz([
      q("q1", bi("Ich suche ___ Pullover.", "Ich suche ___ Pullover."), [bi("ein", "ein"), bi("einen", "einen"), bi("eine", "eine")], 1),
      q("q2", bi("“Хэмжээ” in German is…", "“Хэмжээ” германаар…"), [bi("die Farbe", "die Farbe"), bi("der Preis", "der Preis"), bi("die Größe", "die Größe")], 2),
      q("q3", bi("“zu groß” means…", "“zu groß” гэдэг нь…"), [bi("too big", "хэтэрхий том"), bi("very big", "их том"), bi("big enough", "хангалттай том")], 0),
    ]),
  },
);

const comparing = lesson(
  "komparativ-und-superlativ",
  bi("Bigger, cheaper, better", "Том, хямд, сайн: харьцуулах"),
  bi("Comparatives and superlatives.", "Харьцуулах ба давуулах зэрэг."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("-er and am -sten", "-er ба am -sten"),
        bi(
          "Comparative: adjective + -er. Superlative: am + adjective + -sten:\nbillig → billiger → am billigsten (cheap)\nschön → schöner → am schönsten (beautiful)\n\nShort words often take an umlaut: groß → größer → am größten, alt → älter → am ältesten, jung → jünger → am jüngsten.\n\nIrregular: gut → besser → am besten, viel → mehr → am meisten, gern → lieber → am liebsten. teuer → teurer → am teuersten.",
          "Харьцуулах зэрэг: тэмдэг нэр + -er. Давуулах зэрэг: am + тэмдэг нэр + -sten:\nbillig → billiger → am billigsten (хямд)\nschön → schöner → am schönsten (гоё)\n\nБогино үгс ихэвчлэн умлаут авна: groß → größer → am größten (том), alt → älter → am ältesten (хөгшин), jung → jünger → am jüngsten (залуу).\n\nДүрмийн бус: gut → besser → am besten (сайн), viel → mehr → am meisten (их), gern → lieber → am liebsten (дуртай). teuer → teurer → am teuersten (үнэтэй).",
        ),
      ),
      text(
        bi("als and so … wie", "als ба so … wie"),
        bi(
          "Different: comparative + als (than): Die Jacke ist billiger als der Mantel.\nThe same: so + adjective + wie (as … as): Mein Bruder ist so groß wie ich.",
          "Ялгаатай бол: харьцуулах зэрэг + als (…-аас): Die Jacke ist billiger als der Mantel (Хүрэм пальтоноос хямд).\nАдил бол: so + тэмдэг нэр + wie (…-тай адил): Mein Bruder ist so groß wie ich (Миний ах над шиг өндөр).",
        ),
      ),
    ],
    vocabulary: [
      w("billig", "биллих", "cheap", "хямд"),
      w("teuer", "тойэр", "expensive", "үнэтэй"),
      w("billiger", "биллигэр", "cheaper", "илүү хямд"),
      w("größer", "грөөсэр", "bigger", "илүү том"),
      w("besser", "бэссэр", "better", "илүү сайн"),
      w("am besten", "ам бэстэн", "the best", "хамгийн сайн"),
      w("als", "альс", "than", "…-аас (илүү)"),
      w("so … wie", "зо … ви", "as … as", "…-тай адил"),
    ],
    examples: [
      ex("Die Jacke ist billiger als der Mantel.", "ди якэ ист биллигэр альс дэр мантэль", "Хүрэм пальтоноос хямд."),
      ex("Berlin ist größer als München.", "бэрлин ист грөөсэр альс мюнхэн", "Берлин Мюнхенээс том."),
      ex("Dieses Hemd ist am schönsten.", "дийзэс хэмт ист ам шөөнстэн", "Энэ цамц хамгийн гоё нь."),
      ex("Mein Bruder ist so groß wie ich.", "майн бруудэр ист зо гроос ви их", "Миний ах над шиг өндөр."),
    ],
    quiz: quiz([
      q("q1", bi("Comparative of “gut”?", "“gut”-ийн харьцуулах зэрэг?"), [bi("guter", "guter"), bi("besser", "besser"), bi("am besten", "am besten")], 1),
      q("q2", bi("Berlin ist größer ___ Bonn.", "Berlin ist größer ___ Bonn."), [bi("als", "als"), bi("wie", "wie"), bi("dann", "dann")], 0),
      q("q3", bi("Superlative of “teuer”?", "“teuer”-ийн давуулах зэрэг?"), [bi("teurer", "teurer"), bi("am teuerten", "am teuerten"), bi("am teuersten", "am teuersten")], 2),
      q("q4", bi("Comparative of “alt”?", "“alt”-ийн харьцуулах зэрэг?"), [bi("alter", "alter"), bi("älter", "älter"), bi("mehr alt", "mehr alt")], 1),
    ]),
  },
);

const atTheShop = lesson(
  "im-geschaeft",
  bi("At the shop", "Дэлгүүрт"),
  bi("Asking, trying on and exchanging.", "Асуух, өмсөж үзэх, солиулах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Useful phrases", "Хэрэгтэй хэллэгүүд"),
        bi(
          "Seller: Kann ich Ihnen helfen? (Can I help you?) – You: Danke, ich schaue nur (Thanks, I'm just looking).\nKann ich das anprobieren? (Can I try it on?) Wo ist die Umkleidekabine? (Where is the fitting room?)\nDie Hose passt (nicht). (The trousers fit / don't fit.)\nIch möchte die Schuhe umtauschen (exchange) / zurückgeben (return). Keep the Kassenbon (receipt)!",
          "Худалдагч: Kann ich Ihnen helfen? (Танд туслах уу?) – Та: Danke, ich schaue nur (Баярлалаа, зүгээр үзэж байна).\nKann ich das anprobieren? (Үүнийг өмсөж үзэж болох уу?) Wo ist die Umkleidekabine? (Хувцас солих өрөө хаана байна?)\nDie Hose passt (nicht). (Өмд таарч байна / таарахгүй байна.)\nIch möchte die Schuhe umtauschen (солиулах) / zurückgeben (буцаах). Кассын баримтаа (Kassenbon) хадгалаарай!",
        ),
      ),
      text(
        bi("Ich nehme ihn / sie / es", "Ich nehme ihn / sie / es"),
        bi(
          "To say “I'll take it”, the pronoun follows the gender of the item (accusative): der Pullover → Ich nehme ihn. die Jacke → Ich nehme sie. das Hemd → Ich nehme es. die Schuhe (plural) → Ich nehme sie.\n\nSeparable verbs again: Ich probiere die Jacke an. But with a modal: Kann ich die Jacke anprobieren?",
          "“Би үүнийг авъя” гэхэд төлөөний үг нь тухайн юмны хүйсийг дагана (заахын тийн ялгал): der Pullover → Ich nehme ihn. die Jacke → Ich nehme sie. das Hemd → Ich nehme es. die Schuhe (олон тоо) → Ich nehme sie.\n\nСалдаг үйл үг дахин: Ich probiere die Jacke an. Модаль үйл үгтэй бол: Kann ich die Jacke anprobieren?",
        ),
      ),
    ],
    vocabulary: [
      w("Kann ich Ihnen helfen?", "кан их иинэн хэльфэн?", "Can I help you?", "Танд туслах уу?"),
      w("Ich schaue nur.", "их шауэ нуур", "I'm just looking.", "Зүгээр үзэж байна."),
      w("anprobieren", "анпробийрэн", "to try on", "өмсөж үзэх"),
      w("die Umkleidekabine", "ди умклайдэкабийнэ", "fitting room", "хувцас солих өрөө"),
      w("umtauschen", "умтаушэн", "to exchange", "солиулах"),
      w("zurückgeben", "цурюкгээбэн", "to give back, return", "буцааж өгөх"),
      w("Ich nehme ihn.", "их нээмэ иин", "I'll take it (der-word).", "Би үүнийг авъя."),
      w("der Kassenbon", "дэр кассэнбон", "receipt", "кассын баримт"),
    ],
    examples: [
      ex("Kann ich die Jacke anprobieren?", "кан их ди якэ анпробийрэн?", "Энэ хүрмийг өмсөж үзэж болох уу?"),
      ex("Die Hose passt nicht.", "ди хоозэ паст нихт", "Өмд таарахгүй байна."),
      ex("Ich möchte die Schuhe umtauschen.", "их мөхтэ ди шуэ умтаушэн", "Би энэ гутлаа солиулмаар байна."),
      ex("Der Pullover ist schön. Ich nehme ihn.", "дэр пуловэр ист шөөн. их нээмэ иин", "Энэ ноосон цамц гоё юм. Би авъя."),
    ],
    quiz: quiz([
      q("q1", bi("“Зүгээр үзэж байна” is: Ich ___ nur.", "“Зүгээр үзэж байна”: Ich ___ nur."), [bi("kaufe", "kaufe"), bi("schaue", "schaue"), bi("suche", "suche")], 1),
      q("q2", bi("Der Mantel passt. Ich nehme ___.", "Der Mantel passt. Ich nehme ___."), [bi("es", "es"), bi("sie", "sie"), bi("ihn", "ihn")], 2),
      q("q3", bi("Kann ich das Kleid ___?", "Kann ich das Kleid ___?"), [bi("anprobieren", "anprobieren"), bi("probiere an", "probiere an"), bi("anprobiere", "anprobiere")], 0),
    ]),
  },
);

const paying = lesson(
  "bezahlen",
  bi("Paying", "Төлбөр төлөх"),
  bi("Cards, cash, change and receipts.", "Карт, бэлэн мөнгө, хариулт, баримт."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("At the checkout (die Kasse)", "Кассанд"),
        bi(
          "Was kostet das? (How much is it?) – Das macht 24,50 Euro (vierundzwanzig Euro fünfzig).\nZahlen Sie bar oder mit Karte? (Cash or card?) – Bar, bitte. / Mit Karte, bitte.\nKann ich mit Karte zahlen? Brauchen Sie eine Tüte? (Do you need a bag?) Bags usually cost a little extra.\nHier ist Ihr Wechselgeld (change) und Ihr Kassenbon (receipt).",
          "Was kostet das? (Энэ ямар үнэтэй вэ?) – Das macht 24,50 Euro (Нийт 24,50 евро).\nZahlen Sie bar oder mit Karte? (Бэлнээр үү, картаар уу?) – Bar, bitte. / Mit Karte, bitte.\nKann ich mit Karte zahlen? (Картаар төлж болох уу?) Brauchen Sie eine Tüte? (Уут хэрэгтэй юу?) Уут ихэвчлэн бага зэрэг төлбөртэй.\nHier ist Ihr Wechselgeld (хариулт) und Ihr Kassenbon (баримт).",
        ),
      ),
      note(bi("Germany and Austria use the euro; Switzerland uses the Swiss franc (CHF, Franken). In Germany cash is still common, so carry some, especially in small cafés and bakeries.", "Герман, Австри евро хэрэглэдэг; Швейцарь швейцарь франк (CHF, Franken) хэрэглэдэг. Германд бэлэн мөнгө түгээмэл хэвээр тул жижиг кафе, талх нарийн боовны дэлгүүрт бэлэн мөнгөтэй явбал зүгээр.")),
    ],
    vocabulary: [
      w("die Kasse", "ди кассэ", "checkout, till", "касс"),
      w("bar zahlen", "баар цаален", "to pay in cash", "бэлнээр төлөх"),
      w("mit Karte", "мит картэ", "by card", "картаар"),
      w("Das macht…", "дас махт", "That comes to…", "Нийт … болно"),
      w("das Wechselgeld", "дас вэксэльгэлт", "change (money back)", "хариулт мөнгө"),
      w("die Tüte", "ди тюүтэ", "bag", "уут"),
      w("das Angebot", "дас ангэбоот", "special offer", "хямдрал, санал"),
      w("der Franken", "дэр франкэн", "Swiss franc", "швейцарь франк"),
    ],
    examples: [
      ex("Das macht 24,50 Euro.", "дас махт фийрунтцванцих ойро фюнфцих", "Нийт 24,50 евро болно."),
      ex("Kann ich mit Karte zahlen?", "кан их мит картэ цаален?", "Картаар төлж болох уу?"),
      ex("Brauchen Sie eine Tüte?", "браухэн зи айнэ тюүтэ?", "Танд уут хэрэгтэй юу?"),
      ex("Ich zahle bar.", "их цаалэ баар", "Би бэлнээр төлнө."),
    ],
    quiz: quiz([
      q("q1", bi("“bar zahlen” means…", "“bar zahlen” гэдэг нь…"), [bi("pay by card", "картаар төлөх"), bi("pay in cash", "бэлнээр төлөх"), bi("pay later", "дараа төлөх")], 1),
      q("q2", bi("“Кассын баримт” is…", "“Кассын баримт” нь…"), [bi("die Tüte", "die Tüte"), bi("das Wechselgeld", "das Wechselgeld"), bi("der Kassenbon", "der Kassenbon")], 2),
      q("q3", bi("Which currency is used in Switzerland?", "Швейцарьт ямар мөнгөн тэмдэгт хэрэглэдэг вэ?"), [bi("The franc", "Франк"), bi("The euro", "Евро"), bi("The mark", "Марк")], 0),
    ]),
  },
);

const present = lesson(
  "gespraech-ein-geschenk-kaufen",
  bi("Conversation: buying a present", "Яриа: бэлэг авах"),
  bi("Put it all together in a shop.", "Дэлгүүрт бүгдийг хэрэглэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Verkäuferin: Guten Tag! Kann ich Ihnen helfen?\nBat: Ja, bitte. Ich suche ein Geschenk für meine Freundin. Sie hat am Freitag Geburtstag.\nVerkäuferin: Wie wäre es mit einem Schal? Dieser Schal hier ist aus Wolle.\nBat: Der ist schön. Haben Sie ihn auch in Rot?\nVerkäuferin: Ja, hier. Der rote Schal ist etwas teurer, er kostet 35 Euro.\nBat: Kein Problem. Ich nehme ihn. Kann ich mit Karte zahlen?\nVerkäuferin: Natürlich. Soll ich ihn als Geschenk einpacken?\nBat: Ja, gern. Vielen Dank!",
          "Verkäuferin: Guten Tag! Kann ich Ihnen helfen? (Сайн байна уу! Танд туслах уу?)\nBat: Ja, bitte. Ich suche ein Geschenk für meine Freundin. Sie hat am Freitag Geburtstag. (Тийм ээ. Найз охиндоо бэлэг хайж байна. Баасан гаригт түүний төрсөн өдөр.)\nVerkäuferin: Wie wäre es mit einem Schal? Dieser Schal hier ist aus Wolle. (Ороолт ямар вэ? Энэ ороолт ноосон.)\nBat: Der ist schön. Haben Sie ihn auch in Rot? (Гоё юм. Улаан өнгөөр бас байна уу?)\nVerkäuferin: Ja, hier. Der rote Schal ist etwas teurer, er kostet 35 Euro. (Байна, энэ байна. Улаан нь арай үнэтэй, 35 евро.)\nBat: Kein Problem. Ich nehme ihn. Kann ich mit Karte zahlen? (Зүгээр. Үүнийг авъя. Картаар төлж болох уу?)\nVerkäuferin: Natürlich. Soll ich ihn als Geschenk einpacken? (Мэдээж. Бэлгийн цаасаар боож өгөх үү?)\nBat: Ja, gern. Vielen Dank! (Тийм ээ, баярлалаа!)",
        ),
      ),
      note(bi("“Wie wäre es mit…?” (How about…?) is followed by the dative: mit einem Schal, mit einer Tasche.", "“Wie wäre es mit…?” (…бол ямар вэ?) хэллэгийн дараа өгөхийн тийн ялгал орно: mit einem Schal, mit einer Tasche.")),
    ],
    vocabulary: [
      w("das Geschenk", "дас гэшэнк", "present, gift", "бэлэг"),
      w("der Geburtstag", "дэр гэбуртстаг", "birthday", "төрсөн өдөр"),
      w("der Schal", "дэр шаль", "scarf", "ороолт"),
      w("aus Wolle", "аус воллэ", "made of wool", "ноосон"),
      w("Wie wäre es mit…?", "ви вэрэ эс мит", "How about…?", "…бол ямар вэ?"),
      w("etwas teurer", "этвас тойрэр", "a bit more expensive", "арай үнэтэй"),
      w("einpacken", "айнпаккэн", "to wrap", "боох"),
      w("natürlich", "натюүрлих", "of course", "мэдээж"),
    ],
    examples: [
      ex("Ich suche ein Geschenk für meine Freundin.", "их зухэ айн гэшэнк фюүр майнэ фройндин", "Би найз охиндоо бэлэг хайж байна."),
      ex("Haben Sie ihn auch in Rot?", "хаабэн зи иин аух ин роот?", "Үүнийг улаан өнгөөр бас байна уу?"),
      ex("Soll ich ihn als Geschenk einpacken?", "золь их иин альс гэшэнк айнпаккэн?", "Бэлгийн цаасаар боож өгөх үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Who is the present for?", "Бэлэг хэнд зориулсан бэ?"), [bi("His mother", "Ээждээ"), bi("His girlfriend", "Найз охиндоо"), bi("A colleague", "Хамт ажилладаг хүндээ")], 1),
      q("q2", bi("How much is the red scarf?", "Улаан ороолт ямар үнэтэй вэ?"), [bi("25 euros", "25 евро"), bi("53 euros", "53 евро"), bi("35 euros", "35 евро")], 2),
      q("q3", bi("“einpacken” means…", "“einpacken” гэдэг нь…"), [bi("to wrap", "боох"), bi("to pay", "төлөх"), bi("to return", "буцаах")], 0),
    ]),
  },
);

/* ───────────── Module 4: Health and the body ───────────── */

const body = lesson(
  "der-koerper",
  bi("The body", "Хүний бие"),
  bi("Words for the body and face, with their articles and plurals.", "Бие, нүүрний үгс, хүйс ба олон тоотой нь."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Learn the article with the word", "Үгийг хүйстэй нь цээжил"),
        bi(
          "der Kopf (head), das Gesicht (face), das Auge (eye), das Ohr (ear), die Nase (nose), der Mund (mouth), der Zahn (tooth), der Hals (neck, throat), der Arm (arm), die Hand (hand), der Bauch (stomach, belly), der Rücken (back), das Bein (leg), der Fuß (foot).\n\nUseful plurals: die Augen, die Ohren, die Zähne, die Hände, die Beine, die Füße.",
          "der Kopf (толгой), das Gesicht (нүүр), das Auge (нүд), das Ohr (чих), die Nase (хамар), der Mund (ам), der Zahn (шүд), der Hals (хүзүү, хоолой), der Arm (гар, бугуйнаас дээш), die Hand (гар, сарвуу), der Bauch (гэдэс), der Rücken (нуруу), das Bein (хөл), der Fuß (хөлийн тавхай).\n\nХэрэгтэй олон тоо: die Augen, die Ohren, die Zähne, die Hände, die Beine, die Füße.",
        ),
      ),
    ],
    vocabulary: [
      w("der Kopf", "дэр копф", "head", "толгой"),
      w("das Auge", "дас аугэ", "eye", "нүд"),
      w("das Ohr", "дас оор", "ear", "чих"),
      w("die Nase", "ди наазэ", "nose", "хамар"),
      w("der Mund", "дэр мунт", "mouth", "ам"),
      w("der Zahn", "дэр цаан", "tooth", "шүд"),
      w("der Hals", "дэр хальс", "neck, throat", "хүзүү, хоолой"),
      w("der Bauch", "дэр баух", "stomach, belly", "гэдэс"),
      w("der Rücken", "дэр рюкэн", "back", "нуруу"),
      w("das Bein", "дас байн", "leg", "хөл"),
    ],
    examples: [
      ex("Ich habe blaue Augen.", "их хаабэ блауэ аугэн", "Би цэнхэр нүдтэй."),
      ex("Er hat lange Beine.", "эр хат ланэ байнэ", "Тэр урт хөлтэй."),
      ex("Meine Hände sind kalt.", "майнэ хэндэ зинт кальт", "Миний гар хүйтэн байна."),
      ex("Das Baby hat schon zwei Zähne.", "дас бэйби хат шоон цвай цээнэ", "Нялх хүүхэд аль хэдийн хоёр шүдтэй болсон."),
    ],
    quiz: quiz([
      q("q1", bi("“Толгой” in German is…", "“Толгой” германаар…"), [bi("der Kopf", "der Kopf"), bi("der Bauch", "der Bauch"), bi("der Fuß", "der Fuß")], 0),
      q("q2", bi("Plural of “der Zahn”?", "“der Zahn”-ийн олон тоо?"), [bi("die Zahns", "die Zahns"), bi("die Zähne", "die Zähne"), bi("die Zahnen", "die Zahnen")], 1),
      q("q3", bi("“der Rücken” means…", "“der Rücken” гэдэг нь…"), [bi("the knee", "өвдөг"), bi("the stomach", "гэдэс"), bi("the back", "нуруу")], 2),
    ]),
  },
);

const whatHurts = lesson(
  "was-tut-weh",
  bi("What hurts? Mir tut … weh", "Хаана өвдөж байна? Mir tut … weh"),
  bi("Say how you feel, with the dative pronouns.", "Биеийн байдлаа өгөхийн тийн төлөөний үгээр хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Two ways to say it hurts", "Өвдөж байгааг хэлэх хоёр арга"),
        bi(
          "1. Mir tut der Kopf weh (My head hurts). Plural: Mir tun die Füße weh. The person is in the DATIVE: mir (to me), dir (to you), ihm (to him), ihr (to her), uns, euch, ihnen / Ihnen.\n2. With -schmerzen: Ich habe Kopfschmerzen (headache), Bauchschmerzen (stomach ache), Halsschmerzen (sore throat), Rückenschmerzen (back pain), Zahnschmerzen (toothache).",
          "1. Mir tut der Kopf weh (Миний толгой өвдөж байна). Олон тоо: Mir tun die Füße weh (Хөл минь өвдөж байна). Хүн нь ӨГӨХИЙН тийн ялгалд: mir (надад), dir (чамд), ihm (түүнд, эр), ihr (түүнд, эм), uns, euch, ihnen / Ihnen.\n2. -schmerzen-тэй: Ich habe Kopfschmerzen (толгой өвдөх), Bauchschmerzen (гэдэс өвдөх), Halsschmerzen (хоолой өвдөх), Rückenschmerzen (нуруу өвдөх), Zahnschmerzen (шүд өвдөх).",
        ),
      ),
      text(
        bi("Other symptoms", "Бусад шинж тэмдэг"),
        bi(
          "Ich habe Fieber (a temperature), Husten (a cough), Schnupfen (a runny nose). Ich bin erkältet (I have a cold). Mir ist schlecht (I feel sick). Mir ist kalt (I'm cold).\nThe doctor asks: Was fehlt Ihnen? / Wie geht es Ihnen? To someone who is ill, say: Gute Besserung! (Get well soon!)",
          "Ich habe Fieber (халуунтай), Husten (ханиалгатай), Schnupfen (нус гоожиж байна). Ich bin erkältet (Би ханиад хүрсэн). Mir ist schlecht (Дотор муухайрч байна). Mir ist kalt (Би даарч байна).\nЭмч: Was fehlt Ihnen? / Wie geht es Ihnen? гэж асууна. Өвчтэй хүнд: Gute Besserung! (Эдгэрээрэй!) гэж хэлнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("wehtun", "вээтуун", "to hurt", "өвдөх"),
      w("die Kopfschmerzen", "ди копфшмэрцэн", "headache", "толгойн өвчин"),
      w("das Fieber", "дас фийбэр", "fever, temperature", "халуун"),
      w("der Husten", "дэр хуустэн", "cough", "ханиалга"),
      w("der Schnupfen", "дэр шнупфэн", "runny nose, cold", "нус, ханиад"),
      w("erkältet", "эркэльтэт", "having a cold", "ханиад хүрсэн"),
      w("Mir ist schlecht.", "мир ист шлэхт", "I feel sick.", "Дотор муухайрч байна."),
      w("Gute Besserung!", "гуутэ бэссэрун", "Get well soon!", "Эдгэрээрэй!"),
    ],
    examples: [
      ex("Mir tut der Bauch weh.", "мир тут дэр баух вээ", "Миний гэдэс өвдөж байна."),
      ex("Tut dir der Rücken weh?", "тут дир дэр рюкэн вээ?", "Нуруу чинь өвдөж байна уу?"),
      ex("Ich habe Fieber und Husten.", "их хаабэ фийбэр унт хуустэн", "Би халуунтай, бас ханиалгаж байна."),
      ex("Ich bin erkältet.", "их бин эркэльтэт", "Би ханиад хүрсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Mir ___ die Füße weh.", "Mir ___ die Füße weh."), [bi("tut", "tut"), bi("tun", "tun"), bi("tust", "tust")], 1),
      q("q2", bi("The dative of “ich” is…", "“ich”-ийн өгөхийн тийн ялгал…"), [bi("mich", "mich"), bi("mein", "mein"), bi("mir", "mir")], 2),
      q("q3", bi("“Gute Besserung!” means…", "“Gute Besserung!” гэдэг нь…"), [bi("Get well soon!", "Эдгэрээрэй!"), bi("Good luck!", "Амжилт хүсье!"), bi("Enjoy your meal!", "Сайхан хооллоорой!")], 0),
    ]),
  },
);

const pharmacy = lesson(
  "in-der-apotheke",
  bi("At the pharmacy: sollen", "Эмийн санд: sollen"),
  bi("Ask for medicine and understand instructions.", "Эм асууж, заавар ойлгох."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("In the Apotheke", "Эмийн санд (die Apotheke)"),
        bi(
          "Look for the red “A” sign. Ich brauche etwas gegen Kopfschmerzen (I need something for a headache). Haben Sie etwas gegen Husten?\nForms: die Tablette (tablet), die Tropfen (drops), die Salbe (ointment), der Hustensaft (cough syrup).\nInstructions: Nehmen Sie dreimal täglich eine Tablette nach dem Essen (Take one tablet three times a day after meals).\nSome medicines need a prescription (das Rezept); others are rezeptfrei (over the counter). Note: das Rezept also means a cooking recipe.",
          "Улаан “A” тэмдгийг хайгаарай. Ich brauche etwas gegen Kopfschmerzen (Надад толгойн өвчний эм хэрэгтэй). Haben Sie etwas gegen Husten? (Ханиалгын эм байна уу?)\nХэлбэр: die Tablette (шахмал), die Tropfen (дусал), die Salbe (тос), der Hustensaft (ханиалгын сироп).\nЗаавар: Nehmen Sie dreimal täglich eine Tablette nach dem Essen (Өдөрт гурван удаа хоолны дараа нэг шахмал ууна уу).\nЗарим эмэнд эмчийн жор (das Rezept) хэрэгтэй, заримыг нь жоргүй (rezeptfrei) авна. Анхаар: das Rezept нь бас хоолны жор гэсэн утгатай.",
        ),
      ),
      text(
        bi("sollen: advice from someone else", "sollen: бусдын зөвлөгөө, даалгавар"),
        bi(
          "sollen = should, be supposed to (because someone says so): ich soll, du sollst, er/sie/es soll, wir sollen, ihr sollt, sie/Sie sollen.\nDer Arzt sagt, ich soll viel trinken (The doctor says I should drink a lot). Was soll ich tun? (What should I do?)",
          "sollen = …-х ёстой (хэн нэгэн хэлсэн учраас): ich soll, du sollst, er/sie/es soll, wir sollen, ihr sollt, sie/Sie sollen.\nDer Arzt sagt, ich soll viel trinken (Эмч намайг их шингэн уу гэсэн). Was soll ich tun? (Би юу хийх ёстой вэ?)",
        ),
      ),
    ],
    vocabulary: [
      w("die Apotheke", "ди апотээкэ", "pharmacy", "эмийн сан"),
      w("die Tablette", "ди таблэттэ", "tablet, pill", "шахмал эм"),
      w("die Tropfen", "ди тропфэн", "drops", "дусал"),
      w("die Salbe", "ди зальбэ", "ointment", "тос, түрхлэг"),
      w("der Hustensaft", "дэр хуустэнзафт", "cough syrup", "ханиалгын сироп"),
      w("das Rezept", "дас рэцэпт", "prescription; recipe", "эмчийн жор; хоолны жор"),
      w("gegen", "гээгэн", "against, for (an illness)", "…-ын эсрэг"),
      w("dreimal täglich", "драймаль тээклих", "three times a day", "өдөрт гурван удаа"),
      w("sollen", "золлэн", "should, be supposed to", "…-х ёстой"),
    ],
    examples: [
      ex("Haben Sie etwas gegen Kopfschmerzen?", "хаабэн зи этвас гээгэн копфшмэрцэн?", "Толгойн өвчний эм байна уу?"),
      ex("Nehmen Sie dreimal täglich eine Tablette.", "нээмэн зи драймаль тээклих айнэ таблэттэ", "Өдөрт гурван удаа нэг шахмал ууна уу."),
      ex("Ich soll viel Wasser trinken.", "их золь фийль вассэр тринкэн", "Би их ус уух ёстой (гэж эмч хэлсэн)."),
      ex("Das Medikament ist rezeptfrei.", "дас мэдикамэнт ист рэцэптфрай", "Энэ эмийг жоргүй авч болно."),
    ],
    quiz: quiz([
      q("q1", bi("Haben Sie etwas ___ Husten?", "Haben Sie etwas ___ Husten?"), [bi("gegen", "gegen"), bi("mit", "mit"), bi("von", "von")], 0),
      q("q2", bi("er ___ (sollen)", "er ___ (sollen)"), [bi("sollt", "sollt"), bi("sollst", "sollst"), bi("soll", "soll")], 2),
      q("q3", bi("At the pharmacy, “das Rezept” is…", "Эмийн санд “das Rezept” нь…"), [bi("a receipt", "кассын баримт"), bi("a prescription", "эмчийн жор"), bi("a tablet", "шахмал эм")], 1),
    ]),
  },
);

const emergencies = lesson(
  "notfaelle",
  bi("Emergencies and the imperative", "Яаралтай тусламж ба тушаах хэлбэр"),
  bi("Ask for help and give short instructions.", "Тусламж хүсэж, богино заавар өгөх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Emergency numbers", "Яаралтай дугаарууд"),
        bi(
          "112: ambulance and fire brigade in Germany (and all of the EU). 110: police in Germany. In Austria: police 133, ambulance 144. In Switzerland: police 117, ambulance 144. Calling 112 works everywhere in Europe.\n\nHilfe! (Help!) Rufen Sie einen Krankenwagen! (Call an ambulance!) Ich hatte einen Unfall (I've had an accident). Wo ist das nächste Krankenhaus? Ich habe meinen Pass verloren (I've lost my passport).",
          "112: Германд (болон ЕХ-ны бүх оронд) түргэн тусламж, гал команд. 110: Германы цагдаа. Австрид: цагдаа 133, түргэн 144. Швейцарьт: цагдаа 117, түргэн 144. 112 Европын хаана ч ажилладаг.\n\nHilfe! (Туслаарай!) Rufen Sie einen Krankenwagen! (Түргэн тусламж дуудаарай!) Ich hatte einen Unfall (Би осолд орсон). Wo ist das nächste Krankenhaus? (Хамгийн ойрын эмнэлэг хаана байна?) Ich habe meinen Pass verloren (Би паспортоо гээчихсэн).",
        ),
      ),
      text(
        bi("The imperative", "Тушаах хэлбэр (Imperativ)"),
        bi(
          "Sie (polite): verb first + Sie: Rufen Sie die Polizei! Kommen Sie schnell!\ndu: the du-form without -st and without du: kommen → Komm!, rufen → Ruf!, warten → Warte! Verbs with e → i keep it: helfen → Hilf!, nehmen → Nimm! But no umlaut: fahren → Fahr!\nihr: the ihr-form without ihr: Kommt! Wartet!\nsein: Sei ruhig! (du) / Seien Sie ruhig! (Sie). Add bitte to sound polite.",
          "Sie (эелдэг): үйл үг эхэнд + Sie: Rufen Sie die Polizei! (Цагдаа дуудаарай!) Kommen Sie schnell! (Хурдан ирээрэй!)\ndu: du-гийн хэлбэрээс -st болон du-г хасна: kommen → Komm!, rufen → Ruf!, warten → Warte! e → i болдог үйл үг хэвээрээ: helfen → Hilf!, nehmen → Nimm! Харин умлаут авахгүй: fahren → Fahr!\nihr: ihr-ийн хэлбэр, ihr-гүй: Kommt! Wartet!\nsein: Sei ruhig! (du) / Seien Sie ruhig! (Sie). Эелдэг болгохын тулд bitte нэмээрэй.",
        ),
      ),
    ],
    vocabulary: [
      w("Hilfe!", "хильфэ", "Help!", "Туслаарай!"),
      w("der Notruf", "дэр ноотруф", "emergency call/number", "яаралтай дуудлага"),
      w("der Krankenwagen", "дэр кранкэнвааген", "ambulance", "түргэн тусламжийн машин"),
      w("die Polizei", "ди полицай", "police", "цагдаа"),
      w("das Krankenhaus", "дас кранкэнхаус", "hospital", "эмнэлэг"),
      w("der Unfall", "дэр унфаль", "accident", "осол"),
      w("verloren", "фэрлоорэн", "lost", "гээсэн"),
      w("Vorsicht!", "форзихт", "Careful!", "Болгоомжтой!"),
      w("schnell", "шнэль", "quick, quickly", "хурдан"),
    ],
    examples: [
      ex("Hilfe! Rufen Sie einen Krankenwagen!", "хильфэ! руфэн зи айнэн кранкэнвааген!", "Туслаарай! Түргэн тусламж дуудаарай!"),
      ex("Wo ist das nächste Krankenhaus?", "во ист дас нэхстэ кранкэнхаус?", "Хамгийн ойрын эмнэлэг хаана байна?"),
      ex("Ich habe meinen Pass verloren.", "их хаабэ майнэн пас фэрлоорэн", "Би паспортоо гээчихсэн."),
      ex("Ruf die Polizei!", "рууф ди полицай!", "Цагдаа дууд!"),
      ex("Warte hier, bitte!", "вартэ хийр, биттэ!", "Энд хүлээж байгаарай!"),
    ],
    quiz: quiz([
      q("q1", bi("The ambulance number in Germany is…", "Германд түргэн тусламжийн дугаар…"), [bi("110", "110"), bi("112", "112"), bi("911", "911")], 1),
      q("q2", bi("The du-imperative of “helfen”?", "“helfen”-ийн du-гийн тушаах хэлбэр?"), [bi("Helf!", "Helf!"), bi("Hilfst!", "Hilfst!"), bi("Hilf!", "Hilf!")], 2),
      q("q3", bi("Which is the polite (Sie) imperative?", "Аль нь эелдэг (Sie) тушаах хэлбэр вэ?"), [bi("Rufen Sie die Polizei!", "Rufen Sie die Polizei!"), bi("Rufst du die Polizei!", "Rufst du die Polizei!"), bi("Ruf Sie die Polizei!", "Ruf Sie die Polizei!")], 0),
      q("q4", bi("“das Krankenhaus” is…", "“das Krankenhaus” нь…"), [bi("a pharmacy", "эмийн сан"), bi("a hospital", "эмнэлэг"), bi("a police station", "цагдаагийн газар")], 1),
    ]),
  },
);

const doctor = lesson(
  "gespraech-beim-arzt",
  bi("Conversation: at the doctor", "Яриа: эмчид"),
  bi("Symptoms and advice, with müssen and sollen.", "Шинж тэмдэг, зөвлөгөө: müssen ба sollen."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("müssen: must, have to", "müssen: заавал …-х ёстой"),
        bi(
          "ich muss, du musst, er/sie/es muss, wir müssen, ihr müsst, sie/Sie müssen.\nSie müssen im Bett bleiben (You must stay in bed).\nCareful: nicht müssen = don't have to: Sie müssen nicht kommen (You don't need to come). “Must not” is nicht dürfen: Sie dürfen nicht rauchen (You must not smoke).",
          "ich muss, du musst, er/sie/es muss, wir müssen, ihr müsst, sie/Sie müssen.\nSie müssen im Bett bleiben (Та хэвтрийн дэглэм барих ёстой).\nАнхаар: nicht müssen = …-х шаардлагагүй: Sie müssen nicht kommen (Та ирэх шаардлагагүй). “…-ж болохгүй” бол nicht dürfen: Sie dürfen nicht rauchen (Та тамхи татаж болохгүй).",
        ),
      ),
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Ärztin: Guten Tag, Frau Batbayar. Was fehlt Ihnen?\nSaraa: Guten Tag. Ich habe seit drei Tagen Halsschmerzen und Fieber.\nÄrztin: Haben Sie auch Husten?\nSaraa: Ja, ein bisschen. Und mir tut der Kopf weh.\nÄrztin: Machen Sie bitte den Mund auf. … Ja, der Hals ist rot. Sie haben eine Erkältung.\nSaraa: Muss ich Antibiotika nehmen?\nÄrztin: Nein, das ist nicht nötig. Sie sollen viel Tee trinken und im Bett bleiben. Hier ist ein Rezept für einen Hustensaft.\nSaraa: Kann ich morgen arbeiten?\nÄrztin: Nein, Sie müssen drei Tage zu Hause bleiben. Ich schreibe Sie krank. Gute Besserung!\nSaraa: Danke schön. Auf Wiedersehen!",
          "Ärztin: Guten Tag, Frau Batbayar. Was fehlt Ihnen? (Сайн байна уу. Танд юу болов?)\nSaraa: Guten Tag. Ich habe seit drei Tagen Halsschmerzen und Fieber. (Гурван өдөр хоолой өвдөж, халуурч байна.)\nÄrztin: Haben Sie auch Husten? (Бас ханиалгаж байна уу?)\nSaraa: Ja, ein bisschen. Und mir tut der Kopf weh. (Бага зэрэг. Бас толгой өвдөж байна.)\nÄrztin: Machen Sie bitte den Mund auf. … Ja, der Hals ist rot. Sie haben eine Erkältung. (Амаа ангайгаарай. … Хоолой улайсан байна. Та ханиад хүрсэн байна.)\nSaraa: Muss ich Antibiotika nehmen? (Антибиотик уух ёстой юу?)\nÄrztin: Nein, das ist nicht nötig. Sie sollen viel Tee trinken und im Bett bleiben. Hier ist ein Rezept für einen Hustensaft. (Үгүй, шаардлагагүй. Их цай ууж, хэвтэх хэрэгтэй. Ханиалгын сиропны жор энэ байна.)\nSaraa: Kann ich morgen arbeiten? (Маргааш ажиллаж болох уу?)\nÄrztin: Nein, Sie müssen drei Tage zu Hause bleiben. Ich schreibe Sie krank. Gute Besserung! (Үгүй, гурав хоног гэртээ байх ёстой. Өвчний чөлөөний бичиг бичиж өгье. Эдгэрээрэй!)\nSaraa: Danke schön. Auf Wiedersehen! (Баярлалаа. Баяртай!)",
        ),
      ),
      note(bi("In Germany you need a doctor's note (Krankschreibung) if you are off work for more than three calendar days; many employers ask for it earlier.", "Германд гурваас дээш хоног ажлаасаа өвчнөөр чөлөө авбал эмчийн бичиг (Krankschreibung) хэрэгтэй; олон ажил олгогч эрт шаарддаг.")),
    ],
    vocabulary: [
      w("Was fehlt Ihnen?", "вас фээлт иинэн?", "What's wrong with you?", "Танд юу болов?"),
      w("seit drei Tagen", "зайт драй тааген", "for three days (until now)", "гурван өдрийн турш"),
      w("die Erkältung", "ди эркэльтун", "cold (illness)", "ханиад"),
      w("müssen", "мюссэн", "must, to have to", "заавал …-х ёстой"),
      w("den Mund aufmachen", "дэн мунт ауфмахэн", "to open one's mouth", "амаа ангайх"),
      w("nötig", "нөөтих", "necessary", "шаардлагатай"),
      w("krankschreiben", "кранкшрайбэн", "to sign someone off sick", "өвчний чөлөө бичиж өгөх"),
      w("die Praxis", "ди праксис", "doctor's practice", "эмчийн кабинет"),
    ],
    examples: [
      ex("Ich habe seit drei Tagen Fieber.", "их хаабэ зайт драй тааген фийбэр", "Би гурван өдөр халуурч байна."),
      ex("Sie müssen im Bett bleiben.", "зи мюссэн им бэт блайбэн", "Та хэвтрийн дэглэм барих ёстой."),
      ex("Sie müssen nicht kommen.", "зи мюссэн нихт коммэн", "Та ирэх шаардлагагүй."),
    ],
    quiz: quiz([
      q("q1", bi("How long has Saraa been ill?", "Сараа хэр удаан өвчтэй байна вэ?"), [bi("Two days", "Хоёр өдөр"), bi("Three days", "Гурван өдөр"), bi("A week", "Нэг долоо хоног")], 1),
      q("q2", bi("What should Saraa do?", "Сараа юу хийх ёстой вэ?"), [bi("Go to work", "Ажилдаа явах"), bi("Take antibiotics", "Антибиотик уух"), bi("Drink tea and stay in bed", "Цай ууж, хэвтэх")], 2),
      q("q3", bi("“Sie müssen nicht kommen” means…", "“Sie müssen nicht kommen” гэдэг нь…"), [bi("You don't have to come", "Та ирэх шаардлагагүй"), bi("You must not come", "Та ирж болохгүй"), bi("You can't come", "Та ирж чадахгүй")], 0),
    ]),
  },
);

/* ───────────── Module 5: Travel and transport ───────────── */

const gettingAround = lesson(
  "unterwegs-in-der-stadt",
  bi("Getting around: mit + dative", "Хотод зорчих: mit + өгөхийн тийн ялгал"),
  bi("Bus, U-Bahn, tram and train.", "Автобус, метро, трамвай, галт тэрэг."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("mit dem Bus, mit der U-Bahn", "mit dem Bus, mit der U-Bahn"),
        bi(
          "To say how you travel, use mit + the DATIVE. The dative articles: der → dem, das → dem, die → der, plural die → den (+ -n on the noun).\nmit dem Bus, mit dem Zug, mit dem Auto, mit dem Fahrrad, mit dem Taxi, mit der U-Bahn (underground), mit der S-Bahn (suburban train), mit der Straßenbahn (tram).\nOn foot is different: zu Fuß. Ich gehe zu Fuß.",
          "Юугаар явж байгаагаа хэлэхэд mit + ӨГӨХИЙН тийн ялгал хэрэглэнэ. Өгөхийн тийн ялгалын тодорхой гишүүн: der → dem, das → dem, die → der, олон тоо die → den (+ нэр үгэнд -n).\nmit dem Bus (автобусаар), mit dem Zug (галт тэргээр), mit dem Auto (машинаар), mit dem Fahrrad (дугуйгаар), mit dem Taxi, mit der U-Bahn (метрогоор), mit der S-Bahn (хотын галт тэргээр), mit der Straßenbahn (трамвайгаар).\nЯвганаар бол өөр: zu Fuß. Ich gehe zu Fuß.",
        ),
      ),
      text(
        bi("Getting on, off and changing", "Суух, буух, солих"),
        bi(
          "einsteigen (get on), aussteigen (get off), umsteigen (change): all separable. Wo muss ich aussteigen? (Where do I get off?) Sie müssen am Hauptbahnhof umsteigen (You have to change at the main station). Die Haltestelle = bus/tram stop.",
          "einsteigen (суух), aussteigen (буух), umsteigen (солих): бүгд салдаг үйл үг. Wo muss ich aussteigen? (Би хаана буух ёстой вэ?) Sie müssen am Hauptbahnhof umsteigen (Та төв вокзал дээр солих ёстой). Die Haltestelle = автобус, трамвайн буудал.",
        ),
      ),
    ],
    vocabulary: [
      w("der Bus", "дэр бус", "bus", "автобус"),
      w("die U-Bahn", "ди уу-баан", "underground, metro", "метро"),
      w("die Straßenbahn", "ди штраасэнбаан", "tram", "трамвай"),
      w("der Zug", "дэр цуук", "train", "галт тэрэг"),
      w("das Fahrrad", "дас фааррат", "bicycle", "дугуй"),
      w("zu Fuß", "цу фуус", "on foot", "явганаар"),
      w("die Haltestelle", "ди хальтэштэллэ", "stop (bus, tram)", "буудал"),
      w("umsteigen", "умштайгэн", "to change (trains)", "солиж суух"),
      w("aussteigen", "аусштайгэн", "to get off", "буух"),
    ],
    examples: [
      ex("Ich fahre mit dem Bus zur Arbeit.", "их фаарэ мит дэм бус цур арбайт", "Би ажилдаа автобусаар явдаг."),
      ex("In Berlin fahre ich oft mit der U-Bahn.", "ин бэрлин фаарэ их офт мит дэр уу-баан", "Берлинд би ихэвчлэн метрогоор явдаг."),
      ex("Wir gehen zu Fuß.", "вир гээн цу фуус", "Бид явганаар явна."),
      ex("Wo ist die nächste Haltestelle?", "во ист ди нэхстэ хальтэштэллэ?", "Хамгийн ойрын буудал хаана байна?"),
      ex("Sie müssen am Hauptbahnhof umsteigen.", "зи мюссэн ам хауптбаанхоф умштайгэн", "Та төв вокзал дээр солих ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("Ich fahre mit ___ Zug.", "Ich fahre mit ___ Zug."), [bi("den", "den"), bi("dem", "dem"), bi("der", "der")], 1),
      q("q2", bi("Ich fahre mit ___ Straßenbahn.", "Ich fahre mit ___ Straßenbahn."), [bi("der", "der"), bi("die", "die"), bi("dem", "dem")], 0),
      q("q3", bi("“Явганаар” is…", "“Явганаар” нь…"), [bi("mit dem Fuß", "mit dem Fuß"), bi("mit Fuß", "mit Fuß"), bi("zu Fuß", "zu Fuß")], 2),
    ]),
  },
);

const ticket = lesson(
  "eine-fahrkarte-kaufen",
  bi("Buying a ticket", "Тасалбар авах"),
  bi("Times, platforms and delays.", "Цаг, зам (Gleis), хоцролт."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("At the ticket machine or counter", "Тасалбарын машин эсвэл кассанд"),
        bi(
          "Eine Fahrkarte nach Köln, bitte (A ticket to Cologne, please). – Einfach oder hin und zurück? (Single or return?)\nWann fährt der nächste Zug nach Frankfurt? (When is the next train to Frankfurt?) – Um 14:35 Uhr (vierzehn Uhr fünfunddreißig) von Gleis 7.\nMuss ich umsteigen? Der Zug hat zehn Minuten Verspätung (The train is ten minutes late).\nTimetables use the 24-hour clock. die Abfahrt = departure, die Ankunft = arrival.",
          "Eine Fahrkarte nach Köln, bitte (Кёльн хүртэл нэг тасалбар өгөөч). – Einfach oder hin und zurück? (Нэг талын уу, хоёр талын уу?)\nWann fährt der nächste Zug nach Frankfurt? (Франкфурт руу дараагийн галт тэрэг хэзээ явах вэ?) – Um 14:35 Uhr, 7-р замаас (Gleis 7).\nMuss ich umsteigen? (Солих хэрэгтэй юу?) Der Zug hat zehn Minuten Verspätung (Галт тэрэг арван минут хоцорч байна).\nХуваарьт 24 цагийн тооллыг хэрэглэдэг. die Abfahrt = хөдлөх цаг, die Ankunft = ирэх цаг.",
        ),
      ),
      note(bi("In many cities you must buy a ticket before you get on, and sometimes stamp it in a machine (entwerten). Travelling without a ticket (schwarzfahren) means a fine.", "Олон хотод тасалбараа суухаасаа өмнө авч, заримдаа машинд цоолуулах (entwerten) ёстой. Тасалбаргүй зорчвол (schwarzfahren) торгууль төлнө.")),
    ],
    vocabulary: [
      w("die Fahrkarte", "ди фааркартэ", "ticket", "тасалбар"),
      w("einfach", "айнфах", "single, one-way", "нэг талын"),
      w("hin und zurück", "хин унт цурюк", "return (there and back)", "хоёр талын"),
      w("das Gleis", "дас глайс", "platform, track", "зам, тавцан"),
      w("die Abfahrt", "ди апфаарт", "departure", "хөдлөх цаг"),
      w("die Ankunft", "ди анкунфт", "arrival", "ирэх цаг"),
      w("die Verspätung", "ди фэршпээтун", "delay", "хоцролт"),
      w("der Fahrkartenautomat", "дэр фааркартэнаутомаат", "ticket machine", "тасалбарын машин"),
    ],
    examples: [
      ex("Eine Fahrkarte nach Köln, bitte.", "айнэ фааркартэ нах көльн, биттэ", "Кёльн хүртэл нэг тасалбар өгөөч."),
      ex("Wann fährt der nächste Zug nach Frankfurt?", "ван фэрт дэр нэхстэ цуук нах франкфурт?", "Франкфурт руу дараагийн галт тэрэг хэзээ явах вэ?"),
      ex("Der Zug fährt von Gleis 7 ab.", "дэр цуук фэрт фон глайс зийбэн ап", "Галт тэрэг 7-р замаас хөдөлнө."),
      ex("Der Zug hat zehn Minuten Verspätung.", "дэр цуук хат цээн минуутэн фэршпээтун", "Галт тэрэг арван минут хоцорч байна."),
    ],
    quiz: quiz([
      q("q1", bi("“hin und zurück” means…", "“hin und zurück” гэдэг нь…"), [bi("single", "нэг талын"), bi("return", "хоёр талын"), bi("first class", "нэгдүгээр зэрэг")], 1),
      q("q2", bi("Der Zug fährt um 9 Uhr ___.", "Der Zug fährt um 9 Uhr ___."), [bi("ab", "ab"), bi("an", "an"), bi("um", "um")], 0),
      q("q3", bi("“die Verspätung” is…", "“die Verspätung” нь…"), [bi("a ticket", "тасалбар"), bi("a platform", "зам, тавцан"), bi("a delay", "хоцролт")], 2),
    ]),
  },
);

const askingWay = lesson(
  "nach-dem-weg-fragen",
  bi("Asking the way: zum, zur", "Зам асуух: zum, zur"),
  bi("Left, right, straight on, and zu + dative.", "Зүүн, баруун, чигээрээ, zu + өгөхийн тийн ялгал."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Wie komme ich zum …?", "Wie komme ich zum …? (…руу яаж очих вэ?)"),
        bi(
          "zu always takes the dative and usually joins with the article: zu dem → zum (der/das words), zu der → zur (die words).\nEntschuldigung, wie komme ich zum Bahnhof? (der Bahnhof) / zum Museum? (das Museum) / zur Post? (die Post)",
          "zu үргэлж өгөхийн тийн ялгал авч, гишүүнтэйгээ ихэвчлэн нийлдэг: zu dem → zum (der/das үгс), zu der → zur (die үгс).\nEntschuldigung, wie komme ich zum Bahnhof? (Уучлаарай, вокзал руу яаж очих вэ?) / zum Museum? / zur Post? (шуудан руу)",
        ),
      ),
      text(
        bi("Directions", "Чиглэл"),
        bi(
          "Gehen Sie geradeaus (Go straight on). Dann die erste Straße links / die zweite Straße rechts (Then the first street on the left / the second on the right). An der Ampel (at the traffic lights) / an der Kreuzung (at the crossroads) gehen Sie rechts.\nDie Post ist neben der Bank (next to the bank) / gegenüber vom Rathaus (opposite the town hall).\nIst es weit? – Nein, nur fünf Minuten zu Fuß.",
          "Gehen Sie geradeaus (Чигээрээ яваарай). Dann die erste Straße links / die zweite Straße rechts (Дараа нь эхний гудамжаар зүүн тийш / хоёр дахь гудамжаар баруун тийш). An der Ampel (гэрлэн дохион дээр) / an der Kreuzung (уулзвар дээр) gehen Sie rechts.\nDie Post ist neben der Bank (банкны хажууд) / gegenüber vom Rathaus (хотын захиргааны эсрэг талд).\nIst es weit? (Хол уу?) – Nein, nur fünf Minuten zu Fuß (Үгүй, явганаар таван минут).",
        ),
      ),
    ],
    vocabulary: [
      w("links", "линкс", "left", "зүүн тийш"),
      w("rechts", "рэхтс", "right", "баруун тийш"),
      w("geradeaus", "гэраадэаус", "straight on", "чигээрээ"),
      w("die Ampel", "ди ампэль", "traffic lights", "гэрлэн дохио"),
      w("die Kreuzung", "ди кройцун", "crossroads", "уулзвар"),
      w("neben", "нээбэн", "next to", "хажууд"),
      w("gegenüber", "гээгэнюүбэр", "opposite", "эсрэг талд"),
      w("weit", "вайт", "far", "хол"),
      w("in der Nähe", "ин дэр нээ", "nearby", "ойрхон"),
    ],
    examples: [
      ex("Entschuldigung, wie komme ich zum Bahnhof?", "энтшульдигун, ви коммэ их цум баанхоф?", "Уучлаарай, вокзал руу яаж очих вэ?"),
      ex("Gehen Sie geradeaus und dann links.", "гээн зи гэраадэаус унт дан линкс", "Чигээрээ яваад дараа нь зүүн тийш эргээрэй."),
      ex("An der Ampel gehen Sie rechts.", "ан дэр ампэль гээн зи рэхтс", "Гэрлэн дохион дээр баруун тийш эргээрэй."),
      ex("Gibt es hier in der Nähe eine Apotheke?", "гипт эс хийр ин дэр нээ айнэ апотээкэ?", "Энд ойрхон эмийн сан байна уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Wie komme ich ___ Bahnhof?", "Wie komme ich ___ Bahnhof?"), [bi("zur", "zur"), bi("zum", "zum"), bi("zu", "zu")], 1),
      q("q2", bi("Wie komme ich ___ Post? (die Post)", "Wie komme ich ___ Post? (die Post)"), [bi("zur", "zur"), bi("zum", "zum"), bi("zu den", "zu den")], 0),
      q("q3", bi("“geradeaus” means…", "“geradeaus” гэдэг нь…"), [bi("left", "зүүн тийш"), bi("right", "баруун тийш"), bi("straight on", "чигээрээ")], 2),
    ]),
  },
);

const hotel = lesson(
  "im-hotel",
  bi("At the hotel", "Зочид буудалд"),
  bi("Check in, problems and check out.", "Бүртгүүлэх, асуудал, гарах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("At reception", "Хүлээн авах хэсэгт (die Rezeption)"),
        bi(
          "Guten Abend, ich habe ein Zimmer reserviert. Auf den Namen Ganbold (I have booked a room, under the name Ganbold).\nein Einzelzimmer (single room), ein Doppelzimmer (double room), für zwei Nächte (for two nights).\nIst das Frühstück inklusive? Wann gibt es Frühstück? – Von sieben bis zehn Uhr. Wie ist das WLAN-Passwort? Hier ist Ihr Schlüssel (key).",
          "Guten Abend, ich habe ein Zimmer reserviert. Auf den Namen Ganbold (Оройн мэнд, би өрөө захиалсан. Ганболд нэр дээр).\nein Einzelzimmer (нэг хүний өрөө), ein Doppelzimmer (хоёр хүний өрөө), für zwei Nächte (хоёр шөнө).\nIst das Frühstück inklusive? (Өглөөний цай багтсан уу?) Wann gibt es Frühstück? – Von sieben bis zehn Uhr (Долоогоос арван цаг хүртэл). Wie ist das WLAN-Passwort? (Wi-Fi-ийн нууц үг юу вэ?) Hier ist Ihr Schlüssel (Таны түлхүүр).",
        ),
      ),
      text(
        bi("Problems and leaving", "Асуудал ба гарах"),
        bi(
          "Die Heizung funktioniert nicht (The heating doesn't work). Die Dusche ist kaputt (The shower is broken). Das Zimmer ist zu laut (The room is too noisy). Kann ich ein anderes Zimmer bekommen? (Can I have another room?)\nBis wann muss ich auschecken? (By when do I have to check out?) – Bis elf Uhr.",
          "Die Heizung funktioniert nicht (Халаагуур ажиллахгүй байна). Die Dusche ist kaputt (Шүршүүр эвдэрсэн). Das Zimmer ist zu laut (Өрөө хэтэрхий чимээтэй). Kann ich ein anderes Zimmer bekommen? (Өөр өрөө авч болох уу?)\nBis wann muss ich auschecken? (Хэдэн цаг хүртэл гарах ёстой вэ?) – Bis elf Uhr (Арван нэгэн цаг хүртэл).",
        ),
      ),
    ],
    vocabulary: [
      w("die Rezeption", "ди рэцэпцион", "reception", "хүлээн авах хэсэг"),
      w("das Einzelzimmer", "дас айнцэльциммэр", "single room", "нэг хүний өрөө"),
      w("das Doppelzimmer", "дас доппэльциммэр", "double room", "хоёр хүний өрөө"),
      w("reservieren", "рэзэрвийрэн", "to book, reserve", "захиалах"),
      w("der Schlüssel", "дэр шлюссэль", "key", "түлхүүр"),
      w("das Frühstück", "дас фрюүштюк", "breakfast", "өглөөний цай"),
      w("die Heizung", "ди хайцун", "heating", "халаагуур"),
      w("funktionieren", "функционийрэн", "to work (machine)", "ажиллах"),
      w("auschecken", "аусчэкэн", "to check out", "буудлаас гарах"),
    ],
    examples: [
      ex("Ich habe ein Doppelzimmer für zwei Nächte reserviert.", "их хаабэ айн доппэльциммэр фюүр цвай нэхтэ рэзэрвийрт", "Би хоёр шөнийн хоёр хүний өрөө захиалсан."),
      ex("Ist das Frühstück inklusive?", "ист дас фрюүштюк инклузийвэ?", "Өглөөний цай багтсан уу?"),
      ex("Die Dusche funktioniert nicht.", "ди дуушэ функционийрт нихт", "Шүршүүр ажиллахгүй байна."),
      ex("Bis wann muss ich auschecken?", "бис ван мус их аусчэкэн?", "Хэдэн цаг хүртэл гарах ёстой вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("“das Einzelzimmer” is…", "“das Einzelzimmer” нь…"), [bi("a double room", "хоёр хүний өрөө"), bi("a single room", "нэг хүний өрөө"), bi("a suite", "люкс өрөө")], 1),
      q("q2", bi("“Халаагуур ажиллахгүй байна” is…", "“Халаагуур ажиллахгүй байна” нь…"), [bi("Die Heizung funktioniert nicht.", "Die Heizung funktioniert nicht."), bi("Die Heizung nicht funktioniert.", "Die Heizung nicht funktioniert."), bi("Die Heizung ist nicht funktionieren.", "Die Heizung ist nicht funktionieren.")], 0),
      q("q3", bi("“der Schlüssel” is…", "“der Schlüssel” нь…"), [bi("the lift", "цахилгаан шат"), bi("the receipt", "баримт"), bi("the key", "түлхүүр")], 2),
    ]),
  },
);

const weekendTrip = lesson(
  "gespraech-ein-wochenendausflug",
  bi("Conversation: a weekend trip", "Яриа: амралтын өдрийн аялал"),
  bi("Plan a trip to Salzburg and talk about it.", "Зальцбург руу аялал төлөвлөж ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Oyuna: Paul, was machst du am Wochenende?\nPaul: Ich habe noch keine Pläne. Warum?\nOyuna: Ich möchte nach Salzburg fahren. Kommst du mit?\nPaul: Gute Idee! Fahren wir mit dem Auto oder mit dem Zug?\nOyuna: Mit dem Zug. Das ist bequemer und nicht so teuer. Der Zug fährt am Samstag um acht Uhr ab.\nPaul: So früh? Na gut. Und wo schlafen wir?\nOyuna: Ich habe schon eine kleine Pension in der Altstadt gefunden. Ein Zimmer kostet 60 Euro pro Nacht.\nPaul: Super. Was werden wir dort machen?\nOyuna: Wir werden die Festung besichtigen und Mozarts Geburtshaus sehen. Und am Abend essen wir Salzburger Nockerln!\nPaul: Toll, ich freue mich!",
          "Oyuna: Paul, was machst du am Wochenende? (Пол, амралтын өдөр юу хийх вэ?)\nPaul: Ich habe noch keine Pläne. Warum? (Төлөвлөгөө алга. Яасан?)\nOyuna: Ich möchte nach Salzburg fahren. Kommst du mit? (Зальцбург явмаар байна. Хамт явах уу?)\nPaul: Gute Idee! Fahren wir mit dem Auto oder mit dem Zug? (Сайн санаа! Машинаар уу, галт тэргээр үү?)\nOyuna: Mit dem Zug. Das ist bequemer und nicht so teuer. Der Zug fährt am Samstag um acht Uhr ab. (Галт тэргээр. Илүү тухтай, тийм ч үнэтэй биш. Бямбад найман цагт хөдөлнө.)\nPaul: So früh? Na gut. Und wo schlafen wir? (Ийм эрт үү? За яахав. Хаана хонох вэ?)\nOyuna: Ich habe schon eine kleine Pension in der Altstadt gefunden. Ein Zimmer kostet 60 Euro pro Nacht. (Хуучин хотод жижиг зочны байр олчихсон. Нэг өрөө шөнөдөө 60 евро.)\nPaul: Super. Was werden wir dort machen? (Гоё. Тэнд юу хийх вэ?)\nOyuna: Wir werden die Festung besichtigen und Mozarts Geburtshaus sehen. Und am Abend essen wir Salzburger Nockerln! (Цайз үзэж, Моцартын төрсөн байшинг үзнэ. Орой нь Зальцбургийн Nockerl амттан идье!)\nPaul: Toll, ich freue mich! (Гоё, тэсэн ядаж байна!)",
        ),
      ),
      note(bi("Salzburg is in Austria, near the German border; Mozart was born there in 1756.", "Зальцбург нь Германы хилийн ойролцоо, Австрид оршдог; Моцарт тэнд 1756 онд төрсөн.")),
    ],
    vocabulary: [
      w("die Pläne", "ди плээнэ", "plans", "төлөвлөгөө"),
      w("bequem", "бэквээм", "comfortable", "тухтай"),
      w("so früh", "зо фрюү", "so early", "ийм эрт"),
      w("die Pension", "ди панзион", "guesthouse", "зочны байр"),
      w("die Altstadt", "ди альтштат", "old town", "хуучин хот"),
      w("die Festung", "ди фэстун", "fortress", "цайз"),
      w("pro Nacht", "про нахт", "per night", "нэг шөнөд"),
      w("Ich freue mich!", "их фройэ мих", "I'm looking forward to it!", "Тэсэн ядаж байна!"),
    ],
    examples: [
      ex("Ich habe noch keine Pläne.", "их хаабэ нох кайнэ плээнэ", "Надад одоохондоо төлөвлөгөө алга."),
      ex("Mit dem Zug ist es bequemer.", "мит дэм цуук ист эс бэквээмэр", "Галт тэргээр илүү тухтай."),
      ex("Was werden wir dort machen?", "вас вэрдэн вир дорт махэн?", "Бид тэнд юу хийх вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("How will they travel?", "Тэд юугаар явах вэ?"), [bi("By car", "Машинаар"), bi("By train", "Галт тэргээр"), bi("By bus", "Автобусаар")], 1),
      q("q2", bi("When does the train leave?", "Галт тэрэг хэзээ хөдлөх вэ?"), [bi("Friday at eight", "Баасан гаригт найман цагт"), bi("Saturday at ten", "Бямба гаригт арван цагт"), bi("Saturday at eight", "Бямба гаригт найман цагт")], 2),
      q("q3", bi("Why the train?", "Яагаад галт тэрэг вэ?"), [bi("More comfortable and not so expensive", "Илүү тухтай, тийм ч үнэтэй биш"), bi("It's faster", "Илүү хурдан"), bi("Paul has no car", "Полд машин байхгүй")], 0),
    ]),
  },
);

export const germanA2Part2: Module[] = [
  mod(2, "plans-and-the-future", bi("Plans and the future", "Төлөвлөгөө ба ирээдүй"), bi("The future with werden and time words, möchte, wollen, können and dürfen.", "werden ба цагийн үгээр ирээдүй, möchte, wollen, können, dürfen."), [future, moechte, plans, koennenDuerfen, meetingFriend]),
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes, sizes, comparatives and superlatives, and paying.", "Хувцас, хэмжээ, харьцуулах ба давуулах зэрэг, төлбөр."), [clothes, comparing, atTheShop, paying, present]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, saying what hurts, the pharmacy, emergencies and the doctor.", "Бие, өвдөж буй газар, эмийн сан, яаралтай тусламж, эмч."), [body, whatHurts, pharmacy, emergencies, doctor]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Transport with mit + dative, tickets, directions and hotels.", "mit + өгөхийн тийн ялгалаар тээвэр, тасалбар, чиглэл, зочид буудал."), [gettingAround, ticket, askingWay, hotel, weekendTrip]),
];
