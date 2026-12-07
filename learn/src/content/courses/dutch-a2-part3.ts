import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* Dutch — A2, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a Dutch teacher. */

/* ───────────── Module 6: Home and daily life ───────────── */

const mijnHuis = lesson(
  "mijn-huis",
  bi("My home: er is, er zijn", "Миний гэр: er is, er zijn"),
  bi("Rooms and furniture.", "Өрөө ба тавилга."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Rooms and furniture", "Өрөө ба тавилга"),
        bi(
          "de woonkamer (living room), de keuken (kitchen), de slaapkamer (bedroom), de badkamer (bathroom), de wc (toilet), de gang (hall), de zolder (attic), de tuin (garden), het balkon.\nFurniture: de bank (sofa), de tafel, de stoel (chair), het bed, de kast (cupboard, wardrobe), de koelkast (fridge), de lamp.\nMany Dutch houses are tall and narrow, with very steep stairs (de trap).",
          "de woonkamer (зочны өрөө), de keuken (гал тогоо), de slaapkamer (унтлагын өрөө), de badkamer (угаалгын өрөө), de wc (жорлон), de gang (хонгил), de zolder (дээврийн хөндий), de tuin (цэцэрлэг, хашаа), het balkon (тагт).\nТавилга: de bank (буйдан), de tafel (ширээ), de stoel (сандал), het bed (ор), de kast (шүүгээ), de koelkast (хөргөгч), de lamp (чийдэн).\nГолландын олон байшин өндөр, нарийхан, маш эгц шаттай (de trap).",
        ),
      ),
      text(
        bi("er is / er zijn", "er is / er zijn: … байна"),
        bi(
          "To say that something exists somewhere, Dutch uses er: Er is een tuin (There is a garden). Er zijn drie slaapkamers (There are three bedrooms).\nQuestion: Is er een balkon? Zijn er winkels in de buurt?\nNegative: Er is geen lift. Er zijn geen kasten.\nWith a time or place first, er comes after the verb: In de keuken is er een grote tafel, or more naturally: In de keuken staat een grote tafel.",
          "Ямар нэг зүйл хаа нэгтээ байгааг хэлэхдээ голланд хэл er хэрэглэдэг: Er is een tuin (Цэцэрлэг байна). Er zijn drie slaapkamers (Гурван унтлагын өрөө байна).\nАсуулт: Is er een balkon? (Тагт байна уу?) Zijn er winkels in de buurt? (Ойролцоо дэлгүүр байна уу?)\nҮгүйсгэл: Er is geen lift (Лифт байхгүй). Er zijn geen kasten (Шүүгээ байхгүй).\nЦаг, газрын үг эхэнд орвол er үйл үгийн араас орно: In de keuken is er een grote tafel, эсвэл илүү байгалийн: In de keuken staat een grote tafel (Гал тогоонд том ширээ байна).",
        ),
      ),
      note(bi("Dutch often uses staan, liggen, hangen instead of “is”: De bank staat in de woonkamer. Het boek ligt op tafel. De lamp hangt boven de tafel.", "Голланд хэлэнд “is”-ийн оронд ихэвчлэн staan (зогсох), liggen (хэвтэх), hangen (өлгөгдөх) хэрэглэдэг: De bank staat in de woonkamer. Het boek ligt op tafel. De lamp hangt boven de tafel.")),
    ],
    vocabulary: [
      w("de woonkamer", "дэ воонкаамэр", "living room", "зочны өрөө"),
      w("de keuken", "дэ көөкэн", "kitchen", "гал тогоо"),
      w("de slaapkamer", "дэ слаапкаамэр", "bedroom", "унтлагын өрөө"),
      w("de badkamer", "дэ батикаамэр", "bathroom", "угаалгын өрөө"),
      w("de tuin", "дэ тойн", "garden", "цэцэрлэг, хашаа"),
      w("de bank", "дэ банк", "sofa (also: bank)", "буйдан (мөн: банк)"),
      w("de kast", "дэ каст", "cupboard, wardrobe", "шүүгээ"),
      w("er is / er zijn", "эр ис / эр зэйн", "there is / there are", "… байна"),
      w("de trap", "дэ трап", "stairs", "шат"),
    ],
    examples: [
      ex("Er zijn twee slaapkamers.", "эр зэйн твээ слаапкаамэрс", "Хоёр унтлагын өрөө байна."),
      ex("Is er een balkon?", "ис эр эн балкон?", "Тагт байна уу?"),
      ex("Er is geen lift in het gebouw.", "эр ис хээн лифт ин хэт хэбау", "Байшинд лифт байхгүй."),
      ex("De bank staat in de woonkamer.", "дэ банк стаат ин дэ воонкаамэр", "Буйдан зочны өрөөнд байна."),
    ],
    quiz: quiz([
      q("q1", bi("___ drie slaapkamers.", "___ drie slaapkamers."), [bi("Er is", "Er is"), bi("Het zijn", "Het zijn"), bi("Er zijn", "Er zijn")], 2),
      q("q2", bi("“Тагт байна уу?” is…", "“Тагт байна уу?” нь…"), [bi("Is er een balkon?", "Is er een balkon?"), bi("Heeft het balkon?", "Heeft het balkon?"), bi("Er is balkon?", "Er is balkon?")], 0),
      q("q3", bi("“de koelkast” is…", "“de koelkast” нь…"), [bi("the cooker", "зуух"), bi("the fridge", "хөргөгч"), bi("the wardrobe", "хувцасны шүүгээ")], 1),
      q("q4", bi("Het boek ___ op tafel.", "Het boek ___ op tafel."), [bi("ligt", "ligt"), bi("hangt", "hangt"), bi("zit", "zit")], 0),
    ]),
  },
);

const huishouden = lesson(
  "het-huishouden",
  bi("Housework", "Гэрийн ажил"),
  bi("Chores and who does what.", "Гэрийн ажил, хэн юу хийх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Chores", "Гэрийн ажил"),
        bi(
          "schoonmaken (to clean), opruimen (to tidy up), stofzuigen (to vacuum), de afwas doen (to do the dishes), de was doen (to do the laundry), koken (to cook), boodschappen doen (to do the shopping), het vuilnis buitenzetten (to put the rubbish out).\n\nschoonmaken, opruimen and buitenzetten are separable: Ik maak de keuken schoon. Wie zet het vuilnis buiten? Perfect: Ik heb opgeruimd.\nstofzuigen is NOT separable: Ik stofzuig. Ik heb gestofzuigd.",
          "schoonmaken (цэвэрлэх), opruimen (эмхлэх), stofzuigen (тоос сорогчоор цэвэрлэх), de afwas doen (аяга таваг угаах), de was doen (хувцас угаах), koken (хоол хийх), boodschappen doen (хүнс худалдаж авах), het vuilnis buitenzetten (хог гаргах).\n\nschoonmaken, opruimen, buitenzetten нь салдаг: Ik maak de keuken schoon (Би гал тогоо цэвэрлэнэ). Wie zet het vuilnis buiten? (Хэн хог гаргах вэ?) Perfectum: Ik heb opgeruimd (Би эмхэлсэн).\nstofzuigen салдаггүй: Ik stofzuig. Ik heb gestofzuigd.",
        ),
      ),
      note(bi("In the Netherlands rubbish is sorted: plastic, paper (oud papier), glass and GFT (vegetable, fruit and garden waste). Each has its own bin and collection day.", "Нидерландад хогоо ангилдаг: хуванцар, цаас (oud papier), шил, GFT (хүнсний ногоо, жимс, цэцэрлэгийн хог). Тус бүр өөрийн савтай, цуглуулах өдөртэй.")),
    ],
    vocabulary: [
      w("schoonmaken", "схоонмаакэн", "to clean", "цэвэрлэх"),
      w("opruimen", "опройммэн", "to tidy up", "эмхлэх"),
      w("stofzuigen", "стофзойхэн", "to vacuum", "тоос сорох"),
      w("de afwas doen", "дэ афвас дун", "to do the dishes", "аяга таваг угаах"),
      w("de was doen", "дэ вас дун", "to do the laundry", "хувцас угаах"),
      w("boodschappen doen", "боотсхаппэн дун", "to do the shopping", "хүнс худалдаж авах"),
      w("het vuilnis", "хэт фойлнис", "rubbish", "хог"),
      w("buitenzetten", "бойтэнзэттэн", "to put outside", "гадаа гаргах"),
    ],
    examples: [
      ex("Ik maak elke zaterdag de badkamer schoon.", "ик маак элкэ заатэрдах дэ батикаамэр схоон", "Би бямба гариг бүр угаалгын өрөө цэвэрлэдэг."),
      ex("Wie doet vanavond de afwas?", "вий дут фанаавонт дэ афвас?", "Өнөө орой хэн аяга таваг угаах вэ?"),
      ex("Ruim je kamer op!", "ройм е каамэр оп!", "Өрөөгөө эмхэл!"),
      ex("Ik heb gisteren gestofzuigd.", "ик хэп хистэрэн хэстофзойхт", "Би өчигдөр тоос сорсон."),
    ],
    quiz: quiz([
      q("q1", bi("Ik ___ de keuken ___. (schoonmaken)", "Ik ___ de keuken ___. (schoonmaken)"), [bi("schoonmaak … –", "schoonmaak … –"), bi("maak … schoon", "maak … schoon"), bi("schoon … maak", "schoon … maak")], 1),
      q("q2", bi("Perfect of “stofzuigen”:", "“stofzuigen”-ий perfectum:"), [bi("Ik heb gestofzuigd.", "Ik heb gestofzuigd."), bi("Ik heb stofgezuigd.", "Ik heb stofgezuigd."), bi("Ik ben gestofzuigd.", "Ik ben gestofzuigd.")], 0),
      q("q3", bi("“de afwas doen” means…", "“de afwas doen” гэдэг нь…"), [bi("to do the laundry", "хувцас угаах"), bi("to cook", "хоол хийх"), bi("to do the dishes", "аяга таваг угаах")], 2),
    ]),
  },
);

const dagindeling = lesson(
  "mijn-dag",
  bi("My daily routine", "Миний өдөр"),
  bi("From morning to night; more reflexive verbs.", "Өглөөнөөс орой хүртэл; өөрийн үйл үгс."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("A normal day", "Энгийн нэг өдөр"),
        bi(
          "Ik word om zeven uur wakker. Ik sta op (opstaan). Ik douche, ik kleed me aan (zich aankleden) en ik ontbijt. Om half negen fiets ik naar mijn werk. Ik luncht om twaalf uur, vaak met een boterham. Om vijf uur ga ik naar huis. 's Avonds kook ik, ik kijk tv en om elf uur ga ik naar bed.",
          "Ik word om zeven uur wakker (Би долоон цагт сэрдэг). Ik sta op (Би босдог). Ik douche, ik kleed me aan en ik ontbijt (Шүршүүрт орж, хувцаслаад, өглөөний цай уудаг). Om half negen fiets ik naar mijn werk (Найман хагаст дугуйгаар ажилдаа явдаг). Ik luncht om twaalf uur, vaak met een boterham (Арван хоёр цагт ихэвчлэн сэндвичээр өдрийн хоол иддэг). Om vijf uur ga ik naar huis (Таван цагт гэртээ харьдаг). 's Avonds kook ik, ik kijk tv en om elf uur ga ik naar bed (Орой хоол хийж, зурагт үзээд, арван нэгэн цагт унтдаг).",
        ),
      ),
      text(
        bi("Reflexive verbs in the routine", "Өдөр тутмын өөрийн үйл үгс"),
        bi(
          "zich aankleden (to get dressed): ik kleed me aan, hij kleedt zich aan.\nzich wassen (to wash oneself): ik was me.\nzich scheren (to shave): hij scheert zich.\nzich haasten (to hurry): we haasten ons.\nzich vervelen (to be bored): ik verveel me.\nPerfect with hebben: Ik heb me aangekleed.",
          "zich aankleden (хувцаслах): ik kleed me aan, hij kleedt zich aan.\nzich wassen (биеэ угаах): ik was me.\nzich scheren (сахлаа хусах): hij scheert zich.\nzich haasten (яарах): we haasten ons.\nzich vervelen (уйдах): ik verveel me.\nPerfectum hebben-тэй: Ik heb me aangekleed (Би хувцасласан).",
        ),
      ),
    ],
    vocabulary: [
      w("wakker worden", "ваккэр вордэн", "to wake up", "сэрэх"),
      w("opstaan", "опстаан", "to get up", "босох"),
      w("zich aankleden", "зих аанклээдэн", "to get dressed", "хувцаслах"),
      w("ontbijten", "онтбэйтэн", "to have breakfast", "өглөөний цай уух"),
      w("de boterham", "дэ боотэрхам", "slice of bread, sandwich", "талх, сэндвич"),
      w("zich haasten", "зих хаастэн", "to hurry", "яарах"),
      w("naar bed gaan", "наар бэт хаан", "to go to bed", "унтахаар орох"),
      w("'s ochtends", "сохтэнтс", "in the morning", "өглөө"),
    ],
    examples: [
      ex("Ik sta elke dag om zeven uur op.", "ик ста элкэ дах ом зээвэн үүр оп", "Би өдөр бүр долоон цагт босдог."),
      ex("Hij kleedt zich snel aan.", "хэй клээт зих снэл аан", "Тэр хурдан хувцасладаг."),
      ex("We moeten ons haasten!", "вэ мутэн онс хаастэн!", "Бид яарах хэрэгтэй!"),
      ex("'s Avonds verveel ik me nooit.", "саавонтс фэрфээл ик мэ ноойт", "Орой би хэзээ ч уйддаггүй."),
    ],
    quiz: quiz([
      q("q1", bi("Ik ___ om zeven uur ___. (opstaan)", "Ik ___ om zeven uur ___. (opstaan)"), [bi("opsta … –", "opsta … –"), bi("op … sta", "op … sta"), bi("sta … op", "sta … op")], 2),
      q("q2", bi("Hij kleedt ___ aan.", "Hij kleedt ___ aan."), [bi("zich", "zich"), bi("hem", "hem"), bi("me", "me")], 0),
      q("q3", bi("We haasten ___.", "We haasten ___."), [bi("zich", "zich"), bi("ons", "ons"), bi("je", "je")], 1),
    ]),
  },
);

const huren = lesson(
  "een-huis-huren",
  bi("Renting a flat", "Байр түрээслэх"),
  bi("Ads, rent and bills.", "Зар, түрээс, төлбөр."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Reading a housing ad", "Байрны зар унших"),
        bi(
          "Te huur: appartement, 55 m², 2 kamers, Utrecht-Oost. Huur € 1.250 per maand, exclusief gas, water en licht (g/w/l). Borg: één maand huur. Beschikbaar per 1 maart.\n\nte huur (for rent), de huur (rent), de huurder (tenant), de verhuurder (landlord), de borg (deposit), inclusief / exclusief (including / excluding), gemeubileerd (furnished), de energierekening (energy bill).\nAlways ask for a huurcontract (rental contract) and register at your address with the gemeente (municipality).",
          "Te huur: appartement, 55 m², 2 kamers, Utrecht-Oost. Huur € 1.250 per maand, exclusief gas, water en licht (g/w/l). Borg: één maand huur. Beschikbaar per 1 maart. (Түрээслүүлнэ: орон сууц, 55 м², 2 өрөө, Утрехт-Зүүн. Түрээс сард € 1.250, хий, ус, цахилгааны төлбөр ороогүй. Барьцаа: нэг сарын түрээс. 3-р сарын 1-нээс боломжтой.)\n\nte huur (түрээслүүлнэ), de huur (түрээс), de huurder (түрээслэгч), de verhuurder (түрээслүүлэгч, эзэн), de borg (барьцаа), inclusief / exclusief (орсон / ороогүй), gemeubileerd (тавилгатай), de energierekening (эрчим хүчний төлбөр).\nҮргэлж huurcontract (түрээсийн гэрээ) шаардаж, gemeente (хотын захиргаа)-д хаягаараа бүртгүүлээрэй.",
        ),
      ),
      text(
        bi("Polite questions", "Эелдэг асуултууд"),
        bi(
          "Ik zou graag de woning willen bekijken (I would like to view the flat). Is de huur inclusief gas, water en licht? Zijn huisdieren toegestaan? (Are pets allowed?) Wanneer kan ik erin? (When can I move in?)",
          "Ik zou graag de woning willen bekijken (Би байрыг үзмээр байна). Is de huur inclusief gas, water en licht? (Түрээсэнд хий, ус, цахилгаан орсон уу?) Zijn huisdieren toegestaan? (Тэжээвэр амьтан зөвшөөрөгдөх үү?) Wanneer kan ik erin? (Хэзээ нүүж орж болох вэ?)",
        ),
      ),
    ],
    vocabulary: [
      w("te huur", "тэ хүүр", "for rent", "түрээслүүлнэ"),
      w("de huur", "дэ хүүр", "rent", "түрээс"),
      w("de verhuurder", "дэ фэрхүүрдэр", "landlord", "түрээслүүлэгч"),
      w("de borg", "дэ борх", "deposit", "барьцаа"),
      w("exclusief", "эксклюзийф", "excluding", "ороогүй"),
      w("gemeubileerd", "хэмөөбилээрт", "furnished", "тавилгатай"),
      w("het huurcontract", "хэт хүүрконтракт", "rental contract", "түрээсийн гэрээ"),
      w("bekijken", "бэкэйкэн", "to view, look at", "үзэх"),
    ],
    examples: [
      ex("Hoeveel is de huur per maand?", "хувээл ис дэ хүүр пэр маант?", "Сарын түрээс хэд вэ?"),
      ex("Is de huur inclusief gas, water en licht?", "ис дэ хүүр инклюзийф хас, ваатэр эн лихт?", "Түрээсэнд хий, ус, цахилгаан орсон уу?"),
      ex("Ik zou graag de woning willen bekijken.", "ик зоу храах дэ воонинх виллэн бэкэйкэн", "Би байрыг үзмээр байна."),
      ex("De borg is één maand huur.", "дэ борх ис ээн маант хүүр", "Барьцаа нь нэг сарын түрээс."),
    ],
    quiz: quiz([
      q("q1", bi("“exclusief g/w/l” means the rent…", "“exclusief g/w/l” гэвэл түрээс…"), [bi("includes energy and water", "хий, ус, цахилгаан орсон"), bi("is for students only", "зөвхөн оюутанд"), bi("does not include gas, water and electricity", "хий, ус, цахилгаан ороогүй")], 2),
      q("q2", bi("“de borg” is…", "“de borg” нь…"), [bi("the deposit", "барьцаа"), bi("the landlord", "эзэн"), bi("the contract", "гэрээ")], 0),
      q("q3", bi("“Тавилгатай” in Dutch:", "“Тавилгатай” голландаар:"), [bi("te huur", "te huur"), bi("gemeubileerd", "gemeubileerd"), bi("beschikbaar", "beschikbaar")], 1),
    ]),
  },
);

const opVisite = lesson(
  "gesprek-op-visite",
  bi("Conversation: visiting friends", "Яриа: найзынд зочлох"),
  bi("Being a guest the Dutch way.", "Голланд маягаар зочлох."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Eva: Hé Dorj, kom binnen! Leuk dat je er bent.\nDorj: Hoi Eva! Deze bloemen zijn voor jou.\nEva: Wat lief, dank je wel! Doe je jas maar uit. Wil je koffie of thee?\nDorj: Koffie graag, met een beetje melk.\nEva: Neem ook een koekje.\nDorj: Wat een mooi huis! Hoeveel kamers zijn er?\nEva: Er zijn drie kamers en er is een kleine tuin. Kom, ik laat het je zien.\n…\nDorj: Ik moet helaas gaan. Bedankt voor de gezellige middag!\nEva: Graag gedaan. Tot snel!",
          "Eva: Hé Dorj, kom binnen! Leuk dat je er bent. (Хөөе Дорж, ор ор! Чамайг ирсэнд баяртай байна.)\nDorj: Hoi Eva! Deze bloemen zijn voor jou. (Сайн уу Эва! Энэ цэцэг чамд.)\nEva: Wat lief, dank je wel! Doe je jas maar uit. Wil je koffie of thee? (Ямар сайхан юм бэ, баярлалаа! Хүрмээ тайл. Кофе уух уу, цай уух уу?)\nDorj: Koffie graag, met een beetje melk. (Кофе, жаахан сүүтэй.)\nEva: Neem ook een koekje. (Жигнэмэг ав.)\nDorj: Wat een mooi huis! Hoeveel kamers zijn er? (Ямар гоё байшин бэ! Хэдэн өрөөтэй вэ?)\nEva: Er zijn drie kamers en er is een kleine tuin. Kom, ik laat het je zien. (Гурван өрөө, жижиг цэцэрлэг байгаа. Нааш ир, үзүүлье.)\n…\nDorj: Ik moet helaas gaan. Bedankt voor de gezellige middag! (Харамсалтай нь явах хэрэгтэй. Сайхан үдээс хойшийн цаг өнгөрүүлсэнд баярлалаа!)\nEva: Graag gedaan. Tot snel! (Зүгээр зүгээр. Удахгүй уулзъя!)",
        ),
      ),
      note(bi("Dutch visits are usually arranged in advance. Coffee comes with one biscuit from the tin; dinner is only offered if you were invited for it. Bringing flowers is always welcome.", "Голландад зочлохыг ихэвчлэн урьдчилан тохирдог. Кофены хамт хайрцагнаас нэг жигнэмэг өгдөг; оройн хоолонд урьсан бол л хоол өгнө. Цэцэг авчрах нь үргэлж таатай.")),
    ],
    vocabulary: [
      w("Kom binnen!", "ком биннэн!", "Come in!", "Ор ор!"),
      w("de bloemen", "дэ блумэн", "flowers", "цэцэг"),
      w("Wat lief!", "ват лийф!", "How sweet!", "Ямар сайхан юм бэ!"),
      w("het koekje", "хэт кукье", "biscuit, cookie", "жигнэмэг"),
      w("een beetje", "эн бээтье", "a little", "жаахан"),
      w("laten zien", "лаатэн зийн", "to show", "үзүүлэх"),
      w("Graag gedaan.", "храах хэдаан", "You're welcome.", "Зүгээр зүгээр."),
      w("Tot snel!", "тот снэл!", "See you soon!", "Удахгүй уулзъя!"),
    ],
    examples: [
      ex("Leuk dat je er bent.", "лөөк дат е эр бэнт", "Чамайг ирсэнд баяртай байна."),
      ex("Doe je jas maar uit.", "ду е яс маар ойт", "Хүрмээ тайл."),
      ex("Ik laat het je zien.", "ик лаат хэт е зийн", "Би чамд үзүүлье."),
      ex("Bedankt voor de gezellige middag!", "бэданкт фоор дэ хэзэллэхэ миддах!", "Сайхан үдээс хойшийн цагт баярлалаа!"),
    ],
    quiz: quiz([
      q("q1", bi("What does Dorj bring?", "Дорж юу авчирсан бэ?"), [bi("Cake", "Бялуу"), bi("Wine", "Дарс"), bi("Flowers", "Цэцэг")], 2),
      q("q2", bi("What does Dorj drink?", "Дорж юу уусан бэ?"), [bi("Coffee with milk", "Сүүтэй кофе"), bi("Tea", "Цай"), bi("Water", "Ус")], 0),
      q("q3", bi("How many rooms does Eva's house have?", "Эвагийн байшин хэдэн өрөөтэй вэ?"), [bi("Two", "Хоёр"), bi("Three", "Гурав"), bi("Four", "Дөрөв")], 1),
      q("q4", bi("“Graag gedaan” is the answer to…", "“Graag gedaan” нь юуны хариу вэ?"), [bi("Hello", "Сайн уу"), bi("Thank you", "Баярлалаа"), bi("Sorry", "Уучлаарай")], 1),
    ]),
  },
);

/* ───────────── Module 7: Work and study ───────────── */

const beroepen = lesson(
  "beroepen",
  bi("Jobs", "Мэргэжил"),
  bi("Say what you do.", "Юу хийдгээ хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Wat doe je voor werk?", "Wat doe je voor werk? Чи ямар ажил хийдэг вэ?"),
        bi(
          "Wat doe je voor werk? / Wat is je beroep? – Ik ben verpleegkundige. Note: no article before a job: Ik ben kok (not “een kok”).\nIk werk als chauffeur bij een transportbedrijf. Ik werk in de zorg / in de bouw / in de horeca (hotels, restaurants and cafés). Ik werk parttime / fulltime. Ik ben werkloos (unemployed). Ik zoek werk.\nMany jobs have a female form: de leraar / de lerares, de kapper / de kapster, de verkoper / de verkoopster.",
          "Wat doe je voor werk? / Wat is je beroep? (Чи ямар ажил хийдэг вэ? / Мэргэжил чинь юу вэ?) – Ik ben verpleegkundige (Би сувилагч). Анхаар: мэргэжлийн өмнө артикль хэрэглэхгүй: Ik ben kok (“een kok” биш).\nIk werk als chauffeur bij een transportbedrijf (Би тээврийн компанид жолоочоор ажилладаг). Ik werk in de zorg (эрүүл мэнд, асаргаа) / in de bouw (барилга) / in de horeca (зочид буудал, ресторан, кафе). Ik werk parttime / fulltime (цагийн / бүтэн цагийн). Ik ben werkloos (Би ажилгүй). Ik zoek werk (Ажил хайж байна).\nОлон мэргэжил эмэгтэй хэлбэртэй: de leraar / de lerares (багш), de kapper / de kapster (үсчин), de verkoper / de verkoopster (худалдагч).",
        ),
      ),
    ],
    vocabulary: [
      w("het beroep", "хэт бэруп", "profession", "мэргэжил"),
      w("de verpleegkundige", "дэ фэрплээхкюндэхэ", "nurse", "сувилагч"),
      w("de leraar", "дэ лээраар", "teacher", "багш"),
      w("de kok", "дэ кок", "cook, chef", "тогооч"),
      w("de chauffeur", "дэ шоффөөр", "driver", "жолооч"),
      w("de schoonmaker", "дэ схоонмаакэр", "cleaner", "цэвэрлэгч"),
      w("de zorg", "дэ зорх", "care sector", "асаргаа, эрүүл мэндийн салбар"),
      w("de horeca", "дэ хоорэка", "hospitality sector", "зочид буудал, ресторан, кафе"),
      w("werkloos", "вэрклоос", "unemployed", "ажилгүй"),
    ],
    examples: [
      ex("Wat doe je voor werk?", "ват ду е фоор вэрк?", "Чи ямар ажил хийдэг вэ?"),
      ex("Ik ben kok in een restaurant.", "ик бэн кок ин эн рэсторант", "Би ресторанд тогооч."),
      ex("Mijn zus werkt in de zorg.", "мэйн зюс вэркт ин дэ зорх", "Миний эгч асаргааны салбарт ажилладаг."),
      ex("Ik werk parttime bij een supermarkt.", "ик вэрк паарттайм бэй эн сюпэрмаркт", "Би супермаркетад цагийн ажил хийдэг."),
    ],
    quiz: quiz([
      q("q1", bi("Correct:", "Зөв нь:"), [bi("Ik ben een verpleegkundige.", "Ik ben een verpleegkundige."), bi("Ik ben verpleegkundige.", "Ik ben verpleegkundige."), bi("Ik verpleegkundige.", "Ik verpleegkundige.")], 1, bi("No article before a profession.", "Мэргэжлийн өмнө артикль хэрэглэхгүй.")),
      q("q2", bi("“de horeca” is…", "“de horeca” нь…"), [bi("hotels, restaurants and cafés", "зочид буудал, ресторан, кафе"), bi("the building trade", "барилга"), bi("schools", "сургууль")], 0),
      q("q3", bi("Female form of “de leraar”:", "“de leraar”-ын эмэгтэй хэлбэр:"), [bi("de leraarster", "de leraarster"), bi("de leraarin", "de leraarin"), bi("de lerares", "de lerares")], 2),
    ]),
  },
);

const opHetWerk = lesson(
  "op-het-werk",
  bi("At work: omdat", "Ажил дээр: omdat"),
  bi("Meetings, emails and colleagues; giving reasons.", "Хурал, имэйл, хамт олон; шалтгаан хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("At work", "Ажил дээр"),
        bi(
          "de collega (colleague), de leidinggevende / de baas (manager / boss), de vergadering (meeting), het rooster (work schedule), de pauze (break), het salaris (salary), vrij zijn (to have a day off), zich ziek melden (to call in sick).\nIk heb om tien uur een vergadering. Ik stuur je straks een e-mail. Ik ben morgen vrij.",
          "de collega (хамтран ажиллагч), de leidinggevende / de baas (удирдлага / дарга), de vergadering (хурал), het rooster (ажлын хуваарь), de pauze (завсарлага), het salaris (цалин), vrij zijn (амралттай байх), zich ziek melden (өвчтэй гэдгээ мэдэгдэх).\nIk heb om tien uur een vergadering (Арван цагт хуралтай). Ik stuur je straks een e-mail (Удахгүй чамд имэйл явуулна). Ik ben morgen vrij (Маргааш амарна).",
        ),
      ),
      text(
        bi("omdat: the verb goes to the end", "omdat: үйл үг төгсгөлд очно"),
        bi(
          "omdat (because) starts a subordinate clause. In a subordinate clause the conjugated verb goes to the END:\nIk ben te laat. De trein had vertraging. → Ik ben te laat, omdat de trein vertraging had.\nIk kom niet, omdat ik ziek ben.\nWith two verbs, both go to the end: …omdat ik morgen moet werken.\n\nwant also means because, but has normal word order: Ik kom niet, want ik ben ziek.",
          "omdat (учир нь, …учраас) нь гишүүн өгүүлбэр эхлүүлдэг. Гишүүн өгүүлбэрт хувирсан үйл үг ТӨГСГӨЛД очно:\nIk ben te laat. De trein had vertraging. → Ik ben te laat, omdat de trein vertraging had (Галт тэрэг хоцорсон учраас би хоцорлоо).\nIk kom niet, omdat ik ziek ben (Би өвчтэй учраас ирэхгүй).\nХоёр үйл үгтэй бол хоёулаа төгсгөлд: …omdat ik morgen moet werken (…маргааш ажиллах ёстой учраас).\n\nwant ч мөн “учир нь” гэсэн утгатай, гэхдээ энгийн үгийн дараалалтай: Ik kom niet, want ik ben ziek.",
        ),
      ),
      note(bi("Mongolian speakers have an advantage here: in Mongolian the verb is always at the end, just like in a Dutch subordinate clause.", "Монгол хүнд энэ амар: монгол хэлэнд үйл үг үргэлж төгсгөлд байдаг, яг голланд гишүүн өгүүлбэр шиг.")),
    ],
    vocabulary: [
      w("de collega", "дэ коллээха", "colleague", "хамтран ажиллагч"),
      w("de vergadering", "дэ фэрхаадэринх", "meeting", "хурал"),
      w("het rooster", "хэт роостэр", "work schedule", "ажлын хуваарь"),
      w("de pauze", "дэ паузэ", "break", "завсарлага"),
      w("het salaris", "хэт салаарис", "salary", "цалин"),
      w("zich ziek melden", "зих зийк мэлдэн", "to call in sick", "өвчтэй гэдгээ мэдэгдэх"),
      w("omdat", "омдат", "because", "учир нь, …учраас"),
      w("want", "вант", "because, for", "учир нь"),
    ],
    examples: [
      ex("Ik ben te laat, omdat de trein vertraging had.", "ик бэн тэ лаат, омдат дэ трэйн фэртраахинх хат", "Галт тэрэг хоцорсон учраас би хоцорлоо."),
      ex("Ik meld me ziek, omdat ik koorts heb.", "ик мэлт мэ зийк, омдат ик коортс хэп", "Би халуурч байгаа учраас өвчтэй гэдгээ мэдэгдэж байна."),
      ex("Ik heb om tien uur een vergadering.", "ик хэп ом тийн үүр эн фэрхаадэринх", "Би арван цагт хуралтай."),
      ex("Ik kom niet, want ik moet werken.", "ик ком нийт, вант ик мут вэркэн", "Би ирэхгүй, учир нь ажиллах ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("Ik kom niet, omdat ik ziek ___.", "Ik kom niet, omdat ik ziek ___."), [bi("ben", "ben"), bi("is", "is"), bi("zijn", "zijn")], 0),
      q("q2", bi("Correct word order:", "Зөв үгийн дараалал:"), [bi("…omdat ik moet morgen werken.", "…omdat ik moet morgen werken."), bi("…omdat moet ik morgen werken.", "…omdat moet ik morgen werken."), bi("…omdat ik morgen moet werken.", "…omdat ik morgen moet werken.")], 2),
      q("q3", bi("Which word keeps normal word order?", "Аль үг энгийн үгийн дараалалтай вэ?"), [bi("omdat", "omdat"), bi("want", "want"), bi("dat", "dat")], 1),
      q("q4", bi("“de vergadering” is…", "“de vergadering” нь…"), [bi("the salary", "цалин"), bi("the break", "завсарлага"), bi("the meeting", "хурал")], 2),
    ]),
  },
);

const studeren = lesson(
  "school-en-studie",
  bi("School and university: dat", "Сургууль, их сургууль: dat"),
  bi("Subjects, exams and saying “that…”.", "Хичээл, шалгалт, “…гэж” гэж хэлэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Studying", "Суралцах"),
        bi(
          "de school, de universiteit, de opleiding (course of study, training), de cursus (course), het vak (subject), het examen / de toets (exam / test), het diploma.\nslagen voor (to pass): Ik ben geslaagd voor mijn examen! zakken voor (to fail): Hij is gezakt.\nIn the Netherlands: mbo (vocational college), hbo (university of applied sciences), wo (university). Newcomers often take the inburgeringsexamen (civic integration exam).",
          "de school (сургууль), de universiteit (их сургууль), de opleiding (мэргэжлийн сургалт), de cursus (курс), het vak (хичээл), het examen / de toets (шалгалт / сорил), het diploma (диплом).\nslagen voor (тэнцэх): Ik ben geslaagd voor mijn examen! (Би шалгалтандаа тэнцлээ!) zakken voor (унах): Hij is gezakt (Тэр унасан).\nНидерландад: mbo (мэргэжлийн коллеж), hbo (хэрэглээний шинжлэх ухааны их сургууль), wo (их сургууль). Шинээр ирсэн хүмүүс ихэвчлэн inburgeringsexamen (нийгэмд нэгдэх шалгалт) өгдөг.",
        ),
      ),
      text(
        bi("dat: the verb goes to the end", "dat: үйл үг төгсгөлд очно"),
        bi(
          "dat (that) after denken, hopen, weten, zeggen, vinden also starts a subordinate clause, so the verb goes to the end:\nIk hoop dat ik slaag. Ik denk dat het examen moeilijk is. Ze zegt dat ze morgen komt. Ik weet dat hij Nederlands leert.",
          "denken (бодох), hopen (найдах), weten (мэдэх), zeggen (хэлэх), vinden (санах)-ийн дараах dat (…гэж) мөн гишүүн өгүүлбэр эхлүүлдэг тул үйл үг төгсгөлд очно:\nIk hoop dat ik slaag (Тэнцэнэ гэж найдаж байна). Ik denk dat het examen moeilijk is (Шалгалт хэцүү гэж бодож байна). Ze zegt dat ze morgen komt (Тэр маргааш ирнэ гэж хэлж байна). Ik weet dat hij Nederlands leert (Түүнийг голланд хэл сурч байгааг би мэднэ).",
        ),
      ),
    ],
    vocabulary: [
      w("de opleiding", "дэ оплэйдинх", "course of study, training", "мэргэжлийн сургалт"),
      w("het vak", "хэт фак", "school subject", "хичээл"),
      w("het examen", "хэт эксаамэн", "exam", "шалгалт"),
      w("slagen", "слаахэн", "to pass (an exam)", "тэнцэх"),
      w("zakken", "закэн", "to fail (an exam)", "унах"),
      w("leren", "лээрэн", "to learn, study", "сурах"),
      w("hopen", "хоопэн", "to hope", "найдах"),
      w("moeilijk", "муйлэк", "difficult", "хэцүү"),
    ],
    examples: [
      ex("Ik ben geslaagd voor mijn examen!", "ик бэн хэслаахт фоор мэйн эксаамэн!", "Би шалгалтандаа тэнцлээ!"),
      ex("Ik hoop dat ik slaag.", "ик хооп дат ик слаах", "Тэнцэнэ гэж найдаж байна."),
      ex("Ik denk dat Nederlands niet zo moeilijk is.", "ик дэнк дат нээдэрландс нийт зоо муйлэк ис", "Голланд хэл тийм ч хэцүү биш гэж би бодож байна."),
      ex("Mijn broer doet een opleiding tot kok.", "мэйн брур дут эн оплэйдинх тот кок", "Миний ах тогоочийн сургалтад сурч байгаа."),
    ],
    quiz: quiz([
      q("q1", bi("Ik denk dat het examen moeilijk ___.", "Ik denk dat het examen moeilijk ___."), [bi("is", "is"), bi("zijn", "zijn"), bi("ben", "ben")], 0),
      q("q2", bi("“Тэнцэх” in Dutch is…", "“Тэнцэх” голландаар…"), [bi("zakken", "zakken"), bi("slagen", "slagen"), bi("leren", "leren")], 1),
      q("q3", bi("Correct:", "Зөв нь:"), [bi("Ze zegt dat ze komt morgen.", "Ze zegt dat ze komt morgen."), bi("Ze zegt dat komt ze morgen.", "Ze zegt dat komt ze morgen."), bi("Ze zegt dat ze morgen komt.", "Ze zegt dat ze morgen komt.")], 2),
    ]),
  },
);

const ooit = lesson(
  "heb-je-ooit",
  bi("Have you ever…?", "Та …-ж байсан уу?"),
  bi("Talking about experience.", "Туршлагаа ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("ooit, al eens, nog nooit", "ooit, al eens, nog nooit"),
        bi(
          "Use the perfect to talk about experience:\nHeb je ooit in een fabriek gewerkt? (Have you ever worked in a factory?) – Ja, ik heb al eens in een fabriek gewerkt. – Nee, ik heb nog nooit in een fabriek gewerkt.\nBen je ooit in België geweest? – Ja, twee keer.\nal (already), nog niet (not yet), al eens (once, before), nog nooit (never yet), één keer / twee keer (once / twice).",
          "Туршлагын тухай perfectum-ээр ярина:\nHeb je ooit in een fabriek gewerkt? (Чи хэзээ нэгэн цагт үйлдвэрт ажиллаж байсан уу?) – Ja, ik heb al eens in een fabriek gewerkt (Тийм, нэг удаа ажиллаж байсан). – Nee, ik heb nog nooit in een fabriek gewerkt (Үгүй, хэзээ ч ажиллаж байгаагүй).\nBen je ooit in België geweest? (Чи Бельгид очиж байсан уу?) – Ja, twee keer (Тийм, хоёр удаа).\nal (аль хэдийн), nog niet (хараахан … үгүй), al eens (өмнө нь нэг удаа), nog nooit (хэзээ ч … үгүй), één keer / twee keer (нэг удаа / хоёр удаа).",
        ),
      ),
      note(bi("zijn → ik ben geweest (perfect with zijn): Ik ben nog nooit in Spanje geweest.", "zijn → ik ben geweest (zijn-тэй perfectum): Ik ben nog nooit in Spanje geweest (Би Испанид хэзээ ч очиж байгаагүй).")),
    ],
    vocabulary: [
      w("ooit", "ооит", "ever", "хэзээ нэгэн цагт"),
      w("al eens", "ал ээнс", "once, before", "өмнө нь нэг удаа"),
      w("nog nooit", "нох ноойт", "never (yet)", "хэзээ ч … үгүй"),
      w("nog niet", "нох нийт", "not yet", "хараахан … үгүй"),
      w("geweest", "хэвээст", "been", "байсан, очсон"),
      w("de ervaring", "дэ эрфаарингх", "experience", "туршлага"),
      w("de fabriek", "дэ фабрийк", "factory", "үйлдвэр"),
      w("twee keer", "твээ кээр", "twice", "хоёр удаа"),
    ],
    examples: [
      ex("Ben je ooit in Mongolië geweest?", "бэн е ооит ин монхоолийе хэвээст?", "Чи Монголд очиж байсан уу?"),
      ex("Ik heb nog nooit sushi gegeten.", "ик хэп нох ноойт суши хэхээтэн", "Би хэзээ ч суши идэж байгаагүй."),
      ex("Ik heb al eens in een hotel gewerkt.", "ик хэп ал ээнс ин эн хотэл хэвэркт", "Би өмнө нь зочид буудалд ажиллаж байсан."),
      ex("Heb je al ervaring met kinderen?", "хэп е ал эрфаарингх мэт киндэрэн?", "Чамд хүүхэдтэй ажилласан туршлага бий юу?"),
    ],
    quiz: quiz([
      q("q1", bi("Ben je ooit in België ___?", "Ben je ooit in België ___?"), [bi("geweest", "geweest"), bi("gegaan", "gegaan"), bi("gezijn", "gezijn")], 0),
      q("q2", bi("“Хэзээ ч … үгүй” is…", "“Хэзээ ч … үгүй” нь…"), [bi("al eens", "al eens"), bi("nog niet", "nog niet"), bi("nog nooit", "nog nooit")], 2),
      q("q3", bi("“Heb je ooit…?” asks about…", "“Heb je ooit…?” юуны тухай асууж байна вэ?"), [bi("the future", "ирээдүй"), bi("experience", "туршлага"), bi("a price", "үнэ")], 1),
    ]),
  },
);

const sollicitatie = lesson(
  "gesprek-een-kort-sollicitatiegesprek",
  bi("Conversation: a short job interview", "Яриа: товч ажлын ярилцлага"),
  bi("Introduce your work and studies.", "Ажил, сургуулиа танилцуулах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Mevrouw De Vries: Goedemorgen, meneer Ganbold. Gaat u zitten. Kunt u iets over uzelf vertellen?\nGanbold: Ja. Ik kom uit Mongolië en ik woon nu twee jaar in Nederland. In Mongolië heb ik als kok gewerkt.\nMevrouw De Vries: Heeft u ook in Nederland al ervaring?\nGanbold: Ja, ik heb een jaar in een restaurant in Rotterdam gewerkt. Nu volg ik een opleiding op het mbo.\nMevrouw De Vries: Waarom wilt u bij ons werken?\nGanbold: Omdat uw hotel een groot restaurant heeft en ik graag in een team werk.\nMevrouw De Vries: Kunt u ook in het weekend werken?\nGanbold: Ja, dat is geen probleem.\nMevrouw De Vries: Prima. We bellen u volgende week.",
          "Mevrouw De Vries: Goedemorgen, meneer Ganbold. Gaat u zitten. Kunt u iets over uzelf vertellen? (Өглөөний мэнд, Ганболд гуай. Сууна уу. Өөрийнхөө тухай ярьж өгнө үү?)\nGanbold: Ja. Ik kom uit Mongolië en ik woon nu twee jaar in Nederland. In Mongolië heb ik als kok gewerkt. (Би Монголоос ирсэн, Нидерландад хоёр жил амьдарч байна. Монголд тогоочоор ажиллаж байсан.)\nMevrouw De Vries: Heeft u ook in Nederland al ervaring? (Нидерландад ч бас туршлагатай юу?)\nGanbold: Ja, ik heb een jaar in een restaurant in Rotterdam gewerkt. Nu volg ik een opleiding op het mbo. (Тийм, Роттердамын нэг ресторанд нэг жил ажилласан. Одоо мэргэжлийн коллежид сурч байна.)\nMevrouw De Vries: Waarom wilt u bij ons werken? (Яагаад манайд ажиллахыг хүсэж байна вэ?)\nGanbold: Omdat uw hotel een groot restaurant heeft en ik graag in een team werk. (Танай зочид буудал том ресторантай, би багаар ажиллах дуртай учраас.)\nMevrouw De Vries: Kunt u ook in het weekend werken? (Амралтын өдрүүдэд ажиллаж чадах уу?)\nGanbold: Ja, dat is geen probleem. (Тийм, асуудалгүй.)\nMevrouw De Vries: Prima. We bellen u volgende week. (Сайн байна. Ирэх долоо хоногт тан руу залгана.)",
        ),
      ),
    ],
    vocabulary: [
      w("het sollicitatiegesprek", "хэт соллисьтаасихэспрэк", "job interview", "ажлын ярилцлага"),
      w("solliciteren", "соллисийтээрэн", "to apply for a job", "ажилд орохоор өргөдөл гаргах"),
      w("iets over uzelf vertellen", "ийтс оовэр юзэлф фэртэллэн", "tell something about yourself", "өөрийнхөө тухай ярих"),
      w("een opleiding volgen", "эн оплэйдинх фолхэн", "to take a course", "сургалтад суралцах"),
      w("waarom", "вааром", "why", "яагаад"),
      w("het team", "хэт тийм", "team", "баг"),
      w("geen probleem", "хээн проблээм", "no problem", "асуудалгүй"),
      w("prima", "прийма", "fine, great", "сайн байна"),
    ],
    examples: [
      ex("Kunt u iets over uzelf vertellen?", "кюнт ю ийтс оовэр юзэлф фэртэллэн?", "Өөрийнхөө тухай ярьж өгнө үү?"),
      ex("In Mongolië heb ik als kok gewerkt.", "ин монхоолийе хэп ик алс кок хэвэркт", "Монголд би тогоочоор ажиллаж байсан."),
      ex("Ik werk graag in een team.", "ик вэрк храах ин эн тийм", "Би багаар ажиллах дуртай."),
      ex("We bellen u volgende week.", "вэ бэллэн ю фолхэндэ вээк", "Бид ирэх долоо хоногт тан руу залгана."),
    ],
    quiz: quiz([
      q("q1", bi("What was Ganbold's job in Mongolia?", "Ганболд Монголд ямар ажил хийж байсан бэ?"), [bi("Driver", "Жолооч"), bi("Teacher", "Багш"), bi("Cook", "Тогооч")], 2),
      q("q2", bi("How long has he lived in the Netherlands?", "Тэр Нидерландад хэр удаан амьдарч байна вэ?"), [bi("Two years", "Хоёр жил"), bi("One year", "Нэг жил"), bi("Five years", "Таван жил")], 0),
      q("q3", bi("Can he work at weekends?", "Тэр амралтын өдрүүдэд ажиллаж чадах уу?"), [bi("No", "Үгүй"), bi("Yes", "Тийм"), bi("Only on Sunday", "Зөвхөн ням гарагт")], 1),
      q("q4", bi("…omdat ik graag in een team ___.", "…omdat ik graag in een team ___."), [bi("werk", "werk"), bi("werken", "werken"), bi("gewerkt", "gewerkt")], 0),
    ]),
  },
);

/* ───────────── Module 8: Free time and hobbies ───────────── */

const hobbys = lesson(
  "hobbys",
  bi("Hobbies", "Хобби"),
  bi("What you like doing: graag, liever, het liefst.", "Юу хийх дуртай вэ: graag, liever, het liefst."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Talking about likes", "Дуртай зүйлээ ярих"),
        bi(
          "Wat doe je in je vrije tijd? (What do you do in your free time?)\nverb + graag = to like doing: Ik lees graag. Ik kook graag.\nliever = prefer, het liefst = like most: Ik wandel graag, ik fiets liever, maar ik zwem het liefst.\nhouden van + noun or infinitive: Ik hou van muziek. Ik hou van tekenen.\nleuk vinden: Ik vind dansen leuk. Not liking: Ik vind het niet leuk / Ik heb een hekel aan schoonmaken (I hate cleaning).",
          "Wat doe je in je vrije tijd? (Чөлөөт цагаараа юу хийдэг вэ?)\nүйл үг + graag = …-х дуртай: Ik lees graag (Би унших дуртай). Ik kook graag (Би хоол хийх дуртай).\nliever = илүү дуртай, het liefst = хамгийн дуртай: Ik wandel graag, ik fiets liever, maar ik zwem het liefst (Би алхах дуртай, дугуй унахад илүү дуртай, гэхдээ сэлэхэд хамгийн дуртай).\nhouden van + нэр үг эсвэл үндсэн хэлбэр: Ik hou van muziek (Би хөгжимд дуртай). Ik hou van tekenen (Зураг зурах дуртай).\nleuk vinden: Ik vind dansen leuk (Бүжиглэх надад таалагддаг). Дургүй: Ik vind het niet leuk / Ik heb een hekel aan schoonmaken (Би цэвэрлэгээ хийхийг үзэн яддаг).",
        ),
      ),
    ],
    vocabulary: [
      w("de vrije tijd", "дэ фрэйэ тэйт", "free time", "чөлөөт цаг"),
      w("de hobby", "дэ хобби", "hobby", "хобби"),
      w("lezen", "лээзэн", "to read", "унших"),
      w("wandelen", "вандэлэн", "to walk, hike", "алхах, явган аялах"),
      w("tekenen", "тээкэнэн", "to draw", "зураг зурах"),
      w("het liefst", "хэт лийфст", "most of all", "хамгийн дуртай"),
      w("houden van", "хаудэн фан", "to love, like", "дуртай байх"),
      w("een hekel hebben aan", "эн хээкэл хэббэн аан", "to hate", "үзэн ядах"),
    ],
    examples: [
      ex("Wat doe je in je vrije tijd?", "ват ду е ин е фрэйэ тэйт?", "Чи чөлөөт цагаараа юу хийдэг вэ?"),
      ex("Ik lees graag en ik wandel graag.", "ик лээс храах эн ик вандэл храах", "Би унших, алхах дуртай."),
      ex("Ik hou van muziek.", "ик хау фан мюзийк", "Би хөгжимд дуртай."),
      ex("Ik heb een hekel aan strijken.", "ик хэп эн хээкэл аан стрэйкэн", "Би индүүдэхийг үзэн яддаг."),
    ],
    quiz: quiz([
      q("q1", bi("“Би унших дуртай” is…", "“Би унших дуртай” нь…"), [bi("Ik lees graag.", "Ik lees graag."), bi("Ik graag lees.", "Ik graag lees."), bi("Ik ben graag lezen.", "Ik ben graag lezen.")], 0),
      q("q2", bi("graag → liever → ___", "graag → liever → ___"), [bi("het meest", "het meest"), bi("het best", "het best"), bi("het liefst", "het liefst")], 2),
      q("q3", bi("“Ik heb een hekel aan…” means…", "“Ik heb een hekel aan…” гэдэг нь…"), [bi("I love…", "Би …-д хайртай"), bi("I hate…", "Би …-г үзэн яддаг"), bi("I'm good at…", "Би …-д сайн")], 1),
    ]),
  },
);

const sport = lesson(
  "sport",
  bi("Sport", "Спорт"),
  bi("Playing and watching sport.", "Спорт хийх, үзэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Doing sport", "Спорт хийх"),
        bi(
          "Doe je aan sport? (Do you do any sport?) – Ja, ik doe aan judo / aan yoga.\nMany sports are verbs: voetballen, hockeyen, tennissen, zwemmen, schaatsen (ice-skating), hardlopen (running).\nIk zit op voetbal = I play football in a club. Ik ben lid van een tennisclub (member). Ik ga naar de sportschool (gym).\nWatching: Ik kijk naar het voetbal. Wie heeft gewonnen? (Who won?) Het is 2–1 geworden.\nSkating is a national passion: when canals freeze, everyone goes on the ice.",
          "Doe je aan sport? (Чи спортоор хичээллэдэг үү?) – Ja, ik doe aan judo / aan yoga (Тийм, жүдо / иогоор хичээллэдэг).\nОлон спорт өөрөө үйл үг: voetballen (хөл бөмбөг тоглох), hockeyen (хоккей), tennissen (теннис), zwemmen (сэлэх), schaatsen (тэшүүрээр гулгах), hardlopen (гүйх).\nIk zit op voetbal = Би хөл бөмбөгийн клубт тоглодог. Ik ben lid van een tennisclub (Би теннисний клубын гишүүн). Ik ga naar de sportschool (Би фитнесс явна).\nҮзэх: Ik kijk naar het voetbal (Би хөл бөмбөг үзэж байна). Wie heeft gewonnen? (Хэн хожсон бэ?) Het is 2–1 geworden (2:1 болсон).\nТэшүүр бол үндэсний хүсэл тэмүүлэл: сувгууд хөлдөхөд бүгд мөсөн дээр гардаг.",
        ),
      ),
    ],
    vocabulary: [
      w("aan sport doen", "аан спорт дун", "to do sport", "спортоор хичээллэх"),
      w("voetballen", "футбаллэн", "to play football", "хөл бөмбөг тоглох"),
      w("schaatsen", "схаатсэн", "to ice-skate", "тэшүүрээр гулгах"),
      w("hardlopen", "хартлоопэн", "to run", "гүйх"),
      w("de sportschool", "дэ спортсхоол", "gym", "фитнесс"),
      w("lid zijn van", "лит зэйн фан", "to be a member of", "…-ын гишүүн байх"),
      w("winnen", "виннэн", "to win", "хожих"),
      w("verliezen", "фэрлийзэн", "to lose", "хожигдох"),
    ],
    examples: [
      ex("Mijn zoon zit op voetbal.", "мэйн зоон зит оп футбал", "Миний хүү хөл бөмбөгийн клубт тоглодог."),
      ex("Ik ga twee keer per week naar de sportschool.", "ик ха твээ кээр пэр вээк наар дэ спортсхоол", "Би долоо хоногт хоёр удаа фитнесс явдаг."),
      ex("Wie heeft gisteren gewonnen?", "вий хээфт хистэрэн хэвоннэн?", "Өчигдөр хэн хожсон бэ?"),
      ex("In de winter schaatsen we op de gracht.", "ин дэ винтэр схаатсэн вэ оп дэ храхт", "Өвөл бид суваг дээр тэшүүрээр гулгадаг."),
    ],
    quiz: quiz([
      q("q1", bi("“Ik zit op voetbal” means…", "“Ik zit op voetbal” гэдэг нь…"), [bi("I'm sitting on a ball", "Би бөмбөг дээр сууж байна"), bi("I watch football", "Би хөл бөмбөг үздэг"), bi("I play football in a club", "Би клубт хөл бөмбөг тоглодог")], 2),
      q("q2", bi("Doe je ___ sport?", "Doe je ___ sport?"), [bi("aan", "aan"), bi("op", "op"), bi("met", "met")], 0),
      q("q3", bi("“schaatsen” is…", "“schaatsen” нь…"), [bi("swimming", "сэлэх"), bi("ice-skating", "тэшүүрээр гулгах"), bi("running", "гүйх")], 1),
    ]),
  },
);

const filmsMuziek = lesson(
  "films-en-muziek",
  bi("Films and music: giving your opinion", "Кино ба хөгжим: санал бодлоо хэлэх"),
  bi("Ik vind dat…, ik denk dat…", "Ik vind dat…, ik denk dat…"),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Opinions", "Санал бодол"),
        bi(
          "Wat vond je van de film? (What did you think of the film?) – Ik vond hem spannend / saai / grappig / mooi / eng.\nIk vind dat… + verb at the end: Ik vind dat de film te lang was. Ik denk dat je dit liedje mooi vindt.\nVolgens mij… (In my opinion…) has normal inverted order: Volgens mij is dat een goede film.\nAgree / disagree: Dat vind ik ook. / Daar ben ik het (niet) mee eens.",
          "Wat vond je van de film? (Кино чамд ямар санагдсан бэ?) – Ik vond hem spannend (сонирхолтой, сэтгэл хөдөлгөм) / saai (уйтгартай) / grappig (инээдтэй) / mooi (сайхан) / eng (аймшигтай).\nIk vind dat… + үйл үг төгсгөлд: Ik vind dat de film te lang was (Кино хэтэрхий урт байсан гэж би бодож байна). Ik denk dat je dit liedje mooi vindt (Энэ дуу чамд таалагдана гэж бодож байна).\nVolgens mij… (Миний бодлоор…)-ийн дараа үйл үг шууд орно: Volgens mij is dat een goede film (Миний бодлоор энэ сайн кино).\nЗөвшөөрөх / эс зөвшөөрөх: Dat vind ik ook (Би ч бас тэгж бодож байна). / Daar ben ik het (niet) mee eens (Би үүнтэй санал нийлж байна / нийлэхгүй байна).",
        ),
      ),
      note(bi("de film is a de-word, so “it” is hem: Ik vond hem goed. For a het-word use het: Het concert? Ik vond het geweldig.", "de film нь de-үг тул “үүнийг” нь hem: Ik vond hem goed. het-үгэнд het: Het concert? Ik vond het geweldig (Концерт үү? Гайхалтай байсан).")),
    ],
    vocabulary: [
      w("spannend", "спаннэнт", "exciting", "сэтгэл хөдөлгөм"),
      w("saai", "саай", "boring", "уйтгартай"),
      w("grappig", "храппэх", "funny", "инээдтэй"),
      w("eng", "энх", "scary", "аймшигтай"),
      w("het liedje", "хэт лийтье", "song", "дуу"),
      w("volgens mij", "фолхэнс мэй", "in my opinion", "миний бодлоор"),
      w("het eens zijn met", "хэт ээнс зэйн мэт", "to agree with", "санал нийлэх"),
      w("de bioscoop", "дэ бийоскоп", "cinema", "кино театр"),
    ],
    examples: [
      ex("Wat vond je van de film?", "ват фонт е фан дэ филм?", "Кино чамд ямар санагдсан бэ?"),
      ex("Ik vond hem heel spannend.", "ик фонт хэм хээл спаннэнт", "Надад маш сонирхолтой санагдсан."),
      ex("Ik vind dat de film te lang was.", "ик финт дат дэ филм тэ ланх вас", "Кино хэтэрхий урт байсан гэж би бодож байна."),
      ex("Daar ben ik het niet mee eens.", "даар бэн ик хэт нийт мээ ээнс", "Би үүнтэй санал нийлэхгүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("Ik vind dat de muziek te hard ___.", "Ik vind dat de muziek te hard ___."), [bi("is", "is"), bi("zijn", "zijn"), bi("ben", "ben")], 0),
      q("q2", bi("Correct:", "Зөв нь:"), [bi("Volgens mij dat is een goede film.", "Volgens mij dat is een goede film."), bi("Volgens mij is dat een goede film.", "Volgens mij is dat een goede film."), bi("Volgens mij een goede film is dat.", "Volgens mij een goede film is dat.")], 1),
      q("q3", bi("“saai” means…", "“saai” гэдэг нь…"), [bi("exciting", "сэтгэл хөдөлгөм"), bi("funny", "инээдтэй"), bi("boring", "уйтгартай")], 2),
      q("q4", bi("De film? Ik vond ___ mooi.", "De film? Ik vond ___ mooi."), [bi("hem", "hem"), bi("haar", "haar"), bi("hen", "hen")], 0),
    ]),
  },
);

const hoeVaak = lesson(
  "hoe-vaak",
  bi("How often?", "Хэр олон удаа?"),
  bi("Always, often, sometimes, never.", "Үргэлж, байнга, заримдаа, хэзээ ч."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Frequency words", "Давтамжийн үгс"),
        bi(
          "altijd (always), meestal (usually), vaak (often), soms (sometimes), af en toe (now and then), zelden (rarely), nooit (never).\nelke dag / iedere week (every day / week), één keer per week (once a week), twee keer per maand (twice a month).\nPosition: after the verb: Ik ga vaak zwemmen. Ik ben nooit te laat. At the start, the verb comes next: Soms kijk ik een film. Meestal fiets ik naar mijn werk.\nHoe vaak sport je? – Drie keer per week.",
          "altijd (үргэлж), meestal (ихэвчлэн), vaak (байнга), soms (заримдаа), af en toe (хааяа), zelden (ховор), nooit (хэзээ ч).\nelke dag / iedere week (өдөр бүр / долоо хоног бүр), één keer per week (долоо хоногт нэг удаа), twee keer per maand (сард хоёр удаа).\nБайрлал: үйл үгийн дараа: Ik ga vaak zwemmen (Би байнга сэлэхээр явдаг). Ik ben nooit te laat (Би хэзээ ч хоцордоггүй). Эхэнд орвол үйл үг шууд араас нь: Soms kijk ik een film (Заримдаа кино үздэг). Meestal fiets ik naar mijn werk (Ихэвчлэн ажилдаа дугуйгаар явдаг).\nHoe vaak sport je? (Хэр олон удаа спортоор хичээллэдэг вэ?) – Drie keer per week (Долоо хоногт гурван удаа).",
        ),
      ),
    ],
    vocabulary: [
      w("altijd", "алтэйт", "always", "үргэлж"),
      w("meestal", "мээстал", "usually", "ихэвчлэн"),
      w("vaak", "фаак", "often", "байнга"),
      w("soms", "сомс", "sometimes", "заримдаа"),
      w("af en toe", "аф эн ту", "now and then", "хааяа"),
      w("zelden", "зэлдэн", "rarely", "ховор"),
      w("nooit", "ноойт", "never", "хэзээ ч"),
      w("één keer per week", "ээн кээр пэр вээк", "once a week", "долоо хоногт нэг удаа"),
    ],
    examples: [
      ex("Ik ga vaak naar de bibliotheek.", "ик ха фаак наар дэ библиотээк", "Би номын сан руу байнга явдаг."),
      ex("Soms kijk ik een Nederlandse film.", "сомс кэйк ик эн нээдэрлантсэ филм", "Заримдаа би голланд кино үздэг."),
      ex("Hij is nooit te laat.", "хэй ис ноойт тэ лаат", "Тэр хэзээ ч хоцордоггүй."),
      ex("We eten één keer per week bij mijn ouders.", "вэ ээтэн ээн кээр пэр вээк бэй мэйн аудэрс", "Бид долоо хоногт нэг удаа эцэг эхийндээ хоол иддэг."),
    ],
    quiz: quiz([
      q("q1", bi("Correct:", "Зөв нь:"), [bi("Soms ik kijk een film.", "Soms ik kijk een film."), bi("Soms kijk ik een film.", "Soms kijk ik een film."), bi("Ik soms kijk een film.", "Ik soms kijk een film.")], 1),
      q("q2", bi("“Хааяа” is…", "“Хааяа” нь…"), [bi("af en toe", "af en toe"), bi("altijd", "altijd"), bi("nooit", "nooit")], 0),
      q("q3", bi("Hoe vaak sport je? – ___", "Hoe vaak sport je? – ___"), [bi("Om drie uur.", "Om drie uur."), bi("Drie jaar geleden.", "Drie jaar geleden."), bi("Drie keer per week.", "Drie keer per week.")], 2),
    ]),
  },
);

const vrijeAvond = lesson(
  "gesprek-een-vrije-avond",
  bi("Conversation: a free evening", "Яриа: чөлөөт орой"),
  bi("Decide what to do together; als (if).", "Хамт юу хийхээ шийдэх; als (хэрэв)."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Tim: Zullen we vanavond iets leuks doen?\nOyuna: Goed idee! Wat wil je doen?\nTim: Als het mooi weer is, kunnen we op een terras zitten.\nOyuna: Volgens de app gaat het vanavond regenen.\nTim: Dan gaan we naar de bioscoop. Er draait een nieuwe Nederlandse film.\nOyuna: Is het een komedie? Ik vind enge films niet leuk.\nTim: Ja, een komedie. Hij begint om half negen.\nOyuna: Prima. Als we eerst samen eten, betaal ik!\nTim: Afgesproken!",
          "Tim: Zullen we vanavond iets leuks doen? (Өнөө орой гоё юм хийх үү?)\nOyuna: Goed idee! Wat wil je doen? (Сайн санаа! Юу хиймээр байна?)\nTim: Als het mooi weer is, kunnen we op een terras zitten. (Цаг агаар сайхан бол кафены гадна сууж болно.)\nOyuna: Volgens de app gaat het vanavond regenen. (Аппын мэдээгээр өнөө орой бороо орно.)\nTim: Dan gaan we naar de bioscoop. Er draait een nieuwe Nederlandse film. (Тэгвэл кино театр явъя. Шинэ голланд кино гарч байгаа.)\nOyuna: Is het een komedie? Ik vind enge films niet leuk. (Инээдмийн кино юу? Би аймшгийн кинонд дургүй.)\nTim: Ja, een komedie. Hij begint om half negen. (Тийм, инээдмийн кино. Найман хагаст эхэлнэ.)\nOyuna: Prima. Als we eerst samen eten, betaal ik! (Сайн байна. Эхлээд хамт хоол идвэл би төлье!)\nTim: Afgesproken! (Тохирлоо!)",
        ),
      ),
      text(
        bi("als (if): verb to the end", "als (хэрэв): үйл үг төгсгөлд"),
        bi(
          "als starts a subordinate clause, so its verb goes to the end: als het mooi weer is. If the als-clause comes first, the main clause starts with its verb: Als het regent, gaan we naar de bioscoop. (verb – subject).",
          "als гишүүн өгүүлбэр эхлүүлдэг тул үйл үг нь төгсгөлд очно: als het mooi weer is (хэрэв цаг агаар сайхан бол). als-өгүүлбэр эхэнд орвол үндсэн өгүүлбэр үйл үгээр эхэлнэ: Als het regent, gaan we naar de bioscoop (Бороо орвол бид кино театр явна). (үйл үг – өгүүлэгдэхүүн).",
        ),
      ),
    ],
    vocabulary: [
      w("iets leuks", "ийтс лөөкс", "something fun", "гоё юм"),
      w("als", "алс", "if, when", "хэрэв, …бол"),
      w("het weer", "хэт вээр", "weather", "цаг агаар"),
      w("regenen", "рээхэнэн", "to rain", "бороо орох"),
      w("draaien", "драайэн", "to be showing (film)", "(кино) гарч байх"),
      w("de komedie", "дэ комээди", "comedy", "инээдмийн кино"),
      w("beginnen", "бэхиннэн", "to begin", "эхлэх"),
      w("Afgesproken!", "афхэспроокэн!", "Deal! Agreed!", "Тохирлоо!"),
    ],
    examples: [
      ex("Als het mooi weer is, gaan we fietsen.", "алс хэт моой вээр ис, хаан вэ фийтсэн", "Цаг агаар сайхан бол бид дугуй унана."),
      ex("Als het regent, blijven we thuis.", "алс хэт рээхэнт, блэйвэн вэ тойс", "Бороо орвол бид гэртээ байна."),
      ex("De film begint om half negen.", "дэ филм бэхинт ом халф нээхэн", "Кино найман хагаст эхэлнэ."),
      ex("Zullen we vanavond iets leuks doen?", "зюллэн вэ фанаавонт ийтс лөөкс дун?", "Өнөө орой гоё юм хийх үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Why don't they sit outside?", "Тэд яагаад гадаа суухгүй вэ?"), [bi("It's too cold", "Хэтэрхий хүйтэн"), bi("The café is closed", "Кафе хаалттай"), bi("It's going to rain", "Бороо орно")], 2),
      q("q2", bi("What kind of film is it?", "Ямар кино вэ?"), [bi("A comedy", "Инээдмийн"), bi("A horror film", "Аймшгийн"), bi("An action film", "Адал явдалт")], 0),
      q("q3", bi("Als het regent, ___ we thuis.", "Als het regent, ___ we thuis."), [bi("we blijven", "we blijven"), bi("blijven", "blijven"), bi("blijft", "blijft")], 1, bi("After an als-clause the main clause starts with the verb.", "als-өгүүлбэрийн дараа үндсэн өгүүлбэр үйл үгээр эхэлнэ.")),
      q("q4", bi("What time does the film start?", "Кино хэдэн цагт эхлэх вэ?"), [bi("9:30", "9:30"), bi("8:30", "8:30"), bi("8:00", "8:00")], 1),
    ]),
  },
);

/* ───────────── Module 9: Celebrations and traditions ───────────── */

const feestdagen = lesson(
  "feestdagen",
  bi("Holidays of the year", "Жилийн баярууд"),
  bi("Koningsdag, Sinterklaas, Christmas and New Year.", "Хааны өдөр, Синтерклаас, Христийн мэндэлсний баяр, шинэ жил."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("The Netherlands", "Нидерланд"),
        bi(
          "Koningsdag (King's Day, 27 April): everyone wears orange, there are street markets (de vrijmarkt) where people sell old things, and music everywhere.\nBevrijdingsdag (Liberation Day, 5 May): the end of the Second World War in the Netherlands is celebrated with festivals.\nSinterklaas (5 December): on pakjesavond families give presents with a poem (een gedicht), and eat pepernoten and chocolate letters.\nKerstmis (Christmas, 25–26 December): eerste en tweede kerstdag, often a family dinner.\nOud en Nieuw (31 December – 1 January): oliebollen and fireworks (vuurwerk) at midnight.",
          "Koningsdag (Хааны өдөр, 4-р сарын 27): бүгд улбар шар хувцасладаг, хүмүүс хуучин юмаа зардаг гудамжны зах (de vrijmarkt) болж, хаа сайгүй хөгжим эгшиглэнэ.\nBevrijdingsdag (Чөлөөлөлтийн өдөр, 5-р сарын 5): Нидерландад Дэлхийн хоёрдугаар дайн дууссаныг наадмаар тэмдэглэдэг.\nSinterklaas (12-р сарын 5): pakjesavond (бэлгийн орой)-д гэр бүлүүд шүлэгтэй (een gedicht) бэлэг өгч, pepernoten (жижиг амтат жигнэмэг), шоколадан үсэг иддэг.\nKerstmis (Христийн мэндэлсний баяр, 12-р сарын 25–26): eerste en tweede kerstdag (нэг, хоёр дахь өдөр), ихэвчлэн гэр бүлийн оройн зоог.\nOud en Nieuw (12-р сарын 31 – 1-р сарын 1): шөнө дунд oliebollen (тосонд шарсан боов), салют (vuurwerk).",
        ),
      ),
      text(
        bi("Belgium", "Бельги"),
        bi(
          "In Belgium Sinterklaas comes on the morning of 6 December, when children find their presents. The national holiday is 21 July (de nationale feestdag). Flanders also celebrates its own day on 11 July.",
          "Бельгид Синтерклаас 12-р сарын 6-ны өглөө ирдэг, хүүхдүүд тэр үед бэлгээ олдог. Үндэсний баяр нь 7-р сарын 21 (de nationale feestdag). Фламанд мөн 7-р сарын 11-нд өөрийн өдрийг тэмдэглэдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("de feestdag", "дэ фээстдах", "public holiday", "баярын өдөр"),
      w("Koningsdag", "коонингсдах", "King's Day", "Хааны өдөр"),
      w("oranje", "ораньэ", "orange", "улбар шар"),
      w("Sinterklaas", "синтэрклаас", "Saint Nicholas", "Синтерклаас"),
      w("het gedicht", "хэт хэдихт", "poem", "шүлэг"),
      w("Kerstmis", "кэрстмис", "Christmas", "Христийн мэндэлсний баяр"),
      w("Oud en Nieuw", "аут эн ниу", "New Year's Eve", "Шинэ жилийн үдэш"),
      w("het vuurwerk", "хэт фүүрвэрк", "fireworks", "салют"),
      w("vieren", "фийрэн", "to celebrate", "тэмдэглэх"),
    ],
    examples: [
      ex("Op Koningsdag draagt iedereen oranje.", "оп коонинхсдах драахт ийдэрээн ораньэ", "Хааны өдөр бүгд улбар шар өмсдөг."),
      ex("Met Sinterklaas schrijven we gedichten.", "мэт синтэрклаас схрэйвэн вэ хэдихтэн", "Синтерклаасын баяраар бид шүлэг бичдэг."),
      ex("Met Oud en Nieuw eten we oliebollen.", "мэт аут эн ниу ээтэн вэ оолийболлэн", "Шинэ жилийн үдэш бид олийболлэн иддэг."),
      ex("Hoe vieren jullie Tsagaan Sar?", "ху фийрэн юллиэ цагаан сар?", "Та нар Цагаан сарыг яаж тэмдэглэдэг вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("On King's Day people wear…", "Хааны өдөр хүмүүс ямар өнгө өмсдөг вэ?"), [bi("red", "улаан"), bi("orange", "улбар шар"), bi("blue", "цэнхэр")], 1),
      q("q2", bi("In the Netherlands pakjesavond is on…", "Нидерландад pakjesavond хэзээ вэ?"), [bi("5 December", "12-р сарын 5"), bi("25 December", "12-р сарын 25"), bi("27 April", "4-р сарын 27")], 0),
      q("q3", bi("What do people eat at Oud en Nieuw?", "Шинэ жилийн үдэш юу иддэг вэ?"), [bi("pepernoten", "pepernoten"), bi("stamppot", "stamppot"), bi("oliebollen", "oliebollen")], 2),
      q("q4", bi("Belgium's national holiday is…", "Бельгийн үндэсний баяр…"), [bi("5 May", "5-р сарын 5"), bi("11 July", "7-р сарын 11"), bi("21 July", "7-р сарын 21")], 2),
    ]),
  },
);

const verjaardag = lesson(
  "verjaardag-en-felicitaties",
  bi("Birthdays and congratulations", "Төрсөн өдөр, баяр хүргэх"),
  bi("Wish someone well.", "Сайн сайхныг ерөөх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Gefeliciteerd!", "Gefeliciteerd! Баяр хүргэе!"),
        bi(
          "Ik ben morgen jarig (It's my birthday tomorrow). Hoe oud word je? – Ik word dertig.\nHartelijk gefeliciteerd met je verjaardag! (Happy birthday!) In Flanders you also hear: Gelukkige verjaardag!\nA Dutch custom: at a birthday party you congratulate not only the birthday person but also the family: Gefeliciteerd met je zoon! Gefeliciteerd met je moeder!\nOther wishes: Fijne feestdagen! (Happy holidays) Prettige kerstdagen! Gelukkig nieuwjaar! Veel succes! (Good luck) Beterschap! (Get well soon)",
          "Ik ben morgen jarig (Маргааш миний төрсөн өдөр). Hoe oud word je? (Чи хэдэн нас хүрэх вэ?) – Ik word dertig (Би гучин нас хүрнэ).\nHartelijk gefeliciteerd met je verjaardag! (Төрсөн өдрийн мэнд хүргэе!) Фламандад мөн: Gelukkige verjaardag!\nГолландын заншил: төрсөн өдрийн үдэшлэгт зөвхөн төрсөн өдөртэй хүнд биш, гэр бүлийнхэнд нь ч баяр хүргэдэг: Gefeliciteerd met je zoon! (Хүүгийн чинь төрсөн өдрийн баяр хүргэе!) Gefeliciteerd met je moeder!\nБусад ерөөл: Fijne feestdagen! (Баярын мэнд!) Prettige kerstdagen! (Христийн мэндэлсний баярын мэнд!) Gelukkig nieuwjaar! (Шинэ оны мэнд!) Veel succes! (Амжилт хүсье!) Beterschap! (Хурдан эдгээрэй!)",
        ),
      ),
      note(bi("At a Dutch birthday guests often sit in a circle (de kring) and get coffee with cake. Arriving, you shake hands with everyone and say “Gefeliciteerd!”.", "Голландын төрсөн өдөрт зочид ихэвчлэн дугуйран (de kring) сууж, бялуутай кофе уудаг. Ирэхдээ хүн бүртэй гар барьж “Gefeliciteerd!” гэнэ.")),
    ],
    vocabulary: [
      w("jarig zijn", "яарих зэйн", "to have a birthday", "төрсөн өдөртэй байх"),
      w("de verjaardag", "дэ фэрьяардах", "birthday", "төрсөн өдөр"),
      w("Gefeliciteerd!", "хэфэлисийтээрт!", "Congratulations!", "Баяр хүргэе!"),
      w("Hoe oud word je?", "ху аут ворт е?", "How old are you turning?", "Хэдэн нас хүрэх вэ?"),
      w("Veel succes!", "фээл суксэс!", "Good luck!", "Амжилт хүсье!"),
      w("Beterschap!", "бээтэрсхап!", "Get well soon!", "Хурдан эдгээрэй!"),
      w("Gelukkig nieuwjaar!", "хэлюккэх ниуяар!", "Happy New Year!", "Шинэ оны мэнд!"),
      w("de taart", "дэ таарт", "cake", "бялуу"),
    ],
    examples: [
      ex("Hartelijk gefeliciteerd met je verjaardag!", "хартэлэк хэфэлисийтээрт мэт е фэрьяардах!", "Төрсөн өдрийн мэнд хүргэе!"),
      ex("Mijn dochter is vandaag jarig.", "мэйн дохтэр ис фандаах яарих", "Өнөөдөр миний охины төрсөн өдөр."),
      ex("Gefeliciteerd met je zoon!", "хэфэлисийтээрт мэт е зоон!", "Хүүгийн чинь төрсөн өдрийн баяр хүргэе!"),
      ex("Ik word volgende week veertig.", "ик ворт фолхэндэ вээк фээртэх", "Би ирэх долоо хоногт дөчин нас хүрнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Someone is ill. You say…", "Хэн нэгэн өвчтэй байна. Та юу гэх вэ?"), [bi("Gefeliciteerd!", "Gefeliciteerd!"), bi("Veel succes!", "Veel succes!"), bi("Beterschap!", "Beterschap!")], 2),
      q("q2", bi("“Ik ben jarig” means…", "“Ik ben jarig” гэдэг нь…"), [bi("It's my birthday", "Миний төрсөн өдөр"), bi("I'm old", "Би хөгшин"), bi("I'm young", "Би залуу")], 0),
      q("q3", bi("Ik ___ morgen dertig. (turn thirty)", "Ik ___ morgen dertig. (гучин нас хүрэх)"), [bi("ben", "ben"), bi("word", "word"), bi("heb", "heb")], 1),
    ]),
  },
);

const uitnodigingen = lesson(
  "uitnodigingen",
  bi("Invitations", "Урилга"),
  bi("Invite, accept and decline.", "Урих, зөвшөөрөх, татгалзах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("An invitation", "Урилга"),
        bi(
          "Lieve Saran,\nIk word dertig en dat wil ik graag vieren! Ik nodig je uit voor mijn feest op zaterdag 14 juni vanaf 20.00 uur, Kerkstraat 12 in Gent. Laat je even weten of je komt?\nGroetjes, Lien\n\nuitnodigen (to invite) is separable: Ik nodig je uit. Ik heb je uitgenodigd.\nLaat je weten of je komt? = Will you let me know if you're coming? (of = whether, also verb to the end).",
          "Lieve Saran, (Хайрт Саран,)\nIk word dertig en dat wil ik graag vieren! (Би гучин нас хүрэх гэж байгаа, үүнийгээ тэмдэглэмээр байна!) Ik nodig je uit voor mijn feest op zaterdag 14 juni vanaf 20.00 uur, Kerkstraat 12 in Gent. (Чамайг 6-р сарын 14, бямба гарагийн 20.00 цагаас Гент хотын Керкстраат 12-т болох үдэшлэгтээ урьж байна.) Laat je even weten of je komt? (Ирэх эсэхээ мэдэгдээрэй?)\nGroetjes, Lien (Мэнд хүргэе, Лийн)\n\nuitnodigen (урих) салдаг: Ik nodig je uit (Би чамайг урьж байна). Ik heb je uitgenodigd (Би чамайг урьсан).\nLaat je weten of je komt? = Ирэх эсэхээ мэдэгдэх үү? (of = эсэх, мөн үйл үг төгсгөлд).",
        ),
      ),
      text(
        bi("Answering", "Хариулах"),
        bi(
          "Yes: Bedankt voor de uitnodiging! Ik kom graag. Zal ik iets meenemen? (meenemen = to bring along, separable: Ik neem een taart mee.)\nNo: Wat jammer, ik kan helaas niet, omdat ik die dag moet werken. Ik wens je een heel fijn feest!",
          "Тийм: Bedankt voor de uitnodiging! Ik kom graag (Урилгад баярлалаа! Би дуртай ирнэ). Zal ik iets meenemen? (Юм авчрах уу?) (meenemen = авч ирэх, салдаг: Ik neem een taart mee – Би бялуу авчирна.)\nҮгүй: Wat jammer, ik kan helaas niet, omdat ik die dag moet werken (Ямар харамсалтай вэ, тэр өдөр ажиллах ёстой учраас харамсалтай нь ирж чадахгүй нь). Ik wens je een heel fijn feest! (Сайхан үдэшлэг болоосой!)",
        ),
      ),
    ],
    vocabulary: [
      w("uitnodigen", "ойтноодэхэн", "to invite", "урих"),
      w("de uitnodiging", "дэ ойтноодэхинх", "invitation", "урилга"),
      w("het feest", "хэт фээст", "party", "үдэшлэг, баяр"),
      w("laten weten", "лаатэн вээтэн", "to let know", "мэдэгдэх"),
      w("meenemen", "мээнээмэн", "to bring along", "авч ирэх"),
      w("Wat jammer!", "ват яммэр!", "What a pity!", "Ямар харамсалтай!"),
      w("wensen", "вэнсэн", "to wish", "ерөөх, хүсэх"),
      w("Groetjes", "хрутьес", "Greetings (informal)", "Мэнд хүргэе"),
    ],
    examples: [
      ex("Ik nodig je uit voor mijn feest.", "ик ноодэх е ойт фоор мэйн фээст", "Би чамайг үдэшлэгтээ урьж байна."),
      ex("Bedankt voor de uitnodiging, ik kom graag!", "бэданкт фоор дэ ойтноодэхинх, ик ком храах!", "Урилгад баярлалаа, би дуртай ирнэ!"),
      ex("Zal ik iets meenemen?", "зал ик ийтс мээнээмэн?", "Юм авчрах уу?"),
      ex("Ik kan helaas niet, omdat ik moet werken.", "ик кан хэлаас нийт, омдат ик мут вэркэн", "Ажиллах ёстой учраас харамсалтай нь ирж чадахгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Ik ___ je ___ voor mijn feest. (uitnodigen)", "Ik ___ je ___ voor mijn feest. (uitnodigen)"), [bi("uitnodig … –", "uitnodig … –"), bi("nodig … uit", "nodig … uit"), bi("uit … nodig", "uit … nodig")], 1),
      q("q2", bi("Lien's party is in…", "Лийний үдэшлэг хаана болох вэ?"), [bi("Ghent", "Гент"), bi("Bruges", "Брюгге"), bi("Utrecht", "Утрехт")], 0),
      q("q3", bi("Declining politely:", "Эелдгээр татгалзах:"), [bi("Ik kom graag!", "Ik kom graag!"), bi("Zal ik iets meenemen?", "Zal ik iets meenemen?"), bi("Wat jammer, ik kan helaas niet.", "Wat jammer, ik kan helaas niet.")], 2),
    ]),
  },
);

const feestEten = lesson(
  "feestelijk-eten",
  bi("Food for celebrations", "Баярын хоол"),
  bi("Traditional Dutch and Belgian treats.", "Голланд, Бельгийн уламжлалт амттан."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Treats through the year", "Жилийн турш идэх амттан"),
        bi(
          "Sinterklaas: pepernoten and kruidnoten (small spiced biscuits), speculaas (spiced biscuit; in Belgium speculoos), a chocolate letter with your initial.\nOud en Nieuw: oliebollen (deep-fried dough balls with powdered sugar) and appelflappen (apple turnovers).\nA new baby: beschuit met muisjes (rusk with sugared aniseed: pink/white for a girl, blue/white for a boy).\nBirthdays: taart (cake) or gebak (pastries) with coffee.\nChristmas: many families do gourmetten: everyone cooks small pieces of meat and vegetables on a hot plate at the table.",
          "Синтерклаас: pepernoten, kruidnoten (амтлагчтай жижиг жигнэмэг), speculaas (амтлагчтай жигнэмэг; Бельгид speculoos), нэрийн эхний үсэг бүхий шоколадан үсэг.\nШинэ жилийн үдэш: oliebollen (нунтаг элсэн чихэр цацсан, тосонд шарсан бөөрөнхий боов), appelflappen (алимтай боов).\nНялх хүүхэд төрөхөд: beschuit met muisjes (чихэрт анисаар хучсан хатаасан талх: охинд ягаан/цагаан, хүүд цэнхэр/цагаан).\nТөрсөн өдөр: кофетэй taart (бялуу) эсвэл gebak (нарийн боов).\nХристийн мэндэлсний баяр: олон гэр бүл gourmetten хийдэг: ширээн дээрх халуун хавтан дээр хүн бүр жижиг мах, ногоо шардаг.",
        ),
      ),
    ],
    vocabulary: [
      w("de oliebol", "дэ оолийбол", "deep-fried dough ball", "тосонд шарсан боов"),
      w("de pepernoten", "дэ пээпэрноотэн", "small spiced biscuits", "жижиг амтат жигнэмэг"),
      w("de speculaas", "дэ спээкюлаас", "spiced biscuit", "амтлагчтай жигнэмэг"),
      w("de chocoladeletter", "дэ шоколаадэлэттэр", "chocolate letter", "шоколадан үсэг"),
      w("het gebak", "хэт хэбак", "pastries", "нарийн боов"),
      w("de taart", "дэ таарт", "cake, tart", "бялуу"),
      w("lekker", "лэккэр", "tasty", "амттай"),
      w("traditioneel", "традисьонээл", "traditional", "уламжлалт"),
    ],
    examples: [
      ex("Oliebollen zijn erg lekker met poedersuiker.", "оолийболлэн зэйн эрх лэккэр мэт пудэрсойкэр", "Олийболлэн нунтаг элсэн чихэртэй их амттай."),
      ex("Met Sinterklaas krijg ik een chocoladeletter.", "мэт синтэрклаас крэйх ик эн шоколаадэлэттэр", "Синтерклаасын баяраар би шоколадан үсэг авдаг."),
      ex("Wil je een stuk taart?", "вил е эн стюк таарт?", "Бялуу нэг зүсэм идэх үү?"),
      ex("Wat is een traditioneel Mongools gerecht?", "ват ис эн традисьонээл монхоолс хэрэхт?", "Монголын уламжлалт хоол юу вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Oliebollen are eaten at…", "Олийболлэн хэзээ иддэг вэ?"), [bi("New Year's Eve", "Шинэ жилийн үдэш"), bi("King's Day", "Хааны өдөр"), bi("Easter", "Улаан өндөгний баяр")], 0),
      q("q2", bi("Beschuit met muisjes celebrates…", "Beschuit met muisjes юуг тэмдэглэдэг вэ?"), [bi("a wedding", "хурим"), bi("a birthday", "төрсөн өдөр"), bi("a new baby", "хүүхэд төрөх")], 2),
      q("q3", bi("A chocolate letter belongs to…", "Шоколадан үсэг ямар баярт хамаарах вэ?"), [bi("Christmas", "Христийн мэндэлсний баяр"), bi("Sinterklaas", "Синтерклаас"), bi("King's Day", "Хааны өдөр")], 1),
    ]),
  },
);

const opEenFeest = lesson(
  "gesprek-op-een-feest",
  bi("Conversation: at a party", "Яриа: үдэшлэгт"),
  bi("Small talk and thanks.", "Энгийн яриа, талархал."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Saran: Hoi Lien, gefeliciteerd! Dit is voor jou.\nLien: Wat leuk, dank je wel! Kom binnen. Ken je mijn broer Pieter al?\nSaran: Nee, nog niet. Hoi Pieter, ik ben Saran. Gefeliciteerd met je zus!\nPieter: Dank je! Hoe ken jij Lien?\nSaran: We zitten samen op Nederlandse les. Ik kom uit Mongolië.\nPieter: O, echt? Daar wil ik graag een keer naartoe. Is het er erg koud?\nSaran: In de winter wel, maar de zomer is prachtig.\n…\nSaran: Ik ga ervandoor. Lien, bedankt voor de uitnodiging, het was heel gezellig!\nLien: Leuk dat je er was! Kom goed thuis.",
          "Saran: Hoi Lien, gefeliciteerd! Dit is voor jou. (Сайн уу Лийн, баяр хүргэе! Энэ чамд.)\nLien: Wat leuk, dank je wel! Kom binnen. Ken je mijn broer Pieter al? (Ямар гоё, баярлалаа! Ор ор. Миний ах Питерийг таних уу?)\nSaran: Nee, nog niet. Hoi Pieter, ik ben Saran. Gefeliciteerd met je zus! (Үгүй ээ, хараахан. Сайн уу Питер, би Саран. Эгчийн чинь төрсөн өдрийн баяр хүргэе!)\nPieter: Dank je! Hoe ken jij Lien? (Баярлалаа! Чи Лийнийг яаж таних вэ?)\nSaran: We zitten samen op Nederlandse les. Ik kom uit Mongolië. (Бид хамт голланд хэлний хичээлд суудаг. Би Монголоос ирсэн.)\nPieter: O, echt? Daar wil ik graag een keer naartoe. Is het er erg koud? (Үнэн үү? Тийшээ нэг очмоор байна. Тэнд их хүйтэн үү?)\nSaran: In de winter wel, maar de zomer is prachtig. (Өвөл хүйтэн, гэхдээ зун нь гайхамшигтай.)\n…\nSaran: Ik ga ervandoor. Lien, bedankt voor de uitnodiging, het was heel gezellig! (Би явлаа. Лийн, урилгад баярлалаа, их сайхан байлаа!)\nLien: Leuk dat je er was! Kom goed thuis. (Ирсэнд чинь баяртай байна! Сайн хүрээрэй.)",
        ),
      ),
      note(bi("Kom goed thuis = Get home safely, a typical goodbye after a visit. Ik ga ervandoor = I'm off.", "Kom goed thuis = Гэртээ сайн хүрээрэй, зочилсны дараах ердийн салах үг. Ik ga ervandoor = Би явлаа.")),
    ],
    vocabulary: [
      w("kennen", "кэннэн", "to know (a person)", "(хүн) таних"),
      w("de broer", "дэ брур", "brother", "ах, дүү (эрэгтэй)"),
      w("de zus", "дэ зюс", "sister", "эгч, дүү (эмэгтэй)"),
      w("echt?", "эхт?", "really?", "үнэн үү?"),
      w("prachtig", "прахтэх", "beautiful, wonderful", "гайхамшигтай"),
      w("Ik ga ervandoor.", "ик ха эрфандоор", "I'm off.", "Би явлаа."),
      w("Kom goed thuis!", "ком хут тойс!", "Get home safely!", "Сайн хүрээрэй!"),
      w("Het was gezellig.", "хэт вас хэзэллэх", "It was lovely.", "Их сайхан байлаа."),
    ],
    examples: [
      ex("Ken je mijn broer al?", "кэн е мэйн брур ал?", "Чи миний ахыг таних уу?"),
      ex("Gefeliciteerd met je zus!", "хэфэлисийтээрт мэт е зюс!", "Эгчийн чинь төрсөн өдрийн баяр хүргэе!"),
      ex("Bedankt voor de uitnodiging, het was heel gezellig!", "бэданкт фоор дэ ойтноодэхинх, хэт вас хээл хэзэллэх!", "Урилгад баярлалаа, их сайхан байлаа!"),
      ex("Kom goed thuis!", "ком хут тойс!", "Гэртээ сайн хүрээрэй!"),
    ],
    quiz: quiz([
      q("q1", bi("Who is Pieter?", "Питер хэн бэ?"), [bi("Lien's colleague", "Лийний хамт ажиллагч"), bi("Saran's teacher", "Сарангийн багш"), bi("Lien's brother", "Лийний ах")], 2),
      q("q2", bi("How do Saran and Lien know each other?", "Саран, Лийн хоёр бие биеэ яаж таних вэ?"), [bi("From Dutch class", "Голланд хэлний хичээлээс"), bi("From work", "Ажлаас"), bi("They are neighbours", "Хөршүүд")], 0),
      q("q3", bi("“Kom goed thuis” means…", "“Kom goed thuis” гэдэг нь…"), [bi("Come to my house", "Манайд ир"), bi("Get home safely", "Гэртээ сайн хүрээрэй"), bi("Stay at home", "Гэртээ бай")], 1),
      q("q4", bi("Saran says to Pieter “Gefeliciteerd met je zus!” because…", "Саран Питерт яагаад “Gefeliciteerd met je zus!” гэсэн бэ?"), [bi("it's Pieter's birthday", "Питерийн төрсөн өдөр"), bi("in NL you congratulate the family too", "Голландад гэр бүлийнхэнд нь ч баяр хүргэдэг"), bi("Pieter got married", "Питер гэрлэсэн")], 1),
    ]),
  },
);

/* ───────────── Module 10: Review and A2 assessment ───────────── */

const herhalingGrammatica = lesson(
  "review-grammar",
  bi("Review: grammar", "Давтлага: дүрэм"),
  bi("All the grammar of A2 on one page.", "A2-ын бүх дүрэм нэг дор."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verbs and tenses", "Үйл үг ба цаг"),
        bi(
          "Perfect: hebben/zijn + participle at the end: Ik heb gewerkt. Ik ben gegaan.\nFuture: gaan + infinitive (Ik ga verhuizen), zullen for promises (Ik zal je helpen).\nModals + infinitive at the end: Ik kan / mag / moet / wil morgen werken. Polite: Ik zou graag … willen.\nSeparable verbs: Ik stap over. Ik ben overgestapt. Je moet overstappen.\nReflexive verbs: ik voel me, hij voelt zich, wij voelen ons.\nImperative: the stem: Ga zitten! Polite: Gaat u zitten.",
          "Perfectum: hebben/zijn + participle төгсгөлд: Ik heb gewerkt. Ik ben gegaan.\nИрээдүй: gaan + үндсэн хэлбэр (Ik ga verhuizen), амлалтад zullen (Ik zal je helpen).\nМодаль + үндсэн хэлбэр төгсгөлд: Ik kan / mag / moet / wil morgen werken. Эелдэг: Ik zou graag … willen.\nСалдаг үйл үг: Ik stap over. Ik ben overgestapt. Je moet overstappen.\nӨөрийн үйл үг: ik voel me, hij voelt zich, wij voelen ons.\nЗахирах хэлбэр: язгуур: Ga zitten! Эелдэг: Gaat u zitten.",
        ),
      ),
      text(
        bi("Words and sentences", "Үг ба өгүүлбэр"),
        bi(
          "Adjective -e: de rode jas, een rode jas, het rode overhemd, but een rood overhemd.\nComparison: groot – groter – grootst; goed – beter – best; duurder dan; even duur als.\ner is / er zijn: Er is een tuin. Er zijn twee kamers.\nObject pronouns: me/mij, je/jou, hem, haar, ons, jullie, ze/hen.\nSubordinate clauses with omdat, dat, als, of: verb at the end: …omdat ik ziek ben. Ik denk dat het regent. Als het regent, blijf ik thuis.",
          "Тэмдэг нэрийн -e: de rode jas, een rode jas, het rode overhemd, харин een rood overhemd.\nХарьцуулалт: groot – groter – grootst; goed – beter – best; duurder dan; even duur als.\ner is / er zijn: Er is een tuin. Er zijn twee kamers.\nТусагдахуун төлөөний үг: me/mij, je/jou, hem, haar, ons, jullie, ze/hen.\nomdat, dat, als, of-той гишүүн өгүүлбэр: үйл үг төгсгөлд: …omdat ik ziek ben. Ik denk dat het regent. Als het regent, blijf ik thuis.",
        ),
      ),
    ],
    vocabulary: [
      w("omdat", "омдат", "because", "учраас"),
      w("dat", "дат", "that", "…гэж"),
      w("als", "алс", "if, when", "хэрэв, …бол"),
      w("of", "оф", "whether; or", "эсэх; эсвэл"),
      w("zullen", "зюллэн", "will, shall", "…нэ (ирээдүй)"),
      w("zich", "зих", "himself, herself, themselves", "өөрийгөө"),
    ],
    examples: [
      ex("Ik ben niet gekomen, omdat ik ziek was.", "ик бэн нийт хэкоомэн, омдат ик зийк вас", "Би өвчтэй байсан учраас ирээгүй."),
      ex("Morgen ga ik een nieuwe fiets kopen.", "морхэн ха ик эн ниуэ фийтс коопэн", "Маргааш би шинэ дугуй авна."),
      ex("Als je wilt, kun je bij ons eten.", "алс е вилт, кюн е бэй онс ээтэн", "Хүсвэл манайд хоол идэж болно."),
      ex("Deze kamer is groter dan mijn oude kamer.", "дээзэ каамэр ис хроотэр дан мэйн аудэ каамэр", "Энэ өрөө миний хуучин өрөөнөөс том."),
    ],
    quiz: quiz([
      q("q1", bi("Ik blijf thuis, omdat ik ___.", "Ik blijf thuis, omdat ik ___."), [bi("ben moe", "ben moe"), bi("moe ben", "moe ben"), bi("moe is", "moe is")], 1),
      q("q2", bi("een ___ huis (groot)", "een ___ huis (groot)"), [bi("groot", "groot"), bi("grote", "grote"), bi("groter", "groter")], 0, bi("het huis + een: no -e.", "het huis + een: -e авахгүй.")),
      q("q3", bi("Ik ___ morgen om zes uur ___. (opstaan)", "Ik ___ morgen om zes uur ___. (opstaan)"), [bi("opsta … –", "opsta … –"), bi("ga … opstaan", "ga … opstaan"), bi("sta … op", "sta … op")], 2, bi("Both “sta … op” and “ga … opstaan” are possible Dutch, but only “sta … op” fits the gaps.", "“sta … op”, “ga … opstaan” хоёулаа боломжтой, гэхдээ хоосон зайд зөвхөн “sta … op” таарна.")),
      q("q4", bi("Hij voelt ___ niet lekker.", "Hij voelt ___ niet lekker."), [bi("zich", "zich"), bi("hem", "hem"), bi("ons", "ons")], 0),
    ]),
  },
);

const herhalingWoorden = lesson(
  "review-vocabulary",
  bi("Review: vocabulary", "Давтлага: үгсийн сан"),
  bi("The key words of the level.", "Түвшний гол үгс."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Words by theme", "Сэдвээр нь"),
        bi(
          "Time: gisteren, morgen, volgende week, twee dagen geleden, straks.\nShopping: de maat, passen, ruilen, pinnen, de bon, de aanbieding.\nHealth: de huisarts, de apotheek, hoofdpijn, koorts, Beterschap!\nTravel: het spoor, een retourtje, overstappen, vertraging, rechtdoor.\nHome: de huur, de borg, opruimen, de afwas doen.\nWork and study: de collega, de vergadering, de opleiding, slagen.\nFree time: graag, liever, vaak, soms, nooit.\nCelebrations: jarig, Gefeliciteerd!, de uitnodiging, gezellig.",
          "Цаг: gisteren (өчигдөр), morgen (маргааш), volgende week (ирэх долоо хоног), twee dagen geleden (хоёр өдрийн өмнө), straks (удахгүй).\nДэлгүүр: de maat (хэмжээ), passen (өмсөж үзэх), ruilen (солих), pinnen (картаар төлөх), de bon (баримт), de aanbieding (хямдрал).\nЭрүүл мэнд: de huisarts (өрхийн эмч), de apotheek (эмийн сан), hoofdpijn (толгойн өвчин), koorts (халуурах), Beterschap! (Хурдан эдгээрэй!)\nАялал: het spoor (тавцан), een retourtje (хоёр талын тасалбар), overstappen (шилжиж суух), vertraging (хоцрол), rechtdoor (чигээрээ).\nГэр: de huur (түрээс), de borg (барьцаа), opruimen (эмхлэх), de afwas doen (аяга таваг угаах).\nАжил, сургууль: de collega, de vergadering (хурал), de opleiding (сургалт), slagen (тэнцэх).\nЧөлөөт цаг: graag, liever, vaak (байнга), soms (заримдаа), nooit (хэзээ ч).\nБаяр: jarig (төрсөн өдөртэй), Gefeliciteerd! (Баяр хүргэе!), de uitnodiging (урилга), gezellig (тухтай, сайхан).",
        ),
      ),
      note(bi("Tip: make flashcards with de or het on the front of every noun. Saying the article out loud helps you remember it.", "Зөвлөгөө: нэр үг бүрийн урд талд de эсвэл het бичсэн карт хий. Артиклийг чангаар хэлэх нь санахад тусалдаг.")),
    ],
    vocabulary: [
      w("de aanbieding", "дэ аанбийдинх", "special offer", "хямдрал"),
      w("de huisarts", "дэ хойсарц", "family doctor", "өрхийн эмч"),
      w("overstappen", "оовэрстаппэн", "to change (trains)", "шилжиж суух"),
      w("de huur", "дэ хүүр", "rent", "түрээс"),
      w("de vergadering", "дэ фэрхаадэринх", "meeting", "хурал"),
      w("gezellig", "хэзэллэх", "cosy, pleasant", "тухтай, сайхан"),
      w("Beterschap!", "бээтэрсхап!", "Get well soon!", "Хурдан эдгээрэй!"),
      w("de uitnodiging", "дэ ойтноодэхинх", "invitation", "урилга"),
    ],
    examples: [
      ex("De broek is in de aanbieding.", "дэ брук ис ин дэ аанбийдинх", "Өмд хямдралтай байна."),
      ex("Ik moet in Utrecht overstappen.", "ик мут ин ютрэхт оовэрстаппэн", "Би Утрехтэд шилжиж суух ёстой."),
      ex("De huur is inclusief gas, water en licht.", "дэ хүүр ис инклюзийф хас, ваатэр эн лихт", "Түрээсэнд хий, ус, цахилгаан орсон."),
      ex("Het was een gezellige avond.", "хэт вас эн хэзэллэхэ аавонт", "Сайхан орой байлаа."),
    ],
    quiz: quiz([
      q("q1", bi("Which word belongs to travel?", "Аль үг аялалд хамаарах вэ?"), [bi("de borg", "de borg"), bi("het spoor", "het spoor"), bi("de kassa", "de kassa")], 1),
      q("q2", bi("“de aanbieding” means…", "“de aanbieding” гэдэг нь…"), [bi("special offer", "хямдрал"), bi("receipt", "баримт"), bi("fitting room", "өмсөж үзэх өрөө")], 0),
      q("q3", bi("“Хурдан эдгээрэй!” is…", "“Хурдан эдгээрэй!” нь…"), [bi("Gefeliciteerd!", "Gefeliciteerd!"), bi("Veel succes!", "Veel succes!"), bi("Beterschap!", "Beterschap!")], 2),
      q("q4", bi("Which word does NOT belong with home?", "Аль үг гэрт хамааралгүй вэ?"), [bi("de huur", "de huur"), bi("opruimen", "opruimen"), bi("het retourtje", "het retourtje")], 2),
    ]),
  },
);

const luisteren = lesson(
  "listening-practice",
  bi("Listening practice", "Сонсгол"),
  bi("Short dialogues with questions.", "Богино яриа, асуулттай."),
  {
    minutes: 16,
    blocks: [
      note(bi("Read each dialogue aloud, or ask a Dutch speaker to read it to you, then answer the questions without looking back.", "Яриа бүрийг чангаар уншаарай, эсвэл голланд хэлтэй хүнээр уншуулаарай, дараа нь эргэж харалгүйгээр асуултад хариулаарай.")),
      text(
        bi("Dialogue 1: at the station", "Яриа 1: буудал дээр"),
        bi(
          "A: Pardon, gaat deze trein naar Den Haag?\nB: Nee, deze gaat naar Rotterdam. De trein naar Den Haag vertrekt om kwart over drie van spoor 7.\nA: Moet ik overstappen?\nB: Nee, die trein gaat direct.",
          "A: Pardon, gaat deze trein naar Den Haag? (Уучлаарай, энэ галт тэрэг Гааг руу явах уу?)\nB: Nee, deze gaat naar Rotterdam. De trein naar Den Haag vertrekt om kwart over drie van spoor 7. (Үгүй, энэ Роттердам руу явна. Гааг руу явах галт тэрэг гурван цаг арван таван минутад 7-р тавцангаас хөдөлнө.)\nA: Moet ik overstappen? (Шилжиж суух хэрэгтэй юу?)\nB: Nee, die trein gaat direct. (Үгүй, тэр шууд явна.)",
        ),
      ),
      text(
        bi("Dialogue 2: on the phone", "Яриа 2: утсаар"),
        bi(
          "A: Huisartsenpraktijk De Linde, goedemorgen.\nB: Goedemorgen, met Batbayar. Ik wil graag een afspraak maken. Mijn dochter heeft al twee dagen koorts.\nA: Kunt u vanmiddag om half drie komen?\nB: Ja, dat komt goed uit. Dank u wel.",
          "A: Huisartsenpraktijk De Linde, goedemorgen. (Де Линде өрхийн эмнэлэг, өглөөний мэнд.)\nB: Goedemorgen, met Batbayar. Ik wil graag een afspraak maken. Mijn dochter heeft al twee dagen koorts. (Өглөөний мэнд, Батбаяр байна. Цаг авмаар байна. Охин маань хоёр хоног халуурч байна.)\nA: Kunt u vanmiddag om half drie komen? (Өнөөдөр үдээс хойш хоёр хагаст ирж чадах уу?)\nB: Ja, dat komt goed uit. Dank u wel. (Тийм, яг тохирч байна. Баярлалаа.)",
        ),
      ),
    ],
    vocabulary: [
      w("direct", "дирэкт", "direct(ly)", "шууд"),
      w("kwart over drie", "кварт оовэр дрий", "quarter past three", "гурван цаг арван таван минут"),
      w("met (on the phone)", "мэт", "this is … speaking", "(утсаар) … байна"),
      w("vanmiddag", "фанмиддах", "this afternoon", "өнөөдөр үдээс хойш"),
      w("de praktijk", "дэ практэйк", "practice (doctor's)", "эмнэлэг (эмчийн)"),
      w("al twee dagen", "ал твээ даахэн", "for two days already", "аль хэдийн хоёр хоног"),
    ],
    examples: [
      ex("Gaat deze trein naar Den Haag?", "хаат дээзэ трэйн наар дэн хаах?", "Энэ галт тэрэг Гааг руу явах уу?"),
      ex("Goedemorgen, met Batbayar.", "худэморхэн, мэт батбаяр", "Өглөөний мэнд, Батбаяр байна."),
      ex("Kunt u vanmiddag komen?", "кюнт ю фанмиддах коомэн?", "Та өнөөдөр үдээс хойш ирж чадах уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Dialogue 1: when does the train to The Hague leave?", "Яриа 1: Гааг руу явах галт тэрэг хэзээ хөдлөх вэ?"), [bi("3:15", "3:15"), bi("3:45", "3:45"), bi("2:30", "2:30")], 0),
      q("q2", bi("Dialogue 1: does the traveller have to change?", "Яриа 1: зорчигч шилжиж суух хэрэгтэй юу?"), [bi("Yes, in Rotterdam", "Тийм, Роттердамд"), bi("Yes, in Leiden", "Тийм, Лейденд"), bi("No", "Үгүй")], 2),
      q("q3", bi("Dialogue 2: who is ill?", "Яриа 2: хэн өвчтэй вэ?"), [bi("Batbayar", "Батбаяр"), bi("His daughter", "Түүний охин"), bi("His wife", "Түүний эхнэр")], 1),
      q("q4", bi("Dialogue 2: when is the appointment?", "Яриа 2: цаг хэзээ вэ?"), [bi("Tomorrow at 2:30", "Маргааш 2:30-д"), bi("This afternoon at 3:30", "Өнөөдөр 3:30-д"), bi("This afternoon at 2:30", "Өнөөдөр 2:30-д")], 2),
    ]),
  },
);

const lezen = lesson(
  "reading-practice",
  bi("Reading practice", "Уншлага"),
  bi("Short texts with questions.", "Богино бичвэр, асуулттай."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Text 1: an email", "Бичвэр 1: имэйл"),
        bi(
          "Hoi Anu,\nHoe gaat het met je? Met mij gaat het goed. Ik woon nu in een nieuw appartement in Arnhem. Het is groter dan mijn oude huis: er zijn twee slaapkamers en er is een balkon. De huur is wel duurder, maar ik werk nu fulltime in een ziekenhuis, dus dat is geen probleem.\nVolgende maand ga ik een feestje geven. Ik hoop dat je kunt komen! Je kunt bij mij slapen, want ik heb nu een logeerkamer.\nGroetjes, Narantsetseg",
          "Hoi Anu, (Сайн уу Ану,)\nHoe gaat het met je? Met mij gaat het goed. (Сайн байна уу? Би сайн байна.) Ik woon nu in een nieuw appartement in Arnhem. (Одоо Арнхемд шинэ байранд амьдарч байна.) Het is groter dan mijn oude huis: er zijn twee slaapkamers en er is een balkon. (Хуучин байрнаас маань том: хоёр унтлагын өрөө, тагттай.) De huur is wel duurder, maar ik werk nu fulltime in een ziekenhuis, dus dat is geen probleem. (Түрээс нь илүү үнэтэй ч одоо эмнэлэгт бүтэн цагаар ажилладаг болохоор асуудалгүй.)\nVolgende maand ga ik een feestje geven. Ik hoop dat je kunt komen! (Ирэх сард үдэшлэг хийнэ. Чамайг ирж чадна гэж найдаж байна!) Je kunt bij mij slapen, want ik heb nu een logeerkamer. (Манайд хоноглож болно, одоо зочны өрөөтэй болсон.)\nGroetjes, Narantsetseg (Мэнд хүргэе, Наранцэцэг)",
        ),
      ),
      text(
        bi("Text 2: a notice", "Бичвэр 2: зар"),
        bi(
          "BIBLIOTHEEK CENTRUM\nOpeningstijden: maandag gesloten, dinsdag t/m vrijdag 10.00–18.00, zaterdag 10.00–16.00.\nGratis Taalcafé: elke woensdag van 19.00 tot 20.30. Oefen Nederlands met vrijwilligers. Aanmelden is niet nodig.",
          "BIBLIOTHEEK CENTRUM (Төв номын сан)\nOpeningstijden (Ажлын цаг): даваа гарагт хаалттай, мягмараас баасан гараг хүртэл 10.00–18.00, бямба гарагт 10.00–16.00.\nGratis Taalcafé (Үнэгүй хэлний кафе): лхагва гараг бүр 19.00-аас 20.30 хүртэл. Сайн дурынхантай голланд хэлээр дадлага хий. Урьдчилан бүртгүүлэх шаардлагагүй.",
        ),
      ),
    ],
    vocabulary: [
      w("het appartement", "хэт апартэмэнт", "flat, apartment", "орон сууц"),
      w("de logeerkamer", "дэ лоожээркаамэр", "guest room", "зочны унтлагын өрөө"),
      w("de openingstijden", "дэ оопэнинхстэйдэн", "opening hours", "ажлын цаг"),
      w("gesloten", "хэслоотэн", "closed", "хаалттай"),
      w("t/m (tot en met)", "тот эн мэт", "up to and including", "…хүртэл (оруулаад)"),
      w("gratis", "храатис", "free (of charge)", "үнэгүй"),
      w("de vrijwilliger", "дэ фрэйвиллэхэр", "volunteer", "сайн дурын ажилтан"),
      w("aanmelden", "аанмэлдэн", "to register, sign up", "бүртгүүлэх"),
    ],
    examples: [
      ex("Het nieuwe appartement is groter dan mijn oude huis.", "хэт ниуэ апартэмэнт ис хроотэр дан мэйн аудэ хойс", "Шинэ байр миний хуучин байшингаас том."),
      ex("Op maandag is de bibliotheek gesloten.", "оп маандах ис дэ библиотээк хэслоотэн", "Даваа гарагт номын сан хаалттай."),
      ex("Het Taalcafé is gratis.", "хэт таалкафээ ис храатис", "Хэлний кафе үнэгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Text 1: where does Narantsetseg work?", "Бичвэр 1: Наранцэцэг хаана ажилладаг вэ?"), [bi("In a library", "Номын санд"), bi("In a hospital", "Эмнэлэгт"), bi("In a school", "Сургуульд")], 1),
      q("q2", bi("Text 1: why can Anu sleep at her place?", "Бичвэр 1: Ану яагаад түүнийд хоноглож болох вэ?"), [bi("She has a guest room", "Зочны өрөөтэй"), bi("The flat is cheap", "Байр хямд"), bi("Anu lives nearby", "Ану ойрхон амьдардаг")], 0),
      q("q3", bi("Text 2: when is the library closed?", "Бичвэр 2: номын сан хэзээ хаалттай вэ?"), [bi("On Saturday", "Бямба гарагт"), bi("On Wednesday", "Лхагва гарагт"), bi("On Monday", "Даваа гарагт")], 2),
      q("q4", bi("Text 2: to join the Taalcafé you…", "Бичвэр 2: хэлний кафед оролцохын тулд…"), [bi("must register first", "эхлээд бүртгүүлэх ёстой"), bi("must pay", "төлбөр төлөх ёстой"), bi("can just come", "зүгээр ирж болно")], 2),
    ]),
  },
);

const toets = lesson(
  "a2-assessment",
  bi("A2 assessment", "A2 шалгалт"),
  bi("The final test of the level.", "Түвшний төгсгөлийн шалгалт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Before you start", "Эхлэхээсээ өмнө"),
        bi(
          "Ten questions on grammar, vocabulary and everyday situations from the whole A2 course. You need 70% to pass. Take your time and read each sentence to the end: in Dutch the most important verb often comes last!",
          "A2 сургалтын бүх хэсгээс дүрэм, үгсийн сан, өдөр тутмын нөхцөл байдлын арван асуулт. Тэнцэхийн тулд 70% авах шаардлагатай. Яаралгүй, өгүүлбэр бүрийг эцэс хүртэл уншаарай: голланд хэлэнд хамгийн чухал үйл үг ихэвчлэн төгсгөлд байдаг!",
        ),
      ),
    ],
    quiz: quiz(
      [
        q("q1", bi("Gisteren ___ ik naar Amsterdam gegaan.", "Gisteren ___ ik naar Amsterdam gegaan."), [bi("heb", "heb"), bi("ben", "ben"), bi("was", "was")], 1),
        q("q2", bi("Ik ___ volgend jaar in Gent studeren.", "Ik ___ volgend jaar in Gent studeren."), [bi("ga", "ga"), bi("heb", "heb"), bi("word", "word")], 0),
        q("q3", bi("Deze jas is ___ dan die jas.", "Deze jas is ___ dan die jas."), [bi("duurst", "duurst"), bi("meer duur", "meer duur"), bi("duurder", "duurder")], 2),
        q("q4", bi("Mag ik dit ___? (try on)", "Mag ik dit ___? (өмсөж үзэх)"), [bi("passen", "passen"), bi("pinnen", "pinnen"), bi("ruilen", "ruilen")], 0),
        q("q5", bi("Ik voel ___ niet lekker.", "Ik voel ___ niet lekker."), [bi("mij zelf", "mij zelf"), bi("me", "me"), bi("zich", "zich")], 1),
        q("q6", bi("De trein ___ om acht uur ___. (aankomen)", "De trein ___ om acht uur ___. (aankomen)"), [bi("aankomt … –", "aankomt … –"), bi("aan … komt", "aan … komt"), bi("komt … aan", "komt … aan")], 2),
        q("q7", bi("___ twee slaapkamers in het huis.", "___ twee slaapkamers in het huis."), [bi("Er zijn", "Er zijn"), bi("Het is", "Het is"), bi("Er is", "Er is")], 0),
        q("q8", bi("Ik kom niet, omdat ik morgen ___.", "Ik kom niet, omdat ik morgen ___."), [bi("moet werken", "moet werken"), bi("werken moet", "werken moet"), bi("moet ik werken", "moet ik werken")], 0, bi("Both orders “moet werken” and “werken moet” occur in Dutch, but “moet werken” is the standard one taught at A2.", "“moet werken”, “werken moet” хоёулаа голланд хэлэнд байдаг, гэхдээ A2-т “moet werken”-ийг стандарт болгон заадаг.")),
        q("q9", bi("Your colleague's daughter has a birthday. You say…", "Хамтран ажиллагчийн охины төрсөн өдөр. Та юу гэх вэ?"), [bi("Beterschap!", "Beterschap!"), bi("Gefeliciteerd met je dochter!", "Gefeliciteerd met je dochter!"), bi("Wat jammer!", "Wat jammer!")], 1),
        q("q10", bi("Als het morgen regent, ___ thuis.", "Als het morgen regent, ___ thuis."), [bi("ik blijf", "ik blijf"), bi("blijven ik", "blijven ik"), bi("blijf ik", "blijf ik")], 2),
      ],
      70,
    ),
  },
);

export const dutchA2Part3: Module[] = [
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутам"), bi("Rooms, er is / er zijn, chores, routines, renting and visiting.", "Өрөө, er is / er zijn, гэрийн ажил, дэглэм, түрээс, зочлох."), [mijnHuis, huishouden, dagindeling, huren, opVisite]),
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, the workplace, studying and experience; omdat and dat.", "Мэргэжил, ажлын байр, суралцах, туршлага; omdat ба dat."), [beroepen, opHetWerk, studeren, ooit, sollicitatie]),
  mod(8, "free-time", bi("Free time and hobbies", "Чөлөөт цаг, хобби"), bi("Hobbies, sport, opinions, how often, and als.", "Хобби, спорт, санал бодол, давтамж, als."), [hobbys, sport, filmsMuziek, hoeVaak, vrijeAvond]),
  mod(9, "celebrations-and-traditions", bi("Celebrations and traditions", "Баяр ёслол, уламжлал"), bi("Dutch and Belgian holidays, birthdays, invitations and party food.", "Голланд, Бельгийн баярууд, төрсөн өдөр, урилга, баярын хоол."), [feestdagen, verjaardag, uitnodigingen, feestEten, opEenFeest]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the level and take the A2 assessment.", "Түвшнээ давтаж, A2 шалгалт өгөх."), [herhalingGrammatica, herhalingWoorden, luisteren, lezen, toets]),
];
