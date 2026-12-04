import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Dutch — B1 (Intermediate, Staatsexamen NT2 programme I level), for Mongolian speakers. Modules 6–10.
 * DRAFT, unpublished until reviewed by a Dutch teacher. The reading column is a rough guide in Mongolian Cyrillic.
 */

/** A quiz option that is the same Dutch text in both languages. */
const o = (s: string) => bi(s, s);

/* ───────────── Module 6: Media and the news ───────────── */

const newsVocab = lesson(
  "nieuws-volgen",
  bi("Following the news", "Мэдээ дагах"),
  bi("Newspapers, apps, headlines and how to talk about what you read.", "Сонин, апп, гарчиг, уншсанаа хэрхэн ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Media in the Netherlands and Flanders", "Нидерланд, Фландрын хэвлэл мэдээлэл"),
        bi(
          "Dutch people get their news from the NOS Journaal (public television), from news apps and from newspapers such as de Volkskrant, NRC and, in Flanders, Het Laatste Nieuws. Many people read the headlines (de koppen) on their phone and only open the whole article (het artikel) when the subject interests them.\n\nUseful verbs: het nieuws volgen (to follow the news), een artikel lezen, een bericht delen (to share a message), zich abonneren op (to subscribe to), uitzenden (to broadcast), publiceren (to publish).",
          "Голландчууд мэдээгээ NOS Journaal (төрийн телевиз), мэдээний апп болон de Volkskrant, NRC, Фландрт Het Laatste Nieuws зэрэг сониноос авдаг. Олон хүн утсан дээрээ гарчгийг (de koppen) уншаад, сэдэв нь сонирхолтой бол бүтэн нийтлэлийг (het artikel) нээдэг.\n\nХэрэгтэй үйл үгс: het nieuws volgen (мэдээ дагах), een artikel lezen (нийтлэл унших), een bericht delen (мессеж хуваалцах), zich abonneren op (…д захиалагч болох), uitzenden (нэвтрүүлэх), publiceren (нийтлэх).",
        ),
      ),
      text(
        bi("Talking about what you read", "Уншсан зүйлээ ярих"),
        bi(
          "Use these frames: Ik las in de krant dat… (I read in the paper that…), Volgens het nieuws… (According to the news…), Het gaat over… (It is about…), Wat vind je van dit bericht? Note: in the imperfectum “lezen” is las. After “dat” the verb goes to the end: Ik las dat de prijzen zijn gestegen.",
          "Эдгээр загварыг хэрэглэ: Ik las in de krant dat… (Сонинд … гэж уншсан), Volgens het nieuws… (Мэдээнд өгүүлснээр…), Het gaat over… (…-ийн тухай), Wat vind je van dit bericht? (Энэ мэдээг ямар гэж бодож байна?). Анхаар: lezen-ий imperfectum нь las. “dat”-ын дараа үйл үг төгсгөлд очно: Ik las dat de prijzen zijn gestegen. (Үнэ өссөн гэж уншсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("het nieuws", "хэт ниус", "the news", "мэдээ"),
      w("de krant", "дэ крант", "the newspaper", "сонин"),
      w("de kop", "дэ коп", "the headline", "гарчиг"),
      w("het artikel", "хэт артикэл", "the article", "нийтлэл"),
      w("de journalist", "дэ журналист", "the journalist", "сэтгүүлч"),
      w("uitzenden", "ойтзэндэн", "to broadcast", "нэвтрүүлэх"),
      w("publiceren", "пүбликээрэн", "to publish", "нийтлэх"),
      w("betrouwbaar", "бэтраубаар", "reliable", "найдвартай"),
    ],
    examples: [
      ex("Ik las in de krant dat de prijzen stijgen.", "ик лас ин дэ крант дат дэ прэйзэн стэйхэн", "Үнэ өсч байна гэж сонинд уншсан."),
      ex("Volgens het nieuws wordt het morgen koud.", "фолхэнс хэт ниус вордт хэт моорхэн коут", "Мэдээнд өгүүлснээр маргааш хүйтэн болно."),
      ex("Is deze website betrouwbaar?", "ис дээзэ вэбсайт бэтраубаар", "Энэ вэбсайт найдвартай юу?"),
      ex("Het artikel gaat over de verkiezingen.", "хэт артикэл хаат оовэр дэ фэркизингэн", "Нийтлэл сонгуулийн тухай."),
    ],
    quiz: quiz([
      q("q1", bi("“de kop” in a newspaper is…", "Сонин дахь “de kop” гэдэг нь…"), [bi("the headline", "гарчиг"), bi("the author", "зохиогч"), bi("the price", "үнэ")], 0),
      q("q2", bi("Ik las in de krant ___ het morgen regent.", "Ik las in de krant ___ het morgen regent."), [o("of"), o("dat"), o("wat")], 1),
      q("q3", bi("Imperfectum of “lezen” (ik)?", "“lezen”-ий imperfectum (ik)?"), [o("las"), o("leesde"), o("lees")], 0),
    ]),
  },
);

const passiveWorden = lesson(
  "passief-worden",
  bi("The passive with worden", "Үйлдэгдэх хэв: worden"),
  bi("Het huis wordt gebouwd: the action matters, not who does it.", "Het huis wordt gebouwd: хэн хийснээс илүү үйлдэл нь чухал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form", "Бүтэц"),
        bi(
          "The passive (de passieve vorm) is used when the doer is unknown or unimportant, typical in news and reports. Form: worden (present) or werd/werden (past) + past participle at the end.\n\nActive: De politie onderzoekt het ongeluk. → Passive: Het ongeluk wordt onderzocht.\nActive: Men bouwde de brug in 1990. → Passive: De brug werd in 1990 gebouwd.\n\nPlural: De brieven worden verstuurd. / De brieven werden verstuurd.",
          "Үйлдэгдэх хэв (de passieve vorm) нь үйлдэгч нь тодорхойгүй эсвэл чухал биш үед хэрэглэгдэнэ, мэдээ, тайланд элбэг. Бүтэц: worden (одоо) эсвэл werd/werden (өнгөрсөн) + төгсгөлд нь өнгөрсөн цагийн үйлт нэр.\n\nИдэвхтэй: De politie onderzoekt het ongeluk. (Цагдаа ослыг шалгаж байна.) → Үйлдэгдэх: Het ongeluk wordt onderzocht. (Осол шалгагдаж байна.)\nИдэвхтэй: Men bouwde de brug in 1990. → Үйлдэгдэх: De brug werd in 1990 gebouwd. (Гүүр 1990 онд баригдсан.)\n\nОлон тоо: De brieven worden verstuurd. / De brieven werden verstuurd.",
        ),
      ),
      text(
        bi("Naming the doer: door", "Үйлдэгчийг нэрлэх: door"),
        bi(
          "If you do want to name the doer, use door: Het boek wordt door veel mensen gelezen. Do not confuse the passive with the future: Ik word gebeld = someone calls me (passive); Ik ga bellen / Ik zal bellen = future. Also: “worden” + adjective is “to become”: Het wordt koud.",
          "Үйлдэгчийг нэрлэх бол door хэрэглэ: Het boek wordt door veel mensen gelezen. (Номыг олон хүн уншдаг.) Үйлдэгдэх хэвийг ирээдүй цагтай бүү андуур: Ik word gebeld = надруу залгаж байна (үйлдэгдэх); Ik ga bellen / Ik zal bellen = ирээдүй. Мөн “worden” + тэмдэг нэр нь “болох”: Het wordt koud. (Хүйтэн болж байна.)",
        ),
      ),
      note(bi("The participle goes to the end of the clause: In deze fabriek worden auto's gemaakt.", "Үйлт нэр өгүүлбэрийн төгсгөлд орно: In deze fabriek worden auto's gemaakt. (Энэ үйлдвэрт машин үйлдвэрлэдэг.)")),
    ],
    vocabulary: [
      w("worden", "вордэн", "to become; passive auxiliary", "болох; үйлдэгдэх хэвийн туслах үг"),
      w("gebouwd", "хэбаут", "built", "баригдсан"),
      w("onderzocht", "ондэрзохт", "investigated", "шалгагдсан"),
      w("het ongeluk", "хэт онхэлюк", "the accident", "осол"),
      w("verstuurd", "фэрстюрт", "sent", "илгээгдсэн"),
      w("de brug", "дэ брюх", "the bridge", "гүүр"),
      w("de fabriek", "дэ фабрийк", "the factory", "үйлдвэр"),
      w("door", "доор", "by", "…-аар, … хийсэн"),
    ],
    examples: [
      ex("Het ongeluk wordt onderzocht.", "хэт онхэлюк вордт ондэрзохт", "Осол шалгагдаж байна."),
      ex("De brug werd in 1990 gebouwd.", "дэ брюх вэрд ин нэхэнтиенхэнтэх хэбаут", "Гүүрийг 1990 онд барьсан."),
      ex("In deze fabriek worden fietsen gemaakt.", "ин дээзэ фабрийк вордэн фитсэн хэмаакт", "Энэ үйлдвэрт дугуй үйлдвэрлэдэг."),
      ex("Het boek wordt door veel mensen gelezen.", "хэт бук вордт доор фээл мэнсэн хэлээзэн", "Энэ номыг олон хүн уншдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Het pakket ___ morgen bezorgd.", "Het pakket ___ morgen bezorgd."), [o("wordt"), o("is"), o("heeft")], 0),
      q("q2", bi("Passive of “Men bouwde het huis in 1950”?", "“Men bouwde het huis in 1950”-ийн үйлдэгдэх хэлбэр?"), [o("Het huis wordt in 1950 gebouwd."), o("Het huis werd in 1950 gebouwd."), o("Het huis bouwde in 1950.")], 1),
      q("q3", bi("Where does the participle go?", "Үйлт нэр хаана орох вэ?"), [bi("At the end of the clause", "Өгүүлбэрийн төгсгөлд"), bi("Right after the subject", "Өгүүлэгчийн дараа шууд"), bi("At the very start", "Хамгийн эхэнд")], 0),
      q("q4", bi("Which sentence is passive?", "Аль өгүүлбэр үйлдэгдэх хэвтэй вэ?"), [o("Ik ga morgen bellen."), o("Ik word morgen gebeld."), o("Ik heb morgen gebeld.")], 1),
    ]),
  },
);

const passivePerfect = lesson(
  "passief-voltooid",
  bi("The passive: perfectum and modal verbs", "Үйлдэгдэх хэв: perfectum ба модаль үг"),
  bi("Het huis is verkocht, het kan worden gedaan: other passive forms.", "Het huis is verkocht, het kan worden gedaan: үйлдэгдэх хэвийн бусад хэлбэр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The perfectum passive uses zijn", "Perfectum хэв zijn-ийг хэрэглэнэ"),
        bi(
          "In the perfectum, the passive uses zijn (not worden) and drops “geworden”: Het huis is verkocht (The house has been sold). De brieven zijn verstuurd. In the imperfectum: Het huis werd verkocht.\n\nCompare: Het huis wordt verkocht (it is being sold now) – Het huis is verkocht (it is sold, finished).",
          "Perfectum үед үйлдэгдэх хэв zijn-ийг (worden биш) хэрэглэж, “geworden”-ыг орхино: Het huis is verkocht (Байшин зарагдсан). De brieven zijn verstuurd. (Захидлууд илгээгдсэн.) Imperfectum-д: Het huis werd verkocht.\n\nХарьцуул: Het huis wordt verkocht (одоо зарагдаж байна) – Het huis is verkocht (зарагдсан, дууссан).",
        ),
      ),
      text(
        bi("Passive with modal verbs", "Модаль үгтэй үйлдэгдэх хэв"),
        bi(
          "With kunnen, moeten, mogen the infinitive is worden: De afspraak kan worden verzet. (The appointment can be moved.) Het formulier moet worden ingevuld. Dutch often uses the passive in rules and signs: Hier mag niet worden gerookt.\n\nA frequent alternative with “er” and men: Er wordt gewerkt. / Men zegt dat… (They say that…).",
          "Kunnen, moeten, mogen-тэй хамт үндсэн хэлбэр нь worden: De afspraak kan worden verzet. (Уулзалтыг хойшлуулж болно.) Het formulier moet worden ingevuld. (Маягтыг бөглөх ёстой.) Дүрэм, самбарт үйлдэгдэх хэв элбэг: Hier mag niet worden gerookt. (Энд тамхи татаж болохгүй.)\n\n“er” ба men-тэй түгээмэл хувилбар: Er wordt gewerkt. (Ажил хийгдэж байна.) / Men zegt dat… (Хүмүүс … гэж ярьдаг.)",
        ),
      ),
    ],
    vocabulary: [
      w("verkocht", "фэркохт", "sold", "зарагдсан"),
      w("verzetten", "фэрзэттэн", "to move, reschedule", "хойшлуулах, зөөх"),
      w("invullen", "инвюллэн", "to fill in", "бөглөх"),
      w("het formulier", "хэт формюлийр", "the form", "маягт"),
      w("de afspraak", "дэ афспраак", "the appointment", "уулзалт, товлосон цаг"),
      w("roken", "рокэн", "to smoke", "тамхи татах"),
      w("men", "мэн", "one, they (people)", "хүмүүс (тодорхойгүй)"),
      w("annuleren", "анюлээрэн", "to cancel", "цуцлах"),
    ],
    examples: [
      ex("Het huis is vorige week verkocht.", "хэт хойс ис форэхэ вээк фэркохт", "Байшин өнгөрсөн долоо хоногт зарагдсан."),
      ex("De afspraak kan worden verzet.", "дэ афспраак кан вордэн фэрзэт", "Уулзалтыг хойшлуулж болно."),
      ex("Het formulier moet worden ingevuld.", "хэт формюлийр мут вордэн инхэвюлт", "Маягтыг бөглөх ёстой."),
      ex("Hier mag niet worden gerookt.", "хийр мах нийт вордэн хэрокт", "Энд тамхи татахыг хориглоно."),
    ],
    quiz: quiz([
      q("q1", bi("Perfectum passive: De brief ___ verstuurd.", "Perfectum үйлдэгдэх: De brief ___ verstuurd."), [o("is"), o("wordt"), o("heeft")], 0),
      q("q2", bi("Het formulier moet ___ ingevuld.", "Het formulier moet ___ ingevuld."), [o("zijn"), o("worden"), o("wordt")], 1),
      q("q3", bi("“Het huis is verkocht” means…", "“Het huis is verkocht” гэдэг нь…"), [bi("It is being sold now", "Одоо зарагдаж байна"), bi("It has been sold", "Зарагдсан"), bi("It will be sold", "Зарагдах болно")], 1),
    ]),
  },
);

const omdatHoewel = lesson(
  "omdat-en-hoewel",
  bi("Omdat, want, hoewel, zodat: reasons and contrasts", "Omdat, want, hoewel, zodat: шалтгаан ба эсэргүүцэл"),
  bi("Subordinate clauses with the verb at the end.", "Үйл үг төгсгөлд орсон дагавар өгүүлбэр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Because: omdat and want", "Учир нь: omdat ба want"),
        bi(
          "omdat (because) opens a subordinate clause: the conjugated verb goes to the end. Ik blijf thuis omdat ik ziek ben.\nwant (because, for) is a coordinating word: normal word order. Ik blijf thuis, want ik ben ziek.\n\nIf the omdat-clause comes first, the main clause starts with its verb: Omdat ik ziek ben, blijf ik thuis.\nWith a perfectum the participle comes before the auxiliary verb in the clause: Ik ben te laat omdat ik de trein heb gemist.",
          "omdat (учир нь) нь дагавар өгүүлбэр эхлүүлнэ: хувирсан үйл үг төгсгөлд орно. Ik blijf thuis omdat ik ziek ben. (Өвчтэй учраас гэртээ байна.)\nwant (учир нь) нь холбох үг: энгийн үгийн дараалал. Ik blijf thuis, want ik ben ziek.\n\nomdat-өгүүлбэр эхэнд байвал гол өгүүлбэр үйл үгээрээ эхэлнэ: Omdat ik ziek ben, blijf ik thuis.\nPerfectum-тай үед хоёр үйл үг төгсгөлд орно: Ik ben te laat omdat ik de trein heb gemist. (Галт тэрэгнээсээ хоцорсон учраас хоцорсон.)",
        ),
      ),
      text(
        bi("Contrast: hoewel and purpose: zodat", "Эсрэг утга: hoewel, зорилго: zodat"),
        bi(
          "hoewel (although) also sends the verb to the end: Hoewel het regent, gaan we fietsen. (Although it rains, we go cycling.) Do not add “maar” in the main clause.\nzodat (so that) gives a purpose or result: Ik schrijf het op, zodat ik het niet vergeet. Ik spreek langzaam, zodat je me begrijpt.",
          "hoewel (хэдий ч) мөн үйл үгийг төгсгөлд оруулна: Hoewel het regent, gaan we fietsen. (Бороотой ч бид дугуй унана.) Гол өгүүлбэрт “maar” нэмэхгүй.\nzodat (…-ийн тулд, тиймээс) зорилго, үр дүнг илэрхийлнэ: Ik schrijf het op, zodat ik het niet vergeet. (Март гэж бичиж авч байна.) Ik spreek langzaam, zodat je me begrijpt. (Чамайг ойлгохын тулд удаан ярьж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("omdat", "омдат", "because", "учир нь"),
      w("want", "вант", "because, for", "учир нь (холбох)"),
      w("hoewel", "хувэл", "although", "хэдий ч"),
      w("zodat", "зодат", "so that", "…-ийн тулд, тиймээс"),
      w("vergeten", "фэрхээтэн", "to forget", "мартах"),
      w("begrijpen", "бэхрэйпэн", "to understand", "ойлгох"),
      w("langzaam", "лангзаам", "slowly", "удаан"),
      w("missen", "миссэн", "to miss", "алдах, санах"),
    ],
    examples: [
      ex("Ik blijf thuis omdat ik ziek ben.", "ик блэйф тойс омдат ик зик бэн", "Би өвчтэй учраас гэртээ байна."),
      ex("Omdat ik ziek ben, blijf ik thuis.", "омдат ик зик бэн блэйф ик тойс", "Өвчтэй учраас би гэртээ байна."),
      ex("Hoewel het regent, gaan we fietsen.", "хувэл хэт рээхэнт хаан вэ фитсэн", "Бороотой ч бид дугуй унана."),
      ex("Ik schrijf het op, zodat ik het niet vergeet.", "ик схрэйф хэт оп зодат ик хэт нийт фэрхээт", "Март гэж бичиж авч байна."),
    ],
    quiz: quiz([
      q("q1", bi("Ik ga niet mee, ___ ik moe ben.", "Ik ga niet mee, ___ ik moe ben."), [o("omdat"), o("hoewel"), o("zodat")], 0),
      q("q2", bi("Correct order?", "Зөв дараалал?"), [o("Omdat ik ben ziek, blijf ik thuis."), o("Omdat ik ziek ben, ik blijf thuis."), o("Omdat ik ziek ben, blijf ik thuis.")], 2),
      q("q3", bi("___ het koud is, draagt hij geen jas.", "___ het koud is, draagt hij geen jas."), [o("Hoewel"), o("Zodat"), o("Want")], 0),
      q("q4", bi("Which word does NOT send the verb to the end?", "Аль үг үйл үгийг төгсгөлд оруулдаггүй вэ?"), [o("omdat"), o("want"), o("hoewel")], 1),
    ]),
  },
);

const newsDialogue = lesson(
  "gesprek-over-het-nieuws",
  bi("Dialogue: Did you see the news?", "Харилцан яриа: Мэдээ үзсэн үү?"),
  bi("Two colleagues discuss a news item over coffee.", "Хоёр хамт олон кофе уухдаа мэдээ ярилцана."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Sanne: Heb je het nieuws van vanochtend gezien?\nBat: Nee, dat heb ik niet gezien. Waar ging het over?\nSanne: De brug in het centrum wordt volgend jaar gesloten, omdat hij moet worden gerepareerd.\nBat: Echt? Hoewel ik daar elke dag langs fiets, heb ik er niets over gehoord.\nSanne: Het stond in de krant. Er wordt een omleiding gemaakt, zodat fietsers gewoon door kunnen.\nBat: Gelukkig. Is die krant betrouwbaar?\nSanne: Ja, het bericht werd ook door de NOS uitgezonden.",
          "Sanne: Өнөө өглөөний мэдээг үзсэн үү?\nBat: Үгүй, үзээгүй. Юуны тухай байсан бэ?\nSanne: Хотын төвийн гүүр засвар хийх ёстой учраас ирэх жил хаагдана.\nBat: Үнэхээр үү? Би тэндүүр өдөр бүр дугуйгаар өнгөрдөг ч юу ч сонсоогүй.\nSanne: Сонинд гарсан. Дугуйчид чөлөөтэй өнгөрөхийн тулд тойрч гарах зам хийнэ.\nBat: Сайн байна. Тэр сонин найдвартай юу?\nSanne: Тийм, энэ мэдээг NOS ч мөн цацсан.",
        ),
      ),
    ],
    vocabulary: [
      w("vanochtend", "фаноохтэнт", "this morning", "өнөө өглөө"),
      w("sluiten", "слойтэн", "to close", "хаах"),
      w("repareren", "рэпарээрэн", "to repair", "засах"),
      w("de omleiding", "дэ омлэйдинг", "the diversion", "тойрч гарах зам"),
      w("het centrum", "хэт сэнтрюм", "the centre", "төв"),
      w("gelukkig", "хэлюккэх", "luckily", "азаар, сайн байна"),
      w("langsfietsen", "лангсфитсэн", "to cycle past", "дугуйгаар өнгөрөх"),
    ],
    examples: [
      ex("Heb je het nieuws gezien?", "хэп йэ хэт ниус хэзийн", "Мэдээ үзсэн үү?"),
      ex("De brug moet worden gerepareerd.", "дэ брюх мут вордэн хэрэпарээрт", "Гүүрийг засах ёстой."),
      ex("Het stond in de krant.", "хэт стонт ин дэ крант", "Энэ сонинд гарсан."),
    ],
    quiz: quiz([
      q("q1", bi("Why is the bridge being closed?", "Гүүрийг яагаад хааж байна вэ?"), [bi("Because of a festival", "Наадмын улмаас"), bi("Because it must be repaired", "Засвар хийх ёстой учраас"), bi("Because it is too old to use", "Хэтэрхий хуучин учраас")], 1),
      q("q2", bi("Why will there be a diversion?", "Яагаад тойрч гарах зам хийх вэ?"), [bi("So cyclists can keep going", "Дугуйчид үргэлжлүүлж явахын тулд"), bi("So cars can park", "Машин зогсохын тулд"), bi("So the river can be crossed", "Голыг гатлахын тулд")], 0),
      q("q3", bi("Where was the news also broadcast?", "Мэдээ өөр хаана цацагдсан бэ?"), [bi("On the NOS", "NOS-оор"), bi("Only in the paper", "Зөвхөн сонинд"), bi("On the radio only", "Зөвхөн радиогоор")], 0),
    ]),
  },
);

/* ───────────── Module 7: Technology ───────────── */

const techHome = lesson(
  "technologie-in-het-dagelijks-leven",
  bi("Technology in daily life", "Өдөр тутмын технологи"),
  bi("Phones, apps, passwords and digital government.", "Утас, апп, нууц үг, цахим засгийн газар."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Words you need every day", "Өдөр бүр хэрэгтэй үгс"),
        bi(
          "In the Netherlands and Belgium much is arranged online: DigiD (a digital login for the Dutch government), itsme in Belgium, internet banking and apps for public transport. Common words: de wifi, de laptop, de oplader (charger), het wachtwoord (password), inloggen (to log in), downloaden, updaten, een account aanmaken (to create an account).\n\nMany tech verbs are English with Dutch endings: ik download, ik heb gedownload, ik update, ik heb geüpdatet. Separable ones: inloggen → ik log in, ik heb ingelogd; opladen → ik laad op.",
          "Нидерланд, Бельгид олон зүйлийг онлайнаар зохицуулдаг: DigiD (Голландын төрийн цахим нэвтрэх), Бельгид itsme, интернет банк, нийтийн тээврийн апп. Түгээмэл үгс: de wifi, de laptop, de oplader (цэнэглэгч), het wachtwoord (нууц үг), inloggen (нэвтрэх), downloaden (татах), updaten (шинэчлэх), een account aanmaken (бүртгэл үүсгэх).\n\nОлон технологийн үйл үг англи үг + голланд төгсгөл: ik download, ik heb gedownload, ik update, ik heb geüpdatet. Салдаг үйл үг: inloggen → ik log in, ik heb ingelogd; opladen → ik laad op.",
        ),
      ),
    ],
    vocabulary: [
      w("het wachtwoord", "хэт вахтвоорт", "the password", "нууц үг"),
      w("inloggen", "инлоххэн", "to log in", "нэвтрэх"),
      w("opladen", "опладэн", "to charge", "цэнэглэх"),
      w("de oplader", "дэ оплаадэр", "the charger", "цэнэглэгч"),
      w("het scherm", "хэт схэрм", "the screen", "дэлгэц"),
      w("een account aanmaken", "эн экаунт аанмаакэн", "to create an account", "бүртгэл үүсгэх"),
      w("downloaden", "даунлоодэн", "to download", "татаж авах"),
      w("het bestand", "хэт бэстант", "the file", "файл"),
      w("kapot", "капот", "broken", "эвдэрсэн"),
    ],
    examples: [
      ex("Ik ben mijn wachtwoord vergeten.", "ик бэн мэйн вахтвоорт фэрхээтэн", "Би нууц үгээ мартчихлаа."),
      ex("Mijn telefoon is bijna leeg, ik moet hem opladen.", "мэйн тэлэфоон ис бэйнаа лээх ик мут хэм опладэн", "Утас маань цэнэггүй болох дөхлөө, цэнэглэх хэрэгтэй."),
      ex("Je kunt met DigiD inloggen.", "йэ кунт мэт дихид инлоххэн", "DigiD-ээр нэвтэрч болно."),
      ex("Ik heb de app gisteren gedownload.", "ик хэп дэ эп хистэрэн хэдаунлоодэт", "Би аппыг өчигдөр татсан."),
    ],
    quiz: quiz([
      q("q1", bi("“het wachtwoord” is…", "“het wachtwoord” бол…"), [bi("the password", "нууц үг"), bi("the username", "хэрэглэгчийн нэр"), bi("the screen", "дэлгэц")], 0),
      q("q2", bi("Past participle of “inloggen”?", "“inloggen”-ий өнгөрсөн цагийн үйлт нэр?"), [o("gelogd in"), o("ingelogd"), o("geinlogd")], 1),
      q("q3", bi("Mijn laptop is ___. Hij doet het niet meer.", "Mijn laptop is ___. Hij doet het niet meer."), [o("kapot"), o("betrouwbaar"), o("gedownload")], 0),
    ]),
  },
);

const erPlace = lesson(
  "er-plaats-en-bestaan",
  bi("Er (1): place and existence", "Er (1): газар ба оршихуй"),
  bi("Er is, er zijn, er staat: the most frequent small word in Dutch.", "Er is, er zijn, er staat: голланд хэлний хамгийн түгээмэл жижиг үг."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Er has four functions", "Er-ийн дөрвөн үүрэг"),
        bi(
          "1. Place: there (unstressed). Ga je naar Utrecht? Ja, ik ga er morgen heen.\n2. Existence with an indefinite subject: Er is een probleem. Er zijn drie vrije plaatsen. (Compare with a definite subject: Het probleem is groot.)\n3. Quantity: Heb je broers? Ja, ik heb er twee. (next lesson)\n4. With a preposition: erop, erover, ermee. (next lesson)\n\nIn this lesson: functions 1 and 2, plus the “passive er”.",
          "1. Газар: тэнд (өргөлтгүй). Ga je naar Utrecht? Ja, ik ga er morgen heen. (Утрехт рүү явах уу? Тийм, маргааш тийшээ явна.)\n2. Тодорхойгүй өгүүлэгдэхүүнтэй оршихуй: Er is een probleem. (Асуудал байна.) Er zijn drie vrije plaatsen. (Гурван сул суудал байна.) (Тодорхой өгүүлэгдэхүүнтэй харьцуул: Het probleem is groot.)\n3. Тоо хэмжээ: Heb je broers? Ja, ik heb er twee. (дараагийн хичээл)\n4. Угтвар үгтэй: erop, erover, ermee. (дараагийн хичээл)\n\nЭнэ хичээлд: 1, 2-р үүрэг ба “passive er”.",
        ),
      ),
      text(
        bi("Er in the passive and with a subject that comes later", "Үйлдэгдэх хэв дэх er"),
        bi(
          "With an indefinite subject the real subject follows the verb: Er staat een fiets voor de deur. Er komt een trein aan. Passive without a subject: Er wordt hard gewerkt. Er werd gedanst. (people were dancing). In questions: Is er een bakker in de buurt?",
          "Тодорхойгүй өгүүлэгдэхүүнтэй үед жинхэнэ өгүүлэгдэхүүн үйл үгийн дараа орно: Er staat een fiets voor de deur. (Хаалганы өмнө дугуй байна.) Er komt een trein aan. (Галт тэрэг ирж байна.) Өгүүлэгдэхүүнгүй үйлдэгдэх хэв: Er wordt hard gewerkt. (Хатуу ажиллаж байна.) Er werd gedanst. (Бүжиглэж байсан.) Асуултад: Is er een bakker in de buurt? (Ойр хавьд талхчин байна уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("er is / er zijn", "эр ис / эр зэйн", "there is / there are", "байна"),
      w("er staat", "эр стаат", "there is (standing)", "байна (зогсож)"),
      w("de buurt", "дэ бүүрт", "the neighbourhood", "ойр хавь"),
      w("de bakker", "дэ баккэр", "the baker", "талхчин"),
      w("de plaats", "дэ плаатс", "the seat; place", "суудал; газар"),
      w("vrij", "врэй", "free, vacant", "сул, чөлөөтэй"),
      w("dansen", "дансэн", "to dance", "бүжиглэх"),
      w("heen", "хээн", "towards (there)", "тийш"),
    ],
    examples: [
      ex("Er is een probleem met mijn laptop.", "эр ис эн проблээм мэт мэйн лэптоп", "Миний лаптопод асуудал гарсан."),
      ex("Er zijn nog twee plaatsen vrij.", "эр зэйн ног тавээ плаатсэн врэй", "Дахиад хоёр суудал сул байна."),
      ex("Ik ga er morgen heen.", "ик хаа эр морхэн хээн", "Би маргааш тийшээ явна."),
      ex("Er wordt hier hard gewerkt.", "эр вордт хийр хард хэвэркт", "Энд хатуу ажилладаг."),
    ],
    quiz: quiz([
      q("q1", bi("___ staat een fiets voor de deur.", "___ staat een fiets voor de deur."), [o("Het"), o("Er"), o("Daar is")], 1),
      q("q2", bi("Which uses er correctly for place?", "Газрыг илэрхийлэхэд er-ийг аль нь зөв хэрэглэсэн бэ?"), [o("Ik ga er morgen heen."), o("Er ik ga morgen heen."), o("Ik er ga morgen heen.")], 0),
      q("q3", bi("“Er wordt gedanst” means…", "“Er wordt gedanst” гэдэг нь…"), [bi("People are dancing", "Хүмүүс бүжиглэж байна"), bi("He danced alone", "Тэр ганцаараа бүжиглэсэн"), bi("A dancer is coming", "Бүжигчин ирж байна")], 0),
    ]),
  },
);

const erQuantity = lesson(
  "er-hoeveelheid-en-voorzetsel",
  bi("Er (2): quantity and prepositions", "Er (2): тоо хэмжээ ба угтвар үг"),
  bi("Ik heb er twee, ik denk er vaak aan: er replaces a noun.", "Ik heb er twee, ik denk er vaak aan: er нэр үгийг орлоно."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Er for a quantity", "Тоо хэмжээний er"),
        bi(
          "When you leave out a noun but keep its number or amount, add er and put the number at the end: Heb je broers? — Ja, ik heb er twee. Hoeveel kinderen heeft ze? — Ze heeft er drie. Ik wil er nog een. With geen: Ik heb er geen. Ik zie er niet veel.",
          "Нэр үгийг орхиод тоо, хэмжээг үлдээхэд er нэмж, тоог төгсгөлд тавина: Heb je broers? — Ja, ik heb er twee. (Ах дүү байна уу? — Тийм, надад хоёр байна.) Hoeveel kinderen heeft ze? — Ze heeft er drie. (Тэр хэдэн хүүхэдтэй вэ? — Гуравтай.) Ik wil er nog een. (Дахиад нэгийг авмаар байна.) Geen-тэй: Ik heb er geen. (Надад алга.) Ik zie er niet veel. (Олныг нь харахгүй байна.)",
        ),
      ),
      text(
        bi("Er with a preposition", "Угтвар үгтэй er"),
        bi(
          "Instead of a preposition + thing (op de bus, over het probleem), Dutch uses er + preposition: Ik wacht op de bus → Ik wacht erop. Hij praat over het probleem → Hij praat erover. Ik denk aan mijn vakantie → Ik denk eraan. This only works for things, not people: Ik denk aan mijn moeder → Ik denk aan haar. If er is separated from the preposition, the verb or other words may stand between them: Ik wacht er al een uur op.",
          "Угтвар үг + зүйл (op de bus, over het probleem) гэхийн оронд голланд хэлэнд er + угтвар үгийг хэрэглэнэ: Ik wacht op de bus → Ik wacht erop. (Автобус хүлээж байна → Түүнийг хүлээж байна.) Hij praat over het probleem → Hij praat erover. Ik denk aan mijn vakantie → Ik denk eraan. Энэ нь зөвхөн зүйлд, хүнд биш: Ik denk aan mijn moeder → Ik denk aan haar. (Ээжийгээ боддог.) Er ба угтвар үг салж болно: Ik wacht er al een uur op. (Би түүнийг нэг цаг хүлээж байна.)",
        ),
      ),
      note(bi("er + preposition: erop, erover, eraan, ermee, ervoor, erin, eruit, erna.", "er + угтвар үг: erop, erover, eraan, ermee, ervoor, erin, eruit, erna.")),
    ],
    vocabulary: [
      w("erop", "эроп", "on it; for it", "түүн дээр; түүнийг"),
      w("erover", "эроовэр", "about it", "түүний тухай"),
      w("eraan", "эраан", "of it, about it", "түүнийг (бодох)"),
      w("ermee", "эрмээ", "with it", "түүгээр"),
      w("ervoor", "эрвоор", "for it; in front of it", "түүний төлөө; урд нь"),
      w("hoeveel", "хувээл", "how many, how much", "хэд, хэдэн"),
      w("geen", "хээн", "no, none", "үгүй, ямар ч"),
      w("het mes", "хэт мэс", "the knife", "хутга"),
    ],
    examples: [
      ex("Heb je zussen? Ja, ik heb er twee.", "хэп йэ зюссэн йаа ик хэп эр тавээ", "Эгч дүү байна уу? Тийм, хоёр байна."),
      ex("Ik wacht erop.", "ик вахт эроп", "Би түүнийг хүлээж байна."),
      ex("We praten er morgen over.", "вэ прааттэн эр морхэн оовэр", "Бид маргааш энэ тухай ярина."),
      ex("Ik heb er geen zin in.", "ик хэп эр хээн зин ин", "Надад хүсэл алга."),
    ],
    quiz: quiz([
      q("q1", bi("Heb je fietsen? Ja, ik heb ___ twee.", "Heb je fietsen? Ja, ik heb ___ twee."), [o("het"), o("er"), o("ze")], 1),
      q("q2", bi("Ik denk aan mijn vakantie. → Ik denk ___.", "Ik denk aan mijn vakantie. → Ik denk ___."), [o("eraan"), o("aan er"), o("erop")], 0),
      q("q3", bi("Ik denk aan mijn vader. → ?", "Ik denk aan mijn vader. → ?"), [o("Ik denk eraan."), o("Ik denk aan hem."), o("Ik denk erover.")], 1, bi("For people, use preposition + hem/haar/hen, not er.", "Хүнд er биш, угтвар үг + hem/haar/hen хэрэглэнэ.")),
      q("q4", bi("Hoeveel kinderen heeft ze? — Ze heeft ___.", "Hoeveel kinderen heeft ze? — Ze heeft ___."), [o("drie ze"), o("er drie"), o("het drie")], 1),
    ]),
  },
);

const pronominalAdverbs = lesson(
  "voornaamwoordelijke-bijwoorden",
  bi("Waarmee, waarover: questions about things", "Waarmee, waarover: зүйлийн тухай асуулт"),
  bi("Wat + preposition becomes waar + preposition; also hier- and daar-.", "Wat + угтвар үг → waar + угтвар үг; мөн hier-, daar- хэлбэрүүд."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Questions with waar-", "Waar- гэсэн асуулт"),
        bi(
          "You cannot say “met wat”. Instead: waarmee, waarover, waarop, waaraan, waarvoor. Waarmee betaal je? (What do you pay with?) Waarover gaat het boek? Waarop wacht je? The question word is one word and the verb comes second. In speech the two parts are often separated: Waar betaal je mee? Waar gaat het boek over?\nFor people use preposition + wie: Met wie werk je? Op wie wacht je?",
          "“met wat” гэж хэлж болохгүй. Оронд нь: waarmee, waarover, waarop, waaraan, waarvoor. Waarmee betaal je? (Юугаар төлөх вэ?) Waarover gaat het boek? (Ном юуны тухай вэ?) Waarop wacht je? (Юуг хүлээж байна?) Асуултын үг нэг үг, үйл үг хоёрдугаарт орно. Ярианд хоёр хэсэг нь салах нь элбэг: Waar betaal je mee? Waar gaat het boek over?\nХүний хувьд угтвар үг + wie: Met wie werk je? (Хэнтэй ажилладаг вэ?) Op wie wacht je? (Хэнийг хүлээж байна?)",
        ),
      ),
      text(
        bi("Hier- and daar-", "Hier-, daar- хэлбэр"),
        bi(
          "The same pattern with hier- (this) and daar- (that): hierover (about this), daarover (about that), daarmee, daarvoor. Dutch speakers often use them to refer back to a previous sentence: Ik heb een nieuwe baan. Daar ben ik blij mee. (I'm happy with it.) Ik vind dat niet goed, maar daar kan ik niets aan doen.",
          "Hier- (энэ), daar- (тэр) гэсэн ижил загвар: hierover (үүний тухай), daarover (түүний тухай), daarmee, daarvoor. Өмнөх өгүүлбэрт заахад элбэг хэрэглэнэ: Ik heb een nieuwe baan. Daar ben ik blij mee. (Би шинэ ажилтай боллоо. Түүндээ баяртай байна.) Ik vind dat niet goed, maar daar kan ik niets aan doen. (Энэ надад таалагдахгүй ч би юу ч хийж чадахгүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("waarmee", "ваармээ", "with what", "юугаар"),
      w("waarover", "ваарооовэр", "about what", "юуны тухай"),
      w("waarop", "ваарооп", "on what; for what", "юу дээр; юуг"),
      w("waarvoor", "ваарвоор", "for what", "юуны төлөө"),
      w("hierover", "хийрооовэр", "about this", "үүний тухай"),
      w("daarmee", "даармээ", "with that", "түүгээр"),
      w("daarvoor", "даарвоор", "for that", "түүний төлөө"),
      w("blij zijn met", "блэй зэйн мэт", "to be happy with", "…д баяртай байх"),
    ],
    examples: [
      ex("Waarmee betaal je?", "ваармээ бэтаал йэ", "Юугаар төлөх вэ?"),
      ex("Waarover gaat het boek?", "ваарооовэр хаат хэт бук", "Ном юуны тухай вэ?"),
      ex("Met wie praat je?", "мэт ви паат йэ", "Хэнтэй ярьж байна вэ?"),
      ex("Ik heb een nieuwe baan. Daar ben ik blij mee.", "ик хэп эн ниувэ баан даар бэн ик блэй мээ", "Би шинэ ажилтай боллоо. Түүндээ баяртай байна."),
    ],
    quiz: quiz([
      q("q1", bi("___ schrijf je mee? — Met een pen.", "___ schrijf je mee? — Met een pen."), [o("Wat"), o("Waar"), o("Wie")], 1, bi("Waar … mee = waarmee, separated in speech.", "Waar … mee = waarmee, ярианд салж хэлдэг.")),
      q("q2", bi("Question about a person: ___ wacht je?", "Хүний тухай асуулт: ___ wacht je?"), [o("Waarop"), o("Op wie"), o("Op wat")], 1),
      q("q3", bi("“Daar ben ik blij mee” refers to…", "“Daar ben ik blij mee” нь заасан зүйл…"), [bi("a thing mentioned before", "өмнө дурдсан зүйл"), bi("a person", "хүн"), bi("a place only", "зөвхөн газар")], 0),
    ]),
  },
);

const helpdeskDialogue = lesson(
  "gesprek-bij-de-helpdesk",
  bi("Dialogue: At the helpdesk", "Харилцан яриа: Тусламжийн төвд"),
  bi("A customer phones about a broken internet connection.", "Үйлчлүүлэгч интернет эвдэрсэн тухай утсаар ярина."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Medewerker: Goedemiddag, u spreekt met Lars van de helpdesk. Waarmee kan ik u helpen?\nKlant: Goedemiddag. Mijn internet doet het sinds gisteren niet meer.\nMedewerker: Dat is vervelend. Hebt u de router al opnieuw gestart?\nKlant: Ja, dat heb ik al twee keer gedaan, maar er brandt nog steeds een rood lampje.\nMedewerker: Dan is er waarschijnlijk een storing in uw wijk. Er wordt aan gewerkt; het wordt vanavond verholpen.\nKlant: Dank u. Kunt u mij een bericht sturen als het weer werkt?\nMedewerker: Dat doen we zeker.",
          "Ажилтан: Өдрийн мэнд, Ларс тусламжийн төвөөс ярьж байна. Юугаар тусалж чадах вэ?\nҮйлчлүүлэгч: Өдрийн мэнд. Миний интернет өчигдрөөс хойш ажиллахаа больсон.\nАжилтан: Харамсалтай. Роутерыг дахин асаасан уу?\nҮйлчлүүлэгч: Тийм, хоёр удаа хийсэн, гэхдээ улаан гэрэл ассаар байна.\nАжилтан: Тэгвэл танай хороололд саатал гарсан байх. Үүн дээр ажиллаж байгаа, оройдоо засагдана.\nҮйлчлүүлэгч: Баярлалаа. Дахин ажиллавал надад мессеж илгээж болох уу?\nАжилтан: Мэдээж илгээнэ.",
        ),
      ),
      note(bi("“Hebt u” is the formal form of “heb je”.", "“Hebt u” нь “heb je”-ийн албан ёсны хэлбэр.")),
    ],
    vocabulary: [
      w("de helpdesk", "дэ хэлпдэск", "the helpdesk", "тусламжийн төв"),
      w("de router", "дэ раутэр", "the router", "роутер"),
      w("opnieuw", "опниу", "again, anew", "дахин"),
      w("de storing", "дэ сторинг", "the disruption", "саатал, гэмтэл"),
      w("de wijk", "дэ вэйк", "the district", "хороолол"),
      w("verhelpen", "фэрхэлпэн", "to fix, remedy", "засах, арилгах"),
      w("het lampje", "хэт лампйэ", "the little light", "гэрэл"),
      w("waarschijnlijk", "ваарсхэйнлэк", "probably", "магадгүй, ихэвчлэн"),
    ],
    examples: [
      ex("Waarmee kan ik u helpen?", "ваармээ кан ик ю хэлпэн", "Юугаар тусалж чадах вэ?"),
      ex("Er is een storing in uw wijk.", "эр ис эн сторинг ин ю вэйк", "Танай хороололд саатал гарсан."),
      ex("Het wordt vanavond verholpen.", "хэт вордт фанаавонт фэрхолпэн", "Орой засагдана."),
    ],
    quiz: quiz([
      q("q1", bi("What is the problem?", "Асуудал юу вэ?"), [bi("The internet does not work", "Интернет ажиллахгүй байна"), bi("The phone is lost", "Утас алга болсон"), bi("The bill is too high", "Тооцоо хэт өндөр")], 0),
      q("q2", bi("When will it be fixed?", "Хэзээ засагдах вэ?"), [bi("Next week", "Ирэх долоо хоногт"), bi("This evening", "Орой"), bi("Tomorrow morning", "Маргааш өглөө")], 1),
      q("q3", bi("What does the customer ask for?", "Үйлчлүүлэгч юу хүсэв?"), [bi("A new router", "Шинэ роутер"), bi("A refund", "Төлбөр буцаалт"), bi("A message when it works again", "Дахин ажиллавал мессеж")], 2),
    ]),
  },
);

/* ───────────── Module 8: Education ───────────── */

const schoolSystem = lesson(
  "het-onderwijssysteem",
  bi("The education system", "Боловсролын тогтолцоо"),
  bi("Basisschool, VMBO, HAVO, VWO, MBO, HBO: what they mean.", "Basisschool, VMBO, HAVO, VWO, MBO, HBO: юу гэсэн үг вэ."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dutch schooling in short", "Голландын сургуулийн систем товчоор"),
        bi(
          "Children go to primary school (de basisschool) from age 4 to 12. At the end there is advice (het schooladvies) for secondary school: VMBO (practical, 4 years), HAVO (5 years) or VWO (6 years, leads to university). After that: MBO (vocational), HBO (university of applied sciences) or WO (research university). Children must attend school until they have a basic qualification or are 18 (leerplicht from age 5).\n\nIn Flanders the system is different: secundair onderwijs has ASO, TSO, KSO and BSO, and university is the universiteit; a hogeschool is like HBO.",
          "Хүүхдүүд 4-12 настайдаа бага сургуульд (de basisschool) явна. Төгсгөлд нь дунд сургуульд орох зөвлөмж (het schooladvies) гарна: VMBO (практик, 4 жил), HAVO (5 жил) эсвэл VWO (6 жил, их сургуульд хүргэнэ). Дараа нь: MBO (мэргэжлийн), HBO (хэрэглээний ухааны их сургууль) эсвэл WO (судалгааны их сургууль). Хүүхэд үндсэн боловсролын гэрчилгээ авах эсвэл 18 нас хүртлээ сурах ёстой (5 наснаас leerplicht).\n\nФландрт тогтолцоо өөр: дунд боловсролд ASO, TSO, KSO, BSO байдаг, их сургууль нь de universiteit; hogeschool нь HBO-той төстэй.",
        ),
      ),
      text(
        bi("Talking about your studies", "Суралцаж буйгаа ярих"),
        bi(
          "Useful phrases: Ik studeer aan de universiteit. Ik volg een opleiding / een cursus. Ik doe een toets / een examen. Ik ben geslaagd (passed) / gezakt (failed). Mijn diploma is erkend (recognised): foreign diplomas are assessed by Nuffic or, in Flanders, by NARIC Vlaanderen.",
          "Хэрэгтэй хэллэг: Ik studeer aan de universiteit. (Би их сургуульд сурдаг.) Ik volg een opleiding / een cursus. (Хөтөлбөр / курст суралцдаг.) Ik doe een toets / een examen. (Шалгалт өгдөг.) Ik ben geslaagd (тэнцсэн) / gezakt (унасан). Mijn diploma is erkend (хүлээн зөвшөөрөгдсөн): гадаадын дипломыг Нидерландад Nuffic, Фландрт NARIC Vlaanderen үнэлдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("de basisschool", "дэ баазисхоол", "primary school", "бага сургууль"),
      w("het diploma", "хэт дипломаа", "the diploma", "диплом"),
      w("de opleiding", "дэ оплэйдинг", "the programme, training", "хөтөлбөр, сургалт"),
      w("het examen", "хэт эксаамэн", "the exam", "шалгалт"),
      w("slagen", "слаахэн", "to pass", "тэнцэх"),
      w("zakken", "заккэн", "to fail", "унах"),
      w("de leerplicht", "дэ лээрплихт", "compulsory education", "заавал боловсрол"),
      w("erkend", "эркэнт", "recognised", "хүлээн зөвшөөрөгдсөн"),
    ],
    examples: [
      ex("Mijn zoon zit in groep zeven.", "мэйн зуун зит ин хруп зээвэн", "Миний хүү долдугаар бүлэгт (бага сургуулийн) сурдаг."),
      ex("Ik volg een opleiding tot verpleegkundige.", "ик фолх эн оплэйдинг тот фэрплээхкундихэ", "Би сувилагчийн мэргэжлээр суралцаж байна."),
      ex("Ze is voor haar examen geslaagd.", "зэ ис воор хаар эксаамэн хэсляахт", "Тэр шалгалтаа тэнцсэн."),
      ex("Is uw diploma erkend in Nederland?", "ис юр дипломаа эркэнт ин нээдэрлант", "Таны диплом Нидерландад хүлээн зөвшөөрөгдсөн үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Which school type leads to university in 6 years?", "6 жилийн дараа их сургуульд хүргэдэг сургууль аль нь вэ?"), [o("VMBO"), o("HAVO"), o("VWO")], 2),
      q("q2", bi("“gezakt” means…", "“gezakt” гэдэг нь…"), [bi("passed", "тэнцсэн"), bi("failed", "унасан"), bi("registered", "бүртгүүлсэн")], 1),
      q("q3", bi("Who assesses foreign diplomas in the Netherlands?", "Нидерландад гадаад дипломыг хэн үнэлдэг вэ?"), [o("Nuffic"), o("DigiD"), o("NOS")], 0),
    ]),
  },
);

const zodatDoor = lesson(
  "bijzinnen-met-dat-en-of",
  bi("Dat and of: indirect speech and questions", "Dat ба of: шууд бус яриа ба асуулт"),
  bi("Reporting what someone said or asked.", "Хэн нэгний хэлсэн, асуусныг дамжуулах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Indirect speech with dat", "Dat-тай шууд бус яриа"),
        bi(
          "Direct: De leraar zegt: “Je moet meer oefenen.” Indirect: De leraar zegt dat ik meer moet oefenen. After dat the verb goes to the end and pronouns change (je → ik). In the past, the verb usually shifts as well: De leraar zei dat ik meer moest oefenen. (Present → imperfectum: moet → moest, is → was, heeft → had.)",
          "Шууд: De leraar zegt: “Je moet meer oefenen.” Шууд бус: De leraar zegt dat ik meer moet oefenen. (Багш намайг илүү дасгал хийх ёстой гэж хэлсэн.) Dat-ын дараа үйл үг төгсгөлд орж, төлөөний үг өөрчлөгдөнө (je → ik). Өнгөрсөн цагт үйл үг ихэвчлэн шилжинэ: De leraar zei dat ik meer moest oefenen. (Одоо → imperfectum: moet → moest, is → was, heeft → had.)",
        ),
      ),
      text(
        bi("Indirect questions with of", "Of-тэй шууд бус асуулт"),
        bi(
          "A yes/no question becomes a clause with of (if, whether): “Heb je huiswerk?” → Ze vraagt of ik huiswerk heb. With a question word, keep it: “Waar woon je?” → Hij vraagt waar ik woon. “Wanneer is de toets?” → Ik vraag wanneer de toets is. The verb is at the end and there is no question mark when the main clause is a statement.",
          "Тийм/үгүй асуулт of (хэрэв, юу) бүхий өгүүлбэр болно: “Heb je huiswerk?” → Ze vraagt of ik huiswerk heb. (Тэр надаас гэрийн даалгавар байгаа эсэхийг асуусан.) Асуултын үгтэй бол хэвээр үлдээнэ: “Waar woon je?” → Hij vraagt waar ik woon. “Wanneer is de toets?” → Ik vraag wanneer de toets is. Үйл үг төгсгөлд, гол өгүүлбэр өгүүлэх байвал асуултын тэмдэг тавихгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("de leraar", "дэ лээраар", "the teacher", "багш"),
      w("het huiswerk", "хэт хойсвэрк", "the homework", "гэрийн даалгавар"),
      w("de toets", "дэ тутс", "the test", "шалгалт, тест"),
      w("oefenen", "уфэнэн", "to practise", "дасгал хийх"),
      w("vragen", "враахэн", "to ask", "асуух"),
      w("antwoorden", "антвоордэн", "to answer", "хариулах"),
      w("zeggen", "зэххэн", "to say", "хэлэх"),
      w("of", "оф", "if, whether", "эсэх, юу"),
    ],
    examples: [
      ex("De leraar zegt dat ik meer moet oefenen.", "дэ лээраар зэхт дат ик мээр мут уфэнэн", "Багш намайг илүү дасгал хийх ёстой гэж хэлж байна."),
      ex("Ze vroeg of ik huiswerk had.", "зэ враах оф ик хойсвэрк хат", "Тэр надаас гэрийн даалгавар байгаа эсэхийг асуусан."),
      ex("Hij wil weten waar de school is.", "хэй вил вээтэн ваар дэ схоол ис", "Тэр сургууль хаана байгааг мэдэхийг хүсч байна."),
      ex("Ik vraag me af of de toets moeilijk is.", "ик враах мэ аф оф дэ тутс муйлэк ис", "Шалгалт хэцүү эсэхийг гайхаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Heb je tijd?” → Hij vraagt ___ ik tijd heb.", "“Heb je tijd?” → Hij vraagt ___ ik tijd heb."), [o("dat"), o("of"), o("wat")], 1),
      q("q2", bi("“Ik ben moe,” zei ze. → Ze zei dat ze moe ___.", "“Ik ben moe,” zei ze. → Ze zei dat ze moe ___."), [o("is"), o("was"), o("wordt")], 1),
      q("q3", bi("Correct order?", "Зөв дараалал?"), [o("Hij vraagt waar woon ik."), o("Hij vraagt waar ik woon."), o("Hij vraagt ik waar woon.")], 1),
      q("q4", bi("Which word introduces a yes/no indirect question?", "Тийм/үгүй шууд бус асуултыг аль үг эхлүүлдэг вэ?"), [o("dat"), o("zodat"), o("of")], 2),
    ]),
  },
);

const relativeWat = lesson(
  "betrekkelijk-wat",
  bi("Wat as a relative pronoun", "Wat харьцангуй төлөөний үг"),
  bi("Alles wat, iets wat, wat ik zeg: when die/dat does not work.", "Alles wat, iets wat, wat ik zeg: die/dat тохирохгүй үед."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("When to use wat", "Wat хэзээ хэрэглэх"),
        bi(
          "At module 5 you used die (de-words) and dat (het-words). Use wat after alles, iets, niets, veel, weinig and after a superlative or whole clause: Alles wat je zegt, is waar. Dit is iets wat ik nooit vergeet. Het is het mooiste wat ik ooit heb gezien. Hij is te laat, wat vervelend is. (wat refers to the whole first clause.)",
          "5-р модульд die (de-үг) ба dat (het-үг)-ийг хэрэглэсэн. Alles, iets, niets, veel, weinig болон дээд зэрэг, эсвэл бүтэн өгүүлбэрийн дараа wat хэрэглэнэ: Alles wat je zegt, is waar. (Чиний хэлсэн бүхэн үнэн.) Dit is iets wat ik nooit vergeet. (Энэ бол би хэзээ ч мартдаггүй зүйл.) Het is het mooiste wat ik ooit heb gezien. (Миний харж байсан хамгийн сайхан нь.) Hij is te laat, wat vervelend is. (Тэр хоцорсон нь харамсалтай. wat нь эхний өгүүлбэр бүхлийг заана.)",
        ),
      ),
      text(
        bi("Wat or dat?", "Wat уу, dat уу?"),
        bi(
          "With a het-noun use dat; with alles / iets / niets and with a superlative use wat. Compare: Het boek dat ik las (het-noun) – Alles wat ik las (alles). Both clauses send the verb to the end. A relative clause is separated by commas only when it adds extra information.",
          "Het-нэр үгтэй dat; alles / iets / niets болон дээд зэргийн дараа wat. Харьцуул: Het boek dat ik las (het-нэр үг) – Alles wat ik las (alles). Хоёр өгүүлбэрт үйл үг төгсгөлд орно. Нэмэлт мэдээлэл өгөх үед л харьцангуй өгүүлбэрийг таслалаар тусгаарлана.",
        ),
      ),
    ],
    vocabulary: [
      w("alles", "аллэс", "everything", "бүх зүйл"),
      w("iets", "иртс", "something", "ямар нэг зүйл"),
      w("niets", "нитс", "nothing", "юу ч"),
      w("het mooiste", "хэт моойстэ", "the most beautiful", "хамгийн сайхан нь"),
      w("ooit", "оойт", "ever", "хэзээ нэгэн цагт"),
      w("nooit", "ноойт", "never", "хэзээ ч"),
      w("vervelend", "фэрвэлэнт", "annoying, unpleasant", "эвгүй, харамсалтай"),
      w("weinig", "вэйнэх", "little, few", "бага, цөөн"),
    ],
    examples: [
      ex("Alles wat je zegt, is waar.", "аллэс ват йэ зэхт ис ваар", "Чиний хэлсэн бүхэн үнэн."),
      ex("Dit is iets wat ik nooit vergeet.", "дит ис иртс ват ик ноойт фэрхээт", "Энэ бол би хэзээ ч мартдаггүй зүйл."),
      ex("Het is het mooiste wat ik ooit zag.", "хэт ис хэт моойстэ ват ик оойт зах", "Энэ бол миний харж байсан хамгийн сайхан нь."),
      ex("Hij is te laat, wat vervelend is.", "хэй ис тэ лаат ват фэрвэлэнт ис", "Тэр хоцорсон нь харамсалтай."),
    ],
    quiz: quiz([
      q("q1", bi("Alles ___ ik weet, heb ik gelezen.", "Alles ___ ik weet, heb ik gelezen."), [o("wat"), o("die"), o("dat")], 0),
      q("q2", bi("Het boek ___ ik las, was mooi.", "Het boek ___ ik las, was mooi."), [o("wat"), o("dat"), o("die")], 1),
      q("q3", bi("Het is het beste ___ er is.", "Het is het beste ___ er is."), [o("dat"), o("die"), o("wat")], 2),
    ]),
  },
);

const studyAdvice = lesson(
  "studiekeuze-schrijven",
  bi("Choosing a study: giving advice and reasons", "Сургалт сонгох: зөвлөгөө ба шалтгаан"),
  bi("Putting together omdat, zodat, dat, of and zou in a short text.", "Omdat, zodat, dat, of, zou-г товч бичвэрт нэгтгэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("A short message to a study adviser", "Сургалтын зөвлөхөд бичих товч захидал"),
        bi(
          "Beste mevrouw De Vries,\n\nIk wil graag een opleiding volgen, omdat ik in Nederland als boekhouder wil werken. In Mongolië heb ik economie gestudeerd. Ik wil weten of mijn diploma erkend wordt en welke cursus ik kan volgen. Mijn Nederlands is niveau B1, zodat ik de lessen kan begrijpen, maar schrijven vind ik nog moeilijk. Zou u mij kunnen adviseren? Ik ben bereid om ook in de avond te studeren.\n\nMet vriendelijke groet,\nBolor Erdene",
          "Эрхэм хатагтай Де Врис,\n\nБи Нидерландад нягтлан бодогчоор ажиллахыг хүсдэг учраас сургалтанд хамрагдахыг хүсч байна. Монголд эдийн засаг сурсан. Миний диплом хүлээн зөвшөөрөгдөх эсэх болон аль курст суралцаж болохыг мэдэхийг хүсч байна. Миний голланд хэл B1 түвшинд, хичээлийг ойлгож чадна, гэхдээ бичих нь одоо ч хэцүү. Та надад зөвлөгөө өгөх боломжтой юу? Би оройн цагаар ч суралцахад бэлэн.\n\nХүндэтгэсэн,\nБолор Эрдэнэ",
        ),
      ),
      note(bi("Formal letters: “Beste mevrouw/meneer …”, “Met vriendelijke groet”. Use u and “zou u … kunnen” for polite requests.", "Албан захидал: “Beste mevrouw/meneer …”, “Met vriendelijke groet”. Эелдэг хүсэлтэд u ба “zou u … kunnen” хэрэглэ.")),
    ],
    vocabulary: [
      w("de boekhouder", "дэ букхаудэр", "the accountant", "нягтлан бодогч"),
      w("adviseren", "атвизээрэн", "to advise", "зөвлөх"),
      w("bereid", "бэрэйт", "willing, prepared", "бэлэн, дуртай"),
      w("in de avond", "ин дэ аавонт", "in the evening", "орой"),
      w("beste mevrouw", "бэстэ мэвроу", "dear madam", "эрхэм хатагтай"),
      w("met vriendelijke groet", "мэт врийндэлэкэ хрут", "kind regards", "хүндэтгэсэн"),
      w("een cursus volgen", "эн курсюс фолхэн", "to take a course", "курст суралцах"),
      w("het niveau", "хэт нивоо", "the level", "түвшин"),
    ],
    examples: [
      ex("Ik wil weten of mijn diploma erkend wordt.", "ик вил вээтэн оф мэйн дипломаа эркэнт вордт", "Миний диплом хүлээн зөвшөөрөгдөх эсэхийг мэдэхийг хүсч байна."),
      ex("Zou u mij kunnen adviseren?", "зау ю мэй кюннэн атвизээрэн", "Та надад зөвлөгөө өгч чадах уу?"),
      ex("Ik studeer 's avonds, zodat ik overdag kan werken.", "ик стюдээр саавонтс зодат ик оовэрдах кан вэркэн", "Би өдөр ажиллахын тулд орой сурдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Why does she want to study?", "Тэр яагаад сурахыг хүсэж байна вэ?"), [bi("To work as an accountant", "Нягтлан бодогчоор ажиллахын тулд"), bi("To teach Mongolian", "Монгол хэл заахын тулд"), bi("To retire early", "Эрт тэтгэвэрт гарахын тулд")], 0),
      q("q2", bi("She asks…", "Тэр асууж байна…"), [bi("whether her diploma is recognised", "дипломоо хүлээн зөвшөөрөх эсэхийг"), bi("how much the course costs", "курсын үнийг"), bi("where the school is", "сургууль хаана байгааг")], 0),
      q("q3", bi("A formal polite request starts with…", "Албан эелдэг хүсэлт эхэлдэг нь…"), [o("Geef me advies."), o("Zou u mij kunnen adviseren?"), o("Je moet adviseren.")], 1),
    ]),
  },
);

const parentTeacher = lesson(
  "gesprek-oudergesprek",
  bi("Dialogue: Parent-teacher meeting", "Харилцан яриа: Эцэг эхийн уулзалт"),
  bi("A mother talks to her daughter's teacher.", "Ээж охиныхоо багштай ярилцана."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Leraar: Fijn dat u er bent. Uw dochter Sarnai doet het goed op school.\nMoeder: Dat hoor ik graag. Vindt u dat ze genoeg Nederlands spreekt?\nLeraar: Ze praat veel, hoewel ze soms nog fouten maakt. Wat ik het mooiste vind, is dat ze durft te vragen.\nMoeder: Moet ze thuis nog iets doen?\nLeraar: Ze zou elke dag tien minuten kunnen lezen, zodat haar woordenschat groeit.\nMoeder: Dan lezen we samen. Mag ik u nog iets vragen? Weet u of er een huiswerkklas is?\nLeraar: Ja, die is er op dinsdag en donderdag. Ik geef u het formulier mee.",
          "Багш: Ирсэнд баяртай байна. Таны охин Сарнай сургууль дээр сайн сурч байна.\nЭх: Сонсоход таатай байна. Голланд хэлээр хангалттай ярьдаг гэж үзэж байна уу?\nБагш: Олон ярьдаг, заримдаа алдаа гаргадаг ч гэсэн. Надад хамгийн их таалагддаг нь тэр асуухаас айдаггүй.\nЭх: Гэртээ нэмж хийх зүйл байна уу?\nБагш: Үгийн сангаа нэмэхийн тулд өдөр бүр арван минут унших сайн байх болов уу.\nЭх: Тэгвэл бид хамт уншина. Нэг зүйл асууж болох уу? Гэрийн даалгаврын анги байгаа эсэхийг мэдэх үү?\nБагш: Тийм, мягмар, пүрэв гарагт байдаг. Маягтыг тань өгье.",
        ),
      ),
    ],
    vocabulary: [
      w("de dochter", "дэ дохтэр", "the daughter", "охин"),
      w("de woordenschat", "дэ воордэнсхат", "the vocabulary", "үгийн сан"),
      w("durven", "дюрвэн", "to dare", "зүрхлэх"),
      w("soms", "сомс", "sometimes", "заримдаа"),
      w("de fout", "дэ фаут", "the mistake", "алдаа"),
      w("groeien", "хрүйэн", "to grow", "өсөх"),
      w("de huiswerkklas", "дэ хойсвэркклас", "homework class", "гэрийн даалгаврын анги"),
      w("meegeven", "мээхээвэн", "to give along", "хамт өгөх"),
    ],
    examples: [
      ex("Uw dochter doet het goed op school.", "юв дохтэр дут хэт хоот оп схоол", "Таны охин сургууль дээр сайн сурч байна."),
      ex("Weet u of er een huiswerkklas is?", "вээт ю оф эр эн хойсвэркклас ис", "Гэрийн даалгаврын анги байгаа эсэхийг мэдэх үү?"),
      ex("Ze zou elke dag kunnen lezen.", "зэ зау элкэ дах кюннэн лээзэн", "Тэр өдөр бүр уншиж болох юм."),
    ],
    quiz: quiz([
      q("q1", bi("What does the teacher like most?", "Багшид хамгийн их таалагддаг нь юу вэ?"), [bi("She dares to ask", "Тэр асуухаас айдаггүй"), bi("She is never late", "Тэр хэзээ ч хоцордоггүй"), bi("She has good grades", "Тэр өндөр дүнтэй")], 0),
      q("q2", bi("What does the teacher advise?", "Багш юу зөвлөж байна?"), [bi("Reading ten minutes a day", "Өдөр бүр 10 минут унших"), bi("Moving schools", "Сургууль солих"), bi("Watching TV", "Телевиз үзэх")], 0),
      q("q3", bi("When is the homework class?", "Гэрийн даалгаврын анги хэзээ вэ?"), [bi("Tuesday and Thursday", "Мягмар, пүрэв"), bi("Monday and Friday", "Даваа, баасан"), bi("Wednesday only", "Зөвхөн лхагва")], 0),
    ]),
  },
);

/* ───────────── Module 9: Culture, society and everyday problems ───────────── */

const dutchCulture = lesson(
  "cultuur-en-tradities",
  bi("Culture and traditions", "Соёл ба уламжлал"),
  bi("Koningsdag, Sinterklaas, museums and festivals.", "Koningsdag, Sinterklaas, музей, наадам."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dutch and Flemish traditions", "Голланд, Фламандын уламжлал"),
        bi(
          "On 27 April the Dutch celebrate Koningsdag (King's Day) with orange clothes and a vrijmarkt, where everyone sells second-hand things in the street. On 5 December Sinterklaas brings presents; in Flanders children also get gifts on 6 December. In summer there are many festivals (festivals) and in winter people skate on natural ice when it freezes (schaatsen). Museums such as the Rijksmuseum and the Van Gogh Museum are popular; many have a Museumkaart.\n\nCompare with Naadam in Mongolia: Dutch and Flemish people also love local festivals, markets and music.",
          "4-р сарын 27-нд голландчууд Koningsdag (Хааны өдөр)-ийг улбар шар хувцастайгаар тэмдэглэж, vrijmarkt дээр хүн бүр хуучин эдлэлээ гудамжинд зардаг. 12-р сарын 5-нд Sinterklaas бэлэг авчирдаг; Фландрт хүүхдүүд 12-р сарын 6-нд ч бэлэг авдаг. Зун олон наадам (festivals) болж, өвөл мөс хөлдөхөд байгалийн мөсөн дээр гулгадаг (schaatsen). Rijksmuseum, Van Gogh Museum зэрэг музей алдартай, олонд нь Museumkaart хүчинтэй.\n\nМонголын Наадамтай харьцуулбал: голланд, фламандчууд ч орон нутгийн наадам, зах, хөгжмийг их хайрладаг.",
        ),
      ),
    ],
    vocabulary: [
      w("de traditie", "дэ традитси", "the tradition", "уламжлал"),
      w("het feest", "хэт фээст", "the party, celebration", "баяр"),
      w("het cadeau", "хэт кадоо", "the gift", "бэлэг"),
      w("de vrijmarkt", "дэ врэймаркт", "the free market (street sale)", "гудамжны зах"),
      w("schaatsen", "схаатсэн", "to ice skate", "мөсөн гулгуур"),
      w("het museum", "хэт мюзээюм", "the museum", "музей"),
      w("vieren", "фирэн", "to celebrate", "тэмдэглэх"),
      w("oranje", "оранйэ", "orange", "улбар шар"),
    ],
    examples: [
      ex("Op Koningsdag dragen veel mensen oranje.", "оп конингсдах драахэн фээл мэнсэн оранйэ", "Хааны өдөр олон хүн улбар шар хувцас өмсдөг."),
      ex("Wanneer vieren jullie Naadam?", "ванээр фирэн юллий наадам", "Та нар Наадмыг хэзээ тэмдэглэдэг вэ?"),
      ex("Sinterklaas brengt cadeaus voor de kinderen.", "синтэрклаас брэнгт кадоос воор дэ киндэрэн", "Синтерклаас хүүхдүүдэд бэлэг авчирдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Koningsdag is on…", "Koningsdag болдог өдөр…"), [bi("27 April", "4-р сарын 27"), bi("5 December", "12-р сарын 5"), bi("1 January", "1-р сарын 1")], 0),
      q("q2", bi("“vieren” means…", "“vieren” гэдэг нь…"), [bi("to celebrate", "тэмдэглэх"), bi("to buy", "худалдан авах"), bi("to forget", "мартах")], 0),
      q("q3", bi("What is “schaatsen”?", "“schaatsen” гэж юу вэ?"), [bi("Ice skating", "Мөсөн гулгуур"), bi("Cycling", "Дугуй унах"), bi("Swimming", "Усанд сэлэх")], 0),
    ]),
  },
);

const opinions = lesson(
  "mening-geven",
  bi("Giving your opinion", "Үзэл бодлоо илэрхийлэх"),
  bi("Ik vind dat…, volgens mij…, ik ben het ermee eens: agreeing and disagreeing.", "Ik vind dat…, volgens mij…, ik ben het ermee eens: санал нийлэх, нийлэхгүй байх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Phrases for opinions", "Үзэл бодлын хэллэг"),
        bi(
          "Giving an opinion: Ik vind dat… / Ik denk dat… / Volgens mij… / Naar mijn mening…\nAgreeing: Ik ben het ermee eens. / Daar heb je gelijk in. / Precies!\nDisagreeing politely: Ik ben het er niet mee eens. / Dat zie ik anders. / Aan de ene kant… aan de andere kant…\n\nWith “dat” the verb goes to the end: Ik vind dat iedereen moet stemmen. With “volgens mij” word order is normal: Volgens mij is dat waar.",
          "Үзэл бодол хэлэх: Ik vind dat… / Ik denk dat… (Миний бодлоор…) / Volgens mij… / Naar mijn mening… (Миний санаж байгаагаар…)\nСанал нийлэх: Ik ben het ermee eens. (Би санал нэг байна.) / Daar heb je gelijk in. (Чи зөв.) / Precies! (Яг тийм!)\nУ хүндэтгэлтэй санал зөрөх: Ik ben het er niet mee eens. / Dat zie ik anders. (Би өөрөөр харж байна.) / Aan de ene kant… aan de andere kant… (Нэг талаас… нөгөө талаас…)\n\n“dat”-тай үед үйл үг төгсгөлд орно: Ik vind dat iedereen moet stemmen. “volgens mij”-ийн дараа энгийн дараалал: Volgens mij is dat waar.",
        ),
      ),
      text(
        bi("Er and prepositions in opinions", "Саналд er ба угтвар үг"),
        bi(
          "“ermee eens zijn” is a fixed phrase using er + met: Ik ben het ermee eens (I agree with it). Other: Ik heb er een mening over. (I have an opinion about it.) Wat vind je ervan? (What do you think of it?) Dat hangt ervan af. (It depends.)",
          "“ermee eens zijn” нь er + met-тэй тогтмол хэллэг: Ik ben het ermee eens (Би үүнтэй санал нэг). Бусад: Ik heb er een mening over. (Үүний талаар миний үзэл бодол бий.) Wat vind je ervan? (Чи үүнийг яаж үзэж байна?) Dat hangt ervan af. (Энэ нь нөхцөл байдлаас хамаарна.)",
        ),
      ),
    ],
    vocabulary: [
      w("de mening", "дэ мээнинг", "the opinion", "үзэл бодол"),
      w("volgens mij", "фолхэнс мэй", "in my opinion", "миний бодлоор"),
      w("eens zijn", "ээнс зэйн", "to agree", "санал нэг байх"),
      w("gelijk hebben", "хэлэйк хэббэн", "to be right", "зөв байх"),
      w("anders", "андэрс", "different(ly)", "өөр, өөрөөр"),
      w("aan de ene kant", "аан дэ ээнэ кант", "on the one hand", "нэг талаас"),
      w("stemmen", "стэммэн", "to vote", "санал өгөх"),
      w("het hangt ervan af", "хэт хангт эрфан аф", "it depends", "энэ нь хамаарна"),
    ],
    examples: [
      ex("Ik vind dat iedereen moet stemmen.", "ик финт дат идэрээн мут стэммэн", "Хүн бүр санал өгөх ёстой гэж би бодож байна."),
      ex("Volgens mij heb je gelijk.", "фолхэнс мэй хэп йэ хэлэйк", "Миний бодлоор чи зөв."),
      ex("Ik ben het er niet mee eens.", "ик бэн хэт эр нийт мээ ээнс", "Би үүнтэй санал нийлэхгүй байна."),
      ex("Dat hangt ervan af.", "дат хангт эрфан аф", "Энэ нь нөхцөл байдлаас хамаарна."),
    ],
    quiz: quiz([
      q("q1", bi("“I agree” is…", "“Би санал нэг байна” гэдэг…"), [o("Ik ben het ermee eens."), o("Ik ben het niet eens."), o("Ik heb het gelijk.")], 0),
      q("q2", bi("Ik vind ___ iedereen mag meedoen.", "Ik vind ___ iedereen mag meedoen."), [o("of"), o("dat"), o("wat")], 1),
      q("q3", bi("A polite way to disagree?", "Эелдгээр санал нийлэхгүй байх нь?"), [o("Dat zie ik anders."), o("Je bent gek."), o("Dat is stom.")], 0),
    ]),
  },
);

const homeProblems = lesson(
  "problemen-in-huis",
  bi("Problems at home", "Гэрт гарсан асуудал"),
  bi("A broken tap, a leak, noisy neighbours: reporting and asking for repairs.", "Цорго эвдэрсэн, гоожиж байна, хөрш чимээтэй: мэдэгдэх, засвар хүсэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Describing the problem", "Асуудлыг тайлбарлах"),
        bi(
          "Use words like: lekken (to leak), kapot (broken), het werkt niet, er is een gat in…, het stinkt. Say how long: Het lekt al drie dagen. (Present tense + al = it has been going on.) Say what you did: Ik heb de hoofdkraan dichtgedraaid. With a repair request use passive and zou: Kan de kraan worden gerepareerd? Zou iemand vandaag kunnen komen?\n\nIn Dutch rental homes the landlord (de verhuurder) must repair serious defects (gebreken); small things (kleine reparaties) are for the tenant (de huurder).",
          "Ашиглах үгс: lekken (гоожих), kapot (эвдэрсэн), het werkt niet (ажиллахгүй), er is een gat in… (…д нүх байна), het stinkt (өмхөрч байна). Хэр удаан болсныг хэл: Het lekt al drie dagen. (Одоо цаг + al = гурав хоног болж байна.) Юу хийснээ хэл: Ik heb de hoofdkraan dichtgedraaid. (Үндсэн цоргыг хаасан.) Засварыг хүсэхдээ үйлдэгдэх хэв, zou: Kan de kraan worden gerepareerd? Zou iemand vandaag kunnen komen?\n\nГолландын түрээсийн байранд ноцтой гэмтлийг түрээслүүлэгч (de verhuurder) засна; жижиг засвар түрээслэгчийн (de huurder) үүрэг.",
        ),
      ),
      note(bi("For urgent problems (gas smell, flooding) call the emergency number of the landlord or 112 if there is danger.", "Яаралтай асуудалд (хий үнэртэх, үерлэх) түрээслүүлэгчийн яаралтай дугаар руу, аюултай бол 112 руу залга.")),
    ],
    vocabulary: [
      w("lekken", "лэккэн", "to leak", "гоожих"),
      w("de kraan", "дэ краан", "the tap", "цорго"),
      w("de verhuurder", "дэ фэрхюрдэр", "the landlord", "түрээслүүлэгч"),
      w("de huurder", "дэ хюрдэр", "the tenant", "түрээслэгч"),
      w("het gebrek", "хэт хэбрэк", "the defect", "гэмтэл, согог"),
      w("de buren", "дэ бюрэн", "the neighbours", "хөршүүд"),
      w("de overlast", "дэ оовэрласт", "nuisance, disturbance", "төвөг, чимээ шуугиан"),
      w("repareren", "рэпарээрэн", "to repair", "засах"),
    ],
    examples: [
      ex("De kraan lekt al drie dagen.", "дэ краан лэкт ал дрий дахэн", "Цорго гурав хоногоос хойш гоожиж байна."),
      ex("Kan de verwarming worden gerepareerd?", "кан дэ фэрварминг вордэн хэрэпарээрт", "Халаалтыг засч болох уу?"),
      ex("De buren maken elke avond lawaai.", "дэ бюрэн маакэн элкэ аавонт лаваай", "Хөршүүд орой бүр чимээ гаргадаг."),
      ex("Zou iemand vandaag kunnen komen?", "зау имант фандаах кюннэн коомэн", "Өнөөдөр хэн нэг нь ирж чадах болов уу?"),
    ],
    quiz: quiz([
      q("q1", bi("De kraan ___ al drie dagen.", "De kraan ___ al drie dagen."), [o("lekt"), o("lekte"), o("heeft gelekt")], 0, bi("Present + al = still going on.", "Одоо цаг + al = үргэлжилж байна.")),
      q("q2", bi("Who repairs serious defects?", "Ноцтой гэмтлийг хэн засдаг вэ?"), [bi("The tenant", "Түрээслэгч"), bi("The landlord", "Түрээслүүлэгч"), bi("The neighbour", "Хөрш")], 1),
      q("q3", bi("Which request is polite and passive?", "Аль хүсэлт эелдэг бөгөөд үйлдэгдэх хэвтэй вэ?"), [o("Repareer de kraan!"), o("Kan de kraan worden gerepareerd?"), o("Ik repareer de kraan.")], 1),
    ]),
  },
);

const complaintLetter = lesson(
  "een-klacht-schrijven",
  bi("Writing a complaint", "Гомдол бичих"),
  bi("A formal email to the landlord or a company.", "Түрээслүүлэгч эсвэл компанид албан имэйл."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Structure of a complaint", "Гомдлын бүтэц"),
        bi(
          "1. Subject (onderwerp): Klacht over lekkage.\n2. Greeting: Geachte heer/mevrouw,\n3. The problem and the date: Op 12 november ontdekte ik dat er water uit het plafond lekt.\n4. What you did: Ik heb u op 13 november gebeld, maar er is nog niets gebeurd.\n5. What you ask: Ik verzoek u de lekkage uiterlijk volgende week te laten herstellen.\n6. Closing: Met vriendelijke groet, naam.\n\nTone: stay polite and factual. Use u, formal verbs (verzoeken, ontdekken, constateren) and the passive.",
          "1. Гарчиг (onderwerp): Klacht over lekkage. (Гоожилтын тухай гомдол.)\n2. Мэндчилгээ: Geachte heer/mevrouw, (Эрхэм ноён/хатагтай,)\n3. Асуудал ба огноо: Op 12 november ontdekte ik dat er water uit het plafond lekt. (11-р сарын 12-нд тааз руу ус гоожиж байгааг анзаарсан.)\n4. Юу хийснээ: Ik heb u op 13 november gebeld, maar er is nog niets gebeurd. (13-нд залгасан ч юу ч болоогүй.)\n5. Хүсэлт: Ik verzoek u de lekkage uiterlijk volgende week te laten herstellen. (Гоожилтыг хамгийн хоцроо ирэх долоо хоногт засуулахыг хүсч байна.)\n6. Төгсгөл: Met vriendelijke groet, нэр.\n\nӨнгө аяс: эелдэг, баримттай. u, албан үйл үг (verzoeken, ontdekken, constateren) ба үйлдэгдэх хэв хэрэглэ.",
        ),
      ),
      note(bi("“te laten herstellen” = to have something repaired: Ik laat de kraan repareren.", "“te laten herstellen” = засуулах: Ik laat de kraan repareren. (Цоргыг засуулна.)")),
    ],
    vocabulary: [
      w("de klacht", "дэ клахт", "the complaint", "гомдол"),
      w("geachte", "хэахтэ", "dear (formal)", "эрхэм"),
      w("het plafond", "хэт плафонт", "the ceiling", "тааз"),
      w("de lekkage", "дэ лэккаажэ", "the leak", "гоожилт"),
      w("verzoeken", "фэрзуукэн", "to request (formal)", "хүсэх (албан)"),
      w("uiterlijk", "ойтэрлэк", "at the latest", "хамгийн хоцроо"),
      w("herstellen", "хэрстэллэн", "to repair, restore", "засах, сэргээх"),
      w("gebeuren", "хэбөөрэн", "to happen", "болох"),
    ],
    examples: [
      ex("Geachte heer, ik schrijf u over een lekkage.", "хэахтэ хээр ик схрэйф ю оовэр эн лэккаажэ", "Эрхэм ноён, би гоожилтын талаар танд бичиж байна."),
      ex("Ik heb u gebeld, maar er is niets gebeurd.", "ик хэп ю хэбэлт маар эр ис ниртс хэбөөрт", "Би танд залгасан ч юу ч болоогүй."),
      ex("Ik verzoek u het te laten herstellen.", "ик фэрзуук ю хэт тэ лаатэн хэрстэллэн", "Үүнийг засуулахыг хүсч байна."),
    ],
    quiz: quiz([
      q("q1", bi("A formal greeting for an unknown man:", "Танихгүй эрэгтэйд албан мэндчилгээ:"), [o("Geachte heer,"), o("Hoi!"), o("Dag jij,")], 0),
      q("q2", bi("“uiterlijk volgende week” means…", "“uiterlijk volgende week” гэдэг нь…"), [bi("at the latest next week", "ирэх долоо хоногоос хоцроохгүй"), bi("not before next week", "ирэх долоо хоногоос өмнө биш"), bi("every week", "долоо хоног бүр")], 0),
      q("q3", bi("What belongs in the first sentences?", "Эхний өгүүлбэрт юу байх вэ?"), [bi("The problem and the date", "Асуудал ба огноо"), bi("Your whole life story", "Амьдралын түүх"), bi("A joke", "Хошин яриа")], 0),
    ]),
  },
);

const landlordDialogue = lesson(
  "gesprek-met-de-verhuurder",
  bi("Dialogue: Phoning the landlord", "Харилцан яриа: Түрээслүүлэгчтэй утсаар"),
  bi("A tenant reports a leak and agrees on a repair.", "Түрээслэгч гоожилтыг мэдэгдэж засварын талаар тохирно."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Huurder: Goedemorgen, met Tuya Batbayar. Ik bel over een lekkage in mijn badkamer.\nVerhuurder: Dat is vervelend. Hoe lang heeft u er last van?\nHuurder: Sinds zondag. Er druppelt water van het plafond.\nVerhuurder: Heeft u er een foto van gemaakt?\nHuurder: Ja, ik heb een foto gestuurd. Zou er iemand morgen kunnen komen?\nVerhuurder: Ik laat de loodgieter morgen tussen negen en twaalf langskomen.\nHuurder: Prima. Wordt het ook echt gerepareerd?\nVerhuurder: Ja, de lekkage wordt deze week verholpen.",
          "Түрээслэгч: Өглөөний мэнд, Туяа Батбаяр байна. Угаалгын өрөөний гоожилтын талаар залгаж байна.\nТүрээслүүлэгч: Харамсалтай. Хэр удаан төвөг учруулж байна вэ?\nТүрээслэгч: Ням гарагаас хойш. Тааз руу ус дусаж байна.\nТүрээслүүлэгч: Зураг авсан уу?\nТүрээслэгч: Тийм, зураг илгээсэн. Маргааш хэн нэг нь ирж чадах болов уу?\nТүрээслүүлэгч: Маргааш 9-12 цагийн хооронд сантехникчийг очуулъя.\nТүрээслэгч: Сайн байна. Үнэхээр засагдах уу?\nТүрээслүүлэгч: Тийм, гоожилт энэ долоо хоногт засагдана.",
        ),
      ),
    ],
    vocabulary: [
      w("de badkamer", "дэ бадкаамэр", "the bathroom", "угаалгын өрөө"),
      w("druppelen", "дрюппэлэн", "to drip", "дусах"),
      w("de loodgieter", "дэ лоодхитэр", "the plumber", "сантехникч"),
      w("langskomen", "лангскоомэн", "to come by", "дайран ирэх"),
      w("de foto", "дэ фоото", "the photo", "зураг"),
      w("last hebben van", "ласт хэббэн фан", "to be bothered by", "…д төвөг учрах"),
      w("tussen", "тюссэн", "between", "хооронд"),
      w("prima", "приймаа", "fine, excellent", "сайн, зүгээр"),
    ],
    examples: [
      ex("Ik heb er last van sinds zondag.", "ик хэп эр ласт фан синтс зондах", "Ням гарагаас хойш төвөг болж байна."),
      ex("De loodgieter komt morgen langs.", "дэ лоодхитэр комт морхэн ланс", "Сантехникч маргааш дайрна."),
      ex("De lekkage wordt deze week verholpen.", "дэ лэккаажэ вордт дээзэ вээк фэрхолпэн", "Гоожилт энэ долоо хоногт засагдана."),
    ],
    quiz: quiz([
      q("q1", bi("How long has the tenant had the problem?", "Түрээслэгч хэр удаан асуудалтай байна?"), [bi("Since Sunday", "Ням гарагаас хойш"), bi("Since last year", "Өнгөрсөн жилээс"), bi("Since today", "Өнөөдрөөс")], 0),
      q("q2", bi("When does the plumber come?", "Сантехникч хэзээ ирэх вэ?"), [bi("Tomorrow between nine and twelve", "Маргааш 9-12 цагт"), bi("Today at noon", "Өнөөдөр үд дунд"), bi("Next month", "Ирэх сард")], 0),
      q("q3", bi("What did the tenant send?", "Түрээслэгч юу илгээсэн бэ?"), [bi("A photo", "Зураг"), bi("A letter", "Захидал"), bi("A key", "Түлхүүр")], 0),
    ]),
  },
);

/* ───────────── Module 10: Review, practice and assessment ───────────── */

const reviewTenses = lesson(
  "herhaling-tijden-en-passief",
  bi("Review: tenses, the passive and the conditional", "Давтлага: цаг, үйлдэгдэх хэв, нөхцөлт хэлбэр"),
  bi("Imperfectum, perfectum, plusquamperfectum, passive and zou in one overview.", "Imperfectum, perfectum, plusquamperfectum, үйлдэгдэх хэв, zou нэг дор."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Overview of the tenses", "Цагийн тойм"),
        bi(
          "Present: ik werk. Imperfectum: ik werkte (story, background, habit). Perfectum: ik heb gewerkt (finished, conversation). Plusquamperfectum: ik had gewerkt (before another past moment: Nadat ik had gewerkt, ging ik naar huis). Future: ik ga werken / ik zal werken. Conditional: ik zou werken (polite, advice, imagined).\n\nPassive: present het wordt gedaan, imperfectum het werd gedaan, perfectum het is gedaan, modal het moet worden gedaan.",
          "Одоо: ik werk. Imperfectum: ik werkte (түүх, орчин, дадал). Perfectum: ik heb gewerkt (дууссан, яриа). Plusquamperfectum: ik had gewerkt (өөр өнгөрсөн агшнаас өмнө: Nadat ik had gewerkt, ging ik naar huis). Ирээдүй: ik ga werken / ik zal werken. Нөхцөлт: ik zou werken (эелдэг, зөвлөгөө, төсөөлөл).\n\nҮйлдэгдэх хэв: одоо het wordt gedaan, imperfectum het werd gedaan, perfectum het is gedaan, модальтай het moet worden gedaan.",
        ),
      ),
      text(
        bi("Check yourself", "Өөрийгөө шалга"),
        bi(
          "Ask three questions about every sentence: (1) When did it happen: now, before, before that? (2) Is the doer important: if not, use the passive. (3) Is it real or imagined: if imagined, use zou. Example: Als ik meer tijd had, zou ik vaker lezen. (If I had more time, I would read more often.)",
          "Өгүүлбэр бүрт гурван асуулт тавь: (1) Хэзээ болсон бэ: одоо, өмнө, түүнээс ч өмнө? (2) Үйлдэгч чухал уу: үгүй бол үйлдэгдэх хэв. (3) Бодит үү, төсөөлөл үү: төсөөлөл бол zou. Жишээ: Als ik meer tijd had, zou ik vaker lezen. (Хэрэв надад илүү цаг байсан бол би илүү олон унших байсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("de tijd", "дэ тэйт", "the tense; time", "цаг"),
      w("het verleden", "хэт фэрлээдэн", "the past", "өнгөрсөн"),
      w("de toekomst", "дэ тукомст", "the future", "ирээдүй"),
      w("de gewoonte", "дэ хэвоонтэ", "the habit", "дадал"),
      w("de aanbeveling", "дэ аанбэвээлинг", "the recommendation", "зөвлөмж"),
      w("voorstellen", "воорстэллэн", "to imagine; propose", "төсөөлөх; санал болгох"),
      w("eerder", "ээрдэр", "earlier", "өмнө нь"),
      w("vaker", "фаакэр", "more often", "илүү олон удаа"),
    ],
    examples: [
      ex("Nadat ik had gegeten, ging ik slapen.", "наадат ик хат хэхээтэн хинг ик слаапэн", "Идсэнийхээ дараа би унтсан."),
      ex("De brief is gisteren verstuurd.", "дэ брийф ис хистэрэн фэрстюрт", "Захидал өчигдөр илгээгдсэн."),
      ex("Als ik meer tijd had, zou ik vaker lezen.", "алс ик мээр тэйт хат зау ик фаакэр лээзэн", "Хэрэв илүү цаг байсан бол илүү их уншина."),
      ex("Ik zou graag een afspraak willen maken.", "ик зау храах эн афспраак виллэн маакэн", "Би уулзалт товлохыг хүсэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Nadat hij ___ gebeld, ging ze naar buiten.", "Nadat hij ___ gebeld, ging ze naar buiten."), [o("had"), o("is"), o("werd")], 0),
      q("q2", bi("Als ik rijk was, ___ ik een huis kopen.", "Als ik rijk was, ___ ik een huis kopen."), [o("zou"), o("zal"), o("word")], 0),
      q("q3", bi("Which is the perfectum passive?", "Perfectum үйлдэгдэх хэв аль нь вэ?"), [o("Het wordt gedaan."), o("Het is gedaan."), o("Het werd gedaan.")], 1),
      q("q4", bi("For a habit in the past we prefer…", "Өнгөрсөн дадалд илүүд үздэг нь…"), [bi("the imperfectum", "imperfectum"), bi("the future", "ирээдүй"), bi("the present", "одоо цаг")], 0),
    ]),
  },
);

const reviewClauses = lesson(
  "herhaling-bijzinnen-en-er",
  bi("Review: subordinate clauses, relative clauses and er", "Давтлага: дагавар өгүүлбэр, харьцангуй өгүүлбэр, er"),
  bi("Omdat, hoewel, dat, of, die, wat, om … te and er in one view.", "Omdat, hoewel, dat, of, die, wat, om … te, er нэг дор."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("One rule: the verb goes to the end", "Нэг дүрэм: үйл үг төгсгөлд"),
        bi(
          "After omdat, hoewel, zodat, dat, of, toen, als, voordat, nadat, die, dat, wat, waar the conjugated verb is at the end. With two verbs: …omdat ik het heb gedaan / …omdat ik het gedaan heb. Separable verbs stay together: …dat hij morgen aankomt. After om: …om de trein te halen. If the subordinate clause is first, the main clause begins with its verb: Hoewel ik moe ben, ga ik naar de les.",
          "Omdat, hoewel, zodat, dat, of, toen, als, voordat, nadat, die, dat, wat, waar-ын дараа хувирсан үйл үг төгсгөлд орно. Хоёр үйл үгтэй: …omdat ik het heb gedaan / …omdat ik het gedaan heb. Салдаг үйл үг нэгдэнэ: …dat hij morgen aankomt. Om-ын дараа: …om de trein te halen. Дагавар өгүүлбэр эхэнд байвал гол өгүүлбэр үйл үгээрээ эхэлнэ: Hoewel ik moe ben, ga ik naar de les.",
        ),
      ),
      text(
        bi("Er and fixed prepositions", "Er ба тогтмол угтвар үг"),
        bi(
          "Er: place (ik woon er), existence (er is), quantity (ik heb er twee), with a preposition (ik wacht erop). Fixed prepositions: wachten op, denken aan, praten over, houden van, bang zijn voor. For things use er + preposition or waar + preposition; for people use preposition + hem/haar/hen or wie: Ik wacht op hem. Waarop wacht je? Op wie wacht je?",
          "Er: газар (ik woon er), оршихуй (er is), тоо (ik heb er twee), угтвартай (ik wacht erop). Тогтмол угтвар үг: wachten op (хүлээх), denken aan (бодох), praten over (ярих), houden van (дурлах, хайрлах), bang zijn voor (айх). Зүйлд er + угтвар эсвэл waar + угтвар; хүнд угтвар + hem/haar/hen эсвэл wie: Ik wacht op hem. Waarop wacht je? Op wie wacht je?",
        ),
      ),
    ],
    vocabulary: [
      w("wachten op", "вахтэн оп", "to wait for", "хүлээх"),
      w("denken aan", "дэнкэн аан", "to think of", "…-ийг бодох"),
      w("praten over", "прааттэн оовэр", "to talk about", "…-ийн тухай ярих"),
      w("houden van", "хаудэн фан", "to love, like", "дурлах, хайрлах"),
      w("bang zijn voor", "банг зэйн воор", "to be afraid of", "…-аас айх"),
      w("de les", "дэ лэс", "the lesson", "хичээл"),
      w("aankomen", "аанкоомэн", "to arrive", "ирэх"),
      w("halen", "хаалэн", "to catch; fetch", "хүрэх, авах"),
    ],
    examples: [
      ex("Hoewel ik moe ben, ga ik naar de les.", "хувэл ик му бэн хаа ик наар дэ лэс", "Ядарсан ч би хичээлдээ явна."),
      ex("Ik sta vroeg op om de trein te halen.", "ик ста врух оп ом дэ трэйн тэ хаалэн", "Би галт тэрэгнээ барихын тулд эрт босдог."),
      ex("Ik wacht op hem.", "ик вахт оп хэм", "Би түүнийг хүлээж байна."),
      ex("Waarop wacht je?", "ваарооп вахт йэ", "Юуг хүлээж байна?"),
    ],
    quiz: quiz([
      q("q1", bi("Ik weet niet, ___ hij morgen komt.", "Ik weet niet, ___ hij morgen komt."), [o("of"), o("om"), o("zodat")], 0),
      q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [o("Omdat hij aankomt morgen, wacht ik."), o("Omdat hij morgen aankomt, wacht ik."), o("Omdat hij morgen komt aan, wacht ik.")], 1),
      q("q3", bi("Ik denk aan mijn moeder. → ?", "Ik denk aan mijn moeder. → ?"), [o("Ik denk eraan."), o("Ik denk aan haar."), o("Ik denk waaraan.")], 1),
      q("q4", bi("Ik sta vroeg op ___ de trein te halen.", "Ik sta vroeg op ___ de trein te halen."), [o("om"), o("voor"), o("dat")], 0),
    ]),
  },
);

const writingPractice = lesson(
  "schrijfopdracht-formele-e-mail",
  bi("Writing practice: a formal email", "Бичих дадлага: албан имэйл"),
  bi("Plan, write and check a B1 email of about 100 words.", "Ойролцоогоор 100 үгтэй B1 имэйлийг төлөвлөх, бичих, шалгах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Task and model", "Даалгавар ба загвар"),
        bi(
          "Task (Staatsexamen style): You live in a flat. The lift has been broken for two weeks. Write an email to the housing association (de woningcorporatie): describe the problem, say what you have done and ask for a solution.\n\nModel:\nGeachte heer/mevrouw,\nIk woon op de vierde verdieping en de lift is al twee weken kapot. Dit is lastig omdat ik met een kinderwagen reis. Ik heb u vorige week gebeld, maar er is nog niets gebeurd. Zou u de lift zo snel mogelijk kunnen laten repareren? Kunt u mij laten weten wanneer dat gebeurt?\nMet vriendelijke groet,\nNaam",
          "Даалгавар (Staatsexamen маягаар): Та орон сууцанд амьдардаг. Цахилгаан шат хоёр долоо хоног эвдэрсэн. Орон сууцны нэгдэл (de woningcorporatie)-д имэйл бичиж асуудлыг тайлбарла, юу хийснээ хэл, шийдэл хүс.\n\nЗагвар:\nGeachte heer/mevrouw,\nIk woon op de vierde verdieping en de lift is al twee weken kapot. (Би 4-р давхарт амьдардаг бөгөөд лифт хоёр долоо хоногоос хойш эвдэрсэн.) Dit is lastig omdat ik met een kinderwagen reis. (Хүүхдийн тэргэнцэртэй явдаг учраас хэцүү.) Ik heb u vorige week gebeld, maar er is nog niets gebeurd. (Өнгөрсөн долоо хоногт залгасан ч юу ч болоогүй.) Zou u de lift zo snel mogelijk kunnen laten repareren? Kunt u mij laten weten wanneer dat gebeurt?\nMet vriendelijke groet,\nНэр",
        ),
      ),
      text(
        bi("Checklist", "Шалгах жагсаалт"),
        bi(
          "☐ Greeting and closing. ☐ Problem + since when (present + al). ☐ What you did (perfectum). ☐ A request with zou/kunt u. ☐ At least two subordinate clauses (omdat, dat, of). ☐ Verbs at the end of subordinate clauses. ☐ Spelling: -d/-t (hij wordt, hij werd), double vowels. Write the email in your notebook before the quiz.",
          "☐ Мэндчилгээ ба төгсгөл. ☐ Асуудал + хэзээнээс (одоо цаг + al). ☐ Юу хийсэн (perfectum). ☐ zou/kunt u-тай хүсэлт. ☐ Наад зах нь хоёр дагавар өгүүлбэр (omdat, dat, of). ☐ Дагавар өгүүлбэрт үйл үг төгсгөлд. ☐ Зөв бичих: -d/-t (hij wordt, hij werd), урт эгшиг. Асуултаас өмнө имэйлээ дэвтэртээ бич.",
        ),
      ),
    ],
    vocabulary: [
      w("de lift", "дэ лифт", "the lift", "цахилгаан шат"),
      w("de verdieping", "дэ фэрдипинг", "the floor", "давхар"),
      w("de woningcorporatie", "дэ воонингкорпорааси", "the housing association", "орон сууцны нэгдэл"),
      w("de kinderwagen", "дэ киндэрвахэн", "the pram", "хүүхдийн тэрэг"),
      w("lastig", "ластэх", "difficult, inconvenient", "төвөгтэй"),
      w("zo snel mogelijk", "зоо снэл моохэлэк", "as soon as possible", "аль болох түргэн"),
      w("laten weten", "лаатэн вээтэн", "to let know", "мэдэгдэх"),
      w("de oplossing", "дэ оплоссинг", "the solution", "шийдэл"),
    ],
    examples: [
      ex("De lift is al twee weken kapot.", "дэ лифт ис ал тавээ вээкэн капот", "Лифт хоёр долоо хоногоос хойш эвдэрсэн."),
      ex("Kunt u mij laten weten wanneer dat gebeurt?", "кюнт ю мэй лаатэн вээтэн ванээр дат хэбөөрт", "Хэзээ болохыг надад мэдэгдэж чадах уу?"),
      ex("Zou u het zo snel mogelijk kunnen repareren?", "зау ю хэт зоо снэл моохэлэк кюннэн рэпарээрэн", "Үүнийг аль болох түргэн засаж чадах болов уу?"),
    ],
    quiz: quiz([
      q("q1", bi("The lift ___ al twee weken kapot.", "The lift ___ al twee weken kapot."), [o("is"), o("was"), o("wordt")], 0),
      q("q2", bi("Which is the most polite request?", "Аль нь хамгийн эелдэг хүсэлт вэ?"), [o("Repareer de lift."), o("Zou u de lift kunnen repareren?"), o("U moet de lift repareren.")], 1),
      q("q3", bi("Write: “I have called you but nothing happened.”", "Сонго: “Би танд залгасан ч юу ч болоогүй.”"), [o("Ik heb u gebeld, maar er is niets gebeurd."), o("Ik belde u, maar niets gebeurd."), o("Ik heb u bellen, maar er niets gebeurt.")], 0),
    ]),
  },
);

const readingYear = lesson(
  "lezen-een-jaar-in-nederland",
  bi("Reading: A year in the Netherlands", "Унших: Нидерланд дахь нэг жил"),
  bi("A longer text that brings together past tenses, clauses, the passive and er.", "Өнгөрсөн цаг, дагавар өгүүлбэр, үйлдэгдэх хэв, er-ийг нэгтгэсэн урт бичвэр."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Een jaar geleden verhuisde ik naar Nederland. Toen ik aankwam, sprak ik nauwelijks Nederlands en ik wist niet hoe alles geregeld wordt. Mijn buurvrouw vertelde me dat ik me eerst moest inschrijven bij de gemeente, zodat ik een BSN kreeg. Dat deed ik, hoewel ik het formulier eerst niet begreep.\n\nIn de zomer begon ik met een cursus. Er werd veel geoefend, en ik vond het fijn dat de leraar geduldig was. Nadat ik drie maanden had gestudeerd, kon ik al een gesprek voeren. Op Koningsdag stond ik voor het eerst op de vrijmarkt: ik verkocht oude boeken. Ik heb er nog steeds goede herinneringen aan.\n\nVorige maand werd mijn diploma erkend. Ik zou graag als boekhouder werken, dus ik heb gesolliciteerd bij drie bedrijven. Ik wacht erop met spanning. Als alles goed gaat, kan ik volgend jaar beginnen.",
          "Нэг жилийн өмнө би Нидерланд руу нүүсэн. Ирэхэд голланд хэл бараг мэдэхгүй, бүх зүйл хэрхэн зохицуулагддагийг мэдэхгүй байлаа. Хөрш эмэгтэй надад эхлээд хотын захиргаанд бүртгүүлэх ёстой, тэгвэл BSN авна гэж хэлсэн. Эхэндээ маягтыг ойлгоогүй ч би үүнийг хийсэн.\n\nЗун курст орсон. Их дасгал хийдэг байсан, багш нь тэвчээртэй байсан нь надад таалагдсан. Гурван сар суралцсаны дараа би яриа өрнүүлж чаддаг болсон. Хааны өдөр анх удаа vrijmarkt дээр зогсож, хуучин ном зарсан. Үүнийг одоо ч сайхан дурсан санадаг.\n\nӨнгөрсөн сард миний диплом хүлээн зөвшөөрөгдсөн. Би нягтлан бодогчоор ажиллахыг хүсдэг тул гурван компанид өргөдөл өгсөн. Түүнийг хүлээж байгаа. Бүх зүйл сайн явбал ирэх жил эхэлж чадна.",
        ),
      ),
      note(bi("Find: two imperfectum verbs, one passive, one plusquamperfectum (nadat … had gestudeerd), and the use of er (erop).", "Ол: хоёр imperfectum үйл үг, нэг үйлдэгдэх хэв, нэг plusquamperfectum (nadat … had gestudeerd), er-ийн хэрэглээ (erop).")),
    ],
    vocabulary: [
      w("nauwelijks", "наувэлэкс", "hardly", "бараг"),
      w("zich inschrijven", "зих инсхрэйвэн", "to register", "бүртгүүлэх"),
      w("geduldig", "хэдюлдэх", "patient", "тэвчээртэй"),
      w("een gesprek voeren", "эн хэспрэк вуурэн", "to hold a conversation", "яриа өрнүүлэх"),
      w("de herinnering", "дэ хэриннэринг", "the memory", "дурсамж"),
      w("solliciteren", "соллисийтээрэн", "to apply (job)", "ажилд өргөдөл өгөх"),
      w("de spanning", "дэ спаннинг", "the tension, excitement", "түгшүүр, хүлээлт"),
      w("geregeld", "хэрээхэлт", "arranged", "зохицуулагдсан"),
    ],
    examples: [
      ex("Nadat ik drie maanden had gestudeerd, kon ik praten.", "наадат ик дрий маанденн хат хэстюдээрт кон ик пратэн", "Гурван сар суралцсаны дараа би ярьж чаддаг болсон."),
      ex("Ik wacht erop met spanning.", "ик вахт эроп мэт спаннинг", "Би түүнийг түгшүүртэй хүлээж байна."),
      ex("Vorige maand werd mijn diploma erkend.", "форэхэ маант вэрд мэйн дипломаа эркэнт", "Өнгөрсөн сард миний диплом хүлээн зөвшөөрөгдсөн."),
    ],
    quiz: quiz([
      q("q1", bi("Why did she register with the municipality?", "Тэр яагаад хотын захиргаанд бүртгүүлсэн бэ?"), [bi("To get a BSN", "BSN авахын тулд"), bi("To buy a bike", "Дугуй авахын тулд"), bi("To book a flight", "Нислэг захиалахын тулд")], 0),
      q("q2", bi("What happened last month?", "Өнгөрсөн сард юу болсон бэ?"), [bi("Her diploma was recognised", "Дипломыг хүлээн зөвшөөрсөн"), bi("She moved house", "Байраа сольсон"), bi("She lost her job", "Ажлаа алдсан")], 0),
      q("q3", bi("What does she sell on Koningsdag?", "Хааны өдөр тэр юу зарсан бэ?"), [bi("Old books", "Хуучин ном"), bi("Flowers", "Цэцэг"), bi("Food", "Хоол")], 0),
    ]),
  },
);

const assessment = lesson(
  "b1-assessment",
  bi("B1 final assessment", "B1 түвшний төгсөлтийн шалгалт"),
  bi("Ten questions covering the whole B1 course.", "B1 курсийн бүх агуулгыг хамарсан арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("How to use this test", "Шалгалтыг хэрхэн ашиглах"),
        bi(
          "This test checks the most important B1 skills: the imperfectum and perfectum, the plusquamperfectum, the passive, zou, relative clauses, omdat / hoewel / zodat, indirect questions with of, er, om … te, and fixed prepositions. Answer without looking at earlier lessons. You need 70% to pass. If you score lower, go back to the review lessons and try again. After B1, the next step is B2 (Staatsexamen NT2 II).",
          "Энэ шалгалт B1-ийн хамгийн чухал чадваруудыг шалгана: imperfectum ба perfectum, plusquamperfectum, үйлдэгдэх хэв, zou, харьцангуй өгүүлбэр, omdat / hoewel / zodat, of-той шууд бус асуулт, er, om … te, тогтмол угтвар үг. Өмнөх хичээлийг харахгүйгээр хариул. Тэнцэхэд 70% хэрэгтэй. Доогуур авбал давтлагын хичээлд буцаж дахин оролд. B1-ийн дараа B2 (Staatsexamen NT2 II) байна.",
        ),
      ),
    ],
    vocabulary: [
      w("de toets", "дэ тутс", "the test", "шалгалт"),
      w("het resultaat", "хэт рэзюлтаат", "the result", "үр дүн"),
      w("slagen", "слаахэн", "to pass", "тэнцэх"),
      w("herhalen", "хэрхаалэн", "to repeat, review", "давтах"),
      w("het niveau", "хэт нивоо", "the level", "түвшин"),
      w("het antwoord", "хэт антвоорт", "the answer", "хариулт"),
    ],
    examples: [
      ex("Ik ben voor mijn B1-toets geslaagd.", "ик бэн воор мэйн бээ-эйн тутс хэсляахт", "Би B1 шалгалтаа тэнцсэн."),
      ex("Ik moet de les nog herhalen.", "ик мут дэ лэс ног хэрхаалэн", "Би хичээлээ давтах хэрэгтэй."),
      ex("Wat is het resultaat?", "ват ис хэт рэзюлтаат", "Үр дүн хэд вэ?"),
    ],
    quiz: quiz(
      [
        q("q1", bi("Toen ik klein was, ___ ik elke zomer naar mijn oma.", "Toen ik klein was, ___ ik elke zomer naar mijn oma."), [o("ging"), o("heb gegaan"), o("zal gaan")], 0),
        q("q2", bi("Nadat ze ___ gegeten, belde ze haar moeder.", "Nadat ze ___ gegeten, belde ze haar moeder."), [o("was"), o("had"), o("werd")], 1),
        q("q3", bi("De brug ___ in 1990 gebouwd.", "De brug ___ in 1990 gebouwd."), [o("is"), o("werd"), o("heeft")], 1),
        q("q4", bi("Als ik meer geld had, ___ ik een auto kopen.", "Als ik meer geld had, ___ ik een auto kopen."), [o("zou"), o("zal"), o("wil")], 0),
        q("q5", bi("Het boek ___ ik gisteren las, was spannend.", "Het boek ___ ik gisteren las, was spannend."), [o("die"), o("dat"), o("wat")], 1),
        q("q6", bi("Ik blijf thuis ___ ik ziek ben.", "Ik blijf thuis ___ ik ziek ben."), [o("omdat"), o("hoewel"), o("zodat")], 0),
        q("q7", bi("Ze vraagt ___ ik morgen tijd heb.", "Ze vraagt ___ ik morgen tijd heb."), [o("dat"), o("of"), o("om")], 1),
        q("q8", bi("Heb je broers? Ja, ik heb ___ twee.", "Heb je broers? Ja, ik heb ___ twee."), [o("het"), o("hen"), o("er")], 2),
        q("q9", bi("Ik sta vroeg op ___ de trein te halen.", "Ik sta vroeg op ___ de trein te halen."), [o("voor"), o("om"), o("zodat")], 1),
        q("q10", bi("Ik wacht op de bus. → Ik wacht ___.", "Ik wacht op de bus. → Ik wacht ___."), [o("erop"), o("opper"), o("aan hem")], 0),
      ],
      70,
    ),
  },
);

export const dutchB1Part2: Module[] = [
  {
    slug: "media-en-nieuws",
    number: 6,
    title: bi("Media and the news", "Хэвлэл мэдээлэл"),
    summary: bi("News vocabulary, the passive (worden, zijn), omdat / want / hoewel / zodat, a news dialogue.", "Мэдээний үгс, үйлдэгдэх хэв (worden, zijn), omdat / want / hoewel / zodat, мэдээний яриа."),
    lessons: [newsVocab, passiveWorden, passivePerfect, omdatHoewel, newsDialogue],
  },
  {
    slug: "technologie",
    number: 7,
    title: bi("Technology", "Технологи"),
    summary: bi("Daily technology, er (place, existence, quantity, with prepositions), waarmee / waarover, the helpdesk.", "Өдөр тутмын технологи, er (газар, оршихуй, тоо, угтвар үгтэй), waarmee / waarover, тусламжийн төв."),
    lessons: [techHome, erPlace, erQuantity, pronominalAdverbs, helpdeskDialogue],
  },
  {
    slug: "onderwijs",
    number: 8,
    title: bi("Education", "Боловсрол"),
    summary: bi("The school system, indirect speech and questions with dat / of, relative wat, a study letter, a parents' meeting.", "Сургуулийн тогтолцоо, dat / of-той шууд бус яриа, wat харьцангуй, сургалтын захидал, эцэг эхийн уулзалт."),
    lessons: [schoolSystem, zodatDoor, relativeWat, studyAdvice, parentTeacher],
  },
  {
    slug: "cultuur-en-dagelijkse-problemen",
    number: 9,
    title: bi("Culture, society and everyday problems", "Соёл, нийгэм ба өдөр тутмын асуудал"),
    summary: bi("Traditions, giving opinions, problems at home, a complaint email, calling the landlord.", "Уламжлал, үзэл бодол хэлэх, гэрийн асуудал, гомдлын имэйл, түрээслүүлэгчтэй ярих."),
    lessons: [dutchCulture, opinions, homeProblems, complaintLetter, landlordDialogue],
  },
  {
    slug: "herhaling-en-toets",
    number: 10,
    title: bi("Review, practice and assessment", "Давтлага, дадлага ба шалгалт"),
    summary: bi("Review of tenses, clauses and er, a writing task, a reading text and the final B1 assessment.", "Цаг, дагавар өгүүлбэр, er-ийн давтлага, бичих даалгавар, унших бичвэр, B1-ийн төгсгөлийн шалгалт."),
    lessons: [reviewTenses, reviewClauses, writingPractice, readingYear, assessment],
  },
];
