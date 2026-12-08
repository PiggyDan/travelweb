import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C2 (Mastery), modules 9–10, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 9: Fine distinctions ───────────── */

const m9 = [
  L(
    "zc2-near-synonyms",
    ["Near-synonyms (近义词辨析)", "Ойролцоо утгатай үгс (近义词辨析)"],
    ["反映 / 反应, 必须 / 必需, 发挥 / 发扬, 采取 / 采用: the pairs that trip up advanced learners.", "反映 / 反应, 必须 / 必需, 发挥 / 发扬, 采取 / 采用: ахисан түвшний суралцагчдыг төөрөгдүүлдэг хосууд."],
    25,
    [
      T(
        "Pairs that sound alike",
        "Адилхан сонсогддог хосууд",
        "反映 (fǎnyìng) = to reflect, to report (a situation): 反映问题, 这部小说反映了农村生活. 反应 (fǎnyìng) = a reaction, to react: 观众反应很热烈, 过敏反应. Same pronunciation, different meaning.\n\n必须 (bìxū) = must (adverb, before a verb): 你必须参加. 必需 (bìxū) = necessary (adjective): 生活必需品 (daily necessities). Again identical sound.\n\n的 / 地 / 得 (all 'de'): 的 before nouns (美丽的草原), 地 before verbs (慢慢地走), 得 after verbs to show degree or result (跑得很快). Native speakers make mistakes here too, but formal writing must be correct.",
        "反映 (fǎnyìng) = тусгах, мэдээлэх (нөхцөл байдлыг): 反映问题 (асуудал мэдээлэх), 这部小说反映了农村生活 (энэ роман хөдөөний амьдралыг тусгасан). 反应 (fǎnyìng) = хариу үйлдэл, хариу үзүүлэх: 观众反应很热烈 (үзэгчдийн хариу үйлдэл маш халуун), 过敏反应 (харшлын урвал). Дуудлага адил, утга өөр.\n\n必须 (bìxū) = заавал (дайвар, үйл үгийн өмнө): 你必须参加 (чи заавал оролцох ёстой). 必需 (bìxū) = зайлшгүй шаардлагатай (тэмдэг нэр): 生活必需品 (өдөр тутмын хэрэгцээт зүйл). Мөн адил дуудлагатай.\n\n的 / 地 / 得 (бүгд 'de'): 的 нэр үгийн өмнө (美丽的草原), 地 үйл үгийн өмнө (慢慢地走), 得 үйл үгийн дараа зэрэг, үр дүнг заана (跑得很快). Уугуул хэлтнүүд ч алддаг ч албан бичгийн хэл зөв байх ёстой.",
      ),
      T(
        "Collocation decides",
        "Хоршил үг шийднэ",
        "Many pairs differ by what they combine with (搭配). 发挥 (bring into play): 发挥作用, 发挥优势. 发扬 (carry forward a tradition): 发扬传统, 发扬精神. 采取 (adopt measures/actions): 采取措施, 采取行动. 采用 (adopt a method/technology): 采用新技术, 采用这种方法. 交流 (exchange ideas, culture) vs 交换 (exchange objects, gifts).\n\nTip: learn words in pairs with their typical partner, not alone. Mongolian has the same issue: «арга хэмжээ авах», but «арга хэрэглэх».",
        "Олон хос юутай хослодгоороо (搭配) ялгаатай. 发挥 (гаргах, ашиглах): 发挥作用 (үүрэг гүйцэтгэх), 发挥优势 (давуу талаа ашиглах). 发扬 (уламжлал тээх): 发扬传统, 发扬精神. 采取 (арга хэмжээ авах): 采取措施, 采取行动. 采用 (арга, технологи нэвтрүүлэх): 采用新技术, 采用这种方法. 交流 (санаа, соёл солилцох) ба 交换 (эд зүйл, бэлэг солилцох).\n\nЗөвлөгөө: үгийг ганцаар нь биш, түгээмэл хослогчтой нь хамт сур. Монгол хэлэнд ч мөн адил: «арга хэмжээ авах», харин «арга хэрэглэх».",
      ),
      N("HSK 6 reading section 1 (病句) tests exactly these distinctions.", "HSK 6-ын уншлагын 1-р хэсэг (病句) яг эдгээр ялгааг шалгадаг."),
    ],
    [
      ["反映", "fǎnyìng", "to reflect, to report", "тусгах, мэдээлэх"],
      ["反应", "fǎnyìng", "reaction, to react", "хариу үйлдэл"],
      ["必需", "bìxū", "necessary (adj.)", "зайлшгүй шаардлагатай"],
      ["发挥", "fāhuī", "to bring into play", "гаргах, ашиглах"],
      ["发扬", "fāyáng", "to carry forward (a tradition)", "уламжлал тээх"],
      ["采取", "cǎiqǔ", "to adopt (measures)", "авах (арга хэмжээ)"],
      ["搭配", "dāpèi", "collocation", "хоршил"],
    ],
    [
      ["这部电影真实地反映了牧民的生活。", "Zhè bù diànyǐng zhēnshí de fǎnyìng le mùmín de shēnghuó.", "Энэ кино малчдын амьдралыг үнэн бодитоор тусгасан."],
      ["政府采取了措施保护草原。", "Zhèngfǔ cǎiqǔ le cuòshī bǎohù cǎoyuán.", "Засгийн газар тал нутгийг хамгаалах арга хэмжээ авсан."],
      ["我们要发扬游牧文化的优良传统。", "Wǒmen yào fāyáng yóumù wénhuà de yōuliáng chuántǒng.", "Бид нүүдлийн соёлын сайн уламжлалыг тээх ёстой."],
    ],
    [
      ["Choose: 观众的___很热烈。", "Сонго: 观众的___很热烈。", ["反映", "反应", "反对", "反正"], 1],
      ["Choose: 水是生活___品。", "Сонго: 水是生活___品。", ["必须", "必需", "必要", "必然"], 1],
      ["Choose: 他跑___很快。", "Сонго: 他跑___很快。", ["的", "地", "得", "了"], 2],
      ["Choose: 公司___了新技术。", "Сонго: 公司___了新技术。", ["发扬", "采取", "交换", "采用"], 3],
    ],
  ),
  L(
    "zc2-measure-word-nuance",
    ["Measure words and register (量词的语体色彩)", "Тооны нэр дагавар ба хэв найруулга"],
    ["一位 / 一名 / 一个, 一番 / 一阵, and literary measure words.", "一位 / 一名 / 一个, 一番 / 一阵, уран зохиолын тооны нэр дагавар."],
    25,
    [
      T(
        "Same person, different tone",
        "Нэг хүн, өөр өнгө",
        "一个老师 is neutral and everyday. 一位老师 is respectful — use it for teachers, guests, elders, and never for yourself (我是一位老师 sounds self-praising; say 我是一名老师 or 我是老师). 一名 is formal and neutral, used for roles and counts: 一名记者, 三名学生被录取. 一员 means 'a member of': 他是我们团队的一员.\n\nAt C2, choosing 位 vs 名 vs 个 is a sign of register control.",
        "一个老师 нь саармаг, өдөр тутмын. 一位老师 нь хүндэтгэлтэй — багш, зочин, ахмадад хэрэглэ, өөртөө хэзээ ч битгий (我是一位老师 гэвэл өөрийгөө магтсан мэт сонсогдоно; 我是一名老师 эсвэл 我是老师 гэж хэл). 一名 нь албан, саармаг, үүрэг, тоололд: 一名记者 (нэг сэтгүүлч), 三名学生被录取 (гурван оюутан элсэв). 一员 нь «гишүүн»: 他是我们团队的一员.\n\nC2 түвшинд 位, 名, 个-ийн аль нэгийг сонгох нь хэв найруулгын хяналтын шинж.",
      ),
      T(
        "Expressive and literary measure words",
        "Илэрхийлэлтэй ба уран зохиолын дагавар",
        "Some measure words add imagery: 一轮明月 (a round bright moon), 一缕阳光 (a wisp of sunlight), 一叶小舟 (a leaf of a boat — a small boat), 一片草原 (a stretch of grassland), 一抹晚霞 (a stroke of sunset glow). For actions: 一番 suggests effort or thoroughness (经过一番努力, 打扮了一番); 一阵 a short burst (一阵风, 一阵掌声); 一顿 a meal or a scolding (一顿饭, 骂了一顿).\n\nUsing these in your writing immediately makes it more literary.",
        "Зарим дагавар дүрслэл нэмдэг: 一轮明月 (бүтэн гэгээн сар), 一缕阳光 (нэг туяа нар), 一叶小舟 (навч мэт завь — жижиг завь), 一片草原 (уудам тал), 一抹晚霞 (нэг зураас үдшийн туяа). Үйлдэлд: 一番 хүчин чармайлт, нягт нямбайг илэрхийлнэ (经过一番努力, 打扮了一番); 一阵 богино хугацааны (一阵风 нэг салхи, 一阵掌声 алга ташилт); 一顿 хоол эсвэл загнал (一顿饭, 骂了一顿).\n\nЭдгээрийг бичвэртээ хэрэглэх нь шууд уран зохиолын өнгө нэмнэ.",
      ),
      N("Mongolian rarely needs measure words, so these feel optional — but in Chinese they carry real meaning and tone.", "Монгол хэлэнд тооны нэр дагавар бараг хэрэггүй тул эдгээр нь заавал биш мэт санагдана — гэхдээ хятад хэлэнд жинхэнэ утга, өнгө тээдэг."),
    ],
    [
      ["一位", "yí wèi", "one (respectful, for people)", "нэгэн (хүндэтгэлтэй)"],
      ["一名", "yì míng", "one (formal, roles)", "нэг (албан)"],
      ["一轮", "yì lún", "a (round) — for the moon/sun", "нэг (дугуй)"],
      ["一缕", "yì lǚ", "a wisp, a strand", "нэг туяа, нэг ширхэг"],
      ["一番", "yì fān", "a (thorough) bout of", "нэг удаа (сайтар)"],
      ["一阵", "yí zhèn", "a burst, a spell", "нэг хэсэг"],
    ],
    [
      ["今天我们请到了一位著名的蒙古族作家。", "Jīntiān wǒmen qǐngdào le yí wèi zhùmíng de Měnggǔzú zuòjiā.", "Өнөөдөр бид нэгэн алдартай монгол зохиолчийг урьжээ."],
      ["我是一名普通的汉语老师。", "Wǒ shì yì míng pǔtōng de Hànyǔ lǎoshī.", "Би энгийн нэгэн хятад хэлний багш."],
      ["草原上升起了一轮明月。", "Cǎoyuán shang shēngqǐ le yì lún míngyuè.", "Тал нутаг дээр бүтэн гэгээн сар мандлаа."],
    ],
    [
      ["Which is wrong when talking about yourself?", "Өөрийнхөө тухай ярихад аль нь буруу вэ?", ["我是一名老师。", "我是一位老师。", "我是老师。", "我是个老师。"], 1],
      ["Which measure word suits the moon?", "Саранд аль дагавар тохирох вэ?", ["一片", "一轮", "一顿", "一名"], 1],
      ["经过一番努力 means…", "经过一番努力 гэдэг нь…", ["without effort", "after a quick try", "after considerable effort", "after a meal"], 2],
      ["Which fits applause?", "Алга ташилтад аль нь тохирох вэ?", ["一顿掌声", "一轮掌声", "一缕掌声", "一阵掌声"], 3],
    ],
  ),
  L(
    "zc2-shi-de-focus",
    ["Focus and emphasis (是…的, 连…都, 就)", "Онцлох хэлбэрүүд (是…的, 连…都, 就)"],
    ["Control what your sentence highlights.", "Өгүүлбэр тань юуг онцолж буйг хянах."],
    25,
    [
      T(
        "是…的 and its variants",
        "是…的 ба хувилбарууд",
        "是…的 highlights the time, place, manner or agent of a past action that is already known: 我是去年来的北京 (it was last year that I came to Beijing). 这本书是鲁迅写的 (it was Lu Xun who wrote this). Another 是…的 expresses the speaker's firm judgement: 这个问题是可以解决的 (this problem CAN be solved).\n\nOther focus tools: 连…都/也 (even): 连孩子都知道. 就 (precisely, only, already): 就是他! / 我就要这个 / 他八点就到了. 才 (only then, as late as): 他十点才到.",
        "是…的 нь аль хэдийн мэдэгдэж буй өнгөрсөн үйлдлийн цаг, газар, арга, үйлдэгчийг онцолно: 我是去年来的北京 (би Бээжинд өнгөрсөн жил ирсэн юм). 这本书是鲁迅写的 (энэ номыг Лү Шүнь бичсэн юм). Өөр нэг 是…的 нь ярьж буй хүний итгэлтэй дүгнэлтийг илэрхийлнэ: 这个问题是可以解决的 (энэ асуудлыг шийдэж БОЛНО).\n\nБусад онцлох хэрэгсэл: 连…都/也 (хүртэл): 连孩子都知道 (хүүхэд хүртэл мэднэ). 就 (яг, зөвхөн, аль хэдийн): 就是他! (яг тэр!) / 我就要这个 (би зөвхөн үүнийг авна) / 他八点就到了 (тэр наймд аль хэдийн ирсэн). 才 (дөнгөж, хожуу): 他十点才到 (тэр аравд дөнгөж ирсэн).",
      ),
      T(
        "Fronting and topic",
        "Урагш гаргах ба сэдэв",
        "Chinese is topic-prominent: you can move the object to the front to make it the topic: 这本书我已经看过了 (this book, I've already read). 草原我去过很多次，沙漠还没去过 (grassland I've been to many times; desert not yet) — fronting sets up a contrast.\n\nMongolian also allows flexible word order for emphasis, so this feels natural; the key is to use it purposefully in writing.",
        "Хятад хэл сэдэв давамгайлсан хэл: тусагдахууныг урагш гаргаж сэдэв болгож болно: 这本书我已经看过了 (энэ номыг би аль хэдийн уншсан). 草原我去过很多次，沙漠还没去过 (тал нутагт би олон удаа очсон, цөлд хараахан очоогүй) — урагш гаргах нь эсрэгцэл үүсгэнэ.\n\nМонгол хэл мөн онцлохын тулд үгийн дарааллыг уян хатан болгодог тул энэ нь танд ойлгомжтой; гол нь бичихдээ зорилготойгоор хэрэглэх.",
      ),
      N("就 and 才 are opposite in attitude: 八点就到了 (early, already) vs 十点才到 (late, only then).", "就 ба 才 хандлагаараа эсрэг: 八点就到了 (эрт, аль хэдийн) ба 十点才到 (хожуу, дөнгөж)."),
    ],
    [
      ["强调", "qiángdiào", "to emphasise", "онцлох"],
      ["焦点", "jiāodiǎn", "focus", "төвлөрөл"],
      ["连…都", "lián… dōu", "even…", "…хүртэл"],
      ["话题", "huàtí", "topic", "сэдэв"],
      ["对比", "duìbǐ", "contrast", "эсрэгцэл"],
      ["语序", "yǔxù", "word order", "үгийн дараалал"],
    ],
    [
      ["我是坐火车从乌兰巴托来的。", "Wǒ shì zuò huǒchē cóng Wūlánbātuō lái de.", "Би Улаанбаатараас галт тэргээр ирсэн юм."],
      ["这么简单的问题，连孩子都会回答。", "Zhème jiǎndān de wèntí, lián háizi dōu huì huídá.", "Ийм энгийн асуултад хүүхэд хүртэл хариулж чадна."],
      ["会议九点开始，他十点才到。", "Huìyì jiǔ diǎn kāishǐ, tā shí diǎn cái dào.", "Хурал есөн цагт эхэлсэн, тэр аравд дөнгөж ирэв."],
    ],
    [
      ["What does 我是去年来的 highlight?", "我是去年来的 юуг онцолж байна вэ?", ["who came", "when I came", "where I came", "why I came"], 1],
      ["Which means 'even the teacher doesn't know'?", "«Багш хүртэл мэдэхгүй» аль нь вэ?", ["老师就不知道", "连老师都不知道", "老师才不知道", "是老师不知道的"], 1],
      ["他七点就起床了 suggests he got up…", "他七点就起床了 нь тэр … боссоныг илэрхийлнэ", ["late", "never", "early", "at noon"], 2],
      ["这本书我看过了 — what is the topic?", "这本书我看过了 — сэдэв нь юу вэ?", ["我", "看", "过", "这本书"], 3],
    ],
  ),
  L(
    "zc2-faulty-sentences",
    ["Correcting faulty sentences (病句)", "Алдаатай өгүүлбэр засах (病句)"],
    ["The six classic error types in HSK 6 and how to spot them.", "HSK 6-ын зургаан сонгодог алдааны төрөл ба тэдгээрийг илрүүлэх."],
    30,
    [
      T(
        "Six error types",
        "Алдааны зургаан төрөл",
        "1. 成分残缺 (missing component): 通过这次活动，使我们认识到… — both 通过 and 使 remove the subject. Fix: delete 通过 or 使.\n2. 搭配不当 (wrong collocation): 提高了生活水平和环境 — 环境 cannot be 提高. Fix: 改善了环境.\n3. 语序不当 (wrong order): 我们要认真研究和讨论 vs ×讨论和研究 — logical order matters (study before discuss).\n4. 前后矛盾 (contradiction): 大约有一百人左右 — 大约 and 左右 both mean approximately. Fix: keep one.\n5. 句式杂糅 (mixed structures): 原因是…造成的 — mixes 原因是… and 是由…造成的.\n6. 两面对一面 (two sides vs one): 能否保持健康，关键在于坚持锻炼 — 能否 has two sides, the answer only one. Fix: 保持健康的关键在于…",
        "1. 成分残缺 (бүрэлдэхүүн дутуу): 通过这次活动，使我们认识到… — 通过, 使 хоёулаа өгүүлэгдэхүүнийг арилгадаг. Засвар: 通过 эсвэл 使-г хас.\n2. 搭配不当 (буруу хоршил): 提高了生活水平和环境 — 环境-ийг 提高 хийж болохгүй. Засвар: 改善了环境.\n3. 语序不当 (буруу дараалал): 我们要认真研究和讨论 ба ×讨论和研究 — логик дараалал чухал (эхлээд судлах, дараа хэлэлцэх).\n4. 前后矛盾 (зөрчил): 大约有一百人左右 — 大约, 左右 хоёулаа «ойролцоогоор». Засвар: нэгийг үлдээ.\n5. 句式杂糅 (холимог бүтэц): 原因是…造成的 — 原因是… ба 是由…造成的-г хольсон.\n6. 两面对一面 (хоёр тал ба нэг тал): 能否保持健康，关键在于坚持锻炼 — 能否 хоёр талтай, хариу нь ганц талтай. Засвар: 保持健康的关键在于…",
      ),
      T(
        "A strategy",
        "Стратеги",
        "Read the sentence and strip it to its skeleton: subject + verb + object (主干). Most errors appear at once: no subject, a verb that cannot take that object, or doubled words. Then check words that mark both sides (能否, 是否, 好坏) and pairs of approximation (大约…左右) or causation (由于…的原因).\n\nThis skill also improves your own writing: before submitting an essay, check each long sentence's skeleton.",
        "Өгүүлбэрийг уншаад араг яс руу нь буулга: өгүүлэгдэхүүн + үйл үг + тусагдахуун (主干). Ихэнх алдаа шууд харагдана: өгүүлэгдэхүүнгүй, тэр тусагдахууныг авч чадахгүй үйл үг, давхардсан үг. Дараа нь хоёр талыг заадаг үг (能否, 是否, 好坏), ойролцоо утгын хос (大约…左右), шалтгааны хос (由于…的原因)-ийг шалга.\n\nЭнэ чадвар таны бичгийг ч сайжруулна: эсээ өгөхийн өмнө урт өгүүлбэр бүрийн араг ясыг шалга.",
      ),
      N("病句 literally means 'sick sentence' — your job is to be the doctor.", "病句 шууд утгаараа «өвчтэй өгүүлбэр» — та эмч нь болох ёстой."),
    ],
    [
      ["病句", "bìngjù", "faulty sentence", "алдаатай өгүүлбэр"],
      ["成分残缺", "chéngfèn cánquē", "missing component", "бүрэлдэхүүн дутуу"],
      ["搭配不当", "dāpèi bú dàng", "wrong collocation", "буруу хоршил"],
      ["前后矛盾", "qiánhòu máodùn", "self-contradiction", "өөртөө зөрчилдсөн"],
      ["主干", "zhǔgàn", "sentence skeleton", "өгүүлбэрийн араг"],
      ["修改", "xiūgǎi", "to revise, to correct", "засах"],
    ],
    [
      ["这次活动使我们认识到保护环境的重要性。", "Zhè cì huódòng shǐ wǒmen rènshi dào bǎohù huánjìng de zhòngyàoxìng.", "Энэ арга хэмжээ бидэнд байгаль орчныг хамгаалахын ач холбогдлыг ойлгуулсан."],
      ["会场里大约有一百人。", "Huìchǎng li dàyuē yǒu yìbǎi rén.", "Хурлын танхимд ойролцоогоор зуун хүн байна."],
      ["保持健康的关键在于坚持锻炼。", "Bǎochí jiànkāng de guānjiàn zàiyú jiānchí duànliàn.", "Эрүүл байхын гол түлхүүр нь тогтмол дасгал хийх явдал."],
    ],
    [
      ["What is wrong with 通过这次学习，使我提高了水平?", "通过这次学习，使我提高了水平-д юу буруу вэ?", ["wrong collocation", "missing subject", "contradiction", "nothing"], 1],
      ["What is wrong with 大约有五十人左右?", "大约有五十人左右-д юу буруу вэ?", ["missing subject", "contradiction / redundancy", "wrong order", "mixed structure"], 1],
      ["提高了环境 should be…", "提高了环境-г … болгох ёстой", ["提高了环境质量 or 改善了环境", "提高环境了", "增加了环境", "发扬了环境"], 0],
      ["能否成功，关键在于努力 is an example of…", "能否成功，关键在于努力 нь … жишээ", ["missing component", "wrong order", "mixed structures", "two sides vs one side"], 3],
    ],
  ),
  L(
    "zc2-reading-language-letter",
    ["Reading: a letter about learning Chinese", "Уншлага: хятад хэл сурах тухай захидал"],
    ["A Mongolian translator writes to a young learner about the long road to mastery.", "Монгол орчуулагч залуу суралцагчид эзэмших урт замын тухай бичнэ."],
    30,
    [
      T(
        "The letter",
        "Захидал",
        "亲爱的诺敏：\n\n来信收到了。你说学了五年汉语，却觉得自己越学越不会了，常常为“反映”和“反应”、“位”和“名”这些小事苦恼。读到这里，我不禁笑了——这说明你已经走到了真正的门口。\n初学的时候，我们只求“说得出”；到了高级阶段，我们开始追求“说得准”“说得好”。这是两种完全不同的境界。前者靠记忆，后者靠体会。体会从哪里来？从大量阅读中来，从和人交流中来，也从一次又一次的错误中来。\n我做了三十年翻译，至今仍会遇到拿不准的词。每到这时，我就翻词典、查语料、问朋友。语言学习没有终点，但每一个被你弄明白的小区别，都会成为你的一部分。\n记住：不怕慢，只怕站。祝你学习进步！\n\n你的老朋友 其其格\n十二月于乌兰巴托",
        "Орчуулга: «Эрхэм Номин оо: Захидлыг чинь авлаа. Чи таван жил хятад хэл сурсан ч сурах тусам улам мэдэхгүй болж байх шиг санагдаж, 反映 ба 反应, 位 ба 名 зэрэг жижиг зүйлсээс болж байнга зовдог гэжээ. Үүнийг уншаад би өөрийн эрхгүй инээмсэглэлээ — энэ нь чамайг жинхэнэ үүдэнд хүрснийг харуулж байна. Анх сурч байхад бид зөвхөн «хэлж чаддаг» байхыг хүсдэг; ахисан шатанд бид «зөв хэлэх», «сайхан хэлэх»-ийг эрэлхийлж эхэлдэг. Энэ бол огт өөр хоёр түвшин. Эхнийх нь цээжлэлд, сүүлийнх нь мэдрэмжид тулгуурладаг. Мэдрэмж хаанаас ирдэг вэ? Их уншлагаас, хүмүүстэй харилцахаас, мөн дахин дахин гаргасан алдаанаас. Би гучин жил орчуулга хийсэн ч одоо хүртэл эргэлзэх үг тааралддаг. Тийм үед толь бичиг үзэж, хэлний сан хайж, найзаасаа асуудаг. Хэл сурахад төгсгөл гэж байхгүй, гэхдээ чиний ойлгосон жижиг ялгаа бүр чиний нэг хэсэг болно. Сана: удаан явахаас бүү ай, зогсохоос л ай. Сурлагын амжилт хүсье! Хуучин найз чинь Цэцэг, арванхоёрдугаар сар, Улаанбаатар.»",
      ),
      T(
        "Language of the letter",
        "Захидлын хэл",
        "Useful expressions: 越学越… (the more you learn, the more…), 不禁 (cannot help but), 走到门口 (reach the threshold), 境界 (level, realm), 体会 (feel, understand through experience), 拿不准 (be unsure about), 语料 (language data, corpus), 不怕慢，只怕站 (don't fear going slowly, only fear standing still — a proverb).\n\nThe letter uses contrast (前者…后者…), a rhetorical question answered at once (体会从哪里来？从…来), and 排比 (从…中来 ×3).",
        "Хэрэгтэй хэллэг: 越学越… (сурах тусам улам…), 不禁 (өөрийн эрхгүй), 走到门口 (босгон дээр хүрэх), 境界 (түвшин, ертөнц), 体会 (туршлагаар мэдрэх), 拿不准 (эргэлзэх), 语料 (хэлний өгөгдөл, корпус), 不怕慢，只怕站 (удаан явахаас бүү ай, зогсохоос л ай — зүйр үг).\n\nЗахидалд эсрэгцэл (前者…后者…), шууд хариулсан риторик асуулт (体会从哪里来？从…来), 排比 (从…中来 ×3) хэрэглэгджээ.",
      ),
      N("Write a reply from Nomin: thank Tsetseg, describe one distinction you finally understood, and promise to keep going.", "Номины нэрээс хариу бич: Цэцэгт талархаж, эцэст нь ойлгосон нэг ялгаагаа тайлбарлаж, үргэлжлүүлнэ гэж амла."),
    ],
    [
      ["越…越…", "yuè… yuè…", "the more… the more…", "…тусам улам…"],
      ["不禁", "bùjīn", "can't help (doing)", "өөрийн эрхгүй"],
      ["境界", "jìngjiè", "level, realm", "түвшин"],
      ["体会", "tǐhuì", "to understand through experience", "туршлагаар мэдрэх"],
      ["拿不准", "ná bu zhǔn", "to be unsure", "эргэлзэх"],
      ["语料", "yǔliào", "language data, corpus", "хэлний сан"],
    ],
    [
      ["我越学越觉得汉语有意思。", "Wǒ yuè xué yuè juéde Hànyǔ yǒu yìsi.", "Хятад хэлийг сурах тусам улам сонирхолтой санагдаж байна."],
      ["遇到拿不准的词，我就查词典。", "Yùdào ná bu zhǔn de cí, wǒ jiù chá cídiǎn.", "Эргэлзээтэй үг тааралдвал толь бичиг үздэг."],
      ["不怕慢，只怕站。", "Bú pà màn, zhǐ pà zhàn.", "Удаан явахаас бүү ай, зогсохоос л ай."],
    ],
    [
      ["Why does Tsetseg smile at Nomin's worries?", "Цэцэг Номины санаа зовнилд яагаад инээмсэглэсэн бэ?", ["She finds Nomin lazy.", "It shows Nomin has reached a real threshold.", "She disagrees with Nomin.", "Nomin made a joke."], 1],
      ["What does the advanced stage depend on, according to the letter?", "Захидалд ахисан шат юунд тулгуурладаг гэсэн бэ?", ["memory", "feel built from experience (体会)", "luck", "a teacher only"], 1],
      ["What does Tsetseg do when unsure about a word?", "Цэцэг үгэнд эргэлзвэл юу хийдэг вэ?", ["guesses", "skips it", "checks dictionaries and corpora, asks friends", "stops translating"], 2],
      ["不怕慢，只怕站 means…", "不怕慢，只怕站 гэдэг нь…", ["hurry up", "rest often", "stand up straight", "don't fear slowness, only stopping"], 3],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "zc2-review-idioms-classical",
    ["Review: idioms and classical Chinese", "Давтлага: хэвшмэл хэллэг ба сонгодог хятад хэл"],
    ["Bring together the chengyu, xiehouyu and classical patterns of C2.", "C2-ын чэнъюй, шиэхоуюй, сонгодог хэв маягийг нэгтгэх."],
    25,
    [
      T(
        "Idioms you should now command",
        "Одоо эзэмшсэн байх ёстой хэвшмэл хэллэг",
        "From this course: 求同存异 (seek common ground), 源远流长 (long-standing), 欢聚一堂 (gather happily), 一概而论 (generalise), 画蛇添足 (overdo), 守株待兔 (wait for luck), 对牛弹琴 (talk to the wrong audience), 塞翁失马 (a loss may be a blessing).\n\nRemember the grammar: a chengyu usually acts as one word — a predicate (这种做法简直是画蛇添足), an attributive (源远流长的友谊), or an adverbial (他们求同存异地合作). Never break it apart or change its characters.",
        "Энэ хичээлээс: 求同存异 (нийтлэгийг эрэлхийлэх), 源远流长 (эртнээс урт удаан), 欢聚一堂 (баяр хөөртэй цуглах), 一概而论 (ерөнхийлөх), 画蛇添足 (илүүдүүлэх), 守株待兔 (азыг хүлээх), 对牛弹琴 (буруу сонсогчид ярих), 塞翁失马 (гарз нь ч ерөөл байж болно).\n\nДүрмийг сана: чэнъюй ихэвчлэн нэг үг шиг ажилладаг — өгүүлэхүүн (这种做法简直是画蛇添足), тодотгол (源远流长的友谊), байдал заасан гишүүн (他们求同存异地合作). Хэзээ ч задлах, үсгийг нь солих хэрэггүй.",
      ),
      T(
        "Classical patterns in modern texts",
        "Орчин үеийн бичвэр дэх сонгодог хэв",
        "Classical function words survive in formal modern Chinese: 之 (= 的): 中蒙之间, 重中之重. 其 (= 他的/它的): 其原因, 各尽其能. 以 (= 用, 为了): 以…为主, 以便. 于 (= 在, 比): 位于, 大于, 致力于. 而 (and yet, and so): 因…而…, 由此而来. 乃 (= 是): 乃兵家常事.\n\n学而时习之，不亦说乎 (Analects) and 上善若水 (Daodejing) are quotations every educated speaker recognises.",
        "Сонгодог үйлдэх үгс албан орчин үеийн хятад хэлэнд хадгалагдсан: 之 (= 的): 中蒙之间 (Монгол Хятадын хооронд), 重中之重 (хамгийн чухал). 其 (= 他的/它的): 其原因 (түүний шалтгаан), 各尽其能 (хүн бүр чадлаараа). 以 (= 用, 为了): 以…为主 (…-ийг гол болгох), 以便 (…-ийн тулд). 于 (= 在, 比): 位于 (байрлах), 大于 (…-ээс их), 致力于 (зүтгэх). 而 (гэвч, тиймээс): 因…而… (…-ээс болж…), 由此而来 (үүнээс үүдэлтэй). 乃 (= 是): 乃兵家常事 (дайнд энгийн үзэгдэл).\n\n学而时习之，不亦说乎 (Лүнь юй) ба 上善若水 (Дао Дэ Жин) нь боловсролтой хүн бүрийн таньдаг ишлэл.",
      ),
      N("Review tip: write ten sentences about Mongolia, each using one chengyu and one classical word.", "Давтлагын зөвлөгөө: Монголын тухай арван өгүүлбэр бич, тус бүрд нэг чэнъюй, нэг сонгодог үг ашигла."),
    ],
    [
      ["画蛇添足", "huà shé tiān zú", "to overdo it (draw legs on a snake)", "илүүдүүлэх"],
      ["守株待兔", "shǒu zhū dài tù", "to wait for luck passively", "азыг хүлээх"],
      ["塞翁失马", "sài wēng shī mǎ", "a loss may turn out a blessing", "гарз нь ерөөл болж болно"],
      ["致力于", "zhìlì yú", "to devote oneself to", "…-д зүтгэх"],
      ["位于", "wèiyú", "to be located in", "байрлах"],
      ["重中之重", "zhòng zhōng zhī zhòng", "the most important of all", "хамгийн чухал"],
    ],
    [
      ["蒙古国位于中国和俄罗斯之间。", "Měnggǔguó wèiyú Zhōngguó hé Éluósī zhī jiān.", "Монгол Улс Хятад, Оросын хооронд оршдог."],
      ["保护草原是重中之重。", "Bǎohù cǎoyuán shì zhòng zhōng zhī zhòng.", "Тал нутгийг хамгаалах нь хамгийн чухал."],
      ["失败了也别灰心，塞翁失马，焉知非福。", "Shībài le yě bié huīxīn, sài wēng shī mǎ, yān zhī fēi fú.", "Бүтэлгүйтсэн ч бүү гутар, гарз нь ерөөл болохыг хэн мэдэх билээ."],
    ],
    [
      ["In 源远流长的友谊, the chengyu works as…", "源远流长的友谊-д чэнъюй … болж байна", ["a verb", "an attributive", "a subject", "a measure word"], 1],
      ["之 in 中蒙之间 equals…", "中蒙之间-ийн 之 нь … -тэй тэнцүү", ["是", "的", "在", "了"], 1],
      ["Which chengyu fits 'a loss may be a blessing'?", "«Гарз нь ерөөл байж болно» гэдэгт аль чэнъюй тохирох вэ?", ["画蛇添足", "守株待兔", "塞翁失马", "对牛弹琴"], 2],
      ["致力于 means…", "致力于 гэдэг нь…", ["to be located in", "to be bigger than", "to avoid", "to devote oneself to"], 3],
    ],
  ),
  L(
    "zc2-summary-writing",
    ["Summary writing (缩写)", "Товчлон бичих (缩写)"],
    ["The HSK 6 task: read a 1,000-character story, write a 400-character summary.", "HSK 6-ын даалгавар: 1,000 тэмдэгтийн өгүүллэг уншаад 400 тэмдэгтийн товчлол бичих."],
    30,
    [
      T(
        "How the task works",
        "Даалгавар хэрхэн явагддаг вэ",
        "In HSK 6 writing (缩写), you read a narrative of about 1,000 characters for 10 minutes; then the text is taken away and you have 35 minutes to write a summary of about 400 characters. You must keep the plot, the main characters and the point; you may not add your own opinion. Give it a title.\n\nStrategy while reading: note 时间 (when), 地点 (where), 人物 (who), 起因 (cause), 经过 (development), 结果 (result) — the six elements (六要素).",
        "HSK 6-ын бичгийн хэсэгт (缩写) та 1,000 орчим тэмдэгттэй өгүүллэгийг 10 минут уншина; дараа нь бичвэрийг авч, 400 орчим тэмдэгттэй товчлол бичихэд 35 минут өгнө. Үйл явдал, гол дүрүүд, санааг хадгалах ёстой; өөрийн санаа нэмж болохгүй. Гарчиг өг.\n\nУншихдаа: 时间 (хэзээ), 地点 (хаана), 人物 (хэн), 起因 (шалтгаан), 经过 (явц), 结果 (үр дүн) — зургаан элемент (六要素)-ийг тэмдэглэ.",
      ),
      T(
        "Techniques",
        "Арга техник",
        "Keep: the storyline, key dialogue (turned into reported speech), the turning point. Cut: descriptions, repeated details, minor characters. Change: direct speech into indirect (他说：“我一定来。” → 他答应一定来). Use simple, correct sentences; it is better to write 380 correct characters than 450 with errors.\n\nUseful linking words for narrative: 起初, 后来, 没想到, 于是, 从此, 最终.",
        "Хадгал: үйл явдлын шугам, гол яриа (шууд бус яриа болгон), эргэлтийн цэг. Хас: дүрслэл, давтагдсан нарийн зүйл, туслах дүрүүд. Өөрчил: шууд яриаг шууд бус болго (他说：“我一定来。” → 他答应一定来). Энгийн, зөв өгүүлбэр хэрэглэ; алдаатай 450 тэмдэгтээс зөв 380 тэмдэгт бичих нь дээр.\n\nӨгүүлэмжид хэрэгтэй холбоос үг: 起初 (эхэндээ), 后来 (дараа нь), 没想到 (санамсаргүй), 于是 (тэгээд), 从此 (түүнээс хойш), 最终 (эцэст нь).",
      ),
      N("Practise with any Chinese story: read for 10 minutes, close the book, write for 35. Count your characters.", "Ямар ч хятад өгүүллэгээр дадлага хий: 10 минут унш, номоо хаа, 35 минут бич. Тэмдэгтээ тоол."),
    ],
    [
      ["缩写", "suōxiě", "to summarise (rewrite shorter)", "товчлон бичих"],
      ["情节", "qíngjié", "plot", "үйл явдал"],
      ["要素", "yàosù", "key element", "гол элемент"],
      ["转折", "zhuǎnzhé", "turning point", "эргэлт"],
      ["删去", "shānqù", "to delete, cut out", "хасах"],
      ["从此", "cóngcǐ", "from then on", "түүнээс хойш"],
    ],
    [
      ["缩写时不能加入自己的观点。", "Suōxiě shí bù néng jiārù zìjǐ de guāndiǎn.", "Товчлон бичихдээ өөрийн үзэл бодлыг нэмж болохгүй."],
      ["他答应第二天一定来帮忙。", "Tā dāying dì-èr tiān yídìng lái bāngmáng.", "Тэр маргааш нь заавал туслахаар ирнэ гэж амлав."],
      ["从此，他再也没有迟到过。", "Cóngcǐ, tā zài yě méiyǒu chídào guo.", "Түүнээс хойш тэр дахиж хоцорч байгаагүй."],
    ],
    [
      ["How long is the HSK 6 summary?", "HSK 6-ын товчлол хэр урт вэ?", ["100 characters", "about 400 characters", "1,000 characters", "no limit"], 1],
      ["What must you NOT do in 缩写?", "缩写-д юу хийж болохгүй вэ?", ["give a title", "add your own opinion", "keep the plot", "use reported speech"], 1],
      ["What should you cut?", "Юуг хасах ёстой вэ?", ["the turning point", "the main character", "long descriptions and minor details", "the ending"], 2],
      ["Which is the best way to handle direct speech?", "Шууд яриаг хамгийн сайн хэрхэн боловсруулах вэ?", ["copy it exactly", "delete all dialogue", "translate it into Mongolian", "turn it into reported speech"], 3],
    ],
  ),
  L(
    "zc2-translation-mn-zh",
    ["Translation: Mongolian ↔ Chinese", "Орчуулга: монгол ↔ хятад"],
    ["Principles and pitfalls when translating between the two languages.", "Хоёр хэлний хооронд орчуулахад баримтлах зарчим ба бэрхшээл."],
    30,
    [
      T(
        "信、达、雅",
        "信、达、雅",
        "The classic Chinese standard of translation, from 严复 (Yan Fu, 1898): 信 (faithful to the meaning), 达 (fluent and clear), 雅 (elegant). Faithfulness comes first, but word-for-word translation often fails 达.\n\nMongolian → Chinese pitfalls: Mongolian puts the verb last and uses long chains of converbs (…аад, …ж, …вал); Chinese prefers shorter clauses linked by 就, 再, 然后. Split long Mongolian sentences. Mongolian case endings (-д, -аас, -тай) become prepositions (在, 从, 跟) placed before the noun. Chinese → Mongolian: unpack chengyu into plain meaning or find a Mongolian proverb with the same sense (e.g. 塞翁失马 → «Муу юмны сайн нь»).",
        "Хятад орчуулгын сонгодог шалгуур, 严复 (Янь Фү, 1898): 信 (утгад үнэнч), 达 (уран, ойлгомжтой), 雅 (гоё сайхан). Үнэнч байх нь нэгдүгээрт, гэхдээ үгчилсэн орчуулга ихэвчлэн 达-д хүрдэггүй.\n\nМонгол → хятад бэрхшээл: монгол хэл үйл үгийг төгсгөлд тавьж, урт нөхцөл үйл үгийн гинж (…аад, …ж, …вал) хэрэглэдэг; хятад хэл 就, 再, 然后-ээр холбогдсон богино хэсгүүдийг илүүд үздэг. Урт монгол өгүүлбэрийг хуваа. Монгол тийн ялгалын нөхцөл (-д, -аас, -тай) нь нэр үгийн өмнө тавигдах угтвар (在, 从, 跟) болно. Хятад → монгол: чэнъюйг энгийн утгаар задлах эсвэл ижил утгатай монгол зүйр үг олох (жишээ нь 塞翁失马 → «Муу юмны сайн нь»).",
      ),
      T(
        "Practice",
        "Дадлага",
        "Mongolian: «Өвөө маань өглөө эрт босоод, малаа гаргаж, цай чанаад, биднийг сэрээдэг байсан.»\nLiteral (poor): 我的爷爷早上早起来以后放牲畜出去煮茶以后叫醒我们过。\nGood: 爷爷每天一大早就起床，先把牲畜放出去，再煮好茶，然后把我们叫醒。\n\nNotes: 每天 makes the habit explicit (Mongolian …даг байсан); 先…再…然后 replaces the converb chain; 把 structures give natural Chinese word order; 一大早 (very early) is more idiomatic than 早上早.",
        "Монгол: «Өвөө маань өглөө эрт босоод, малаа гаргаж, цай чанаад, биднийг сэрээдэг байсан.»\nҮгчилсэн (муу): 我的爷爷早上早起来以后放牲畜出去煮茶以后叫醒我们过。\nСайн: 爷爷每天一大早就起床，先把牲畜放出去，再煮好茶，然后把我们叫醒。\n\nТайлбар: 每天 нь давтагдах зуршлыг тодорхой болгоно (монгол …даг байсан); 先…再…然后 нөхцөл үйл үгийн гинжийг орлоно; 把 бүтэц хятад хэлний байгалийн дарааллыг өгнө; 一大早 (маш эрт) нь 早上早-ээс илүү хэвшмэл.",
      ),
      N("Translators say: translate the meaning, not the words — 意译 over 直译 when they conflict.", "Орчуулагчид: үгийг биш утгыг орчуул гэдэг — зөрчилдвөл 直译 (үгчилсэн)-ээс 意译 (утгачилсан)-ыг сонго."),
    ],
    [
      ["信达雅", "xìn dá yǎ", "faithful, fluent, elegant", "үнэнч, уран, гоё"],
      ["直译", "zhíyì", "literal translation", "үгчилсэн орчуулга"],
      ["意译", "yìyì", "free (meaning-based) translation", "утгачилсан орчуулга"],
      ["译文", "yìwén", "translated text", "орчуулга (бичвэр)"],
      ["原文", "yuánwén", "original text", "эх бичвэр"],
      ["地道", "dìdao", "authentic, idiomatic", "жинхэнэ, хэвшмэл"],
    ],
    [
      ["好的翻译要做到信、达、雅。", "Hǎo de fānyì yào zuòdào xìn, dá, yǎ.", "Сайн орчуулга үнэнч, уран, гоё байх ёстой."],
      ["直译有时候不够地道。", "Zhíyì yǒu shíhou bú gòu dìdao.", "Үгчилсэн орчуулга заримдаа хангалттай хэвшмэл биш байдаг."],
      ["爷爷每天一大早就起床。", "Yéye měitiān yí dà zǎo jiù qǐchuáng.", "Өвөө өдөр бүр маш эрт босдог."],
    ],
    [
      ["What does 达 mean in 信达雅?", "信达雅-ийн 达 юу гэсэн утгатай вэ?", ["faithful", "fluent and clear", "elegant", "fast"], 1],
      ["How should a long Mongolian converb chain be translated?", "Урт монгол нөхцөл үйл үгийн гинжийг хэрхэн орчуулах вэ?", ["word for word", "split into clauses with 先…再…然后", "leave it out", "put the verb last"], 1],
      ["Mongolian case endings usually become…", "Монгол тийн ялгалын нөхцөл ихэвчлэн … болно", ["measure words", "particles at the end", "prepositions before the noun", "chengyu"], 2],
      ["When literal and free translation conflict, translators prefer…", "Үгчилсэн ба утгачилсан орчуулга зөрчилдвөл орчуулагчид … сонгодог", ["直译", "原文", "no translation", "意译"], 3],
    ],
  ),
  L(
    "zc2-presentation",
    ["Giving a presentation (演讲)", "Илтгэл тавих (演讲)"],
    ["Plan, deliver and handle questions in an academic or professional talk.", "Эрдэм шинжилгээ, мэргэжлийн илтгэлийг төлөвлөх, тавих, асуултад хариулах."],
    30,
    [
      T(
        "Structure and signposts",
        "Бүтэц ба чиглүүлэгч үгс",
        "Opening: 各位老师、各位同学，大家好。今天我演讲的题目是… / 我想从三个方面来谈. Transitions: 首先…其次…最后; 下面我们来看…; 刚才我们谈到了…，接下来…. Highlighting: 值得注意的是 (it's worth noting), 我想强调的是 (I want to emphasise). Data: 如图所示 (as the chart shows), 数据表明 (the data show).\n\nClosing: 总而言之 (all in all), 以上就是我的演讲，谢谢大家！欢迎大家提问。",
        "Нээлт: 各位老师、各位同学，大家好。今天我演讲的题目是… (өнөөдрийн миний илтгэлийн сэдэв бол…) / 我想从三个方面来谈 (би гурван талаас ярья). Шилжилт: 首先…其次…最后; 下面我们来看… (дараа нь …-г харцгаая); 刚才我们谈到了…，接下来… (саяхан …-ийн тухай ярилаа, цааш нь…). Онцлох: 值得注意的是 (анхаарах зүйл бол), 我想强调的是 (миний онцлохыг хүссэн зүйл). Тоо баримт: 如图所示 (зурагт үзүүлснээр), 数据表明 (тоо баримт харуулж байна).\n\nТөгсгөл: 总而言之 (дүгнэж хэлэхэд), 以上就是我的演讲，谢谢大家！欢迎大家提问。(миний илтгэл ийм байлаа, баярлалаа! Асуулт асууна уу.)",
      ),
      T(
        "Handling questions",
        "Асуултад хариулах",
        "Thank and restate: 谢谢您的提问。您问的是…，对吗？ Buy time: 这是一个很好的问题，让我想一想. If you don't know: 这个问题我目前还没有深入研究，会后我再查一下资料，回复您. Disagree politely: 您说的有一定道理，不过我的看法稍有不同.\n\nPractise a 5-minute talk on a Mongolian topic — e.g. 'Mongolia's renewable energy' or 'The future of nomadic herding' — using these signposts.",
        "Талархаж, давтах: 谢谢您的提问。您问的是…，对吗？ (асуултад баярлалаа. Таны асуусан нь … юу?) Цаг хожих: 这是一个很好的问题，让我想一想 (маш сайн асуулт, бодож үзье). Мэдэхгүй бол: 这个问题我目前还没有深入研究，会后我再查一下资料，回复您 (энэ асуудлыг би одоогоор гүнзгий судлаагүй, хурлын дараа материал үзээд хариулъя). Эелдэгээр санал зөрөх: 您说的有一定道理，不过我的看法稍有不同 (таны хэлсэнд тодорхой үндэслэл бий, гэхдээ миний бодол арай өөр).\n\nМонгол сэдвээр 5 минутын илтгэл бэлдэж дадлага хий — жишээ нь «Монголын сэргээгдэх эрчим хүч», «Нүүдлийн мал аж ахуйн ирээдүй» — эдгээр чиглүүлэгч үгсийг ашигла.",
      ),
      N("Honesty with questions builds more credibility than a weak improvised answer.", "Асуултад үнэнч хариулах нь сул зохиосон хариултаас илүү итгэл төрүүлнэ."),
    ],
    [
      ["演讲", "yǎnjiǎng", "speech, presentation", "илтгэл"],
      ["题目", "tímù", "title, topic", "сэдэв"],
      ["值得注意", "zhíde zhùyì", "worth noting", "анхаарах ёстой"],
      ["如图所示", "rú tú suǒ shì", "as the chart shows", "зурагт үзүүлснээр"],
      ["总而言之", "zǒng ér yán zhī", "all in all", "дүгнэж хэлэхэд"],
      ["提问", "tíwèn", "to ask a question", "асуулт асуух"],
    ],
    [
      ["今天我想从三个方面来谈蒙古国的可再生能源。", "Jīntiān wǒ xiǎng cóng sān ge fāngmiàn lái tán Měnggǔguó de kě zàishēng néngyuán.", "Өнөөдөр би Монголын сэргээгдэх эрчим хүчний тухай гурван талаас ярья."],
      ["如图所示，风能发电量逐年增加。", "Rú tú suǒ shì, fēngnéng fādiànliàng zhúnián zēngjiā.", "Зурагт үзүүлснээр салхины эрчим хүчний үйлдвэрлэл жил бүр өсч байна."],
      ["您说的有一定道理，不过我的看法稍有不同。", "Nín shuō de yǒu yídìng dàoli, búguò wǒ de kànfǎ shāo yǒu bùtóng.", "Таны хэлсэнд тодорхой үндэслэл бий, гэхдээ миний бодол арай өөр."],
    ],
    [
      ["How do you announce three parts?", "Гурван хэсгийг хэрхэн зарлах вэ?", ["我不知道", "我想从三个方面来谈", "总而言之", "如图所示"], 1],
      ["What is 如图所示 used for?", "如图所示-г юунд хэрэглэдэг вэ?", ["ending the talk", "referring to a chart", "asking a question", "greeting"], 1],
      ["What should you do if you don't know the answer?", "Хариултаа мэдэхгүй бол юу хийх ёстой вэ?", ["Make something up.", "Ignore the question.", "Say so honestly and offer to follow up.", "Leave the stage."], 2],
      ["Which phrase closes a talk?", "Аль хэллэг илтгэлийг хаадаг вэ?", ["首先", "下面我们来看", "值得注意的是", "总而言之"], 3],
    ],
  ),
  L(
    "zc2-assessment",
    ["C2 assessment", "C2 үнэлгээ"],
    ["A final test across idioms, register, grammar, culture and reading.", "Хэвшмэл хэллэг, хэв найруулга, дүрэм, соёл, уншлагыг хамарсан эцсийн шалгалт."],
    35,
    [
      T(
        "What you can now do",
        "Таны одоо чадах зүйл",
        "After C2 you can: use chengyu and xiehouyu accurately; read simple classical texts and recognise famous quotations; write academic abstracts and summaries; understand editorials, internet language and dialect features; argue in a formal debate; use diplomatic and ceremonial language; discuss history and culture from several perspectives; and distinguish near-synonyms, measure words and focus structures.\n\nThis is the level of HSK 6 and beyond: you can live, study and work in Chinese with nuance.",
        "C2-ын дараа та: чэнъюй, шиэхоуюйг оновчтой хэрэглэх; энгийн сонгодог бичвэр уншиж, алдартай ишлэлийг таних; эрдэм шинжилгээний хураангуй, товчлол бичих; редакцийн нийтлэл, интернэтийн хэл, аялгууны онцлогийг ойлгох; албан мэтгэлцээнд маргах; дипломат, ёслолын хэл хэрэглэх; түүх соёлыг хэд хэдэн өнцгөөс хэлэлцэх; ойролцоо үг, тооны нэр дагавар, онцлох бүтцийг ялгах чадвартай боллоо.\n\nЭнэ бол HSK 6 ба түүнээс дээш түвшин: та хятад хэлээр нарийн мэдрэмжтэйгээр амьдарч, сурч, ажиллаж чадна.",
      ),
      T(
        "How to keep improving",
        "Цаашид хэрхэн ахих вэ",
        "Read one long Chinese text a week (a novel chapter, an editorial, an academic paper). Keep a notebook of new chengyu with example sentences. Translate short Mongolian texts into Chinese and ask a native speaker to check them. Listen to podcasts or the news daily. Most importantly: use Chinese for real tasks — work, study, friendship.\n\n恭喜你完成了汉语C2课程！学无止境 — learning has no end.",
        "Долоо хоногт нэг урт хятад бичвэр унш (романы нэг бүлэг, редакцийн нийтлэл, эрдэм шинжилгээний өгүүлэл). Шинэ чэнъюйг жишээ өгүүлбэртэй нь тэмдэглэлийн дэвтэрт бич. Монгол богино бичвэрийг хятад руу орчуулж, уугуул хэлтнээр шалгуул. Өдөр бүр подкаст эсвэл мэдээ сонс. Хамгийн чухал нь: хятад хэлийг ажил, сурлага, нөхөрлөл гэх мэт бодит ажилд хэрэглэ.\n\n恭喜你完成了汉语C2课程！(Хятад хэлний C2 хичээлийг төгссөнд баяр хүргэе!) 学无止境 — суралцахуйд хязгаар үгүй.",
      ),
      N("Answer the questions below; then try the HSK 6 sample papers.", "Доорх асуултад хариулаад HSK 6-ын жишиг шалгалтыг туршаарай."),
    ],
    [
      ["学无止境", "xué wú zhǐjìng", "learning has no end", "суралцахуйд хязгаар үгүй"],
      ["恭喜", "gōngxǐ", "congratulations", "баяр хүргэе"],
      ["完成", "wánchéng", "to complete", "дуусгах"],
      ["精通", "jīngtōng", "to master, be proficient", "эзэмших"],
      ["细微", "xìwēi", "subtle, fine", "нарийн"],
      ["坚持", "jiānchí", "to persist", "тууштай байх"],
    ],
    [
      ["恭喜你完成了汉语C2课程！", "Gōngxǐ nǐ wánchéng le Hànyǔ C2 kèchéng!", "Хятад хэлний C2 хичээлийг төгссөнд баяр хүргэе!"],
      ["学无止境，我们要坚持学习。", "Xué wú zhǐjìng, wǒmen yào jiānchí xuéxí.", "Суралцахуйд хязгаар үгүй, бид тууштай суралцах ёстой."],
      ["精通一门外语需要多年的努力。", "Jīngtōng yì mén wàiyǔ xūyào duō nián de nǔlì.", "Гадаад хэл эзэмшихэд олон жилийн хичээл зүтгэл шаардлагатай."],
    ],
    [
      ["Choose the correct sentence.", "Зөв өгүүлбэрийг сонго.", ["大约有一百人左右。", "会场里大约有一百人。", "通过学习，使我进步了。", "提高了环境。"], 1],
      ["Which expresses 'strong dissatisfaction' in diplomacy?", "Дипломат хэлэнд «хүчтэй дургүйцэл» аль нь вэ?", ["赞赏", "强烈不满", "注意到", "欢迎"], 1],
      ["Which is the polite reply to praise?", "Магтаалд өгөх эелдэг хариулт аль нь вэ?", ["当然", "我知道", "过奖了", "干杯"], 2],
      ["What was 库伦?", "库伦 гэж юу байсан бэ?", ["a Tang poem", "a type of tea", "a chengyu", "old Ulaanbaatar (Khüree)"], 3],
      ["Choose: 这部小说___了牧民的生活。", "Сонго: 这部小说___了牧民的生活。", ["反应", "反映", "反对", "反复"], 1],
      ["A summary (缩写) in HSK 6 must not…", "HSK 6-ын товчлол (缩写) … ёсгүй", ["have a title", "keep the plot", "add the writer's own opinion", "use reported speech"], 2],
    ],
  ),
];

export const chineseC2Part5: Module[] = [
  mod(9, "fine-distinctions", bi("Fine distinctions", "Нарийн ялгаа"), bi("Near-synonyms, measure words and register, focus structures, faulty sentences, and a letter about learning Chinese.", "Ойролцоо утгатай үгс, тооны нэр дагавар ба хэв найруулга, онцлох бүтэц, алдаатай өгүүлбэр, хятад хэл сурах тухай захидал."), m9),
  mod(10, "review-and-assessment", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("Idioms and classical Chinese review, summary writing, translation, presentations, and the C2 assessment.", "Хэвшмэл хэллэг ба сонгодог хэлний давтлага, товчлон бичих, орчуулга, илтгэл, C2 үнэлгээ."), m10),
];
