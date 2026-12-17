import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Intermediate B1 (about JLPT N3), modules 7–8, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 7: Media and society ───────────── */

const m7 = [
  L(
    "jb1-easy-news",
    ["Reading easy news", "Хялбар мэдээ унших"],
    ["NHK NEWS WEB EASY and news vocabulary.", "NHK NEWS WEB EASY ба мэдээний үгс."],
    16,
    [
      T(
        "How news Japanese works",
        "Мэдээний япон хэл хэрхэн бүтдэг вэ",
        "News uses the plain style (だ・である) and many Chinese-origin compound words (漢語). Headlines drop particles and verbs: 東京で 大雨　電車 止まる (Heavy rain in Tokyo, trains stop).\n\nCommon words: 政府 (government), 首相 (prime minister), 発表 (announcement), 事故 (accident), 地震 (earthquake), 増える / 減る (increase / decrease), 〜に よると (according to), 〜と いう (it is said that).",
        "Мэдээ энгийн хэв (だ・である), хятад гаралтай олон нийлмэл үг (漢語) хэрэглэдэг. Гарчиг нөхцөл, үйл үгийг хасдаг: 東京で 大雨　電車 止まる (Токиод аадар бороо, галт тэрэг зогсов).\n\nТүгээмэл үгс: 政府 (засгийн газар), 首相 (ерөнхий сайд), 発表 (мэдэгдэл), 事故 (осол), 地震 (газар хөдлөлт), 増える / 減る (нэмэгдэх / буурах), 〜に よると (… -ын мэдээгээр), 〜と いう (… гэж байна).",
      ),
      T(
        "Sample article",
        "Жишээ мэдээ",
        "日本に 住む 外国人が 増えて います。出入国在留管理庁に よると、去年の 終わりに 日本に 住んで いた 外国人は 約 340万人で、今までで いちばん 多く なりました。モンゴル人も 増えて いて、特に 介護や 建設の 仕事を する 人が 多いと いう ことです。",
        "日本に 住む 外国人が 増えて います。出入国在留管理庁に よると、去年の 終わりに 日本に 住んで いた 外国人は 約 340万人で、今までで いちばん 多く なりました。モンゴル人も 増えて いて、特に 介護や 建設の 仕事を する 人が 多いと いう ことです。\n(Японд амьдардаг гадаадын иргэд нэмэгдэж байна. Цагаачлалын газрын мэдээгээр өнгөрсөн оны эцэст Японд амьдарч байсан гадаадынхан 3.4 сая орчим болж, урьд өмнө байгаагүй их болжээ. Монголчууд ч нэмэгдэж, ялангуяа асаргаа, барилгын ажил хийх хүн олон гэнэ.)",
      ),
      N("The exact number changes every year; read the latest article on NHK NEWS WEB EASY. Kanji there have furigana and hard words have pop-up explanations.", "Тоо жил бүр өөрчлөгддөг; NHK NEWS WEB EASY-гээс хамгийн сүүлийн мэдээг уншаарай. Тэнд ханз фүриганатай, хэцүү үгс тайлбартай."),
    ],
    [
      ["政府", "сэйфү", "government", "засгийн газар"],
      ["発表", "хаппёо", "announcement", "мэдэгдэл"],
      ["事故", "жико", "accident", "осол"],
      ["地震", "жишин", "earthquake", "газар хөдлөлт"],
      ["増える", "фүэрү", "to increase", "нэмэгдэх"],
      ["減る", "хэрү", "to decrease", "буурах"],
    ],
    [
      ["政府は 新しい 計画を 発表しました。", "сэйфү ва атарашии кэйкакү о хаппёо шимашита.", "Засгийн газар шинэ төлөвлөгөө зарласан."],
      ["今朝、北海道で 地震が ありました。", "кэса, хоккайдоо дэ жишин га аримашита.", "Өнөө өглөө Хоккайдод газар хөдөлсөн."],
      ["日本の 人口は 減って います。", "нихон но жинкоо ва хэттэ имасү.", "Японы хүн ам буурч байна."],
    ],
    [
      ["Headlines often drop…", "Гарчиг ихэвчлэн… хасдаг", ["particles and です", "nouns", "kanji", "numbers"], 0],
      ["増える means…", "増える гэдэг нь…", ["to increase", "to decrease", "to stop", "to announce"], 0],
      ["地震 is…", "地震 бол…", ["an earthquake", "a typhoon", "a flood", "a fire"], 0],
      ["〜と いう ことです at the end of news means…", "Мэдээний төгсгөл дэх 〜と いう ことです…", ["it is reported that", "I think", "please", "let's"], 0],
    ],
  ),
  L(
    "jb1-disasters",
    ["Earthquakes and disaster safety", "Газар хөдлөлт ба гамшгийн аюулгүй байдал"],
    ["Warnings, evacuation and what to do.", "Сэрэмжлүүлэг, нүүлгэн шилжүүлэлт, юу хийх."],
    15,
    [
      T(
        "Living with earthquakes",
        "Газар хөдлөлттэй хамт амьдрах",
        "Japan has about 20% of the world's strong earthquakes. Phones sound an 緊急地震速報 (earthquake early warning) seconds before shaking.\n\nWhat to do: 机の 下に 隠れる (hide under a desk), 頭を 守る (protect your head), 火を 消す (turn off fire), ドアを 開けて 出口を 確保する (open the door to keep an exit). Near the sea, after strong shaking go to high ground: 津波が 来るかもしれません.\n\nEvery area has a 避難所 (evacuation shelter), usually a school. Keep an emergency bag (非常持ち出し袋) with water, food and a torch.",
        "Дэлхийн хүчтэй газар хөдлөлтийн 20% орчим нь Японд болдог. Доргилт эхлэхээс хэдэн секундын өмнө утсанд 緊急地震速報 (газар хөдлөлтийн урьдчилсан сэрэмжлүүлэг) дуугардаг.\n\nЮу хийх: 机の 下に 隠れる (ширээн доор нуугдах), 頭を 守る (толгойгоо хамгаалах), 火を 消す (гал унтраах), ドアを 開けて 出口を 確保する (хаалгаа онгойлгож гарцаа хадгалах). Далайн ойролцоо хүчтэй доргилтын дараа өндөрлөг газар руу яв: 津波が 来るかもしれません (Цунами ирж магадгүй).\n\nБүс бүрт 避難所 (нүүлгэн шилжүүлэх байр), ихэвчлэн сургууль байдаг. Ус, хоол, гар чийдэнтэй яаралтай цүнх (非常持ち出し袋) бэлдэж байгаарай.",
      ),
      N("Mongolia also has earthquakes (the 1957 Gobi-Altai quake was magnitude 8+), and Ulaanbaatar holds drills — the Japanese habits are worth learning.", "Монголд ч газар хөдөлдөг (1957 оны Говь-Алтайн газар хөдлөлт 8+ магнитудтай байсан), Улаанбаатарт сургуулилт хийдэг — японы дадлыг сурах нь зүйтэй."),
    ],
    [
      ["揺れる", "юрэрү", "to shake", "доргих, ганхах"],
      ["津波", "цүнами", "tsunami", "цунами"],
      ["避難", "хинан", "evacuation", "нүүлгэн шилжүүлэлт"],
      ["避難所", "хинанжё", "evacuation shelter", "аюулгүй байр"],
      ["守る", "мамору", "to protect", "хамгаалах"],
      ["非常口", "хижёогүчи", "emergency exit", "аваарын гарц"],
    ],
    [
      ["揺れたら、すぐ 机の 下に 隠れて ください。", "юрэтара, сүгү цүкүэ но шита ни какүрэтэ күдасай.", "Доргивол шууд ширээн доор нуугдаарай."],
      ["津波が 来るかもしれないので、高い ところへ 逃げて ください。", "цүнами га күрү камо ширэнай нодэ, такай токоро э нигэтэ күдасай.", "Цунами ирж магадгүй тул өндөр газар руу зугтаарай."],
      ["近くの 避難所は どこですか。", "чикакү но хинанжё ва доко дэсү ка.", "Ойролцоох аюулгүй байр хаана вэ?"],
    ],
    [
      ["During an earthquake you should first…", "Газар хөдлөхөд эхлээд…", ["protect your head under a desk", "run outside immediately", "take the lift", "call your family"], 0],
      ["避難所 is…", "避難所 бол…", ["an evacuation shelter", "a hospital", "a police box", "a fire station"], 0],
      ["After strong shaking near the sea…", "Далайн ойролцоо хүчтэй доргилтын дараа…", ["go to high ground", "go to the beach", "stay in the basement", "wait in your car"], 0],
      ["揺れる means…", "揺れる гэдэг нь…", ["to shake", "to escape", "to protect", "to hide"], 0],
    ],
  ),
  L(
    "jb1-social-issues",
    ["Japanese society today", "Өнөөгийн Японы нийгэм"],
    ["Low birth rate, ageing and rural decline.", "Төрөлт бага, хөгшрөлт, хөдөөгийн цөөрөл."],
    16,
    [
      T(
        "少子高齢化",
        "Цөөн хүүхэд, хөгшрөлт",
        "少子高齢化 (fewer children, more elderly) is Japan's biggest social issue. About 29% of people are over 65, and only about 750,000 babies are born per year — a record low. Results: 人手不足 (labour shortage), empty houses (空き家) in the countryside, schools closing, and more foreign workers.\n\nWhy? Long working hours, the cost of education, late marriage (晩婚化), and many people choosing not to marry (未婚化).",
        "少子高齢化 (цөөн хүүхэд, олон ахмад) бол Японы хамгийн том нийгмийн асуудал. Хүмүүсийн 29% орчим нь 65-аас дээш настай, жилд ердөө 750,000 орчим хүүхэд төрдөг — түүхэн доод түвшин. Үр дагавар: 人手不足 (ажиллах хүчний хомсдол), хөдөөгийн хоосон байшин (空き家), сургууль хаагдах, гадаад ажилтан нэмэгдэх.\n\nЯагаад? Урт ажлын цаг, боловсролын зардал, оройтож гэрлэх (晩婚化), олон хүн гэрлэхгүй байхыг сонгох (未婚化).",
      ),
      T(
        "Comparing with Mongolia",
        "Монголтой харьцуулах",
        "Mongolia's situation is the opposite: a young population (median age under 30) and a birth rate around 2.6. But Mongolia shares other issues with Japan: population moving to the capital (一極集中 — over half of Mongolians live in Ulaanbaatar, while Tokyo holds about 30% of Japan's people).\n\nUseful phrases: 〜に 比べて (compared with), 〜とは 逆に (contrary to), 共通して いる (have in common).",
        "Монголын байдал эсрэгээрээ: залуу хүн ам (дундаж нас 30-аас доош), төрөлт 2.6 орчим. Гэхдээ Монгол Японтой өөр асуудлаар төстэй: нийслэл рүү хүн ам төвлөрөх (一極集中 — монголчуудын талаас илүү нь Улаанбаатарт амьдардаг бол Токио Японы хүн амын 30% орчмыг агуулдаг).\n\nХэрэгтэй хэллэг: 〜に 比べて (… -тай харьцуулахад), 〜とは 逆に (… -аас эсрэгээр), 共通して いる (нийтлэг байх).",
      ),
    ],
    [
      ["少子高齢化", "шёоши коорэйка", "falling birth rate and ageing", "цөөн хүүхэд, хөгшрөлт"],
      ["人手不足", "хитодэ бүсокү", "labour shortage", "ажиллах хүчний хомсдол"],
      ["空き家", "акия", "empty house", "хоосон байшин"],
      ["人口", "жинкоо", "population", "хүн ам"],
      ["〜に 比べて", "ни күрабэтэ", "compared with", "… -тай харьцуулахад"],
      ["都市", "тоши", "city", "хот"],
    ],
    [
      ["日本に 比べて、モンゴルは 若い 人が 多いです。", "нихон ни күрабэтэ, монгору ва вакай хито га ооий дэсү.", "Японтой харьцуулахад Монголд залуучууд олон."],
      ["田舎では 空き家が 増えて います。", "инака дэ ва акия га фүэтэ имасү.", "Хөдөөд хоосон байшин нэмэгдэж байна."],
      ["人手不足で、外国人の 労働者が 必要です。", "хитодэ бүсокү дэ, гайкокүжин но роодоошя га хицүёо дэсү.", "Ажиллах хүч хомс тул гадаад ажилчин хэрэгтэй."],
    ],
    [
      ["少子高齢化 means…", "少子高齢化 гэдэг нь…", ["fewer children and more elderly", "more children", "rapid urban growth", "immigration"], 0],
      ["人手不足 is…", "人手不足 бол…", ["a labour shortage", "unemployment", "a housing shortage", "a food shortage"], 0],
      ["Compared with Japan, Mongolia's population is…", "Японтой харьцуулахад Монголын хүн ам…", ["younger", "older", "the same age", "shrinking faster"], 0],
      ["〜に 比べて means…", "〜に 比べて гэдэг нь…", ["compared with", "because of", "in spite of", "instead of"], 0],
    ],
  ),
  L(
    "jb1-internet-and-sns",
    ["The internet and social media", "Интернет ба олон нийтийн сүлжээ"],
    ["Posting, comments, scams and manners online.", "Нийтлэл, сэтгэгдэл, луйвар, онлайн ёс."],
    14,
    [
      T(
        "SNS vocabulary",
        "Сошиал сүлжээний үгс",
        "SNS (エスエヌエス) = social media. 投稿する (to post), いいね (like), フォローする (follow), コメント, シェア, 炎上 (えんじょう, “catching fire” — a post attracting a storm of criticism), バズる (go viral), 拡散 (spread).\n\nJapanese users value privacy: many use nicknames and avoid showing faces. Posting photos of others without permission can cause problems (肖像権, portrait rights).\n\nScams (詐欺, さぎ): ワンクリック詐欺, fake shopping sites, and phone scams aimed at the elderly (オレオレ詐欺 — “It's me, it's me!”).",
        "SNS (エスエヌエス) = олон нийтийн сүлжээ. 投稿する (нийтлэх), いいね (лайк), フォローする (дагах), コメント (сэтгэгдэл), シェア (хуваалцах), 炎上 (えんじょう, «гал авалцах» — нийтлэлд шүүмжлэлийн давалгаа ирэх), バズる (вирал болох), 拡散 (тархах).\n\nЯпон хэрэглэгчид хувийн нууцаа эрхэмлэдэг: олонх нь хоч хэрэглэж, нүүрээ харуулдаггүй. Бусдын зургийг зөвшөөрөлгүй нийтлэх нь асуудал үүсгэж болно (肖像権, хөрөг зургийн эрх).\n\nЛуйвар (詐欺, さぎ): ワンクリック詐欺 (нэг товшилтын луйвар), хуурамч худалдааны сайт, ахмадыг онилсон утасны луйвар (オレオレ詐欺 — «Би байна, би!»).",
      ),
      N("If a message says you won a prize or must pay immediately, it's almost certainly 詐欺. Ask someone before paying.", "Шагнал хожсон эсвэл яаралтай төлөх ёстой гэсэн мессеж ирвэл бараг л 詐欺. Төлөхөөсөө өмнө хэн нэгнээс асуу."),
    ],
    [
      ["投稿", "тоокоо", "post", "нийтлэл"],
      ["炎上", "энжёо", "online backlash", "онлайн шүүмжлэлийн шуурга"],
      ["拡散", "какүсан", "spreading", "тархалт"],
      ["詐欺", "саги", "fraud, scam", "луйвар"],
      ["個人情報", "кожин жёохоо", "personal information", "хувийн мэдээлэл"],
      ["パスワード", "пасүваадо", "password", "нууц үг"],
    ],
    [
      ["インスタに 写真を 投稿しました。", "инсүта ни шяшин о тоокоо шимашита.", "Инстаграмд зураг нийтэлсэн."],
      ["個人情報は ネットに 書かない ほうが いいです。", "кожин жёохоо ва нэтто ни какинай хоо га ии дэсү.", "Хувийн мэдээллээ интернетэд бичихгүй нь дээр."],
      ["その メールは 詐欺かもしれません。", "соно мээрү ва саги камо ширэмасэн.", "Тэр имэйл луйвар байж магадгүй."],
    ],
    [
      ["炎上 means…", "炎上 гэдэг нь…", ["a storm of online criticism", "a fire in a building", "going viral positively", "deleting a post"], 0],
      ["詐欺 is…", "詐欺 бол…", ["fraud", "a prize", "a password", "a comment"], 0],
      ["バズる means…", "バズる гэдэг нь…", ["to go viral", "to delete", "to block", "to log in"], 0],
      ["Posting others' photos without permission may violate…", "Бусдын зургийг зөвшөөрөлгүй нийтлэх нь… зөрчиж болно", ["portrait rights", "traffic law", "tax law", "visa rules"], 0],
    ],
  ),
  L(
    "jb1-environment-and-recycling",
    ["The environment and daily choices", "Байгаль орчин ба өдөр тутмын сонголт"],
    ["Recycling, plastic bags and air pollution.", "Дахин боловсруулалт, гялгар уут, агаарын бохирдол."],
    14,
    [
      T(
        "Environmental words",
        "Байгаль орчны үгс",
        "環境 (environment), 地球温暖化 (global warming), リサイクル, レジ袋 (plastic shopping bag — paid since 2020 in Japan), マイバッグ (your own bag), 省エネ (saving energy), 大気汚染 (air pollution), 砂漠化 (desertification).\n\nUseful structure: 〜ば 〜ほど (the more … the more): 使えば 使うほど、ごみが 増える (The more we use, the more rubbish increases).",
        "環境 (байгаль орчин), 地球温暖化 (дэлхийн дулаарал), リサイクル (дахин боловсруулалт), レジ袋 (дэлгүүрийн гялгар уут — Японд 2020 оноос төлбөртэй), マイバッグ (өөрийн цүнх), 省エネ (эрчим хүч хэмнэх), 大気汚染 (агаарын бохирдол), 砂漠化 (цөлжилт).\n\nХэрэгтэй бүтэц: 〜ば 〜ほど (… тусам …): 使えば 使うほど、ごみが 増える (Их хэрэглэх тусам хог нэмэгддэг).",
      ),
      T(
        "Mongolia's challenges",
        "Монголын сорилтууд",
        "In Japanese, explain: ウランバートルでは 冬に 大気汚染が ひどく なります。ゲル地区で 石炭を 燃やす からです。また、気候変動で 砂漠化が 進んで います。\n(In Ulaanbaatar air pollution gets bad in winter, because coal is burned in the ger districts. Desertification is also advancing because of climate change.)\n\nJapan's JICA has supported many projects in Mongolia, including on air quality.",
        "Япон хэлээр тайлбарла: ウランバートルでは 冬に 大気汚染が ひどく なります。ゲル地区で 石炭を 燃やす からです。また、気候変動で 砂漠化が 進んで います。\n(Улаанбаатарт өвөл агаарын бохирдол хүндэрдэг. Гэр хороололд нүүрс түлдэг учраас. Мөн уур амьсгалын өөрчлөлтөөс болж цөлжилт хурдасч байна.)\n\nЯпоны JICA Монголд олон төслийг, тэр дундаа агаарын чанарын чиглэлээр дэмжиж ирсэн.",
      ),
    ],
    [
      ["環境", "канкёо", "environment", "байгаль орчин"],
      ["地球温暖化", "чикюү онданка", "global warming", "дэлхийн дулаарал"],
      ["大気汚染", "тайки осэн", "air pollution", "агаарын бохирдол"],
      ["砂漠化", "сабакүка", "desertification", "цөлжилт"],
      ["石炭", "сэкитан", "coal", "нүүрс"],
      ["〜ば〜ほど", "ба … ходо", "the more … the more", "… тусам"],
    ],
    [
      ["レジ袋は いりません。マイバッグが あります。", "рэжибүкүро ва иримасэн. майбаггү га аримасү.", "Гялгар уут хэрэггүй. Өөрийн цүнх бий."],
      ["練習すれば するほど、上手に なります。", "рэншюү сүрэба сүрү ходо, жёозү ни наримасү.", "Дасгал хийх тусам сайжирна."],
      ["冬の ウランバートルは 大気汚染が ひどいです。", "фүю но үранбаатору ва тайки осэн га хидой дэсү.", "Өвлийн Улаанбаатарын агаарын бохирдол хүнд."],
    ],
    [
      ["大気汚染 is…", "大気汚染 бол…", ["air pollution", "water shortage", "global warming", "recycling"], 0],
      ["〜ば〜ほど means…", "〜ば〜ほど гэдэг нь…", ["the more … the more", "if … then", "although", "because"], 0],
      ["Why is UB's winter air bad?", "Улаанбаатарын өвлийн агаар яагаад муу вэ?", ["coal burning in ger districts", "volcanoes", "the sea", "factories in Japan"], 0],
      ["レジ袋 is…", "レジ袋 бол…", ["a plastic shopping bag", "a receipt", "a cash register", "a wallet"], 0],
    ],
  ),
];

/* ───────────── Module 8: Japan and Mongolia ───────────── */

const m8 = [
  L(
    "jb1-explaining-mongolia",
    ["Explaining Mongolia in Japanese", "Монголыг япон хэлээр тайлбарлах"],
    ["Geography, nomads and everyday life.", "Газар зүй, нүүдэлчид, өдөр тутмын амьдрал."],
    16,
    [
      T(
        "Basic facts",
        "Үндсэн баримт",
        "モンゴルは ロシアと 中国の 間に ある 国です。面積は 日本の 約4倍ですが、人口は 約350万人しか いません。首都は ウランバートルで、国民の 半分ぐらいが 住んで います。\n冬は とても 寒くて、マイナス30度以下に なる ことも あります。今でも 遊牧生活を する 人が いて、ゲルに 住みながら、羊や 馬や ラクダを 育てて います。\n\nNote 〜しか 〜ない = only (with feeling “not many”): 約350万人しか いません.",
        "モンゴルは ロシアと 中国の 間に ある 国です。面積は 日本の 約4倍ですが、人口は 約350万人しか いません。首都は ウランバートルで、国民の 半分ぐらいが 住んで います。\n冬は とても 寒くて、マイナス30度以下に なる ことも あります。今でも 遊牧生活を する 人が いて、ゲルに 住みながら、羊や 馬や ラクダを 育てて います。\n(Монгол бол Орос, Хятадын дунд орших улс. Газар нутаг нь Японоос 4 дахин том ч хүн ам нь ердөө 3.5 сая орчим. Нийслэл нь Улаанбаатар бөгөөд иргэдийн тал орчим нь тэнд амьдардаг. Өвөл маш хүйтэн, хасах 30 хэмээс доош ордог. Одоо ч нүүдлийн амьдралтай хүмүүс гэрт амьдарч, хонь, адуу, тэмээ өсгөдөг.)\n\nАнхаар: 〜しか 〜ない = ердөө (цөөн гэсэн өнгөтэй): 約350万人しか いません.",
      ),
      N("Japanese people often ask: 馬に 乗れますか, ゲルに 住んで いましたか, 冬は 寒くないですか. Prepare your answers!", "Японууд ихэвчлэн асуудаг: 馬に 乗れますか (морь унаж чадах уу), ゲルに 住んで いましたか (гэрт амьдарч байсан уу), 冬は 寒くないですか (өвөл хүйтэн биш үү). Хариултаа бэлдээрэй!"),
    ],
    [
      ["面積", "мэнсэки", "area", "газар нутгийн хэмжээ"],
      ["首都", "шюто", "capital", "нийслэл"],
      ["遊牧民", "юүбокүмин", "nomads", "нүүдэлчид"],
      ["草原", "соогэн", "grassland, steppe", "тал хээр"],
      ["育てる", "содатэрү", "to raise", "өсгөх"],
      ["〜しか〜ない", "шика … най", "only", "ердөө, зөвхөн"],
    ],
    [
      ["モンゴルの 面積は 日本の 約4倍です。", "монгору но мэнсэки ва нихон но якү ёнбай дэсү.", "Монголын газар нутаг Японоос 4 дахин том."],
      ["祖父母は 今も 草原で 馬を 育てて います。", "софүбо ва има мо соогэн дэ үма о содатэтэ имасү.", "Өвөө эмээ маань одоо ч хээр талд адуу өсгөдөг."],
      ["財布に 千円しか ない。", "сайфү ни сэн эн шика най.", "Түрийвчинд ердөө мянган иен байна."],
    ],
    [
      ["Mongolia is about … times Japan's area.", "Монгол Японоос… дахин том.", ["4", "2", "10", "half"], 0],
      ["〜しか いません means…", "〜しか いません гэдэг нь…", ["there are only …", "there are many …", "there are no …", "there were …"], 0],
      ["遊牧民 are…", "遊牧民 бол…", ["nomads", "farmers in cities", "fishermen", "monks"], 0],
      ["育てる means…", "育てる гэдэг нь…", ["to raise", "to ride", "to sell", "to eat"], 0],
    ],
  ),
  L(
    "jb1-sumo-and-mongolia",
    ["Sumo and Mongolian wrestlers", "Сүмо ба монгол бөхчүүд"],
    ["From Kyokushūzan to today's champions.", "Кёкүшюүзангаас өнөөгийн аваргууд хүртэл."],
    15,
    [
      T(
        "Mongolians in sumo",
        "Сүмо дахь монголчууд",
        "In 1992 six young Mongolians joined sumo stables. One of them, 旭鷲山 (Kyokushūzan), became the first Mongolian in the top division. Since then Mongolians have dominated: 朝青龍 (Asashōryū), 白鵬 (Hakuhō — 45 tournament wins, an all-time record), 日馬富士, 鶴竜, 照ノ富士 all became 横綱.\n\nSumo is close to Mongolian бөх: both come from ancient rituals and value strength and dignity. Differences: in sumo you lose if you step out of the ring (土俵) or touch the ground with anything but your feet.",
        "1992 онд зургаан монгол залуу сүмогийн өртөөнд элссэн. Тэдний нэг 旭鷲山 (Кёкүшюүзан) дээд зэрэглэлд орсон анхны монгол болсон. Түүнээс хойш монголчууд ноёрхсон: 朝青龍 (Асашёорюү), 白鵬 (Хакүхо — 45 удаа түрүүлсэн, бүх цаг үеийн дээд амжилт), 日馬富士, 鶴竜, 照ノ富士 бүгд ёкозүна болсон.\n\nСүмо монгол бөхтэй ойр: хоёулаа эртний зан үйлээс гаралтай, хүч чадал, нэр хүндийг эрхэмлэдэг. Ялгаа: сүмод тойргоос (土俵) гарах эсвэл хөлөөс өөр биеийн хэсгээр газар хүрвэл ялагдана.",
      ),
      N("Sumo terms: 力士 (wrestler), 部屋 (stable), 場所 (tournament), 優勝 (championship), 番付 (ranking list).", "Сүмогийн нэр томьёо: 力士 (бөх), 部屋 (өртөө), 場所 (тэмцээн), 優勝 (түрүү), 番付 (зэрэглэлийн жагсаалт)."),
    ],
    [
      ["力士", "рикиши", "sumo wrestler", "сүмочин"],
      ["横綱", "ёкозүна", "grand champion", "ёкозүна, аварга"],
      ["優勝", "юүшёо", "championship win", "түрүү"],
      ["土俵", "дохёо", "sumo ring", "сүмогийн талбай"],
      ["部屋", "хэя", "stable (sumo)", "өртөө (сүмо)"],
      ["記録", "кирокү", "record", "амжилт, тэмдэглэл"],
    ],
    [
      ["白鵬は 45回 優勝しました。", "хакүхоо ва ёнжюүгокай юүшёо шимашита.", "Хакүхо 45 удаа түрүүлсэн."],
      ["土俵の 外に 出ると、負けです。", "дохёо но сото ни дэрү то, макэ дэсү.", "Тойргоос гарвал ялагдана."],
      ["モンゴルの 相撲は ブフと 言います。", "монгору но сүмоо ва бүхү то иимасү.", "Монгол бөхийг «бөх» гэдэг."],
    ],
    [
      ["The first Mongolian in sumo's top division was…", "Сүмогийн дээд зэрэглэлд орсон анхны монгол бол…", ["Kyokushūzan", "Hakuhō", "Asashōryū", "Terunofuji"], 0],
      ["Hakuhō won … tournaments.", "Хакүхо… удаа түрүүлсэн.", ["45", "10", "25", "100"], 0],
      ["In sumo you lose if you…", "Сүмод… бол ялагдана", ["step out of the ring", "push", "grab the belt", "bow"], 0],
      ["優勝 means…", "優勝 гэдэг нь…", ["winning the championship", "losing", "a draw", "retirement"], 0],
    ],
  ),
  L(
    "jb1-japan-mongolia-relations",
    ["Japan–Mongolia relations", "Япон-Монголын харилцаа"],
    ["History, aid and friendship.", "Түүх, тусламж, найрамдал."],
    15,
    [
      T(
        "A short history",
        "Товч түүх",
        "• 13th century: the Mongol invasions of Japan (元寇, 1274 and 1281) — the “kamikaze” storms.\n• 1939: the battle of Khalkhyn Gol (ノモンハン事件) between Japan and Soviet–Mongolian forces.\n• 1972: diplomatic relations established.\n• 1990s–: Japan became Mongolia's largest aid donor after democratisation. Japan helped build roads, schools, the new Chinggis Khaan airport (2021) and the Sun Bridge (太陽橋) in Ulaanbaatar.\n• 2016: the Japan–Mongolia Economic Partnership Agreement (EPA) took effect.",
        "• XIII зуун: Монголын Япон руу хийсэн довтолгоо (元寇, 1274, 1281) — «камикадзэ» шуурга.\n• 1939: Халх голын тулалдаан (ノモンハン事件) Япон ба Зөвлөлт-Монголын цэргийн хооронд.\n• 1972: дипломат харилцаа тогтоосон.\n• 1990-ээд оноос: ардчилсны дараа Япон Монголд хамгийн их тусламж үзүүлэгч болсон. Зам, сургууль, шинэ Чингис хаан нисэх онгоцны буудал (2021), Улаанбаатар дахь Наран гүүр (太陽橋)-ийг барихад тусалсан.\n• 2016: Япон-Монголын Эдийн засгийн түншлэлийн хэлэлцээр (EPA) хүчин төгөлдөр болсон.",
      ),
      N("Mongolia sent large donations to Japan after the 2011 earthquake — many Japanese still remember this kindness.", "2011 оны газар хөдлөлтийн дараа Монгол Японд их хэмжээний хандив илгээсэн — олон япон хүн энэ сайн санааг одоо ч санадаг."),
    ],
    [
      ["外交", "гайкоо", "diplomacy", "дипломат харилцаа"],
      ["援助", "энжё", "aid", "тусламж"],
      ["空港", "күүкоо", "airport", "нисэх онгоцны буудал"],
      ["協定", "кёотэй", "agreement", "хэлэлцээр"],
      ["友好", "юүкоо", "friendship (between nations)", "найрамдал"],
      ["寄付", "кифү", "donation", "хандив"],
    ],
    [
      ["日本と モンゴルは 1972年に 外交関係を 結びました。", "нихон то монгору ва сэн кюүхякү нанажюү ни нэн ни гайкоо канкэй о мүсүбимашита.", "Япон, Монгол 1972 онд дипломат харилцаа тогтоосон."],
      ["新しい 空港は 日本の 援助で 建てられました。", "атарашии күүкоо ва нихон но энжё дэ татэрарэмашита.", "Шинэ нисэх онгоцны буудлыг Японы тусламжаар барьсан."],
      ["両国の 友好が これからも 続く ことを 願って います。", "рёококү но юүкоо га корэ кара мо цүзүкү кото о нэгаттэ имасү.", "Хоёр улсын найрамдал цаашид ч үргэлжлэхийг хүсэж байна."],
    ],
    [
      ["Japan and Mongolia established relations in…", "Япон, Монгол… онд харилцаа тогтоосон", ["1972", "1990", "1945", "2016"], 0],
      ["ノモンハン事件 is the Japanese name for…", "ノモンハン事件 бол… -ын японы нэр", ["the battle of Khalkhyn Gol", "the Mongol invasions", "Naadam", "the EPA"], 0],
      ["援助 means…", "援助 гэдэг нь…", ["aid", "war", "trade", "travel"], 0],
      ["The new Chinggis Khaan airport opened in…", "Шинэ Чингис хаан нисэх онгоцны буудал… онд нээгдсэн", ["2021", "1992", "2005", "2030"], 0],
    ],
  ),
  L(
    "jb1-guiding-japanese-tourists",
    ["Guiding Japanese tourists in Mongolia", "Японы жуулчдыг Монголд хөтлөх"],
    ["Polite guide language and useful explanations.", "Хөтөчийн эелдэг хэл ба хэрэгтэй тайлбар."],
    15,
    [
      T(
        "Guide phrases",
        "Хөтөчийн хэллэг",
        "• 皆様、ようこそ モンゴルへ お越しくださいました — Everyone, welcome to Mongolia.\n• 本日の ガイドを 務めます バトと 申します — I'm Bat, your guide today.\n• 右手に 見えますのが チンギス・ハーン像で ございます — On your right you can see the Chinggis Khaan statue.\n• 集合時間は 2時で ございます。遅れない ように お願いします — Meeting time is 2:00. Please don't be late.\n• お手洗いは あちらです — The toilets are over there.\n• 何か ご質問は ございますか — Do you have any questions?",
        "• 皆様、ようこそ モンゴルへ お越しくださいました — Эрхэм зочид, Монголд тавтай морил.\n• 本日の ガイドを 務めます バトと 申します — Өнөөдрийн хөтөч Бат байна.\n• 右手に 見えますのが チンギス・ハーン像で ございます — Баруун талд харагдаж буй нь Чингис хааны хөшөө.\n• 集合時間は 2時で ございます。遅れない ように お願いします — Цуглах цаг 2 цаг. Хоцрохгүй байхыг хүсье.\n• お手洗いは あちらです — Бие засах газар тэнд.\n• 何か ご質問は ございますか — Асуулт байна уу?",
      ),
      T(
        "Explaining customs",
        "Ёс заншил тайлбарлах",
        "• ゲルに 入る ときは、敷居を 踏まないで ください (Please don't step on the threshold when entering a ger).\n• 時計回りに 進んで ください (Please move clockwise, following the sun).\n• 馬乳酒は 右手で 受け取って ください (Please receive airag with your right hand).\n• オボーの 周りを 3回 回ります (We walk around the ovoo three times).\nJapanese tourists love details — they will ask why. Prepare: 〜からです / 〜と 言われて います (it is said that…).",
        "• ゲルに 入る ときは、敷居を 踏まないで ください (Гэрт орохдоо босгоор бүү гишгээрэй).\n• 時計回りに 進んで ください (Нарны зүг рүү явна уу — японоор 時計回り, цагийн зүүний дагуу).\n• 馬乳酒は 右手で 受け取って ください (Айргийг баруун гараараа аваарай).\n• オボーの 周りを 3回 回ります (Овоог гурав тойрно).\nЯпон жуулчид нарийн зүйлд дуртай — яагаад гэж асууна. Бэлд: 〜からです / 〜と 言われて います (… гэж ярьдаг).",
      ),
    ],
    [
      ["皆様", "минасама", "everyone (polite)", "эрхэм зочид, та бүхэн"],
      ["集合", "шюүгоо", "gathering, meeting up", "цуглах"],
      ["敷居", "шикии", "threshold", "босго"],
      ["時計回り", "токэй мавари", "clockwise", "цагийн зүүний дагуу"],
      ["馬乳酒", "банюүшю", "airag (fermented mare's milk)", "айраг"],
      ["像", "зоо", "statue", "хөшөө"],
    ],
    [
      ["皆様、ようこそ モンゴルへ。", "минасама, ёокосо монгору э.", "Эрхэм зочид, Монголд тавтай морил."],
      ["ゲルの 敷居は 踏まないで ください。", "гэру но шикии ва фүманайдэ күдасай.", "Гэрийн босгоор бүү гишгээрэй."],
      ["集合時間に 遅れない ように お願いします。", "шюүгоо жикан ни окүрэнай ёо ни онэгайшимасү.", "Цуглах цагт хоцрохгүй байхыг хүсье."],
    ],
    [
      ["In a ger you shouldn't…", "Гэрт… болохгүй", ["step on the threshold", "sit down", "drink tea", "take photos outside"], 0],
      ["時計回り means…", "時計回り гэдэг нь…", ["clockwise", "anticlockwise", "straight", "backwards"], 0],
      ["集合時間 is…", "集合時間 бол…", ["meeting time", "departure gate", "lunch time", "free time"], 0],
      ["何か ご質問は ございますか means…", "何か ご質問は ございますか гэдэг нь…", ["do you have any questions?", "are you tired?", "where are you from?", "shall we eat?"], 0],
    ],
  ),
  L(
    "jb1-speech-about-mongolia",
    ["A short speech about Mongolia", "Монголын тухай богино илтгэл"],
    ["Structuring a 3-minute speech.", "3 минутын илтгэлийн бүтэц."],
    15,
    [
      T(
        "Structure and connectors",
        "Бүтэц ба холбоос үгс",
        "Opening: 皆さん、こんにちは。今日は 〜に ついて お話しします.\nBody: まず (first), 次に (next), それから / また (also), 例えば (for example), 一方 (on the other hand), つまり (in other words).\nClosing: 最後に (finally), 以上で 発表を 終わります。ご清聴 ありがとうございました (Thank you for listening).",
        "Эхлэл: 皆さん、こんにちは。今日は 〜に ついて お話しします (Сайн байцгаана уу. Өнөөдөр … -ын тухай ярья).\nҮндсэн хэсэг: まず (эхлээд), 次に (дараа нь), それから / また (мөн), 例えば (жишээ нь), 一方 (нөгөө талаар), つまり (өөрөөр хэлбэл).\nТөгсгөл: 最後に (эцэст нь), 以上で 発表を 終わります。ご清聴 ありがとうございました (Илтгэлээ дуусгая. Анхааралтай сонссонд баярлалаа).",
      ),
      T(
        "Model speech: Naadam",
        "Жишээ илтгэл: Наадам",
        "皆さん、こんにちは。今日は モンゴルの ナーダムに ついて お話しします。\nまず、ナーダムは 毎年 7月11日から 行われる モンゴル最大の お祭りです。\n次に、ナーダムでは 3つの 競技が あります。相撲、競馬、弓です。例えば、競馬では 5歳から 12歳ぐらいの 子どもが 馬に 乗って、30キロ近く 走ります。\n一方、最近は 都会の 若者も ナーダムを 楽しんで います。\n最後に、皆さんも ぜひ 一度 夏の モンゴルに 来て ください。以上で 発表を 終わります。ご清聴 ありがとうございました。",
        "皆さん、こんにちは。今日は モンゴルの ナーダムに ついて お話しします。\nまず、ナーダムは 毎年 7月11日から 行われる モンゴル最大の お祭りです。\n次に、ナーダムでは 3つの 競技が あります。相撲、競馬、弓です。例えば、競馬では 5歳から 12歳ぐらいの 子どもが 馬に 乗って、30キロ近く 走ります。\n一方、最近は 都会の 若者も ナーダムを 楽しんで います。\n最後に、皆さんも ぜひ 一度 夏の モンゴルに 来て ください。以上で 発表を 終わります。ご清聴 ありがとうございました。\n(Сайн байцгаана уу. Өнөөдөр Монголын Наадмын тухай ярья. Эхлээд, Наадам бол жил бүр 7-р сарын 11-нээс болдог Монголын хамгийн том баяр. Дараа нь, Наадамд гурван төрөл бий: бөх, морин уралдаан, сур харваа. Жишээ нь, морин уралдаанд 5-12 насны хүүхдүүд морь унаж 30 орчим км давхидаг. Нөгөө талаар, сүүлийн үед хотын залуучууд ч Наадмыг таашааж байна. Эцэст нь, та бүхэн нэг удаа зуны Монголд ирээрэй. Илтгэлээ дуусгая. Анхааралтай сонссонд баярлалаа.)",
      ),
    ],
    [
      ["発表", "хаппёо", "presentation", "илтгэл"],
      ["まず", "мазү", "first", "эхлээд"],
      ["例えば", "татоэба", "for example", "жишээ нь"],
      ["一方", "иппоо", "on the other hand", "нөгөө талаар"],
      ["競技", "кёоги", "competition, event", "тэмцээний төрөл"],
      ["ご清聴", "госэйчёо", "your kind attention", "анхааралтай сонсох"],
    ],
    [
      ["今日は ナーダムに ついて お話しします。", "кёо ва наадаму ни цүитэ оханаши шимасү.", "Өнөөдөр Наадмын тухай ярья."],
      ["例えば、競馬では 子どもが 馬に 乗ります。", "татоэба, кэйба дэ ва кодомо га үма ни норимасү.", "Жишээ нь, морин уралдаанд хүүхдүүд морь унадаг."],
      ["ご清聴 ありがとうございました。", "госэйчёо аригатоо гозаймашита.", "Анхааралтай сонссонд баярлалаа."],
    ],
    [
      ["The three Naadam sports are…", "Наадмын гурван төрөл…", ["wrestling, horse racing, archery", "sumo, judo, karate", "running, swimming, cycling", "chess, music, dance"], 0],
      ["一方 means…", "一方 гэдэг нь…", ["on the other hand", "for example", "finally", "first"], 0],
      ["A speech usually ends with…", "Илтгэл ихэвчлэн… төгсдөг", ["ご清聴 ありがとうございました", "いただきます", "お先に 失礼します", "おやすみなさい"], 0],
      ["Naadam starts on…", "Наадам… эхэлдэг", ["11 July", "1 January", "1 May", "Tsagaan Sar"], 0],
    ],
  ),
];

export const japaneseB1Part4: Module[] = [
  mod(7, "media-and-society", bi("Media and society", "Хэвлэл мэдээлэл ба нийгэм"), bi("Easy news, disasters, social issues, social media and the environment.", "Хялбар мэдээ, гамшиг, нийгмийн асуудал, сошиал сүлжээ, байгаль орчин."), m7),
  mod(8, "japan-and-mongolia", bi("Japan and Mongolia", "Япон ба Монгол"), bi("Explaining Mongolia, sumo, relations between the countries, guiding tourists and a speech.", "Монголыг тайлбарлах, сүмо, хоёр орны харилцаа, жуулчин хөтлөх, илтгэл."), m8),
];
