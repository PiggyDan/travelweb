import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Mastery C2, modules 5–6, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 5: Philosophy and aesthetics ───────────── */

const m5 = [
  L(
    "jc2-mono-no-aware",
    ["Mono no aware", "Моно но аварэ"],
    ["The pathos of things, from Genji to cherry blossoms.", "Юмсын гунигт сэтгэл — «Гэнж»-ээс интоорын цэцэг хүртэл."],
    17,
    [
      T(
        "もののあはれ",
        "Юмсын гуниг",
        "The Edo scholar 本居宣長 (Motoori Norinaga, 1730–1801) argued that the essence of The Tale of Genji is もののあはれ — a deep sensitivity to things, especially to their passing. Seeing cherry blossoms scatter and feeling both beauty and sadness is もののあはれ.\n\nNorinaga used it to define a Japanese sensibility distinct from Chinese Confucian moralism (漢意, からごころ) — part of the 国学 (National Learning) movement. Critics note that such ideas were later used in nationalist ways; C2 readers should be able to discuss both the aesthetic and its political history.\n\nRelated words: 儚い (fleeting), 移ろい (transience), 哀愁 (melancholy), 余韻 (lingering resonance).",
        "Эдогийн үеийн эрдэмтэн 本居宣長 (Мотоори Норинага, 1730–1801) «Гэнжийн тууж»-ийн мөн чанар нь もののあはれ — юмсыг, ялангуяа тэдгээрийн өнгөрөн одохыг гүн мэдрэх сэтгэл гэж үзсэн. Интоорын цэцэг унахыг хараад гоо сайхан, гуниг хоёуланг мэдрэх нь もののあはれ.\n\nНоринага үүгээр хятадын Күнзийн ёс суртахуунч үзэл (漢意, からごころ)-ээс ялгарах японы мэдрэмжийг тодорхойлохыг зорьсон — 国学 (Үндэсний ухаан) хөдөлгөөний нэг хэсэг. Шүүмжлэгчид ийм санааг хожим үндсэрхэг байдлаар ашигласныг тэмдэглэдэг; C2 уншигч гоо зүй, түүний улс төрийн түүх хоёуланг хэлэлцэж чаддаг байх ёстой.\n\nХолбоотой үгс: 儚い (түр зуурын), 移ろい (хувирал), 哀愁 (гуниг), 余韻 (үлдэх цуурай).",
      ),
    ],
    [
      ["もののあはれ", "моно но аварэ", "the pathos of things", "юмсын гуниг"],
      ["儚い", "хаканай", "fleeting, transient", "түр зуурын"],
      ["移ろい", "үцүрой", "transience, change", "хувирал"],
      ["余韻", "ёин", "lingering resonance", "үлдэх цуурай"],
      ["国学", "кокүгакү", "National Learning (Edo school)", "Үндэсний ухаан"],
      ["感受性", "канжюсэй", "sensitivity", "мэдрэмж"],
    ],
    [
      ["散る 桜に もののあはれを 感じる。", "чирү сакүра ни моно но аварэ о канжирү.", "Унах интоорын цэцэгт юмсын гунигийг мэдэрнэ."],
      ["宣長は 源氏物語の 本質を もののあはれに 見た。", "норинага ва гэнжи моногатари но хоншицү о моно но аварэ ни мита.", "Норинага «Гэнжийн тууж»-ийн мөн чанарыг юмсын гунигт олж харсан."],
      ["この 映画は 静かな 余韻を 残す。", "коно эйга ва шизүка на ёин о нокосү.", "Энэ кино нам гүм цуурай үлдээдэг."],
    ],
    [
      ["もののあはれ was defined by…", "もののあはれ-г… тодорхойлсон", ["Motoori Norinaga", "Bashō", "Nishida Kitarō", "Sōseki"], 0],
      ["A typical image of もののあはれ is…", "もののあはれ-гийн ердийн дүрслэл…", ["scattering cherry blossoms", "a busy market", "a samurai battle", "a full rice bowl"], 0],
      ["儚い means…", "儚い гэдэг нь…", ["fleeting", "heavy", "eternal", "bright"], 0],
      ["A C2 reader should be able to discuss…", "C2 уншигч… -ыг хэлэлцэж чаддаг байх ёстой", ["both the aesthetic and its political uses", "only cherry blossoms", "only grammar", "nothing critical"], 0],
    ],
  ),
  L(
    "jc2-wabi-sabi-and-ma",
    ["Wabi-sabi, yūgen and ma", "Ваби-саби, юүгэн ба ма"],
    ["Imperfection, depth and the space between.", "Төгс бус байдал, гүн утга, завсар зай."],
    16,
    [
      T(
        "Aesthetic vocabulary",
        "Гоо зүйн үгсийн сан",
        "• 侘び (wabi) — quiet beauty in simplicity and poverty; developed in the tea ceremony by 千利休 (Sen no Rikyū).\n• 寂び (sabi) — the beauty of age and wear: moss on stone, a patched bowl. 金継ぎ (kintsugi) repairs pottery with gold, showing the crack instead of hiding it.\n• 幽玄 (yūgen) — mysterious depth, what is suggested rather than shown; the ideal of 能 (Noh) theatre according to 世阿弥 (Zeami).\n• 間 (ma) — meaningful space or pause: silence in music, empty space in a room or painting, timing in conversation. 間が 悪い = awkward timing; 間抜け (literally “missing ma”) = fool.\n\nThe phrase “wabi-sabi” as a single concept is largely a 20th-century and Western framing; in Japanese the two words have separate histories.",
        "• 侘び (ваби) — энгийн, ядуу байдлын нам гүм гоо сайхан; 千利休 (Сэн но Рикюү) цайны ёслолд хөгжүүлсэн.\n• 寂び (саби) — хуучирч элэгдсэний гоо сайхан: чулуун дээрх хөвд, нөхсөн аяга. 金継ぎ (кинцүги) ваарыг алтаар засаж, хагарлыг нуух бус харуулдаг.\n• 幽玄 (юүгэн) — нууцлаг гүн, харуулахаас илүү сануулах; 世阿弥 (Зэами)-гийн хэлснээр 能 (Ноо) театрын туйлын зорилго.\n• 間 (ма) — утга бүхий зай, завсарлага: хөгжим дэх чимээгүй байдал, өрөө, зураг дахь хоосон зай, ярианы хэмнэл. 間が 悪い = эвгүй цаг; 間抜け (шууд утга нь «ма дутсан») = тэнэг.\n\n«Ваби-саби» гэсэн нэг ойлголт нь голдуу 20-р зууны болон барууны тайлбар; японд хоёр үг тус тусдаа түүхтэй.",
      ),
      N("Mongolian nomadic life also values meaningful emptiness — the open steppe, few possessions, silence between speakers. Compare 間 with the Mongolian sense of space.", "Монгол нүүдэлчдийн амьдрал ч утга бүхий хоосон байдлыг эрхэмлэдэг — нээлттэй тал, цөөн эд хогшил, ярилцагчдын хоорондох чимээгүй байдал. 間-г монголын орон зайн мэдрэмжтэй харьцуулаарай."),
    ],
    [
      ["侘び", "ваби", "beauty in simplicity", "энгийн байдлын гоо сайхан"],
      ["寂び", "саби", "beauty of age", "хуучирсны гоо сайхан"],
      ["幽玄", "юүгэн", "mysterious depth", "нууцлаг гүн"],
      ["間", "ма", "space, pause, timing", "зай, завсар"],
      ["金継ぎ", "кинцүги", "gold repair of pottery", "алтаар засах"],
      ["不完全", "фүканзэн", "imperfect", "төгс бус"],
    ],
    [
      ["金継ぎは 傷を 隠さず、美しさに 変える。", "кинцүги ва кизү о какүсазү, үцүкүшиса ни каэрү.", "Кинцүги шархыг нуулгүй гоо сайхан болгон хувиргадаг."],
      ["能の 理想は 幽玄に ある。", "ноо но рисоо ва юүгэн ни арү.", "Ноо театрын туйлын зорилго нь нууцлаг гүнд оршино."],
      ["話の 間の 取り方が うまい。", "ханаши но ма но ториката га үмай.", "Ярианы завсарлагаа сайн барьдаг."],
    ],
    [
      ["金継ぎ repairs pottery with…", "金継ぎ ваарыг… -аар засдаг", ["gold", "glue only", "clay", "silver paint"], 0],
      ["幽玄 is the ideal of…", "幽玄 бол… -ын туйлын зорилго", ["Noh theatre", "sumo", "manga", "kabuki only"], 0],
      ["間抜け literally means…", "間抜け шууд утгаараа…", ["missing ma (space/timing)", "a broken pot", "a quiet room", "an empty cup"], 0],
      ["Wabi was developed in the tea ceremony by…", "Вабиг цайны ёслолд… хөгжүүлсэн", ["Sen no Rikyū", "Zeami", "Bashō", "Norinaga"], 0],
    ],
  ),
  L(
    "jc2-zen",
    ["Zen in Japanese culture", "Японы соёл дахь Зэн"],
    ["Kōan, zazen and the influence on the arts.", "Коан, зазэн ба урлагт үзүүлсэн нөлөө."],
    16,
    [
      T(
        "禅",
        "Зэн",
        "禅 (Zen) came from China (Chan) in the 12th–13th centuries: 栄西 brought Rinzai (臨済宗), 道元 brought Sōtō (曹洞宗).\n• Rinzai uses 公案 (kōan), paradoxical questions such as 隻手の 声 (the sound of one hand).\n• Sōtō stresses 只管打坐 (just sitting) in 坐禅.\nZen influenced 枯山水 (dry rock gardens, like Ryōan-ji), the tea ceremony, calligraphy, the ink-painting circle 円相 and martial arts.\n\nZen phrases in daily Japanese: 一期一会, 日日是好日 (every day is a good day), 本来無一物 (originally there is nothing). D. T. Suzuki (鈴木大拙) introduced Zen to the West in English.",
        "禅 (Зэн) 12–13-р зуунд Хятадаас (Чань) ирсэн: 栄西 Ринзай (臨済宗), 道元 Соото (曹洞宗) урсгалыг авчирсан.\n• Ринзай 公案 (коан) буюу 隻手の 声 (нэг гарын алгадалт) гэх мэт парадокс асуулт хэрэглэдэг.\n• Соото 坐禅-д 只管打坐 (зөвхөн суух)-ыг онцолдог.\nЗэн 枯山水 (Рёоанжи шиг хуурай чулуун цэцэрлэг), цайны ёслол, уран бичлэг, бэхэн зургийн 円相 (тойрог), тулааны урлагт нөлөөлсөн.\n\nӨдөр тутмын япон хэл дэх Зэний хэллэг: 一期一会, 日日是好日 (өдөр бүр сайн өдөр), 本来無一物 (угаасаа юу ч үгүй). Сүзүки Дайсэцү (鈴木大拙) Зэнийг англиар барууны ертөнцөд танилцуулсан.",
      ),
      N("Mongolian Buddhism is mainly Tibetan (Gelug) tradition, which emphasises study and debate, while Zen emphasises direct experience — a rich comparison topic.", "Монголын буддизм голчлон Төвдийн (Гэлүг) уламжлалтай бөгөөд судлал, мэтгэлцээнийг онцолдог бол Зэн шууд туршлагыг онцолдог — харьцуулах баялаг сэдэв."),
    ],
    [
      ["坐禅", "задзэн", "seated meditation", "суун бясалгал"],
      ["公案", "коан", "kōan", "коан"],
      ["枯山水", "карэсансүй", "dry landscape garden", "хуурай чулуун цэцэрлэг"],
      ["悟り", "сатори", "enlightenment", "гэгээрэл"],
      ["修行", "шюгёо", "ascetic practice", "бясалгал, дадлага"],
      ["円相", "энсоо", "Zen circle", "Зэний тойрог"],
    ],
    [
      ["寺で 坐禅を 体験した。", "тэра дэ задзэн о тайкэн шита.", "Сүмд суун бясалгалыг туршсан."],
      ["龍安寺の 石庭は 枯山水の 代表で ある。", "рёоанжи но сэкитэй ва карэсансүй но дайхёо дэ арү.", "Рёоанжийн чулуун цэцэрлэг бол хуурай цэцэрлэгийн төлөөлөл."],
      ["日日是好日と いう 言葉が 好きだ。", "нichinichi корэ кооничи то иү котоба га сүки да.", "«Өдөр бүр сайн өдөр» гэдэг үгэнд дуртай."],
    ],
    [
      ["Sōtō Zen was brought by…", "Соото Зэнийг… авчирсан", ["Dōgen", "Eisai", "Rikyū", "Suzuki"], 0],
      ["公案 are…", "公案 бол…", ["paradoxical questions", "prayers", "temple rules", "sutras"], 0],
      ["枯山水 is…", "枯山水 бол…", ["a dry rock garden", "a waterfall painting", "a tea bowl", "a mountain temple"], 0],
      ["Mongolian Buddhism mainly follows…", "Монголын буддизм голчлон… уламжлалтай", ["the Tibetan Gelug tradition", "Zen", "Pure Land", "Theravāda"], 0],
    ],
  ),
  L(
    "jc2-nishida-and-watsuji",
    ["Modern Japanese philosophy", "Японы орчин үеийн гүн ухаан"],
    ["Nishida Kitarō, the Kyoto School and Watsuji's ethics.", "Нишида Китароо, Киотогийн сургууль, Ваццүжийн ёс зүй."],
    17,
    [
      T(
        "Thinking between East and West",
        "Дорно, өрнийн хооронд сэтгэх нь",
        "• 西田幾多郎 (Nishida Kitarō, 1870–1945), founder of the 京都学派 (Kyoto School), combined Zen experience with Western philosophy. 善の研究 (An Inquiry into the Good, 1911) starts from 純粋経験 (pure experience) — experience before the split into subject and object. His later idea: 場所 (basho, place) and 絶対無 (absolute nothingness).\n• 和辻哲郎 (Watsuji Tetsurō, 1889–1960) defined the human being as 人間 — literally “between people” — stressing relationships (間柄) over the isolated individual. In 風土 (Climate and Culture) he argued that environment shapes culture, contrasting monsoon, desert and meadow types.\n\nThe Kyoto School's wartime writings are controversial; read critically.\n\nAcademic patterns: 〜とは 何か (what is…?), 〜に ほかならない (is nothing other than), 〜を 前提と する (presuppose).",
        "• 西田幾多郎 (Нишида Китароо, 1870–1945), 京都学派 (Киотогийн сургууль)-ийг үүсгэгч, Зэний туршлагыг барууны гүн ухаантай хослуулсан. 善の研究 («Сайн сайхны судалгаа», 1911) 純粋経験 (цэвэр туршлага) — субьект, объект хуваагдахаас өмнөх туршлагаас эхэлдэг. Хожмын санаа: 場所 (басё, орон), 絶対無 (туйлын хоосон).\n• 和辻哲郎 (Ваццүжи Тэцүроо, 1889–1960) хүнийг 人間 — шууд утгаараа «хүмүүсийн хооронд» гэж тодорхойлж, тусгаарлагдсан хувь хүнээс илүү харилцааг (間柄) онцолсон. 風土 («Уур амьсгал ба соёл»)-д орчин соёлыг хэлбэржүүлдэг гэж үзэж, муссон, цөл, нуга гэсэн хэв шинжийг харьцуулсан.\n\nКиотогийн сургуулийн дайны үеийн бүтээл маргаантай; шүүмжлэлтэй унш.\n\nЭрдэм шинжилгээний хэв: 〜とは 何か (… гэж юу вэ?), 〜に ほかならない (… -аас өөр юу ч биш), 〜を 前提と する (… -ыг урьдчилсан нөхцөл болгох).",
      ),
      N("Watsuji's 風土 typology has no separate “steppe” type — a Mongolian reader might ask where nomadic pastoral culture would fit. A good C2 essay question.", "Ваццүжийн 風土 хэв шинжид «тал»-ын тусдаа төрөл байхгүй — монгол уншигч нүүдлийн мал аж ахуйн соёл хаана багтах вэ гэж асууж болно. C2-ийн эссэгийн сайн асуулт."),
    ],
    [
      ["純粋経験", "жюнсүй кэйкэн", "pure experience", "цэвэр туршлага"],
      ["絶対無", "зэттай мү", "absolute nothingness", "туйлын хоосон"],
      ["間柄", "айдагара", "relationship", "харилцаа"],
      ["風土", "фүүдо", "climate and culture", "уур амьсгал, соёл"],
      ["〜に ほかならない", "ни хока наранай", "is nothing other than", "… -аас өөр юу ч биш"],
      ["前提", "зэнтэй", "premise", "урьдчилсан нөхцөл"],
    ],
    [
      ["人間とは 人と 人との 間柄に ほかならない。", "нингэн то ва хито то хито то но айдагара ни хока наранай.", "Хүн гэдэг бол хүн хоорондын харилцаанаас өөр юу ч биш."],
      ["西田は 純粋経験から 出発した。", "нишида ва жюнсүй кэйкэн кара шюппацү шита.", "Нишида цэвэр туршлагаас эхэлсэн."],
      ["遊牧文化は 和辻の 風土論に どう 位置づけられるか。", "юүбокү бүнка ва ваццүжи но фүүдорон ни доо ичизүкэрарэрү ка.", "Нүүдлийн соёл Ваццүжийн «Уур амьсгалын онол»-д хаана байр эзлэх вэ?"],
    ],
    [
      ["The founder of the Kyoto School is…", "Киотогийн сургуулийг үүсгэгч…", ["Nishida Kitarō", "Watsuji Tetsurō", "Suzuki Daisetsu", "Motoori Norinaga"], 0],
      ["Watsuji read 人間 as…", "Ваццүжи 人間-г… гэж уншсан", ["“between people”", "“one person”", "“the human body”", "“a citizen”"], 0],
      ["〜に ほかならない means…", "〜に ほかならない гэдэг нь…", ["is nothing other than", "is different from", "is not at all", "is impossible"], 0],
      ["純粋経験 is experience…", "純粋経験 бол…", ["before subject and object split", "from reading books", "of war", "of nature only"], 0],
    ],
  ),
  L(
    "jc2-bushido-and-myths",
    ["Bushidō and cultural myths", "Бүшидоо ба соёлын домог"],
    ["Separating history from image.", "Түүхийг дүр төрхөөс ялгах."],
    16,
    [
      T(
        "A critical look",
        "Шүүмжлэлтэй харц",
        "Bushidō (武士道) is often presented as an ancient samurai code. In fact, the best-known book, 新渡戸稲造 (Nitobe Inazō)'s Bushido: The Soul of Japan, was written in English in 1899–1900, for Western readers, after the samurai class had been abolished. Edo-period texts like 葉隠 (Hagakure) existed but were little known until the 20th century, when they were used to promote wartime self-sacrifice.\n\nSimilarly, 日本人論 (theories of Japanese uniqueness) — claims that Japanese are uniquely group-oriented, non-verbal or harmonious — have been criticised as 本質主義 (essentialism).\n\nC2 skill: discuss culture with nuance: 〜と 言われがちだが (it is often said that… but), 一概には 言えない (you can't generalise), 実際には (in reality).",
        "Бүшидоо (武士道)-г ихэвчлэн эртний самурайн дүрэм гэж танилцуулдаг. Үнэндээ хамгийн алдартай ном болох 新渡戸稲造 (Нитобэ Инадзоо)-гийн «Бүшидоо: Японы сүнс» нь самурай анги устгагдсаны дараа, 1899–1900 онд барууны уншигчдад зориулан англиар бичигдсэн. 葉隠 (Хагакүрэ) зэрэг Эдогийн үеийн бичвэр байсан ч 20-р зуун хүртэл төдийлөн мэдэгддэггүй байсан бөгөөд дайны үед өөрийгөө золиослохыг сурталчлахад ашигласан.\n\nҮүнтэй адил 日本人論 (японы онцгой байдлын онол) — японууд онцгой бүлэгч, үггүй, эв найрамдалтай гэх мэт — 本質主義 (эссенциализм) гэж шүүмжлэгдсэн.\n\nC2 ур чадвар: соёлыг нарийн ялгаатай хэлэлцэх: 〜と 言われがちだが (… гэж ярих нь элбэг ч), 一概には 言えない (ерөнхийлж хэлж болохгүй), 実際には (бодит байдал дээр).",
      ),
      N("Mongolia faces similar myths — “eternal nomads”, “Chinggis's warriors” — used in tourism and politics. The same critical tools apply.", "Монгол ч ижил домогтой тулгардаг — «мөнхийн нүүдэлчид», «Чингисийн дайчид» — аялал жуулчлал, улс төрд ашиглагддаг. Ижил шүүмжлэлт хэрэгслийг хэрэглэж болно."),
    ],
    [
      ["武士道", "бүшидоо", "bushidō", "бүшидоо"],
      ["日本人論", "нихонжинрон", "theories of Japaneseness", "японы онцгой байдлын онол"],
      ["本質主義", "хоншицү шюги", "essentialism", "эссенциализм"],
      ["一概に", "ичигай ни", "unconditionally, as a rule", "ерөнхийд нь"],
      ["神話", "шинва", "myth", "домог"],
      ["美化", "бика", "glorification", "гоёчлох, магтах"],
    ],
    [
      ["日本人は 集団主義的だと 言われがちだが、一概には 言えない。", "нихонжин ва шюүдан шюгитэки да то иварэгачи да га, ичигай ни ва иэнай.", "Японууд бүлэгч гэж ярих нь элбэг ч ерөнхийлж хэлж болохгүй."],
      ["武士道は 戦時中に 美化された 面が ある。", "бүшидоо ва сэнжичюү ни бика сарэта мэн га арү.", "Бүшидоог дайны үед гоёчилсон тал бий."],
      ["新渡戸は 英語で 『武士道』を 書いた。", "нитобэ ва эйго дэ бүшидоо о кайта.", "Нитобэ «Бүшидоо»-г англиар бичсэн."],
    ],
    [
      ["Nitobe's Bushido was originally written in…", "Нитобэгийн «Бүшидоо» анх… хэлээр бичигдсэн", ["English", "classical Japanese", "Chinese", "German"], 0],
      ["本質主義 means…", "本質主義 гэдэг нь…", ["essentialism", "realism", "socialism", "Buddhism"], 0],
      ["一概には 言えない means…", "一概には 言えない гэдэг нь…", ["you can't generalise", "you can't speak", "it's forbidden to say", "it's obvious"], 0],
      ["Hagakure was used in wartime to…", "Хагакүрэг дайны үед… ашигласан", ["promote self-sacrifice", "teach poetry", "end the war", "train diplomats"], 0],
    ],
  ),
];

/* ───────────── Module 6: Rhetoric and media writing ───────────── */

const m6 = [
  L(
    "jc2-tensei-jingo",
    ["Newspaper columns", "Сонины булангийн нийтлэл"],
    ["The art of the front-page column.", "Нүүр хуудасны булангийн нийтлэлийн урлаг."],
    17,
    [
      T(
        "天声人語 and friends",
        "«Тэнсэй жинго» ба бусад",
        "Japanese dailies run a short front-page 1面コラム: 天声人語 (Asahi), 編集手帳 (Yomiuri), 余録 (Mainichi). About 600 characters, they are famous as models of concise writing and appear in university entrance exams.\n\nTypical structure:\n1. 導入 — an unexpected opening: a season, a poem, an anecdote.\n2. 展開 — link to today's news.\n3. 転 — a twist or wider view.\n4. 余韻 — end without a strong conclusion, leaving the reader thinking.\n\nThe column uses ▼ or ▲ marks instead of paragraph breaks. Many students practise 書き写し (copying columns by hand) to absorb the style.",
        "Японы өдөр тутмын сонинууд нүүр хуудсандаа богино 1面コラム (нүүр хуудасны булан) нийтэлдэг: 天声人語 (Асахи), 編集手帳 (Ёмиүри), 余録 (Майничи). 600 орчим тэмдэгттэй эдгээр нь товч бичлэгийн жишээ гэдгээрээ алдартай бөгөөд их сургуулийн элсэлтийн шалгалтад гардаг.\n\nЕрдийн бүтэц:\n1. 導入 — гэнэтийн эхлэл: улирал, шүлэг, хууч яриа.\n2. 展開 — өнөөдрийн мэдээтэй холбох.\n3. 転 — эргэлт эсвэл өргөн харц.\n4. 余韻 — хүчтэй дүгнэлтгүйгээр төгсгөж, уншигчийг бодолд автуулах.\n\nБуланд догол мөрийн оронд ▼ эсвэл ▲ тэмдэг хэрэглэдэг. Олон оюутан хэв маягийг шингээхийн тулд 書き写し (гараар хуулж бичих) дасгал хийдэг.",
      ),
    ],
    [
      ["コラム", "корамү", "column", "булан"],
      ["一面", "ичимэн", "front page", "нүүр хуудас"],
      ["簡潔", "канкэцү", "concise", "товч"],
      ["書き写し", "какиүцүши", "copying by hand", "гараар хуулах"],
      ["導入", "доонюү", "introduction, lead", "оршил"],
      ["入試", "нюүши", "entrance exam", "элсэлтийн шалгалт"],
    ],
    [
      ["天声人語は 入試に よく 出題される。", "тэнсэй жинго ва нюүши ни ёкү шюцүдай сарэрү.", "«Тэнсэй жинго» элсэлтийн шалгалтад их гардаг."],
      ["簡潔な 文章を 書く 練習を する。", "канкэцү на бүншёо о какү рэншюү о сүрү.", "Товч бичвэр бичих дасгал хийнэ."],
      ["コラムを 毎日 書き写して いる。", "корамү о майничи какиүцүшитэ ирү.", "Булангийн нийтлэлийг өдөр бүр гараар хуулж бичдэг."],
    ],
    [
      ["天声人語 appears in…", "天声人語… -д гардаг", ["the Asahi Shimbun", "the Yomiuri", "NHK", "a magazine"], 0],
      ["A front-page column is about…", "Нүүр хуудасны булан ойролцоогоор…", ["600 characters", "60 characters", "6,000 characters", "one page"], 0],
      ["These columns often end with…", "Эдгээр булан ихэвчлэн… -аар төгсдөг", ["a lingering thought rather than a strong conclusion", "a list of facts", "an advert", "a question for the editor"], 0],
      ["書き写し is…", "書き写し бол…", ["copying by hand", "speed reading", "summarising", "translating"], 0],
    ],
  ),
  L(
    "jc2-rhetoric",
    ["Rhetorical devices", "Уран илтгэлийн арга"],
    ["Metaphor, parallelism and taigen-dome.", "Зүйрлэл, зэрэгцүүлэл, нэр үгээр төгсгөх."],
    16,
    [
      T(
        "修辞技法",
        "Уран илтгэлийн арга",
        "• 比喩: 直喩 (simile: まるで 雪の ような 肌) and 隠喩 (metaphor: 人生は 旅だ). 擬人法 (personification: 風が 歌う).\n• 対句 (parallelism): 情けは 人の ためならず… / 山は 高く、海は 深い.\n• 倒置法 (inversion): 行こうよ、一緒に。\n• 体言止め (ending on a noun): 静かな 夜。遠い 汽笛。— common in headlines and poetry.\n• 反復 (repetition) and 三段論法 (rule of three) in speeches.\n• 反語 (rhetorical question): これが 正義と 言えるだろうか。\n\nOveruse feels theatrical; in business writing use them sparingly, in speeches and essays more freely.",
        "• 比喩 (зүйрлэл): 直喩 (шууд зүйрлэл: まるで 雪の ような 肌 — цас мэт арьс), 隠喩 (далд зүйрлэл: 人生は 旅だ — амьдрал бол аялал). 擬人法 (хүншүүлэл: 風が 歌う — салхи дуулна).\n• 対句 (зэрэгцүүлэл): 山は 高く、海は 深い (уул өндөр, далай гүн).\n• 倒置法 (урвуулал): 行こうよ、一緒に。(Явъя, хамтдаа.)\n• 体言止め (нэр үгээр төгсгөх): 静かな 夜。遠い 汽笛。(Нам гүм шөнө. Холын дуут дохио.) — гарчиг, яруу найрагт түгээмэл.\n• 反復 (давталт), 三段論法 (гурвын дүрэм) илтгэлд.\n• 反語 (уран асуулт): これが 正義と 言えるだろうか (Үүнийг шударга ёс гэж хэлж болох уу?).\n\nХэт хэрэглэвэл жүжигчилсэн санагдана; бизнесийн бичвэрт хэмжээтэй, илтгэл, эссэд илүү чөлөөтэй хэрэглэ.",
      ),
    ],
    [
      ["比喩", "хию", "figure of speech, metaphor", "зүйрлэл"],
      ["擬人法", "гижинхоо", "personification", "хүншүүлэл"],
      ["対句", "цүйкү", "parallel phrases", "зэрэгцүүлэл"],
      ["倒置法", "тоочихоо", "inversion", "урвуулал"],
      ["体言止め", "тайгэндомэ", "ending on a noun", "нэр үгээр төгсгөх"],
      ["修辞", "шюүжи", "rhetoric", "уран илтгэл"],
    ],
    [
      ["人生は 旅だ。", "жинсэй ва таби да.", "Амьдрал бол аялал."],
      ["静かな 夜。遠い 汽笛。", "шизүка на ёру. тооой кийтэки.", "Нам гүм шөнө. Холын дуут дохио."],
      ["これが 正義と 言えるだろうか。", "корэ га сэйги то иэрү дароо ка.", "Үүнийг шударга ёс гэж хэлж болох уу?"],
    ],
    [
      ["人生は 旅だ is an example of…", "人生は 旅だ нь… -ын жишээ", ["metaphor", "simile", "inversion", "personification"], 0],
      ["体言止め means…", "体言止め гэдэг нь…", ["ending a sentence on a noun", "stopping a speech", "a body idiom", "a full stop"], 0],
      ["風が 歌う uses…", "風が 歌う нь… -ыг хэрэглэсэн", ["personification", "parallelism", "rhetorical question", "inversion"], 0],
      ["In business writing, rhetorical devices should be…", "Бизнесийн бичвэрт уран илтгэлийн аргыг…", ["used sparingly", "used in every sentence", "banned completely", "only in English"], 0],
    ],
  ),
  L(
    "jc2-speechwriting",
    ["Writing a formal speech", "Албан илтгэл бичих"],
    ["Wedding, ceremony and commemoration speeches.", "Хурим, ёслол, дурсгалын илтгэл."],
    16,
    [
      T(
        "スピーチの 型",
        "Илтгэлийн хэлбэр",
        "Formal Japanese speeches follow patterns:\n• Opening: ただいま ご紹介に あずかりました 〇〇で ございます。\n• Seasonal greeting (時候の 挨拶): 新緑の 候、… / 師走を 迎え、…\n• Body: three points, one personal anecdote.\n• Closing: 結びに、皆様の ご健勝と ご多幸を 祈念いたしまして、ご挨拶と させて いただきます。\n\nWedding speeches avoid 忌み言葉 (taboo words) like 切れる, 別れる, 終わる, 重ね重ね (repetition suggests remarriage). Funeral speeches avoid 重ね言葉 (たびたび, ますます) and direct words like 死ぬ (use ご逝去 instead).",
        "Японы албан илтгэл хэв маягтай:\n• Эхлэл: ただいま ご紹介に あずかりました 〇〇で ございます。(Саяхан танилцуулагдсан 〇〇 байна.)\n• Улирлын мэндчилгээ (時候の 挨拶): 新緑の 候、… (Шинэ ногооны улиралд…) / 師走を 迎え、… (Жилийн эцэс болж…)\n• Гол хэсэг: гурван санаа, нэг хувийн хууч.\n• Төгсгөл: 結びに、皆様の ご健勝と ご多幸を 祈念いたしまして、ご挨拶と させて いただきます。(Төгсгөлд нь та бүхэнд эрүүл энх, аз жаргал хүсэн ерөөж, мэндчилгээгээ дуусгая.)\n\nХуримын илтгэлд 忌み言葉 (цээртэй үг): 切れる (тасрах), 別れる (салах), 終わる (дуусах), 重ね重ね (давталт нь дахин гэрлэхийг санагдуулна)-аас зайлсхийдэг. Оршуулгын илтгэлд 重ね言葉 (たびたび, ますます), 死ぬ гэх мэт шууд үгээс зайлсхийж ご逝去 (нас нөгчих) гэж хэлдэг.",
      ),
      N("Mongolian ерөөл (formal blessings) at weddings and Tsagaan Sar also follow fixed patterns and avoid ill-omened words — the logic of 忌み言葉 will feel familiar.", "Хурим, Цагаан сарын монгол ерөөл ч тогтсон хэлбэртэй, муу ёрын үгнээс зайлсхийдэг — 忌み言葉-ийн логик танил санагдана."),
    ],
    [
      ["時候の 挨拶", "жикоо но айсацү", "seasonal greeting", "улирлын мэндчилгээ"],
      ["忌み言葉", "имикотоба", "taboo words", "цээртэй үг"],
      ["健勝", "кэншёо", "good health (formal)", "эрүүл энх"],
      ["祈念", "кинэн", "prayer, wish", "ерөөл, хүсэл"],
      ["逝去", "сэйкё", "death (respectful)", "нас нөгчих"],
      ["結びに", "мүсүби ни", "in closing", "төгсгөлд нь"],
    ],
    [
      ["ただいま ご紹介に あずかりました バトです。", "тадаима гошёокай ни азүкаримашита бато дэсү.", "Саяхан танилцуулагдсан Бат байна."],
      ["結婚式では 忌み言葉を 避ける。", "кэккон шики дэ ва имикотоба о сакэрү.", "Хуримд цээртэй үгнээс зайлсхийнэ."],
      ["皆様の ご健勝を 祈念いたします。", "минасама но гокэншёо о кинэн итэшимасү.", "Та бүхэнд эрүүл энхийг ерөөе."],
    ],
    [
      ["Which word is avoided in a wedding speech?", "Хуримын илтгэлд аль үгнээс зайлсхийдэг вэ?", ["別れる", "幸せ", "未来", "笑顔"], 0],
      ["ご逝去 is…", "ご逝去 бол…", ["a respectful word for death", "a wedding", "a speech", "a gift"], 0],
      ["時候の 挨拶 is…", "時候の 挨拶 бол…", ["a seasonal greeting", "a time signal", "a closing phrase", "a toast"], 0],
      ["重ね重ね is avoided at weddings because…", "重ね重ね-г хуримд хэрэглэдэггүй, учир нь…", ["repetition suggests remarriage", "it is too long", "it is rude", "it is a dialect word"], 0],
    ],
  ),
  L(
    "jc2-media-and-sns",
    ["Media literacy and social media", "Хэвлэл мэдээллийн бичиг үсэг ба олон нийтийн сүлжээ"],
    ["Framing, flame wars and fake news.", "Хүрээлэл, маргаан, хуурамч мэдээ."],
    16,
    [
      T(
        "Reading critically",
        "Шүүмжлэлтэй унших",
        "Japanese media vocabulary:\n• 炎上 (enjō) — online backlash, “going up in flames”.\n• フェイクニュース / デマ (false rumour), ファクトチェック.\n• 切り取り報道 — quoting out of context.\n• 記者クラブ — press clubs that give exclusive access to officials, criticised for limiting independent reporting.\n• ステマ (stealth marketing) — undisclosed paid promotion, regulated since 2023.\n\nFraming checks: 誰が 言って いるか (who), 根拠は 何か (evidence), 一次情報か (primary source?), 他の 媒体は どう 伝えて いるか (compare outlets).\n\nWriting online in Japanese: short sentences, 改行 (line breaks), emoji or 顔文字 in casual posts; avoid 断定 (absolute statements) to reduce 炎上 risk.",
        "Японы хэвлэл мэдээллийн үгс:\n• 炎上 (энжёо) — онлайн шүүмжлэлийн давалгаа, «галд автах».\n• フェイクニュース / デマ (худал цуу яриа), ファクトチェック (баримт шалгах).\n• 切り取り報道 — агуулгаас тасдаж эш татах.\n• 記者クラブ — албаны хүмүүст онцгой нэвтрэх эрх өгдөг сэтгүүлчдийн клуб, бие даасан сурвалжлагыг хязгаарладаг гэж шүүмжлэгддэг.\n• ステマ (далд маркетинг) — илэрхийлээгүй төлбөртэй сурталчилгаа, 2023 оноос зохицуулагдсан.\n\nХүрээллийг шалгах: 誰が 言って いるか (хэн), 根拠は 何か (нотолгоо), 一次情報か (анхдагч эх сурвалж уу?), 他の 媒体は どう 伝えて いるか (бусад хэвлэлтэй харьцуул).\n\nЯпоноор онлайн бичих: богино өгүүлбэр, 改行 (мөр шилжүүлэх), энгийн нийтлэлд эможи, 顔文字; 炎上-ийн эрсдэлийг бууруулахын тулд 断定 (туйлын мэдэгдэл)-ээс зайлсхий.",
      ),
    ],
    [
      ["炎上", "энжёо", "online backlash", "онлайн шүүмжлэлийн давалгаа"],
      ["デマ", "дэма", "false rumour", "худал цуу"],
      ["一次情報", "ичижи жёохоо", "primary information", "анхдагч мэдээлэл"],
      ["媒体", "байтай", "medium, outlet", "хэвлэл мэдээллийн хэрэгсэл"],
      ["断定", "дантэй", "definitive assertion", "туйлын мэдэгдэл"],
      ["根拠", "конкё", "basis, evidence", "үндэслэл"],
    ],
    [
      ["不用意な 投稿で 炎上した。", "фүёои на тоокоо дэ энжёо шита.", "Болгоомжгүй нийтлэлээс болж шүүмжлэлд өртсөн."],
      ["その 情報の 根拠は 何ですか。", "соно жёохоо но конкё ва нан дэсү ка.", "Тэр мэдээллийн үндэслэл юу вэ?"],
      ["一次情報に あたる ことが 大切だ。", "ичижи жёохоо ни атарү кото га тайсэцү да.", "Анхдагч мэдээлэлтэй тулгах нь чухал."],
    ],
    [
      ["炎上 means…", "炎上 гэдэг нь…", ["online backlash", "a real fire only", "going viral positively", "a news broadcast"], 0],
      ["切り取り報道 is…", "切り取り報道 бол…", ["quoting out of context", "cutting news time", "a short news item", "a correction"], 0],
      ["To reduce 炎上 risk, avoid…", "炎上-ийн эрсдэлийг бууруулахын тулд… -аас зайлсхий", ["absolute statements", "line breaks", "short sentences", "polite language"], 0],
      ["一次情報 is…", "一次情報 бол…", ["primary information", "first-page news", "rumour", "an advert"], 0],
    ],
  ),
  L(
    "jc2-persuasive-essay",
    ["The C2 persuasive essay", "C2 түвшний ятгах эссэ"],
    ["Writing 1,200 characters that convince.", "Итгүүлэх 1,200 тэмдэгтийн бичвэр."],
    17,
    [
      T(
        "From thesis to conclusion",
        "Үндсэн санаанаас дүгнэлт хүртэл",
        "Task example: 「観光は 遊牧文化を 守るか、壊すか」 (Does tourism protect or destroy nomadic culture?)\n\n1. 問題提起: a striking fact or question.\n2. 主張: your thesis in one sentence — 筆者は 〜と 考える.\n3. 根拠①②: data and examples (ゲルキャンプ, 牧民の 副収入, 文化の 商品化).\n4. 反論への 応答: 確かに 〜という 指摘も ある。しかし…\n5. 結論 + 提言: 〜べきでは ないだろうか.\n\nC2 polish:\n• Vary sentence endings: である / のである / と 言える / に 違いない / のでは ないか.\n• Use precise conjunctions: したがって, とはいえ, むしろ, ひいては (and by extension).\n• Avoid 話し言葉 (spoken forms): すごく → 非常に, でも → しかし, いっぱい → 多数.",
        "Даалгаврын жишээ: 「観光は 遊牧文化を 守るか、壊すか」 (Аялал жуулчлал нүүдлийн соёлыг хамгаалах уу, сүйтгэх үү?)\n\n1. 問題提起: гайхалтай баримт эсвэл асуулт.\n2. 主張: нэг өгүүлбэрт үндсэн санаа — 筆者は 〜と 考える (Зохиогч … гэж үзэж байна).\n3. 根拠①②: тоо баримт, жишээ (ゲルキャンプ — жуулчны бааз, 牧民の 副収入 — малчдын нэмэлт орлого, 文化の 商品化 — соёлыг бараа болгох).\n4. 反論への 応答: 確かに 〜という 指摘も ある。しかし… (Мэдээж … гэсэн санаа бий. Гэвч…)\n5. 結論 + 提言: 〜べきでは ないだろうか (… ёстой биш үү).\n\nC2 өнгөлгөө:\n• Өгүүлбэрийн төгсгөлийг олон янз болго: である / のである / と 言える / に 違いない / のでは ないか.\n• Нарийн холбоос хэрэглэ: したがって (иймээс), とはいえ (гэсэн хэдий ч), むしろ (харин ч), ひいては (цаашлаад).\n• Ярианы хэлбэрээс (話し言葉) зайлсхий: すごく → 非常に, でも → しかし, いっぱい → 多数.",
      ),
    ],
    [
      ["問題提起", "мондай тэйки", "raising the issue", "асуудал дэвшүүлэх"],
      ["提言", "тэйгэн", "proposal, recommendation", "санал, зөвлөмж"],
      ["商品化", "шёохинка", "commercialisation", "бараа болгох"],
      ["ひいては", "хиитэ ва", "and by extension", "цаашлаад"],
      ["むしろ", "мүширо", "rather", "харин ч"],
      ["話し言葉", "ханашикотоба", "spoken language", "ярианы хэл"],
    ],
    [
      ["観光は むしろ 遊牧文化を 守る 力に なり得る。", "канкоо ва мүширо юүбокү бүнка о мамору чикара ни нариэрү.", "Аялал жуулчлал харин ч нүүдлийн соёлыг хамгаалах хүч болж чадна."],
      ["牧民の 収入が 増え、ひいては 地域の 活性化に つながる。", "бокүмин но шюүнюү га фуэ, хиитэ ва чиики но кассэйка ни цүнагарү.", "Малчдын орлого нэмэгдэж, цаашлаад орон нутгийн идэвхжилд хүргэнэ."],
      ["文化の 商品化には 注意す べきでは ないだろうか。", "бүнка но шёохинка ни ва чюүи сүбэки дэ ва най дароо ка.", "Соёлыг бараа болгохоос болгоомжлох ёстой биш үү?"],
    ],
    [
      ["ひいては means…", "ひいては гэдэг нь…", ["and by extension", "on the other hand", "for example", "however"], 0],
      ["The formal replacement for すごく is…", "すごく-гийн албан хувилбар…", ["非常に", "めっちゃ", "超", "マジで"], 0],
      ["Before your conclusion you should…", "Дүгнэлтийн өмнө…", ["respond to counter-arguments", "add a joke", "change topic", "repeat the title"], 0],
      ["〜べきでは ないだろうか is…", "〜べきでは ないだろうか бол…", ["a softened proposal", "a strong command", "a question about the past", "an apology"], 0],
    ],
  ),
];

export const japaneseC2Part3: Module[] = [
  mod(5, "philosophy-and-aesthetics", bi("Philosophy and aesthetics", "Гүн ухаан ба гоо зүй"), bi("Mono no aware, wabi-sabi and ma, Zen, the Kyoto School and Watsuji, and a critical look at bushidō.", "Моно но аварэ, ваби-саби ба ма, Зэн, Киотогийн сургууль ба Ваццүжи, бүшидоог шүүмжлэлтэй харах."), m5),
  mod(6, "rhetoric-and-media", bi("Rhetoric and media writing", "Уран илтгэл ба хэвлэлийн бичвэр"), bi("Newspaper columns, rhetorical devices, formal speeches, media literacy and the persuasive essay.", "Сонины булан, уран илтгэлийн арга, албан илтгэл, хэвлэл мэдээллийн бичиг үсэг, ятгах эссэ."), m6),
];
