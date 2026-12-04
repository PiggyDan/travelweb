import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* German — A2, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a German teacher. */

/* ───────────── Module 6: Home and daily life ───────────── */

const myHome = lesson(
  "mein-zuhause",
  bi("My home: wo? and wohin?", "Миний гэр: wo? ба wohin?"),
  bi("Rooms and furniture, with in / auf / an + dative or accusative.", "Өрөө, тавилга; in / auf / an + өгөхийн эсвэл заахын тийн ялгал."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Rooms and furniture", "Өрөө ба тавилга"),
        bi(
          "In German flats you find: das Wohnzimmer (living room), die Küche (kitchen), das Schlafzimmer (bedroom), das Bad (bathroom), der Flur (hall), der Balkon (balcony). Furniture: der Tisch, der Stuhl, das Sofa, der Schrank, das Regal, das Bett, die Lampe.\n\nIn Germany, Austria and Switzerland people often say Zimmer for every room, so eine 3-Zimmer-Wohnung has three rooms plus kitchen and bathroom.",
          "Германы байранд: das Wohnzimmer (зочны өрөө), die Küche (гал тогоо), das Schlafzimmer (унтлагын өрөө), das Bad (угаалгын өрөө), der Flur (үүдний хонгил), der Balkon (тагт). Тавилга: der Tisch (ширээ), der Stuhl (сандал), das Sofa (диван), der Schrank (шүүгээ), das Regal (тавиур), das Bett (ор), die Lampe (чийдэн).\n\nГермани, Австри, Швейцарьт Zimmer гэж өрөө бүрийг нэрлэдэг тул eine 3-Zimmer-Wohnung гэвэл гал тогоо, угаалгын өрөөнөөс гадна гурван өрөөтэй гэсэн үг.",
        ),
      ),
      text(
        bi("Wo? = dative, Wohin? = accusative", "Wo? = өгөхийн, Wohin? = заахын тийн ялгал"),
        bi(
          "Nine prepositions (an, auf, in, über, unter, vor, hinter, neben, zwischen) take the DATIVE when you say WHERE something is (wo?) and the ACCUSATIVE when you say WHERE TO it moves (wohin?).\n\nWo? Das Sofa steht im Wohnzimmer. Der Teller liegt auf dem Tisch. Das Bild hängt an der Wand.\nWohin? Ich stelle die Lampe auf den Tisch. Ich gehe in die Küche.\n\nDative: dem / dem / der / den. Accusative: den / das / die / die. im = in dem, am = an dem, ins = in das, ans = an das.\n\nPlacing verbs: stellen (stand upright), legen (lay flat), hängen (hang) go with wohin; stehen, liegen, hängen answer wo.",
          "Есөн угтвар (an, auf, in, über, unter, vor, hinter, neben, zwischen) юм ХААНА байгааг (wo?) хэлэхэд ӨГӨХИЙН тийн ялгал, ХААШАА хөдөлж байгааг (wohin?) хэлэхэд ЗААХЫН тийн ялгал авна.\n\nWo? Das Sofa steht im Wohnzimmer (Диван зочны өрөөнд байна). Der Teller liegt auf dem Tisch (Таваг ширээн дээр байна). Das Bild hängt an der Wand (Зураг ханан дээр өлгөөтэй).\nWohin? Ich stelle die Lampe auf den Tisch (Би чийдэнг ширээн дээр тавина). Ich gehe in die Küche (Би гал тогоо руу явна).\n\nӨгөхийн: dem / dem / der / den. Заахын: den / das / die / die. im = in dem, am = an dem, ins = in das, ans = an das.\n\nТавих үйл үг: stellen (босоо тавих), legen (хэвтүүлэн тавих), hängen (өлгөх) нь wohin-той; stehen, liegen, hängen нь wo-д хариулна.",
        ),
      ),
      note(bi("Think of movement: if there is a change of place (into, onto), use the accusative. If it is just a position, use the dative.", "Хөдөлгөөн гэж бодоорой: газар солигдож байвал (руу, дээр нь) заахын, зүгээр байрлал бол өгөхийн тийн ялгал.")),
    ],
    vocabulary: [
      w("die Wohnung", "ди воонун", "flat, apartment", "байр"),
      w("das Wohnzimmer", "дас воонцимэр", "living room", "зочны өрөө"),
      w("die Küche", "ди кюхэ", "kitchen", "гал тогоо"),
      w("das Schlafzimmer", "дас шлаафцимэр", "bedroom", "унтлагын өрөө"),
      w("der Schrank", "дэр шранк", "cupboard, wardrobe", "шүүгээ"),
      w("das Regal", "дас рэгаал", "shelf", "тавиур"),
      w("stellen / stehen", "штэллэн / штээн", "to put upright / to stand", "босоо тавих / зогсох"),
      w("legen / liegen", "лээгэн / лиэгэн", "to lay / to lie", "хэвтүүлэн тавих / хэвтэх"),
      w("an der Wand", "ан дэр вант", "on the wall", "ханан дээр"),
    ],
    examples: [
      ex("Das Sofa steht im Wohnzimmer.", "дас зоофа штээт им воонцимэр", "Диван зочны өрөөнд байна."),
      ex("Das Buch liegt auf dem Tisch.", "дас бух лийкт ауф дэм тиш", "Ном ширээн дээр байна."),
      ex("Ich stelle das Buch auf den Tisch.", "их штэллэ дас бух ауф дэн тиш", "Би номыг ширээн дээр тавина."),
      ex("Wir hängen das Bild an die Wand.", "вир хэнгэн дас бильт ан ди вант", "Бид зургийг ханан дээр өлгөнө."),
    ],
    quiz: quiz([
      q("q1", bi("Der Teller liegt auf ___ Tisch.", "Der Teller liegt auf ___ Tisch."), [bi("dem", "dem"), bi("den", "den"), bi("der", "der")], 0),
      q("q2", bi("Ich stelle die Lampe auf ___ Tisch.", "Ich stelle die Lampe auf ___ Tisch."), [bi("dem", "dem"), bi("der", "der"), bi("den", "den")], 2, bi("Wohin? → accusative: der Tisch → den Tisch.", "Wohin? → заахын тийн ялгал: der Tisch → den Tisch.")),
      q("q3", bi("Wir sind ___ Küche.", "Wir sind ___ Küche."), [bi("in die", "in die"), bi("in der", "in der"), bi("in den", "in den")], 1),
      q("q4", bi("“Wohin?” asks for the…", "“Wohin?” нь …-ыг асууна"), [bi("accusative", "заахын тийн ялгал"), bi("dative", "өгөхийн тийн ялгал"), bi("nominative", "нэрлэх тийн ялгал")], 0),
    ]),
  },
);

const housework = lesson(
  "hausarbeit",
  bi("Housework: separable verbs and the imperative", "Гэрийн ажил: салдаг үйл үг ба тушаах хэлбэр"),
  bi("Say who does what at home and ask someone to help.", "Гэрт хэн юу хийхийг хэлж, тусламж гуйх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Chores with separable verbs", "Салдаг үйл үгтэй гэрийн ажил"),
        bi(
          "Many chores are separable verbs: aufräumen (tidy up), abwaschen (wash up), einkaufen (shop), staubsaugen (vacuum), aufstehen. In a main clause the prefix goes to the END: Ich räume das Zimmer auf. Meine Schwester wäscht ab. Wir kaufen am Samstag ein.\n\nOther chores: kochen, putzen, Wäsche waschen, den Müll rausbringen (take out the rubbish), die Fenster putzen.\n\nIn Germany rubbish is carefully sorted: Papier, Plastik, Bio, Restmüll and Glas each have their own bin.",
          "Гэрийн олон ажил салдаг үйл үг: aufräumen (цэвэрлэж эмхлэх), abwaschen (аяга таваг угаах), einkaufen (дэлгүүр хийх), staubsaugen (тоос сороох). Үндсэн өгүүлбэрт угтвар нь ТӨГСГӨЛД орно: Ich räume das Zimmer auf (Би өрөөгөө цэвэрлэнэ). Meine Schwester wäscht ab (Миний эгч аяга таваг угаана). Wir kaufen am Samstag ein (Бид бямба гаригт дэлгүүр хийнэ).\n\nБусад ажил: kochen (хоол хийх), putzen (цэвэрлэх), Wäsche waschen (хувцас угаах), den Müll rausbringen (хог гаргах), die Fenster putzen (цонх арчих).\n\nГерманд хогийг сайтар ялгадаг: цаас, хуванцар, органик, ердийн хог, шил тус бүрдээ тусдаа сав.",
        ),
      ),
      text(
        bi("The imperative", "Тушаах хэлбэр (Imperativ)"),
        bi(
          "To ask or tell someone to do something, use the imperative. Drop the subject:\n\ndu: Räum auf! (stem; for e→i verbs: Nimm! Hilf! Gib!)\nihr: Räumt auf! (like the ihr form)\nSie: Räumen Sie auf! (verb first, then Sie)\n\nsein is irregular: Sei ruhig! Seid ruhig! Seien Sie ruhig! Add bitte or mal to be friendly: Hilf mir bitte mal in der Küche! The prefix still goes to the end.",
          "Хэн нэгэнд юм хийхийг хүсэх, хэлэхэд тушаах хэлбэр хэрэглэнэ. Эзэн биеийг хаяна:\n\ndu: Räum auf! (үндэс; e→i-тэй үйл үг: Nimm! Hilf! Gib!)\nihr: Räumt auf! (ihr хэлбэртэй адил)\nSie: Räumen Sie auf! (үйл үг эхэнд, дараа нь Sie)\n\nsein нь онцгой: Sei ruhig! Seid ruhig! Seien Sie ruhig! (Тайван бай). Эелдэг болгохын тулд bitte, mal нэмнэ: Hilf mir bitte mal in der Küche! Угтвар нь төгсгөлд үлдэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("aufräumen", "аугройменн", "to tidy up", "цэвэрлэж эмхлэх"),
      w("abwaschen", "апвашэн", "to wash up", "аяга таваг угаах"),
      w("einkaufen", "айнкауфэн", "to shop", "дэлгүүр хийх"),
      w("staubsaugen", "штаупзаугэн", "to vacuum", "тоос сороох"),
      w("putzen", "пуцэн", "to clean", "цэвэрлэх"),
      w("die Wäsche", "ди вэшэ", "laundry", "угаалга, хувцас"),
      w("der Müll", "дэр мюлл", "rubbish", "хог"),
      w("helfen", "хэлфэн", "to help", "туслах"),
      w("mal / bitte", "маал / биттэ", "softeners: just / please", "эелдэг болгох үг"),
    ],
    examples: [
      ex("Ich räume das Zimmer auf.", "их ройме дас цимэр ауф", "Би өрөөгөө цэвэрлэнэ."),
      ex("Räum bitte dein Zimmer auf!", "ройм биттэ дайн цимэр ауф", "Өрөөгөө цэвэрлээрэй."),
      ex("Hilf mir bitte in der Küche!", "хильф мир биттэ ин дэр кюхэ", "Намайг гал тогоонд туслаач."),
      ex("Bringen Sie bitte den Müll raus.", "брингэн зи биттэ дэн мюлл раус", "Хогоо гаргана уу."),
      ex("Wer wäscht heute ab?", "вээр вэшт хойтэ ап?", "Өнөөдөр хэн аяга таваг угаах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("du-imperative of aufräumen:", "aufräumen-ий du-д тушаах хэлбэр:"), [bi("Räumst auf!", "Räumst auf!"), bi("Räum auf!", "Räum auf!"), bi("Aufräum!", "Aufräum!")], 1),
      q("q2", bi("Polite request: “___ Sie bitte die Tür auf!”", "Эелдэг хүсэлт: “___ Sie bitte die Tür auf!”"), [bi("Machen", "Machen"), bi("Machst", "Machst"), bi("Mach", "Mach")], 0),
      q("q3", bi("Wir ___ am Samstag ___. (einkaufen)", "Wir ___ am Samstag ___. (einkaufen)"), [bi("einkaufen / —", "einkaufen / —"), bi("kaufen / ein", "kaufen / ein"), bi("kaufen ein / ein", "kaufen ein / ein")], 1),
      q("q4", bi("Imperative of helfen (du):", "helfen-ий du-д тушаах хэлбэр:"), [bi("Helf!", "Helf!"), bi("Hilf!", "Hilf!"), bi("Helfe!", "Helfe!")], 1),
    ]),
  },
);

const routine = lesson(
  "mein-tagesablauf",
  bi("My daily routine: reflexive verbs", "Миний өдөр: өөрийг заасан үйл үг"),
  bi("From getting up to going to bed.", "Өглөө босохоос орой унтах хүртэл."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Reflexive verbs", "Өөрийг заасан үйл үг (reflexive Verben)"),
        bi(
          "Reflexive verbs need a reflexive pronoun (the action returns to the subject): sich waschen, sich duschen, sich anziehen, sich treffen, sich freuen, sich ausruhen.\n\nich wasche mich, du wäschst dich, er/sie/es wäscht sich, wir waschen uns, ihr wascht euch, sie/Sie waschen sich.\n\nIch dusche mich jeden Morgen (or simply Ich dusche). Wir treffen uns um acht. With a body part, the pronoun is DATIVE: Ich putze mir die Zähne. Ich wasche mir die Hände.",
          "Өөрийг заасан үйл үг нь өөрийг заасан төлөөний үг шаарддаг (үйлдэл эзэн рүүгээ буцна): sich waschen (угаах), sich duschen (шүршүүрт орох), sich anziehen (хувцаслах), sich treffen (уулзах), sich freuen (баярлах), sich ausruhen (амрах).\n\nich wasche mich, du wäschst dich, er/sie/es wäscht sich, wir waschen uns, ihr wascht euch, sie/Sie waschen sich.\n\nIch dusche mich jeden Morgen (Би өглөө бүр шүршүүрт ордог). Wir treffen uns um acht (Бид найман цагт уулзана). Биеийн хэсэгтэй бол төлөөний үг ӨГӨХИЙН тийн ялгалтай: Ich putze mir die Zähne (Би шүдээ угаана). Ich wasche mir die Hände (Би гараа угаана).",
        ),
      ),
      text(
        bi("A typical day", "Ердийн нэг өдөр"),
        bi(
          "Use time phrases and separable verbs: Ich stehe um sechs Uhr auf. Dann dusche ich mich und frühstücke. Um sieben Uhr fahre ich zur Arbeit. Mittags esse ich in der Kantine. Am Abend sehe ich fern und gehe um elf Uhr ins Bett.\n\nNote: after Dann or Am Abend the verb stays in second place: Dann dusche ich mich.",
          "Цагийн үг, салдаг үйл үг хэрэглэнэ: Ich stehe um sechs Uhr auf (Би зургаан цагт босно). Dann dusche ich mich und frühstücke (Дараа нь шүршүүрт орж, өглөөний цай уухна). Um sieben Uhr fahre ich zur Arbeit (Долоон цагт ажилдаа явна). Mittags esse ich in der Kantine (Үдэд ажлын байрны хоолны газарт хооллоно). Am Abend sehe ich fern und gehe um elf Uhr ins Bett (Орой телевиз үзээд арван нэгэн цагт орондоо орно).\n\nАнхаар: Dann, Am Abend-ий дараа үйл үг хоёрдугаарт хэвээр: Dann dusche ich mich.",
        ),
      ),
    ],
    vocabulary: [
      w("aufstehen", "аущтээн", "to get up", "босох"),
      w("sich duschen", "зих душэн", "to shower", "шүршүүрт орох"),
      w("sich anziehen", "зих анцийэн", "to get dressed", "хувцаслах"),
      w("frühstücken", "фрюүштюкэн", "to have breakfast", "өглөөний цай уух"),
      w("sich treffen", "зих трэффэн", "to meet", "уулзах"),
      w("sich ausruhen", "зих аусруэн", "to rest", "амрах"),
      w("sich freuen", "зих фройэн", "to be pleased", "баярлах"),
      w("fernsehen", "фэрнзээн", "to watch TV", "телевиз үзэх"),
      w("ins Bett gehen", "инс бэтт гээн", "to go to bed", "орондоо орох"),
    ],
    examples: [
      ex("Ich stehe um sechs Uhr auf.", "их штээ ум зэкс уур ауф", "Би зургаан цагт босдог."),
      ex("Dann dusche ich mich und frühstücke.", "данн душэ их мих унт фрюүштюкэ", "Дараа нь шүршүүрт орж өглөөний цай уудаг."),
      ex("Wir treffen uns um acht Uhr.", "вир трэффэн унс ум ахт уур", "Бид найман цагт уулзана."),
      ex("Ich putze mir die Zähne.", "их пуцэ мир ди цээнэ", "Би шүдээ угаана."),
    ],
    quiz: quiz([
      q("q1", bi("Wir treffen ___ um acht.", "Wir treffen ___ um acht."), [bi("sich", "sich"), bi("uns", "uns"), bi("euch", "euch")], 1),
      q("q2", bi("Du wäschst ___.", "Du wäschst ___."), [bi("mich", "mich"), bi("dich", "dich"), bi("sich", "sich")], 1),
      q("q3", bi("“Би шүдээ угаана” is…", "“Би шүдээ угаана” нь…"), [bi("Ich putze mir die Zähne.", "Ich putze mir die Zähne."), bi("Ich putze mich die Zähne.", "Ich putze mich die Zähne."), bi("Ich putze Zähne mich.", "Ich putze Zähne mich.")], 0),
    ]),
  },
);

const flat = lesson(
  "wohnung-mieten",
  bi("Renting a flat: weil clauses", "Байр түрээслэх: weil өгүүлбэр"),
  bi("Ads, rent and bills; give reasons with weil.", "Зар, түрээс, төлбөр; weil-ээр шалтгаан хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Reading a flat ad", "Байрны зар унших"),
        bi(
          "Typical ad: 2-Zi.-Wohnung, 55 m², 3. OG, Balkon, Kaltmiete 650 €, Nebenkosten 120 €, Kaution 2 Monatsmieten, ab 1.4. frei.\n\nKaltmiete = rent without bills; Nebenkosten = water, heating, rubbish; Warmmiete = Kaltmiete + Nebenkosten (770 € here); die Kaution = deposit (often up to three months' rent). OG = Obergeschoss (upper floor); EG = Erdgeschoss (ground floor). Many flats are rented unfurnished: without a kitchen and lamps.",
          "Ердийн зар: 2-Zi.-Wohnung (2 өрөө), 55 м², 3-р давхар, тагттай, Kaltmiete 650 €, Nebenkosten 120 €, барьцаа 2 сарын түрээс, 4-р сарын 1-ээс чөлөөтэй.\n\nKaltmiete = нэмэлт төлбөргүй түрээс; Nebenkosten = ус, халаалт, хогны төлбөр; Warmmiete = Kaltmiete + Nebenkosten (энд 770 €); die Kaution = барьцаа мөнгө (ихэвчлэн 3 сарын түрээс хүртэл). OG = дээд давхар; EG = нэгдүгээр давхар. Олон байр тавилгагүй, заримдаа гал тогоо, чийдэнгүй түрээслэгддэг.",
        ),
      ),
      text(
        bi("weil: the verb goes to the end", "weil: үйл үг төгсгөлд орно"),
        bi(
          "weil (because) starts a subordinate clause: the conjugated verb goes to the END, and the clause is separated by a comma.\n\nIch suche eine Wohnung, weil meine jetzige zu klein ist.\nIch ziehe um, weil ich eine neue Stelle habe.\n\nIf the clause comes first, the main clause starts with the verb: Weil die Miete zu hoch ist, suche ich eine andere Wohnung. With separable verbs the prefix joins the verb at the end: …, weil wir nächsten Monat umziehen. Answer a Warum? question with weil: Warum ziehst du um? — Weil die Wohnung zu laut ist.",
          "weil (учир нь) нь залгаа өгүүлбэр эхлүүлнэ: хувирсан үйл үг ТӨГСГӨЛД орж, өгүүлбэрийг таслалаар тусгаарлана.\n\nIch suche eine Wohnung, weil meine jetzige zu klein ist (Одоогийнх маань хэтэрхий жижиг учраас байр хайж байна).\nIch ziehe um, weil ich eine neue Stelle habe (Шинэ ажилтай болсон учраас нүүж байна).\n\nХэрэв залгаа өгүүлбэр эхэнд орвол үндсэн өгүүлбэр үйл үгээр эхэлнэ: Weil die Miete zu hoch ist, suche ich eine andere Wohnung. Салдаг үйл үгийн угтвар төгсгөлд үйл үгтэйгээ нийлнэ: …, weil wir nächsten Monat umziehen. Warum? гэсэн асуултад weil-ээр хариулна: Warum ziehst du um? — Weil die Wohnung zu laut ist.",
        ),
      ),
    ],
    vocabulary: [
      w("die Miete", "ди миитэ", "rent", "түрээс"),
      w("die Kaltmiete", "ди кальтмиитэ", "rent excluding bills", "нэмэлтгүй түрээс"),
      w("die Nebenkosten", "ди нээбэнкостэн", "utility costs", "нэмэлт төлбөр"),
      w("die Kaution", "ди каутсион", "deposit", "барьцаа мөнгө"),
      w("der Vermieter", "дэр фэрмийтэр", "landlord", "байрны эзэн"),
      w("umziehen", "умцийэн", "to move (house)", "нүүх"),
      w("besichtigen", "бэзихтигэн", "to view", "үзэж танилцах"),
      w("möbliert", "мөблирт", "furnished", "тавилгатай"),
      w("weil", "вайл", "because", "учир нь"),
    ],
    examples: [
      ex("Die Kaltmiete beträgt 650 Euro.", "ди кальтмиитэ бэтрээгт зэкс хундэрт фюнфцих ойро", "Нэмэлтгүй түрээс 650 евро."),
      ex("Ich ziehe um, weil ich eine neue Stelle habe.", "их цийэ ум вайл их айнэ ной штэллэ хаабэ", "Шинэ ажилтай болсон учраас нүүж байна."),
      ex("Weil die Wohnung zu laut ist, suche ich eine andere.", "вайл ди воонун цу лаут ист зуухэ их айнэ андэрэ", "Байр хэт чимээтэй учраас би өөр байр хайж байна."),
      ex("Kann ich die Wohnung besichtigen?", "кан их ди воонун бэзихтигэн?", "Би байрыг үзэж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich bleibe zu Hause, weil ich krank ___.", "Ich bleibe zu Hause, weil ich krank ___."), [bi("bin", "bin"), bi("ich bin", "ich bin"), bi("ist", "ist")], 0),
      q("q2", bi("Warmmiete =", "Warmmiete ="), [bi("rent without bills", "нэмэлтгүй түрээс"), bi("Kaltmiete + Nebenkosten", "Kaltmiete + Nebenkosten"), bi("the deposit", "барьцаа мөнгө")], 1),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв вэ?"), [bi("Ich ziehe um, weil ich habe eine Stelle.", "Ich ziehe um, weil ich habe eine Stelle."), bi("Ich ziehe um, weil ich eine Stelle habe.", "Ich ziehe um, weil ich eine Stelle habe."), bi("Ich ziehe um weil habe ich eine Stelle.", "Ich ziehe um weil habe ich eine Stelle.")], 1),
    ]),
  },
);

const visiting = lesson(
  "gespraech-zu-besuch-bei-freunden",
  bi("Conversation: visiting friends", "Яриа: найзынд зочлох"),
  bi("Being a guest in a German home.", "Герман айлд зочлох ёс."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Anna: Hallo Oyuna, schön, dass du da bist! Komm doch rein!\nOyuna: Hallo Anna! Ich habe dir Blumen mitgebracht.\nAnna: Oh, vielen Dank! Die sind schön. Zieh die Schuhe aus oder behalte sie an, wie du möchtest. Hier sind Hausschuhe.\nOyuna: Danke. Du hast eine tolle Wohnung! Ist das das Wohnzimmer?\nAnna: Ja. Setz dich doch aufs Sofa. Möchtest du etwas trinken?\nOyuna: Ein Glas Wasser, bitte.\nAnna: Gern. Das Essen ist gleich fertig. Hilfst du mir bitte kurz in der Küche? Stell die Teller auf den Tisch.\nOyuna: Klar, mache ich. Wo sind die Gläser?\nAnna: Im Schrank neben dem Fenster.\nOyuna: Es riecht köstlich! Danke für die Einladung.",
          "Anna: Hallo Oyuna, schön, dass du da bist! Komm doch rein! (Сайн уу Оюуна, ирсэн чинь сайхан байна! Орж ирээрэй!)\nOyuna: Hallo Anna! Ich habe dir Blumen mitgebracht. (Сайн уу Анна! Чамд цэцэг авчирлаа.)\nAnna: Oh, vielen Dank! Die sind schön. Zieh die Schuhe aus oder behalte sie an, wie du möchtest. Hier sind Hausschuhe. (Ай, маш их баярлалаа! Сайхан цэцэг. Гутлаа тайлж болно, байлгаж ч болно, өөрийнхөөрөө. Энд гэрийн шаахай байна.)\nOyuna: Danke. Du hast eine tolle Wohnung! Ist das das Wohnzimmer? (Баярлалаа. Чиний байр гоё юм! Энэ зочны өрөө юу?)\nAnna: Ja. Setz dich doch aufs Sofa. Möchtest du etwas trinken? (Тийм. Диван дээр суугаарай. Юм уух уу?)\nOyuna: Ein Glas Wasser, bitte. (Нэг аяга ус өгөөч.)\nAnna: Gern. Das Essen ist gleich fertig. Hilfst du mir bitte kurz in der Küche? Stell die Teller auf den Tisch. (Яахав. Хоол удахгүй бэлэн болно. Гал тогоонд жаахан тусалж өгөх үү? Тавагнуудыг ширээн дээр тавьчих.)\nOyuna: Klar, mache ich. Wo sind die Gläser? (Мэдээж. Хундага хаана байна?)\nAnna: Im Schrank neben dem Fenster. (Цонхны хажуу дахь шүүгээнд.)\nOyuna: Es riecht köstlich! Danke für die Einladung. (Үнэхээр сайхан үнэртэж байна! Урьсанд баярлалаа.)",
        ),
      ),
      note(bi("In many German homes guests take their shoes off or are offered Hausschuhe. Bringing flowers or a small gift is polite.", "Герман олон айлд зочид гутлаа тайлдаг эсвэл гэрийн шаахай өгдөг. Цэцэг, жижиг бэлэг авчрах нь эелдэг ёс.")),
    ],
    vocabulary: [
      w("reinkommen", "райнкоммэн", "to come in", "орж ирэх"),
      w("mitbringen", "митбрингэн", "to bring along", "авчрах"),
      w("die Blumen", "ди блуумэн", "flowers", "цэцэг"),
      w("die Hausschuhe", "ди хаусшуүэ", "slippers", "гэрийн шаахай"),
      w("sich setzen", "зих зэцэн", "to sit down", "суух"),
      w("das Glas", "дас глаас", "glass", "хундага, аяга"),
      w("köstlich", "кёстлих", "delicious", "амттай"),
      w("die Einladung", "ди айнладун", "invitation", "урилга"),
    ],
    examples: [
      ex("Schön, dass du da bist!", "шөөн дас ду даа бист", "Ирсэн чинь сайхан байна!"),
      ex("Setz dich doch aufs Sofa.", "зэц дих дох ауфс зоофа", "Диван дээр суугаарай."),
      ex("Hilfst du mir kurz in der Küche?", "хильфст ду мир куурц ин дэр кюхэ?", "Гал тогоонд жаахан тусалж өгөх үү?"),
      ex("Danke für die Einladung.", "данкэ фюүр ди айнладун", "Урьсанд баярлалаа."),
    ],
    quiz: quiz([
      q("q1", bi("What did Oyuna bring?", "Оюуна юу авчирсан бэ?"), [bi("Wine", "Дарс"), bi("Cake", "Бялуу"), bi("Flowers", "Цэцэг")], 2),
      q("q2", bi("Where are the glasses?", "Хундага хаана байна?"), [bi("In the cupboard next to the window", "Цонхны хажуу дахь шүүгээнд"), bi("On the table", "Ширээн дээр"), bi("In the living room", "Зочны өрөөнд")], 0),
      q("q3", bi("“Setz dich aufs Sofa” — where does Oyuna sit?", "“Setz dich aufs Sofa” — Оюуна хаана суух вэ?"), [bi("On the chair", "Сандал дээр"), bi("On the floor", "Шалан дээр"), bi("On the sofa", "Диван дээр")], 2),
    ]),
  },
);

/* ───────────── Module 7: Work and study ───────────── */

const jobs = lesson(
  "berufe",
  bi("Jobs: dative with bei, von, zu", "Мэргэжил: bei, von, zu + өгөхийн тийн ялгал"),
  bi("Say what you do and where you work.", "Юу хийдгээ, хаана ажилладгаа хэлэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Saying your job", "Мэргэжлээ хэлэх"),
        bi(
          "With sein, a job has NO article: Ich bin Lehrerin. Er ist Ingenieur. Women usually add -in: der Arzt / die Ärztin, der Lehrer / die Lehrerin, der Verkäufer / die Verkäuferin, der Koch / die Köchin. Or use als: Ich arbeite als Krankenschwester.\n\nAsk: Was sind Sie von Beruf? / Was machst du beruflich?",
          "sein-тэй хамт мэргэжил ГИШҮҮНГҮЙ хэлэгдэнэ: Ich bin Lehrerin (Би багш). Er ist Ingenieur (Тэр инженер). Эмэгтэй хүнд ихэвчлэн -in залгана: der Arzt / die Ärztin (эмч), der Lehrer / die Lehrerin (багш), der Verkäufer / die Verkäuferin (худалдагч), der Koch / die Köchin (тогооч). Эсвэл als-аар: Ich arbeite als Krankenschwester (Би сувилагчаар ажилладаг).\n\nАсуух: Was sind Sie von Beruf? / Was machst du beruflich? (Таны мэргэжил юу вэ?)",
        ),
      ),
      text(
        bi("The dative prepositions", "Өгөхийн тийн ялгал авдаг угтвар"),
        bi(
          "These prepositions ALWAYS take the dative: aus, bei, mit, nach, seit, von, zu.\n\nIch arbeite bei einer Bank / bei Siemens (at a company).\nIch komme von der Arbeit (from work).\nIch fahre zur Arbeit (zu der → zur), zum Chef (zu dem → zum).\nIch arbeite seit drei Jahren hier (for three years).\nMit meinen Kollegen verstehe ich mich gut.\n\nDative plural adds -n: die Kollegen → mit den Kollegen.",
          "Эдгээр угтвар ҮРГЭЛЖ өгөхийн тийн ялгал авна: aus, bei, mit, nach, seit, von, zu.\n\nIch arbeite bei einer Bank / bei Siemens (компанид ажиллах).\nIch komme von der Arbeit (ажлаас ирэх).\nIch fahre zur Arbeit (zu der → zur), zum Chef (zu dem → zum).\nIch arbeite seit drei Jahren hier (гурван жил болж байна).\nMit meinen Kollegen verstehe ich mich gut (Хамт олонтойгоо сайн ойлголцдог).\n\nӨгөхийн тийн ялгалын олон тоо -n авна: die Kollegen → mit den Kollegen.",
        ),
      ),
    ],
    vocabulary: [
      w("der Beruf", "дэр бэруф", "profession", "мэргэжил"),
      w("der Arzt / die Ärztin", "дэр арцт / ди эрцтин", "doctor", "эмч"),
      w("der Lehrer / die Lehrerin", "дэр лээрэр / ди лээрэрин", "teacher", "багш"),
      w("der Ingenieur", "дэр инженийор", "engineer", "инженер"),
      w("der Verkäufer", "дэр фэркойфэр", "salesperson", "худалдагч"),
      w("der Koch / die Köchin", "дэр кох / ди кёхин", "cook", "тогооч"),
      w("der Chef / die Chefin", "дэр шэф / ди шэфин", "boss", "дарга"),
      w("der Kollege", "дэр коллээгэ", "colleague", "хамт олон"),
      w("seit", "зайт", "since, for", "…-аас хойш"),
    ],
    examples: [
      ex("Ich bin Lehrerin von Beruf.", "их бин лээрэрин фон бэруф", "Би мэргэжлээрээ багш."),
      ex("Ich arbeite bei einer Bank.", "их арбайтэ бай айнэр банк", "Би банкинд ажилладаг."),
      ex("Sie arbeitet seit drei Jahren als Ärztin.", "зи арбайтэт зайт драй яарэн альс эрцтин", "Тэр гурван жил эмчээр ажиллаж байна."),
      ex("Ich fahre mit dem Bus zur Arbeit.", "их фаарэ мит дэм бус цур арбайт", "Би ажилдаа автобусаар явдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Ich arbeite ___ einer Firma.", "Ich arbeite ___ einer Firma."), [bi("bei", "bei"), bi("für den", "für den"), bi("zu", "zu")], 0),
      q("q2", bi("Ich bin ___ Lehrerin.", "Ich bin ___ Lehrerin."), [bi("eine", "eine"), bi("— (no article)", "— (гишүүнгүй)"), bi("die", "die")], 1),
      q("q3", bi("Ich arbeite ___ zwei Jahren hier.", "Ich arbeite ___ zwei Jahren hier."), [bi("vor", "vor"), bi("für", "für"), bi("seit", "seit")], 2),
      q("q4", bi("Ich fahre ___ Arbeit.", "Ich fahre ___ Arbeit."), [bi("zur", "zur"), bi("zum", "zum"), bi("zu die", "zu die")], 0),
    ]),
  },
);

const atWork = lesson(
  "bei-der-arbeit",
  bi("At work: dative pronouns and dass", "Ажил дээр: өгөхийн тийн ялгалын төлөөний үг ба dass"),
  bi("Meetings, emails and colleagues.", "Хурал, имэйл, хамт олон."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dative pronouns", "Өгөхийн тийн ялгалын төлөөний үг"),
        bi(
          "The dative answers wem? (to whom?). Pronouns: mir, dir, ihm, ihr, ihm, uns, euch, ihnen / Ihnen.\n\nKannst du mir helfen? Ich schicke dir eine E-Mail. Der Chef erklärt uns das Projekt. Das Meeting gefällt ihm nicht.\n\nVerbs that take only the dative: helfen, danken, gehören, gefallen, antworten, gratulieren. With two objects the dative person comes first: Ich gebe dem Kollegen den Bericht → Ich gebe ihm den Bericht.",
          "Өгөхийн тийн ялгал wem? (хэнд?) гэсэнд хариулна. Төлөөний үг: mir (надад), dir (чамд), ihm (түүнд, эр), ihr (түүнд, эм), ihm (түүнд, саармаг), uns (бидэнд), euch (та нарт), ihnen / Ihnen (тэдэнд / Танд).\n\nKannst du mir helfen? (Надад туслах уу?) Ich schicke dir eine E-Mail (Чамд имэйл явуулъя). Der Chef erklärt uns das Projekt (Дарга бидэнд төслийг тайлбарлана). Das Meeting gefällt ihm nicht (Тэр хуралд дургүй).\n\nЗөвхөн өгөхийн тийн ялгал авдаг үйл үг: helfen (туслах), danken (талархах), gehören (хамаарах), gefallen (таалагдах), antworten (хариулах), gratulieren (баяр хүргэх). Хоёр обьекттой бол хүнийг эхэнд: Ich gebe dem Kollegen den Bericht → Ich gebe ihm den Bericht.",
        ),
      ),
      text(
        bi("dass-clauses", "dass өгүүлбэр"),
        bi(
          "dass (that) works like weil: the verb goes to the END.\n\nIch glaube, dass das Meeting um zehn Uhr beginnt.\nIch finde es gut, dass wir im Team arbeiten.\nDer Chef sagt, dass wir morgen früher kommen sollen.\n\nA short professional email: Sehr geehrte Frau Müller, ich schreibe Ihnen, weil ich eine Frage habe. Mit freundlichen Grüßen, Oyuna Bat. Informal: Liebe Anna, … Viele Grüße.",
          "dass (гэж) нь weil-тэй адил ажиллана: үйл үг ТӨГСГӨЛД орно.\n\nIch glaube, dass das Meeting um zehn Uhr beginnt (Хурал арван цагт эхэлнэ гэж бодож байна).\nIch finde es gut, dass wir im Team arbeiten (Багаар ажилладаг нь сайн гэж бодож байна).\nDer Chef sagt, dass wir morgen früher kommen sollen (Дарга маргааш эрт ирээрэй гэж хэлж байна).\n\nАлбан ёсны богино имэйл: Sehr geehrte Frau Müller, ich schreibe Ihnen, weil ich eine Frage habe. Mit freundlichen Grüßen, Oyuna Bat. Найзад: Liebe Anna, … Viele Grüße.",
        ),
      ),
    ],
    vocabulary: [
      w("das Büro", "дас бюүроо", "office", "оффис"),
      w("die Besprechung", "ди бэшпрэхун", "meeting", "хурал"),
      w("die E-Mail", "ди иймэйл", "email", "имэйл"),
      w("schicken", "шикэн", "to send", "явуулах"),
      w("erklären", "эрклээрэн", "to explain", "тайлбарлах"),
      w("der Termin", "дэр тэрмийн", "appointment, deadline", "уулзалтын цаг"),
      w("Sehr geehrte Frau …", "зээр гээртэ фрау", "Dear Ms … (formal)", "Эрхэм хатагтай …"),
      w("Mit freundlichen Grüßen", "мит фройндлихэн грюүсэн", "Kind regards (formal)", "Хүндэтгэсэн"),
      w("dass", "дас", "that (conjunction)", "гэж (холбоос)"),
    ],
    examples: [
      ex("Kannst du mir bitte helfen?", "канст ду мир биттэ хэлфэн?", "Надад туслаач?"),
      ex("Ich schicke Ihnen die E-Mail heute noch.", "их шикэ иинэн ди иймэйл хойтэ нох", "Таны имэйлийг өнөөдөр явуулна."),
      ex("Ich glaube, dass der Termin am Montag ist.", "их глаубэ дас дэр тэрмийн ам монтаг ист", "Уулзалт даваа гарагт гэж бодож байна."),
      ex("Der Chef sagt, dass wir ein Team sind.", "дэр шэф загт дас вир айн тиим зинт", "Дарга бид нэг баг гэж хэлдэг."),
    ],
    quiz: quiz([
      q("q1", bi("Kannst du ___ helfen? (I)", "Kannst du ___ helfen? (би)"), [bi("mich", "mich"), bi("ich", "ich"), bi("mir", "mir")], 2),
      q("q2", bi("Ich glaube, dass er morgen ___.", "Ich glaube, dass er morgen ___."), [bi("kommt", "kommt"), bi("kommt er", "kommt er"), bi("er kommt", "er kommt")], 0),
      q("q3", bi("Formal email ending:", "Албан ёсны имэйлийн төгсгөл:"), [bi("Mit freundlichen Grüßen", "Mit freundlichen Grüßen"), bi("Tschüss!", "Tschüss!"), bi("Liebe Grüße!", "Liebe Grüße!")], 0),
      q("q4", bi("Der Bericht gehört ___. (he)", "Der Bericht gehört ___. (тэр, эр)"), [bi("ihn", "ihn"), bi("ihm", "ihm"), bi("er", "er")], 1),
    ]),
  },
);

const studying = lesson(
  "schule-und-universitaet",
  bi("School and university: wenn clauses", "Сургууль, их сургууль: wenn өгүүлбэр"),
  bi("Subjects, exams and conditions with wenn.", "Хичээл, шалгалт, wenn-ээр нөхцөл."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Studying in German-speaking countries", "Герман хэлтэй орнуудад суралцах"),
        bi(
          "Pupils go to die Grundschule (4 years in most states), then to a Gymnasium, a Realschule or another school; the Abitur (Matura in Austria and Switzerland) allows university study. Many students also choose a Ausbildung (apprenticeship): they learn at work and in a Berufsschule.\n\nAt university: das Studium, das Semester, die Vorlesung (lecture), das Seminar, die Prüfung (exam), die Note (grade; in Germany 1 is best and 4 is still a pass). Fächer: Mathematik, Geschichte, Biologie, Informatik, Wirtschaft.\n\nIch studiere Informatik an der Universität in Wien. Ich lerne für die Prüfung.",
          "Сурагчид die Grundschule-д (ихэнх мужид 4 жил) орж, дараа нь Gymnasium, Realschule эсвэл өөр сургуульд суралцдаг; Abitur (Австри, Швейцарьт Matura) нь их сургуульд орох эрх олгоно. Олон хүн Ausbildung (мэргэжлийн дагалдан сургалт) сонгодог: ажил дээр, Berufsschule-д сурна.\n\nИх сургууль: das Studium (суралцах), das Semester (улирал), die Vorlesung (лекц), das Seminar (семинар), die Prüfung (шалгалт), die Note (дүн; Германд 1 хамгийн сайн, 4 нь тэнцсэн дүн). Хичээл: Mathematik, Geschichte (түүх), Biologie, Informatik (мэдээлэл зүй), Wirtschaft (эдийн засаг).\n\nIch studiere Informatik an der Universität in Wien (Би Венийн их сургуульд мэдээлэл зүй сурдаг). Ich lerne für die Prüfung (Би шалгалтандаа бэлдэж байна).",
        ),
      ),
      text(
        bi("wenn (if / whenever)", "wenn (хэрэв / …-х бүрд)"),
        bi(
          "wenn also sends the verb to the END: Wenn ich Zeit habe, lerne ich in der Bibliothek. (If I have time, I study in the library.)\n\nWhen the wenn-clause comes first, the main clause begins with the verb (verb in position 1 of the second part): Wenn ich Zeit habe, gehe ich in die Bibliothek.\nIch gehe in die Bibliothek, wenn ich Zeit habe.\n\nDo not confuse: wenn (if, whenever) and als (when, one time in the past): Als ich klein war, wohnte ich in Ulaanbaatar. Wenn is also used for repeated events: Immer wenn ich lerne, höre ich Musik.",
          "wenn мөн үйл үгийг ТӨГСГӨЛД шилжүүлнэ: Wenn ich Zeit habe, lerne ich in der Bibliothek (Цаг байвал номын санд хичээллэнэ).\n\nwenn-өгүүлбэр эхэнд орвол үндсэн өгүүлбэр үйл үгээр эхэлнэ: Wenn ich Zeit habe, gehe ich in die Bibliothek.\nIch gehe in die Bibliothek, wenn ich Zeit habe.\n\nАнхаар: wenn (хэрэв, …-х бүрд) ба als (өнгөрсөн цагийн нэг удаагийн үйл явдал): Als ich klein war, wohnte ich in Ulaanbaatar (Би бага байхдаа Улаанбаатарт амьдардаг байсан). Давтагдах үйл явдалд wenn: Immer wenn ich lerne, höre ich Musik (Би хичээллэх бүртээ хөгжим сонсдог).",
        ),
      ),
    ],
    vocabulary: [
      w("die Universität", "ди унивэрзитээт", "university", "их сургууль"),
      w("studieren", "штудийрэн", "to study (at university)", "их сургуульд суралцах"),
      w("die Prüfung", "ди прүүфун", "exam", "шалгалт"),
      w("die Vorlesung", "ди форлээзун", "lecture", "лекц"),
      w("die Note", "ди ноотэ", "grade", "дүн"),
      w("das Fach", "дас фах", "subject", "хичээл"),
      w("die Ausbildung", "ди аусбилдун", "apprenticeship", "мэргэжлийн сургалт"),
      w("die Bibliothek", "ди библиотээк", "library", "номын сан"),
      w("wenn", "вэнн", "if, whenever", "хэрэв, …-х бүрд"),
    ],
    examples: [
      ex("Ich studiere Informatik an der Universität.", "их штудийрэ информатик ан дэр унивэрзитээт", "Би их сургуульд мэдээлэл зүй сурдаг."),
      ex("Wenn ich Zeit habe, lerne ich in der Bibliothek.", "вэнн их цайт хаабэ лэрнэ их ин дэр библиотээк", "Цаг байвал номын санд хичээллэнэ."),
      ex("Ich habe nächste Woche eine Prüfung.", "их хаабэ нэхстэ вохэ айнэ прүүфун", "Би ирэх долоо хоногт шалгалттай."),
      ex("Meine Lieblingsfächer sind Geschichte und Biologie.", "майнэ лийбгсфэхэр зинт гэшихтэ унт биолоогий", "Миний дуртай хичээл түүх, биологи."),
    ],
    quiz: quiz([
      q("q1", bi("Wenn ich müde ___, gehe ich ins Bett.", "Wenn ich müde ___, gehe ich ins Bett."), [bi("bin", "bin"), bi("ich bin", "ich bin"), bi("sein", "sein")], 0),
      q("q2", bi("Wenn es regnet, ___ ich zu Hause.", "Wenn es regnet, ___ ich zu Hause."), [bi("ich bleibe", "ich bleibe"), bi("bleibe", "bleibe"), bi("bleibt", "bleibt")], 1),
      q("q3", bi("Ich studiere ___ der Universität.", "Ich studiere ___ der Universität."), [bi("an", "an"), bi("bei", "bei"), bi("zu", "zu")], 0),
    ]),
  },
);

const haveYouEver = lesson(
  "haben-sie-schon-mal",
  bi("Have you ever…? schon mal, noch nie", "Та …-ж байсан уу? schon mal, noch nie"),
  bi("Talk about experience with the Perfekt.", "Perfekt-ээр туршлагаа ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Asking about experience", "Туршлагаа асуух"),
        bi(
          "Use the Perfekt with schon mal (ever / already once) and noch nie (never):\n\nBist du schon mal in Deutschland gewesen? — Ja, ich war letztes Jahr in München. / Nein, noch nie.\nHast du schon mal Sauerkraut gegessen? — Ja, das habe ich einmal probiert.\nIch habe noch nie in einem Büro gearbeitet.\n\nMore time words: schon (already), noch nicht (not yet), manchmal, oft, einmal, zweimal, nie. Remember: sein with movement (gefahren, geflogen, gegangen), haben with most other verbs.",
          "Perfekt-ийг schon mal (хэзээ нэгэн цагт) ба noch nie (хэзээ ч …-аагүй) үгтэй хамт хэрэглэнэ:\n\nBist du schon mal in Deutschland gewesen? (Чи Германд очиж үзсэн үү?) — Ja, ich war letztes Jahr in München (Тийм, өнгөрсөн жил Мюнхенд байсан). / Nein, noch nie (Үгүй, хэзээ ч үгүй).\nHast du schon mal Sauerkraut gegessen? (Чи хүчиллэг байцаа идэж үзсэн үү?) — Ja, das habe ich einmal probiert (Тийм, нэг удаа амсаж үзсэн).\nIch habe noch nie in einem Büro gearbeitet (Би хэзээ ч оффист ажиллаж байгаагүй).\n\nБусад цагийн үг: schon (аль хэдийн), noch nicht (хараахан үгүй), manchmal (заримдаа), oft (байнга), einmal (нэг удаа), zweimal (хоёр удаа), nie (хэзээ ч үгүй). Санаарай: хөдөлгөөнтэй үйл үг sein (gefahren, geflogen, gegangen), бусад нь ихэвчлэн haben-тэй.",
        ),
      ),
      note(bi("noch nie goes before the participle: Ich habe noch nie Ski gefahren. The participle stays at the end.", "noch nie нь үйл үгийн гишүүний өмнө орно: Ich habe noch nie Ski gefahren. Гишүүн төгсгөлд үлдэнэ.")),
    ],
    vocabulary: [
      w("schon mal", "шоон маал", "ever, once already", "хэзээ нэгэн цагт"),
      w("noch nie", "нох ний", "never (so far)", "хэзээ ч …-аагүй"),
      w("noch nicht", "нох нихт", "not yet", "хараахан үгүй"),
      w("einmal / zweimal", "айнмаал / цвайнмаал", "once / twice", "нэг удаа / хоёр удаа"),
      w("probieren", "пробийрэн", "to try, to taste", "амсаж үзэх"),
      w("erleben", "эрлээбэн", "to experience", "туулах, үзэх"),
      w("die Erfahrung", "ди эрфаарун", "experience", "туршлага"),
      w("das Praktikum", "дас практикум", "internship", "дадлага"),
    ],
    examples: [
      ex("Bist du schon mal in der Schweiz gewesen?", "бист ду шоон маал ин дэр швайц гэвээзэн?", "Чи Швейцарьт очиж үзсэн үү?"),
      ex("Nein, ich war noch nie dort.", "найн их вар нох ний дорт", "Үгүй, би хэзээ ч очоогүй."),
      ex("Ich habe einmal ein Praktikum gemacht.", "их хаабэ айнмаал айн практикум гэмахт", "Би нэг удаа дадлага хийсэн."),
      ex("Hast du schon mal Wiener Schnitzel gegessen?", "хаст ду шоон маал вийнэр шницэль гэгэссэн?", "Чи Венийн шницель идэж үзсэн үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich habe noch nie Sushi ___.", "Ich habe noch nie Sushi ___."), [bi("gegessen", "gegessen"), bi("essen", "essen"), bi("gegesst", "gegesst")], 0),
      q("q2", bi("Ich ___ schon mal in Wien ___.", "Ich ___ schon mal in Wien ___."), [bi("habe / gewesen", "habe / gewesen"), bi("bin / gewesen", "bin / gewesen"), bi("bin / gehabt", "bin / gehabt")], 1),
      q("q3", bi("“Хараахан үгүй” is…", "“Хараахан үгүй” нь…"), [bi("noch nie", "noch nie"), bi("noch nicht", "noch nicht"), bi("nicht mehr", "nicht mehr")], 1),
    ]),
  },
);

const interview = lesson(
  "gespraech-ein-kurzes-vorstellungsgespraech",
  bi("Conversation: a short interview", "Яриа: товч ярилцлага"),
  bi("Introduce your work and studies.", "Ажил, сургуулиа танилцуулах."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Frau Weber: Guten Tag, Frau Bat. Bitte setzen Sie sich. Erzählen Sie mir etwas über sich.\nOyuna: Guten Tag, Frau Weber. Ich komme aus der Mongolei und wohne seit zwei Jahren in Leipzig. Ich habe in Ulaanbaatar Wirtschaft studiert.\nFrau Weber: Und wo arbeiten Sie jetzt?\nOyuna: Ich arbeite bei einem Reisebüro, aber ich suche eine neue Stelle, weil ich mehr Verantwortung übernehmen möchte.\nFrau Weber: Haben Sie schon mal mit Kunden aus dem Ausland gearbeitet?\nOyuna: Ja, sehr oft. Ich spreche Mongolisch, Deutsch und Englisch.\nFrau Weber: Das ist gut. Wenn Sie bei uns anfangen, arbeiten Sie vierzig Stunden pro Woche. Ist das ein Problem?\nOyuna: Nein, kein Problem. Wann kann ich anfangen?\nFrau Weber: Ab dem ersten Mai. Ich schicke Ihnen den Vertrag per E-Mail.\nOyuna: Vielen Dank! Ich freue mich darauf.",
          "Frau Weber: Guten Tag, Frau Bat. Bitte setzen Sie sich. Erzählen Sie mir etwas über sich. (Сайн байна уу, хатагтай Бат. Суугаарай. Өөрийнхөө тухай жаахан ярьж өгнө үү.)\nOyuna: Guten Tag, Frau Weber. Ich komme aus der Mongolei und wohne seit zwei Jahren in Leipzig. Ich habe in Ulaanbaatar Wirtschaft studiert. (Сайн байна уу. Би Монголоос ирсэн, Лейпцигт хоёр жил болж байна. Улаанбаатарт эдийн засгаар сурсан.)\nFrau Weber: Und wo arbeiten Sie jetzt? (Одоо хаана ажилладаг вэ?)\nOyuna: Ich arbeite bei einem Reisebüro, aber ich suche eine neue Stelle, weil ich mehr Verantwortung übernehmen möchte. (Аяллын агентлагт ажилладаг, гэхдээ илүү хариуцлага хүлээхийг хүсэж байгаа учраас шинэ ажил хайж байна.)\nFrau Weber: Haben Sie schon mal mit Kunden aus dem Ausland gearbeitet? (Гадаадын үйлчлүүлэгчидтэй ажиллаж байсан уу?)\nOyuna: Ja, sehr oft. Ich spreche Mongolisch, Deutsch und Englisch. (Тийм, их олон удаа. Монгол, герман, англиар ярьдаг.)\nFrau Weber: Das ist gut. Wenn Sie bei uns anfangen, arbeiten Sie vierzig Stunden pro Woche. Ist das ein Problem? (Сайн байна. Манайд эхэлбэл долоо хоногт дөчин цаг ажиллана. Асуудал байна уу?)\nOyuna: Nein, kein Problem. Wann kann ich anfangen? (Үгүй, асуудалгүй. Хэзээ эхлэж болох вэ?)\nFrau Weber: Ab dem ersten Mai. Ich schicke Ihnen den Vertrag per E-Mail. (5-р сарын нэгнээс. Гэрээг имэйлээр явуулна.)\nOyuna: Vielen Dank! Ich freue mich darauf. (Маш их баярлалаа! Тэсэн ядаж байна.)",
        ),
      ),
      note(bi("In an interview use Sie, say Guten Tag and keep your answers short and clear. Mention your languages and experience.", "Ярилцлагад Sie хэлбэр хэрэглэж, Guten Tag гэж мэндэлж, хариултаа товч тодорхой өг. Хэлний чадвар, туршлагаа дурд.")),
    ],
    vocabulary: [
      w("das Reisebüro", "дас райзэбюүроо", "travel agency", "аяллын агентлаг"),
      w("die Stelle", "ди штэллэ", "job, position", "ажлын байр"),
      w("die Verantwortung", "ди фэрантвортун", "responsibility", "хариуцлага"),
      w("der Kunde", "дэр кундэ", "customer", "үйлчлүүлэгч"),
      w("das Ausland", "дас аусланд", "abroad", "гадаад"),
      w("anfangen", "анфангэн", "to begin", "эхлэх"),
      w("der Vertrag", "дэр фэртраак", "contract", "гэрээ"),
      w("die Mongolei", "ди монголай", "Mongolia", "Монгол"),
    ],
    examples: [
      ex("Ich wohne seit zwei Jahren in Leipzig.", "их воонэ зайт цвай яарэн ин лайпцих", "Би Лейпцигт хоёр жил амьдарч байна."),
      ex("Ich arbeite bei einem Reisebüro.", "их арбайтэ бай айнэм райзэбюүроо", "Би аяллын агентлагт ажилладаг."),
      ex("Ich suche eine neue Stelle, weil ich mehr Verantwortung möchte.", "их зуухэ айнэ нойэ штэллэ вайл их мээр фэрантвортун мөхтэ", "Илүү хариуцлага хүсч байгаа учраас шинэ ажил хайж байна."),
      ex("Wann kann ich anfangen?", "ван кан их анфангэн?", "Би хэзээ эхэлж болох вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("How long has Oyuna lived in Leipzig?", "Оюуна Лейпцигт хэдэн жил амьдарч байна вэ?"), [bi("Two years", "Хоёр жил"), bi("One year", "Нэг жил"), bi("Ten years", "Арван жил")], 0),
      q("q2", bi("Why is she looking for a new job?", "Тэр яагаад шинэ ажил хайж байна вэ?"), [bi("The pay is low", "Цалин бага"), bi("She wants more responsibility", "Илүү хариуцлага хүсч байна"), bi("She is moving", "Нүүж байна")], 1),
      q("q3", bi("When can she start?", "Тэр хэзээ эхлэх вэ?"), [bi("From 1 May", "5-р сарын нэгнээс"), bi("Tomorrow", "Маргааш"), bi("From 1 June", "6-р сарын нэгнээс")], 0),
    ]),
  },
);

/* ───────────── Module 8: Free time and hobbies ───────────── */

const hobbies = lesson(
  "hobbys",
  bi("Hobbies: gefallen, Spaß machen, gern", "Хобби: gefallen, Spaß machen, gern"),
  bi("Say what you like doing and what you like.", "Юу хийх дуртайгаа хэлэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("What do you do in your free time?", "Чөлөөт цагаараа юу хийдэг вэ?"),
        bi(
          "Ask: Was machst du in deiner Freizeit? / Was sind deine Hobbys? Answer with gern (like doing): Ich lese gern. Ich koche gern. Ich gehe gern spazieren. Not gern: Ich spiele nicht gern Fußball.\n\nTypical hobbies: lesen, kochen, malen, fotografieren, wandern, tanzen, Gitarre spielen, Freunde treffen, ins Kino gehen. Instruments and games use spielen: Klavier spielen, Schach spielen. Germans love Vereine (clubs) and walks in the Wald (forest).",
          "Асуух: Was machst du in deiner Freizeit? / Was sind deine Hobbys? Хариулахдаа gern (дуртай) хэрэглэнэ: Ich lese gern (Би унших дуртай). Ich koche gern (Би хоол хийх дуртай). Ich gehe gern spazieren (Би зугаалах дуртай). Дургүй бол nicht gern: Ich spiele nicht gern Fußball.\n\nЕрдийн хобби: lesen (унших), kochen (хоол хийх), malen (зураг зурах), fotografieren (зураг авах), wandern (явган аялах), tanzen (бүжиглэх), Gitarre spielen (гитар тоглох), Freunde treffen (найзуудтайгаа уулзах), ins Kino gehen (кинонд явах). Хөгжмийн зэмсэг, тоглоомд spielen: Klavier spielen, Schach spielen (шатар тоглох). Германчууд Verein (клуб), ойгоор зугаалах дуртай.",
        ),
      ),
      text(
        bi("Dative: gefallen and Spaß machen", "Өгөхийн тийн ялгал: gefallen, Spaß machen"),
        bi(
          "To say you like something, use the dative of the person (who it pleases):\n\nDas Buch gefällt mir. (I like the book.)\nDie Stadt gefällt ihm. Die Filme gefallen uns.\nDas Tanzen macht mir Spaß. Kochen macht ihr viel Spaß.\n\nThe thing is the subject and the verb agrees with it (gefällt / gefallen). Also: Ich interessiere mich für Musik (reflexive + für + accusative).",
          "Ямар нэг зүйл таалагдаж байгааг хэлэхэд хүнийг өгөхийн тийн ялгалаар хэлнэ (хэнд таалагдаж байна):\n\nDas Buch gefällt mir (Ном надад таалагдаж байна).\nDie Stadt gefällt ihm (Хот түүнд таалагдана). Die Filme gefallen uns (Кинонууд бидэнд таалагдана).\nDas Tanzen macht mir Spaß (Бүжиглэх надад таатай). Kochen macht ihr viel Spaß (Хоол хийх түүнд их таалагддаг).\n\nЗүйл нь эзэн бие, үйл үг түүнтэй нийцнэ (gefällt / gefallen). Бас: Ich interessiere mich für Musik (Би хөгжимд сонирхолтой), өөрийг заасан үйл үг + für + заахын тийн ялгал.",
        ),
      ),
    ],
    vocabulary: [
      w("die Freizeit", "ди фрайцайт", "free time", "чөлөөт цаг"),
      w("das Hobby", "дас хобби", "hobby", "хобби"),
      w("gern", "гэрн", "gladly (like doing)", "дуртай"),
      w("lesen", "лээзэн", "to read", "унших"),
      w("wandern", "вандэрн", "to hike", "явган аялах"),
      w("tanzen", "танцэн", "to dance", "бүжиглэх"),
      w("malen", "маалэн", "to paint", "зурах"),
      w("gefallen", "гэфаллэн", "to please, be liked", "таалагдах"),
      w("Spaß machen", "шпаас махэн", "to be fun", "таатай байх"),
    ],
    examples: [
      ex("Was machst du in deiner Freizeit?", "вас махст ду ин дайнэр фрайцайт?", "Чи чөлөөт цагаараа юу хийдэг вэ?"),
      ex("Ich lese gern und gehe oft wandern.", "их лээзэ гэрн унт гээ офт вандэрн", "Би унших дуртай, байнга явган аялдаг."),
      ex("Die Musik gefällt mir sehr.", "ди музик гэфэлт мир зээр", "Хөгжим надад их таалагдаж байна."),
      ex("Das Tanzen macht mir Spaß.", "дас танцэн махт мир шпаас", "Бүжиглэх надад таатай байдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Der Film gefällt ___. (me)", "Der Film gefällt ___. (надад)"), [bi("ich", "ich"), bi("mich", "mich"), bi("mir", "mir")], 2),
      q("q2", bi("Die Bilder ___ mir.", "Die Bilder ___ mir."), [bi("gefällt", "gefällt"), bi("gefallen", "gefallen"), bi("gefällst", "gefällst")], 1),
      q("q3", bi("Instrument:", "Хөгжмийн зэмсэг:"), [bi("Ich mache Gitarre.", "Ich mache Gitarre."), bi("Ich spiele Gitarre.", "Ich spiele Gitarre."), bi("Ich gehe Gitarre.", "Ich gehe Gitarre.")], 1),
    ]),
  },
);

const sport = lesson(
  "sport-treiben",
  bi("Sport: wenn and conditions", "Спорт: wenn ба нөхцөл"),
  bi("Playing and watching sport.", "Спорт хийх, үзэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Sport verbs", "Спортын үйл үг"),
        bi(
          "Sport verbs depend on the sport:\n\nspielen for ball games: Fußball, Tennis, Tischtennis, Volleyball spielen.\ngehen + activity: joggen gehen, schwimmen gehen, wandern gehen.\nmachen/treiben: Sport treiben (do sport), Yoga machen.\nfahren: Rad fahren, Ski fahren, Snowboard fahren.\n\nFootball is the national sport: Bundesliga, Spiel, Mannschaft (team), Tor (goal). Skiing is popular in Austria and Switzerland. Many people join a Fitnessstudio or a Sportverein.",
          "Спортын үйл үг спортоос хамаарна:\n\nspielen бөмбөгт тоглоомд: Fußball (хөл бөмбөг), Tennis, Tischtennis (ширээний теннис), Volleyball spielen.\ngehen + үйлдэл: joggen gehen (гүйх), schwimmen gehen (сэлэх), wandern gehen (явган аялах).\nmachen/treiben: Sport treiben (спортоор хичээллэх), Yoga machen.\nfahren: Rad fahren (дугуй унах), Ski fahren (цаначлах), Snowboard fahren.\n\nХөл бөмбөг үндэсний спорт: Bundesliga, Spiel (тоглолт), Mannschaft (баг), Tor (гоол). Австри, Швейцарьт цаначлах түгээмэл. Олон хүн Fitnessstudio (фитнесс), Sportverein (спорт клуб)-д ордог.",
        ),
      ),
      text(
        bi("wenn: conditions", "wenn: нөхцөл"),
        bi(
          "Use wenn + verb at the END to say when or under what condition:\n\nWenn das Wetter schön ist, gehe ich joggen.\nIch spiele Fußball, wenn ich frei habe.\nWenn es schneit, fahren wir Ski.\n\nRemember: if the wenn-clause is first, the next verb comes right after the comma (gehe ich). Compare with weil (reason) and dass (content): all three send the verb to the end.",
          "wenn + төгсгөлд үйл үг ашиглан хэзээ, ямар нөхцөлд гэдгийг хэлнэ:\n\nWenn das Wetter schön ist, gehe ich joggen (Цаг агаар сайхан бол гүйхээр явна).\nIch spiele Fußball, wenn ich frei habe (Чөлөөтэй үедээ хөл бөмбөг тоглодог).\nWenn es schneit, fahren wir Ski (Цас орвол бид цаначилна).\n\nСанаарай: wenn-өгүүлбэр эхэнд бол таслалын дараа шууд үйл үг орно (gehe ich). weil (шалтгаан), dass (агуулга)-тай харьцуул: гурвуулаа үйл үгийг төгсгөлд оруулна.",
        ),
      ),
    ],
    vocabulary: [
      w("der Sport", "дэр шпорт", "sport", "спорт"),
      w("Fußball spielen", "фуусбаль шпилэн", "to play football", "хөл бөмбөг тоглох"),
      w("schwimmen", "швиммэн", "to swim", "сэлэх"),
      w("joggen", "джоггэн", "to jog", "гүйх"),
      w("Rad fahren", "рээт фаарэн", "to cycle", "дугуй унах"),
      w("Ski fahren", "ших фаарэн", "to ski", "цаначлах"),
      w("die Mannschaft", "ди манншафт", "team", "баг"),
      w("das Spiel", "дас шпиил", "game, match", "тоглолт"),
      w("gewinnen", "гэвиннэн", "to win", "ялах"),
    ],
    examples: [
      ex("Ich spiele zweimal pro Woche Tennis.", "их шпилэ цвайнмаал про вохэ тэннис", "Би долоо хоногт хоёр удаа теннис тоглодог."),
      ex("Wenn das Wetter schön ist, gehe ich joggen.", "вэнн дас вэттэр шөөн ист гээ их джоггэн", "Цаг агаар сайхан бол гүйхээр явдаг."),
      ex("Im Winter fahren wir in Österreich Ski.", "им винтэр фаарэн вир ин өстэррайх ших", "Өвөл бид Австрид цаначилдаг."),
      ex("Unsere Mannschaft hat gestern gewonnen.", "унзэрэ манншафт хат гэстэрн гэвоннэн", "Манай баг өчигдөр ялсан."),
    ],
    quiz: quiz([
      q("q1", bi("Wenn es regnet, ___ ich nicht joggen.", "Wenn es regnet, ___ ich nicht joggen."), [bi("ich gehe", "ich gehe"), bi("gehe", "gehe"), bi("gehen", "gehen")], 1),
      q("q2", bi("Ich ___ Rad.", "Ich ___ Rad."), [bi("spiele", "spiele"), bi("gehe", "gehe"), bi("fahre", "fahre")], 2),
      q("q3", bi("Ich spiele Tennis, wenn ich Zeit ___.", "Ich spiele Tennis, wenn ich Zeit ___."), [bi("habe", "habe"), bi("hat", "hat"), bi("haben ich", "haben ich")], 0),
    ]),
  },
);

const filmsMusic = lesson(
  "film-und-musik",
  bi("Films and music: giving opinions", "Кино ба хөгжим: санал бодол"),
  bi("Say what you think with ich finde, dass… and superlatives.", "ich finde, dass… ба давуулах зэргээр саналаа хэлэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Giving your opinion", "Санал бодлоо хэлэх"),
        bi(
          "Useful phrases: Ich finde den Film gut. Meiner Meinung nach ist das Konzert toll. Ich denke / glaube, dass… Das finde ich langweilig. Ich bin (nicht) deiner Meinung.\n\nAfter finde, denke or glaube you can add a dass-clause with the verb at the end: Ich finde, dass der Film zu lang ist. You may also leave out dass and use normal word order: Ich finde, der Film ist zu lang.\n\nAdjectives: spannend (exciting), lustig (funny), traurig (sad), langweilig (boring), romantisch, interessant. Types: die Komödie, der Krimi, der Horrorfilm, der Dokumentarfilm, die Oper, das Konzert, das Lied.",
          "Хэрэгтэй хэллэг: Ich finde den Film gut (Кино надад сайн санагдаж байна). Meiner Meinung nach ist das Konzert toll (Миний бодлоор концерт гайхалтай). Ich denke / glaube, dass… (Би …-гэж бодож байна). Das finde ich langweilig (Энэ надад уйтгартай санагдаж байна). Ich bin (nicht) deiner Meinung (Би чамтай санал нэг (нэг биш)).\n\nfinde, denke, glaube-ийн дараа dass-өгүүлбэр залгаж болно, үйл үг төгсгөлд: Ich finde, dass der Film zu lang ist. dass-ийг орхиж, энгийн дарааллаар ч хэлж болно: Ich finde, der Film ist zu lang.\n\nТэмдэг нэр: spannend (сонирхолтой), lustig (инээдтэй), traurig (гунигтай), langweilig (уйтгартай), romantisch, interessant. Төрөл: die Komödie, der Krimi (мөрдөгч кино), der Horrorfilm, der Dokumentarfilm, die Oper, das Konzert, das Lied (дуу).",
        ),
      ),
      text(
        bi("The best film: superlative", "Хамгийн сайн кино: давуулах зэрэг"),
        bi(
          "Superlative before a noun: der beste Film, das schönste Lied, die interessanteste Serie (adjective + -ste + article ending). Without a noun: am besten, am meisten, am schnellsten.\n\nDer Film war besser als das Buch. (comparative + als) Das ist der beste Film, den ich je gesehen habe. Irregular: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten.",
          "Нэр үгийн өмнө: der beste Film (хамгийн сайн кино), das schönste Lied, die interessanteste Serie (тэмдэг нэр + -ste + гишүүний залгавар). Нэр үггүй бол: am besten, am meisten, am schnellsten.\n\nDer Film war besser als das Buch (Кино номоос илүү байсан). Das ist der beste Film, den ich je gesehen habe (Миний үзсэн хамгийн сайн кино энэ). Онцгой: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten.",
        ),
      ),
    ],
    vocabulary: [
      w("der Film", "дэр фильм", "film", "кино"),
      w("das Konzert", "дас концэрт", "concert", "концерт"),
      w("spannend", "шпаннэнт", "exciting", "сонирхолтой, сэтгэл хөдөлгөм"),
      w("langweilig", "ланввайлих", "boring", "уйтгартай"),
      w("lustig", "люстих", "funny", "инээдтэй"),
      w("traurig", "траурих", "sad", "гунигтай"),
      w("die Meinung", "ди майнун", "opinion", "санал бодол"),
      w("ich finde, dass…", "их финдэ дас", "I think that…", "миний бодлоор…"),
      w("am besten", "ам бэстэн", "best", "хамгийн сайн"),
    ],
    examples: [
      ex("Ich finde, dass der Film sehr spannend war.", "их финдэ дас дэр фильм зээр шпаннэнт вар", "Кино маш сонирхолтой байсан гэж бодож байна."),
      ex("Meiner Meinung nach ist das Buch besser.", "майнэр майнун нах ист дас бух бэссэр", "Миний бодлоор ном илүү сайн."),
      ex("Das ist der beste Film, den ich je gesehen habe.", "дас ист дэр бэстэ фильм дэн их йээ гэзээн хаабэ", "Энэ миний үзсэн хамгийн сайн кино."),
      ex("Welche Musik gefällt dir am besten?", "вэлхэ музик гэфэлт дир ам бэстэн?", "Чамд ямар хөгжим хамгийн их таалагддаг вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Ich finde, dass das Konzert toll ___.", "Ich finde, dass das Konzert toll ___."), [bi("ist", "ist"), bi("ist es", "ist es"), bi("sein", "sein")], 0),
      q("q2", bi("gut – besser – ___", "gut – besser – ___"), [bi("am gutesten", "am gutesten"), bi("am besten", "am besten"), bi("am bessersten", "am bessersten")], 1),
      q("q3", bi("“Уйтгартай” is…", "“Уйтгартай” нь…"), [bi("spannend", "spannend"), bi("lustig", "lustig"), bi("langweilig", "langweilig")], 2),
      q("q4", bi("Der Film war ___ das Buch.", "Der Film war ___ das Buch."), [bi("besser als", "besser als"), bi("besser wie", "besser wie"), bi("guter als", "guter als")], 0),
    ]),
  },
);

const howOften = lesson(
  "wie-oft",
  bi("How often? gern, lieber, am liebsten", "Хэр олон удаа? gern, lieber, am liebsten"),
  bi("Always, often, sometimes, never; compare what you like.", "Үргэлж, байнга, заримдаа, хэзээ ч; дуртайгаа харьцуулах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Frequency words", "Давтамжийн үгс"),
        bi(
          "Ask: Wie oft gehst du schwimmen? Answer with: immer (always), meistens (mostly), oft (often), manchmal (sometimes), selten (rarely), nie (never), or einmal / zweimal pro Woche, jeden Tag, jedes Wochenende, alle zwei Wochen.\n\nThese words usually come right after the verb: Ich gehe oft ins Kino. Wir fahren manchmal nach Berlin. At the start of a sentence, the verb comes next: Manchmal fahren wir nach Berlin.",
          "Асуух: Wie oft gehst du schwimmen? (Чи хэр олон удаа сэлэхээр явдаг вэ?) Хариулах: immer (үргэлж), meistens (ихэвчлэн), oft (байнга), manchmal (заримдаа), selten (бараг үгүй), nie (хэзээ ч үгүй) эсвэл einmal / zweimal pro Woche (долоо хоногт нэг / хоёр удаа), jeden Tag (өдөр бүр), jedes Wochenende (амралтын өдөр бүр), alle zwei Wochen (хоёр долоо хоног тутам).\n\nЭдгээр үг ихэвчлэн үйл үгийн ард шууд орно: Ich gehe oft ins Kino. Wir fahren manchmal nach Berlin. Өгүүлбэрийн эхэнд орвол үйл үг дараа нь: Manchmal fahren wir nach Berlin.",
        ),
      ),
      text(
        bi("gern – lieber – am liebsten", "gern – lieber – am liebsten"),
        bi(
          "To compare what you like, gern has an irregular comparison:\n\nIch trinke gern Tee. (I like tea.)\nIch trinke lieber Kaffee. (I prefer coffee.)\nAm liebsten trinke ich Wasser. (Best of all I like water.)\n\nUse lieber … als: Ich gehe lieber ins Kino als ins Theater. Also: viel – mehr – am meisten: Ich lese am meisten abends. Careful: mehr means more; lieber means preferably.",
          "Дуртай зүйлээ харьцуулахдаа gern онцгой хувирдаг:\n\nIch trinke gern Tee (Би цай уух дуртай).\nIch trinke lieber Kaffee (Би кофе илүү дуртай).\nAm liebsten trinke ich Wasser (Хамгийн их ус уух дуртай).\n\nlieber … als хэрэглэнэ: Ich gehe lieber ins Kino als ins Theater (Би театраас илүү кинонд явах дуртай). Бас: viel – mehr – am meisten: Ich lese am meisten abends (Би голдуу орой уншдаг). Анхаар: mehr = илүү (тоо хэмжээ); lieber = илүүд үзэх.",
        ),
      ),
    ],
    vocabulary: [
      w("immer", "иммэр", "always", "үргэлж"),
      w("meistens", "майстэнс", "mostly", "ихэвчлэн"),
      w("oft", "офт", "often", "байнга"),
      w("manchmal", "манхмаал", "sometimes", "заримдаа"),
      w("selten", "зэлтэн", "rarely", "ховор"),
      w("nie", "ний", "never", "хэзээ ч үгүй"),
      w("jeden Tag", "йээдэн таак", "every day", "өдөр бүр"),
      w("lieber", "лийбэр", "rather, preferably", "илүүд"),
      w("am liebsten", "ам лийпстэн", "best of all", "хамгийн их"),
    ],
    examples: [
      ex("Wie oft gehst du schwimmen?", "ви офт гээст ду швиммэн?", "Чи хэр олон удаа сэлэхээр явдаг вэ?"),
      ex("Ich gehe zweimal pro Woche ins Fitnessstudio.", "их гээ цвайнмаал про вохэ инс фитнесштудиоо", "Би долоо хоногт хоёр удаа фитнесст явдаг."),
      ex("Ich trinke lieber Tee als Kaffee.", "их тринкэ лийбэр тээ альс кафээ", "Би кофенаас цай илүүд үздэг."),
      ex("Am liebsten schlafe ich am Sonntag lange.", "ам лийпстэн шлаафэ их ам зоннтаг лангэ", "Хамгийн их ням гарагт удаан унтах дуртай."),
    ],
    quiz: quiz([
      q("q1", bi("Ich trinke ___ Tee als Kaffee.", "Ich trinke ___ Tee als Kaffee."), [bi("gern", "gern"), bi("liebsten", "liebsten"), bi("lieber", "lieber")], 2),
      q("q2", bi("“Хэзээ ч үгүй” is…", "“Хэзээ ч үгүй” нь…"), [bi("nie", "nie"), bi("oft", "oft"), bi("immer", "immer")], 0),
      q("q3", bi("Manchmal ___ wir ins Kino.", "Manchmal ___ wir ins Kino."), [bi("wir gehen", "wir gehen"), bi("gehen", "gehen"), bi("gehe", "gehe")], 1),
    ]),
  },
);

const freeEvening = lesson(
  "gespraech-ein-freier-abend",
  bi("Conversation: a free evening", "Яриа: чөлөөт орой"),
  bi("Decide together what to do.", "Хамт юу хийхээ шийдэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lukas: Hast du heute Abend schon etwas vor?\nOyuna: Nein, noch nicht. Hast du eine Idee?\nLukas: Wir könnten ins Kino gehen. Es läuft ein neuer Krimi. Ich habe gehört, dass er sehr spannend ist.\nOyuna: Ich gehe lieber ins Konzert als ins Kino. Aber das ist heute leider ausverkauft.\nLukas: Dann gehen wir doch ins Kino und essen danach etwas. Welches Essen magst du am liebsten?\nOyuna: Ich esse gern Pizza. Wenn das Wetter schön ist, können wir auch draußen sitzen.\nLukas: Gute Idee! Der Film beginnt um zwanzig Uhr. Treffen wir uns um halb acht vor dem Kino?\nOyuna: Okay. Soll ich die Karten kaufen?\nLukas: Nein, die kaufe ich schon. Das ist meine Einladung!\nOyuna: Danke, das ist nett. Bis später!",
          "Lukas: Hast du heute Abend schon etwas vor? (Чи өнөө орой ямар нэг төлөвлөгөөтэй юу?)\nOyuna: Nein, noch nicht. Hast du eine Idee? (Үгүй, хараахан үгүй. Санаа байна уу?)\nLukas: Wir könnten ins Kino gehen. Es läuft ein neuer Krimi. Ich habe gehört, dass er sehr spannend ist. (Кинонд явж болно. Шинэ мөрдөгч кино гарсан байна. Маш сонирхолтой гэж сонссон.)\nOyuna: Ich gehe lieber ins Konzert als ins Kino. Aber das ist heute leider ausverkauft. (Би кинонаас илүү концертод явах дуртай. Харамсалтай нь өнөөдөр тасалбар дууссан.)\nLukas: Dann gehen wir doch ins Kino und essen danach etwas. Welches Essen magst du am liebsten? (Тэгвэл кинонд яваад дараа нь юм идье. Чи ямар хоол хамгийн их дуртай вэ?)\nOyuna: Ich esse gern Pizza. Wenn das Wetter schön ist, können wir auch draußen sitzen. (Би пицца дуртай. Цаг агаар сайхан бол гадаа суух ч боломжтой.)\nLukas: Gute Idee! Der Film beginnt um zwanzig Uhr. Treffen wir uns um halb acht vor dem Kino? (Сайн санаа! Кино 20:00-д эхэлнэ. Долоон хагаст кинотеатрын өмнө уулзах уу?)\nOyuna: Okay. Soll ich die Karten kaufen? (За. Тасалбар би авах уу?)\nLukas: Nein, die kaufe ich schon. Das ist meine Einladung! (Үгүй, би авна. Миний урилга шүү!)\nOyuna: Danke, das ist nett. Bis später! (Баярлалаа, сайхан юм. Дараа уулзъя!)",
        ),
      ),
      note(bi("halb acht means 7:30 (half of the way to eight), not 8:30.", "halb acht гэдэг нь 7:30 (наймд хагас дутуу), 8:30 биш.")),
    ],
    vocabulary: [
      w("heute Abend", "хойтэ аабэнт", "this evening", "өнөө орой"),
      w("der Krimi", "дэр кримии", "crime film / thriller", "мөрдөгч кино"),
      w("ausverkauft", "аусфэркауфт", "sold out", "дууссан"),
      w("die Karte", "ди картэ", "ticket, card", "тасалбар"),
      w("draußen", "драусэн", "outside", "гадаа"),
      w("halb acht", "халп ахт", "half past seven", "долоон хагас"),
      w("sich treffen", "зих трэффэн", "to meet", "уулзах"),
      w("Soll ich…?", "золл их", "Shall I…?", "…х уу?"),
    ],
    examples: [
      ex("Hast du heute Abend schon etwas vor?", "хаст ду хойтэ аабэнт шоон этвас фор?", "Чи өнөө орой төлөвлөгөөтэй юу?"),
      ex("Wir könnten ins Kino gehen.", "вир кёнтэн инс кино гээн", "Бид кинонд явж болох юм."),
      ex("Ich gehe lieber ins Konzert als ins Kino.", "их гээ лийбэр инс концэрт альс инс кино", "Би кинонаас илүү концертод явах дуртай."),
      ex("Treffen wir uns um halb acht?", "трэффэн вир унс ум халп ахт?", "Долоон хагаст уулзах уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Why can't they go to the concert?", "Тэд яагаад концертод явж чадахгүй вэ?"), [bi("It's too expensive", "Хэт үнэтэй"), bi("It's sold out", "Тасалбар дууссан"), bi("Oyuna is ill", "Оюуна өвчтэй")], 1),
      q("q2", bi("When do they meet?", "Тэд хэдэн цагт уулзах вэ?"), [bi("At 7:30", "7:30-д"), bi("At 8:30", "8:30-д"), bi("At 8:00", "8:00-д")], 0),
      q("q3", bi("Who buys the tickets?", "Тасалбарыг хэн авах вэ?"), [bi("Oyuna", "Оюуна"), bi("Lukas", "Лукас"), bi("They don't buy any", "Хэн ч авахгүй")], 1),
    ]),
  },
);

/* ───────────── Module 9: Celebrations and traditions ───────────── */

const holidays = lesson(
  "feiertage",
  bi("Holidays of the year: dates and am + dative", "Жилийн баярууд: огноо ба am + өгөхийн"),
  bi("The big celebrations in Germany, Austria and Switzerland.", "Герман, Австри, Швейцарийн томоохон баярууд."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dates", "Огноо"),
        bi(
          "Dates use ordinal numbers: der erste, zweite, dritte, vierte … siebte, achte … then -te up to 19 and -ste from 20: der zwanzigste, der einunddreißigste.\n\nWann ist das? Am vierundzwanzigsten Dezember (on the 24th of December). Am 3. Oktober. Im Dezember, im Sommer, in der Weihnachtszeit. Am = an dem (dative!). Writing: Heute ist der 5. Mai.",
          "Огноонд дарааллын тоо хэрэглэнэ: der erste (1), zweite (2), dritte (3), vierte (4) … siebte (7), achte (8) …; 19 хүртэл -te, 20-оос -ste: der zwanzigste, der einunddreißigste (31).\n\nWann ist das? (Хэзээ вэ?) Am vierundzwanzigsten Dezember (12-р сарын 24-нд). Am 3. Oktober. Im Dezember (12-р сард), im Sommer (зун). Am = an dem (өгөхийн!). Бичихдээ: Heute ist der 5. Mai (Өнөөдөр 5-р сарын 5).",
        ),
      ),
      text(
        bi("Important holidays", "Гол баярууд"),
        bi(
          "Neujahr (1 January) and Silvester (31 December, with fireworks); Ostern (Easter) with Ostereiern and the Osterhase; der Tag der Arbeit (1 May); Pfingsten; der Tag der Deutschen Einheit (3 October, Germany); Nationalfeiertag (26 October, Austria); Bundesfeier (1 August, Switzerland); Weihnachten (24–26 December) with Weihnachtsmarkt, Adventskranz and Geschenke on Heiligabend. In Bavaria the Oktoberfest begins in September.\n\nMongolian friends will recognise a big family feast like Tsagaan Sar: for Germans the closest is Weihnachten, when the family meets.",
          "Neujahr (1-р сарын 1) ба Silvester (12-р сарын 31, салют бууддаг); Ostern (Улаан өндөгний баяр), өнгөт өндөг ба Osterhase (зөгийн туулай); der Tag der Arbeit (5-р сарын 1, Хөдөлмөрийн баяр); Pfingsten; der Tag der Deutschen Einheit (10-р сарын 3, Германы нэгдлийн өдөр); Nationalfeiertag (10-р сарын 26, Австри); Bundesfeier (8-р сарын 1, Швейцарь); Weihnachten (12-р сарын 24–26) Weihnachtsmarkt (зул сарын зах), Adventskranz (адвентийн хэлхээ), Heiligabend-д өгдөг Geschenke (бэлэг)-тэй. Баварьд Oktoberfest 9-р сард эхэлдэг.\n\nМонгол хүнд Цагаан сар шиг том гэр бүлийн баяр танил: германчуудад хамгийн ойр нь Weihnachten бөгөөд гэр бүлээрээ цуглардаг.",
        ),
      ),
    ],
    vocabulary: [
      w("der Feiertag", "дэр файэртаак", "public holiday", "албан ёсны баярын өдөр"),
      w("Weihnachten", "вайнахтэн", "Christmas", "Зул сар"),
      w("Ostern", "оостэрн", "Easter", "Улаан өндөгний баяр"),
      w("Silvester", "зильвэстэр", "New Year's Eve", "Шинэ жилийн өмнөх өдөр"),
      w("Neujahr", "нойяар", "New Year's Day", "Шинэ жилийн нэгдүгээр өдөр"),
      w("das Feuerwerk", "дас фойэрвэрк", "fireworks", "салют"),
      w("der Weihnachtsmarkt", "дэр вайнахтсмаркт", "Christmas market", "зул сарын зах"),
      w("der Geburtstag", "дэр гэбуртстаак", "birthday", "төрсөн өдөр"),
      w("am ersten Mai", "ам эрстэн май", "on 1 May", "5-р сарын нэгэнд"),
    ],
    examples: [
      ex("Wann ist Weihnachten? — Am vierundzwanzigsten Dezember.", "ван ист вайнахтэн? ам фийрундцванцигстэн дэцэмбэр", "Зул сар хэзээ вэ? — 12-р сарын 24-нд."),
      ex("Am 3. Oktober ist der Tag der Deutschen Einheit.", "ам дриттэн октообэр ист дэр таак дэр дойчэн айнхайт", "10-р сарын 3-нд Германы нэгдлийн өдөр."),
      ex("An Silvester gibt es viel Feuerwerk.", "ан зильвэстэр гибт эс фийл фойэрвэрк", "Шинэ жилийн өмнөх орой олон салют буудна."),
      ex("Im Dezember gehen wir auf den Weihnachtsmarkt.", "им дэцэмбэр гээн вир ауф дэн вайнахтсмаркт", "12-р сард бид зул сарын зах руу явдаг."),
    ],
    quiz: quiz([
      q("q1", bi("“12-р сарын 24-нд”:", "“12-р сарын 24-нд”:"), [bi("Im 24. Dezember", "Im 24. Dezember"), bi("Am 24. Dezember", "Am 24. Dezember"), bi("In 24. Dezember", "In 24. Dezember")], 1),
      q("q2", bi("Swiss national day:", "Швейцарийн үндэсний баяр:"), [bi("26 October", "10-р сарын 26"), bi("3 October", "10-р сарын 3"), bi("1 August", "8-р сарын 1")], 2),
      q("q3", bi("Ordinal of 20:", "20-ийн дарааллын тоо:"), [bi("zwanzigte", "zwanzigte"), bi("zwanzigste", "zwanzigste"), bi("zwanzigeste", "zwanzigeste")], 1),
    ]),
  },
);

const birthdays = lesson(
  "geburtstag-und-glueckwuensche",
  bi("Birthdays and congratulations: dative with schenken, gratulieren", "Төрсөн өдөр, баяр хүргэх: schenken, gratulieren + өгөхийн"),
  bi("Wish someone well and give presents.", "Сайн сайхныг ерөөж, бэлэг өгөх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Wishes", "Ерөөл"),
        bi(
          "Alles Gute zum Geburtstag! / Herzlichen Glückwunsch zum Geburtstag! (Happy birthday!) zum = zu dem. Other wishes: Frohe Weihnachten! Frohe Ostern! Ein gutes neues Jahr! Guten Rutsch! (New Year) Viel Glück! Gute Besserung! Herzlichen Glückwunsch zur Hochzeit / zum bestandenen Examen / zum Baby. Thank: Danke, gleichfalls! (the same to you).\n\nSinging Happy Birthday (Zum Geburtstag viel Glück) and bringing a cake or a round of drinks to work is common.",
          "Alles Gute zum Geburtstag! / Herzlichen Glückwunsch zum Geburtstag! (Төрсөн өдрийн мэнд хүргэе!) zum = zu dem. Бусад ерөөл: Frohe Weihnachten! (Зул сарын мэнд!) Frohe Ostern! Ein gutes neues Jahr! Guten Rutsch! (Шинэ жилийн мэнд) Viel Glück! (Амжилт!) Gute Besserung! (Эдгэрээрэй!) Herzlichen Glückwunsch zur Hochzeit (хуримын) / zum bestandenen Examen (шалгалтад тэнцсэнд) / zum Baby (хүүхэд төрсөнд). Хариу: Danke, gleichfalls! (Баярлалаа, танд ч мөн адил).\n\nАжил дээр төрсөн өдрөө бялуу, ундаагаар тэмдэглэх нь түгээмэл.",
        ),
      ),
      text(
        bi("Dative: to whom?", "Өгөхийн тийн ялгал: хэнд?"),
        bi(
          "gratulieren (congratulate) takes the dative: Ich gratuliere dir zum Geburtstag. schenken / geben / schicken have two objects: person = dative, thing = accusative:\n\nIch schenke meiner Mutter Blumen. (die Mutter → meiner Mutter)\nEr schenkt seinem Bruder ein Buch. (der Bruder → seinem Bruder)\nWir schenken dem Kind ein Spielzeug. (das Kind → dem Kind)\nIch schenke dir eine Kette. (pronoun first!)\n\nDative of mein: meinem (m/n), meiner (f), meinen + -n (plural).",
          "gratulieren (баяр хүргэх) өгөхийн тийн ялгал авна: Ich gratuliere dir zum Geburtstag. schenken (бэлэглэх) / geben (өгөх) / schicken (явуулах) нь хоёр обьекттой: хүн = өгөхийн, зүйл = заахын тийн ялгал:\n\nIch schenke meiner Mutter Blumen (Би ээждээ цэцэг бэлэглэнэ). (die Mutter → meiner Mutter)\nEr schenkt seinem Bruder ein Buch (Тэр дүүдээ ном бэлэглэнэ). (der Bruder → seinem Bruder)\nWir schenken dem Kind ein Spielzeug (Бид хүүхдэд тоглоом бэлэглэнэ). (das Kind → dem Kind)\nIch schenke dir eine Kette (Би чамд зүүлт бэлэглэнэ). (төлөөний үг эхэнд!)\n\nmein-ий өгөхийн хэлбэр: meinem (эр/саармаг), meiner (эм), meinen + -n (олон тоо).",
        ),
      ),
    ],
    vocabulary: [
      w("der Geburtstag", "дэр гэбуртстаак", "birthday", "төрсөн өдөр"),
      w("Alles Gute!", "аллэс гутэ", "All the best!", "Бүгд сайхан байх болтугай!"),
      w("Herzlichen Glückwunsch!", "хэрцлихэн глюкванш", "Congratulations!", "Баяр хүргэе!"),
      w("schenken", "шэнкэн", "to give (a present)", "бэлэглэх"),
      w("gratulieren", "гратулийрэн", "to congratulate", "баяр хүргэх"),
      w("das Geschenk", "дас гэшэнк", "present", "бэлэг"),
      w("die Torte", "ди тортэ", "cake", "бялуу"),
      w("die Kerze", "ди кэрцэ", "candle", "лаа"),
      w("Gute Besserung!", "гутэ бэссэрун", "Get well soon!", "Эдгэрээрэй!"),
    ],
    examples: [
      ex("Alles Gute zum Geburtstag!", "аллэс гутэ цум гэбуртстаак", "Төрсөн өдрийн мэнд хүргэе!"),
      ex("Ich gratuliere dir zum Geburtstag.", "их гратулийрэ дир цум гэбуртстаак", "Би чамд төрсөн өдрийн мэнд хүргэе."),
      ex("Ich schenke meiner Mutter Blumen.", "их шэнкэ майнэр муттэр блуумэн", "Би ээждээ цэцэг бэлэглэнэ."),
      ex("Er schenkt seinem Bruder ein Buch.", "эр шэнкт зайнэм бруудэр айн бух", "Тэр дүүдээ ном бэлэглэнэ."),
      ex("Danke, gleichfalls!", "данкэ глайхфальс", "Баярлалаа, танд ч мөн адил!"),
    ],
    quiz: quiz([
      q("q1", bi("Ich schenke ___ Mutter ein Buch.", "Ich schenke ___ Mutter ein Buch."), [bi("meine", "meine"), bi("meinem", "meinem"), bi("meiner", "meiner")], 2),
      q("q2", bi("Ich gratuliere ___ zum Geburtstag. (du)", "Ich gratuliere ___ zum Geburtstag. (чи)"), [bi("dir", "dir"), bi("dich", "dich"), bi("du", "du")], 0),
      q("q3", bi("“Эдгэрээрэй!” is…", "“Эдгэрээрэй!” нь…"), [bi("Viel Glück!", "Viel Glück!"), bi("Gute Besserung!", "Gute Besserung!"), bi("Guten Appetit!", "Guten Appetit!")], 1),
      q("q4", bi("Er schenkt ___ Kind ein Spielzeug.", "Er schenkt ___ Kind ein Spielzeug."), [bi("dem", "dem"), bi("das", "das"), bi("der", "der")], 0),
    ]),
  },
);

const invitations = lesson(
  "einladungen",
  bi("Invitations: einladen, zusagen, absagen", "Урилга: einladen, zusagen, absagen"),
  bi("Invite, accept and decline politely.", "Эелдгээр урих, зөвшөөрөх, татгалзах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Inviting", "Урих"),
        bi(
          "Informal: Ich lade dich zu meiner Party ein. Hast du Lust zu kommen? Komm doch vorbei! Bring bitte einen Salat mit! The imperative and separable verbs together: einladen (lädt ein), vorbeikommen, mitbringen, zusagen (accept), absagen (decline).\n\nWritten invitations: Wir laden Sie herzlich zu unserer Hochzeit am 14. Juni ein. Um Antwort wird gebeten (RSVP).\n\nAccepting: Gern, ich komme sehr gern! Danke, ich freue mich! Declining politely: Leider kann ich nicht kommen, weil ich arbeiten muss. Schade, aber ich bin an dem Tag nicht in der Stadt.",
          "Албан бус: Ich lade dich zu meiner Party ein (Би чамайг үдэшлэгтээ урьж байна). Hast du Lust zu kommen? (Ирэх дуртай юу?) Komm doch vorbei! (Заавал ирээрэй!) Bring bitte einen Salat mit! Тушаах хэлбэр, салдаг үйл үг хамт: einladen (урих), vorbeikommen (заавал ирэх), mitbringen (авчрах), zusagen (зөвшөөрөх), absagen (татгалзах).\n\nБичгээр урилга: Wir laden Sie herzlich zu unserer Hochzeit am 14. Juni ein (Бид таныг 6-р сарын 14-ний хуримдаа урьж байна). Um Antwort wird gebeten (Хариу өгнө үү).\n\nЗөвшөөрөх: Gern, ich komme sehr gern! (Ирнэ ээ, маш дуртайяа!) Danke, ich freue mich! Эелдгээр татгалзах: Leider kann ich nicht kommen, weil ich arbeiten muss (Харамсалтай нь ажиллах ёстой учраас ирж чадахгүй). Schade, aber ich bin an dem Tag nicht in der Stadt.",
        ),
      ),
      text(
        bi("zu + dative; sich freuen auf / über", "zu + өгөхийн; sich freuen auf / über"),
        bi(
          "einladen zu + DATIVE: zu meiner Party, zu meinem Geburtstag, zum Essen (zu dem).\n\nsich freuen auf + ACCUSATIVE = to look forward to (future): Ich freue mich auf die Party. sich freuen über + ACCUSATIVE = to be pleased about (present/past): Ich freue mich über das Geschenk.\n\nWenn du Zeit hast, komm doch vorbei! If you have time, drop in!",
          "einladen zu + ӨГӨХИЙН: zu meiner Party, zu meinem Geburtstag, zum Essen (zu dem).\n\nsich freuen auf + ЗААХЫН = тэсэн ядан хүлээх (ирээдүй): Ich freue mich auf die Party (Үдэшлэгийг тэсэн ядан хүлээж байна). sich freuen über + ЗААХЫН = аль хэдийн болсон зүйлд баярлах: Ich freue mich über das Geschenk (Бэлэгт баяртай байна).\n\nWenn du Zeit hast, komm doch vorbei! (Цаг байвал заавал ирээрэй!)",
        ),
      ),
    ],
    vocabulary: [
      w("einladen", "айнлаадэн", "to invite", "урих"),
      w("die Einladung", "ди айнладун", "invitation", "урилга"),
      w("vorbeikommen", "форбайкоммэн", "to drop by", "хаяж ирэх"),
      w("zusagen", "цузаагэн", "to accept", "зөвшөөрөх"),
      w("absagen", "апзаагэн", "to cancel, to decline", "татгалзах"),
      w("Hast du Lust?", "хаст ду луст", "Do you feel like it?", "Дуртай юу?"),
      w("leider", "лайдэр", "unfortunately", "харамсалтай нь"),
      w("schade", "шаадэ", "what a pity", "харамсалтай"),
      w("sich freuen auf", "зих фройэн ауф", "to look forward to", "тэсэн ядан хүлээх"),
    ],
    examples: [
      ex("Ich lade dich zu meiner Party ein.", "их лаадэ дих цу майнэр парти айн", "Би чамайг үдэшлэгтээ урьж байна."),
      ex("Hast du Lust, am Samstag vorbeizukommen?", "хаст ду луст ам замстаг форбайцукоммэн?", "Бямба гаригт хаяж ирэх дуртай юу?"),
      ex("Leider kann ich nicht kommen, weil ich arbeiten muss.", "лайдэр кан их нихт коммэн вайл их арбайтэн мус", "Харамсалтай нь ажиллах ёстой учраас ирж чадахгүй."),
      ex("Ich freue mich auf die Party!", "их фройэ мих ауф ди парти", "Үдэшлэгийг тэсэн ядан хүлээж байна!"),
    ],
    quiz: quiz([
      q("q1", bi("Ich lade dich ___ meinem Geburtstag ein.", "Ich lade dich ___ meinem Geburtstag ein."), [bi("an", "an"), bi("zu", "zu"), bi("für", "für")], 1),
      q("q2", bi("Ich freue mich ___ die Ferien. (looking forward)", "Ich freue mich ___ die Ferien. (хүлээж байна)"), [bi("auf", "auf"), bi("über", "über"), bi("zu", "zu")], 0),
      q("q3", bi("Polite refusal:", "Эелдэг татгалзал:"), [bi("Nein, ich komme nicht.", "Nein, ich komme nicht."), bi("Leider kann ich nicht kommen, weil ich arbeiten muss.", "Leider kann ich nicht kommen, weil ich arbeiten muss."), bi("Das ist mir egal.", "Das ist mir egal.")], 1),
    ]),
  },
);

const festiveFood = lesson(
  "essen-zum-feiern",
  bi("Food for celebrations: zum + dative", "Баярын хоол: zum + өгөхийн"),
  bi("Traditional dishes and what is eaten when.", "Уламжлалт хоол, хэзээ юу иддэг."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("What do you eat on holidays?", "Баяраар юу иддэг вэ?"),
        bi(
          "Zum Frühstück, zum Mittagessen, zum Abendessen, zum Nachtisch, zu Weihnachten, zu Ostern: zum = zu dem (dative). Ask: Was gibt es zum Essen?\n\nTypical dishes: an Weihnachten Gans mit Rotkohl und Klößen, Lebkuchen, Stollen; Heiligabend in many families Kartoffelsalat mit Würstchen; Ostern Eier und Lamm; Silvester Raclette, Fondue and Berliner (Krapfen); Switzerland: Fondue, Raclette, Rösti; Austria: Wiener Schnitzel, Sachertorte, Apfelstrudel; Germany: Bratwurst, Sauerkraut, Brezel.\n\nCompare with Mongolia: buuz at Tsagaan Sar, here the goose is the king of Christmas.",
          "Zum Frühstück (өглөөний цайнд), zum Mittagessen (өдрийн хоолонд), zum Abendessen (оройн хоолонд), zum Nachtisch (амттанд), zu Weihnachten (Зул сараар), zu Ostern: zum = zu dem (өгөхийн). Асуух: Was gibt es zum Essen? (Хоолонд юу байна?)\n\nЕрдийн хоол: Зул сараар Gans mit Rotkohl und Klößen (галуу, улаан байцаа, төмсний бялуу), Lebkuchen (зөгийн бал, амтлагчтай боов), Stollen (жимстэй боов); Heiligabend-д олон айл Kartoffelsalat mit Würstchen (төмсний салат, сосиск); Ostern-д өндөг, Lamm (хураа мах); Silvester-т Raclette, Fondue, Berliner (Krapfen); Швейцарь: Fondue, Raclette, Rösti; Австри: Wiener Schnitzel, Sachertorte (шоколадтай бялуу), Apfelstrudel (алимтай боов); Герман: Bratwurst, Sauerkraut (хүчиллэг байцаа), Brezel.\n\nМонголтой харьцуул: Цагаан сараар бууз, харин энд Зул сарын хоолны хаан нь галуу.",
        ),
      ),
      text(
        bi("Likes and comparisons", "Дуртай зүйл, харьцуулалт"),
        bi(
          "Use what you know: Ich esse gern Torte, aber ich esse lieber Schokolade. Am liebsten esse ich Schnitzel. Das Fondue schmeckt besser als die Suppe. Der Kuchen ist der leckerste. Ordering and offering: Möchten Sie noch etwas? Nehmen Sie bitte noch ein Stück! Guten Appetit! Prost! Zum Wohl!",
          "Мэддэг зүйлээ ашигла: Ich esse gern Torte, aber ich esse lieber Schokolade (Би бялуу дуртай, гэхдээ шоколадыг илүүд үздэг). Am liebsten esse ich Schnitzel (Хамгийн их шницель идэх дуртай). Das Fondue schmeckt besser als die Suppe (Фондю шөлнөөс амттай). Der Kuchen ist der leckerste (Бялуу хамгийн амттай нь). Санал болгох: Möchten Sie noch etwas? (Дахиад авах уу?) Nehmen Sie bitte noch ein Stück! (Дахиад нэг хэсэг аваарай!) Guten Appetit! (Сайхан хооллоорой!) Prost! Zum Wohl! (Эрүүл мэндэд!)",
        ),
      ),
    ],
    vocabulary: [
      w("die Gans", "ди ганс", "goose", "галуу"),
      w("der Lebkuchen", "дэр лээпкухэн", "gingerbread", "амтлагчтай зөгийн бал боов"),
      w("der Kartoffelsalat", "дэр картоффэльзалаат", "potato salad", "төмсний салат"),
      w("das Würstchen", "дас вюрстхэн", "sausage", "сосиск"),
      w("das Schnitzel", "дас шницэль", "schnitzel", "шницель"),
      w("der Nachtisch", "дэр нахтиш", "dessert", "амттан"),
      w("lecker", "лэккэр", "tasty", "амттай"),
      w("Guten Appetit!", "гутэн аппэтийт", "Enjoy your meal!", "Сайхан хооллоорой!"),
      w("Prost!", "прост", "Cheers!", "Эрүүл мэндэд!"),
    ],
    examples: [
      ex("Was gibt es zum Mittagessen?", "вас гибт эс цум миттаагсэссэн?", "Өдрийн хоолонд юу байна?"),
      ex("An Weihnachten essen wir Gans mit Rotkohl.", "ан вайнахтэн эссэн вир ганс мит роткоол", "Зул сараар бид галуу, улаан байцаа иддэг."),
      ex("Ich esse lieber Schokolade als Kuchen.", "их эссэ лийбэр шокоолаадэ альс кухэн", "Би бялуунаас шоколадыг илүүд үздэг."),
      ex("Nehmen Sie bitte noch ein Stück!", "нээмэн зи биттэ нох айн штюк", "Дахиад нэг хэсэг аваарай!"),
    ],
    quiz: quiz([
      q("q1", bi("Was gibt es ___ Nachtisch?", "Was gibt es ___ Nachtisch?"), [bi("zu", "zu"), bi("zum", "zum"), bi("zur", "zur")], 1),
      q("q2", bi("Which dish is typically Swiss?", "Аль хоол Швейцарьт түгээмэл вэ?"), [bi("Fondue", "Fondue"), bi("Sachertorte", "Sachertorte"), bi("Bratwurst", "Bratwurst")], 0),
      q("q3", bi("Before eating you say…", "Хооллохын өмнө…"), [bi("Prost!", "Prost!"), bi("Guten Appetit!", "Guten Appetit!"), bi("Gute Reise!", "Gute Reise!")], 1),
    ]),
  },
);

const party = lesson(
  "gespraech-auf-der-party",
  bi("Conversation: at a party", "Яриа: үдэшлэгт"),
  bi("Small talk and thanks.", "Энгийн яриа, талархал."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lena: Hallo Oyuna! Alles Gute zum Geburtstag!\nOyuna: Danke, Lena! Schön, dass du gekommen bist. Hier, ich habe dir etwas mitgebracht: ein kleines Geschenk für dich.\nLena: Wie lieb! Ich freue mich sehr darüber. Oh, ein Buch über die Mongolei! Das gefällt mir.\nOyuna: Wenn du es gelesen hast, erzähl mir, wie du es findest. Möchtest du etwas essen? Es gibt Kartoffelsalat, Würstchen und Torte.\nLena: Gern. Wer hat die Torte gebacken?\nOyuna: Ich habe sie selbst gebacken. Sie ist mit Äpfeln und Zimt.\nLena: Sie schmeckt lecker, am liebsten würde ich noch ein Stück nehmen. Wer ist der Mann dort am Fenster?\nOyuna: Das ist mein Kollege Tom. Komm, ich stelle dich vor.\nLena: Gern. Danke für die Einladung. Es ist eine tolle Party!",
          "Lena: Hallo Oyuna! Alles Gute zum Geburtstag! (Сайн уу Оюуна! Төрсөн өдрийн мэнд хүргэе!)\nOyuna: Danke, Lena! Schön, dass du gekommen bist. Hier, ich habe dir etwas mitgebracht: ein kleines Geschenk für dich. (Баярлалаа, Лена! Ирсэн чинь сайхан байна. Энэ, чамд жижиг бэлэг авчирлаа.)\nLena: Wie lieb! Ich freue mich sehr darüber. Oh, ein Buch über die Mongolei! Das gefällt mir. (Ямар эелдэг вэ! Маш их баярлалаа. Өө, Монголын тухай ном! Таалагдаж байна.)\nOyuna: Wenn du es gelesen hast, erzähl mir, wie du es findest. Möchtest du etwas essen? Es gibt Kartoffelsalat, Würstchen und Torte. (Уншсаныхаа дараа надад санаагаа хэлээрэй. Юм идэх үү? Төмсний салат, сосиск, бялуу байна.)\nLena: Gern. Wer hat die Torte gebacken? (Тэгье. Бялууг хэн жигнэсэн бэ?)\nOyuna: Ich habe sie selbst gebacken. Sie ist mit Äpfeln und Zimt. (Би өөрөө жигнэсэн. Алим, шанагатай.)\nLena: Sie schmeckt lecker, am liebsten würde ich noch ein Stück nehmen. Wer ist der Mann dort am Fenster? (Амттай юм, хамгийн хүсч байгаа нь дахиад нэг хэсэг авах. Цонхны дэргэд байгаа тэр эр хэн бэ?)\nOyuna: Das ist mein Kollege Tom. Komm, ich stelle dich vor. (Миний хамт олон Том. Ир, танилцуулъя.)\nLena: Gern. Danke für die Einladung. Es ist eine tolle Party! (За. Урьсанд баярлалаа. Гайхалтай үдэшлэг байна!)",
        ),
      ),
      note(bi("Small talk topics in German-speaking countries: the weather, food, travel, hobbies. Avoid asking about salary or politics.", "Герман хэлтэй орнуудад энгийн яриа: цаг агаар, хоол, аялал, хобби. Цалин, улс төрийн талаар асуух хэрэггүй.")),
    ],
    vocabulary: [
      w("mitbringen", "митбрингэн", "to bring along", "авчрах"),
      w("Wie lieb!", "ви лийп", "How kind!", "Ямар эелдэг вэ!"),
      w("backen", "бакэн", "to bake", "жигнэх"),
      w("die Torte", "ди тортэ", "cake", "бялуу"),
      w("der Apfel", "дэр апфэль", "apple", "алим"),
      w("der Zimt", "дэр цимт", "cinnamon", "шанага"),
      w("jemanden vorstellen", "йээмандэн форштэллэн", "to introduce someone", "танилцуулах"),
      w("selbst", "зэльпст", "myself, by oneself", "өөрөө"),
    ],
    examples: [
      ex("Schön, dass du gekommen bist!", "шөөн дас ду гэкоммэн бист", "Ирсэн чинь сайхан байна!"),
      ex("Ich freue mich sehr darüber.", "их фройэ мих зээр дарюүбэр", "Үүнд маш их баярлаж байна."),
      ex("Wer hat die Torte gebacken?", "вээр хат ди тортэ гэбакэн?", "Бялууг хэн жигнэсэн бэ?"),
      ex("Komm, ich stelle dich vor.", "ком их штэллэ дих фор", "Ир, чамайг танилцуулъя."),
    ],
    quiz: quiz([
      q("q1", bi("What is the present?", "Бэлэг нь юу вэ?"), [bi("A book about Mongolia", "Монголын тухай ном"), bi("Flowers", "Цэцэг"), bi("A cake", "Бялуу")], 0),
      q("q2", bi("Whose birthday is it?", "Хэний төрсөн өдөр вэ?"), [bi("Lena's", "Леныг"), bi("Oyuna's", "Оюунагийн"), bi("Tom's", "Томын")], 1),
      q("q3", bi("Who baked the cake?", "Бялууг хэн жигнэсэн бэ?"), [bi("Tom", "Том"), bi("Lena", "Лена"), bi("Oyuna", "Оюуна")], 2),
    ]),
  },
);

/* ───────────── Module 10: Review and A2 assessment ───────────── */

const reviewGrammar = lesson(
  "wiederholung-grammatik",
  bi("Review: grammar", "Давтлага: дүрэм"),
  bi("All the grammar of A2 on one page.", "A2-ын бүх дүрэм нэг дор."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Tenses and verbs", "Цаг ба үйл үг"),
        bi(
          "Past: Perfekt = haben/sein + participle at the end: Ich habe gearbeitet. Wir sind nach Wien gefahren. war / hatte for sein / haben: Gestern war ich müde.\nFuture: present + time word or werden + infinitive: Morgen fahre ich. Es wird regnen.\nModals: möchte, wollen, können, dürfen, müssen, sollen: second place + infinitive at the end.\nSeparable verbs: Ich stehe um sechs auf. Perfekt: aufgestanden. With a modal: Ich muss früh aufstehen.\nReflexive: Ich freue mich. Wir treffen uns. Ich wasche mir die Hände.\nImperative: Komm! Kommt! Kommen Sie! Hilf mir! Sei ruhig!",
          "Өнгөрсөн цаг: Perfekt = haben/sein + төгсгөлд нь гишүүн: Ich habe gearbeitet. Wir sind nach Wien gefahren. sein / haben-ийн хувьд war / hatte: Gestern war ich müde.\nИрээдүй: одоо цаг + цагийн үг эсвэл werden + үндсэн хэлбэр: Morgen fahre ich. Es wird regnen.\nМодаль үйл үг: möchte, wollen, können, dürfen, müssen, sollen: хоёрдугаар байранд, нөгөө үйл үг төгсгөлд.\nСалдаг үйл үг: Ich stehe um sechs auf. Perfekt: aufgestanden. Модальтай: Ich muss früh aufstehen.\nӨөрийг заасан: Ich freue mich. Wir treffen uns. Ich wasche mir die Hände.\nТушаах хэлбэр: Komm! Kommt! Kommen Sie! Hilf mir! Sei ruhig!",
        ),
      ),
      text(
        bi("Cases and clauses", "Тийн ялгал ба залгаа өгүүлбэр"),
        bi(
          "Dative: dem / dem / der / den(+n); mir, dir, ihm, ihr, uns, euch, ihnen. After aus, bei, mit, nach, seit, von, zu: mit dem Bus, bei der Bank, zum Arzt. Verbs: helfen, gefallen, gehören, schenken (person).\nAccusative: den / das / die / die; mich, dich…: Ich sehe den Film.\nWechselpräpositionen: wo? dative (Das Buch liegt auf dem Tisch), wohin? accusative (Ich lege das Buch auf den Tisch).\nComparison: schön – schöner – am schönsten; gut – besser – am besten; gern – lieber – am liebsten.\nClauses with the verb at the end: weil (reason), dass (that), wenn (if/when): Ich bleibe zu Hause, weil ich krank bin. Wenn es regnet, bleibe ich zu Hause.",
          "Өгөхийн: dem / dem / der / den(+n); mir, dir, ihm, ihr, uns, euch, ihnen. aus, bei, mit, nach, seit, von, zu-ийн дараа: mit dem Bus, bei der Bank, zum Arzt. Үйл үг: helfen, gefallen, gehören, schenken (хүн).\nЗаахын: den / das / die / die; mich, dich…: Ich sehe den Film.\nWechselpräpositionen: wo? өгөхийн (Das Buch liegt auf dem Tisch), wohin? заахын (Ich lege das Buch auf den Tisch).\nХарьцуулах: schön – schöner – am schönsten; gut – besser – am besten; gern – lieber – am liebsten.\nҮйл үг төгсгөлд орох өгүүлбэр: weil (шалтгаан), dass (гэж), wenn (хэрэв/…-х үед): Ich bleibe zu Hause, weil ich krank bin. Wenn es regnet, bleibe ich zu Hause.",
        ),
      ),
    ],
    vocabulary: [
      w("das Verb", "дас вэрп", "verb", "үйл үг"),
      w("der Fall (Dativ, Akkusativ)", "дэр фаль", "case", "тийн ялгал"),
      w("der Nebensatz", "дэр нээбэнзац", "subordinate clause", "залгаа өгүүлбэр"),
      w("der Hauptsatz", "дэр хауптзац", "main clause", "үндсэн өгүүлбэр"),
      w("das Partizip", "дас партицийп", "participle", "үйлт нэр"),
      w("trennbar", "трэннбаар", "separable", "салдаг"),
      w("reflexiv", "рэфлэксийф", "reflexive", "өөрийг заасан"),
      w("der Komparativ", "дэр компаративийф", "comparative", "харьцуулах зэрэг"),
    ],
    examples: [
      ex("Ich bin gestern mit dem Zug nach Salzburg gefahren.", "их бин гэстэрн мит дэм цуук нах зальцбург гэфаарэн", "Би өчигдөр галт тэргээр Зальцбург руу явсан."),
      ex("Wenn ich Zeit habe, rufe ich dich an.", "вэнн их цайт хаабэ руфэ их дих ан", "Цаг байвал чамд утасдана."),
      ex("Ich lege das Buch auf den Tisch.", "их лээгэ дас бух ауф дэн тиш", "Би номыг ширээн дээр тавина."),
      ex("Er schenkt seiner Schwester ein Buch.", "эр шэнкт зайнэр швэстэр айн бух", "Тэр эгчдээ ном бэлэглэнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Ich ___ gestern Fußball gespielt.", "Ich ___ gestern Fußball gespielt."), [bi("bin", "bin"), bi("habe", "habe"), bi("werde", "werde")], 1),
      q("q2", bi("Wir wohnen in ___ Stadt. (die Stadt)", "Wir wohnen in ___ Stadt. (die Stadt)"), [bi("die", "die"), bi("der", "der"), bi("dem", "dem")], 1),
      q("q3", bi("Ich bleibe zu Hause, weil ich müde ___.", "Ich bleibe zu Hause, weil ich müde ___."), [bi("bin", "bin"), bi("ich bin", "ich bin"), bi("sein", "sein")], 0),
      q("q4", bi("Superlative of gern:", "gern-ий давуулах зэрэг:"), [bi("am gernsten", "am gernsten"), bi("am liebsten", "am liebsten"), bi("am besten", "am besten")], 1),
    ]),
  },
);

const reviewVocab = lesson(
  "wiederholung-wortschatz",
  bi("Review: vocabulary", "Давтлага: үгсийн сан"),
  bi("The key words and phrases of A2.", "A2-ын гол үг, хэллэг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Word groups to revise", "Давтах үгсийн бүлгүүд"),
        bi(
          "Group the words you know by topic and say them aloud:\n\nTime and plans: morgen, nächste Woche, später, bald, der Urlaub.\nShopping: die Größe, zu teuer, billiger, bezahlen, die Quittung.\nHealth: der Kopf, der Bauch, Schmerzen haben, die Apotheke, der Arzt.\nTravel: der Zug, die Fahrkarte, das Gleis, links, rechts, geradeaus, das Hotel.\nHome: die Küche, aufräumen, die Miete, die Wohnung.\nWork and study: der Beruf, die Prüfung, das Büro, seit, der Chef.\nFree time and celebrations: das Hobby, gern, der Geburtstag, einladen, Alles Gute!\n\nTip: write each word with its article (der, die, das) and plural, and one example sentence.",
          "Мэддэг үгээ сэдвээр нь бүлэглэж, чангаар хэл:\n\nЦаг ба төлөвлөгөө: morgen, nächste Woche, später, bald, der Urlaub.\nДэлгүүр: die Größe (хэмжээ), zu teuer (хэт үнэтэй), billiger (илүү хямд), bezahlen, die Quittung (баримт).\nЭрүүл мэнд: der Kopf, der Bauch, Schmerzen haben, die Apotheke, der Arzt.\nАялал: der Zug, die Fahrkarte, das Gleis (зам, тавцан), links, rechts, geradeaus, das Hotel.\nГэр: die Küche, aufräumen, die Miete, die Wohnung.\nАжил, сургууль: der Beruf, die Prüfung, das Büro, seit, der Chef.\nЧөлөөт цаг, баяр: das Hobby, gern, der Geburtstag, einladen, Alles Gute!\n\nЗөвлөгөө: үг бүрийг гишүүн (der, die, das), олон тоо, нэг жишээ өгүүлбэртэй нь хамт бич.",
        ),
      ),
      note(bi("Nouns in German always start with a capital letter, and the article is part of the word.", "Герман хэлэнд нэр үг үргэлж том үсгээр эхэлдэг, гишүүн нь үгийн нэг хэсэг.")),
    ],
    vocabulary: [
      w("die Fahrkarte", "ди фааркартэ", "ticket", "тасалбар"),
      w("die Größe", "ди грөөсэ", "size", "хэмжээ"),
      w("Schmerzen haben", "шмэрцэн хаабэн", "to be in pain", "өвдөх"),
      w("die Miete", "ди миитэ", "rent", "түрээс"),
      w("die Prüfung", "ди прүүфун", "exam", "шалгалт"),
      w("einladen", "айнлаадэн", "to invite", "урих"),
      w("das Gleis", "дас глайс", "platform, track", "тавцан"),
      w("billiger", "биллигэр", "cheaper", "илүү хямд"),
      w("seit", "зайт", "since, for", "…-аас хойш"),
    ],
    examples: [
      ex("Wo ist das Gleis fünf?", "во ист дас глайс фюнф?", "Тавдугаар тавцан хаана байна вэ?"),
      ex("Ich habe starke Kopfschmerzen.", "их хаабэ штаркэ копфшмэрцэн", "Миний толгой маш их өвдөж байна."),
      ex("Die Miete ist zu hoch.", "ди миитэ ист цу хоох", "Түрээс хэт өндөр байна."),
      ex("Alles Gute zum Geburtstag!", "аллэс гутэ цум гэбуртстаак", "Төрсөн өдрийн мэнд хүргэе!"),
    ],
    quiz: quiz([
      q("q1", bi("“Тавцан” is…", "“Тавцан” нь…"), [bi("das Gleis", "das Gleis"), bi("die Haltestelle", "die Haltestelle"), bi("die Fahrkarte", "die Fahrkarte")], 0),
      q("q2", bi("Which word is a shopping word?", "Аль нь дэлгүүрийн үг вэ?"), [bi("die Quittung", "die Quittung"), bi("die Apotheke", "die Apotheke"), bi("das Gleis", "das Gleis")], 0),
      q("q3", bi("“Харамсалтай нь”:", "“Харамсалтай нь”:"), [bi("bald", "bald"), bi("leider", "leider"), bi("gern", "gern")], 1),
    ]),
  },
);

const listening = lesson(
  "hoeren-uebung",
  bi("Listening practice", "Сонсгол"),
  bi("Short dialogues with questions: read them aloud as if you were listening.", "Асуулттай богино яриа: сонсож байгаа мэт чангаар унш."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue 1: at the station", "Яриа 1: вокзал дээр"),
        bi(
          "A: Entschuldigung, wann fährt der Zug nach München?\nB: Um 14.35 Uhr von Gleis 7.\nA: Muss ich umsteigen?\nB: Nein, der Zug fährt direkt. Er kommt um 17.10 Uhr an.\nA: Danke! Und was kostet die Fahrkarte?\nB: 45 Euro, aber mit der BahnCard nur die Hälfte.",
          "A: Entschuldigung, wann fährt der Zug nach München? (Уучлаарай, Мюнхен рүү галт тэрэг хэдэн цагт явах вэ?)\nB: Um 14.35 Uhr von Gleis 7. (14:35-д 7-р замаас.)\nA: Muss ich umsteigen? (Би солих ёстой юу?)\nB: Nein, der Zug fährt direkt. Er kommt um 17.10 Uhr an. (Үгүй, шууд явна. 17:10-д очно.)\nA: Danke! Und was kostet die Fahrkarte? (Баярлалаа! Тасалбар хэд вэ?)\nB: 45 Euro, aber mit der BahnCard nur die Hälfte. (45 евро, гэхдээ BahnCard-тай бол тал хувь.)",
        ),
      ),
      text(
        bi("Dialogue 2: a phone call", "Яриа 2: утсаар"),
        bi(
          "A: Hallo Marta, hier ist Jan. Hast du heute Abend Zeit?\nB: Leider nicht, ich muss lernen, weil ich morgen eine Prüfung habe.\nA: Schade! Und am Samstag?\nB: Am Samstag gern. Wir könnten wandern gehen, wenn das Wetter schön ist.\nA: Super! Ich bringe belegte Brötchen mit. Wir treffen uns um neun Uhr am Bahnhof.\nB: Okay, bis Samstag!",
          "A: Hallo Marta, hier ist Jan. Hast du heute Abend Zeit? (Сайн уу Марта, Ян байна. Өнөө орой цаг байна уу?)\nB: Leider nicht, ich muss lernen, weil ich morgen eine Prüfung habe. (Үгүй ээ, маргааш шалгалттай учраас хичээллэх ёстой.)\nA: Schade! Und am Samstag? (Харамсалтай! Бямба гаригт?)\nB: Am Samstag gern. Wir könnten wandern gehen, wenn das Wetter schön ist. (Бямбад сайн байна. Цаг агаар сайхан бол явган аялж болно.)\nA: Super! Ich bringe belegte Brötchen mit. Wir treffen uns um neun Uhr am Bahnhof. (Гайхалтай! Сэндвич авчирна. Есөн цагт вокзал дээр уулзъя.)\nB: Okay, bis Samstag! (За, бямбад уулзъя!)",
        ),
      ),
    ],
    vocabulary: [
      w("direkt", "дирэкт", "direct", "шууд"),
      w("ankommen", "анкоммэн", "to arrive", "ирэх"),
      w("die Hälfte", "ди хэлфтэ", "half", "тал хувь"),
      w("die BahnCard", "ди баанкаарт", "rail discount card", "галт тэрэгний хөнгөлөлтийн карт"),
      w("belegtes Brötchen", "бэлээгтэс брөөтхэн", "filled bread roll", "сэндвич"),
      w("Hast du Zeit?", "хаст ду цайт", "Do you have time?", "Цаг байна уу?"),
      w("bis Samstag", "бис замстаг", "see you on Saturday", "бямбад уулзъя"),
      w("Entschuldigung", "энтшульдигун", "excuse me", "уучлаарай"),
    ],
    examples: [
      ex("Der Zug fährt direkt nach München.", "дэр цуук фэрт дирэкт нах мюнхэн", "Галт тэрэг шууд Мюнхен рүү явна."),
      ex("Er kommt um 17.10 Uhr an.", "эр комт ум зибцээн уур цээн ан", "Тэр 17:10-д очно."),
      ex("Leider habe ich heute Abend keine Zeit.", "лайдэр хаабэ их хойтэ аабэнт кайнэ цайт", "Харамсалтай нь өнөө орой цаг алга."),
    ],
    quiz: quiz([
      q("q1", bi("Dialogue 1: Does she have to change trains?", "Яриа 1: Тэр галт тэрэг солих уу?"), [bi("Yes, in Frankfurt", "Тийм, Франкфуртад"), bi("No, it is direct", "Үгүй, шууд"), bi("Yes, in Berlin", "Тийм, Берлинд")], 1),
      q("q2", bi("Dialogue 1: How much with a BahnCard?", "Яриа 1: BahnCard-тай бол хэд вэ?"), [bi("Half the price", "Тал хувь"), bi("45 euros", "45 евро"), bi("Free", "Үнэгүй")], 0),
      q("q3", bi("Dialogue 2: Why can't Marta come tonight?", "Яриа 2: Марта яагаад өнөө орой ирж чадахгүй вэ?"), [bi("She is working", "Ажилтай"), bi("She has an exam tomorrow", "Маргааш шалгалттай"), bi("She is ill", "Өвчтэй")], 1),
      q("q4", bi("Dialogue 2: Where do they meet?", "Яриа 2: Тэд хаана уулзах вэ?"), [bi("At the station at nine", "Есөн цагт вокзал дээр"), bi("At Marta's flat", "Мартагийн байранд"), bi("In the café", "Кафед")], 0),
    ]),
  },
);

const reading = lesson(
  "lesen-uebung",
  bi("Reading practice", "Уншлага"),
  bi("Short texts with questions.", "Асуулттай богино бичвэр."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Text 1: an email", "Бичвэр 1: имэйл"),
        bi(
          "Liebe Anna,\nvielen Dank für deine Einladung zum Geburtstag am 12. Mai! Leider kann ich nicht kommen, weil ich an dem Wochenende bei meinen Eltern in Zürich bin. Ich habe aber ein Geschenk für dich gekauft und schicke es dir mit der Post. Ich hoffe, es gefällt dir. Nächste Woche rufe ich dich an, dann erzähle ich dir mehr. Viele Grüße,\nOyuna",
          "Liebe Anna,\nvielen Dank für deine Einladung zum Geburtstag am 12. Mai! Leider kann ich nicht kommen, weil ich an dem Wochenende bei meinen Eltern in Zürich bin. Ich habe aber ein Geschenk für dich gekauft und schicke es dir mit der Post. Ich hoffe, es gefällt dir. Nächste Woche rufe ich dich an, dann erzähle ich dir mehr. Viele Grüße,\nOyuna\n\n(Эрхэм Анна, 5-р сарын 12-ны төрсөн өдөрт урьсанд баярлалаа! Харамсалтай нь тэр амралтын өдөр Цюрихт эцэг эхийндээ байх учраас ирж чадахгүй. Гэхдээ чамд бэлэг худалдаж аваад шуудангаар явуулна. Таалагдана гэж найдаж байна. Ирэх долоо хоногт утасдаж, илүү ярина. Мэндчилгээ дэвшүүлье, Оюуна.)",
        ),
      ),
      text(
        bi("Text 2: a flat ad", "Бичвэр 2: байрны зар"),
        bi(
          "Schöne 2-Zimmer-Wohnung in Graz, 50 m², 2. Stock, mit Balkon. Kaltmiete 540 Euro, Nebenkosten 110 Euro. Keine Haustiere. Ab 1. Juli frei. Küche ist vorhanden. Besichtigung am Samstag um 11 Uhr.",
          "Schöne 2-Zimmer-Wohnung in Graz, 50 m², 2. Stock, mit Balkon. Kaltmiete 540 Euro, Nebenkosten 110 Euro. Keine Haustiere. Ab 1. Juli frei. Küche ist vorhanden. Besichtigung am Samstag um 11 Uhr.\n\n(Грацад гоё 2 өрөө байр, 50 м², 2-р давхар, тагттай. Нэмэлтгүй түрээс 540 евро, нэмэлт төлбөр 110 евро. Гэрийн тэжээвэр амьтан хориотой. 7-р сарын 1-ээс чөлөөтэй. Гал тогоо байгаа. Бямба гарагт 11 цагт үзэх боломжтой.)",
        ),
      ),
      note(bi("Read each text twice: first for the main idea, then for the details (numbers, times, reasons).", "Бичвэр бүрийг хоёр удаа унш: эхлээд гол санааг, дараа нь нарийн зүйлийг (тоо, цаг, шалтгаан).")),
    ],
    vocabulary: [
      w("hoffen", "хоффэн", "to hope", "найдах"),
      w("die Post", "ди пост", "post, mail", "шуудан"),
      w("die Eltern", "ди эльтэрн", "parents", "эцэг эх"),
      w("der Stock", "дэр шток", "floor", "давхар"),
      w("das Haustier", "дас хаустийр", "pet", "гэрийн тэжээвэр амьтан"),
      w("vorhanden", "форханден", "available, existing", "байгаа"),
      w("die Besichtigung", "ди бэзихтигун", "viewing", "үзэх"),
      w("ab 1. Juli", "ап эрстэн йули", "from 1 July", "7-р сарын 1-ээс"),
    ],
    examples: [
      ex("Ich schicke es dir mit der Post.", "их шикэ эс дир мит дэр пост", "Би үүнийг чамд шуудангаар явуулна."),
      ex("Die Wohnung ist ab dem ersten Juli frei.", "ди воонун ист ап дэм эрстэн йули фрай", "Байр 7-р сарын нэгнээс чөлөөтэй."),
      ex("Keine Haustiere erlaubt.", "кайнэ хаустийрэ эрлаупт", "Тэжээвэр амьтан хориотой."),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Oyuna come to the birthday?", "Оюуна яагаад төрсөн өдөрт ирж чадахгүй вэ?"), [bi("She is ill", "Өвчтэй"), bi("She is with her parents in Zürich", "Цюрихт эцэг эхтэйгээ"), bi("She works", "Ажилтай")], 1),
      q("q2", bi("How will Anna get the present?", "Анна бэлгийг яаж авах вэ?"), [bi("By post", "Шуудангаар"), bi("Oyuna brings it", "Оюуна авчирна"), bi("A friend brings it", "Найз авчирна")], 0),
      q("q3", bi("Warmmiete of the flat in Graz:", "Грацын байрны Warmmiete:"), [bi("540 euros", "540 евро"), bi("650 euros", "650 евро"), bi("110 euros", "110 евро")], 1),
      q("q4", bi("Which is NOT in the ad?", "Зарт аль нь БАЙХГҮЙ вэ?"), [bi("Balcony", "Тагт"), bi("Pets allowed", "Тэжээвэр амьтан зөвшөөрнө"), bi("Kitchen", "Гал тогоо")], 1),
    ]),
  },
);

const assessment = lesson(
  "a2-assessment",
  bi("A2 assessment", "A2 шалгалт"),
  bi("The final test of the level: 10 questions.", "Түвшний төгсгөлийн шалгалт: 10 асуулт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Final test", "Төгсгөлийн шалгалт"),
        bi(
          "This test covers the whole of A2: the Perfekt, the future, modal verbs, comparatives, the dative, prepositions with wo? / wohin?, weil / dass / wenn, reflexive and separable verbs and the imperative. Take your time and use what you have learned. You pass with 70% or more.",
          "Энэ шалгалт A2-ын бүх агуулгыг хамарна: Perfekt, ирээдүй цаг, модаль үйл үг, харьцуулах зэрэг, өгөхийн тийн ялгал, wo? / wohin?-тэй угтвар, weil / dass / wenn, өөрийг заасан ба салдаг үйл үг, тушаах хэлбэр. Тайван бод, сурсан зүйлээ хэрэглэ. 70% ба түүнээс дээш авбал тэнцнэ.",
        ),
      ),
    ],
    vocabulary: [],
    examples: [],
    quiz: quiz(
      [
        q("q1", bi("Gestern ___ ich nach Berlin gefahren.", "Gestern ___ ich nach Berlin gefahren."), [bi("habe", "habe"), bi("bin", "bin"), bi("war", "war")], 1, bi("fahren is a movement verb: sein + gefahren.", "fahren нь хөдөлгөөний үйл үг: sein + gefahren.")),
        q("q2", bi("Nächstes Jahr ___ ich in Wien studieren.", "Nächstes Jahr ___ ich in Wien studieren."), [bi("werde", "werde"), bi("wird", "wird"), bi("werden", "werden")], 0),
        q("q3", bi("Ich möchte ein Auto ___.", "Ich möchte ein Auto ___."), [bi("kaufe", "kaufe"), bi("kaufen", "kaufen"), bi("gekauft", "gekauft")], 1),
        q("q4", bi("Diese Jacke ist ___ als die andere. (cheap)", "Diese Jacke ist ___ als die andere. (хямд)"), [bi("billig", "billig"), bi("billiger", "billiger"), bi("am billigsten", "am billigsten")], 1),
        q("q5", bi("Ich fahre mit ___ Zug.", "Ich fahre mit ___ Zug."), [bi("den", "den"), bi("der", "der"), bi("dem", "dem")], 2),
        q("q6", bi("Ich lege das Buch auf ___ Tisch. (der Tisch)", "Ich lege das Buch auf ___ Tisch. (der Tisch)"), [bi("den", "den"), bi("dem", "dem"), bi("der", "der")], 0),
        q("q7", bi("Ich bleibe zu Hause, weil ich krank ___.", "Ich bleibe zu Hause, weil ich krank ___."), [bi("ich bin", "ich bin"), bi("sein", "sein"), bi("bin", "bin")], 2),
        q("q8", bi("Wir treffen ___ um acht Uhr.", "Wir treffen ___ um acht Uhr."), [bi("sich", "sich"), bi("uns", "uns"), bi("euch", "euch")], 1),
        q("q9", bi("Polite request to your boss (Sie):", "Даргадаа эелдэг хүсэлт (Sie):"), [bi("Helfen Sie mir bitte!", "Helfen Sie mir bitte!"), bi("Hilf mir bitte!", "Hilf mir bitte!"), bi("Sie helfen mir!", "Sie helfen mir!")], 0),
        q("q10", bi("Der Zug ___ um acht Uhr ___. (abfahren)", "Der Zug ___ um acht Uhr ___. (abfahren)"), [bi("abfährt / —", "abfährt / —"), bi("fährt / ab", "fährt / ab"), bi("fährt ab / ab", "fährt ab / ab")], 1),
      ],
      70,
    ),
  },
);

export const germanA2Part3: Module[] = [
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутам"), bi("Rooms, wo? and wohin?, housework and the imperative, reflexive verbs, weil clauses.", "Өрөө, wo? ба wohin?, гэрийн ажил, тушаах хэлбэр, өөрийг заасан үйл үг, weil өгүүлбэр."), [myHome, housework, routine, flat, visiting]),
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, the dative, dass and wenn clauses, and talking about experience.", "Мэргэжил, өгөхийн тийн ялгал, dass ба wenn өгүүлбэр, туршлагаа ярих."), [jobs, atWork, studying, haveYouEver, interview]),
  mod(8, "free-time", bi("Free time and hobbies", "Чөлөөт цаг, хобби"), bi("Hobbies, sport, opinions, how often and comparing what you like.", "Хобби, спорт, санал бодол, давтамж, дуртайгаа харьцуулах."), [hobbies, sport, filmsMusic, howOften, freeEvening]),
  mod(9, "celebrations-and-traditions", bi("Celebrations and traditions", "Баяр ёслол, уламжлал"), bi("Holidays and dates, birthdays, invitations, festive food and a party.", "Баяр, огноо, төрсөн өдөр, урилга, баярын хоол, үдэшлэг."), [holidays, birthdays, invitations, festiveFood, party]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the level, practise listening and reading, and take the A2 assessment.", "Түвшнээ давтаж, сонсгол, уншлагаар дадлагажиж, A2 шалгалт өгөх."), [reviewGrammar, reviewVocab, listening, reading, assessment]),
];
