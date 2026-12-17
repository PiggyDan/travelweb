import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Intermediate B1 (about JLPT N3), modules 9–10, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 9: Traditional culture ───────────── */

const m9 = [
  L(
    "jb1-shinto-and-buddhism",
    ["Shrines and temples", "Бунхан ба сүм"],
    ["Shintō, Buddhism and how to pray.", "Шинто, буддизм, хэрхэн залбирах."],
    15,
    [
      T(
        "Two religions side by side",
        "Зэрэгцэн оршдог хоёр шашин",
        "神社 (じんじゃ, Shintō shrines) have a 鳥居 (torii gate); 寺 (てら, Buddhist temples) often have a 五重塔 (five-storey pagoda) and a large incense burner. Most Japanese visit both: shrines for births, New Year and weddings, temples for funerals and ancestors. A saying: 生まれは 神道、結婚は キリスト教、葬式は 仏教.\n\nAt a shrine: bow at the torii, wash hands and mouth at the 手水舎, throw a coin, then 二礼 二拍手 一礼 (bow twice, clap twice, bow once). At a temple: don't clap — just put your hands together quietly.",
        "神社 (じんじゃ, Шинтогийн бунхан) нь 鳥居 (тории хаалга)-тай; 寺 (てら, буддын сүм) ихэвчлэн 五重塔 (таван давхар суварга), том хүжний савтай. Ихэнх японууд хоёуланд нь очдог: бунханд төрөлт, шинэ жил, хуримаар, сүмд оршуулга, өвөг дээдсээ дурсахаар. Хэлц: 生まれは 神道、結婚は キリスト教、葬式は 仏教 (Төрөхдөө шинто, гэрлэхдээ христ, оршуулгад буддизм).\n\nБунханд: тории дээр бөхийж, 手水舎-д гар, амаа угааж, зоос хаяад 二礼 二拍手 一礼 (хоёр бөхийж, хоёр алга ташиж, нэг бөхийх). Сүмд: алга бүү таш — зүгээр л гараа нийлүүлэн чимээгүй залбир.",
      ),
      N("Mongolian Buddhism (Tibetan tradition) and Japanese Buddhism (mostly Zen, Pure Land and Nichiren schools) share roots in India but look very different. Japanese monks may marry.", "Монгол буддизм (Төвдийн уламжлал), Японы буддизм (ихэвчлэн Зэн, Цэвэр орон, Нитирэний урсгал) Энэтхэгт нэг үндэстэй ч их өөр харагддаг. Японы лам нар гэрлэж болно."),
    ],
    [
      ["神社", "жинжя", "Shintō shrine", "шинто бунхан"],
      ["寺", "тэра", "Buddhist temple", "буддын сүм"],
      ["鳥居", "тории", "torii gate", "тории хаалга"],
      ["お参り", "омаири", "visit to pray", "мөргөл"],
      ["お守り", "омамори", "amulet", "сахиус"],
      ["おみくじ", "омикүжи", "fortune slip", "мэргэ бичиг"],
    ],
    [
      ["神社では 二礼 二拍手 一礼で お参りします。", "жинжя дэ ва нирэй нихакүшю ичирэй дэ омаири шимасү.", "Бунханд хоёр бөхийж, хоёр алга ташиж, нэг бөхийж мөргөнө."],
      ["おみくじで 大吉が 出ました！", "омикүжи дэ дайкичи га дэмашита!", "Мэргэ бичгээс «их аз» гарлаа!"],
      ["交通安全の お守りを 買いました。", "коцүү анзэн но омамори о каймашита.", "Замын аюулгүй байдлын сахиус авсан."],
    ],
    [
      ["The torii gate marks…", "Тории хаалга… -ыг заана", ["a Shintō shrine", "a Buddhist temple", "a castle", "a school"], 0],
      ["At a temple you should…", "Сүмд…", ["not clap", "clap twice", "ring a bell loudly", "shout"], 0],
      ["おみくじ is…", "おみくじ бол…", ["a fortune slip", "an amulet", "a gate", "a monk"], 0],
      ["Japanese funerals are usually…", "Японы оршуулга ихэвчлэн…", ["Buddhist", "Shintō", "Christian", "non-religious"], 0],
    ],
  ),
  L(
    "jb1-tea-and-arts",
    ["Tea ceremony and traditional arts", "Цайны ёслол ба уламжлалт урлаг"],
    ["Sadō, ikebana, kabuki and nō.", "Садоо, икэбана, кабүки, ноо."],
    15,
    [
      T(
        "Ways (道) of art",
        "Урлагийн «зам» (道)",
        "Many Japanese arts end in 道 (どう, way): 茶道 (tea), 書道 (calligraphy), 華道 (flower arranging, also 生け花), 柔道, 剣道. The idea: through practice you train your mind, not just your skill.\n\n茶道 follows the spirit of 一期一会 (いちごいちえ — this meeting happens only once, so treasure it). Guests turn the bowl before drinking so as not to drink from its front, and praise the bowl afterwards.\n\nTheatre: 能 (nō — slow, masked, 14th c.), 歌舞伎 (kabuki — colourful, all-male actors, 17th c.), 文楽 (bunraku puppets).",
        "Японы олон урлаг 道 (どう, зам)-аар төгсдөг: 茶道 (цай), 書道 (уран бичлэг), 華道 (цэцэг засал, бас 生け花), 柔道 (жүдо), 剣道 (кэндо). Санаа нь: дадлагаар зөвхөн ур чадвар бус сэтгэлээ хүмүүжүүлэх.\n\n茶道 нь 一期一会 (いちごいちえ — энэ уулзалт ганцхан удаа болно, тиймээс эрхэмлэ) сэтгэлгээг баримталдаг. Зочид аягыг нүүрнээс нь уухгүйн тулд эргүүлж, уусны дараа аягыг магтдаг.\n\nТайз: 能 (ноо — удаан, масктай, XIV зуун), 歌舞伎 (кабүки — өнгөлөг, бүгд эрэгтэй жүжигчин, XVII зуун), 文楽 (бүнракү хүүхэлдэй).",
      ),
      N("Mongolian traditional arts also value form and spirit — think of урт дуу or морин хуур, where years of practice shape the player's character.", "Монгол уламжлалт урлаг ч хэлбэр, сэтгэлийг эрхэмлэдэг — урт дуу, морин хуурыг бод, олон жилийн дадлага тоглогчийн зан чанарыг төлөвшүүлдэг."),
    ],
    [
      ["茶道", "садоо", "tea ceremony", "цайны ёслол"],
      ["書道", "шёдоо", "calligraphy", "уран бичлэг"],
      ["生け花", "икэбана", "flower arranging", "цэцэг засал"],
      ["歌舞伎", "кабүки", "kabuki theatre", "кабүки театр"],
      ["一期一会", "ичиго ичиэ", "once-in-a-lifetime meeting", "ганц удаагийн уулзалт"],
      ["伝統", "дэнтоо", "tradition", "уламжлал"],
    ],
    [
      ["茶道では お茶碗を 回してから 飲みます。", "садоо дэ ва очяван о мавашитэ кара номимасү.", "Цайны ёслолд аягыг эргүүлээд уудаг."],
      ["一期一会の 気持ちで お客様を 迎えます。", "ичиго ичиэ но кимочи дэ окякүсама о мукаэмасү.", "Ганц удаагийн уулзалт гэсэн сэтгэлээр зочдыг угтана."],
      ["歌舞伎は 男性だけで 演じられます。", "кабүки ва дансэй дакэ дэ энжирарэмасү.", "Кабүкиг зөвхөн эрэгтэйчүүд тоглодог."],
    ],
    [
      ["一期一会 means…", "一期一会 гэдэг нь…", ["treasure each meeting, it happens once", "practice every day", "silence is golden", "first come, first served"], 0],
      ["Kabuki actors are…", "Кабүкигийн жүжигчид…", ["all men", "all women", "puppets", "children"], 0],
      ["書道 is…", "書道 бол…", ["calligraphy", "tea ceremony", "flower arranging", "swordsmanship"], 0],
      ["The 道 in arts' names means…", "Урлагийн нэрэн дэх 道…", ["way, path", "art school", "skill", "temple"], 0],
    ],
  ),
  L(
    "jb1-washoku",
    ["Washoku: Japanese food culture", "Вашёкү: Японы хоолны соёл"],
    ["Seasons, umami and table manners.", "Улирал, үмами, ширээний ёс."],
    15,
    [
      T(
        "UNESCO heritage",
        "ЮНЕСКО-гийн өв",
        "和食 (Japanese cuisine) was added to UNESCO's intangible heritage list in 2013. Its features: seasonal ingredients (旬, しゅん), the taste of うま味 from だし (kelp and bonito stock), beautiful presentation, and the basic meal 一汁三菜 (one soup, three dishes, with rice).\n\nTable manners: don't stick chopsticks upright in rice (funeral custom), don't pass food chopstick-to-chopstick (also a funeral custom), lift your bowl to your mouth, and slurping noodles is fine.",
        "和食 (Японы хоол) 2013 онд ЮНЕСКО-гийн биет бус өвийн жагсаалтад орсон. Онцлог: улирлын түүхий эд (旬, しゅん), だし (далайн байцаа, бонито загасны шөл)-ийн うま味 (үмами) амт, гоё тавилт, үндсэн хоол 一汁三菜 (нэг шөл, гурван хачир, будаатай).\n\nШирээний ёс: савхаа будаанд босгож бүү хатга (оршуулгын ёс), хоолыг савхнаас савх руу бүү дамжуул (бас оршуулгын ёс), аягаа ам руугаа өргө, гоймонг чимээтэй сорох нь зүгээр.",
      ),
      T(
        "Comparing kitchens",
        "Гал тогоог харьцуулах",
        "Mongolian cooking is based on meat and dairy (白い 食べ物 = цагаан идээ, 赤い 食べ物 = улаан идээ), suited to a cold, dry climate. Japanese cooking is based on rice, fish, soy and vegetables, suited to a wet island climate. Both value seasonal food: Mongolians eat цагаан идээ in summer and meat in winter.\n\nExplain in Japanese: モンゴル料理は 肉と 乳製品が 中心です。一方、和食は 米と 魚と 野菜が 中心です。",
        "Монгол хоол мах, сүүн бүтээгдэхүүнд (白い 食べ物 = цагаан идээ, 赤い 食べ物 = улаан идээ) суурилсан, хүйтэн хуурай уур амьсгалд тохирсон. Японы хоол будаа, загас, шар буурцаг, ногоонд суурилсан, чийглэг арлын уур амьсгалд тохирсон. Хоёулаа улирлын хоолыг эрхэмлэдэг: монголчууд зун цагаан идээ, өвөл мах иддэг.\n\nЯпон хэлээр тайлбарла: モンゴル料理は 肉と 乳製品が 中心です。一方、和食は 米と 魚と 野菜が 中心です。",
      ),
    ],
    [
      ["和食", "вашёкү", "Japanese cuisine", "Японы хоол"],
      ["旬", "шюн", "in season", "улирлын (хамгийн амттай үе)"],
      ["だし", "даши", "soup stock", "шөлний суурь"],
      ["うま味", "үмами", "umami", "үмами амт"],
      ["乳製品", "нюүсэйхин", "dairy products", "сүүн бүтээгдэхүүн"],
      ["箸", "хаши", "chopsticks", "савх"],
    ],
    [
      ["秋は さんまが 旬です。", "аки ва санма га шюн дэсү.", "Намар санма загасны улирал."],
      ["箸を ご飯に 立てないで ください。", "хаши о гохан ни татэнайдэ күдасай.", "Савхаа будаанд бүү босгоорой."],
      ["モンゴル料理は 肉と 乳製品が 中心です。", "монгору рёори ва нику то нюүсэйхин га чюүшин дэсү.", "Монгол хоол мах, сүүн бүтээгдэхүүн голлодог."],
    ],
    [
      ["Washoku joined UNESCO's list in…", "Вашёкү ЮНЕСКО-гийн жагсаалтад… онд орсон", ["2013", "1990", "2020", "2001"], 0],
      ["Sticking chopsticks upright in rice is…", "Савхаа будаанд босгож хатгах нь…", ["a funeral custom, so avoid it", "polite", "a sign you're full", "how to ask for more"], 0],
      ["旬 means…", "旬 гэдэг нь…", ["in season", "raw", "spicy", "expensive"], 0],
      ["一汁三菜 is…", "一汁三菜 бол…", ["one soup and three dishes", "three soups", "one bowl of rice", "a type of sushi"], 0],
    ],
  ),
  L(
    "jb1-kimono-and-seasons",
    ["Kimono, yukata and the sense of season", "Кимоно, юката ба улирлын мэдрэмж"],
    ["Clothing, colours and seasonal words.", "Хувцас, өнгө, улирлын үгс."],
    14,
    [
      T(
        "Kimono today",
        "Өнөөгийн кимоно",
        "Today the 着物 is worn mostly for special days: 成人式 (Coming-of-Age Day, January — young women wear 振袖, long-sleeved kimono), weddings, graduations and tea ceremonies. ゆかた (light cotton kimono) are worn at summer festivals and onsen inns.\n\nRule: the left side always goes over the right (左前 — right-over-left is for the dead). Like the Mongolian дээл, the way it closes matters.\n\nJapanese writing and letters often start with a seasonal greeting (時候の 挨拶): 桜の 便りが 聞かれる 頃と なりました (The season for news of cherry blossoms has come).",
        "Өнөөдөр 着物-г голдуу онцгой өдрүүдэд өмсдөг: 成人式 (насанд хүрэгчдийн өдөр, 1-р сар — залуу бүсгүйчүүд 振袖, урт ханцуйтай кимоно өмсдөг), хурим, төгсөлт, цайны ёслол. ゆかた (хөнгөн даавуун кимоно)-г зуны баяр, онсэн буудалд өмсдөг.\n\nДүрэм: зүүн энгэр үргэлж баруун дээгүүр (баруун нь зүүн дээгүүр бол нас барагчийнх). Монгол дээлтэй адил, хэрхэн энгэрлэх нь чухал.\n\nЯпон бичиг, захидал ихэвчлэн улирлын мэндчилгээгээр (時候の 挨拶) эхэлдэг: 桜の 便りが 聞かれる 頃と なりました (Интоорын цэцгийн мэдээ сонсогдох цаг иржээ).",
      ),
      N("The Mongolian deel and the kimono are both wrap garments with a belt — a great conversation topic with Japanese friends.", "Монгол дээл, кимоно хоёулаа бүстэй, энгэрлэдэг хувцас — япон найзуудтайгаа ярих сайхан сэдэв."),
    ],
    [
      ["着物", "кимоно", "kimono", "кимоно"],
      ["帯", "оби", "kimono sash", "бүс"],
      ["成人式", "сэйжиншики", "Coming-of-Age ceremony", "насанд хүрэгчдийн ёслол"],
      ["振袖", "фүрисодэ", "long-sleeved kimono", "урт ханцуйтай кимоно"],
      ["挨拶", "айсацү", "greeting", "мэндчилгээ"],
      ["季節感", "кисэцүкан", "sense of the seasons", "улирлын мэдрэмж"],
    ],
    [
      ["成人式で 振袖を 着ました。", "сэйжиншики дэ фүрисодэ о кимашита.", "Насанд хүрэгчдийн ёслолд урт ханцуйтай кимоно өмссөн."],
      ["着物は 左前に しては いけません。", "кимоно ва хидаримаэ ни шитэ ва икэмасэн.", "Кимоног буруу (нас барагчийн) энгэрлэж болохгүй."],
      ["日本人は 季節感を 大切に します。", "нихонжин ва кисэцүкан о тайсэцү ни шимасү.", "Японууд улирлын мэдрэмжийг эрхэмлэдэг."],
    ],
    [
      ["成人式 is held in…", "成人式… болдог", ["January", "April", "August", "December"], 0],
      ["帯 is…", "帯 бол…", ["the kimono sash", "a sandal", "a hat", "a fan"], 0],
      ["Wearing a kimono with the right side over the left is…", "Кимоног баруун энгэрийг зүүн дээгүүр өмсөх нь…", ["for the dead — avoid it", "the correct way", "for men only", "for summer"], 0],
      ["時候の 挨拶 is…", "時候の 挨拶 бол…", ["a seasonal greeting in letters", "a New Year card", "a wedding speech", "a weather forecast"], 0],
    ],
  ),
  L(
    "jb1-folk-tales",
    ["Japanese folk tales", "Японы ардын үлгэр"],
    ["Momotarō, Urashima Tarō and storytelling grammar.", "Момотароо, Үрашима Тароо ба үлгэрийн дүрэм."],
    15,
    [
      T(
        "桃太郎",
        "Момотароо",
        "むかし むかし、ある ところに おじいさんと おばあさんが 住んで いました。ある 日、おばあさんが 川で 洗濯を して いると、大きな 桃が 流れて きました。家に 持って 帰って 切って みると、中から 元気な 男の 子が 生まれました。二人は その 子を 桃太郎と 名付けました。\n大きく なった 桃太郎は、村を 困らせて いる 鬼を 退治する ために、犬、猿、キジを 連れて 鬼ヶ島へ 行きました。そして 鬼を やっつけて、宝物を 持って 帰りました。\n\nStory phrases: むかし むかし (once upon a time), ある 日 (one day), 〜て みると (when they tried …), めでたし めでたし (and they lived happily ever after).",
        "むかし むかし、ある ところに おじいさんと おばあさんが 住んで いました。ある 日、おばあさんが 川で 洗濯を して いると、大きな 桃が 流れて きました。家に 持って 帰って 切って みると、中から 元気な 男の 子が 生まれました。二人は その 子を 桃太郎と 名付けました。\n大きく なった 桃太郎は、村を 困らせて いる 鬼を 退治する ために、犬、猿、キジを 連れて 鬼ヶ島へ 行きました。そして 鬼を やっつけて、宝物を 持って 帰りました。\n(Эрт урьд цагт нэгэн газар өвгөн, эмгэн хоёр амьдардаг байжээ. Нэгэн өдөр эмгэн голд хувцас угааж байтал том тоор урсаж иржээ. Гэртээ авчирч зүсэхэд дотроос нь эрүүл саруул хүү төржээ. Тэд хүүг Момотароо гэж нэрлэжээ. Том болсон Момотароо тосгоныг зовоож буй чөтгөрүүдийг дарахаар нохой, сармагчин, гургуулыг дагуулан Чөтгөрийн арал руу явжээ. Чөтгөрүүдийг ялж, эрдэнэс авч иржээ.)\n\nҮлгэрийн хэллэг: むかし むかし (эрт урьд цагт), ある 日 (нэгэн өдөр), 〜て みると (… -хад), めでたし めでたし (аз жаргалтай амьдарсан гэнэ).",
      ),
      N("Mongolian tales start with Эрт урьд цагт — the same as むかし むかし. Try telling a Mongolian tale (e.g. the origin of the morin khuur, Хөхөө Намжил) in Japanese.", "Монгол үлгэр Эрт урьд цагт гэж эхэлдэг — むかし むかし-тай адил. Монгол үлгэрийг (жишээ нь, морин хуурын домог, Хөхөө Намжил) япон хэлээр ярьж үзээрэй."),
    ],
    [
      ["昔話", "мукашибанаши", "folk tale", "ардын үлгэр"],
      ["桃", "момо", "peach", "тоор"],
      ["鬼", "они", "ogre, demon", "чөтгөр, мангас"],
      ["退治する", "тайжи сүрү", "to defeat, exterminate", "дарах, устгах"],
      ["宝物", "такарамоно", "treasure", "эрдэнэс"],
      ["名付ける", "назүкэрү", "to name", "нэр өгөх"],
    ],
    [
      ["むかし むかし、ある ところに おじいさんが いました。", "мукаши мукаши, арү токоро ни ожиисан га имашита.", "Эрт урьд цагт нэгэн газар өвгөн байжээ."],
      ["箱を 開けて みると、白い 煙が 出て きました。", "хако о акэтэ мирү то, широй кэмүри га дэтэ кимашита.", "Хайрцгийг онгойлгоход цагаан утаа гарч иржээ."],
      ["めでたし めでたし。", "мэдэташи мэдэташи.", "Тэгээд аз жаргалтай амьдарсан гэнэ."],
    ],
    [
      ["Momotarō was born from…", "Момотароо… -аас төрсөн", ["a peach", "a bamboo", "an egg", "a cloud"], 0],
      ["Who went with Momotarō?", "Момотароог хэн дагасан бэ?", ["a dog, a monkey and a pheasant", "a horse and a camel", "his parents", "a dragon"], 0],
      ["むかし むかし means…", "むかし むかし гэдэг нь…", ["once upon a time", "the end", "one day", "suddenly"], 0],
      ["〜て みると means…", "〜て みると гэдэг нь…", ["when (I) tried …, (I found)", "if you want", "because", "although"], 0],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "jb1-review-grammar",
    ["Review: B1 grammar map", "Давтлага: B1 дүрмийн зураглал"],
    ["Every B1 pattern in one place.", "B1-ийн бүх загвар нэг дор."],
    17,
    [
      T(
        "Verb forms",
        "Үйл үгийн хэлбэрүүд",
        "書く: 書こう (volitional) · 書ける (potential) · 書かれる (passive) · 書かせる (causative) · 書かされる (causative-passive) · 書けば (ば-conditional) · 書いたら (たら) · 書くと (と) · 書くなら (なら).\n食べる: 食べよう · 食べられる · 食べられる · 食べさせる · 食べさせられる · 食べれば · 食べたら.\nする: しよう · できる · される · させる · させられる · すれば · したら.",
        "書く: 書こう (санаа зорилго) · 書ける (чадах) · 書かれる (үйлдэгдэх) · 書かせる (үйлдүүлэх) · 書かされる (үйлдүүлэх-үйлдэгдэх) · 書けば (ば нөхцөл) · 書いたら (たら) · 書くと (と) · 書くなら (なら).\n食べる: 食べよう · 食べられる · 食べられる · 食べさせる · 食べさせられる · 食べれば · 食べたら.\nする: しよう · できる · される · させる · させられる · すれば · したら.",
      ),
      T(
        "Patterns",
        "Загварууд",
        "• Reason / contrast: ので, のに. Purpose: ために, ように. Change: ように なる, ことに なる. Effort: ように する.\n• Hearsay and appearance: 〜そうだ (looks like / I heard), ようだ, みたいだ, らしい.\n• Possibility: かもしれない. Advice: た ほうが いい. Comparison: 〜に 比べて, 〜ば〜ほど.\n• Casual: ちゃう, とく, てる, なきゃ, って. Endings: よ, ね, かな, っけ.\n• Keigo: お〜に なる, お〜する, いらっしゃる, 伺う, 拝見する, 申す.",
        "• Шалтгаан / эсрэгцэл: ので, のに. Зорилго: ために, ように. Өөрчлөлт: ように なる, ことに なる. Хичээл зүтгэл: ように する.\n• Сонссон ба харагдах байдал: 〜そうだ (бололтой / гэнэ), ようだ, みたいだ, らしい.\n• Магадлал: かもしれない. Зөвлөгөө: た ほうが いい. Харьцуулалт: 〜に 比べて, 〜ば〜ほど.\n• Энгийн: ちゃう, とく, てる, なきゃ, って. Төгсгөл: よ, ね, かな, っけ.\n• Кэйго: お〜に なる, お〜する, いらっしゃる, 伺う, 拝見する, 申す.",
      ),
    ],
    [
      ["活用", "кацүёо", "conjugation", "хувилал"],
      ["受身", "үкэми", "passive", "үйлдэгдэх хэв"],
      ["使役", "шиэки", "causative", "үйлдүүлэх хэв"],
      ["可能形", "каноокэй", "potential form", "чадах хэлбэр"],
      ["意向形", "икоокэй", "volitional form", "санаа зорилгын хэлбэр"],
      ["条件", "жёокэн", "condition", "нөхцөл"],
    ],
    [
      ["受身と 使役の 違いを 説明して ください。", "үкэми то шиэки но чигаи о сэцүмэй шитэ күдасай.", "Үйлдэгдэх, үйлдүүлэх хэвийн ялгааг тайлбарлана уу."],
      ["毎日 漢字を 10個 覚える ように して います。", "майничи канжи о жюкко обоэрү ёо ни шитэ имасү.", "Өдөр бүр 10 ханз цээжлэхийг хичээдэг."],
      ["N3に 合格できる ように 頑張ります。", "эну сан ни гоокакү дэкирү ёо ни ганбаримасү.", "N3-д тэнцэж чадахын тулд хичээнэ."],
    ],
    [
      ["Causative-passive of 書く:", "書く-гийн үйлдүүлэх-үйлдэгдэх хэв:", ["書かされる", "書かれる", "書かせる", "書ける"], 0],
      ["Volitional of 来る:", "来る-гийн санаа зорилгын хэлбэр:", ["来よう (こよう)", "来ろう", "来おう", "来よ"], 0],
      ["Which expresses hearsay?", "Аль нь сонссон зүйлийг илэрхийлэх вэ?", ["降るそうだ", "降りそうだ", "降るように", "降ろう"], 0],
      ["Humble form of 行く (visit):", "行く (бараалхах)-ын даруу хэлбэр:", ["伺う", "いらっしゃる", "おっしゃる", "召し上がる"], 0],
    ],
  ),
  L(
    "jb1-review-reading",
    ["Review: reading", "Давтлага: унших"],
    ["An essay with B1 grammar.", "B1 дүрэмтэй эссэ."],
    16,
    [
      T(
        "Essay: 日本で 学んだ こと",
        "Эссэ: Японд сурсан зүйл",
        "日本に 来て 3年に なる。来た ばかりの ころは、ゴミの 分け方も 敬語も わからなくて、よく 注意された。正直に 言うと、日本人は 細かすぎると 思って いた。\nしかし、アルバイト先の 店長に 「ルールは 自分の ためじゃ なくて、周りの 人の ために ある」と 言われて、考え方が 変わった。日本の 社会は 「迷惑を かけない」ことを 大切に して いるのだ。\n一方、モンゴルで 育った 私には、困って いる 人が いたら、知らない 人でも すぐ 助ける 習慣が ある。日本の 友達に その 話を すると、「それは すごい」と 驚かれる。\nつまり、どちらの 国にも 良い ところが あるのだ。これからは 二つの 文化の 良い ところを 生かして 生きて いきたい。",
        "日本に 来て 3年に なる。来た ばかりの ころは、ゴミの 分け方も 敬語も わからなくて、よく 注意された。正直に 言うと、日本人は 細かすぎると 思って いた。\nしかし、アルバイト先の 店長に 「ルールは 自分の ためじゃ なくて、周りの 人の ために ある」と 言われて、考え方が 変わった。日本の 社会は 「迷惑を かけない」ことを 大切に して いるのだ。\n一方、モンゴルで 育った 私には、困って いる 人が いたら、知らない 人でも すぐ 助ける 習慣が ある。日本の 友達に その 話を すると、「それは すごい」と 驚かれる。\nつまり、どちらの 国にも 良い ところが あるのだ。これからは 二つの 文化の 良い ところを 生かして 生きて いきたい。\n(Японд ирээд 3 жил боллоо. Дөнгөж ирсэн үедээ хог ангилах ч, кэйго ч мэдэхгүй байнга сануулга авдаг байлаа. Үнэнийг хэлэхэд японуудыг хэт нарийн гэж боддог байсан. Гэвч цагийн ажлын газрын эрхлэгч «Дүрэм өөрийнхөө төлөө биш, эргэн тойрныхоо хүмүүсийн төлөө байдаг» гэж хэлсний дараа үзэл бодол минь өөрчлөгдсөн. Японы нийгэм «бусдад төвөг учруулахгүй байх»-ыг эрхэмлэдэг юм. Нөгөө талаар Монголд өссөн надад бэрхшээлтэй хүн байвал танихгүй ч гэсэн шууд туслах зуршил бий. Япон найзууддаа ярихад «Гайхалтай» гэж гайхдаг. Өөрөөр хэлбэл, аль аль улсад сайн тал бий. Цаашид хоёр соёлын сайн талыг ашиглан амьдармаар байна.)",
      ),
      N("Grammar to spot: 〜た ばかり, passive 注意された / 言われて / 驚かれる, 〜すぎる, 〜のだ, 一方, つまり.", "Олох дүрэм: 〜た ばかり, үйлдэгдэх хэв 注意された / 言われて / 驚かれる, 〜すぎる, 〜のだ, 一方, つまり."),
    ],
    [
      ["〜た ばかり", "та бакари", "just did", "дөнгөж …сан"],
      ["正直に 言うと", "шёожики ни иү то", "to be honest", "үнэнийг хэлэхэд"],
      ["迷惑", "мэйвакү", "trouble, nuisance", "төвөг"],
      ["習慣", "шюүкан", "habit, custom", "зуршил"],
      ["驚く", "одорокү", "to be surprised", "гайхах"],
      ["生かす", "икасү", "to make good use of", "ашиглах"],
    ],
    [
      ["日本に 来た ばかりの ころは、大変でした。", "нихон ни кита бакари но коро ва, тайхэн дэшита.", "Японд дөнгөж ирсэн үедээ хэцүү байсан."],
      ["人に 迷惑を かけない ように して います。", "хито ни мэйвакү о какэнай ёо ни шитэ имасү.", "Бусдад төвөг учруулахгүй байхыг хичээдэг."],
      ["二つの 文化を 生かしたいです。", "фүтацү но бүнка о икашитай дэсү.", "Хоёр соёлоо ашиглахыг хүсэж байна."],
    ],
    [
      ["How long has the writer been in Japan?", "Зохиогч Японд хэр удаж байгаа вэ?", ["3 years", "3 months", "1 year", "10 years"], 0],
      ["What changed the writer's thinking?", "Зохиогчийн үзлийг юу өөрчилсөн бэ?", ["the store manager's words", "a book", "a teacher's test", "a trip home"], 0],
      ["What Mongolian habit surprises Japanese friends?", "Ямар монгол зуршил япон найзуудыг гайхшруулдаг вэ?", ["helping strangers in trouble immediately", "eating meat", "riding horses", "singing loudly"], 0],
      ["迷惑を かけない means…", "迷惑を かけない гэдэг нь…", ["not causing trouble to others", "not being late", "not speaking", "not working"], 0],
    ],
  ),
  L(
    "jb1-review-listening-dialogue",
    ["Review: conversation at work", "Давтлага: ажил дээрх яриа"],
    ["A dialogue with keigo, conditionals and opinions.", "Кэйго, нөхцөлт хэлбэр, санал бүхий яриа."],
    15,
    [
      T(
        "Dialogue",
        "Харилцан яриа",
        "バト: 部長、今 よろしいでしょうか。ご相談したい ことが あるんですが。\n部長: いいよ。どうしたの？\nバト: 来月の モンゴル出張の 件なんですが、現地の 会社から 日程を 変えて ほしいと 言われまして。\n部長: そうか。いつが いいって？\nバト: 第2週なら 社長も いらっしゃる そうです。\n部長: 第2週か…。僕は 会議が あるから、行けないかもしれないな。\nバト: でしたら、私が 先に 行って、打ち合わせを させて いただけませんか。\n部長: そうだね。じゃ、バトさんに 任せよう。何か あったら すぐ 連絡して。\nバト: 承知しました。ありがとうございます。",
        "バト: 部長、今 よろしいでしょうか。ご相談したい ことが あるんですが。\n部長: いいよ。どうしたの？\nバト: 来月の モンゴル出張の 件なんですが、現地の 会社から 日程を 変えて ほしいと 言われまして。\n部長: そうか。いつが いいって？\nバト: 第2週なら 社長も いらっしゃる そうです。\n部長: 第2週か…。僕は 会議が あるから、行けないかもしれないな。\nバト: でしたら、私が 先に 行って、打ち合わせを させて いただけませんか。\n部長: そうだね。じゃ、バトさんに 任せよう。何か あったら すぐ 連絡して。\nバト: 承知しました。ありがとうございます。\n(Бат: Дарга аа, одоо боломжтой юу? Зөвлөлдмөөр зүйл байна л даа. Дарга: Болно. Юу болов? Бат: Ирэх сарын Монгол дахь томилолтын тухайд, тэндэх компани хуваариа өөрчлөхийг хүссэн юм. Дарга: Тийм үү. Хэзээ гэнэ? Бат: Хоёр дахь долоо хоногт бол захирал нь ч байх гэнэ. Дарга: Хоёр дахь долоо хоног уу… Би хуралтай тул явж чадахгүй байж магадгүй. Бат: Тэгвэл би түрүүлж очоод уулзалт хийж болох уу? Дарга: Тэгье. За, Батад даатгая. Юм болвол шууд мэдэгдээрэй. Бат: Ойлголоо. Баярлалаа.)",
      ),
      N("Notice how Bat uses keigo while the boss speaks casually — that's normal in Japanese companies.", "Бат кэйго хэрэглэж, дарга энгийнээр ярьж байгааг анзаар — Японы компанид энэ хэвийн."),
    ],
    [
      ["日程", "никтэй", "schedule, dates", "хуваарь"],
      ["現地", "гэнчи", "local, on site", "тухайн газрын"],
      ["打ち合わせ", "үчиавасэ", "meeting, briefing", "уулзалт, зөвлөгөөн"],
      ["第2週", "дай нишюү", "the second week", "хоёр дахь долоо хоног"],
      ["でしたら", "дэшитара", "in that case (polite)", "тэгвэл (эелдэг)"],
      ["任せる", "макасэрү", "to leave to someone", "даатгах"],
    ],
    [
      ["日程を 変えて ほしいと 言われました。", "никтэй о каэтэ хошии то иварэмашита.", "Хуваариа өөрчлөхийг хүссэн."],
      ["でしたら、私が 行きます。", "дэшитара, ваташи га икимасү.", "Тэгвэл би явъя."],
      ["何か あったら、すぐ 連絡して ください。", "нанка аттара, сүгү рэнракү шитэ күдасай.", "Юм болвол шууд мэдэгдээрэй."],
    ],
    [
      ["Why might the manager not go?", "Дарга яагаад явахгүй байж магадгүй вэ?", ["he has a meeting", "he is ill", "he doesn't like travel", "the trip is cancelled"], 0],
      ["What does Bat offer?", "Бат юу санал болгосон бэ?", ["to go first and hold the meeting", "to cancel the trip", "to change jobs", "to call the president"], 0],
      ["When will the other company's president be there?", "Нөгөө компанийн захирал хэзээ байх вэ?", ["the second week", "next year", "tomorrow", "the last week"], 0],
      ["打ち合わせ is…", "打ち合わせ бол…", ["a meeting / briefing", "a contract", "a holiday", "a phone"], 0],
    ],
  ),
  L(
    "jb1-final-test",
    ["B1 final test", "B1 эцсийн шалгалт"],
    ["Twelve questions across the course.", "Бүх хичээлийг хамарсан арван хоёр асуулт."],
    20,
    [
      T(
        "How the test works",
        "Шалгалт хэрхэн явагдах вэ",
        "Twelve questions cover grammar, keigo, vocabulary and culture from all ten modules. A score of 10 or more means a solid B1 (about JLPT N3).",
        "Арван хоёр асуулт бүх арван модулийн дүрэм, кэйго, үгсийн сан, соёлыг хамарна. 10 ба түүнээс дээш оноо нь B1 (JLPT N3 орчим) түвшинд бат хүрсэн гэсэн үг.",
      ),
      N("Review any lesson you got wrong before moving on to B2.", "B2 руу шилжихээсээ өмнө алдсан хичээлээ давтаарай."),
    ],
    [
      ["試験", "шикэн", "examination", "шалгалт"],
      ["問題", "мондай", "question", "асуулт"],
      ["正解", "сэйкай", "correct answer", "зөв хариулт"],
      ["点数", "тэнсүү", "score", "оноо"],
      ["合格", "гоокакү", "pass", "тэнцэх"],
      ["復習", "фүкүшюү", "review", "давтлага"],
    ],
    [
      ["問題を よく 読んでから 答えて ください。", "мондай о ёкү ёндэ кара котаэтэ күдасай.", "Асуултыг сайн уншаад хариулаарай."],
      ["間違えた ところを 復習しましょう。", "мачигаэта токоро о фүкүшюү шимашёо.", "Алдсан хэсгээ давтъя."],
      ["合格 おめでとうございます！", "гоокакү омэдэтоо гозаймасү!", "Тэнцсэнд баяр хүргэе!"],
    ],
    [
      ["Casual form of 食べて しまった:", "食べて しまった-гийн энгийн хэлбэр:", ["食べちゃった", "食べとった", "食べてた", "食べなきゃ"], 0],
      ["“If it rains, I won't go.”", "«Бороо орвол явахгүй.»", ["雨が 降ったら、行きません", "雨が 降ると、行って ください", "雨が 降るなら、行きましょう", "雨が 降って、行きません"], 0],
      ["“I had my wallet stolen.”", "«Түрийвчээ хулгайд алдсан.»", ["財布を 盗まれました", "財布が 盗みました", "財布を 盗ませました", "財布に 盗まれました"], 0],
      ["“Please let me explain.” (humble)", "«Тайлбарлая.» (даруу)", ["説明させて いただきます", "説明して いただきます", "説明されて ください", "説明しろ"], 0],
      ["To a client, “understood” is…", "Үйлчлүүлэгчид «ойлголоо» нь…", ["承知しました", "了解", "わかった", "オッケー"], 0],
      ["“It looks like it's going to rain.”", "«Бороо орох бололтой.»", ["雨が 降りそうです", "雨が 降るそうです", "雨が 降ろうです", "雨が 降れそうです"], 0],
      ["Fill in: 忘れない（　）、メモします。", "Нөх: 忘れない（　）、メモします。", ["ように", "ために", "のに", "なら"], 0],
      ["Fill in: 勉強したのに、…", "Нөх: 勉強したのに、…", ["試験に 落ちた", "試験に 合格した", "勉強が 好きだ", "明日も 勉強する"], 0],
      ["To an outside caller, you refer to your boss…", "Гадны хүнд даргаа…", ["without さん", "as 田中さん", "as 田中様", "as 部長さん"], 0],
      ["少子高齢化 means…", "少子高齢化 гэдэг нь…", ["fewer children and an ageing society", "more children", "city growth", "immigration"], 0],
      ["At a Shintō shrine you…", "Шинто бунханд…", ["bow twice, clap twice, bow once", "never clap", "light incense only", "sing"], 0],
      ["一期一会 is a key idea of…", "一期一会 нь… -ын гол санаа", ["the tea ceremony", "sumo", "kabuki", "calligraphy"], 0],
    ],
  ),
  L(
    "jb1-next-steps-n3",
    ["Next steps: JLPT N3 and B2", "Дараагийн алхам: JLPT N3 ба B2"],
    ["Preparing for N3 and what comes next.", "N3-д бэлдэх ба цаашдын алхам."],
    12,
    [
      T(
        "JLPT N3",
        "JLPT N3",
        "N3 is the bridge between everyday and real-world Japanese: about 650 kanji and 3,750 words. It has three sections: 言語知識 (vocabulary / grammar), 読解 (reading) and 聴解 (listening). Many Japanese companies ask for N3 for service jobs and N2 for office jobs.\n\nStudy tips: read graded readers (多読), watch Japanese dramas with Japanese subtitles, and practise past papers with a timer.",
        "N3 бол өдөр тутмын ба бодит амьдралын япон хэлний гүүр: 650 орчим ханз, 3,750 үг. Гурван хэсэгтэй: 言語知識 (үгсийн сан / дүрэм), 読解 (уншлага), 聴解 (сонсгол). Японы олон компани үйлчилгээний ажилд N3, оффисын ажилд N2 шаарддаг.\n\nСурах зөвлөмж: түвшинчилсэн ном унш (多読), япон хадмалтай япон драма үз, өмнөх жилийн шалгалтыг цаг тавьж бөгл.",
      ),
      T(
        "In B2",
        "B2-д",
        "In B2 you will learn N2 grammar (わけ, はず, べき, ことにする…), advanced keigo and business writing, newspaper Japanese, polite disagreement, Japanese literature, honne and tatemae, and Kansai dialect.",
        "B2-д N2 дүрэм (わけ, はず, べき, ことにする…), ахисан кэйго ба бизнесийн бичиг, сонины япон хэл, эелдэг эсэргүүцэл, Японы уран зохиол, хоннэ ба татэмаэ, Кансайн аялгууг сурна.",
      ),
      N("お疲れさまでした！ You've finished B1. これからも 頑張りましょう！", "お疲れさまでした！ Та B1-ийг дуусгалаа. これからも 頑張りましょう！"),
    ],
    [
      ["言語知識", "гэнго чишики", "language knowledge", "хэлний мэдлэг"],
      ["読解", "доккай", "reading comprehension", "уншиж ойлгох"],
      ["聴解", "чёокай", "listening comprehension", "сонсож ойлгох"],
      ["多読", "тадокү", "extensive reading", "өргөн унших"],
      ["字幕", "жимакү", "subtitles", "хадмал"],
      ["過去問", "какомон", "past exam papers", "өмнөх жилийн шалгалт"],
    ],
    [
      ["日本語の 字幕で ドラマを 見て います。", "нихонго но жимакү дэ дорама о митэ имасү.", "Япон хадмалтай драма үзэж байна."],
      ["過去問を 3回 解きました。", "какомон о санкай токимашита.", "Өмнөх жилийн шалгалтыг 3 удаа бөглөсөн."],
      ["次は N2を 目指します。", "цүги ва эну ни о мэзашимасү.", "Дараа нь N2-г зорино."],
    ],
    [
      ["N3 requires about … kanji.", "N3-д… орчим ханз шаардлагатай.", ["650", "100", "2,000", "6,000"], 0],
      ["聴解 is…", "聴解 бол…", ["listening", "reading", "writing", "speaking"], 0],
      ["Office jobs in Japan often ask for…", "Японы оффисын ажил ихэвчлэн… шаарддаг", ["N2", "N5", "N4", "no Japanese"], 0],
      ["多読 means…", "多読 гэдэг нь…", ["extensive reading", "dictation", "speaking practice", "kanji writing"], 0],
    ],
  ),
];

export const japaneseB1Part5: Module[] = [
  mod(9, "traditional-culture", bi("Traditional culture", "Уламжлалт соёл"), bi("Shrines and temples, tea and the arts, washoku, kimono and folk tales.", "Бунхан ба сүм, цай ба урлаг, вашёкү, кимоно, ардын үлгэр."), m9),
  mod(10, "review-and-assessment", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("A grammar map, a reading, a work dialogue, the final test and next steps to JLPT N3.", "Дүрмийн зураглал, уншлага, ажлын яриа, эцсийн шалгалт, JLPT N3 руу хийх алхам."), m10),
];
