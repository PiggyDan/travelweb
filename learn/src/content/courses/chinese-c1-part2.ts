import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C1 (Advanced), modules 3–4, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 3: Work and business ───────────── */

const m3 = [
  L(
    "zc1-business-email",
    ["Writing a business email", "Бизнесийн и-мэйл бичих"],
    ["Open, structure and close a formal email to a Chinese company.", "Хятад компанид албан и-мэйлийг эхлүүлэх, бүтэцлэх, төгсгөх."],
    25,
    [
      T(
        "The parts of a formal email",
        "Албан и-мэйлийн хэсгүүд",
        "A Chinese business email has a clear frame. Greeting: 尊敬的王经理：(Dear Manager Wang) or 王经理您好！ Opening: 感谢您的来信 (Thank you for your letter), 现就…一事与您联系 (I am writing to you regarding…). Body: refer to 贵公司 (your company, respectful) and 我公司 / 我方 (our company). Requests are softened with 敬请 (kindly), 烦请 (may I trouble you to), 望 (hope that).\n\nClosing: 期待您的回复 (I look forward to your reply), 如有任何问题，请随时与我联系 (If you have any questions, feel free to contact me). Then the traditional sign-off 此致 on one line and 敬礼！ on the next, followed by your name and date. Attachments are mentioned with 详见附件 (see the attachment for details).",
        "Хятад бизнесийн и-мэйл тодорхой бүтэцтэй. Мэндчилгээ: 尊敬的王经理：(Эрхэм Ван менежер) эсвэл 王经理您好！ Эхлэл: 感谢您的来信 (Захидал илгээсэнд баярлалаа), 现就…一事与您联系 (… асуудлаар тантай холбогдож байна). Гол хэсэг: 贵公司 (танай компани, хүндэтгэлтэй), 我公司 / 我方 (манай компани). Хүсэлтийг 敬请 (хүндэтгэн хүсье), 烦请 (зовоох нь ээ), 望 (… гэж найдаж байна)-оор зөөлрүүлнэ.\n\nТөгсгөл: 期待您的回复 (Хариуг тань хүлээж байна), 如有任何问题，请随时与我联系 (Асуулт байвал хүссэн үедээ надтай холбогдоорой). Дараа нь уламжлалт төгсгөл: нэг мөрөнд 此致, дараагийн мөрөнд 敬礼！, ард нь нэр, огноо. Хавсралтыг 详见附件 (дэлгэрэнгүйг хавсралтаас үзнэ үү) гэж дурдана.",
      ),
      T(
        "Tone and respect",
        "Өнгө аяс ба хүндэтгэл",
        "Chinese business writing is polite and indirect. Avoid commands like 你们必须…; prefer 烦请贵公司于本周五前确认 (May we trouble your company to confirm by Friday). Titles matter: use the person's surname + position (李总, 张主任) rather than the given name.\n\nMongolian companies trading with China often use WeChat for quick messages, but contracts, quotations (报价) and official changes are still confirmed by email.",
        "Хятад бизнесийн бичиг эелдэг, шууд бус. 你们必须… (та нар заавал …) гэх мэт тушаалаас зайлсхий; 烦请贵公司于本周五前确认 (Танай компанийг энэ баасан гарагаас өмнө баталгаажуулж өгөхийг хүсье) гэж бич. Цол чухал: хүний нэрийн оронд овог + албан тушаал хэрэглэ (李总 — Ли захирал, 张主任 — Жан дарга).\n\nХятадтай худалдаа хийдэг монгол компаниуд түргэн мессежинд WeChat ашигладаг ч гэрээ, үнийн санал (报价), албан өөрчлөлтийг и-мэйлээр баталгаажуулсаар байна.",
      ),
      N("此致 / 敬礼 is old-fashioned but still expected in formal letters; in quick emails 祝好 or 顺祝商祺 (wishing you good business) are common.", "此致 / 敬礼 хуучинсаг ч албан захидалд хүлээгдсээр байна; богино и-мэйлд 祝好 эсвэл 顺祝商祺 (бизнес тань сайн яваасай) түгээмэл."),
    ],
    [
      ["尊敬的", "zūnjìng de", "respected, dear (in letters)", "эрхэм хүндэт"],
      ["贵公司", "guì gōngsī", "your company (respectful)", "танай компани"],
      ["烦请", "fánqǐng", "may I trouble you to", "зовоох нь ээ, хүсье"],
      ["附件", "fùjiàn", "attachment", "хавсралт"],
      ["报价", "bàojià", "quotation, price offer", "үнийн санал"],
      ["回复", "huífù", "reply", "хариу"],
      ["此致敬礼", "cǐzhì jìnglǐ", "yours sincerely (closing formula)", "хүндэтгэсэн (төгсгөлийн хэлц)"],
    ],
    [
      ["现就产品价格一事与您联系。", "Xiàn jiù chǎnpǐn jiàgé yí shì yǔ nín liánxì.", "Бүтээгдэхүүний үнийн асуудлаар тантай холбогдож байна."],
      ["烦请贵公司于本周五前确认订单。", "Fánqǐng guì gōngsī yú běn zhōuwǔ qián quèrèn dìngdān.", "Танай компанийг энэ баасан гарагаас өмнө захиалгаа баталгаажуулж өгөхийг хүсье."],
      ["报价单详见附件，期待您的回复。", "Bàojiàdān xiáng jiàn fùjiàn, qīdài nín de huífù.", "Үнийн саналыг хавсралтаас дэлгэрэнгүй үзнэ үү, хариуг тань хүлээж байна."],
    ],
    [
      ["How do you refer respectfully to the other company?", "Нөгөө компанийг хүндэтгэлтэйгээр хэрхэн нэрлэх вэ?", ["我公司", "贵公司", "你们公司", "其公司"], 1],
      ["Which request is the most polite?", "Аль хүсэлт хамгийн эелдэг вэ?", ["你们必须周五前确认。", "周五前确认！", "烦请贵公司于周五前确认。", "确认一下，快点。"], 2],
      ["What does 详见附件 mean?", "详见附件 юу гэсэн утгатай вэ?", ["Please reply soon.", "See the attachment for details.", "Thank you for your letter.", "Dear Sir."], 1],
      ["Which formula traditionally closes a formal letter?", "Аль хэлц албан захидлыг уламжлалт ёсоор төгсгөдөг вэ?", ["尊敬的", "现就", "此致敬礼", "烦请"], 2],
    ],
  ),
  L(
    "zc1-describing-data",
    ["Describing data and trends", "Тоо баримт, хандлагыг тайлбарлах"],
    ["增长了 vs 增长到, 翻一番, 占, and other words for charts and reports.", "增长了 ба 增长到, 翻一番, 占 болон график, тайлангийн бусад үгс."],
    25,
    [
      T(
        "Up, down and by how much",
        "Өсөлт, бууралт, хэр зэрэг",
        "Rising: 增长, 增加, 上升, 提高. Falling: 下降, 减少, 降低. The key difference is 了 vs 到: 增长了20% means 'grew BY 20%', while 增长到500万 means 'grew TO 5 million'. Mixing them up changes the numbers in a report.\n\n翻了一番 means 'doubled', 翻了两番 means 'quadrupled' (doubled twice), not tripled. A share is expressed with 占: 出口占总收入的60% (exports account for 60% of total income). For comparisons with last year: 同比增长 (year-on-year growth), 比去年同期下降了5% (down 5% from the same period last year).",
        "Өсөлт: 增长, 增加, 上升, 提高. Бууралт: 下降, 减少, 降低. Гол ялгаа нь 了 ба 到: 增长了20% нь «20%-ИАР өссөн», 增长到500万 нь «5 сая ХҮРТЭЛ өссөн». Эдгээрийг андуурвал тайлан дахь тоо өөрчлөгдөнө.\n\n翻了一番 «хоёр дахин өссөн», 翻了两番 «дөрөв дахин өссөн» (хоёр удаа хоёр дахин), гурав дахин биш. Хувь хэмжээг 占-ээр илэрхийлнэ: 出口占总收入的60% (экспорт нийт орлогын 60%-ийг эзэлнэ). Өнгөрсөн жилтэй харьцуулахад: 同比增长 (өмнөх оны мөн үетэй харьцуулахад өсөлт), 比去年同期下降了5% (өнгөрсөн оны мөн үеэс 5%-иар буурсан).",
      ),
      T(
        "Describing the shape of a trend",
        "Хандлагын хэлбэрийг тайлбарлах",
        "Adverbs make the trend vivid: 大幅 (sharply), 明显 (noticeably), 略有 / 稍微 (slightly), 持续 (continuously), 逐步 / 逐渐 (gradually). 大幅上升, 略有下降, 持续增长, 保持稳定 (remain stable), 达到最高点 (reach the peak), 跌到最低点 (fall to the lowest point).\n\nA report sentence: 2025年，蒙古国对华出口同比增长了15%，其中煤炭占70%以上 (In 2025, Mongolia's exports to China grew 15% year-on-year, of which coal accounted for more than 70%).",
        "Дайвар үгс хандлагыг тод болгоно: 大幅 (огцом), 明显 (мэдэгдэхүйц), 略有 / 稍微 (бага зэрэг), 持续 (тасралтгүй), 逐步 / 逐渐 (аажмаар). 大幅上升 (огцом өсөх), 略有下降 (бага зэрэг буурах), 持续增长 (тасралтгүй өсөх), 保持稳定 (тогтвортой байх), 达到最高点 (дээд цэгтээ хүрэх), 跌到最低点 (доод цэгтээ унах).\n\nТайлангийн өгүүлбэр: 2025年，蒙古国对华出口同比增长了15%，其中煤炭占70%以上 (2025 онд Монголын Хятадад экспортлох бүтээгдэхүүн өмнөх оныхоос 15%-иар өссөн бөгөөд үүний 70 гаруй хувийг нүүрс эзэлсэн).",
      ),
      N("了 = by (the difference); 到 = to (the new total). Check every number twice.", "了 = …-иар (зөрүү); 到 = … хүртэл (шинэ нийт дүн). Тоо бүрийг хоёр удаа шалга."),
    ],
    [
      ["增长", "zēngzhǎng", "to grow, growth", "өсөх, өсөлт"],
      ["下降", "xiàjiàng", "to fall, to decline", "буурах"],
      ["翻一番", "fān yì fān", "to double", "хоёр дахин өсөх"],
      ["占", "zhàn", "to account for, to make up", "эзлэх"],
      ["同比", "tóngbǐ", "year-on-year", "өмнөх оны мөн үетэй харьцуулахад"],
      ["大幅", "dàfú", "sharply, by a large margin", "огцом, их хэмжээгээр"],
      ["稳定", "wěndìng", "stable", "тогтвортой"],
    ],
    [
      ["游客人数增长到了两百万。", "Yóukè rénshù zēngzhǎng dào le liǎng bǎi wàn.", "Жуулчдын тоо хоёр сая хүртэл өсөв."],
      ["公司的利润十年内翻了一番。", "Gōngsī de lìrùn shí nián nèi fān le yì fān.", "Компанийн ашиг арван жилийн дотор хоёр дахин өсөв."],
      ["今年第一季度销售额略有下降。", "Jīnnián dì yī jìdù xiāoshòu'é lüè yǒu xiàjiàng.", "Энэ оны эхний улиралд борлуулалт бага зэрэг буурав."],
    ],
    [
      ["Sales were 100 and are now 120. Which is correct?", "Борлуулалт 100 байсан, одоо 120. Аль нь зөв бэ?", ["增长到了20", "增长了20%", "翻了一番", "下降了20%"], 1],
      ["What does 翻了两番 mean?", "翻了两番 юу гэсэн утгатай вэ?", ["doubled", "tripled", "quadrupled", "halved"], 2],
      ["Choose the word for 'account for': 女性员工___50%。", "«Эзлэх» гэсэн үгийг сонго: 女性员工___50%。", ["占", "到", "比", "翻"], 0],
      ["Which phrase means 'remain stable'?", "Аль хэллэг «тогтвортой байх» гэсэн утгатай вэ?", ["大幅上升", "持续下降", "略有增长", "保持稳定"], 3],
    ],
  ),
  L(
    "zc1-meetings-opinions",
    ["Meetings: agreeing and disagreeing", "Хурал: санал нийлэх, зөрөх"],
    ["Propose, support and object politely in a Chinese meeting.", "Хятад хурал дээр санал дэвшүүлэх, дэмжих, эелдэгээр эсэргүүцэх."],
    25,
    [
      T(
        "Proposing and supporting",
        "Санал дэвшүүлэх, дэмжих",
        "To propose: 我提议… (I propose…), 我们不妨考虑… (we might as well consider…), 能不能换个思路？ (could we think about it differently?). 不妨 is a very useful C1 word: 'there's no harm in', a soft way to suggest.\n\nTo support: 我赞同王总的看法 (I agree with Mr Wang's view), 我完全同意, 这个建议很有道理 (this suggestion makes a lot of sense), 我支持这个方案.",
        "Санал дэвшүүлэх: 我提议… (Би … санал болгож байна), 我们不妨考虑… (бид … гэж бодолцож болох юм), 能不能换个思路？ (өөр өнцгөөс бодож болох уу?). 不妨 бол C1-ийн маш хэрэгтэй үг: «… хийхэд гэм алга», зөөлөн санал болгох арга.\n\nДэмжих: 我赞同王总的看法 (Ван захирлын санаатай санал нийлж байна), 我完全同意 (бүрэн санал нийлж байна), 这个建议很有道理 (энэ санал их үндэслэлтэй), 我支持这个方案 (энэ төлөвлөгөөг дэмжиж байна).",
      ),
      T(
        "Disagreeing without losing face",
        "Нүүр алдахгүйгээр санал зөрөх",
        "Direct disagreement (我反对, 你错了) can make someone lose face (丢面子). Chinese speakers usually agree first, then add a reservation: 您说的有道理，不过我还有一点顾虑 (What you say makes sense, but I still have one concern). 我对这个方案持保留意见 (I have reservations about this plan) is the formal, polite way to object.\n\nOther softeners: 恐怕 (I'm afraid), 是不是可以… (could we perhaps…), 我个人觉得… (personally I feel…).",
        "Шууд эсэргүүцэх (我反对 — би эсэргүүцэж байна, 你错了 — чи буруу) нь хэн нэгнийг нүүр алдуулж болно (丢面子). Хятадууд ихэвчлэн эхлээд зөвшөөрч, дараа нь эргэлзээгээ нэмдэг: 您说的有道理，不过我还有一点顾虑 (Таны хэлсэн үндэслэлтэй, гэхдээ надад нэг санаа зовоосон зүйл байна). 我对这个方案持保留意见 (Энэ төлөвлөгөөнд би тодорхой эргэлзээтэй байна) бол албан, эелдэг эсэргүүцэх арга.\n\nБусад зөөлрүүлэгч: 恐怕 (… байх гэж айж байна), 是不是可以… (… байж болох болов уу), 我个人觉得… (хувьдаа би … гэж бодож байна).",
      ),
      N("Mongolian meetings also value respect for seniors; the Chinese 'agree first, then add a concern' pattern will feel familiar.", "Монгол хурлууд ч ахмадаа хүндлэхийг эрхэмлэдэг; хятадын «эхлээд зөвшөөр, дараа нь санаа зовнилоо нэм» загвар танд танил санагдана."),
    ],
    [
      ["提议", "tíyì", "to propose; a proposal", "санал дэвшүүлэх"],
      ["不妨", "bùfáng", "might as well, no harm in", "… хийхэд гэм алга"],
      ["赞同", "zàntóng", "to agree with, to endorse", "санал нийлэх, дэмжих"],
      ["顾虑", "gùlǜ", "concern, misgiving", "санаа зоволт, эргэлзээ"],
      ["持保留意见", "chí bǎoliú yìjiàn", "to have reservations", "эргэлзээтэй байх"],
      ["丢面子", "diū miànzi", "to lose face", "нүүр алдах"],
    ],
    [
      ["我们不妨先做个小规模的试验。", "Wǒmen bùfáng xiān zuò ge xiǎo guīmó de shìyàn.", "Бид эхлээд жижиг хэмжээний туршилт хийж үзэж болох юм."],
      ["您说的有道理，不过我还有一点顾虑。", "Nín shuō de yǒu dàolǐ, búguò wǒ hái yǒu yìdiǎn gùlǜ.", "Таны хэлсэн үндэслэлтэй, гэхдээ надад нэг санаа зовоосон зүйл байна."],
      ["我对这个方案持保留意见。", "Wǒ duì zhège fāng'àn chí bǎoliú yìjiàn.", "Энэ төлөвлөгөөнд би эргэлзээтэй байна."],
    ],
    [
      ["Which is the most polite way to object?", "Аль нь эсэргүүцэх хамгийн эелдэг арга вэ?", ["你错了。", "我反对。", "我对这个方案持保留意见。", "这不行。"], 2],
      ["What does 不妨 express?", "不妨 юуг илэрхийлдэг вэ?", ["A strong order", "A soft suggestion", "A refusal", "A question about time"], 1],
      ["What is the usual Chinese pattern for disagreeing?", "Санал зөрөх хятадын түгээмэл загвар юу вэ?", ["Say no at once", "Stay silent", "Agree first, then add a concern", "Ask someone else to say it"], 2],
      ["Which word means 'to endorse, agree with'?", "Аль үг «дэмжих, санал нийлэх» гэсэн утгатай вэ?", ["顾虑", "丢面子", "提议", "赞同"], 3],
    ],
  ),
  L(
    "zc1-negotiation",
    ["Negotiation: prices and concessions", "Хэлэлцээр: үнэ ба буулт"],
    ["Ask for a discount, make concessions and aim for a win-win deal.", "Хөнгөлөлт хүсэх, буулт хийх, хоёр талдаа ашигтай хэлцэлд хүрэх."],
    25,
    [
      T(
        "Asking for better terms",
        "Илүү сайн нөхцөл хүсэх",
        "Negotiation vocabulary: 价格 (price), 优惠 (discount, preferential terms), 折扣 (discount, e.g. 打九折 = 10% off), 付款方式 (payment method), 交货期 (delivery time), 批量 (in bulk). Requests: 价格能不能再优惠一点？ (Can you lower the price a little more?), 如果我们订一千件，能打几折？ (If we order a thousand, what discount can you give?).\n\nThe pattern 如果…的话，我们可以考虑… ties a concession to a condition: 如果贵方能提前交货的话，我们可以考虑增加订单 (If your side can deliver earlier, we could consider increasing the order).",
        "Хэлэлцээрийн үгс: 价格 (үнэ), 优惠 (хөнгөлөлт, давуу нөхцөл), 折扣 (хямдрал, жишээ нь 打九折 = 10%-ийн хямдрал), 付款方式 (төлбөрийн хэлбэр), 交货期 (нийлүүлэх хугацаа), 批量 (бөөнөөр). Хүсэлт: 价格能不能再优惠一点？ (Үнээ жаахан буулгаж болох уу?), 如果我们订一千件，能打几折？ (Мянган ширхэг захиалбал хэдэн хувийн хямдрал өгөх вэ?).\n\n如果…的话，我们可以考虑… загвар буултыг нөхцөлтэй холбоно: 如果贵方能提前交货的话，我们可以考虑增加订单 (Хэрэв танай тал эрт нийлүүлж чадвал бид захиалгаа нэмэхийг бодолцож болно).",
      ),
      T(
        "Making and refusing concessions",
        "Буулт хийх, татгалзах",
        "To concede: 我们可以让一步 (we can take a step back, make a concession), 看在长期合作的份上… (considering our long-term cooperation…). To hold firm politely: 这已经是我们的底价了 (this is already our lowest price), 这个价格我们实在做不了 (we really can't do this price).\n\nThe goal is often stated as 互利共赢 or 双赢 (win-win). Closing a deal: 那就这么定了 (then it's settled), 合作愉快！ (to a pleasant cooperation!).",
        "Буулт хийх: 我们可以让一步 (бид нэг алхам ухарч болно), 看在长期合作的份上… (урт хугацааны хамтын ажиллагааг харгалзан…). Эелдэгээр хатуу байх: 这已经是我们的底价了 (энэ аль хэдийн манай хамгийн доод үнэ), 这个价格我们实在做不了 (энэ үнээр бид үнэхээр чадахгүй).\n\nЗорилгыг ихэвчлэн 互利共赢 эсвэл 双赢 (хоёр талдаа ашигтай) гэж илэрхийлнэ. Хэлцэл хаах: 那就这么定了 (за ингээд тохирлоо), 合作愉快！ (хамтын ажиллагаа сайхан болох болтугай!).",
      ),
      N("打八折 means you pay 80%, i.e. 20% off. Chinese discounts name what you pay, not what you save.", "打八折 гэдэг нь 80%-ийг төлнө, өөрөөр хэлбэл 20%-ийн хямдрал. Хятад хямдрал хэмнэлтийг биш, төлөх хэмжээг нэрлэдэг."),
    ],
    [
      ["优惠", "yōuhuì", "discount, preferential", "хөнгөлөлт"],
      ["打折", "dǎzhé", "to give a discount", "хямдрал өгөх"],
      ["交货期", "jiāohuòqī", "delivery date", "нийлүүлэх хугацаа"],
      ["让步", "ràngbù", "to make a concession", "буулт хийх"],
      ["底价", "dǐjià", "lowest price, floor price", "хамгийн доод үнэ"],
      ["双赢", "shuāngyíng", "win-win", "хоёр талдаа ашигтай"],
    ],
    [
      ["如果订两千件，价格能不能再优惠一点？", "Rúguǒ dìng liǎng qiān jiàn, jiàgé néng bu néng zài yōuhuì yìdiǎn?", "Хоёр мянган ширхэг захиалбал үнээ жаахан буулгаж болох уу?"],
      ["看在长期合作的份上，我们可以让一步。", "Kàn zài chángqī hézuò de fèn shang, wǒmen kěyǐ ràng yí bù.", "Урт хугацааны хамтын ажиллагааг харгалзан бид нэг алхам буулт хийж болно."],
      ["这已经是我们的底价了。", "Zhè yǐjīng shì wǒmen de dǐjià le.", "Энэ аль хэдийн манай хамгийн доод үнэ."],
    ],
    [
      ["打七折 means you pay…", "打七折 гэдэг нь та … төлнө", ["7%", "30%", "70%", "17%"], 2],
      ["Which phrase means 'this is our lowest price'?", "Аль хэллэг «энэ манай хамгийн доод үнэ» гэсэн утгатай вэ?", ["我们可以让一步", "这已经是我们的底价了", "合作愉快", "能打几折"], 1],
      ["What does 双赢 mean?", "双赢 юу гэсэн утгатай вэ?", ["double price", "win-win", "two deliveries", "both lose"], 1],
      ["Which sentence links a concession to a condition?", "Аль өгүүлбэр буултыг нөхцөлтэй холбож байна вэ?", ["那就这么定了。", "合作愉快！", "价格太高了。", "如果贵方能提前交货的话，我们可以考虑增加订单。"], 3],
    ],
  ),
  L(
    "zc1-dialogue-supplier",
    ["Dialogue: negotiating with a supplier", "Харилцан яриа: нийлүүлэгчтэй хэлэлцээр хийх"],
    ["A Mongolian buyer negotiates a cashmere order with a Chinese factory.", "Монгол худалдан авагч хятад үйлдвэртэй ноолуурын захиалгаар хэлэлцээр хийнэ."],
    30,
    [
      T(
        "At the factory in Erenhot",
        "Эрээн дэх үйлдвэрт",
        "刘总：欢迎欢迎！上次的报价您看了吧？\n萨仁：看了。贵公司的质量固然不错，但价格比我们预计的高了15%左右。\n刘总：我们的原材料成本今年大幅上升，这个价格已经很优惠了。\n萨仁：我理解。不过，如果我们把订单增加到三千件，能不能打九折？\n刘总：九折恐怕有点困难。看在长期合作的份上，我们可以让一步，打九五折，另外交货期提前两周。\n萨仁：那付款方式呢？我们希望先付30%，交货后再付余款。\n刘总：没问题。那就这么定了，合同我明天发给您。合作愉快！",
        "Орчуулга:\nЛю захирал: Тавтай морил! Өмнөх үнийн саналыг үзсэн биз дээ?\nСарнай: Үзсэн. Танай компанийн чанар мэдээж сайн, гэхдээ үнэ бидний тооцоолсноос 15% орчим өндөр байна.\nЛю захирал: Энэ жил манай түүхий эдийн өртөг огцом өссөн, энэ үнэ аль хэдийн их хөнгөлөлттэй.\nСарнай: Ойлгож байна. Гэхдээ захиалгаа гурван мянган ширхэг болгож нэмбэл 10%-ийн хямдрал өгч болох уу?\nЛю захирал: 10% бол арай хэцүү байх. Урт хугацааны хамтын ажиллагааг харгалзан бид нэг алхам ухраад 5%-ийн хямдрал өгье, мөн нийлүүлэх хугацааг хоёр долоо хоногоор урагшлуулъя.\nСарнай: Төлбөрийн хэлбэр яах вэ? Бид эхлээд 30%-ийг төлж, үлдсэнийг нь бараа хүлээн авсны дараа төлөхийг хүсч байна.\nЛю захирал: Асуудалгүй. За ингээд тохирлоо, гэрээг маргааш танд илгээнэ. Хамтын ажиллагаа сайхан болох болтугай!",
      ),
      T(
        "Strategy in the dialogue",
        "Яриан дахь стратеги",
        "Saran uses 固然…但 to praise before criticising, then a condition (如果…能不能) to ask for a discount. Mr Liu refuses the 10% discount softly with 恐怕有点困难, offers a smaller one (打九五折 = 5% off) and adds a non-price concession (earlier delivery). Saran then moves to another term: payment in two parts (先付…再付余款).\n\nThis is typical of Chinese negotiation: nobody says a hard 'no', and value is traded across several terms, not just the price.",
        "Сарнай 固然…但-ээр шүүмжлэхээсээ өмнө магтаад, дараа нь нөхцөлөөр (如果…能不能) хямдрал хүснэ. Лю захирал 10%-ийн хямдралаас 恐怕有点困难 гэж зөөлөн татгалзаж, бага хямдрал (打九五折 = 5%) санал болгоод, үнээс өөр буулт (эрт нийлүүлэх) нэмнэ. Тэгээд Сарнай өөр нөхцөл рүү шилжинэ: хоёр хэсэгт хуваасан төлбөр (先付…再付余款).\n\nЭнэ бол хятад хэлэлцээрийн онцлог: хэн ч хатуу «үгүй» гэдэггүй, үнэ цэнийг зөвхөн үнээр биш, хэд хэдэн нөхцөлөөр солилцдог.",
      ),
      N("Erenhot (二连浩特) faces Zamyn-Üüd across the border and is the main land port for Mongolia–China trade.", "Эрээн (二连浩特) нь Замын-Үүдийн эсрэг талд оршдог бөгөөд Монгол-Хятадын худалдааны гол хуурай замын боомт юм."),
    ],
    [
      ["原材料", "yuáncáiliào", "raw materials", "түүхий эд"],
      ["预计", "yùjì", "to estimate, expected", "тооцоолох, урьдчилан таамаглах"],
      ["订单", "dìngdān", "order (purchase)", "захиалга"],
      ["余款", "yúkuǎn", "remaining balance", "үлдэгдэл төлбөр"],
      ["合同", "hétong", "contract", "гэрээ"],
      ["羊绒", "yángróng", "cashmere", "ноолуур"],
    ],
    [
      ["价格比我们预计的高了15%左右。", "Jiàgé bǐ wǒmen yùjì de gāo le bǎi fēn zhī shíwǔ zuǒyòu.", "Үнэ бидний тооцоолсноос 15% орчим өндөр байна."],
      ["我们希望先付30%，交货后再付余款。", "Wǒmen xīwàng xiān fù bǎi fēn zhī sānshí, jiāohuò hòu zài fù yúkuǎn.", "Бид эхлээд 30%-ийг төлж, бараа хүлээн авсны дараа үлдэгдлийг төлөхийг хүсч байна."],
      ["蒙古的羊绒质量在世界上很有名。", "Měnggǔ de yángróng zhìliàng zài shìjiè shang hěn yǒumíng.", "Монголын ноолуурын чанар дэлхийд алдартай."],
    ],
    [
      ["How much higher than expected was the price?", "Үнэ тооцоолсноос хэр өндөр байсан бэ?", ["5%", "about 15%", "30%", "50%"], 1],
      ["What discount did Mr Liu finally offer?", "Лю захирал эцэст нь хэдэн хувийн хямдрал санал болгосон бэ?", ["10% off", "5% off", "15% off", "no discount"], 1],
      ["What non-price concession did he add?", "Тэр үнээс өөр ямар буулт нэмсэн бэ?", ["Free shipping", "Better quality", "Delivery two weeks earlier", "A gift"], 2],
      ["How will Saran pay?", "Сарнай хэрхэн төлөх вэ?", ["All in advance", "All after delivery", "By credit card", "30% first, the rest after delivery"], 3],
    ],
  ),
];

/* ───────────── Module 4: Science and technology ───────────── */

const m4 = [
  L(
    "zc1-suizhe-riyi",
    ["随着 and 日益: change over time", "随着 ба 日益: цаг хугацааны өөрчлөлт"],
    ["Describe how one change brings another, and things that grow day by day.", "Нэг өөрчлөлт нөгөөг дагуулдгийг, өдөр ирэх тусам өсөх зүйлсийг тайлбарлах."],
    25,
    [
      T(
        "随着: along with, as",
        "随着: …-тай зэрэгцэн, … тусам",
        "随着 opens a sentence and names a change that causes or accompanies another: 随着科技的发展，人们的生活方式发生了很大变化 (With the development of technology, people's way of life has changed greatly). The pattern is 随着 + noun phrase (often …的发展 / 提高 / 增加 / 普及), then the main clause.\n\nThis is one of the most common openings in Chinese essays and reports. Be careful: 随着 must be followed by a noun phrase, not a full sentence. 随着科技发展了 is wrong; 随着科技的发展 is right.",
        "随着 өгүүлбэрийг эхлүүлж, өөр өөрчлөлтийг үүсгэх эсвэл дагалдах өөрчлөлтийг нэрлэнэ: 随着科技的发展，人们的生活方式发生了很大变化 (Технологи хөгжихийн хэрээр хүмүүсийн амьдралын хэв маяг ихээхэн өөрчлөгдсөн). Загвар нь 随着 + нэр үгийн хэллэг (ихэвчлэн …的发展 / 提高 / 增加 / 普及), дараа нь гол өгүүлбэр.\n\nЭнэ бол хятад эсээ, тайлангийн хамгийн түгээмэл эхлэлийн нэг. Анхаар: 随着-ийн ард бүтэн өгүүлбэр биш, нэр үгийн хэллэг ирэх ёстой. 随着科技发展了 буруу; 随着科技的发展 зөв.",
      ),
      T(
        "日益 and 日趋: increasingly",
        "日益 ба 日趋: улам бүр",
        "日益 (day by day, increasingly) is the written form of 越来越: 环境问题日益严重 (Environmental problems are increasingly serious). 日趋 (tending more and more towards) is similar and often used with 成熟, 完善, 激烈: 市场竞争日趋激烈 (Market competition is becoming ever fiercer).\n\nBoth come directly before a two-character adjective or verb, without 很 or 越.",
        "日益 (өдөр ирэх тусам, улам бүр) нь 越来越-ийн бичгийн хэлбэр: 环境问题日益严重 (Байгаль орчны асуудал улам бүр ноцтой болж байна). 日趋 (улам бүр … руу чиглэх) төстэй бөгөөд ихэвчлэн 成熟 (боловсорсон), 完善 (төгөлдөр), 激烈 (ширүүн)-тэй хэрэглэгдэнэ: 市场竞争日趋激烈 (Зах зээлийн өрсөлдөөн улам бүр ширүүсэж байна).\n\nХоёулаа хоёр ханзтай тэмдэг эсвэл үйл үгийн шууд өмнө ирнэ, 很 эсвэл 越 хэрэггүй.",
      ),
      N("Essay opener formula: 随着 + X 的发展/普及，Y 日益 + adjective.", "Эсээний эхлэлийн томьёо: 随着 + X 的发展/普及，Y 日益 + тэмдэг үг."),
    ],
    [
      ["随着", "suízhe", "along with, as", "…-хийн хэрээр"],
      ["日益", "rìyì", "increasingly, day by day", "улам бүр"],
      ["日趋", "rìqū", "increasingly tending to", "улам бүр … болох"],
      ["普及", "pǔjí", "to spread widely, popularisation", "өргөн дэлгэрэх"],
      ["激烈", "jīliè", "fierce, intense", "ширүүн"],
      ["成熟", "chéngshú", "mature", "боловсорсон"],
    ],
    [
      ["随着智能手机的普及，网上支付越来越常见。", "Suízhe zhìnéng shǒujī de pǔjí, wǎngshàng zhīfù yuèláiyuè chángjiàn.", "Ухаалаг гар утас өргөн дэлгэрэхийн хэрээр онлайн төлбөр улам түгээмэл болж байна."],
      ["乌兰巴托的交通问题日益严重。", "Wūlánbātuō de jiāotōng wèntí rìyì yánzhòng.", "Улаанбаатарын замын түгжрэлийн асуудал улам бүр хүндэрч байна."],
      ["这项技术日趋成熟。", "Zhè xiàng jìshù rìqū chéngshú.", "Энэ технологи улам бүр боловсорч байна."],
    ],
    [
      ["Which is correct?", "Аль нь зөв бэ?", ["随着科技发展了，…", "随着科技的发展，…", "科技随着发展，…", "随着科技很发展，…"], 1],
      ["日益 is the written form of…", "日益 нь …-ийн бичгийн хэлбэр", ["一边…一边", "越来越", "一旦", "已经"], 1],
      ["Which phrase is correct?", "Аль хэллэг зөв бэ?", ["日益很严重", "日益越严重", "日益严重", "严重日益"], 2],
      ["Choose the best word: 市场竞争___激烈。", "Хамгийн тохирох үгийг сонго: 市场竞争___激烈。", ["随着", "日趋", "以免", "其"], 1],
    ],
  ),
  L(
    "zc1-ju-baodao",
    ["据: according to (sources)", "据: …-ийн мэдээлснээр"],
    ["Cite reports, statistics and sources like a journalist.", "Сэтгүүлч шиг мэдээ, статистик, эх сурвалжаас иш татах."],
    25,
    [
      T(
        "Citing a source",
        "Эх сурвалжаас иш татах",
        "据 means 'according to' and introduces where information comes from. Fixed phrases: 据报道 (according to reports), 据统计 (according to statistics), 据调查 (according to a survey), 据了解 (it is understood that), 据悉 (it is reported that; very formal), 据说 (it is said; spoken). With a named source: 据新华社报道 (according to Xinhua), 据世界卫生组织的数据 (according to WHO data).\n\n据 + source is followed by a comma and the information: 据统计，蒙古国约有一半人口住在乌兰巴托 (According to statistics, about half of Mongolia's population lives in Ulaanbaatar).",
        "据 «…-ийн дагуу» гэсэн утгатай, мэдээлэл хаанаас ирснийг заана. Тогтмол хэллэгүүд: 据报道 (мэдээллээр), 据统计 (статистикаар), 据调查 (судалгаагаар), 据了解 (мэдэгдэж байгаагаар), 据悉 (мэдээлснээр; маш албан), 据说 (… гэдэг; ярианы). Эх сурвалжийг нэрлэвэл: 据新华社报道 (Шинхуа агентлагийн мэдээлснээр), 据世界卫生组织的数据 (ДЭМБ-ын мэдээллээр).\n\n据 + эх сурвалжийн дараа таслал, дараа нь мэдээлэл: 据统计，蒙古国约有一半人口住在乌兰巴托 (Статистикаар Монгол Улсын хүн амын бараг тал нь Улаанбаатарт амьдардаг).",
      ),
      T(
        "Reliability and hedging",
        "Найдвартай байдал ба болгоомжлол",
        "Good writers show how certain a fact is. 据说 is rumour-level: use it for stories and unconfirmed claims. 据统计 / 据调查 sound reliable. Add hedges for numbers: 约 (approximately), 左右 (around, after the number), 将近 (nearly), 超过 (more than), 不到 (less than).\n\nAlso useful: 研究表明 (research shows), 数据显示 (data show), 专家指出 (experts point out). These do not need 据.",
        "Сайн бичигчид баримт хэр баттай болохыг харуулдаг. 据说 нь цуурхлын түвшинд: түүх, батлагдаагүй мэдээнд хэрэглэ. 据统计 / 据调查 найдвартай сонсогдоно. Тоонд болгоомжлол нэм: 约 (ойролцоогоор), 左右 (орчим, тооны ард), 将近 (бараг), 超过 (…-аас илүү), 不到 (…-д хүрэхгүй).\n\nМөн хэрэгтэй: 研究表明 (судалгаа харуулж байна), 数据显示 (тоо баримт харуулж байна), 专家指出 (мэргэжилтнүүд онцолж байна). Эдгээрт 据 хэрэггүй.",
      ),
      N("In an HSK essay, one 据统计 or 研究表明 with a reasonable number makes your argument look much stronger.", "HSK эсээнд нэг 据统计 эсвэл 研究表明-г боломжийн тоотой хэрэглэх нь таны үндэслэлийг илүү хүчтэй харагдуулна."),
    ],
    [
      ["据报道", "jù bàodào", "according to reports", "мэдээллээр"],
      ["据统计", "jù tǒngjì", "according to statistics", "статистикаар"],
      ["据悉", "jùxī", "it is reported that (formal)", "мэдээлснээр"],
      ["表明", "biǎomíng", "to show, to indicate", "харуулах, илтгэх"],
      ["显示", "xiǎnshì", "to show, to display", "харуулах"],
      ["将近", "jiāngjìn", "nearly, almost", "бараг"],
    ],
    [
      ["据统计，去年来蒙古旅游的中国游客超过了三十万。", "Jù tǒngjì, qùnián lái Měnggǔ lǚyóu de Zhōngguó yóukè chāoguò le sānshí wàn.", "Статистикаар өнгөрсөн жил Монголд аялсан хятад жуулчид гурван зуун мянгаас давсан."],
      ["研究表明，每天运动半小时有利于健康。", "Yánjiū biǎomíng, měitiān yùndòng bàn xiǎoshí yǒulì yú jiànkāng.", "Судалгаагаар өдөр бүр хагас цаг дасгал хийх нь эрүүл мэндэд тустай."],
      ["据悉，新机场将于明年投入使用。", "Jùxī, xīn jīchǎng jiāng yú míngnián tóurù shǐyòng.", "Мэдээлснээр шинэ нисэх онгоцны буудал ирэх жил ашиглалтад орно."],
    ],
    [
      ["Which phrase is the least reliable, rumour-like?", "Аль хэллэг хамгийн найдваргүй, цуурхал шиг вэ?", ["据统计", "据调查", "据说", "数据显示"], 2],
      ["Which phrase does NOT need 据?", "Аль хэллэгт 据 хэрэггүй вэ?", ["报道", "研究表明", "统计", "悉"], 1],
      ["What does 将近一万人 mean?", "将近一万人 юу гэсэн утгатай вэ?", ["more than 10,000 people", "exactly 10,000 people", "nearly 10,000 people", "fewer than 1,000 people"], 2],
      ["Where does 左右 go?", "左右 хаана байрлах вэ?", ["Before the number", "After the number", "At the start of the sentence", "After 据"], 1],
    ],
  ),
  L(
    "zc1-zucheng-goucheng",
    ["由…组成, 构成, 分为, 以…为主", "由…组成, 构成, 分为, 以…为主"],
    ["Describe structure, composition and the main part of something.", "Ямар нэг зүйлийн бүтэц, бүрэлдэхүүн, гол хэсгийг тайлбарлах."],
    25,
    [
      T(
        "What something is made of",
        "Юунаас бүрдсэн бэ",
        "由…组成 means 'is composed of' (parts or members): 这个团队由五名工程师组成 (This team is made up of five engineers). 由…构成 is similar but more abstract (elements, factors): 水由氢和氧构成 (Water is composed of hydrogen and oxygen). The pattern is subject + 由 + parts + 组成/构成.\n\n构成 can also be a verb meaning 'to constitute': 这种行为构成违法 (Such behaviour constitutes a violation of the law).",
        "由…组成 «…-аас бүрдэнэ» (хэсэг эсвэл гишүүд): 这个团队由五名工程师组成 (Энэ баг таван инженерээс бүрдэнэ). 由…构成 төстэй боловч илүү хийсвэр (элемент, хүчин зүйл): 水由氢和氧构成 (Ус устөрөгч, хүчилтөрөгчөөс тогтоно). Загвар: эзэн үг + 由 + хэсгүүд + 组成/构成.\n\n构成 нь «бүрдүүлэх, болох» гэсэн үйл үг байж болно: 这种行为构成违法 (Ийм үйлдэл хууль зөрчил болно).",
      ),
      T(
        "Dividing and the main part",
        "Хуваах ба гол хэсэг",
        "分为 means 'is divided into': 课程分为三个阶段 (The course is divided into three stages). 可分为 (can be divided into) is common in definitions.\n\n以…为主 means 'mainly…, with … as the main part': 蒙古国的出口以矿产品为主 (Mongolia's exports are mainly mineral products). Related: 以…为中心 (with … as the centre), 以…为例 (taking … as an example), which is very useful in essays: 以乌兰巴托为例 (take Ulaanbaatar as an example).",
        "分为 «…-д хуваагдана»: 课程分为三个阶段 (Хичээл гурван үе шатад хуваагдана). 可分为 (…-д хувааж болно) тодорхойлолтод түгээмэл.\n\n以…为主 «голчлон …, … гол хэсэг нь»: 蒙古国的出口以矿产品为主 (Монгол Улсын экспорт голчлон эрдэс бүтээгдэхүүн). Холбоотой: 以…为中心 (…-г төв болгон), 以…为例 (…-г жишээ болгон авбал), эсээнд маш хэрэгтэй: 以乌兰巴托为例 (Улаанбаатарыг жишээ болгон авъя).",
      ),
      N("以 X 为 Y = take X as Y. Once you see this frame, many formal phrases become easy to read.", "以 X 为 Y = X-г Y болгон авах. Энэ загварыг таньсан бол олон албан хэллэгийг уншихад амар болно."),
    ],
    [
      ["组成", "zǔchéng", "to make up, to compose", "бүрдүүлэх"],
      ["构成", "gòuchéng", "to constitute, to form", "бүрдүүлэх, тогтоох"],
      ["分为", "fēnwéi", "to divide into", "хуваах"],
      ["以…为主", "yǐ… wéi zhǔ", "mainly, with … as the main part", "голчлон"],
      ["以…为例", "yǐ… wéi lì", "taking … as an example", "…-г жишээ болгон"],
      ["阶段", "jiēduàn", "stage, phase", "үе шат"],
    ],
    [
      ["委员会由七名专家组成。", "Wěiyuánhuì yóu qī míng zhuānjiā zǔchéng.", "Хороо долоон мэргэжилтнээс бүрдэнэ."],
      ["蒙古人的传统饮食以肉和奶为主。", "Měnggǔrén de chuántǒng yǐnshí yǐ ròu hé nǎi wéi zhǔ.", "Монголчуудын уламжлалт хоол голчлон мах, сүү."],
      ["以手机支付为例，现在几乎人人都在用。", "Yǐ shǒujī zhīfù wéi lì, xiànzài jīhū rénrén dōu zài yòng.", "Гар утсаар төлөхийг жишээ болгон авбал, одоо бараг бүх хүн хэрэглэж байна."],
    ],
    [
      ["Complete: 这个代表团___十个人组成。", "Гүйцээ: 这个代表团___十个人组成。", ["以", "由", "为", "据"], 1],
      ["蒙古的出口以矿产品为主 means…", "蒙古的出口以矿产品为主 гэдэг нь…", ["Mongolia exports no minerals.", "Mongolia's exports are mainly minerals.", "Mongolia imports minerals.", "Minerals are divided into types."], 1],
      ["Which phrase introduces an example?", "Аль хэллэг жишээ оруулдаг вэ?", ["以…为主", "由…组成", "以…为例", "分为"], 2],
      ["这种行为构成违法 — what does 构成 mean here?", "这种行为构成违法 — энд 构成 ямар утгатай вэ?", ["to divide", "to report", "to constitute", "to avoid"], 2],
    ],
  ),
  L(
    "zc1-ai-and-internet",
    ["AI, data and privacy", "Хиймэл оюун, өгөгдөл ба нууцлал"],
    ["Vocabulary to discuss artificial intelligence, the internet and online safety.", "Хиймэл оюун ухаан, интернет, онлайн аюулгүй байдлын тухай ярих үгс."],
    25,
    [
      T(
        "The language of technology",
        "Технологийн үг хэллэг",
        "人工智能 (AI), 算法 (algorithm), 大数据 (big data), 云计算 (cloud computing), 应用 (app, application), 平台 (platform), 用户 (user), 数字化 (digitalisation). Verbs: 开发 (develop), 上传 / 下载 (upload / download), 更新 (update), 识别 (recognise; e.g. 人脸识别 face recognition), 生成 (generate).\n\nA C1 speaker can discuss effects: 人工智能在医疗领域的应用越来越广泛 (AI is used more and more widely in medicine), 算法会根据用户的喜好推荐内容 (algorithms recommend content based on users' preferences).",
        "人工智能 (хиймэл оюун ухаан), 算法 (алгоритм), 大数据 (их өгөгдөл), 云计算 (үүлэн тооцоолол), 应用 (апп, хэрэглээ), 平台 (платформ), 用户 (хэрэглэгч), 数字化 (цахимжуулалт). Үйл үгс: 开发 (хөгжүүлэх), 上传 / 下载 (байршуулах / татах), 更新 (шинэчлэх), 识别 (таних; жишээ нь 人脸识别 царай таних), 生成 (үүсгэх).\n\nC1 түвшний хүн нөлөөллийн тухай ярьж чадна: 人工智能在医疗领域的应用越来越广泛 (Хиймэл оюун ухааныг анагаах ухаанд улам өргөн хэрэглэж байна), 算法会根据用户的喜好推荐内容 (алгоритм хэрэглэгчийн сонирхолд тулгуурлан контент санал болгодог).",
      ),
      T(
        "Risks and safety",
        "Эрсдэл ба аюулгүй байдал",
        "隐私 (privacy), 个人信息 (personal information), 泄露 (to leak), 网络安全 (cybersecurity), 诈骗 (fraud, scam; 网络诈骗 online scam), 黑客 (hacker), 虚假信息 (false information), 依赖 (to depend on; 过度依赖 over-reliance).\n\nUseful evaluative frames: 一方面…另一方面… (on the one hand… on the other), 是一把双刃剑 (is a double-edged sword), 利大于弊 (the advantages outweigh the disadvantages) and its opposite 弊大于利.",
        "隐私 (нууцлал), 个人信息 (хувийн мэдээлэл), 泄露 (задрах), 网络安全 (кибер аюулгүй байдал), 诈骗 (залилан; 网络诈骗 онлайн залилан), 黑客 (хакер), 虚假信息 (худал мэдээлэл), 依赖 (хамааралтай байх; 过度依赖 хэт хамааралтай байдал).\n\nҮнэлгээний хэрэгтэй хэв маяг: 一方面…另一方面… (нэг талаас… нөгөө талаас…), 是一把双刃剑 (хоёр талдаа иртэй сэлэм), 利大于弊 (ашиг нь хор хөнөөлөөсөө их) ба эсрэгээрээ 弊大于利.",
      ),
      N("Chinese apps (WeChat, Alipay, Douyin) are part of daily life for Mongolians studying or trading in China; this vocabulary appears in their settings and news.", "Хятадад суралцаж, худалдаа хийдэг монголчуудын өдөр тутмын амьдралд хятад аппууд (WeChat, Alipay, Douyin) бий; эдгээр үг тэдгээрийн тохиргоо, мэдээнд гардаг."),
    ],
    [
      ["人工智能", "réngōng zhìnéng", "artificial intelligence", "хиймэл оюун ухаан"],
      ["算法", "suànfǎ", "algorithm", "алгоритм"],
      ["隐私", "yǐnsī", "privacy", "нууцлал"],
      ["诈骗", "zhàpiàn", "fraud, scam", "залилан"],
      ["依赖", "yīlài", "to depend on", "хамааралтай байх"],
      ["双刃剑", "shuāngrènjiàn", "double-edged sword", "хоёр талдаа иртэй сэлэм"],
      ["利大于弊", "lì dà yú bì", "advantages outweigh disadvantages", "ашиг нь хор уршгаасаа их"],
    ],
    [
      ["人工智能是一把双刃剑。", "Réngōng zhìnéng shì yì bǎ shuāngrènjiàn.", "Хиймэл оюун ухаан бол хоёр талдаа иртэй сэлэм."],
      ["不要随便在网上留下个人信息，以免被诈骗。", "Búyào suíbiàn zài wǎngshàng liúxià gèrén xìnxī, yǐmiǎn bèi zhàpiàn.", "Залилуулахгүйн тулд хувийн мэдээллээ интернетэд дураараа бүү үлдээ."],
      ["我认为网上学习利大于弊。", "Wǒ rènwéi wǎngshàng xuéxí lì dà yú bì.", "Онлайн сургалтын ашиг нь хор уршгаасаа их гэж би бодож байна."],
    ],
    [
      ["What is 隐私?", "隐私 гэж юу вэ?", ["algorithm", "privacy", "platform", "update"], 1],
      ["Which phrase means 'the advantages outweigh the disadvantages'?", "Аль хэллэг «ашиг нь хор уршгаасаа их» гэсэн утгатай вэ?", ["弊大于利", "双刃剑", "利大于弊", "过度依赖"], 2],
      ["人脸识别 means…", "人脸识别 гэдэг нь…", ["face recognition", "personal information", "online scam", "cloud computing"], 0],
      ["Which word means 'online scam'?", "Аль үг «онлайн залилан» гэсэн утгатай вэ?", ["网络安全", "大数据", "黑客", "网络诈骗"], 3],
    ],
  ),
  L(
    "zc1-reading-digital-life",
    ["Reading: a cashless society", "Уншлага: бэлэн мөнгөгүй нийгэм"],
    ["Read an article about mobile payment in China and Mongolia.", "Хятад, Монгол дахь гар утасны төлбөрийн тухай нийтлэл унших."],
    30,
    [
      T(
        "The article",
        "Нийтлэл",
        "无现金社会：方便还是风险？\n\n随着智能手机的普及，移动支付在中国日益普遍。据统计，中国的移动支付用户已超过九亿。从大城市的商场到农村的小摊，人们几乎都用手机付款。\n移动支付固然方便，但也带来了一些问题。首先，老年人往往不太会用手机，以至于在生活中遇到不少困难。其次，一旦手机丢失或个人信息泄露，就可能造成经济损失。\n在蒙古国，近年来网上银行和手机支付也发展迅速，尤其以乌兰巴托的年轻人为主。专家指出，技术本身是一把双刃剑。就目前而言，保留现金支付，以免部分人群被排除在外，仍然很有必要。",
        "Орчуулга: «Бэлэн мөнгөгүй нийгэм: тохь уу, эрсдэл үү? Ухаалаг гар утас дэлгэрэхийн хэрээр Хятадад гар утасны төлбөр улам түгээмэл болж байна. Статистикаар Хятад дахь гар утасны төлбөрийн хэрэглэгч есөн зуун саяас давжээ. Том хотын худалдааны төвөөс эхлээд хөдөөгийн жижиг лангуу хүртэл хүмүүс бараг бүгд гар утсаараа төлдөг. Гар утасны төлбөр мэдээж тохиромжтой, гэхдээ зарим асуудал ч дагуулсан. Нэгдүгээрт, өндөр настнууд гар утас сайн ашиглаж чаддаггүй тул амьдралдаа олон бэрхшээлтэй тулгардаг. Хоёрдугаарт, гар утас алдагдах эсвэл хувийн мэдээлэл задрах юм бол санхүүгийн хохирол учирч болно. Монгол Улсад ч сүүлийн жилүүдэд интернэт банк, гар утасны төлбөр хурдан хөгжиж байгаа бөгөөд голчлон Улаанбаатарын залуучууд хэрэглэж байна. Мэргэжилтнүүдийн онцолж буйгаар технологи өөрөө хоёр талдаа иртэй сэлэм. Одоогийн байдлаар хүн амын зарим хэсгийг гадуурхахгүйн тулд бэлэн мөнгөний төлбөрийг хадгалах нь чухал хэвээр байна.»",
      ),
      T(
        "Language in the article",
        "Нийтлэл дэх хэл",
        "Count the C1 structures: 随着…的普及, 日益, 据统计, 固然…但, 首先…其次, 以至于, 一旦…就, 以…为主, 专家指出, 双刃剑, 就目前而言, 以免. The article follows a classic pattern: a fact with a statistic, a concession (固然), two problems (首先, 其次), the local situation, an expert opinion, and a balanced conclusion.\n\nYou can use exactly this plan for your own essay in Module 10.",
        "C1 бүтцүүдийг тоол: 随着…的普及, 日益, 据统计, 固然…但, 首先…其次, 以至于, 一旦…就, 以…为主, 专家指出, 双刃剑, 就目前而言, 以免. Нийтлэл сонгодог загварыг дагадаг: статистиктай баримт, хүлээн зөвшөөрөлт (固然), хоёр асуудал (首先, 其次), орон нутгийн нөхцөл, мэргэжилтний санал, тэнцвэртэй дүгнэлт.\n\n10-р модульд өөрийн эсээгээ яг энэ төлөвлөгөөгөөр бичиж болно.",
      ),
      N("就目前而言 = 'for now, as things stand' — a safe way to make a cautious conclusion.", "就目前而言 = «одоогийн байдлаар» — болгоомжтой дүгнэлт хийх найдвартай арга."),
    ],
    [
      ["现金", "xiànjīn", "cash", "бэлэн мөнгө"],
      ["移动支付", "yídòng zhīfù", "mobile payment", "гар утасны төлбөр"],
      ["小摊", "xiǎotān", "street stall", "жижиг лангуу"],
      ["老年人", "lǎoniánrén", "elderly people", "өндөр настан"],
      ["迅速", "xùnsù", "rapid, rapidly", "хурдан"],
      ["排除在外", "páichú zài wài", "to be excluded", "гадуурхагдах"],
    ],
    [
      ["中国的移动支付用户已超过九亿。", "Zhōngguó de yídòng zhīfù yònghù yǐ chāoguò jiǔ yì.", "Хятад дахь гар утасны төлбөрийн хэрэглэгч есөн зуун саяас давсан."],
      ["老年人往往不太会用手机。", "Lǎoniánrén wǎngwǎng bú tài huì yòng shǒujī.", "Өндөр настнууд ихэвчлэн гар утас сайн хэрэглэж чаддаггүй."],
      ["就目前而言，保留现金支付仍然很有必要。", "Jiù mùqián ér yán, bǎoliú xiànjīn zhīfù réngrán hěn yǒu bìyào.", "Одоогийн байдлаар бэлэн мөнгөний төлбөрийг хадгалах нь чухал хэвээр байна."],
    ],
    [
      ["How many mobile payment users are there in China?", "Хятадад гар утасны төлбөрийн хэдэн хэрэглэгч байна вэ?", ["About 9 million", "More than 900 million", "About 90 million", "1.4 billion"], 1],
      ["What is the first problem mentioned?", "Хамгийн түрүүнд ямар асуудлыг дурдсан бэ?", ["Phones are expensive.", "Elderly people find it hard to use phones.", "Banks are closed.", "Cash is dirty."], 1],
      ["Who mainly uses mobile payment in Mongolia, according to the article?", "Нийтлэлийн дагуу Монголд хэн голчлон гар утасны төлбөр хэрэглэдэг вэ?", ["Herders", "Tourists", "Young people in Ulaanbaatar", "Elderly people"], 2],
      ["What is the article's conclusion?", "Нийтлэлийн дүгнэлт юу вэ?", ["Cash should be banned.", "Mobile payment should be banned.", "Technology has no risks.", "For now, cash payment should be kept."], 3],
    ],
  ),
];

export const chineseC1Part2: Module[] = [
  mod(3, "work-and-business", bi("Work and business", "Ажил ба бизнес"), bi("Business emails, describing data, meetings, negotiation, and a dialogue with a supplier in Erenhot.", "Бизнесийн и-мэйл, тоо баримт тайлбарлах, хурал, хэлэлцээр, Эрээн дэх нийлүүлэгчтэй яриа."), m3),
  mod(4, "science-and-technology", bi("Science and technology", "Шинжлэх ухаан ба технологи"), bi("随着/日益, citing sources with 据, 由…组成/以…为主, AI and privacy, and a reading on cashless society.", "随着/日益, 据-ээр эх сурвалж иш татах, 由…组成/以…为主, хиймэл оюун ба нууцлал, бэлэн мөнгөгүй нийгмийн тухай уншлага."), m4),
];
