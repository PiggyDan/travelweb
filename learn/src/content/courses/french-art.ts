import type { Course } from "../types";
import { bi, image } from "./build";
import { FL, mod, N, T, varyAnswers } from "./french-common";

/* French Art and Music ($30). DRAFT CONTENT for Mongolian speakers, explanations in English and Mongolian.
   Images are public domain or freely licensed, credited under each picture. */

const architectureFr = FL(
  "french-architecture",
  ["From cathedrals to the Eiffel Tower: French architecture", "Сүм хийдээс Эйфелийн цамхаг хүртэл: Францын архитектур"],
  ["Gothic cathedrals, Loire châteaux, Versailles, Haussmann's Paris and modern icons.", "Готик сүм, Луарын шилтгээн, Версаль, Хауссманы Парис, орчин үеийн бэлгэ тэмдгүүд."],
  13,
  [
    image("/images/french/notre-dame.jpg", bi("Notre-Dame de Paris seen from the Seine", "Сена мөрнөөс харагдах Парисын Нотр-Дам"), bi("Notre-Dame de Paris, 2017. Photo: Ali Sabbagh, Wikimedia Commons, CC0.", "Парисын Нотр-Дам, 2017. Зураг: Али Саббаг, Wikimedia Commons, CC0.")),
    T(
      "Nine centuries of building",
      "Есөн зууны барилга",
      "• Gothic (12th–15th centuries) was invented in the region of Paris: pointed arches, flying buttresses and huge stained-glass windows let light into churches such as Notre-Dame de Paris (begun 1163), Chartres and the Sainte-Chapelle.\n• Renaissance: the kings built pleasure palaces along the Loire — Chambord, Chenonceau — with Italian ideas; Leonardo da Vinci spent his last years at Amboise.\n• Classicism: Versailles (from the 1660s) set the model of the royal palace with formal gardens for all of Europe.\n• The 19th century: Haussmann's boulevards gave Paris its uniform look; engineers used iron and glass — the Eiffel Tower (1889), 330 m today, was the tallest structure in the world for forty years.\n• Today: the Centre Pompidou (1977) shows its pipes on the outside; I. M. Pei's glass pyramid at the Louvre opened in 1989.",
      "• Готик хэв маяг (XII–XV зуун) Парисын бүс нутагт бий болсон: шовх нуман хаалга, нисдэг тулгуур, асар том будмал шилэн цонх нь Парисын Нотр-Дам (1163 онд эхэлсэн), Шартр, Сент-Шапель зэрэг сүмд гэрэл оруулсан.\n• Сэргэн мандалт: хаад Луар мөрний дагуу итали санаагаар Шамбор, Шенонсо зэрэг амралтын ордон барьсан; Леонардо да Винчи сүүлийн жилүүдээ Амбуазад өнгөрөөсөн.\n• Классицизм: Версаль (1660-аад оноос) бүх Европт тогтмол хээтэй цэцэрлэгтэй хааны ордны жишиг болсон.\n• XIX зуун: Хауссманы өргөн чөлөөнүүд Парист нэгэн хэв маягийн дүр төрх өгсөн; инженерүүд төмөр, шил ашигласан — өнөөдөр 330 м өндөр Эйфелийн цамхаг (1889) дөчин жил дэлхийн хамгийн өндөр барилга байсан.\n• Өнөөдөр: Помпиду төв (1977) хоолойгоо гадна талдаа харуулдаг; И. М. Пэйгийн Луврын шилэн пирамид 1989 онд нээгдсэн.",
    ),
  ],
  [
    ["l'architecture (f)", "ларшитэктүр", "architecture", "архитектур"],
    ["gothique", "готик", "Gothic", "готик"],
    ["le vitrail (pl. vitraux)", "лө витрай (витро)", "stained-glass window", "будмал шилэн цонх"],
    ["le château", "лө шато", "castle, palace", "шилтгээн, ордон"],
    ["la tour", "ла тур", "tower", "цамхаг"],
    ["le monument", "лө монүман", "monument", "дурсгал"],
  ],
  [
    ["Notre-Dame de Paris est une cathédrale gothique.", "нотр-дам дө пари э түн катэдраль готик", "Notre-Dame de Paris is a Gothic cathedral.", "Парисын Нотр-Дам бол готик сүм."],
    ["La tour Eiffel mesure trois cent trente mètres.", "ла тур эфэль мөзүр труа сан трант мэтр", "The Eiffel Tower is 330 metres high.", "Эйфелийн цамхаг 330 метр өндөр."],
  ],
  [
    ["Gothic architecture was invented…", "Готик архитектур… бий болсон", [["in the region of Paris", "Парисын бүс нутагт"], ["in Rome", "Ромд"], ["in Provence", "Провансад"]], 0],
    ["Chambord and Chenonceau are châteaux of…", "Шамбор, Шенонсо бол… шилтгээнүүд", [["the Loire", "Луарын"], ["Normandy", "Нормандын"], ["the Alps", "Альпийн"]], 0],
    ["The glass pyramid of the Louvre opened in…", "Луврын шилэн пирамид… онд нээгдсэн", ["1989", "1889", "1663"], 0],
    ["For about forty years the Eiffel Tower was…", "Эйфелийн цамхаг дөчин орчим жил…", [["the tallest structure in the world", "дэлхийн хамгийн өндөр барилга"], ["a royal palace", "хааны ордон"], ["a church", "сүм"]], 0],
  ],
  true,
);

const paintingFr = FL(
  "french-painting-before-impressionism",
  ["French painting: from the Academy to Manet", "Францын уран зураг: Академиас Мане хүртэл"],
  ["The Salon, Delacroix's Liberty, Courbet's realism and the scandal of Manet.", "Салон, Делакруагийн «Эрх чөлөө», Курбегийн реализм, Манегийн дуулиан."],
  13,
  [
    image("/images/french/liberty-delacroix.jpg", bi("Liberty Leading the People by Eugène Delacroix", "Эжен Делакруагийн «Ард түмнийг удирдах Эрх чөлөө»"), bi("Eugène Delacroix, Liberty Leading the People, 1830. Louvre, Paris. Public domain.", "Эжен Делакруа, «Ард түмнийг удирдах Эрх чөлөө», 1830. Парисын Лувр. Нийтийн өмч.")),
    T(
      "The Academy and its rebels",
      "Академи ба түүний босогчид",
      "From the 17th century the Royal Academy of Painting decided what good art was: history and myth painted smoothly, exhibited at the official Salon in Paris. Jacques-Louis David painted the heroes of the Revolution and the coronation of Napoleon.\n\nRomanticism brought colour and emotion. Eugène Delacroix's Liberty Leading the People (1830) shows a woman with the tricolour flag climbing over a barricade during the July Revolution; she became Marianne, the symbol of the Republic.\n\nGustave Courbet then painted ordinary people — workers, peasants, a village funeral — at the size of history paintings: Realism. In 1863 so many paintings were refused by the Salon that Napoleon III allowed a “Salon of the Refused”, where Édouard Manet's Le Déjeuner sur l'herbe caused a scandal. Modern art had begun.",
      "XVII зуунаас Хааны уран зургийн академи сайн урлаг гэж юу болохыг шийддэг байв: гөлгөр зурсан түүх, домгийн сэдэв, Парисын албан ёсны Салонд үзүүлдэг. Жак-Луи Давид Хувьсгалын баатрууд, Наполеоны титэм залах ёслолыг зурсан.\n\нРомантизм өнгө, сэтгэл хөдлөл авчирсан. Эжен Делакруагийн «Ард түмнийг удирдах Эрх чөлөө» (1830) зурагт Долдугаар сарын хувьсгалын үеэр гурван өнгийн туг барин хаалт давж буй эмэгтэйг дүрсэлсэн; тэр Бүгд Найрамдах Улсын бэлгэ тэмдэг Марианна болсон.\n\нДараа нь Гюстав Курбе энгийн хүмүүс — ажилчин, тариачин, тосгоны оршуулгыг түүхэн зургийн хэмжээгээр зурсан: Реализм. 1863 онд Салон маш олон зургийг хүлээн аваагүй тул III Наполеон «Татгалзагдсан бүтээлийн салон»-г зөвшөөрч, тэнд Эдуар Манегийн «Зүлгэн дээрх өдрийн хоол» дуулиан тарьжээ. Орчин үеийн урлаг эхэлсэн.",
    ),
  ],
  [
    ["la peinture", "ла пэнтүр", "painting", "уран зураг"],
    ["le peintre", "лө пэнтр", "painter", "зураач"],
    ["le tableau", "лө табло", "picture, painting", "зураг"],
    ["le Salon", "лө салон", "the Salon (official exhibition)", "Салон (албан үзэсгэлэн)"],
    ["le réalisme", "лө рэализм", "Realism", "реализм"],
    ["le scandale", "лө скандаль", "scandal", "дуулиан"],
  ],
  [
    ["Ce tableau de Delacroix est au Louvre.", "сө табло дө дөлакруа э то лувр", "This painting by Delacroix is in the Louvre.", "Делакруагийн энэ зураг Луврт бий."],
    ["Le tableau de Manet a fait scandale en 1863.", "лө табло дө манэ а фэ скандаль ан диз-уит-сан-суасант-труа", "Manet's painting caused a scandal in 1863.", "Манегийн зураг 1863 онд дуулиан тарьсан."],
  ],
  [
    ["Liberty Leading the People shows…", "«Ард түмнийг удирдах Эрх чөлөө» зурагт…", [["a woman with the tricolour over a barricade", "хаалт давж буй гурван өнгийн тугтай эмэгтэй"], ["a royal palace", "хааны ордон"], ["a quiet landscape", "нам гүм байгаль"]], 0],
    ["Courbet's Realism painted…", "Курбегийн реализм… зурсан", [["ordinary people at a grand size", "энгийн хүмүүсийг том хэмжээгээр"], ["only kings", "зөвхөн хаадыг"], ["only myths", "зөвхөн домгийг"]], 0],
    ["Manet's Déjeuner sur l'herbe was shown at…", "Манегийн «Зүлгэн дээрх өдрийн хоол»… үзүүлсэн", [["the Salon of the Refused, 1863", "1863 оны Татгалзагдсан бүтээлийн салонд"], ["Versailles", "Версальд"], ["the 1889 World's Fair", "1889 оны Дэлхийн үзэсгэлэнд"]], 0],
  ],
);

const impressionismFr = FL(
  "impressionism-and-claude-monet",
  ["Impressionism and Claude Monet", "Импрессионизм ба Клод Моне"],
  ["Painting light outdoors: the 1874 exhibition, Impression, Sunrise and the water lilies of Giverny.", "Гадаа гэрлийг зурах: 1874 оны үзэсгэлэн, «Сэтгэгдэл. Нар мандах», Живернигийн усны сараана."],
  14,
  [
    image("/images/french/art-monet-impression.jpg", bi("Impression, Sunrise by Claude Monet", "Клод Монегийн «Сэтгэгдэл. Нар мандах»"), bi("Claude Monet, Impression, Sunrise, 1872. Musée Marmottan Monet, Paris. Public domain.", "Клод Моне, «Сэтгэгдэл. Нар мандах», 1872. Парисын Мармоттан Моне музей. Нийтийн өмч.")),
    T(
      "A name from an insult",
      "Доромжлолоос гарсан нэр",
      "In 1874 a group of young artists refused by the Salon organised their own exhibition in the former studio of the photographer Nadar in Paris. Claude Monet (1840–1926) showed a small view of the port of Le Havre in the morning mist: Impression, soleil levant (Impression, Sunrise, 1872). A critic, Louis Leroy, mocked the whole group as “Impressionists” — and the name stayed.\n\nWhat was new? They painted outdoors (en plein air), quickly, with visible strokes of pure colour side by side, to catch light, weather and movement at one moment. New paint in tubes and the railway, which carried them to the coast, made this possible.",
      "1874 онд Салонд хүлээн авагдаагүй залуу уран бүтээлчдийн бүлэг Парист гэрэл зурагчин Надарын хуучин студид өөрсдийн үзэсгэлэнг зохион байгуулжээ. Клод Моне (1840–1926) Ле Гавр боомтын өглөөний мананд бүрхэгдсэн жижигхэн дүр зургийг тавьсан: «Impression, soleil levant» («Сэтгэгдэл. Нар мандах», 1872). Шүүмжлэгч Луи Леруа бүхэл бүлгийг «импрессионистууд» хэмээн шоолсон — тэр нэр хэвээр үлджээ.\n\нЮу нь шинэ байв? Тэд гадаа (en plein air), хурдан, цэвэр өнгийн илэрхий зураасыг хажуу хажуугаар нь тавин нэг агшин дахь гэрэл, цаг агаар, хөдөлгөөнийг барьж авахаар зурсан. Хоолойтой шинэ будаг, тэднийг далайн эрэг рүү зөөсөн төмөр зам үүнийг боломжтой болгосон.",
    ),
    T(
      "Monet's series and Giverny",
      "Монегийн цуврал ба Живерни",
      "Monet painted the same subject again and again at different hours: haystacks, Rouen Cathedral, the Houses of Parliament in London. In his garden at Giverny, in Normandy, he dug a pond with water lilies and a Japanese bridge, and painted it for almost thirty years. His huge Water Lilies (Nymphéas) panels fill two oval rooms of the Musée de l'Orangerie in Paris.",
      "Моне нэг сэдвийг өөр өөр цагт дахин дахин зурсан: хадлангийн овоо, Руаны сүм, Лондон дахь Парламентын ордон. Норманд дахь Живерни дэх цэцэрлэгтээ усны сараана, япон гүүртэй цөөрөм ухаж, түүнийг бараг гучин жил зурсан. Түүний асар том «Усны сараана» (Nymphéas) самбарууд Парисын Оранжерей музейн хоёр зууван танхимыг дүүргэдэг.",
    ),
  ],
  [
    ["l'impressionnisme (m)", "лэмпрэсьонизм", "Impressionism", "импрессионизм"],
    ["en plein air", "ан плэн нэр", "outdoors", "гадаа, ил задгай"],
    ["la lumière", "ла лүмьер", "light", "гэрэл"],
    ["la couleur", "ла кулөр", "colour", "өнгө"],
    ["le jardin", "лө жардэн", "garden", "цэцэрлэг"],
    ["les nymphéas (m pl)", "лэ нэнфэа", "water lilies", "усны сараана"],
  ],
  [
    ["Monet peint la lumière du matin.", "монэ пэн ла лүмьер дү матэн", "Monet paints the morning light.", "Моне өглөөний гэрлийг зурдаг."],
    ["On peut visiter le jardin de Monet à Giverny.", "он пө визитэ лө жардэн дө монэ а живэрни", "You can visit Monet's garden at Giverny.", "Живерни дэх Монегийн цэцэрлэгт зочилж болно."],
  ],
  [
    ["The name “Impressionism” comes from…", "“Импрессионизм” гэдэг нэр… -ээс гаралтай", [["Monet's painting Impression, Sunrise", "Монегийн «Сэтгэгдэл. Нар мандах» зураг"], ["a king", "хаанаас"], ["a city", "хотоос"]], 0],
    ["The first Impressionist exhibition was in…", "Импрессионистуудын анхны үзэсгэлэн… онд болсон", ["1874", "1789", "1924"], 0],
    ["“en plein air” means…", "“en plein air” гэдэг нь…", [["outdoors", "гадаа"], ["at night", "шөнө"], ["in a museum", "музейд"]], 0],
    ["Monet's water lilies were painted in his garden at…", "Монегийн усны сараана… дахь цэцэрлэгт нь зурагдсан", ["Giverny", "Versailles", "Marseille"], 0],
  ],
);

const degasFr = FL(
  "degas-and-the-impressionist-circle",
  ["Edgar Degas and the Impressionist circle", "Эдгар Дега ба импрессионистуудын хүрээ"],
  ["Dancers, Renoir's Paris, Morisot, Caillebotte — and the Post-Impressionists.", "Бүжигчид, Ренуарын Парис, Моризо, Кайботт — мөн постимпрессионистууд."],
  14,
  [
    image("/images/french/art-degas-dance.jpg", bi("The Dance Class by Edgar Degas", "Эдгар Дегагийн «Бүжгийн хичээл»"), bi("Edgar Degas, The Dance Class, 1873–1876. Musée d'Orsay, Paris. Public domain.", "Эдгар Дега, «Бүжгийн хичээл», 1873–1876. Парисын Орсэ музей. Нийтийн өмч.")),
    T(
      "Degas",
      "Дега",
      "Edgar Degas (1834–1917) exhibited with the Impressionists but preferred to work indoors. More than half of his works show dancers of the Paris Opera — at rehearsal, tying their shoes, waiting, tired. He cut figures at the edge of the picture and looked from unusual angles, like a photograph or a Japanese print. He also made sculpture: The Little Dancer Aged Fourteen wears a real cloth skirt.",
      "Эдгар Дега (1834–1917) импрессионистуудтай хамт үзэсгэлэн гаргадаг байсан ч дотор ажиллахыг илүүд үздэг байв. Түүний бүтээлийн талаас илүү нь Парисын дуурийн бүжигчдийг — бэлтгэлийн үеэр, гутлаа уяж, хүлээж, ядарсан байгаагаар нь харуулдаг. Тэр дүрсийг зургийн ирмэгээр тасалж, гэрэл зураг эсвэл япон сийлбэр шиг ер бусын өнцгөөс харсан. Мөн баримал хийсэн: «Арван дөрвөн настай бяцхан бүжигчин» жинхэнэ даавуун банзал өмссөн.",
    ),
    T(
      "Friends and followers",
      "Нөхөд ба залгамжлагчид",
      "• Pierre-Auguste Renoir painted the joy of Parisian life: Bal du moulin de la Galette (1876), a Sunday dance in Montmartre.\n• Berthe Morisot, one of the founders of the group, painted women and children at home with light, fast strokes.\n• Gustave Caillebotte painted the new Paris of Haussmann: Paris Street; Rainy Day (1877).\n• Then the Post-Impressionists went further: Paul Cézanne built nature with blocks of colour and influenced Cubism; Georges Seurat painted A Sunday on La Grande Jatte (1884–86) with tiny dots of colour; Paul Gauguin sailed to Tahiti; and the Dutchman Vincent van Gogh painted his most famous works in Arles, in Provence.",
      "• Пьер-Огюст Ренуар Парисын амьдралын баяр баясгаланг зурсан: «Мулен де ла Галеттын бүжиг» (1876), Монмартр дахь Ням гарагийн бүжиг.\n• Бүлгийг үүсгэн байгуулагчдын нэг Берт Моризо гэрт байгаа эмэгтэйчүүд, хүүхдүүдийг хөнгөн, хурдан зураасаар зурсан.\n• Гюстав Кайботт Хауссманы шинэ Парисыг зурсан: «Парисын гудамж; Бороотой өдөр» (1877).\n• Дараа нь постимпрессионистууд цааш явсан: Поль Сезанн байгалийг өнгөний блокоор бүтээж, кубизмд нөлөөлсөн; Жорж Сёра «Гранд Жатт арал дээрх Ням гарагийн үдээс хойш» (1884–86)-ыг жижигхэн өнгөт цэгээр зурсан; Поль Гоген Таити руу далайгаар аялсан; Голланд Винсент ван Гог хамгийн алдартай бүтээлүүдээ Провансын Арльд зурсан.",
    ),
    N(
      "Most of these paintings hang in the Musée d'Orsay in Paris, a former railway station on the Seine.",
      "Эдгээр зургийн ихэнх нь Сена мөрний эрэг дээрх хуучин галт тэрэгний буудал, Парисын Орсэ музейд өлгөөтэй байна.",
    ),
  ],
  [
    ["la danseuse", "ла дансөз", "dancer (f)", "бүжигчин (эм)"],
    ["l'opéra (m)", "лопэра", "opera; opera house", "дуурь; дуурийн театр"],
    ["la sculpture", "ла скүльтүр", "sculpture", "баримал"],
    ["le musée", "лө мүзэ", "museum", "музей"],
    ["le point", "лө пуэн", "dot, point", "цэг"],
    ["le bal", "лө баль", "dance, ball", "бүжгийн үдэшлэг"],
  ],
  [
    ["Degas aime peindre les danseuses de l'Opéra.", "дөга эм пэндр лэ дансөз дө лопэра", "Degas likes painting the dancers of the Opera.", "Дега дуурийн бүжигчдийг зурах дуртай."],
    ["Le musée d'Orsay est une ancienne gare.", "лө мүзэ дорсэ э түн ансьен гар", "The Musée d'Orsay is a former railway station.", "Орсэ музей бол хуучин галт тэрэгний буудал."],
  ],
  [
    ["Degas's favourite subject was…", "Дегагийн хамгийн дуртай сэдэв…", [["dancers of the Paris Opera", "Парисын дуурийн бүжигчид"], ["water lilies", "усны сараана"], ["mountains", "уулс"]], 0],
    ["Seurat painted La Grande Jatte with…", "Сёра «Гранд Жатт»-ыг… зурсан", [["tiny dots of colour", "жижигхэн өнгөт цэгээр"], ["only black and white", "зөвхөн хар цагаанаар"], ["gold leaf", "алтан навчаар"]], 0],
    ["Renoir's Bal du moulin de la Galette shows…", "Ренуарын «Мулен де ла Галеттын бүжиг»…", [["a Sunday dance in Montmartre", "Монмартр дахь Ням гарагийн бүжгийг"], ["a battle", "тулааныг"], ["a king's coronation", "хааны титэм залалтыг"]], 0],
    ["Van Gogh painted his most famous works in…", "Ван Гог хамгийн алдартай бүтээлүүдээ… зурсан", [["Arles, in Provence", "Провансын Арльд"], ["Paris only", "зөвхөн Парист"], ["Brittany", "Бретаньд"]], 0],
  ],
);

const musicFr = FL(
  "classical-french-music",
  ["Classical French music", "Францын сонгодог хөгжим"],
  ["Lully at Versailles, Berlioz, Bizet's Carmen, Debussy, Ravel's Boléro — and Piaf.", "Версаль дахь Люлли, Берлиоз, Бизегийн «Кармен», Дебюсси, Равелийн «Болеро» — мөн Пиаф."],
  14,
  [
    image("/images/french/debussy-nadar.jpg", bi("Claude Debussy photographed by Nadar", "Надарын авсан Клод Дебюссигийн гэрэл зураг"), bi("Claude Debussy, about 1908. Photo: Nadar studio, Wikimedia Commons, public domain.", "Клод Дебюсси, 1908 орчим. Зураг: Надарын студи, Wikimedia Commons, нийтийн өмч.")),
    T(
      "From Versailles to the Opéra",
      "Версалиас Дуурь хүртэл",
      "• Jean-Baptiste Lully (1632–1687) wrote ballets and operas for Louis XIV, who loved to dance in them. Jean-Philippe Rameau (1683–1764) brought French opera and harmony to new heights.\n• Hector Berlioz wrote the Symphonie fantastique (1830), the story of an artist's dream told by a huge orchestra.\n• Georges Bizet's opera Carmen (1875), about a free-spirited woman in Seville, failed at first; today it is one of the most performed operas in the world.\n• Camille Saint-Saëns wrote The Carnival of the Animals, which children everywhere know.",
      "• Жан-Батист Люлли (1632–1687) XIV Луйд зориулж балет, дуурь бичдэг байсан бөгөөд хаан тэдгээрт бүжиглэх дуртай байв. Жан-Филипп Рамо (1683–1764) франц дуурь, гармонийг шинэ түвшинд гаргасан.\n• Гектор Берлиоз «Гайхамшигт симфони» (1830)-г бичсэн — асар том найрал хөгжмөөр өгүүлэх уран бүтээлчийн зүүдний түүх.\n• Жорж Бизегийн Севильийн эрх чөлөөт сэтгэлтэй эмэгтэйн тухай «Кармен» (1875) дуурь эхэндээ бүтэлгүйтсэн; өнөөдөр дэлхийн хамгийн их тоглогддог дуурийн нэг.\n• Камиль Сен-Санс хаа сайгүй хүүхдүүдийн мэддэг «Амьтдын багт наадам»-ыг бичсэн.",
    ),
    T(
      "Debussy, Ravel and the chanson",
      "Дебюсси, Равель ба шансон",
      "Claude Debussy (1862–1918) is often compared with the Impressionist painters: in Clair de lune, Prelude to the Afternoon of a Faun and La Mer, harmony becomes colour and atmosphere. Maurice Ravel (1875–1937) wrote Boléro (1928), one melody repeated as the orchestra grows louder and louder. Erik Satie's quiet Gymnopédies (1888) still sound modern.\n\nIn the 20th century the chanson — songs where the words matter as much as the music — made Édith Piaf (La Vie en rose), Charles Aznavour and Jacques Brel world famous.",
      "Клод Дебюссиг (1862–1918) импрессионист зураачидтай ихэвчлэн зүйрлэдэг: «Сарны гэрэл», «Фавны үдээс хойшхи амралтын өмнөх прелюд», «Далай»-д гармони өнгө, уур амьсгал болон хувирдаг. Морис Равель (1875–1937) «Болеро» (1928)-г бичсэн — нэг аялгуу давтагдаж, найрал хөгжим улам чанга болдог. Эрик Сатигийн нам гүм «Жимнопеди» (1888) одоо ч орчин үеийн мэт сонсогддог.\n\nXX зуунд шансон — үг нь хөгжимтэйгээ адил чухал дуунууд — Эдит Пиаф («La Vie en rose»), Шарль Азнавур, Жак Брелийг дэлхийд алдаршуулсан.",
    ),
    N(
      "Listen to Debussy's Clair de lune and then to a Mongolian long song (уртын дуу): both use long, floating phrases and silence.",
      "Дебюссигийн «Сарны гэрэл»-ийг сонсоод дараа нь монгол уртын дуу сонсоорой: хоёулаа урт, хөвөх хэллэг, нам гүмийг ашигладаг.",
    ),
  ],
  [
    ["la musique classique", "ла мүзик класик", "classical music", "сонгодог хөгжим"],
    ["le compositeur", "лө композитөр", "composer", "хөгжмийн зохиолч"],
    ["l'orchestre (m)", "лоркэстр", "orchestra", "найрал хөгжим"],
    ["l'opéra (m)", "лопэра", "opera", "дуурь"],
    ["la chanson", "ла шансон", "song", "дуу"],
    ["la mélodie", "ла мэлоди", "melody", "аялгуу"],
  ],
  [
    ["Debussy est un compositeur français.", "дөбүси э тэн композитөр франсэ", "Debussy is a French composer.", "Дебюсси бол франц хөгжмийн зохиолч."],
    ["J'adore la chanson « La Vie en rose ».", "жадор ла шансон ла ви ан роз", "I love the song “La Vie en rose”.", "Би «La Vie en rose» дуунд их дуртай."],
  ],
  [
    ["Lully wrote music for…", "Люлли… -д зориулж хөгжим бичсэн", [["Louis XIV at Versailles", "Версаль дахь XIV Луй"], ["Napoleon", "Наполеон"], ["the cinema", "кино"]], 0],
    ["The opera Carmen was written by…", "«Кармен» дуурийг… бичсэн", ["Bizet", "Ravel", "Satie"], 0],
    ["Ravel's Boléro is famous for…", "Равелийн «Болеро»… -оороо алдартай", [["one melody repeated as the orchestra grows louder", "нэг аялгуу давтагдаж найрал хөгжим чангарах"], ["having no orchestra", "найрал хөгжимгүй"], ["being very short", "маш богино"]], 0],
    ["Édith Piaf sang…", "Эдит Пиаф… дуулсан", ["La Vie en rose", "Carmen", "Boléro"], 0],
  ],
);

const cinemaFr = FL(
  "french-cinema-and-cultural-heritage",
  ["French cinema and cultural heritage", "Францын кино ба соёлын өв"],
  ["The Lumière brothers, Méliès, the New Wave, Cannes — and how France protects its heritage.", "Люмьер ах дүү, Мельес, Шинэ давалгаа, Канн — мөн Франц өвөө хэрхэн хамгаалдаг вэ."],
  13,
  [
    T(
      "The birth of cinema",
      "Киноны төрөлт",
      "On 28 December 1895, in a café on the Boulevard des Capucines in Paris, Auguste and Louis Lumière showed short films to a paying audience for the first time — workers leaving a factory, a train arriving at a station. Georges Méliès, a magician, then invented special effects: in Le Voyage dans la Lune (A Trip to the Moon, 1902) a rocket lands in the eye of the Moon.\n\nIn 1959–60 young critics became directors and started the Nouvelle Vague (New Wave): François Truffaut's The 400 Blows and Jean-Luc Godard's Breathless used real streets, hand-held cameras and free editing, and changed cinema around the world. The Cannes Festival, first held in 1946, awards the Palme d'or every May.",
      "1895 оны 12-р сарын 28-нд Парисын Капуциний өргөн чөлөөний нэгэн кафед Огюст, Луи Люмьер нар анх удаа төлбөртэй үзэгчдэд богино кино үзүүлжээ — үйлдвэрээс гарч буй ажилчид, буудалд ирж буй галт тэрэг. Дараа нь илбэчин Жорж Мельес тусгай эффект зохиожээ: «Сар руу аялах нь» (1902) кинонд пуужин Сарны нүдэнд газардана.\n\n1959–60 онд залуу шүүмжлэгчид найруулагч болж Шинэ давалгаа (Nouvelle Vague)-г эхлүүлсэн: Франсуа Трюффогийн «Дөрвөн зуун цохилт», Жан-Люк Годарын «Амьсгаа хураасан» жинхэнэ гудамж, гараар барьсан камер, чөлөөт эвлүүлгийг хэрэглэж, дэлхийн кино урлагийг өөрчилсөн. 1946 онд анх болсон Каннын наадам жил бүрийн тавдугаар сард «Алтан далдуу» шагнал гардуулдаг.",
    ),
    T(
      "Protecting heritage",
      "Өвийг хамгаалах",
      "France has more than fifty places on UNESCO's World Heritage List, from Mont-Saint-Michel and the banks of the Seine in Paris to the prehistoric painted caves of the Vézère valley (Lascaux). On the European Heritage Days (les Journées du patrimoine) in September, ministries, palaces and private houses open their doors for free. The state also supports French-language films and songs so that French culture can live alongside Hollywood — the idea of l'exception culturelle.",
      "Франц ЮНЕСКО-гийн Дэлхийн өвийн жагсаалтад Мон-Сен-Мишель, Парисын Сена мөрний эргээс эхлээд Везер хөндийн балар эртний будмал агуй (Ласко) хүртэл тавь гаруй газартай. Есдүгээр сард болдог Европын өвийн өдрүүдэд (les Journées du patrimoine) яам, ордон, хувийн байшингууд хаалгаа үнэгүй нээдэг. Францын соёл Холливудын хажууд оршин тогтнох боломжтой байхын тулд төр франц хэлээрх кино, дууг дэмждэг — l'exception culturelle (соёлын онцгой байдал) санаа.",
    ),
  ],
  [
    ["le cinéma", "лө синэма", "cinema", "кино"],
    ["le film", "лө фильм", "film", "кино"],
    ["le réalisateur / la réalisatrice", "лө рэализатөр / ла рэализатрис", "film director", "найруулагч"],
    ["le festival", "лө фэстиваль", "festival", "наадам, фестиваль"],
    ["le patrimoine", "лө патримуан", "heritage", "өв"],
    ["la Nouvelle Vague", "ла нувэль ваг", "the New Wave", "Шинэ давалгаа"],
  ],
  [
    ["Les frères Lumière ont inventé le cinéma en 1895.", "лэ фрэр лүмьер он тэнвантэ лө синэма ан диз-уит-сан-катрө-вэн-кэнз", "The Lumière brothers invented cinema in 1895.", "Люмьер ах дүү 1895 онд киног зохиосон."],
    ["Le Festival de Cannes a lieu en mai.", "лө фэстиваль дө кан а льө ан мэ", "The Cannes Festival takes place in May.", "Каннын наадам тавдугаар сард болдог."],
  ],
  [
    ["The first paying film show by the Lumière brothers was in…", "Люмьер ах дүүгийн анхны төлбөртэй кино үзүүлбэр… онд болсон", ["1895", "1946", "1959"], 0],
    ["Le Voyage dans la Lune (1902) was made by…", "«Сар руу аялах нь» (1902)-г… бүтээсэн", ["Georges Méliès", "François Truffaut", "Louis Lumière"], 0],
    ["The Nouvelle Vague began around…", "Шинэ давалгаа… орчимд эхэлсэн", ["1959–60", "1895", "2000"], 0],
    ["“le patrimoine” means…", "“le patrimoine” гэдэг нь…", [["heritage", "өв"], ["the cinema", "кино"], ["a festival", "наадам"]], 0],
  ],
);

export const frenchArt: Course = {
  slug: "french-art-and-music",
  category: "french",
  subject: "fr",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("French Art and Music", "Францын урлаг ба хөгжим"),
  subtitle: bi("Cathedrals, Impressionism, Monet and Degas, Debussy and the birth of cinema.", "Сүм хийд, импрессионизм, Моне ба Дега, Дебюсси, киноны төрөлт."),
  description: bi(
    "A tour of French art for Mongolian speakers in six illustrated lessons: architecture from Gothic cathedrals to the Eiffel Tower and the Louvre pyramid; painting from the Academy to Delacroix, Courbet and Manet; Impressionism and Claude Monet; Edgar Degas, Renoir, Morisot and the Post-Impressionists; classical music from Lully at Versailles to Debussy and Ravel; and French cinema and cultural heritage. Every lesson has key French words and a short quiz.",
    "Монгол хэлтэй хүмүүст зориулсан Францын урлагийн аялал, зургаан зурагтай хичээлд: готик сүмээс Эйфелийн цамхаг, Луврын пирамид хүртэлх архитектур; Академиас Делакруа, Курбе, Мане хүртэлх уран зураг; импрессионизм ба Клод Моне; Эдгар Дега, Ренуар, Моризо, постимпрессионистууд; Версаль дахь Люллигээс Дебюсси, Равель хүртэлх сонгодог хөгжим; Францын кино ба соёлын өв. Хичээл бүр франц гол үгс, богино сорилтой.",
  ),
  image: "/images/french/art-monet-impression.jpg",
  imageAlt: bi("Impression, Sunrise by Claude Monet", "Клод Монегийн «Сэтгэгдэл. Нар мандах»"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Recognise the main styles of French architecture and painting", "Францын архитектур, уран зургийн гол хэв маягийг таних"),
    bi("Explain what Impressionism was and why Monet and Degas matter", "Импрессионизм гэж юу болох, Моне, Дега яагаад чухал болохыг тайлбарлах"),
    bi("Name key French composers and works from Lully to Ravel", "Люллигээс Равель хүртэлх гол франц хөгжмийн зохиолч, бүтээлийг нэрлэх"),
    bi("Know the story of French cinema and the country's heritage", "Францын кино урлаг, тус улсын өвийн түүхийг мэдэх"),
  ],
  price: { usd: 30, mnt: 104000 },
  modules: varyAnswers([
    mod(1, "architecture-and-painting", ["Architecture and Painting", "Архитектур ба уран зураг"], ["From cathedrals to Impressionism.", "Сүм хийдээс импрессионизм хүртэл."], [architectureFr, paintingFr, impressionismFr]),
    mod(2, "degas-music-and-cinema", ["Degas, Music and Cinema", "Дега, хөгжим, кино"], ["The Impressionist circle, music and the cinema.", "Импрессионистуудын хүрээ, хөгжим, кино."], [degasFr, musicFr, cinemaFr]),
  ]),
};
