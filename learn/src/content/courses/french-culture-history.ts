import type { Course } from "../types";
import { bi, image } from "./build";
import { FL, mod, N, T, varyAnswers } from "./french-common";

/* French Culture and Customs ($15) and French History: An Introduction ($15). DRAFT CONTENT for Mongolian
   speakers, explanations in English and Mongolian. Not yet reviewed by a French teacher or historian. */

// ───────────── Culture ─────────────

const regionsFr = FL(
  "france-and-its-regions",
  ["France and its regions", "Франц ба түүний бүс нутгууд"],
  ["Paris and the regions, overseas France and the French-speaking world.", "Парис ба бүс нутгууд, далай дахь Франц, франц хэлтэй ертөнц."],
  11,
  [
    image("/images/french/mont-saint-michel.jpg", bi("Mont-Saint-Michel in Normandy", "Нормандын Мон-Сен-Мишель"), bi("Mont-Saint-Michel, Normandy. Photo: Diliff, Wikimedia Commons, public domain.", "Мон-Сен-Мишель, Норманд. Зураг: Diliff, Wikimedia Commons, нийтийн өмч.")),
    T(
      "One country, many lifestyles",
      "Нэг улс, олон амьдралын хэв маяг",
      "France has about 68 million people. Mainland France (called l'Hexagone because of its six-sided shape) has 13 regions, and there are five overseas regions: Guadeloupe and Martinique in the Caribbean, French Guiana in South America, La Réunion and Mayotte in the Indian Ocean.\n\nParis and its region hold almost a fifth of the population, but each region has its own landscape, food and accent:\n• Brittany (la Bretagne): Celtic roots, crêpes, cider and the sea.\n• Normandy: cream, camembert, apples and Mont-Saint-Michel.\n• Alsace: half-timbered houses, Christmas markets and Strasbourg, seat of the European Parliament.\n• Provence and the Côte d'Azur: lavender, olive oil, Marseille and the Mediterranean.\n• The Alps: skiing and Mont Blanc, about 4,800 m, the highest peak of Western Europe.\n• Bordeaux, Burgundy and Champagne: world-famous wine regions.\n\nPeople from the capital are les Parisiens; people from everywhere else sometimes call it all la province.",
      "Франц 68 орчим сая хүн амтай. Эх газрын Франц (зургаан талт хэлбэрийнх нь улмаас l'Hexagone гэдэг) 13 бүс нутагтай, мөн далай дахь таван бүс нутаг бий: Карибын тэнгисийн Гваделуп, Мартиник, Өмнөд Америкийн Францын Гвиана, Энэтхэгийн далайн Реюньон, Майотт.\n\нПарис болон түүний бүс нутагт хүн амын бараг тавны нэг нь амьдардаг ч бүс нутаг бүр өөрийн байгаль, хоол, аялгатай:\n• Бретань (la Bretagne): кельт уг үндэс, бин, алимны дарс, далай.\n• Норманд: цөцгий, камамбер бяслаг, алим, Мон-Сен-Мишель.\n• Эльзас: модон хүрээт байшин, Зул сарын үзэсгэлэн, Европын парламентын суудал Страсбург.\n• Прованс ба Кот д'Азюр: лаванда, чидуны тос, Марсель, Газрын дундад тэнгис.\n• Альпийн нуруу: цанын спорт, Баруун Европын хамгийн өндөр оргил, 4800 орчим метр өндөр Монблан.\n• Бордо, Бургунд, Шампань: дэлхийд алдартай дарсны бүс нутгууд.\n\нНийслэлийнхнийг les Parisiens гэдэг; бусад бүх газрыг заримдаа la province гэж нэрлэдэг.",
    ),
    N(
      "La francophonie: French is also the language of Quebec, Wallonia and Brussels, western Switzerland and much of West and Central Africa. Kinshasa is one of the largest French-speaking cities in the world.",
      "La francophonie: франц хэл мөн Квебек, Валлони ба Брюссель, баруун Швейцарь, Баруун ба Төв Африкийн ихэнх хэсгийн хэл. Киншаса бол дэлхийн хамгийн том франц хэлтэй хотуудын нэг.",
    ),
  ],
  [
    ["l'Hexagone (m)", "лэгзагон", "mainland France (“the hexagon”)", "эх газрын Франц"],
    ["la région", "ла рэжьон", "region", "бүс нутаг"],
    ["la Bretagne", "ла брөтань", "Brittany", "Бретань"],
    ["la montagne", "ла монтань", "mountain(s)", "уул"],
    ["la mer", "ла мэр", "the sea", "далай"],
    ["la francophonie", "ла франкофони", "the French-speaking world", "франц хэлтэн ертөнц"],
  ],
  [
    ["Je viens de Bretagne, mais j'habite à Paris.", "жө вьен дө брөтань, мэ жабит а пари", "I'm from Brittany, but I live in Paris.", "Би Бретанаас гаралтай, гэхдээ Парист амьдардаг."],
    ["En été, nous allons à la mer ou à la montagne.", "ан нэтэ, ну залон а ла мэр у а ла монтань", "In summer we go to the seaside or the mountains.", "Зун бид далайн эрэг эсвэл уул руу явдаг."],
  ],
  [
    ["Why is mainland France called l'Hexagone?", "Эх газрын Францыг яагаад l'Hexagone гэдэг вэ?", [["because of its six-sided shape", "зургаан талт хэлбэрийнх нь улмаас"], ["because it has six regions", "зургаан бүс нутагтай учраас"], ["because of six kings", "зургаан хааны улмаас"]], 0],
    ["Strasbourg, in Alsace, is the seat of…", "Эльзасын Страсбургт… байрладаг", [["the European Parliament", "Европын парламент"], ["the French government", "Францын засгийн газар"], ["the United Nations", "НҮБ"]], 0],
    ["Mont Blanc is about…", "Монблан ойролцоогоор…", [["4,800 m high", "4800 м өндөр"], ["2,000 m high", "2000 м өндөр"], ["8,800 m high", "8800 м өндөр"]], 0],
  ],
  true,
);

const etiquetteFr = FL(
  "etiquette-and-social-customs",
  ["Etiquette and social customs", "Ёс зүй ба нийгмийн заншил"],
  ["Bonjour first, la bise, vous, and how to behave at a French dinner.", "Эхлээд Bonjour, la bise, vous, франц зоогийн ширээний ёс."],
  12,
  [
    T(
      "The rules nobody writes down",
      "Хэн ч бичдэггүй дүрэм",
      "• Always start with Bonjour (Madame / Monsieur) — in shops, buses, offices, even before asking a stranger the way. Asking a question without it seems rude.\n• Use vous with people you don't know; wait for the other person to propose tu.\n• La bise: friends and family kiss lightly on both cheeks; the number of kisses depends on the region. In business, a firm handshake.\n• Speak quietly in public places and on the phone in trains.\n• The French enjoy debating: disagreeing openly over dinner about politics or food is a sign of interest, not of anger.",
      "• Үргэлж Bonjour (Madame / Monsieur)-оор эхэл — дэлгүүр, автобус, албан газар, танихгүй хүнээс зам асуухаас өмнө ч мөн. Түүнгүйгээр асуулт асуух нь бүдүүлэг харагдана.\n• Танихгүй хүнтэй vous хэрэглэ; tu гэж ярихыг нөгөө хүн санал болгохыг хүлээ.\n• La bise: найз нөхөд, гэр бүлийнхэн хоёр хацар дээр хөнгөн үнсдэг; үнсэлтийн тоо бүс нутгаас хамаарна. Бизнест бат гар барина.\n• Олон нийтийн газар, галт тэргэнд утсаар чимээгүй ярь.\n• Францчууд мэтгэлцэх дуртай: зоогийн үеэр улс төр, хоолны талаар нээлттэй санал зөрөлдөх нь уур биш, сонирхлын илрэл.",
    ),
    T(
      "Invited to dinner",
      "Оройн зоогт уригдвал",
      "• Arrive about ten to fifteen minutes after the time given (le quart d'heure de politesse) — never early.\n• Bring flowers, chocolates or a good dessert. Avoid chrysanthemums: they are for graves.\n• Wait for the host to say Bon appétit before eating. Keep both hands on the table (not on your lap), and put your bread directly on the tablecloth.\n• A dinner can last three hours: apéritif, starter, main course, cheese, dessert, coffee. Finishing your plate is polite.\n• The next day, send a short thank-you message.",
      "• Заасан цагаас арав, арван тав орчим минутын дараа ир (le quart d'heure de politesse) — хэзээ ч эрт бүү ир.\n• Цэцэг, шоколад эсвэл сайхан амттан авч оч. Хризантем цэцэг бүү авч оч: тэр нь булшинд зориулагдсан.\n• Гэрийн эзэн Bon appétit гэж хэлэхийг хүлээгээд идэж эхэл. Хоёр гараа ширээн дээр тавь (өвөр дээрээ биш), талхаа шууд ширээний бүтээлэг дээр тавь.\n• Оройн зоог гурван цаг үргэлжилж болно: аперитив, зууш, үндсэн хоол, бяслаг, амттан, кофе. Тавгаа хоослох нь эелдэг.\n• Маргааш нь богино талархлын захидал илгээ.",
    ),
  ],
  [
    ["la bise", "ла биз", "kiss on the cheek (greeting)", "хацар үнсэх мэндчилгээ"],
    ["tutoyer / vouvoyer", "түтуайе / вувуайе", "to say tu / to say vous", "чи гэх / та гэх"],
    ["poli(e)", "поли", "polite", "эелдэг"],
    ["l'invité(e)", "лэнвитэ", "guest", "зочин"],
    ["Bon appétit !", "бон напэти", "Enjoy your meal!", "Сайхан хооллоорой!"],
    ["Santé !", "сантэ", "Cheers! (to your health)", "Эрүүл мэндийн төлөө!"],
  ],
  [
    ["Merci pour l'invitation, c'était délicieux !", "мэрси пур лэнвитасьон, сэтэ дэлисьө", "Thank you for the invitation, it was delicious!", "Урьсанд баярлалаа, маш амттай байлаа!"],
    ["On peut se tutoyer ?", "он пө сө түтуайе", "Shall we say tu to each other?", "Бид чи гэж ярих уу?"],
  ],
  [
    ["Invited for dinner at 8 p.m., you arrive…", "Оройн 8 цагийн зоогт уригдвал та… ирнэ", [["at about 8:10–8:15", "8:10–8:15 орчим"], ["at 7:30", "7:30-д"], ["at 9:30", "9:30-д"]], 0],
    ["At a French table, your hands should be…", "Францын ширээнд гар чинь…", [["on the table", "ширээн дээр"], ["on your lap", "өвөр дээр"], ["behind your back", "араар"]], 0],
    ["Which flowers should you not bring as a gift?", "Ямар цэцгийг бэлгэнд авч очиж болохгүй вэ?", [["chrysanthemums", "хризантем"], ["roses", "сарнай"], ["tulips", "алтанзул"]], 0],
    ["Before asking a stranger the way, you first say…", "Танихгүй хүнээс зам асуухаас өмнө эхлээд…", ["Bonjour", "Salut", "Santé"], 0],
  ],
);

const everydayFr = FL(
  "traditions-and-everyday-life",
  ["Everyday life and traditions", "Өдөр тутмын амьдрал ба уламжлал"],
  ["Long lunches, the apéro, the 35-hour week, August holidays and la grève.", "Удаан үргэлжлэх өдрийн хоол, апéро, 35 цагийн ажлын долоо хоног, наймдугаар сарын амралт, la grève."],
  12,
  [
    T(
      "A French day",
      "Францын нэг өдөр",
      "Breakfast is small (coffee, bread or a croissant); lunch is a real meal and in many places shops and offices pause from about 12 to 2. Dinner is late, around 8 p.m., and often preceded by l'apéro: a drink and small snacks with friends.\n\nThe legal working week is 35 hours, and employees have at least five weeks of paid holiday a year. Many families leave in July or August — Paris becomes quieter in August. Most shops close on Sunday, though bakeries and markets open in the morning.\n\nStrikes (la grève) and demonstrations (la manif) are a normal part of public life: check the news before taking a train.",
      "Өглөөний цай бага (кофе, талх эсвэл круассан); өдрийн хоол бол жинхэнэ зоог бөгөөд олон газар дэлгүүр, оффисууд 12-оос 14 цаг орчим завсарладаг. Оройн хоол орой, 20 цаг орчимд, ихэвчлэн l'apéro-оор эхэлнэ: найзуудтайгаа уух юм, жижиг зууш.\n\нХуулиар ажлын долоо хоног 35 цаг, ажилчид жилд дор хаяж таван долоо хоног цалинтай амралттай. Олон гэр бүл 7 эсвэл 8-р сард амралтаа авдаг — наймдугаар сард Парис нам гүм болдог. Ихэнх дэлгүүр Ням гарагт хаалттай, гэхдээ талхны газар, зах өглөө ажилладаг.\n\нАжил хаялт (la grève), жагсаал (la manif) бол олон нийтийн амьдралын хэвийн хэсэг: галт тэргээр явахаасаа өмнө мэдээ шалгаарай.",
    ),
    T(
      "Practical life for a student",
      "Оюутны практик амьдрал",
      "Mongolian students in France usually apply through Campus France and get a long-stay student visa. Public universities are inexpensive compared with many countries. With la carte Vitale you are covered by the national health insurance; la mutuelle is an extra insurance. Students eat cheaply in the university restaurants (le resto U, run by the Crous).",
      "Францад суралцах монгол оюутнууд ихэвчлэн Campus France-аар дамжуулан бүртгүүлж, урт хугацааны оюутны виз авдаг. Улсын их сургуулийн төлбөр олон оронтой харьцуулахад бага. La carte Vitale-тай бол үндэсний эрүүл мэндийн даатгалд хамрагдана; la mutuelle бол нэмэлт даатгал. Оюутнууд их сургуулийн хоолны газарт (le resto U, Crous ажиллуулдаг) хямд хооллодог.",
    ),
  ],
  [
    ["l'apéro (m)", "лапэро", "pre-dinner drink and snacks", "хоолны өмнөх уулт, зууш"],
    ["les congés payés", "лэ конжэ пэйе", "paid holidays", "цалинтай амралт"],
    ["la grève", "ла грэв", "strike", "ажил хаялт"],
    ["le déjeuner", "лө дэжөнэ", "lunch", "өдрийн хоол"],
    ["la carte Vitale", "ла карт виталь", "health insurance card", "эрүүл мэндийн даатгалын карт"],
    ["le week-end", "лө викэнд", "the weekend", "амралтын өдрүүд"],
  ],
  [
    ["On prend l'apéro ce soir ?", "он пран лапэро сө суар", "Shall we have an apéro this evening?", "Өнөө орой апéро хийх үү?"],
    ["Attention, demain il y a une grève des trains.", "атансьон, дөмэн иль и а үн грэв дэ трэн", "Careful, tomorrow there's a train strike.", "Болгоомжтой, маргааш галт тэрэгний ажил хаялт болно."],
  ],
  [
    ["The legal working week in France is…", "Францад хуулиар ажлын долоо хоног…", [["35 hours", "35 цаг"], ["48 hours", "48 цаг"], ["30 hours", "30 цаг"]], 0],
    ["l'apéro is…", "l'apéro бол…", [["a drink and snacks before dinner", "оройн хоолны өмнөх уулт, зууш"], ["a breakfast", "өглөөний цай"], ["a strike", "ажил хаялт"]], 0],
    ["Paris is quietest in…", "Парис хамгийн нам гүм нь…", [["August", "наймдугаар сард"], ["December", "арванхоёрдугаар сард"], ["April", "дөрөвдүгээр сард"]], 0],
  ],
);

const cuisineFr = FL(
  "french-cuisine-and-gastronomy",
  ["Cuisine and gastronomy", "Хоол ба тансаг хоол зүй"],
  ["The gastronomic meal, bread, cheese and wine — and regional dishes.", "Тансаг зоог, талх, бяслаг, дарс — мөн бүс нутгийн хоол."],
  13,
  [
    T(
      "A meal that is world heritage",
      "Дэлхийн өв болсон зоог",
      "In 2010 UNESCO added “the gastronomic meal of the French” to its list of the intangible cultural heritage of humanity: not a dish, but the custom of sharing a carefully planned meal, choosing good products, pairing food and wine, and talking about the food at the table. In 2022 the craft and culture of the baguette were added too.\n\nThe classic order is apéritif, entrée, plat, fromage, dessert, café. Bread is on the table at every meal.",
      "2010 онд ЮНЕСКО «францчуудын тансаг зоог»-ийг хүн төрөлхтний биет бус соёлын өвийн жагсаалтад оруулсан: нэг хоол биш, харин сайтар төлөвлөсөн зоог хуваалцах, сайн бүтээгдэхүүн сонгох, хоол дарсыг хослуулах, ширээний ард хоолны тухай ярилцах заншил. 2022 онд багет талхны ур ба соёл мөн нэмэгдсэн.\n\нСонгодог дараалал: аперитив, зууш, үндсэн хоол, бяслаг, амттан, кофе. Хоол бүрд талх ширээн дээр байна.",
    ),
    T(
      "Regional dishes",
      "Бүс нутгийн хоол",
      "• Burgundy: bœuf bourguignon, beef slowly cooked in red wine — Mongolians who love beef will understand it.\n• Provence: ratatouille (vegetables) and, in Marseille, bouillabaisse (fish soup).\n• Alsace: choucroute (sauerkraut with sausages and pork).\n• Brittany: crêpes and galettes (buckwheat pancakes).\n• The Alps: fondue and raclette — melted cheese with potatoes, perfect for a Mongolian winter.\n• Everywhere: steak-frites, quiche, croque-monsieur and, for dessert, crème brûlée, tarte Tatin or macarons.\nFrance produces hundreds of cheeses — camembert, brie, roquefort, comté — and serves them before dessert.",
      "• Бургунд: bœuf bourguignon, улаан дарсанд удаан чанасан үхрийн мах — үхрийн маханд дуртай монголчууд ойлгоно.\n• Прованс: ratatouille (хүнсний ногоо), Марсельд bouillabaisse (загасны шөл).\n• Эльзас: choucroute (даршилсан байцаа, хиам, гахайн мах).\n• Бретань: бин ба galettes (сагаганы гурилан бин).\n• Альп: fondue, raclette — төмстэй хайлсан бяслаг, монгол өвөлд яг таарна.\n• Хаа сайгүй: steak-frites, quiche, croque-monsieur, амттанд crème brûlée, tarte Tatin эсвэл macarons.\нФранц хэдэн зуун төрлийн бяслаг үйлдвэрлэдэг — камамбер, бри, рокфор, конте — тэдгээрийг амттаны өмнө иддэг.",
    ),
  ],
  [
    ["la gastronomie", "ла гастрономи", "gastronomy, fine food", "тансаг хоол зүй"],
    ["la recette", "ла рөсэт", "recipe", "жор"],
    ["le vin rouge / blanc", "лө вэн руж / блан", "red / white wine", "улаан / цагаан дарс"],
    ["délicieux / délicieuse", "дэлисьө / дэлисьөз", "delicious", "амттай"],
    ["la crêpe", "ла крэп", "thin pancake", "бин, нимгэн хуушуур"],
    ["le boulanger", "лө буланжэ", "baker", "талхчин"],
  ],
  [
    ["Le bœuf bourguignon est un plat de Bourgogne.", "лө бөф бургиньон э тэн пла дө бургонь", "Bœuf bourguignon is a dish from Burgundy.", "Бёф бургиньон бол Бургундын хоол."],
    ["En France, on mange le fromage avant le dessert.", "ан франс, он манж лө фромаж аван лө дэсэр", "In France, cheese is eaten before dessert.", "Францад бяслагийг амттаны өмнө иддэг."],
  ],
  [
    ["In 2010 UNESCO listed…", "2010 онд ЮНЕСКО… -г бүртгэсэн", [["the gastronomic meal of the French", "францчуудын тансаг зоог"], ["the croissant", "круассан"], ["French wine", "франц дарс"]], 0],
    ["Raclette and fondue come from…", "Raclette, fondue… -ээс гаралтай", [["the Alps", "Альпийн нуруу"], ["Brittany", "Бретань"], ["Provence", "Прованс"]], 0],
    ["In a French meal, cheese comes…", "Франц зоогт бяслаг…", [["before dessert", "амттаны өмнө"], ["first", "хамгийн эхэнд"], ["after coffee", "кофены дараа"]], 0],
    ["Bouillabaisse is…", "Bouillabaisse бол…", [["a fish soup from Marseille", "Марселийн загасны шөл"], ["a cake from Paris", "Парисын бялуу"], ["a cheese", "бяслаг"]], 0],
  ],
);

const festivalsFr = FL(
  "festivals-and-celebrations",
  ["Festivals and celebrations", "Баяр наадам"],
  ["From the galette des rois to the 14th of July and the Fête de la Musique.", "Galette des rois-оос 7-р сарын 14, Fête de la Musique хүртэл."],
  12,
  [
    T(
      "The French year",
      "Францын жил",
      "• January — l'Épiphanie: families share la galette des rois, a pastry with a small charm (la fève) hidden inside; whoever finds it becomes king or queen for the day and wears a paper crown.\n• 2 February — la Chandeleur: everyone makes crêpes.\n• 1 April — poisson d'avril: children stick paper fish on people's backs.\n• 1 May — Labour Day: people give each other lily of the valley (le muguet) for luck.\n• 21 June — la Fête de la Musique (since 1982): free concerts in every street on the longest day of the year.\n• 14 July — la Fête nationale (le 14 Juillet): a military parade on the Champs-Élysées in the morning and fireworks at night. It recalls the storming of the Bastille in 1789.\n• 1 November — la Toussaint: families visit graves with chrysanthemums.\n• 8 December — la Fête des Lumières in Lyon: the whole city is lit up.\n• 24–25 December — Noël: le réveillon, a long Christmas Eve dinner with oysters, foie gras and la bûche de Noël, a log-shaped cake. Joyeux Noël !",
      "• 1-р сар — l'Épiphanie: гэр бүлүүд дотор нь жижиг сахиус (la fève) нуусан la galette des rois боов хуваалцдаг; түүнийг олсон хүн тухайн өдөр хаан эсвэл хатан болж, цаасан титэм өмсдөг.\n• 2-р сарын 2 — la Chandeleur: бүгд бин хийдэг.\n• 4-р сарын 1 — poisson d'avril: хүүхдүүд хүмүүсийн нуруунд цаасан загас наадаг.\n• 5-р сарын 1 — Хөдөлмөрийн баяр: хүмүүс аз дэмжинэ гэж бие биедээ хөндийн сараана (le muguet) бэлэглэдэг.\n• 6-р сарын 21 — la Fête de la Musique (1982 оноос): жилийн хамгийн урт өдөр гудамж бүрт үнэгүй тоглолт.\n• 7-р сарын 14 — Үндэсний баяр (le 14 Juillet): өглөө Елисейн талбайн өргөн чөлөөнд цэргийн парад, шөнө салют. 1789 онд Бастилийг эзэлснийг дурсдаг.\n• 11-р сарын 1 — la Toussaint: гэр бүлүүд хризантем барин булш эргэдэг.\n• 12-р сарын 8 — Лионы la Fête des Lumières: бүх хот гэрэлтдэг.\n• 12-р сарын 24–25 — Noël: le réveillon, хясаа, фуа гра, гуалин хэлбэртэй la bûche de Noël бялуутай Зул сарын өмнөх удаан оройн зоог. Joyeux Noël !",
    ),
    N(
      "Like Naadam for Mongolia, the 14th of July is the day France celebrates itself — but with fireworks instead of horse races.",
      "Монголын Наадам шиг 7-р сарын 14 бол Франц өөрийгөө тэмдэглэдэг өдөр — гэхдээ морин уралдааны оронд салюттай.",
    ),
  ],
  [
    ["la fête", "ла фэт", "celebration, party", "баяр, үдэшлэг"],
    ["la fête nationale", "ла фэт насьональ", "national day", "үндэсний баяр"],
    ["le feu d'artifice", "лө фө дартифис", "fireworks", "салют"],
    ["Joyeux Noël !", "жуайө ноэль", "Merry Christmas!", "Зул сарын мэнд!"],
    ["Bonne année !", "бон нанэ", "Happy New Year!", "Шинэ оны мэнд!"],
    ["Bon anniversaire !", "бон нанивэрсэр", "Happy birthday!", "Төрсөн өдрийн мэнд!"],
  ],
  [
    ["Le 14 juillet, on regarde le feu d'artifice.", "лө катор жюийе, он рөгард лө фө дартифис", "On the 14th of July we watch the fireworks.", "7-р сарын 14-нд бид салют үздэг."],
    ["J'ai trouvé la fève, je suis la reine !", "жэ трувэ ла фэв, жө сүи ла рэн", "I found the charm, I'm the queen!", "Би сахиусыг оллоо, би хатан боллоо!"],
  ],
  [
    ["The Fête de la Musique is on…", "Fête de la Musique… болдог", [["21 June", "6-р сарын 21-нд"], ["14 July", "7-р сарын 14-нд"], ["1 May", "5-р сарын 1-нд"]], 0],
    ["In the galette des rois, whoever finds la fève…", "Galette des rois-д la fève олсон хүн…", [["becomes king or queen for the day", "тухайн өдөр хаан эсвэл хатан болно"], ["pays for the cake", "бялууны мөнгийг төлнө"], ["must sing", "дуулах ёстой"]], 0],
    ["The 14th of July recalls…", "7-р сарын 14 нь… -ийг дурсдаг", [["the storming of the Bastille in 1789", "1789 онд Бастилийг эзэлсэн"], ["the end of the Second World War", "Дэлхийн 2-р дайны төгсгөл"], ["Napoleon's birthday", "Наполеоны төрсөн өдөр"]], 0],
    ["On 1 May the French give each other…", "5-р сарын 1-нд францчууд бие биедээ… бэлэглэдэг", [["lily of the valley", "хөндийн сараана"], ["chocolate eggs", "шоколадан өндөг"], ["crêpes", "бин"]], 0],
  ],
);

export const frenchCulture: Course = {
  slug: "french-culture-and-customs",
  category: "french",
  subject: "fr",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("French Culture and Customs", "Францын соёл, ёс заншил"),
  subtitle: bi("Regions, etiquette, everyday life, food and the festivals of the French year.", "Бүс нутаг, ёс зүй, өдөр тутмын амьдрал, хоол, Францын жилийн баярууд."),
  description: bi(
    "What to know before you study, work or travel in France: the regions and their lifestyles, the unwritten rules of Bonjour, la bise and vous, how to behave at a French dinner, long lunches, the apéro and August holidays, the gastronomic meal and regional dishes, and the festivals of the year from the galette des rois to the 14th of July. Short, practical lessons with the words you'll need.",
    "Францад суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: бүс нутгууд ба тэдний амьдралын хэв маяг, Bonjour, la bise, vous-ийн бичигдээгүй дүрэм, франц зоогийн ширээний ёс, удаан үргэлжлэх өдрийн хоол, апéро, наймдугаар сарын амралт, тансаг зоог ба бүс нутгийн хоол, galette des rois-оос 7-р сарын 14 хүртэлх жилийн баярууд. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/french/mont-saint-michel.jpg",
  imageAlt: bi("Mont-Saint-Michel in Normandy", "Нормандын Мон-Сен-Мишель"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Know the regions of France and the wider French-speaking world", "Францын бүс нутгууд, франц хэлтэн ертөнцийг мэдэх"),
    bi("Follow French etiquette in shops, at work and at dinner", "Дэлгүүр, ажил, зоогийн ширээнд Францын ёс зүйг баримтлах"),
    bi("Understand everyday life, food customs and regional dishes", "Өдөр тутмын амьдрал, хоолны заншил, бүс нутгийн хоолыг ойлгох"),
    bi("Know the main festivals and how to wish people well", "Гол баярууд, хэрхэн баяр хүргэхийг мэдэх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: varyAnswers([
    mod(1, "regions-and-manners", ["Regions and Manners", "Бүс нутаг ба ёс зүй"], ["France and its regions, and the rules of politeness.", "Франц ба түүний бүс нутаг, эелдэг байдлын дүрэм."], [regionsFr, etiquetteFr]),
    mod(2, "daily-life-food-and-festivals", ["Daily Life, Food and Festivals", "Өдөр тутам, хоол, баяр"], ["Everyday life, the French table and the year's celebrations.", "Өдөр тутмын амьдрал, франц ширээ, жилийн баярууд."], [everydayFr, cuisineFr, festivalsFr]),
  ]),
};

// ───────────── History ─────────────

const gaulFr = FL(
  "gaul-and-rome",
  ["Ancient Gaul and Rome", "Эртний Галл ба Ром"],
  ["The Gauls, Vercingetorix and Caesar, Latin, and how the Franks gave France its name.", "Галлууд, Верцингеторикс ба Цезарь, латин хэл, франкууд Францад хэрхэн нэр өгсөн бэ."],
  12,
  [
    T(
      "From Gaul to France",
      "Галлаас Франц хүртэл",
      "Two thousand years ago the land of France was Gaul (la Gaule), home to Celtic tribes, the Gauls. Between 58 and 50 BC the Roman general Julius Caesar conquered it. The Gaulish chief Vercingetorix united the tribes against him but surrendered after the siege of Alesia in 52 BC; he is remembered as the first French national hero.\n\nFor five centuries Gaul was Roman: cities like Lyon (Lugdunum), roads, aqueducts such as the Pont du Gard, and the Latin language, from which French grew. When the Western Roman Empire fell in the 5th century, Germanic peoples arrived. The Franks, under their king Clovis, who became a Christian around 500, took most of Gaul. Their name gave the country its name: France, the land of the Franks.",
      "Хоёр мянган жилийн өмнө Францын газар нутаг нь кельт овог аймгууд болох галлуудын өлгий Галл (la Gaule) байв. МЭӨ 58–50 оны хооронд Ромын жанжин Юлий Цезарь түүнийг эзлэв. Галлын удирдагч Верцингеторикс овгуудыг түүний эсрэг нэгтгэсэн боловч МЭӨ 52 онд Алезийн бүслэлтийн дараа бууж өгсөн; түүнийг Францын анхны үндэсний баатар хэмээн дурсдаг.\n\нТаван зууны турш Галл Ромын мэдэлд байв: Лион (Лугдунум) зэрэг хотууд, замууд, Pont du Gard зэрэг усны суваг, мөн франц хэл үүссэн латин хэл. V зуунд Баруун Ромын эзэнт гүрэн унахад герман ард түмнүүд ирэв. 500 орчим онд христийн шашин шүтэх болсон хаан Хлодвигийн удирдлага дор франкууд Галлын ихэнхийг эзэлжээ. Тэдний нэр улсад нэр өгсөн: Франц, франкуудын нутаг.",
    ),
    N(
      "The famous comic Astérix (from 1959) shows a small Gaulish village resisting Caesar — a joke on the French love of independence.",
      "Алдарт комикс Астерикс (1959 оноос) Цезарийг эсэргүүцэж буй галлын жижиг тосгоныг харуулдаг — францчуудын тусгаар байдалд дурлах сэтгэлийг шоолсон хошигнол.",
    ),
  ],
  [
    ["la Gaule", "ла гол", "Gaul", "Галл"],
    ["les Gaulois", "лэ голуа", "the Gauls", "галлууд"],
    ["l'Empire romain", "ланпир роман", "the Roman Empire", "Ромын эзэнт гүрэн"],
    ["le latin", "лө латэн", "Latin", "латин хэл"],
    ["les Francs", "лэ фран", "the Franks", "франкууд"],
    ["le siècle", "лө сьекль", "century", "зуун"],
  ],
  [
    ["Le français vient du latin.", "лө франсэ вьен дү латэн", "French comes from Latin.", "Франц хэл латин хэлнээс гаралтай."],
    ["Vercingétorix a perdu contre César à Alésia.", "вэрсэнжэторикс а пэрдү контр сэзар а алэзиа", "Vercingetorix lost to Caesar at Alesia.", "Верцингеторикс Алезид Цезарьт ялагдсан."],
  ],
  [
    ["Julius Caesar conquered Gaul in…", "Юлий Цезарь Галлыг… эзэлсэн", [["58–50 BC", "МЭӨ 58–50 онд"], ["AD 800", "МЭ 800 онд"], ["1066", "1066 онд"]], 0],
    ["The name “France” comes from…", "“Франц” гэдэг нэр… -ээс гаралтай", [["the Franks", "франкууд"], ["the Gauls", "галлууд"], ["the Romans", "ромчууд"]], 0],
    ["French grew mainly from…", "Франц хэл голчлон… -аас үүссэн", [["Latin", "латин хэл"], ["Celtic", "кельт хэл"], ["Greek", "грек хэл"]], 0],
  ],
  true,
);

const medievalFr = FL(
  "medieval-france-and-the-mongols",
  ["Medieval France — and the Mongols", "Дундад зууны Франц — ба Монголчууд"],
  ["Charlemagne, cathedrals, Saint Louis's envoy to Karakorum, Joan of Arc and the birth of official French.", "Их Карл, сүм хийдүүд, Гэгээн Луйгийн Хархорумд илгээсэн элч, Жанна д'Арк, албан ёсны франц хэлний үүсэл."],
  14,
  [
    T(
      "Kings and cathedrals",
      "Хаад ба сүм хийдүүд",
      "In 800 the Frankish king Charlemagne was crowned emperor in Rome and ruled much of Western Europe. After his empire was divided, the Capetian kings, from Hugh Capet in 987, slowly built the kingdom of France around Paris. The Middle Ages filled the country with Gothic cathedrals: Notre-Dame de Paris was begun in 1163, Chartres rebuilt from 1194.\n\nFrom 1337 to 1453 France and England fought the Hundred Years' War. A young peasant woman, Joan of Arc (Jeanne d'Arc), led the French army to lift the siege of Orléans in 1429; captured, she was burned at Rouen in 1431 and later became a national symbol and a saint.\n\nIn 1539 King Francis I ordered that official documents be written in French instead of Latin (the Ordinance of Villers-Cotterêts) — a key step for the French language.",
      "800 онд франкийн хаан Их Карл Ромд эзэн хаан цол хүртэж, Баруун Европын ихэнхийг захирч байв. Түүний эзэнт гүрэн хуваагдсаны дараа 987 оны Гюг Капетаас эхэлсэн Капетийн хаад Парисыг тойрон Францын хаант улсыг аажмаар байгуулжээ. Дундад зуунд улс нутаг готик сүмүүдээр дүүрсэн: Парисын Нотр-Дамыг 1163 онд барьж эхэлсэн, Шартрыг 1194 оноос дахин барьсан.\n\n1337–1453 онд Франц, Англи Зуун жилийн дайнд тулалдав. Залуу тариачин бүсгүй Жанна д'Арк 1429 онд Францын армийг удирдан Орлеаны бүслэлтийг цуцлуулсан; олзлогдож, 1431 онд Руанд галд шатаагдсан бөгөөд хожим үндэсний бэлгэ тэмдэг, гэгээнтэн болсон.\n\n1539 онд хаан I Франциск албан баримт бичгийг латины оронд франц хэлээр бичих зарлиг гаргасан (Вилле-Котрегийн зарлиг) — франц хэлний хувьд чухал алхам.",
    ),
    T(
      "France and the Mongol Empire",
      "Франц ба Монголын эзэнт гүрэн",
      "In the 13th century the kings of France and the Mongol rulers exchanged envoys. King Louis IX (Saint Louis) sent the Franciscan friar William of Rubruck, who reached the court of Möngke Khan at Karakorum in 1254. His report describes the city, the khan's palace, the silver tree fountain made by the Parisian goldsmith Guillaume Boucher — a Frenchman living in Karakorum — and debates between religions held before the khan.\n\nLater the Ilkhan Arghun, ruler of the Mongol state in Persia, wrote to King Philip IV in 1289 proposing an alliance. His letter, written in the Mongolian script, is still kept in the French National Archives in Paris.",
      "XIII зуунд Францын хаад, Монголын хаад элч солилцож байв. Хаан IX Луй (Гэгээн Луй) францискан лам Гийом Рубрукийг илгээж, тэрээр 1254 онд Хархорумд Мөнх хааны ордонд хүрсэн. Түүний тайланд хот, хааны ордон, Хархорумд амьдарч байсан франц хүн, Парисын алтны дархан Гийом Бушегийн хийсэн мөнгөн модон усан оргилуур, хааны өмнө болсон шашин хоорондын мэтгэлцээнийг дүрсэлсэн байдаг.\n\нХожим нь Персийн Монгол улсын захирагч Ил хаан Аргун 1289 онд хаан IV Филиппт холбоо байгуулахыг санал болгон захидал бичжээ. Монгол бичгээр бичсэн тэр захидал одоо ч Парисын Францын үндэсний архивт хадгалагдаж байна.",
    ),
  ],
  [
    ["le roi / la reine", "лө руа / ла рэн", "king / queen", "хаан / хатан"],
    ["le Moyen Âge", "лө муайен наж", "the Middle Ages", "Дундад зуун"],
    ["la cathédrale", "ла катэдраль", "cathedral", "сүм, катедрал"],
    ["la guerre", "ла гэр", "war", "дайн"],
    ["l'ambassadeur (m)", "ламбасадөр", "ambassador, envoy", "элчин"],
    ["la lettre", "ла лэтр", "letter", "захидал"],
  ],
  [
    ["Guillaume de Rubrouck est allé à Karakorum.", "гийом дө рүбрук э талэ а каракорум", "William of Rubruck went to Karakorum.", "Гийом Рубрук Хархорум руу явсан."],
    ["La lettre d'Arghoun est écrite en écriture mongole.", "ла лэтр даргун э тэкрит ан нэкритүр монголь", "Arghun's letter is written in the Mongolian script.", "Аргуны захидал монгол бичгээр бичигдсэн."],
  ],
  [
    ["Who sent William of Rubruck to the Mongols?", "Гийом Рубрукийг Монголд хэн илгээсэн бэ?", [["King Louis IX (Saint Louis)", "Хаан IX Луй (Гэгээн Луй)"], ["Napoleon", "Наполеон"], ["Charlemagne", "Их Карл"]], 0],
    ["Arghun's 1289 letter to Philip IV is kept…", "Аргуны 1289 оны IV Филиппт бичсэн захидал… хадгалагдаж байна", [["in the French National Archives in Paris", "Парисын Францын үндэсний архивт"], ["in Karakorum", "Хархорумд"], ["in Rome", "Ромд"]], 0],
    ["Joan of Arc lifted the siege of…", "Жанна д'Арк… -ын бүслэлтийг цуцлуулсан", ["Orléans", "Paris", "Lyon"], 0],
    ["In 1539 Francis I made French the language of…", "1539 онд I Франциск франц хэлийг… хэл болгосон", [["official documents", "албан баримт бичгийн"], ["the Church", "сүмийн"], ["poetry only", "зөвхөн яруу найргийн"]], 0],
  ],
);

const revolutionFr = FL(
  "versailles-and-the-revolution",
  ["Versailles and the Revolution", "Версаль ба Хувьсгал"],
  ["The Sun King, the Enlightenment, 1789 and Liberté, égalité, fraternité.", "Нарны хаан, Гэгээрэл, 1789 он, Liberté, égalité, fraternité."],
  14,
  [
    image("/images/french/versailles-mirrors.jpg", bi("The Hall of Mirrors at the Palace of Versailles", "Версалийн ордны Толин танхим"), bi("Galerie des Glaces, Versailles. Photo: Myrabella, Wikimedia Commons, CC BY-SA 3.0.", "Толин танхим, Версаль. Зураг: Myrabella, Wikimedia Commons, CC BY-SA 3.0.")),
    T(
      "The Sun King",
      "Нарны хаан",
      "Louis XIV, the Sun King, reigned from 1643 to 1715 — 72 years. He moved the court to the enormous Palace of Versailles near Paris, with its Hall of Mirrors and gardens, and ruled as an absolute monarch: “L'État, c'est moi” (I am the State) is the phrase people remember, even if he probably never said it.\n\nIn the 18th century the writers of the Enlightenment (les Lumières) — Voltaire, Montesquieu, Rousseau, and Diderot with his great Encyclopédie — argued for reason, tolerance and the separation of powers.",
      "Нарны хаан XIV Луй 1643–1715 онд — 72 жил хаанчилжээ. Тэр ордноо Парисын ойролцоох Толин танхим, цэцэрлэгтэй асар том Версалийн ордон руу нүүлгэж, туйлын эрхт хаан болж захирчээ: «L'État, c'est moi» (Төр бол би) гэдэг хэллэгийг хүмүүс санадаг, хэдийгээр тэр үүнийг хэлээгүй байх магадлалтай.\n\nXVIII зуунд Гэгээрлийн (les Lumières) зохиолчид — Вольтер, Монтескьё, Руссо, агуу Нэвтэрхий толь бичгээрээ Дидро — оюун ухаан, хүлцэл, эрх мэдлийн хуваарилалтыг дэмжин тэмцэж байв.",
    ),
    T(
      "1789",
      "1789 он",
      "In 1789 the kingdom was bankrupt and bread was expensive. On 14 July 1789 the people of Paris stormed the Bastille, a royal prison. In August the Assembly abolished the privileges of the nobles and adopted the Declaration of the Rights of Man and of the Citizen: “Men are born and remain free and equal in rights.”\n\nThe monarchy fell in 1792 and the First Republic was proclaimed; King Louis XVI was executed in 1793, followed by the Terror, when thousands were guillotined. The Revolution gave France its motto Liberté, égalité, fraternité, its tricolour flag, its anthem La Marseillaise and the metric system.",
      "1789 онд хаант улс дампуурч, талх үнэтэй болсон байв. 1789 оны 7-р сарын 14-нд Парисын ард түмэн хааны шорон Бастилийг эзэлсэн. 8-р сард Ассамблей язгууртны давуу эрхийг халж, Хүн ба иргэний эрхийн тунхаглалыг баталсан: «Хүн төрөлхтөн эрхийн хувьд эрх чөлөөтэй, тэгш төрж, тийм хэвээр байна.»\n\нХаант засаг 1792 онд унаж, Нэгдүгээр Бүгд Найрамдах Улс тунхаглагдсан; хаан XVI Луйг 1793 онд цаазалсан бөгөөд дараа нь мянга мянган хүнийг гильотинд цаазалсан Терроры үе иржээ. Хувьсгал Францад Liberté, égalité, fraternité (Эрх чөлөө, тэгш байдал, ахан дүүсэл) уриа, гурван өнгийн туг, «Марсельез» сүлд дуулал, метрийн системийг өгсөн.",
    ),
  ],
  [
    ["le château", "лө шато", "palace, castle", "ордон, цайз"],
    ["la Révolution", "ла рэволүсьон", "the Revolution", "Хувьсгал"],
    ["la liberté", "ла либэртэ", "freedom", "эрх чөлөө"],
    ["l'égalité (f)", "лэгалитэ", "equality", "тэгш байдал"],
    ["la fraternité", "ла фратэрнитэ", "brotherhood", "ахан дүүсэл"],
    ["la République", "ла рэпүблик", "the Republic", "Бүгд Найрамдах Улс"],
  ],
  [
    ["Le 14 juillet 1789, le peuple prend la Bastille.", "лө катор жюийе диз-сэт-сан-катрө-вэн-нөф, лө пөпль пран ла бастий", "On 14 July 1789 the people take the Bastille.", "1789 оны 7-р сарын 14-нд ард түмэн Бастилийг эзэлдэг."],
    ["La devise de la France est « Liberté, égalité, fraternité ».", "ла дөвиз дө ла франс э либэртэ, эгалитэ, фратэрнитэ", "The motto of France is “Liberty, equality, fraternity”.", "Францын уриа «Эрх чөлөө, тэгш байдал, ахан дүүсэл»."],
  ],
  [
    ["Louis XIV moved the court to…", "XIV Луй ордноо… руу нүүлгэсэн", ["Versailles", "Lyon", "Orléans"], 0],
    ["What happened on 14 July 1789?", "1789 оны 7-р сарын 14-нд юу болсон бэ?", [["the storming of the Bastille", "Бастилийг эзэлсэн"], ["Napoleon became emperor", "Наполеон эзэн хаан болсон"], ["the Eiffel Tower opened", "Эйфелийн цамхаг нээгдсэн"]], 0],
    ["Voltaire, Rousseau and Diderot were writers of…", "Вольтер, Руссо, Дидро… -ийн зохиолчид байв", [["the Enlightenment", "Гэгээрэл"], ["the Middle Ages", "Дундад зуун"], ["the New Wave", "Шинэ давалгаа"]], 0],
    ["The national anthem of France is…", "Францын сүлд дуулал…", ["La Marseillaise", "La Vie en rose", "Frère Jacques"], 0],
  ],
);

const napoleonFr = FL(
  "napoleon-and-modern-france",
  ["Napoleon and the making of modern France", "Наполеон ба орчин үеийн Францын бүтээн байгуулалт"],
  ["The Civil Code, Waterloo, revolutions, Haussmann's Paris and the Eiffel Tower.", "Иргэний хууль, Ватерлоо, хувьсгалууд, Хауссманы Парис, Эйфелийн цамхаг."],
  13,
  [
    T(
      "Napoleon",
      "Наполеон",
      "Napoleon Bonaparte, a general born in Corsica in 1769, took power in 1799 and crowned himself emperor in 1804. His armies conquered much of Europe until the disastrous Russian campaign of 1812 and his final defeat at Waterloo in 1815.\n\nHis lasting work is at home: the Civil Code of 1804 (equality before the law, property, family law — copied by many countries), the prefects, the lycées and the Bank of France. Many compare him to Chinggis Khaan as a conqueror who was also a lawgiver.",
      "1769 онд Корсикт төрсөн жанжин Наполеон Бонапарт 1799 онд засгийн эрхийг авч, 1804 онд өөрийгөө эзэн хаанаар өргөмжилжээ. Түүний арми 1812 оны гамшигт Оросын аян дайн, 1815 оны Ватерлоогийн эцсийн ялагдал хүртэл Европын ихэнхийг эзэлсэн.\n\нТүүний мөнхийн бүтээл нь дотооддоо: 1804 оны Иргэний хууль (хуулийн өмнө тэгш байдал, өмч, гэр бүлийн эрх зүй — олон улс хуулбарласан), префектүүд, лицейнүүд, Францын банк. Олон хүн түүнийг хууль тогтоогч ч байсан байлдан дагуулагч хэмээн Чингис хаантай зүйрлэдэг.",
    ),
    T(
      "The long 19th century",
      "Урт XIX зуун",
      "After Napoleon, France tried kings again, then revolutions in 1830 and 1848, a Second Republic and a Second Empire under Napoleon III (1852–1870). Under him Baron Haussmann rebuilt Paris with the wide boulevards and cream-coloured buildings you see today.\n\nDefeat by Prussia in 1870–71 brought the Third Republic, which lasted until 1940. It made primary school free, secular and compulsory (1881–82), separated Church and State in 1905 (the principle of laïcité), and celebrated the centenary of the Revolution with the Exposition Universelle of 1889 — for which Gustave Eiffel built his tower.",
      "Наполеоны дараа Франц дахин хаадтай болох оролдлого хийж, 1830, 1848 онд хувьсгал гарч, Хоёрдугаар Бүгд Найрамдах Улс, III Наполеоны үеийн Хоёрдугаар эзэнт гүрэн (1852–1870) байгуулагджээ. Түүний үед барон Хауссман Парисыг өнөөгийн өргөн өргөн чөлөө, цөцгийн өнгөтэй барилгуудтай болгон шинэчлэн барьсан.\n\n1870–71 онд Пруссид ялагдсанаар 1940 он хүртэл оршсон Гуравдугаар Бүгд Найрамдах Улс бий болжээ. Тэр бага сургуулийг үнэгүй, шашингүй, албан журмын болгож (1881–82), 1905 онд сүм, төрийг тусгаарлаж (laïcité зарчим), Хувьсгалын зуун жилийн ойг 1889 оны Дэлхийн үзэсгэлэнгээр тэмдэглэсэн — түүнд зориулж Гюстав Эйфель цамхгаа барьсан.",
    ),
  ],
  [
    ["l'empereur (m)", "лампөрөр", "emperor", "эзэн хаан"],
    ["le Code civil", "лө код сивиль", "the Civil Code", "Иргэний хууль"],
    ["la bataille", "ла батай", "battle", "тулаан"],
    ["le boulevard", "лө булвар", "boulevard", "өргөн чөлөө"],
    ["la laïcité", "ла лаиситэ", "secularism (state neutral in religion)", "төр шашны тусгаарлал"],
    ["l'exposition universelle", "лэкспозисьон үнивэрсэль", "world's fair", "дэлхийн үзэсгэлэн"],
  ],
  [
    ["Napoléon devient empereur en 1804.", "наполэон дөвьен ампөрөр ан диз-уит-сан-катр", "Napoleon becomes emperor in 1804.", "Наполеон 1804 онд эзэн хаан болдог."],
    ["La tour Eiffel a été construite pour l'Exposition universelle de 1889.", "ла тур эфэль а этэ констрюит пур лэкспозисьон үнивэрсэль дө диз-уит-сан-катрө-вэн-нөф", "The Eiffel Tower was built for the 1889 World's Fair.", "Эйфелийн цамхгийг 1889 оны Дэлхийн үзэсгэлэнд зориулж барьсан."],
  ],
  [
    ["Napoleon's lasting legal work is…", "Наполеоны хуулийн мөнхийн бүтээл бол…", [["the Civil Code of 1804", "1804 оны Иргэний хууль"], ["the Declaration of 1789", "1789 оны тунхаглал"], ["the Treaty of Rome", "Ромын гэрээ"]], 0],
    ["Napoleon was finally defeated at…", "Наполеон эцэст нь… -д ялагдсан", ["Waterloo", "Alésia", "Verdun"], 0],
    ["Who rebuilt Paris with wide boulevards?", "Парисыг өргөн чөлөөтэй болгон хэн шинэчилсэн бэ?", [["Baron Haussmann", "Барон Хауссман"], ["Gustave Eiffel", "Гюстав Эйфель"], ["Louis XIV", "XIV Луй"]], 0],
    ["Laïcité (1905) means…", "Laïcité (1905) гэдэг нь…", [["Church and State are separate", "сүм, төр тусдаа"], ["the king is head of the Church", "хаан сүмийн тэргүүн"], ["school is private", "сургууль хувийн"]], 0],
  ],
);

const twentiethFr = FL(
  "france-in-the-20th-century",
  ["France in the 20th century", "XX зууны Франц"],
  ["Two world wars, de Gaulle, the Fifth Republic, decolonisation and Europe.", "Хоёр дэлхийн дайн, де Голль, Тавдугаар Бүгд Найрамдах Улс, колоничлолоос ангижрал, Европ."],
  14,
  [
    T(
      "Wars",
      "Дайнууд",
      "The First World War (1914–1918) was fought largely on French soil; about 1.4 million French soldiers died. The battle of Verdun in 1916 lasted ten months.\n\nIn 1940 Germany defeated France in six weeks. The north was occupied and Marshal Pétain led a collaborating regime at Vichy. From London, General Charles de Gaulle called on the French to resist (the Appeal of 18 June 1940), and the Resistance fought in secret. After the Allied landings in Normandy on 6 June 1944, Paris was liberated in August 1944. French women voted for the first time in 1945.",
      "Нэгдүгээр дэлхийн дайн (1914–1918) голдуу Францын нутаг дэвсгэр дээр өрнөсөн; Францын 1,4 орчим сая цэрэг амь үрэгдсэн. 1916 оны Вердений тулаан арван сар үргэлжилсэн.\n\n1940 онд Герман Францыг зургаан долоо хоногт бут цохив. Хойд хэсэг эзлэгдэж, маршал Петен Вишид эзлэн түрэмгийлэгчидтэй хамтран ажилласан засгийн газрыг удирдсан. Генерал Шарль де Голль Лондоноос францчуудыг эсэргүүцэхийг уриалсан (1940 оны 6-р сарын 18-ны уриалга), Эсэргүүцлийн хөдөлгөөн нууцаар тэмцсэн. 1944 оны 6-р сарын 6-нд холбоотнууд Норманд газардсаны дараа 1944 оны наймдугаар сард Парис чөлөөлөгдсөн. Францын эмэгтэйчүүд 1945 онд анх удаа сонгуульд санал өгсөн.",
    ),
    T(
      "A new France",
      "Шинэ Франц",
      "In 1958 de Gaulle founded the Fifth Republic, with a strong president; it is still the system today. The colonial empire ended — most African colonies became independent around 1960, and Algeria in 1962 after a bitter war. In May 1968 students and workers rose up and changed French society.\n\nFrance and Germany, enemies in three wars, became the core of European unity: the Schuman Declaration (1950), the Treaty of Rome (1957), and in 2002 the euro replaced the franc. In 1981 France abolished the death penalty.",
      "1958 онд де Голль хүчирхэг ерөнхийлөгчтэй Тавдугаар Бүгд Найрамдах Улсыг үүсгэн байгуулсан; энэ нь одоо ч хүчинтэй тогтолцоо. Колонийн эзэнт гүрэн төгссөн — Африкийн ихэнх колони 1960 орчимд, Алжир ширүүн дайны дараа 1962 онд тусгаар тогтносон. 1968 оны тавдугаар сард оюутнууд, ажилчид бослого гаргаж, Францын нийгмийг өөрчилсөн.\n\нГурван дайнд дайсагнаж байсан Франц, Герман Европын нэгдлийн цөм болжээ: Шуманы тунхаглал (1950), Ромын гэрээ (1957), 2002 онд евро франкийг орлосон. 1981 онд Франц цаазаар авах ялыг халсан.",
    ),
  ],
  [
    ["la Première / Seconde Guerre mondiale", "ла прөмьер / сөгонд гэр мондьяль", "the First / Second World War", "Нэгдүгээр / Хоёрдугаар дэлхийн дайн"],
    ["l'occupation (f)", "локүпасьон", "occupation", "эзлэн түрэмгийлэл"],
    ["la Résistance", "ла рэзистанс", "the Resistance", "Эсэргүүцлийн хөдөлгөөн"],
    ["la Libération", "ла либэрасьон", "the Liberation", "Чөлөөлөлт"],
    ["l'indépendance (f)", "лэндэпанданс", "independence", "тусгаар тогтнол"],
    ["l'Union européenne", "люньон өропэен", "the European Union", "Европын холбоо"],
  ],
  [
    ["Paris est libéré en août 1944.", "пари э либэрэ ан ут диз-нөф-сан-карант-катр", "Paris is liberated in August 1944.", "Парис 1944 оны наймдугаар сард чөлөөлөгддөг."],
    ["La Cinquième République commence en 1958.", "ла сэнкьем рэпүблик комманс ан диз-нөф-сан-сэнкант-уит", "The Fifth Republic begins in 1958.", "Тавдугаар Бүгд Найрамдах Улс 1958 онд эхэлдэг."],
  ],
  [
    ["Who called on the French to resist on 18 June 1940?", "1940 оны 6-р сарын 18-нд францчуудыг эсэргүүцэхийг хэн уриалсан бэ?", [["Charles de Gaulle", "Шарль де Голль"], ["Marshal Pétain", "Маршал Петен"], ["Napoleon III", "III Наполеон"]], 0],
    ["The Fifth Republic was founded in…", "Тавдугаар Бүгд Найрамдах Улс… онд байгуулагдсан", ["1958", "1789", "1945"], 0],
    ["The euro replaced the franc in…", "Евро франкийг… онд орлосон", ["2002", "1981", "1968"], 0],
    ["French women first voted in…", "Францын эмэгтэйчүүд анх… онд санал өгсөн", ["1945", "1905", "1968"], 0],
  ],
);

const todayFr = FL(
  "modern-france-and-mongolia",
  ["Modern French society — and France and Mongolia", "Орчин үеийн Францын нийгэм — Франц ба Монгол"],
  ["How France is governed today, a diverse society, and the ties between our two countries.", "Франц өнөөдөр хэрхэн засаглагддаг, олон талт нийгэм, хоёр орны харилцаа."],
  12,
  [
    T(
      "France today",
      "Өнөөгийн Франц",
      "France is a republic with a president elected directly for five years, a prime minister and a two-chamber parliament (the National Assembly and the Senate). It is a founding member of the European Union, one of the five permanent members of the UN Security Council, and one of the world's largest economies, strong in aircraft (Airbus), luxury goods, food, tourism and nuclear energy.\n\nFrench society is diverse: millions of French people have roots in North Africa, West Africa, Southern Europe or Asia, and laïcité keeps religion out of state institutions. Debates about identity, work and the environment are lively. Recent symbols: the 2019 fire at Notre-Dame and its reopening in December 2024, and the Paris 2024 Olympic Games.",
      "Франц бол таван жилээр шууд сонгогддог ерөнхийлөгч, ерөнхий сайд, хоёр танхимтай парламент (Үндэсний ассамблей, Сенат)-тай бүгд найрамдах улс. Европын холбооны үүсгэн байгуулагч гишүүн, НҮБ-ын Аюулгүйн зөвлөлийн байнгын таван гишүүний нэг, нисэх онгоц (Airbus), тансаг бараа, хүнс, аялал жуулчлал, цөмийн эрчим хүчээр хүчирхэг дэлхийн томоохон эдийн засгийн нэг.\n\нФранцын нийгэм олон талт: сая сая францчууд Хойд Африк, Баруун Африк, Өмнөд Европ эсвэл Азиас гаралтай бөгөөд laïcité нь шашныг төрийн байгууллагаас хол байлгадаг. Өвөрмөц байдал, ажил, байгаль орчны талаарх мэтгэлцээн идэвхтэй. Сүүлийн үеийн бэлгэ тэмдэг: 2019 оны Нотр-Дамын түймэр, 2024 оны 12-р сард дахин нээгдсэн нь, мөн Парисын 2024 оны Олимпийн наадам.",
    ),
    T(
      "France and Mongolia",
      "Франц ба Монгол",
      "After the medieval envoys, the modern relationship began when France and Mongolia established diplomatic relations in 1965. France has an embassy in Ulaanbaatar, and the Alliance française there teaches French and organises cultural events. Mongolian students study in France, French archaeologists have worked on Mongolian sites, and French tourists are among the many Europeans who travel to the Gobi and the steppe.",
      "Дундад зууны элч нарын дараа Франц, Монгол 1965 онд дипломат харилцаа тогтоосноор орчин үеийн харилцаа эхэлсэн. Франц Улаанбаатарт элчин сайдын яамтай, тэндхийн Alliance française франц хэл заадаг, соёлын арга хэмжээ зохион байгуулдаг. Монгол оюутнууд Францад суралцаж, францын археологичид Монголын дурсгалт газруудад ажиллаж, франц жуулчид Говь, тал нутгаар аялдаг олон европчуудын нэг юм.",
    ),
  ],
  [
    ["le président / la présidente", "лө прэзидан / ла прэзидант", "president", "ерөнхийлөгч"],
    ["l'Assemblée nationale", "ласамблэ насьональ", "the National Assembly", "Үндэсний ассамблей"],
    ["voter", "вотэ", "to vote", "санал өгөх"],
    ["l'ambassade (f)", "ламбасад", "embassy", "элчин сайдын яам"],
    ["l'économie (f)", "лэкономи", "economy", "эдийн засаг"],
    ["la diversité", "ла дивэрситэ", "diversity", "олон талт байдал"],
  ],
  [
    ["Le président est élu pour cinq ans.", "лө прэзидан э тэлү пур сэнк ан", "The president is elected for five years.", "Ерөнхийлөгчийг таван жилээр сонгодог."],
    ["La France et la Mongolie ont des relations diplomatiques depuis 1965.", "ла франс э ла монголи он дэ рөласьон дипломатик дөпюи миль-нөф-сан-суасант-сэнк", "France and Mongolia have had diplomatic relations since 1965.", "Франц, Монгол 1965 оноос хойш дипломат харилцаатай."],
  ],
  [
    ["The French president is elected for…", "Францын ерөнхийлөгчийг… сонгодог", [["five years", "таван жилээр"], ["seven years", "долоон жилээр"], ["four years", "дөрвөн жилээр"]], 0],
    ["France and Mongolia established diplomatic relations in…", "Франц, Монгол… онд дипломат харилцаа тогтоосон", ["1965", "1921", "1990"], 0],
    ["Notre-Dame de Paris reopened after the fire in…", "Парисын Нотр-Дам түймрийн дараа… дахин нээгдсэн", [["December 2024", "2024 оны 12-р сард"], ["2019", "2019 онд"], ["2030", "2030 онд"]], 0],
  ],
);

export const frenchHistory: Course = {
  slug: "french-history-introduction",
  category: "french",
  subject: "fr",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("French History: An Introduction", "Францын түүхийн танилцуулга"),
  subtitle: bi("From the Gauls to the Fifth Republic, with France and the Mongol Empire.", "Галлуудаас Тавдугаар Бүгд Найрамдах Улс хүртэл, Франц ба Монголын эзэнт гүрэн."),
  description: bi(
    "Two thousand years of French history in six lessons: Gaul and Rome, medieval kings and cathedrals — including Saint Louis's envoy to Möngke Khan in Karakorum and the Ilkhan Arghun's letter in Mongolian script to Philip IV — Versailles and the Revolution of 1789, Napoleon and the 19th century, two world wars and the Fifth Republic, and France today, with the story of France and Mongolia.",
    "Францын хоёр мянган жилийн түүх зургаан хичээлд: Галл ба Ром, дундад зууны хаад, сүм хийдүүд — түүний дотор Гэгээн Луйгийн Хархорумд Мөнх хаанд илгээсэн элч, Ил хаан Аргуны IV Филиппт монгол бичгээр бичсэн захидал — Версаль ба 1789 оны хувьсгал, Наполеон ба XIX зуун, хоёр дэлхийн дайн ба Тавдугаар Бүгд Найрамдах Улс, өнөөгийн Франц, мөн Франц–Монголын харилцааны түүх.",
  ),
  image: "/images/french/liberty-delacroix.jpg",
  imageAlt: bi("Liberty Leading the People by Eugène Delacroix", "Эжен Делакруагийн «Ард түмнийг удирдах Эрх чөлөө»"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Know the main periods of French history from Gaul to today", "Галлаас өнөөг хүртэлх Францын түүхийн гол үеүдийг мэдэх"),
    bi("Explain why 1789 and Napoleon shaped modern France and Europe", "1789 он, Наполеон орчин үеийн Франц, Европыг хэрхэн бүрдүүлснийг тайлбарлах"),
    bi("Know the medieval contacts between France and the Mongol Empire", "Франц ба Монголын эзэнт гүрний дундад зууны харилцааг мэдэх"),
    bi("Understand how France is governed today", "Франц өнөөдөр хэрхэн засаглагддагийг ойлгох"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: varyAnswers([
    mod(1, "gaul-to-the-revolution", ["From Gaul to the Revolution", "Галлаас Хувьсгал хүртэл"], ["Rome, the Middle Ages and the Mongols, Versailles and 1789.", "Ром, Дундад зуун ба монголчууд, Версаль ба 1789 он."], [gaulFr, medievalFr, revolutionFr]),
    mod(2, "modern-france", ["Modern France", "Орчин үеийн Франц"], ["Napoleon, the 20th century and France today.", "Наполеон, XX зуун, өнөөгийн Франц."], [napoleonFr, twentiethFr, todayFr]),
  ]),
};
