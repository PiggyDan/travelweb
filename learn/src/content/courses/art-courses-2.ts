import { artCourse } from "./art-common";
import { bi, image, lesson, note, q, quiz, text, w } from "./build";

// =====================================================================================
// German art and music
// =====================================================================================

const deDurer = lesson(
  "albrecht-durer",
  bi("Albrecht Dürer", "Альбрехт Дюрер"),
  bi("The painter who put his own face at the centre.", "Өөрийн царайг төвд нь тавьсан зураач."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/german/art-durer.jpg", bi("Self-portrait by Albrecht Dürer, 1500", "Альбрехт Дюрерийн өөрийн хөрөг, 1500"), bi("Albrecht Dürer, Self-Portrait, 1500. Alte Pinakothek, Munich. Public domain.", "Альбрехт Дюрер, «Өөрийн хөрөг», 1500. Мюнхений Хуучин пинакотек. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Albrecht Dürer (1471–1528) from Nuremberg was the first great star of German art. He travelled to Italy, learned the new Renaissance ideas and brought them home.\n\nIn his Self-Portrait of 1500 he looks straight at us, perfectly front-on, with long curled hair, at the age of 28. At that time such a pose was used for pictures of Christ, so it was a very bold statement about the dignity of the artist.\n\nDürer was also a master of prints: woodcuts and engravings could be copied hundreds of times and sold across Europe, which made him famous and rich. His watercolour of a young hare (1502) is so exact that you can almost count the hairs.",
          "Нюрнбергийн Альбрехт Дюрер (1471–1528) бол Германы урлагийн анхны агуу од байв. Тэр Италид аялж, Сэргэн мандалтын үеийн шинэ санааг сураад эх орондоо авчирчээ.\n\n1500 оны «Өөрийн хөрөг»-төө тэр 28 настай, урт буржгар үстэй, яг нүүр тулан бидэн рүү эгц харж байна. Тухайн үед ийм байрлалыг Христийн дүрст хэрэглэдэг байсан тул энэ нь уран бүтээлчийн нэр хүндийн тухай маш зоримог мэдэгдэл байв.\n\nДюрер бас хэвлэмэл зургийн мастер байсан: модон сийлбэр, сийлмэл хэвийг олон зуу дахин хувилж Европ даяар зардаг байсан нь түүнийг алдартай, баян болгожээ. Түүний залуу туулайн усан будгийн зураг (1502) маш нарийн тул үсийг нь тоолох шахна.",
        ),
      ),
    ],
    vocabulary: [w("das Gemälde", "дас гэмэлдэ", "painting", "уран зураг"), w("der Maler", "дэр малэр", "painter", "зураач"), w("das Selbstporträt", "дас зэлбстпортрэ", "self-portrait", "өөрийн хөрөг"), w("die Kunst", "ди кунст", "art", "урлаг")],
    quiz: quiz([
      q("gd1", bi("Dürer came from which city?", "Дюрер аль хотынх вэ?"), [bi("Nuremberg", "Нюрнберг"), bi("Berlin", "Берлин"), bi("Vienna", "Вена")], 0),
      q("gd2", bi("Why were Dürer's prints important?", "Дюрерийн хэвлэмэл зураг яагаад чухал байсан бэ?"), [bi("They could be copied and sold widely", "Хувилж, өргөн зарж болдог байсан"), bi("They were painted on walls", "Хананд зурдаг байсан"), bi("They were made of gold", "Алтаар хийсэн байсан")], 0),
    ]),
  },
);

const deFriedrich = lesson(
  "caspar-david-friedrich",
  bi("Caspar David Friedrich and Romanticism", "Каспар Давид Фридрих ба романтизм"),
  bi("Fog, mountains and a lonely figure.", "Манан, уул, ганцаардмал дүр."),
  {
    minutes: 9,
    blocks: [
      image("/images/german/art-wanderer.jpg", bi("Wanderer above the Sea of Fog by Caspar David Friedrich", "Каспар Давид Фридрихийн «Манантай далайн дээрх аянчин»"), bi("Caspar David Friedrich, Wanderer above the Sea of Fog, about 1818. Kunsthalle Hamburg. Public domain.", "Каспар Давид Фридрих, «Манантай далайн дээрх аянчин», 1818 орчим. Гамбургийн Кунстхалле. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Around 1800, the Romantic movement put feeling and nature at the heart of art. Its most famous German painter, Caspar David Friedrich (1774–1840), painted people from behind, looking out at a huge landscape, so that we look with them.\n\nIn Wanderer above the Sea of Fog (about 1818) a man in a dark coat stands on a rock above a sea of fog, with mountain peaks rising through it. We never see his face. Is he proud, afraid or simply amazed? Every viewer decides.\n\nAnyone who has stood on a Mongolian mountain at dawn, looking over valleys full of mist, knows the feeling Friedrich wanted to paint.",
          "1800 оны орчим романтизмын хөдөлгөөн мэдрэмж, байгалийг урлагийн гол цөмд тавьсан. Түүний хамгийн алдартай герман зураач Каспар Давид Фридрих (1774–1840) хүмүүсийг араас нь, асар том байгалийг ширтэж буйгаар нь зурдаг байсан тул бид тэдэнтэй хамт хардаг.\n\n«Манантай далайн дээрх аянчин» (1818 орчим) зурагт хар цувтай эр мананцарын далай дээрх хадан дээр зогсож, уулын оргилууд мананг нэвтлэн сүндэрлэнэ. Бид түүний царайг хэзээ ч харахгүй. Тэр бахархаж байна уу, айж байна уу, эсвэл зүгээр л гайхаж байна уу? Үзэгч бүр өөрөө шийднэ.\n\nМонголын уулан дээр үүрээр зогсож, мананд дүүрсэн хөндийг харж байсан хэн бүхэн Фридрихийн зурахыг хүссэн мэдрэмжийг мэднэ.",
        ),
      ),
    ],
    vocabulary: [w("der Nebel", "дэр нэбэль", "fog", "манан"), w("der Berg", "дэр бэрг", "mountain", "уул"), w("die Landschaft", "ди ландшафт", "landscape", "байгалийн төрх"), w("das Museum", "дас мүзэум", "museum", "музей")],
    quiz: quiz([
      q("gf1", bi("Friedrich often painted people…", "Фридрих хүмүүсийг ихэвчлэн… зурдаг байв"), [bi("from behind, looking at nature", "араас нь, байгаль ширтэж буйгаар"), bi("laughing at a party", "найран дээр инээж буйгаар"), bi("as kings", "хаад болгон")], 0),
      q("gf2", bi("Der Nebel means…", "Der Nebel гэдэг нь…"), [bi("fog", "манан"), bi("mountain", "уул"), bi("painter", "зураач")], 0),
    ]),
  },
);

const deMusic = lesson(
  "bach-and-beethoven",
  bi("Bach and Beethoven", "Бах ба Бетховен"),
  bi("Two giants of music, and a symphony that became Europe's anthem.", "Хөгжмийн хоёр аварга, Европын сүлд дуу болсон симфони."),
  {
    minutes: 10,
    blocks: [
      image("/images/german/art-beethoven.jpg", bi("Portrait of Ludwig van Beethoven", "Людвиг ван Бетховены хөрөг"), bi("Joseph Karl Stieler, Ludwig van Beethoven, 1820. Beethoven-Haus, Bonn. Public domain.", "Йозеф Карл Штилер, «Людвиг ван Бетховен», 1820. Бонн дахь Бетховены байшин. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Germany gave the world many of its greatest composers. Johann Sebastian Bach (1685–1750) spent most of his last 27 years in Leipzig, writing music for church every week; musicians still study his works as the foundation of harmony.\n\nLudwig van Beethoven (1770–1827), born in Bonn, began to lose his hearing in his late twenties, yet kept composing. He wrote his Ninth Symphony when he was almost completely deaf. Its last movement, the “Ode to Joy”, is now the anthem of the European Union.\n\nGermany still has more orchestras and opera houses than almost any country, and concerts are a normal part of life, not only for the rich.",
          "Герман дэлхийд олон агуу хөгжмийн зохиолч өгсөн. Иоганн Себастьян Бах (1685–1750) сүүлийн 27 жилийнхээ ихэнхийг Лейпцигт өнгөрөөж, долоо хоног бүр сүмд зориулж хөгжим бичдэг байв; хөгжимчид түүний бүтээлийг эв зохицлын үндэс болгон одоо ч судалдаг.\n\nБонн хотод төрсөн Людвиг ван Бетховен (1770–1827) хорин хэдэн насны сүүлээр сонсголоо алдаж эхэлсэн ч зохиосоор байв. Тэр есдүгээр симфонигоо бараг бүрэн дүлий болсон үедээ бичжээ. Түүний сүүлийн хэсэг «Баяр баясгалангийн магтаал» одоо Европын Холбооны сүлд дуу болжээ.\n\nГерманд найрал хөгжим, дуурийн театр бараг аль ч улсаас олон бөгөөд концерт зөвхөн баячуудад биш, амьдралын жирийн нэг хэсэг.",
        ),
      ),
    ],
    vocabulary: [w("die Musik", "ди мүзик", "music", "хөгжим"), w("das Konzert", "дас концэрт", "concert", "концерт"), w("der Komponist", "дэр композист", "composer", "хөгжмийн зохиолч"), w("das Orchester", "дас оркэстэр", "orchestra", "найрал хөгжим")],
    quiz: quiz([
      q("gm1", bi("Beethoven wrote his Ninth Symphony when he was…", "Бетховен есдүгээр симфонигоо… бичсэн"), [bi("almost completely deaf", "бараг бүрэн дүлий болсон үедээ"), bi("a small child", "бага насандаа"), bi("living in Leipzig", "Лейпцигт амьдарч байхдаа")], 0),
      q("gm2", bi("The “Ode to Joy” is now the anthem of…", "«Баяр баясгалангийн магтаал» одоо… сүлд дуу"), [bi("the European Union", "Европын Холбооны"), bi("the United Nations", "НҮБ-ын"), bi("Germany's football team", "Германы хөлбөмбөгийн багийн")], 0),
    ]),
  },
);

const deBauhaus = lesson(
  "the-bauhaus",
  bi("The Bauhaus", "Баухаус"),
  bi("The school that designed the modern world.", "Орчин үеийн ертөнцийг зохион бүтээсэн сургууль."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "In 1919 the architect Walter Gropius founded the Bauhaus, a school of art and design, in Weimar. It moved to Dessau in 1925 and was forced to close in 1933 under Nazi pressure. In only 14 years it changed how the world looks.\n\nThe Bauhaus idea: art, craft and industry should work together, and form follows function. Simple shapes, clean lines, glass, steel and primary colours. Tubular steel chairs, modern lamps, flat-roofed buildings with big windows, and clear typography all owe something to it. Its buildings in Weimar and Dessau are a UNESCO World Heritage Site.\n\nMany teachers, like Kandinsky and Paul Klee, were painters; many students later spread the ideas to the USA and the rest of the world.",
          "1919 онд архитектор Вальтер Гропиус Веймар хотод урлаг, дизайны сургууль болох Баухаусыг үүсгэн байгуулжээ. 1925 онд Дессау руу нүүж, 1933 онд нацистын шахалтаар хаагдахад хүрсэн. Ердөө 14 жилд дэлхийн төрх байдлыг өөрчилсөн.\n\nБаухаусын санаа: урлаг, гар урлал, үйлдвэр хамтран ажиллах ёстой бөгөөд хэлбэр нь үүргээ дагана. Энгийн хэлбэр, цэвэр шугам, шил, ган, үндсэн өнгөнүүд. Ган хоолойн сандал, орчин үеийн чийдэн, том цонхтой хавтгай дээвэртэй барилга, ойлгомжтой үсгийн хэв бүгд түүнд өртэй. Веймар, Дессау дахь барилгууд нь ЮНЕСКО-гийн Дэлхийн өвд бүртгэлтэй.\n\nКандинский, Пауль Клее зэрэг олон багш нь зураач байсан; олон оюутан нь хожим эдгээр санааг АНУ болон дэлхийн бусад оронд түгээсэн.",
        ),
      ),
      note(bi("Look around Ulaanbaatar: many simple, functional buildings of the 20th century follow the same modernist ideas the Bauhaus helped start.", "Улаанбаатарыг ажиглаарай: XX зууны олон энгийн, үйл ажиллагаанд чиглэсэн барилга Баухаусын эхлүүлэхэд тусалсан модернист санааг дагасан байдаг.")),
    ],
    vocabulary: [w("das Design", "дас дизайн", "design", "дизайн"), w("die Schule", "ди шүлэ", "school", "сургууль"), w("das Gebäude", "дас гэбойдэ", "building", "барилга"), w("der Stuhl", "дэр штүль", "chair", "сандал")],
    quiz: quiz([
      q("gb1", bi("The Bauhaus was a school of…", "Баухаус бол… сургууль байв"), [bi("art and design", "урлаг, дизайны"), bi("medicine", "анагаахын"), bi("languages", "хэлний")], 0),
      q("gb2", bi("A key Bauhaus idea is…", "Баухаусын гол санаа нь…"), [bi("form follows function", "хэлбэр нь үүргээ дагана"), bi("more decoration is better", "чимэглэл их байх тусмаа сайн"), bi("only paint kings", "зөвхөн хаадыг зур")], 0),
    ]),
  },
);

export const germanArt = artCourse({
  slug: "german-art-and-music",
  category: "german",
  subject: "de",
  title: bi("German Art and Music", "Германы урлаг, хөгжим"),
  subtitle: bi("Dürer, Friedrich, Bach and Beethoven, and the Bauhaus.", "Дюрер, Фридрих, Бах, Бетховен, Баухаус."),
  description: bi(
    "A short tour of German art and music for Mongolian speakers: Albrecht Dürer and the Renaissance, Caspar David Friedrich's Romantic landscapes, Bach and Beethoven, and the Bauhaus school that shaped modern design. Each lesson teaches the German words you need, with der, die and das.",
    "Монгол хүнд зориулсан Германы урлаг, хөгжмийн товч аялал: Альбрехт Дюрер ба Сэргэн мандалт, Каспар Давид Фридрихийн романтик байгалийн зураг, Бах, Бетховен, орчин үеийн дизайныг бүтээсэн Баухаус сургууль. Хичээл бүр хэрэгтэй герман үгсийг der, die, das-тай нь заана.",
  ),
  image: "/images/german/art-wanderer.jpg",
  imageAlt: bi("Wanderer above the Sea of Fog by Caspar David Friedrich", "Каспар Давид Фридрихийн «Манантай далайн дээрх аянчин»"),
  outcomes: [
    bi("Recognise famous German paintings and composers", "Германы алдартай зураг, хөгжмийн зохиолчдыг таних"),
    bi("Know what the Bauhaus was and why it matters", "Баухаус гэж юу болох, яагаад чухал болохыг мэдэх"),
    bi("Talk about art and music in simple German", "Урлаг, хөгжмийн тухай энгийн германаар ярих"),
  ],
  modules: [
    { slug: "painting", title: bi("Painting", "Уран зураг"), summary: bi("Dürer and Friedrich.", "Дюрер ба Фридрих."), lessons: [deDurer, deFriedrich] },
    { slug: "music-and-design", title: bi("Music and Design", "Хөгжим ба дизайн"), summary: bi("Bach, Beethoven and the Bauhaus.", "Бах, Бетховен, Баухаус."), lessons: [deMusic, deBauhaus] },
  ],
});

// =====================================================================================
// Dutch art
// =====================================================================================

const nlRembrandt = lesson(
  "rembrandt-and-the-night-watch",
  bi("Rembrandt and the Night Watch", "Рембрандт ба «Шөнийн харуул»"),
  bi("The Dutch Golden Age and its greatest painting.", "Голландын алтан үе ба түүний хамгийн агуу зураг."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/dutch/art-night-watch.jpg", bi("The Night Watch by Rembrandt", "Рембрандтын «Шөнийн харуул»"), bi("Rembrandt van Rijn, The Night Watch, 1642. Rijksmuseum, Amsterdam. Public domain.", "Рембрандт ван Рейн, «Шөнийн харуул», 1642. Амстердамын Рейксмузей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "In the 1600s the small Dutch Republic became one of the richest places on earth, thanks to trade by sea. Merchants, not only kings and churches, bought paintings, so thousands of artists painted portraits, landscapes, still lifes and scenes of daily life. This is called the Dutch Golden Age.\n\nIts greatest painter, Rembrandt van Rijn (1606–1669), was a master of light and shadow. The Night Watch (1642) is a group portrait of a city militia company, but instead of standing in a row, they are all in motion: a captain gives an order, a drum beats, a girl in gold runs through the crowd. It is almost 4.5 metres wide.\n\nThe name came later: dark old varnish made the picture look like a night scene, but it actually shows daytime.",
          "1600-аад онд жижигхэн Голландын бүгд найрамдах улс далайн худалдааны ачаар дэлхийн хамгийн баян газруудын нэг болжээ. Зөвхөн хаад, сүм хийд биш, худалдаачид зураг худалдан авдаг байсан тул мянга мянган зураач хөрөг, байгалийн зураг, натюрморт, өдөр тутмын амьдралын дүр зураг зурдаг байв. Үүнийг Голландын алтан үе гэдэг.\n\nТүүний хамгийн агуу зураач Рембрандт ван Рейн (1606–1669) гэрэл сүүдрийн мастер байв. «Шөнийн харуул» (1642) бол хотын цэргийн ангийн бүлэг хөрөг боловч тэд эгнэж зогсохын оронд бүгд хөдөлгөөнд байна: ахмад тушаал өгч, бөмбөр цохигдож, алтан хувцастай охин олны дундуур гүйж байна. Бараг 4.5 метр өргөн.\n\nНэр нь хожим гарсан: хуучин бараан лак зургийг шөнийн дүр зураг мэт харагдуулсан ч үнэндээ өдрийг харуулдаг.",
        ),
      ),
    ],
    vocabulary: [w("het schilderij", "хэт схилдэрэй", "painting", "уран зураг"), w("de schilder", "дэ схилдэр", "painter", "зураач"), w("het licht", "хэт лихт", "light", "гэрэл"), w("de kunst", "дэ кунст", "art", "урлаг")],
    quiz: quiz([
      q("nr1", bi("Who bought many paintings in the Dutch Golden Age?", "Голландын алтан үед хэн олон зураг худалдан авдаг байсан бэ?"), [bi("Merchants", "Худалдаачид"), bi("Only the king", "Зөвхөн хаан"), bi("Nobody", "Хэн ч биш")], 0),
      q("nr2", bi("Does The Night Watch really show the night?", "«Шөнийн харуул» үнэхээр шөнийг харуулдаг уу?"), [bi("No, old varnish made it look dark", "Үгүй, хуучин лак бараан харагдуулсан"), bi("Yes, at midnight", "Тийм, шөнө дунд"), bi("It shows sunrise at sea", "Далай дээрх нар мандахыг")], 0),
    ]),
  },
);

const nlVermeer = lesson(
  "vermeer-and-delft-blue",
  bi("Vermeer and Delft blue", "Вермеер ба Делфтийн хөх"),
  bi("Quiet rooms, a pearl earring, and Dutch copies of Chinese porcelain.", "Нам гүм өрөө, сувдан ээмэг, хятад шаазангийн голланд хуулбар."),
  {
    minutes: 10,
    blocks: [
      image("/images/dutch/art-pearl-earring.jpg", bi("Girl with a Pearl Earring by Johannes Vermeer", "Йоханнес Вермеерийн «Сувдан ээмэгтэй охин»"), bi("Johannes Vermeer, Girl with a Pearl Earring, about 1665. Mauritshuis, The Hague. Public domain.", "Йоханнес Вермеер, «Сувдан ээмэгтэй охин», 1665 орчим. Гаагийн Маурицхейс. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Johannes Vermeer (1632–1675) of Delft painted slowly; only about 35 of his paintings are known. Most show quiet moments indoors: a woman reading a letter, pouring milk or playing music, in soft light from a window.\n\nGirl with a Pearl Earring (about 1665) is different: a girl turns her head towards us, lips slightly open, with a blue and yellow turban and a large shining pearl. We don't know who she was. It is not exactly a portrait but a “tronie”, a study of a face and expression.\n\nVermeer's home town, Delft, was also famous for pottery. When Chinese blue-and-white porcelain became fashionable in Europe and too expensive, Delft potters copied its look on earthenware: Delftware, or Delft blue.",
          "Делфтийн Йоханнес Вермеер (1632–1675) удаан зурдаг байсан; түүний ердөө 35 орчим зураг л мэдэгддэг. Ихэнх нь өрөөн доторх нам гүм мөчүүдийг: цонхны зөөлөн гэрэлд захидал уншиж, сүү хийж, хөгжим тоглож буй эмэгтэйг харуулдаг.\n\n«Сувдан ээмэгтэй охин» (1665 орчим) өөр: хөх шар малгайтай, том гялалзсан сувдтай охин бидэн рүү толгойгоо эргүүлж, уруулаа үл ялиг ангайжээ. Тэр хэн байсныг бид мэдэхгүй. Энэ бол яг хөрөг биш, царай, илэрхийллийн судалгаа болох «трони».\n\nВермеерийн төрсөн хот Делфт бас ваараараа алдартай байв. Хятадын цэнхэр цагаан шаазан Европт моод болж, хэтэрхий үнэтэй болоход Делфтийн ваарчид түүний төрхийг шавар эдлэл дээр хуулбарласан нь Делфтийн ваар буюу «Делфтийн хөх» юм.",
        ),
      ),
      image("/images/dutch/art-delft-vase.jpg", bi("Delftware vase with Chinese-style decoration", "Хятад хэв маягийн чимэглэлтэй Делфтийн ваар"), bi("Delftware vase decorated after Chinese porcelain, 17th century. Rijksmuseum, Amsterdam. CC0.", "Хятад шаазангийн хэв маягаар чимэглэсэн Делфтийн ваар, XVII зуун. Амстердамын Рейксмузей. CC0.")),
    ],
    vocabulary: [w("de parel", "дэ парэл", "pearl", "сувд"), w("blauw", "блау", "blue", "хөх, цэнхэр"), w("het meisje", "хэт мэйсьё", "girl", "охин"), w("de vaas", "дэ ваас", "vase", "ваар")],
    quiz: quiz([
      q("nv1", bi("About how many paintings by Vermeer are known?", "Вермеерийн хэдэн зураг мэдэгддэг вэ?"), [bi("About 35", "35 орчим"), bi("About 3,500", "3500 орчим"), bi("Only one", "Ганцхан")], 0),
      q("nv2", bi("Delftware copied the look of…", "Делфтийн ваар… төрхийг хуулбарласан"), [bi("Chinese blue-and-white porcelain", "хятадын цэнхэр цагаан шаазангийн"), bi("Russian icons", "оросын шүтээн зургийн"), bi("German glass", "германы шилний")], 0),
    ]),
  },
);

const nlVanGogh = lesson(
  "vincent-van-gogh",
  bi("Vincent van Gogh", "Винсент ван Гог"),
  bi("Colour, feeling and a life that ended too early.", "Өнгө, мэдрэмж, хэтэрхий эрт төгссөн амьдрал."),
  {
    minutes: 10,
    blocks: [
      image("/images/dutch/art-starry-night.jpg", bi("Starry Night Over the Rhône by Vincent van Gogh", "Винсент ван Гогийн «Рон мөрөн дээрх одтой шөнө»"), bi("Vincent van Gogh, Starry Night Over the Rhône, 1888. Musée d'Orsay, Paris. Public domain.", "Винсент ван Гог, «Рон мөрөн дээрх одтой шөнө», 1888. Парисын Орсэ музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Vincent van Gogh (1853–1890) started painting only at 27 and died at 37, yet in those ten years he made about 2,100 artworks, including around 860 oil paintings. In his lifetime he sold very few; today his paintings are among the most valuable in the world.\n\nHe used strong, bright colours and thick, swirling brushstrokes to show what he felt, not only what he saw. In the south of France he painted sunflowers, wheat fields, his bedroom and starry skies. In Starry Night Over the Rhône (1888) the stars and the gas lamps of the town shine together in the dark blue water.\n\nHe suffered from serious mental illness, and his many letters to his brother Theo tell his story. The Van Gogh Museum in Amsterdam holds the largest collection of his work.",
          "Винсент ван Гог (1853–1890) 27 настайдаа л зурж эхлээд 37 насандаа нас барсан ч тэр арван жилд 860 орчим тосон будгийн зураг бүхий 2100 орчим бүтээл туурвижээ. Амьд ахуйдаа маш цөөн зураг зарсан; өнөөдөр түүний зургууд дэлхийн хамгийн үнэтэй зургуудын тоонд ордог.\n\nТэр зөвхөн харсан зүйлээ биш, мэдэрсэн зүйлээ харуулахын тулд хүчтэй, тод өнгө, зузаан, эргэлдсэн бийрийн зураас хэрэглэдэг байв. Францын өмнөд хэсэгт наранцэцэг, улаан буудайн тариа, унтлагын өрөөгөө, одтой тэнгэрийг зуржээ. «Рон мөрөн дээрх одтой шөнө» (1888) зурагт одод, хотын хийн гэрлүүд хар хөх усанд хамт гэрэлтэж байна.\n\nТэр сэтгэцийн хүнд өвчнөөр шаналж байсан бөгөөд дүү Теодоо бичсэн олон захидал нь түүний түүхийг өгүүлдэг. Амстердамын Ван Гогийн музей түүний бүтээлийн хамгийн том цуглуулгыг хадгалдаг.",
        ),
      ),
    ],
    vocabulary: [w("de ster", "дэ стэр", "star", "од"), w("de nacht", "дэ нахт", "night", "шөнө"), w("de kleur", "дэ клөр", "colour", "өнгө"), w("de zonnebloem", "дэ зоннэблүм", "sunflower", "наранцэцэг")],
    quiz: quiz([
      q("ng1", bi("How many paintings did Van Gogh sell in his lifetime?", "Ван Гог амьд ахуйдаа хэдэн зураг зарсан бэ?"), [bi("Very few", "Маш цөөн"), bi("Thousands", "Мянга мянгаар"), bi("All of them", "Бүгдийг нь")], 0),
      q("ng2", bi("Where is the biggest Van Gogh collection?", "Ван Гогийн хамгийн том цуглуулга хаана байдаг вэ?"), [bi("Amsterdam", "Амстердамд"), bi("Moscow", "Москвад"), bi("Tokyo", "Токиод")], 0),
    ]),
  },
);

const nlDesign = lesson(
  "mondrian-and-dutch-design",
  bi("Mondrian and Dutch design", "Мондриан ба голланд дизайн"),
  bi("Red, yellow, blue and straight lines.", "Улаан, шар, хөх, шулуун шугам."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "In 1917 a group of Dutch artists started De Stijl (“The Style”). They wanted art reduced to the basics: straight horizontal and vertical lines, and only red, yellow, blue, black and white.\n\nThe best known is Piet Mondrian (1872–1944). He began with trees and windmills, then simplified step by step until only lines and blocks of colour were left. His grid paintings have since appeared on dresses, posters and buildings. The designer Gerrit Rietveld turned the same ideas into furniture, like his Red and Blue Chair.\n\nDutch design is still known for being simple, clever and playful: think of Dick Bruna's rabbit Miffy (Nijntje), drawn with just a few lines.",
          "1917 онд голландын хэсэг зураач «Де Стейл» («Хэв маяг»)-ийг эхлүүлжээ. Тэд урлагийг үндсэн зүйл рүү нь: хэвтээ, босоо шулуун шугам, зөвхөн улаан, шар, хөх, хар, цагаан өнгө рүү багасгахыг хүссэн.\n\nХамгийн алдартай нь Пит Мондриан (1872–1944). Тэр мод, салхин тээрмээс эхлээд аажмаар хялбарчилсаар эцэст нь зөвхөн шугам, өнгөт хэсгүүд үлджээ. Түүний торон зургууд түүнээс хойш даашинз, зурагт хуудас, барилга дээр гарсан. Дизайнер Геррит Ритвелд ижил санааг тавилга болгосон нь түүний «Улаан хөх сандал» юм.\n\nГолланд дизайн энгийн, ухаалаг, хөгжилтэй гэдгээрээ одоо ч алдартай: хэдхэн зураасаар зурсан Дик Брунагийн Миффи (Нейнтье) туулайг санаарай.",
        ),
      ),
    ],
    vocabulary: [w("rood", "роот", "red", "улаан"), w("geel", "хээл", "yellow", "шар"), w("de lijn", "дэ лэйн", "line", "шугам"), w("de stoel", "дэ стүл", "chair", "сандал")],
    quiz: quiz([
      q("nd1", bi("De Stijl artists used only…", "«Де Стейл»-ийн зураачид зөвхөн… хэрэглэдэг байв"), [bi("straight lines and primary colours", "шулуун шугам, үндсэн өнгө"), bi("curved lines and gold", "муруй шугам, алт"), bi("photographs", "гэрэл зураг")], 0),
      q("nd2", bi("Mondrian started by painting…", "Мондриан… зурж эхэлсэн"), [bi("trees and windmills", "мод, салхин тээрэм"), bi("abstract grids", "хийсвэр тор"), bi("portraits of kings", "хаадын хөрөг")], 0),
    ]),
  },
);

export const dutchArt = artCourse({
  slug: "dutch-art",
  category: "dutch",
  subject: "nl",
  title: bi("Dutch Art: from Rembrandt to Mondrian", "Голландын урлаг: Рембрандтаас Мондриан хүртэл"),
  subtitle: bi("The Night Watch, Vermeer, Delft blue, Van Gogh and De Stijl.", "«Шөнийн харуул», Вермеер, Делфтийн хөх, Ван Гог, «Де Стейл»."),
  description: bi(
    "A short tour of Dutch art for Mongolian speakers: Rembrandt and the Golden Age, Vermeer and Delft blue (a Dutch copy of Chinese porcelain), Vincent van Gogh, and Mondrian and Dutch design. Each lesson teaches the Dutch words you need, with a sound guide.",
    "Монгол хүнд зориулсан Голландын урлагийн товч аялал: Рембрандт ба Алтан үе, Вермеер ба Делфтийн хөх (хятад шаазангийн голланд хуулбар), Винсент ван Гог, Мондриан ба голланд дизайн. Хичээл бүр хэрэгтэй голланд үгсийг дуудлагын заавартай нь заана.",
  ),
  image: "/images/dutch/art-night-watch.jpg",
  imageAlt: bi("The Night Watch by Rembrandt", "Рембрандтын «Шөнийн харуул»"),
  outcomes: [
    bi("Recognise famous Dutch paintings and painters", "Голландын алдартай зураг, зураачдыг таних"),
    bi("Know how Delft blue is linked to Chinese porcelain", "Делфтийн хөх хятад шаазантай хэрхэн холбогдохыг мэдэх"),
    bi("Talk about art and colours in simple Dutch", "Урлаг, өнгөний тухай энгийн голландаар ярих"),
  ],
  modules: [
    { slug: "the-golden-age", title: bi("The Golden Age", "Алтан үе"), summary: bi("Rembrandt, Vermeer and Delft.", "Рембрандт, Вермеер, Делфт."), lessons: [nlRembrandt, nlVermeer] },
    { slug: "modern-masters", title: bi("Modern Masters", "Орчин үеийн мастерууд"), summary: bi("Van Gogh and Mondrian.", "Ван Гог ба Мондриан."), lessons: [nlVanGogh, nlDesign] },
  ],
});

// =====================================================================================
// Spanish art
// =====================================================================================

const esVelazquez = lesson(
  "velazquez-and-las-meninas",
  bi("Velázquez and Las Meninas", "Веласкес ба «Менинас»"),
  bi("A painting that plays with who is looking at whom.", "Хэн хэн рүү харж байгаагаар тоглодог зураг."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/spanish/art-meninas.jpg", bi("Las Meninas by Diego Velázquez", "Диего Веласкесийн «Менинас»"), bi("Diego Velázquez, Las Meninas, 1656. Museo del Prado, Madrid. Public domain.", "Диего Веласкес, «Менинас», 1656. Мадридын Прадо музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Diego Velázquez (1599–1660) was court painter to King Philip IV of Spain. His Las Meninas (“The Ladies-in-Waiting”, 1656) is one of the most discussed paintings in the world.\n\nIn the centre stands the little princess Margarita with her maids, a dwarf and a dog. On the left, Velázquez himself stands at a huge canvas, brush in hand, looking out at us. In the mirror at the back we see the king and queen: so they are standing where we are. Are we the king? Who is Velázquez painting? The picture makes the viewer part of the scene.\n\nIt hangs in Madrid's Prado, one of the world's great museums, which is free in the last two hours of most days.",
          "Диего Веласкес (1599–1660) Испанийн хаан IV Филиппийн ордны зураач байв. Түүний «Менинас» («Хатагтайн туслах бүсгүйчүүд», 1656) бол дэлхийд хамгийн их яригддаг зургуудын нэг.\n\nТөвд нь бяцхан гүнж Маргарита туслах бүсгүйчүүд, одой хүн, нохойтойгоо зогсож байна. Зүүн талд Веласкес өөрөө том даавууны өмнө бийр барин зогсож, бидэн рүү харж байна. Арын толинд хаан, хатныг харна: тэгэхээр тэд бидний байгаа газар зогсож байна. Бид хаан нь юм уу? Веласкес хэнийг зурж байна вэ? Зураг үзэгчийг дүр зургийн нэг хэсэг болгодог.\n\nДэлхийн агуу музейн нэг болох Мадридын Прадод өлгөөтэй бөгөөд ихэнх өдөр сүүлийн хоёр цагт үнэгүй.",
        ),
      ),
    ],
    vocabulary: [w("el cuadro", "эл куадро", "painting", "зураг"), w("el pintor", "эл пинтор", "painter", "зураач"), w("el espejo", "эл эспэхо", "mirror", "толь"), w("el museo", "эл мусэо", "museum", "музей")],
    quiz: quiz([
      q("sv1", bi("Who do we see in the mirror in Las Meninas?", "«Менинас»-ын толинд хэнийг хардаг вэ?"), [bi("The king and queen", "Хаан, хатныг"), bi("Velázquez's mother", "Веласкесийн ээжийг"), bi("Nobody", "Хэнийг ч биш")], 0),
      q("sv2", bi("Las Meninas hangs in…", "«Менинас»… өлгөөтэй"), [bi("the Prado, Madrid", "Мадридын Прадод"), bi("the Louvre, Paris", "Парисын Луврт"), bi("Barcelona", "Барселонад")], 0),
    ]),
  },
);

const esGoya = lesson(
  "goya-the-third-of-may",
  bi("Goya and The Third of May", "Гойя ба «Тавдугаар сарын гурван»"),
  bi("A painter who showed the horror of war.", "Дайны аймшгийг харуулсан зураач."),
  {
    minutes: 10,
    blocks: [
      image("/images/spanish/art-goya-may.jpg", bi("The Third of May 1808 by Francisco de Goya", "Франсиско де Гойягийн «1808 оны тавдугаар сарын гурван»"), bi("Francisco de Goya, The Third of May 1808, painted 1814. Museo del Prado, Madrid. Public domain.", "Франсиско де Гойя, «1808 оны тавдугаар сарын гурван», 1814 онд зурсан. Мадридын Прадо музей. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Francisco de Goya (1746–1828) began as a painter of bright tapestries and royal portraits. Then Napoleon's army invaded Spain, and his art changed.\n\nThe Third of May 1808 (painted in 1814) shows French soldiers shooting Spanish civilians in Madrid at night. The soldiers are a faceless line of guns; the victim in the white shirt raises his arms, lit by a lantern, as dead bodies lie in front of him. Earlier war paintings showed glory; Goya showed fear and death. Many call it the first modern painting of war.\n\nLate in life, deaf and disappointed, Goya painted his dark “Black Paintings” directly on the walls of his house. They are now in the Prado too.",
          "Франсиско де Гойя (1746–1828) тод өнгийн хивсний загвар, хааны хөрөг зурдаг зураачаар эхэлсэн. Дараа нь Наполеоны арми Испани руу довтолж, түүний урлаг өөрчлөгджээ.\n\n«1808 оны тавдугаар сарын гурван» (1814 онд зурсан) зурагт францын цэргүүд Мадридад шөнө испанийн энгийн иргэдийг буудаж байна. Цэргүүд нь царайгүй бууны эгнээ; цагаан цамцтай хохирогч дэнлүүний гэрэлд гараа өргөж, өмнө нь үхсэн хүмүүс хэвтэнэ. Өмнөх дайны зургууд алдар сууг харуулдаг байсан бол Гойя айдас, үхлийг харуулсан. Олон хүн үүнийг дайны тухай анхны орчин үеийн зураг гэдэг.\n\nАмьдралынхаа сүүлээр дүлий, урам хугарсан Гойя гэрийнхээ хананд шууд бараан «Хар зургуудаа» зуржээ. Тэд ч одоо Прадод бий.",
        ),
      ),
    ],
    vocabulary: [w("la guerra", "ла гэрра", "war", "дайн"), w("la noche", "ла ночэ", "night", "шөнө"), w("la luz", "ла лус", "light", "гэрэл"), w("el soldado", "эл солдадо", "soldier", "цэрэг")],
    quiz: quiz([
      q("sg1", bi("What does The Third of May show?", "«Тавдугаар сарын гурван» юуг харуулдаг вэ?"), [bi("Soldiers shooting civilians", "Энгийн иргэдийг буудаж буй цэргүүд"), bi("A royal wedding", "Хааны хурим"), bi("A festival", "Баяр наадам")], 0),
      q("sg2", bi("Where did Goya paint his Black Paintings?", "Гойя «Хар зургуудаа» хаана зурсан бэ?"), [bi("On the walls of his house", "Гэрийнхээ хананд"), bi("In a church", "Сүмд"), bi("On ships", "Усан онгоцон дээр")], 0),
    ]),
  },
);

const esToledo = lesson(
  "el-greco-and-gaudi",
  bi("El Greco and Gaudí", "Эль Греко ба Гауди"),
  bi("A stormy Toledo and a church still being built.", "Шуургатай Толедо ба одоо ч баригдаж буй сүм."),
  {
    minutes: 10,
    blocks: [
      image("/images/spanish/art-toledo.jpg", bi("View of Toledo by El Greco", "Эль Грекогийн «Толедо хотын дүр төрх»"), bi("El Greco, View of Toledo, about 1599–1600. The Metropolitan Museum of Art, New York. CC0.", "Эль Греко, «Толедо хотын дүр төрх», 1599–1600 орчим. Нью-Йоркийн Метрополитан музей. CC0.")),
      text(
        null,
        bi(
          "El Greco (“The Greek”, 1541–1614) was born on Crete, trained in Venice and Rome, and spent his last 37 years in Toledo, Spain. His style was unlike anyone's: long, stretched figures and strange, glowing colours. In View of Toledo the city sits on its hill under a dark green, stormy sky, more a vision than a photograph.\n\nThree centuries later, the architect Antoni Gaudí (1852–1926) filled Barcelona with buildings that look alive: curving walls, roofs like dragons, columns like trees. His great church, the Sagrada Família, was started in 1882 and is still being built; its towers are among the tallest church towers in the world. Seven of his works are UNESCO World Heritage.",
          "Эль Греко («Грек», 1541–1614) Крит аралд төрж, Венеци, Ромд суралцаад, сүүлийн 37 жилээ Испанийн Толедо хотод өнгөрөөжээ. Түүний хэв маяг хэнийхтэй ч адилгүй: урт, сунасан дүрс, хачин, гэрэлтсэн өнгө. «Толедо хотын дүр төрх» зурагт хот толгой дээрээ бараан ногоон, шуургатай тэнгэрийн дор оршино; гэрэл зураг гэхээсээ илүү зөн совингийн дүр.\n\nГурван зууны дараа архитектор Антони Гауди (1852–1926) Барселоныг амьд мэт харагдах барилгаар дүүргэсэн: муруй хана, луу шиг дээвэр, мод шиг багана. Түүний агуу сүм Саграда Фамилиаг 1882 онд барьж эхэлсэн бөгөөд одоо ч баригдаж байна; цамхгууд нь дэлхийн хамгийн өндөр сүмийн цамхгуудын тоонд ордог. Түүний долоон бүтээл ЮНЕСКО-гийн Дэлхийн өвд бүртгэлтэй.",
        ),
      ),
    ],
    vocabulary: [w("la ciudad", "ла сиудад", "city", "хот"), w("la iglesia", "ла иглэсиа", "church", "сүм"), w("el cielo", "эл сиэло", "sky", "тэнгэр"), w("el arquitecto", "эл аркитэкто", "architect", "архитектор")],
    quiz: quiz([
      q("st1", bi("Where was El Greco born?", "Эль Греко хаана төрсөн бэ?"), [bi("Crete", "Крит аралд"), bi("Madrid", "Мадридад"), bi("Rome", "Ромд")], 0),
      q("st2", bi("The Sagrada Família is…", "Саграда Фамилиа…"), [bi("still being built", "одоо ч баригдаж байна"), bi("a museum in Madrid", "Мадридын музей"), bi("a painting by Goya", "Гойягийн зураг")], 0),
    ]),
  },
);

const esFlamenco = lesson(
  "picasso-dali-and-flamenco",
  bi("Picasso, Dalí and flamenco", "Пикассо, Дали ба фламенко"),
  bi("Modern Spanish artists, and the music and dance of the south.", "Испанийн орчин үеийн зураачид, өмнөд нутгийн хөгжим, бүжиг."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "Spain gave the 20th century some of its most famous artists. Pablo Picasso (1881–1973), born in Málaga, helped invent Cubism, showing objects from several sides at once. His huge black, white and grey Guernica (1937), about the bombing of a Basque town in the Spanish Civil War, is in Madrid's Reina Sofía museum. Salvador Dalí painted dream worlds with melting clocks, and Joan Miró painted bright, playful signs and shapes.\n\nIn the south, in Andalusia, lives flamenco: deep singing (cante), guitar, and dance with fast, strong footwork and hand-clapping (palmas). UNESCO recognised it in 2010. Like our long song, a great flamenco singer can make listeners cry with a single held note.",
          "Испани XX зуунд хамгийн алдартай уран бүтээлчдийн заримыг өгсөн. Малага хотод төрсөн Пабло Пикассо (1881–1973) эд зүйлийг хэд хэдэн талаас нь зэрэг харуулдаг кубизмыг бий болгоход тусалсан. Испанийн иргэний дайнд Баскийн нэгэн хотыг бөмбөгдсөн тухай түүний асар том хар, цагаан, саарал «Герника» (1937) Мадридын Рейна София музейд бий. Сальвадор Дали хайлж буй цаг бүхий зүүдний ертөнцийг, Жоан Миро тод, хөгжилтэй тэмдэг, дүрсийг зурдаг байв.\n\nӨмнөд нутаг Андалусид фламенко амьдардаг: гүн дуулал (канте), гитар, хурдан хүчтэй хөлийн хөдөлгөөн, алга ташилт (палмас) бүхий бүжиг. ЮНЕСКО 2010 онд хүлээн зөвшөөрсөн. Манай уртын дуу шиг агуу фламенко дуучин нэг сунжирсан аялгуугаар сонсогчдыг уйлуулж чадна.",
        ),
      ),
      note(bi("Picasso's paintings are still protected by copyright, so we describe them here instead of showing them. You can see Guernica for free at certain hours at the Reina Sofía.", "Пикассогийн зургууд зохиогчийн эрхээр хамгаалагдсан хэвээр тул энд харуулахын оронд тайлбарлалаа. «Герника»-г Рейна Софияд тодорхой цагт үнэгүй үзэж болно.")),
    ],
    vocabulary: [w("el baile", "эл байлэ", "dance", "бүжиг"), w("la guitarra", "ла гитарра", "guitar", "гитар"), w("la canción", "ла кансион", "song", "дуу"), w("el arte", "эл артэ", "art", "урлаг")],
    quiz: quiz([
      q("sf1", bi("Picasso helped invent…", "Пикассо… бий болгоход тусалсан"), [bi("Cubism", "кубизмыг"), bi("icons", "шүтээн зургийг"), bi("flamenco", "фламенког")], 0),
      q("sf2", bi("Flamenco comes from which region?", "Фламенко аль бүс нутгаас гаралтай вэ?"), [bi("Andalusia", "Андалуси"), bi("Catalonia", "Каталони"), bi("Galicia", "Галиси")], 0),
    ]),
  },
);

export const spanishArt = artCourse({
  slug: "spanish-art",
  category: "spanish",
  subject: "es",
  title: bi("Spanish Art: from Velázquez to Flamenco", "Испанийн урлаг: Веласкесаас фламенко хүртэл"),
  subtitle: bi("Las Meninas, Goya, El Greco, Gaudí, Picasso and flamenco.", "«Менинас», Гойя, Эль Греко, Гауди, Пикассо, фламенко."),
  description: bi(
    "A short tour of Spanish art for Mongolian speakers: Velázquez's Las Meninas, Goya's Third of May, El Greco's Toledo and Gaudí's Barcelona, then Picasso, Dalí and the music and dance of flamenco. Each lesson teaches the Spanish words you need, with a sound guide.",
    "Монгол хүнд зориулсан Испанийн урлагийн товч аялал: Веласкесийн «Менинас», Гойягийн «Тавдугаар сарын гурван», Эль Грекогийн Толедо, Гаудигийн Барселона, мөн Пикассо, Дали, фламенкогийн хөгжим, бүжиг. Хичээл бүр хэрэгтэй испани үгсийг дуудлагын заавартай нь заана.",
  ),
  image: "/images/spanish/art-goya-may.jpg",
  imageAlt: bi("The Third of May 1808 by Francisco de Goya", "Франсиско де Гойягийн «1808 оны тавдугаар сарын гурван»"),
  outcomes: [
    bi("Recognise Spain's most famous paintings and painters", "Испанийн хамгийн алдартай зураг, зураачдыг таних"),
    bi("Know Gaudí, Picasso and flamenco", "Гауди, Пикассо, фламенког мэдэх"),
    bi("Talk about art and music in simple Spanish", "Урлаг, хөгжмийн тухай энгийн испаниар ярих"),
  ],
  modules: [
    { slug: "old-masters", title: bi("Old Masters", "Сонгодог мастерууд"), summary: bi("Velázquez and Goya.", "Веласкес ба Гойя."), lessons: [esVelazquez, esGoya] },
    { slug: "toledo-to-flamenco", title: bi("From Toledo to Flamenco", "Толедогоос фламенко хүртэл"), summary: bi("El Greco, Gaudí, Picasso and flamenco.", "Эль Греко, Гауди, Пикассо, фламенко."), lessons: [esToledo, esFlamenco] },
  ],
});
