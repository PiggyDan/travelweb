import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Elementary A2, modules 7–8 (travel and prepositions; health). For Mongolian speakers. To be checked by a French teacher. */

const m7 = [
  FL(
    "fa2-trains-and-tickets",
    ["Trains, tickets and delays", "Галт тэрэг, тасалбар, саатал"],
    ["The SNCF, the TGV, platforms, connections and what to do when a train is late.", "SNCF, TGV, тавцан, шилжилт, галт тэрэг хоцроход юу хийх вэ."],
    14,
    [
      T(
        "Travelling by train",
        "Галт тэргээр аялах",
        "France's national railway is the SNCF. Fast trains are the TGV (Train à Grande Vitesse, now often sold as TGV INOUI or the low-cost Ouigo); regional trains are TER. Buy tickets online, in the app or at a machine (une borne). Booking early is much cheaper.\n• Le train pour Marseille part de quelle voie ? — Which platform (track) does the Marseille train leave from? Look at the departures board (le tableau des départs).\n• une correspondance = a connection: Il y a une correspondance à Lyon.\n• en retard / à l'heure / annulé (late / on time / cancelled): Le train a vingt minutes de retard.\n• Paper tickets used to be stamped in a yellow machine (composter); today most tickets are e-tickets with a QR code.\n• la voiture = the train carriage: Je suis en voiture 12, place 54.",
        "Францын үндэсний төмөр зам бол SNCF. Хурдан галт тэрэг нь TGV (Train à Grande Vitesse, одоо ихэвчлэн TGV INOUI эсвэл хямд Ouigo нэрээр зардаг); бүс нутгийн галт тэрэг нь TER. Тасалбараа онлайн, апп эсвэл автомат машинаас (une borne) аваарай. Эрт захиалбал хамаагүй хямд.\n• Le train pour Marseille part de quelle voie ? — Марсель явах галт тэрэг аль замаас хөдлөх вэ? Хөдлөх хуваарийн самбарыг (le tableau des départs) хар.\n• une correspondance = шилжилт: Il y a une correspondance à Lyon. (Лионд шилжинэ.)\n• en retard / à l'heure / annulé (хоцорсон / цагтаа / цуцлагдсан): Le train a vingt minutes de retard. (Галт тэрэг хорин минут хоцорч байна.)\n• Цаасан тасалбарыг өмнө нь шар машинд цоолдог байсан (composter); өнөөдөр ихэнх тасалбар QR кодтой цахим тасалбар.\n• la voiture = галт тэрэгний вагон: Je suis en voiture 12, place 54.",
      ),
    ],
    [
      ["la voie / le quai", "ла вуа / лө кэ", "track / platform", "зам / тавцан"],
      ["la correspondance", "ла корэспонданс", "connection", "шилжилт"],
      ["en retard", "ан рөтар", "late", "хоцорсон"],
      ["annulé(e)", "анүлэ", "cancelled", "цуцлагдсан"],
      ["la voiture (train)", "ла вуатүр", "carriage", "вагон"],
      ["le départ / l'arrivée", "лө дэпар / ларивэ", "departure / arrival", "хөдлөх / ирэх"],
    ],
    [
      ["Le TGV pour Bordeaux part de la voie B.", "лө тэжэвэ пур бордо пар дө ла вуа бэ", "The TGV to Bordeaux leaves from track B.", "Бордо явах TGV В замаас хөдөлнө."],
      ["Mon train a une heure de retard.", "мон трэн а үн нөр дө рөтар", "My train is an hour late.", "Миний галт тэрэг нэг цаг хоцорч байна."],
      ["Il y a une correspondance à Lyon Part-Dieu.", "иль и а үн корэспонданс а лион пар-дьө", "There's a connection at Lyon Part-Dieu.", "Лион Пар-Дьөд шилжинэ."],
    ],
    [
      ["The French national railway is…", "Францын үндэсний төмөр зам бол…", ["la SNCF", "la RATP", "le TER Paris"], 0],
      ["“une correspondance” at the station is…", "Буудал дээрх “une correspondance” бол…", [["a connection", "шилжилт"], ["a letter", "захидал"], ["a ticket office", "тасалбарын касс"]], 0],
      ["“Le train est annulé” means…", "“Le train est annulé” гэдэг нь…", [["the train is cancelled", "галт тэрэг цуцлагдсан"], ["the train is full", "галт тэрэг дүүрэн"], ["the train is on time", "галт тэрэг цагтаа"]], 0],
      ["“Je suis en voiture 12” on a train means…", "Галт тэрэгт “Je suis en voiture 12” гэдэг нь…", [["I'm in carriage 12", "Би 12-р вагонд байна"], ["I'm in car number 12", "Би 12 дугаартай машинд"], ["I'm on platform 12", "Би 12-р тавцанд"]], 0],
    ],
  ),
  FL(
    "fa2-prepositions-with-places",
    ["In Paris, in France, in Japan: à, en, au, aux", "Парист, Францад, Японд: à, en, au, aux"],
    ["The right preposition with cities, countries and continents.", "Хот, улс, тивтэй зөв угтвар үг."],
    14,
    [
      T(
        "Where you are or where you go",
        "Хаана байгаа, хаашаа явж байгаа",
        "French uses the same preposition for “in” and “to”:\n• Cities: à — J'habite à Paris. Je vais à Oulan-Bator.\n• Feminine countries (most end in -e) and all continents: en — en France, en Mongolie, en Chine, en Corée, en Allemagne, en Europe, en Asie. Also masculine countries starting with a vowel: en Iran.\n• Masculine countries: au — au Japon, au Canada, au Maroc, au Sénégal.\n• Plural countries: aux — aux États-Unis, aux Pays-Bas.\nComing from: de / d' (feminine), du (masculine), des (plural): Je viens de Mongolie, du Japon, des États-Unis.\nCareful: le Mexique and le Cambodge are masculine although they end in -e: au Mexique.",
        "Франц хэл «…-д» болон «…руу» хоёрт ижил угтвар үг хэрэглэдэг:\n• Хот: à — J'habite à Paris. Je vais à Oulan-Bator.\n• Эм хүйсийн улс (ихэнх нь -e-ээр төгсдөг) болон бүх тив: en — en France, en Mongolie, en Chine, en Corée, en Allemagne, en Europe, en Asie. Мөн эгшгээр эхэлсэн эр хүйсийн улс: en Iran.\n• Эр хүйсийн улс: au — au Japon, au Canada, au Maroc, au Sénégal.\n• Олон тооны улс: aux — aux États-Unis, aux Pays-Bas.\нХаанаас: de / d' (эм), du (эр), des (олон): Je viens de Mongolie, du Japon, des États-Unis.\нАнхаар: le Mexique, le Cambodge нь -e-ээр төгссөн ч эр хүйстэй: au Mexique.",
      ),
    ],
    [
      ["en France", "ан франс", "in / to France", "Францад, Франц руу"],
      ["en Mongolie", "ан монголи", "in / to Mongolia", "Монголд, Монгол руу"],
      ["au Japon", "о жапон", "in / to Japan", "Японд, Япон руу"],
      ["aux États-Unis", "о зэта-зүни", "in / to the USA", "АНУ-д, АНУ руу"],
      ["à Paris", "а пари", "in / to Paris", "Парист, Парис руу"],
      ["venir de", "вөнир дө", "to come from", "…-аас ирэх"],
    ],
    [
      ["Je suis né en Mongolie, mais j'habite au Canada.", "жө сүи нэ ан монголи, мэ жабит о канада", "I was born in Mongolia, but I live in Canada.", "Би Монголд төрсөн ч Канадад амьдардаг."],
      ["Cet été, nous allons au Portugal et en Espagne.", "сэт этэ, ну залон о португаль э ан нэспань", "This summer we're going to Portugal and Spain.", "Энэ зун бид Португал, Испани руу явна."],
      ["Elle vient des États-Unis.", "эль вьен дэ зэта-зүни", "She comes from the United States.", "Тэр АНУ-аас ирсэн."],
    ],
    [
      ["“J'habite ___ Mongolie.”", "“J'habite ___ Mongolie.”", ["en", "au", "à"], 0],
      ["“Il travaille ___ Japon.”", "“Il travaille ___ Japon.”", ["au", "en", "aux"], 0],
      ["“Nous allons ___ Lyon.”", "“Nous allons ___ Lyon.”", ["à", "en", "au"], 0],
      ["“I come from Canada” is…", "“Би Канадаас ирсэн” бол…", ["Je viens du Canada.", "Je viens de Canada.", "Je viens au Canada."], 0],
    ],
  ),
  FL(
    "fa2-in-the-city",
    ["In the city: where things are", "Хотод: юу хаана байна"],
    ["Sur, sous, dans, devant, au bout de, au coin de — and longer directions.", "Sur, sous, dans, devant, au bout de, au coin de — урт заавар."],
    14,
    [
      T(
        "Prepositions of place",
        "Байрлалын угтвар үг",
        "sur (on), sous (under), dans (in), devant (in front of), derrière (behind), entre (between), à côté de (next to), près de (near), loin de (far from), en face de (opposite), au coin de (on the corner of), au bout de (at the end of), au milieu de (in the middle of), à gauche de / à droite de.\nRemember de + le = du, de + les = des: à côté du musée, en face des magasins.\nIn the city: la mairie, la poste, la banque, la pharmacie (green cross), le commissariat (police station), l'arrêt de bus, la place (square), le carrefour (crossroads), le feu (traffic light).",
        "sur (дээр), sous (доор), dans (дотор), devant (өмнө), derrière (ард), entre (хооронд), à côté de (хажууд), près de (ойр), loin de (хол), en face de (эсрэг талд), au coin de (булан дээр), au bout de (төгсгөлд), au milieu de (голд), à gauche de / à droite de (зүүн / баруун талд).\nde + le = du, de + les = des гэдгийг сана: à côté du musée, en face des magasins.\нХотод: la mairie (хотын захиргаа), la poste (шуудан), la banque, la pharmacie (ногоон загалмай), le commissariat (цагдаагийн хэлтэс), l'arrêt de bus (автобусны буудал), la place (талбай), le carrefour (уулзвар), le feu (гэрлэн дохио).",
      ),
      T(
        "Giving directions",
        "Зам заах",
        "Pour aller à la pharmacie ? — Alors, vous sortez de la gare, vous tournez à droite et vous continuez tout droit jusqu'au deuxième feu. Là, vous prenez la rue à gauche. La pharmacie est au bout de la rue, au coin de la place, en face de la boulangerie. C'est à dix minutes à pied.\nFrench often gives directions in the present tense with vous, not the imperative.",
        "Эмийн сан руу яаж очих вэ? — За, та буудлаас гараад баруун тийш эргэж, хоёр дахь гэрлэн дохио хүртэл чигээрээ яв. Тэндээс зүүн талын гудамжаар ор. Эмийн сан гудамжны төгсгөлд, талбайн булан дээр, талхны газрын эсрэг талд байна. Явганаар арван минут.\нФранц хэлэнд зам заахдаа ихэвчлэн захирах хэлбэр биш, vous-тэй одоо цаг хэрэглэдэг.",
      ),
    ],
    [
      ["à côté de", "а котэ дө", "next to", "хажууд"],
      ["en face de", "ан фас дө", "opposite", "эсрэг талд"],
      ["au bout de", "о бу дө", "at the end of", "төгсгөлд"],
      ["jusqu'à", "жюска", "as far as, until", "хүртэл"],
      ["le carrefour", "лө карфур", "crossroads", "уулзвар"],
      ["le feu", "лө фө", "traffic light", "гэрлэн дохио"],
    ],
    [
      ["La poste est à côté de la mairie.", "ла пост э та котэ дө ла мэри", "The post office is next to the town hall.", "Шуудан хотын захиргааны хажууд байна."],
      ["Continuez tout droit jusqu'au carrefour.", "континүэ ту друа жюско карфур", "Keep going straight on to the crossroads.", "Уулзвар хүртэл чигээрээ яв."],
      ["L'arrêt de bus est en face du cinéma.", "ларэ дө бүс э тан фас дү синэма", "The bus stop is opposite the cinema.", "Автобусны буудал кино театрын эсрэг талд байна."],
    ],
    [
      ["“The bank is next to the museum” is…", "“Банк музейн хажууд байна” бол…", ["La banque est à côté du musée.", "La banque est à côté de le musée.", "La banque est côté musée."], 0],
      ["“au bout de la rue” means…", "“au bout de la rue” гэдэг нь…", [["at the end of the street", "гудамжны төгсгөлд"], ["across the street", "гудамжны нөгөө талд"], ["in the middle of the street", "гудамжны голд"]], 0],
      ["“jusqu'au feu” means…", "“jusqu'au feu” гэдэг нь…", [["as far as the traffic light", "гэрлэн дохио хүртэл"], ["after the fire", "галын дараа"], ["near the fire station", "гал команды ойролцоо"]], 0],
    ],
  ),
  FL(
    "fa2-the-pronoun-y",
    ["The pronoun y: there", "Y төлөөний үг: тэнд"],
    ["On y va ! J'y suis allé. Il y a — and solving problems on a trip.", "On y va ! J'y suis allé. Il y a — аяллын асуудлыг шийдэх."],
    14,
    [
      T(
        "Y replaces a place",
        "Y газрыг орлоно",
        "Y means “there” and replaces a place introduced by à, en, dans, chez, sur…: Tu vas à Paris ? — Oui, j'y vais demain. Tu habites en France ? — Oui, j'y habite depuis deux ans.\nIt goes before the verb, like other pronouns: Je n'y vais pas. J'y suis allé l'année dernière. Je vais y aller.\nVery common expressions: On y va ! (Let's go!) Allez-y ! (Go ahead!) Ça y est ! (That's it, done!) And of course il y a (there is).\nY also replaces à + thing: Tu penses à ton examen ? — Oui, j'y pense tout le temps.",
        "Y нь «тэнд» гэсэн утгатай бөгөөд à, en, dans, chez, sur…-ээр эхэлсэн газрыг орлоно: Tu vas à Paris ? — Oui, j'y vais demain. (Тийм, маргааш тийшээ явна.) Tu habites en France ? — Oui, j'y habite depuis deux ans.\нБусад төлөөний үгийн адил үйл үгийн өмнө байрлана: Je n'y vais pas. J'y suis allé l'année dernière. Je vais y aller.\нМаш түгээмэл хэллэгүүд: On y va ! (Явцгаая!) Allez-y ! (Урагшаа, хийгээрэй!) Ça y est ! (Боллоо, дууслаа!) Мэдээж il y a (… байна).\nY мөн à + зүйлийг орлоно: Tu penses à ton examen ? — Oui, j'y pense tout le temps. (Тийм, үргэлж бодож байна.)",
      ),
      T(
        "Problems on a trip",
        "Аяллын асуудал",
        "• J'ai perdu mon passeport / mon portefeuille (wallet). — Il faut aller au commissariat et à l'ambassade de Mongolie à Paris.\n• On m'a volé mon téléphone. — My phone was stolen.\n• J'ai raté mon train / mon vol. — I missed my train / flight.\n• Ma valise n'est pas arrivée. — My suitcase hasn't arrived.\n• Je suis perdu(e). Vous pouvez m'indiquer le chemin ? — I'm lost. Can you show me the way?",
        "• J'ai perdu mon passeport / mon portefeuille (түрийвч). — Цагдаагийн хэлтэс болон Парис дахь Монгол Улсын Элчин сайдын яаманд очих хэрэгтэй.\n• On m'a volé mon téléphone. — Миний утсыг хулгайлсан.\n• J'ai raté mon train / mon vol. — Би галт тэрэг / нислэгээсээ хоцорсон.\n• Ma valise n'est pas arrivée. — Миний чемодан ирээгүй.\n• Je suis perdu(e). Vous pouvez m'indiquer le chemin ? — Би төөрчихлөө. Зам зааж өгөх үү?",
      ),
    ],
    [
      ["y", "и", "there", "тэнд, тийшээ"],
      ["On y va !", "он ни ва", "Let's go!", "Явцгаая!"],
      ["perdre", "пэрдр", "to lose", "гээх, алдах"],
      ["voler", "волэ", "to steal; to fly", "хулгайлах; нисэх"],
      ["rater", "ратэ", "to miss (a train)", "хоцрох"],
      ["la valise", "ла вализ", "suitcase", "чемодан"],
    ],
    [
      ["Tu es déjà allé à Nice ? — Oui, j'y suis allé en 2023.", "тү э дэжа алэ а нис — уи, жи сүи залэ ан дө миль вэн труа", "Have you been to Nice? — Yes, I went there in 2023.", "Чи Ниццад очиж байсан уу? — Тийм, 2023 онд очсон."],
      ["J'ai perdu mon portefeuille dans le métro.", "жэ пэрдү мон портфөй дан лө мэтро", "I lost my wallet in the metro.", "Би метронд түрийвчээ гээсэн."],
      ["Allez, on y va, le film commence !", "алэ, он ни ва, лө фильм комманс", "Come on, let's go, the film's starting!", "За, явцгаая, кино эхэлж байна!"],
    ],
    [
      ["“Tu vas au musée ?” — “Oui, j'___ vais.”", "“Tu vas au musée ?” — “Oui, j'___ vais.”", ["y", "en", "le"], 0],
      ["“I'm not going there” is…", "“Би тийшээ явахгүй” бол…", ["Je n'y vais pas.", "Je ne vais y pas.", "J'y ne vais pas."], 0],
      ["“J'ai raté mon vol” means…", "“J'ai raté mon vol” гэдэг нь…", [["I missed my flight", "Би нислэгээсээ хоцорсон"], ["my flight was stolen", "миний нислэгийг хулгайлсан"], ["I enjoyed my flight", "нислэг таалагдсан"]], 0],
      ["“On m'a volé mon sac” means…", "“On m'a volé mon sac” гэдэг нь…", [["my bag was stolen", "миний цүнхийг хулгайлсан"], ["I flew with my bag", "би цүнхтэйгээ нисэв"], ["I bought a bag", "би цүнх авсан"]], 0],
    ],
  ),
  FL(
    "fa2-listening-at-the-station",
    ["Listening: announcements at the station", "Сонсгол: буудлын зарлал"],
    ["Understand typical station and airport announcements.", "Буудал, нисэх буудлын ердийн зарлалыг ойлгох."],
    15,
    [
      T(
        "Annonces",
        "Зарлалууд",
        "Listen to each announcement below several times before reading the translation.\n\n1. « Le TGV INOUI numéro 6107 à destination de Marseille Saint-Charles partira voie 11. Il desservira Lyon Part-Dieu et Avignon TGV. »\n2. « Mesdames et messieurs, le train à destination de Rouen est annoncé avec un retard d'environ quinze minutes. Nous vous prions de nous excuser pour la gêne occasionnée. »\n3. « Votre attention, s'il vous plaît : en raison d'un mouvement social, le TER de 17 h 42 à destination d'Amiens est supprimé. »\n4. « Les passagers du vol AF 1234 à destination de Séoul sont priés de se présenter porte 32. Embarquement immédiat. »",
        "Доорх зарлал бүрийг орчуулгыг нь уншихаас өмнө хэд хэдэн удаа сонс.\n\n1. «Марсель Сен-Шарль чиглэлийн 6107 дугаартай TGV INOUI 11-р замаас хөдөлнө. Лион Пар-Дьө, Авиньон TGV-д зогсоно.»\n2. «Эрхэм хатагтай, ноёд оо, Руан чиглэлийн галт тэрэг ойролцоогоор арван таван минут хоцорно. Учирсан төвөгт уучлал гуйя.»\n3. «Анхаарна уу: ажил хаялтын улмаас 17:42-ын Амьен чиглэлийн TER цуцлагдлаа.»\n4. «Сөүл чиглэлийн AF 1234 нислэгийн зорчигчид 32-р хаалганд ирнэ үү. Нэн даруй суулгаж байна.»",
      ),
      N(
        "Key words: à destination de (going to), desservir (to stop at), voie (track), retard (delay), supprimé (cancelled), mouvement social (strike, polite term), porte (gate), embarquement (boarding).",
        "Гол үгс: à destination de (…чиглэлийн), desservir (…-д зогсох), voie (зам), retard (саатал), supprimé (цуцлагдсан), mouvement social (ажил хаялт, эелдэг нэр томьёо), porte (хаалга), embarquement (суулгалт).",
      ),
    ],
    [
      ["à destination de", "а дэстинасьон дө", "bound for", "…чиглэлийн"],
      ["desservir", "дэсэрвир", "to stop at, to serve", "…-д зогсох"],
      ["environ", "анвирон", "about, approximately", "ойролцоогоор"],
      ["supprimé(e)", "сүпримэ", "cancelled", "цуцлагдсан"],
      ["la porte", "ла порт", "gate; door", "хаалга"],
      ["l'embarquement (m)", "ланбаркөман", "boarding", "суулгалт"],
    ],
    [
      ["Le TGV à destination de Marseille partira voie 11.", "лө тэжэвэ а дэстинасьон дө марсэй партира вуа онз", "The TGV to Marseille will leave from track 11.", "Марсель чиглэлийн TGV 11-р замаас хөдөлнө."],
      ["Le train est annoncé avec un retard d'environ quinze minutes.", "лө трэн э танонсэ авэк эн рөтар данвирон кэнз минүт", "The train is announced with a delay of about fifteen minutes.", "Галт тэрэг ойролцоогоор арван таван минут хоцорно гэж зарлагдлаа."],
      ["Embarquement immédiat, porte 32.", "анбаркөман имэдья, порт трант-дө", "Boarding now, gate 32.", "Нэн даруй суулгаж байна, 32-р хаалга."],
    ],
    [
      ["Announcement 1: which track does the Marseille train leave from?", "Зарлал 1: Марселийн галт тэрэг аль замаас хөдлөх вэ?", ["11", "6", "32"], 0],
      ["Announcement 2: how late is the Rouen train?", "Зарлал 2: Руаны галт тэрэг хэр хоцрох вэ?", [["about 15 minutes", "15 орчим минут"], ["one hour", "нэг цаг"], ["it is cancelled", "цуцлагдсан"]], 0],
      ["Announcement 3: why is the train to Amiens cancelled?", "Зарлал 3: Амьен явах галт тэрэг яагаад цуцлагдсан бэ?", [["a strike", "ажил хаялт"], ["snow", "цас"], ["an accident", "осол"]], 0],
      ["Announcement 4: where must the passengers to Seoul go?", "Зарлал 4: Сөүл явах зорчигчид хаашаа очих ёстой вэ?", [["to gate 32", "32-р хаалга руу"], ["to track 11", "11-р зам руу"], ["to the ticket office", "тасалбарын касс руу"]], 0],
    ],
  ),
];

const m8 = [
  FL(
    "fa2-the-body-and-what-hurts",
    ["The body and what hurts", "Бие ба өвдөж буй газар"],
    ["J'ai mal à la tête, au dos, aux dents.", "J'ai mal à la tête, au dos, aux dents."],
    14,
    [
      T(
        "Parts of the body",
        "Биеийн хэсгүүд",
        "la tête (head), le visage (face), les yeux (eyes; un œil), le nez, la bouche, les dents (teeth), l'oreille (ear), la gorge (throat), le cou (neck), l'épaule (shoulder), le bras (arm), la main (hand), le doigt (finger), le dos (back), le ventre (stomach), la jambe (leg), le genou (knee), le pied (foot), le cœur (heart).",
        "la tête (толгой), le visage (нүүр), les yeux (нүд; un œil нэг нүд), le nez (хамар), la bouche (ам), les dents (шүд), l'oreille (чих), la gorge (хоолой), le cou (хүзүү), l'épaule (мөр), le bras (гар, бугуй хүртэл), la main (гар, сарвуу), le doigt (хуруу), le dos (нуруу), le ventre (гэдэс), la jambe (хөл), le genou (өвдөг), le pied (хөлийн тавхай), le cœur (зүрх).",
      ),
      T(
        "Avoir mal à",
        "Avoir mal à",
        "To say something hurts: avoir mal à + le / la / les → au, à la, à l', aux.\nJ'ai mal à la tête (headache), j'ai mal au ventre (stomach ache), j'ai mal au dos, j'ai mal aux dents (toothache), j'ai mal à l'oreille, j'ai mal à la gorge (sore throat).\nOther symptoms: j'ai de la fièvre (a fever), je tousse (I'm coughing), j'ai le nez qui coule (runny nose), j'ai la nausée (I feel sick), je suis enrhumé(e) (I have a cold), je me suis coupé le doigt (I cut my finger).\nComment vous vous sentez ? — Je me sens mal / mieux. (How do you feel? — I feel ill / better.)",
        "Өвдөж байгааг хэлэх: avoir mal à + le / la / les → au, à la, à l', aux.\nJ'ai mal à la tête (толгой өвдөж байна), j'ai mal au ventre (гэдэс өвдөж байна), j'ai mal au dos, j'ai mal aux dents (шүд өвдөж байна), j'ai mal à l'oreille, j'ai mal à la gorge (хоолой өвдөж байна).\нБусад шинж тэмдэг: j'ai de la fièvre (халуурч байна), je tousse (ханиаж байна), j'ai le nez qui coule (нус гоожиж байна), j'ai la nausée (бөөлжис цутгаж байна), je suis enrhumé(e) (ханиад хүрсэн), je me suis coupé le doigt (хуруугаа зүсчихлээ).\nComment vous vous sentez ? — Je me sens mal / mieux. (Биеийн байдал ямар байна? — Муу / дээрдсэн.)",
      ),
    ],
    [
      ["la tête", "ла тэт", "head", "толгой"],
      ["le ventre", "лө вантр", "stomach, belly", "гэдэс"],
      ["la gorge", "ла горж", "throat", "хоолой"],
      ["le dos", "лө до", "back", "нуруу"],
      ["avoir mal à", "авуар маль а", "to have a pain in", "…өвдөх"],
      ["la fièvre", "ла фьевр", "fever", "халуурал"],
    ],
    [
      ["J'ai mal à la gorge et je tousse.", "жэ маль а ла горж э жө тус", "I have a sore throat and I'm coughing.", "Миний хоолой өвдөж, ханиаж байна."],
      ["Mon fils a de la fièvre depuis hier.", "мон фис а дө ла фьевр дөпюи ийер", "My son has had a fever since yesterday.", "Хүү маань өчигдрөөс хойш халуурч байна."],
      ["Je me sens mieux aujourd'hui, merci.", "жө мө сан мьө ожурдүи, мэрси", "I feel better today, thanks.", "Өнөөдөр бие дээрдсэн, баярлалаа."],
    ],
    [
      ["“I have a stomach ache” is…", "“Миний гэдэс өвдөж байна” бол…", ["J'ai mal au ventre.", "J'ai mal à le ventre.", "Je suis mal au ventre."], 0],
      ["“J'ai mal aux dents” means…", "“J'ai mal aux dents” гэдэг нь…", [["I have toothache", "шүд өвдөж байна"], ["I have a headache", "толгой өвдөж байна"], ["my feet hurt", "хөл өвдөж байна"]], 0],
      ["“la gorge” is…", "“la gorge” бол…", [["the throat", "хоолой"], ["the knee", "өвдөг"], ["the ear", "чих"]], 0],
      ["“je tousse” means…", "“je tousse” гэдэг нь…", [["I'm coughing", "би ханиаж байна"], ["I'm sleeping", "би унтаж байна"], ["I'm sneezing", "би найтааж байна"]], 0],
    ],
  ),
  FL(
    "fa2-at-the-pharmacy",
    ["At the pharmacy", "Эмийн санд"],
    ["The green cross, advice from the pharmacist, and how to take medicine.", "Ногоон загалмай, эм зүйчийн зөвлөгөө, эмийг хэрхэн уух вэ."],
    13,
    [
      T(
        "La pharmacie",
        "Эмийн сан",
        "French pharmacies (green cross outside) give a lot of advice: for a cold or a small problem, go to the pharmacist (le / la pharmacien(ne)) first. Some medicines need a prescription (une ordonnance) from a doctor. At night and on Sundays, a pharmacie de garde (duty pharmacy) is open; its address is posted on every pharmacy door.\n• Bonjour, j'ai mal à la gorge. Qu'est-ce que vous me conseillez ?\n• Vous avez quelque chose contre la toux / le rhume / la fièvre ?\n• Le pharmacien: Prenez un comprimé trois fois par jour, après les repas, pendant cinq jours. Ce sirop, une cuillère le matin et le soir. Si ça ne va pas mieux, consultez un médecin.",
        "Францын эмийн сангууд (гадаа ногоон загалмайтай) их зөвлөгөө өгдөг: ханиад эсвэл жижиг асуудлаар эхлээд эм зүйчид (le / la pharmacien(ne)) хандаарай. Зарим эмд эмчийн жор (une ordonnance) хэрэгтэй. Шөнө болон Ням гарагт жижүүр эмийн сан (pharmacie de garde) ажилладаг; түүний хаягийг эмийн сан бүрийн хаалган дээр наадаг.\n• Bonjour, j'ai mal à la gorge. Qu'est-ce que vous me conseillez ? (Хоолой өвдөж байна. Юу зөвлөх вэ?)\n• Vous avez quelque chose contre la toux / le rhume / la fièvre ? (Ханиалга / ханиад / халууралтын эсрэг юм байна уу?)\n• Эм зүйч: Prenez un comprimé trois fois par jour, après les repas, pendant cinq jours. (Өдөрт гурван удаа, хоолны дараа, таван өдөр нэг шахмал уу.) Ce sirop, une cuillère le matin et le soir. Si ça ne va pas mieux, consultez un médecin. (Дээрдэхгүй бол эмчид үзүүлээрэй.)",
      ),
    ],
    [
      ["le pharmacien / la pharmacienne", "лө фармасьен / ла фармасьен", "pharmacist", "эм зүйч"],
      ["l'ordonnance (f)", "лордонанс", "prescription", "эмийн жор"],
      ["le médicament", "лө мэдикаман", "medicine", "эм"],
      ["le comprimé", "лө компримэ", "tablet", "шахмал эм"],
      ["le sirop", "лө сиро", "syrup", "сироп"],
      ["la pharmacie de garde", "ла фармаси дө гард", "duty pharmacy", "жижүүр эмийн сан"],
    ],
    [
      ["Vous avez quelque chose contre le mal de tête ?", "ву завэ кэлкө шоз контр лө маль дө тэт", "Do you have something for a headache?", "Толгойн өвчний эсрэг юм байна уу?"],
      ["Prenez deux comprimés par jour, après les repas.", "прөнэ дө компримэ пар жур, апрэ лэ рөпа", "Take two tablets a day, after meals.", "Өдөрт хоёр шахмал, хоолны дараа уугаарай."],
      ["Pour ce médicament, il faut une ordonnance.", "пур сө мэдикаман, иль фо үн нордонанс", "For this medicine you need a prescription.", "Энэ эмэнд жор хэрэгтэй."],
    ],
    [
      ["“une ordonnance” is…", "“une ordonnance” бол…", [["a doctor's prescription", "эмчийн жор"], ["an order in a restaurant", "рестораны захиалга"], ["a fine", "торгууль"]], 0],
      ["On Sunday night you look for…", "Ням гарагийн шөнө та… хайна", ["une pharmacie de garde", "une pharmacie fermée", "une boulangerie"], 0],
      ["“trois fois par jour” means…", "“trois fois par jour” гэдэг нь…", [["three times a day", "өдөрт гурван удаа"], ["for three days", "гурван өдөр"], ["every three days", "гурван өдөр тутам"]], 0],
    ],
  ),
  FL(
    "fa2-at-the-doctor",
    ["At the doctor", "Эмчид"],
    ["Making an appointment, describing symptoms and understanding advice.", "Цаг авах, шинж тэмдгээ тайлбарлах, зөвлөгөөг ойлгох."],
    15,
    [
      T(
        "Le rendez-vous",
        "Үзлэг",
        "In France you usually see your médecin traitant (registered GP) by appointment; many people book online. With la carte Vitale part of the cost is reimbursed.\n• Je voudrais prendre rendez-vous avec le docteur Martin, c'est urgent.\n• Doctor: Qu'est-ce qui ne va pas ? / Où avez-vous mal ? / Depuis quand ? — Depuis trois jours.\n• Vous prenez des médicaments ? Vous êtes allergique à quelque chose ?\n• Je vais vous examiner. Respirez fort. Ouvrez la bouche.\n• Advice: Il faut vous reposer. Il faut boire beaucoup d'eau. Ne sortez pas pendant deux jours. Je vous fais une ordonnance et un arrêt de travail (sick note).",
        "Францад ихэвчлэн өөрийн бүртгэлтэй өрхийн эмчид (médecin traitant) цаг авч үзүүлдэг; олон хүн онлайнаар цаг захиалдаг. La carte Vitale-тай бол зардлын нэг хэсгийг нөхөн төлдөг.\n• Je voudrais prendre rendez-vous avec le docteur Martin, c'est urgent. (Доктор Мартэнд цаг авмаар байна, яаралтай.)\n• Эмч: Qu'est-ce qui ne va pas ? (Юу болов?) / Où avez-vous mal ? (Хаана өвдөж байна?) / Depuis quand ? (Хэзээнээс?) — Depuis trois jours. (Гурван өдрийн өмнөөс.)\n• Vous prenez des médicaments ? (Эм ууж байгаа юу?) Vous êtes allergique à quelque chose ?\n• Je vais vous examiner. Respirez fort. Ouvrez la bouche. (Үзье. Гүнзгий амьсгал. Амаа ангай.)\n• Зөвлөгөө: Il faut vous reposer. (Амрах хэрэгтэй.) Il faut boire beaucoup d'eau. Ne sortez pas pendant deux jours. Je vous fais une ordonnance et un arrêt de travail (эмнэлгийн хуудас).",
      ),
    ],
    [
      ["le médecin", "лө мэдсэн", "doctor", "эмч"],
      ["prendre rendez-vous", "прандр рандэву", "to make an appointment", "цаг авах"],
      ["urgent(e)", "үржан", "urgent", "яаралтай"],
      ["examiner", "эгзаминэ", "to examine", "үзлэг хийх"],
      ["respirer", "рэспирэ", "to breathe", "амьсгалах"],
      ["l'arrêt de travail (m)", "ларэ дө травай", "sick note", "эмнэлгийн хуудас"],
    ],
    [
      ["Depuis quand avez-vous de la fièvre ?", "дөпюи кан авэ-ву дө ла фьевр", "How long have you had a fever?", "Хэзээнээс халуурч байна?"],
      ["Il faut boire beaucoup d'eau et vous reposer.", "иль фо буар боку до э ву рөпозэ", "You must drink a lot of water and rest.", "Их ус ууж, амрах хэрэгтэй."],
      ["Je voudrais prendre rendez-vous pour demain matin.", "жө вудрэ прандр рандэву пур дөмэн матэн", "I'd like an appointment for tomorrow morning.", "Маргааш өглөө цаг авмаар байна."],
    ],
    [
      ["“Depuis quand ?” asks…", "“Depuis quand ?” гэдэг нь… асууж байна", [["since when / for how long", "хэзээнээс"], ["where", "хаана"], ["how much", "хэд"]], 0],
      ["“un arrêt de travail” is…", "“un arrêt de travail” бол…", [["a sick note from the doctor", "эмчийн эмнэлгийн хуудас"], ["a bus stop", "автобусны буудал"], ["a strike", "ажил хаялт"]], 0],
      ["“Il faut vous reposer” means…", "“Il faut vous reposer” гэдэг нь…", [["you must rest", "та амрах хэрэгтэй"], ["you can go to work", "ажилдаа явж болно"], ["you must eat more", "илүү их идэх хэрэгтэй"]], 0],
    ],
  ),
  FL(
    "fa2-emergencies",
    ["Emergencies", "Яаралтай тусламж"],
    ["Numbers to call in France and the words to ask for help.", "Францад залгах дугаарууд ба тусламж гуйх үгс."],
    12,
    [
      T(
        "Who to call",
        "Хаашаа залгах вэ",
        "Emergency numbers in France:\n• 15 — le SAMU, medical emergencies (ambulance)\n• 17 — la police\n• 18 — les pompiers, the fire brigade (they also come for accidents)\n• 112 — the European emergency number, works from any phone, in any EU country, with operators who often speak English.\n\nUseful sentences: Au secours ! (Help!) — Appelez une ambulance ! — Il y a eu un accident. — Quelqu'un est blessé. (Someone is injured.) — Au feu ! (Fire!) — Au voleur ! (Stop thief!) — Je suis à l'adresse suivante : 12, rue Victor-Hugo.",
        "Францын яаралтай тусламжийн дугаарууд:\n• 15 — le SAMU, эмнэлгийн яаралтай тусламж (түргэн тусламж)\n• 17 — цагдаа\n• 18 — les pompiers, гал команд (тэд осолд ч ирдэг)\n• 112 — Европын яаралтай тусламжийн дугаар, ЕХ-ны аль ч оронд, ямар ч утаснаас залгаж болно, оператор нь ихэвчлэн англиар ярьдаг.\n\нХэрэгтэй өгүүлбэрүүд: Au secours ! (Туслаарай!) — Appelez une ambulance ! (Түргэн тусламж дуудаарай!) — Il y a eu un accident. (Осол гарлаа.) — Quelqu'un est blessé. (Хүн гэмтсэн байна.) — Au feu ! (Гал!) — Au voleur ! (Хулгайч!) — Je suis à l'adresse suivante : 12, rue Victor-Hugo. (Би дараах хаяг дээр байна.)",
      ),
      N(
        "Save 112 in your phone before you travel. In Mongolia the numbers are different: 101 fire, 102 police, 103 ambulance.",
        "Аялахаасаа өмнө 112-ыг утсандаа хадгал. Монголд дугаарууд өөр: 101 гал, 102 цагдаа, 103 түргэн тусламж.",
      ),
    ],
    [
      ["Au secours !", "о сөкур", "Help!", "Туслаарай!"],
      ["l'ambulance (f)", "ламбүланс", "ambulance", "түргэн тусламж"],
      ["les pompiers (m pl)", "лэ помпье", "fire brigade", "гал команд"],
      ["l'accident (m)", "лаксидан", "accident", "осол"],
      ["blessé(e)", "блэсэ", "injured", "гэмтсэн"],
      ["l'adresse (f)", "ладрэс", "address", "хаяг"],
    ],
    [
      ["Appelez le 15, il y a un blessé !", "аплэ лө кэнз, иль и а эн блэсэ", "Call 15, someone's injured!", "15 руу залга, гэмтсэн хүн байна!"],
      ["Il y a eu un accident sur l'autoroute.", "иль и а ү эн наксидан сүр лотору", "There's been an accident on the motorway.", "Хурдны зам дээр осол гарлаа."],
      ["Au secours ! Au voleur !", "о сөкур! о волөр", "Help! Stop thief!", "Туслаарай! Хулгайч!"],
    ],
    [
      ["In France, the number for medical emergencies is…", "Францад эмнэлгийн яаралтай тусламжийн дугаар…", ["15", "17", "103"], 0],
      ["112 is…", "112 бол…", [["the European emergency number", "Европын яаралтай тусламжийн дугаар"], ["the French police only", "зөвхөн Францын цагдаа"], ["a taxi number", "таксины дугаар"]], 0],
      ["“les pompiers” are…", "“les pompiers” бол…", [["the fire brigade", "гал команд"], ["the police", "цагдаа"], ["the doctors", "эмч нар"]], 0],
      ["“Au secours !” means…", "“Au secours !” гэдэг нь…", [["Help!", "Туслаарай!"], ["Good luck!", "Амжилт!"], ["Goodbye!", "Баяртай!"]], 0],
    ],
  ),
  FL(
    "fa2-reading-health-advice",
    ["Reading: winter health advice", "Уншлага: өвлийн эрүүл мэндийн зөвлөгөө"],
    ["Read a leaflet about the flu and answer questions.", "Томуугийн тухай товхимол уншаад асуултад хариул."],
    15,
    [
      T(
        "La grippe : les bons gestes",
        "Томуу: зөв дадал",
        "Chaque hiver, la grippe touche des millions de personnes en France. Pour vous protéger :\n• Lavez-vous les mains souvent, avec du savon, pendant trente secondes.\n• Toussez ou éternuez dans votre coude, pas dans votre main.\n• Utilisez des mouchoirs à usage unique et jetez-les à la poubelle.\n• Aérez votre logement dix minutes par jour, même quand il fait froid.\n• Les personnes de plus de 65 ans et les personnes fragiles peuvent se faire vacciner gratuitement à l'automne.\nSi vous avez de la fièvre, des courbatures (muscle aches) et une grande fatigue, restez chez vous, reposez-vous et buvez beaucoup. Si vous avez du mal à respirer, appelez le 15.",
        "Өвөл бүр Францад сая сая хүн томуугаар өвчилдөг. Өөрийгөө хамгаалахын тулд:\n• Гараа байнга, савантай, гучин секунд угаа.\n• Гартаа биш, тохойндоо ханиа эсвэл найтаа.\n• Нэг удаагийн алчуур хэрэглээд хогийн саванд хая.\n• Хүйтэн байсан ч гэрээ өдөрт арван минут агааржуул.\n• 65-аас дээш настай болон эмзэг хүмүүс намар үнэгүй вакцин хийлгэж болно.\нХалуурч, булчин өвдөж, их ядарч байвал гэртээ байж, амарч, их уух хэрэгтэй. Амьсгалахад хэцүү байвал 15 руу залга.",
      ),
    ],
    [
      ["la grippe", "ла грип", "flu", "томуу"],
      ["le savon", "лө савон", "soap", "саван"],
      ["éternuer", "этэрнүэ", "to sneeze", "найтаах"],
      ["le coude", "лө куд", "elbow", "тохой"],
      ["le mouchoir", "лө мушуар", "tissue, handkerchief", "алчуур, нусны алчуур"],
      ["se faire vacciner", "сө фэр ваксинэ", "to get vaccinated", "вакцин хийлгэх"],
    ],
    [
      ["Lavez-vous les mains souvent.", "лавэ-ву лэ мэн суван", "Wash your hands often.", "Гараа байнга угаа."],
      ["Toussez dans votre coude.", "тусэ дан вотр куд", "Cough into your elbow.", "Тохойндоо ханиа."],
      ["Si vous avez du mal à respirer, appelez le 15.", "си ву завэ дү маль а рэспирэ, аплэ лө кэнз", "If you have difficulty breathing, call 15.", "Амьсгалахад хэцүү байвал 15 руу залга."],
    ],
    [
      ["How long should you wash your hands?", "Гараа хэр удаан угаах ёстой вэ?", [["thirty seconds", "гучин секунд"], ["five seconds", "таван секунд"], ["ten minutes", "арван минут"]], 0],
      ["Where should you cough or sneeze?", "Хаашаа ханиах, найтаах ёстой вэ?", [["into your elbow", "тохойндоо"], ["into your hand", "гартаа"], ["into the air", "агаарт"]], 0],
      ["Who can get a free vaccination?", "Хэн үнэгүй вакцин хийлгэж болох вэ?", [["people over 65 and fragile people", "65-аас дээш настай, эмзэг хүмүүс"], ["only children", "зөвхөн хүүхдүүд"], ["only tourists", "зөвхөн жуулчид"]], 0],
      ["When should you call 15?", "Хэзээ 15 руу залгах вэ?", [["if you have difficulty breathing", "амьсгалахад хэцүү бол"], ["if you have a cold", "ханиад хүрвэл"], ["if you're tired", "ядарвал"]], 0],
    ],
  ),
];

export const frenchA2Part4: Module[] = [
  mod(7, "travel-and-directions", ["Travel and directions", "Аялал ба зам"], ["Trains, à / en / au, the city, the pronoun y and announcements.", "Галт тэрэг, à / en / au, хот, y төлөөний үг, зарлал."], m7),
  mod(8, "health-and-the-body", ["Health and the body", "Эрүүл мэнд ба бие"], ["What hurts, the pharmacy, the doctor and emergencies.", "Өвдөлт, эмийн сан, эмч, яаралтай тусламж."], m8),
];
