import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C1 (Advanced), modules 1–2, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 1: Formal written Chinese ───────────── */

const m1 = [
  L(
    "zc1-written-vs-spoken",
    ["Written and spoken pairs", "Бичгийн ба ярианы хос үгс"],
    ["Swap everyday words for their formal equivalents: 若, 均, 亦, 仍, 前往, 购买.", "Өдөр тутмын үгсийг албан хэлбэрээр солих: 若, 均, 亦, 仍, 前往, 购买."],
    25,
    [
      T(
        "Two vocabularies for one language",
        "Нэг хэлний хоёр үгсийн сан",
        "At C1 you must recognise that Chinese has a spoken layer (口语) and a written layer (书面语). Notices, news, contracts and essays use short, often one-character words that come from classical Chinese. Common pairs: 如果 → 若 (if), 都 → 均 / 皆 (all), 也 → 亦 (also), 还 → 仍 / 仍然 (still), 去 → 前往 (go to), 买 → 购买 (buy), 在 → 于 (at, in), 没有 → 未 / 无 (not yet / without), 是 → 为 (to be), 这 → 此 (this).\n\nCompare: 如果你还没买票，也可以到车站去买 (spoken) and 若尚未购票，亦可前往车站购买 (written). The meaning is the same; the second sounds like an official notice.",
        "C1 түвшинд хятад хэл ярианы давхарга (口语), бичгийн давхарга (书面语) гэж хоёр байдгийг таних хэрэгтэй. Зар, мэдээ, гэрээ, эсээнд эртний хятад хэлнээс гаралтай богино, ихэвчлэн нэг ханзтай үгс хэрэглэнэ. Түгээмэл хосууд: 如果 → 若 (хэрэв), 都 → 均 / 皆 (бүгд), 也 → 亦 (мөн), 还 → 仍 / 仍然 (одоо ч), 去 → 前往 (очих), 买 → 购买 (худалдан авах), 在 → 于 (-д), 没有 → 未 / 无 (хараахан … үгүй / -гүй), 是 → 为 (байх), 这 → 此 (энэ).\n\nХарьцуул: 如果你还没买票，也可以到车站去买 (яриа) ба 若尚未购票，亦可前往车站购买 (бичиг). Утга нь ижил; хоёр дахь нь албан ёсны зар шиг сонсогдоно.",
      ),
      T(
        "Do not mix the layers",
        "Давхаргуудыг бүү холь",
        "A common learner mistake is to put one written word into a very spoken sentence: 我若饿了就吃面 sounds strange in a chat with a friend. Choose one register and keep it. In speech, keep 如果, 都, 也; in a formal email, report or HSK essay, the written words show control of the language.\n\nWritten words also combine with each other: 均已 (all already), 仍未 (still not), 亦无 (also without), 前往参加 (go to attend). Learn them as chunks.",
        "Суралцагчдын түгээмэл алдаа бол маш ярианы өгүүлбэрт нэг бичгийн үг оруулах: 我若饿了就吃面 гэж найзтайгаа ярихад хачин сонсогдоно. Нэг хэв маягийг сонгоод бариарай. Ярианд 如果, 都, 也-г хэрэглэ; албан и-мэйл, тайлан, HSK эсээнд бичгийн үгс хэлээ сайн эзэмшсэнийг харуулна.\n\nБичгийн үгс хоорондоо нийлдэг: 均已 (бүгд аль хэдийн), 仍未 (одоо болтол … үгүй), 亦无 (мөн … үгүй), 前往参加 (оролцохоор очих). Тэдгээрийг бүхэл хэллэг болгон цээжил.",
      ),
      N("Test: read a sentence aloud. If it sounds like a train-station announcement, it is written style.", "Шалгах арга: өгүүлбэрээ чангаар уншаад үз. Галт тэрэгний буудлын зарлал шиг сонсогдвол энэ бичгийн хэв маяг."),
    ],
    [
      ["若", "ruò", "if (written)", "хэрэв (бичгийн)"],
      ["均", "jūn", "all, without exception (written)", "бүгд, хамаг (бичгийн)"],
      ["亦", "yì", "also (written)", "мөн (бичгийн)"],
      ["仍然", "réngrán", "still", "одоо ч, хэвээрээ"],
      ["前往", "qiánwǎng", "to go to, to proceed to", "очих, зорих"],
      ["购买", "gòumǎi", "to purchase", "худалдан авах"],
      ["尚未", "shàngwèi", "not yet (written)", "хараахан … үгүй"],
    ],
    [
      ["若有疑问，请前往服务台咨询。", "Ruò yǒu yíwèn, qǐng qiánwǎng fúwùtái zīxún.", "Асуулт байвал үйлчилгээний ширээ рүү очиж лавлана уу."],
      ["参会人员均已到齐。", "Cānhuì rényuán jūn yǐ dàoqí.", "Хуралд оролцогчид бүгд ирж бүрдсэн."],
      ["该问题至今仍未解决。", "Gāi wèntí zhìjīn réng wèi jiějué.", "Энэ асуудал өнөөг хүртэл шийдэгдээгүй хэвээр."],
    ],
    [
      ["Which word is the written form of 都?", "都-ийн бичгийн хэлбэр аль нь вэ?", ["亦", "均", "若", "前往"], 1],
      ["Choose the written equivalent of 如果你还没买票.", "如果你还没买票-гийн бичгийн хэлбэрийг сонго.", ["要是你还不买票", "若尚未购票", "如果尚未买了票", "若你还没购买票吗"], 1],
      ["Which sentence mixes registers badly?", "Аль өгүүлбэр хэв маягийг буруу хольсон бэ?", ["若有疑问，请咨询。", "我若饿了就吃面呗。", "如果饿了就吃面吧。", "此事仍未解决。"], 1],
      ["What does 前往 mean?", "前往 юу гэсэн утгатай вэ?", ["to buy", "to still be", "to go to", "to return"], 2],
    ],
  ),
  L(
    "zc1-yuyi-jiayi-jinxing",
    ["予以, 加以 and 进行", "予以, 加以 ба 进行"],
    ["Use formal 'dummy' verbs that turn actions into nouns.", "Үйлдлийг нэр үг болгодог албан «туслах» үйл үгсийг хэрэглэх."],
    25,
    [
      T(
        "Verbs that carry other verbs",
        "Бусад үйл үгийг «тээгч» үйл үгс",
        "Formal Chinese likes to place a two-character verb after a light verb: 进行调查 (carry out an investigation), 加以改进 (make improvements), 予以批准 (grant approval). The light verb adds weight and formality; the real meaning is in the second verb.\n\n进行 is the most general: 进行讨论, 进行研究, 进行比赛. 加以 suggests treating or handling something that already exists: 对问题加以分析 (analyse the problem). 予以 is very formal and often used by authorities, giving something to someone: 予以表扬 (commend), 予以处罚 (punish), 予以支持 (give support).",
        "Албан хятад хэл хоёр ханзтай үйл үгийг «хөнгөн» үйл үгийн дараа тавих дуртай: 进行调查 (судалгаа хийх), 加以改进 (сайжруулалт хийх), 予以批准 (зөвшөөрөл олгох). Хөнгөн үйл үг жин, албан өнгө нэмнэ; жинхэнэ утга нь хоёр дахь үйл үгэнд байна.\n\n进行 хамгийн ерөнхий: 进行讨论 (хэлэлцүүлэг хийх), 进行研究 (судалгаа хийх), 进行比赛 (тэмцээн явуулах). 加以 нь аль хэдийн байгаа зүйлтэй харьцах, боловсруулах утгатай: 对问题加以分析 (асуудлыг задлан шинжлэх). 予以 маш албан, ихэвчлэн байгууллага хэн нэгэнд ямар нэг зүйл «олгох»-д хэрэглэгдэнэ: 予以表扬 (магтаал олгох), 予以处罚 (шийтгэх), 予以支持 (дэмжлэг үзүүлэх).",
      ),
      T(
        "Grammar rules",
        "Дүрмийн журам",
        "After these verbs the object must be a two-character verb, not a single character and not a noun phrase: 进行研究 is correct, 进行研 or 进行一本书 is wrong. The object of the real action usually moves before the verb with 对: 对这个计划进行修改 (revise this plan). You cannot add 了 or a direct object after the second verb: 进行修改了计划 is wrong.\n\nIn speech, just use the plain verb: 我们改一下这个计划.",
        "Эдгээр үйл үгийн дараа заавал хоёр ханзтай үйл үг орно; нэг ханз эсвэл нэр үгийн хэллэг орохгүй: 进行研究 зөв, 进行研 эсвэл 进行一本书 буруу. Жинхэнэ үйлдлийн тусагдахуун ихэвчлэн 对-ээр үйл үгийн өмнө шилжинэ: 对这个计划进行修改 (энэ төлөвлөгөөг засварлах). Хоёр дахь үйл үгийн ард 了 эсвэл шууд тусагдахуун нэмж болохгүй: 进行修改了计划 буруу.\n\nЯриандаа энгийн үйл үгээ хэрэглэ: 我们改一下这个计划.",
      ),
      N("Mongolian has the same habit: «хэлэлцүүлэг хийх», «судалгаа явуулах». Think of 进行 as «явуулах, хийх».", "Монгол хэлэнд ч ийм зуршил бий: «хэлэлцүүлэг хийх», «судалгаа явуулах». 进行-г «явуулах, хийх» гэж бодоорой."),
    ],
    [
      ["进行", "jìnxíng", "to carry out, to conduct", "явуулах, хийх"],
      ["加以", "jiāyǐ", "to apply (treatment) to", "… хийх (боловсруулах)"],
      ["予以", "yǔyǐ", "to give, to grant (formal)", "олгох, үзүүлэх (албан)"],
      ["批准", "pīzhǔn", "to approve", "батлах, зөвшөөрөх"],
      ["处罚", "chǔfá", "to punish, a penalty", "шийтгэх, шийтгэл"],
      ["修改", "xiūgǎi", "to revise, to amend", "засварлах, өөрчлөх"],
    ],
    [
      ["专家们对该地区的水质进行了调查。", "Zhuānjiāmen duì gāi dìqū de shuǐzhì jìnxíng le diàochá.", "Мэргэжилтнүүд тус бүсийн усны чанарт судалгаа хийв."],
      ["对违反规定的人，将予以处罚。", "Duì wéifǎn guīdìng de rén, jiāng yǔyǐ chǔfá.", "Журам зөрчсөн хүнд шийтгэл ногдуулна."],
      ["这些问题需要认真加以研究。", "Zhèxiē wèntí xūyào rènzhēn jiāyǐ yánjiū.", "Эдгээр асуудлыг нухацтай судлах шаардлагатай."],
    ],
    [
      ["Which phrase is correct?", "Аль хэллэг зөв бэ?", ["进行一个会", "进行讨论", "进行修改了计划", "进行研"], 1],
      ["Which light verb fits best? 学校决定对他___表扬。", "Аль туслах үйл үг хамгийн тохирох вэ? 学校决定对他___表扬。", ["进行", "加以", "予以", "做"], 2],
      ["Where does the object usually go with 进行?", "进行-тэй хэрэглэхэд тусагдахуун ихэвчлэн хаана байрлах вэ?", ["After the second verb", "Before 进行, with 对", "At the end with 了", "It is dropped"], 1],
      ["What is the plain spoken version of 对计划进行修改?", "对计划进行修改-ийн энгийн ярианы хувилбар аль вэ?", ["改一下计划", "修改进行计划", "予以计划", "计划被进行"], 0],
    ],
  ),
  L(
    "zc1-jianyu-jiyu-jiu-eryan",
    ["鉴于, 基于 and 就…而言", "鉴于, 基于 ба 就…而言"],
    ["Frame reasons and points of view in formal writing.", "Албан бичигт шалтгаан, үзэл бодлын хүрээг тогтоох."],
    25,
    [
      T(
        "Giving the grounds: 鉴于 and 基于",
        "Үндэслэл өгөх: 鉴于 ба 基于",
        "鉴于 means 'in view of, considering' and introduces a known situation that leads to a decision: 鉴于天气原因，比赛推迟举行 (In view of the weather, the match is postponed). It almost always opens the sentence and the main clause states an action or decision.\n\n基于 means 'based on' and introduces the basis of a judgement, research or design: 基于以上分析，我们认为… (Based on the analysis above, we believe…). 基于 often appears before nouns such as 事实, 数据, 考虑, 原则.",
        "鉴于 «…-г харгалзан» гэсэн утгатай бөгөөд шийдвэрт хүргэсэн мэдэгдэж буй нөхцөл байдлыг оруулна: 鉴于天气原因，比赛推迟举行 (Цаг агаарын улмаас тэмцээнийг хойшлуулав). Бараг үргэлж өгүүлбэрийг эхлүүлдэг бөгөөд гол өгүүлбэр нь үйлдэл эсвэл шийдвэрийг илэрхийлнэ.\n\n基于 «…-д үндэслэн» гэсэн утгатай, дүгнэлт, судалгаа, загварын үндсийг оруулна: 基于以上分析，我们认为… (Дээрх шинжилгээнд үндэслэн бид … гэж үзэж байна). 基于 ихэвчлэн 事实 (баримт), 数据 (тоо баримт), 考虑 (бодолцол), 原则 (зарчим) зэрэг нэр үгийн өмнө ирнэ.",
      ),
      T(
        "Limiting the view: 就…而言",
        "Хүрээг хязгаарлах: 就…而言",
        "就…而言 (or 就…来说, more spoken) means 'as far as … is concerned': 就价格而言，这款手机很有优势 (In terms of price, this phone has a clear advantage). It narrows the statement to one aspect, which is very useful in essays that compare: 就交通而言，北京比乌兰巴托方便；就空气而言，则不一定.\n\nNotice 则 in the second clause: a formal word for 'on the other hand, then', often used to contrast two aspects.",
        "就…而言 (эсвэл илүү ярианы 就…来说) «… талаасаа» гэсэн утгатай: 就价格而言，这款手机很有优势 (Үнийн хувьд энэ утас давуу талтай). Энэ нь мэдэгдлийг нэг тал руу нарийсгадаг тул харьцуулсан эсээнд маш хэрэгтэй: 就交通而言，北京比乌兰巴托方便；就空气而言，则不一定 (Тээврийн хувьд Бээжин Улаанбаатараас тохиромжтой; агаарын хувьд бол тийм биш байж магадгүй).\n\nХоёр дахь өгүүлбэр дэх 则-г анзаар: «харин, тэгвэл» гэсэн албан үг, хоёр талыг эсрэгцүүлэхэд хэрэглэдэг.",
      ),
      N("鉴于 explains why you act; 基于 explains what you rely on; 就…而言 explains which side you are looking at.", "鉴于 — яагаад үйлдэж буйг, 基于 — юунд тулгуурлаж буйг, 就…而言 — аль талаас нь харж буйг тайлбарлана."),
    ],
    [
      ["鉴于", "jiànyú", "in view of, considering", "…-г харгалзан"],
      ["基于", "jīyú", "based on", "…-д үндэслэн"],
      ["就…而言", "jiù… ér yán", "as far as … is concerned", "… талаасаа"],
      ["则", "zé", "then; on the other hand (written)", "харин, тэгвэл"],
      ["推迟", "tuīchí", "to postpone", "хойшлуулах"],
      ["优势", "yōushì", "advantage", "давуу тал"],
    ],
    [
      ["鉴于目前的情况，公司决定暂停招聘。", "Jiànyú mùqián de qíngkuàng, gōngsī juédìng zàntíng zhāopìn.", "Одоогийн нөхцөл байдлыг харгалзан компани ажилтан авахаа түр зогсоохоор шийдэв."],
      ["基于这些数据，我们提出了三点建议。", "Jīyú zhèxiē shùjù, wǒmen tíchū le sān diǎn jiànyì.", "Эдгээр тоо баримтад үндэслэн бид гурван санал дэвшүүлэв."],
      ["就经验而言，他比别的候选人强。", "Jiù jīngyàn ér yán, tā bǐ biéde hòuxuǎnrén qiáng.", "Туршлагын хувьд тэр бусад нэр дэвшигчээс илүү."],
    ],
    [
      ["Which word fits? ___天气原因，航班取消。", "Аль үг тохирох вэ? ___天气原因，航班取消。", ["基于", "鉴于", "就", "则"], 1],
      ["Which word fits? ___以上分析，我们认为方案可行。", "Аль үг тохирох вэ? ___以上分析，我们认为方案可行。", ["鉴于", "则", "基于", "而言"], 2],
      ["What does 就质量而言 mean?", "就质量而言 юу гэсэн утгатай вэ?", ["because of the quality", "as far as quality is concerned", "based on quality data", "if the quality is good"], 1],
      ["What is the role of 则 in 就交通而言很方便；就空气而言，则不一定?", "就交通而言很方便；就空气而言，则不一定 өгүүлбэрт 则 ямар үүрэгтэй вэ?", ["It marks a question.", "It means 'all'.", "It contrasts the second aspect.", "It means 'postpone'."], 2],
    ],
  ),
  L(
    "zc1-suo-and-qi",
    ["所 and 其", "所 ба 其"],
    ["Two classical words still alive in modern writing.", "Орчин үеийн бичгийн хэлэнд амьд хэвээр буй хоёр эртний үг."],
    25,
    [
      T(
        "所 + verb",
        "所 + үйл үг",
        "所 placed before a verb turns it into 'that which is …ed'. It appears in 所 + verb + 的 + noun: 我所知道的情况 (the situation that I know), 大家所关心的问题 (the issue everyone cares about). Without 所 the meaning is the same, but 所 makes the phrase more formal and clear.\n\nTwo fixed patterns are very common: 为…所 + verb, a formal passive: 这本书为广大读者所喜爱 (This book is loved by a wide readership). And 有所 + two-character verb, meaning 'to some extent': 情况有所改善 (The situation has improved somewhat).",
        "Үйл үгийн өмнө 所 тавихад «…-сан зүйл» гэсэн утга гарна. 所 + үйл үг + 的 + нэр үг загвараар гардаг: 我所知道的情况 (миний мэдэх нөхцөл байдал), 大家所关心的问题 (бүгдийн анхаардаг асуудал). 所-гүйгээр утга нь ижил, гэхдээ 所 хэллэгийг илүү албан, тодорхой болгоно.\n\nХоёр тогтмол загвар маш түгээмэл: 为…所 + үйл үг — албан идэвхгүй хэв: 这本书为广大读者所喜爱 (Энэ ном өргөн уншигчдад таалагддаг). Мөн 有所 + хоёр ханзтай үйл үг — «тодорхой хэмжээгээр»: 情况有所改善 (Нөхцөл байдал тодорхой хэмжээгээр сайжирсан).",
      ),
      T(
        "其: his, her, its, their",
        "其: түүний, тэдний",
        "其 is the written pronoun for 他的 / 她的 / 它的 / 他们的, or sometimes for 他 / 它 as an object: 公司及其员工 (the company and its staff), 尊重其选择 (respect their choice), 使其满意 (make them satisfied). Do not use 其 as a subject at the start of a sentence: 其很好 is wrong.\n\n其 also appears in fixed phrases: 其中 (among them), 其次 (secondly), 其实 (actually), 其他 (other), 极其 (extremely). In essays, 首先…其次…最后 is the standard way to list points.",
        "其 нь 他的 / 她的 / 它的 / 他们的-ийн бичгийн төлөөний үг, заримдаа тусагдахуун болох 他 / 它-ийг орлоно: 公司及其员工 (компани болон түүний ажилчид), 尊重其选择 (тэдний сонголтыг хүндэтгэх), 使其满意 (тэднийг сэтгэл хангалуун болгох). 其-г өгүүлбэрийн эхэнд эзэн болгон бүү хэрэглэ: 其很好 буруу.\n\n其 тогтмол хэллэгт ч гардаг: 其中 (тэдгээрийн дотор), 其次 (хоёрдугаарт), 其实 (үнэндээ), 其他 (бусад), 极其 (туйлын). Эсээнд 首先…其次…最后 (нэгдүгээрт… хоёрдугаарт… эцэст нь) нь санаагаа жагсаах стандарт арга.",
      ),
      N("有所 + verb is a soft, careful way to describe change in reports: 有所提高, 有所下降, 有所不同.", "有所 + үйл үг нь тайланд өөрчлөлтийг зөөлөн, болгоомжтой илэрхийлэх арга: 有所提高 (тодорхой хэмжээгээр нэмэгдсэн), 有所下降 (буурсан), 有所不同 (зарим талаар ялгаатай)."),
    ],
    [
      ["所", "suǒ", "that which (before a verb)", "…-сан зүйл"],
      ["其", "qí", "his, her, its, their (written)", "түүний, тэдний"],
      ["有所", "yǒusuǒ", "to some extent", "тодорхой хэмжээгээр"],
      ["其次", "qícì", "secondly, next", "хоёрдугаарт"],
      ["改善", "gǎishàn", "to improve", "сайжруулах"],
      ["广大", "guǎngdà", "wide, broad, numerous", "өргөн, олон"],
    ],
    [
      ["这正是我们所担心的问题。", "Zhè zhèng shì wǒmen suǒ dānxīn de wèntí.", "Энэ бол яг бидний санаа зовж буй асуудал."],
      ["今年的收入有所增加。", "Jīnnián de shōurù yǒusuǒ zēngjiā.", "Энэ жилийн орлого тодорхой хэмжээгээр нэмэгдэв."],
      ["我们应当尊重学生及其家长的意见。", "Wǒmen yīngdāng zūnzhòng xuéshēng jí qí jiāzhǎng de yìjiàn.", "Бид сурагчид болон тэдний эцэг эхийн санал бодлыг хүндэтгэх ёстой."],
    ],
    [
      ["What does 有所改善 mean?", "有所改善 юу гэсэн утгатай вэ?", ["did not improve", "improved somewhat", "must improve", "improved completely"], 1],
      ["Which sentence is wrong?", "Аль өгүүлбэр буруу бэ?", ["公司及其员工", "使其满意", "其很好", "其中有三个人"], 2],
      ["Complete the formal passive: 这首歌为年轻人___喜爱。", "Албан идэвхгүй хэвийг гүйцээ: 这首歌为年轻人___喜爱。", ["被", "所", "其", "则"], 1],
      ["Which phrase lists a second point in an essay?", "Эсээнд хоёр дахь санааг аль хэллэгээр жагсаах вэ?", ["其实", "其他", "极其", "其次"], 3],
    ],
  ),
  L(
    "zc1-reading-official-notice",
    ["Reading: an official notice", "Уншлага: албан зар"],
    ["Read a university notice in written style and pick out the key information.", "Бичгийн хэв маягаар бичигдсэн их сургуулийн зарыг уншиж, гол мэдээллийг ялгах."],
    30,
    [
      T(
        "The notice (通知)",
        "Зар (通知)",
        "关于寒假期间图书馆开放时间的通知\n\n全体师生：\n鉴于寒假期间读者人数有所减少，经学校批准，图书馆开放时间调整如下：一月十五日至二月二十日，每日上午九时至下午四时开放；春节期间（二月九日至二月十二日）闭馆。\n凡需借阅图书者，均须持本人学生证办理。若有逾期未还者，将予以处罚。如有疑问，请前往图书馆服务台咨询。\n特此通知。\n\n图书馆\n二〇二六年一月五日",
        "Орчуулга: «Өвлийн амралтын үеэр номын сангийн ажиллах цагийн тухай зар. Нийт багш, оюутнуудад: Өвлийн амралтын үеэр уншигчдын тоо тодорхой хэмжээгээр буурсныг харгалзан, сургуулийн зөвшөөрлөөр номын сангийн ажиллах цагийг дараах байдлаар өөрчиллөө: 1-р сарын 15-аас 2-р сарын 20 хүртэл өдөр бүр өглөөний 9-өөс үдээс хойш 4 цаг хүртэл ажиллана; Цагаан сарын (хятад шинэ жил) үеэр (2-р сарын 9–12) хаалттай. Ном зээлэх хүн бүр өөрийн оюутны үнэмлэхтэй ирэх ёстой. Хугацаа хэтрүүлж буцаагаагүй бол шийтгэл ногдуулна. Асуулт байвал номын сангийн үйлчилгээний ширээнд хандана уу. Үүгээр мэдэгдэв. Номын сан, 2026 оны 1-р сарын 5.»",
      ),
      T(
        "How the notice is built",
        "Зар хэрхэн бүтдэг вэ",
        "Official notices follow a fixed pattern: a title starting with 关于…的通知 (notice concerning…), the readers (全体师生：), the reason (鉴于…), the authority (经…批准, 'with the approval of'), the content (调整如下 'adjusted as follows'), rules (凡…均须…), and the closing formula 特此通知 ('hereby notified'), then the issuer and the date.\n\nFind the written words from this module: 鉴于, 有所, 均, 若, 予以, 前往. Notice also 者 (a person who…): 借阅图书者 = people who borrow books, 逾期未还者 = people who have not returned (books) on time.",
        "Албан зар тогтсон бүтэцтэй: 关于…的通知 (…-ийн тухай зар) гэж эхэлсэн гарчиг, хэнд хандсан (全体师生：), шалтгаан (鉴于…), эрх бүхий байгууллага (经…批准 «…-ийн зөвшөөрлөөр»), агуулга (调整如下 «дараах байдлаар өөрчлөв»), дүрэм (凡…均须… «…бүх хүн … ёстой»), төгсгөлийн хэлц 特此通知 («үүгээр мэдэгдэв»), дараа нь зар гаргагч ба огноо.\n\nЭнэ модулийн бичгийн үгсийг ол: 鉴于, 有所, 均, 若, 予以, 前往. Мөн 者 (…-сан хүн)-г анзаар: 借阅图书者 = ном зээлж буй хүмүүс, 逾期未还者 = хугацаандаа буцаагаагүй хүмүүс.",
      ),
      N("You will meet 特此通知 at the end of almost every Chinese notice, from universities to apartment buildings.", "特此通知-г их сургуулиас эхлээд орон сууцны байр хүртэлх бараг бүх хятад зарын төгсгөлд харна."),
    ],
    [
      ["通知", "tōngzhī", "notice, to notify", "зар, мэдэгдэх"],
      ["调整", "tiáozhěng", "to adjust", "тохируулах, өөрчлөх"],
      ["如下", "rúxià", "as follows", "дараах байдлаар"],
      ["闭馆", "bìguǎn", "(of a library or museum) to be closed", "(номын сан, музей) хаалттай"],
      ["逾期", "yúqī", "overdue, past the deadline", "хугацаа хэтэрсэн"],
      ["者", "zhě", "a person who… (written)", "…-сан хүн"],
      ["特此通知", "tècǐ tōngzhī", "hereby notified", "үүгээр мэдэгдэв"],
    ],
    [
      ["经学校批准，考试时间调整如下。", "Jīng xuéxiào pīzhǔn, kǎoshì shíjiān tiáozhěng rúxià.", "Сургуулийн зөвшөөрлөөр шалгалтын цагийг дараах байдлаар өөрчлөв."],
      ["凡参加比赛者，均须提前报名。", "Fán cānjiā bǐsài zhě, jūn xū tíqián bàomíng.", "Тэмцээнд оролцох хүн бүр урьдчилан бүртгүүлэх ёстой."],
      ["春节期间，博物馆闭馆三天。", "Chūnjié qījiān, bówùguǎn bìguǎn sān tiān.", "Хаврын баярын үеэр музей гурван өдөр хаалттай."],
    ],
    [
      ["Why were the library hours changed?", "Номын сангийн цагийг яагаад өөрчилсөн бэ?", ["The building is being repaired.", "There are fewer readers in the holiday.", "Too many books are overdue.", "New staff were hired."], 1],
      ["When is the library closed?", "Номын сан хэзээ хаалттай вэ?", ["Jan 15 – Feb 20", "Every afternoon", "Feb 9 – Feb 12", "On weekends"], 2],
      ["What does 逾期未还者 refer to?", "逾期未还者 хэнийг хэлж байна вэ?", ["people who return books early", "staff on holiday", "people who have not returned books on time", "people without student cards"], 2],
      ["Which phrase closes the notice?", "Аль хэллэгээр зарыг төгсгөсөн бэ?", ["调整如下", "全体师生", "经学校批准", "特此通知"], 3],
    ],
  ),
];

/* ───────────── Module 2: Advanced connectors ───────────── */

const m2 = [
  L(
    "zc1-guran-dan",
    ["固然…但: admittedly… but", "固然…但: мэдээж… гэхдээ"],
    ["Concede a point before you argue against it.", "Эсрэг маргахаасаа өмнө нэг санааг хүлээн зөвшөөрөх."],
    25,
    [
      T(
        "Conceding, then turning",
        "Хүлээн зөвшөөрөөд эргүүлэх",
        "固然 means 'admittedly, it is true that'. The speaker accepts a fact and then turns with 但(是) / 可(是) / 却 to a more important point: 这个办法固然好，但成本太高 (This method is admittedly good, but the cost is too high). 固然 goes after the subject, before the verb or adjective.\n\nThe structure is perfect for balanced essays: you show that you understand the other side before giving your own view. 网上购物固然方便，但也带来了不少问题.",
        "固然 «мэдээж, үнэхээр … нь үнэн» гэсэн утгатай. Ярьж буй хүн нэг баримтыг хүлээн зөвшөөрөөд 但(是) / 可(是) / 却-гоор илүү чухал санаа руу эргэнэ: 这个办法固然好，但成本太高 (Энэ арга мэдээж сайн, гэхдээ зардал нь хэт өндөр). 固然 эзэн үгийн дараа, үйл үг эсвэл тэмдэг үгийн өмнө байрлана.\n\nЭнэ бүтэц тэнцвэртэй эсээнд төгс тохирно: өөрийн байр сууриа хэлэхээсээ өмнө нөгөө талыг ойлгож байгаагаа харуулна. 网上购物固然方便，但也带来了不少问题 (Онлайн худалдан авалт мэдээж тохиромжтой, гэхдээ бас олон асуудал авчирсан).",
      ),
      T(
        "固然 versus 虽然",
        "固然 ба 虽然-ийн ялгаа",
        "虽然…但是 (although… but) is neutral. 固然 is stronger: it confirms the first point as true and valuable, so the contrast that follows sounds more thoughtful. 固然 also has a second use without contrast, with 也: 你去固然好，不去也没关系 (It's good if you go, but it's also fine if you don't) — both options are acceptable.\n\nUnlike 虽然, 固然 cannot stand before the subject: 固然这个办法好 is wrong.",
        "虽然…但是 (хэдийгээр… гэвч) саармаг. 固然 илүү хүчтэй: эхний санааг үнэн, үнэ цэнэтэй гэж баталдаг тул дараагийн эсрэгцэл илүү бодолтой сонсогдоно. 固然 нь эсрэгцэлгүй, 也-тэй хоёр дахь хэрэглээтэй: 你去固然好，不去也没关系 (Чи явбал сайн л даа, явахгүй байсан ч зүгээр) — хоёр сонголт хоёулаа болно.\n\n虽然-аас ялгаатай нь 固然 эзэн үгийн өмнө зогсож чадахгүй: 固然这个办法好 буруу.",
      ),
      N("Position check: subject + 固然 + adjective/verb, + 但 …", "Байрлалын шалгалт: эзэн үг + 固然 + тэмдэг/үйл үг, + 但 …"),
    ],
    [
      ["固然", "gùrán", "admittedly, it is true that", "мэдээж, үнэхээр"],
      ["成本", "chéngběn", "cost (of production)", "өртөг, зардал"],
      ["带来", "dàilái", "to bring about", "авчрах, үүсгэх"],
      ["却", "què", "but, yet (contrary to expectation)", "харин, гэтэл"],
      ["值得", "zhídé", "to be worth", "үнэ цэнэтэй, …-х нь зүйтэй"],
      ["代价", "dàijià", "price, cost (often non-money)", "төлөөс"],
    ],
    [
      ["城市生活固然方便，但压力也大。", "Chéngshì shēnghuó gùrán fāngbiàn, dàn yālì yě dà.", "Хотын амьдрал мэдээж тохиромжтой, гэхдээ дарамт ч их."],
      ["成绩固然重要，可健康更重要。", "Chéngjì gùrán zhòngyào, kě jiànkāng gèng zhòngyào.", "Дүн мэдээж чухал, гэвч эрүүл мэнд илүү чухал."],
      ["你来固然好，不来也没关系。", "Nǐ lái gùrán hǎo, bù lái yě méi guānxi.", "Чи ирвэл сайн л даа, ирэхгүй байсан ч зүгээр."],
    ],
    [
      ["Where does 固然 go?", "固然 хаана байрлах вэ?", ["Before the subject", "After the subject, before the verb", "At the end of the sentence", "After 但"], 1],
      ["Which sentence is correct?", "Аль өгүүлбэр зөв бэ?", ["固然这个办法好，但太贵。", "这个办法好固然，但太贵。", "这个办法固然好，但太贵。", "这个固然办法好，但太贵。"], 2],
      ["What does 固然 add compared with 虽然?", "虽然-тай харьцуулахад 固然 юу нэмдэг вэ?", ["It confirms the first point as valuable.", "It makes a question.", "It shows the future.", "It is more spoken."], 0],
      ["你去固然好，不去也没关系 means…", "你去固然好，不去也没关系 гэдэг нь…", ["You must go.", "You must not go.", "Both going and not going are fine.", "Going is bad."], 2],
    ],
  ),
  L(
    "zc1-shangqie-hekuang",
    ["尚且…何况: even… let alone", "尚且…何况: … ч гэсэн, … бүр ч"],
    ["Argue from a strong case to an even stronger one.", "Хүчтэй жишээнээс бүр ч хүчтэй дүгнэлт рүү маргах."],
    25,
    [
      T(
        "From the easier case to the harder one",
        "Хялбар жишээнээс хэцүү рүү",
        "尚且 means 'even' and presents a case that should be easy; 何况 ('let alone, not to mention') introduces a harder case, where the conclusion is even more obvious: 这个问题老师尚且不会，何况学生呢？ (Even the teacher can't solve this, let alone the students!). The second clause is often a rhetorical question ending in 呢.\n\n尚且 goes after the subject of the first clause. In speech, 连…都…，更别说… expresses the same idea: 连老师都不会，更别说学生了.",
        "尚且 «… ч гэсэн» гэсэн утгатай бөгөөд хялбар байх ёстой тохиолдлыг дурдана; 何况 («… бүр ч, ярих ч юу байх») илүү хэцүү тохиолдлыг оруулж, дүгнэлт бүр ч илэрхий болно: 这个问题老师尚且不会，何况学生呢？ (Энэ асуудлыг багш хүртэл шийдэж чадахгүй байхад сурагчид бүр ч яах вэ!). Хоёр дахь өгүүлбэр ихэвчлэн 呢-ээр төгссөн риторик асуулт байдаг.\n\n尚且 эхний өгүүлбэрийн эзэн үгийн дараа байрлана. Ярианд 连…都…，更别说… ижил санааг илэрхийлнэ: 连老师都不会，更别说学生了.",
      ),
      T(
        "何况 alone",
        "何况 ганцаараа",
        "何况 can also add an extra reason without 尚且: 天这么晚了，何况还下着雨，你就别走了 (It's so late, and besides, it's raining, so don't leave). Here 何况 means 'moreover, besides' and is often followed by 还 or 又.\n\nThis use is common in persuasion: give one reason, then strengthen it with 何况.",
        "何况 нь 尚且-гүйгээр нэмэлт шалтгаан нэмж болно: 天这么晚了，何况还下着雨，你就别走了 (Ийм орой болсон, тэр тусмаа бороо орж байна, битгий яв). Энд 何况 «тэр тусмаа, үүн дээр нэмээд» гэсэн утгатай, ихэвчлэн ард нь 还 эсвэл 又 ирнэ.\n\nЭнэ хэрэглээ ятгахад түгээмэл: нэг шалтгаан хэлээд, 何况-оор түүнийг бэхжүүлнэ.",
      ),
      N("Mongolian «… ч гэсэн …, … бүр ч яах вэ» has exactly the same logic as 尚且…何况.", "Монгол хэлний «… ч гэсэн …, … бүр ч яах вэ» нь 尚且…何况-тэй яг ижил логиктой."),
    ],
    [
      ["尚且", "shàngqiě", "even (the easier case)", "… ч гэсэн"],
      ["何况", "hékuàng", "let alone; moreover", "… бүр ч; тэр тусмаа"],
      ["更别说", "gèng bié shuō", "not to mention (spoken)", "ярих ч юу байх"],
      ["专家", "zhuānjiā", "expert", "мэргэжилтэн"],
      ["普通人", "pǔtōngrén", "ordinary person", "энгийн хүн"],
      ["坚持", "jiānchí", "to persist, to keep at", "тууштай байх"],
    ],
    [
      ["专家尚且说不清楚，何况我们普通人呢？", "Zhuānjiā shàngqiě shuō bù qīngchu, hékuàng wǒmen pǔtōngrén ne?", "Мэргэжилтэн хүртэл тодорхой хэлж чадахгүй байхад бид энгийн хүмүүс бүр ч яах вэ?"],
      ["大人尚且觉得累，何况孩子？", "Dàren shàngqiě juéde lèi, hékuàng háizi?", "Том хүн ч ядарч байхад хүүхэд бүр ч яах вэ?"],
      ["这么远，何况你又不认识路，还是坐出租车吧。", "Zhème yuǎn, hékuàng nǐ yòu bú rènshi lù, háishi zuò chūzūchē ba.", "Ийм хол, тэр тусмаа чи замаа мэдэхгүй, такси суусан нь дээр."],
    ],
    [
      ["In 尚且…何况, which clause is the easier case?", "尚且…何况-д аль нь хялбар тохиолдол вэ?", ["The 何况 clause", "The 尚且 clause", "Both are equal", "Neither"], 1],
      ["Choose the spoken equivalent of 老师尚且不会，何况学生.", "老师尚且不会，何况学生-ийн ярианы хувилбарыг сонго.", ["连老师都不会，更别说学生了。", "老师不会，所以学生会。", "老师固然不会，但学生会。", "如果老师不会，学生就会。"], 0],
      ["In 天晚了，何况还下雨, 何况 means…", "天晚了，何况还下雨-д 何况 нь…", ["but", "if", "moreover, besides", "because of"], 2],
      ["Complete: 这么简单的题他___做错，何况难题呢？", "Гүйцээ: 这么简单的题他___做错，何况难题呢？", ["何况", "固然", "尚且", "鉴于"], 2],
    ],
  ),
  L(
    "zc1-yidan-chufei",
    ["一旦…就 and 除非…否则", "一旦…就 ба 除非…否则"],
    ["Talk about decisive moments and the only conditions that work.", "Шийдвэрлэх мөч, цорын ганц нөхцөлийн тухай ярих."],
    25,
    [
      T(
        "一旦: once, the moment that",
        "一旦: нэгэнт, … л бол",
        "一旦 introduces a possible event that, once it happens, has serious or lasting results: 一旦发生火灾，就要马上离开大楼 (Once a fire breaks out, leave the building at once). The main clause usually has 就 or 便 (written). 一旦 often warns about risk: 密码一旦泄露，后果很严重 (Once a password leaks, the consequences are serious).\n\nCompare with 如果: 如果 is a neutral 'if'; 一旦 stresses the turning point after which things change.",
        "一旦 нь болж мэдэх, болсон даруйдаа ноцтой эсвэл удаан үр дагавартай үйл явдлыг оруулна: 一旦发生火灾，就要马上离开大楼 (Гал гарвал даруй барилгаас гар). Гол өгүүлбэрт ихэвчлэн 就 эсвэл 便 (бичгийн) байна. 一旦 ихэвчлэн эрсдэлийг сануулна: 密码一旦泄露，后果很严重 (Нууц үг задарвал үр дагавар нь ноцтой).\n\n如果-тэй харьцуул: 如果 саармаг «хэрэв»; 一旦 бүх зүйл өөрчлөгдөх эргэлтийн цэгийг онцолно.",
      ),
      T(
        "除非…否则: unless… otherwise",
        "除非…否则: … л биш бол, эс бөгөөс",
        "除非 states the only condition under which something will happen; 否则 / 不然 shows what happens if the condition is not met: 除非你亲自去，否则他不会同意 (Unless you go in person, he won't agree). Another pattern puts the result first: 要想学好中文，除非每天练习 (To learn Chinese well, you have to practise every day).\n\nBe careful with logic: 除非 already contains the idea of 'only if'. Do not add a negative to the 除非 clause by mistake.",
        "除非 нь ямар нэг зүйл болох цорын ганц нөхцөлийг илэрхийлнэ; 否则 / 不然 нь нөхцөл биелэхгүй бол юу болохыг харуулна: 除非你亲自去，否则他不会同意 (Чи өөрөө очихгүй л бол тэр зөвшөөрөхгүй). Өөр загвар үр дүнг эхэнд тавина: 要想学好中文，除非每天练习 (Хятад хэлийг сайн сурахыг хүсвэл өдөр бүр дасгал хийхээс өөр аргагүй).\n\nЛогикоо анхаар: 除非 өөртөө «зөвхөн … бол» гэсэн санааг агуулдаг. 除非-ийн өгүүлбэрт санамсаргүй үгүйсгэл бүү нэм.",
      ),
      N("一旦 = once it happens, everything changes. 除非 = this is the only way.", "一旦 = болсон л бол бүх юм өөрчлөгдөнө. 除非 = энэ л цорын ганц арга."),
    ],
    [
      ["一旦", "yídàn", "once, in case", "нэгэнт, … л бол"],
      ["除非", "chúfēi", "unless, only if", "… л биш бол"],
      ["否则", "fǒuzé", "otherwise", "эс бөгөөс, тэгэхгүй бол"],
      ["泄露", "xièlòu", "to leak (information)", "задрах, алдагдах"],
      ["后果", "hòuguǒ", "consequence", "үр дагавар"],
      ["亲自", "qīnzì", "in person", "биеэр, өөрөө"],
    ],
    [
      ["合同一旦签了，就不能随便改。", "Hétong yídàn qiān le, jiù bù néng suíbiàn gǎi.", "Гэрээнд нэгэнт гарын үсэг зурсан бол дураараа өөрчилж болохгүй."],
      ["除非下大雪，否则比赛照常进行。", "Chúfēi xià dà xuě, fǒuzé bǐsài zhàocháng jìnxíng.", "Их цас орохгүй л бол тэмцээн хэвийн явагдана."],
      ["一旦习惯养成了，改起来就很难。", "Yídàn xíguàn yǎngchéng le, gǎi qǐlái jiù hěn nán.", "Зуршил нэгэнт тогтвол өөрчлөхөд хэцүү."],
    ],
    [
      ["Which word stresses a turning point with serious results?", "Ноцтой үр дагавартай эргэлтийн цэгийг аль үг онцолдог вэ?", ["如果", "一旦", "否则", "尚且"], 1],
      ["除非你道歉，否则她不会原谅你 means…", "除非你道歉，否则她不会原谅你 гэдэг нь…", ["She will forgive you if you don't apologise.", "She will only forgive you if you apologise.", "She has already forgiven you.", "You should not apologise."], 1],
      ["Which word usually follows in the main clause of 一旦?", "一旦-ийн гол өгүүлбэрт ихэвчлэн аль үг ирдэг вэ?", ["就", "却", "何况", "其"], 0],
      ["Choose the best word: 快走吧，___就赶不上车了。", "Хамгийн тохирох үгийг сонго: 快走吧，___就赶不上车了。", ["除非", "一旦", "固然", "不然"], 3],
    ],
  ),
  L(
    "zc1-yimian-yizhi",
    ["以免, 以至于 and 以致", "以免, 以至于 ба 以致"],
    ["Express purpose to avoid something, and results that go too far.", "Ямар нэг зүйлээс зайлсхийх зорилго, хэтэрсэн үр дүнг илэрхийлэх."],
    25,
    [
      T(
        "以免: so as to avoid",
        "以免: … болохгүйн тулд",
        "以免 starts the second clause and names something bad you want to avoid: 出门前请检查门窗，以免发生意外 (Check doors and windows before leaving, so as to avoid accidents). It is more formal than 免得 (B1) and common in instructions and warnings. The subject of the 以免 clause can be left out.\n\n以免 is close to 以防 (in case of): 带上雨伞，以防下雨 (Take an umbrella in case it rains).",
        "以免 хоёр дахь өгүүлбэрийг эхлүүлж, зайлсхийхийг хүсэж буй муу зүйлийг нэрлэнэ: 出门前请检查门窗，以免发生意外 (Гарахаасаа өмнө хаалга цонхоо шалга, осол гарахгүйн тулд). B1-ийн 免得-ээс илүү албан бөгөөд заавар, сануулгад түгээмэл. 以免-ийн өгүүлбэрийн эзэн үгийг орхиж болно.\n\n以免 нь 以防 (…-аас сэргийлж)-той ойролцоо: 带上雨伞，以防下雨 (Бороо орж магадгүй тул шүхрээ ав).",
      ),
      T(
        "以至于 and 以致: so much that",
        "以至于 ба 以致: … тул бүр …",
        "以至于 (or 以至) introduces a result that is the extreme degree of the first clause: 他工作太投入，以至于忘了吃饭 (He was so absorbed in work that he forgot to eat). The result can be neutral or bad.\n\n以致 is similar but almost always introduces a bad, unwanted result, often in formal reports: 管理不善，以致公司损失严重 (Poor management led to serious losses for the company). If the result is good, use 以至于 or 从而, never 以致.",
        "以至于 (эсвэл 以至) нь эхний өгүүлбэрийн хэт туйлын үр дүнг оруулна: 他工作太投入，以至于忘了吃饭 (Тэр ажилдаа хэт автсан тул хоол идэхээ ч мартжээ). Үр дүн нь саармаг эсвэл муу байж болно.\n\n以致 төстэй боловч бараг үргэлж муу, хүсээгүй үр дүнг оруулдаг, ихэвчлэн албан тайланд: 管理不善，以致公司损失严重 (Удирдлага муу байснаас компани ихээхэн хохирол амссан). Үр дүн сайн бол 以至于 эсвэл 从而 хэрэглэ, 以致-г хэзээ ч бүү хэрэглэ.",
      ),
      N("以免 looks forward (avoid a future problem); 以致 looks back (a problem that already happened).", "以免 урагш хардаг (ирээдүйн асуудлаас зайлсхийх); 以致 хойш хардаг (аль хэдийн болсон асуудал)."),
    ],
    [
      ["以免", "yǐmiǎn", "so as to avoid", "… болохгүйн тулд"],
      ["以防", "yǐfáng", "in case of", "…-аас сэргийлж"],
      ["以至于", "yǐzhìyú", "so much that, to the point that", "… тул бүр"],
      ["以致", "yǐzhì", "with the (bad) result that", "… улмаас (муу үр дүн)"],
      ["意外", "yìwài", "accident; unexpected", "осол; гэнэтийн"],
      ["损失", "sǔnshī", "loss, damage", "хохирол, алдагдал"],
    ],
    [
      ["请保存好收据，以免以后出现问题。", "Qǐng bǎocún hǎo shōujù, yǐmiǎn yǐhòu chūxiàn wèntí.", "Дараа асуудал гарахгүйн тулд баримтаа сайн хадгална уу."],
      ["他说得太快，以至于大家都没听懂。", "Tā shuō de tài kuài, yǐzhìyú dàjiā dōu méi tīngdǒng.", "Тэр хэт хурдан ярьсан тул хэн ч ойлгосонгүй."],
      ["司机疲劳驾驶，以致发生了事故。", "Sījī píláo jiàshǐ, yǐzhì fāshēng le shìgù.", "Жолооч ядарсан үедээ жолоо барьсны улмаас осол гарчээ."],
    ],
    [
      ["Which word fits? 开车要慢，___发生事故。", "Аль үг тохирох вэ? 开车要慢，___发生事故。", ["以致", "以免", "以至于", "何况"], 1],
      ["Which word is used almost only for bad results?", "Аль үг бараг зөвхөн муу үр дүнд хэрэглэгддэг вэ?", ["以致", "以免", "从而", "以防"], 0],
      ["Which sentence is wrong?", "Аль өгүүлбэр буруу бэ?", ["他很努力，从而取得了好成绩。", "他很努力，以致取得了好成绩。", "他太累了，以至于睡着了。", "带上外套，以防天冷。"], 1],
      ["What does 以防下雨 mean?", "以防下雨 юу гэсэн утгатай вэ?", ["because it rained", "so that it rains", "in case it rains", "even if it rains"], 2],
    ],
  ),
  L(
    "zc1-dialogue-project",
    ["Dialogue: a project that went wrong", "Харилцан яриа: бүтэлгүйтсэн төсөл"],
    ["Hear the C1 connectors in a meeting about a delayed project.", "Хойшлогдсон төслийн тухай хурлаар C1 холбоос үгсийг сонсох."],
    30,
    [
      T(
        "The meeting",
        "Хурал",
        "经理：这次项目推迟了一个月，大家说说原因吧。\n巴特：时间固然紧，但主要问题是沟通。供应商改了设计，我们却一直不知道，以致后面的工作都得重做。\n王丽：对。连我们部门尚且没收到通知，何况外地的同事呢？\n经理：明白了。以后一旦有变化，就必须马上告诉所有人。\n巴特：我建议每周开一次短会，以免再出现这种情况。\n经理：好。除非有特殊情况，否则每周一上午开会。",
        "Орчуулга:\nМенежер: Энэ удаад төсөл нэг сар хойшиллоо. Шалтгааныг нь ярилцъя.\nБат: Цаг хугацаа мэдээж давчуу байсан, гэхдээ гол асуудал нь харилцаа. Нийлүүлэгч загвараа өөрчилсөн ч бид огт мэдээгүй, улмаар дараагийн бүх ажлыг дахин хийх болсон.\nВан Ли: Тийм. Манай хэлтэс хүртэл мэдэгдэл аваагүй байхад өөр хотын хамт олон бүр ч яах вэ?\nМенежер: Ойлголоо. Цаашид өөрчлөлт гармагц бүх хүнд даруй мэдэгдэх ёстой.\nБат: Ийм зүйл дахин гарахгүйн тулд долоо хоногт нэг удаа богино хурал хийхийг санал болгож байна.\nМенежер: За. Онцгой нөхцөл байхгүй л бол даваа гараг бүрийн өглөө хурална.",
      ),
      T(
        "Notice the connectors",
        "Холбоос үгсийг анзаар",
        "In a few lines you can hear the whole module: 固然…但 (Bat admits time was short but points to the real cause), 以致 (a bad result: work had to be redone), 尚且…何况 (if even our department didn't know, the others certainly didn't), 一旦…就 (the rule for the future), 以免 (the purpose of the weekly meeting) and 除非…否则 (the only exception).\n\nThis density of connectors is typical of C1 speech in meetings: it makes the reasoning clear and sounds professional without being too formal.",
        "Хэдхэн мөрөнд бүх модуль сонсогдоно: 固然…但 (Бат цаг давчуу байсныг хүлээн зөвшөөрөөд жинхэнэ шалтгааныг заана), 以致 (муу үр дүн: ажлыг дахин хийх болсон), 尚且…何况 (манай хэлтэс хүртэл мэдээгүй бол бусад нь бүр ч мэдээгүй), 一旦…就 (ирээдүйн дүрэм), 以免 (долоо хоног тутмын хурлын зорилго), 除非…否则 (цорын ганц үл хамаарах зүйл).\n\nХолбоос үгсийн ийм нягтрал хурал дээрх C1 ярианы онцлог: сэтгэлгээг тодорхой болгож, хэт албан бус ч мэргэжлийн сонсогдуулна.",
      ),
      N("Practise by retelling the meeting in Mongolian, then back in Chinese, using the same connectors.", "Хурлыг монголоор дахин ярьж, дараа нь ижил холбоос үгсээр хятадаар буцааж ярьж дадлага хий."),
    ],
    [
      ["项目", "xiàngmù", "project", "төсөл"],
      ["沟通", "gōutōng", "communication; to communicate", "харилцаа; харилцах"],
      ["供应商", "gōngyìngshāng", "supplier", "нийлүүлэгч"],
      ["设计", "shèjì", "design", "загвар, дизайн"],
      ["部门", "bùmén", "department", "хэлтэс"],
      ["特殊", "tèshū", "special, exceptional", "онцгой"],
    ],
    [
      ["时间固然紧，但主要问题是沟通。", "Shíjiān gùrán jǐn, dàn zhǔyào wèntí shì gōutōng.", "Цаг мэдээж давчуу байсан, гэхдээ гол асуудал нь харилцаа."],
      ["以后一旦有变化，就必须马上告诉所有人。", "Yǐhòu yídàn yǒu biànhuà, jiù bìxū mǎshàng gàosu suǒyǒu rén.", "Цаашид өөрчлөлт гармагц бүх хүнд даруй мэдэгдэх ёстой."],
      ["我建议每周开一次短会，以免再出现这种情况。", "Wǒ jiànyì měi zhōu kāi yí cì duǎn huì, yǐmiǎn zài chūxiàn zhè zhǒng qíngkuàng.", "Ийм зүйл дахин гарахгүйн тулд долоо хоног бүр богино хурал хийхийг санал болгож байна."],
    ],
    [
      ["What was the main cause of the delay, according to Bat?", "Батын хэлснээр хойшлолтын гол шалтгаан юу вэ?", ["Not enough money", "Poor communication", "A holiday", "Too many staff"], 1],
      ["Why did work have to be redone?", "Ажлыг яагаад дахин хийх болсон бэ?", ["The supplier changed the design without telling them.", "The manager was ill.", "The computers broke.", "The client cancelled."], 0],
      ["When will the meeting NOT take place on Monday morning?", "Даваа гарагийн өглөөний хурал хэзээ болохгүй вэ?", ["Never", "When it rains", "In special circumstances", "In the summer"], 2],
      ["Which connector introduces the purpose of the weekly meeting?", "Долоо хоног тутмын хурлын зорилгыг аль холбоос үг оруулсан бэ?", ["以致", "固然", "何况", "以免"], 3],
    ],
  ),
];

export const chineseC1Part1: Module[] = [
  mod(1, "formal-written-chinese", bi("Formal written Chinese", "Албан бичгийн хятад хэл"), bi("Written and spoken word pairs, 予以/加以/进行, 鉴于/基于/就…而言, 所 and 其, and reading an official notice.", "Бичгийн ба ярианы хос үгс, 予以/加以/进行, 鉴于/基于/就…而言, 所 ба 其, албан зар унших."), m1),
  mod(2, "advanced-connectors", bi("Advanced connectors", "Ахисан түвшний холбоос үгс"), bi("固然…但, 尚且…何况, 一旦…就, 除非…否则, 以免/以至于/以致, and a dialogue about a delayed project.", "固然…但, 尚且…何况, 一旦…就, 除非…否则, 以免/以至于/以致, хойшлогдсон төслийн тухай яриа."), m2),
];
