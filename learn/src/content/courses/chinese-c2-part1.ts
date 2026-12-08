import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C2 (Mastery), modules 1–2, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 1: 成语 in depth ───────────── */

const m1 = [
  L(
    "zc2-chengyu-grammar",
    ["How 成语 work in a sentence", "成语 өгүүлбэрт хэрхэн ажилладаг вэ"],
    ["Use four-character idioms as verbs, adjectives, adverbs and nouns.", "Дөрвөн ханзтай хэлцийг үйл үг, тэмдэг үг, дайвар үг, нэр үг болгон хэрэглэх."],
    25,
    [
      T(
        "One idiom, several jobs",
        "Нэг хэлц, хэд хэдэн үүрэг",
        "At C2 knowing what a 成语 means is not enough; you must know how it behaves. Some work like adjectives and can take 很 or 非常: 这个计划非常周密 → 这个计划天衣无缝 (flawless, 'a heavenly robe without seams'). Some are verbs and can take objects or 了: 他半途而废了 (he gave up halfway). Some work as adverbs with 地: 他全神贯注地听着 (he listened with total concentration). Some are nouns, often after 是 or as objects: 这是一个两全其美的办法 (this is a solution that satisfies both sides).\n\nA good dictionary (成语词典) marks this; when unsure, copy a sentence pattern you have seen.",
        "C2 түвшинд 成语-гийн утгыг мэдэх хангалтгүй; хэрхэн «авирладгийг» мэдэх ёстой. Зарим нь тэмдэг үг шиг ажиллаж 很, 非常-тэй хэрэглэгдэнэ: 这个计划天衣无缝 (энэ төлөвлөгөө өө сэвгүй, «оёдолгүй тэнгэрийн дээл»). Зарим нь үйл үг бөгөөд 了 авна: 他半途而废了 (тэр замын хагаст орхисон). Зарим нь 地-тэй дайвар үг болно: 他全神贯注地听着 (тэр бүх анхаарлаа төвлөрүүлэн сонсож байв). Зарим нь нэр үг бөгөөд ихэвчлэн 是-ийн ард ирнэ: 这是一个两全其美的办法 (энэ бол хоёр талыг хангасан шийдэл).\n\nСайн толь бичиг (成语词典) үүнийг тэмдэглэдэг; эргэлзвэл харсан өгүүлбэрийнхээ загварыг дууриа.",
      ),
      T(
        "Common mistakes",
        "Түгээмэл алдаа",
        "1. Adding an object where none fits: 他一举两得了这件事 ✗. 2. Repeating meaning: 非常天衣无缝 is redundant, because the idiom is already absolute. 3. Wrong register: idioms in casual chat can sound pompous; in essays two or three well-chosen idioms are ideal. 4. Wrong collocation: 栩栩如生 (lifelike) describes pictures and sculptures, not people.\n\nThe HSK 6 '病句' (faulty sentence) questions test exactly these errors.",
        "1. Тохирохгүй газар тусагдахуун нэмэх: 他一举两得了这件事 ✗. 2. Утгыг давхардуулах: 非常天衣无缝 илүүц, учир нь хэлц өөрөө туйлын утгатай. 3. Буруу хэв маяг: энгийн ярианд хэлц сагсуу сонсогдож болно; эсээнд сайн сонгосон хоёр гурван хэлц хамгийн тохиромжтой. 4. Буруу хослол: 栩栩如生 (амьд мэт) нь зураг, баримлыг дүрсэлдэг, хүнийг биш.\n\nHSK 6-ийн «病句» (алдаатай өгүүлбэр) асуултууд яг эдгээр алдааг шалгадаг.",
      ),
      N("Learn each 成语 inside a short sentence, never alone.", "成语 бүрийг ганцаар нь биш, богино өгүүлбэр дотор нь цээжил."),
    ],
    [
      ["天衣无缝", "tiān yī wú fèng", "flawless, seamless", "өө сэвгүй"],
      ["半途而废", "bàn tú ér fèi", "to give up halfway", "замын хагаст орхих"],
      ["全神贯注", "quán shén guàn zhù", "with total concentration", "бүх анхаарлаа төвлөрүүлэн"],
      ["两全其美", "liǎng quán qí měi", "satisfying both sides", "хоёр талыг хангасан"],
      ["栩栩如生", "xǔ xǔ rú shēng", "lifelike", "амьд мэт"],
      ["病句", "bìngjù", "faulty sentence", "алдаатай өгүүлбэр"],
    ],
    [
      ["学外语最怕半途而废。", "Xué wàiyǔ zuì pà bàn tú ér fèi.", "Гадаад хэл сурахад хамгийн аймшигтай нь замын хагаст орхих."],
      ["孩子们全神贯注地听老师讲故事。", "Háizimen quán shén guàn zhù de tīng lǎoshī jiǎng gùshi.", "Хүүхдүүд багшийн ярих үлгэрийг бүх анхаарлаа төвлөрүүлэн сонсов."],
      ["这幅马的画栩栩如生。", "Zhè fú mǎ de huà xǔ xǔ rú shēng.", "Энэ морины зураг амьд мэт."],
    ],
    [
      ["Which sentence is correct?", "Аль өгүүлбэр зөв бэ?", ["他一举两得了这件事。", "这是一个两全其美的办法。", "这个计划非常天衣无缝。", "她长得栩栩如生。"], 1],
      ["How does 全神贯注 work in 他全神贯注地听?", "他全神贯注地听-д 全神贯注 ямар үүрэгтэй вэ?", ["as a noun", "as an adverb", "as a measure word", "as an object"], 1],
      ["Why is 非常天衣无缝 wrong?", "非常天衣无缝 яагаад буруу вэ?", ["The idiom is already absolute.", "天衣 is a noun.", "非常 must go after it.", "It isn't wrong."], 0],
      ["What does 栩栩如生 describe?", "栩栩如生 юуг дүрсэлдэг вэ?", ["people's height", "weather", "lifelike art", "food"], 2],
    ],
  ),
  L(
    "zc2-chengyu-history",
    ["成语 from history and legend", "Түүх, домгоос гаралтай 成语"],
    ["Learn the stories behind four famous idioms and use them precisely.", "Алдартай дөрвөн хэлцийн цаад түүхийг мэдэж, оновчтой хэрэглэх."],
    25,
    [
      T(
        "Four stories",
        "Дөрвөн түүх",
        "卧薪尝胆 (sleep on brushwood, taste gall): King Goujian of Yue, defeated by Wu, slept on firewood and tasted bitter gall every day so as never to forget his humiliation; years later he took revenge. Meaning: endure hardship to achieve a great goal.\n\n破釜沉舟 (break the pots, sink the boats): the general Xiang Yu crossed a river, then destroyed his boats and cooking pots so his soldiers could not retreat. Meaning: total commitment, no way back.\n\n刻舟求剑 (carve the boat to find the sword): a man dropped his sword from a moving boat, marked the side of the boat, and later searched the water below the mark. Meaning: rigid thinking that ignores change.\n\n画蛇添足 (draw legs on a snake): in a drawing contest, a man who finished first added legs to his snake and lost. Meaning: spoil something by doing too much.",
        "卧薪尝胆 (түлээн дээр унтаж, цөс долоох): Ү улсын ван Гоу Жянь У улсад ялагдсаныхаа дараа доромжлолоо мартахгүйн тулд өдөр бүр түлээн дээр унтаж, гашуун цөс долоож байжээ; олон жилийн дараа өшөөгөө авсан. Утга: агуу зорилгын төлөө зовлонг тэвчих.\n\n破釜沉舟 (тогоогоо хагалж, завиа живүүлэх): жанжин Шян Юй гол гатлаад цэргүүд нь ухрах аргагүй болгохын тулд завь, тогоогоо устгажээ. Утга: бүрэн зориг шулуудал, буцах замгүй.\n\n刻舟求剑 (завин дээр тэмдэг сийлж сэлмээ хайх): нэгэн хүн явж буй завинаас сэлмээ унагаад, завины хажууд тэмдэг сийлж, дараа нь тэр тэмдгийн доорх уснаас хайжээ. Утга: өөрчлөлтийг үл тоосон хатуу сэтгэлгээ.\n\n画蛇添足 (могойд хөл зурах): зураг зурах тэмцээнд хамгийн түрүүнд дуусгасан хүн могойдоо хөл зураад ялагдсан. Утга: хэтэрхий их хийж аливааг сүйтгэх.",
      ),
      T(
        "Using them precisely",
        "Оновчтой хэрэглэх",
        "卧薪尝胆 and 破釜沉舟 are positive but serious; use them for real struggles, not for studying one evening. 刻舟求剑 criticises outdated methods: 用十年前的方法管理今天的公司，无异于刻舟求剑 (Managing today's company with methods from ten years ago is no different from carving the boat to find the sword). 画蛇添足 is a gentle criticism of unnecessary additions: 文章最后一段有点画蛇添足.\n\n无异于 ('is no different from') is a useful C2 frame for idiom comparisons.",
        "卧薪尝胆, 破釜沉舟 эерэг боловч ноцтой; нэг орой хичээллэхэд биш, жинхэнэ тэмцэлд хэрэглэ. 刻舟求剑 хуучирсан аргыг шүүмжилнэ: 用十年前的方法管理今天的公司，无异于刻舟求剑 (Өнөөгийн компанийг арван жилийн өмнөх аргаар удирдах нь завин дээр тэмдэг сийлж сэлмээ хайхаас ялгаагүй). 画蛇添足 нь шаардлагагүй нэмэлтийг зөөлөн шүүмжилнэ: 文章最后一段有点画蛇添足 (Нийтлэлийн сүүлийн догол мөр арай илүүц болжээ).\n\n无异于 («…-аас ялгаагүй») нь хэлцээр харьцуулах C2-ын хэрэгтэй загвар.",
      ),
      N("Mongolian has its own sayings with stories behind them; comparing them with 成语 is a great essay topic.","Монгол хэлэнд ч түүхтэй зүйр үг бий; тэдгээрийг 成语-той харьцуулах нь эсээний сайн сэдэв."),
    ],
    [
      ["卧薪尝胆", "wò xīn cháng dǎn", "to endure hardship for a goal", "зорилгын төлөө зовлон тэвчих"],
      ["破釜沉舟", "pò fǔ chén zhōu", "to burn one's bridges, total commitment", "буцах замгүй шийдэх"],
      ["刻舟求剑", "kè zhōu qiú jiàn", "rigid, ignoring change", "өөрчлөлтийг үл тоох хатуу сэтгэлгээ"],
      ["画蛇添足", "huà shé tiān zú", "to ruin by overdoing", "илүүц зүйл нэмж сүйтгэх"],
      ["无异于", "wúyì yú", "no different from", "…-аас ялгаагүй"],
      ["耻辱", "chǐrǔ", "humiliation", "доромжлол"],
    ],
    [
      ["他卧薪尝胆十年，终于创业成功。", "Tā wò xīn cháng dǎn shí nián, zhōngyú chuàngyè chénggōng.", "Тэр арван жил зовлон тэвчиж, эцэст нь бизнесээ амжилттай эхлүүлэв."],
      ["我们已经破釜沉舟，只能向前。", "Wǒmen yǐjīng pò fǔ chén zhōu, zhǐ néng xiàng qián.", "Бид буцах замаа тасалсан, зөвхөн урагшлах л үлдлээ."],
      ["这句话加上去反而画蛇添足了。", "Zhè jù huà jiā shàngqù fǎn'ér huà shé tiān zú le.", "Энэ өгүүлбэрийг нэмсэн нь харин ч илүүц болов."],
    ],
    [
      ["Which idiom means 'total commitment, no way back'?", "Аль хэлц «бүрэн шийдэмгий, буцах замгүй» гэсэн утгатай вэ?", ["刻舟求剑", "破釜沉舟", "画蛇添足", "半途而废"], 1],
      ["刻舟求剑 criticises…", "刻舟求剑 юуг шүүмжилдэг вэ?", ["laziness", "rigid thinking that ignores change", "greed", "speaking too much"], 1],
      ["Which idiom fits an essay with an unnecessary last paragraph?", "Шаардлагагүй сүүлийн догол мөртэй эсээнд аль хэлц тохирох вэ?", ["卧薪尝胆", "破釜沉舟", "画蛇添足", "天衣无缝"], 2],
      ["What did King Goujian taste every day?", "Гоу Жянь ван өдөр бүр юу долоодог байсан бэ?", ["honey", "salt", "bitter gall", "wine"], 2],
    ],
  ),
  L(
    "zc2-chengyu-misused",
    ["Idioms that are often misused", "Байнга буруу хэрэглэгддэг хэлцүүд"],
    ["差强人意, 七月流火, 空穴来风 and other traps even native speakers fall into.", "差强人意, 七月流火, 空穴来风 болон эх хэлтнүүд ч унадаг бусад занга."],
    25,
    [
      T(
        "The meaning is not what it looks like",
        "Утга нь харагдаж байгаа шиг биш",
        "差强人意 looks negative (差 = poor) but means 'just about satisfactory, passable'; 差 here means 'slightly'. 七月流火 does not describe July heat: in the old calendar it means the Fire Star sinks in the west in the seventh month, so the weather starts to cool. 空穴来风 originally meant 'wind comes from an opening' = rumours have some basis, but today it is mostly used for 'groundless rumours'; dictionaries now accept both.\n\n不刊之论 means 'an unalterable, perfect statement' (刊 = to delete), not 'an opinion that cannot be published'. 炙手可热 means 'arrogantly powerful' in classical use, though today it often means 'very popular'.",
        "差强人意 сөрөг харагдах ч (差 = муу) «арай гэж хангалттай, дунд зэрэг» гэсэн утгатай; энд 差 «бага зэрэг». 七月流火 долдугаар сарын халууныг тодорхойлдоггүй: хуучин тооллоор долоо дахь сард Гал од баруун зүгт шингэж, цаг агаар сэрүүсч эхэлдгийг хэлнэ. 空穴来风 анх «нүхнээс салхи орж ирнэ» = цуурхал тодорхой үндэстэй гэсэн утгатай байсан ч өнөөдөр ихэвчлэн «үндэсгүй цуурхал» гэж хэрэглэгддэг; толь бичгүүд одоо хоёуланг хүлээн зөвшөөрдөг.\n\n不刊之论 «өөрчилж болохгүй, төгс үг» (刊 = устгах) гэсэн утгатай, «хэвлэж болохгүй санал» биш. 炙手可热 эртний хэрэглээнд «бардам эрх мэдэлтэй» гэсэн утгатай ч өнөөдөр ихэвчлэн «маш алдартай» гэж хэрэглэгддэг.",
      ),
      T(
        "Why this matters",
        "Яагаад чухал вэ",
        "These idioms appear in HSK 6, in Chinese university entrance exams and in newspaper language columns. Using one correctly shows real mastery; using it wrongly in a formal text can embarrass you. When in doubt, use a plain expression: 还算满意 instead of 差强人意.\n\nA C2 habit: when you meet a new 成语, check its 出处 (source) and 用法 (usage) in a dictionary before using it.",
        "Эдгээр хэлц HSK 6, Хятадын их сургуулийн элсэлтийн шалгалт, сонины хэлний буланд гардаг. Нэгийг нь зөв хэрэглэх нь жинхэнэ эзэмшлийг харуулна; албан бичвэрт буруу хэрэглэвэл ичгэвтэр байдалд орж болно. Эргэлзвэл энгийн илэрхийлэл хэрэглэ: 差强人意-ийн оронд 还算满意.\n\nC2-ын зуршил: шинэ 成语 тааралдвал хэрэглэхээсээ өмнө толь бичгээс 出处 (эх сурвалж), 用法 (хэрэглээ)-г нь шалга.",
      ),
      N("差 has several readings: chà (poor), chā (difference), chāi (errand). In 差强人意 it is chā.", "差 хэд хэдэн дуудлагатай: chà (муу), chā (зөрүү), chāi (албан ажил). 差强人意-д chā гэж уншина."),
    ],
    [
      ["差强人意", "chā qiáng rén yì", "just about satisfactory", "арай гэж хангалттай"],
      ["七月流火", "qī yuè liú huǒ", "the weather starts to cool (old calendar)", "цаг агаар сэрүүсч эхлэх"],
      ["空穴来风", "kōng xué lái fēng", "rumours with (or without) basis", "үндэстэй/үндэсгүй цуурхал"],
      ["不刊之论", "bù kān zhī lùn", "an unalterable, perfect statement", "өөрчлөх аргагүй үнэн үг"],
      ["出处", "chūchù", "source, origin (of a quote)", "эх сурвалж"],
      ["误用", "wùyòng", "to misuse", "буруу хэрэглэх"],
    ],
    [
      ["这次考试的成绩差强人意。", "Zhè cì kǎoshì de chéngjì chā qiáng rén yì.", "Энэ удаагийн шалгалтын дүн арай гэж хангалттай."],
      ["很多人误用了“七月流火”这个成语。", "Hěn duō rén wùyòng le “qī yuè liú huǒ” zhège chéngyǔ.", "Олон хүн «七月流火» хэлцийг буруу хэрэглэдэг."],
      ["用成语之前，最好查一下出处。", "Yòng chéngyǔ zhīqián, zuìhǎo chá yíxià chūchù.", "Хэлц хэрэглэхээсээ өмнө эх сурвалжийг нь шалгасан нь дээр."],
    ],
    [
      ["What does 差强人意 mean?", "差强人意 юу гэсэн утгатай вэ?", ["very bad", "just about satisfactory", "excellent", "disappointing people"], 1],
      ["七月流火 originally describes…", "七月流火 анх юуг дүрсэлдэг вэ?", ["hot July weather", "a fire in July", "the weather starting to cool", "fireworks"], 2],
      ["In 不刊之论, 刊 means…", "不刊之论-д 刊 юу гэсэн утгатай вэ?", ["to publish", "to delete, alter", "magazine", "to print"], 1],
      ["How is 差 read in 差强人意?", "差强人意-д 差-г хэрхэн уншдаг вэ?", ["chà", "chāi", "cī", "chā"], 3],
    ],
  ),
  L(
    "zc2-xiehouyu-proverbs",
    ["Proverbs (谚语) and sayings for life", "Амьдралын зүйр цэцэн үг (谚语)"],
    ["Use folk proverbs naturally in conversation and writing.", "Ардын зүйр цэцэн үгийг яриа, бичигт байгалийн жамаар хэрэглэх."],
    25,
    [
      T(
        "谚语 are not 成语",
        "谚语 нь 成语 биш",
        "成语 are fixed four-character literary units. 谚语 (proverbs) are folk sayings of any length, usually in two balanced halves, used in speech: 三个臭皮匠，顶个诸葛亮 (three cobblers together equal one Zhuge Liang = two heads are better than one), 不怕慢，就怕站 (don't fear going slowly, fear only standing still), 远亲不如近邻 (a distant relative is not as good as a near neighbour), 一分耕耘，一分收获 (you reap what you sow), 塞翁失马，焉知非福 (a loss may be a blessing).\n\nProverbs make speech warm and wise; they are perfect at the end of a story or as advice.",
        "成语 нь тогтсон дөрвөн ханзтай уран зохиолын нэгж. 谚语 (зүйр цэцэн үг) нь ямар ч урттай ардын хэллэг бөгөөд ихэвчлэн тэнцвэртэй хоёр хагастай, ярианд хэрэглэгддэг: 三个臭皮匠，顶个诸葛亮 (гурван гуталчин нийлбэл нэг Жугэ Лянтай тэнцэнэ = олны ухаан далай), 不怕慢，就怕站 (удаан явахаас бүү ай, зогсохоос л ай), 远亲不如近邻 (холын хамаатнаас ойрын хөрш дээр), 一分耕耘，一分收获 (тарьсан юмаа хураана), 塞翁失马，焉知非福 (алдагдал ч буян болж мэднэ).\n\nЗүйр үг яриаг дулаан, ухаалаг болгоно; түүхийн төгсгөлд эсвэл зөвлөгөө болгон хэрэглэхэд төгс.",
      ),
      T(
        "Mongolian and Chinese wisdom",
        "Монгол, хятад мэргэн үг",
        "Many proverbs have Mongolian equivalents. 远亲不如近邻 ≈ «Холын хамаатнаас ойрын хөрш». 三个臭皮匠，顶个诸葛亮 ≈ «Олон хүний ухаан нэг хүнийхээс дээр». 活到老，学到老 (live and learn until old age) ≈ «Хүн өтөлтлөө сурна». 一口吃不成胖子 (you can't get fat in one mouthful) ≈ «Яарсан хүн ясаар хахна» (in spirit).\n\nWhen you speak with Chinese friends, offering the Mongolian version of a proverb is a lovely way to build connection: 我们蒙古也有一句类似的谚语…",
        "Олон зүйр үг монгол дүйцэлтэй. 远亲不如近邻 ≈ «Холын хамаатнаас ойрын хөрш». 三个臭皮匠，顶个诸葛亮 ≈ «Олон хүний ухаан нэг хүнийхээс дээр». 活到老，学到老 (хөгшрөх хүртлээ сурах) ≈ «Хүн өтөлтлөө сурна». 一口吃不成胖子 (нэг амаар таргалж болохгүй) ≈ «Яарсан хүн ясаар хахна» (санааны хувьд).\n\nХятад найзуудтайгаа ярихдаа зүйр үгийн монгол хувилбарыг хэлэх нь холбоо тогтоох сайхан арга: 我们蒙古也有一句类似的谚语… (Манай Монголд ч үүнтэй төстэй зүйр үг бий…).",
      ),
      N("诸葛亮 (Zhuge Liang) is the symbol of wisdom from the novel Romance of the Three Kingdoms (三国演义).", "诸葛亮 (Жугэ Лян) бол «Гурван улсын үлгэр» (三国演义) романы мэргэн ухааны бэлгэдэл."),
    ],
    [
      ["谚语", "yànyǔ", "proverb", "зүйр цэцэн үг"],
      ["远亲不如近邻", "yuǎnqīn bùrú jìnlín", "a near neighbour is better than a distant relative", "холын хамаатнаас ойрын хөрш"],
      ["不怕慢，就怕站", "bú pà màn, jiù pà zhàn", "slow is fine, stopping is not", "удаан явахаас бүү ай, зогсохоос ай"],
      ["活到老，学到老", "huó dào lǎo, xué dào lǎo", "never stop learning", "хүн өтөлтлөө сурна"],
      ["耕耘", "gēngyún", "to plough and weed, to work hard", "тариалах, хөдөлмөрлөх"],
      ["类似", "lèisì", "similar", "төстэй"],
    ],
    [
      ["学中文不怕慢，就怕站。", "Xué Zhōngwén bú pà màn, jiù pà zhàn.", "Хятад хэл сурахад удаан явахаас бүү ай, зогсохоос л ай."],
      ["我们蒙古也有一句类似的谚语。", "Wǒmen Měnggǔ yě yǒu yí jù lèisì de yànyǔ.", "Манай Монголд ч үүнтэй төстэй зүйр үг бий."],
      ["一分耕耘，一分收获。", "Yì fēn gēngyún, yì fēn shōuhuò.", "Тарьсан юмаа хураана."],
    ],
    [
      ["How are 谚语 different from 成语?", "谚语 нь 成语-оос юугаараа ялгаатай вэ?", ["They are always four characters.", "They are folk sayings of any length, used in speech.", "They are only written.", "There is no difference."], 1],
      ["Which proverb means 'two heads are better than one'?", "Аль зүйр үг «олны ухаан далай» гэсэн утгатай вэ?", ["远亲不如近邻", "三个臭皮匠，顶个诸葛亮", "活到老，学到老", "不怕慢，就怕站"], 1],
      ["Mongolian «Хүн өтөлтлөө сурна» matches…", "Монгол «Хүн өтөлтлөө сурна» аль нь вэ?", ["一口吃不成胖子", "远亲不如近邻", "活到老，学到老", "塞翁失马"], 2],
      ["Who is Zhuge Liang?", "Жугэ Лян хэн бэ?", ["A poet", "A symbol of wisdom from Three Kingdoms", "A Mongolian khan", "A modern writer"], 1],
    ],
  ),
  L(
    "zc2-reading-chengyu-story",
    ["Reading: the old man at the border", "Уншлага: хилийн өвгөн"],
    ["Read the full story of 塞翁失马 and reflect on its philosophy.", "塞翁失马-ийн бүтэн түүхийг уншиж, гүн ухааныг нь эргэцүүлэх."],
    30,
    [
      T(
        "The story (retold in modern Chinese)",
        "Түүх (орчин үеийн хятад хэлээр)",
        "从前，北方边塞住着一位老人，人们叫他“塞翁”。有一天，他家的马跑到了胡人的地方。邻居们都来安慰他，他却说：“这怎么知道不是好事呢？”\n几个月后，那匹马竟然带着一匹胡人的骏马回来了。邻居们纷纷来祝贺，他却说：“这怎么知道不是坏事呢？”\n他的儿子很喜欢骑马，有一天从骏马上摔下来，摔断了腿。邻居们又来安慰，老人仍然说：“这怎么知道不是好事呢？”\n一年后，胡人大举入侵，年轻男子都被征去打仗，十个人里有九个战死了。老人的儿子因为腿瘸，没有去打仗，父子俩都保住了性命。",
        "Орчуулга: «Эрт урьд цагт хойд хилийн бэхлэлтэд нэгэн өвгөн амьдардаг байсан бөгөөд хүмүүс түүнийг «хилийн өвгөн» гэж нэрлэдэг байжээ. Нэг өдөр түүний морь нүүдэлчдийн нутаг руу оргон одов. Хөршүүд нь тайтгаруулахаар ирэхэд тэр: «Энэ сайн хэрэг биш гэж яаж мэдэх вэ?» гэв. Хэдэн сарын дараа тэр морь гэнэт нүүдэлчдийн нэгэн хүлэг морийг дагуулан буцаж ирэв. Хөршүүд нь ар араасаа баяр хүргэхээр ирэхэд тэр: «Энэ муу хэрэг биш гэж яаж мэдэх вэ?» гэв. Түүний хүү морь унах дуртай байсан бөгөөд нэг өдөр хүлэг мориноос унаж хөлөө хугалжээ. Хөршүүд дахин тайтгаруулахаар ирэхэд өвгөн мөн л: «Энэ сайн хэрэг биш гэж яаж мэдэх вэ?» гэв. Жилийн дараа нүүдэлчид их хүчээр довтолж, бүх залуу эрчүүдийг дайнд татан, арван хүн тутмын ес нь амь үрэгдэв. Өвгөний хүү хөл нь доголон тул дайнд яваагүй бөгөөд эцэг хүү хоёр амь гарчээ.»",
      ),
      T(
        "Reading the story as C2",
        "Түүхийг C2 түвшинд унших",
        "This story is from 淮南子 (2nd century BCE). The 胡人 ('Hu people') were the northern nomads, ancestors in part of the peoples of the Mongolian steppe, so the story is literally set on the border between China and the steppe.\n\nLanguage: 竟然 (unexpectedly, to everyone's surprise), 纷纷 (one after another), 大举入侵 (invade in force), 征 (to conscript), 保住性命 (to save one's life). The full proverb is 塞翁失马，焉知非福 ('the old man lost his horse — how could one know it was not a blessing?'); 焉 is classical for 怎么. Its philosophy, that fortune and misfortune turn into each other (祸福相依), comes from Daoism.",
        "Энэ түүх 淮南子 (МЭӨ 2-р зуун)-ээс гаралтай. 胡人 («Ху ард») нь хойд зүгийн нүүдэлчид буюу Монгол тал нутгийн ард түмний өвөг дээдсийн нэг хэсэг байсан тул түүх шууд утгаараа Хятад ба тал нутгийн хил дээр өрнөнө.\n\nХэл: 竟然 (гэнэт, бүгдийг гайхшруулан), 纷纷 (ар араасаа), 大举入侵 (их хүчээр довтлох), 征 (цэрэгт татах), 保住性命 (амь гарах). Бүтэн зүйр үг нь 塞翁失马，焉知非福 («хилийн өвгөн морио алдсан нь — буян биш гэж яаж мэдэх вэ?»); 焉 нь эртний хэлний 怎么. Түүний гүн ухаан — аз ба гай бие биедээ хувирдаг (祸福相依) — Даосизмаас гаралтай.",
      ),
      N("Mongolian «Муу юмны сайн нь» carries a similar spirit.", "Монгол «Муу юмны сайн» гэдэгт үүнтэй төстэй санаа бий."),
    ],
    [
      ["边塞", "biānsài", "frontier fortress", "хилийн бэхлэлт"],
      ["胡人", "húrén", "northern nomads (historical)", "хойд зүгийн нүүдэлчид"],
      ["竟然", "jìngrán", "unexpectedly", "гэнэт, санаандгүй"],
      ["纷纷", "fēnfēn", "one after another", "ар араасаа"],
      ["焉", "yān", "how (classical)", "яаж (эртний)"],
      ["祸福相依", "huò fú xiāng yī", "fortune and misfortune depend on each other", "гай буян хоёр холбоотой"],
    ],
    [
      ["那匹马竟然带着一匹骏马回来了。", "Nà pǐ mǎ jìngrán dàizhe yì pǐ jùnmǎ huílái le.", "Тэр морь гэнэт нэгэн хүлэг морь дагуулан буцаж ирэв."],
      ["邻居们纷纷来祝贺。", "Línjūmen fēnfēn lái zhùhè.", "Хөршүүд ар араасаа баяр хүргэхээр ирэв."],
      ["塞翁失马，焉知非福。", "Sài wēng shī mǎ, yān zhī fēi fú.", "Хилийн өвгөн морио алдсан нь буян биш гэж яаж мэдэх вэ."],
    ],
    [
      ["What happened after the horse ran away?", "Морь оргосны дараа юу болсон бэ?", ["It died.", "It came back with a fine horse.", "It was sold.", "Nothing."], 1],
      ["Why did the son survive the war?", "Хүү яагаад дайнаас амьд гарсан бэ?", ["He was a general.", "He hid.", "He was lame and not conscripted.", "He ran away to the steppe."], 2],
      ["What does 焉 mean in 焉知非福?", "焉知非福-д 焉 юу гэсэн утгатай вэ?", ["where", "how", "not", "horse"], 1],
      ["Which idea comes from Daoism?", "Аль санаа Даосизмаас гаралтай вэ?", ["Work hard and succeed", "Respect your parents", "Learn until old age", "Fortune and misfortune turn into each other"], 3],
    ],
  ),
];

/* ───────────── Module 2: Classical texts ───────────── */

const m2 = [
  L(
    "zc2-classical-grammar",
    ["Classical grammar: 以, 于, 为, 乃", "Эртний дүрэм: 以, 于, 为, 乃"],
    ["Four function words that unlock most classical sentences.", "Эртний өгүүлбэрийн ихэнхийг тайлах дөрвөн туслах үг."],
    25,
    [
      T(
        "以 and 于",
        "以 ба 于",
        "以 means 'with, by means of, in order to, because of': 以德服人 (win people over with virtue), 以理服人 (persuade with reason). In modern formal Chinese it survives in 以…为…, 以便, 以免, 以及, 所以.\n\n于 means 'at, in, to, than, by': 生于1990年 (born in 1990), 青出于蓝而胜于蓝 (blue comes from the indigo plant but is bluer than it = the student surpasses the master). In 胜于 and 大于, 于 means 'than'; in 受制于人 (be controlled by others), it marks the agent.",
        "以 «-аар, … ашиглан, … тулд, … учир» гэсэн утгатай: 以德服人 (буянаар хүнийг дагуулах), 以理服人 (үндэслэлээр итгүүлэх). Орчин үеийн албан хятад хэлэнд 以…为…, 以便, 以免, 以及, 所以-д хадгалагдсан.\n\n于 «-д, руу, -аас (харьцуулах), -аар» гэсэн утгатай: 生于1990年 (1990 онд төрсөн), 青出于蓝而胜于蓝 (хөх өнгө хөх ургамлаас гаралтай ч түүнээс илүү хөх = шавь багшаасаа давна). 胜于, 大于-д 于 «-аас» гэсэн харьцуулах утгатай; 受制于人 (бусдад захирагдах)-д үйлдэгчийг тэмдэглэнэ.",
      ),
      T(
        "为 and 乃",
        "为 ба 乃",
        "为 has two readings. wéi = 'to be, to act as, to become': 化悲痛为力量 (turn grief into strength), 一分为二 (divide one into two). wèi = 'for, for the sake of': 为人民服务 (serve the people), 为…而… (for the sake of…).\n\n乃 = 'to be; then; only then': 胜败乃兵家常事 (victory and defeat are common for soldiers = win some, lose some), 失败乃成功之母 (failure is the mother of success). In modern Chinese 乃 appears mainly in such fixed sayings.",
        "为 хоёр дуудлагатай. wéi = «байх, … болох, … болгох»: 化悲痛为力量 (уй гашууг хүч болгох), 一分为二 (нэгийг хоёр хуваах). wèi = «… төлөө»: 为人民服务 (ард түмэнд үйлчлэх), 为…而… (… төлөө …).\n\n乃 = «байх; тэгээд; зөвхөн тэгээд»: 胜败乃兵家常事 (ялалт ялагдал цэргийн хүнд энгийн зүйл), 失败乃成功之母 (бүтэлгүйтэл бол амжилтын эх). Орчин үеийн хятад хэлэнд 乃 гол төлөв ийм тогтмол хэллэгт гардаг.",
      ),
      N("Classical grammar is mostly about function words; if you know about 20 of them, you can read simple classical texts with notes.", "Эртний дүрэм ихэвчлэн туслах үгсийн тухай; тэдгээрийн 20 орчмыг мэдвэл тайлбартай энгийн эртний бичвэрийг уншиж чадна."),
    ],
    [
      ["以", "yǐ", "with, by means of", "-аар, ашиглан"],
      ["于", "yú", "at, in, than", "-д, -аас"],
      ["为", "wéi / wèi", "to be, act as / for", "байх, болох / төлөө"],
      ["乃", "nǎi", "to be; then (classical)", "бол; тэгээд"],
      ["青出于蓝", "qīng chū yú lán", "the student surpasses the teacher", "шавь багшаасаа давах"],
      ["化…为…", "huà… wéi…", "to turn… into…", "…-г … болгох"],
    ],
    [
      ["失败乃成功之母。", "Shībài nǎi chénggōng zhī mǔ.", "Бүтэлгүйтэл бол амжилтын эх."],
      ["我们要化压力为动力。", "Wǒmen yào huà yālì wéi dònglì.", "Бид дарамтыг хөдөлгөгч хүч болгох ёстой."],
      ["学生青出于蓝而胜于蓝，老师最高兴。", "Xuéshēng qīng chū yú lán ér shèng yú lán, lǎoshī zuì gāoxìng.", "Шавь багшаасаа давбал багш хамгийн их баярладаг."],
    ],
    [
      ["In 胜于蓝, 于 means…", "胜于蓝-д 于 юу гэсэн утгатай вэ?", ["at", "than", "for", "with"], 1],
      ["How is 为 read in 化悲痛为力量?", "化悲痛为力量-д 为-г хэрхэн уншдаг вэ?", ["wèi", "wéi", "wěi", "wēi"], 1],
      ["失败乃成功之母 — 乃 means…", "失败乃成功之母 — 乃 нь…", ["is", "not", "after", "mother"], 0],
      ["以理服人 means…", "以理服人 гэдэг нь…", ["persuade with reason", "fight with force", "serve the people", "be born in"], 0],
    ],
  ),
  L(
    "zc2-analects",
    ["Confucius: sayings from the Analects", "Күнз: «Шүүн яриа»-ны сургаалууд"],
    ["Read, translate and use five famous lines from 论语.", "论语-ны алдартай таван мөрийг уншиж, орчуулж, хэрэглэх."],
    25,
    [
      T(
        "Five sayings",
        "Таван сургаал",
        "1. 己所不欲，勿施于人。— Do not do to others what you would not want done to yourself. (勿 = 不要)\n2. 三人行，必有我师焉。— When three people walk together, there is surely one who can be my teacher.\n3. 温故而知新，可以为师矣。— Reviewing the old and learning the new, one can become a teacher. (矣 = 了)\n4. 知之为知之，不知为不知，是知也。— To know what you know and admit what you don't know: that is knowledge.\n5. 学而不思则罔，思而不学则殆。— Learning without thinking is useless; thinking without learning is dangerous.",
        "1. 己所不欲，勿施于人。— Өөрийн хүсэхгүй зүйлийг бусдад бүү үйлд. (勿 = 不要)\n2. 三人行，必有我师焉。— Гурван хүн хамт явбал тэдний дунд заавал миний багш болох хүн байна.\n3. 温故而知新，可以为师矣。— Хуучнаа давтаж шинийг мэдвэл багш болж чадна. (矣 = 了)\n4. 知之为知之，不知为不知，是知也。— Мэдэхээ мэднэ гэж, мэдэхгүйгээ мэдэхгүй гэж хэлэх нь жинхэнэ мэдлэг.\n5. 学而不思则罔，思而不学则殆。— Сураад бодохгүй бол утгагүй; бодоод сурахгүй бол аюултай.",
      ),
      T(
        "How Chinese people use them today",
        "Өнөөдөр хятадууд хэрхэн хэрэглэдэг вэ",
        "These lines appear in speeches, essays, school mottos and everyday advice. 温故知新 is now a four-character idiom. 三人行必有我师 is used to show modesty and openness to learning. A C2 speaker quotes them briefly and naturally: 孔子说过，“己所不欲，勿施于人”，这在今天的国际关系中也同样适用 (Confucius said…; this also applies to international relations today).\n\nNote the classical grammar: 之 as 'it', 则 as 'then', 焉 and 也 as sentence-final particles, 勿 as 'do not'.",
        "Эдгээр мөр илтгэл, эсээ, сургуулийн уриа, өдөр тутмын зөвлөгөөнд гардаг. 温故知新 одоо дөрвөн ханзтай хэлц болсон. 三人行必有我师 даруу байдал, суралцахад нээлттэйг харуулахад хэрэглэгддэг. C2 түвшний хүн тэдгээрийг товч, байгалийн жамаар иш татдаг: 孔子说过，“己所不欲，勿施于人”，这在今天的国际关系中也同样适用 (Күнз «Өөрийн хүсэхгүй зүйлийг бусдад бүү үйлд» гэсэн; энэ өнөөгийн олон улсын харилцаанд ч мөн адил хамаатай).\n\nЭртний дүрмийг анзаар: 之 «үүнийг», 则 «тэгвэл», 焉, 也 өгүүлбэрийн төгсгөлийн сул үг, 勿 «бүү».",
      ),
      N("Confucius (孔子, 551–479 BCE) lived about 1,700 years before Chinggis Khaan; his ideas shaped all of East Asia.", "Күнз (孔子, МЭӨ 551–479) Чингис хаанаас 1700 орчим жилийн өмнө амьдарч байсан; түүний үзэл санаа бүх Зүүн Азийг хэлбэржүүлсэн."),
    ],
    [
      ["孔子", "Kǒngzǐ", "Confucius", "Күнз"],
      ["勿", "wù", "do not (classical)", "бүү (эртний)"],
      ["施", "shī", "to impose on, to do to", "үйлдэх"],
      ["温故知新", "wēn gù zhī xīn", "review the old to learn the new", "хуучнаа давтаж шинийг мэдэх"],
      ["矣", "yǐ", "particle (classical = 了)", "сул үг (= 了)"],
      ["适用", "shìyòng", "to apply, be applicable", "тохирох, хамаатай"],
    ],
    [
      ["己所不欲，勿施于人。", "Jǐ suǒ bú yù, wù shī yú rén.", "Өөрийн хүсэхгүй зүйлийг бусдад бүү үйлд."],
      ["三人行，必有我师焉。", "Sān rén xíng, bì yǒu wǒ shī yān.", "Гурван хүн хамт явбал заавал миний багш болох хүн байна."],
      ["学而不思则罔，思而不学则殆。", "Xué ér bù sī zé wǎng, sī ér bù xué zé dài.", "Сураад бодохгүй бол утгагүй, бодоод сурахгүй бол аюултай."],
    ],
    [
      ["己所不欲，勿施于人 is closest to…", "己所不欲，勿施于人 юутай хамгийн ойр вэ?", ["Help everyone.", "Don't do to others what you don't want done to you.", "Learn every day.", "Respect your teacher."], 1],
      ["What does 勿 mean?", "勿 юу гэсэн утгатай вэ?", ["must", "do not", "all", "then"], 1],
      ["Which saying shows modesty and openness to learning?", "Аль сургаал даруу байдал, суралцахад нээлттэйг харуулдаг вэ?", ["三人行，必有我师焉", "失败乃成功之母", "胜败乃兵家常事", "化悲痛为力量"], 0],
      ["学而不思则罔 — what happens if you learn without thinking?", "学而不思则罔 — бодолгүй сурвал юу болох вэ?", ["You become a teacher.", "It is dangerous.", "It is useless.", "You become rich."], 2],
    ],
  ),
  L(
    "zc2-daodejing",
    ["Laozi and Zhuangzi: Daoist lines", "Лаоз ба Жуанз: Даосын мөрүүд"],
    ["上善若水, 知足者富, and Zhuangzi's butterfly dream.", "上善若水, 知足者富, Жуанзын эрвээхэйн зүүд."],
    25,
    [
      T(
        "From the Daodejing (道德经)",
        "«Дао дэ жин» (道德经)-ээс",
        "上善若水。水善利万物而不争。— The highest good is like water. Water benefits all things and does not compete.\n知人者智，自知者明。— Knowing others is wisdom; knowing yourself is enlightenment.\n知足者富。— Whoever is content is rich.\n千里之行，始于足下。— A journey of a thousand li begins beneath one's feet.\n\nLaozi's style is short, paradoxical and poetic. 上善若水 is often written in calligraphy and hung in homes and offices.",
        "上善若水。水善利万物而不争。— Дээд буян ус мэт. Ус бүх юманд тус болох атлаа өрсөлддөггүй.\n知人者智，自知者明。— Бусдыг мэдэх нь ухаан, өөрийгөө мэдэх нь гэгээрэл.\n知足者富。— Ханамжтай хүн баян.\n千里之行，始于足下。— Мянган газрын аян хөлийн доороос эхэлнэ.\n\nЛаозын хэв маяг богино, парадокстой, яруу. 上善若水-г ихэвчлэн уран бичлэгээр бичиж, гэр, оффист өлгөдөг.",
      ),
      T(
        "Zhuangzi's butterfly",
        "Жуанзын эрвээхэй",
        "昔者庄周梦为胡蝶，栩栩然胡蝶也……俄然觉，则蘧蘧然周也。不知周之梦为胡蝶与，胡蝶之梦为周与？\n\nOnce Zhuang Zhou dreamed he was a butterfly, fluttering happily… Suddenly he woke up, and there he was, Zhuang Zhou. He did not know whether he was Zhou who had dreamed of being a butterfly, or a butterfly dreaming of being Zhou.\n\nThe story questions the line between dream and reality. The idiom 庄周梦蝶 is used for this feeling. Notice 栩栩 from the idiom 栩栩如生 (Module 1)!",
        "Орчуулга: «Эрт урьд Жуан Жоу өөрийгөө эрвээхэй болсон гэж зүүдлэв, баяр баясгалантай нисэж байлаа… Гэнэт сэрэхэд тэр Жуан Жоу хэвээрээ байв. Тэр эрвээхэй болохоор зүүдэлсэн Жоу юу, эсвэл Жоу болохоор зүүдэлж буй эрвээхэй юу гэдгээ мэдсэнгүй.»\n\nТүүх зүүд ба бодит байдлын хил заагийг эргэлздэг. 庄周梦蝶 хэлцийг энэ мэдрэмжид хэрэглэдэг. 1-р модулийн 栩栩如生 хэлц дэх 栩栩-г анзаар!",
      ),
      N("千里之行，始于足下 is the Chinese version of the idea in the Mongolian saying «Хол газар ойроос эхэлнэ».", "千里之行，始于足下 нь монгол «Хол газар ойроос эхэлнэ» гэдэгтэй ижил санаа."),
    ],
    [
      ["道德经", "Dàodéjīng", "the Daodejing", "«Дао дэ жин»"],
      ["老子", "Lǎozǐ", "Laozi", "Лаоз"],
      ["庄子", "Zhuāngzǐ", "Zhuangzi", "Жуанз"],
      ["上善若水", "shàng shàn ruò shuǐ", "the highest good is like water", "дээд буян ус мэт"],
      ["知足", "zhīzú", "content, satisfied with what one has", "ханамжтай"],
      ["千里之行，始于足下", "qiān lǐ zhī xíng, shǐ yú zú xià", "a long journey starts with one step", "хол газар ойроос эхэлнэ"],
    ],
    [
      ["知足者富，这是老子的智慧。", "Zhīzú zhě fù, zhè shì Lǎozǐ de zhìhuì.", "Ханамжтай хүн баян — энэ бол Лаозын мэргэн ухаан."],
      ["千里之行，始于足下，我们从今天开始吧。", "Qiān lǐ zhī xíng, shǐ yú zú xià, wǒmen cóng jīntiān kāishǐ ba.", "Хол газар ойроос эхэлнэ, өнөөдрөөс эхэлцгээе."],
      ["有时候我觉得像庄周梦蝶一样，分不清梦和现实。", "Yǒu shíhou wǒ juéde xiàng Zhuāng Zhōu mèng dié yíyàng, fēn bu qīng mèng hé xiànshí.", "Заримдаа би Жуан Жоугийн эрвээхэйн зүүд шиг зүүд, бодитыг ялгаж чаддаггүй."],
    ],
    [
      ["What is the highest good like, according to Laozi?", "Лаозын хэлснээр дээд буян юу мэт вэ?", ["fire", "water", "mountains", "gold"], 1],
      ["知足者富 means…", "知足者富 гэдэг нь…", ["The rich know everything.", "Whoever is content is rich.", "Knowledge makes you rich.", "Feet make you rich."], 1],
      ["What does Zhuangzi's butterfly dream question?", "Жуанзын эрвээхэйн зүүд юуг эргэлздэг вэ?", ["the meaning of money", "the line between dream and reality", "the value of work", "the rules of war"], 1],
      ["Which Mongolian saying matches 千里之行，始于足下?", "千里之行，始于足下-д аль монгол зүйр үг тохирох вэ?", ["Холын хамаатнаас ойрын хөрш", "Хүн өтөлтлөө сурна", "Хол газар ойроос эхэлнэ", "Муу юмны сайн"], 2],
    ],
  ),
  L(
    "zc2-tang-poems",
    ["Two more Tang poems", "Тан улсын өөр хоёр шүлэг"],
    ["王之涣's 'At Stork Tower' and 孟浩然's 'Spring Dawn'.", "Ван Жыхуаны «Өрөвтас цамхаг дээр» ба Мэн Хаожаны «Хаврын үүр»."],
    25,
    [
      T(
        "登鹳雀楼 (王之涣, 688–742)",
        "登鹳雀楼 (Ван Жыхуань, 688–742)",
        "白日依山尽，\n黄河入海流。\n欲穷千里目，\n更上一层楼。\n\nThe white sun sets behind the mountains,\nThe Yellow River flows into the sea.\nIf you wish to see a thousand li further,\nClimb one more storey of the tower.\n\nThe last two lines are quoted constantly as encouragement: to see further, rise higher. 更上一层楼 is used for any improvement: 祝你的中文更上一层楼！ (May your Chinese reach a new level!).",
        "Үгчилсэн орчуулга:\nЦагаан нар уулын цаагуур шингэж,\nШар мөрөн далай руу урсана.\nМянган газрын цаадахыг харъя гэвэл,\nЦамхгийн дахин нэг давхарт гар.\n\nСүүлийн хоёр мөрийг урам өгөх зорилгоор байнга иш татдаг: илүү холыг харахын тулд илүү өндөрт гар. 更上一层楼 аливаа ахиц дэвшилд хэрэглэгдэнэ: 祝你的中文更上一层楼！ (Хятад хэл тань улам ахиасай!).",
      ),
      T(
        "春晓 (孟浩然, 689–740)",
        "春晓 (Мэн Хаожань, 689–740)",
        "春眠不觉晓，\n处处闻啼鸟。\n夜来风雨声，\n花落知多少。\n\nIn spring I sleep and don't notice the dawn,\nEverywhere I hear birds singing.\nIn the night there was the sound of wind and rain —\nHow many flowers have fallen, I wonder?\n\nThe poem moves from hearing (birds) to memory (night rain) to imagination (fallen petals) without the poet ever leaving his bed. 春眠不觉晓 is jokingly used by students who oversleep.",
        "Үгчилсэн орчуулга:\nХавар нойрсоход үүр цайхыг мэдэлгүй,\nХаа сайгүй шувуудын жиргээ сонсогдоно.\nШөнө салхи бороо шуугиж байсан —\nХэчнээн цэцэг унасан бол?\n\nШүлэг сонсголоос (шувуу), дурсамж (шөнийн бороо), төсөөлөл (унасан дэлбээ) руу шилжих бөгөөд яруу найрагч орноосоо ч босдоггүй. 春眠不觉晓-г хэт удаан унтсан оюутнууд шоглон хэрэглэдэг.",
      ),
      N("Learn the four lines by heart; quoting one at the right moment impresses Chinese friends more than any grammar.", "Дөрвөн мөрийг цээжил; зөв мөчид нэгийг нь иш татах нь хятад найзуудад ямар ч дүрмээс илүү сэтгэгдэл төрүүлнэ."),
    ],
    [
      ["黄河", "Huánghé", "the Yellow River", "Шар мөрөн"],
      ["欲", "yù", "to wish (classical)", "хүсэх (эртний)"],
      ["穷", "qióng", "to exhaust, to reach the end of (classical)", "эцэс хүртэл хүрэх (эртний)"],
      ["更上一层楼", "gèng shàng yì céng lóu", "to reach a higher level", "улам ахих"],
      ["晓", "xiǎo", "dawn", "үүр"],
      ["啼", "tí", "(of birds) to sing, to cry", "жиргэх"],
    ],
    [
      ["欲穷千里目，更上一层楼。", "Yù qióng qiān lǐ mù, gèng shàng yì céng lóu.", "Мянган газрын цаадахыг харъя гэвэл дахин нэг давхарт гар."],
      ["祝你的事业更上一层楼！", "Zhù nǐ de shìyè gèng shàng yì céng lóu!", "Ажил үйлс тань улам дэвжээсэй!"],
      ["春眠不觉晓，我今天又迟到了。", "Chūn mián bù jué xiǎo, wǒ jīntiān yòu chídào le.", "Хаврын нойронд үүр цайхыг мэдэлгүй өнөөдөр бас хоцорлоо."],
    ],
    [
      ["Where does the Yellow River flow in the poem?", "Шүлэгт Шар мөрөн хаашаа урсдаг вэ?", ["into the mountains", "into the sea", "into the desert", "into the sky"], 1],
      ["更上一层楼 is used today to mean…", "更上一层楼-г өнөөдөр … утгаар хэрэглэдэг", ["move house", "reach a higher level", "build a tower", "go to bed"], 1],
      ["In 春晓, what did the poet hear at night?", "春晓-д яруу найрагч шөнө юу сонссон бэ?", ["birds", "wind and rain", "music", "people talking"], 1],
      ["欲 in 欲穷千里目 means…", "欲穷千里目-д 欲 юу гэсэн утгатай вэ?", ["poor", "to wish", "eye", "level"], 1],
    ],
  ),
  L(
    "zc2-reading-secret-history",
    ["Reading: Mongolia in classical Chinese sources", "Уншлага: Эртний хятад сурвалж дахь Монгол"],
    ["How the Secret History and the Yuan dynasty reached Chinese readers.", "«Монголын нууц товчоо» ба Юань гүрэн хятад уншигчдад хэрхэн хүрсэн бэ."],
    30,
    [
      T(
        "The article",
        "Нийтлэл",
        "汉字记录的蒙古史诗\n\n《蒙古秘史》是蒙古民族最重要的历史文学著作，约成书于十三世纪。有意思的是，今天我们能读到的最早版本，并不是用蒙古文字写的，而是明朝初年以汉字记录蒙古语读音的版本，每个词旁边还附有汉语译文。学者们正是依靠这些汉字，才得以恢复原文的发音。\n书中开篇写道：“当初元朝人的祖，是天生一个苍色的狼……”这句汉语旁译今天读来古朴有趣。\n此外，元朝的正史《元史》也是用文言文写成的，记载了成吉思汗和忽必烈的事迹。可以说，要深入研究蒙古历史，懂一点文言文大有裨益。",
        "Орчуулга: «Хятад ханзаар тэмдэглэсэн монгол туульс. «Монголын нууц товчоо» бол монгол үндэстний түүх, уран зохиолын хамгийн чухал бүтээл бөгөөд XIII зуунд бичигдсэн гэж үздэг. Сонирхолтой нь өнөөдөр бидний уншиж болох хамгийн эртний хувилбар нь монгол үсгээр бус, Мин улсын эхэн үед монгол хэлний дуудлагыг хятад ханзаар тэмдэглэсэн, үг бүрийн хажууд хятад орчуулга хавсаргасан хувилбар юм. Эрдэмтэд яг эдгээр ханзанд тулгуурлан эх бичвэрийн дуудлагыг сэргээж чадсан. Номын эхэнд «Анх Юань улсын хүмүүсийн өвөг тэнгэрээс заяат бөртө чоно байв…» гэж бичжээ — энэ хятад хажуу орчуулга өнөөдөр уншихад эртний, сонирхолтой санагддаг. Үүнээс гадна Юань гүрний албан ёсны түүх болох «Юань ши» мөн эртний бичгийн хэлээр бичигдэж, Чингис хаан, Хубилай хааны үйл хэргийг тэмдэглэсэн. Монголын түүхийг гүнзгий судлахад бага зэрэг эртний хятад хэл мэдэх нь их тустай гэж хэлж болно.»",
      ),
      T(
        "Language in the article",
        "Нийтлэл дэх хэл",
        "Find: 成书于 (was written in; 于 = at), 并不是…而是… (not… but rather), 以汉字记录 (record by means of Chinese characters; 以 = by means of), 附有 (is accompanied by), 正是…才… (it is precisely… that…), 得以 (to be able to, formal), 开篇 (the opening), 此外 (in addition), 大有裨益 (of great benefit).\n\nThe Secret History begins with 'Chinggis Khaan's ancestor was a blue-grey wolf born with his destiny from Heaven above' («Дээр тэнгэрээс заяат төрсөн Бөртэ чоно»). The Chinese gloss 苍色的狼 renders бөртэ (grey-blue).",
        "Ол: 成书于 (… онд бичигдсэн; 于 = -д), 并不是…而是… (… биш, харин …), 以汉字记录 (ханзаар тэмдэглэх; 以 = -аар), 附有 (хавсаргасан), 正是…才… (яг … учраас л …), 得以 (… чадах, албан), 开篇 (эхлэл), 此外 (үүнээс гадна), 大有裨益 (их тустай).\n\n«Нууц товчоо» «Чингис хааны язгуур, дээр тэнгэрээс заяат төрсөн Бөртэ чоно» гэж эхэлдэг. Хятад тайлбар 苍色的狼 нь «бөртэ» (саарал хөх)-г орчуулсан.",
      ),
      N("The Ming transcription of the Secret History is a treasure for linguists: Chinese characters were used like a phonetic alphabet for Middle Mongolian.", "«Нууц товчоо»-ны Мин үеийн галиглал хэл шинжээчдэд үнэт эрдэнэ: хятад ханзыг Дундад үеийн монгол хэлний авиа зүйн цагаан толгой мэт ашигласан."),
    ],
    [
      ["蒙古秘史", "Měnggǔ Mìshǐ", "the Secret History of the Mongols", "«Монголын нууц товчоо»"],
      ["著作", "zhùzuò", "written work", "бүтээл"],
      ["读音", "dúyīn", "pronunciation", "дуудлага"],
      ["得以", "déyǐ", "to be able to (formal)", "… чадах"],
      ["忽必烈", "Hūbìliè", "Khubilai Khaan", "Хубилай хаан"],
      ["大有裨益", "dà yǒu bìyì", "of great benefit", "их тустай"],
    ],
    [
      ["《蒙古秘史》约成书于十三世纪。", "《Měnggǔ Mìshǐ》 yuē chéngshū yú shísān shìjì.", "«Монголын нууц товчоо» XIII зуунд бичигдсэн гэж үздэг."],
      ["学者们依靠这些汉字，才得以恢复原文的发音。", "Xuézhěmen yīkào zhèxiē Hànzì, cái déyǐ huīfù yuánwén de fāyīn.", "Эрдэмтэд эдгээр ханзанд тулгуурлан л эх бичвэрийн дуудлагыг сэргээж чадсан."],
      ["懂一点文言文大有裨益。", "Dǒng yìdiǎn wényánwén dà yǒu bìyì.", "Бага зэрэг эртний хятад хэл мэдэх нь их тустай."],
    ],
    [
      ["In what form is the earliest surviving version of the Secret History?", "«Нууц товчоо»-ны хадгалагдан үлдсэн хамгийн эртний хувилбар ямар хэлбэртэй вэ?", ["Mongolian script", "Mongolian sounds written in Chinese characters", "Latin letters", "Cyrillic"], 1],
      ["Why were the Chinese characters useful to scholars?", "Ханз эрдэмтдэд яагаад хэрэгтэй байсан бэ?", ["They are beautiful.", "They helped restore the original pronunciation.", "They are easier to print.", "They were the only paper."], 1],
      ["What is 《元史》?", "《元史》 гэж юу вэ?", ["a poem", "a novel", "the official history of the Yuan dynasty", "a newspaper"], 2],
      ["大有裨益 means…", "大有裨益 гэдэг нь…", ["very difficult", "very old", "of no use", "of great benefit"], 3],
    ],
  ),
];

export const chineseC2Part1: Module[] = [
  mod(1, "chengyu-in-depth", bi("成语 in depth", "成语-г гүнзгий"), bi("How idioms behave in sentences, idioms from history, misused idioms, proverbs, and the story of the old man at the border.", "Хэлц өгүүлбэрт хэрхэн ажилладаг, түүхээс гаралтай хэлц, буруу хэрэглэгддэг хэлц, зүйр үг, хилийн өвгөний түүх."), m1),
  mod(2, "classical-texts", bi("Classical texts", "Эртний бичвэрүүд"), bi("以/于/为/乃, Confucius, Laozi and Zhuangzi, two Tang poems, and Mongolia in classical Chinese sources.", "以/于/为/乃, Күнз, Лаоз ба Жуанз, Тан улсын хоёр шүлэг, эртний хятад сурвалж дахь Монгол."), m2),
];
