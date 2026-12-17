import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Mastery C2, modules 3–4, for Mongolian speakers. To be checked by a Japanese teacher.
 * Quotations are only from public-domain authors; later authors are summarised, not quoted.
 */

/* ───────────── Module 3: Poetry, from waka to modern tanka ───────────── */

const m3 = [
  L(
    "jc2-waka-and-kokinshu",
    ["Waka and the Kokinshū", "Вака ба «Кокиншюү»"],
    ["The 5-7-5-7-7 form and Japan's first imperial anthology.", "5-7-5-7-7 хэлбэр ба Японы анхны эзэн хааны түүвэр."],
    17,
    [
      T(
        "和歌",
        "Вака",
        "和歌 (also 短歌) has 31 morae in 5-7-5-7-7. The 古今和歌集 (Kokinshū, c. 905) was the first anthology ordered by an emperor. Its kana preface by 紀貫之 (Ki no Tsurayuki) is the first essay on Japanese poetics:\n\nやまとうたは、人の 心を 種と して、よろづの 言の葉とぞ なれりける。\n(Japanese poetry takes the human heart as its seed and grows into countless leaves of words.)\n\nNote the image: 言の葉 (leaves of words) → modern 言葉. Waka techniques: 掛詞 (pivot words with two meanings: まつ = 松 pine / 待つ wait), 枕詞 (fixed epithets: あしひきの → 山), 縁語 (related words), 本歌取り (allusion to an older poem).",
        "和歌 (短歌 ч гэдэг) нь 5-7-5-7-7 буюу 31 моратай. 古今和歌集 (Кокиншюү, 905 оны орчим) нь эзэн хааны зарлигаар эмхэтгэсэн анхны түүвэр. 紀貫之 (Ки но Цүраюки)-гийн кана өмнөх үг нь японы яруу найргийн онолын анхны эссэ:\n\nやまとうたは、人の 心を 種と して、よろづの 言の葉とぞ なれりける。\n(Япон яруу найраг хүний сэтгэлийг үр болгож, тоо томшгүй үгийн навч болон ургадаг.)\n\nДүрслэлийг анзаар: 言の葉 (үгийн навч) → орчин үеийн 言葉. Вакагийн арга: 掛詞 (хоёр утгатай үг: まつ = 松 нарс / 待つ хүлээх), 枕詞 (тогтсон эпитет: あしひきの → 山), 縁語 (холбоотой үгс), 本歌取り (хуучин шүлгийг иш татах).",
      ),
      N("Mongolian poetry's head-rhyme (толгой холбох) is a sound device; Japanese waka instead relies on syllable count and double meanings — compare 掛詞 with Mongolian wordplay in ерөөл.", "Монгол яруу найргийн толгой холбох нь авианы арга; япон вака харин үеийн тоо, давхар утгад тулгуурладаг — 掛詞-г монгол ерөөлийн үгийн тоглоомтой харьцуулаарай."),
    ],
    [
      ["和歌", "вака", "waka, Japanese poem", "вака, япон шүлэг"],
      ["掛詞", "какэкотоба", "pivot word, pun", "давхар утгатай үг"],
      ["枕詞", "макүракотоба", "fixed epithet", "тогтсон эпитет"],
      ["本歌取り", "хонкадори", "allusive variation", "хуучин шүлгийг иш татах"],
      ["言の葉", "кото но ха", "words (poetic: leaves of words)", "үгс (яруу: үгийн навч)"],
      ["勅撰", "чокүсэн", "compiled by imperial order", "зарлигаар эмхэтгэсэн"],
    ],
    [
      ["やまとうたは、人の 心を 種と して…", "ямато ута ва, хито но кокоро о танэ то шитэ…", "Япон яруу найраг хүний сэтгэлийг үр болгож…"],
      ["「まつ」は 「松」と 「待つ」の 掛詞で ある。", "мацү ва мацү то мацү но какэкотоба дэ арү.", "«мацү» бол «нарс», «хүлээх» хоёрын давхар утгатай үг."],
      ["古今集は 最初の 勅撰和歌集で ある。", "кокиншюү ва сайшо но чокүсэн вакашюү дэ арү.", "«Кокиншюү» бол зарлигаар эмхэтгэсэн анхны вака түүвэр."],
    ],
    [
      ["A waka has…", "Вака…", ["5-7-5-7-7 morae", "5-7-5 morae", "14 lines", "no fixed length"], 0],
      ["掛詞 is…", "掛詞 бол…", ["a word with two meanings", "a fixed epithet", "a season word", "a title"], 0],
      ["The Kokinshū preface says poetry grows from…", "«Кокиншюү»-гийн өмнөх үгэнд яруу найраг… -аас ургадаг гэжээ", ["the human heart", "the emperor's command", "Chinese books", "the moon"], 0],
      ["あしひきの is a 枕詞 for…", "あしひきの нь… -ын 枕詞", ["山", "海", "月", "花"], 0],
    ],
  ),
  L(
    "jc2-hyakunin-isshu",
    ["Hyakunin Isshu", "«Хякүнин иссюү»"],
    ["A hundred poets, a card game and a moon over Chang'an.", "Зуун яруу найрагч, хөзрийн тоглоом ба Чанъаны сар."],
    16,
    [
      T(
        "百人一首",
        "Зуун хүний нэг нэг шүлэг",
        "小倉百人一首, selected by 藤原定家 (Fujiwara no Teika) around 1235, collects one waka each by 100 poets. Today it's best known as かるた (karuta), a competitive card game played at New Year — the anime ちはやふる made it popular with young people.\n\nTwo poems:\n• 小野小町: 花の 色は 移りにけりな いたづらに わが身 世に ふる ながめせし まに — the flowers' colour has faded while I gazed out, lost in thought, as the long rains fell. (ふる = 降る fall / 経る pass time; ながめ = 長雨 long rain / 眺め gazing — two 掛詞.)\n• 阿倍仲麻呂, in Tang China: 天の原 ふりさけ見れば 春日なる 三笠の 山に 出でし 月かも — looking up at the sky, is that the moon that rose over Mt Mikasa at Kasuga? — homesickness of a Japanese official who never returned.",
        "藤原定家 (Фүживара но Тэйка) 1235 оны орчим сонгосон 小倉百人一首 нь 100 яруу найрагчийн тус бүр нэг вакаг цуглуулсан. Өнөөдөр шинэ жилээр тоглодог かるた (карүта) хөзрийн тэмцээнээр алдартай — ちはやふる анимэ залуучуудын дунд дэлгэрүүлсэн.\n\nХоёр шүлэг:\n• 小野小町: 花の 色は 移りにけりな いたづらに わが身 世に ふる ながめせし まに — урт бороо орж, бодолд автан ширтэж байх хооронд цэцгийн өнгө гандчихжээ. (ふる = 降る орох / 経る цаг өнгөрөх; ながめ = 長雨 урт бороо / 眺め ширтэх — хоёр 掛詞.)\n• 阿倍仲麻呂, Тан улсад байхдаа: 天の原 ふりさけ見れば 春日なる 三笠の 山に 出でし 月かも — тэнгэр өөд харвал Касүгагийн Микаса уулын дээгүүр гарсан тэр сар мөн үү — эх орондоо хэзээ ч буцаж чадаагүй японы түшмэлийн нутгаа санасан сэтгэл.",
      ),
    ],
    [
      ["百人一首", "хякүнин иссюү", "Hundred Poets anthology", "Зуун хүний шүлэг"],
      ["かるた", "карүта", "poem-card game", "шүлгийн хөзөр"],
      ["移る", "үцүрү", "to fade, change", "гандах, өөрчлөгдөх"],
      ["いたづらに", "итазүра ни", "in vain", "дэмий"],
      ["眺め", "нагамэ", "gazing, lost in thought", "бодолд автан ширтэх"],
      ["望郷", "боокёо", "homesickness", "нутгаа санах"],
    ],
    [
      ["正月に 家族で かるたを した。", "шёогацү ни казокү дэ карүта о шита.", "Шинэ жилээр гэр бүлээрээ карүта тоглосон."],
      ["この 歌には 二つの 掛詞が ある。", "коно ута ни ва фүтацү но какэкотоба га арү.", "Энэ шүлэгт хоёр давхар утгатай үг бий."],
      ["仲麻呂の 歌は 望郷の 念を 詠んで いる。", "накамаро но ута ва боокёо но нэн о ёндэ ирү.", "Накамарогийн шүлэг нутгаа санах сэтгэлийг илэрхийлдэг."],
    ],
    [
      ["Hyakunin Isshu was selected by…", "«Хякүнин иссюү»-г… сонгосон", ["Fujiwara no Teika", "Ki no Tsurayuki", "Bashō", "Murasaki Shikibu"], 0],
      ["Today it's famous as a…", "Өнөөдөр… -аар алдартай", ["card game", "tea ceremony", "dance", "board game with stones"], 0],
      ["In Komachi's poem, ながめ means both…", "Комачийн шүлэгт ながめ нь…", ["long rain and gazing", "flower and colour", "body and world", "moon and mountain"], 0],
      ["Abe no Nakamaro wrote his poem in…", "Абэ но Накамаро шүлгээ… -д бичсэн", ["Tang China", "Kyoto", "Korea", "Mongolia"], 0],
    ],
  ),
  L(
    "jc2-buson-issa-shiki",
    ["After Bashō: Buson, Issa, Shiki", "Башёогийн дараа: Бүсон, Исса, Шики"],
    ["Painterly, tender and modern haiku.", "Зураг мэт, зөөлөн, орчин үеийн хайку."],
    16,
    [
      T(
        "Three voices",
        "Гурван дуу хоолой",
        "• 与謝蕪村 (Yosa Buson, 1716–84), painter-poet: 菜の花や 月は 東に 日は 西に — rape flowers; the moon in the east, the sun in the west. A whole landscape in 17 morae.\n• 小林一茶 (Kobayashi Issa, 1763–1828), poet of small creatures: やせ蛙 負けるな 一茶 是に あり — skinny frog, don't lose! Issa is here. 雀の子 そこのけ そこのけ 御馬が 通る — little sparrow, out of the way, the lord's horse is coming.\n• 正岡子規 (Masaoka Shiki, 1867–1902) modernised the form, coined the word 俳句 and promoted 写生 (sketching from life): 柿 食へば 鐘が 鳴るなり 法隆寺 — I bite a persimmon and the bell rings at Hōryū-ji.",
        "• 与謝蕪村 (Ёса Бүсон, 1716–84), зураач-яруу найрагч: 菜の花や 月は 東に 日は 西に — рапсын цэцэг; сар зүүнд, нар баруунд. 17 морад бүхэл бүтэн байгалийн дүр.\n• 小林一茶 (Кобаяши Исса, 1763–1828), жижиг амьтдын яруу найрагч: やせ蛙 負けるな 一茶 是に あり — туранхай мэлхий, бүү ялагд! Исса энд байна. 雀の子 そこのけ そこのけ 御馬が 通る — бяцхан бор шувуу, зайл зайл, ноёны морь явж байна.\n• 正岡子規 (Масаока Шики, 1867–1902) хэлбэрийг шинэчилж, 俳句 гэдэг үгийг гаргаж, 写生 (амьдралаас зурах)-ийг дэлгэрүүлсэн: 柿 食へば 鐘が 鳴るなり 法隆寺 — хурма хазахад Хоорюүжи хийдийн хонх дуугарна.",
      ),
    ],
    [
      ["菜の花", "на но хана", "rape blossom", "рапсын цэцэг"],
      ["やせ蛙", "ясэ гаэрү", "skinny frog", "туранхай мэлхий"],
      ["写生", "шясэй", "sketching from life", "амьдралаас зурах"],
      ["柿", "каки", "persimmon", "хурма"],
      ["句会", "кукай", "haiku gathering", "хайкугийн цугларалт"],
      ["俳人", "хайжин", "haiku poet", "хайку яруу найрагч"],
    ],
    [
      ["菜の花や 月は 東に 日は 西に", "на но хана я цүки ва хигаши ни хи ва ниши ни", "Рапсын цэцэг — сар зүүнд, нар баруунд."],
      ["一茶は 小さな 生き物を 愛した 俳人で ある。", "исса ва чиисана икимоно о айшита хайжин дэ арү.", "Исса бол жижиг амьтдыг хайрласан хайку яруу найрагч."],
      ["子規は 写生を 重んじた。", "шики ва шясэй о омонжита.", "Шики амьдралаас зурахыг чухалчилсан."],
    ],
    [
      ["Buson was also a…", "Бүсон мөн…", ["painter", "samurai", "monk only", "merchant"], 0],
      ["Issa's haiku often feature…", "Иссагийн хайкуд ихэвчлэн… гардаг", ["small creatures", "battles", "the emperor", "cities"], 0],
      ["Shiki promoted…", "Шики… -ийг дэлгэрүүлсэн", ["写生 (sketching from life)", "掛詞", "kanbun", "role language"], 0],
      ["柿 is…", "柿 бол…", ["persimmon", "apple", "chestnut", "plum"], 0],
    ],
  ),
  L(
    "jc2-modern-tanka",
    ["Modern tanka", "Орчин үеийн танка"],
    ["Akiko's passion and Takuboku's hands.", "Акикогийн хүсэл тэмүүлэл ба Такүбокүгийн гар."],
    16,
    [
      T(
        "短歌 in the modern age",
        "Орчин үеийн танка",
        "• 与謝野晶子 (Yosano Akiko, 1878–1942) shocked readers with sensual poems in みだれ髪 (Tangled Hair, 1901): やは肌の あつき 血汐に ふれも 見で さびしからずや 道を 説く 君 — Don't you feel lonely, you who preach the Way, never touching the hot blood beneath this soft skin? She also wrote the anti-war poem 君 死にたまふ こと 勿れ (Do not die, my brother).\n• 石川啄木 (Ishikawa Takuboku, 1886–1912) wrote in plain modern language, in three lines: はたらけど はたらけど猶 わが生活 楽に ならざり ぢつと 手を 見る — I work and work, yet my life is no easier; I stare at my hands.\n\nToday tanka are written by hundreds of thousands of amateurs; newspapers have weekly 歌壇 (poetry columns), and since the 1980s colloquial tanka has drawn new young readers.",
        "• 与謝野晶子 (Ёсано Акико, 1878–1942) みだれ髪 («Сэвсгэр үс», 1901)-ийн мэдрэмжтэй шүлгүүдээрээ уншигчдыг цочирдуулсан: やは肌の あつき 血汐に ふれも 見で さびしからずや 道を 説く 君 — Энэ зөөлөн арьсан доорх халуун цусанд хүрэлгүйгээр ёс номлох та ганцаардахгүй байна уу? Мөн 君 死にたまふ こと 勿れ (Дүү минь, бүү үх) хэмээх дайны эсрэг шүлэг бичсэн.\n• 石川啄木 (Ишикава Такүбокү, 1886–1912) энгийн орчин үеийн хэлээр, гурван мөрөөр бичсэн: はたらけど はたらけど猶 わが生活 楽に ならざり ぢつと 手を 見る — ажиллаад ажиллаад ч амьдрал минь хөнгөрсөнгүй; гараа ширтэнэ.\n\nӨнөөдөр танкаг олон зуун мянган сонирхогч бичдэг; сонинууд долоо хоног бүр 歌壇 (шүлгийн булан)-тай, 1980-аад оноос ярианы хэлний танка шинэ залуу уншигчдыг татсан.",
      ),
    ],
    [
      ["短歌", "танка", "tanka", "танка"],
      ["血汐", "чишио", "blood (poetic)", "цус (яруу)"],
      ["勿れ", "накарэ", "do not (classical)", "бүү (сонгодог)"],
      ["生活", "сэйкацү", "life, livelihood", "амьдрал, амьжиргаа"],
      ["歌壇", "кадан", "poetry column / world", "шүлгийн булан"],
      ["口語", "коого", "colloquial language", "ярианы хэл"],
    ],
    [
      ["はたらけど はたらけど猶 わが生活 楽に ならざり ぢつと 手を 見る", "хатаракэдо хатаракэдо нао вага кураши ракү ни наразари житто тэ о мирү", "Ажиллаад ажиллаад ч амьдрал минь хөнгөрсөнгүй, гараа ширтэнэ."],
      ["晶子は 反戦の 詩も 書いた。", "акико ва хансэн но ши мо кайта.", "Акико дайны эсрэг шүлэг ч бичсэн."],
      ["新聞の 歌壇に 短歌を 投稿した。", "шинбүн но кадан ни танка о тоокоо шита.", "Сонины шүлгийн буланд танка илгээсэн."],
    ],
    [
      ["Takuboku's poem is about…", "Такүбокүгийн шүлэг… -ын тухай", ["working hard and staying poor", "cherry blossoms", "war heroes", "the sea"], 0],
      ["Akiko's 君 死にたまふ こと 勿れ is…", "Акикогийн 君 死にたまふ こと 勿れ бол…", ["an anti-war poem", "a love letter to the emperor", "a haiku", "a novel"], 0],
      ["勿れ means…", "勿れ гэдэг нь…", ["do not", "please", "must", "already"], 0],
      ["歌壇 in a newspaper is…", "Сонины 歌壇 бол…", ["a poetry column", "a sports page", "an editorial", "an advert"], 0],
    ],
  ),
  L(
    "jc2-writing-poetry",
    ["Writing your own haiku and tanka", "Өөрийн хайку, танка бичих"],
    ["Composing about the steppe in Japanese.", "Тал нутгийн тухай японоор шүлэг зохиох."],
    15,
    [
      T(
        "From image to poem",
        "Дүрслэлээс шүлэг рүү",
        "Steps:\n1. Choose one concrete scene (写生): a ger at dawn, horses at a winter well, the Naadam crowd.\n2. Find a 季語: 草原 isn't seasonal, but 若草 (spring grass), 夏草 (summer grass), 秋風, 凍る / 吹雪 (winter) are.\n3. Count morae, not letters: きゅう = 2 (きゅ・う), がっこう = 4.\n4. Add a cut (や / かな) or a turn between images.\n5. Read aloud. Remove explanation — let the image speak.\n\nExample (written for this course): 吹雪 止み ゲルの 煙の まっすぐに — the blizzard stops; the smoke from the ger rises straight.",
        "Алхам:\n1. Нэг тодорхой дүр зургийг сонго (写生): үүрийн гэр, өвлийн худаг дээрх адуу, Наадмын олон.\n2. 季語 ол: 草原 улирлын үг биш, харин 若草 (хаврын өвс), 夏草 (зуны өвс), 秋風 (намрын салхи), 凍る / 吹雪 (өвөл) улирлын үг.\n3. Үсгийг биш мораг тоол: きゅう = 2 (きゅ・う), がっこう = 4.\n4. Тасалга (や / かな) эсвэл дүрслэл хооронд эргэлт нэм.\n5. Чангаар унш. Тайлбарыг хас — дүрслэл өөрөө ярьг.\n\nЖишээ (энэ хичээлд зориулж бичсэн): 吹雪 止み ゲルの 煙の まっすぐに — цасан шуурга намдаж, гэрийн утаа шулуун босно.",
      ),
      N("Sharing poems at a 句会 is common in Japan; try posting yours in a haiku community and asking for 添削 (correction).", "Японд 句会 (хайкугийн цугларалт)-д шүлгээ хуваалцах нь түгээмэл; өөрийнхөө шүлгийг хайкугийн нийгэмлэгт нийтэлж, 添削 (засвар) хүсээрэй."),
    ],
    [
      ["吹雪", "фүбүки", "blizzard", "цасан шуурга"],
      ["煙", "кэмүри", "smoke", "утаа"],
      ["夏草", "нацүкүса", "summer grass", "зуны өвс"],
      ["拍", "хакү", "mora (beat)", "мора"],
      ["添削", "тэнсакү", "correction (of writing)", "засвар"],
      ["推敲", "сүйкоо", "polishing a text", "өнгөлөх"],
    ],
    [
      ["吹雪 止み ゲルの 煙の まっすぐに", "фүбүки ями гэрү но кэмүри но массүгү ни", "Цасан шуурга намдаж, гэрийн утаа шулуун босно."],
      ["何度も 推敲して 句を 仕上げた。", "нандо мо сүйкоо шитэ кү о шиагэта.", "Олон удаа өнгөлж шүлгээ дуусгасан."],
      ["先生に 添削して もらった。", "сэнсэй ни тэнсакү шитэ моратта.", "Багшаар засуулсан."],
    ],
    [
      ["Which is a winter season word?", "Аль нь өвлийн улирлын үг вэ?", ["吹雪", "若草", "夏草", "秋風"], 0],
      ["がっこう has how many morae?", "がっこう хэдэн моратай вэ?", ["4", "2", "3", "5"], 0],
      ["推敲 means…", "推敲 гэдэг нь…", ["polishing a text", "publishing", "translating", "reading aloud"], 0],
      ["A good haiku tends to…", "Сайн хайку…", ["show an image, not explain it", "explain feelings at length", "use many adjectives", "avoid nature"], 0],
    ],
  ),
];

/* ───────────── Module 4: Modern literature in the original ───────────── */

const m4 = [
  L(
    "jc2-soseki",
    ["Natsume Sōseki", "Нацүмэ Соосэки"],
    ["Botchan, Kokoro and the modern self.", "«Боччан», «Кокоро» ба орчин үеийн хувь хүн."],
    17,
    [
      T(
        "夏目漱石",
        "Нацүмэ Соосэки",
        "夏目漱石 (1867–1916), on the ¥1,000 note from 1984 to 2004, is often called the father of the modern Japanese novel. After studying in London he wrote about individuals caught between tradition and modernity.\n\n坊っちゃん (1906): 親譲りの 無鉄砲で 小供の 時から 損ばかり して いる。 — Thanks to the recklessness I inherited from my parents, I've been losing out ever since I was a child. (Note: 小供 is his old spelling of 子供.)\n\nこころ (1914): 私は その 人を 常に 先生と 呼んで いた。 — I always called him Sensei. A story of guilt, friendship and loneliness, set as the Meiji era ends.\n\nSōseki's style mixes 漢語 (Sino-Japanese words) with colloquial speech — perfect reading for C2.",
        "夏目漱石 (1867–1916) 1984–2004 онд 1,000 иенийн дэвсгэрт дээр байсан бөгөөд японы орчин үеийн романы эцэг гэж нэрлэгддэг. Лондонд суралцсаны дараа уламжлал, орчин үеийн хооронд хавчигдсан хувь хүмүүсийн тухай бичсэн.\n\n坊っちゃん (1906): 親譲りの 無鉄砲で 小供の 時から 損ばかり して いる。 — Эцэг эхээсээ өвлөсөн бодлогогүй зангаасаа болж бага наснаасаа л хохирсоор ирсэн. (Тэмдэглэл: 小供 бол 子供-ийн түүний хуучин бичлэг.)\n\nこころ (1914): 私は その 人を 常に 先生と 呼んで いた。 — Би тэр хүнийг үргэлж «Сэнсэй» гэж дууддаг байлаа. Мэйжийн үе дуусах үед өрнөх гэм буруу, нөхөрлөл, ганцаардлын түүх.\n\nСоосэкигийн хэв маяг 漢語 (хятад гаралтай үг)-ийг ярианы хэлтэй хольдог — C2-т төгс уншлага.",
      ),
    ],
    [
      ["無鉄砲", "мүттэппоо", "reckless", "бодлогогүй, зоримог"],
      ["親譲り", "оязүзүри", "inherited from parents", "эцэг эхээс өвлөсөн"],
      ["損", "сон", "loss, disadvantage", "хохирол"],
      ["常に", "цүнэ ни", "always", "үргэлж"],
      ["罪悪感", "зайакүкан", "sense of guilt", "гэм буруугийн мэдрэмж"],
      ["近代的自我", "киндайтэки жига", "the modern self", "орчин үеийн хувь хүн"],
    ],
    [
      ["親譲りの 無鉄砲で 小供の 時から 損ばかり して いる。", "оязүзүри но мүттэппоо дэ кодомо но токи кара сон бакари шитэ ирү.", "Эцэг эхээсээ өвлөсөн бодлогогүй зангаасаа болж бага наснаасаа хохирсоор ирсэн."],
      ["私は その 人を 常に 先生と 呼んで いた。", "ваташи ва соно хито о цүнэ ни сэнсэй то ёндэ ита.", "Би тэр хүнийг үргэлж «Сэнсэй» гэж дууддаг байлаа."],
      ["漱石は 近代的自我の 問題を 描いた。", "соосэки ва киндайтэки жига но мондай о эгайта.", "Соосэки орчин үеийн хувь хүний асуудлыг дүрсэлсэн."],
    ],
    [
      ["Botchan's narrator blames his losses on…", "«Боччан»-ы өгүүлэгч хохирлоо… -д тохдог", ["the recklessness he inherited", "bad luck", "his teachers", "the government"], 0],
      ["Kokoro is set at the end of…", "«Кокоро»… -ын төгсгөлд өрнөдөг", ["the Meiji era", "the Edo era", "the war", "the bubble"], 0],
      ["Sōseki studied in…", "Соосэки… -д суралцсан", ["London", "Paris", "Berlin", "New York"], 0],
      ["無鉄砲 means…", "無鉄砲 гэдэг нь…", ["reckless", "unarmed", "careful", "rich"], 0],
    ],
  ),
  L(
    "jc2-akutagawa",
    ["Akutagawa Ryūnosuke", "Акүтагава Рюүноскэ"],
    ["Rashōmon and moral ambiguity.", "«Рашёомон» ба ёс суртахууны хоёрдмол байдал."],
    16,
    [
      T(
        "芥川龍之介",
        "Акүтагава Рюүноскэ",
        "芥川龍之介 (1892–1927), master of the short story, often retold old tales (from the 今昔物語集) with modern psychology. Japan's most famous literary prize for new writers, the 芥川賞, is named after him.\n\n羅生門 (1915) opens: ある 日の 暮方の 事で ある。一人の 下人が、羅生門の 下で 雨やみを 待って いた。 — It was one evening. A servant was waiting for the rain to stop beneath the Rashōmon gate.\n\nThe servant, starving, debates whether to become a thief; meeting an old woman stealing hair from corpses, he decides that survival justifies evil, and robs her. The ending is famously open: 下人の 行方は、誰も 知らない. (Kurosawa's film Rashōmon actually draws mainly on another Akutagawa story, 藪の中.)",
        "芥川龍之介 (1892–1927) богино өгүүллэгийн мастер бөгөөд хуучин домгийг (今昔物語集-аас) орчин үеийн сэтгэл зүйгээр дахин өгүүлдэг байв. Шинэ зохиолчдын Японы хамгийн алдартай шагнал 芥川賞 түүний нэрээр нэрлэгдсэн.\n\n羅生門 (1915) ингэж эхэлдэг: ある 日の 暮方の 事で ある。一人の 下人が、羅生門の 下で 雨やみを 待って いた。 — Нэгэн өдрийн орой байлаа. Нэгэн зарц Рашёомон хаалганы дор бороо зогсохыг хүлээж байв.\n\nӨлсгөлөн зарц хулгайч болох эсэхээ эргэлзэнэ; цогцсоос үс сугалж буй эмгэнтэй тааралдаад амьд үлдэхийн тулд муу үйл зөвтгөгдөнө гэж шийдээд түүнийг дээрэмддэг. Төгсгөл нь нээлттэй гэдгээрээ алдартай: 下人の 行方は、誰も 知らない (Зарц хаашаа явсныг хэн ч мэдэхгүй). (Күросава-гийн «Рашёомон» кино үнэндээ Акүтагавагийн өөр өгүүллэг болох 藪の中-д голлон тулгуурладаг.)",
      ),
    ],
    [
      ["下人", "гэнин", "servant (lowly)", "зарц"],
      ["暮方", "күрэгата", "dusk", "үдэш"],
      ["雨やみ", "амаями", "the rain stopping", "бороо зогсох"],
      ["行方", "юкүэ", "whereabouts", "хаашаа явсан"],
      ["短編小説", "тампэн шёосэцү", "short story", "богино өгүүллэг"],
      ["文学賞", "бүнгакүшёо", "literary prize", "уран зохиолын шагнал"],
    ],
    [
      ["ある 日の 暮方の 事で ある。", "арү хи но күрэгата но кото дэ арү.", "Нэгэн өдрийн орой байлаа."],
      ["下人の 行方は、誰も 知らない。", "гэнин но юкүэ ва, дарэ мо ширанай.", "Зарц хаашаа явсныг хэн ч мэдэхгүй."],
      ["芥川賞は 新人作家に 贈られる 文学賞で ある。", "акүтагавашёо ва шинжин сакка ни окүрарэрү бүнгакүшёо дэ арү.", "Акүтагавагийн шагнал бол шинэ зохиолчдод олгодог уран зохиолын шагнал."],
    ],
    [
      ["The servant in Rashōmon is waiting for…", "«Рашёомон»-ы зарц… хүлээж байна", ["the rain to stop", "his master", "a train", "dawn"], 0],
      ["The 芥川賞 is given to…", "芥川賞-ийг… олгодог", ["new writers", "film directors", "poets only", "translators"], 0],
      ["Kurosawa's film Rashōmon mainly uses…", "Күросавагийн «Рашёомон» кино голлон… -ыг ашигласан", ["藪の中", "坊っちゃん", "こころ", "雪国"], 0],
      ["行方 means…", "行方 гэдэг нь…", ["whereabouts", "a road", "a direction sign", "a journey"], 0],
    ],
  ),
  L(
    "jc2-kenji-and-dazai",
    ["Miyazawa Kenji and Dazai Osamu", "Миязава Кэнжи ба Дазай Осамү"],
    ["Ame ni mo makezu and No Longer Human.", "«Бороонд ч бүү ялагд» ба «Хүн байх эрхээ алдсан нь»."],
    17,
    [
      T(
        "Two very different lives",
        "Тэс өөр хоёр амьдрал",
        "宮沢賢治 (1896–1933), a teacher and agronomist from Iwate, wrote fantasy (銀河鉄道の夜, Night on the Galactic Railroad) and the poem found in his notebook after his death:\n雨ニモ マケズ 風ニモ マケズ 雪ニモ 夏ノ 暑サニモ マケヌ 丈夫ナ カラダヲ モチ…\n(Not losing to the rain, not losing to the wind, not losing to snow or summer heat, with a strong body…) — note the katakana, common in his era's notes.\n\n太宰治 (1909–48) wrote confessional fiction. 人間失格 (No Longer Human) begins: 恥の 多い 生涯を 送って 来ました。 (I have lived a life full of shame.) — and 走れメロス (Run, Melos!) opens: メロスは 激怒した。 (Melos was enraged.) — a story of friendship and trust read in every middle school.",
        "宮沢賢治 (1896–1933), Ивагийн багш, агрономич, уран зөгнөлт зохиол (銀河鉄道の夜, «Галактикийн төмөр замын шөнө») болон нас барсных нь дараа тэмдэглэлийн дэвтрээс олдсон шүлгийг бичсэн:\n雨ニモ マケズ 風ニモ マケズ 雪ニモ 夏ノ 暑サニモ マケヌ 丈夫ナ カラダヲ モチ…\n(Бороонд ч бүү ялагд, салхинд ч бүү ялагд, цас, зуны халуунд ч бүү ялагд, бат бөх биетэй…) — тухайн үеийн тэмдэглэлд түгээмэл катаканаг анзаар.\n\n太宰治 (1909–48) өөрийгөө илчилсэн зохиол бичдэг байв. 人間失格 («Хүн байх эрхээ алдсан нь») ингэж эхэлдэг: 恥の 多い 生涯を 送って 来ました。 (Би ичгүүр дүүрэн амьдралыг туулсан.) — 走れメロス («Гүй, Мэлос!») ингэж эхэлдэг: メロスは 激怒した。 (Мэлос хилэгнэв.) — дунд сургууль бүрт уншдаг нөхөрлөл, итгэлцлийн түүх.",
      ),
    ],
    [
      ["丈夫", "жёобү", "strong, sturdy", "бат бөх"],
      ["銀河", "гинга", "galaxy, Milky Way", "Тэнгэрийн заадас"],
      ["失格", "шиккакү", "disqualification", "эрхээ алдах"],
      ["生涯", "шёогай", "lifetime", "насан туршийн амьдрал"],
      ["激怒", "гэкидо", "rage", "хилэгнэл"],
      ["恥", "хажи", "shame", "ичгүүр"],
    ],
    [
      ["雨ニモ マケズ 風ニモ マケズ", "амэ ни мо макэзү казэ ни мо макэзү", "Бороонд ч бүү ялагд, салхинд ч бүү ялагд."],
      ["恥の 多い 生涯を 送って 来ました。", "хажи но оои шёогай о окүттэ кимашита.", "Би ичгүүр дүүрэн амьдралыг туулсан."],
      ["メロスは 激怒した。", "мэросү ва гэкидо шита.", "Мэлос хилэгнэв."],
    ],
    [
      ["雨ニモマケズ was found…", "雨ニモマケズ… олдсон", ["in Kenji's notebook after his death", "in a newspaper", "on a temple wall", "in a school textbook he wrote"], 0],
      ["人間失格 was written by…", "人間失格-ийг… бичсэн", ["Dazai Osamu", "Miyazawa Kenji", "Sōseki", "Akutagawa"], 0],
      ["走れメロス is about…", "走れメロス… -ын тухай", ["friendship and trust", "a train journey", "the war", "a cat"], 0],
      ["マケズ in modern Japanese is…", "マケズ орчин үеийн хэлэнд…", ["負けないで", "負けた", "負けよう", "負ければ"], 0],
    ],
  ),
  L(
    "jc2-nobel-writers",
    ["Kawabata, Mishima and Ōe", "Кавабата, Мишима ба Ооэ"],
    ["Postwar literature and Japan's Nobel laureates.", "Дайны дараах уран зохиол ба Японы Нобелийн шагналтнууд."],
    16,
    [
      T(
        "Three postwar giants",
        "Дайны дараах гурван аварга",
        "(Works by these authors are still under copyright, so we summarise them rather than quote.)\n\n• 川端康成 (Kawabata Yasunari, 1899–1972) — Nobel Prize 1968, the first Japanese laureate. 雪国 (Snow Country) opens with a train emerging from a long tunnel into a white world of snow; his style is spare and lyrical, full of 余白 (blank space). His Nobel lecture was titled 美しい 日本の 私 (Japan, the Beautiful, and Myself).\n• 三島由紀夫 (Mishima Yukio, 1925–70) — dazzling, ornate prose; 金閣寺 (The Temple of the Golden Pavilion) is based on the real 1950 arson of Kinkaku-ji.\n• 大江健三郎 (Ōe Kenzaburō, 1935–2023) — Nobel 1994; wrote about Hiroshima, his disabled son and democracy. His Nobel lecture, あいまいな 日本の 私 (Japan, the Ambiguous, and Myself), deliberately answered Kawabata's.",
        "(Эдгээр зохиолчийн бүтээл одоо ч зохиогчийн эрхээр хамгаалагдсан тул эш татахын оронд товч агуулгыг нь өгнө.)\n\n• 川端康成 (Кавабата Ясүнари, 1899–1972) — 1968 оны Нобелийн шагнал, анхны японы шагналтан. 雪国 («Цасан орон») урт хонгилоос галт тэрэг цасан цагаан ертөнц рүү гарч ирэхээр эхэлдэг; хэв маяг нь товч, уянгалаг, 余白 (хоосон зай)-аар дүүрэн. Түүний Нобелийн лекц 美しい 日本の 私 («Үзэсгэлэнт Япон ба би») гэсэн гарчигтай.\n• 三島由紀夫 (Мишима Юкио, 1925–70) — гялалзсан, чимэглэлтэй хэл найруулга; 金閣寺 («Алтан асрын сүм») 1950 онд Кинкакүжийг шатаасан бодит хэрэг дээр тулгуурласан.\n• 大江健三郎 (Ооэ Кэнзабүроо, 1935–2023) — 1994 оны Нобелийн шагнал; Хирошима, хөгжлийн бэрхшээлтэй хүү, ардчиллын тухай бичсэн. Түүний Нобелийн лекц あいまいな 日本の 私 («Хоёрдмол Япон ба би») нь Кавабатагийнхад зориуд хариулсан.",
      ),
    ],
    [
      ["受賞", "жюшёо", "receiving a prize", "шагнал хүртэх"],
      ["余白", "ёхакү", "blank space, margin", "хоосон зай"],
      ["叙情的", "жёжёотэки", "lyrical", "уянгалаг"],
      ["放火", "хоока", "arson", "галдан шатаалт"],
      ["あいまい", "аймай", "ambiguous", "хоёрдмол"],
      ["著作権", "чёсакүкэн", "copyright", "зохиогчийн эрх"],
    ],
    [
      ["川端康成は 1968年に ノーベル文学賞を 受賞した。", "кавабата ясүнари ва сэн кюүхякү рокүжюү хачинэн ни нообэрү бүнгакүшёо о жюшёо шита.", "Кавабата Ясүнари 1968 онд Нобелийн уран зохиолын шагнал хүртсэн."],
      ["『金閣寺』は 実際の 放火事件に 基づいて いる。", "кинкакүжи ва жиссай но хоока жикэн ни мотозүитэ ирү.", "«Алтан асрын сүм» бодит галдан шатаалтын хэрэгт үндэслэсэн."],
      ["大江は 「あいまいな 日本の 私」と 題して 講演した。", "ооэ ва аймай на нихон но ваташи то дай шитэ кооэн шита.", "Ооэ «Хоёрдмол Япон ба би» гэсэн сэдвээр лекц уншсан."],
    ],
    [
      ["The first Japanese Nobel laureate in literature was…", "Уран зохиолын Нобелийн шагнал хүртсэн анхны япон хүн…", ["Kawabata Yasunari", "Ōe Kenzaburō", "Mishima Yukio", "Murakami Haruki"], 0],
      ["金閣寺 is based on…", "金閣寺… -д үндэслэсэн", ["a real arson in 1950", "a legend", "a war", "a love story in Kyoto"], 0],
      ["Ōe's Nobel lecture title answered…", "Ооэгийн Нобелийн лекцийн гарчиг… -д хариулсан", ["Kawabata's", "Mishima's", "Sōseki's", "Murakami's"], 0],
      ["余白 means…", "余白 гэдэг нь…", ["blank space", "snow", "white paint", "a tunnel"], 0],
    ],
  ),
  L(
    "jc2-contemporary-literature",
    ["Murakami and contemporary fiction", "Мүраками ба өнөөгийн уран зохиол"],
    ["Global Japanese literature today.", "Өнөөгийн дэлхийн хэмжээний япон уран зохиол."],
    16,
    [
      T(
        "Japanese fiction in the world",
        "Дэлхий дахь япон зохиол",
        "(Contemporary works are summarised, not quoted.)\n\n• 村上春樹 (Murakami Haruki, b. 1949) — ノルウェイの森 (Norwegian Wood, 1987) made him a phenomenon; his novels mix everyday loneliness, jazz, cats and the surreal. He has also translated American fiction into Japanese, which influenced his plain, rhythmic style.\n• 吉本ばなな — キッチン (1988), gentle stories of grief.\n• 小川洋子 — 博士の愛した数式, about a mathematician whose memory lasts 80 minutes.\n• 村田沙耶香 — コンビニ人間 (Convenience Store Woman, Akutagawa Prize 2016), a sharp look at social norms.\n\nAt C2 you can read these in the original: try one chapter a week with a 精読 (close reading) notebook, then compare with a translation.",
        "(Өнөөгийн бүтээлийг эш татахгүй, товч агуулгыг өгнө.)\n\n• 村上春樹 (Мүраками Харүки, 1949 онд төрсөн) — ノルウェイの森 («Норвегийн ой», 1987) түүнийг үзэгдэл болгосон; түүний романд өдөр тутмын ганцаардал, жааз, муур, сюрреализм холилддог. Тэр мөн Америкийн зохиолыг японоор орчуулсан нь түүний энгийн, хэмнэлтэй хэв маягт нөлөөлсөн.\n• 吉本ばなな — キッチン (1988), гашуудлын тухай зөөлөн түүхүүд.\n• 小川洋子 — 博士の愛した数式, ой санамж нь 80 минут үргэлжилдэг математикчийн тухай.\n• 村田沙耶香 — コンビニ人間 («Хүнсний дэлгүүрийн хүн», 2016 оны Акүтагавагийн шагнал), нийгмийн хэм хэмжээг хурц харсан.\n\nC2-т эдгээрийг эхээр нь уншиж болно: долоо хоногт нэг бүлгийг 精読 (нягт уншлага)-ын дэвтэртэйгээр уншаад орчуулгатай харьцуул.",
      ),
      N("Several Japanese novels have been translated into Mongolian (Murakami among them). Comparing a Mongolian translation with the original is excellent C2 practice.", "Хэд хэдэн японы роман монгол хэлнээ орчуулагдсан (Мүраками ч бас). Монгол орчуулгыг эхтэй нь харьцуулах нь C2-ийн маш сайн дасгал."),
    ],
    [
      ["精読", "сэйдокү", "close reading", "нягт уншлага"],
      ["多読", "тадокү", "extensive reading", "өргөн уншлага"],
      ["原書", "гэншо", "original-language book", "эх хэлээрх ном"],
      ["孤独", "кодокү", "loneliness", "ганцаардал"],
      ["喪失", "соошицү", "loss", "алдагдал"],
      ["文体", "бүнтай", "style", "хэв маяг"],
    ],
    [
      ["村上春樹の 小説を 原書で 読んで みた。", "мүраками харүки но шёосэцү о гэншо дэ ёндэ мита.", "Мүраками Харүкигийн романыг эх хэлээр нь уншиж үзсэн."],
      ["精読と 多読を 組み合わせると 効果的だ。", "сэйдокү то тадокү о күмиавасэрү то коокатэки да.", "Нягт уншлага, өргөн уншлагыг хослуулах нь үр дүнтэй."],
      ["彼の 文体は 翻訳の 影響を 受けて いる。", "карэ но бүнтай ва хон'якү но эйкёо о үкэтэ ирү.", "Түүний хэв маяг орчуулгын нөлөөнд автсан."],
    ],
    [
      ["Norwegian Wood was published in…", "«Норвегийн ой»… онд хэвлэгдсэн", ["1987", "1968", "2016", "1914"], 0],
      ["コンビニ人間 won…", "コンビニ人間… хүртсэн", ["the Akutagawa Prize", "the Nobel Prize", "an Oscar", "nothing"], 0],
      ["精読 is…", "精読 бол…", ["close reading", "speed reading", "reading aloud", "rereading a summary"], 0],
      ["Murakami's style was influenced by…", "Мүракамигийн хэв маягт… нөлөөлсөн", ["translating American fiction", "classical kanbun", "Kansai comedy", "Heian poetry"], 0],
    ],
  ),
];

export const japaneseC2Part2: Module[] = [
  mod(3, "poetry", bi("Poetry: from waka to modern tanka", "Яруу найраг: вакагаас орчин үеийн танка хүртэл"), bi("The Kokinshū, the Hyakunin Isshu, Buson, Issa and Shiki, modern tanka and writing your own poems.", "«Кокиншюү», «Хякүнин иссюү», Бүсон, Исса, Шики, орчин үеийн танка, өөрийн шүлэг бичих."), m3),
  mod(4, "modern-literature", bi("Modern literature in the original", "Орчин үеийн уран зохиол эхээр нь"), bi("Sōseki, Akutagawa, Kenji and Dazai, the Nobel laureates and contemporary fiction.", "Соосэки, Акүтагава, Кэнжи, Дазай, Нобелийн шагналтнууд, өнөөгийн уран зохиол."), m4),
];
