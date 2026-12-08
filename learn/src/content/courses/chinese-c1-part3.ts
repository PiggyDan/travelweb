import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C1 (Advanced), modules 5–6, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 5: Law and society ───────────── */

const m5 = [
  L(
    "zc1-genju-yiju-anzhao",
    ["根据, 依据 and 按照", "根据, 依据 ба 按照"],
    ["Three ways to say 'according to' for rules, laws and plans.", "Дүрэм, хууль, төлөвлөгөөний хувьд «…-ийн дагуу» гэх гурван арга."],
    25,
    [
      T(
        "根据 and 依据: the basis",
        "根据 ба 依据: үндэслэл",
        "根据 is the general word for 'according to, on the basis of': 根据天气预报，明天有雪 (According to the forecast, it will snow tomorrow). It can also be a noun, 'basis, grounds': 你这么说有什么根据？ (What grounds do you have for saying that?).\n\n依据 is more formal and is used especially with laws and regulations: 依据《劳动法》第三十条… (In accordance with Article 30 of the Labour Law…). As a noun it means 'legal or factual basis': 法律依据 (legal basis).",
        "根据 нь «…-ийн дагуу, …-д үндэслэн» гэсэн ерөнхий үг: 根据天气预报，明天有雪 (Цаг агаарын мэдээгээр маргааш цас орно). Мөн нэр үг болж «үндэслэл» гэсэн утгатай: 你这么说有什么根据？ (Чи ингэж хэлэх ямар үндэслэл байна?).\n\n依据 илүү албан бөгөөд ялангуяа хууль, журамтай хэрэглэгдэнэ: 依据《劳动法》第三十条… (Хөдөлмөрийн тухай хуулийн 30 дугаар зүйлийн дагуу…). Нэр үгийн хувьд «хууль зүйн эсвэл баримтын үндэслэл»: 法律依据 (хууль зүйн үндэслэл).",
      ),
      T(
        "按照: following a plan or rule",
        "按照: төлөвлөгөө, дүрмийг дагах",
        "按照 means 'in accordance with' in the sense of following instructions, a plan or a procedure step by step: 请按照说明书操作 (Please operate it according to the instructions), 按照计划，我们下个月出发 (According to plan, we leave next month).\n\nThe difference: 根据 = based on information or evidence; 按照 = following a procedure. 根据调查结果 (based on survey results) but 按照规定办理 (handle it according to the rules). Titles of laws and books are written in 《》.",
        "按照 нь заавар, төлөвлөгөө, журмыг алхам алхмаар дагах утгаар «…-ийн дагуу»: 请按照说明书操作 (Зааврын дагуу ажиллуулна уу), 按照计划，我们下个月出发 (Төлөвлөгөөний дагуу бид ирэх сард гарна).\n\nЯлгаа нь: 根据 = мэдээлэл, нотолгоонд үндэслэх; 按照 = журам дагах. 根据调查结果 (судалгааны дүнд үндэслэн), харин 按照规定办理 (журмын дагуу шийдвэрлэх). Хууль, номын нэрийг 《》 хашилтад бичнэ.",
      ),
      N("Mongolian «…-ийн дагуу» covers all three; in Chinese choose by meaning: evidence (根据), law (依据), procedure (按照).", "Монгол «…-ийн дагуу» гурвууланг нь хамардаг; хятадад утгаар нь сонго: нотолгоо (根据), хууль (依据), журам (按照)."),
    ],
    [
      ["根据", "gēnjù", "according to; basis", "…-д үндэслэн; үндэслэл"],
      ["依据", "yījù", "in accordance with (law); legal basis", "…-ийн дагуу; үндэслэл"],
      ["按照", "ànzhào", "following, according to (a procedure)", "…-ийг дагаж"],
      ["规定", "guīdìng", "regulation, rule", "журам, заалт"],
      ["说明书", "shuōmíngshū", "instruction manual", "заавар"],
      ["条", "tiáo", "article (of a law)", "зүйл (хуулийн)"],
    ],
    [
      ["根据调查结果，大多数学生支持这个计划。", "Gēnjù diàochá jiéguǒ, dàduōshù xuéshēng zhīchí zhège jìhuà.", "Судалгааны дүнгээс үзэхэд ихэнх оюутан энэ төлөвлөгөөг дэмжиж байна."],
      ["依据有关法律，公司必须赔偿损失。", "Yījù yǒuguān fǎlǜ, gōngsī bìxū péicháng sǔnshī.", "Холбогдох хуулийн дагуу компани хохирлыг нөхөн төлөх ёстой."],
      ["请按照规定的时间提交材料。", "Qǐng ànzhào guīdìng de shíjiān tíjiāo cáiliào.", "Материалаа тогтоосон хугацаанд нь өгнө үү."],
    ],
    [
      ["Which word fits a procedure? 请___说明书安装。", "Журамд аль үг тохирох вэ? 请___说明书安装。", ["根据", "按照", "依据", "据说"], 1],
      ["Which word is most typical with laws?", "Хуультай аль үг хамгийн түгээмэл вэ?", ["按照", "据说", "依据", "随着"], 2],
      ["你这么说有什么根据？ — 根据 here is…", "你这么说有什么根据？ — энд 根据 нь…", ["a verb: to follow", "a noun: grounds, basis", "a time word", "a measure word"], 1],
      ["How are titles of laws written in Chinese?", "Хятадад хуулийн нэрийг хэрхэн бичдэг вэ?", ["In “ ”", "In ( )", "In 《》", "In [ ]"], 2],
    ],
  ),
  L(
    "zc1-yingdang-budei",
    ["应当, 须, 不得 and 禁止", "应当, 须, 不得 ба 禁止"],
    ["The language of obligation and prohibition in rules and laws.", "Дүрэм, хуулийн үүрэг ба хоригийн хэл."],
    25,
    [
      T(
        "Obligation",
        "Үүрэг",
        "In laws and rules, obligation is graded. 应当 / 应 (shall, should) is the standard word in Chinese law: 用人单位应当按时支付工资 (The employer shall pay wages on time). 必须 (must) is stronger and also common in speech. 须 (must) is the short written form, often in 均须, 务须 (must by all means): 乘客须系好安全带 (Passengers must fasten seat belts).\n\nIn spoken Chinese, 得 (děi) also means 'have to': 我得走了.",
        "Хууль, дүрэмд үүргийг зэрэглэдэг. 应当 / 应 (… ёстой, … байна) нь хятад хуулийн стандарт үг: 用人单位应当按时支付工资 (Ажил олгогч цалинг цаг тухайд нь олгоно). 必须 (заавал) илүү хүчтэй бөгөөд ярианд ч түгээмэл. 须 (… ёстой) нь богино бичгийн хэлбэр, ихэвчлэн 均须, 务须 (ямар ч байсан заавал)-д: 乘客须系好安全带 (Зорчигчид хамгаалах бүсээ заавал зүүх ёстой).\n\nЯрианы хятад хэлэнд 得 (děi) «… хэрэгтэй» гэсэн утгатай: 我得走了 (Би явах хэрэгтэй боллоо).",
      ),
      T(
        "Prohibition",
        "Хориг",
        "不得 (may not, must not) is the formal prohibition in laws and notices: 未经许可，不得入内 (No entry without permission). 禁止 (prohibit, it is forbidden) is used on signs: 禁止吸烟 (No smoking), 禁止停车 (No parking). 严禁 (strictly forbidden) is even stronger: 严禁酒后驾驶 (Drink-driving is strictly forbidden).\n\nCompare with the spoken 不准, 不许, 别. Notice 未经…, 不得… (without… may not…), a common pattern in contracts and signs.",
        "不得 (… болохгүй, … хориглоно) нь хууль, зарын албан хориг: 未经许可，不得入内 (Зөвшөөрөлгүй орохыг хориглоно). 禁止 (хориглох) тэмдэгт хэрэглэгдэнэ: 禁止吸烟 (Тамхи татахыг хориглоно), 禁止停车 (Зогсоол хориглоно). 严禁 (хатуу хориглоно) бүр ч хүчтэй: 严禁酒后驾驶 (Согтуугаар жолоо барихыг хатуу хориглоно).\n\nЯрианы 不准, 不许, 别-тэй харьцуул. 未经…, 不得… (…-гүйгээр … болохгүй) загварыг анзаар, гэрээ, тэмдэгт түгээмэл.",
      ),
      N("Strength scale: 可以 < 应当 < 必须 / 须; 别 < 不得 < 禁止 < 严禁.", "Хүчний шатлал: 可以 < 应当 < 必须 / 须; 别 < 不得 < 禁止 < 严禁."),
    ],
    [
      ["应当", "yīngdāng", "shall, should (legal)", "… ёстой (хууль)"],
      ["须", "xū", "must (written)", "заавал … ёстой"],
      ["不得", "bùdé", "may not, must not", "… болохгүй"],
      ["禁止", "jìnzhǐ", "to prohibit", "хориглох"],
      ["严禁", "yánjìn", "strictly forbidden", "хатуу хориглоно"],
      ["许可", "xǔkě", "permission, licence", "зөвшөөрөл"],
    ],
    [
      ["未经许可，不得拍照。", "Wèi jīng xǔkě, bùdé pāizhào.", "Зөвшөөрөлгүйгээр зураг авахыг хориглоно."],
      ["公民应当遵守法律。", "Gōngmín yīngdāng zūnshǒu fǎlǜ.", "Иргэд хуулийг дагаж мөрдөх ёстой."],
      ["加油站内严禁吸烟。", "Jiāyóuzhàn nèi yánjìn xīyān.", "Шатахуун түгээх станцад тамхи татахыг хатуу хориглоно."],
    ],
    [
      ["Which is the standard word for 'shall' in Chinese law?", "Хятад хуульд «… ёстой» гэх стандарт үг аль вэ?", ["得", "应当", "别", "可以"], 1],
      ["Which is the strongest prohibition?", "Аль нь хамгийн хүчтэй хориг вэ?", ["别", "不许", "不得", "严禁"], 3],
      ["未经许可，不得入内 means…", "未经许可，不得入内 гэдэг нь…", ["Welcome, please come in.", "No entry without permission.", "Permission is not needed.", "Enter quickly."], 1],
      ["Which word is the short written form of 必须?", "必须-ийн богино бичгийн хэлбэр аль вэ?", ["须", "得", "应", "需"], 0],
    ],
  ),
  L(
    "zc1-fanshi-yilv",
    ["凡是…都, 一律 and 概不", "凡是…都, 一律 ба 概不"],
    ["State rules that apply to everyone without exception.", "Хүн бүрт үл хамаарахгүйгээр хамаарах дүрмийг илэрхийлэх."],
    25,
    [
      T(
        "凡是…都: all who / anything that",
        "凡是…都: …-сан бүхэн",
        "凡是 (or written 凡) opens a sentence and marks a whole category: 'every…, anything that…'. The main clause has 都 or 均 / 一律: 凡是年满十八岁的公民都有选举权 (All citizens aged eighteen or over have the right to vote). 凡购买本店商品者，均可获得一份礼品 (Everyone who buys goods in this shop receives a gift).\n\n凡是 is a strong generalisation. In essays, avoid using it for opinions that are not always true.",
        "凡是 (бичгийн 凡) өгүүлбэрийг эхлүүлж бүхэл ангиллыг тэмдэглэнэ: «…-сан бүхэн, … бүр». Гол өгүүлбэрт 都 эсвэл 均 / 一律 байна: 凡是年满十八岁的公民都有选举权 (Арван найман нас хүрсэн бүх иргэн сонгох эрхтэй). 凡购买本店商品者，均可获得一份礼品 (Манай дэлгүүрээс бараа худалдан авсан хүн бүр бэлэг авна).\n\n凡是 бол хүчтэй ерөнхийлөл. Эсээнд үргэлж үнэн биш санаанд бүү хэрэглэ.",
      ),
      T(
        "一律 and 概不: no exceptions",
        "一律 ба 概不: үл хамаарах зүйлгүй",
        "一律 means 'all, without exception, uniformly': 本店商品一律八折 (All goods in this shop are 20% off), 迟到者一律不得入场 (Latecomers will not be admitted, without exception).\n\n概不 means 'not at all, in no case' and appears on shop signs and receipts: 售出商品，概不退换 (Goods sold cannot be returned or exchanged), 概不负责 (we take no responsibility). In China, consumer law now gives buyers some rights to return goods, so such signs are not always legal.",
        "一律 «бүгд, үл хамааран, адилхан» гэсэн утгатай: 本店商品一律八折 (Манай дэлгүүрийн бүх бараа 20%-ийн хямдралтай), 迟到者一律不得入场 (Хоцорсон хүнийг ямар ч тохиолдолд оруулахгүй).\n\n概不 «огт …-гүй, ямар ч тохиолдолд …-гүй» бөгөөд дэлгүүрийн тэмдэг, баримтад гардаг: 售出商品，概不退换 (Зарагдсан барааг буцаахгүй, солихгүй), 概不负责 (бид ямар ч хариуцлага хүлээхгүй). Хятадад хэрэглэгчийн хууль одоо худалдан авагчид барааг буцаах тодорхой эрх олгодог тул ийм тэмдэг үргэлж хууль ёсны биш.",
      ),
      N("凡 + description + 者 = 'anyone who…' — the standard way rules define a group.", "凡 + тодорхойлолт + 者 = «… хэн боловч» — дүрэмд бүлгийг тодорхойлох стандарт арга."),
    ],
    [
      ["凡是", "fánshì", "every, all that", "…-сан бүхэн"],
      ["一律", "yílǜ", "all, without exception", "үл хамааран бүгд"],
      ["概不", "gàibù", "not at all, in no case", "огт …-гүй"],
      ["退换", "tuìhuàn", "to return or exchange (goods)", "буцаах, солих"],
      ["负责", "fùzé", "to be responsible", "хариуцах"],
      ["选举权", "xuǎnjǔquán", "the right to vote", "сонгох эрх"],
    ],
    [
      ["凡是参加过培训的员工都可以申请。", "Fánshì cānjiā guo péixùn de yuángōng dōu kěyǐ shēnqǐng.", "Сургалтад хамрагдсан бүх ажилтан өргөдөл гаргаж болно."],
      ["贵重物品请自行保管，丢失概不负责。", "Guìzhòng wùpǐn qǐng zìxíng bǎoguǎn, diūshī gàibù fùzé.", "Үнэт эдлэлээ өөрөө хадгална уу, алдагдвал бид хариуцахгүй."],
      ["外来车辆一律不得进入校园。", "Wàilái chēliàng yílǜ bùdé jìnrù xiàoyuán.", "Гаднын тээврийн хэрэгсэл сургуулийн хашаанд нэвтрэхийг хориглоно."],
    ],
    [
      ["Which word usually appears in the main clause after 凡是?", "凡是-ийн дараах гол өгүүлбэрт ихэвчлэн аль үг гардаг вэ?", ["都", "却", "何况", "被"], 0],
      ["售出商品，概不退换 means…", "售出商品，概不退换 гэдэг нь…", ["Goods can be returned within 7 days.", "Goods sold cannot be returned or exchanged.", "All goods are on sale.", "Exchange is free."], 1],
      ["本店商品一律八折 — how much do you pay?", "本店商品一律八折 — та хэдийг төлөх вэ?", ["8%", "20%", "80%", "100%"], 2],
      ["What does 凡…者 mean?", "凡…者 юу гэсэн утгатай вэ?", ["only one person", "nobody", "anyone who…", "the leader"], 2],
    ],
  ),
  L(
    "zc1-rights-and-contracts",
    ["Rights, duties and contracts", "Эрх, үүрэг ба гэрээ"],
    ["Key vocabulary for contracts, rights and disputes.", "Гэрээ, эрх, маргааны гол үгс."],
    25,
    [
      T(
        "Rights and duties",
        "Эрх ба үүрэг",
        "权利 (right) and 义务 (duty, obligation) are a pair: 每个公民都享有权利，也要履行义务 (Every citizen enjoys rights and must also fulfil duties). Notice the verbs: 享有权利 (enjoy rights), 维护权利 (protect rights; 维权 = defend one's rights), 履行义务 (fulfil obligations), 承担责任 (bear responsibility).\n\nDo not confuse 权利 (a right) with 权力 (power, authority), which sound the same: 政府的权力 (the government's power).",
        "权利 (эрх) ба 义务 (үүрэг) хос үг: 每个公民都享有权利，也要履行义务 (Иргэн бүр эрх эдэлж, мөн үүрэг хүлээнэ). Үйл үгсийг анзаар: 享有权利 (эрх эдлэх), 维护权利 (эрхээ хамгаалах; 维权 = эрхээ хамгаалах), 履行义务 (үүргээ биелүүлэх), 承担责任 (хариуцлага хүлээх).\n\n权利 (эрх)-ийг ижил дуудлагатай 权力 (эрх мэдэл)-тэй бүү андуур: 政府的权力 (засгийн газрын эрх мэдэл).",
      ),
      T(
        "Contract language",
        "Гэрээний хэл",
        "A contract (合同 / 协议) is signed (签订 / 签署) by two parties: 甲方 (Party A) and 乙方 (Party B). It has 条款 (clauses), a 期限 (term, period) and a 押金 (deposit). Breaking it is 违约 (breach of contract), which leads to 违约金 (penalty) or 赔偿 (compensation). A contract takes effect: 本合同自签字之日起生效 (This contract takes effect from the date of signing).\n\nIf there is a dispute (纠纷), parties first 协商 (negotiate); if that fails, they go to 仲裁 (arbitration) or 起诉 (sue).",
        "Гэрээг (合同 / 协议) хоёр тал байгуулна (签订 / 签署): 甲方 (А тал), 乙方 (Б тал). Гэрээнд 条款 (заалт), 期限 (хугацаа), 押金 (барьцаа мөнгө) байна. Гэрээ зөрчих нь 违约 бөгөөд 违约金 (алданги) эсвэл 赔偿 (нөхөн төлбөр)-д хүргэнэ. Гэрээ хүчин төгөлдөр болох: 本合同自签字之日起生效 (Энэхүү гэрээ гарын үсэг зурсан өдрөөс эхлэн хүчин төгөлдөр болно).\n\nМаргаан (纠纷) гарвал талууд эхлээд 协商 (зөвшилцөх); бүтэхгүй бол 仲裁 (арбитр) эсвэл 起诉 (шүүхэд нэхэмжлэл гаргах)-д ханддаг.",
      ),
      N("自…之日起 (from the day of…) is a fixed phrase in contracts: 自2027年1月1日起施行 (in force from 1 January 2027).", "自…之日起 (…-ийн өдрөөс эхлэн) нь гэрээний тогтмол хэллэг: 自2027年1月1日起施行 (2027 оны 1-р сарын 1-нээс эхлэн мөрдөнө)."),
    ],
    [
      ["权利", "quánlì", "right (legal)", "эрх"],
      ["义务", "yìwù", "duty, obligation", "үүрэг"],
      ["甲方 / 乙方", "jiǎfāng / yǐfāng", "Party A / Party B", "А тал / Б тал"],
      ["违约", "wéiyuē", "to breach a contract", "гэрээ зөрчих"],
      ["赔偿", "péicháng", "to compensate; compensation", "нөхөн төлөх"],
      ["押金", "yājīn", "deposit", "барьцаа мөнгө"],
      ["纠纷", "jiūfēn", "dispute", "маргаан"],
    ],
    [
      ["消费者有权维护自己的合法权利。", "Xiāofèizhě yǒu quán wéihù zìjǐ de héfǎ quánlì.", "Хэрэглэгч өөрийн хууль ёсны эрхээ хамгаалах эрхтэй."],
      ["如乙方违约，应向甲方支付违约金。", "Rú yǐfāng wéiyuē, yīng xiàng jiǎfāng zhīfù wéiyuējīn.", "Хэрэв Б тал гэрээг зөрчвөл А талд алданги төлнө."],
      ["双方应先协商解决纠纷。", "Shuāngfāng yīng xiān xiéshāng jiějué jiūfēn.", "Хоёр тал маргааныг эхлээд зөвшилцөж шийдвэрлэх ёстой."],
    ],
    [
      ["What is the difference between 权利 and 权力?", "权利 ба 权力-ийн ялгаа юу вэ?", ["No difference", "权利 = a right; 权力 = power", "权利 = power; 权力 = a right", "Both mean duty"], 1],
      ["What does 违约 mean?", "违约 юу гэсэн утгатай вэ?", ["to sign a contract", "to breach a contract", "to pay a deposit", "to negotiate"], 1],
      ["Which verb goes with 义务?", "义务-тэй аль үйл үг хамт хэрэглэгддэг вэ?", ["享有", "维护", "履行", "签订"], 2],
      ["If negotiation fails, the parties may go to…", "Зөвшилцөл бүтэхгүй бол талууд … хандаж болно", ["押金", "甲方", "条款", "仲裁"], 3],
    ],
  ),
  L(
    "zc1-dialogue-renting",
    ["Dialogue: renting a flat in Beijing", "Харилцан яриа: Бээжинд байр түрээслэх"],
    ["A Mongolian student checks a rental contract with a landlord.", "Монгол оюутан байрны эзэнтэй түрээсийн гэрээг шалгана."],
    30,
    [
      T(
        "Reading the contract together",
        "Гэрээг хамт уншиж байна",
        "房东：这是租房合同，您看看，没问题就签字吧。\n额尔登：好的。我想先确认几个条款。押金是一个月的房租，对吗？\n房东：对。按照合同，租期满了，房子没有损坏的话，押金全部退还。\n额尔登：第五条说“乙方不得转租”，那如果我的朋友来住几天呢？\n房东：短期来玩没关系，但不能长期住，更不能收钱转租。\n额尔登：明白。还有，如果我提前退租，算违约吗？\n房东：凡是提前退租的，都须提前一个月通知我，否则押金不退。\n额尔登：那暖气费和物业费由谁承担？\n房东：根据合同第八条，物业费由甲方负责，暖气费由乙方支付。\n额尔登：好，我没有问题了。",
        "Орчуулга:\nБайрны эзэн: Энэ бол түрээсийн гэрээ, үзээрэй, асуудалгүй бол гарын үсэг зураарай.\nЭрдэнэ: За. Хэд хэдэн заалтыг эхлээд тодруулмаар байна. Барьцаа нь нэг сарын түрээс, тийм үү?\nБайрны эзэн: Тийм. Гэрээний дагуу түрээсийн хугацаа дуусахад байр гэмтээгүй бол барьцааг бүтнээр нь буцаана.\nЭрдэнэ: Тав дугаар зүйлд «Б тал дамжуулан түрээслүүлэхийг хориглоно» гэжээ. Найз маань хэд хоног ирж байвал яах вэ?\nБайрны эзэн: Богино хугацаагаар зочлоход зүгээр, гэхдээ удаан амьдарч болохгүй, мөнгө аваад дамжуулан түрээслүүлж бүр ч болохгүй.\nЭрдэнэ: Ойлголоо. Бас хугацаанаас өмнө гарвал гэрээ зөрчсөнд тооцогдох уу?\nБайрны эзэн: Хугацаанаас өмнө гарах хүн бүр нэг сарын өмнө надад мэдэгдэх ёстой, эс бөгөөс барьцааг буцаахгүй.\nЭрдэнэ: Халаалтын төлбөр, байрны үйлчилгээний төлбөрийг хэн хариуцах вэ?\nБайрны эзэн: Гэрээний найм дугаар зүйлийн дагуу үйлчилгээний төлбөрийг А тал, халаалтын төлбөрийг Б тал төлнө.\nЭрдэнэ: За, надад асуулт алга.",
      ),
      T(
        "Language to check before you sign",
        "Гарын үсэг зурахаас өмнө шалгах хэл",
        "Erdene uses the module's language naturally: 按照合同 (according to the contract), 不得转租 (may not sublet), 凡是…都须…，否则… (everyone who… must…, otherwise…), 由…承担 / 由…负责 / 由…支付 (to be borne / handled / paid by…), 根据合同第八条 (according to Article 8).\n\n由 + person + verb is the standard way to say who is responsible for what in contracts.",
        "Эрдэнэ модулийн хэлийг байгалийн жамаар хэрэглэж байна: 按照合同 (гэрээний дагуу), 不得转租 (дамжуулан түрээслүүлэхийг хориглоно), 凡是…都须…，否则… (… хүн бүр … ёстой, эс бөгөөс …), 由…承担 / 由…负责 / 由…支付 (…-ийн хариуцах / төлөх), 根据合同第八条 (гэрээний найм дугаар зүйлийн дагуу).\n\n由 + хүн + үйл үг нь гэрээнд хэн юуг хариуцахыг илэрхийлэх стандарт арга.",
      ),
      N("In northern China heating (暖气) is a big cost, just like in Ulaanbaatar — always ask who pays it.", "Хятадын хойд хэсэгт халаалт (暖气) Улаанбаатартай адил их зардал — хэн төлөхийг үргэлж асуугаарай."),
    ],
    [
      ["房东", "fángdōng", "landlord", "байрны эзэн"],
      ["租期", "zūqī", "lease term", "түрээсийн хугацаа"],
      ["转租", "zhuǎnzū", "to sublet", "дамжуулан түрээслүүлэх"],
      ["退租", "tuìzū", "to end a lease, move out", "түрээсээ цуцлах"],
      ["暖气费", "nuǎnqìfèi", "heating fee", "халаалтын төлбөр"],
      ["物业费", "wùyèfèi", "property management fee", "байрны үйлчилгээний төлбөр"],
      ["承担", "chéngdān", "to bear, to undertake", "хариуцах"],
    ],
    [
      ["押金是一个月的房租。", "Yājīn shì yí ge yuè de fángzū.", "Барьцаа нь нэг сарын түрээс."],
      ["乙方不得转租。", "Yǐfāng bùdé zhuǎnzū.", "Б тал дамжуулан түрээслүүлэхийг хориглоно."],
      ["物业费由甲方负责，暖气费由乙方支付。", "Wùyèfèi yóu jiǎfāng fùzé, nuǎnqìfèi yóu yǐfāng zhīfù.", "Үйлчилгээний төлбөрийг А тал хариуцаж, халаалтын төлбөрийг Б тал төлнө."],
    ],
    [
      ["How much is the deposit?", "Барьцаа хэд вэ?", ["Two months' rent", "One month's rent", "Half a month's rent", "No deposit"], 1],
      ["What must Erdene do if he leaves early?", "Эрдэнэ эрт гарвал юу хийх ёстой вэ?", ["Pay a fine of two months", "Find a new tenant", "Tell the landlord one month in advance", "Nothing"], 2],
      ["Who pays the heating fee?", "Халаалтын төлбөрийг хэн төлөх вэ?", ["The landlord (Party A)", "The tenant (Party B)", "The city", "They share it"], 1],
      ["Is a friend staying a few days allowed?", "Найз хэд хоног байхыг зөвшөөрөх үү?", ["No, never", "Only if he pays rent", "Only in summer", "Yes, a short visit is fine"], 3],
    ],
  ),
];

/* ───────────── Module 6: Mind and health ───────────── */

const m6 = [
  L(
    "zc1-psychology-vocabulary",
    ["Emotions and mental health", "Сэтгэл хөдлөл ба сэтгэцийн эрүүл мэнд"],
    ["Talk about stress, anxiety and well-being with precise words.", "Дарамт, түгшүүр, сайн сайхан байдлын тухай нарийн үгээр ярих."],
    25,
    [
      T(
        "Naming feelings precisely",
        "Мэдрэмжээ нарийн нэрлэх",
        "Beyond 高兴 and 难过, a C1 speaker uses: 焦虑 (anxious), 沮丧 (dejected, discouraged), 烦躁 (irritable, restless), 孤独 (lonely), 委屈 (feeling wronged), 欣慰 (gratified, relieved), 自豪 (proud), 惭愧 (ashamed). 情绪 means 'mood, emotions': 情绪稳定 (emotionally stable), 情绪低落 (in low spirits), 控制情绪 (control one's emotions).\n\n委屈 is very Chinese and hard to translate: the feeling when you are treated unfairly and cannot defend yourself. 他受了委屈 (He was treated unfairly).",
        "高兴 (баяртай), 难过 (гунигтай)-аас гадна C1 түвшний хүн хэрэглэнэ: 焦虑 (түгшүүртэй), 沮丧 (урам хугарсан), 烦躁 (уцаартай, тайван бус), 孤独 (ганцаардмал), 委屈 (гомдолтой, шударга бусаар хандуулсан), 欣慰 (сэтгэл ханамжтай, тайвширсан), 自豪 (бахархалтай), 惭愧 (ичсэн). 情绪 «сэтгэлийн байдал»: 情绪稳定 (сэтгэл санаа тогтвортой), 情绪低落 (сэтгэл санаа унасан), 控制情绪 (сэтгэл хөдлөлөө хянах).\n\n委屈 нь маш хятад, орчуулахад хэцүү үг: шударга бусаар хандуулж, өөрийгөө хамгаалж чадахгүй байх мэдрэмж. 他受了委屈 (Түүнд шударга бусаар хандсан).",
      ),
      T(
        "Stress and support",
        "Дарамт ба дэмжлэг",
        "压力 (pressure, stress): 压力很大, 减轻压力 (reduce stress), 缓解压力 (relieve stress). 心理健康 (mental health), 心理咨询 (psychological counselling), 心理医生 (psychologist), 抑郁症 (depression), 失眠 (insomnia). To support someone: 想开点 (try to look on the bright side), 别憋在心里 (don't keep it bottled up), 有什么需要尽管说 (if you need anything, just say).\n\nTalking about mental health is becoming more open in both China and Mongolia, especially among young people.",
        "压力 (дарамт, стресс): 压力很大 (дарамт их), 减轻压力 (дарамтыг бууруулах), 缓解压力 (стрессийг тайлах). 心理健康 (сэтгэцийн эрүүл мэнд), 心理咨询 (сэтгэл зүйн зөвлөгөө), 心理医生 (сэтгэл зүйч), 抑郁症 (сэтгэл гутрал), 失眠 (нойргүйдэл). Хэн нэгнийг дэмжих: 想开点 (сайн талаас нь бодоорой), 别憋在心里 (дотроо бүү хадгал), 有什么需要尽管说 (юу хэрэгтэй байвал шууд хэлээрэй).\n\nСэтгэцийн эрүүл мэндийн тухай ярих нь Хятад, Монголд, ялангуяа залуучуудын дунд улам нээлттэй болж байна.",
      ),
      N("缓解 is used for relieving symptoms or tension: 缓解疼痛, 缓解压力, 缓解交通拥堵.", "缓解 нь шинж тэмдэг, хурцадмал байдлыг намдаахад хэрэглэгдэнэ: 缓解疼痛 (өвдөлт намдаах), 缓解压力 (стресс тайлах), 缓解交通拥堵 (түгжрэл бууруулах)."),
    ],
    [
      ["焦虑", "jiāolǜ", "anxious; anxiety", "түгшүүртэй; түгшүүр"],
      ["沮丧", "jǔsàng", "dejected, discouraged", "урам хугарсан"],
      ["委屈", "wěiqu", "feeling wronged", "гомдолтой"],
      ["情绪", "qíngxù", "mood, emotions", "сэтгэл санаа"],
      ["缓解", "huǎnjiě", "to relieve, to ease", "намдаах, тайлах"],
      ["心理咨询", "xīnlǐ zīxún", "counselling", "сэтгэл зүйн зөвлөгөө"],
      ["失眠", "shīmián", "insomnia", "нойргүйдэл"],
    ],
    [
      ["考试前很多学生会感到焦虑。", "Kǎoshì qián hěn duō xuéshēng huì gǎndào jiāolǜ.", "Шалгалтын өмнө олон оюутан түгшүүр мэдэрдэг."],
      ["有心事别憋在心里，跟朋友聊聊吧。", "Yǒu xīnshì bié biē zài xīnli, gēn péngyou liáoliao ba.", "Сэтгэл зовоосон зүйл байвал дотроо бүү хадгал, найзтайгаа ярилц."],
      ["运动可以有效地缓解压力。", "Yùndòng kěyǐ yǒuxiào de huǎnjiě yālì.", "Дасгал хөдөлгөөн стрессийг үр дүнтэй тайлж чадна."],
    ],
    [
      ["Which word means 'feeling wronged, treated unfairly'?", "Аль үг «шударга бусаар хандуулсан мэт гомдох» гэсэн утгатай вэ?", ["自豪", "委屈", "欣慰", "焦虑"], 1],
      ["Which verb fits? 听音乐可以___压力。", "Аль үйл үг тохирох вэ? 听音乐可以___压力。", ["缓解", "增加", "履行", "享有"], 0],
      ["情绪低落 means…", "情绪低落 гэдэг нь…", ["very excited", "emotionally stable", "in low spirits", "angry"], 2],
      ["What does 想开点 encourage?", "想开点 юуг уриалж байна вэ?", ["Work harder", "Sleep more", "Open the window", "Look on the bright side"], 3],
    ],
  ),
  L(
    "zc1-weibi-bujiande",
    ["未必, 不见得 and 不一定", "未必, 不见得 ба 不一定"],
    ["Disagree gently by saying something is 'not necessarily' true.", "Ямар нэг зүйл «заавал тийм биш» гэж зөөлөн санал зөрөх."],
    25,
    [
      T(
        "Three ways to say 'not necessarily'",
        "«Заавал тийм биш» гэх гурван арга",
        "不一定 is neutral and common in speech: 贵的不一定好 (Expensive things are not necessarily good). 未必 is more formal and slightly more doubtful: 他未必会同意 (He may not necessarily agree). 不见得 is spoken and expresses polite disagreement with someone's assumption: 你以为他是专家？我看不见得 (You think he's an expert? I'm not so sure).\n\nAll three go before the verb or adjective. They are softer than a flat 不: compare 这个办法不好 (this method is bad) with 这个办法未必好 (this method isn't necessarily good).",
        "不一定 саармаг бөгөөд ярианд түгээмэл: 贵的不一定好 (Үнэтэй нь заавал сайн гэсэн үг биш). 未必 илүү албан, арай илүү эргэлзээтэй: 他未必会同意 (Тэр заавал зөвшөөрнө гэж үгүй). 不见得 ярианы бөгөөд хэн нэгний таамаглалтай эелдэгээр санал зөрөхийг илэрхийлнэ: 你以为他是专家？我看不见得 (Чи түүнийг мэргэжилтэн гэж бодож байна уу? Би тийм гэж бодохгүй байна).\n\nГурвуулаа үйл үг эсвэл тэмдэг үгийн өмнө ирнэ. Энгийн 不-ээс зөөлөн: 这个办法不好 (энэ арга муу) ба 这个办法未必好 (энэ арга заавал сайн гэж үгүй)-г харьцуул.",
      ),
      T(
        "In arguments and essays",
        "Маргаан ба эсээнд",
        "未必 is excellent in essays for challenging a common belief: 有人认为考上名牌大学就能成功，其实未必 (Some think getting into a famous university guarantees success, but that's not necessarily so). The phrase 其实未必 / 那可不一定 can even stand alone as a reply.\n\nThe structure 未必 + 就 adds emphasis: 有钱未必就幸福 (Having money doesn't necessarily mean happiness).",
        "未必 нь эсээнд нийтлэг итгэл үнэмшлийг эргэлзэхэд маш тохиромжтой: 有人认为考上名牌大学就能成功，其实未必 (Зарим хүн нэр хүндтэй их сургуульд орвол амжилтад хүрнэ гэж боддог, гэвч үнэндээ заавал тийм биш). 其实未必 / 那可不一定 хэллэг ганцаараа хариулт болж чадна.\n\n未必 + 就 бүтэц онцлол нэмнэ: 有钱未必就幸福 (Мөнгөтэй байх нь заавал аз жаргал гэсэн үг биш).",
      ),
      N("Mongolian «заавал тийм биш», «тийм гэж үгүй» = 不一定 / 未必.", "Монгол «заавал тийм биш», «тийм гэж үгүй» = 不一定 / 未必."),
    ],
    [
      ["未必", "wèibì", "not necessarily (written)", "заавал … биш"],
      ["不见得", "bújiànde", "not necessarily, I doubt it (spoken)", "тийм гэж үгүй"],
      ["不一定", "bù yídìng", "not necessarily", "заавал биш"],
      ["名牌", "míngpái", "famous brand", "нэрт брэнд"],
      ["以为", "yǐwéi", "to (wrongly) think", "(буруу) бодох"],
      ["幸福", "xìngfú", "happy; happiness", "аз жаргал"],
    ],
    [
      ["网上的消息未必都是真的。", "Wǎngshàng de xiāoxi wèibì dōu shì zhēn de.", "Интернэт дэх мэдээ бүгд заавал үнэн гэж үгүй."],
      ["他说明天会下雨，我看不见得。", "Tā shuō míngtiān huì xià yǔ, wǒ kàn bújiànde.", "Тэр маргааш бороо орно гэсэн, би тийм гэж бодохгүй байна."],
      ["读书多的人未必就有智慧。", "Dú shū duō de rén wèibì jiù yǒu zhìhuì.", "Их ном уншсан хүн заавал мэргэн ухаантай гэсэн үг биш."],
    ],
    [
      ["Which is the most formal?", "Аль нь хамгийн албан вэ?", ["不见得", "不一定", "未必", "不好"], 2],
      ["贵的不一定好 means…", "贵的不一定好 гэдэг нь…", ["Expensive things are bad.", "Expensive things are not necessarily good.", "Cheap things are good.", "Everything is expensive."], 1],
      ["Which reply expresses polite doubt about someone's assumption?", "Аль хариулт хэн нэгний таамаглалд эелдгээр эргэлзэж байна вэ?", ["我看不见得。", "对，没错。", "当然了。", "就是这样。"], 0],
      ["Where do these words go?", "Эдгээр үг хаана байрлах вэ?", ["At the end", "Before the verb or adjective", "After the object", "Before the subject only"], 1],
    ],
  ),
  L(
    "zc1-buyoude-bujin",
    ["不由得, 不禁 and 忍不住", "不由得, 不禁 ба 忍不住"],
    ["Describe reactions you cannot control.", "Хянаж чадахгүй хариу үйлдлийг тайлбарлах."],
    25,
    [
      T(
        "Involuntary reactions",
        "Өөрийн эрхгүй хариу үйлдэл",
        "All three mean 'cannot help (doing)'. 忍不住 is the most spoken and common: 听到这个消息，她忍不住哭了 (Hearing the news, she couldn't help crying). 不禁 is written and literary: 看到家乡的草原，他不禁想起了童年 (Seeing the grassland of his hometown, he couldn't help remembering his childhood). 不由得 means 'involuntarily, can't help but' and often follows a cause: 听他这么一说，我不由得紧张起来 (Hearing him say that, I couldn't help getting nervous).\n\nThey are followed by a verb phrase, usually an emotional or physical reaction: 笑, 哭, 叹气 (sigh), 想起, 担心.",
        "Гурвуулаа «өөрийн эрхгүй …» гэсэн утгатай. 忍不住 хамгийн ярианы, түгээмэл: 听到这个消息，她忍不住哭了 (Энэ мэдээг сонсоод тэр уйлахаа барьж чадсангүй). 不禁 бичгийн, уран зохиолын: 看到家乡的草原，他不禁想起了童年 (Нутгийнхаа талыг хараад тэр өөрийн эрхгүй бага насаа дурсав). 不由得 «өөрийн эрхгүй, … зайлшгүй» бөгөөд ихэвчлэн шалтгааны ард ирнэ: 听他这么一说，我不由得紧张起来 (Түүний ингэж хэлэхийг сонсоод би өөрийн эрхгүй сандарч эхлэв).\n\nАрд нь үйл үгийн хэллэг, ихэвчлэн сэтгэл хөдлөлийн эсвэл биеийн хариу үйлдэл ирнэ: 笑 (инээх), 哭 (уйлах), 叹气 (санаа алдах), 想起 (дурсах), 担心 (санаа зовох).",
      ),
      T(
        "忍不住 in negative and positive",
        "忍不住 үгүйсгэл ба батлалд",
        "忍不住 has a positive form, 忍得住 (can hold back), and can take an object: 我实在忍不住了 (I really can't stand it any more). 不禁 and 不由得 cannot be used this way.\n\nIn stories, 不禁 and 不由得 make the narration sound literary. Use 忍不住 in conversation.",
        "忍不住 нь батлах хэлбэртэй, 忍得住 (тэвчиж чадна), мөн бие даан хэрэглэгдэж болно: 我实在忍不住了 (Би үнэхээр тэвчиж чадахаа больлоо). 不禁, 不由得-ийг ингэж хэрэглэж болохгүй.\n\nТүүх ярихад 不禁, 不由得 нь өгүүлэмжийг уран зохиолын өнгөтэй болгоно. Ярианд 忍不住 хэрэглэ.",
      ),
      N("Mongolian «өөрийн эрхгүй», «барьж чадсангүй» map well onto these three.", "Монгол «өөрийн эрхгүй», «барьж чадсангүй» нь эдгээр гуравтай сайн таардаг."),
    ],
    [
      ["忍不住", "rěn bu zhù", "cannot help, cannot hold back", "барьж чадахгүй"],
      ["不禁", "bùjīn", "cannot help (literary)", "өөрийн эрхгүй"],
      ["不由得", "bùyóude", "involuntarily", "өөрийн эрхгүй"],
      ["叹气", "tànqì", "to sigh", "санаа алдах"],
      ["童年", "tóngnián", "childhood", "бага нас"],
      ["紧张", "jǐnzhāng", "nervous, tense", "сандарсан"],
    ],
    [
      ["他讲的笑话太好笑了，大家都忍不住笑了。", "Tā jiǎng de xiàohua tài hǎoxiào le, dàjiā dōu rěn bu zhù xiào le.", "Түүний ярьсан хошигнол хэтэрхий инээдтэй байсан тул бүгд инээдээ барьж чадсангүй."],
      ["听到马头琴的声音，我不禁想起了奶奶。", "Tīngdào mǎtóuqín de shēngyīn, wǒ bùjīn xiǎngqǐ le nǎinai.", "Морин хуурын эгшгийг сонсоод би өөрийн эрхгүй эмээгээ дурсав."],
      ["看着窗外的大雪，她不由得担心起来。", "Kànzhe chuāngwài de dà xuě, tā bùyóude dānxīn qǐlái.", "Цонхны гадаа орж буй их цасыг хараад тэр өөрийн эрхгүй санаа зовж эхлэв."],
    ],
    [
      ["Which is the most spoken?", "Аль нь хамгийн ярианы вэ?", ["不禁", "不由得", "忍不住", "未必"], 2],
      ["Which can stand alone at the end: 我实在___了。", "Аль нь төгсгөлд ганцаараа зогсож чадах вэ: 我实在___了。", ["不禁", "忍不住", "不由得", "不见得"], 1],
      ["What usually follows these words?", "Эдгээр үгийн ард ихэвчлэн юу ирдэг вэ?", ["A reaction such as 笑 or 哭", "A place", "A number", "A measure word"], 0],
      ["Choose the literary option: 回到家乡，他___流下了眼泪。", "Уран зохиолын хувилбарыг сонго: 回到家乡，他___流下了眼泪。", ["不一定", "忍得住", "不禁", "以免"], 2],
    ],
  ),
  L(
    "zc1-jianzhi-chadianr",
    ["简直, 几乎 and 差点儿", "简直, 几乎 ба 差点儿"],
    ["Exaggerate, approximate and describe near misses.", "Хэтрүүлэх, ойролцоолох, бараг болох шахсан зүйлийг тайлбарлах."],
    25,
    [
      T(
        "简直: simply, practically",
        "简直: яг л, бүр",
        "简直 adds strong emotion and exaggeration: 'simply, absolutely, practically'. It often comes with 是, 太…了 or 像…一样: 这儿的风景简直太美了 (The scenery here is simply too beautiful), 他简直像个孩子 (He's practically a child). 简直 is subjective: the speaker is not measuring, they are expressing feeling.\n\n几乎 (almost) is more objective: 几乎所有人都同意 (Almost everyone agreed). 几乎 can come before nouns with 所有 / 每 and numbers; 简直 usually cannot.",
        "简直 нь хүчтэй сэтгэл хөдлөл, хэтрүүлэг нэмнэ: «яг л, бүр, туйлын». Ихэвчлэн 是, 太…了 эсвэл 像…一样-тэй хамт ирнэ: 这儿的风景简直太美了 (Энд байгаль бүр дэндүү сайхан), 他简直像个孩子 (Тэр яг л хүүхэд шиг). 简直 субъектив: ярьж буй хүн хэмжиж байгаа биш, мэдрэмжээ илэрхийлж байна.\n\n几乎 (бараг) илүү объектив: 几乎所有人都同意 (Бараг бүх хүн зөвшөөрсөн). 几乎 нь 所有 / 每 болон тооны өмнө нэр үгтэй хэрэглэгдэж болно; 简直 ихэвчлэн болохгүй.",
      ),
      T(
        "差点儿: nearly (but didn't)",
        "差点儿: бараг (гэвч болоогүй)",
        "差点儿 / 差一点 describes something that almost happened. The logic is surprising: for something BAD, 差点儿 and 差点儿没 mean the same thing — it didn't happen: 我差点儿摔倒 = 我差点儿没摔倒 (I nearly fell — but I didn't).\n\nFor something GOOD that you wanted, they are opposite: 我差点儿赶上火车 = I nearly caught the train (but missed it, regret); 我差点儿没赶上火车 = I nearly missed the train (but caught it, relief).",
        "差点儿 / 差一点 бараг болох шахсан зүйлийг тайлбарлана. Логик нь гайхалтай: МУУ зүйлийн хувьд 差点儿 ба 差点儿没 ижил утгатай — болоогүй: 我差点儿摔倒 = 我差点儿没摔倒 (Би бараг унах шахлаа — гэхдээ унаагүй).\n\nХүсэж байсан САЙН зүйлийн хувьд эсрэг утгатай: 我差点儿赶上火车 = Би галт тэргэнд бараг амжих шахсан (гэвч хоцорсон, харамсал); 我差点儿没赶上火车 = Би галт тэрэгнээс бараг хоцрох шахсан (гэвч амжсан, тайвширсан).",
      ),
      N("Ask: did the speaker want it? If not, 差点儿 = 差点儿没. If yes, 没 changes the result.", "Асуу: ярьж буй хүн үүнийг хүсэж байсан уу? Үгүй бол 差点儿 = 差点儿没. Тийм бол 没 үр дүнг өөрчилнө."),
    ],
    [
      ["简直", "jiǎnzhí", "simply, practically (emotional)", "яг л, бүр"],
      ["几乎", "jīhū", "almost", "бараг"],
      ["差点儿", "chàdiǎnr", "nearly, almost (happened)", "бараг … шахсан"],
      ["摔倒", "shuāidǎo", "to fall down", "унах"],
      ["赶上", "gǎnshàng", "to catch (a train, a deadline)", "амжих, гүйцэх"],
      ["风景", "fēngjǐng", "scenery", "байгалийн үзэмж"],
    ],
    [
      ["戈壁的星空简直美极了。", "Gēbì de xīngkōng jiǎnzhí měi jí le.", "Говийн одот тэнгэр туйлын үзэсгэлэнтэй."],
      ["路上全是冰，我差点儿摔倒。", "Lùshang quán shì bīng, wǒ chàdiǎnr shuāidǎo.", "Зам тэр чигтээ мөс байсан тул би бараг унах шахлаа."],
      ["我差点儿没赶上飞机，好险！", "Wǒ chàdiǎnr méi gǎnshàng fēijī, hǎo xiǎn!", "Би онгоцноос бараг хоцрох шахлаа, яасан аюултай вэ!"],
    ],
    [
      ["Which word is subjective and emotional?", "Аль үг субъектив, сэтгэл хөдлөлтэй вэ?", ["几乎", "简直", "差点儿", "大约"], 1],
      ["我差点儿摔倒 — did the speaker fall?", "我差点儿摔倒 — ярьж буй хүн унасан уу?", ["Yes", "No", "We can't tell", "Twice"], 1],
      ["我差点儿没赶上火车 — did the speaker catch the train?", "我差点儿没赶上火车 — ярьж буй хүн галт тэргэнд амжсан уу?", ["Yes, just in time", "No, missed it", "Didn't go", "Took a bus"], 0],
      ["Which fits? ___每个人都有手机。", "Аль нь тохирох вэ? ___每个人都有手机。", ["简直", "差点儿", "不禁", "几乎"], 3],
    ],
  ),
  L(
    "zc1-reading-student-stress",
    ["Reading: students under pressure", "Уншлага: дарамтад буй оюутнууд"],
    ["Read a magazine article about exam stress in China and Mongolia.", "Хятад, Монгол дахь шалгалтын стрессийн тухай сэтгүүлийн нийтлэл унших."],
    30,
    [
      T(
        "The article",
        "Нийтлэл",
        "高考之前：压力与成长\n\n每年六月，上千万中国高中生参加高考。对很多家庭来说，这场考试几乎决定了孩子的未来。据调查，超过六成的考生考前出现过失眠、焦虑等问题。\n蒙古国的情况也有相似之处。高中毕业生要参加全国统一考试，成绩直接影响能否进入理想的大学。一位乌兰巴托的学生说：“考试前一个月，我每天学到半夜，有时候简直喘不过气来。”\n心理专家指出，适当的压力能让人进步，但压力过大未必能带来好成绩，反而会影响身心健康。专家建议，家长不要只看分数，要多听孩子的想法；学生也要学会通过运动、聊天等方式缓解压力。\n一位母亲说：“看到女儿考完试走出考场的笑脸，我不禁流下了眼泪。不管成绩怎么样，她都是我的骄傲。”",
        "Орчуулга: «Элсэлтийн ерөнхий шалгалтын өмнө: дарамт ба өсөлт. Жил бүрийн зургадугаар сард арван сая гаруй хятад ахлах ангийн сурагч элсэлтийн шалгалт (高考) өгдөг. Олон гэр бүлийн хувьд энэ шалгалт хүүхдийн ирээдүйг бараг шийддэг. Судалгаагаар шалгуулагчдын 60 гаруй хувь нь шалгалтын өмнө нойргүйдэх, түгших зэрэг асуудалтай тулгарсан байна. Монгол Улсын нөхцөл байдал ч төстэй талтай. Ахлах сургууль төгсөгчид элсэлтийн ерөнхий шалгалт өгөх бөгөөд дүн нь хүссэн их сургуульдаа орох эсэхэд шууд нөлөөлдөг. Улаанбаатарын нэг сурагч: «Шалгалтын өмнөх нэг сар өдөр бүр шөнө дунд хүртэл хичээллэсэн, заримдаа бүр амьсгал хураах шахдаг байсан» гэжээ. Сэтгэл зүйн мэргэжилтнүүдийн онцолж буйгаар зохистой дарамт хүнийг ахиулдаг ч хэт их дарамт заавал сайн дүн авчрахгүй, харин ч бие сэтгэлийн эрүүл мэндэд нөлөөлнө. Мэргэжилтнүүд эцэг эхчүүдэд зөвхөн оноо харалгүй, хүүхдийнхээ бодлыг илүү сонсохыг; сурагчдад дасгал хөдөлгөөн, ярилцах зэргээр стрессээ тайлж сурахыг зөвлөж байна. Нэг ээж: «Шалгалтаа өгөөд гарч ирсэн охиныхоо инээмсэглэлийг хараад өөрийн эрхгүй нулимс унагав. Дүн нь ямар ч байсан тэр миний бахархал» гэлээ.»",
      ),
      T(
        "Language in the article",
        "Нийтлэл дэх хэл",
        "Find the module's language: 几乎, 据调查, 焦虑, 失眠, 简直, 专家指出, 未必, 反而 (B2), 缓解压力, 不禁. Also notice 六成 (sixty per cent: 成 = tenth), 有相似之处 (has points of similarity; 之处 = 'aspects'), 喘不过气来 (can't catch one's breath).\n\nThe article's structure: facts (China), comparison (Mongolia), a personal quote, expert advice, an emotional ending. Journalists often end with a quote to leave a human impression.",
        "Модулийн хэлийг ол: 几乎, 据调查, 焦虑, 失眠, 简直, 专家指出, 未必, 反而 (B2), 缓解压力, 不禁. Мөн 六成 (жаран хувь: 成 = аравны нэг), 有相似之处 (төстэй тал бий; 之处 = «тал»), 喘不过气来 (амьсгал хураах)-г анзаар.\n\nНийтлэлийн бүтэц: баримт (Хятад), харьцуулалт (Монгол), хувийн ишлэл, мэргэжилтний зөвлөгөө, сэтгэл хөдөлгөм төгсгөл. Сэтгүүлчид хүний сэтгэгдэл үлдээхийн тулд ихэвчлэн ишлэлээр төгсгөдөг.",
      ),
      N("成 counts tenths: 三成 = 30%, 八成 = 80% (also 'most likely': 他八成不来了).", "成 аравны нэгээр тоолно: 三成 = 30%, 八成 = 80% (мөн «магадгүй»: 他八成不来了 — тэр ирэхгүй байх)."),
    ],
    [
      ["高考", "gāokǎo", "national university entrance exam (China)", "элсэлтийн ерөнхий шалгалт (Хятад)"],
      ["考生", "kǎoshēng", "exam candidate", "шалгуулагч"],
      ["成", "chéng", "tenth (in percentages)", "аравны нэг"],
      ["喘不过气来", "chuǎn bu guò qì lái", "to be unable to breathe (from pressure)", "амьсгал хураах"],
      ["分数", "fēnshù", "score, mark", "оноо"],
      ["骄傲", "jiāo'ào", "pride; proud", "бахархал"],
    ],
    [
      ["超过六成的考生考前出现过失眠。", "Chāoguò liù chéng de kǎoshēng kǎo qián chūxiàn guo shīmián.", "Шалгуулагчдын 60 гаруй хувь нь шалгалтын өмнө нойргүйдэж байсан."],
      ["压力过大未必能带来好成绩。", "Yālì guò dà wèibì néng dàilái hǎo chéngjì.", "Хэт их дарамт заавал сайн дүн авчрахгүй."],
      ["不管成绩怎么样，她都是我的骄傲。", "Bùguǎn chéngjì zěnmeyàng, tā dōu shì wǒ de jiāo'ào.", "Дүн нь ямар ч байсан тэр миний бахархал."],
    ],
    [
      ["What share of candidates had problems like insomnia?", "Шалгуулагчдын хэдэн хувь нь нойргүйдэл зэрэг асуудалтай байсан бэ?", ["Less than 10%", "About 30%", "More than 60%", "All of them"], 2],
      ["What do experts say about too much pressure?", "Мэргэжилтнүүд хэт их дарамтын талаар юу гэж хэлсэн бэ?", ["It always helps.", "It doesn't necessarily bring good results and harms health.", "It is necessary for success.", "It only affects parents."], 1],
      ["What do experts advise parents?", "Мэргэжилтнүүд эцэг эхчүүдэд юу зөвлөсөн бэ?", ["Look only at scores", "Hire tutors", "Listen more to their children", "Send children abroad"], 2],
      ["How did the mother react?", "Ээж ямар хариу үйлдэл үзүүлсэн бэ?", ["She was angry.", "She laughed.", "She was worried about the score.", "She couldn't help crying."], 3],
    ],
  ),
];

export const chineseC1Part3: Module[] = [
  mod(5, "law-and-society", bi("Law and society", "Хууль ба нийгэм"), bi("根据/依据/按照, obligation and prohibition, 凡是/一律/概不, rights and contracts, and renting a flat in Beijing.", "根据/依据/按照, үүрэг ба хориг, 凡是/一律/概不, эрх ба гэрээ, Бээжинд байр түрээслэх."), m5),
  mod(6, "mind-and-health", bi("Mind and health", "Сэтгэл ба эрүүл мэнд"), bi("Emotions and mental health, 未必/不见得, 不由得/不禁/忍不住, 简直/几乎/差点儿, and a reading on exam stress.", "Сэтгэл хөдлөл ба сэтгэцийн эрүүл мэнд, 未必/不见得, 不由得/不禁/忍不住, 简直/几乎/差点儿, шалгалтын стрессийн тухай уншлага."), m6),
];
