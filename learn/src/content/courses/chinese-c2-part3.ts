import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C2 (Mastery), modules 5–6, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 5: Regional varieties ───────────── */

const m5 = [
  L(
    "zc2-putonghua-and-dialects",
    ["普通话 and the Chinese dialects", "普通话 ба хятад аялгуунууд"],
    ["Understand the map of Chinese varieties and what 'dialect' means in China.", "Хятад хэлний төрөл зүйлийн зураглал, Хятадад «аялгуу» гэж юу болохыг ойлгох."],
    25,
    [
      T(
        "One writing system, many spoken forms",
        "Нэг бичиг, олон ярианы хэлбэр",
        "普通话 (Putonghua, 'common speech') is the standard language, based on the Beijing pronunciation and northern grammar. But China has many 方言 (dialects), grouped into about seven major families: 官话 (Mandarin, the north and southwest), 吴语 (Wu, Shanghai), 粤语 (Yue / Cantonese, Guangdong and Hong Kong), 闽语 (Min, Fujian and Taiwan), 客家话 (Hakka), 湘语 (Xiang, Hunan) and 赣语 (Gan, Jiangxi).\n\nMany of these are as different from each other as Spanish and Italian, or more: a speaker of only 普通话 cannot understand Cantonese. They are called 'dialects' because they share one written language and one culture.",
        "普通话 («нийтлэг яриа») бол Бээжингийн дуудлага, хойд нутгийн дүрэмд суурилсан стандарт хэл. Гэвч Хятадад олон 方言 (аялгуу) байдаг бөгөөд долоо орчим том бүлэгт хуваагдана: 官话 (Мандарин, хойд ба баруун өмнөд), 吴语 (У, Шанхай), 粤语 (Юэ / Кантон, Гуандун ба Хонконг), 闽语 (Минь, Фүжянь ба Тайвань), 客家话 (Хакка), 湘语 (Шян, Хунань), 赣语 (Гань, Жянши).\n\nЭдгээрийн олонх нь хоорондоо испани, итали хэл шиг эсвэл түүнээс ч илүү ялгаатай: зөвхөн 普通话 мэддэг хүн кантон хэлийг ойлгохгүй. Нэг бичгийн хэл, нэг соёлтой учир тэднийг «аялгуу» гэдэг.",
      ),
      T(
        "Accents of Mandarin",
        "Мандарины өргөлт",
        "Even within Mandarin there are strong accents. Southern speakers often merge zh/ch/sh with z/c/s (是 shì → sì) and n with l (牛奶 niúnǎi → liúlǎi). Some areas don't distinguish -n and -ng (人 rén / 扔 rēng). Northeastern speech (东北话) is famous for its humour and words like 啥 (what), 嘎哈 (what are you doing), 贼 (very: 贼好).\n\nA C2 listener should understand common accents (口音) and not be confused by 'sì shí sì' for 四十四 versus 是十四.",
        "Мандарин дотор ч хүчтэй өргөлтүүд бий. Өмнөд нутгийнхан zh/ch/sh-г z/c/s-тэй (是 shì → sì), n-г l-тэй (牛奶 niúnǎi → liúlǎi) нийлүүлдэг. Зарим нутагт -n, -ng-г ялгадаггүй (人 rén / 扔 rēng). Зүүн хойд нутгийн яриа (东北话) хошин шог болон 啥 (юу), 嘎哈 (юу хийж байна), 贼 (маш: 贼好 маш сайн) зэрэг үгээрээ алдартай.\n\nC2 сонсогч түгээмэл өргөлтүүдийг (口音) ойлгож, 四十四 ба 是十四-ийн «sì shí sì»-д төөрөхгүй байх ёстой.",
      ),
      N("Mongolian also has dialects (Khalkha, Buryat, Oirat, Inner Mongolian varieties), but they are much closer to each other than Chinese 方言.", "Монгол хэлэнд ч аялгуу бий (халх, буриад, ойрд, Өвөр Монголын аялгуунууд), гэхдээ тэд хятад 方言-оос хамаагүй ойр."),
    ],
    [
      ["普通话", "pǔtōnghuà", "Standard Mandarin", "нийтлэг хятад хэл"],
      ["方言", "fāngyán", "dialect", "аялгуу"],
      ["粤语", "Yuèyǔ", "Cantonese", "кантон хэл"],
      ["口音", "kǒuyīn", "accent", "өргөлт"],
      ["东北话", "Dōngběihuà", "Northeastern dialect", "зүүн хойд нутгийн аялгуу"],
      ["啥", "shá", "what (northern colloquial)", "юу (хойд нутгийн яриа)"],
    ],
    [
      ["他说话带一点南方口音。", "Tā shuōhuà dài yìdiǎn nánfāng kǒuyīn.", "Тэр өмнөд нутгийн бага зэрэг өргөлттэй ярьдаг."],
      ["我听不懂粤语，只会说普通话。", "Wǒ tīng bu dǒng Yuèyǔ, zhǐ huì shuō pǔtōnghuà.", "Би кантон хэл ойлгохгүй, зөвхөн нийтлэг хятад хэлээр ярьж чадна."],
      ["你说啥？我没听清楚。", "Nǐ shuō shá? Wǒ méi tīng qīngchu.", "Чи юу гэсэн бэ? Би сайн сонссонгүй."],
    ],
    [
      ["What is 普通话 based on?", "普通话 юунд суурилсан бэ?", ["Shanghai speech", "Beijing pronunciation and northern grammar", "Cantonese", "classical Chinese"], 1],
      ["Can a Putonghua-only speaker understand Cantonese?", "Зөвхөн 普通话 мэддэг хүн кантон хэлийг ойлгож чадах уу?", ["Yes, easily", "No, generally not", "Only in writing", "Only numbers"], 1],
      ["Which feature is typical of some southern accents?", "Аль онцлог зарим өмнөд өргөлтөд түгээмэл вэ?", ["adding 儿 everywhere", "merging sh with s", "speaking very slowly", "no tones"], 1],
      ["What does 啥 mean?", "啥 юу гэсэн утгатай вэ?", ["who", "where", "what", "when"], 2],
    ],
  ),
  L(
    "zc2-beijing-erhua",
    ["Beijing speech and 儿化", "Бээжингийн яриа ба 儿化"],
    ["The -r sound, Beijing slang and when to use them.", "-r авиа, Бээжингийн хар яриа, тэдгээрийг хэзээ хэрэглэх."],
    25,
    [
      T(
        "儿化: the Beijing -r",
        "儿化: Бээжингийн -r",
        "儿化 (erhua) adds an -r to the end of a syllable: 一点 → 一点儿 (yìdiǎnr), 玩 → 玩儿 (wánr), 哪 → 哪儿 (nǎr). In Beijing it is everywhere; in the south it is rare. Sometimes it changes meaning: 白面 (wheat flour) vs 白面儿 (heroin, slang); 头 (head) vs 头儿 (boss); 信 (letter) vs 信儿 (news, message).\n\nIt also adds a sense of smallness or affection: 小孩儿, 小猫儿. Standard written Chinese includes 儿 only in some words (哪儿, 一会儿, 一点儿).",
        "儿化 (эрхуа) нь үеийн төгсгөлд -r нэмнэ: 一点 → 一点儿 (yìdiǎnr), 玩 → 玩儿 (wánr), 哪 → 哪儿 (nǎr). Бээжинд хаа сайгүй; өмнөд нутагт ховор. Заримдаа утгыг өөрчилнө: 白面 (гурил) ба 白面儿 (героин, хар яриа); 头 (толгой) ба 头儿 (дарга); 信 (захидал) ба 信儿 (мэдээ, сураг).\n\nМөн жижиг, энхрий утга нэмнэ: 小孩儿 (бяцхан хүүхэд), 小猫儿 (бяцхан муур). Стандарт бичгийн хятад хэлэнд 儿 зөвхөн зарим үгэнд бичигддэг (哪儿, 一会儿, 一点儿).",
      ),
      T(
        "Beijing colloquial words",
        "Бээжингийн ярианы үгс",
        "Beijingers say 倍儿 (very: 倍儿棒), 甭 (béng = 不用, don't need: 甭客气), 您 used generously for politeness, 遛弯儿 (take a stroll), 侃大山 (chat idly), 局气 (fair, decent), 撮一顿 (go eat a meal together). A Beijing taxi driver (的哥) might greet you: 您去哪儿啊？\n\nUse them sparingly: a foreigner with heavy Beijing slang can sound funny. Understanding them, however, shows real C2 listening.",
        "Бээжингийнхэн 倍儿 (маш: 倍儿棒 маш сайн), 甭 (béng = 不用, хэрэггүй: 甭客气 битгий ёсорхоорой), эелдэг 您-г элбэг, 遛弯儿 (зугаалах), 侃大山 (чалчих), 局气 (шударга, ёс журамтай), 撮一顿 (хамт хоол идэх) гэх мэт үг хэрэглэдэг. Бээжингийн таксины жолооч (的哥) таныг 您去哪儿啊？ (Та хаашаа явах вэ?) гэж угтаж магадгүй.\n\nЦөөн хэрэглэ: Бээжингийн хар яриа ихтэй гадаад хүн инээдтэй сонсогдож болно. Гэвч ойлгох нь C2 түвшний жинхэнэ сонсголыг харуулна.",
      ),
      N("儿化 is a single syllable: 玩儿 is pronounced 'wanr' as one syllable, not 'wan-er'.", "儿化 нь нэг үе: 玩儿-г «wan-er» гэж хоёр үеэр биш, «wanr» гэж нэг үеэр дуудна."),
    ],
    [
      ["儿化", "érhuà", "adding the -r suffix", "-r дагавар нэмэх"],
      ["头儿", "tóur", "boss (colloquial)", "дарга (ярианы)"],
      ["倍儿", "bèir", "very (Beijing)", "маш (Бээжин)"],
      ["甭", "béng", "don't need to (= 不用)", "хэрэггүй"],
      ["遛弯儿", "liù wānr", "to take a stroll", "зугаалах"],
      ["侃大山", "kǎn dàshān", "to chat idly", "чалчих"],
    ],
    [
      ["甭客气，都是朋友。", "Béng kèqi, dōu shì péngyou.", "Битгий ёсорхоорой, бүгд найзууд шүү дээ."],
      ["吃完饭咱们去遛弯儿吧。", "Chī wán fàn zánmen qù liù wānr ba.", "Хоол идсэнийхээ дараа зугаалцгаая."],
      ["这家的烤鸭倍儿香！", "Zhè jiā de kǎoyā bèir xiāng!", "Энэ газрын шарсан нугас маш амттай!"],
    ],
    [
      ["What does 头儿 mean?", "头儿 юу гэсэн утгатай вэ?", ["head", "boss", "hair", "beginning"], 1],
      ["甭 is a contraction of…", "甭 нь …-ийн товчлол", ["不要", "不用", "别的", "没有"], 1],
      ["How many syllables is 玩儿?", "玩儿 хэдэн үетэй вэ?", ["two", "three", "one", "it varies"], 2],
      ["Where is 儿化 most common?", "儿化 хаана хамгийн түгээмэл вэ?", ["Guangzhou", "Shanghai", "Taipei", "Beijing"], 3],
    ],
  ),
  L(
    "zc2-cantonese-taiwan",
    ["Cantonese basics and Taiwan Mandarin", "Кантон хэлний үндэс ба Тайванийн мандарин"],
    ["Recognise a few Cantonese words and the differences in Taiwan usage.", "Хэдэн кантон үг, Тайванийн хэрэглээний ялгааг таних."],
    25,
    [
      T(
        "A taste of Cantonese",
        "Кантон хэлний амт",
        "Cantonese (粤语 / 广东话) has six to nine tones and keeps old final consonants (-p, -t, -k). Some words you will hear in Hong Kong films and restaurants: 唔该 (m4 goi1, thank you / excuse me), 多谢 (do1 ze6, thank you for a gift), 係 (hai6, = 是), 唔係 (m4 hai6, = 不是), 冇 (mou5, = 没有), 佢 (keoi5, = 他/她), 饮茶 (jam2 caa4, dim sum brunch), 埋单 (maai4 daan1, the bill please).\n\nMany English words came from Cantonese: ketchup (茄汁), kowtow (叩头), typhoon (台风). Some Cantonese words entered Mandarin too: 埋单 → 买单 (to pay the bill).",
        "Кантон хэл (粤语 / 广东话) зургаагаас ес хүртэл аялгуутай бөгөөд эртний төгсгөлийн гийгүүлэгчийг (-p, -t, -k) хадгалсан. Хонконгийн кино, ресторанд сонсох зарим үг: 唔该 (m4 goi1, баярлалаа / уучлаарай), 多谢 (do1 ze6, бэлэгт баярлалаа), 係 (hai6, = 是), 唔係 (m4 hai6, = 不是), 冇 (mou5, = 没有), 佢 (keoi5, = 他/她), 饮茶 (jam2 caa4, өглөөний цай ба димсам), 埋单 (maai4 daan1, тооцоогоо өгнө үү).\n\nОлон англи үг кантон хэлнээс гаралтай: ketchup (茄汁), kowtow (叩头), typhoon (台风). Зарим кантон үг мандаринд орсон: 埋单 → 买单 (тооцоо төлөх).",
      ),
      T(
        "Taiwan Mandarin (台湾国语)",
        "Тайванийн мандарин (台湾国语)",
        "In Taiwan, Mandarin is called 国语 and written in traditional characters (繁体字): 学习 → 學習, 语言 → 語言. Pronunciation is softer, with little 儿化 and less retroflex sh/zh. Vocabulary differs: 出租车 (mainland) / 计程车 (Taiwan), 软件 / 软体 (software), 网络 / 网路 (internet), 土豆 (mainland: potato) / 马铃薯 (Taiwan; 土豆 = peanut!), 质量 / 品质 (quality). Taiwan uses 注音符号 (Bopomofo, ㄅㄆㄇㄈ) instead of pinyin in schools.\n\nA C2 reader should recognise traditional characters, especially common ones in signs and film subtitles.",
        "Тайваньд мандаринийг 国语 гэж нэрлэж, уламжлалт ханзаар (繁体字) бичдэг: 学习 → 學習, 语言 → 語言. Дуудлага нь зөөлөн, 儿化 бага, sh/zh-ийн эргүүлэх дуудлага сул. Үгсийн сан ялгаатай: 出租车 (эх газар) / 计程车 (Тайвань) такси, 软件 / 软体 (програм хангамж), 网络 / 网路 (интернет), 土豆 (эх газар: төмс) / 马铃薯 (Тайвань; 土豆 = самар!), 质量 / 品质 (чанар). Тайваньд сургуульд пиньиний оронд 注音符号 (Бопомофо, ㄅㄆㄇㄈ) хэрэглэдэг.\n\nC2 уншигч уламжлалт ханз, ялангуяа тэмдэг, киноны хадмал орчуулгад түгээмэл ханзуудыг таних ёстой.",
      ),
      N("Simplified characters were introduced in mainland China in the 1950s–60s; Hong Kong, Macau and Taiwan still use traditional ones.", "Хялбаршуулсан ханзыг эх газрын Хятадад 1950–60-аад онд нэвтрүүлсэн; Хонконг, Макао, Тайвань уламжлалт ханзыг хэрэглэсээр байна."),
    ],
    [
      ["繁体字", "fántǐzì", "traditional characters", "уламжлалт ханз"],
      ["简体字", "jiǎntǐzì", "simplified characters", "хялбаршуулсан ханз"],
      ["广东话", "Guǎngdōnghuà", "Cantonese", "кантон хэл"],
      ["买单", "mǎidān", "to pay the bill", "тооцоо төлөх"],
      ["注音符号", "zhùyīn fúhào", "Bopomofo (Taiwan phonetic script)", "Бопомофо"],
      ["软件", "ruǎnjiàn", "software (mainland)", "програм хангамж"],
    ],
    [
      ["服务员，买单！", "Fúwùyuán, mǎidān!", "Үйлчлэгч ээ, тооцоогоо өгье!"],
      ["台湾用繁体字，大陆用简体字。", "Táiwān yòng fántǐzì, dàlù yòng jiǎntǐzì.", "Тайвань уламжлалт ханз, эх газар хялбаршуулсан ханз хэрэглэдэг."],
      ["在台湾，“土豆”是花生的意思。", "Zài Táiwān, “tǔdòu” shì huāshēng de yìsi.", "Тайваньд «土豆» нь самар гэсэн утгатай."],
    ],
    [
      ["What does Cantonese 唔该 mean?", "Кантон 唔该 юу гэсэн утгатай вэ?", ["goodbye", "thank you / excuse me", "how much", "I don't know"], 1],
      ["In Taiwan, what is 土豆?", "Тайваньд 土豆 гэж юу вэ?", ["potato", "peanut", "bean", "carrot"], 1],
      ["What is the traditional form of 学习?", "学习-ийн уламжлалт хэлбэр аль вэ?", ["学習", "學习", "學習", "斈習"], 2],
      ["What phonetic system do Taiwan schools use?", "Тайванийн сургуульд ямар авиа зүйн систем хэрэглэдэг вэ?", ["pinyin", "Latin", "Cyrillic", "Bopomofo (注音符号)"], 3],
    ],
  ),
  L(
    "zc2-inner-mongolia-bilingual",
    ["Inner Mongolia: two languages side by side", "Өвөр Монгол: зэрэгцсэн хоёр хэл"],
    ["Mongolian loanwords in Chinese, place names and bilingual life.", "Хятад хэл дэх монгол зээлдэц үг, газар нутгийн нэр, хоёр хэлт амьдрал."],
    25,
    [
      T(
        "Mongolian in Chinese",
        "Хятад хэл дэх монгол үг",
        "Centuries of contact left Mongolian words in Chinese. 站 (zhàn, station) is widely traced to the Mongol jam (жам) postal relay system of the Yuan dynasty. 胡同 (hútòng, alley) may come from Mongolian (худаг, 'well', is one theory). Place names: 呼和浩特 (Hohhot, Хөх хот 'blue city'), 包头 (Baotou, from Бугат, 'place with deer'), 乌兰察布 (Ulaanchab), 锡林郭勒 (Shiliin gol), 鄂尔多斯 (Ordos), 二连浩特 (Erenhot, Эрээн хот).\n\nFood words: 马奶酒 (airag, mare's milk), 手把肉 (meat eaten by hand, гар махан), 奶茶 (milk tea, сүүтэй цай), 蒙古包 (ger, yurt; literally 'Mongol bag/bun').",
        "Олон зуун жилийн харилцаа хятад хэлэнд монгол үг үлдээсэн. 站 (zhàn, буудал) нь Юань гүрний монгол жамын (өртөөний) системээс гаралтай гэж өргөн үздэг. 胡同 (hútòng, гудамж) монгол хэлнээс гаралтай байж магадгүй («худаг» гэдэг нь нэг онол). Газрын нэр: 呼和浩特 (Хөх хот), 包头 (Бугат «бугатай газар»-аас), 乌兰察布 (Улаанцав), 锡林郭勒 (Шилийн гол), 鄂尔多斯 (Ордос), 二连浩特 (Эрээн хот).\n\nХоолны үгс: 马奶酒 (айраг), 手把肉 (гар махан), 奶茶 (сүүтэй цай), 蒙古包 (монгол гэр; шууд утгаараа «монгол боодол»).",
      ),
      T(
        "Bilingual life",
        "Хоёр хэлт амьдрал",
        "Inner Mongolia (内蒙古自治区) has about four million Mongols, and street signs are written in both Mongolian script (蒙古文, the traditional vertical script) and Chinese. Many people are bilingual (双语); in cities Chinese dominates, while Mongolian is stronger in pastoral areas. Language policy in schools has been a sensitive topic in recent years.\n\nFor Mongolians from Mongolia, Inner Mongolian speech sounds familiar but contains many Chinese loanwords and different pronunciation; Inner Mongolians in turn often read the traditional script better than Cyrillic.",
        "Өвөр Монголын өөртөө засах орон (内蒙古自治区) дөрвөн сая орчим монголчуудтай бөгөөд гудамжны тэмдгийг монгол бичиг (蒙古文, уламжлалт босоо бичиг), хятад бичиг хоёуланг нь ашиглан бичдэг. Олон хүн хоёр хэлтэй (双语); хотод хятад хэл давамгай, мал аж ахуйн бүсэд монгол хэл илүү хүчтэй. Сургуулийн хэлний бодлого сүүлийн жилүүдэд эмзэг сэдэв болсон.\n\nМонгол Улсын монголчуудад Өвөр Монголын яриа танил боловч олон хятад зээлдэц үгтэй, дуудлага нь өөр санагддаг; харин Өвөр Монголчууд кириллээс уламжлалт бичгийг илүү сайн уншдаг.",
      ),
      N("Talking about Inner Mongolia with Chinese people calls for tact: stick to culture, language and food, and avoid political judgements.", "Хятадуудтай Өвөр Монголын тухай ярихдаа эелдэг байх хэрэгтэй: соёл, хэл, хоолны тухай ярьж, улс төрийн дүгнэлтээс зайлсхий."),
    ],
    [
      ["内蒙古", "Nèiměnggǔ", "Inner Mongolia", "Өвөр Монгол"],
      ["呼和浩特", "Hūhéhàotè", "Hohhot", "Хөх хот"],
      ["蒙古文", "Měnggǔwén", "Mongolian script", "монгол бичиг"],
      ["双语", "shuāngyǔ", "bilingual", "хоёр хэлт"],
      ["马奶酒", "mǎnǎijiǔ", "airag (fermented mare's milk)", "айраг"],
      ["手把肉", "shǒubǎròu", "boiled meat eaten by hand", "гар махан"],
    ],
    [
      ["呼和浩特在蒙古语里是“青色的城”的意思。", "Hūhéhàotè zài Měnggǔyǔ li shì “qīngsè de chéng” de yìsi.", "Хөх хот монгол хэлэнд «хөх өнгийн хот» гэсэн утгатай."],
      ["这里的路牌都用蒙汉两种文字。", "Zhèlǐ de lùpái dōu yòng Měng Hàn liǎng zhǒng wénzì.", "Энд замын тэмдэг бүгд монгол, хятад хоёр бичгээр бичигдсэн."],
      ["来内蒙古一定要尝尝手把肉和马奶酒。", "Lái Nèiměnggǔ yídìng yào chángchang shǒubǎròu hé mǎnǎijiǔ.", "Өвөр Монголд ирвэл гар махан, айраг заавал амтлаарай."],
    ],
    [
      ["Which Chinese word is widely traced to the Mongol jam relay system?", "Аль хятад үг монгол жамын системээс гаралтай гэж өргөн үздэг вэ?", ["路", "站", "车", "门"], 1],
      ["What does 呼和浩特 mean in Mongolian?", "呼和浩特 монгол хэлэнд юу гэсэн утгатай вэ?", ["red city", "blue city", "big city", "new city"], 1],
      ["How are street signs written in Inner Mongolia?", "Өвөр Монголд гудамжны тэмдгийг хэрхэн бичдэг вэ?", ["Chinese only", "Cyrillic and Chinese", "Mongolian script and Chinese", "English and Chinese"], 2],
      ["What is 手把肉?", "手把肉 гэж юу вэ?", ["dumplings", "milk tea", "airag", "boiled meat eaten by hand"], 3],
    ],
  ),
  L(
    "zc2-reading-dialect-survival",
    ["Reading: will the dialects survive?", "Уншлага: аялгуунууд амьд үлдэх үү?"],
    ["An essay on language diversity, standardisation and identity.", "Хэлний олон янз байдал, стандартчилал, өвөрмөц байдлын тухай эсээ."],
    30,
    [
      T(
        "The essay",
        "Эсээ",
        "方言的未来\n\n随着普通话的推广和人口流动的加快，越来越多的中国孩子已经不会说父母的方言了。在上海，能说流利上海话的年轻人日益减少；在广州，粤语虽然依然强势，但也面临压力。\n推广普通话无疑方便了交流，促进了经济发展。然而，语言不仅是交流的工具，更是文化的载体。一种方言消失，与之相关的戏曲、歌谣、俗语乃至思维方式也可能随之消失。\n值得欣慰的是，近年来，越来越多的人开始重视方言保护：有的城市开设方言课程，有的年轻人用方言拍短视频，吸引了大批观众。\n蒙古国也面临类似的问题：在全球化的影响下，如何保护各地的方言和传统文字，同样是一个值得思考的问题。说到底，统一与多样并非水火不容，关键在于找到二者之间的平衡。",
        "Орчуулга: «Аялгуунуудын ирээдүй. Нийтлэг хятад хэлийг дэлгэрүүлж, хүн амын шилжилт хөдөлгөөн хурдсахын хэрээр улам олон хятад хүүхэд эцэг эхийнхээ аялгуугаар ярьж чадахаа больсон. Шанхайд Шанхай аялгуугаар чөлөөтэй ярьдаг залуучууд улам бүр цөөрч байна; Гуанжоуд кантон хэл хүчтэй хэвээр боловч дарамттай тулгарч байна. Нийтлэг хэлийг дэлгэрүүлэх нь харилцааг тохиромжтой болгож, эдийн засгийн хөгжлийг дэмжсэн нь эргэлзээгүй. Гэвч хэл бол зөвхөн харилцааны хэрэгсэл биш, соёлын тээгч юм. Нэг аялгуу устахад түүнтэй холбоотой дуурь, ардын дуу, зүйр үг, бүр сэтгэлгээний хэв маяг ч хамт устаж магадгүй. Сэтгэл хангалуун зүйл нь сүүлийн жилүүдэд улам олон хүн аялгууг хамгаалахад анхаарч эхэлсэн: зарим хот аялгууны хичээл нээж, зарим залуучууд аялгуугаар богино видео хийж олон үзэгч татсан. Монгол Улс ч ижил төстэй асуудалтай тулгарч байна: даяаршлын нөлөөн дор орон нутгийн аялгуу, уламжлалт бичгийг хэрхэн хамгаалах нь мөн адил бодох ёстой асуудал. Үнэндээ нэгдмэл байдал ба олон янз байдал ус гал шиг үл нийцэх зүйл биш, гол нь хоёрын хоорондох тэнцвэрийг олоход оршино.»",
      ),
      T(
        "Language in the essay",
        "Эсээн дэх хэл",
        "Find: 随着, 日益, 无疑, 然而, 不仅…更是…, 载体 (carrier, vehicle), 乃至 (and even), 随之 (along with it), 值得欣慰的是 (it is gratifying that), 有的…有的… (some… others…), 同样 (likewise), 说到底, 并非 (is by no means), 水火不容 (incompatible as fire and water), 关键在于.\n\nThe essay's structure: trend → advantages of standardisation → cost (concession turned) → hopeful signs → link to Mongolia → balanced conclusion.",
        "Ол: 随着, 日益, 无疑, 然而, 不仅…更是…, 载体 (тээгч), 乃至 (бүр), 随之 (дагаад), 值得欣慰的是 (сэтгэл хангалуун зүйл нь), 有的…有的… (зарим нь… зарим нь…), 同样 (мөн адил), 说到底, 并非 (огт … биш), 水火不容 (ус гал шиг үл нийцэх), 关键在于.\n\nЭсээний бүтэц: хандлага → стандартчиллын давуу тал → төлөөс (эргүүлсэн буулт) → найдвар төрүүлэх шинж → Монголтой холбох → тэнцвэртэй дүгнэлт.",
      ),
      N("载体 (carrier) is a favourite word in Chinese cultural essays: 语言是文化的载体.", "载体 (тээгч) нь хятад соёлын эсээний дуртай үг: 语言是文化的载体 (хэл бол соёлын тээгч)."),
    ],
    [
      ["推广", "tuīguǎng", "to promote, to popularise", "дэлгэрүүлэх"],
      ["流动", "liúdòng", "mobility, flow", "шилжилт хөдөлгөөн"],
      ["载体", "zàitǐ", "carrier, vehicle", "тээгч"],
      ["乃至", "nǎizhì", "and even", "бүр"],
      ["欣慰", "xīnwèi", "gratified", "сэтгэл хангалуун"],
      ["水火不容", "shuǐ huǒ bù róng", "incompatible", "ус гал шиг үл нийцэх"],
    ],
    [
      ["语言不仅是交流的工具，更是文化的载体。", "Yǔyán bùjǐn shì jiāoliú de gōngjù, gèng shì wénhuà de zàitǐ.", "Хэл бол зөвхөн харилцааны хэрэгсэл биш, соёлын тээгч юм."],
      ["值得欣慰的是，越来越多的人开始重视方言保护。", "Zhídé xīnwèi de shì, yuèláiyuè duō de rén kāishǐ zhòngshì fāngyán bǎohù.", "Сэтгэл хангалуун зүйл нь улам олон хүн аялгууг хамгаалахад анхаарч эхэлсэн."],
      ["统一与多样并非水火不容。", "Tǒngyī yǔ duōyàng bìngfēi shuǐ huǒ bù róng.", "Нэгдмэл байдал ба олон янз байдал ус гал шиг үл нийцэх зүйл биш."],
    ],
    [
      ["What is happening to young people in Shanghai?", "Шанхайн залуучуудад юу болж байна вэ?", ["More speak Shanghainese.", "Fewer speak Shanghainese fluently.", "They all speak Cantonese.", "They speak no Chinese."], 1],
      ["Why does the writer care about dialect loss?", "Зохиогч аялгуу устахад яагаад санаа зовж байна вэ?", ["Dialects are easier.", "Culture, songs and ways of thinking may disappear too.", "Dialects are needed for exams.", "It costs money."], 1],
      ["What hopeful sign does the essay mention?", "Эсээнд ямар найдвар төрүүлэх шинжийг дурдсан бэ?", ["Dialects are banned.", "Everyone learns English.", "Dialect courses and short videos in dialect", "New dictionaries"], 2],
      ["What is the conclusion?", "Дүгнэлт юу вэ?", ["Standardisation must stop.", "Dialects must replace Putonghua.", "Mongolia has no dialects.", "Unity and diversity can be balanced."], 3],
    ],
  ),
];

/* ───────────── Module 6: Persuasion and debate ───────────── */

const m6 = [
  L(
    "zc2-chengran-ranr",
    ["Refutation: 诚然…然而 and 退一步说", "Няцаалт: 诚然…然而 ба 退一步说"],
    ["Concede elegantly and then refute in formal argument.", "Албан маргаанд гоёмсгоноор хүлээн зөвшөөрч, дараа нь няцаах."],
    25,
    [
      T(
        "Elegant concession",
        "Гоёмсог хүлээн зөвшөөрөлт",
        "诚然 (it is true, admittedly) is the most formal concession word: 诚然，科技给生活带来了便利，然而它也带来了新的问题 (Admittedly technology has made life convenient; however it has also brought new problems). It is stronger and more literary than 固然 (C1) and usually opens the sentence.\n\n退一步说 / 退一步讲 ('taking a step back, even if we grant that…'): 退一步说，即使这个方法有效，成本也太高 (Even granting that this method works, the cost is too high). It concedes for the sake of argument and still wins the point.",
        "诚然 (үнэхээр, мэдээж) бол хамгийн албан хүлээн зөвшөөрөх үг: 诚然，科技给生活带来了便利，然而它也带来了新的问题 (Технологи амьдралыг тохиромжтой болгосон нь үнэн, гэвч шинэ асуудал ч авчирсан). Энэ нь 固然 (C1)-аас хүчтэй, илүү уран зохиолын бөгөөд ихэвчлэн өгүүлбэрийг эхлүүлнэ.\n\n退一步说 / 退一步讲 («нэг алхам ухарч хэлэхэд, … гэж зөвшөөрсөн ч»): 退一步说，即使这个方法有效，成本也太高 (Энэ арга үр дүнтэй гэж зөвшөөрсөн ч зардал нь хэт өндөр). Маргааны төлөө хүлээн зөвшөөрөөд ч санаагаа ялуулна.",
      ),
      T(
        "Refuting directly",
        "Шууд няцаах",
        "To refute an argument in a debate: 这种说法站不住脚 (this claim doesn't stand up), 对方的论据不足以证明… (the opponent's evidence is not sufficient to prove…), 这是偷换概念 (this is changing the concept, equivocation), 以偏概全 (generalising from one part to the whole). 以偏概全 is the most common logical criticism in Chinese debate.\n\nAlways refute the argument, not the person: avoid 你根本不懂.",
        "Мэтгэлцээнд үндэслэлийг няцаах: 这种说法站不住脚 (энэ мэдэгдэл үндэслэлгүй), 对方的论据不足以证明… (эсрэг талын нотолгоо …-г батлахад хангалтгүй), 这是偷换概念 (энэ бол ойлголтыг сольж байна), 以偏概全 (хэсгээс бүхэлд нь ерөнхийлөх). 以偏概全 нь хятад мэтгэлцээний хамгийн түгээмэл логик шүүмжлэл.\n\nХүнийг биш, үндэслэлийг нь үргэлж няцаа: 你根本不懂 (чи огт ойлгохгүй байна)-ээс зайлсхий.",
      ),
      N("诚然 → 然而 is the formal pair; 固然 → 但 the semi-formal pair; 虽然 → 但是 the neutral pair.", "诚然 → 然而 албан хос; 固然 → 但 хагас албан хос; 虽然 → 但是 саармаг хос."),
    ],
    [
      ["诚然", "chéngrán", "admittedly, it is true", "үнэхээр, мэдээж"],
      ["退一步说", "tuì yí bù shuō", "even granting that", "нэг алхам ухарч хэлэхэд"],
      ["站不住脚", "zhàn bu zhù jiǎo", "untenable", "үндэслэлгүй"],
      ["以偏概全", "yǐ piān gài quán", "to generalise from a part", "хэсгээс бүхэлд нь ерөнхийлөх"],
      ["偷换概念", "tōuhuàn gàiniàn", "to switch concepts (fallacy)", "ойлголтыг сольж хуурах"],
      ["反驳", "fǎnbó", "to refute", "няцаах"],
    ],
    [
      ["诚然，网络带来了便利，然而它也让人更加孤独。", "Chéngrán, wǎngluò dàilái le biànlì, rán'ér tā yě ràng rén gèngjiā gūdú.", "Интернет тохь авчирсан нь үнэн, гэвч хүнийг улам ганцаардуулсан."],
      ["只看一个例子就下结论，这是以偏概全。", "Zhǐ kàn yí ge lìzi jiù xià jiélùn, zhè shì yǐ piān gài quán.", "Ганц жишээ хараад дүгнэлт хийх нь хэсгээс бүхэлд нь ерөнхийлсөн хэрэг."],
      ["退一步说，就算你是对的，现在也来不及了。", "Tuì yí bù shuō, jiùsuàn nǐ shì duì de, xiànzài yě lái bu jí le.", "Нэг алхам ухарч хэлэхэд, чи зөв байлаа ч одоо хэтэрхий оройтсон."],
    ],
    [
      ["Which concession word is the most formal?", "Аль хүлээн зөвшөөрөх үг хамгийн албан вэ?", ["虽然", "诚然", "固然", "尽管"], 1],
      ["What fallacy is 以偏概全?", "以偏概全 ямар логик алдаа вэ?", ["attacking the person", "generalising from one part", "circular reasoning", "appeal to authority"], 1],
      ["退一步说 is used to…", "退一步说 нь … хэрэглэгддэг", ["end a speech", "agree completely", "concede for argument's sake and still win", "ask a question"], 2],
      ["Which should you avoid in debate?", "Мэтгэлцээнд юунаас зайлсхийх вэ?", ["这种说法站不住脚", "对方的论据不足", "这是偷换概念", "你根本不懂"], 3],
    ],
  ),
  L(
    "zc2-analogy-quotation",
    ["Analogy and quoting the classics", "Зүйрлэл ба сонгодгоос иш татах"],
    ["Persuade with comparisons, 引经据典 and well-chosen authority.", "Харьцуулалт, 引经据典, оновчтой эрх мэдлээр ятгах."],
    25,
    [
      T(
        "Arguing by analogy (类比)",
        "Зүйрлэлээр маргах (类比)",
        "Chinese persuasion loves analogy: 教育孩子就像种树，需要耐心 (Educating children is like planting trees; it needs patience). Frames: A就像B一样…, 正如…一样, 如同…, 好比… (is just like…). A strong analogy is familiar to the audience: for Mongolians, horses, herding and the seasons work well: 学语言好比驯马，急不得 (Learning a language is like training a horse; you can't rush it).\n\nBeware of 不当类比 (false analogy): the two things must share the relevant feature.",
        "Хятад ятгалга зүйрлэлд дуртай: 教育孩子就像种树，需要耐心 (Хүүхэд хүмүүжүүлэх нь мод тарихтай адил, тэвчээр шаарддаг). Хэв маяг: A就像B一样…, 正如…一样, 如同…, 好比… (… шиг, …-тэй адил). Хүчтэй зүйрлэл нь үзэгчдэд танил байдаг: монголчуудад морь, мал маллах, улирал сайн тохирно: 学语言好比驯马，急不得 (Хэл сурах нь морь сургахтай адил, яарч болохгүй).\n\n不当类比 (буруу зүйрлэл)-ээс болгоомжил: хоёр зүйл холбогдох шинжээ хуваалцах ёстой.",
      ),
      T(
        "引经据典: quoting the classics",
        "引经据典: сонгодгоос иш татах",
        "引经据典 (citing classics and authorities) gives weight to an argument in Chinese culture. Use the lines you learned in Module 2: 正如孔子所说，“三人行，必有我师焉”，我们应该虚心向他人学习. Or modern authority: 鲁迅曾说过… / 有句老话说得好… (as an old saying goes…).\n\nKeep quotations short, accurate and relevant; one well-placed classic line is better than five.",
        "引经据典 (сонгодог, эрх мэдэлтнээс иш татах) нь хятад соёлд үндэслэлд жин нэмдэг. 2-р модульд сурсан мөрүүдээ хэрэглэ: 正如孔子所说，“三人行，必有我师焉”，我们应该虚心向他人学习 (Күнзийн хэлсэнчлэн «Гурван хүн хамт явбал заавал миний багш болох хүн байна», бид бусдаас даруухан суралцах ёстой). Эсвэл орчин үеийн эрх мэдэл: 鲁迅曾说过… (Лу Шүнь нэгэнтээ … гэсэн) / 有句老话说得好… (хуучны нэгэн үг сайхан хэлсэн байдаг…).\n\nИшлэлийг богино, үнэн зөв, холбогдолтой байлга; зөв байрлуулсан нэг сонгодог мөр таваас дээр.",
      ),
      N("有句老话说得好 is a natural way to introduce a proverb in speech.", "有句老话说得好 нь ярианд зүйр үгийг оруулах байгалийн арга."),
    ],
    [
      ["类比", "lèibǐ", "analogy", "зүйрлэл"],
      ["好比", "hǎobǐ", "is just like", "…-тэй адил"],
      ["驯马", "xùn mǎ", "to train a horse", "морь сургах"],
      ["引经据典", "yǐn jīng jù diǎn", "to quote the classics", "сонгодгоос иш татах"],
      ["虚心", "xūxīn", "modest, open-minded", "даруу"],
      ["老话", "lǎohuà", "old saying", "хуучны үг"],
    ],
    [
      ["学语言好比驯马，急不得。", "Xué yǔyán hǎobǐ xùn mǎ, jí bu de.", "Хэл сурах нь морь сургахтай адил, яарч болохгүй."],
      ["有句老话说得好：“活到老，学到老。”", "Yǒu jù lǎohuà shuō de hǎo: “Huó dào lǎo, xué dào lǎo.”", "Хуучны нэгэн үг сайхан хэлсэн байдаг: «Хүн өтөлтлөө сурна»."],
      ["他的演讲引经据典，很有说服力。", "Tā de yǎnjiǎng yǐn jīng jù diǎn, hěn yǒu shuōfúlì.", "Түүний илтгэл сонгодгоос иш татсан, их үнэмшилтэй байв."],
    ],
    [
      ["What is 类比?", "类比 гэж юу вэ?", ["a quotation", "an analogy", "a statistic", "a joke"], 1],
      ["Which analogy suits a Mongolian audience well?", "Аль зүйрлэл монгол үзэгчдэд сайн тохирох вэ?", ["Learning is like surfing.", "Learning is like training a horse.", "Learning is like skiing.", "Learning is like baseball."], 1],
      ["What does 引经据典 mean?", "引经据典 юу гэсэн утгатай вэ?", ["to argue loudly", "to read the news", "to quote classics and authorities", "to tell jokes"], 2],
      ["What makes a good quotation?", "Сайн ишлэл ямар байх вэ?", ["long", "many in a row", "invented", "short, accurate, relevant"], 3],
    ],
  ),
  L(
    "zc2-rhetorical-questions-advanced",
    ["设问 and 反问: questions that persuade", "设问 ба 反问: ятгах асуултууд"],
    ["Ask and answer your own question, and use advanced rhetorical questions.", "Өөрөө асууж хариулах, ахисан түвшний риторик асуулт хэрэглэх."],
    25,
    [
      T(
        "设问: asking and answering yourself",
        "设问: өөрөө асууж хариулах",
        "设问 is a question the speaker asks and then answers, to guide attention: 为什么草原会退化？原因主要有三个… (Why is the grassland degrading? There are three main reasons…). It structures a speech or essay and keeps listeners engaged.\n\n反问 (rhetorical question) needs no answer, because the answer is obvious and implied: 难道我们能眼看着草原消失吗？ (Can we just watch the grassland disappear? = We cannot). B2 introduced 难道, 何必, 不是…吗; at C2 add 岂 (how could, literary): 岂能坐视不管 (how can we stand by and do nothing?), 何尝 (when has… ever): 我何尝不想去？ (Don't think I don't want to go!), and 谁不…？: 谁不爱自己的家乡？",
        "设问 бол илтгэгч өөрөө асуугаад хариулдаг, анхаарлыг чиглүүлэх асуулт: 为什么草原会退化？原因主要有三个… (Тал нутаг яагаад доройтож байна вэ? Гол гурван шалтгаан бий…). Илтгэл, эсээг бүтэцлэж, сонсогчдын анхаарлыг татна.\n\n反问 (риторик асуулт) хариулт шаарддаггүй, учир нь хариулт нь илэрхий, далд байдаг: 难道我们能眼看着草原消失吗？ (Тал нутаг устахыг бид харсаар суух уу? = Болохгүй). B2-т 难道, 何必, 不是…吗-г сурсан; C2-т 岂 (яаж …, уран зохиолын): 岂能坐视不管 (яаж хараад суух вэ?), 何尝 (хэзээ … байсан юм): 我何尝不想去？ (Би явахыг хүсэхгүй байгаа гэж бодож байна уу!), 谁不…？: 谁不爱自己的家乡？ (Төрсөн нутгаа хайрладаггүй хүн гэж хэн байх вэ?) нэм.",
      ),
      T(
        "Using them well",
        "Сайн хэрэглэх",
        "Use 设问 to introduce the main points of a speech, and 反问 at emotional peaks, especially near the end. Too many rhetorical questions sound aggressive; one or two are powerful.\n\n岂 appears in fixed phrases: 岂有此理 (outrageous! how can this be?), 岂止 (not only, far more than): 岂止是我，大家都这么想 (Not just me, everyone thinks so).",
        "设问-г илтгэлийн гол санааг танилцуулахад, 反问-г сэтгэл хөдлөлийн оргил үед, ялангуяа төгсгөлийн ойролцоо хэрэглэ. Хэт олон риторик асуулт түрэмгий сонсогдоно; нэг хоёр нь хүчтэй.\n\n岂 тогтмол хэллэгт гардаг: 岂有此理 (ямар дээрэлхүү юм бэ! яаж ийм байж болох вэ?), 岂止 (зөвхөн … биш, бүр илүү): 岂止是我，大家都这么想 (Зөвхөн би биш, бүгд ингэж боддог).",
      ),
      N("岂有此理 is a strong expression of outrage — use it about situations, not directly at people.", "岂有此理 нь уур хилэнгийн хүчтэй илэрхийлэл — хүмүүст шууд биш, нөхцөл байдлын тухай хэрэглэ."),
    ],
    [
      ["设问", "shèwèn", "asking and answering one's own question", "өөрөө асууж хариулах"],
      ["反问", "fǎnwèn", "rhetorical question", "риторик асуулт"],
      ["岂", "qǐ", "how could (literary)", "яаж (уран зохиолын)"],
      ["何尝", "hécháng", "when has… ever (rhetorical)", "хэзээ … байсан юм"],
      ["坐视不管", "zuò shì bù guǎn", "to stand by and do nothing", "хараад суух"],
      ["岂有此理", "qǐ yǒu cǐ lǐ", "outrageous!", "ямар дээрэлхүү юм бэ!"],
    ],
    [
      ["为什么要学习中文？因为中国是我们最大的邻国。", "Wèishénme yào xuéxí Zhōngwén? Yīnwèi Zhōngguó shì wǒmen zuì dà de línguó.", "Яагаад хятад хэл сурах ёстой вэ? Учир нь Хятад бол бидний хамгийн том хөрш."],
      ["面对环境危机，我们岂能坐视不管？", "Miànduì huánjìng wēijī, wǒmen qǐ néng zuò shì bù guǎn?", "Байгаль орчны хямралтай тулгараад бид яаж хараад суух вэ?"],
      ["我何尝不想回家，可是工作太忙了。", "Wǒ hécháng bù xiǎng huí jiā, kěshì gōngzuò tài máng le.", "Би гэртээ харимааргүй байгаа юм биш, гэхдээ ажил хэтэрхий завгүй байна."],
    ],
    [
      ["What is 设问?", "设问 гэж юу вэ?", ["a question with no answer", "a question the speaker asks and answers", "a test question", "a joke"], 1],
      ["我们岂能坐视不管？ means…", "我们岂能坐视不管？ гэдэг нь…", ["We should do nothing.", "How can we stand by and do nothing?", "We don't care.", "Let's sit down."], 1],
      ["我何尝不想去 — does the speaker want to go?", "我何尝不想去 — ярьж буй хүн явахыг хүсч байна уу?", ["No", "Not sure", "Yes", "Already went"], 2],
      ["Where are 反问 most powerful in a speech?", "Илтгэлд 反问 хаана хамгийн хүчтэй вэ?", ["in the title", "in every sentence", "in the greeting", "at emotional peaks, near the end"], 3],
    ],
  ),
  L(
    "zc2-debate-format",
    ["The language of a debate competition", "Мэтгэлцээний тэмцээний хэл"],
    ["Roles, procedure and phrases of a Chinese 辩论赛.", "Хятад 辩论赛-ийн үүрэг, журам, хэллэг."],
    25,
    [
      T(
        "How a 辩论赛 works",
        "辩论赛 хэрхэн явагддаг вэ",
        "In a 辩论赛 (debate competition), the 正方 (affirmative side) supports the 辩题 (motion) and the 反方 (negative side) opposes it. Each team has four speakers: 一辩 (first speaker, presents the case: 立论), 二辩 and 三辩 (questioning and rebuttal: 质询, 反驳), 四辩 (closing statement: 总结陈词). The 主席 (chair) controls time; 评委 (judges) decide.\n\nA typical motion: 辩题：网络让人更孤独。正方认为…，反方认为…. University debates in China and international Chinese debate contests are famous for their fast, witty style.",
        "辩论赛 (мэтгэлцээний тэмцээн)-д 正方 (батлах тал) 辩题 (сэдэв)-ийг дэмжиж, 反方 (няцаах тал) эсэргүүцнэ. Баг бүр дөрвөн илтгэгчтэй: 一辩 (нэгдүгээр илтгэгч, байр сууриа танилцуулна: 立论), 二辩 ба 三辩 (асуулт, няцаалт: 质询, 反驳), 四辩 (дүгнэлтийн үг: 总结陈词). 主席 (дарга) цагийг хянаж, 评委 (шүүгчид) шийднэ.\n\nТүгээмэл сэдэв: 辩题：网络让人更孤独。正方认为…，反方认为… (Сэдэв: интернет хүнийг илүү ганцаардуулдаг. Батлах тал … гэж үзнэ, няцаах тал … гэж үзнэ). Хятадын их сургуулийн мэтгэлцээн, хятад хэлний олон улсын мэтгэлцээний тэмцээн хурдан, сэргэлэн хэв маягаараа алдартай.",
      ),
      T(
        "Useful phrases",
        "Хэрэгтэй хэллэг",
        "Opening: 谢谢主席，各位评委，对方辩友，大家好。我方的观点是… (Thank you, chair; judges, opponents, hello everyone. Our position is…). Note 对方辩友 ('friends on the opposing side') — polite even in conflict. Questioning: 请问对方辩友… (May I ask our opponents…). Rebuttal: 对方辩友刚才说…，但是… Closing: 综上所述，我方坚持认为… (In conclusion, we maintain that…).\n\nTime signals: 时间到 (time's up), 还剩三十秒 (thirty seconds left).",
        "Нээлт: 谢谢主席，各位评委，对方辩友，大家好。我方的观点是… (Дарга аа баярлалаа, шүүгчид, эсрэг талын нөхөд, сайн байцгаана уу. Манай байр суурь …). 对方辩友 («эсрэг талын нөхөд»)-г анзаар — зөрчилдөөнд ч эелдэг. Асуулт: 请问对方辩友… (Эсрэг талын нөхдөөс асууя…). Няцаалт: 对方辩友刚才说…，但是… (Эсрэг талын нөхөд саяхан … гэсэн, гэвч…). Дүгнэлт: 综上所述，我方坚持认为… (Дүгнэж хэлэхэд, манай тал … гэдгийг баримталсаар байна).\n\nЦагийн дохио: 时间到 (цаг дууслаа), 还剩三十秒 (гучин секунд үлдлээ).",
      ),
      N("我方 (our side) and 对方 (the other side) replace 我们 and 你们 throughout a formal debate.", "Албан мэтгэлцээнд 我们, 你们-ийн оронд 我方 (манай тал), 对方 (эсрэг тал) хэрэглэдэг."),
    ],
    [
      ["辩论赛", "biànlùnsài", "debate competition", "мэтгэлцээний тэмцээн"],
      ["辩题", "biàntí", "motion, debate topic", "мэтгэлцээний сэдэв"],
      ["正方 / 反方", "zhèngfāng / fǎnfāng", "affirmative / negative side", "батлах тал / няцаах тал"],
      ["对方辩友", "duìfāng biànyǒu", "opponents (polite)", "эсрэг талын нөхөд"],
      ["总结陈词", "zǒngjié chéncí", "closing statement", "дүгнэлтийн үг"],
      ["评委", "píngwěi", "judge (of a contest)", "шүүгч"],
    ],
    [
      ["谢谢主席，各位评委，对方辩友，大家好。", "Xièxie zhǔxí, gèwèi píngwěi, duìfāng biànyǒu, dàjiā hǎo.", "Дарга аа баярлалаа, шүүгчид, эсрэг талын нөхөд, сайн байцгаана уу."],
      ["请问对方辩友，您的数据来自哪里？", "Qǐngwèn duìfāng biànyǒu, nín de shùjù láizì nǎlǐ?", "Эсрэг талын нөхдөөс асууя, таны тоо баримт хаанаас ирсэн бэ?"],
      ["综上所述，我方坚持认为网络让人更近。", "Zōng shàng suǒ shù, wǒfāng jiānchí rènwéi wǎngluò ràng rén gèng jìn.", "Дүгнэж хэлэхэд, манай тал интернет хүмүүсийг ойртуулдаг гэдгийг баримталсаар байна."],
    ],
    [
      ["Which side supports the motion?", "Аль тал сэдвийг дэмждэг вэ?", ["反方", "正方", "评委", "主席"], 1],
      ["How do debaters address their opponents?", "Мэтгэгчид эсрэг талдаа хэрхэн хандах вэ?", ["你们", "对方辩友", "敌人", "那些人"], 1],
      ["Who gives the closing statement?", "Дүгнэлтийн үгийг хэн хэлэх вэ?", ["一辩", "二辩", "四辩", "主席"], 2],
      ["What does 时间到 mean?", "时间到 юу гэсэн утгатай вэ?", ["Start now.", "Thirty seconds left.", "Please continue.", "Time's up."], 3],
    ],
  ),
  L(
    "zc2-dialogue-debate",
    ["Dialogue: debating tradition and modernity", "Харилцан яриа: уламжлал ба орчин үеийн тухай мэтгэлцээн"],
    ["A university debate on whether nomadic life has a future.", "Нүүдлийн амьдрал ирээдүйтэй эсэх тухай их сургуулийн мэтгэлцээн."],
    30,
    [
      T(
        "The debate",
        "Мэтгэлцээн",
        "辩题：游牧生活在现代社会没有前途。\n\n反方一辩（敖登）：谢谢主席，各位评委，对方辩友，大家好。我方认为，游牧生活在现代社会依然有前途。诚然，城市化是大趋势，然而，游牧不仅是一种生产方式，更是一种可持续的生态智慧。\n正方二辩：请问对方辩友，现在年轻牧民纷纷进城，这难道不说明游牧没有前途吗？\n敖登：对方辩友只看到一部分牧民进城，就得出游牧没有前途的结论，这是以偏概全。事实上，据统计，蒙古国仍有约三十万牧民从事畜牧业。\n正方三辩：退一步说，就算有人坚持游牧，收入也远远低于城市。\n敖登：收入低的问题，与其说是游牧本身的问题，不如说是市场和基础设施的问题。如果羊绒等产品能卖出合理的价格，牧民的生活岂不是会大大改善？\n反方四辩：综上所述，游牧生活需要的不是被淘汰，而是被现代化。我方坚持认为，游牧在现代社会依然有前途。谢谢！",
        "Орчуулга:\nСэдэв: Нүүдлийн амьдрал орчин үеийн нийгэмд ирээдүйгүй.\n\nНяцаах талын нэгдүгээр илтгэгч (Одон): Дарга аа баярлалаа, шүүгчид, эсрэг талын нөхөд, сайн байцгаана уу. Манай тал нүүдлийн амьдрал орчин үеийн нийгэмд ирээдүйтэй хэвээр гэж үзэж байна. Хотжилт бол том хандлага гэдэг нь үнэн, гэвч нүүдэл бол зөвхөн үйлдвэрлэлийн хэлбэр биш, тогтвортой экологийн мэргэн ухаан юм.\nБатлах талын хоёрдугаар илтгэгч: Эсрэг талын нөхдөөс асууя, одоо залуу малчид ар араасаа хот руу шилжиж байгаа нь нүүдэл ирээдүйгүйг харуулж байгаа биш гэж үү?\nОдон: Эсрэг талын нөхөд малчдын нэг хэсэг хот руу шилжсэнийг л хараад нүүдэл ирээдүйгүй гэж дүгнэсэн нь хэсгээс бүхэлд нь ерөнхийлсөн хэрэг. Бодит байдал дээр статистикаар Монголд одоо ч 300 мянга орчим малчин мал аж ахуй эрхэлж байна.\nБатлах талын гуравдугаар илтгэгч: Нэг алхам ухарч хэлэхэд, хэн нэг нь нүүдлээ үргэлжлүүлсэн ч орлого нь хотынхоос хамаагүй бага.\nОдон: Орлого багын асуудал нь нүүдэл өөрийн асуудал гэхээсээ илүү зах зээл, дэд бүтцийн асуудал. Ноолуур зэрэг бүтээгдэхүүн боломжийн үнээр зарагдвал малчдын амьдрал эрс сайжрахгүй гэж үү?\nНяцаах талын дөрөвдүгээр илтгэгч: Дүгнэж хэлэхэд, нүүдлийн амьдралд хэрэгтэй нь устгагдах биш, орчин үеийн болох юм. Манай тал нүүдэл орчин үеийн нийгэмд ирээдүйтэй хэвээр гэдгийг баримталсаар байна. Баярлалаа!",
      ),
      T(
        "What makes Odon effective",
        "Одон юугаараа үр дүнтэй вэ",
        "Odon uses the whole module: 诚然…然而 (elegant concession), naming a fallacy (以偏概全), evidence (据统计), reframing (与其说…不如说), a rhetorical question with 岂不是 (wouldn't it…?), and the closing formula (综上所述…不是…而是…，我方坚持认为…).\n\nNotice also the polite form 对方辩友 throughout. Strong debaters are fierce in logic but courteous in manner.",
        "Одон бүх модулийг хэрэглэж байна: 诚然…然而 (гоёмсог хүлээн зөвшөөрөлт), логик алдааг нэрлэх (以偏概全), нотолгоо (据统计), дахин тодорхойлох (与其说…不如说), 岂不是-тэй риторик асуулт (… биш гэж үү?), дүгнэлтийн хэлц (综上所述…不是…而是…，我方坚持认为…).\n\nМөн эелдэг 对方辩友-г бүх турш нь анзаар. Хүчтэй мэтгэгчид логикоороо ширүүн боловч зан харьцаагаараа эелдэг байдаг.",
      ),
      N("岂不是 + adjective/verb + 吗/呢? = 'wouldn't it be…?' — a soft but powerful rhetorical question.", "岂不是 + тэмдэг/үйл үг + 吗/呢? = «… биш гэж үү?» — зөөлөн боловч хүчтэй риторик асуулт."),
    ],
    [
      ["游牧", "yóumù", "nomadic herding", "нүүдлийн мал аж ахуй"],
      ["前途", "qiántú", "future, prospects", "ирээдүй"],
      ["趋势", "qūshì", "trend", "хандлага"],
      ["畜牧业", "xùmùyè", "animal husbandry", "мал аж ахуй"],
      ["淘汰", "táotài", "to eliminate, to phase out", "устгах, шахагдах"],
      ["岂不是", "qǐ bú shì", "wouldn't it be…?", "… биш гэж үү?"],
    ],
    [
      ["游牧不仅是一种生产方式，更是一种生态智慧。", "Yóumù bùjǐn shì yì zhǒng shēngchǎn fāngshì, gèng shì yì zhǒng shēngtài zhìhuì.", "Нүүдэл бол зөвхөн үйлдвэрлэлийн хэлбэр биш, экологийн мэргэн ухаан юм."],
      ["牧民的生活岂不是会大大改善？", "Mùmín de shēnghuó qǐ bú shì huì dàdà gǎishàn?", "Малчдын амьдрал эрс сайжрахгүй гэж үү?"],
      ["游牧生活需要的不是被淘汰，而是被现代化。", "Yóumù shēnghuó xūyào de bú shì bèi táotài, ér shì bèi xiàndàihuà.", "Нүүдлийн амьдралд хэрэгтэй нь устгагдах биш, орчин үеийн болох юм."],
    ],
    [
      ["Which side is Odon on?", "Одон аль талд байна вэ?", ["The affirmative: nomadism has no future", "The negative: nomadism still has a future", "The judges", "The chair"], 1],
      ["What fallacy does Odon name?", "Одон ямар логик алдааг нэрлэсэн бэ?", ["偷换概念", "以偏概全", "不当类比", "人身攻击"], 1],
      ["According to Odon, low herders' income is mainly a problem of…", "Одонгийн хэлснээр малчдын орлого бага байгаа нь гол төлөв … асуудал", ["nomadism itself", "the weather", "markets and infrastructure", "education"], 2],
      ["What is the negative side's final message?", "Няцаах талын эцсийн санаа юу вэ?", ["Nomadism must end.", "Everyone should move to cities.", "Cashmere is too expensive.", "Nomadism needs modernising, not eliminating."], 3],
    ],
  ),
];

export const chineseC2Part3: Module[] = [
  mod(5, "regional-varieties", bi("Regional varieties", "Нутгийн аялгуу, хэлбэрүүд"), bi("Putonghua and the dialects, Beijing speech, Cantonese and Taiwan Mandarin, Inner Mongolia, and an essay on dialect survival.", "Нийтлэг хэл ба аялгуунууд, Бээжингийн яриа, кантон хэл ба Тайванийн мандарин, Өвөр Монгол, аялгуу хадгалах тухай эсээ."), m5),
  mod(6, "persuasion-and-debate", bi("Persuasion and debate", "Ятгалга ба мэтгэлцээн"), bi("诚然…然而 and refutation, analogy and quotation, 设问/反问, debate procedure, and a debate on nomadic life.", "诚然…然而 ба няцаалт, зүйрлэл ба ишлэл, 设问/反问, мэтгэлцээний журам, нүүдлийн амьдралын тухай мэтгэлцээн."), m6),
];
