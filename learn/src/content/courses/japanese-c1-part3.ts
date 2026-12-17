import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Advanced C1 (about JLPT N1), modules 5–6, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 5: History and memory ───────────── */

const m5 = [
  L(
    "jc1-meiji-restoration",
    ["The Meiji Restoration", "Мэйжийн сэргэлт"],
    ["How Japan modernised in one generation.", "Япон нэг үеийн дотор хэрхэн шинэчлэгдсэн бэ."],
    17,
    [
      T(
        "From samurai to industrial state",
        "Самурайгаас аж үйлдвэрийн улс руу",
        "In 1853 American 黒船 (black ships) under Commodore Perry forced Japan to open after two centuries of 鎖国 (national seclusion). In 1868 the 明治維新 (Meiji Restoration) ended the Tokugawa shogunate and returned power to the emperor.\n\nSlogans of the era: 文明開化 (civilisation and enlightenment), 富国強兵 (rich country, strong army), 殖産興業 (promote industry). The government abolished the samurai class, built railways, introduced compulsory schooling and a constitution (1889) and sent students abroad. Thinkers like 福沢諭吉 (Fukuzawa Yukichi, on the ¥10,000 note until 2024) promoted Western learning.",
        "1853 онд коммодор Перригийн удирдсан Америкийн 黒船 (хар хөлөг онгоцууд) хоёр зуун жилийн 鎖国 (улсаа хаах бодлого)-ын дараа Японыг нээлттэй болгохыг шаардсан. 1868 онд 明治維新 (Мэйжийн сэргэлт) Токугава шогунатыг төгсгөж, эрх мэдлийг эзэн хаанд буцаасан.\n\nТухайн үеийн уриа: 文明開化 (соёл иргэншил, гэгээрэл), 富国強兵 (баян улс, хүчирхэг арми), 殖産興業 (аж үйлдвэрийг хөгжүүлэх). Засгийн газар самурай ангийг устгаж, төмөр зам барьж, албан журмын боловсрол, үндсэн хууль (1889) нэвтрүүлж, оюутнуудыг гадаадад илгээсэн. 福沢諭吉 (Фүкүзава Юкичи, 2024 он хүртэл 10,000 иенийн дэвсгэрт дээр байсан) зэрэг сэтгэгчид барууны мэдлэгийг дэлгэрүүлсэн.",
      ),
    ],
    [
      ["鎖国", "сакокү", "national seclusion", "улсаа хаах бодлого"],
      ["明治維新", "мэйжи ишин", "Meiji Restoration", "Мэйжийн сэргэлт"],
      ["近代化", "киндайка", "modernisation", "шинэчлэл"],
      ["富国強兵", "фүкокү кёохэй", "rich country, strong army", "баян улс, хүчирхэг арми"],
      ["廃止", "хайши", "abolition", "устгах, халах"],
      ["導入", "доонюү", "introduction (of a system)", "нэвтрүүлэх"],
    ],
    [
      ["明治維新に よって 武士の 身分は 廃止された。", "мэйжи ишин ни ёттэ бүши но мибүн ва хайши сарэта.", "Мэйжийн сэргэлтээр самурай анги устгагдсан."],
      ["日本は わずか 数十年で 近代化を 成し遂げた。", "нихон ва вазүка сүүжюүнэн дэ киндайка о нашитогэта.", "Япон хэдхэн арван жилийн дотор шинэчлэлийг амжилттай хийсэн."],
      ["政府は 西洋の 制度を 積極的に 導入した。", "сэйфү ва сэйёо но сэйдо о сэккёкүтэки ни доонюү шита.", "Засгийн газар барууны тогтолцоог идэвхтэй нэвтрүүлсэн."],
    ],
    [
      ["The Meiji Restoration took place in…", "Мэйжийн сэргэлт… онд болсон", ["1868", "1853", "1600", "1945"], 0],
      ["鎖国 means…", "鎖国 гэдэг нь…", ["national seclusion", "national defence", "modernisation", "war"], 0],
      ["富国強兵 means…", "富国強兵 гэдэг нь…", ["rich country, strong army", "civilisation and enlightenment", "promote industry", "respect the emperor"], 0],
      ["〜に よって in the first example means…", "Эхний жишээн дэх 〜に よって нь…", ["by / through", "for", "despite", "according to rumour"], 0],
    ],
  ),
  L(
    "jc1-war-and-postwar",
    ["War and the postwar era", "Дайн ба дайны дараах үе"],
    ["Talking about difficult history with care.", "Хүнд түүхийн тухай болгоомжтой ярих."],
    18,
    [
      T(
        "1931–1952",
        "1931–1952 он",
        "From the 1931 Manchurian Incident Japan expanded into China, and in 1937 full war began; in 1941 the Pacific War started with Pearl Harbor. The war ended on 15 August 1945 (終戦記念日) after the atomic bombings of 広島 (6 August) and 長崎 (9 August). The war brought enormous suffering to Japan's neighbours and to Japanese people.\n\nUnder the Allied 占領 (occupation, 1945–52) Japan was demilitarised and democratised: a new constitution, land reform and women's suffrage. 歴史認識 (how the war is remembered) is still a sensitive diplomatic topic.\n\nLanguage for careful discussion: 〜と される (it is said / considered), 〜と いう 見方も ある (there is also the view that…), 諸説 ある (there are various theories).",
        "1931 оны Манжийн хэргээс Япон Хятад руу тэлж, 1937 онд бүрэн хэмжээний дайн эхэлсэн; 1941 онд Перл-Харбороор Номхон далайн дайн эхэлсэн. 広島 (8-р сарын 6), 長崎 (8-р сарын 9)-д атомын бөмбөг хаясны дараа 1945 оны 8-р сарын 15-нд (終戦記念日) дайн дууссан. Дайн Японы хөршүүд болон японы ард түмэнд асар их зовлон авчирсан.\n\nХолбоотны 占領 (эзлэн түрэмгийлэл, 1945–52)-ийн үед Японыг цэрэггүйжүүлж, ардчилсан: шинэ үндсэн хууль, газрын шинэчлэл, эмэгтэйчүүдийн сонгох эрх. 歴史認識 (дайныг хэрхэн дурсах) нь одоо ч эмзэг дипломат сэдэв.\n\nБолгоомжтой ярих хэл: 〜と される (… гэж үздэг), 〜と いう 見方も ある (… гэсэн үзэл ч бий), 諸説 ある (янз бүрийн онол бий).",
      ),
      N("Mongolia fought Japan twice: at Khalkhin Gol (ノモンハン事件, 1939) and in August 1945, when Mongolian and Soviet forces entered Manchuria. Japanese textbooks call Khalkhin Gol the Nomonhan Incident.", "Монгол Японтой хоёр удаа тулалдсан: Халх голд (ノモンハン事件, 1939) болон 1945 оны 8-р сард Монгол, Зөвлөлтийн цэрэг Манжуур руу орсон. Японы сурах бичигт Халх голын байлдааныг «Номонханы хэрэг» гэдэг."),
    ],
    [
      ["戦争", "сэнсоо", "war", "дайн"],
      ["終戦", "шюүсэн", "end of the war", "дайн дуусах"],
      ["原爆", "гэнбакү", "atomic bomb", "атомын бөмбөг"],
      ["占領", "сэнрёо", "occupation", "эзлэн түрэмгийлэл"],
      ["犠牲者", "гисэйша", "victims", "хохирогчид"],
      ["諸説", "шосэцү", "various theories", "янз бүрийн онол"],
    ],
    [
      ["広島に 原爆が 投下されたのは 1945年8月6日で ある。", "хирошима ни гэнбакү га тоока сарэта но ва сэн кюүхякү ёнжюү гонэн хачигацү мүика дэ арү.", "Хирошимад атомын бөмбөг хаясан нь 1945 оны 8-р сарын 6."],
      ["ノモンハン事件の 犠牲者数に ついては 諸説 ある。", "номонхан жикэн но гисэйша сүү ни цүитэ ва шосэцү арү.", "Халх голын байлдааны хохирогчдын тооны талаар янз бүрийн үзэл бий."],
      ["戦後、日本は 平和国家と して 歩んで きた。", "сэнго, нихон ва хэйва кокка то шитэ аюндэ кита.", "Дайны дараа Япон энх тайванч улс болон хөгжиж ирсэн."],
    ],
    [
      ["Khalkhin Gol is called in Japanese…", "Халх голыг япон хэлээр…", ["ノモンハン事件", "満州事変", "日露戦争", "真珠湾"], 0],
      ["The war ended on…", "Дайн… -нд дууссан", ["15 August 1945", "6 August 1945", "7 December 1941", "1 January 1946"], 0],
      ["諸説 ある means…", "諸説 ある гэдэг нь…", ["there are various theories", "it is certain", "it is forbidden", "nobody knows"], 0],
      ["占領 refers here to…", "占領 энд… -ыг хэлнэ", ["the Allied occupation of Japan", "Japan's victory", "the Meiji era", "the Olympics"], 0],
    ],
  ),
  L(
    "jc1-japanese-in-mongolia",
    ["Japanese internees in Mongolia", "Монгол дахь японы олзлогдогсод"],
    ["A shared chapter of Ulaanbaatar's history.", "Улаанбаатарын түүхийн хамтын бүлэг."],
    16,
    [
      T(
        "Building Ulaanbaatar",
        "Улаанбаатарыг барьсан нь",
        "After 1945 about 12,000 Japanese prisoners of war (抑留者) were sent to Mongolia and worked there until 1947. They helped build key buildings in Ulaanbaatar, including parts of the government building, the National University and the State Opera and Ballet Theatre area around Sükhbaatar Square. Around 1,600 died from cold, hunger and hard labour.\n\nIn 2001 a memorial (慰霊碑) was built at Dambadarjaa on the edge of Ulaanbaatar; Japanese visitors and officials, including the Emperor and Empress on their 2024 state visit, have paid respects there. For many Japanese and Mongolians this history is a reason for reconciliation and friendship.",
        "1945 оноос хойш 12,000 орчим японы олзлогдогч (抑留者)-ийг Монголд илгээж, 1947 он хүртэл ажиллуулсан. Тэд Улаанбаатарын гол барилгууд, тухайлбал Засгийн газрын ордны зарим хэсэг, Үндэсний их сургууль, Сүхбаатарын талбайн орчмын Дуурь бүжгийн театрын барилгыг барихад оролцсон. 1,600 орчим нь хүйтэн, өлсгөлөн, хүнд хөдөлмөрөөс болж нас барсан.\n\n2001 онд Улаанбаатарын захад Дамбадаржаад дурсгалын хөшөө (慰霊碑) босгосон; японы зочид, албаны хүмүүс, тэр дундаа 2024 онд төрийн айлчлал хийсэн Эзэн хаан, хатан хүндэтгэл үзүүлсэн. Олон япон, монгол хүний хувьд энэ түүх эвлэрэл, нөхөрлөлийн шалтгаан болдог.",
      ),
      N("Figures vary between sources; when presenting numbers, say 約 (about) and cite your source — a C1 habit.", "Тоо баримт эх сурвалжаас хамаарч ялгаатай; тоо хэлэхдээ 約 (ойролцоогоор) гэж хэлээд эх сурвалжаа иш тат — C1 түвшний зуршил."),
    ],
    [
      ["抑留者", "ёкүрюүша", "internee, detained POW", "олзлогдогч"],
      ["強制労働", "кёосэй роодоо", "forced labour", "албадан хөдөлмөр"],
      ["慰霊碑", "ирэйхи", "memorial monument", "дурсгалын хөшөө"],
      ["和解", "вакай", "reconciliation", "эвлэрэл"],
      ["建設", "кэнсэцү", "construction", "барилга"],
      ["約", "якү", "about, approximately", "ойролцоогоор"],
    ],
    [
      ["約1万2千人の 日本人が モンゴルに 抑留された。", "якү ичиман нисэн нин но нихонжин га монгору ни ёкүрюү сарэта.", "Ойролцоогоор 12 мянган япон хүн Монголд олзлогдсон."],
      ["彼らは ウランバートルの 建設に 携わった。", "карэра ва ураанбаатору но кэнсэцү ни тадзүсаватта.", "Тэд Улаанбаатарын бүтээн байгуулалтад оролцсон."],
      ["この 歴史は 両国の 和解と 友好の 象徴と なって いる。", "коно рэкиши ва рёококү но вакай то юүкоо но шёочёо то наттэ ирү.", "Энэ түүх хоёр орны эвлэрэл, нөхөрлөлийн бэлгэдэл болжээ."],
    ],
    [
      ["Japanese internees worked in Mongolia until about…", "Японы олзлогдогсод Монголд… он хүртэл ажилласан", ["1947", "1939", "1960", "1990"], 0],
      ["The memorial near Ulaanbaatar is at…", "Улаанбаатарын ойролцоох дурсгалын хөшөө… -д байдаг", ["Dambadarjaa", "Zaisan", "Terelj", "Kharkhorin"], 0],
      ["慰霊碑 is…", "慰霊碑 бол…", ["a memorial monument", "a prison", "a temple bell", "a museum"], 0],
      ["When figures vary, a C1 speaker should…", "Тоо ялгаатай үед C1 түвшний хүн…", ["say 約 and cite the source", "pick the biggest number", "avoid numbers forever", "invent a figure"], 0],
    ],
  ),
  L(
    "jc1-economic-miracle-society",
    ["Postwar society and change", "Дайны дараах нийгэм ба өөрчлөлт"],
    ["From the “three sacred treasures” to an ageing society.", "«Гурван ариун эрдэнэ»-ээс хөгширч буй нийгэм хүртэл."],
    15,
    [
      T(
        "Social change in seventy years",
        "Далан жилийн нийгмийн өөрчлөлт",
        "In the late 1950s families longed for the 三種の神器 (three sacred treasures): a TV, a washing machine and a fridge. By the 1960s it was the 3C: car, cooler (air conditioner), colour TV. 一億総中流 (“a hundred million all middle class”) described the sense of equality.\n\nToday's keywords: 少子高齢化 (low birth rate and ageing), 格差社会 (unequal society), 非正規雇用 (non-regular employment), 地方の 過疎化 (rural depopulation), 外国人労働者 (foreign workers — including a growing number of Mongolians).\n\nUseful pattern for historical change: 〜を 境に (from … as a turning point), 〜に 伴い (along with), 〜を 経て (after going through).",
        "1950-аад оны сүүлээр гэр бүлүүд 三種の神器 (гурван ариун эрдэнэ): зурагт, угаалгын машин, хөргөгчийг хүсэн мөрөөддөг байв. 1960-аад онд энэ нь 3C болсон: машин, агааржуулагч, өнгөт зурагт. 一億総中流 («зуун сая хүн бүгд дундаж давхарга») нь тэгш байдлын мэдрэмжийг илэрхийлж байв.\n\nӨнөөгийн түлхүүр үгс: 少子高齢化 (төрөлт буурч, хөгшрөлт), 格差社会 (тэгш бус нийгэм), 非正規雇用 (түр ажил эрхлэлт), 地方の 過疎化 (орон нутгийн хүн ам цөөрөх), 外国人労働者 (гадаад ажилчид — монголчуудын тоо ч өсөж байна).\n\nТүүхэн өөрчлөлтийг илэрхийлэх хэв: 〜を 境に (… -ыг эргэлтийн цэг болгон), 〜に 伴い (… -тай зэрэгцэн), 〜を 経て (… -ыг даван туулж).",
      ),
    ],
    [
      ["少子高齢化", "шёоши коорэйка", "falling births and ageing", "төрөлт буурч хөгшрөх"],
      ["格差", "какүса", "gap, inequality", "ялгаа, тэгш бус байдал"],
      ["過疎化", "касока", "depopulation", "хүн ам цөөрөх"],
      ["〜を 境に", "о сакай ни", "from … as a turning point", "… -аас хойш эрс"],
      ["〜に 伴い", "ни томонай", "along with, as … changes", "… -тай зэрэгцэн"],
      ["〜を 経て", "о хэтэ", "after going through", "… -ыг даван туулж"],
    ],
    [
      ["バブル崩壊を 境に、日本の 雇用は 大きく 変わった。", "баббүрү хоокай о сакай ни, нихон но коёо ва оокикү каватта.", "Хөөс хагарснаас хойш Японы ажил эрхлэлт эрс өөрчлөгдсөн."],
      ["高齢化に 伴い、介護の 需要が 増えて いる。", "коорэйка ни томонай, кайго но жюёо га фуэтэ ирү.", "Хөгшрөлттэй зэрэгцэн асаргааны эрэлт өсөж байна."],
      ["長い 議論を 経て、法律が 成立した。", "нагай гирон о хэтэ, хоорицү га сэйрицү шита.", "Удаан хэлэлцүүлгийн дараа хууль батлагдсан."],
    ],
    [
      ["The 三種の神器 of the 1950s were…", "1950-аад оны 三種の神器 нь…", ["TV, washing machine, fridge", "car, cooler, colour TV", "sword, mirror, jewel only", "phone, PC, camera"], 0],
      ["〜を 境に means…", "〜を 境に гэдэг нь…", ["from … as a turning point", "along the border", "despite", "instead of"], 0],
      ["過疎化 means…", "過疎化 гэдэг нь…", ["depopulation", "overcrowding", "urbanisation", "ageing"], 0],
      ["〜を 経て means…", "〜を 経て гэдэг нь…", ["after going through", "before", "without", "because of"], 0],
    ],
  ),
  L(
    "jc1-history-essay",
    ["Writing about history", "Түүхийн тухай бичих"],
    ["A structured C1 essay on a historical topic.", "Түүхэн сэдвээр бүтэцтэй C1 эссэ."],
    16,
    [
      T(
        "Essay plan",
        "Эссэгийн төлөвлөгөө",
        "Topic example: 「日本と モンゴルの 関係史から 何を 学ぶべきか」 (What should we learn from the history of Japan–Mongolia relations?).\n1. 序論: background — from Khalkhin Gol and internment to diplomatic relations (1972) and ODA.\n2. 本論①: conflict and suffering — present facts neutrally (〜と される, 約).\n3. 本論②: reconciliation — memorials, exchange, aid, sumo wrestlers (朝青龍, 白鵬).\n4. 本論③: counterpoint — risks of forgetting (風化) and one-sided narratives.\n5. 結論: lessons — 歴史を 直視する (face history squarely), 相互理解.\n\nUse である style, avoid emotional words, distinguish 事実 (fact) from 解釈 (interpretation).",
        "Сэдвийн жишээ: 「日本と モンゴルの 関係史から 何を 学ぶべきか」 (Япон-Монголын харилцааны түүхээс бид юу сурах ёстой вэ?).\n1. 序論: суурь — Халх гол, олзлогдлоос дипломат харилцаа (1972), ODA хүртэл.\n2. 本論①: мөргөлдөөн, зовлон — баримтыг төвийг сахисан байдлаар (〜と される, 約).\n3. 本論②: эвлэрэл — дурсгалын хөшөө, солилцоо, тусламж, сумогийн бөхчүүд (朝青龍, 白鵬).\n4. 本論③: эсрэг үзэл — мартагдах (風化), нэг талыг барьсан өгүүлэмжийн эрсдэл.\n5. 結論: сургамж — 歴史を 直視する (түүхийг шулуухан харах), 相互理解 (харилцан ойлголцол).\n\nである хэв маяг хэрэглэ, сэтгэл хөдлөлийн үг бүү хэрэглэ, 事実 (баримт)-ыг 解釈 (тайлбар)-аас ялга.",
      ),
    ],
    [
      ["国交", "коккоо", "diplomatic relations", "дипломат харилцаа"],
      ["風化", "фүүка", "fading from memory", "мартагдах"],
      ["直視", "чокүши", "facing squarely", "шулуухан харах"],
      ["事実", "жижицү", "fact", "баримт"],
      ["解釈", "кайшякү", "interpretation", "тайлбар"],
      ["相互理解", "соого рикай", "mutual understanding", "харилцан ойлголцол"],
    ],
    [
      ["日本と モンゴルは 1972年に 国交を 樹立した。", "нихон то монгору ва сэн кюүхякү нанажюү нинэн ни коккоо о жюрицү шита.", "Япон, Монгол 1972 онд дипломат харилцаа тогтоосон."],
      ["戦争の 記憶の 風化が 懸念されて いる。", "сэнсоо но киокү но фүүка га кэнэн сарэтэ ирү.", "Дайны дурсамж мартагдах вий гэж санаа зовж байна."],
      ["事実と 解釈を 区別して 論じる 必要が ある。", "жижицү то кайшякү о күбэцү шитэ ронжирү хицүё га арү.", "Баримт, тайлбарыг ялгаж хэлэлцэх шаардлагатай."],
    ],
    [
      ["Japan and Mongolia established relations in…", "Япон, Монгол… онд дипломат харилцаа тогтоосон", ["1972", "1945", "1990", "1961"], 0],
      ["風化 in this context means…", "Энэ утгаараа 風化 гэдэг нь…", ["fading from memory", "weathering of rocks only", "wind power", "a storm"], 0],
      ["A good history essay should separate…", "Сайн түүхийн эссэ… -ыг ялгах ёстой", ["fact and interpretation", "kanji and kana", "past and future tense", "names and dates"], 0],
      ["直視する means…", "直視する гэдэг нь…", ["to face squarely", "to ignore", "to rewrite", "to forget"], 0],
    ],
  ),
];

/* ───────────── Module 6: Classical literature, an introduction ───────────── */

const m6 = [
  L(
    "jc1-kobun-basics",
    ["Classical Japanese: first steps", "Сонгодог япон хэл: эхний алхам"],
    ["Old kana spelling and key classical endings.", "Хуучин кана бичлэг ба сонгодог гол нөхцөлүүд."],
    17,
    [
      T(
        "古文 at a glance",
        "古文-ийн товч",
        "古文 (classical Japanese) is studied in every Japanese high school. Two first hurdles:\n\n1. 歴史的仮名遣い (historical kana spelling): は・ひ・ふ・へ・ほ inside a word are read わ・い・う・え・お. いふ → いう (say), おもふ → おもう (think), けふ → きょう (today). ゐ and ゑ are read い and え.\n\n2. Key endings (助動詞):\n• 〜けり — past / “it is said that” (narrative past)\n• 〜き — past (personal experience)\n• 〜ず — not\n• 〜む — will / shall\n• 〜べし — should, must (still alive in modern べき)\n• 〜なり — is (≈ である)\n\nMany modern set phrases keep classical grammar: 言わずもがな, 少なからず, あるべき姿.",
        "古文 (сонгодог япон хэл)-ийг Японы ахлах сургууль бүрт заадаг. Эхний хоёр бэрхшээл:\n\n1. 歴史的仮名遣い (түүхэн кана бичлэг): үгийн дундах は・ひ・ふ・へ・ほ-г わ・い・う・え・お гэж уншина. いふ → いう (хэлэх), おもふ → おもう (бодох), けふ → きょう (өнөөдөр). ゐ, ゑ-г い, え гэж уншина.\n\n2. Гол нөхцөлүүд (助動詞):\n• 〜けり — өнгөрсөн / «… гэдэг» (өгүүлэмжийн өнгөрсөн)\n• 〜き — өнгөрсөн (өөрийн туршлага)\n• 〜ず — үгүйсгэл\n• 〜む — … болно / … ая\n• 〜べし — … ёстой (орчин үеийн べき-д амьд хэвээр)\n• 〜なり — … юм (≈ である)\n\nОрчин үеийн олон тогтсон хэллэг сонгодог дүрмийг хадгалсан: 言わずもがな (хэлэх ч хэрэггүй), 少なからず (нэлээд), あるべき姿 (байх ёстой төрх).",
      ),
    ],
    [
      ["古文", "кобүн", "classical Japanese", "сонгодог япон хэл"],
      ["仮名遣い", "канадзүкай", "kana spelling", "кана бичлэг"],
      ["けり", "кэри", "narrative past ending", "өгүүлэмжийн өнгөрсөн"],
      ["ず", "зү", "negative ending", "үгүйсгэх нөхцөл"],
      ["べし", "бэши", "should, must", "… ёстой"],
      ["少なからず", "сүкүнакаразү", "not a little, considerably", "нэлээд, багагүй"],
    ],
    [
      ["今は 昔、竹取の 翁と いふ ものありけり。", "има ва мүкаши, такэтори но окина то иү моно арикэри.", "Эрт урьд цагт хулс түүгч өвгөн гэгч нэгэн байжээ. (Такэтори моногатари)"],
      ["「いふ」は 「いう」と 読む。", "иү ва иү то ёмү.", "«いふ»-г «いう» гэж уншина."],
      ["その 言葉に 少なからず 驚いた。", "соно котоба ни сүкүнакаразү одороита.", "Тэр үгэнд нэлээд гайхсан."],
    ],
    [
      ["おもふ is read…", "おもふ-г… гэж уншина", ["おもう", "おもふ", "おもぶ", "おもお"], 0],
      ["〜けり is…", "〜けり бол…", ["a narrative past ending", "a future ending", "a question particle", "a negative"], 0],
      ["Modern べき comes from classical…", "Орчин үеийн べき нь сонгодог… -аас гаралтай", ["べし", "けり", "ず", "なり"], 0],
      ["少なからず means…", "少なからず гэдэг нь…", ["considerably", "not at all", "a little", "rarely"], 0],
    ],
  ),
  L(
    "jc1-heian-women-writers",
    ["The Pillow Book and Heian women writers", "«Дэрний дэвтэр» ба Хэйаны эмэгтэй зохиолчид"],
    ["Sei Shōnagon's eye for beauty.", "Сэй Шёонагоны гоо сайхныг олж харах чадвар."],
    16,
    [
      T(
        "枕草子",
        "Макүра но сооши",
        "Around the year 1000, court lady 清少納言 (Sei Shōnagon) wrote 枕草子 (The Pillow Book), a collection of lists, observations and anecdotes. Its opening is learned by every Japanese student:\n\n春は あけぼの。やうやう 白く なりゆく 山ぎは、すこし あかりて…\n(In spring, the dawn. As the edge of the mountains gradually turns white and grows a little light…)\n\nNotes: やうやう is read ようよう (gradually). The style is 随筆 (essay of free observation). Her rival 紫式部 wrote The Tale of Genji. Women wrote in kana, while men officially wrote in Chinese (漢文) — one reason Heian women created Japan's classic prose.",
        "1000 оны орчимд ордны хатагтай 清少納言 (Сэй Шёонагон) жагсаалт, ажиглалт, хууч ярианы цуглуулга болох 枕草子 («Дэрний дэвтэр»)-ийг бичсэн. Түүний эхлэлийг японы сурагч бүр цээжилдэг:\n\n春は あけぼの。やうやう 白く なりゆく 山ぎは、すこし あかりて…\n(Хавар бол үүр цайх үе. Уулын зах аажмаар цайж, бага зэрэг гэгээ орохуй…)\n\nТэмдэглэл: やうやう-г ようよう (аажмаар) гэж уншина. Хэв маяг нь 随筆 (чөлөөт ажиглалтын эссэ). Түүний өрсөлдөгч 紫式部 «Гэнжийн туужийг» бичсэн. Эмэгтэйчүүд канагаар, эрэгтэйчүүд албан ёсоор хятад хэлээр (漢文) бичдэг байсан — Хэйаны эмэгтэйчүүд Японы сонгодог зохиолыг бүтээсэн нэг шалтгаан энэ.",
      ),
    ],
    [
      ["随筆", "зүйхицү", "essay, free-form writing", "чөлөөт эссэ"],
      ["あけぼの", "акэбоно", "dawn", "үүр цайх"],
      ["やうやう", "ёоёо", "gradually (classical)", "аажмаар (сонгодог)"],
      ["宮廷", "кюүтэй", "imperial court", "эзэн хааны ордон"],
      ["女房", "ньёобоо", "court lady", "ордны хатагтай"],
      ["漢文", "канбүн", "classical Chinese writing", "сонгодог хятад бичиг"],
    ],
    [
      ["春は あけぼの。", "хару ва акэбоно.", "Хавар бол үүр цайх үе."],
      ["清少納言は 宮廷に 仕えた 女房で あった。", "сэй шёонагон ва кюүтэй ни цүкаэта ньёобоо дэ атта.", "Сэй Шёонагон ордонд үйлчилсэн хатагтай байсан."],
      ["枕草子は 日本 最古の 随筆の 一つと される。", "макүра но сооши ва нихон сайко но зүйхицү но хитоцү то сарэрү.", "«Дэрний дэвтэр»-ийг Японы хамгийн эртний эссэгийн нэг гэж үздэг."],
    ],
    [
      ["The Pillow Book was written by…", "«Дэрний дэвтэр»-ийг… бичсэн", ["Sei Shōnagon", "Murasaki Shikibu", "Bashō", "Kamo no Chōmei"], 0],
      ["Its opening says spring is best at…", "Эхлэлдээ хаврын хамгийн сайхан нь… гэдэг", ["dawn", "night", "noon", "evening"], 0],
      ["随筆 is…", "随筆 бол…", ["a free-form essay", "a poem", "a novel", "a diary only"], 0],
      ["Heian men officially wrote in…", "Хэйаны эрчүүд албан ёсоор… -ээр бичдэг байсан", ["classical Chinese", "kana", "romaji", "Sanskrit"], 0],
    ],
  ),
  L(
    "jc1-hojoki-tsurezuregusa",
    ["Hōjōki and Tsurezuregusa", "«Хоожёоки» ба «Цүрэзүрэгүса»"],
    ["Impermanence in medieval essays.", "Дундад зууны эссэ дэх мөнх бусын үзэл."],
    16,
    [
      T(
        "無常",
        "Мөнх бус",
        "Medieval Japan, shaken by wars, fires and famine, embraced the Buddhist idea of 無常 (impermanence).\n\n方丈記 (Hōjōki, 1212) by 鴨長明 opens:\nゆく 河の 流れは 絶えずして、しかも もとの 水に あらず。\n(The flowing river never stops, and yet the water is never the same.)\n\n徒然草 (Tsurezuregusa, c. 1330) by 吉田兼好 opens:\nつれづれなるままに、日暮らし、硯に 向かひて…\n(With nothing to do, I spend the whole day facing my inkstone…)\n\nKenkō praises imperfection and things that fade — an early voice of Japanese aesthetics. Grammar: 〜ずして = 〜ないで; あらず = ではない; 向かひて is read むかいて.",
        "Дайн, түймэр, өлсгөлөнд нэрвэгдсэн дундад зууны Япон буддын 無常 (мөнх бус)-ын үзлийг хүлээн авсан.\n\n鴨長明-ийн 方丈記 (Хоожёоки, 1212) ингэж эхэлдэг:\nゆく 河の 流れは 絶えずして、しかも もとの 水に あらず。\n(Урсах голын урсгал тасрахгүй ч, тэр нь урьдын ус биш.)\n\n吉田兼好-ийн 徒然草 (Цүрэзүрэгүса, 1330 орчим) ингэж эхэлдэг:\nつれづれなるままに、日暮らし、硯に 向かひて…\n(Хийх юмгүй уйдсандаа өдөржин бэхний чулуугаа харж суун…)\n\nКэнкоо төгс бус, бүдгэрч буй зүйлсийг магтдаг — японы гоо зүйн эртний дуу хоолой. Дүрэм: 〜ずして = 〜ないで; あらず = ではない; 向かひて-г むかいて гэж уншина.",
      ),
      N("Mongolian readers may know impermanence (мөнх бус) from Tibetan Buddhism — the same concept as 無常.", "Монгол уншигчид мөнх бусын үзлийг Төвдийн буддизмаас мэдэх байх — 無常-тэй ижил ойлголт."),
    ],
    [
      ["無常", "мүжёо", "impermanence", "мөнх бус"],
      ["絶えず", "таэзү", "unceasingly", "тасралтгүй"],
      ["流れ", "нагарэ", "flow, current", "урсгал"],
      ["硯", "сүзүри", "inkstone", "бэхний чулуу"],
      ["つれづれ", "цүрэзүрэ", "idleness, tedium", "уйтгар, хийх юмгүй"],
      ["隠者", "инжя", "hermit", "даяанч"],
    ],
    [
      ["ゆく 河の 流れは 絶えずして、しかも もとの 水に あらず。", "юкү кава но нагарэ ва таэзүшитэ, шикамо мото но мизү ни аразү.", "Урсах голын урсгал тасрахгүй ч тэр нь урьдын ус биш."],
      ["鴨長明は 小さな 庵で 隠者と して 暮らした。", "камо но чёомэй ва чиисана иори дэ инжя то шитэ күрашита.", "Камо но Чёомэй жижиг овоохойд даяанч болж амьдарсан."],
      ["無常観は 日本文学の 底流に ある。", "мүжёокан ва нихон бүнгакү но тэйрюү ни арү.", "Мөнх бусын үзэл японы уран зохиолын гүнд оршдог."],
    ],
    [
      ["方丈記 opens with the image of…", "方丈記… -ын дүрслэлээр эхэлдэг", ["a flowing river", "cherry blossoms", "the moon", "a battle"], 0],
      ["無常 means…", "無常 гэдэг нь…", ["impermanence", "eternity", "emptiness of the stomach", "loyalty"], 0],
      ["Tsurezuregusa was written by…", "Цүрэзүрэгүсаг… бичсэн", ["Yoshida Kenkō", "Kamo no Chōmei", "Sei Shōnagon", "Bashō"], 0],
      ["あらず means…", "あらず гэдэг нь…", ["is not", "exists", "will be", "was"], 0],
    ],
  ),
  L(
    "jc1-heike-monogatari",
    ["The Tale of the Heike", "«Хэйкэ моногатари»"],
    ["The war epic and its famous bell.", "Дайны тууль ба алдарт хонх."],
    16,
    [
      T(
        "祇園精舎の 鐘の 声",
        "Гионы хийдийн хонхны дуу",
        "平家物語 tells the rise and fall of the Taira (平家) clan in the Genpei War (1180–85). It was spread by blind monks (琵琶法師) singing to the biwa lute. Its opening:\n\n祇園精舎の 鐘の 声、諸行無常の 響き あり。\n沙羅双樹の 花の 色、盛者必衰の ことわりを あらはす。\nおごれる 人も 久しからず、ただ 春の 夜の 夢の ごとし。\n\n(The sound of the Gion temple bell echoes the impermanence of all things; the colour of the sal flowers reveals that the prosperous must decline. The proud do not last; they are like a dream on a spring night.)\n\nKey phrases: 諸行無常, 盛者必衰 (the prosperous must fall) — both still used today.",
        "平家物語 нь Гэнпэйн дайнд (1180–85) Тайра (平家) овгийн мандал, уналтыг өгүүлдэг. Үүнийг бива хөгжмөөр дуулдаг сохор лам нар (琵琶法師) түгээсэн. Эхлэл:\n\n祇園精舎の 鐘の 声、諸行無常の 響き あり。\n沙羅双樹の 花の 色、盛者必衰の ことわりを あらはす。\nおごれる 人も 久しからず、ただ 春の 夜の 夢の ごとし。\n\n(Гионы хийдийн хонхны дуу бүх юмсын мөнх бусыг цуурайтуулна; салын модны цэцгийн өнгө мандсан нь заавал доройтохын ёсыг харуулна. Бардам хүн ч удаан оршихгүй; хаврын шөнийн зүүд мэт.)\n\nТүлхүүр хэллэг: 諸行無常 (бүх юм мөнх бус), 盛者必衰 (мандсан нь заавал доройтоно) — хоёулаа өнөөдөр ч хэрэглэгддэг.",
      ),
    ],
    [
      ["諸行無常", "шогёо мүжёо", "all things are impermanent", "бүх юм мөнх бус"],
      ["盛者必衰", "жёоша хиссүй", "the prosperous must decline", "мандсан нь доройтоно"],
      ["琵琶法師", "бива хооши", "blind biwa-playing monk", "бива тоглогч сохор лам"],
      ["鐘", "канэ", "temple bell", "хонх"],
      ["おごる", "огорү", "to be proud, arrogant", "бардамнах"],
      ["ごとし", "готоши", "like, as (classical)", "… мэт (сонгодог)"],
    ],
    [
      ["祇園精舎の 鐘の 声、諸行無常の 響き あり。", "гион шёожя но канэ но коэ, шогёо мүжёо но хибики ари.", "Гионы хийдийн хонхны дуу бүх юмсын мөнх бусыг цуурайтуулна."],
      ["盛者必衰は 歴史の 教訓で ある。", "жёоша хиссүй ва рэкиши но кёокүн дэ арү.", "Мандсан нь доройтоно гэдэг бол түүхийн сургамж."],
      ["ただ 春の 夜の 夢の ごとし。", "тада хару но ёру но юмэ но готоши.", "Зөвхөн хаврын шөнийн зүүд мэт."],
    ],
    [
      ["The Heike tale was spread by…", "Хэйкэгийн туульсыг… түгээсэн", ["blind monks with the biwa", "court ladies", "samurai poets", "printed books"], 0],
      ["盛者必衰 means…", "盛者必衰 гэдэг нь…", ["the prosperous must decline", "the strong always win", "the bell rings", "spring is short"], 0],
      ["ごとし corresponds to modern…", "ごとし нь орчин үеийн… -тай дүйнэ", ["〜のようだ", "〜ない", "〜たい", "〜ば"], 0],
      ["The Genpei War ended in…", "Гэнпэйн дайн… онд дууссан", ["1185", "1600", "1868", "794"], 0],
    ],
  ),
  L(
    "jc1-basho-haiku",
    ["Bashō and the haiku", "Башёо ба хайку"],
    ["Reading haiku: kigo, kireji and the narrow road.", "Хайку унших: улирлын үг, тасалгын үг, «Умардын нарийн зам»."],
    16,
    [
      T(
        "Seventeen syllables",
        "Арван долоон үе",
        "A 俳句 has 5-7-5 morae, a 季語 (season word) and often a 切れ字 (cutting word) such as や, かな, けり.\n\n松尾芭蕉 (Matsuo Bashō, 1644–94):\n古池や 蛙 飛び込む 水の 音 (An old pond — a frog jumps in, the sound of water)\n閑かさや 岩に しみ入る 蝉の 声 (Stillness — sinking into the rocks, the cicadas' cry)\n\nIn 1689 Bashō walked north and wrote 奥の細道 (The Narrow Road to the Deep North), which opens: 月日は 百代の 過客にして… (The months and days are travellers of a hundred ages…).\n\n季語 examples: 蛙 (spring), 蝉 (summer), 月 (autumn), 雪 (winter).",
        "俳句 нь 5-7-5 мора, 季語 (улирлын үг), ихэвчлэн や, かな, けり зэрэг 切れ字 (тасалгын үг)-тэй.\n\n松尾芭蕉 (Мацүо Башёо, 1644–94):\n古池や 蛙 飛び込む 水の 音 (Хуучин цөөрөм — мэлхий үсрэн орох усны чимээ)\n閑かさや 岩に しみ入る 蝉の 声 (Нам гүм — хаданд шингэх царцааны дуу)\n\n1689 онд Башёо хойд зүг явганаар аялж, 奥の細道 («Умардын нарийн зам»)-ыг бичсэн; эхлэл нь: 月日は 百代の 過客にして… (Сар өдрүүд бол зуун үеийн аянчид…).\n\n季語-ийн жишээ: 蛙 (хавар), 蝉 (зун), 月 (намар), 雪 (өвөл).",
      ),
      N("Mongolian poetry uses head-rhyme (толгой холбох) and parallel lines; haiku instead relies on brevity and a single image — try writing one about the steppe.", "Монгол яруу найраг толгой холбох, зэрэгцээ мөрийг хэрэглэдэг; хайку харин товчлол, ганц дүрслэлд тулгуурладаг — талын тухай нэгийг бичээд үзээрэй."),
    ],
    [
      ["俳句", "хайкү", "haiku", "хайку"],
      ["季語", "киго", "season word", "улирлын үг"],
      ["切れ字", "кирэжи", "cutting word", "тасалгын үг"],
      ["蛙", "кавазү", "frog (poetic)", "мэлхий (яруу)"],
      ["蝉", "сэми", "cicada", "царцаа"],
      ["旅人", "табибито", "traveller", "аянчин"],
    ],
    [
      ["古池や 蛙 飛び込む 水の 音", "фүрүикэ я кавазү тобикомү мизү но ото", "Хуучин цөөрөм — мэлхий үсрэн орох усны чимээ."],
      ["この 句の 季語は 「蛙」で、季節は 春で ある。", "коно кү но киго ва кавазү дэ, кисэцү ва хару дэ арү.", "Энэ шүлгийн улирлын үг нь «мэлхий», улирал нь хавар."],
      ["芭蕉は 旅を しながら 句を 詠んだ。", "башёо ва таби о шинагара кү о ёнда.", "Башёо аялж явахдаа шүлэг зохиосон."],
    ],
    [
      ["A haiku has…", "Хайку…", ["5-7-5 morae", "7-7-7 morae", "14 lines", "no fixed length"], 0],
      ["The season of 蝉 is…", "蝉-ийн улирал…", ["summer", "spring", "autumn", "winter"], 0],
      ["や in 古池や is…", "古池や-ийн や бол…", ["a cutting word", "a verb", "a season word", "a name"], 0],
      ["Bashō's travel journal is…", "Башёогийн аяллын тэмдэглэл…", ["奥の細道", "方丈記", "枕草子", "源氏物語"], 0],
    ],
  ),
];

export const japaneseC1Part3: Module[] = [
  mod(5, "history-and-memory", bi("History and memory", "Түүх ба дурсамж"), bi("The Meiji Restoration, war and occupation, Japanese internees in Mongolia, postwar society and writing about history.", "Мэйжийн сэргэлт, дайн ба эзлэн түрэмгийлэл, Монгол дахь японы олзлогдогсод, дайны дараах нийгэм, түүхийн тухай бичих."), m5),
  mod(6, "classical-literature", bi("Classical literature: an introduction", "Сонгодог уран зохиол: танилцуулга"), bi("Classical grammar, the Pillow Book, Hōjōki and Tsurezuregusa, the Heike and Bashō.", "Сонгодог дүрэм, «Дэрний дэвтэр», «Хоожёоки», «Цүрэзүрэгүса», «Хэйкэ», Башёо."), m6),
];
