import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Chinese (Mandarin) — B2, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a Chinese teacher. Reading = pinyin. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/** Chinese-only answer option (same text in both languages). */
const c = (s: string): Bi => bi(s, s);
/** Quiz question: bilingual prompt, options as plain Chinese strings (or Bi). Options are rotated so correct answers land in varied positions. */
let qCount = 0;
const Q = (id: string, en: string, mn: string, opts: (string | Bi)[], answer: number, explanation?: Bi) => {
  const list = opts.map((o) => (typeof o === "string" ? c(o) : o));
  const shift = (qCount++ * 3 + 1) % list.length;
  const rotated = list.map((_, i) => list[(i - shift + list.length) % list.length]);
  return q(id, bi(en, mn), rotated, (answer + shift) % list.length, explanation);
};

/* ───────────── Module 6: News and media ───────────── */

const writtenJiangYi = lesson(
  "b2x-written-style-jiang-yi",
  bi("Written style: 将, 已, 曾, 正", "Бичгийн хэв маяг: 将, 已, 曾, 正"),
  bi("Time words that make news and formal writing sound written.", "Мэдээ, албан бичгийн хэлийг “бичгийн” болгодог цагийн үгс."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Two registers of Chinese", "Хятад хэлний хоёр хэв маяг"),
        bi(
          "Spoken Chinese (口语 kǒuyǔ) and written Chinese (书面语 shūmiànyǔ) differ most in small function words. News, reports, notices and formal letters prefer short, compact words:\n\n将 (jiāng) = 会/要 (will, be going to): 会议将于明天举行 (The meeting will be held tomorrow). Spoken: 会议明天要开。\n已 (yǐ) = 已经 (already): 该项目已完成 (The project has been completed).\n曾 (céng) = 曾经 (once, in the past): 他曾在北京工作 (He once worked in Beijing).\n正 (zhèng) = 正在 (in the middle of): 公司正研究新方案 (The company is studying a new plan).",
          "Ярианы хэл (口语) ба бичгийн хэл (书面语) хамгийн их ялгагдах нь жижиг үйлчилгээний үгсэд байдаг. Мэдээ, илтгэл, мэдэгдэл, албан захидал нь товч, чанга үгсийг илүүд үздэг:\n\n将 (jiāng) = 会/要 (болно, гэж байна): 会议将于明天举行 (Хурал маргааш болно). Ярианд: 会议明天要开。\n已 (yǐ) = 已经 (аль хэдийн): 该项目已完成 (Тус төсөл дууссан).\n曾 (céng) = 曾经 (нэгэн цагт): 他曾在北京工作 (Тэр нэгэн цагт Бээжинд ажиллаж байсан).\n正 (zhèng) = 正在 (яг хийж буй): 公司正研究新方案 (Компани шинэ төлөвлөгөөг судалж байна).",
        ),
      ),
      text(
        bi("Where they go", "Хаана орох вэ"),
        bi(
          "These words stand directly before the verb: 将举行, 已发布, 曾获奖. Often a single-syllable word pairs with a two-syllable verb to keep the rhythm: 将进行, 已完成. Add 于 for time and place in formal style (see the next lesson). The negative of 已 is 未 (wèi, not yet): 尚未公布 (not yet announced); 尚 (shàng) means 还 (still). Do not mix registers: 他将要明天去 sounds odd; choose 他将于明天前往 or 他明天要去.",
          "Эдгээр үг үйл үгийн өмнө шууд орно: 将举行, 已发布, 曾获奖. Ихэвчлэн нэг үет үгийг хоёр үет үйл үгтэй хослуулж аялгууг тааруулдаг: 将进行, 已完成. Албан хэлэнд цаг, газрыг 于-ээр холбодог (дараагийн хичээлд). 已-ийн үгүйсгэл нь 未 (wèi, хараахан үгүй): 尚未公布 (хараахан зарлааагүй); 尚 (shàng) нь 还 (одоо ч) гэсэн үг. Хэв маягийг хольж болохгүй: 他将要明天去 хачин сонсогдоно; 他将于明天前往 эсвэл 他明天要去 гэж сонго.",
        ),
      ),
      note(bi("A good habit: when you read a news sentence, mentally replace 将 → 会/要, 已 → 已经, 曾 → 曾经. The meaning is the same.", "Сайн дадал: мэдээний өгүүлбэр уншихдаа 将 → 会/要, 已 → 已经, 曾 → 曾经 гэж оюун санаандаа соль. Утга нь адил.")),
    ],
    vocabulary: [
      w("将", "jiāng", "will, be going to (written)", "болно (бичгийн)"),
      w("已", "yǐ", "already (written)", "аль хэдийн (бичгийн)"),
      w("曾", "céng", "once, formerly (written)", "нэгэн цагт (бичгийн)"),
      w("尚未", "shàngwèi", "not yet (written)", "хараахан үгүй"),
      w("举行", "jǔxíng", "to hold (an event)", "зохион байгуулах, болох"),
      w("发布", "fābù", "to release, announce", "зарлах, нийтлэх"),
      w("完成", "wánchéng", "to complete", "гүйцэтгэх, дуусгах"),
      w("方案", "fāng'àn", "plan, proposal", "төлөвлөгөө, санал"),
    ],
    examples: [
      ex("新政策将于下月实施。", "Xīn zhèngcè jiāng yú xiàyuè shíshī.", "Шинэ бодлого ирэх сард хэрэгжиж эхэлнэ."),
      ex("该公司已发布了新产品。", "Gāi gōngsī yǐ fābù le xīn chǎnpǐn.", "Тус компани шинэ бүтээгдэхүүнээ зарлалаа."),
      ex("他曾多次获得国际大奖。", "Tā céng duō cì huòdé guójì dàjiǎng.", "Тэр олон улсын том шагналыг олон удаа хүртэж байсан."),
      ex("结果尚未公布。", "Jiéguǒ shàngwèi gōngbù.", "Үр дүн хараахан зарлагдаагүй байна."),
    ],
    quiz: quiz([
      Q("q1", "Which word means “will” in formal writing?", "Албан бичигт “болно” гэдэг аль үг вэ?", ["已", "将", "曾", "尚"], 1),
      Q("q2", "“The result has not yet been announced.” (formal)", "“Үр дүн хараахан зарлагдаагүй.” (албан)", ["结果已公布。", "结果将不公布。", "结果尚未公布。", "结果曾没公布。"], 2),
      Q("q3", "曾 is closest to…", "曾 нь аль үгтэй ойр вэ?", ["正在", "曾经", "已经要", "马上"], 1),
      Q("q4", "Which sentence mixes registers badly?", "Аль өгүүлбэр хэв маягийг муу хольсон бэ?", ["会议将于明天举行。", "会议明天要开。", "会议将要明天开了。", "会议已经结束。"], 2),
    ]),
  },
);

const writtenWeiYuZhi = lesson(
  "b2x-written-wei-yu-zhi",
  bi("Written style: 为, 于, 之", "Бичгийн хэв маяг: 为, 于, 之"),
  bi("Three small characters that carry a lot of meaning in news and essays.", "Мэдээ, эссэд их утга зөөдөг гурван жижиг иероглиф."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("于 (yú): at, in, from, than", "于 (yú): -д, -аас, -аас илүү"),
        bi(
          "于 replaces several spoken words: 在 (at/in): 生于1990年 (born in 1990), 位于北京 (located in Beijing); 向/从: 求助于专家 means “seek help from experts”; 比 (than): 高于平均水平 (higher than average). In news, 于 introduces time and place after the verb: 会议于周五在上海举行 (The meeting was held on Friday in Shanghai).",
          "于 нь ярианы хэд хэдэн үгийг орлоно: 在 (-д): 生于1990年 (1990 онд төрсөн), 位于北京 (Бээжинд оршдог); 向/从: 求助于专家 (мэргэжилтнээс тусламж хүсэх); 比 (-аас): 高于平均水平 (дунджаас өндөр). Мэдээнд 于 нь үйл үгийн ард цаг, газрыг оруулж ирдэг: 会议于周五在上海举行 (Хурал баасан гарагт Шанхайд болсон).",
        ),
      ),
      text(
        bi("为 (wéi / wèi) and 之 (zhī)", "为 (wéi / wèi) ба 之 (zhī)"),
        bi(
          "为 (wèi) = 为了 / 因为: 为解决这个问题，政府出台了新规定 (To solve this problem, the government issued new rules). 为 (wéi) = 成为 / 是: 被称为“草原之都” (called “the capital of the grasslands”), 以…为… (take … as …): 以保护环境为目标 (taking environmental protection as the goal).\n\n之 (zhī) = 的 or a pronoun: 中国之行 (a trip to China), 三分之一 (one third), 百分之五十 (50%), 总数之多 (the sheer number). Fixed expressions: 之一 (one of): 他是最受欢迎的歌手之一; 之后/之前/之间/之外.",
          "为 (wèi) = 为了 / 因为: 为解决这个问题，政府出台了新规定 (Энэ асуудлыг шийдэхийн тулд засгийн газар шинэ дүрэм гаргасан). 为 (wéi) = 成为 / 是: 被称为“草原之都” (“хээрийн нийслэл” гэж нэрлэгддэг), 以…为… (-ийг … болгон): 以保护环境为目标 (байгаль орчноо хамгаалахыг зорилго болгон).\n\n之 (zhī) = 的 эсвэл төлөөний үг: 中国之行 (Хятад руу хийсэн аялал), 三分之一 (гуравны нэг), 百分之五十 (50%), 总数之多 (тооны их байдал). Тогтсон хэллэг: 之一 (нэг нь): 他是最受欢迎的歌手之一 (Тэр хамгийн алдартай дуучдын нэг); 之后/之前/之间/之外.",
        ),
      ),
      note(bi("为 has two readings: wéi (to be, to become) and wèi (for, because of). Look at the sentence: 成为 → wéi; 为了 → wèi.", "为 хоёр янзаар уншигдана: wéi (болох, байх) ба wèi (-ын тулд, учир). 成为 → wéi; 为了 → wèi.")),
    ],
    vocabulary: [
      w("位于", "wèiyú", "to be located in", "оршдог, байрладаг"),
      w("为了", "wèile", "in order to", "-ын тулд"),
      w("以…为…", "yǐ…wéi…", "take … as …", "-ийг … болгон"),
      w("之一", "zhīyī", "one of", "-ийн нэг"),
      w("百分之", "bǎi fēn zhī", "percent", "хувь"),
      w("出台", "chūtái", "to introduce (a policy)", "(бодлого) гаргах"),
      w("称为", "chēngwéi", "to be called", "гэж нэрлэх"),
      w("目标", "mùbiāo", "goal, target", "зорилт, зорилго"),
    ],
    examples: [
      ex("乌兰巴托位于蒙古国中部。", "Wūlánbātuō wèiyú Ménggǔguó zhōngbù.", "Улаанбаатар Монгол улсын төв хэсэгт оршдог."),
      ex("为保护环境，市政府出台了新规定。", "Wèi bǎohù huánjìng, shì zhèngfǔ chūtái le xīn guīdìng.", "Байгаль орчноо хамгаалахын тулд хотын захиргаа шинэ дүрэм гаргасан."),
      ex("该城市被称为“草原之都”。", "Gāi chéngshì bèi chēngwéi “cǎoyuán zhī dū”.", "Тус хотыг “хээрийн нийслэл” гэж нэрлэдэг."),
      ex("他是最受欢迎的作家之一。", "Tā shì zuì shòu huānyíng de zuòjiā zhīyī.", "Тэр хамгийн алдартай зохиолчдын нэг."),
      ex("三分之一的学生来自农村。", "Sān fēn zhī yī de xuéshēng láizì nóngcūn.", "Оюутнуудын гуравны нэг нь хөдөөнөөс ирсэн."),
    ],
    quiz: quiz([
      Q("q1", "Which 于 sentence means “located in Beijing”?", "Аль өгүүлбэр “Бээжинд оршдог” гэсэн утгатай вэ?", ["位于北京", "为于北京", "之于北京", "将于北京"], 0),
      Q("q2", "“One third” is…", "“Гуравны нэг” нь…", ["三之一分", "三分之一", "之三分一", "三一之分"], 1),
      Q("q3", "In 被称为“草原之都”, 为 is read…", "被称为“草原之都”-д 为 хэрхэн уншигдах вэ?", ["wèi", "wéi", "wǔ", "wēi"], 1),
      Q("q4", "“He is one of the best players.”", "“Тэр хамгийн шилдэг тоглогчдын нэг.”", ["他是最好的球员之一。", "他是最好的之一球员。", "他之一是最好球员。", "他是之一最好的球员。"], 0),
    ]),
  },
);

const readingHeadlines = lesson(
  "b2x-reading-headlines",
  bi("Reading headlines", "Гарчиг унших нь"),
  bi("How Chinese headlines drop words, and how to restore them.", "Хятад гарчиг үг хэрхэн хасдаг, түүнийг хэрхэн сэргээх вэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("What headlines leave out", "Гарчиг юуг орхидог вэ"),
        bi(
          "Headlines are written in telegram style. They usually drop 了, 的, 是, 在 and subjects, and use short verbs and numbers. Typical pattern: subject + short verb + object.\n\n中国队夺冠 = 中国队夺得了冠军 (The Chinese team won the title).\n物价上涨 = 物价正在上涨 (Prices are rising).\n新机场启用 = 新机场开始使用了 (The new airport has opened).\n\nA missing 了 does not mean the action is in the future: read the context and the date. Colons and commas often replace “said” or “because”.",
          "Гарчгийг цахилгаан утасны маягаар бичдэг. 了, 的, 是, 在 болон өгүүлэгдэхүүнийг ихэвчлэн хасч, богино үйл үг, тоо ашигладаг. Ердийн бүтэц: өгүүлэгдэхүүн + богино үйл үг + тусагдахуун.\n\n中国队夺冠 = 中国队夺得了冠军 (Хятадын баг түрүүллээ).\n物价上涨 = 物价正在上涨 (Үнэ өсөж байна).\n新机场启用 = 新机场开始使用了 (Шинэ нисэх онгоцны буудал нээгдлээ).\n\n了 байхгүй гэдэг нь ирээдүй гэсэн үг биш: орчин, огноог хар. Хоёр цэг, таслал нь ихэвчлэн “гэж хэлэв”, “учир нь”-г орлоно.",
        ),
      ),
      text(
        bi("Common headline verbs", "Гарчгийн түгээмэл үйл үгс"),
        bi(
          "A small set of compact verbs appears again and again: 增 (increase), 降 (fall), 涨 (rise), 破 (break a record), 夺 (win), 访 (visit), 会晤 (meet), 签署 (sign), 召开 (convene), 发生 (occur), 推出 (launch), 启动 (start). Numbers are written in digits and with 万 (10,000) and 亿 (100 million): 人口超14亿 (population over 1.4 billion). Learn to read “超 / 近 / 约” = more than / nearly / about.",
          "Цөөхөн товч үйл үг дахин дахин гардаг: 增 (нэмэгдэх), 降 (буурах), 涨 (өсөх), 破 (дээд амжилт эвдэх), 夺 (хүртэх), 访 (айлчлах), 会晤 (уулзах), 签署 (гарын үсэг зурах), 召开 (хуралдуулах), 发生 (тохиолдох), 推出 (танилцуулах), 启动 (эхлүүлэх). Тоог цифрээр, 万 (10 000), 亿 (100 сая)-аар бичнэ: 人口超14亿 (хүн ам 1.4 тэрбумаас давсан). 超 / 近 / 约 = -аас илүү / бараг / ойролцоогоор гэж уншаарай.",
        ),
      ),
    ],
    vocabulary: [
      w("夺冠", "duóguàn", "to win the championship", "түрүүлэх"),
      w("上涨", "shàngzhǎng", "to rise (prices)", "(үнэ) өсөх"),
      w("下降", "xiàjiàng", "to fall, decline", "буурах"),
      w("启动", "qǐdòng", "to launch, start up", "эхлүүлэх"),
      w("召开", "zhàokāi", "to convene (a meeting)", "хуралдуулах"),
      w("签署", "qiānshǔ", "to sign (a document)", "гарын үсэг зурах"),
      w("推出", "tuīchū", "to launch (a product)", "зах зээлд гаргах"),
      w("约", "yuē", "about, approximately", "ойролцоогоор"),
      w("超", "chāo", "to exceed", "давах"),
    ],
    examples: [
      ex("全国人大会议明日召开", "Quánguó Réndà huìyì míngrì zhàokāi", "Улсын Ардын төлөөлөгчдийн их хурал маргааш хуралдана."),
      ex("今年物价小幅上涨", "Jīnnián wùjià xiǎofú shàngzhǎng", "Энэ жил үнэ бага зэрэг өсчээ."),
      ex("两国签署合作协议", "Liǎng guó qiānshǔ hézuò xiéyì", "Хоёр улс хамтын ажиллагааны хэлэлцээрт гарын үсэг зурлаа."),
      ex("新能源汽车销量超百万", "Xīn néngyuán qìchē xiāoliàng chāo bǎi wàn", "Шинэ эрчим хүчний машины борлуулалт сая давлаа."),
    ],
    quiz: quiz([
      Q("q1", "What does 物价上涨 mean?", "物价上涨 гэж юу вэ?", [bi("Prices are rising", "Үнэ өсөж байна"), bi("Prices are falling", "Үнэ буурч байна"), bi("Prices will be fixed", "Үнэ тогтоогдоно"), bi("Goods are cheap", "Бараа хямд")], 0),
      Q("q2", "超百万 means…", "超百万 гэдэг нь…", [bi("under a million", "сая хүрэхгүй"), bi("over a million", "сая давсан"), bi("about a hundred", "зуу орчим"), bi("ten thousand", "арван мянга")], 1),
      Q("q3", "Which verb means “to sign (a document)”?", "“Гарын үсэг зурах” аль нь вэ?", ["召开", "启动", "签署", "推出"], 2),
      Q("q4", "Headlines usually omit…", "Гарчигт ихэвчлэн юу орхигддог вэ?", [bi("verbs", "үйл үг"), bi("了, 的 and 是", "了, 的, 是"), bi("all nouns", "бүх нэр үг"), bi("numbers", "тоо")], 1),
    ]),
  },
);

const reportingVerbs = lesson(
  "b2x-reporting-verbs",
  bi("Reporting what was said: 据, 表示, 称, 指出", "Хэлснийг дамжуулах: 据, 表示, 称, 指出"),
  bi("Attribute information and link news sentences with 对此, 与此同时, 此外.", "Мэдээллийн эх сурвалжийг заах ба 对此, 与此同时, 此外 холбоос."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Naming the source", "Эх сурвалжийг нэрлэх"),
        bi(
          "据 (jù) + source + 报道/介绍/统计 = “according to”: 据报道 (according to reports), 据统计 (according to statistics), 据专家介绍 (according to experts). Reporting verbs after a speaker: 表示 (state, express), 称 (say, claim), 指出 (point out), 强调 (stress), 认为 (consider), 呼吁 (appeal), 宣布 (announce). Pattern: 发言人表示，… / 专家指出，… The words that follow are often a full clause.",
          "据 (jù) + эх сурвалж + 报道/介绍/统计 = “-ын мэдээлснээр”: 据报道 (мэдээлснээр), 据统计 (статистикаар), 据专家介绍 (мэргэжилтнүүдийн хэлснээр). Хэлсэн хүний ард орох үйл үгс: 表示 (илэрхийлэх, мэдэгдэх), 称 (хэлэх, мэдэгдэх), 指出 (онцлох), 强调 (тэмдэглэх), 认为 (үзэх), 呼吁 (уриалах), 宣布 (зарлах). Бүтэц: 发言人表示，… / 专家指出，… Дараах хэсэг нь ихэвчлэн бүтэн өгүүлбэр байдаг.",
        ),
      ),
      text(
        bi("Linking phrases", "Холбох хэллэг"),
        bi(
          "News connects sentences with fixed phrases: 对此 (in response to this): 对此，公司尚未回应; 与此同时 (at the same time); 此外 (in addition); 另外 (besides); 值得注意的是 (it is worth noting that); 据了解 (it is understood that). Use them to build a short news paragraph: fact → source → reaction → further detail.",
          "Мэдээ нь өгүүлбэрүүдийг тогтсон хэллэгээр холбодог: 对此 (үүнтэй холбогдуулан): 对此，公司尚未回应 (Үүнтэй холбогдуулан компани хариу өгөөгүй байна); 与此同时 (үүнтэй зэрэгцэн); 此外 (үүнээс гадна); 另外 (мөн); 值得注意的是 (анхаарууштай нь); 据了解 (мэдэж байгаагаар). Эдгээрийг ашиглаад богино мэдээ бич: үйл явдал → эх сурвалж → хариу үйлдэл → нэмэлт мэдээлэл.",
        ),
      ),
      note(bi("称 is a bit neutral-to-doubtful (“claimed”), while 指出 treats the statement as important and probably true.", "称 нь төвийг сахисан эсвэл бага зэрэг эргэлзсэн (“мэдэгдэв”), харин 指出 нь хэлсэн зүйлийг чухал, үнэн гэж үзсэн өнгө аястай.")),
    ],
    vocabulary: [
      w("据报道", "jù bàodào", "according to reports", "мэдээлснээр"),
      w("表示", "biǎoshì", "to state, indicate", "мэдэгдэх"),
      w("指出", "zhǐchū", "to point out", "онцлон хэлэх"),
      w("强调", "qiángdiào", "to emphasise", "тэмдэглэх, чухалчлах"),
      w("呼吁", "hūyù", "to appeal, call on", "уриалах"),
      w("宣布", "xuānbù", "to announce", "зарлах"),
      w("回应", "huíyìng", "to respond", "хариу өгөх"),
      w("此外", "cǐwài", "in addition", "үүнээс гадна"),
      w("与此同时", "yǔ cǐ tóngshí", "at the same time", "үүнтэй зэрэгцэн"),
    ],
    examples: [
      ex("据报道，这场大雪造成了交通中断。", "Jù bàodào, zhè chǎng dàxuě zàochéng le jiāotōng zhōngduàn.", "Мэдээлснээр, энэ их цас зам тээврийг тасалдуулжээ."),
      ex("发言人表示，政府将继续支持这一计划。", "Fāyánrén biǎoshì, zhèngfǔ jiāng jìxù zhīchí zhè yí jìhuà.", "Хэвлэлийн төлөөлөгч засгийн газар энэ төлөвлөгөөг үргэлжлүүлэн дэмжинэ гэж мэдэгдэв."),
      ex("专家指出，早期检查非常重要。", "Zhuānjiā zhǐchū, zǎoqī jiǎnchá fēicháng zhòngyào.", "Мэргэжилтнүүд эрт үеийн шинжилгээ маш чухал гэдгийг онцолсон."),
      ex("对此，该公司尚未作出回应。", "Duìcǐ, gāi gōngsī shàngwèi zuòchū huíyìng.", "Үүнтэй холбогдуулан тус компани хариу өгөөгүй байна."),
    ],
    quiz: quiz([
      Q("q1", "“According to statistics” is…", "“Статистикаар” нь…", ["据统计", "为统计", "将统计", "之统计"], 0),
      Q("q2", "Which phrase means “at the same time”?", "Аль хэллэг “үүнтэй зэрэгцэн” гэсэн үг вэ?", ["对此", "此外", "与此同时", "据了解"], 2),
      Q("q3", "对此，公司尚未回应 means…", "对此，公司尚未回应 гэдэг нь…", [bi("The company has refused to talk.", "Компани ярихаас татгалзсан."), bi("The company has not yet responded to this.", "Компани үүнд хараахан хариу өгөөгүй."), bi("The company will respond tomorrow.", "Компани маргааш хариу өгнө."), bi("The company already responded.", "Компани хариу өгсөн.")], 1),
      Q("q4", "Which verb carries a slightly doubtful “claimed”?", "Аль үйл үг бага зэрэг эргэлзсэн “мэдэгдэв” өнгөтэй вэ?", ["指出", "强调", "称", "宣布"], 2),
    ]),
  },
);

const readingNews = lesson(
  "b2x-reading-news-report",
  bi("Reading: a short news report", "Унших: богино мэдээ"),
  bi("Read a news item and answer who, what, when, where and why.", "Мэдээ уншаад хэн, юу, хэзээ, хаана, яагаад гэсэн асуултад хариул."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("The report", "Мэдээ"),
        bi(
          "草原城市推出垃圾分类新规\n\n据报道，乌兰巴托市将于下月起在部分地区试行垃圾分类。市政府表示，试行期为半年，已有约三万户居民报名参加。专家指出，目前该市每天产生的垃圾已超过两千吨，其中一半以上可以回收。与此同时，市政府呼吁居民为保护环境尽一份力。此外，新规尚未对违规者设置罚款，预计试行结束后再作决定。\n\nPinyin: Cǎoyuán chéngshì tuīchū lājī fēnlèi xīn guī. Jù bàodào, Wūlánbātuō shì jiāng yú xiàyuè qǐ zài bùfen dìqū shìxíng lājī fēnlèi. Shì zhèngfǔ biǎoshì, shìxíng qī wéi bàn nián, yǐ yǒu yuē sān wàn hù jūmín bàomíng cānjiā. Zhuānjiā zhǐchū, mùqián gāi shì měi tiān chǎnshēng de lājī yǐ chāoguò liǎng qiān dūn, qízhōng yíbàn yǐshàng kěyǐ huíshōu. Yǔ cǐ tóngshí, shì zhèngfǔ hūyù jūmín wèi bǎohù huánjìng jìn yí fèn lì. Cǐwài, xīn guī shàng wèi duì wéiguīzhě shèzhì fákuǎn, yùjì shìxíng jiéshù hòu zài zuòchū juédìng.",
          "Хээрийн хот хог ангилах шинэ журам гаргав\n\nМэдээлснээр, Улаанбаатар хот ирэх сараас зарим бүс нутагт хог ангилах туршилтыг эхлүүлнэ. Хотын захиргаа туршилтын хугацаа хагас жил байх бөгөөд гучин мянга орчим өрх бүртгүүлсэн гэж мэдэгдэв. Мэргэжилтнүүд одоо тус хотод өдөр бүр хоёр мянган тонноос илүү хог гардаг, үүний хагасаас илүү нь дахин боловсруулагдах боломжтой гэж онцоллоо. Үүнтэй зэрэгцэн хотын захиргаа оршин суугчдыг байгаль орчноо хамгаалахад хувь нэмэр оруулахыг уриаллаа. Мөн шинэ журамд зөрчигчдөд торгууль тогтоогоогүй бөгөөд туршилт дууссаны дараа шийдэх төлөвтэй байна.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "Find the written-style words: 将, 于, 已, 约, 超过, 尚未, 预计. Find the reporting words: 据报道, 表示, 指出, 呼吁. Find the linking phrases: 与此同时, 此外. Notice the number language: 约三万户 (about 30,000 households), 超过两千吨 (over 2,000 tonnes), 一半以上 (more than half). Try to retell the news in spoken Chinese using 会, 已经, 还没.",
          "Бичгийн хэв маягийн үгсийг ол: 将, 于, 已, 约, 超过, 尚未, 预计. Мэдээлэх үгсийг ол: 据报道, 表示, 指出, 呼吁. Холбох хэллэг: 与此同时, 此外. Тооны хэллэгийг анхаар: 约三万户 (ойролцоогоор 30 000 өрх), 超过两千吨 (2000 тонноос дээш), 一半以上 (хагасаас илүү). Мэдээг ярианы хэлээр 会, 已经, 还没ашиглан дахин ярьж үз.",
        ),
      ),
    ],
    vocabulary: [
      w("垃圾分类", "lājī fēnlèi", "waste sorting", "хог ангилах"),
      w("试行", "shìxíng", "to try out, pilot", "туршилтаар хэрэгжүүлэх"),
      w("居民", "jūmín", "resident", "оршин суугч"),
      w("回收", "huíshōu", "to recycle, recover", "дахин боловсруулах, буцаан авах"),
      w("违规", "wéiguī", "to break the rules", "дүрэм зөрчих"),
      w("罚款", "fákuǎn", "fine", "торгууль"),
      w("预计", "yùjì", "to expect, forecast", "тооцоолох, төлөвлөх"),
      w("报名", "bàomíng", "to sign up", "бүртгүүлэх"),
    ],
    examples: [
      ex("试行期为半年。", "Shìxíng qī wéi bàn nián.", "Туршилтын хугацаа хагас жил."),
      ex("已有三万户居民报名。", "Yǐ yǒu sān wàn hù jūmín bàomíng.", "Гурван мянган өрх аль хэдийн бүртгүүлсэн."),
      ex("一半以上的垃圾可以回收。", "Yíbàn yǐshàng de lājī kěyǐ huíshōu.", "Хогийн хагасаас илүү нь дахин боловсруулагдах боломжтой."),
      ex("预计下月起开始试行。", "Yùjì xiàyuè qǐ kāishǐ shìxíng.", "Ирэх сараас туршиж эхлэхээр төлөвлөж байна."),
    ],
    quiz: quiz([
      Q("q1", "How long is the trial period?", "Туршилтын хугацаа хэд вэ?", [bi("one month", "нэг сар"), bi("half a year", "хагас жил"), bi("one year", "нэг жил"), bi("one week", "нэг долоо хоног")], 1),
      Q("q2", "What does 尚未设置罚款 tell us?", "尚未设置罚款 юу хэлж байна вэ?", [bi("Fines are very high.", "Торгууль маш өндөр."), bi("No fine has been set yet.", "Торгууль хараахан тогтоогоогүй."), bi("Fines were cancelled.", "Торгуулийг цуцалсан."), bi("Everyone paid a fine.", "Хүн бүр торгуулсан.")], 1),
      Q("q3", "Which word means “about, approximately”?", "Аль үг “ойролцоогоор” гэсэн утгатай вэ?", ["约", "已", "于", "之"], 0),
      Q("q4", "Who called on residents to protect the environment?", "Оршин суугчдыг байгаль орчноо хамгаалахыг хэн уриалсан бэ?", [bi("experts", "мэргэжилтнүүд"), bi("the city government", "хотын захиргаа"), bi("a company", "нэг компани"), bi("the reporter", "сэтгүүлч")], 1),
    ]),
  },
);

/* ───────────── Module 7: Environment and society ───────────── */

const causatives = lesson(
  "b2x-causatives-shi-ling-rang",
  bi("Causatives: 使, 令, 让", "Шалтгаант бүтэц: 使, 令, 让"),
  bi("Say that something makes someone feel, do or become something.", "Ямар нэг зүйл хэн нэгнийг ямар нэгэн болгож байгааг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("A + 使/令/让 + B + verb or adjective", "A + 使/令/让 + B + үйл үг эсвэл тэмдэг нэр"),
        bi(
          "These three verbs mean “make, cause”. The cause (A) is often a whole event, and B is the person or thing affected: 这个消息使我很吃惊 (This news surprised me). 空气污染使很多人生病 (Air pollution makes many people ill). 他的话令大家感动 (His words moved everyone).\n\nDifferences: 使 is neutral and works for people and things (formal). 令 is more literary and mostly with feelings: 令人感动, 令人失望, 令人担心. 让 is spoken and also means “let” or “allow”: 妈妈不让我去 (Mum won't let me go) — 使 and 令 never mean “let”.",
          "Эдгээр гурван үйл үг “болгох, шалтгаан болох” гэсэн утгатай. Шалтгаан (A) нь ихэвчлэн бүхэл үйл явдал, B нь нөлөөлөгдөж буй хүн эсвэл зүйл: 这个消息使我很吃惊 (Энэ мэдээ намайг маш их гайхшруулсан). 空气污染使很多人生病 (Агаарын бохирдол олон хүнийг өвчтэй болгодог). 他的话令大家感动 (Түүний үг бүгдийг сэтгэл хөдөлгөсөн).\n\nЯлгаа: 使 төвийг сахисан, хүн, зүйл хоёуланд хэрэглэгдэнэ (албан). 令 нь илүү бичгийн, голдуу мэдрэмжтэй: 令人感动, 令人失望, 令人担心. 让 нь ярианы хэл бөгөөд “зөвшөөрөх” гэсэн утгатай ч: 妈妈不让我去 (Ээж намайг явуулахгүй) — 使, 令 хэзээ ч “зөвшөөрөх” гэсэн утга өгдөггүй.",
        ),
      ),
      text(
        bi("Typical frames", "Түгээмэл бүтэц"),
        bi(
          "令人 + feeling: 令人高兴 / 令人难忘 (unforgettable) / 令人不安 (disturbing). The first-person “I” is not repeated: 这个结果让我们很满意. A negative is placed before the causative: 这件事没有使他改变主意 (This did not change his mind). Do not use 使 for a bare request: 请让我看看, not 请使我看看.",
          "令人 + мэдрэмж: 令人高兴 / 令人难忘 (мартагдашгүй) / 令人不安 (түгшүүртэй). Дан “би”-г давтахгүй: 这个结果让我们很满意. Үгүйсгэлийг шалтгаант үйл үгийн өмнө тавина: 这件事没有使他改变主意 (Энэ явдал түүний бодлыг өөрчлөөгүй). Энгийн хүсэлтэд 使 хэрэглэхгүй: 请让我看看 гэж хэлнэ, 请使我看看 биш.",
        ),
      ),
    ],
    vocabulary: [
      w("使", "shǐ", "to make, cause", "болгох, шалтгаан болох"),
      w("令", "lìng", "to make (literary)", "болгох (бичгийн)"),
      w("让", "ràng", "to make; to let", "болгох; зөвшөөрөх"),
      w("污染", "wūrǎn", "pollution", "бохирдол"),
      w("吃惊", "chījīng", "surprised", "гайхсан"),
      w("失望", "shīwàng", "disappointed", "урам хугарсан"),
      w("难忘", "nánwàng", "unforgettable", "мартагдашгүй"),
      w("改变", "gǎibiàn", "to change", "өөрчлөх"),
    ],
    examples: [
      ex("空气污染使很多人生病。", "Kōngqì wūrǎn shǐ hěn duō rén shēngbìng.", "Агаарын бохирдол олон хүнийг өвчтэй болгодог."),
      ex("这个结果令人失望。", "Zhège jiéguǒ lìng rén shīwàng.", "Энэ үр дүн урам хугармаар байна."),
      ex("他的帮助让我很感动。", "Tā de bāngzhù ràng wǒ hěn gǎndòng.", "Түүний тусламж намайг маш их сэтгэл хөдөлгөсөн."),
      ex("爸爸不让我晚上一个人出去。", "Bàba bú ràng wǒ wǎnshang yí ge rén chūqù.", "Аав намайг орой ганцаараа гарахыг зөвшөөрдөггүй."),
    ],
    quiz: quiz([
      Q("q1", "Which cannot mean “let / allow”?", "Аль нь “зөвшөөрөх” гэсэн утга өгч чадахгүй вэ?", ["让", "使", "叫", "不让"], 1),
      Q("q2", "令人 is usually followed by…", "令人 ихэвчлэн юуны өмнө ирдэг вэ?", [bi("a feeling word", "мэдрэмжийн үг"), bi("a place", "газрын нэр"), bi("a number", "тоо"), bi("a time word", "цагийн үг")], 0),
      Q("q3", "“Pollution makes the city's air worse.”", "“Бохирдол хотын агаарыг улам дордуулдаг.”", ["污染使城市的空气更差。", "污染把城市空气使更差。", "污染被城市空气更差。", "使污染城市空气更差。"], 0),
      Q("q4", "“It didn't change his mind.”", "“Энэ нь түүний бодлыг өөрчлөөгүй.”", ["这没有使他改变主意。", "这使他没有改变主意了没。", "这不使有他改变主意。", "这使没他改变主意。"], 0),
    ]),
  },
);

const passiveShouDao = lesson(
  "b2x-passive-shoudao-zaodao",
  bi("Formal passives: 受到, 遭到, 得到", "Албан үйлдэгдэх: 受到, 遭到, 得到"),
  bi("Use noun-style passives for praise, damage and attention.", "Магтаал, хохирол, анхаарлыг нэр үгэн хэлбэрээр илэрхийлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("受到 and 遭到 + noun", "受到 ба 遭到 + нэр үг"),
        bi(
          "Besides 被, formal Chinese uses verb + noun combinations that work like a passive. 受到 (receive; good or neutral): 受到欢迎, 受到重视 (be taken seriously), 受到影响 (be affected), 受到批评. 遭到 (suffer; bad): 遭到破坏 (be destroyed), 遭到反对 (meet opposition), 遭到拒绝 (be rejected). 得到 (obtain; good): 得到帮助, 得到支持. The agent is introduced by 的 or 由: 这个计划受到了大多数市民的支持.",
          "被-ээс гадна албан хэлэнд үйлдэгдэх утгатай үйл үг + нэр үгийн хослол байдаг. 受到 (хүлээн авах; сайн эсвэл төвийг сахисан): 受到欢迎 (дэмжигдэх), 受到重视 (анхаарал татах), 受到影响 (нөлөөлөгдөх), 受到批评 (шүүмжлэгдэх). 遭到 (амсах; муу): 遭到破坏 (сүйрэх), 遭到反对 (эсэргүүцэлтэй тулгарах), 遭到拒绝 (татгалзагдах). 得到 (олж авах; сайн): 得到帮助, 得到支持. Үйлдэгчийг 的 эсвэл 由-ээр оруулдаг: 这个计划受到了大多数市民的支持.",
        ),
      ),
      text(
        bi("Choosing the right one", "Зөв сонгох"),
        bi(
          "受到 is the broadest. 遭到 is only for unwelcome things: 森林遭到严重破坏 (The forest was seriously damaged). 被 is more flexible and spoken, but it needs a verb: 森林被砍光了 (The forest was cut down). With 受到 / 遭到 the second word is a noun (影响, 破坏), not a verb: 受到影响 ✓, 受到被影响 ✗. Add degree words before the noun: 受到很大的影响, 遭到严重的破坏.",
          "受到 хамгийн өргөн хэрэглэгдэнэ. 遭到 нь зөвхөн таагүй зүйлд: 森林遭到严重破坏 (Ой хүнд сүйтгэгдсэн). 被 нь илүү уян хатан, ярианых боловч үйл үг шаарддаг: 森林被砍光了 (Ойг бүрэн огтлосон). 受到 / 遭到-ийн дараа нэр үг (影响, 破坏) орно, үйл үг биш: 受到影响 ✓, 受到被影响 ✗. Нэр үгийн өмнө зэргийн үг нэм: 受到很大的影响, 遭到严重的破坏.",
        ),
      ),
    ],
    vocabulary: [
      w("受到", "shòudào", "to receive, be subjected to", "хүлээн авах, нөлөөнд орох"),
      w("遭到", "zāodào", "to suffer, meet with", "амсах, тулгарах"),
      w("得到", "dédào", "to obtain", "олж авах"),
      w("重视", "zhòngshì", "to take seriously", "чухалчлах"),
      w("破坏", "pòhuài", "damage, destroy", "сүйтгэх"),
      w("反对", "fǎnduì", "to oppose", "эсэргүүцэх"),
      w("批评", "pīpíng", "to criticise", "шүүмжлэх"),
      w("支持", "zhīchí", "to support", "дэмжих"),
      w("严重", "yánzhòng", "serious", "ноцтой"),
    ],
    examples: [
      ex("这个计划受到了市民的欢迎。", "Zhège jìhuà shòudào le shìmín de huānyíng.", "Энэ төлөвлөгөөг иргэд талархан хүлээн авсан."),
      ex("草原遭到了严重的破坏。", "Cǎoyuán zāodào le yánzhòng de pòhuài.", "Хээр хүнд сүйтгэгдсэн."),
      ex("他的建议遭到了大家的反对。", "Tā de jiànyì zāodào le dàjiā de fǎnduì.", "Түүний саналыг бүгд эсэргүүцсэн."),
      ex("环境问题越来越受到重视。", "Huánjìng wèntí yuèláiyuè shòudào zhòngshì.", "Байгаль орчны асуудал улам их анхаарал татаж байна."),
    ],
    quiz: quiz([
      Q("q1", "“The lake was seriously polluted.” Which verb fits best?", "“Нуур хүнд бохирдсон.” Аль үйл үг тохирох вэ?", ["受到严重污染", "遭到严重污染", "得到严重污染", "获得严重污染"], 1, bi("遭到 is for bad things; 受到 also works, 遭到 sounds stronger.", "遭到 нь муу зүйлд; 受到 ч болно, гэвч 遭到 илүү хүчтэй.")),
      Q("q2", "After 受到 comes…", "受到-ийн дараа юу ирэх вэ?", [bi("a noun phrase", "нэр үгийн хэллэг"), bi("a bare verb", "дан үйл үг"), bi("an adjective only", "зөвхөн тэмдэг нэр"), bi("a sentence particle", "өгүүлбэрийн тайлбар үг")], 0),
      Q("q3", "Which means “was welcomed”?", "Аль нь “хүлээн авагдсан” гэсэн утгатай вэ?", ["受到欢迎", "遭到欢迎", "被欢迎到", "得到欢迎的"], 0),
      Q("q4", "“Her plan met with opposition.”", "“Түүний төлөвлөгөө эсэргүүцэлтэй тулгарсан.”", ["她的计划遭到了反对。", "她的计划受到了被反对。", "她的计划被到了反对。", "她的计划得到了反对。"], 0),
    ]),
  },
);

const duiZaoChengYingxiang = lesson(
  "b2x-dui-zaocheng-yingxiang",
  bi("对…造成影响, 给…带来, 对…有利", "对…造成影响, 给…带来, 对…有利"),
  bi("Describe causes and effects of social and environmental change.", "Нийгэм, байгаль орчны өөрчлөлтийн шалтгаан, үр дагаврыг тайлбарлах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("The “effect” frames", "“Нөлөө”-ний бүтэц"),
        bi(
          "对…造成影响 (cause an effect on …) is neutral or negative: 气候变化对农业造成了很大的影响. 对…产生影响 is neutral. 给…带来 (bring to …) can be good or bad: 网络给我们的生活带来了方便 (The internet has brought convenience), 也带来了新的问题. 对…有利 / 有益 / 有害 / 不利 (be beneficial / harmful to): 吸烟对健康有害. 对…有好处 / 有坏处 is the spoken version.",
          "对…造成影响 (-д нөлөө учруулах) төвийг сахисан эсвэл муу утгатай: 气候变化对农业造成了很大的影响 (Уур амьсгалын өөрчлөлт хөдөө аж ахуйд ихээхэн нөлөө учруулсан). 对…产生影响 нь төвийг сахисан. 给…带来 (-д авчрах) нь сайн, муу хоёулаа байж болно: 网络给我们的生活带来了方便 (Интернет бидний амьдралд тохь тух авчирсан), 也带来了新的问题. 对…有利 / 有益 / 有害 / 不利 (-д ашигтай / хортой): 吸烟对健康有害. 对…有好处 / 有坏处 нь ярианы хэлбэр.",
        ),
      ),
      text(
        bi("Building a cause-effect sentence", "Шалтгаан-үр дагаврын өгүүлбэр бүтээх"),
        bi(
          "Combine the frames with 由于 / 因此 (from the other writer's module, only as links): 由于气温上升，冰川不断融化，因此海平面上升。Then add the effect on people: 这对沿海居民的生活造成了威胁 (This threatens the lives of coastal residents). Put the affected thing after 对, and the verb of effect last. Do not translate “influence on” word by word as 影响在, say 对…有影响.",
          "Бүтцүүдийг 由于 / 因此-тэй хослуул (өөр бичигчийн модулийн холбоос, зөвхөн холбогч болгон): 由于气温上升，冰川不断融化，因此海平面上升 (Температур өсч, мөсөн гол үргэлжлэн хайлж, улмаар далайн түвшин нэмэгдэнэ). Дараа нь хүмүүст үзүүлэх нөлөөг нэм: 这对沿海居民的生活造成了威胁 (Энэ нь эргийн оршин суугчдын амьдралд аюул учруулж байна). Нөлөөлөгдөж буй зүйлийг 对-ийн ард, нөлөөний үйл үгийг төгсгөлд тавь. “influence on”-ийг 影响在 гэж шууд орчуулж болохгүй, 对…有影响 гэж хэл.",
        ),
      ),
      note(bi("造成 is for bad or serious results (损失, 困难, 威胁, 污染). For good results use 带来 or 产生.", "造成 нь муу, ноцтой үр дагавартай (损失, 困难, 威胁, 污染). Сайн үр дүнд 带来 эсвэл 产生 хэрэглэ.")),
    ],
    vocabulary: [
      w("造成", "zàochéng", "to cause (usually bad)", "учруулах (ихэвчлэн муу)"),
      w("影响", "yǐngxiǎng", "influence, effect", "нөлөө"),
      w("带来", "dàilái", "to bring about", "авчрах"),
      w("气候变化", "qìhòu biànhuà", "climate change", "уур амьсгалын өөрчлөлт"),
      w("威胁", "wēixié", "threat", "аюул занал"),
      w("有害", "yǒuhài", "harmful", "хортой"),
      w("有益", "yǒuyì", "beneficial", "ашигтай"),
      w("损失", "sǔnshī", "loss, damage", "алдагдал, хохирол"),
    ],
    examples: [
      ex("气候变化对草原牧民造成了很大影响。", "Qìhòu biànhuà duì cǎoyuán mùmín zàochéng le hěn dà yǐngxiǎng.", "Уур амьсгалын өөрчлөлт хээрийн малчдад их нөлөө учруулсан."),
      ex("网络给我们的生活带来了很多方便。", "Wǎngluò gěi wǒmen de shēnghuó dàilái le hěn duō fāngbiàn.", "Интернет бидний амьдралд маш их тохь тух авчирсан."),
      ex("长时间看手机对眼睛有害。", "Cháng shíjiān kàn shǒujī duì yǎnjing yǒuhài.", "Удаан утас харах нь нүдэнд хортой."),
      ex("早睡早起对身体有益。", "Zǎo shuì zǎo qǐ duì shēntǐ yǒuyì.", "Эрт унтаж, эрт босох нь бие махбодид ашигтай."),
    ],
    quiz: quiz([
      Q("q1", "Which verb usually has a bad result?", "Аль үйл үг ихэвчлэн муу үр дагавартай вэ?", ["带来", "产生", "造成", "得到"], 2),
      Q("q2", "“Smoking is harmful to health.”", "“Тамхи татах нь эрүүл мэндэд хортой.”", ["吸烟对健康有害。", "吸烟给健康有害。", "吸烟把健康有害。", "吸烟有害对健康。"], 0),
      Q("q3", "“The internet brought convenience.” uses…", "“Интернет тохь тух авчирсан.” аль бүтцийг хэрэглэх вэ?", ["给…带来", "对…受到", "把…造成", "被…带来"], 0),
      Q("q4", "Where does the affected thing go in 对…造成影响?", "对…造成影响-д нөлөөлөгдөж буй зүйл хаана орох вэ?", [bi("between 对 and 造成", "对 ба 造成-ийн хооронд"), bi("after 影响", "影响-ийн ард"), bi("before 对", "对-ийн өмнө заавал"), bi("anywhere", "хаана ч")], 0),
    ]),
  },
);

const socialProblems = lesson(
  "b2x-social-issues-vocabulary",
  bi("Social issues and solutions", "Нийгмийн асуудал ба шийдэл"),
  bi("Talk about problems, causes and measures: 采取措施, 加强, 解决.", "Асуудал, шалтгаан, арга хэмжээний тухай ярих: 采取措施, 加强, 解决."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Naming the problem", "Асуудлыг нэрлэх"),
        bi(
          "Common topics: 环境污染 (environmental pollution), 交通拥堵 (traffic jams), 人口老龄化 (population ageing), 就业压力 (pressure in finding a job), 城乡差距 (the gap between city and countryside), 贫富差距 (wealth gap), 食品安全 (food safety). Use 面临 (face) to introduce a problem: 许多城市面临交通拥堵的问题. And 存在 (exist): 这一地区仍然存在不少困难.",
          "Түгээмэл сэдэв: 环境污染 (байгаль орчны бохирдол), 交通拥堵 (замын түгжрэл), 人口老龄化 (хүн амын ахмад болох), 就业压力 (ажил хийх дарамт), 城乡差距 (хот хөдөөгийн ялгаа), 贫富差距 (ядуу баян ялгаа), 食品安全 (хүнсний аюулгүй байдал). Асуудлыг оруулахдаа 面临 (тулгарах): 许多城市面临交通拥堵的问题 (Олон хот замын түгжрэлийн асуудалтай тулгарч байна). 存在 (байх): 这一地区仍然存在不少困难.",
        ),
      ),
      text(
        bi("Naming the solution", "Шийдлийг нэрлэх"),
        bi(
          "Solutions use formal verb + noun pairs: 采取措施 (take measures), 加强管理 (strengthen management), 提高意识 (raise awareness), 解决问题, 减少污染, 鼓励创新, 提供帮助, 制定政策 (draw up policies). Pattern: 政府应该/需要 + verb phrase: 政府应该加强管理，提高居民的环保意识。 Another pattern is 一方面…，另一方面…: 一方面要发展经济，另一方面要保护环境 (On the one hand develop the economy, on the other protect the environment).",
          "Шийдэл нь албан үйл үг + нэр үгийн хослол ашигладаг: 采取措施 (арга хэмжээ авах), 加强管理 (удирдлагыг сайжруулах), 提高意识 (ойлголт дээшлүүлэх), 解决问题, 减少污染, 鼓励创新, 提供帮助, 制定政策 (бодлого боловсруулах). Бүтэц: 政府应该/需要 + үйл үгийн хэллэг: 政府应该加强管理，提高居民的环保意识 (Засгийн газар удирдлагыг чангатгаж, иргэдийн байгаль орчны мэдлэгийг дээшлүүлэх хэрэгтэй). Бас 一方面…，另一方面…: 一方面要发展经济，另一方面要保护环境 (Нэг талаас эдийн засгаа хөгжүүлж, нөгөө талаас байгаль орчноо хамгаалах ёстой).",
        ),
      ),
    ],
    vocabulary: [
      w("交通拥堵", "jiāotōng yōngdǔ", "traffic jam", "замын түгжрэл"),
      w("老龄化", "lǎolínghuà", "ageing (population)", "ахмад болох"),
      w("差距", "chājù", "gap, disparity", "ялгаа, зөрүү"),
      w("面临", "miànlín", "to face (a problem)", "тулгарах"),
      w("采取措施", "cǎiqǔ cuòshī", "to take measures", "арга хэмжээ авах"),
      w("加强", "jiāqiáng", "to strengthen", "бэхжүүлэх, чангатгах"),
      w("意识", "yìshí", "awareness", "ухамсар, мэдлэг"),
      w("制定", "zhìdìng", "to formulate, draw up", "боловсруулан гаргах"),
      w("一方面…另一方面…", "yì fāngmiàn…lìng yì fāngmiàn…", "on one hand… on the other…", "нэг талаас… нөгөө талаас…"),
    ],
    examples: [
      ex("许多大城市都面临交通拥堵的问题。", "Xǔduō dà chéngshì dōu miànlín jiāotōng yōngdǔ de wèntí.", "Олон томоохон хот замын түгжрэлийн асуудалтай тулгарч байна."),
      ex("政府应该采取有效措施减少污染。", "Zhèngfǔ yīnggāi cǎiqǔ yǒuxiào cuòshī jiǎnshǎo wūrǎn.", "Засгийн газар бохирдлыг бууруулах үр дүнтэй арга хэмжээ авах ёстой."),
      ex("一方面要发展经济，另一方面要保护环境。", "Yì fāngmiàn yào fāzhǎn jīngjì, lìng yì fāngmiàn yào bǎohù huánjìng.", "Нэг талаас эдийн засгаа хөгжүүлж, нөгөө талаас байгаль орчноо хамгаалах ёстой."),
      ex("我们需要提高人们的环保意识。", "Wǒmen xūyào tígāo rénmen de huánbǎo yìshí.", "Бид хүмүүсийн байгаль орчныг хамгаалах ухамсрыг дээшлүүлэх хэрэгтэй."),
    ],
    quiz: quiz([
      Q("q1", "“Population ageing” is…", "“Хүн амын ахмад болох” нь…", ["人口老龄化", "人口年轻化", "老人口化", "人口老化的"], 0),
      Q("q2", "Which verb pairs with 措施?", "Аль үйл үг 措施-тэй хослох вэ?", ["采取", "举行", "超过", "回应"], 0),
      Q("q3", "一方面…，另一方面… is used to…", "一方面…，另一方面… юунд хэрэглэгддэг вэ?", [bi("contrast two aspects", "хоёр талыг харьцуулах"), bi("ask a question", "асуулт асуух"), bi("give a command", "тушаал өгөх"), bi("count things", "тоолох")], 0),
      Q("q4", "“Many cities face this problem.”", "“Олон хот энэ асуудалтай тулгарч байна.”", ["许多城市面临这个问题。", "许多城市面到这个问题。", "许多城市对面这个问题。", "许多城市面临到问题这个。"], 0),
    ]),
  },
);

const dialogueEnvironment = lesson(
  "b2x-dialogue-green-city",
  bi("Dialogue: a greener city", "Харилцан яриа: ногоон хот"),
  bi("Two classmates discuss pollution, traffic and what the city should do.", "Хоёр ангийн хүүхэд бохирдол, тээвэр, хотын хийх зүйлийг ярилцана."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小林：你看今天的新闻了吗？这个冬天空气污染又使很多人生病。\n乌云：看了。我觉得问题主要是取暖和汽车。\n小林：对，取暖对空气造成了很大的影响，交通拥堵也让情况更糟。\n乌云：政府已经采取了一些措施，比如鼓励大家坐公共交通。\n小林：可是这个办法遭到了不少人的反对，因为公交车太少。\n乌云：所以一方面要增加公交车，另一方面要提高居民的环保意识。\n小林：说得对。如果大家都愿意出一份力，情况会好很多。\n\nXiǎo Lín: Nǐ kàn jīntiān de xīnwén le ma? Zhège dōngtiān kōngqì wūrǎn yòu shǐ hěn duō rén shēngbìng.\nWūyún: Kàn le. Wǒ juéde wèntí zhǔyào shì qǔnuǎn hé qìchē.\nXiǎo Lín: Duì, qǔnuǎn duì kōngqì zàochéng le hěn dà de yǐngxiǎng, jiāotōng yōngdǔ yě ràng qíngkuàng gèng zāo.\nWūyún: Zhèngfǔ yǐjīng cǎiqǔ le yìxiē cuòshī, bǐrú gǔlì dàjiā zuò gōnggòng jiāotōng.\nXiǎo Lín: Kěshì zhège bànfǎ zāodào le bù shǎo rén de fǎnduì, yīnwèi gōngjiāochē tài shǎo.\nWūyún: Suǒyǐ yì fāngmiàn yào zēngjiā gōngjiāochē, lìng yì fāngmiàn yào tígāo jūmín de huánbǎo yìshí.\nXiǎo Lín: Shuō de duì. Rúguǒ dàjiā dōu yuànyì chū yí fèn lì, qíngkuàng huì hǎo hěn duō.",
          "Сяо Линь: Өнөөдрийн мэдээг үзсэн үү? Энэ өвөл агаарын бохирдол дахин олон хүнийг өвчлүүлжээ.\nӨлзий: Үзсэн. Гол асуудал нь халаалт, машин гэж бодож байна.\nСяо Линь: Тийм, халаалт агаарт ихээхэн нөлөө үзүүлдэг, замын түгжрэл ч нөхцөлийг улам дордуулдаг.\nӨлзий: Засгийн газар зарим арга хэмжээ аль хэдийн авсан, жишээлбэл нийтийн тээврээр зорчихыг дэмжиж байна.\nСяо Линь: Гэхдээ энэ аргыг олон хүн эсэргүүцсэн, учир нь автобус хэтэрхий цөөн.\nӨлзий: Тиймээс нэг талаас автобус нэмэх, нөгөө талаас оршин суугчдын байгаль орчны ойлголтыг дээшлүүлэх хэрэгтэй.\nСяо Линь: Зөв байна. Хүн бүр хувь нэмрээ оруулахад бэлэн бол нөхцөл хавьгүй сайжирна.",
        ),
      ),
      text(
        bi("Language points", "Хэлний онцлог"),
        bi(
          "Find: 使…生病 (causative), 对…造成…影响, 让…更糟 (causative), 遭到…反对 (formal passive), 一方面…另一方面…, 比如 (for example), 出一份力 (do one's part). Practise by changing the topic: replace “air pollution” with “water shortage” (缺水) or “waste”.",
          "Ол: 使…生病 (шалтгаант), 对…造成…影响, 让…更糟 (шалтгаант), 遭到…反对 (албан үйлдэгдэх), 一方面…另一方面…, 比如 (жишээлбэл), 出一份力 (хувь нэмэр оруулах). Сэдвээ сольж дасгалла: “агаарын бохирдол”-ыг “усны хомсдол” (缺水) эсвэл “хог”-оор солиорой.",
        ),
      ),
    ],
    vocabulary: [
      w("取暖", "qǔnuǎn", "heating (to keep warm)", "халаалт"),
      w("公共交通", "gōnggòng jiāotōng", "public transport", "нийтийн тээвэр"),
      w("公交车", "gōngjiāochē", "bus", "автобус"),
      w("情况", "qíngkuàng", "situation", "нөхцөл байдал"),
      w("糟", "zāo", "bad, messy", "муу, будлиантай"),
      w("比如", "bǐrú", "for example", "жишээлбэл"),
      w("出一份力", "chū yí fèn lì", "to do one's part", "хувь нэмэр оруулах"),
      w("缺水", "quēshuǐ", "water shortage", "усны хомсдол"),
    ],
    examples: [
      ex("取暖对空气造成了很大的影响。", "Qǔnuǎn duì kōngqì zàochéng le hěn dà de yǐngxiǎng.", "Халаалт агаарт их нөлөө үзүүлсэн."),
      ex("这个办法遭到了不少人的反对。", "Zhège bànfǎ zāodào le bù shǎo rén de fǎnduì.", "Энэ аргыг олон хүн эсэргүүцсэн."),
      ex("我们每个人都应该出一份力。", "Wǒmen měi ge rén dōu yīnggāi chū yí fèn lì.", "Бид хүн бүр хувь нэмрээ оруулах ёстой."),
      ex("缺水使牧民的生活更困难了。", "Quēshuǐ shǐ mùmín de shēnghuó gèng kùnnan le.", "Усны хомсдол малчдын амьдралыг улам хүндрүүллээ."),
    ],
    quiz: quiz([
      Q("q1", "What does the plan to promote public transport meet with?", "Нийтийн тээврийг дэмжих аргад юу тохиолдсон бэ?", [bi("Opposition from many people", "Олон хүний эсэргүүцэл"), bi("Total support", "Бүрэн дэмжлэг"), bi("No reaction", "Ямар ч хариу үйлдэл үгүй"), bi("A fine", "Торгууль")], 0),
      Q("q2", "Why do people oppose it?", "Яагаад эсэргүүцсэн бэ?", [bi("There are too few buses", "Автобус цөөн"), bi("Buses are too expensive", "Автобус үнэтэй"), bi("They like cars", "Машинд дуртай"), bi("It is winter", "Өвөл байна")], 0),
      Q("q3", "比如 means…", "比如 гэдэг нь…", [bi("for example", "жишээлбэл"), bi("however", "гэхдээ"), bi("so", "тиймээс"), bi("but", "харин")], 0),
      Q("q4", "Which pair do the speakers suggest together?", "Тэд ямар хоёр зүйлийг хамт санал болгов?", [bi("more buses and more awareness", "автобус нэмэх ба ойлголт дээшлүүлэх"), bi("fines and bans", "торгууль ба хориг"), bi("heating and cars", "халаалт ба машин"), bi("news and school", "мэдээ ба сургууль")], 0),
    ]),
  },
);

/* ───────────── Module 8: Chinese culture and history ───────────── */

const chengyuIntro = lesson(
  "b2x-chengyu-basics",
  bi("成语 basics: four-character idioms", "成语-ийн үндэс: дөрвөн иероглифт хэлц"),
  bi("What a 成语 is and how to use 一举两得, 半途而废, 入乡随俗, 一心一意.", "成语 гэж юу вэ, 一举两得, 半途而废, 入乡随俗, 一心一意-г хэрхэн хэрэглэх вэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("What is a 成语?", "成语 гэж юу вэ?"),
        bi(
          "A 成语 (chéngyǔ) is a fixed four-character expression, usually from classical Chinese, a story or a poem. You cannot change its characters. Its meaning often differs from the sum of the parts, so learn the whole phrase together with its story. In a sentence it works as a predicate, modifier, adverbial or part of a complement: 这样做真是一举两得. 他是个一心一意的人.",
          "成语 (chéngyǔ) нь дөрвөн иероглифт тогтсон хэллэг бөгөөд ихэвчлэн эртний хятад хэл, үлгэр домог, шүлгээс гаралтай. Үсгийг нь өөрчилж болохгүй. Утга нь хэсгүүдийн нийлбэрээс ялгаатай байдаг тул түүхтэй нь хамт бүтнээр нь сур. Өгүүлбэрт өгүүлэхүүн, тодотгол, нөхцөл, нэмэлт болж орно: 这样做真是一举两得 (Ингэж хийвэл нэг чулуугаар хоёр шувуу). 他是个一心一意的人 (Тэр бүх сэтгэлээ зориулдаг хүн).",
        ),
      ),
      text(
        bi("Four useful ones", "Дөрвөн хэрэгтэй хэлц"),
        bi(
          "一举两得 (yì jǔ liǎng dé): one action, two gains — like “kill two birds with one stone”. 半途而废 (bàn tú ér fèi): give up halfway: 学习不能半途而废. 入乡随俗 (rù xiāng suí sú): when you enter a village, follow its customs — “When in Rome…”. A Mongolian equivalent is the idea of respecting a host's customs. 一心一意 (yì xīn yí yì): wholeheartedly: 他一心一意学习中文. Avoid overusing 成语 in speech; one well-chosen idiom is better than three.",
          "一举两得 (yì jǔ liǎng dé): нэг үйлдлээр хоёр ашиг — “нэг чулуугаар хоёр шувуу”. 半途而废 (bàn tú ér fèi): дундуур нь орхих: 学习不能半途而废 (Сурахдаа дундуур нь хаяж болохгүй). 入乡随俗 (rù xiāng suí sú): тосгонд орвол ёс заншлыг нь дага — “орны ёсоор”. Монгол хэлний “орны ёсоор” гэсэн санаатай дөхөж очино. 一心一意 (yì xīn yí yì): бүх сэтгэлээрээ: 他一心一意学习中文 (Тэр бүх сэтгэлээрээ хятад хэл сурч байна). Яриандаа 成语-ийг хэтрүүлж болохгүй; сайн сонгосон нэг нь гурваас дээр.",
        ),
      ),
      note(bi("Many 成语 have a Mongolian proverb with a similar idea. Try to match them: it helps memory.", "Олон 成语 монгол зүйр цэцэнтэй төстэй санаатай байдаг. Тааруулж үзвэл санахад дөхөмтэй.")),
    ],
    vocabulary: [
      w("成语", "chéngyǔ", "four-character idiom", "дөрвөн иероглифт хэлц"),
      w("一举两得", "yì jǔ liǎng dé", "kill two birds with one stone", "нэг чулуугаар хоёр шувуу"),
      w("半途而废", "bàn tú ér fèi", "give up halfway", "дундуур нь орхих"),
      w("入乡随俗", "rù xiāng suí sú", "when in Rome, do as the Romans do", "орны ёсоор"),
      w("一心一意", "yì xīn yí yì", "wholeheartedly", "бүх сэтгэлээрээ"),
      w("古代", "gǔdài", "ancient times", "эртний үе"),
      w("故事", "gùshi", "story", "түүх, үлгэр"),
      w("坚持", "jiānchí", "to persist", "тууштай байх"),
    ],
    examples: [
      ex("边旅游边学中文，真是一举两得。", "Biān lǚyóu biān xué Zhōngwén, zhēnshi yì jǔ liǎng dé.", "Аялан явж хятад хэл сурах нь үнэхээр нэг чулуугаар хоёр шувуу."),
      ex("学语言一定要坚持，不能半途而废。", "Xué yǔyán yídìng yào jiānchí, bù néng bàn tú ér fèi.", "Хэл сурахдаа заавал тууштай байх, дундуур нь хаяж болохгүй."),
      ex("到了别人的国家，要入乡随俗。", "Dào le biérén de guójiā, yào rù xiāng suí sú.", "Бусдын орноор явахдаа тэдний ёсыг дагах хэрэгтэй."),
      ex("她一心一意地照顾孩子。", "Tā yì xīn yí yì de zhàogù háizi.", "Тэр бүх сэтгэлээрээ хүүхдээ асарч байна."),
    ],
    quiz: quiz([
      Q("q1", "半途而废 means…", "半途而废 гэдэг нь…", [bi("give up halfway", "дундуур нь орхих"), bi("do two things at once", "хоёр зүйлийг зэрэг хийх"), bi("start early", "эрт эхлэх"), bi("travel far", "хол явах")], 0),
      Q("q2", "Which idiom matches “kill two birds with one stone”?", "“Нэг чулуугаар хоёр шувуу”-тай аль хэлц таарах вэ?", ["一心一意", "入乡随俗", "一举两得", "半途而废"], 2),
      Q("q3", "A 成语 has how many characters?", "成语 хэдэн иероглифтэй вэ?", ["2", "3", "4", "5"], 2),
      Q("q4", "Which idiom advises following local customs?", "Аль хэлц нутгийн ёсыг дагахыг зөвлөдөг вэ?", ["入乡随俗", "一举两得", "一心一意", "半途而废"], 0),
    ]),
  },
);

const chengyuStories = lesson(
  "b2x-chengyu-stories",
  bi("成语 with a story: 画蛇添足, 守株待兔, 对牛弹琴, 马马虎虎", "Түүхтэй 成语: 画蛇添足, 守株待兔, 对牛弹琴, 马马虎虎"),
  bi("Learn four idioms through the tales behind them.", "Дөрвөн хэлцийг цаадах үлгэрийн хамт сур."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Stories behind the idioms", "Хэлцийн цаадах үлгэр"),
        bi(
          "画蛇添足 (huà shé tiān zú): a man who won a drawing contest added feet to his snake and lost. Meaning: to spoil something by adding unnecessary things. 守株待兔 (shǒu zhū dài tù): a farmer once saw a hare hit a tree stump and die, so he waited by the stump for more hares. Meaning: to wait for luck instead of working. 对牛弹琴 (duì niú tán qín): to play the zither to a cow. Meaning: to speak to someone who cannot understand you. 马马虎虎 (mǎmǎhǔhǔ): so-so, careless: 他做事马马虎虎, 我的汉语只是马马虎虎.",
          "画蛇添足 (huà shé tiān zú): зургийн тэмцээнд түрүүлсэн хүн могойдоо хөл нэмж зурж ялагдсан. Утга: шаардлагагүй зүйл нэмж муутгах. 守株待兔 (shǒu zhū dài tù): тариачин туулай модны хожуулд мөргөж үхсэнийг харснаас хойш хожуулын хажууд сууж туулай хүлээсэн. Утга: ажиллалгүй азыг хүлээх. 对牛弹琴 (duì niú tán qín): үхэрт хуур тоглох. Утга: ойлгохгүй хүнд ярих, дэмий хүчин чармайлт. 马马虎虎 (mǎmǎhǔhǔ): дунд зэрэг, ойлгомжгүй: 他做事马马虎虎 (Тэр хайнга ажилладаг), 我的汉语只是马马虎虎 (Миний хятад хэл дундаж).",
        ),
      ),
      text(
        bi("Using them naturally", "Байгалиар хэрэглэх"),
        bi(
          "画蛇添足 is a mild criticism: 你的文章已经很好了，再加一段就是画蛇添足 (Your essay is already good, another paragraph would be gilding the lily). 守株待兔 criticises passivity: 找工作不能守株待兔。 对牛弹琴 expresses frustration: 跟他讲道理，简直是对牛弹琴。 Say 马马虎虎 about yourself or things, and do not use it about a person's work to their face, because it can sound rude.",
          "画蛇添足 бол зөөлөн шүүмжлэл: 你的文章已经很好了，再加一段就是画蛇添足 (Таны эсээ аль хэдийн сайн, дахиад нэг догол мөр нэмбэл илүүц болно). 守株待兔 нь идэвхгүй байдлыг шүүмжилнэ: 找工作不能守株待兔 (Ажил хайхдаа азаа хүлээж суух хэрэггүй). 对牛弹琴 нь уур бухимдлыг илэрхийлнэ: 跟他讲道理，简直是对牛弹琴 (Түүнд учир зүйг ярих нь үхэрт хуур тоглохтой адил). 马马虎虎-г өөрийнхөө тухай хэл; хүний ажлыг нүүрэнд нь хэлбэл бүдүүлэг сонсогдоно.",
        ),
      ),
    ],
    vocabulary: [
      w("画蛇添足", "huà shé tiān zú", "to gild the lily", "илүүц зүйл нэмж муутгах"),
      w("守株待兔", "shǒu zhū dài tù", "wait for luck instead of acting", "азаа хүлээж суух"),
      w("对牛弹琴", "duì niú tán qín", "to talk to a brick wall", "үхэрт хуур тоглох"),
      w("马马虎虎", "mǎmǎhǔhǔ", "so-so; careless", "дунд зэрэг; хайнга"),
      w("简直", "jiǎnzhí", "simply, virtually", "яг л, үнэхээр"),
      w("道理", "dàoli", "reason, principle", "учир зүйл"),
      w("批评", "pīpíng", "criticism", "шүүмжлэл"),
      w("消极", "xiāojí", "passive, negative", "идэвхгүй, сөрөг"),
    ],
    examples: [
      ex("这篇文章已经够好了，再加就是画蛇添足。", "Zhè piān wénzhāng yǐjīng gòu hǎo le, zài jiā jiù shì huà shé tiān zú.", "Энэ эссэ аль хэдийн хангалттай сайн, дахин нэмбэл илүүц болно."),
      ex("找工作不能守株待兔，要主动出击。", "Zhǎo gōngzuò bù néng shǒu zhū dài tù, yào zhǔdòng chūjī.", "Ажил хайхдаа азаа хүлээж суулгүй, идэвхтэй хөдлөх хэрэгтэй."),
      ex("跟他说这些，简直是对牛弹琴。", "Gēn tā shuō zhèxiē, jiǎnzhí shì duì niú tán qín.", "Түүнд эдгээрийг хэлэх нь үхэрт хуур тоглохтой адил."),
      ex("你的汉语怎么样？——马马虎虎。", "Nǐ de Hànyǔ zěnmeyàng? — Mǎmǎhǔhǔ.", "Таны хятад хэл ямар вэ? — Дунд зэрэг."),
    ],
    quiz: quiz([
      Q("q1", "守株待兔 criticises…", "守株待兔 юуг шүүмжилдэг вэ?", [bi("waiting for luck", "азаа хүлээх"), bi("working too hard", "хэт ажиллах"), bi("speaking too fast", "хэт хурдан ярих"), bi("lying", "худлаа ярих")], 0),
      Q("q2", "To say “speaking to him is pointless”, use…", "“Түүнд ярих нь дэмий” гэхэд…", ["画蛇添足", "对牛弹琴", "一举两得", "马马虎虎"], 1),
      Q("q3", "Adding unnecessary things = …", "Шаардлагагүй зүйл нэмэх = …", ["画蛇添足", "半途而废", "入乡随俗", "守株待兔"], 0),
      Q("q4", "Asked about your Chinese, a modest answer is…", "Хятад хэлний тухай асуухад даруухан хариулт нь…", ["一举两得", "对牛弹琴", "马马虎虎", "画蛇添足"], 2),
    ]),
  },
);

const xiehouyu = lesson(
  "b2x-xiehouyu-recognition",
  bi("歇后语: two-part sayings", "歇后语: хоёр хэсэгт хэлц"),
  bi("Recognise the riddle-like sayings, where the second part is often left unsaid.", "Хоёр дахь хэсгийг нь заримдаа хэлдэггүй, таавар шиг хэлцүүдийг таних."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("How 歇后语 work", "歇后语 хэрхэн ажилладаг вэ"),
        bi(
          "A 歇后语 (xiēhòuyǔ) has two parts separated by a dash: a picture or scene first, then the meaning. Often only the first part is said, and the listener supplies the rest. They are colloquial, humorous and often use a pun. You should recognise them, not necessarily use them. Four classics:\n\n哑巴吃黄连——有苦说不出 (A mute eating bitter herbs — can't tell his pain). Used when you suffer without being able to complain.\n竹篮打水——一场空 (Drawing water with a bamboo basket — all for nothing).\n擀面杖吹火——一窍不通 (Blowing a fire with a rolling pin — no hole at all, i.e. totally ignorant).\n芝麻开花——节节高 (Sesame flowers — higher and higher): said about progress.",
          "歇后语 (xiēhòuyǔ) нь зураасаар тусгаарласан хоёр хэсэгтэй: эхлээд дүр зураг, дараа нь утга. Ихэнхдээ зөвхөн эхний хэсгийг хэлдэг, сонсогч нь үлдсэнийг нөхдөг. Ярианы, хошин, үгийн наадамтай хэлц. Танихад хангалттай, заавал хэрэглэх албагүй. Дөрвөн сонгодог:\n\n哑巴吃黄连——有苦说不出 (Хэлгүй хүн гашуун ургамал идэв — зовлонгоо хэлж чадахгүй). Гомдолдоо ч зовлонгоо хэлж чадахгүй үед.\n竹篮打水——一场空 (Хулсан сагсаар ус татав — дэмий).\n擀面杖吹火——一窍不通 (Зуурмагийн бөмбөгөөр гал үлээв — нэг ч нүхгүй, өөрөөр хэлбэл огт мэдэхгүй).\n芝麻开花——节节高 (Заамал цэцэглэв — улам дээшилнэ): дэвшил гарахыг хэлнэ.",
        ),
      ),
      text(
        bi("In conversation", "Ярианд"),
        bi(
          "Native speakers often say just the first half: 他这次真是竹篮打水了 (This time he really drew water with a basket). If you do not recognise a phrase, ask: 这是什么意思？ or 后半句是什么？ Mongolian also has riddle-like sayings, so the idea may feel familiar. Note that 歇后语 often depends on homophones: 外甥打灯笼——照旧 (舅 jiù sounds like 旧 jiù: “照舅” = “as before”).",
          "Хятад хэлтэй хүмүүс ихэвчлэн эхний хагасыг л хэлдэг: 他这次真是竹篮打水了 (Тэр энэ удаа үнэхээр хулсан сагсаар ус татсан). Мэдэхгүй хэллэг таарвал 这是什么意思？ эсвэл 后半句是什么？ гэж асуу. Монгол хэлэнд ч таавар төст хэлц байдаг тул санаа нь танил санагдана. 歇后语 ихэвчлэн ижил дуудлагатай үгэнд тулгуурладаг: 外甥打灯笼——照旧 (舅 jiù нь 旧 jiù-тэй ижил дуудлагатай: “照舅” = “өмнөх шигээ”).",
        ),
      ),
    ],
    vocabulary: [
      w("歇后语", "xiēhòuyǔ", "two-part folk saying", "хоёр хэсэгт ардын хэлц"),
      w("哑巴", "yǎba", "mute person", "хэлгүй хүн"),
      w("黄连", "huánglián", "bitter herb (goldthread)", "гашуун ургамал"),
      w("竹篮", "zhúlán", "bamboo basket", "хулсан сагс"),
      w("一场空", "yì chǎng kōng", "all for nothing", "дэмий хоосон"),
      w("一窍不通", "yí qiào bù tōng", "totally ignorant", "огт мэдэхгүй"),
      w("谐音", "xiéyīn", "homophone, pun", "ижил дуудлагатай үг"),
      w("口语", "kǒuyǔ", "spoken language", "ярианы хэл"),
    ],
    examples: [
      ex("他哑巴吃黄连，有苦说不出。", "Tā yǎba chī huánglián, yǒu kǔ shuō bù chū.", "Тэр зовлонгоо хэлж чадахгүй байна."),
      ex("我们忙了半年，结果竹篮打水一场空。", "Wǒmen máng le bàn nián, jiéguǒ zhúlán dǎ shuǐ yì chǎng kōng.", "Бид хагас жил ажилласан ч бүх зүйл дэмий болсон."),
      ex("对电脑，我是擀面杖吹火——一窍不通。", "Duì diànnǎo, wǒ shì gǎnmiànzhàng chuī huǒ — yí qiào bù tōng.", "Компьютерийн хувьд би юу ч мэдэхгүй."),
      ex("这句话是什么意思？后半句是什么？", "Zhè jù huà shì shénme yìsi? Hòu bàn jù shì shénme?", "Энэ хэллэг ямар утгатай вэ? Хоёр дахь хэсэг нь юу вэ?"),
    ]
    ,
    quiz: quiz([
      Q("q1", "竹篮打水 → …", "竹篮打水 → …", ["一场空", "节节高", "有苦说不出", "照旧"], 0),
      Q("q2", "哑巴吃黄连 expresses…", "哑巴吃黄连 юуг илэрхийлэх вэ?", [bi("suffering without being able to speak of it", "зовлонгоо хэлж чадахгүй байх"), bi("great success", "том амжилт"), bi("good taste", "сайн амт"), bi("being in a hurry", "яарах")], 0),
      Q("q3", "How many parts does a 歇后语 have?", "歇后语 хэдэн хэсэгтэй вэ?", ["1", "2", "3", "4"], 1),
      Q("q4", "To ask for the second half, say…", "Хоёр дахь хэсгийг асуухад…", ["后半句是什么？", "你多大？", "几点了？", "为什么？"], 0),
    ]),
  },
);

const cultureCompare = lesson(
  "b2x-culture-compare-mongolia",
  bi("Comparing cultures: China and Mongolia", "Соёл харьцуулах: Хятад ба Монгол"),
  bi("与…相比, 不同于, 相似, 对…来说: compare festivals, food and customs.", "与…相比, 不同于, 相似, 对…来说: баяр, хоол, заншил харьцуулах."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Comparison patterns", "Харьцуулах бүтэц"),
        bi(
          "与…相比 (compared with …): 与春节相比，白月（查干萨日）的时间更长，庆祝方式也不同. 不同于 (different from): 蒙古族的传统服装不同于汉族的. 和…相似 / 类似 (similar to): 两国都重视家人团聚. A和B都…，不同的是… (both … but the difference is …): 两国都有新年，不同的是春节要吃饺子，白月要吃包子、奶食. 对…来说 (for …): 对蒙古人来说，马是家人。",
          "与…相比 (-тай харьцуулбал): 与春节相比，白月（查干萨日）的时间更长，庆祝方式也不同 (Хавар шинийн баяртай харьцуулахад Цагаан сарын хугацаа урт, тэмдэглэх хэлбэр ч өөр). 不同于 (-аас өөр): 蒙古族的传统服装不同于汉族的 (Монгол үндэстний хувцас хань үндэстнийхээс өөр). 和…相似 / 类似 (-тэй төстэй): 两国都重视家人团聚 (Хоёр улс хоёулаа гэр бүлийн цугларалтыг чухалчилдаг). A和B都…，不同的是… (хоёулаа … харин ялгаа нь …): 两国都有新年，不同的是春节要吃饺子，白月要吃包子、奶食 (Хоёр улсад шинэ жил бий, ялгаа нь хавар шинэд банш (饺子), Цагаан сард бууз, цагаан идээ иддэг). 对…来说 (-ийн хувьд): 对蒙古人来说，马是家人。",
        ),
      ),
      text(
        bi("Topics to compare", "Харьцуулах сэдвүүд"),
        bi(
          "Festivals: 春节 (Spring Festival, red envelopes 红包, dumplings) and 白月/查干萨日 (Tsagaan Sar); 那达慕 (Naadam: wrestling, horse racing, archery) and the 端午节 dragon boat races. Housing: 蒙古包 (ger) and 四合院. Food: 饺子 and 包子 (buuz); 奶茶 (milk tea). Respect: use 尊重 (respect) and 传统 (tradition), and avoid judging: say “different” 不同, not “better” or “worse”.",
          "Баяр: 春节 (хавар шинэ, улаан дугтуй 红包, пянсаа) ба Цагаан сар; 那达慕 (бөх, морин уралдаан, сур харваа) ба 端午节-ийн луут завины уралдаан. Орон сууц: 蒙古包 (гэр) ба 四合院. Хоол: 饺子 ба 包子 (бууз); 奶茶 (сүүтэй цай). Хүндлэл: 尊重 (хүндэтгэх), 传统 (уламжлал) гэж хэл, дүгнэлт хийхгүй: “илүү”, “дор” гэхгүй, “өөр” 不同 гэж хэл.",
        ),
      ),
    ],
    vocabulary: [
      w("与…相比", "yǔ…xiāngbǐ", "compared with …", "-тай харьцуулбал"),
      w("不同于", "bùtóngyú", "different from", "-аас өөр"),
      w("相似", "xiāngsì", "similar", "төстэй"),
      w("春节", "Chūnjié", "Spring Festival", "Хавар шинийн баяр"),
      w("那达慕", "Nàdámù", "Naadam festival", "Наадам"),
      w("蒙古包", "ménggǔbāo", "ger, yurt", "гэр"),
      w("传统", "chuántǒng", "tradition", "уламжлал"),
      w("尊重", "zūnzhòng", "to respect", "хүндэтгэх"),
      w("团聚", "tuánjù", "family reunion", "хамт цугларах"),
    ],
    examples: [
      ex("与春节相比，白月的庆祝时间更长。", "Yǔ Chūnjié xiāngbǐ, Báiyuè de qìngzhù shíjiān gèng cháng.", "Хавар шинийн баяртай харьцуулбал Цагаан сарын тэмдэглэх хугацаа урт."),
      ex("两国都重视家人团聚，不同的是食物。", "Liǎng guó dōu zhòngshì jiārén tuánjù, bùtóng de shì shíwù.", "Хоёр улс хоёулаа гэр бүлийн цугларалтыг чухалчилдаг, ялгаа нь хоол."),
      ex("那达慕不同于一般的体育比赛。", "Nàdámù bùtóngyú yìbān de tǐyù bǐsài.", "Наадам энгийн спортын тэмцээнээс өөр."),
      ex("对蒙古人来说，草原是家。", "Duì Ménggǔrén lái shuō, cǎoyuán shì jiā.", "Монголчуудын хувьд хээр бол гэр."),
    ],
    quiz: quiz([
      Q("q1", "“Compared with …” is…", "“…-тай харьцуулбал” нь…", ["与…相比", "对…来说", "不同于", "之…一"], 0),
      Q("q2", "Which means “different from”?", "Аль нь “-аас өөр” вэ?", ["相似于", "不同于", "类似", "一样"], 1),
      Q("q3", "“For Mongolians, horses are family.”", "“Монголчуудын хувьд морь бол гэр бүл.”", ["对蒙古人来说，马是家人。", "蒙古人对来说，马是家人。", "对来说蒙古人，马是家人。", "蒙古人来说对，马是家人。"], 0),
      Q("q4", "When comparing cultures, it is better to say…", "Соёл харьцуулахдаа аль нь дээр вэ?", [bi("“different”", "“өөр”"), bi("“better”", "“илүү сайн”"), bi("“worse”", "“дор”"), bi("“wrong”", "“буруу”")], 0),
    ]),
  },
);

const readingSteppe = lesson(
  "b2x-reading-guest-on-steppe",
  bi("Reading: a guest on the grassland", "Унших: хээрийн зочин"),
  bi("A short essay on hospitality, comparing Chinese and Mongolian customs, with idioms.", "Зочломтгой заншлыг Хятад, Монголынхтой харьцуулсан, хэлцтэй богино эсээ."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("The text", "Эх"),
        bi(
          "去年夏天，我第一次去蒙古国的草原做客。主人一家热情地欢迎我，先给我倒了一碗奶茶，又拿出奶酪和奶食。我不太习惯，但是入乡随俗，还是都尝了一下。\n\n与中国相比，这里招待客人的方式不同：客人要用右手接碗，进门时不能踩门槛。这些规矩让我很感兴趣。对牧民来说，欢迎客人是一件非常重要的事。\n\n晚上，主人的孩子教我几句蒙古语。我学得马马虎虎，但是大家都笑着鼓励我：学语言不能半途而废。这次经历使我更了解草原文化，也让我明白，了解别人的传统是一举两得的好事。\n\nQùnián xiàtiān, wǒ dì yī cì qù Ménggǔguó de cǎoyuán zuòkè. Zhǔrén yì jiā rèqíng de huānyíng wǒ, xiān gěi wǒ dào le yì wǎn nǎichá, yòu náchū nǎilào hé nǎishí. Wǒ bú tài xíguàn, dànshì rù xiāng suí sú, háishi dōu cháng le yíxià.\n\nYǔ Zhōngguó xiāngbǐ, zhèlǐ zhāodài kèrén de fāngshì bùtóng: kèrén yào yòng yòushǒu jiē wǎn, jìnmén shí bù néng cǎi ménkǎn. Zhèxiē guījǔ ràng wǒ hěn gǎn xìngqù. Duì mùmín lái shuō, huānyíng kèrén shì yí jiàn fēicháng zhòngyào de shì.\n\nWǎnshang, zhǔrén de háizi jiāo wǒ jǐ jù Ménggǔyǔ. Wǒ xué de mǎmǎhǔhǔ, dànshì dàjiā dōu xiào zhe gǔlì wǒ: xué yǔyán bù néng bàn tú ér fèi. Zhè cì jīnglì shǐ wǒ gèng liǎojiě cǎoyuán wénhuà, yě ràng wǒ míngbai, liǎojiě biérén de chuántǒng shì yì jǔ liǎng dé de hǎoshì.",
          "Өнгөрсөн зун би анх удаа Монгол орны хээрт зочиллоо. Гэрийн эзэн бүх гэр бүлээрээ чин сэтгэлээс угтаж, эхлээд нэг аяга сүүтэй цай аягалж, дараа нь ааруул, цагаан идээ тавьсан. Би төдийлөн дасаагүй ч орны ёсоор бүгдийг нь амсан үзлээ.\n\nХятадтай харьцуулбал энд зочин хүлээн авах хэлбэр өөр: зочин баруун гараараа аяга авах, орохдоо босго гишгэж болохгүй. Эдгээр дүрэм надад маш сонин санагдсан. Малчдын хувьд зочин угтах бол маш чухал зүйл.\n\nОрой гэрийн эзний хүүхэд надад монгол хэлний хэдэн өгүүлбэр заалаа. Би дунд зэрэг сурсан ч бүгд инээмсэглэн урамшуулж: хэл суухдаа дундуур нь орхиж болохгүй гэв. Энэ туршлага намайг хээрийн соёлыг илүү ойлгуулж, бусдын уламжлалыг мэдэх нь нэг чулуугаар хоёр шувуу гэдгийг ойлгуулсан.",
        ),
      ),
      text(
        bi("Questions to think about", "Бодох асуултууд"),
        bi(
          "1) What did the host serve first? 2) Why did the writer eat things they were not used to? Which idiom explains it? 3) Which two customs for guests are mentioned? 4) What lesson did the writer draw? Tell the story in your own words using 与…相比 and 对…来说.",
          "1) Эзэн юуг эхэлж тавьсан бэ? 2) Зохиолч яагаад дасаагүй зүйлээ идсэн бэ? Ямар хэлц үүнийг тайлбарладаг вэ? 3) Зочдод зориулсан ямар хоёр заншил дурдсан бэ? 4) Зохиолч ямар сургамж авсан бэ? 与…相比, 对…来说-г ашиглан түүхийг өөрийн үгээр ярь.",
        ),
      ),
    ],
    vocabulary: [
      w("做客", "zuòkè", "to be a guest", "зочилох"),
      w("招待", "zhāodài", "to receive (guests)", "зочлох, хүлээн авах"),
      w("奶酪", "nǎilào", "cheese, dairy curd", "ааруул, бяслаг"),
      w("门槛", "ménkǎn", "threshold", "босго"),
      w("规矩", "guījǔ", "rule, custom", "дүрэм, ёс"),
      w("牧民", "mùmín", "herder", "малчин"),
      w("鼓励", "gǔlì", "to encourage", "урамшуулах"),
      w("经历", "jīnglì", "experience", "туршлага"),
    ],
    examples: [
      ex("主人先给我倒了一碗奶茶。", "Zhǔrén xiān gěi wǒ dào le yì wǎn nǎichá.", "Эзэн эхлээд надад нэг аяга сүүтэй цай аягалсан."),
      ex("进门时不能踩门槛。", "Jìnmén shí bù néng cǎi ménkǎn.", "Орохдоо босго гишгэж болохгүй."),
      ex("这次经历使我更了解草原文化。", "Zhè cì jīnglì shǐ wǒ gèng liǎojiě cǎoyuán wénhuà.", "Энэ туршлага намайг хээрийн соёлыг илүү ойлгуулсан."),
      ex("了解别人的传统是一举两得的好事。", "Liǎojiě biérén de chuántǒng shì yì jǔ liǎng dé de hǎoshì.", "Бусдын уламжлалыг мэдэх нь нэг чулуугаар хоёр шувуу."),
    ],
    quiz: quiz([
      Q("q1", "What did the host pour first?", "Эзэн эхлээд юу аягалсан бэ?", [bi("tea with milk", "сүүтэй цай"), bi("water", "ус"), bi("juice", "жимсний ундаа"), bi("soup", "шөл")], 0),
      Q("q2", "Which idiom explains why the writer tasted everything?", "Зохиолч яагаад бүгдийг амссан тухай аль хэлц тайлбарлах вэ?", ["入乡随俗", "对牛弹琴", "守株待兔", "画蛇添足"], 0),
      Q("q3", "What must a guest not do when entering?", "Зочин орохдоо юу хийж болохгүй вэ?", [bi("step on the threshold", "босго гишгэх"), bi("take off a hat", "малгай тайлах"), bi("greet the host", "эзэнтэй мэндлэх"), bi("sit down", "суух")], 0),
      Q("q4", "How does the writer describe their Mongolian?", "Зохиолч өөрийн монгол хэлийг хэрхэн дүгнэсэн бэ?", ["马马虎虎", "一心一意", "半途而废", "一举两得"], 0),
    ]),
  },
);

/* ───────────── Module 9: Opinions and debate ───────────── */

const opinionPhrases = lesson(
  "b2x-opinion-phrases",
  bi("Giving opinions: 在我看来, 就…而言, 总的来说", "Үзэл бодлоо илэрхийлэх: 在我看来, 就…而言, 总的来说"),
  bi("Open, structure and close an argument with ready-made phrases.", "Бэлэн хэллэгээр аргументыг эхлүүлэх, бүтэц өгөх, төгсгөх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Opening an opinion", "Үзэл бодлыг эхлүүлэх"),
        bi(
          "在我看来 (in my view): 在我看来，学习中文最重要的是坚持。 我认为 / 我觉得 / 依我看 / 就我个人而言 are close. 就…而言 (as far as … is concerned) limits the topic: 就价格而言，网上买更便宜；就质量而言，实体店更可靠 (As for price, online is cheaper; as for quality, shops are more reliable). Similar: 对…而言, 从…来看, 从…角度来说.",
          "在我看来 (миний бодлоор): 在我看来，学习中文最重要的是坚持 (Миний бодлоор хятад хэл сурахад хамгийн чухал нь тууштай байх). 我认为 / 我觉得 / 依我看 / 就我个人而言 ойролцоо утгатай. 就…而言 (-ийн тухайд) сэдвийн хүрээг заана: 就价格而言，网上买更便宜；就质量而言，实体店更可靠 (Үнийн хувьд онлайнаар хямд, чанарын хувьд дэлгүүр найдвартай). Төстэй: 对…而言, 从…来看, 从…角度来说.",
        ),
      ),
      text(
        bi("Structuring and closing", "Бүтэц өгөх, төгсгөх"),
        bi(
          "Order your points: 首先 (first), 其次 (second), 另外 (also), 最后 (finally). Add contrast: 然而 (however), 不过, 相反 (on the contrary). Conclude: 总的来说 / 总之 / 综上所述 (in summary, formal) / 由此可见 (it can thus be seen). Agree: 我同意…的看法; disagree politely: 我不太同意，因为… / 你说得有道理，不过… (You have a point, but…). Hedge: 也许 / 可能 / 在某种程度上 (to some extent).",
          "Санаагаа дараалуул: 首先 (нэгдүгээрт), 其次 (хоёрдугаарт), 另外 (мөн), 最后 (эцэст нь). Эсрэг тэсрэг: 然而 (гэвч), 不过, 相反 (эсрэгээрээ). Дүгнэх: 总的来说 / 总之 / 综上所述 (дүгнэвэл, албан) / 由此可见 (үүнээс харахад). Зөвшөөрөх: 我同意…的看法; эелдгээр эсэргүүцэх: 我不太同意，因为… / 你说得有道理，不过… (Таны зөв, гэхдээ…). Зөөлрүүлэх: 也许 / 可能 / 在某种程度上 (тодорхой хэмжээгээр).",
        ),
      ),
    ],
    vocabulary: [
      w("在我看来", "zài wǒ kàn lái", "in my view", "миний бодлоор"),
      w("就…而言", "jiù…ér yán", "as far as … is concerned", "-ийн тухайд"),
      w("总的来说", "zǒng de lái shuō", "in summary", "ерөнхийд нь хэлбэл"),
      w("首先", "shǒuxiān", "first of all", "нэгдүгээрт"),
      w("其次", "qícì", "second, next", "хоёрдугаарт"),
      w("综上所述", "zōng shàng suǒ shù", "to sum up (formal)", "дээрхийг дүгнэвэл"),
      w("看法", "kànfǎ", "view, opinion", "үзэл бодол"),
      w("有道理", "yǒu dàolǐ", "to make sense", "учир утгатай"),
      w("某种程度上", "mǒu zhǒng chéngdù shang", "to some extent", "тодорхой хэмжээгээр"),
    ],
    examples: [
      ex("在我看来，网上学习很方便。", "Zài wǒ kàn lái, wǎngshàng xuéxí hěn fāngbiàn.", "Миний бодлоор онлайнаар сурах нь маш тохиромжтой."),
      ex("就价格而言，这家店比较便宜。", "Jiù jiàgé ér yán, zhè jiā diàn bǐjiào piányi.", "Үнийн хувьд энэ дэлгүүр харьцангуй хямд."),
      ex("你说得有道理，不过我还有一个问题。", "Nǐ shuō de yǒu dàolǐ, búguò wǒ hái yǒu yí ge wèntí.", "Таны зөв, гэхдээ надад дахиад нэг асуулт байна."),
      ex("总的来说，这个办法利大于弊。", "Zǒng de lái shuō, zhège bànfǎ lì dàyú bì.", "Ерөнхийд нь хэлбэл энэ арга ашиг нь хор нөлөөнөөс илүү."),
    ],
    quiz: quiz([
      Q("q1", "Which phrase closes an argument?", "Аль хэллэг аргументыг төгсгөх вэ?", ["总的来说", "首先", "在我看来", "然而"], 0),
      Q("q2", "就…而言 means…", "就…而言 гэдэг нь…", [bi("as far as … is concerned", "-ийн тухайд"), bi("because of …", "учир нь"), bi("in order to …", "-ын тулд"), bi("unless …", "хэрэв биш бол")], 0),
      Q("q3", "A polite way to disagree is…", "Эелдэг эсэргүүцэх нь…", ["你说得有道理，不过…", "你错了！", "我不听。", "随便。"], 0),
      Q("q4", "The right order of points is…", "Санааны зөв дараалал нь…", ["首先、其次、最后", "最后、首先、其次", "其次、最后、首先", "总之、首先、最后"], 0),
    ]),
  },
);

const jishiYe = lesson(
  "b2x-jishi-nashi-ye",
  bi("即使…也…, 哪怕…也…", "即使…也…, 哪怕…也…"),
  bi("Concession with “even if”: strong, hypothetical or extreme.", "“Тэр ч байтугай” гэсэн нөхцөл: хүчтэй, таамаглалтай, туйлын."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Even if … still …", "Тэр ч байтугай … ч …"),
        bi(
          "即使 (jíshǐ) + situation, 也 + result: the result stays the same even in this case. 即使下雨，我们也要去 (Even if it rains, we will still go). 即使他不同意，我也会继续做。 Often used for something imagined, not yet real. 哪怕 (nǎpà) is a spoken, stronger version for extreme cases: 哪怕只有一个人，我也要讲完 (Even if there's only one person, I'll finish the talk). 就算 and 纵使 are also found; 纵使 is literary.",
          "即使 (jíshǐ) + нөхцөл, 也 + үр дүн: энэ тохиолдолд ч үр дүн өөрчлөгдөхгүй. 即使下雨，我们也要去 (Бороо орсон ч бид явна). 即使他不同意，我也会继续做 (Тэр зөвшөөрөхгүй ч би үргэлжлүүлнэ). Ихэвчлэн төсөөлсөн, бодитгүй зүйлд. 哪怕 (nǎpà) нь ярианы, туйлын тохиолдолд хүчтэй хэлбэр: 哪怕只有一个人，我也要讲完 (Ганцхан хүн байсан ч би илтгэлээ дуусгана). 就算, 纵使 ч бий; 纵使 нь бичгийн.",
        ),
      ),
      text(
        bi("Do not confuse with 虽然 and 不管", "虽然, 不管-тэй андуурч болохгүй"),
        bi(
          "虽然 introduces a real fact (“although it is raining”). 即使 introduces a supposition or an extreme case (“even if it rains”). 不管/无论 covers all cases: 不管下不下雨，我们都去. 也 is required in the second clause (or 还是, 仍然, 都): 即使很累，也要坚持. Without 也 the sentence feels unfinished. Add 都 for emphasis with extremes: 哪怕一分钟也不想等.",
          "虽然 нь бодит баримтыг оруулна (“бороо орж байгаа ч”). 即使 нь таамаг эсвэл туйлын тохиолдол (“бороо орсон ч”). 不管/无论 нь бүх тохиолдлыг хамарна: 不管下不下雨，我们都去. Хоёр дахь хэсэгт 也 заавал байх ёстой (эсвэл 还是, 仍然, 都): 即使很累，也要坚持. 也 байхгүй бол өгүүлбэр дутуу сонсогдоно. Туйлын тохиолдолд 都 нэмж онцолно: 哪怕一分钟也不想等.",
        ),
      ),
    ],
    vocabulary: [
      w("即使", "jíshǐ", "even if", "хэдий ч, ч гэсэн"),
      w("哪怕", "nǎpà", "even if (spoken, strong)", "байтугай, ч гэсэн"),
      w("就算", "jiùsuàn", "even if (spoken)", "ч гэсэн"),
      w("仍然", "réngrán", "still", "хэвээр, одоо ч"),
      w("坚持", "jiānchí", "to persist", "тууштай үргэлжлүүлэх"),
      w("放弃", "fàngqì", "to give up", "бууж өгөх"),
      w("同意", "tóngyì", "to agree", "зөвшөөрөх"),
      w("困难", "kùnnan", "difficulty", "бэрхшээл"),
    ],
    examples: [
      ex("即使很累，我也要把作业做完。", "Jíshǐ hěn lèi, wǒ yě yào bǎ zuòyè zuòwán.", "Ядарсан ч би даалгавраа хийж дуусгана."),
      ex("哪怕只有一次机会，我也不会放弃。", "Nǎpà zhǐyǒu yí cì jīhuì, wǒ yě bú huì fàngqì.", "Ганц боломж байсан ч би бууж өгөхгүй."),
      ex("就算他不同意，我们也要试一试。", "Jiùsuàn tā bù tóngyì, wǒmen yě yào shì yi shì.", "Тэр зөвшөөрөхгүй ч бид оролдож үзнэ."),
      ex("即使遇到困难，我们仍然要坚持。", "Jíshǐ yùdào kùnnan, wǒmen réngrán yào jiānchí.", "Бэрхшээлтэй тулгарсан ч бид тууштай байх ёстой."),
    ],
    quiz: quiz([
      Q("q1", "“Even if it's expensive, I'll buy it.”", "“Үнэтэй ч би авна.”", ["即使很贵，我也要买。", "即使很贵，我就买。", "虽然很贵，我也买。", "即使很贵，但是买。"], 0),
      Q("q2", "Which fits a real, known fact?", "Аль нь бодит, мэдэгдэж буй баримтад тохирох вэ?", ["虽然", "即使", "哪怕", "就算"], 0),
      Q("q3", "哪怕 is…", "哪怕 бол…", [bi("stronger and spoken", "хүчтэй, ярианы"), bi("literary only", "зөвхөн бичгийн"), bi("a negative", "үгүйсгэл"), bi("a question word", "асуух үг")], 0),
      Q("q4", "The second clause normally contains…", "Хоёр дахь хэсэгт ихэвчлэн юу байдаг вэ?", ["也 / 还是 / 仍然", "因为", "虽然", "之所以"], 0),
    ]),
  },
);

const wulunRuhe = lesson(
  "b2x-wulun-ruhe-anyway",
  bi("无论如何, 不管怎样, 总之", "无论如何, 不管怎样, 总之"),
  bi("“In any case”, “whatever happens”: firm statements and ways to end a discussion.", "“Ямар ч байсан”: хатуу мэдэгдэл, ярианы төгсгөл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("无论如何 = in any case", "无论如何 = ямар ч байсан"),
        bi(
          "无论如何 (wúlùn rúhé) means “whatever the circumstances”, “at all costs”. It expresses determination: 无论如何，我明天一定到 (In any case, I will definitely arrive tomorrow). 不管怎样 and 不管怎么说 are close but softer. 反正 (anyway, spoken): 反正我不去 (Anyway, I'm not going). In a negative sentence it means “absolutely not”: 无论如何不能放弃 (We must never give up).\n\nCompare with 无论…都…, which you know: 无论谁来，我们都欢迎 (it takes a question word or alternatives). 无论如何 is a fixed phrase and needs no following 都, though 都 is often added.",
          "无论如何 (wúlùn rúhé) нь “ямар нөхцөл байсан ч”, “ямар ч үнээр” гэсэн утгатай. Шийдэмгий байдлыг илэрхийлнэ: 无论如何，我明天一定到 (Ямар ч байсан би маргааш заавал хүрнэ). 不管怎样, 不管怎么说 ойролцоо боловч зөөлөн. 反正 (ямартай ч, ярианы): 反正我不去 (Ямартай ч би явахгүй). Үгүйсгэлд “огт болохгүй” гэсэн утга өгнө: 无论如何不能放弃 (Ямар ч байсан бууж өгч болохгүй).\n\n无论…都…-тэй харьцуул: 无论谁来，我们都欢迎 (асуух үг эсвэл сонголт шаарддаг). 无论如何 бол тогтсон хэллэг тул ард нь 都 хэрэггүй, гэхдээ ихэвчлэн нэмдэг.",
        ),
      ),
      text(
        bi("Ending a discussion", "Хэлэлцүүлгийг төгсгөх"),
        bi(
          "总之 (in short) and 不管怎么样 move the speaker to the conclusion: 总之，我们必须尽快决定。 总而言之 is more formal. 说到底 (when all is said and done): 说到底，这是个人的选择。 Compare the strength: 无论如何 (strongest, firm), 不管怎样 (balanced), 反正 (casual, can sound dismissive).",
          "总之 (товчхондоо) ба 不管怎么样 нь ярьж буй хүнийг дүгнэлт рүү хөтөлнө: 总之，我们必须尽快决定 (Товчхондоо бид аль болох хурдан шийдэх ёстой). 总而言之 нь илүү албан. 说到底 (эцсийн эцэст): 说到底，这是个人的选择 (Эцсийн эцэст энэ бол хувь хүний сонголт). Хүчийг харьцуул: 无论如何 (хамгийн хатуу), 不管怎样 (тэнцвэртэй), 反正 (энгийн, заримдаа үл тоомсорлосон).",
        ),
      ),
    ],
    vocabulary: [
      w("无论如何", "wúlùn rúhé", "in any case, at all costs", "ямар ч байсан"),
      w("不管怎样", "bùguǎn zěnyàng", "however it is, anyway", "ямартай ч"),
      w("反正", "fǎnzhèng", "anyway (spoken)", "ямартай ч (ярианы)"),
      w("总之", "zǒngzhī", "in short", "товчхондоо"),
      w("总而言之", "zǒng ér yán zhī", "in a word (formal)", "хураангуйлбал"),
      w("说到底", "shuōdàodǐ", "after all", "эцсийн эцэст"),
      w("必须", "bìxū", "must", "заавал"),
      w("选择", "xuǎnzé", "choice", "сонголт"),
    ],
    examples: [
      ex("无论如何，我明天一定到。", "Wúlùn rúhé, wǒ míngtiān yídìng dào.", "Ямар ч байсан би маргааш заавал хүрнэ."),
      ex("不管怎样，我们都要谢谢他。", "Bùguǎn zěnyàng, wǒmen dōu yào xièxie tā.", "Ямартай ч бид түүнд талархах ёстой."),
      ex("总之，我们必须尽快决定。", "Zǒngzhī, wǒmen bìxū jǐnkuài juédìng.", "Товчхондоо бид аль болох хурдан шийдэх ёстой."),
      ex("说到底，这是你自己的选择。", "Shuōdàodǐ, zhè shì nǐ zìjǐ de xuǎnzé.", "Эцсийн эцэст энэ бол чиний өөрийн сонголт."),
    ],
    quiz: quiz([
      Q("q1", "无论如何不能放弃 means…", "无论如何不能放弃 гэдэг нь…", [bi("We must never give up.", "Ямар ч байсан бууж өгч болохгүй."), bi("We can give up.", "Бууж өгч болно."), bi("We gave up.", "Бид бууж өгсөн."), bi("Nobody gives up.", "Хэн ч бууж өгөөгүй.")], 0),
      Q("q2", "Which word begins a conclusion?", "Аль үг дүгнэлтийг эхлүүлэх вэ?", ["总之", "反正", "首先", "比如"], 0),
      Q("q3", "反正 is…", "反正 бол…", [bi("casual, can sound dismissive", "энгийн, үл тоомсорлох өнгөтэй"), bi("very formal", "маш албан"), bi("literary", "бичгийн"), bi("a question", "асуулт")], 0),
      Q("q4", "“When all is said and done” is…", "“Эцсийн эцэст” нь…", ["说到底", "总之如何", "无论反正", "不管说"], 0),
    ]),
  },
);

const rhetorical = lesson(
  "b2x-rhetorical-questions",
  bi("Rhetorical questions: 难道…吗, 何必, 哪儿, 不是…吗", "Риторик асуулт: 难道…吗, 何必, 哪儿, 不是…吗"),
  bi("Questions that make a point instead of asking for information.", "Мэдээлэл асуухгүй, санаа батлах асуултууд."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("难道…吗 and 不是…吗", "难道…吗 ба 不是…吗"),
        bi(
          "难道…吗？ (nándào … ma) means “Could it be that …?” and the speaker already thinks the answer is no or is surprised: 难道你不知道吗？(Surely you know!) 难道这就是你的答案吗？ It sounds sharp, so use it with friends or in debate. 不是…吗？ is milder and can be a reminder: 你不是说你不去吗？(Didn't you say you weren't going?) 你不是已经看过了吗？",
          "难道…吗？ (nándào … ma) нь “Үнэхээр … гэж үү?” гэсэн утгатай, асуугч хариуг “үгүй” гэж бодсон эсвэл гайхсан: 难道你不知道吗？ (Чи мэдэхгүй гэж үү?). Хурц сонсогддог тул найз нөхөд эсвэл маргаанд хэрэглэ. 不是…吗？ нь зөөлөн, сануулга болно: 你不是说你不去吗？ (Чи явахгүй гэсэн биш үү?) 你不是已经看过了吗？ (Чи аль хэдийн үзсэн биш үү?).",
        ),
      ),
      text(
        bi("何必, 哪儿, 谁知道, 怎么能", "何必, 哪儿, 谁知道, 怎么能"),
        bi(
          "何必 (hébì) = “why bother?”: 何必这么着急？ 你何必生气呢？ (Why get angry?) 哪儿 / 哪里 + verb denies firmly: 我哪儿知道？(How would I know?), 这哪儿是我的错？(How is this my fault?). 谁知道… = “who knows”: 谁知道会下雨？ 怎么能… = “how could …”: 你怎么能这样说他？ Remember: the literal answer is not wanted. These are argument tools; choose a gentle tone and a smile.",
          "何必 (hébì) = “яах гэж”: 何必这么着急？ (Яах гэж ингэтлээ яарав?) 你何必生气呢？ (Яах гэж уурлав?) 哪儿 / 哪里 + үйл үг хатуу үгүйсгэнэ: 我哪儿知道？ (Би яаж мэдэх вэ?), 这哪儿是我的错？ (Энэ яаж миний буруу байх вэ?). 谁知道… = “хэн мэдэх билээ”: 谁知道会下雨？ (Бороо орно гэж хэн мэдэх билээ?) 怎么能… = “яаж … чадах”: 你怎么能这样说他？ (Чи яаж түүнийг ингэж хэлэх вэ?). Шууд хариу хүсэхгүй. Эдгээр нь маргааны хэрэгсэл тул зөөлөн өнгө, инээмсэглэлтэй хэрэглэ.",
        ),
      ),
      note(bi("For a polite classroom debate, prefer 难道…吗 for your own surprise, not to attack a person: 难道没有别的办法吗？", "Эелдэг маргаанд 难道…吗-г хүнийг дайрахад биш, өөрийн гайхшралыг илэрхийлэхэд хэрэглэ: 难道没有别的办法吗？ (Өөр арга үнэхээр байхгүй гэж үү?)")),
    ],
    vocabulary: [
      w("难道", "nándào", "could it be that…?", "үнэхээр … гэж үү?"),
      w("何必", "hébì", "why bother?", "яах гэж"),
      w("哪儿", "nǎr", "where; (rhetorical) how could", "хаана; яаж"),
      w("怎么能", "zěnme néng", "how could (one)", "яаж … чадах"),
      w("谁知道", "shéi zhīdào", "who knows", "хэн мэдэх билээ"),
      w("生气", "shēngqì", "to be angry", "уурлах"),
      w("着急", "zháojí", "anxious, in a hurry", "яарах, түгших"),
      w("办法", "bànfǎ", "method, way", "арга"),
    ],
    examples: [
      ex("难道你不知道今天考试吗？", "Nándào nǐ bù zhīdào jīntiān kǎoshì ma?", "Чи өнөөдөр шалгалттай гэдгийг мэдэхгүй гэж үү?"),
      ex("你何必为这点小事生气呢？", "Nǐ hébì wèi zhè diǎn xiǎoshì shēngqì ne?", "Яах гэж ийм жижиг зүйлд уурлаж байна?"),
      ex("我哪儿知道他去了哪里？", "Wǒ nǎr zhīdào tā qù le nǎlǐ?", "Би түүнийг хаашаа явсныг яаж мэдэх вэ?"),
      ex("你不是说你不喜欢吃辣的吗？", "Nǐ bú shì shuō nǐ bù xǐhuan chī là de ma?", "Чи халуун ногоотой хоолонд дургүй гэсэн биш үү?"),
    ],
    quiz: quiz([
      Q("q1", "何必 means…", "何必 гэдэг нь…", [bi("why bother", "яах гэж"), bi("must", "заавал"), bi("because", "учир нь"), bi("although", "гэхдээ")], 0),
      Q("q2", "Which is a rhetorical question?", "Аль нь риторик асуулт вэ?", ["难道你不知道吗？", "你叫什么名字？", "几点了？", "他是谁？"], 0),
      Q("q3", "我哪儿知道？ means…", "我哪儿知道？ гэдэг нь…", [bi("How would I know?", "Би яаж мэдэх вэ?"), bi("Where is he?", "Тэр хаана байна?"), bi("I know where.", "Би хаана гэдгийг мэднэ."), bi("I know him.", "Би түүнийг мэднэ.")], 0),
      Q("q4", "A gentle reminder is…", "Зөөлөн сануулга нь…", ["你不是说…吗？", "难道…吗？", "何必…", "怎么能…"], 0),
    ]),
  },
);

const dialogueDebate = lesson(
  "b2x-dialogue-debate",
  bi("Dialogue: studying abroad or at home?", "Харилцан яриа: гадаадад уу, дотоодод уу?"),
  bi("A friendly debate that uses all the opinion phrases from this module.", "Энэ модулийн бүх хэллэгийг хэрэглэсэн нөхөрсөг маргаан."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "明明：在我看来，出国留学比在国内学习好得多。\n玲玲：就学习环境而言，也许是这样。不过，难道在国内就学不好吗？\n明明：不是学不好，而是在国外你不得不每天用外语，进步更快。\n玲玲：可是费用太高了，何必花那么多钱呢？\n明明：即使贵一点儿，我也觉得值得，因为这是一次难得的经历。\n玲玲：你说得有道理。不过哪怕你出国了，最后还是要回来工作。\n明明：对，所以无论如何，我都要先学好语言。总的来说，我们俩的目标是一样的。\n\nMíngming: Zài wǒ kàn lái, chūguó liúxué bǐ zài guónèi xuéxí hǎo de duō.\nLínglíng: Jiù xuéxí huánjìng ér yán, yěxǔ shì zhèyàng. Búguò, nándào zài guónèi jiù xué bù hǎo ma?\nMíngming: Bú shì xué bù hǎo, ér shì zài guówài nǐ bùdébù měi tiān yòng wàiyǔ, jìnbù gèng kuài.\nLínglíng: Kěshì fèiyòng tài gāo le, hébì huā nàme duō qián ne?\nMíngming: Jíshǐ guì yìdiǎnr, wǒ yě juéde zhíde, yīnwèi zhè shì yí cì nándé de jīnglì.\nLínglíng: Nǐ shuō de yǒu dàolǐ. Búguò nǎpà nǐ chūguó le, zuìhòu háishi yào huílái gōngzuò.\nMíngming: Duì, suǒyǐ wúlùn rúhé, wǒ dōu yào xiān xué hǎo yǔyán. Zǒng de lái shuō, wǒmen liǎ de mùbiāo shì yíyàng de.",
          "Мин-мин: Миний бодлоор гадаадад сурах нь дотоодод сурахаас хавьгүй дээр.\nЛин-лин: Сурах орчны хувьд тийм байж магадгүй. Гэхдээ дотоодод сурч чадахгүй гэж үү?\nМин-мин: Сурч чадахгүй гэсэн үг биш, харин гадаадад өдөр бүр гадаад хэлээр ярихаас аргагүй болдог тул хурдан ахидаг.\nЛин-лин: Гэхдээ зардал хэт өндөр, яах гэж тийм их мөнгө үрэх билээ?\nМин-мин: Жаахан үнэтэй ч гэсэн надад үнэ цэнэтэй санагддаг, учир нь энэ бол олдохгүй туршлага.\nЛин-лин: Чиний зөв. Гэхдээ чи гадаадад гарсан ч эцэст нь буцаж ирж ажиллах болно.\nМин-мин: Тийм, тиймээс ямар ч байсан би хэлээ сайн сурах ёстой. Ерөнхийд нь хэлбэл бидний зорилго нэг.",
        ),
      ),
      text(
        bi("Language points", "Хэлний онцлог"),
        bi(
          "Count the tools used: 在我看来, 就…而言, 难道…吗, 何必, 即使…也, 哪怕, 无论如何, 总的来说. Also note 不是…而是… (not … but …) and 不得不 (cannot help but, have to) from earlier in the course. Try to write your own two-minute debate about another topic, such as city or village life.",
          "Хэрэглэсэн хэрэгслийг тоол: 在我看来, 就…而言, 难道…吗, 何必, 即使…也, 哪怕, 无论如何, 总的来说. Мөн 不是…而是… (… биш харин …), 不得不 (аргагүй, заавал) гэсэн өмнө үзсэн бүтцийг анхаар. Хот, хөдөөгийн амьдрал зэрэг өөр сэдвээр өөрийн хоёр минутын маргааныг бичиж үз.",
        ),
      ),
    ],
    vocabulary: [
      w("留学", "liúxué", "to study abroad", "гадаадад суралцах"),
      w("国内", "guónèi", "domestic, at home", "дотоод, эх орон"),
      w("费用", "fèiyòng", "cost, expenses", "зардал"),
      w("值得", "zhídé", "to be worth it", "үнэ цэнэтэй"),
      w("难得", "nándé", "rare, hard to get", "олдох ховор"),
      w("进步", "jìnbù", "progress", "ахиц"),
      w("环境", "huánjìng", "environment, setting", "орчин"),
      w("不是…而是…", "bú shì…ér shì…", "not … but …", "… биш харин …"),
    ],
    examples: [
      ex("在我看来，出国留学更有挑战。", "Zài wǒ kàn lái, chūguó liúxué gèng yǒu tiǎozhàn.", "Миний бодлоор гадаадад сурах нь илүү сорилттой."),
      ex("难道在国内就学不好吗？", "Nándào zài guónèi jiù xué bù hǎo ma?", "Дотоодод сурч чадахгүй гэж үү?"),
      ex("即使贵一点儿，我也觉得值得。", "Jíshǐ guì yìdiǎnr, wǒ yě juéde zhíde.", "Жаахан үнэтэй ч надад үнэ цэнэтэй санагддаг."),
      ex("不是学不好，而是进步比较慢。", "Bú shì xué bù hǎo, ér shì jìnbù bǐjiào màn.", "Сурч чадахгүй биш, харин ахиц харьцангуй удаан."),
    ],
    quiz: quiz([
      Q("q1", "Why does Mingming prefer studying abroad?", "Мин-мин яагаад гадаадад сурахыг илүүд үздэг вэ?", [bi("He has to use the language every day", "Өдөр бүр хэлээ хэрэглэх шаардлагатай"), bi("It's cheaper", "Хямд"), bi("His friends are there", "Найзууд нь тэнд"), bi("It's closer", "Ойрхон")], 0),
      Q("q2", "Lingling's main worry is…", "Лин-линий гол санаа зовоох зүйл нь…", [bi("the cost", "зардал"), bi("the food", "хоол"), bi("the weather", "цаг агаар"), bi("the teacher", "багш")], 0),
      Q("q3", "Which phrase shows determination?", "Аль хэллэг шийдэмгий байдлыг харуулах вэ?", ["无论如何", "也许", "可能", "好像"], 0),
      Q("q4", "不是…而是… means…", "不是…而是… гэдэг нь…", [bi("not … but rather …", "… биш харин …"), bi("both … and …", "… ч, … ч"), bi("if … then …", "хэрэв … бол …"), bi("although … still …", "… ч гэсэн …")], 0),
    ]),
  },
);

/* ───────────── Module 10: Review and assessment ───────────── */

const reviewConnectors = lesson(
  "b2x-review-conditions-and-concessions",
  bi("Review 1: conditions, necessity and concession", "Давтлага 1: нөхцөл, шаардлага, нөхцөлт зөвшөөрөл"),
  bi("只要…就, 只有…才, 不得不, 难免, 何况, 甚至, 即使…也 side by side.", "只要…就, 只有…才, 不得不, 难免, 何况, 甚至, 即使…也-г зэрэгцүүлэн давтах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Condition: sufficient vs necessary", "Нөхцөл: хангалттай ба зайлшгүй"),
        bi(
          "只要…就… (as long as … then …): a sufficient condition. 只要你努力，就能成功 (As long as you work hard, you will succeed). 只有…才… (only if … then …): a necessary condition. 只有努力，才能成功 (Only by working hard can you succeed). Contrast: 只要 is easy (one thing is enough); 只有 is strict (nothing else will do). 不得不 (have no choice but to): 下雨了，我们不得不取消活动. 难免 (hard to avoid): 刚开始学，难免会出错. 何况 (let alone, moreover): 大人都觉得难，何况孩子呢？ 甚至 (even): 他忙得甚至忘了吃饭.",
          "只要…就… (зөвхөн … бол …): хангалттай нөхцөл. 只要你努力，就能成功 (Хичээвэл амжилтад хүрнэ). 只有…才… (зөвхөн … бол л …): зайлшгүй нөхцөл. 只有努力，才能成功 (Зөвхөн хичээж байж амжилтад хүрнэ). Ялгаа: 只要 нь хөнгөн (нэг зүйл хангалттай); 只有 нь хатуу (өөр юу ч хүрэлцэхгүй). 不得不 (аргагүй): 下雨了，我们不得不取消活动 (Бороо орсон тул бид арга хэмжээгээ цуцлахаас аргагүй боллоо). 难免 (зайлшгүй): 刚开始学，难免会出错 (Сая сурч байгаа хүн алдах нь зайлшгүй). 何况 (бүр ч): 大人都觉得难，何况孩子呢？ (Том хүн хүртэл хэцүү гэж үздэг, хүүхдийн тухай яриад ч хэрэггүй). 甚至 (бүр): 他忙得甚至忘了吃饭 (Тэр завгүйдээ хоол идэхээ ч мартсан).",
        ),
      ),
      text(
        bi("Putting concession in context", "Нөхцөлт зөвшөөрлийг орчинд нь ойлгох"),
        bi(
          "Compare: 只要…就 gives a promise; 即使…也 gives a firm decision in spite of difficulty: 即使下雨，我们也去. 何况 adds an extra reason: 这个办法很贵，何况效果也不好. Use 难免 for natural, expected mistakes, and 不得不 for outside pressure, not for free choice.",
          "Харьцуул: 只要…就 амлалт өгнө; 即使…也 бэрхшээл ч шийдвэрээ өөрчлөхгүй гэдгийг заана: 即使下雨，我们也去. 何况 нь нэмэлт шалтгаан оруулдаг: 这个办法很贵，何况效果也不好 (Энэ арга үнэтэй, бас үр дүн нь ч муу). 难免-ийг байгалийн, хүлээгдэж буй алдаанд, 不得不-г гаднаас ирсэн дарамтад хэрэглэ, сайн дураар сонгосон зүйлд биш.",
        ),
      ),
    ],
    vocabulary: [
      w("只要…就…", "zhǐyào…jiù…", "as long as … then …", "зөвхөн … бол …"),
      w("只有…才…", "zhǐyǒu…cái…", "only if … then …", "зөвхөн … бол л …"),
      w("不得不", "bùdébù", "have no choice but to", "аргагүй"),
      w("难免", "nánmiǎn", "hard to avoid", "зайлшгүй"),
      w("何况", "hékuàng", "let alone; moreover", "бүр ч"),
      w("甚至", "shènzhì", "even, to the point that", "бүр, тэр ч байтугай"),
      w("取消", "qǔxiāo", "to cancel", "цуцлах"),
      w("效果", "xiàoguǒ", "effect, result", "үр дүн"),
    ],
    examples: [
      ex("只要你努力，就一定能通过考试。", "Zhǐyào nǐ nǔlì, jiù yídìng néng tōngguò kǎoshì.", "Хичээвэл шалгалтад заавал тэнцэнэ."),
      ex("只有多听多说，才能说好中文。", "Zhǐyǒu duō tīng duō shuō, cái néng shuō hǎo Zhōngwén.", "Олон сонсож, олон ярьж байж л хятад хэлээр сайн ярина."),
      ex("路被堵住了，我们不得不走另一条路。", "Lù bèi dǔ zhù le, wǒmen bùdébù zǒu lìng yì tiáo lù.", "Зам хаагдсан тул бид өөр замаар явахаас аргагүй боллоо."),
      ex("大人都觉得难，何况孩子呢？", "Dàrén dōu juéde nán, hékuàng háizi ne?", "Том хүн хүртэл хэцүү гэдэг, хүүхдийн тухай яриад хэрэггүй."),
    ],
    quiz: quiz([
      Q("q1", "“Only if you practise can you improve.”", "“Дадлага хийж байж л сайжирна.”", ["只有多练习，才能进步。", "只要多练习，才能进步。", "只有多练习，就能进步。", "只要多练习，也能进步。"], 0),
      Q("q2", "“Mistakes are hard to avoid at the beginning.”", "“Эхэндээ алдах нь зайлшгүй.”", ["刚开始难免会出错。", "刚开始不得不出错。", "刚开始何况出错。", "刚开始甚至出错。"], 0),
      Q("q3", "Which word means “let alone / moreover”?", "Аль үг “бүр ч” гэсэн утгатай вэ?", ["何况", "难免", "甚至", "不得不"], 0),
      Q("q4", "不得不 is for…", "不得不 нь…", [bi("outside pressure", "гадны дарамт"), bi("free choice", "сайн дурын сонголт"), bi("wishes", "хүсэл"), bi("questions", "асуулт")], 0),
    ]),
  },
);

const reviewComplements = lesson(
  "b2x-review-complements-and-cause",
  bi("Review 2: complements, cause, contrast", "Давтлага 2: нэмэлт, шалтгаан, эсрэгцэл"),
  bi("Directional complements, 随着/由于/以便/从而/之所以, 反而/与其…不如/宁可.", "Чиглэлийн нэмэлт, 随着/由于/以便/从而/之所以, 反而/与其…不如/宁可."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Directional complements and cause words", "Чиглэлийн нэмэлт ба шалтгааны үг"),
        bi(
          "Extended directional complements add a figurative meaning: 想起来 (recall), 说下去 (continue speaking), 坚持下去 (keep going), 看出来 (see through, notice), 活下来 (survive), 热闹起来 (become lively). Cause and purpose words: 随着 (as … develops), 由于 (because of), 以便 (so that, in order to), 从而 (thereby), 之所以…是因为… (the reason why … is that …): 他之所以成功，是因为他从不放弃. Place 随着 at the start of a sentence, followed by a noun phrase: 随着经济的发展，生活水平提高了。",
          "Өргөтгөсөн чиглэлийн нэмэлт зүйрлэсэн утга нэмдэг: 想起来 (санах), 说下去 (үргэлжлүүлэн ярих), 坚持下去 (үргэлжлүүлэн тэсвэрлэх), 看出来 (анзаарах), 活下来 (амьд үлдэх), 热闹起来 (шуугиантай болох). Шалтгаан, зорилгын үг: 随着 (-тай хамт), 由于 (учир нь), 以便 (-ын тулд), 从而 (улмаар), 之所以…是因为… (яагаад гэвэл): 他之所以成功，是因为他从不放弃 (Тэр амжилттай байгаагийн учир нь хэзээ ч бууж өгдөггүй). 随着-г өгүүлбэрийн эхэнд нэр үгийн хэллэгтэй хамт тавина: 随着经济的发展，生活水平提高了。",
        ),
      ),
      text(
        bi("Contrast words", "Эсрэгцлийн үгс"),
        bi(
          "反而 (on the contrary, instead): 吃了药，他反而更难受了 (After the medicine he felt worse instead). 与其…不如… (rather than … better …): 与其在家玩手机，不如出去走走. 宁可…也不… (would rather … than …): 他宁可走路，也不坐那辆拥挤的公交车. Pay attention to the preferred part: after 不如 and after 宁可 comes what the speaker prefers (in 宁可, the first part is preferred).",
          "反而 (эсрэгээрээ): 吃了药，他反而更难受了 (Эм уусны дараа тэр эсрэгээрээ улам муу болсон). 与其…不如… (… хийхээс …-ыг илүүд үзнэ): 与其在家玩手机，不如出去走走 (Гэртээ утас сэлгэхээс гадуур алхсан нь дээр). 宁可…也不… (… хийсэн ч … хийхгүй): 他宁可走路，也不坐那辆拥挤的公交车 (Тэр алхсан ч тэр бөөгнөрсөн автобусанд суухгүй). Аль нь илүүд үзэгдсэнийг анхаар: 不如-ийн дараа ба 宁可-ийн өмнөх хэсэг нь хүссэн сонголт.",
        ),
      ),
    ],
    vocabulary: [
      w("想起来", "xiǎng qǐlai", "to recall", "санах"),
      w("坚持下去", "jiānchí xiàqu", "to keep going", "үргэлжлүүлэн тэсвэрлэх"),
      w("看出来", "kàn chūlai", "to notice, see", "анзаарах"),
      w("随着", "suízhe", "along with, as", "-тай хамт, -ын дагуу"),
      w("以便", "yǐbiàn", "so that", "-ын тулд"),
      w("从而", "cóng'ér", "thereby", "улмаар"),
      w("反而", "fǎn'ér", "instead, on the contrary", "эсрэгээрээ"),
      w("宁可", "nìngkě", "would rather", "…-аас илүүтэй"),
      w("与其…不如…", "yǔqí…bùrú…", "rather than … better …", "…-аас …"),
    ],
    examples: [
      ex("我想起来了，那本书在桌子上。", "Wǒ xiǎng qǐlai le, nà běn shū zài zhuōzi shang.", "Санаж байна, тэр ном ширээн дээр байна."),
      ex("随着科技的发展，我们的生活越来越方便。", "Suízhe kējì de fāzhǎn, wǒmen de shēnghuó yuèláiyuè fāngbiàn.", "Технологи хөгжихийн хэрээр бидний амьдрал улам тохь тухтай болж байна."),
      ex("他之所以迟到，是因为路上堵车。", "Tā zhī suǒyǐ chídào, shì yīnwèi lùshang dǔchē.", "Тэр хоцорсон учир нь замд түгжрэл байсан."),
      ex("与其抱怨，不如想办法解决。", "Yǔqí bàoyuàn, bùrú xiǎng bànfǎ jiějué.", "Гомдоллохоос шийдлийг нь хайсан нь дээр."),
    ],
    quiz: quiz([
      Q("q1", "“He felt even worse instead.”", "“Тэр эсрэгээрээ улам муу болсон.”", ["他反而更难受了。", "他反正更难受了。", "他何况更难受了。", "他甚至更难受了不。"], 0),
      Q("q2", "之所以 is usually paired with…", "之所以 ихэвчлэн юутай хослох вэ?", ["是因为", "所以", "但是", "就"], 0),
      Q("q3", "与其…不如… means…", "与其…不如… гэдэг нь…", [bi("rather than …, better to …", "… хийхээс … нь дээр"), bi("because … so …", "учир нь … тиймээс …"), bi("although … but …", "… ч гэсэн …"), bi("if … then …", "хэрэв … бол …")], 0),
      Q("q4", "“Keep going!” is…", "“Үргэлжлүүл!” нь…", ["坚持下去！", "坚持起去！", "坚持上来！", "坚持出来！"], 0),
    ]),
  },
);

const essayWriting = lesson(
  "b2x-essay-writing-hsk",
  bi("Writing an essay (HSK style)", "Эсээ бичих (HSK хэв маяг)"),
  bi("A four-part structure and linking words for a 300-character essay.", "300 иероглифтэй эсээний дөрвөн хэсэгтэй бүтэц ба холбоос үгс."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Four-paragraph structure", "Дөрвөн догол мөрийн бүтэц"),
        bi(
          "HSK 5 asks for a short essay (about 80 characters from pictures or 100 on a topic; many teachers practise 300 characters). A clear structure matters more than long sentences:\n\n1) 开头 (introduction): state the topic and your view: 随着…的发展，…越来越…。 在我看来，…。\n2) 理由一: 首先，…。 例如，…。\n3) 理由二: 其次，…。 此外，… (or a contrast: 当然，…也有不足)。\n4) 结尾: 总的来说，…。 因此，我们应该…。\n\nMake each paragraph about 70–80 characters and keep one idea per paragraph.",
          "HSK 5 нь богино эсээ шаарддаг (зургаар ойролцоогоор 80, сэдвээр 100 орчим иероглиф; олон багш 300 иероглифээр дадлагажуулдаг). Урт өгүүлбэрээс илүү ойлгомжтой бүтэц чухал:\n\n1) 开头 (оршил): сэдвээ, үзэл бодлоо хэл: 随着…的发展，…越来越…。 在我看来，…。\n2) 理由一 (эхний үндэслэл): 首先，…。 例如，…。\n3) 理由二 (хоёр дахь үндэслэл): 其次，…。 此外，… (эсвэл эсрэг тал: 当然，…也有不足)。\n4) 结尾 (төгсгөл): 总的来说，…。 因此，我们应该…。\n\nДогол мөр бүр 70–80 орчим иероглифтэй, нэг догол мөр нэг санаатай байг.",
        ),
      ),
      text(
        bi("Sample and checklist", "Жишээ ба шалгах хуудас"),
        bi(
          "Sample: 随着网络的发展，网上购物越来越普遍。在我看来，网上购物利大于弊。首先，它很方便，不出门就能买到东西。其次，价格往往更便宜。当然，网购也有问题，比如质量不一定可靠。总的来说，只要我们小心选择，网购就会给生活带来很多好处。\n\nChecklist: ① Did you answer the question? ② Do you have 首先/其次/总的来说? ③ Are characters correct (try not to use pinyin)? ④ Did you use at least three structures from B2 (只要…就, 随着, 即使…也, 对…造成影响)? ⑤ Check 的/得/地, measure words and punctuation (，。).",
          "Жишээ: 随着网络的发展，网上购物越来越普遍。在我看来，网上购物利大于弊。首先，它很方便，不出门就能买到东西。其次，价格往往更便宜。当然，网购也有问题，比如质量不一定可靠。总的来说，只要我们小心选择，网购就会给生活带来很多好处。 (Онлайн худалдаа ихсэх тусам түгээмэл болж байна. Миний бодлоор ашиг нь хор нөлөөнөөс илүү…)\n\nШалгах хуудас: ① Асуултад хариулсан уу? ② 首先/其次/总的来说 байна уу? ③ Иероглифүүд зөв үү (пиньинь хэрэглэхгүй)? ④ B2-ын дор хаяж гурван бүтэц (只要…就, 随着, 即使…也, 对…造成影响) ашигласан уу? ⑤ 的/得/地, хэмжигдэхүүний үг, цэг тэмдэг (，。) шалга.",
        ),
      ),
    ],
    vocabulary: [
      w("开头", "kāitóu", "beginning, introduction", "эхлэл, оршил"),
      w("结尾", "jiéwěi", "ending, conclusion", "төгсгөл"),
      w("理由", "lǐyóu", "reason", "шалтгаан, үндэслэл"),
      w("例如", "lìrú", "for example", "жишээлбэл"),
      w("普遍", "pǔbiàn", "common, widespread", "өргөн дэлгэрсэн"),
      w("利大于弊", "lì dàyú bì", "advantages outweigh disadvantages", "ашиг нь хор нөлөөнөөс илүү"),
      w("不足", "bùzú", "shortcoming", "дутагдал"),
      w("因此", "yīncǐ", "therefore", "иймээс"),
    ],
    examples: [
      ex("随着网络的发展，网上购物越来越普遍。", "Suízhe wǎngluò de fāzhǎn, wǎngshàng gòuwù yuèláiyuè pǔbiàn.", "Интернет хөгжихийн хэрээр онлайн худалдаа улам түгээмэл болж байна."),
      ex("首先，它很方便；其次，价格更便宜。", "Shǒuxiān, tā hěn fāngbiàn; qícì, jiàgé gèng piányi.", "Нэгдүгээрт тохиромжтой, хоёрдугаарт үнэ хямд."),
      ex("当然，这种方法也有不足。", "Dāngrán, zhè zhǒng fāngfǎ yě yǒu bùzú.", "Мэдээж энэ аргад дутагдал ч бий."),
      ex("因此，我们应该合理使用网络。", "Yīncǐ, wǒmen yīnggāi hélǐ shǐyòng wǎngluò.", "Иймээс бид интернетийг зохистой ашиглах хэрэгтэй."),
    ],
    quiz: quiz([
      Q("q1", "Which words introduce the second reason?", "Хоёр дахь үндэслэлийг аль үг эхлүүлэх вэ?", ["其次", "总之", "首先", "因此"], 0),
      Q("q2", "A good conclusion starts with…", "Сайн төгсгөл ямар үгээр эхлэх вэ?", ["总的来说", "首先", "例如", "比如说"], 0),
      Q("q3", "How many ideas per paragraph?", "Нэг догол мөрөнд хэдэн санаа байх вэ?", [bi("one", "нэг"), bi("five", "тав"), bi("none", "тэг"), bi("as many as possible", "аль болох олон")], 0),
      Q("q4", "利大于弊 means…", "利大于弊 гэдэг нь…", [bi("advantages outweigh disadvantages", "ашиг нь хор нөлөөнөөс илүү"), bi("disadvantages are bigger", "хор нөлөө нь илүү"), bi("equal", "тэнцүү"), bi("no benefit", "ашиггүй")], 0),
    ]),
  },
);

const speakingPractice = lesson(
  "b2x-speaking-practice",
  bi("Speaking practice: a two-minute talk", "Ярианы дадлага: хоёр минутын илтгэл"),
  bi("Plan, give and answer questions on a talk, with useful fillers and repair phrases.", "Илтгэлээ төлөвлөх, хэлэх, асуултад хариулах; хэрэгтэй холбоос ба засах хэллэг."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Plan in 30 seconds", "30 секундэд төлөвлө"),
        bi(
          "HSKK (the speaking test) rewards clear structure and natural flow. Use a 1-2-3 plan: one opinion, two reasons, three seconds of example. Start: 今天我想谈谈…。 在我看来，…。 Reasons: 首先…，其次…。 Close: 总的来说，…。 谢谢大家。 Keep the speed steady; a short pause is better than 嗯 repeated five times.",
          "HSKK (ярианы шалгалт) ойлгомжтой бүтэц, байгалийн урсгалыг үнэлдэг. 1-2-3 төлөвлөгөө хэрэглэ: нэг үзэл бодол, хоёр шалтгаан, нэг жишээ. Эхлэх: 今天我想谈谈… (Өнөөдөр би … тухай ярья). 在我看来，…. Шалтгаан: 首先…，其次…. Төгсгөл: 总的来说，…. 谢谢大家 (Баярлалаа). Хурдаа тогтвортой байлга; “嗯”-ийг тав давтахаас богино түр зогсолт дээр.",
        ),
      ),
      text(
        bi("Fillers, repair, and asking for help", "Дүүргэгч, засах, тусламж хүсэх"),
        bi(
          "Natural fillers: 这个嘛…, 怎么说呢…, 也就是说… (in other words), 比方说… (for instance). Repair: 我的意思是… (what I mean is…), 不好意思，我再说一遍。 If you forget a word: 就是那个…, 一种…的东西 (a kind of thing that …). Ask: 您能再说一遍吗？ 请说得慢一点儿。 Practise out loud with a timer, record yourself and compare tones with a model.",
          "Байгалийн дүүргэгч: 这个嘛… (энэ нь…), 怎么说呢… (яаж хэлэх вэ дээ…), 也就是说… (өөрөөр хэлбэл…), 比方说… (жишээ нь…). Засах: 我的意思是… (миний хэлэх гэсэн нь…), 不好意思，我再说一遍 (Уучлаарай, дахин хэлье). Үгээ мартвал: 就是那个… (тэр нэг…), 一种…的东西 (… төрлийн зүйл). Асуух: 您能再说一遍吗？ (Дахин хэлж өгнө үү?) 请说得慢一点儿 (Жаахан удаан хэлээрэй). Таймертай чангаар дадлага хий, өөрийгөө бичиж аваад аялгыг үлгэр жишээтэй харьцуул.",
        ),
      ),
    ],
    vocabulary: [
      w("谈谈", "tántan", "to talk about", "ярилцах, тухай ярих"),
      w("也就是说", "yě jiù shì shuō", "in other words", "өөрөөр хэлбэл"),
      w("比方说", "bǐfang shuō", "for instance", "жишээ нь"),
      w("我的意思是", "wǒ de yìsi shì", "what I mean is", "миний хэлэх гэсэн нь"),
      w("怎么说呢", "zěnme shuō ne", "how shall I put it", "яаж хэлэх вэ дээ"),
      w("停顿", "tíngdùn", "pause", "түр зогсолт"),
      w("语速", "yǔsù", "speaking speed", "ярианы хурд"),
      w("录音", "lùyīn", "recording", "бичлэг"),
    ],
    examples: [
      ex("今天我想谈谈网络对生活的影响。", "Jīntiān wǒ xiǎng tántan wǎngluò duì shēnghuó de yǐngxiǎng.", "Өнөөдөр би интернетийн амьдралд үзүүлэх нөлөөний тухай ярья."),
      ex("也就是说，我们要合理使用手机。", "Yě jiù shì shuō, wǒmen yào hélǐ shǐyòng shǒujī.", "Өөрөөр хэлбэл бид утсаа зохистой хэрэглэх ёстой."),
      ex("不好意思，我的意思是学习不能半途而废。", "Bù hǎoyìsi, wǒ de yìsi shì xuéxí bù néng bàn tú ér fèi.", "Уучлаарай, миний хэлэх гэсэн нь суралцахдаа дундуур нь орхиж болохгүй."),
      ex("请说得慢一点儿，我没听清楚。", "Qǐng shuō de màn yìdiǎnr, wǒ méi tīng qīngchu.", "Жаахан удаан хэлээрэй, би тод сонсоогүй."),
    ],
    quiz: quiz([
      Q("q1", "“In other words” is…", "“Өөрөөр хэлбэл” нь…", ["也就是说", "比方说", "怎么说呢", "总之"], 0),
      Q("q2", "To ask someone to repeat, say…", "Дахин хэлүүлэхэд…", ["您能再说一遍吗？", "你叫什么？", "我不想说。", "谢谢大家。"], 0),
      Q("q3", "The 1-2-3 plan means…", "1-2-3 төлөвлөгөө гэдэг нь…", [bi("1 opinion, 2 reasons, 1 example", "1 үзэл бодол, 2 шалтгаан, 1 жишээ"), bi("3 opinions", "3 үзэл бодол"), bi("1 reason only", "зөвхөн 1 шалтгаан"), bi("no plan", "төлөвлөгөөгүй")], 0),
      Q("q4", "“Sorry, what I mean is …”", "“Уучлаарай, миний хэлэх гэсэн нь …”", ["不好意思，我的意思是…", "你的意思是…吗", "他的意思不是", "我不意思是"], 0),
    ]),
  },
);

const assessment = lesson(
  "b2-assessment",
  bi("B2 assessment", "B2 түвшний үнэлгээ"),
  bi("Ten questions that check the main B2 grammar, written style and debate language.", "B2-ын үндсэн дүрэм, бичгийн хэв маяг, маргааны хэллэгийг шалгах арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("What this test covers", "Энэ шалгалт юуг хамарсан бэ"),
        bi(
          "The questions cover conditions (只要…就 / 只有…才), concession (即使…也), cause and effect (随着, 之所以, 对…造成影响), contrast (反而, 与其…不如), formal passives (受到, 遭到), causatives (使, 令, 让), written style (将, 已, 于, 之), opinions, rhetorical questions and idioms. Before you begin, look back at the review lessons and the essay checklist. Take your time, then read each explanation, especially for questions you missed.",
          "Асуултууд нөхцөл (只要…就 / 只有…才), нөхцөлт зөвшөөрөл (即使…也), шалтгаан-үр дагавар (随着, 之所以, 对…造成影响), эсрэгцэл (反而, 与其…不如), албан үйлдэгдэх (受到, 遭到), шалтгаант бүтэц (使, 令, 让), бичгийн хэв маяг (将, 已, 于, 之), үзэл бодол, риторик асуулт, 成语-ийг хамарна. Эхлэхийн өмнө давтлагын хичээл, эсээний шалгах хуудсыг эргэн хар. Яарахгүй хийж, дараа нь буруу хариулсан асуултынхаа тайлбарыг сайн унш.",
        ),
      ),
    ],
    vocabulary: [
      w("评估", "pínggū", "assessment, to evaluate", "үнэлгээ, үнэлэх"),
      w("掌握", "zhǎngwò", "to master", "эзэмших"),
      w("水平", "shuǐpíng", "level", "түвшин"),
      w("复习", "fùxí", "to review", "давтах"),
      w("提高", "tígāo", "to improve, raise", "дээшлүүлэх"),
      w("进步", "jìnbù", "progress", "ахиц"),
      w("目标", "mùbiāo", "goal", "зорилго"),
      w("祝贺", "zhùhè", "to congratulate", "баяр хүргэх"),
    ],
    examples: [
      ex("我已经掌握了B2的主要语法。", "Wǒ yǐjīng zhǎngwò le B2 de zhǔyào yǔfǎ.", "Би B2-ын үндсэн дүрмийг эзэмшсэн."),
      ex("只要坚持复习，水平就会提高。", "Zhǐyào jiānchí fùxí, shuǐpíng jiù huì tígāo.", "Тууштай давтвал түвшин дээшилнэ."),
      ex("祝贺你完成了B2的学习！", "Zhùhè nǐ wánchéng le B2 de xuéxí!", "B2-ын сургалтыг дуусгасанд баяр хүргэе!"),
      ex("下一步，我们要挑战C1。", "Xià yí bù, wǒmen yào tiǎozhàn C1.", "Дараагийн алхам нь C1-ийг сорих."),
    ],
    quiz: quiz(
      [
        Q("q1", "“Only if you review every day can you remember it.”", "“Өдөр бүр давтаж байж л санана.”", ["只有每天复习，才能记住。", "只要每天复习，才能记住。", "只有每天复习，就能记住。", "只要每天复习，不能记住。"], 0),
        Q("q2", "“Even if it's hard, I'll keep going.”", "“Хэцүү ч би үргэлжлүүлнэ.”", ["即使很难，我也会坚持。", "虽然很难，我也会坚持，就。", "即使很难，我就坚持不。", "即使很难，所以我坚持。"], 0),
        Q("q3", "Formal written style for “The meeting will be held tomorrow.”", "“Хурал маргааш болно.” албан бичгээр:", ["会议将于明天举行。", "会议要明天开了。", "会议在明天将要的。", "会议正在明天举行。"], 0),
        Q("q4", "“The forest was seriously damaged.”", "“Ой хүнд сүйтгэгдсэн.”", ["森林遭到了严重破坏。", "森林使严重破坏。", "森林让了严重破坏。", "森林把严重破坏了。"], 0),
        Q("q5", "Which sentence is a causative?", "Аль өгүүлбэр шалтгаант бүтэцтэй вэ?", ["这个消息令我很吃惊。", "我听到这个消息。", "消息被我听到了。", "我很吃惊地听。"], 0),
        Q("q6", "“He felt worse after taking the medicine instead.”", "“Эм уусны дараа тэр эсрэгээрээ улам муу болсон.”", ["吃了药，他反而更难受了。", "吃了药，他反正更难受。", "吃了药，他何必更难受。", "吃了药，他甚至更难受不。"], 0),
        Q("q7", "“Climate change has caused a great effect on herders.”", "“Уур амьсгалын өөрчлөлт малчдад их нөлөө учруулсан.”", ["气候变化对牧民造成了很大影响。", "气候变化给牧民受到影响。", "气候变化被牧民造成影响。", "气候变化使造成牧民影响。"], 0),
        Q("q8", "Which idiom means “give up halfway”?", "Аль хэлц “дундуур нь орхих” гэсэн утгатай вэ?", ["半途而废", "一举两得", "入乡随俗", "一心一意"], 0),
        Q("q9", "“Surely you don't think that's right?”", "“Чи үүнийг зөв гэж бодохгүй байгаа биз дээ?”", ["难道你认为这样对吗？", "难道你认为这样对。", "何必你认为这样对。", "难得你认为这样对吗。"], 0),
        Q("q10", "Which phrase ends an argument?", "Аль хэллэг аргументыг төгсгөх вэ?", ["总的来说，利大于弊。", "首先，我想说。", "比如说，有一次。", "在我看来，开始。"], 0),
      ],
      70,
    ),
  },
);

/* quiz answer positions are varied after the lessons are built (see below) */

export const chineseB2Part2: Module[] = [
  mod(6, "news-and-media", bi("News and media", "Мэдээ ба хэвлэл мэдээлэл"), bi("Written style (将, 已, 为, 于, 之), reading headlines, reporting verbs and a news reading.", "Бичгийн хэв маяг (将, 已, 为, 于, 之), гарчиг унших, мэдээлэх үйл үг, мэдээ унших."), [writtenJiangYi, writtenWeiYuZhi, readingHeadlines, reportingVerbs, readingNews]),
  mod(7, "environment-and-society", bi("Environment and society", "Байгаль орчин ба нийгэм"), bi("使/令/让 causatives, 受到/遭到 passives, 对…造成影响, social issues and a dialogue.", "使/令/让, 受到/遭到, 对…造成影响, нийгмийн асуудал, харилцан яриа."), [causatives, passiveShouDao, duiZaoChengYingxiang, socialProblems, dialogueEnvironment]),
  mod(8, "chinese-culture-and-history", bi("Chinese culture and history", "Хятадын соёл ба түүх"), bi("成语 basics and stories, 歇后语, comparing cultures with Mongolia and a reading.", "成语-ийн үндэс, түүхтэй 成语, 歇后语, Монгол-Хятад соёл харьцуулах, унших."), [chengyuIntro, chengyuStories, xiehouyu, cultureCompare, readingSteppe]),
  mod(9, "opinions-and-debate", bi("Opinions and debate", "Үзэл бодол ба маргаан"), bi("Opinion phrases, 即使…也, 哪怕, 无论如何, rhetorical questions and a debate.", "Үзэл бодлын хэллэг, 即使…也, 哪怕, 无论如何, риторик асуулт, маргаан."), [opinionPhrases, jishiYe, wulunRuhe, rhetorical, dialogueDebate]),
  mod(10, "b2-review-and-assessment", bi("B2 review and assessment", "B2 давтлага ба үнэлгээ"), bi("Review of the whole B2 grammar, an HSK-style essay, speaking practice and the final assessment.", "B2-ын бүх дүрмийн давтлага, HSK хэв маягийн эсээ, ярианы дадлага, эцсийн үнэлгээ."), [reviewConnectors, reviewComplements, essayWriting, speakingPractice, assessment]),
];
