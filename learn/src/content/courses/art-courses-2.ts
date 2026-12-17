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
// Japanese art
// =====================================================================================

const jaGenji = lesson(
  "the-tale-of-genji-scrolls",
  bi("The Tale of Genji and picture scrolls", "Гэнжийн туульс ба хуйлмал зураг"),
  bi("The world's first great novel, and how Japan told stories in pictures.", "Дэлхийн анхны агуу роман, Япон зургаар түүх хэрхэн өгүүлдэг байсан бэ."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/japanese/genji-emaki.jpg", bi("A scene from the Tale of Genji picture scroll", "«Гэнжийн туульс»-ийн хуйлмал зургийн нэгэн хэсэг"), bi("Genji Monogatari Emaki (12th century), detail. Wikimedia Commons, public domain.", "«Гэнжи моногатари эмаки» (XII зуун), хэсэг. Wikimedia Commons, нийтийн өмч.")),
      text(
        null,
        bi(
          "Around the year 1000, a lady of the imperial court in Kyōto, Murasaki Shikibu, wrote The Tale of Genji (げんじものがたり): the life and loves of a handsome prince, in 54 chapters. It is often called the world's first great novel, and it was written in hiragana, the script then used mostly by women.\n\nAbout 150 years later, artists painted the story on long horizontal scrolls (えまき, emaki), unrolled from right to left, a section at a time, like a film. The roofs of the palace are left out so that we look down into the rooms (“blown-away roofs”), and faces are drawn with a simple line for the eyes and a hook for the nose.",
          "1000 оны орчим Киото дахь эзэн хааны ордны хатагтай Мурасаки Шикибү «Гэнжийн туульс» (げんじものがたり)-ыг бичжээ: царайлаг ханхүүгийн амьдрал, хайр дурлалын тухай 54 бүлэг. Үүнийг ихэвчлэн дэлхийн анхны агуу роман гэдэг бөгөөд тухайн үед голдуу эмэгтэйчүүд хэрэглэдэг байсан хираганаар бичигджээ.\n\n150 орчим жилийн дараа зураачид энэ түүхийг урт хэвтээ хуйлмал (えまき, эмаки) дээр зурсан; түүнийг баруунаас зүүн тийш, хэсэг хэсгээр нь кино шиг задалж үздэг. Ордны дээврийг зураагүй тул бид өрөөнүүд рүү дээрээс харна («хийссэн дээвэр»), нүүрийг нүдэнд энгийн зураас, хамарт дэгээ зурж дүрсэлдэг.",
        ),
      ),
    ],
    vocabulary: [w("え", "э", "picture", "зураг"), w("えまき", "эмаки", "picture scroll", "хуйлмал зураг"), w("ものがたり", "моногатари", "tale, story", "туульс, түүх"), w("びじゅつ", "бижюцү", "art", "урлаг")],
    quiz: quiz([
      q("ag1", bi("Who wrote The Tale of Genji?", "«Гэнжийн туульс»-ыг хэн бичсэн бэ?"), [bi("Murasaki Shikibu, a court lady", "ордны хатагтай Мурасаки Шикибү"), bi("A shōgun", "Шёогүн"), bi("Hokusai", "Хокүсай")], 0),
      q("ag2", bi("An emaki is unrolled…", "Эмаки-г… задалдаг"), [bi("from right to left", "баруунаас зүүн тийш"), bi("from top to bottom", "дээрээс доош"), bi("all at once", "нэг дор бүгдийг")], 0),
    ]),
  },
);

const jaHokusai = lesson(
  "hokusai-and-the-great-wave",
  bi("Hokusai and the Great Wave", "Хокүсай ба «Их давалгаа»"),
  bi("Woodblock prints of Mount Fuji that changed Western art.", "Барууны урлагийг өөрчилсөн Фүжи уулын модон барын зураг."),
  {
    minutes: 10,
    blocks: [
      image("/images/japanese/great-wave.jpg", bi("The Great Wave off Kanagawa by Hokusai", "Хокүсайн «Канагава орчмын их давалгаа»"), bi("Katsushika Hokusai, The Great Wave off Kanagawa, c. 1831. Wikimedia Commons, public domain.", "Кацүшика Хокүсай, «Канагава орчмын их давалгаа», 1831 орчим. Wikimedia Commons, нийтийн өмч.")),
      text(
        null,
        bi(
          "In the Edo period, city people bought cheap colour prints called ukiyo-e (うきよえ, “pictures of the floating world”): actors, beauties, landscapes. A print was made by a team: the artist drew the design, a carver cut it into cherry-wood blocks, one block for each colour, and a printer pressed paper onto them by hand.\n\nKatsushika Hokusai (1760–1849) made the series Thirty-six Views of Mount Fuji when he was over seventy. In The Great Wave, a huge wave with claw-like foam rises over three boats, while Fuji stands small and calm in the distance. The bright blue came from a new imported pigment, Prussian blue.\n\nWhen Japan opened in the 1850s, these prints reached Europe and inspired Van Gogh, Monet and many others — a fashion called Japonisme.",
          "Эдогийн үед хотын иргэд укиёо-э (うきよえ, «хөвөгч ертөнцийн зураг») гэдэг хямд өнгөт барын зураг худалддаг байв: жүжигчид, гоо бүсгүйчүүд, байгалийн зураг. Нэг зургийг баг хийдэг: зураач загварыг зурж, сийлбэрчин интоорын модон хэвэнд өнгө тус бүрд нэг хэв сийлж, хэвлэгч цаасыг гараар дарж хэвлэдэг.\n\nКацүшика Хокүсай (1760–1849) далаас дээш насандаа «Фүжи уулын гучин зургаан төрх» цувралыг бүтээжээ. «Их давалгаа»-нд савар шиг хөөстэй асар том давалгаа гурван завины дээгүүр босож, алсад Фүжи жижигхэн, тайван харагдана. Тод хөх өнгө нь шинээр импортолсон Пруссын хөх будгаас гаралтай.\n\n1850-аад онд Япон нээгдэхэд эдгээр зураг Европт хүрч, Ван Гог, Моне болон бусад олон зураачид урам өгсөн — үүнийг жапонизм гэдэг.",
        ),
      ),
      image("/images/japanese/art-fuji-misaka.jpg", bi("Reflection in Lake at Misaka by Hokusai", "Хокүсайн «Мисака дахь нуурын тусгал»"), bi("Katsushika Hokusai, Reflection in Lake at Misaka in Kai Province, from Thirty-six Views of Mount Fuji, c. 1830–32. The Metropolitan Museum of Art, CC0.", "Кацүшика Хокүсай, «Кай мужийн Мисака дахь нуурын тусгал», «Фүжи уулын гучин зургаан төрх» цувралаас, 1830–32 орчим. Метрополитан урлагийн музей, CC0.")),
    ],
    vocabulary: [w("うきよえ", "укиёо-э", "woodblock print", "модон барын зураг"), w("なみ", "нами", "wave", "давалгаа"), w("あお", "ао", "blue", "хөх"), w("はんが", "ханга", "print", "барын зураг")],
    quiz: quiz([
      q("ah1", bi("Ukiyo-e prints were made by…", "Укиёо-э зургийг… хийдэг"), [bi("a team: artist, carver and printer", "баг: зураач, сийлбэрчин, хэвлэгч"), bi("one painter alone, in oil", "ганц зураач тосон будгаар"), bi("machines", "машин")], 0),
      q("ah2", bi("Japanese prints inspired…", "Японы барын зураг… урам өгсөн"), [bi("Van Gogh and Monet", "Ван Гог, Монед"), bi("only Chinese emperors", "зөвхөн Хятадын эзэн хаадад"), bi("nobody", "хэнд ч үгүй")], 0),
    ]),
  },
);

const jaKabuki = lesson(
  "kabuki-and-sharaku",
  bi("Kabuki and Sharaku's actors", "Кабүки ба Шаракүгийн жүжигчид"),
  bi("Bold make-up, dramatic poses and a mysterious artist.", "Тод будалт, гайхалтай поз, нууцлаг зураач."),
  {
    minutes: 10,
    blocks: [
      image("/images/japanese/art-sharaku.jpg", bi("Kabuki actor Ōtani Oniji III by Sharaku", "Шаракүгийн зурсан кабүки жүжигчин Оотани Онижи III"), bi("Tōshūsai Sharaku, Kabuki Actor Ōtani Oniji III as Yakko Edobei, 1794. The Metropolitan Museum of Art, CC0.", "Тоошюүсай Шаракү, «Кабүки жүжигчин Оотани Онижи III Якко Эдобэйгийн дүрд», 1794. Метрополитан урлагийн музей, CC0.")),
      text(
        null,
        bi(
          "Kabuki (かぶき) is a colourful popular theatre that began around 1603. All roles are played by men, including women's roles (おんながた, onnagata). Actors wear bold make-up (red lines for heroes, blue for villains) and freeze in dramatic poses called みえ (mie) while the audience shouts the actor's family name.\n\nKabuki stars were the celebrities of Edo, and fans bought their portraits as prints. In 1794–95 a mysterious artist named Sharaku made about 140 actor prints in just ten months and then disappeared. His faces are exaggerated and almost cruel: here a villain spreads his fingers, ready to grab. Nobody knows for sure who Sharaku was.\n\nKabuki and the older, quieter nō theatre are both on UNESCO's list of intangible heritage — like Mongolian long song and khöömei.",
          "Кабүки (かぶき) бол 1603 оны орчим үүссэн өнгөлөг олон нийтийн театр. Эмэгтэй дүр (おんながた, оннагата) зэрэг бүх дүрийг эрэгтэйчүүд бүтээдэг. Жүжигчид тод будалттай (баатарт улаан зураас, муу санаатанд хөх) бөгөөд みえ (миэ) гэдэг гайхалтай позоор хөшиж зогсоход үзэгчид жүжигчний овгийн нэрийг хашгирдаг.\n\nКабүкигийн одууд Эдогийн алдартнууд байсан тул шүтэн бишрэгчид нь тэдний хөргийг барын зураг хэлбэрээр худалдаж авдаг байв. 1794–95 онд Шаракү гэдэг нууцлаг зураач ердөө арван сарын дотор 140 орчим жүжигчний зураг бүтээгээд алга болжээ. Түүний зурсан нүүр хэтрүүлэг ихтэй, бараг харгис: энд муу санаатан хуруугаа дэлгэж, шүүрэх гэж байна. Шаракү хэн байсныг хэн ч яг мэддэггүй.\n\nКабүки болон илүү эртний, нам гүм но театр хоёулаа ЮНЕСКО-гийн биет бус өвийн жагсаалтад бий — монгол уртын дуу, хөөмий шиг.",
        ),
      ),
    ],
    vocabulary: [w("かぶき", "кабүки", "kabuki theatre", "кабүки театр"), w("やくしゃ", "якүша", "actor", "жүжигчин"), w("けしょう", "кэшёо", "make-up", "будалт"), w("ぶたい", "бүтай", "stage", "тайз")],
    quiz: quiz([
      q("ak1", bi("In kabuki, women's roles are played by…", "Кабүкид эмэгтэй дүрийг… бүтээдэг"), [bi("men (onnagata)", "эрэгтэйчүүд (оннагата)"), bi("women only", "зөвхөн эмэгтэйчүүд"), bi("puppets", "хүүхэлдэй")], 0),
      q("ak2", bi("What is special about Sharaku?", "Шаракүгийн онцлог юу вэ?"), [bi("He made his prints in ten months, then vanished", "Арван сарын дотор зургаа бүтээгээд алга болсон"), bi("He was a shōgun", "Шёогүн байсан"), bi("He painted only Mount Fuji", "Зөвхөн Фүжи уулыг зурсан")], 0),
    ]),
  },
);

const jaTea = lesson(
  "tea-zen-and-wabi-sabi",
  bi("Tea, Zen gardens and wabi-sabi", "Цай, зэн цэцэрлэг, ваби-саби"),
  bi("The beauty of simple, imperfect and quiet things.", "Энгийн, төгс бус, нам гүм зүйлсийн гоо үзэсгэлэн."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "The tea ceremony (さどう, sadō, “the way of tea”) was shaped in the 1500s by the master Sen no Rikyū. In a tiny room, the host prepares powdered green tea (まっちゃ, matcha) with exact, calm movements; guests admire the rough, hand-made bowl, the single flower and the hanging scroll. Every meeting is unique: いちご いちえ, “one time, one meeting”.\n\nZen Buddhist temples created dry gardens (かれさんすい): raked white gravel for water and rocks for mountains or islands, made for quiet meditation. The most famous is at Ryōan-ji in Kyōto.\n\nBehind both lies わびさび (wabi-sabi): finding beauty in things that are simple, old, imperfect and passing — a cracked bowl repaired with gold (きんつぎ, kintsugi) becomes more beautiful than before. Mongolians may recognise a similar respect for simple, well-used things in the ger.",
          "Цайны ёслол (さどう, садоо, «цайны зам»)-ыг 1500-аад онд мастер Сэн но Рикюү төлөвшүүлжээ. Жижигхэн өрөөнд эзэн нунтаг ногоон цай (まっちゃ, матча)-г нарийн, тайван хөдөлгөөнөөр бэлтгэж, зочид гараар хийсэн бүдүүлэг аяга, ганц цэцэг, өлгөөтэй хуйлмал бичгийг бишрэн харна. Уулзалт бүр давтагдашгүй: いちご いちえ, «нэг удаа, нэг уулзалт».\n\nЗэн буддын сүмүүд хуурай цэцэрлэг (かれさんすい) бүтээсэн: усыг илэрхийлсэн тармуурдсан цагаан хайрга, уул эсвэл арлыг илэрхийлсэн чулуунууд бөгөөд нам гүм бясалгалд зориулагдсан. Хамгийн алдартай нь Киотогийн Рёоанжи сүмд бий.\n\nЭдгээрийн цаана わびさび (ваби-саби) оршдог: энгийн, хуучин, төгс бус, түр зуурын зүйлсээс гоо үзэсгэлэн олох — алтаар засварласан хагархай аяга (きんつぎ, кинцүги) өмнөхөөсөө илүү гоё болдог. Монголчууд гэрт байдаг энгийн, удаан хэрэглэсэн эд зүйлсийг хүндэлдэг ёстой төстэйг таньж магадгүй.",
        ),
      ),
    ],
    vocabulary: [w("おちゃ", "очя", "tea", "цай"), w("まっちゃ", "матча", "powdered green tea", "нунтаг ногоон цай"), w("にわ", "нива", "garden", "цэцэрлэг"), w("わびさび", "вабисаби", "beauty of the simple and imperfect", "энгийн, төгс бусын гоо үзэсгэлэн"), w("いちご いちえ", "ичиго ичиэ", "one time, one meeting", "нэг удаа, нэг уулзалт")],
    quiz: quiz([
      q("at1", bi("Raked gravel in a Zen dry garden stands for…", "Зэн хуурай цэцэрлэгийн тармуурдсан хайрга… -ыг илэрхийлнэ"), [bi("water", "ус"), bi("fire", "гал"), bi("the sky", "тэнгэр")], 0),
      q("at2", bi("Kintsugi repairs a broken bowl with…", "Кинцүги хагархай аягыг… засдаг"), [bi("gold", "алтаар"), bi("tape", "тууз"), bi("nothing; it is thrown away", "засахгүй, хаядаг")], 0),
    ]),
  },
);

export const japaneseArt = artCourse({
  slug: "japanese-art",
  category: "japanese",
  subject: "ja",
  title: bi("Japanese Art: from Genji to the Great Wave", "Японы урлаг: Гэнжигээс «Их давалгаа» хүртэл"),
  subtitle: bi("Picture scrolls, Hokusai, kabuki prints, tea and Zen gardens.", "Хуйлмал зураг, Хокүсай, кабүки зураг, цай, зэн цэцэрлэг."),
  description: bi(
    "A short tour of Japanese art for Mongolian speakers: The Tale of Genji and its picture scrolls, Hokusai's Great Wave and the woodblock prints that inspired Van Gogh, kabuki theatre and Sharaku's actor portraits, and the tea ceremony, Zen gardens and wabi-sabi. Each lesson teaches the Japanese words you need, with a sound guide.",
    "Монгол хүнд зориулсан Японы урлагийн товч аялал: «Гэнжийн туульс» ба түүний хуйлмал зураг, Хокүсайн «Их давалгаа» ба Ван Гогт урам өгсөн модон барын зураг, кабүки театр ба Шаракүгийн жүжигчдийн хөрөг, цайны ёслол, зэн цэцэрлэг, ваби-саби. Хичээл бүр хэрэгтэй япон үгсийг дуудлагын заавартай нь заана.",
  ),
  image: "/images/japanese/great-wave.jpg",
  imageAlt: bi("The Great Wave off Kanagawa by Hokusai", "Хокүсайн «Канагава орчмын их давалгаа»"),
  outcomes: [
    bi("Recognise famous Japanese artworks and artists", "Японы алдартай урлагийн бүтээл, уран бүтээлчдийг таних"),
    bi("Explain how woodblock prints were made and how they influenced Western art", "Модон барын зураг хэрхэн хийгддэг, барууны урлагт хэрхэн нөлөөлснийг тайлбарлах"),
    bi("Talk about art, theatre and tea in simple Japanese", "Урлаг, театр, цайны тухай энгийн япон хэлээр ярих"),
  ],
  modules: [
    { slug: "court-and-city", title: bi("Court and City", "Ордон ба хот"), summary: bi("Genji scrolls and Hokusai's prints.", "Гэнжийн хуйлмал зураг ба Хокүсайн зураг."), lessons: [jaGenji, jaHokusai] },
    { slug: "stage-and-silence", title: bi("Stage and Silence", "Тайз ба нам гүм"), summary: bi("Kabuki, tea and Zen gardens.", "Кабүки, цай, зэн цэцэрлэг."), lessons: [jaKabuki, jaTea] },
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
