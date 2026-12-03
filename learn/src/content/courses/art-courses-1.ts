import { artCourse } from "./art-common";
import { bi, image, lesson, note, q, quiz, text, w } from "./build";

// =====================================================================================
// British art, theatre and music
// =====================================================================================

const enLandscape = lesson(
  "constable-and-turner",
  bi("Painting the land: Constable and Turner", "Байгалийг зурах нь: Констебл ба Тёрнер"),
  bi("Two painters who made English landscape famous.", "Английн байгалийн зургийг алдаршуулсан хоёр зураач."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/english/art-hay-wain.jpg", bi("The Hay Wain by John Constable", "Жон Констеблийн «Өвсний тэрэг»"), bi("John Constable, The Hay Wain, 1821. National Gallery, London. Public domain.", "Жон Констебл, «Өвсний тэрэг», 1821. Лондонгийн Үндэсний галерей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "In the early 1800s two English painters turned ordinary countryside into great art. John Constable painted the fields, rivers and clouds of Suffolk, where he grew up. In The Hay Wain (1821) a farm cart crosses a shallow river under a big, moving sky. He made hundreds of cloud studies to get the sky right.\n\nJ. M. W. Turner painted light itself: sunsets, storms, fog and steam. In The Fighting Temeraire (1839) an old sailing warship is pulled by a small steam tug to be broken up, as the sun sets on the age of sail. In a 2005 BBC poll it was voted Britain's favourite painting, and Turner is on today's £20 note.",
          "1800-аад оны эхээр Английн хоёр зураач энгийн хөдөө нутгийг агуу урлаг болгосон. Жон Констебл өсөж торнисон Саффолк нутгийнхаа тал, гол, үүлсийг зурдаг байв. «Өвсний тэрэг» (1821) зурагт фермийн тэрэг том, хөдөлгөөнтэй тэнгэрийн дор гүехэн голыг гаталж байна. Тэнгэрээ үнэн зөв зурахын тулд тэр үүлсийн зуу зуун ноорог хийжээ.\n\nЖ. М. У. Тёрнер гэрлийг өөрийг нь зурдаг байв: нар жаргах, шуурга, манан, уур. «Тулалдагч Темерер» (1839) зурагт хуучин дарвуулт байлдааны хөлөг онгоцыг жижиг уурын чирэгч задлуулахаар чирч явахад дарвуулт онгоцны эрин үе нар жаргахтай хамт дуусч байна. 2005 онд BBC-ийн санал асуулгаар Британийн хамгийн дуртай зургаар шалгарсан бөгөөд Тёрнерийн хөрөг өнөөгийн 20 фунтын дэвсгэрт дээр бий.",
        ),
      ),
      image("/images/english/art-temeraire.jpg", bi("The Fighting Temeraire by J. M. W. Turner", "Ж. М. У. Тёрнерийн «Тулалдагч Темерер»"), bi("J. M. W. Turner, The Fighting Temeraire, 1839. National Gallery, London. Public domain.", "Ж. М. У. Тёрнер, «Тулалдагч Темерер», 1839. Лондонгийн Үндэсний галерей. Нийтийн өмч.")),
      note(bi("London's National Gallery is free to enter, like most big museums in Britain.", "Лондонгийн Үндэсний галерей, Британийн ихэнх том музейн адил үнэгүй.")),
    ],
    vocabulary: [w("painting", "пэйнтинг", "painting (a picture)", "уран зураг"), w("landscape", "лэндскэйп", "landscape", "байгалийн зураг"), w("artist", "аатист", "artist", "зураач, уран бүтээлч"), w("gallery", "гэлэри", "gallery", "галерей")],
    quiz: quiz([
      q("ea1", bi("What did Constable love to paint?", "Констебл юу зурах дуртай байсан бэ?"), [bi("The English countryside", "Английн хөдөө нутаг"), bi("Kings and queens", "Хаад, хатад"), bi("City streets at night", "Шөнийн хотын гудамж")], 0),
      q("ea2", bi("Whose face is on today's £20 note?", "Өнөөгийн 20 фунтын дэвсгэрт дээр хэний хөрөг бий вэ?"), [bi("Turner", "Тёрнер"), bi("Constable", "Констебл"), bi("Shakespeare", "Шекспир")], 0),
    ]),
  },
);

const enMorris = lesson(
  "william-morris-and-design",
  bi("William Morris: beautiful everyday things", "Уильям Моррис: өдөр тутмын гоё эд зүйлс"),
  bi("Patterns, wallpaper and the Arts and Crafts movement.", "Хээ угалз, ханын цаас, «Урлаг ба гар урлал» хөдөлгөөн."),
  {
    minutes: 9,
    blocks: [
      image("/images/english/art-strawberry-thief.jpg", bi("Strawberry Thief textile by William Morris", "Уильям Моррисын «Гүзээлзгэний хулгайч» даавуу"), bi("William Morris, Strawberry Thief, designed 1883. Cooper Hewitt museum. Public domain.", "Уильям Моррис, «Гүзээлзгэний хулгайч», 1883 онд зохиосон. Купер Хьюитт музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "In Victorian Britain, factories made cheap things quickly, and many were ugly. William Morris (1834–1896) wanted the opposite: well-made, hand-crafted furniture, books, wallpaper and fabrics. His idea became the Arts and Crafts movement.\n\nHis most famous pattern, Strawberry Thief (1883), shows thrushes stealing strawberries in his garden. It was printed by hand with wooden blocks and natural dyes, a slow and difficult method. His famous advice: “Have nothing in your houses that you do not know to be useful, or believe to be beautiful.”\n\nMongolian crafts follow the same idea: a painted ger door or a felt carpet is useful and beautiful at once.",
          "Викторийн үеийн Британид үйлдвэрүүд хямд барааг хурдан хийдэг байсан бөгөөд ихэнх нь муухай байв. Уильям Моррис (1834–1896) эсрэгээр нь: сайн хийцтэй, гар урлалын тавилга, ном, ханын цаас, даавуу хийхийг хүссэн. Түүний санаа «Урлаг ба гар урлал» хөдөлгөөн болжээ.\n\nТүүний хамгийн алдартай хээ «Гүзээлзгэний хулгайч» (1883) нь цэцэрлэгт нь гүзээлзгэнэ хулгайлж буй хөөндэй шувуудыг харуулдаг. Үүнийг модон хэвээр, байгалийн будгаар гараар хэвлэсэн нь удаан, хэцүү арга байв. Түүний алдартай зөвлөгөө: «Хэрэгтэй гэж мэдэхгүй, эсвэл гоё гэж бодохгүй юмаа гэртээ бүү байлга.»\n\nМонгол гар урлал ч яг ийм санаатай: будсан гэрийн хаалга, эсгий хивс хэрэгтэй бас гоё.",
        ),
      ),
    ],
    vocabulary: [w("pattern", "пэттэрн", "pattern", "хээ угалз"), w("design", "дизайн", "design", "дизайн, загвар"), w("handmade", "хэндмэйд", "handmade", "гар хийцийн"), w("beautiful", "бьютифул", "beautiful", "гоё, үзэсгэлэнтэй")],
    quiz: quiz([
      q("em1", bi("What does Strawberry Thief show?", "«Гүзээлзгэний хулгайч» юуг харуулдаг вэ?"), [bi("Birds stealing strawberries", "Гүзээлзгэнэ хулгайлж буй шувууд"), bi("A thief in London", "Лондонгийн хулгайч"), bi("A strawberry farm", "Гүзээлзгэний ферм")], 0),
      q("em2", bi("Morris wanted things to be…", "Моррис эд зүйлсийг… байхыг хүссэн"), [bi("useful and beautiful", "хэрэгтэй бас гоё"), bi("cheap and fast", "хямд, хурдан"), bi("made of plastic", "хуванцар")], 0),
    ]),
  },
);

const enTheatre = lesson(
  "shakespeare-and-the-theatre",
  bi("Shakespeare and the theatre", "Шекспир ба театр"),
  bi("The Globe, the West End and words we still use.", "Глоб театр, Вест Энд, өнөөг хүртэл хэрэглэдэг үгс."),
  {
    minutes: 10,
    blocks: [
      image("/images/english/shakespeare-wide.jpg", bi("Portrait of William Shakespeare", "Уильям Шекспирийн хөрөг"), bi("The Chandos portrait, thought to show Shakespeare. National Portrait Gallery, London. Public domain.", "Шекспирийг дүрсэлсэн гэгддэг «Чандос» хөрөг. Лондонгийн Үндэсний хөргийн галерей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "William Shakespeare (1564–1616) wrote about 39 plays, including Romeo and Juliet, Hamlet and Macbeth. Many were first performed at the Globe, an open-air wooden theatre in London built in 1599. Poor people stood in front of the stage for a penny; rich people sat in the galleries. A copy of the Globe was rebuilt near the original site and opened in 1997, and you can still stand there today.\n\nShakespeare gave English hundreds of words and phrases: “break the ice”, “wild-goose chase”, “a heart of gold”. Today London's West End is one of the world's great theatre districts, with musicals and plays every night.",
          "Уильям Шекспир (1564–1616) «Ромео Жульетта», «Гамлет», «Макбет» зэрэг 39 орчим жүжиг бичжээ. Ихэнх нь Лондонд 1599 онд баригдсан ил задгай модон театр болох Глобод анх тоглогдсон. Ядуу хүмүүс тайзны өмнө нэг пенни төлж зогсдог, баячууд дээд давхрын суудалд суудаг байв. Глобын хуулбарыг анхны байрных нь ойролцоо дахин барьж 1997 онд нээсэн бөгөөд та өнөөдөр ч тэнд зогсож үзэж болно.\n\nШекспир англи хэлэнд олон зуун үг, хэллэг өгсөн: «мөс хагалах» (break the ice), «зэрлэг галуу хөөх» (wild-goose chase, дэмий хөөцөлдөх), «алтан зүрх» (a heart of gold). Өнөөдөр Лондонгийн Вест Энд бол орой бүр мюзикл, жүжиг тоглогддог дэлхийн томоохон театрын дүүргийн нэг.",
        ),
      ),
    ],
    vocabulary: [w("theatre", "сиэтэр", "theatre", "театр"), w("play", "плэй", "a play", "жүжиг"), w("stage", "стэйж", "stage", "тайз"), w("actor", "эктэр", "actor", "жүжигчин")],
    quiz: quiz([
      q("et1", bi("Where were many of Shakespeare's plays first performed?", "Шекспирийн олон жүжиг хаана анх тоглогдсон бэ?"), [bi("The Globe", "Глоб театр"), bi("Buckingham Palace", "Букингемийн ордон"), bi("Oxford University", "Оксфордын их сургууль")], 0),
      q("et2", bi("“Break the ice” means…", "«Break the ice» гэдэг нь…"), [bi("start a friendly conversation", "нөхөрсөг яриа эхлүүлэх"), bi("go skating", "тэшүүрээр гулгах"), bi("get angry", "уурлах")], 0),
    ]),
  },
);

const enMusic = lesson(
  "from-handel-to-the-beatles",
  bi("From Handel to the Beatles", "Гендельээс Битлз хүртэл"),
  bi("Choirs, the Proms and the bands that changed pop music.", "Найрал дуу, Промс наадам, поп хөгжмийг өөрчилсөн хамтлагууд."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "George Frideric Handel, German-born, made London his home and wrote Messiah (first performed in 1742); its “Hallelujah” chorus is still sung by choirs everywhere. Every summer the BBC Proms in London offer eight weeks of concerts, with cheap standing tickets.\n\nIn the 1960s four young men from Liverpool, the Beatles, changed popular music around the world. After them came the Rolling Stones, Queen, Adele and Ed Sheeran: Britain has had an outsized share of the world's pop and rock. Many Mongolian rock bands of the 1990s and 2000s grew up on these sounds.",
          "Германд төрсөн Георг Фридрих Гендель Лондонд суурьшиж «Мессиа» (анх 1742 онд тоглогдсон) бүтээлээ туурвисан; түүний «Аллилуйа» найрал дууг одоо ч хаа сайгүй дуулдаг. Зун бүр Лондонд BBC-ийн «Промс» наймаан долоо хоногийн концерт зохиодог бөгөөд хямд зогсоол тасалбартай.\n\n1960-аад онд Ливерпүүлийн дөрвөн залуу буюу Битлз дэлхийн поп хөгжмийг өөрчилсөн. Тэдний дараа Роллинг Стоунз, Куин, Адель, Эд Ширан гарч ирсэн: Британи дэлхийн поп, рок хөгжмийн асар том хэсгийг бүтээжээ. 1990, 2000-аад оны Монголын олон рок хамтлаг энэ хөгжмийг сонсож өссөн.",
        ),
      ),
      note(bi("Liverpool's Beatles Story museum and the Cavern Club, where the band played nearly 300 times, are popular with visitors.", "Ливерпүүлийн «Битлзийн түүх» музей, хамтлагийн 300 шахам удаа тоглосон «Каверн» клуб жуулчдын дунд алдартай.")),
    ],
    vocabulary: [w("song", "сонг", "song", "дуу"), w("band", "бэнд", "band", "хамтлаг"), w("concert", "консэрт", "concert", "концерт, тоглолт"), w("choir", "куайэр", "choir", "найрал дуучид")],
    quiz: quiz([
      q("eu1", bi("Which city are the Beatles from?", "Битлз аль хотынх вэ?"), [bi("Liverpool", "Ливерпүүл"), bi("Manchester", "Манчестер"), bi("Edinburgh", "Эдинбург")], 0),
      q("eu2", bi("Handel's Messiah is famous for its…", "Генделийн «Мессиа» нь… алдартай"), [bi("“Hallelujah” chorus", "«Аллилуйа» найрал дуугаар"), bi("guitar solos", "гитарын соло хэсгээр"), bi("dance moves", "бүжгээрээ")], 0),
    ]),
  },
);

export const englishArt = artCourse({
  slug: "british-art-and-music",
  category: "english",
  subject: "en",
  title: bi("British Art, Theatre and Music", "Британийн урлаг, театр, хөгжим"),
  subtitle: bi("Constable and Turner, William Morris, Shakespeare and the Beatles.", "Констебл, Тёрнер, Уильям Моррис, Шекспир, Битлз."),
  description: bi(
    "A short tour of the art of Britain for Mongolian speakers: the landscapes of Constable and Turner, William Morris's handmade patterns, Shakespeare's Globe theatre, and music from Handel to the Beatles. Each lesson teaches the English words you need to talk about art.",
    "Монгол хүнд зориулсан Британийн урлагийн товч аялал: Констебл, Тёрнерийн байгалийн зураг, Уильям Моррисын гар урлалын хээ, Шекспирийн Глоб театр, Генделээс Битлз хүртэлх хөгжим. Хичээл бүр урлагийн тухай ярихад хэрэгтэй англи үгсийг заана.",
  ),
  image: "/images/english/art-hay-wain.jpg",
  imageAlt: bi("The Hay Wain by John Constable", "Жон Констеблийн «Өвсний тэрэг»"),
  outcomes: [
    bi("Recognise famous British paintings and their artists", "Британийн алдартай зураг, зураачдыг таних"),
    bi("Know Shakespeare, the Globe and the West End", "Шекспир, Глоб, Вест Эндийг мэдэх"),
    bi("Talk about art, theatre and music in simple English", "Урлаг, театр, хөгжмийн тухай энгийн англиар ярих"),
  ],
  modules: [
    { slug: "painting-and-design", title: bi("Painting and Design", "Уран зураг ба дизайн"), summary: bi("Landscapes and patterns.", "Байгалийн зураг ба хээ угалз."), lessons: [enLandscape, enMorris] },
    { slug: "stage-and-music", title: bi("Stage and Music", "Тайз ба хөгжим"), summary: bi("Theatre and music.", "Театр ба хөгжим."), lessons: [enTheatre, enMusic] },
  ],
});

// =====================================================================================
// Chinese art
// =====================================================================================

const zhCalligraphy = lesson(
  "calligraphy-the-highest-art",
  bi("Calligraphy: the highest art", "Уран бичлэг: хамгийн дээд урлаг"),
  bi("Brush, ink, paper and inkstone, and why writing is art.", "Бийр, бэх, цаас, бэхний чулуу, бичиг яагаад урлаг вэ."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In China, beautiful writing, 书法 (shūfǎ), has long been honoured as the highest of the arts, above painting. Scholars practised every day with the “four treasures of the study”: the brush (笔), ink (墨), paper (纸) and the inkstone (砚) on which ink is ground with water.\n\nA calligrapher works fast and can't correct a stroke, so every line shows the writer's skill and mood. The most famous calligrapher, Wang Xizhi (4th century), is called the “Sage of Calligraphy”; his Preface to the Orchid Pavilion poems (353 AD) is copied by students to this day.\n\nMongolians know this art too: our own Mongol bichig calligraphy, written top to bottom with a brush, is a living tradition taught in schools.",
          "Хятадад гоё бичих урлаг буюу 书法 (шуфа) эрт дээр үеэс уран зургаас ч дээгүүр, хамгийн дээд урлаг гэж хүндлэгдсээр иржээ. Эрдэмтэд «бичгийн өрөөний дөрвөн эрдэнэ» буюу бийр (笔), бэх (墨), цаас (纸), бэхийг устай нухдаг бэхний чулуу (砚)-гаар өдөр бүр дасгал хийдэг байв.\n\nУран бичээч хурдан бичдэг бөгөөд зурааснаа засаж болдоггүй тул зураас бүр бичээчийн ур чадвар, сэтгэлийн байдлыг харуулдаг. Хамгийн алдартай уран бичээч Ван Сичжи (IV зуун)-г «Уран бичлэгийн мэргэн» гэдэг; түүний «Цахирмаа цэцгийн асарт бичсэн оршил» (МЭ 353)-ыг суралцагчид өнөөг хүртэл хуулбарлан бичдэг.\n\nМонголчууд ч энэ урлагийг мэднэ: дээрээс доош бийрээр бичдэг монгол бичгийн уран бичлэг маань сургуульд заагддаг амьд уламжлал.",
        ),
      ),
      note(bi("Mongol bichig calligraphy was inscribed by UNESCO in 2013 as intangible heritage in need of urgent safeguarding.", "Монгол бичгийн уран бичлэгийг ЮНЕСКО 2013 онд яаралтай хамгаалах шаардлагатай биет бус өвд бүртгэсэн.")),
    ],
    vocabulary: [w("书法", "shūfǎ", "calligraphy", "уран бичлэг"), w("毛笔", "máobǐ", "writing brush", "бийр"), w("墨", "mò", "ink", "бэх"), w("纸", "zhǐ", "paper", "цаас")],
    quiz: quiz([
      q("zc1", bi("Which art was honoured as the highest in China?", "Хятадад аль урлагийг хамгийн дээд гэж үздэг байсан бэ?"), [bi("Calligraphy", "Уран бичлэг"), bi("Sculpture", "Баримал"), bi("Dance", "Бүжиг")], 0),
      q("zc2", bi("Who is called the “Sage of Calligraphy”?", "Хэнийг «Уран бичлэгийн мэргэн» гэдэг вэ?"), [bi("Wang Xizhi", "Ван Сичжи"), bi("Confucius", "Күнз"), bi("Khubilai Khan", "Хубилай хаан")], 0),
    ]),
  },
);

const zhLandscape = lesson(
  "mountain-and-water-painting",
  bi("Mountain-and-water painting", "Уул усны зураг"),
  bi("Shanshui: huge mountains, tiny people.", "Шаньшүй: асар том уул, өчүүхэн хүмүүс."),
  {
    minutes: 10,
    blocks: [
      image("/images/chinese/art-fan-kuan.jpg", bi("Travelers among Mountains and Streams by Fan Kuan", "Фань Куаны «Уул горхины дундах аянчид»"), bi("Fan Kuan, Travelers among Mountains and Streams, around 1000 AD. National Palace Museum, Taipei. Public domain.", "Фань Куань, «Уул горхины дундах аянчид», МЭ 1000 орчим. Тайпэйн Ордны музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Chinese landscape painting is called 山水画 (shānshuǐhuà), “mountain-water painting”. It is not a picture of one real place: the painter walks in nature, remembers, and then paints the spirit of mountains, rivers and mist with ink on silk or paper.\n\nLook closely at Fan Kuan's Travelers among Mountains and Streams (around 1000 AD): a giant mountain fills the sky, and at the bottom a tiny line of travellers with mules walks along the road. The message: people are small, nature is great. Empty space, often mist, is part of the picture and lets the eye rest.\n\nThe painting is nearly two metres tall, painted during the Song dynasty, a golden age of Chinese art.",
          "Хятадын байгалийн зургийг 山水画 (шаньшүйхуа), «уул усны зураг» гэдэг. Энэ нь нэг бодит газрын зураг биш: зураач байгальд алхаж, санаж байгаад уул, гол, мананцарын сүнсийг торго эсвэл цаасан дээр бэхээр зурдаг.\n\nФань Куаны «Уул горхины дундах аянчид» (МЭ 1000 орчим)-ыг сайн хараарай: аварга уул тэнгэрийг дүүргэж, доод талд нь луустай өчүүхэн аянчдын цуваа замаар явж байна. Утга нь: хүн жижиг, байгаль агуу. Ихэвчлэн манан болсон хоосон зай нь зургийн нэг хэсэг бөгөөд нүдийг амраадаг.\n\nЗураг бараг хоёр метр өндөр бөгөөд Хятадын урлагийн алтан үе болох Сүн улсын үед зурагдсан.",
        ),
      ),
    ],
    vocabulary: [w("山水画", "shānshuǐhuà", "landscape painting", "уул усны зураг"), w("画", "huà", "painting; to paint", "зураг; зурах"), w("山", "shān", "mountain", "уул"), w("水", "shuǐ", "water", "ус")],
    quiz: quiz([
      q("zl1", bi("山水画 literally means…", "山水画 шууд утгаараа…"), [bi("mountain-water painting", "уул усны зураг"), bi("city painting", "хотын зураг"), bi("portrait", "хөрөг")], 0),
      q("zl2", bi("In Fan Kuan's painting the travellers are…", "Фань Куаны зурагт аянчид…"), [bi("tiny, under a giant mountain", "аварга уулын дор өчүүхэн"), bi("the biggest thing in the picture", "зургийн хамгийн том зүйл"), bi("not there at all", "огт байхгүй")], 0),
    ]),
  },
);

const zhQingming = lesson(
  "along-the-river-at-qingming",
  bi("Along the River at Qingming", "Цинмин баярын үеийн голын эрэг"),
  bi("A five-metre scroll full of city life.", "Хотын амьдралаар дүүрэн таван метрийн гүйлгэмэл зураг."),
  {
    minutes: 9,
    blocks: [
      image("/images/chinese/art-qingming.jpg", bi("Detail of Along the River During the Qingming Festival", "«Цинмин баярын үеийн голын эрэг» зургийн хэсэг"), bi("Zhang Zeduan, Along the River During the Qingming Festival (detail), 12th century. Palace Museum, Beijing. Public domain.", "Жан Зэдуань, «Цинмин баярын үеийн голын эрэг» (хэсэг), XII зуун. Бээжингийн Ордны музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Some Chinese paintings are long hand scrolls, unrolled slowly from right to left like a film. The most famous, Along the River During the Qingming Festival by Zhang Zeduan, is over five metres long and shows a busy Song-dynasty city by a river.\n\nThere are hundreds of people: boatmen fighting the current under a great arched bridge, shopkeepers, fortune-tellers, camels, carts and travellers. Historians use it to learn how people dressed, traded and travelled 900 years ago. It is so loved that it's sometimes called China's Mona Lisa, and it is shown only rarely to protect it.",
          "Хятадын зарим зураг нь урт гүйлгэмэл бөгөөд кино шиг баруунаас зүүн тийш аажмаар задалж үздэг. Хамгийн алдартай нь болох Жан Зэдуаны «Цинмин баярын үеийн голын эрэг» тав гаруй метр урт бөгөөд голын эрэг дээрх Сүн улсын хөл хөдөлгөөнтэй хотыг харуулдаг.\n\nЗурагт олон зуун хүн бий: том нуман гүүрний доор урсгалтай тэмцэж буй завьчид, худалдаачид, мэргэчид, тэмээ, тэрэг, аянчид. Түүхчид 900 жилийн өмнө хүмүүс хэрхэн хувцаслаж, худалдаа хийж, аялж байсныг үүнээс судалдаг. Маш их хайрлагддаг тул заримдаа «Хятадын Мона Лиза» гэдэг бөгөөд хамгаалах үүднээс маш ховор дэлгэдэг.",
        ),
      ),
    ],
    vocabulary: [w("博物馆", "bówùguǎn", "museum", "музей"), w("桥", "qiáo", "bridge", "гүүр"), w("船", "chuán", "boat", "завь, усан онгоц"), w("城市", "chéngshì", "city", "хот")],
    quiz: quiz([
      q("zq1", bi("How is a hand scroll viewed?", "Гүйлгэмэл зургийг яаж үздэг вэ?"), [bi("Unrolled slowly, right to left", "Баруунаас зүүн тийш аажмаар задалж"), bi("Hung on the ceiling", "Таазанд өлгөж"), bi("Folded like a map", "Газрын зураг шиг эвхэж")], 0),
      q("zq2", bi("The Qingming scroll is about how long?", "Цинмин гүйлгэмэл ойролцоогоор хэр урт вэ?"), [bi("Over five metres", "Тав гаруй метр"), bi("Thirty centimetres", "Гучин сантиметр"), bi("One kilometre", "Нэг километр")], 0),
    ]),
  },
);

const zhPorcelain = lesson(
  "blue-and-white-porcelain-and-the-yuan",
  bi("Blue-and-white porcelain and the Yuan", "Цэнхэр цагаан шаазан ба Юань улс"),
  bi("How the Mongol empire helped create China's most famous ceramics.", "Монголын эзэнт гүрэн Хятадын хамгийн алдартай шаазанг бий болгоход хэрхэн нөлөөлсөн бэ."),
  {
    minutes: 10,
    blocks: [
      image("/images/chinese/art-jar-14c.jpg", bi("Blue-and-white porcelain jar, 14th century", "XIV зууны цэнхэр цагаан шаазан ваар"), bi("Blue-and-white jar, China, 14th century. The Metropolitan Museum of Art, New York. CC0.", "Цэнхэр цагаан ваар, Хятад, XIV зуун. Нью-Йоркийн Метрополитан музей. CC0.")),
      text(
        null,
        bi(
          "The English word “china” for fine dishes comes from China's porcelain, 瓷器 (cíqì). The most famous kind, blue-and-white porcelain (青花瓷), took its classic form under the Yuan dynasty (1271–1368), founded by Khubilai Khan.\n\nThe Mongol empire linked China with Persia and the Middle East. Cobalt blue pigment came from Persia, potters at Jingdezhen painted it under a clear glaze, and the finished pieces travelled back west along trade routes. Large Yuan plates were made for Middle Eastern customers who ate together from big dishes.\n\nThe Ming dynasty continued the style, and later the Dutch copied it as Delftware: one art form crossed the whole of Eurasia, thanks partly to the Mongols.",
          "Англи хэлэнд нарийн аяга тавгийг «china» гэдэг нь Хятадын шаазан буюу 瓷器 (цычи)-ээс гаралтай. Хамгийн алдартай төрөл болох цэнхэр цагаан шаазан (青花瓷) нь Хубилай хааны үүсгэн байгуулсан Юань улсын үед (1271–1368) сонгодог хэлбэрээ олжээ.\n\nМонголын эзэнт гүрэн Хятадыг Перс, Ойрхи Дорнодтой холбосон. Кобальт хөх будгийг Персээс авчирч, Жиндэжэний ваарчид тунгалаг паалангийн доор будаж, бэлэн бүтээгдэхүүн худалдааны замаар баруун тийш буцаж очдог байв. Юань улсын том тавгуудыг том тавгаас хамт хооллодог Ойрхи Дорнодын худалдан авагчдад зориулж хийдэг байжээ.\n\nМин улс энэ хэв маягийг үргэлжлүүлж, хожим Голландчууд Делфтийн ваар болгон хуулбарласан: нэг урлаг бүхэл Евразийг дамнасан нь хэсэгчлэн монголчуудын ачаар юм.",
        ),
      ),
    ],
    vocabulary: [w("瓷器", "cíqì", "porcelain", "шаазан"), w("青花瓷", "qīnghuācí", "blue-and-white porcelain", "цэнхэр цагаан шаазан"), w("艺术", "yìshù", "art", "урлаг"), w("元朝", "Yuáncháo", "Yuan dynasty", "Юань улс")],
    quiz: quiz([
      q("zp1", bi("Blue-and-white porcelain took its classic form under…", "Цэнхэр цагаан шаазан… үед сонгодог хэлбэрээ олсон"), [bi("the Yuan dynasty", "Юань улсын"), bi("the Qing dynasty", "Чин улсын"), bi("the Han dynasty", "Хан улсын")], 0),
      q("zp2", bi("Where did the cobalt blue come from?", "Кобальт хөх хаанаас ирсэн бэ?"), [bi("Persia", "Персээс"), bi("Japan", "Японоос"), bi("Mongolia", "Монголоос")], 0),
    ]),
  },
);

export const chineseArt = artCourse({
  slug: "chinese-art",
  category: "chinese",
  subject: "zh",
  title: bi("Chinese Art: Calligraphy, Painting and Porcelain", "Хятадын урлаг: уран бичлэг, зураг, шаазан"),
  subtitle: bi("The four treasures, mountain-water painting, a famous scroll and Yuan blue-and-white.", "Дөрвөн эрдэнэ, уул усны зураг, алдарт гүйлгэмэл, Юань улсын цэнхэр цагаан шаазан."),
  description: bi(
    "A short tour of Chinese art for Mongolian speakers: calligraphy and the four treasures of the study, mountain-water painting, the five-metre Qingming scroll, and blue-and-white porcelain, which took its classic form under the Mongol Yuan dynasty. Each lesson teaches the Chinese words you need, with pinyin.",
    "Монгол хүнд зориулсан Хятадын урлагийн товч аялал: уран бичлэг ба бичгийн өрөөний дөрвөн эрдэнэ, уул усны зураг, таван метрийн Цинмин гүйлгэмэл, Монголын Юань улсын үед сонгодог хэлбэрээ олсон цэнхэр цагаан шаазан. Хичээл бүр хэрэгтэй хятад үгсийг пиньиньтэй нь заана.",
  ),
  image: "/images/chinese/art-qingming.jpg",
  imageAlt: bi("Detail of Along the River During the Qingming Festival", "«Цинмин баярын үеийн голын эрэг» зургийн хэсэг"),
  outcomes: [
    bi("Understand why calligraphy is China's highest art", "Уран бичлэг яагаад Хятадын хамгийн дээд урлаг болохыг ойлгох"),
    bi("Read a Chinese landscape painting", "Хятадын байгалийн зургийг «унших»"),
    bi("Know the Yuan dynasty's part in blue-and-white porcelain", "Цэнхэр цагаан шаазанд Юань улсын оруулсан хувь нэмрийг мэдэх"),
  ],
  modules: [
    { slug: "brush-and-ink", title: bi("Brush and Ink", "Бийр ба бэх"), summary: bi("Calligraphy and landscape painting.", "Уран бичлэг ба байгалийн зураг."), lessons: [zhCalligraphy, zhLandscape] },
    { slug: "scrolls-and-porcelain", title: bi("Scrolls and Porcelain", "Гүйлгэмэл ба шаазан"), summary: bi("A famous scroll and blue-and-white.", "Алдарт гүйлгэмэл ба цэнхэр цагаан шаазан."), lessons: [zhQingming, zhPorcelain] },
  ],
});

// =====================================================================================
// Korean art
// =====================================================================================

const koSsireum = lesson(
  "kim-hong-do-and-ssireum",
  bi("Kim Hong-do and the wrestlers", "Ким Хондо ба бөхчүүд"),
  bi("Paintings of everyday life, and a sport Mongolians will recognise.", "Өдөр тутмын амьдралын зураг, монголчуудад танил спорт."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/korean/art-ssireum.jpg", bi("Ssireum by Kim Hong-do", "Ким Хондогийн «Ссирым»"), bi("Kim Hong-do (Danwon), Ssireum, 18th century. National Museum of Korea. Public domain.", "Ким Хондо (Данвон), «Ссирым», XVIII зуун. Солонгосын Үндэсний музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "In the 18th century, the Joseon court painter Kim Hong-do (pen name Danwon) did something new: instead of only kings and mountains, he painted ordinary people. His album of 풍속화 (genre paintings) shows farmers, blacksmiths, a village school and a dance party, drawn with quick, lively lines and a lot of humour.\n\nThe most famous picture, Ssireum, shows two men wrestling in a circle of spectators. Look at the faces: some lean forward excited, a boy sells taffy, and the shoes of the crowd are scattered on the ground. You can almost guess who will win.\n\n씨름 (ssireum) is Korean wrestling. Like our бөх, it is a traditional sport at festivals; in 2018 North and South Korea inscribed it together with UNESCO.",
          "XVIII зуунд Жусон улсын ордны зураач Ким Хондо (уран нэр нь Данвон) шинэ зүйл хийсэн: зөвхөн хаад, уулсыг биш, энгийн хүмүүсийг зурсан. Түүний 풍속화 (зан заншлын зураг) цомогт тариачин, дархан, тосгоны сургууль, бүжгийн найр зэргийг хурдан, амьд зураас, их хошин шогоор зуржээ.\n\nХамгийн алдартай зураг болох «Ссирым» нь үзэгчдийн дугуйлан дотор барилдаж буй хоёр эрийг харуулдаг. Царайнуудыг хараарай: зарим нь догдлон урагш тонгойж, нэг хүү чихэр зарж, үзэгчдийн гутал газар тараастай. Хэн ялахыг бараг таах шахна.\n\n씨름 (ссирым) бол солонгос бөх. Манай бөхийн адил баяр наадмын уламжлалт спорт бөгөөд 2018 онд Хойд, Өмнөд Солонгос хамтран ЮНЕСКО-д бүртгүүлжээ.",
        ),
      ),
      note(bi("Unlike Mongolian бөх, ssireum wrestlers hold each other by a cloth belt (샅바) tied around the waist and thigh, and the match is held in a sand ring.", "Монгол бөхөөс ялгаатай нь ссирымийн бөхчүүд бүсэлхий, гуяар ороосон даавуун бүс (샅바)-ээс барьж, элсэн талбайд барилддаг.")),
    ],
    vocabulary: [w("그림", "гырим", "painting, picture", "зураг"), w("화가", "хвага", "painter", "зураач"), w("씨름", "ссирым", "Korean wrestling", "солонгос бөх"), w("풍속화", "пунсокхва", "genre painting", "зан заншлын зураг")],
    quiz: quiz([
      q("ks1", bi("What did Kim Hong-do often paint?", "Ким Хондо юуг ихэвчлэн зурдаг байсан бэ?"), [bi("Everyday life of ordinary people", "Энгийн хүмүүсийн өдөр тутмын амьдрал"), bi("Only kings", "Зөвхөн хаадыг"), bi("The sea", "Далайг")], 0),
      q("ks2", bi("씨름 is most like…", "씨름 нь… хамгийн төстэй"), [bi("Mongolian бөх", "монгол бөх"), bi("football", "хөл бөмбөг"), bi("archery", "сур харваа")], 0),
    ]),
  },
);

const koTrueView = lesson(
  "jeong-seon-true-view-landscapes",
  bi("Jeong Seon's true-view landscapes", "Жон Соны «жинхэнэ дүр»-ийн байгалийн зураг"),
  bi("Painting real Korean mountains, not imagined Chinese ones.", "Төсөөллийн хятад уулс биш, жинхэнэ солонгос уулсыг зурах нь."),
  {
    minutes: 9,
    blocks: [
      image("/images/korean/art-inwang.jpg", bi("Clearing after Rain on Mount Inwang by Jeong Seon", "Жон Соны «Бороо арилсны дараах Инван уул»"), bi("Jeong Seon, Clearing after Rain on Mount Inwang, 1751. Leeum Museum of Art, Seoul. Public domain.", "Жон Сон, «Бороо арилсны дараах Инван уул», 1751. Сөүлийн Лиым урлагийн музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "For centuries Korean painters copied Chinese landscape styles. In the 18th century Jeong Seon (1676–1759) began to paint real Korean places he had walked: the Diamond Mountains (금강산) and the hills around Seoul. This became 진경산수화, “true-view landscape painting”.\n\nIn Clearing after Rain on Mount Inwang (1751), painted when he was 75, dark wet rock faces rise above pine trees and drifting mist, just after a summer storm. The mountain is still there in central Seoul, and you can hike it today and compare.",
          "Олон зууны турш солонгос зураачид хятадын байгалийн зургийн хэв маягийг хуулдаг байв. XVIII зуунд Жон Сон (1676–1759) өөрийн явж үзсэн бодит солонгос газрууд: Алмазан уулс (금강산), Сөүлийн орчмын толгодыг зурж эхэлжээ. Үүнийг 진경산수화, «жинхэнэ дүрийн байгалийн зураг» гэдэг.\n\n75 настайдаа зурсан «Бороо арилсны дараах Инван уул» (1751) зурагт зуны шуурганы яг дараа хар, нойтон хадан хясаа нарс мод, хөвөх манан дээгүүр сүндэрлэж байна. Уул нь Сөүл хотын төвд одоо ч байгаа тул өнөөдөр авирч очоод зурагтай харьцуулж болно.",
        ),
      ),
    ],
    vocabulary: [w("산", "сан", "mountain", "уул"), w("비", "би", "rain", "бороо"), w("소나무", "сонаму", "pine tree", "нарс"), w("미술관", "мисулгван", "art museum", "урлагийн музей")],
    quiz: quiz([
      q("kt1", bi("What was new about Jeong Seon's landscapes?", "Жон Соны байгалийн зургийн шинэлэг тал юу вэ?"), [bi("He painted real Korean places", "Бодит солонгос газрыг зурсан"), bi("He used oil paint", "Тосон будаг хэрэглэсэн"), bi("He painted the sea only", "Зөвхөн далайг зурсан")], 0),
      q("kt2", bi("Mount Inwang is in…", "Инван уул… байдаг"), [bi("Seoul", "Сөүлд"), bi("Busan", "Пусанд"), bi("Beijing", "Бээжинд")], 0),
    ]),
  },
);

const koCeladon = lesson(
  "goryeo-celadon",
  bi("Goryeo celadon", "Горёогийн ногоон шаазан"),
  bi("Jade-green glaze, inlaid cranes, and the Mongol connection.", "Хаш ногоон паалан, шигтгэсэн тогоруу, монголтой холбоо."),
  {
    minutes: 10,
    blocks: [
      image("/images/korean/art-celadon.jpg", bi("Goryeo celadon vase with cranes and clouds", "Тогоруу, үүлэн хээтэй Горёогийн ногоон шаазан ваар"), bi("Maebyeong vase with cranes and clouds, Goryeo dynasty. The Metropolitan Museum of Art, New York. CC0.", "Тогоруу, үүлэн хээтэй мэбён ваар, Горё улс. Нью-Йоркийн Метрополитан музей. CC0.")),
      text(
        null,
        bi(
          "During the Goryeo dynasty (918–1392), Korean potters made celadon, 청자 (cheongja), with a soft blue-green glaze compared to jade. Even Chinese writers of the time praised its colour.\n\nGoryeo potters also invented a special technique, 상감 (sanggam) inlay: they carved a design into the clay, filled it with white and black clay, and then glazed it. On this vase, white cranes fly between clouds.\n\nIn the 13th–14th centuries Goryeo came under Mongol rule; Goryeo kings married princesses of the Yuan imperial family, and Mongolian dress, words and customs reached the Korean court. Goryeo art and Mongol history are closely linked.",
          "Горё улсын үед (918–1392) солонгос ваарчид хаштай зүйрлэгддэг зөөлөн хөх ногоон паалантай ногоон шаазан буюу 청자 (чонжа) хийдэг байв. Тухайн үеийн хятад зохиолчид ч өнгийг нь магтдаг байжээ.\n\nГорёогийн ваарчид бас 상감 (сангам) буюу шигтгээ гэдэг онцгой арга зохиосон: шавар дээр хээ сийлж, цагаан, хар шавраар дүүргээд паалан түрхдэг. Энэ ваар дээр цагаан тогоруунууд үүлсийн дундуур нисэж байна.\n\nXIII–XIV зуунд Горё Монголын эрхшээлд орсон; Горёогийн хаад Юань улсын хааны гүнжүүдтэй гэрлэж, монгол хувцас, үг, зан заншил Солонгосын ордонд дэлгэрчээ. Горёогийн урлаг, Монголын түүх хоорондоо нягт холбоотой.",
        ),
      ),
    ],
    vocabulary: [w("청자", "чонжа", "celadon", "ногоон шаазан"), w("도자기", "дожаги", "ceramics, pottery", "шаазан, ваар"), w("학", "хаг", "crane (bird)", "тогоруу"), w("구름", "гурым", "cloud", "үүл")],
    quiz: quiz([
      q("kc1", bi("Goryeo celadon is famous for its…", "Горёогийн ногоон шаазан… алдартай"), [bi("jade-like blue-green glaze", "хаш шиг хөх ногоон паалангаар"), bi("bright red colour", "тод улаан өнгөөр"), bi("gold decoration", "алтан чимэглэлээр")], 0),
      q("kc2", bi("상감 (sanggam) is a technique of…", "상감 (сангам) бол… арга"), [bi("inlaying white and black clay", "цагаан, хар шавар шигтгэх"), bi("painting with oil", "тосон будгаар будах"), bi("weaving silk", "торго нэхэх")], 0),
    ]),
  },
);

const koHallyu = lesson(
  "pansori-to-k-pop",
  bi("From pansori to K-pop", "Пансориос K-pop хүртэл"),
  bi("Korea's storytelling song and the Korean Wave.", "Солонгосын үлгэрчилсэн дуу ба Солонгосын давалгаа."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "판소리 (pansori) is a traditional performance in which one singer tells a long story in song, speech and gesture, with only a drummer beside them. A full story can last several hours. UNESCO recognised it in 2003. Like our urtyn duu and the epic tales of Mongolian storytellers, it needs years of training of the voice.\n\nToday Korea's culture travels the world as 한류 (Hallyu), the “Korean Wave”: K-pop groups like BTS and BLACKPINK, dramas, films like Parasite (Oscar for Best Picture, 2020) and webtoons. Korean dramas are hugely popular in Mongolia too, and many Mongolians start learning Korean because of them.",
          "판소리 (пансори) бол нэг дуучин зөвхөн бөмбөрчний дагалдлагатайгаар урт үлгэрийг дуу, яриа, дохио зангаагаар өгүүлдэг уламжлалт тоглолт. Бүтэн үлгэр хэдэн цаг үргэлжилж болно. ЮНЕСКО 2003 онд хүлээн зөвшөөрсөн. Манай уртын дуу, тууль хайлах урлагийн адил олон жилийн хоолойн бэлтгэл шаарддаг.\n\nӨнөөдөр Солонгосын соёл 한류 (Халлю), «Солонгосын давалгаа» нэрээр дэлхийгээр тархаж байна: BTS, BLACKPINK зэрэг K-pop хамтлаг, драм, «Паразит» (2020 онд Оскарын шилдэг кино) зэрэг кино, вэбтүн. Солонгос драм Монголд ч маш алдартай бөгөөд олон монгол хүн тэднээс болж солонгос хэл сурч эхэлдэг.",
        ),
      ),
    ],
    vocabulary: [w("노래", "норэ", "song", "дуу"), w("가수", "гасу", "singer", "дуучин"), w("드라마", "дырама", "TV drama", "драм, цуврал"), w("영화", "ёнхва", "film", "кино")],
    quiz: quiz([
      q("kh1", bi("In pansori, how many singers tell the story?", "Пансорид хэдэн дуучин үлгэр өгүүлдэг вэ?"), [bi("One, with a drummer", "Нэг, бөмбөрчинтэй"), bi("A choir of fifty", "Тавин хүний найрал"), bi("None, it's a dance", "Байхгүй, энэ бол бүжиг")], 0),
      q("kh2", bi("한류 (Hallyu) means…", "한류 (Халлю) гэдэг нь…"), [bi("the Korean Wave", "Солонгосын давалгаа"), bi("Korean food", "солонгос хоол"), bi("Korean history", "Солонгосын түүх")], 0),
    ]),
  },
);

export const koreanArt = artCourse({
  slug: "korean-art",
  category: "korean",
  subject: "ko",
  title: bi("Korean Art: from Celadon to K-pop", "Солонгосын урлаг: ногоон шаазангаас K-pop хүртэл"),
  subtitle: bi("Kim Hong-do's wrestlers, true-view landscapes, Goryeo celadon and the Korean Wave.", "Ким Хондогийн бөхчүүд, жинхэнэ дүрийн байгалийн зураг, Горёогийн шаазан, Солонгосын давалгаа."),
  description: bi(
    "A short tour of Korean art for Mongolian speakers: Kim Hong-do's paintings of everyday life, including ssireum wrestling, Jeong Seon's true-view landscapes, jade-green Goryeo celadon and its link to the Mongol era, and the journey from pansori to K-pop. Each lesson teaches the Korean words you need, with a sound guide.",
    "Монгол хүнд зориулсан Солонгосын урлагийн товч аялал: ссирым бөх зэрэг өдөр тутмын амьдралыг дүрсэлсэн Ким Хондогийн зураг, Жон Соны жинхэнэ дүрийн байгалийн зураг, хаш ногоон Горёогийн шаазан ба түүний Монголын үетэй холбоо, пансориос K-pop хүртэлх аялал. Хичээл бүр хэрэгтэй солонгос үгсийг дуудлагын заавартай нь заана.",
  ),
  image: "/images/korean/art-inwang.jpg",
  imageAlt: bi("Clearing after Rain on Mount Inwang by Jeong Seon", "Жон Соны «Бороо арилсны дараах Инван уул»"),
  outcomes: [
    bi("Recognise Korea's most famous paintings and painters", "Солонгосын хамгийн алдартай зураг, зураачдыг таних"),
    bi("Know Goryeo celadon and its Mongol-era history", "Горёогийн шаазан, түүний Монголын үеийн түүхийг мэдэх"),
    bi("Talk about art, music and dramas in simple Korean", "Урлаг, хөгжим, драмын тухай энгийн солонгосоор ярих"),
  ],
  modules: [
    { slug: "painting", title: bi("Painting", "Уран зураг"), summary: bi("Everyday life and true-view landscapes.", "Өдөр тутмын амьдрал ба жинхэнэ дүрийн байгаль."), lessons: [koSsireum, koTrueView] },
    { slug: "craft-and-song", title: bi("Craft and Song", "Гар урлал ба дуу"), summary: bi("Celadon, pansori and K-pop.", "Ногоон шаазан, пансори, K-pop."), lessons: [koCeladon, koHallyu] },
  ],
});

// =====================================================================================
// Russian art
// =====================================================================================

const ruIcons = lesson(
  "icons-and-rublev",
  bi("Icons and Andrei Rublev", "Шүтээн зураг ба Андрей Рублёв"),
  bi("Painted prayers on wood, and Russia's most famous icon.", "Модон дээрх зурмал залбирал, Оросын хамгийн алдартай шүтээн зураг."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/russian/art-trinity.jpg", bi("The Trinity icon by Andrei Rublev", "Андрей Рублёвын «Гурвал» шүтээн зураг"), bi("Andrei Rublev, The Trinity, early 15th century. Tretyakov Gallery, Moscow. Public domain.", "Андрей Рублёв, «Гурвал», XV зууны эх. Москвагийн Третьяковын галерей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "For centuries the main art of Russia was the ико́на (icon): a holy image painted on a wooden panel with egg tempera and gold. Icons are not meant to look like real life; flat gold backgrounds and calm faces point to another, heavenly world. Orthodox Russians still keep an icon corner at home, a little like a Mongolian family's altar.\n\nThe greatest icon painter was Andrei Rublev, a monk. His Trinity (early 15th century) shows three angels sitting around a table, joined in a quiet circle of soft blue, green and gold. It is in Moscow's Tretyakov Gallery and is one of Russia's national treasures.\n\nRublev lived in the time when Russian lands paid tribute to the Golden Horde, the Mongol state, a period our History course explains.",
          "Олон зууны турш Оросын гол урлаг нь ико́на буюу модон самбар дээр өндөгний темпера, алтаар зурсан ариун дүрс байв. Шүтээн зураг бодит амьдрал шиг харагдах зорилгогүй; хавтгай алтан дэвсгэр, тайван царай нь өөр, тэнгэрийн ертөнцийг заадаг. Ортодокс оросууд гэртээ шүтээний буланг одоо ч хадгалдаг нь монгол айлын тахилын ширээтэй төстэй.\n\nХамгийн агуу шүтээн зураач нь лам Андрей Рублёв байв. Түүний «Гурвал» (XV зууны эх) зурагт гурван сахиусан тэнгэр ширээ тойрон сууж, зөөлөн хөх, ногоон, алтан өнгийн нам гүм тойрогт нэгдэж байна. Москвагийн Третьяковын галерейд хадгалагддаг бөгөөд Оросын үндэсний үнэт өвийн нэг.\n\nРублёв Оросын нутгууд Монголын улс болох Алтан Ордонд алба гувчуур төлж байсан үед амьдарч байсан бөгөөд энэ үеийг манай Түүхийн сургалт тайлбарладаг.",
        ),
      ),
    ],
    vocabulary: [w("ико́на", "ико́на", "icon", "шүтээн зураг"), w("карти́на", "карти́на", "painting", "зураг"), w("худо́жник", "худо́жник", "artist, painter", "зураач"), w("галере́я", "галере́я", "gallery", "галерей")],
    quiz: quiz([
      q("ri1", bi("Icons are painted on…", "Шүтээн зургийг… дээр зурдаг"), [bi("wooden panels", "модон самбар"), bi("canvas only", "зөвхөн даавуу"), bi("stone walls", "чулуун хана")], 0),
      q("ri2", bi("Rublev's Trinity shows…", "Рублёвын «Гурвал» юуг харуулдаг вэ?"), [bi("three angels at a table", "ширээ тойрсон гурван сахиусан тэнгэр"), bi("a battle", "тулаан"), bi("a winter forest", "өвлийн ой")], 0),
    ]),
  },
);

const ruWanderers = lesson(
  "the-wanderers-repin-and-shishkin",
  bi("The Wanderers: Repin and Shishkin", "Передвижникүүд: Репин ба Шишкин"),
  bi("Real life and Russian forests in 19th-century painting.", "XIX зууны уран зураг дахь бодит амьдрал ба Оросын ой."),
  {
    minutes: 10,
    blocks: [
      image("/images/russian/art-repin.jpg", bi("Barge Haulers on the Volga by Ilya Repin", "Илья Репиний «Ижил мөрний усан онгоц чирэгчид»"), bi("Ilya Repin, Barge Haulers on the Volga, 1870–1873. State Russian Museum, St Petersburg. Public domain.", "Илья Репин, «Ижил мөрний усан онгоц чирэгчид», 1870–1873. Санкт-Петербургийн Оросын улсын музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "In 1870 a group of young painters left the strict Imperial Academy and started taking their exhibitions from city to city. They were called the Передви́жники (Peredvizhniki), the “Wanderers”, and they painted real Russian life: peasants, workers, villages and forests.\n\nIlya Repin's Barge Haulers on the Volga (1870–1873) shows eleven exhausted men pulling a heavy boat up the river with ropes. Each face is a different person; in the middle, a young man lifts his head as if to say “not for ever”.\n\nIvan Shishkin loved forests. Morning in a Pine Forest (1889), with its bear cubs painted together with his friend Konstantin Savitsky, is known by every Russian child: it's on the wrapper of the famous “Clumsy Bear” (Ми́шка косола́пый) chocolate sweets.",
          "1870 онд хатуу Эзэн хааны академиас гарсан залуу зураачдын бүлэг үзэсгэлэнгээ хотоос хотод аваачиж эхэлжээ. Тэднийг Передви́жники буюу «Аялагчид» гэж нэрлэсэн бөгөөд тэд Оросын бодит амьдрал: тариачин, ажилчин, тосгон, ойг зурдаг байв.\n\nИлья Репиний «Ижил мөрний усан онгоц чирэгчид» (1870–1873) зурагт туйлдсан арван нэгэн эр хүнд завийг олсоор голын эсрэг чирч байна. Царай бүр өөр хүн; дунд нь нэгэн залуу «үүрд биш» гэж хэлэх мэт толгойгоо өргөнө.\n\nИван Шишкин ойд дуртай байв. Найз Константин Савицкийтэйгээ хамт баавгайн бамбаруушуудыг нь зурсан «Нарсан ойн өглөө» (1889)-г орос хүүхэд бүр мэднэ: алдарт «Мишка косолапый» (Майга баавгай) шоколадан чихрийн цаасан дээр байдаг.",
        ),
      ),
      image("/images/russian/art-shishkin.jpg", bi("Morning in a Pine Forest by Ivan Shishkin", "Иван Шишкиний «Нарсан ойн өглөө»"), bi("Ivan Shishkin and Konstantin Savitsky, Morning in a Pine Forest, 1889. Tretyakov Gallery, Moscow. Public domain.", "Иван Шишкин, Константин Савицкий, «Нарсан ойн өглөө», 1889. Москвагийн Третьяковын галерей. Нийтийн өмч.")),
    ],
    vocabulary: [w("лес", "лес", "forest", "ой"), w("медве́дь", "медве́дь", "bear", "баавгай"), w("река́", "река́", "river", "гол мөрөн"), w("вы́ставка", "вы́ставка", "exhibition", "үзэсгэлэн")],
    quiz: quiz([
      q("rw1", bi("What did the Wanderers paint?", "«Аялагчид» юу зурдаг байсан бэ?"), [bi("Real Russian life", "Оросын бодит амьдрал"), bi("Only icons", "Зөвхөн шүтээн зураг"), bi("Abstract shapes", "Хийсвэр дүрс")], 0),
      q("rw2", bi("Which animals are in Shishkin's Morning in a Pine Forest?", "Шишкиний «Нарсан ойн өглөө»-нд ямар амьтад байдаг вэ?"), [bi("Bear cubs", "Баавгайн бамбаруушууд"), bi("Wolves", "Чононууд"), bi("Horses", "Морьд")], 0),
    ]),
  },
);

const ruBallet = lesson(
  "ballet-and-tchaikovsky",
  bi("Ballet and Tchaikovsky", "Балет ба Чайковский"),
  bi("Swan Lake, the Nutcracker and the Bolshoi.", "«Хунт нуур», «Самар хагалагч», Большой театр."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "Ballet came to Russia from France and Italy, but Russia made it its own. Pyotr Tchaikovsky (1840–1893) wrote the music for three of the world's most-performed ballets: Swan Lake (first staged at Moscow's Bolshoi Theatre in 1877), The Sleeping Beauty and The Nutcracker, which theatres everywhere perform at New Year.\n\nThe Bolshoi in Moscow and the Mariinsky in St Petersburg are still among the world's top ballet companies. Mongolia has its own link: the State Academic Theatre of Opera and Ballet in Ulaanbaatar was founded with Soviet teachers, and Mongolian dancers trained in Moscow and Leningrad. Swan Lake has been staged there many times.",
          "Балет Орост Франц, Италиас ирсэн ч Орос түүнийг өөрийн болгосон. Пётр Чайковский (1840–1893) дэлхийд хамгийн их тоглогддог гурван балетын хөгжмийг бичсэн: «Хунт нуур» (1877 онд Москвагийн Большой театрт анх тавигдсан), «Нойрсож буй гүнж», шинэ жилээр хаа сайгүй тоглодог «Самар хагалагч».\n\nМосквагийн Большой, Санкт-Петербургийн Мариинскийн театрууд дэлхийн шилдэг балетын театруудын тоонд одоо ч ордог. Монгол ч холбоотой: Улаанбаатарын Дуурь бүжгийн эрдмийн театр Зөвлөлтийн багш нарын тусламжтай байгуулагдаж, монгол бүжигчид Москва, Ленинградад суралцсан. «Хунт нуур»-ыг тус театрт олон удаа тавьсан.",
        ),
      ),
    ],
    vocabulary: [w("бале́т", "бале́т", "ballet", "балет"), w("теа́тр", "теа́тр", "theatre", "театр"), w("му́зыка", "му́зыка", "music", "хөгжим"), w("компози́тор", "компози́тор", "composer", "хөгжмийн зохиолч")],
    quiz: quiz([
      q("rb1", bi("Who wrote the music for Swan Lake?", "«Хунт нуур»-ын хөгжмийг хэн бичсэн бэ?"), [bi("Tchaikovsky", "Чайковский"), bi("Beethoven", "Бетховен"), bi("Repin", "Репин")], 0),
      q("rb2", bi("The Bolshoi Theatre is in…", "Большой театр… байдаг"), [bi("Moscow", "Москвад"), bi("Ulaanbaatar", "Улаанбаатарт"), bi("Paris", "Парист")], 0),
    ]),
  },
);

const ruAvantGarde = lesson(
  "kandinsky-and-the-avant-garde",
  bi("Kandinsky and the avant-garde", "Кандинский ба авангард"),
  bi("Painting without pictures, and a painter who came to Mongolia.", "Дүрсгүй уран зураг, Монголд ирсэн нэгэн зураач."),
  {
    minutes: 9,
    blocks: [
      image("/images/russian/art-kandinsky.jpg", bi("Composition VII by Wassily Kandinsky", "Василий Кандинскийн «VII найруулга»"), bi("Wassily Kandinsky, Composition VII, 1913. Tretyakov Gallery, Moscow. Public domain.", "Василий Кандинский, «VII найруулга», 1913. Москвагийн Третьяковын галерей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "In the early 20th century Russian artists made some of the world's boldest experiments. Wassily Kandinsky believed colours and shapes could work like music, touching feelings without showing any object. Composition VII (1913) is an explosion of colour that he planned through more than thirty sketches. He is often called one of the first abstract painters.\n\nKazimir Malevich went further with his Black Square (1915): just a black square on white. People still argue whether it is the end of painting or a new beginning.\n\nAnother painter, Nicholas Roerich, travelled through Central Asia and lived in Ulaanbaatar in 1926–1927 during a long expedition; his paintings of Asian mountains are in museums in Moscow and New York.",
          "XX зууны эхээр оросын зураачид дэлхийн хамгийн зоримог туршилтуудын заримыг хийсэн. Василий Кандинский өнгө, дүрс хөгжим шиг ажиллаж, ямар ч эд зүйл харуулахгүйгээр сэтгэлд хүрч чадна гэж итгэдэг байв. «VII найруулга» (1913) бол түүний гуч гаруй ноорогоор төлөвлөсөн өнгөний дэлбэрэлт. Түүнийг анхны хийсвэр зураачдын нэг гэж олонтаа нэрлэдэг.\n\nКазимир Малевич «Хар дөрвөлжин» (1915)-өөрөө бүр цааш явсан: цагаан дээр зөвхөн хар дөрвөлжин. Энэ нь уран зургийн төгсгөл үү, шинэ эхлэл үү гэж хүмүүс одоо ч маргалддаг.\n\nӨөр нэгэн зураач Николай Рерих Төв Азиар аялж, урт экспедицийнхээ үеэр 1926–1927 онд Улаанбаатарт амьдарч байсан; түүний Азийн уулсын зургууд Москва, Нью-Йоркийн музейд бий.",
        ),
      ),
    ],
    vocabulary: [w("цвет", "цвет", "colour", "өнгө"), w("квадра́т", "квадра́т", "square", "дөрвөлжин"), w("иску́сство", "иску́сство", "art", "урлаг"), w("музе́й", "музе́й", "museum", "музей")],
    quiz: quiz([
      q("rv1", bi("Kandinsky believed colours could work like…", "Кандинский өнгө… шиг ажиллаж чадна гэж итгэдэг байв"), [bi("music", "хөгжим"), bi("photographs", "гэрэл зураг"), bi("maps", "газрын зураг")], 0),
      q("rv2", bi("Which painter lived in Ulaanbaatar in 1926–1927?", "1926–1927 онд аль зураач Улаанбаатарт амьдарч байсан бэ?"), [bi("Nicholas Roerich", "Николай Рерих"), bi("Ilya Repin", "Илья Репин"), bi("Andrei Rublev", "Андрей Рублёв")], 0),
    ]),
  },
);

export const russianArt = artCourse({
  slug: "russian-art",
  category: "russian",
  subject: "ru",
  title: bi("Russian Art: Icons, Painting and Ballet", "Оросын урлаг: шүтээн зураг, уран зураг, балет"),
  subtitle: bi("Rublev's Trinity, Repin and Shishkin, Tchaikovsky's ballets and Kandinsky.", "Рублёвын «Гурвал», Репин, Шишкин, Чайковскийн балет, Кандинский."),
  description: bi(
    "A short tour of Russian art for Mongolian speakers: icons and Andrei Rublev's Trinity, the Wanderers' paintings of real life, Tchaikovsky's ballets and the Bolshoi, and the avant-garde of Kandinsky and Malevich, plus Nicholas Roerich, who lived in Ulaanbaatar. Each lesson teaches the Russian words you need, with the stress marked.",
    "Монгол хүнд зориулсан Оросын урлагийн товч аялал: шүтээн зураг ба Андрей Рублёвын «Гурвал», бодит амьдралыг зурсан «Аялагчид», Чайковскийн балет ба Большой театр, Кандинский, Малевичийн авангард, мөн Улаанбаатарт амьдарч байсан Николай Рерих. Хичээл бүр хэрэгтэй орос үгсийг өргөлттэй нь заана.",
  ),
  image: "/images/russian/art-repin.jpg",
  imageAlt: bi("Barge Haulers on the Volga by Ilya Repin", "Илья Репиний «Ижил мөрний усан онгоц чирэгчид»"),
  outcomes: [
    bi("Recognise Russia's most famous paintings and painters", "Оросын хамгийн алдартай зураг, зураачдыг таних"),
    bi("Know Tchaikovsky's ballets and the Bolshoi", "Чайковскийн балет, Большой театрыг мэдэх"),
    bi("Talk about art and music in simple Russian", "Урлаг, хөгжмийн тухай энгийн оросоор ярих"),
  ],
  modules: [
    { slug: "icons-and-realism", title: bi("Icons and Realism", "Шүтээн зураг ба реализм"), summary: bi("Rublev, Repin and Shishkin.", "Рублёв, Репин, Шишкин."), lessons: [ruIcons, ruWanderers] },
    { slug: "ballet-and-the-avant-garde", title: bi("Ballet and the Avant-Garde", "Балет ба авангард"), summary: bi("Tchaikovsky and Kandinsky.", "Чайковский ба Кандинский."), lessons: [ruBallet, ruAvantGarde] },
  ],
});
