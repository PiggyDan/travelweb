import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* Chinese (Mandarin) — A2, modules 2–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 2: Plans and the future ───────────── */

const future = lesson(
  "the-future",
  bi("要, 会, 打算: the future", "要, 会, 打算: ирээдүй цаг"),
  bi("Talk about tomorrow, next month and next year.", "Маргааш, ирэх сар, ирэх жилийн тухай ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("No future tense, just a time word and a helper", "Ирээдүй цаг байхгүй: цагийн үг + туслах үг"),
        bi(
          "Chinese verbs don't change for the future either. Put a future time word before the verb: 明天 tomorrow, 后天 the day after tomorrow, 下个星期 next week, 下个月 next month, 明年 next year.\n\nThen add a helper before the verb:\n• 要 (yào) — “going to”, a plan that is fairly certain: 我明天要去北京 (I'm going to Beijing tomorrow).\n• 会 (huì) — “will”, a prediction: 明天会下雨 (It will rain tomorrow).\n• 打算 (dǎsuàn) — “plan to”: 明年我打算去中国 (Next year I plan to go to China).",
          "Хятад үйл үг ирээдүй цагт ч өөрчлөгддөггүй. Үйл үгийн өмнө ирээдүйн цагийн үг тавина: 明天 маргааш, 后天 нөгөөдөр, 下个星期 ирэх долоо хоног, 下个月 ирэх сар, 明年 ирэх жил.\n\nДараа нь үйл үгийн өмнө туслах үг нэмнэ:\n• 要 (yào) — “…-на, …-хаар байгаа”, бараг тодорхой төлөвлөгөө: 我明天要去北京 (Би маргааш Бээжин явна).\n• 会 (huì) — “…-х байх”, таамаг: 明天会下雨 (Маргааш бороо орох байх).\n• 打算 (dǎsuàn) — “…-хаар төлөвлөж байна”: 明年我打算去中国 (Ирэх жил би Хятад явахаар төлөвлөж байна).",
        ),
      ),
      text(
        bi("Negatives and questions", "Үгүйсгэл ба асуулт"),
        bi(
          "不会 = won't (prediction): 他不会来 (He won't come). For a plan, say 不打算 or 不去: 我明天不去 (I'm not going tomorrow). Note: 不要 means “don't!”, not “won't”.\n\nAsk with 吗 or a question word: 你明天要做什么？ (What are you going to do tomorrow?)",
          "不会 = “…-хгүй байх” (таамаг): 他不会来 (Тэр ирэхгүй байх). Төлөвлөгөөнд 不打算 эсвэл 不去 гэнэ: 我明天不去 (Би маргааш явахгүй). Анхаар: 不要 нь “битгий …” гэсэн утгатай.\n\n吗 эсвэл асуух үгээр асууна: 你明天要做什么？ (Чи маргааш юу хийх вэ?)",
        ),
      ),
      note(bi("下 = next, 上 = last: 下个月 next month, 上个月 last month. But “next year” is 明年 and “last year” is 去年.", "下 = дараагийн, 上 = өмнөх: 下个月 ирэх сар, 上个月 өнгөрсөн сар. Харин “ирэх жил” нь 明年, “өнгөрсөн жил” нь 去年.")),
    ],
    vocabulary: [
      w("明天", "míngtiān", "tomorrow", "маргааш"),
      w("后天", "hòutiān", "the day after tomorrow", "нөгөөдөр"),
      w("下个星期", "xià ge xīngqī", "next week", "ирэх долоо хоног"),
      w("下个月", "xià ge yuè", "next month", "ирэх сар"),
      w("明年", "míngnián", "next year", "ирэх жил"),
      w("要", "yào", "going to, will (plan)", "…-на (төлөвлөгөө)"),
      w("会", "huì", "will (prediction)", "…-х байх (таамаг)"),
      w("打算", "dǎsuàn", "to plan to", "төлөвлөх, бодох"),
      w("下雨", "xià yǔ", "to rain", "бороо орох"),
    ],
    examples: [
      ex("我明天要去学校。", "Wǒ míngtiān yào qù xuéxiào.", "Би маргааш сургууль руу явна."),
      ex("明天会下雨。", "Míngtiān huì xià yǔ.", "Маргааш бороо орох байх."),
      ex("明年我打算去中国。", "Míngnián wǒ dǎsuàn qù Zhōngguó.", "Ирэх жил би Хятад явахаар төлөвлөж байна."),
      ex("你下个月要做什么？", "Nǐ xià ge yuè yào zuò shénme?", "Чи ирэх сард юу хийх вэ?"),
      ex("他今天不会来。", "Tā jīntiān bú huì lái.", "Тэр өнөөдөр ирэхгүй байх."),
    ],
    quiz: quiz([
      q("q1", bi("“Ирэх жил” in Chinese is…", "“Ирэх жил” хятадаар…"), [bi("去年", "去年"), bi("下个年", "下个年"), bi("明年", "明年")], 2),
      q("q2", bi("Which helper is a prediction (“it will…”)?", "Аль туслах үг таамаг илэрхийлдэг вэ?"), [bi("会", "会"), bi("打算", "打算"), bi("了", "了")], 0),
      q("q3", bi("“I plan to go to China” is…", "“Би Хятад явахаар төлөвлөж байна” нь…"), [bi("我去了中国。", "我去了中国。"), bi("我打算去中国。", "我打算去中国。"), bi("我去过中国。", "我去过中国。")], 1),
      q("q4", bi("不要 means…", "不要 нь ямар утгатай вэ?"), [bi("won't (prediction)", "…-хгүй байх"), bi("didn't", "…-аагүй"), bi("don't!", "битгий!")], 2),
    ]),
  },
);

const wouldLike = lesson(
  "i-would-like",
  bi("想: I'd like to…", "想: Би …-маар байна"),
  bi("Say politely what you want with 想 and 想要.", "想, 想要-аар хүслээ эелдгээр хэлэх."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("想 + verb", "想 + үйл үг"),
        bi(
          "想 (xiǎng) before a verb means “would like to, want to”: 我想喝咖啡 (I'd like to drink coffee). 我想休息一下 (I'd like to rest a bit). Negative: 不想: 我不想去 (I don't want to go).\n\nBefore a noun, use 想要: 我想要一杯水 (I'd like a glass of water).",
          "Үйл үгийн өмнөх 想 (xiǎng) нь “…-маар байна, …-хыг хүсэж байна” гэсэн утгатай: 我想喝咖啡 (Би кофе уумаар байна). 我想休息一下 (Би жаахан амармаар байна). Үгүйсгэл: 不想: 我不想去 (Би явмааргүй байна).\n\nНэр үгийн өмнө 想要 хэрэглэнэ: 我想要一杯水 (Надад нэг аяга ус өгөөч / Би нэг аяга ус авмаар байна).",
        ),
      ),
      text(
        bi("想 or 要?", "想 үү, 要 юу?"),
        bi(
          "要 is more direct: “I want / I'll have”. In shops and restaurants 我要一杯茶 (I'll have a cup of tea) is normal and not rude. 想 is softer, like “I'd like”. To ask: 你想吃什么？ (What would you like to eat?) 你要什么？ (What will you have?)",
          "要 нь илүү шууд: “авна, хүсэж байна”. Дэлгүүр, ресторанд 我要一杯茶 (Би нэг аяга цай авъя) гэх нь хэвийн, бүдүүлэг биш. 想 нь зөөлөн, “…-маар байна” гэсэн өнгөтэй. Асуухдаа: 你想吃什么？ (Чи юу идмээр байна?) 你要什么？ (Чи юу авах вэ?)",
        ),
      ),
      note(bi("想 also means “to miss” someone: 我想妈妈 (I miss my mum). Context makes it clear.", "想 нь бас “санах” гэсэн утгатай: 我想妈妈 (Би ээжийгээ санаж байна). Утгыг нөхцөл байдлаас нь мэднэ.")),
    ],
    vocabulary: [
      w("想", "xiǎng", "would like to; to miss", "…-маар байна; санах"),
      w("想要", "xiǎng yào", "would like (a thing)", "авмаар байна"),
      w("咖啡", "kāfēi", "coffee", "кофе"),
      w("水", "shuǐ", "water", "ус"),
      w("休息", "xiūxi", "to rest", "амрах"),
      w("一下", "yíxià", "a little, for a moment", "жаахан, түр"),
      w("菜单", "càidān", "menu", "хоолны цэс"),
      w("请", "qǐng", "please", "гуйя, …-өөч"),
    ],
    examples: [
      ex("我想喝一杯咖啡。", "Wǒ xiǎng hē yì bēi kāfēi.", "Би нэг аяга кофе уумаар байна."),
      ex("我想休息一下。", "Wǒ xiǎng xiūxi yíxià.", "Би жаахан амармаар байна."),
      ex("你想吃什么？", "Nǐ xiǎng chī shénme?", "Чи юу идмээр байна?"),
      ex("请给我菜单。", "Qǐng gěi wǒ càidān.", "Хоолны цэсээ өгөөч."),
      ex("我不想去。", "Wǒ bù xiǎng qù.", "Би явмааргүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Би кофе уумаар байна” is…", "“Би кофе уумаар байна” нь…"), [bi("我想喝咖啡。", "我想喝咖啡。"), bi("我喝想咖啡。", "我喝想咖啡。"), bi("我咖啡想了。", "我咖啡想了。")], 0),
      q("q2", bi("“I don't want to go” is…", "“Би явмааргүй байна” нь…"), [bi("我没想去。", "我没想去。"), bi("我想不去。", "我想不去。"), bi("我不想去。", "我不想去。")], 2),
      q("q3", bi("In a café, 我要一杯茶 is…", "Кафед 我要一杯茶 гэх нь…"), [bi("rude", "бүдүүлэг"), bi("normal", "хэвийн"), bi("wrong grammar", "дүрмийн алдаатай")], 1),
    ]),
  },
);

const makingPlans = lesson(
  "making-plans",
  bi("Making plans: 打算, 先…然后…", "Төлөвлөгөө: 打算, 先…然后…"),
  bi("Talk about holidays, weekends and trips, step by step.", "Амралт, аяллын төлөвлөгөөгөө дарааллаар нь ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("First…, then…", "Эхлээд…, дараа нь…"),
        bi(
          "先 (xiān) … 然后 (ránhòu) … puts actions in order: 我们先去北京，然后去上海 (We'll go to Beijing first, then to Shanghai). 先 goes before the first verb; 然后 starts the second part. You can add a third step with 最后 (zuìhòu, finally).",
          "先 (xiān) … 然后 (ránhòu) … нь үйлийг дараалуулна: 我们先去北京，然后去上海 (Бид эхлээд Бээжин, дараа нь Шанхай явна). 先 эхний үйл үгийн өмнө ордог; 然后 хоёр дахь хэсгийг эхлүүлнэ. Гурав дахь алхмыг 最后 (zuìhòu, эцэст нь)-ээр нэмж болно.",
        ),
      ),
      text(
        bi("Asking about plans", "Төлөвлөгөө асуух"),
        bi(
          "你有什么打算？ (What are your plans?) 暑假你打算做什么？ (What are you planning to do in the summer holidays?) 你打算去几天？ (How many days are you going for?) Suggest doing something together with 吧: 我们一起去吧！ (Let's go together!)",
          "你有什么打算？ (Чамд ямар төлөвлөгөө байна?) 暑假你打算做什么？ (Зуны амралтаар юу хийхээр төлөвлөж байна?) 你打算去几天？ (Хэд хоног явах гэж байна?) Хамт юм хийхийг 吧-ээр санал болгоно: 我们一起去吧！ (Хамт явцгаая!)",
        ),
      ),
      note(bi("In China the biggest travel times are 春节 (Spring Festival) and the 国庆节 “golden week” in early October: trains and hotels fill up fast.", "Хятадад хамгийн их аялдаг үе бол 春节 (Хаврын баяр) ба 10-р сарын эхэн дэх 国庆节-ийн “алтан долоо хоног”: галт тэрэг, зочид буудал хурдан дүүрдэг.")),
    ],
    vocabulary: [
      w("先", "xiān", "first", "эхлээд"),
      w("然后", "ránhòu", "then, after that", "дараа нь"),
      w("最后", "zuìhòu", "finally, last", "эцэст нь"),
      w("放假", "fàng jià", "to have a holiday / day off", "амралттай байх"),
      w("暑假", "shǔjià", "summer holidays", "зуны амралт"),
      w("旅游", "lǚyóu", "to travel (for fun)", "аялах"),
      w("一起", "yìqǐ", "together", "хамт"),
      w("几天", "jǐ tiān", "how many days; a few days", "хэд хоног"),
    ],
    examples: [
      ex("暑假我打算去云南旅游。", "Shǔjià wǒ dǎsuàn qù Yúnnán lǚyóu.", "Зуны амралтаар би Юньнань руу аялахаар төлөвлөж байна."),
      ex("我们先去北京，然后去上海。", "Wǒmen xiān qù Běijīng, ránhòu qù Shànghǎi.", "Бид эхлээд Бээжин, дараа нь Шанхай явна."),
      ex("你打算去几天？", "Nǐ dǎsuàn qù jǐ tiān?", "Чи хэд хоног явахаар бодож байна?"),
      ex("我们一起去吧！", "Wǒmen yìqǐ qù ba!", "Хамт явцгаая!"),
    ],
    quiz: quiz([
      q("q1", bi("Which word means “then, after that”?", "“Дараа нь” гэсэн үг аль нь вэ?"), [bi("先", "先"), bi("然后", "然后"), bi("以前", "以前")], 1),
      q("q2", bi("“First eat, then go to the cinema” is…", "“Эхлээд хоол идээд, дараа нь кино үзэхээр явна” нь…"), [bi("然后吃饭，先去看电影。", "然后吃饭，先去看电影。"), bi("先去看电影，然后吃饭。", "先去看电影，然后吃饭。"), bi("先吃饭，然后去看电影。", "先吃饭，然后去看电影。")], 2),
      q("q3", bi("暑假 is…", "暑假 нь…"), [bi("the summer holidays", "зуны амралт"), bi("the winter holidays", "өвлийн амралт"), bi("the weekend", "амралтын өдөр")], 0),
    ]),
  },
);

const canMay = lesson(
  "can-and-may",
  bi("会, 能, 可以: can and may", "会, 能, 可以: чадах ба болох"),
  bi("Three words for “can”: skill, ability and permission.", "“Чадах” гэсэн гурван үг: ур чадвар, боломж, зөвшөөрөл."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Three kinds of “can”", "“Чадах”-ын гурван төрөл"),
        bi(
          "• 会 (huì) — a skill you learned: 我会游泳 (I can swim). 他会说汉语 (He can speak Chinese).\n• 能 (néng) — able to, because of the situation or your body: 我今天很忙，不能去 (I'm busy today, I can't go). 你能帮我吗？ (Can you help me?)\n• 可以 (kěyǐ) — allowed, may: 这儿可以拍照吗？ (Can I take photos here?) 可以 / 不可以.",
          "• 会 (huì) — сурч эзэмшсэн чадвар: 我会游泳 (Би сэлж чадна). 他会说汉语 (Тэр хятадаар ярьж чадна).\n• 能 (néng) — нөхцөл байдал, биеийн байдлаас шалтгаалах боломж: 我今天很忙，不能去 (Би өнөөдөр завгүй, явж чадахгүй). 你能帮我吗？ (Чи надад тусалж чадах уу?)\n• 可以 (kěyǐ) — зөвшөөрөл, болох: 这儿可以拍照吗？ (Энд зураг авч болох уу?) 可以 (болно) / 不可以 (болохгүй).",
        ),
      ),
      text(
        bi("Saying no", "Үгүйсгэх"),
        bi(
          "不会 = can't (never learned): 我不会开车 (I can't drive). 不能 = can't (now) or mustn't: 这儿不能抽烟 (You can't smoke here). As a refusal of permission, 不行 (bù xíng) is common in speech: 不行 (No, you can't).",
          "不会 = чаддаггүй (сураагүй): 我不会开车 (Би машин барьж чаддаггүй). 不能 = (одоо) чадахгүй эсвэл болохгүй: 这儿不能抽烟 (Энд тамхи татаж болохгүй). Ярианд 不行 (bù xíng, болохгүй) гэж их хэлдэг.",
        ),
      ),
      note(bi("Mongolian “чадна” covers all three. Ask yourself: learned skill → 会; possible now → 能; allowed → 可以.", "Монголоор бүгд “чадна” байдаг. Өөрөөсөө асуу: сурсан чадвар уу → 会; одоо боломжтой юу → 能; зөвшөөрөгдсөн үү → 可以.")),
    ],
    vocabulary: [
      w("会", "huì", "can (learned skill)", "чадна (сурсан)"),
      w("能", "néng", "can, be able to", "чадна, боломжтой"),
      w("可以", "kěyǐ", "may, be allowed to", "болно, зөвшөөрөгдөнө"),
      w("游泳", "yóuyǒng", "to swim", "сэлэх"),
      w("开车", "kāi chē", "to drive", "машин барих"),
      w("拍照", "pāi zhào", "to take photos", "зураг авах"),
      w("抽烟", "chōu yān", "to smoke", "тамхи татах"),
      w("帮", "bāng", "to help", "туслах"),
      w("不行", "bù xíng", "no, not allowed", "болохгүй"),
    ],
    examples: [
      ex("我会游泳。", "Wǒ huì yóuyǒng.", "Би сэлж чадна."),
      ex("他不会开车。", "Tā bú huì kāi chē.", "Тэр машин барьж чаддаггүй."),
      ex("我今天很忙，不能去。", "Wǒ jīntiān hěn máng, bù néng qù.", "Би өнөөдөр завгүй, явж чадахгүй."),
      ex("这儿可以拍照吗？", "Zhèr kěyǐ pāi zhào ma?", "Энд зураг авч болох уу?"),
      ex("你能帮我吗？", "Nǐ néng bāng wǒ ma?", "Чи надад тусалж чадах уу?"),
    ],
    quiz: quiz([
      q("q1", bi("“I can speak Chinese” (learned skill) uses…", "“Би хятадаар ярьж чадна” (сурсан чадвар)-д аль нь вэ?"), [bi("可以", "可以"), bi("会", "会"), bi("要", "要")], 1),
      q("q2", bi("Asking permission to take photos uses…", "Зураг авах зөвшөөрөл асуухад…"), [bi("这儿会拍照吗？", "这儿会拍照吗？"), bi("这儿要拍照吗？", "这儿要拍照吗？"), bi("这儿可以拍照吗？", "这儿可以拍照吗？")], 2),
      q("q3", bi("“I'm busy, I can't go” is…", "“Би завгүй, явж чадахгүй” нь…"), [bi("我很忙，不能去。", "我很忙，不能去。"), bi("我很忙，不会去过。", "我很忙，不会去过。"), bi("我很忙，没可以去。", "我很忙，没可以去。")], 0),
      q("q4", bi("我不会开车 means…", "我不会开车 нь…"), [bi("I'm not allowed to drive", "Надад машин барихыг зөвшөөрөхгүй"), bi("I didn't drive", "Би машин бариагүй"), bi("I can't drive (never learned)", "Би машин барьж чаддаггүй")], 2),
    ]),
  },
);

const meetingFriend = lesson(
  "conversation-meeting-a-friend",
  bi("Conversation: meeting a friend", "Яриа: найзтайгаа уулзах"),
  bi("Invite, agree a time, accept or decline.", "Урих, цаг тохирох, зөвшөөрөх, татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小李：娜拉，这个星期六你有空吗？\n娜拉：有空。你想做什么？\n小李：我想去看电影，你想一起去吗？\n娜拉：好啊！几点？\n小李：下午三点怎么样？\n娜拉：三点我不能去，我要上中文课。四点可以吗？\n小李：可以。我们四点在电影院门口见吧。\n娜拉：好，不见不散！",
          "小李：娜拉，这个星期六你有空吗？ (Нараа, энэ бямбад чи завтай юу?)\n娜拉：有空。你想做什么？ (Завтай. Чи юу хиймээр байна?)\n小李：我想去看电影，你想一起去吗？ (Би кино үзмээр байна, хамт явах уу?)\n娜拉：好啊！几点？ (За! Хэдэн цагт?)\n小李：下午三点怎么样？ (Үдээс хойш гурван цагт ямар вэ?)\n娜拉：三点我不能去，我要上中文课。四点可以吗？ (Гурван цагт чадахгүй, хятад хэлний хичээлтэй. Дөрвөн цагт болох уу?)\n小李：可以。我们四点在电影院门口见吧。 (Болно. Дөрвөн цагт кино театрын үүдэнд уулзъя.)\n娜拉：好，不见不散！ (За, заавал уулзъя!)",
        ),
      ),
      note(bi("不见不散 literally “if we don't meet, we don't leave”: a friendly way to say “see you there, I'll wait for you”.", "不见不散 шууд утгаараа “уулзахгүй бол явахгүй”: “тэнд уулзъя, хүлээж байя” гэсэн найрсаг хэллэг.")),
    ],
    vocabulary: [
      w("有空", "yǒu kòng", "to be free", "завтай байх"),
      w("下午", "xiàwǔ", "afternoon", "үдээс хойш"),
      w("怎么样", "zěnmeyàng", "how about…?", "ямар вэ?"),
      w("上课", "shàng kè", "to have a class", "хичээлд суух"),
      w("电影院", "diànyǐngyuàn", "cinema", "кино театр"),
      w("门口", "ménkǒu", "entrance, doorway", "үүд"),
      w("见", "jiàn", "to see, to meet", "уулзах"),
      w("不见不散", "bú jiàn bú sàn", "see you there (without fail)", "заавал уулзъя"),
    ],
    examples: [
      ex("这个星期六你有空吗？", "Zhè ge xīngqīliù nǐ yǒu kòng ma?", "Энэ бямбад чи завтай юу?"),
      ex("下午三点怎么样？", "Xiàwǔ sān diǎn zěnmeyàng?", "Үдээс хойш гурван цагт ямар вэ?"),
      ex("我们四点在电影院门口见吧。", "Wǒmen sì diǎn zài diànyǐngyuàn ménkǒu jiàn ba.", "Дөрвөн цагт кино театрын үүдэнд уулзъя."),
      ex("对不起，我那天没空。", "Duìbuqǐ, wǒ nà tiān méi kòng.", "Уучлаарай, би тэр өдөр завгүй."),
    ],
    quiz: quiz([
      q("q1", bi("What does 小李 want to do?", "Сяо Ли юу хиймээр байна?"), [bi("Have a Chinese class", "Хятад хэлний хичээлд суух"), bi("Watch a film", "Кино үзэх"), bi("Go shopping", "Дэлгүүр хэсэх")], 1),
      q("q2", bi("Why can't 娜拉 go at three?", "Нараа яагаад гурван цагт явж чадахгүй вэ?"), [bi("She has a Chinese class", "Хятад хэлний хичээлтэй"), bi("She is ill", "Өвдсөн"), bi("She has no money", "Мөнгөгүй")], 0),
      q("q3", bi("Where will they meet?", "Тэд хаана уулзах вэ?"), [bi("At school", "Сургууль дээр"), bi("At home", "Гэрт"), bi("At the cinema entrance", "Кино театрын үүдэнд")], 2),
    ]),
  },
);

/* ───────────── Module 3: Shopping and comparing ───────────── */

const clothes = lesson(
  "clothes-and-sizes",
  bi("Clothes, sizes and measure words", "Хувцас, хэмжээ, тоо ширхэгийн үг"),
  bi("件, 条, 双 and asking for a size and colour.", "件, 条, 双 ба хэмжээ, өнгө асуух."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Measure words for clothes", "Хувцасны тоо ширхэгийн үг"),
        bi(
          "Between a number (or 这/那) and a noun Chinese needs a measure word:\n• 件 (jiàn) — tops and coats: 一件衬衫 a shirt, 这件外套 this coat.\n• 条 (tiáo) — long, narrow things: 一条裤子 a pair of trousers, 一条裙子 a skirt.\n• 双 (shuāng) — pairs: 一双鞋 a pair of shoes, 一双袜子 a pair of socks.",
          "Тоо (эсвэл 这/那) ба нэр үгийн хооронд хятад хэлэнд тоо ширхэгийн үг заавал ордог:\n• 件 (jiàn) — цамц, пальто зэрэг дээд хувцас: 一件衬衫 нэг цамц, 这件外套 энэ пальто.\n• 条 (tiáo) — урт, нарийн зүйл: 一条裤子 нэг өмд, 一条裙子 нэг юбка.\n• 双 (shuāng) — хос: 一双鞋 нэг хос гутал, 一双袜子 нэг хос оймс.",
        ),
      ),
      text(
        bi("Size and colour", "Хэмжээ ба өнгө"),
        bi(
          "Clothes come in 小号 (S), 中号 (M), 大号 (L): 有大号的吗？ (Do you have a large?) Shoe sizes use 码 (mǎ): 我穿四十码 (I wear size 40).\n\nColours end in 色: 红色 red, 黑色 black, 白色 white, 蓝色 blue. Add 的 to mean “the … one”: 我要黑色的 (I want the black one).",
          "Хувцас 小号 (S), 中号 (M), 大号 (L) гэж байдаг: 有大号的吗？ (Том размер байна уу?) Гутлын размерыг 码 (mǎ)-ээр хэлнэ: 我穿四十码 (Би 40 размер өмсдөг).\n\nӨнгө 色-ээр төгсдөг: 红色 улаан, 黑色 хар, 白色 цагаан, 蓝色 цэнхэр. 的 нэмбэл “…-ийг нь” гэсэн утга гарна: 我要黑色的 (Би харыг нь авъя).",
        ),
      ),
      note(bi("穿 (chuān) is “to wear” for clothes and shoes; for hats and glasses use 戴 (dài).", "穿 (chuān) нь хувцас, гутал “өмсөх”; малгай, нүдний шил “зүүх”-д 戴 (dài) хэрэглэнэ.")),
    ],
    vocabulary: [
      w("衣服", "yīfu", "clothes", "хувцас"),
      w("件", "jiàn", "(measure word for tops, coats)", "(дээд хувцасны тоо ширхэг)"),
      w("衬衫", "chènshān", "shirt", "цамц"),
      w("条", "tiáo", "(measure word for trousers, skirts)", "(өмд, юбкны тоо ширхэг)"),
      w("裤子", "kùzi", "trousers", "өмд"),
      w("双", "shuāng", "pair (of)", "хос"),
      w("鞋", "xié", "shoes", "гутал"),
      w("大号", "dà hào", "large size", "том размер"),
      w("颜色", "yánsè", "colour", "өнгө"),
      w("穿", "chuān", "to wear, put on", "өмсөх"),
    ],
    examples: [
      ex("我想买一件衬衫。", "Wǒ xiǎng mǎi yí jiàn chènshān.", "Би нэг цамц авмаар байна."),
      ex("这条裤子有大号的吗？", "Zhè tiáo kùzi yǒu dà hào de ma?", "Энэ өмдний том размер байна уу?"),
      ex("我要一双黑色的鞋。", "Wǒ yào yì shuāng hēisè de xié.", "Би нэг хос хар гутал авъя."),
      ex("你穿多少码的鞋？", "Nǐ chuān duōshao mǎ de xié?", "Чи хэдэн размерын гутал өмсдөг вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Measure word for 鞋 (shoes)?", "鞋 (гутал)-ын тоо ширхэгийн үг?"), [bi("件", "件"), bi("条", "条"), bi("双", "双")], 2),
      q("q2", bi("“A pair of trousers” is…", "“Нэг өмд” нь…"), [bi("一条裤子", "一条裤子"), bi("一件裤子", "一件裤子"), bi("一双裤子", "一双裤子")], 0),
      q("q3", bi("我要黑色的 means…", "我要黑色的 нь…"), [bi("I'm wearing black", "Би хар өмссөн"), bi("I want the black one", "Би харыг нь авъя"), bi("Black is my colour", "Хар бол миний өнгө")], 1),
    ]),
  },
);

const comparing = lesson(
  "comparing",
  bi("比 and 最: bigger, cheaper, the best", "比 ба 最: том, хямд, хамгийн сайн"),
  bi("Compare two things and say which is the most….", "Хоёр зүйлийг харьцуулж, “хамгийн …”-г хэлэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("A 比 B + adjective", "A 比 B + тэмдэг нэр"),
        bi(
          "这件比那件贵 (This one is more expensive than that one). The pattern is like Mongolian “A нь B-ээс үнэтэй”: 比 works like “-ээс”.\n\nDo NOT put 很 before the adjective: 这件比那件很贵 is wrong. To say how much: add 一点儿 (a bit) or 多了 (much) after it: 这双比那双便宜一点儿 (a bit cheaper), 北京比乌兰巴托大多了 (much bigger).",
          "这件比那件贵 (Энэ нь тэрнээс үнэтэй). Монголоор “A нь B-ээс үнэтэй” гэдэгтэй адил: 比 нь “-ээс” шиг ажилладаг.\n\nТэмдэг нэрийн өмнө 很 БИТГИЙ тавь: 这件比那件很贵 гэвэл буруу. Хэр зэрэг ялгаатайг хэлэхдээ ард нь 一点儿 (жаахан) эсвэл 多了 (хамаагүй) нэмнэ: 这双比那双便宜一点儿 (жаахан хямд), 北京比乌兰巴托大多了 (хамаагүй том).",
        ),
      ),
      text(
        bi("Not as… and the most", "…шиг биш ба хамгийн"),
        bi(
          "A 没有 B + adjective = A is not as … as B: 我的没有你的贵 (Mine isn't as expensive as yours).\n\n最 (zuì) + adjective = the most: 这件最好看 (This one is the nicest). 哪个最便宜？ (Which one is the cheapest?)",
          "A 没有 B + тэмдэг нэр = A нь B шиг … биш: 我的没有你的贵 (Минийх чинийх шиг үнэтэй биш).\n\n最 (zuì) + тэмдэг нэр = хамгийн: 这件最好看 (Энэ нь хамгийн гоё). 哪个最便宜？ (Аль нь хамгийн хямд вэ?)",
        ),
      ),
      note(bi("Negative of 比 is usually 没有, not 不比. 不比 exists but means “not more … than” and is used to argue.", "比-ийн үгүйсгэл ихэвчлэн 没有, 不比 биш. 不比 гэж бас байдаг ч маргахдаа хэрэглэдэг.")),
    ],
    vocabulary: [
      w("比", "bǐ", "than (comparison)", "-ээс (харьцуулах)"),
      w("贵", "guì", "expensive", "үнэтэй"),
      w("便宜", "piányi", "cheap", "хямд"),
      w("最", "zuì", "most", "хамгийн"),
      w("好看", "hǎokàn", "good-looking, nice", "гоё, хөөрхөн"),
      w("一点儿", "yìdiǎnr", "a little", "жаахан"),
      w("多了", "duō le", "much (more)", "хамаагүй"),
      w("哪个", "nǎ ge", "which one", "аль нь"),
    ],
    examples: [
      ex("这件比那件贵。", "Zhè jiàn bǐ nà jiàn guì.", "Энэ нь тэрнээс үнэтэй."),
      ex("这双鞋比那双便宜一点儿。", "Zhè shuāng xié bǐ nà shuāng piányi yìdiǎnr.", "Энэ гутал тэрнээс жаахан хямд."),
      ex("北京比乌兰巴托大多了。", "Běijīng bǐ Wūlánbātuō dà duō le.", "Бээжин Улаанбаатараас хамаагүй том."),
      ex("我的没有你的贵。", "Wǒ de méiyǒu nǐ de guì.", "Минийх чинийх шиг үнэтэй биш."),
      ex("哪个最便宜？", "Nǎ ge zuì piányi?", "Аль нь хамгийн хямд вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("这件比那件很贵。", "这件比那件很贵。"), bi("这件比那件贵。", "这件比那件贵。"), bi("这件贵比那件。", "这件贵比那件。")], 1),
      q("q2", bi("“The cheapest” is…", "“Хамгийн хямд” нь…"), [bi("最便宜", "最便宜"), bi("比便宜", "比便宜"), bi("很便宜", "很便宜")], 0),
      q("q3", bi("我的没有你的贵 means…", "我的没有你的贵 нь…"), [bi("I don't have yours", "Надад чинийх байхгүй"), bi("Mine is more expensive", "Минийх илүү үнэтэй"), bi("Mine isn't as expensive as yours", "Минийх чинийх шиг үнэтэй биш")], 2),
      q("q4", bi("“Much bigger” after 比 is…", "比-ийн дараа “хамаагүй том” нь…"), [bi("很大", "很大"), bi("最大", "最大"), bi("大多了", "大多了")], 2),
    ]),
  },
);

const atTheShop = lesson(
  "at-the-shop",
  bi("At the shop: trying on and changing", "Дэлгүүрт: өмсөж үзэх, солих"),
  bi("Ask to try something on, say it doesn't fit, exchange or return it.", "Өмсөж үзэх, таарахгүй байгааг хэлэх, солих, буцаах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Try it: 试试 / 试一下", "Үзэх: 试试 / 试一下"),
        bi(
          "试 (shì) = to try. Doubling the verb or adding 一下 makes it light and polite: 我可以试试吗？ / 我可以试一下吗？ (Can I try it on?) Ask where: 试衣间在哪儿？ (Where is the fitting room?)\n\nHow it fits: 太大了 (too big), 太小了 (too small), 有点儿长 (a bit long), 很合适 (fits well). Ask for another: 有没有小一点儿的？ (Do you have a smaller one?)",
          "试 (shì) = үзэх, оролдох. Үйл үгийг давтах эсвэл 一下 нэмэх нь зөөлөн, эелдэг болгоно: 我可以试试吗？ / 我可以试一下吗？ (Өмсөж үзэж болох уу?) Хаана гэж асуух: 试衣间在哪儿？ (Хувцас өмсөж үзэх өрөө хаана вэ?)\n\nТаарах эсэх: 太大了 (хэтэрхий том), 太小了 (хэтэрхий жижиг), 有点儿长 (жаахан урт), 很合适 (яг таарч байна). Өөрийг асуух: 有没有小一点儿的？ (Арай жижиг нь байна уу?)",
        ),
      ),
      text(
        bi("Exchange and return", "Солих ба буцаах"),
        bi(
          "换 (huàn) = to exchange, 退 (tuì) = to return for a refund: 这条裤子能换吗？ (Can I exchange these trousers?) 可以退吗？ (Can I return it?) Shops often ask for the receipt: 请给我看一下小票.",
          "换 (huàn) = солих, 退 (tuì) = буцааж мөнгөө авах: 这条裤子能换吗？ (Энэ өмдийг сольж болох уу?) 可以退吗？ (Буцааж болох уу?) Дэлгүүр ихэвчлэн баримт асууна: 请给我看一下小票 (Баримтаа үзүүлээч).",
        ),
      ),
      note(bi("有点儿 + adjective is for things you don't like: 有点儿贵 (a bit pricey). 一点儿 goes after the adjective when comparing: 便宜一点儿.", "有点儿 + тэмдэг нэр нь таалагдахгүй зүйлд: 有点儿贵 (жаахан үнэтэй). Харьцуулахдаа 一点儿 тэмдэг нэрийн ард ордог: 便宜一点儿.")),
    ],
    vocabulary: [
      w("试", "shì", "to try (on)", "үзэх, өмсөж үзэх"),
      w("试衣间", "shìyījiān", "fitting room", "хувцас өмсөж үзэх өрөө"),
      w("合适", "héshì", "suitable, fits well", "таарах, тохирох"),
      w("太…了", "tài…le", "too…", "хэтэрхий…"),
      w("有点儿", "yǒudiǎnr", "a bit (negative)", "жаахан (сөрөг)"),
      w("长", "cháng", "long", "урт"),
      w("短", "duǎn", "short", "богино"),
      w("换", "huàn", "to exchange", "солих"),
      w("退", "tuì", "to return (for refund)", "буцаах"),
    ],
    examples: [
      ex("我可以试一下吗？", "Wǒ kěyǐ shì yíxià ma?", "Өмсөж үзэж болох уу?"),
      ex("试衣间在哪儿？", "Shìyījiān zài nǎr?", "Өмсөж үзэх өрөө хаана вэ?"),
      ex("这件太小了，有没有大一点儿的？", "Zhè jiàn tài xiǎo le, yǒu méiyǒu dà yìdiǎnr de?", "Энэ хэтэрхий жижиг байна, арай том нь байна уу?"),
      ex("这条裤子能换吗？", "Zhè tiáo kùzi néng huàn ma?", "Энэ өмдийг сольж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("“Too small” is…", "“Хэтэрхий жижиг” нь…"), [bi("太小了", "太小了"), bi("小太了", "小太了"), bi("比小", "比小")], 0),
      q("q2", bi("Which verb means “to return for a refund”?", "“Буцааж мөнгөө авах” аль нь вэ?"), [bi("换", "换"), bi("试", "试"), bi("退", "退")], 2),
      q("q3", bi("“Do you have a bigger one?” is…", "“Арай том нь байна уу?” нь…"), [bi("有没有最大？", "有没有最大？"), bi("有没有大一点儿的？", "有没有大一点儿的？"), bi("有点儿大吗？", "有点儿大吗？")], 1),
    ]),
  },
);

const paying = lesson(
  "paying",
  bi("Paying: 多少钱?", "Төлбөр: 多少钱?"),
  bi("Prices, cash, cards, phone payment and change.", "Үнэ, бэлэн мөнгө, карт, утсаар төлөх, хариулт."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Money and prices", "Мөнгө ба үнэ"),
        bi(
          "The currency is 人民币 (RMB). Written: 元 (yuán); spoken: 块 (kuài). 0.1 元 is 一毛 (máo). ¥25.50 = 二十五块五.\n\n多少钱？ (How much?) 一共多少钱？ (How much altogether?) 多少 (duōshao) asks about any number, usually a larger one; 几 (jǐ) is for small numbers you expect to be under ten: 你要几个？ (How many do you want?)",
          "Мөнгөн тэмдэгт нь 人民币 (юань). Бичгээр 元 (yuán), ярианд 块 (kuài). 0.1 юань нь 一毛 (máo). ¥25.50 = 二十五块五.\n\n多少钱？ (Хэд вэ?) 一共多少钱？ (Нийт хэд вэ?) 多少 (duōshao) нь ямар ч тоог, ихэвчлэн их тоог асууна; 几 (jǐ) нь араваас бага гэж бодож буй тоог асууна: 你要几个？ (Хэдийг авах вэ?)",
        ),
      ),
      text(
        bi("How to pay", "Хэрхэн төлөх"),
        bi(
          "In China most people pay with their phone: 微信 (WeChat Pay) or 支付宝 (Alipay), by scanning a QR code: 扫码 (sǎo mǎ). You can also say 刷卡 (pay by card) or 付现金 (pay cash).\n\n可以刷卡吗？ (Can I pay by card?) 我用微信付 (I'll pay with WeChat). With cash, the seller gives change: 找您十五块 (Here's ¥15 change).",
          "Хятадад ихэнх хүн утсаараа төлдөг: 微信 (WeChat Pay) эсвэл 支付宝 (Alipay), QR код уншуулж: 扫码 (sǎo mǎ). Мөн 刷卡 (картаар төлөх), 付现金 (бэлнээр төлөх) гэж болно.\n\n可以刷卡吗？ (Картаар төлж болох уу?) 我用微信付 (Би WeChat-аар төлье). Бэлнээр төлбөл худалдагч хариулт өгнө: 找您十五块 (Танд 15 юанийн хариулт).",
        ),
      ),
      note(bi("At markets you can bargain: 便宜一点儿吧！ (Make it a bit cheaper!) In supermarkets and malls prices are fixed.", "Захад үнэ наймаалцаж болно: 便宜一点儿吧！ (Жаахан хямдруулаач!) Супермаркет, их дэлгүүрт үнэ тогтмол.")),
    ],
    vocabulary: [
      w("多少钱", "duōshao qián", "how much (money)?", "хэд вэ? (үнэ)"),
      w("一共", "yígòng", "altogether", "нийт"),
      w("块", "kuài", "yuan (spoken)", "юань (ярианд)"),
      w("现金", "xiànjīn", "cash", "бэлэн мөнгө"),
      w("刷卡", "shuā kǎ", "to pay by card", "картаар төлөх"),
      w("扫码", "sǎo mǎ", "to scan a QR code", "код уншуулах"),
      w("付", "fù", "to pay", "төлөх"),
      w("找钱", "zhǎo qián", "to give change", "хариулт өгөх"),
      w("小票", "xiǎopiào", "receipt", "баримт"),
    ],
    examples: [
      ex("一共多少钱？", "Yígòng duōshao qián?", "Нийт хэд вэ?"),
      ex("一共八十五块。", "Yígòng bāshíwǔ kuài.", "Нийт наян таван юань."),
      ex("可以刷卡吗？", "Kěyǐ shuā kǎ ma?", "Картаар төлж болох уу?"),
      ex("我用支付宝付。", "Wǒ yòng Zhīfùbǎo fù.", "Би Alipay-аар төлье."),
      ex("找您十五块。", "Zhǎo nín shíwǔ kuài.", "Танд арван таван юанийн хариулт."),
    ],
    quiz: quiz([
      q("q1", bi("In speech, ¥30 is…", "Ярианд ¥30 нь…"), [bi("三十毛", "三十毛"), bi("三十块", "三十块"), bi("三块十", "三块十")], 1),
      q("q2", bi("扫码 means…", "扫码 нь…"), [bi("to scan a QR code", "код уншуулах"), bi("to give change", "хариулт өгөх"), bi("to pay cash", "бэлнээр төлөх")], 0),
      q("q3", bi("“How much altogether?” is…", "“Нийт хэд вэ?” нь…"), [bi("几个一共？", "几个一共？"), bi("一共几钱？", "一共几钱？"), bi("一共多少钱？", "一共多少钱？")], 2),
    ]),
  },
);

const present = lesson(
  "conversation-buying-a-present",
  bi("Conversation: buying a present", "Яриа: бэлэг авах"),
  bi("Choose, compare, bargain gently and pay.", "Сонгох, харьцуулах, төлөх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "巴特：你好，我想给我妈妈买一条围巾。\n售货员：这条红色的怎么样？是真丝的。\n巴特：很好看。多少钱？\n售货员：三百二十块。\n巴特：有点儿贵。有没有便宜一点儿的？\n售货员：这条蓝色的比那条便宜，两百块。\n巴特：我妈妈最喜欢蓝色。就买这条吧。可以用支付宝吗？\n售货员：可以，请扫这个码。要包一下吗？\n巴特：好，谢谢！",
          "巴特：你好，我想给我妈妈买一条围巾。 (Сайн байна уу, би ээждээ ороолт авмаар байна.)\n售货员：这条红色的怎么样？是真丝的。 (Энэ улаан нь ямар вэ? Жинхэнэ торгон.)\n巴特：很好看。多少钱？ (Их гоё юм. Хэд вэ?)\n售货员：三百二十块。 (Гурван зуун хорин юань.)\n巴特：有点儿贵。有没有便宜一点儿的？ (Жаахан үнэтэй юм. Арай хямд нь байна уу?)\n售货员：这条蓝色的比那条便宜，两百块。 (Энэ цэнхэр нь тэрнээс хямд, хоёр зуун юань.)\n巴特：我妈妈最喜欢蓝色。就买这条吧。可以用支付宝吗？ (Ээж маань цэнхэр өнгөнд хамгийн дуртай. Энийг нь авъя. Alipay-аар болох уу?)\n售货员：可以，请扫这个码。要包一下吗？ (Болно, энэ кодыг уншуулна уу. Боож өгөх үү?)\n巴特：好，谢谢！ (За, баярлалаа!)",
        ),
      ),
      note(bi("给 + person + verb = to do something for someone: 给妈妈买 (buy for mum).", "给 + хүн + үйл үг = хэн нэгэнд зориулж хийх: 给妈妈买 (ээждээ авах).")),
    ],
    vocabulary: [
      w("给", "gěi", "for; to give", "-д (зориулж); өгөх"),
      w("围巾", "wéijīn", "scarf", "ороолт"),
      w("售货员", "shòuhuòyuán", "shop assistant", "худалдагч"),
      w("真丝", "zhēnsī", "real silk", "жинхэнэ торго"),
      w("蓝色", "lánsè", "blue", "цэнхэр"),
      w("就", "jiù", "then, just (decision)", "тэгвэл, за"),
      w("包", "bāo", "to wrap", "боох"),
      w("礼物", "lǐwù", "present, gift", "бэлэг"),
    ],
    examples: [
      ex("我想给我妈妈买一条围巾。", "Wǒ xiǎng gěi wǒ māma mǎi yì tiáo wéijīn.", "Би ээждээ нэг ороолт авмаар байна."),
      ex("这条蓝色的比那条便宜。", "Zhè tiáo lánsè de bǐ nà tiáo piányi.", "Энэ цэнхэр нь тэрнээс хямд."),
      ex("就买这条吧。", "Jiù mǎi zhè tiáo ba.", "Энийг нь авъя."),
      ex("要包一下吗？", "Yào bāo yíxià ma?", "Боож өгөх үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Who is the present for?", "Бэлэг хэнд зориулсан бэ?"), [bi("His friend", "Найздаа"), bi("His sister", "Эгчдээ"), bi("His mum", "Ээждээ")], 2),
      q("q2", bi("How much is the blue scarf?", "Цэнхэр ороолт хэд вэ?"), [bi("¥200", "200 юань"), bi("¥320", "320 юань"), bi("¥230", "230 юань")], 0),
      q("q3", bi("How does 巴特 pay?", "Бат яаж төлөх вэ?"), [bi("Cash", "Бэлнээр"), bi("Alipay", "Alipay-аар"), bi("Bank card", "Банкны картаар")], 1),
    ]),
  },
);

/* ───────────── Module 4: Health and the body ───────────── */

const body = lesson(
  "the-body",
  bi("The body and the face", "Бие ба нүүр"),
  bi("Body words and describing people: 她眼睛很大.", "Биеийн үгс ба хүнийг тодорхойлох: 她眼睛很大."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Body words", "Биеийн үгс"),
        bi(
          "头 head, 头发 hair, 脸 face, 眼睛 eyes, 鼻子 nose, 嘴 mouth, 耳朵 ears, 牙 teeth, 手 hand, 胳膊 arm, 腿 leg, 脚 foot, 肚子 belly, 背 back.\n\nMeasure words: 一双眼睛 (a pair of eyes), 两只手 (two hands), 一张脸 / 一张嘴 (a face / a mouth: 张 is for flat or open things).",
          "头 толгой, 头发 үс, 脸 нүүр, 眼睛 нүд, 鼻子 хамар, 嘴 ам, 耳朵 чих, 牙 шүд, 手 гар, 胳膊 гар (бугуйнаас дээш), 腿 хөл, 脚 хөлийн тавхай, 肚子 гэдэс, 背 нуруу.\n\nТоо ширхэгийн үг: 一双眼睛 (хос нүд), 两只手 (хоёр гар), 一张脸 / 一张嘴 (нэг нүүр / нэг ам: 张 нь хавтгай эсвэл нээлттэй зүйлд).",
        ),
      ),
      text(
        bi("Describing someone", "Хүнийг тодорхойлох"),
        bi(
          "Chinese says “person + body part + adjective”, just like Mongolian: 她眼睛很大 (Тэр нүд нь том = She has big eyes). 他头发很短 (He has short hair). 他个子很高 (He is tall).",
          "Хятадаар монголтой адил “хүн + биеийн хэсэг + тэмдэг нэр” гэж хэлдэг: 她眼睛很大 (Тэр нүд нь том). 他头发很短 (Тэр үс нь богино). 他个子很高 (Тэр өндөр биетэй).",
        ),
      ),
    ],
    vocabulary: [
      w("头", "tóu", "head", "толгой"),
      w("头发", "tóufa", "hair", "үс"),
      w("眼睛", "yǎnjing", "eye(s)", "нүд"),
      w("鼻子", "bízi", "nose", "хамар"),
      w("嘴", "zuǐ", "mouth", "ам"),
      w("耳朵", "ěrduo", "ear(s)", "чих"),
      w("手", "shǒu", "hand", "гар"),
      w("腿", "tuǐ", "leg", "хөл"),
      w("肚子", "dùzi", "belly, stomach", "гэдэс"),
      w("个子", "gèzi", "height, build", "бие, нуруу"),
    ],
    examples: [
      ex("她眼睛很大。", "Tā yǎnjing hěn dà.", "Тэр нүд нь том."),
      ex("他头发很短。", "Tā tóufa hěn duǎn.", "Тэр үс нь богино."),
      ex("我弟弟个子很高。", "Wǒ dìdi gèzi hěn gāo.", "Миний дүү өндөр биетэй."),
      ex("我们有两只手、两条腿。", "Wǒmen yǒu liǎng zhī shǒu, liǎng tiáo tuǐ.", "Бид хоёр гар, хоёр хөлтэй."),
    ],
    quiz: quiz([
      q("q1", bi("眼睛 is…", "眼睛 нь…"), [bi("ears", "чих"), bi("eyes", "нүд"), bi("nose", "хамар")], 1),
      q("q2", bi("“He has short hair” is…", "“Тэр үс нь богино” нь…"), [bi("他头发很短。", "他头发很短。"), bi("他很短头发。", "他很短头发。"), bi("他短头发了。", "他短头发了。")], 0),
      q("q3", bi("Measure word in 两___手?", "两___手-д аль нь орох вэ?"), [bi("件", "件"), bi("条", "条"), bi("只", "只")], 2),
    ]),
  },
);

const whatHurts = lesson(
  "what-hurts",
  bi("What hurts? 疼 and 不舒服", "Хаана өвдөж байна? 疼, 不舒服"),
  bi("Say how you feel and what hurts.", "Биеийн байдлаа, хаана өвдөж байгаагаа хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Body part + 疼", "Биеийн хэсэг + 疼"),
        bi(
          "疼 (téng) = to hurt. Put it after the body part: 我头疼 (I have a headache). 我肚子疼 (I have a stomach ache). 我嗓子疼 (I have a sore throat).\n\nSomeone may ask: 你怎么了？ (What's wrong?) 你哪儿不舒服？ (Where do you feel unwell?)",
          "疼 (téng) = өвдөх. Биеийн хэсгийн ард тавина: 我头疼 (Миний толгой өвдөж байна). 我肚子疼 (Гэдэс өвдөж байна). 我嗓子疼 (Хоолой өвдөж байна).\n\nХүн асууж магадгүй: 你怎么了？ (Чамд юу болов?) 你哪儿不舒服？ (Хаана чинь эвгүй байна?)",
        ),
      ),
      text(
        bi("Illness words with 了", "了-тэй өвчний үгс"),
        bi(
          "了 at the end shows a new situation: 我感冒了 (I've caught a cold). 我发烧了 (I've got a fever). 我累了 (I'm tired now).\n\n有点儿 softens it: 我有点儿不舒服 (I don't feel very well). 我咳嗽，还有点儿发烧 (I'm coughing and have a slight fever).",
          "Өгүүлбэрийн эцсийн 了 нь шинэ байдлыг заана: 我感冒了 (Би ханиад хүрчихлээ). 我发烧了 (Би халуурчихлаа). 我累了 (Би ядарчихлаа).\n\n有点儿 зөөлрүүлнэ: 我有点儿不舒服 (Миний бие жаахан тавгүй байна). 我咳嗽，还有点儿发烧 (Би ханиалгаж, бас жаахан халуурч байна).",
        ),
      ),
    ],
    vocabulary: [
      w("疼", "téng", "to hurt, ache", "өвдөх"),
      w("不舒服", "bù shūfu", "unwell, uncomfortable", "бие тавгүй"),
      w("怎么了", "zěnme le", "what's wrong?", "юу болов?"),
      w("感冒", "gǎnmào", "cold; to catch a cold", "ханиад; ханиад хүрэх"),
      w("发烧", "fā shāo", "to have a fever", "халуурах"),
      w("咳嗽", "késou", "to cough", "ханиалгах"),
      w("嗓子", "sǎngzi", "throat", "хоолой"),
      w("累", "lèi", "tired", "ядарсан"),
    ],
    examples: [
      ex("你怎么了？", "Nǐ zěnme le?", "Чамд юу болов?"),
      ex("我头疼。", "Wǒ tóu téng.", "Миний толгой өвдөж байна."),
      ex("我有点儿不舒服。", "Wǒ yǒudiǎnr bù shūfu.", "Миний бие жаахан тавгүй байна."),
      ex("我感冒了，还有点儿发烧。", "Wǒ gǎnmào le, hái yǒudiǎnr fā shāo.", "Би ханиад хүрээд, бас жаахан халуурч байна."),
    ],
    quiz: quiz([
      q("q1", bi("“I have a stomach ache” is…", "“Гэдэс өвдөж байна” нь…"), [bi("我疼肚子。", "我疼肚子。"), bi("我肚子疼。", "我肚子疼。"), bi("肚子我疼了过。", "肚子我疼了过。")], 1),
      q("q2", bi("发烧 means…", "发烧 нь…"), [bi("to have a fever", "халуурах"), bi("to cough", "ханиалгах"), bi("to be tired", "ядрах")], 0),
      q("q3", bi("What does 你怎么了？ ask?", "你怎么了？ юу асууж байна?"), [bi("How old are you?", "Чи хэдэн настай вэ?"), bi("Where are you going?", "Чи хаашаа явж байна?"), bi("What's wrong?", "Чамд юу болов?")], 2),
    ]),
  },
);

const pharmacy = lesson(
  "at-the-pharmacy",
  bi("At the pharmacy: 怎么吃?", "Эмийн санд: 怎么吃?"),
  bi("Ask for medicine and understand how to take it.", "Эм асууж, яаж уухыг ойлгох."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Asking for medicine", "Эм асуух"),
        bi(
          "药店 (yàodiàn) = pharmacy. 我要买感冒药 (I want to buy cold medicine). 有没有治头疼的药？ (Do you have something for a headache?)\n\nIn Chinese you “eat” medicine: 吃药 (chī yào), not “drink”.",
          "药店 (yàodiàn) = эмийн сан. 我要买感冒药 (Би ханиадны эм авмаар байна). 有没有治头疼的药？ (Толгой өвдөхөд уух эм байна уу?)\n\nХятадаар эмийг “идэх” гэж хэлдэг: 吃药 (chī yào), “уух” биш.",
        ),
      ),
      text(
        bi("怎么 + verb: how to…", "怎么 + үйл үг: яаж…"),
        bi(
          "怎么 (zěnme) before a verb asks “how to do it”: 这个药怎么吃？ (How do I take this medicine?)\n\nThe answer: 一天三次，一次两片 (three times a day, two tablets each time). 饭前 before meals, 饭后 after meals.",
          "Үйл үгийн өмнөх 怎么 (zěnme) нь “яаж хийх вэ” гэж асууна: 这个药怎么吃？ (Энэ эмийг яаж уух вэ?)\n\nХариулт: 一天三次，一次两片 (өдөрт гурван удаа, нэг удаад хоёр шахмал). 饭前 хоолны өмнө, 饭后 хоолны дараа.",
        ),
      ),
      note(bi("Many pharmacies in China sell both Western medicine (西药) and traditional Chinese medicine (中药). Ask: 这是西药还是中药？", "Хятадын олон эмийн сан баруун эм (西药), хятад уламжлалт эм (中药) хоёуланг зардаг. Асуух: 这是西药还是中药？")),
    ],
    vocabulary: [
      w("药店", "yàodiàn", "pharmacy", "эмийн сан"),
      w("药", "yào", "medicine", "эм"),
      w("吃药", "chī yào", "to take medicine", "эм уух"),
      w("感冒药", "gǎnmào yào", "cold medicine", "ханиадны эм"),
      w("治", "zhì", "to treat, cure", "эмчлэх"),
      w("次", "cì", "time(s)", "удаа"),
      w("片", "piàn", "tablet", "шахмал"),
      w("饭后", "fàn hòu", "after meals", "хоолны дараа"),
    ],
    examples: [
      ex("我要买感冒药。", "Wǒ yào mǎi gǎnmào yào.", "Би ханиадны эм авмаар байна."),
      ex("这个药怎么吃？", "Zhè ge yào zěnme chī?", "Энэ эмийг яаж уух вэ?"),
      ex("一天三次，一次两片。", "Yì tiān sān cì, yí cì liǎng piàn.", "Өдөрт гурван удаа, нэг удаад хоёр шахмал."),
      ex("饭后吃。", "Fàn hòu chī.", "Хоолны дараа уугаарай."),
      ex("有没有治头疼的药？", "Yǒu méiyǒu zhì tóu téng de yào?", "Толгой өвдөхөд уух эм байна уу?"),
    ],
    quiz: quiz([
      q("q1", bi("“To take medicine” in Chinese is…", "“Эм уух” хятадаар…"), [bi("喝药", "喝药"), bi("吃药", "吃药"), bi("买药", "买药")], 1),
      q("q2", bi("一天两次 means…", "一天两次 нь…"), [bi("twice a day", "өдөрт хоёр удаа"), bi("two days", "хоёр өдөр"), bi("two tablets", "хоёр шахмал")], 0),
      q("q3", bi("“How do I take this medicine?” is…", "“Энэ эмийг яаж уух вэ?” нь…"), [bi("这个药多少？", "这个药多少？"), bi("这个药吃了吗？", "这个药吃了吗？"), bi("这个药怎么吃？", "这个药怎么吃？")], 2),
    ]),
  },
);

const doctor = lesson(
  "at-the-doctor",
  bi("At the doctor: 因为…所以…, 应该", "Эмчид: 因为…所以…, 应该"),
  bi("Explain symptoms, give reasons and understand advice.", "Шинж тэмдгээ тайлбарлах, шалтгаан хэлэх, зөвлөгөө ойлгох."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Because…, so…", "Учир нь…, тиймээс…"),
        bi(
          "因为 (yīnwèi) … 所以 (suǒyǐ) … links a reason and a result: 因为我发烧了，所以今天没去上班 (Because I had a fever, I didn't go to work today). You can drop one of the two words: 我发烧了，所以没去上班.\n\nTo ask why: 为什么 (wèishénme): 你为什么没来？ (Why didn't you come?)",
          "因为 (yīnwèi) … 所以 (suǒyǐ) … нь шалтгаан, үр дүнг холбоно: 因为我发烧了，所以今天没去上班 (Би халуурсан учраас өнөөдөр ажилдаа очоогүй). Хоёр үгийн нэгийг нь хасаж болно: 我发烧了，所以没去上班.\n\nЯагаад гэж асуухдаа 为什么 (wèishénme): 你为什么没来？ (Чи яагаад ирээгүй юм бэ?)",
        ),
      ),
      text(
        bi("Duration so far and advice", "Хэр удаж байгаа ба зөвлөгөө"),
        bi(
          "To say how long a symptom has lasted: verb + duration + 了: 我咳嗽三天了 (I've been coughing for three days).\n\nThe doctor's advice uses 应该 (yīnggāi, should): 你应该多喝水，多休息 (You should drink more water and rest more). 不应该 = shouldn't. 多 + verb = do more of it.",
          "Шинж тэмдэг хэр удаж байгааг хэлэхдээ: үйл үг + хугацаа + 了: 我咳嗽三天了 (Би гурав хоног ханиалгаж байна).\n\nЭмчийн зөвлөгөөнд 应该 (yīnggāi, …-х хэрэгтэй) хэрэглэнэ: 你应该多喝水，多休息 (Та ус их ууж, сайн амрах хэрэгтэй). 不应该 = …-х хэрэггүй. 多 + үйл үг = илүү их хийх.",
        ),
      ),
      note(bi("In a Chinese hospital you first register (挂号 guà hào), often on a phone app or at a machine, then wait for your number.", "Хятадын эмнэлэгт эхлээд бүртгүүлнэ (挂号 guà hào), ихэвчлэн утасны апп эсвэл машинаар, дараа нь дугаараа хүлээнэ.")),
    ],
    vocabulary: [
      w("医院", "yīyuàn", "hospital", "эмнэлэг"),
      w("医生", "yīshēng", "doctor", "эмч"),
      w("看病", "kàn bìng", "to see a doctor", "эмчид үзүүлэх"),
      w("挂号", "guà hào", "to register (at a hospital)", "бүртгүүлэх"),
      w("因为", "yīnwèi", "because", "учир нь"),
      w("所以", "suǒyǐ", "so, therefore", "тиймээс"),
      w("为什么", "wèishénme", "why", "яагаад"),
      w("应该", "yīnggāi", "should", "…-х хэрэгтэй"),
      w("检查", "jiǎnchá", "to examine; check-up", "шинжлэх, үзлэг"),
    ],
    examples: [
      ex("因为我发烧了，所以今天没去上班。", "Yīnwèi wǒ fā shāo le, suǒyǐ jīntiān méi qù shàng bān.", "Би халуурсан учраас өнөөдөр ажилдаа очоогүй."),
      ex("医生，我咳嗽三天了。", "Yīshēng, wǒ késou sān tiān le.", "Эмч ээ, би гурав хоног ханиалгаж байна."),
      ex("你应该多喝水，多休息。", "Nǐ yīnggāi duō hē shuǐ, duō xiūxi.", "Та ус их ууж, сайн амрах хэрэгтэй."),
      ex("我想看病，在哪儿挂号？", "Wǒ xiǎng kàn bìng, zài nǎr guà hào?", "Би эмчид үзүүлмээр байна, хаана бүртгүүлэх вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Which pair links reason and result?", "Шалтгаан, үр дүнг холбох хос аль нь вэ?"), [bi("先…然后…", "先…然后…"), bi("虽然…但是…", "虽然…但是…"), bi("因为…所以…", "因为…所以…")], 2),
      q("q2", bi("“You should rest more” is…", "“Та сайн амрах хэрэгтэй” нь…"), [bi("你应该多休息。", "你应该多休息。"), bi("你休息多应该。", "你休息多应该。"), bi("你会多休息了。", "你会多休息了。")], 0),
      q("q3", bi("我咳嗽三天了 means…", "我咳嗽三天了 нь…"), [bi("I coughed three times", "Би гурван удаа ханиалгасан"), bi("I've been coughing for three days", "Би гурав хоног ханиалгаж байна"), bi("I will cough for three days", "Би гурав хоног ханиалгана")], 1),
      q("q4", bi("为什么 asks…", "为什么 юуг асуудаг вэ?"), [bi("how", "яаж"), bi("why", "яагаад"), bi("when", "хэзээ")], 1),
    ]),
  },
);

const emergency = lesson(
  "emergencies",
  bi("Conversation: an emergency", "Яриа: яаралтай тусламж"),
  bi("Ask for help, call an ambulance and say where you are.", "Тусламж хүсэх, түргэн дуудах, хаана байгаагаа хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Numbers to know", "Мэдэх ёстой дугаарууд"),
        bi(
          "In China: 110 police (报警 bào jǐng = call the police), 119 fire, 120 ambulance (救护车 jiùhùchē). Shout 救命！ (Help!) only in real danger; to ask a passer-by, say 请帮帮我！ (Please help me!)",
          "Хятадад: 110 цагдаа (报警 bào jǐng = цагдаа дуудах), 119 гал түймэр, 120 түргэн тусламж (救护车 jiùhùchē). 救命！ (Туслаарай!/Аврагтун!) гэж зөвхөн жинхэнэ аюулд хашгирна; хажуугийн хүнээс тусламж хүсэхдээ 请帮帮我！ (Надад туслаач!) гэнэ.",
        ),
      ),
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "游客：请帮帮我！我朋友摔倒了，他的腿很疼。\n路人：别着急。他能走吗？\n游客：不能走。\n路人：我马上打120叫救护车。你们在哪儿？\n游客：我们在人民公园东门。\n路人：好。救护车十分钟就到。\n游客：太谢谢你了！",
          "游客：请帮帮我！我朋友摔倒了，他的腿很疼。 (Надад туслаач! Найз маань унаад хөл нь их өвдөж байна.)\n路人：别着急。他能走吗？ (Бүү сандар. Тэр алхаж чадах уу?)\n游客：不能走。 (Алхаж чадахгүй.)\n路人：我马上打120叫救护车。你们在哪儿？ (Би одоо 120 руу залгаж түргэн дуудъя. Та нар хаана байна?)\n游客：我们在人民公园东门。 (Бид Ардын цэцэрлэгт хүрээлэнгийн зүүн хаалган дээр байна.)\n路人：好。救护车十分钟就到。 (За. Түргэн арван минутад ирнэ.)\n游客：太谢谢你了！ (Танд маш их баярлалаа!)",
        ),
      ),
      note(bi("别 + verb = don't…: 别着急 (don't worry), 别动 (don't move).", "别 + үйл үг = битгий…: 别着急 (бүү сандар), 别动 (битгий хөдөл).")),
    ],
    vocabulary: [
      w("救命", "jiùmìng", "help! (save my life)", "туслаарай! аврагтун!"),
      w("帮", "bāng", "to help", "туслах"),
      w("摔倒", "shuāidǎo", "to fall over", "унах"),
      w("别着急", "bié zháojí", "don't worry, don't panic", "бүү сандар"),
      w("马上", "mǎshàng", "right away", "даруй, одоо"),
      w("救护车", "jiùhùchē", "ambulance", "түргэн тусламжийн машин"),
      w("报警", "bào jǐng", "to call the police", "цагдаа дуудах"),
      w("公园", "gōngyuán", "park", "цэцэрлэгт хүрээлэн"),
    ],
    examples: [
      ex("请帮帮我！", "Qǐng bāngbang wǒ!", "Надад туслаач!"),
      ex("我朋友摔倒了。", "Wǒ péngyou shuāidǎo le.", "Миний найз унасан."),
      ex("快打120！", "Kuài dǎ yāo èr líng!", "Хурдан 120 руу залга!"),
      ex("我的钱包丢了，我要报警。", "Wǒ de qiánbāo diū le, wǒ yào bào jǐng.", "Миний түрийвч алга болсон, би цагдаа дуудна."),
    ],
    quiz: quiz([
      q("q1", bi("The ambulance number in China is…", "Хятадад түргэн тусламжийн дугаар…"), [bi("110", "110"), bi("119", "119"), bi("120", "120")], 2),
      q("q2", bi("What happened to the friend?", "Найзад нь юу болсон бэ?"), [bi("He fell and hurt his leg", "Унаад хөл нь өвдсөн"), bi("He lost his wallet", "Түрийвчээ хаясан"), bi("He has a fever", "Халуурсан")], 0),
      q("q3", bi("别着急 means…", "别着急 нь…"), [bi("Hurry up", "Хурдал"), bi("Don't worry", "Бүү сандар"), bi("Call the police", "Цагдаа дууд")], 1),
    ]),
  },
);

/* ───────────── Module 5: Travel and transport ───────────── */

const gettingAround = lesson(
  "getting-around",
  bi("Getting around: 坐, 打车, 怎么去?", "Хотод зорчих: 坐, 打车, 怎么去?"),
  bi("Bus, metro, taxi and train, and how long it takes.", "Автобус, метро, такси, галт тэрэг, хэр удах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("坐 + vehicle", "坐 + тээврийн хэрэгсэл"),
        bi(
          "坐 (zuò, to sit) + vehicle = to go by: 坐地铁 by metro, 坐公交车 by bus, 坐火车 by train, 坐飞机 by plane. Bikes and horses use 骑 (qí): 骑自行车, 骑马. Taxi: 打车 (dǎ chē) or 坐出租车. On foot: 走路.\n\nAsk how with 怎么 + 去: 你怎么去公司？ (How do you get to work?) Answer: 我坐地铁去 (I go by metro).",
          "坐 (zuò, суух) + тээврийн хэрэгсэл = …-ээр явах: 坐地铁 метрогоор, 坐公交车 автобусаар, 坐火车 галт тэргээр, 坐飞机 онгоцоор. Дугуй, морьд 骑 (qí, унах): 骑自行车, 骑马. Такси: 打车 (dǎ chē) эсвэл 坐出租车. Явганаар: 走路.\n\nЯаж гэж 怎么 + 去-ээр асууна: 你怎么去公司？ (Чи компани руугаа яаж явдаг вэ?) Хариулт: 我坐地铁去 (Би метрогоор явдаг).",
        ),
      ),
      text(
        bi("From… to…, how long?", "…-аас …-хүртэл, хэр удах вэ?"),
        bi(
          "从 A 到 B = from A to B: 从这儿到机场 (from here to the airport). 要多长时间？ (How long does it take?) 坐地铁要四十分钟 (It takes forty minutes by metro).",
          "从 A 到 B = A-аас B хүртэл: 从这儿到机场 (эндээс нисэх буудал хүртэл). 要多长时间？ (Хэр удах вэ?) 坐地铁要四十分钟 (Метрогоор дөчин минут).",
        ),
      ),
      note(bi("Taxis and ride-hailing (滴滴 Dīdī) are cheap in China. Have your destination written in Chinese to show the driver.", "Хятадад такси, дуудлагын машин (滴滴 Диди) хямд. Очих газраа хятадаар бичээд жолоочид үзүүлбэл амар.")),
    ],
    vocabulary: [
      w("坐", "zuò", "to sit; to go by (vehicle)", "суух; …-ээр явах"),
      w("地铁", "dìtiě", "metro", "метро"),
      w("公交车", "gōngjiāochē", "bus", "автобус"),
      w("火车", "huǒchē", "train", "галт тэрэг"),
      w("飞机", "fēijī", "plane", "онгоц"),
      w("打车", "dǎ chē", "to take a taxi", "такси барих"),
      w("骑", "qí", "to ride", "унах"),
      w("从…到…", "cóng…dào…", "from… to…", "…-аас …-хүртэл"),
      w("机场", "jīchǎng", "airport", "нисэх онгоцны буудал"),
      w("多长时间", "duō cháng shíjiān", "how long", "хэр удах"),
    ],
    examples: [
      ex("你怎么去公司？", "Nǐ zěnme qù gōngsī?", "Чи компани руугаа яаж явдаг вэ?"),
      ex("我坐地铁去。", "Wǒ zuò dìtiě qù.", "Би метрогоор явдаг."),
      ex("我们打车去吧。", "Wǒmen dǎ chē qù ba.", "Такси бариад явцгаая."),
      ex("从这儿到机场要多长时间？", "Cóng zhèr dào jīchǎng yào duō cháng shíjiān?", "Эндээс нисэх буудал хүртэл хэр удах вэ?"),
      ex("坐地铁要四十分钟。", "Zuò dìtiě yào sìshí fēnzhōng.", "Метрогоор дөчин минут."),
    ],
    quiz: quiz([
      q("q1", bi("“By bike” uses which verb?", "“Дугуйгаар” гэхэд аль үйл үг вэ?"), [bi("坐", "坐"), bi("骑", "骑"), bi("开", "开")], 1),
      q("q2", bi("“How do you get to school?” is…", "“Чи сургууль руугаа яаж явдаг вэ?” нь…"), [bi("你怎么去学校？", "你怎么去学校？"), bi("你去学校怎么样？", "你去学校怎么样？"), bi("你为什么去学校？", "你为什么去学校？")], 0),
      q("q3", bi("从…到… means…", "从…到… нь…"), [bi("because… so…", "учир нь… тиймээс…"), bi("first… then…", "эхлээд… дараа нь…"), bi("from… to…", "…-аас …-хүртэл")], 2),
    ]),
  },
);

const ticket = lesson(
  "buying-a-ticket",
  bi("Buying a train ticket", "Галт тэрэгний тасалбар авах"),
  bi("张 for tickets, times, seats and platforms.", "Тасалбарын 张, цаг, суудал, тавцан."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("One ticket to…", "…руу нэг тасалбар"),
        bi(
          "张 (zhāng) is the measure word for flat things: tickets, paper, photos, tables, beds. 我要一张去西安的票 (I'd like a ticket to Xi'an). The place goes before 的票: “a to-Xi'an ticket”.\n\n单程 one-way, 往返 return. On the fast train (高铁 gāotiě) you choose 二等座 (second class) or 一等座 (first class).",
          "张 (zhāng) нь хавтгай зүйлийн тоо ширхэгийн үг: тасалбар, цаас, зураг, ширээ, ор. 我要一张去西安的票 (Надад Сиань руу нэг тасалбар өгөөч). Газрын нэр 的票-ийн өмнө ордог: “Сиань руу явах тасалбар”.\n\n单程 нэг талын, 往返 хоёр талын. Хурдны галт тэргэнд (高铁 gāotiě) 二等座 (хоёрдугаар зэрэг) эсвэл 一等座 (нэгдүгээр зэрэг) сонгоно.",
        ),
      ),
      text(
        bi("Times and platforms", "Цаг ба тавцан"),
        bi(
          "下一班高铁几点开？ (When does the next high-speed train leave?) 开 = to depart (for trains and buses), 到 = to arrive. 在几号站台上车？ (Which platform do I get on at?) 上车 get on, 下车 get off.",
          "下一班高铁几点开？ (Дараагийн хурдны галт тэрэг хэдэн цагт хөдлөх вэ?) 开 = хөдлөх (галт тэрэг, автобус), 到 = хүрэх. 在几号站台上车？ (Хэдэн дугаар тавцангаас суух вэ?) 上车 суух, 下车 буух.",
        ),
      ),
      note(bi("Train tickets in China are bought with your ID: foreigners use their passport (护照), at the station or online (12306).", "Хятадад галт тэрэгний тасалбарыг бичиг баримтаар авдаг: гадаадынхан паспортаараа (护照), буудал дээр эсвэл онлайнаар (12306).")),
    ],
    vocabulary: [
      w("张", "zhāng", "(measure word for flat things)", "(хавтгай зүйлийн тоо ширхэг)"),
      w("票", "piào", "ticket", "тасалбар"),
      w("火车站", "huǒchēzhàn", "railway station", "галт тэрэгний буудал"),
      w("高铁", "gāotiě", "high-speed train", "хурдны галт тэрэг"),
      w("二等座", "èrděngzuò", "second-class seat", "хоёрдугаар зэргийн суудал"),
      w("往返", "wǎngfǎn", "return (ticket)", "хоёр талын"),
      w("开", "kāi", "to depart (train, bus)", "хөдлөх"),
      w("站台", "zhàntái", "platform", "тавцан"),
      w("护照", "hùzhào", "passport", "паспорт"),
    ],
    examples: [
      ex("我要一张去西安的票。", "Wǒ yào yì zhāng qù Xī'ān de piào.", "Надад Сиань руу нэг тасалбар өгөөч."),
      ex("下一班高铁几点开？", "Xià yì bān gāotiě jǐ diǎn kāi?", "Дараагийн хурдны галт тэрэг хэдэн цагт хөдлөх вэ?"),
      ex("二等座多少钱？", "Èrděngzuò duōshao qián?", "Хоёрдугаар зэргийн суудал хэд вэ?"),
      ex("请出示您的护照。", "Qǐng chūshì nín de hùzhào.", "Паспортаа үзүүлнэ үү."),
      ex("在几号站台上车？", "Zài jǐ hào zhàntái shàng chē?", "Хэдэн дугаар тавцангаас суух вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Measure word for 票 (ticket)?", "票 (тасалбар)-ын тоо ширхэгийн үг?"), [bi("张", "张"), bi("双", "双"), bi("件", "件")], 0),
      q("q2", bi("“A ticket to Xi'an” is…", "“Сиань руу нэг тасалбар” нь…"), [bi("一张票去西安", "一张票去西安"), bi("一张去西安的票", "一张去西安的票"), bi("去一张西安票", "去一张西安票")], 1),
      q("q3", bi("往返 means…", "往返 нь…"), [bi("platform", "тавцан"), bi("one-way", "нэг талын"), bi("return", "хоёр талын")], 2),
    ]),
  },
);

const askingWay = lesson(
  "asking-the-way",
  bi("Asking the way: 怎么走?", "Зам асуух: 怎么走?"),
  bi("Left, right, straight on, near and far.", "Зүүн, баруун, чигээрээ, ойр, хол."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("How do I get to…?", "…руу яаж явах вэ?"),
        bi(
          "请问，地铁站怎么走？ (Excuse me, how do I get to the metro station?) 怎么走 = which way.\n\nDirections: 一直走 go straight on, 往左拐 turn left, 往右拐 turn right, 到路口 at the crossing, 过马路 cross the road, 红绿灯 traffic lights. 往 (wǎng) = towards: 往前走 walk forward.",
          "请问，地铁站怎么走？ (Уучлаарай, метроны буудал руу яаж явах вэ?) 怎么走 = аль замаар.\n\nЧиглэл: 一直走 чигээрээ яв, 往左拐 зүүн тийш эргэ, 往右拐 баруун тийш эргэ, 到路口 уулзвар дээр, 过马路 зам гарах, 红绿灯 гэрлэн дохио. 往 (wǎng) = …руу: 往前走 урагшаа яв.",
        ),
      ),
      text(
        bi("Where is it? Is it far?", "Хаана байна? Хол уу?"),
        bi(
          "Place words: 旁边 next to, 对面 opposite, 前边 in front, 后边 behind: 银行在超市对面 (The bank is opposite the supermarket).\n\n离 (lí) measures distance from a place: 这儿离天安门远吗？ (Is it far from here to Tiananmen?) 不远，走路十分钟 (Not far, ten minutes on foot).",
          "Байрлалын үгс: 旁边 хажууд, 对面 эсрэг талд, 前边 урд, 后边 ард: 银行在超市对面 (Банк супермаркетын эсрэг талд байдаг).\n\n离 (lí) нь газраас хэр хол болохыг заана: 这儿离天安门远吗？ (Эндээс Тяньаньмэнь хол уу?) 不远，走路十分钟 (Хол биш, алхаад арван минут).",
        ),
      ),
    ],
    vocabulary: [
      w("怎么走", "zěnme zǒu", "how do I get there?", "яаж явах вэ?"),
      w("一直走", "yìzhí zǒu", "go straight on", "чигээрээ явах"),
      w("往左拐", "wǎng zuǒ guǎi", "turn left", "зүүн тийш эргэх"),
      w("往右拐", "wǎng yòu guǎi", "turn right", "баруун тийш эргэх"),
      w("路口", "lùkǒu", "crossing, intersection", "уулзвар"),
      w("红绿灯", "hónglǜdēng", "traffic lights", "гэрлэн дохио"),
      w("对面", "duìmiàn", "opposite", "эсрэг талд"),
      w("旁边", "pángbiān", "next to", "хажууд"),
      w("离", "lí", "(distance) from", "-аас (зай)"),
      w("远", "yuǎn", "far", "хол"),
    ],
    examples: [
      ex("请问，地铁站怎么走？", "Qǐngwèn, dìtiězhàn zěnme zǒu?", "Уучлаарай, метроны буудал руу яаж явах вэ?"),
      ex("一直走，到第二个路口往右拐。", "Yìzhí zǒu, dào dì èr ge lùkǒu wǎng yòu guǎi.", "Чигээрээ яваад, хоёр дахь уулзвар дээр баруун тийш эргэ."),
      ex("银行在超市对面。", "Yínháng zài chāoshì duìmiàn.", "Банк супермаркетын эсрэг талд байдаг."),
      ex("这儿离天安门远吗？", "Zhèr lí Tiān'ānmén yuǎn ma?", "Эндээс Тяньаньмэнь хол уу?"),
      ex("不远，走路十分钟。", "Bù yuǎn, zǒu lù shí fēnzhōng.", "Хол биш, алхаад арван минут."),
    ],
    quiz: quiz([
      q("q1", bi("往左拐 means…", "往左拐 нь…"), [bi("turn right", "баруун тийш эргэ"), bi("go straight on", "чигээрээ яв"), bi("turn left", "зүүн тийш эргэ")], 2),
      q("q2", bi("“Is it far from here?” is…", "“Эндээс хол уу?” нь…"), [bi("离这儿远吗？", "离这儿远吗？"), bi("这儿怎么远？", "这儿怎么远？"), bi("远这儿吗？", "远这儿吗？")], 0),
      q("q3", bi("对面 means…", "对面 нь…"), [bi("next to", "хажууд"), bi("opposite", "эсрэг талд"), bi("behind", "ард")], 1),
    ]),
  },
);

const hotel = lesson(
  "at-the-hotel",
  bi("At the hotel and 把", "Зочид буудалд ба 把"),
  bi("Check in, report a problem, check out, and the 把 pattern.", "Бүртгүүлэх, асуудлаа хэлэх, гарах, 把-ийн хэлбэр."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Checking in and out", "Бүртгүүлэх ба гарах"),
        bi(
          "订 (dìng) = to book: 我订了一个房间 (I booked a room). 入住 check in, 退房 check out: 几点退房？ (What time is check-out?) You get a 房卡 (room key card); some hotels ask for a 押金 (deposit).\n\nProblems: 空调坏了 (The air conditioning is broken). 没有热水 (There's no hot water). 坏了 = broken.",
          "订 (dìng) = захиалах: 我订了一个房间 (Би өрөө захиалсан). 入住 буудалд орох, 退房 өрөөгөө хүлээлгэж гарах: 几点退房？ (Хэдэн цагт гарах вэ?) Танд 房卡 (өрөөний карт) өгнө; зарим буудал 押金 (барьцаа мөнгө) авдаг.\n\nАсуудал: 空调坏了 (Агааржуулагч эвдэрчихсэн). 没有热水 (Халуун ус алга). 坏了 = эвдэрсэн.",
        ),
      ),
      text(
        bi("把: doing something to an object", "把: юмыг ямар нэг байдалд оруулах"),
        bi(
          "把 (bǎ) moves the object before the verb, when you do something to it and it ends up somewhere or somehow: subject + 把 + object + verb + result.\n请把护照给我 (Please give me your passport). 我可以把行李放在这儿吗？ (Can I leave my luggage here?)\n\nThe verb can't stand alone after 把: something must follow it (给我, 放在这儿, 了…). 我把护照给 is wrong.",
          "把 (bǎ) нь тусагдахууныг үйл үгийн өмнө гаргана; юмыг хаа нэг газар эсвэл ямар нэг байдалд оруулахад хэрэглэнэ: эзэн + 把 + тусагдахуун + үйл үг + үр дүн.\n请把护照给我 (Паспортаа надад өгнө үү). 我可以把行李放在这儿吗？ (Ачаагаа энд үлдээж болох уу?)\n\n把-ийн дараах үйл үг ганцаараа зогсож болохгүй: ард нь ямар нэг зүйл (给我, 放在这儿, 了…) заавал байна. 我把护照给 гэвэл буруу.",
        ),
      ),
      note(bi("Mongolian “паспортаа өгөөч” already puts the object first, so 把 feels natural: 把护照 ≈ “паспортаа”.", "Монголоор “паспортаа өгөөч” гэхэд тусагдахуун урд ордог тул 把 ойлгомжтой: 把护照 ≈ “паспортаа”.")),
    ],
    vocabulary: [
      w("酒店", "jiǔdiàn", "hotel", "зочид буудал"),
      w("订", "dìng", "to book", "захиалах"),
      w("房间", "fángjiān", "room", "өрөө"),
      w("退房", "tuì fáng", "to check out", "өрөөгөө хүлээлгэж гарах"),
      w("房卡", "fángkǎ", "key card", "өрөөний карт"),
      w("押金", "yājīn", "deposit", "барьцаа мөнгө"),
      w("空调", "kōngtiáo", "air conditioning", "агааржуулагч"),
      w("坏", "huài", "broken; bad", "эвдэрсэн; муу"),
      w("把", "bǎ", "(moves the object before the verb)", "(тусагдахууныг урагшлуулна)"),
      w("行李", "xíngli", "luggage", "ачаа тээш"),
    ],
    examples: [
      ex("我订了一个房间，我叫巴特。", "Wǒ dìng le yí ge fángjiān, wǒ jiào Bātè.", "Би өрөө захиалсан, намайг Бат гэдэг."),
      ex("请把护照给我。", "Qǐng bǎ hùzhào gěi wǒ.", "Паспортаа надад өгнө үү."),
      ex("我的房间空调坏了。", "Wǒ de fángjiān kōngtiáo huài le.", "Миний өрөөний агааржуулагч эвдэрчихсэн."),
      ex("我可以把行李放在这儿吗？", "Wǒ kěyǐ bǎ xíngli fàng zài zhèr ma?", "Ачаагаа энд үлдээж болох уу?"),
      ex("几点退房？", "Jǐ diǎn tuì fáng?", "Хэдэн цагт өрөөгөө хүлээлгэж гарах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Which 把 sentence is correct?", "Аль 把-тэй өгүүлбэр зөв бэ?"), [bi("请把护照给我。", "请把护照给我。"), bi("请把给我护照。", "请把给我护照。"), bi("请把护照给。", "请把护照给。")], 0),
      q("q2", bi("退房 means…", "退房 нь…"), [bi("to book a room", "өрөө захиалах"), bi("to check out", "өрөөгөө хүлээлгэж гарах"), bi("to change rooms", "өрөө солих")], 1),
      q("q3", bi("“The air conditioning is broken” is…", "“Агааржуулагч эвдэрчихсэн” нь…"), [bi("空调很坏。", "空调很坏。"), bi("空调没有坏。", "空调没有坏。"), bi("空调坏了。", "空调坏了。")], 2),
    ]),
  },
);

const weekendTrip = lesson(
  "conversation-a-weekend-trip",
  bi("Conversation: a weekend trip", "Яриа: амралтын өдрийн аялал"),
  bi("Plan a day trip to Tianjin.", "Тяньжин руу нэг өдрийн аялал төлөвлөх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小王：巴特，这个周末你有什么打算？\n巴特：我打算去天津玩儿。坐高铁只要半个小时。\n小王：真快！你打算怎么安排？\n巴特：先去古文化街，然后去吃包子。晚上坐船游海河。\n小王：听起来不错！你订酒店了吗？\n巴特：还没订。我想当天回来，不住酒店。\n小王：那你早点儿买票吧，周末人很多。\n巴特：好，我今天晚上就买。",
          "小王：巴特，这个周末你有什么打算？ (Бат аа, энэ амралтын өдрөөр чамд ямар төлөвлөгөө байна?)\n巴特：我打算去天津玩儿。坐高铁只要半个小时。 (Тяньжин руу зугаалахаар бодож байна. Хурдны галт тэргээр ердөө хагас цаг.)\n小王：真快！你打算怎么安排？ (Ямар хурдан бэ! Яаж төлөвлөж байна?)\n巴特：先去古文化街，然后去吃包子。晚上坐船游海河。 (Эхлээд Эртний соёлын гудамж руу очоод, дараа нь бууз идэхээр явна. Орой нь завиар Хайхэ мөрнөөр аялна.)\n小王：听起来不错！你订酒店了吗？ (Сонсоход сайхан байна! Зочид буудал захиалсан уу?)\n巴特：还没订。我想当天回来，不住酒店。 (Хараахан захиалаагүй. Тэр өдөртөө буцаж ирмээр байна, буудалд хонохгүй.)\n小王：那你早点儿买票吧，周末人很多。 (Тэгвэл тасалбараа эрт ав, амралтын өдөр хүн их байдаг.)\n巴特：好，我今天晚上就买。 (За, өнөө орой л авъя.)",
        ),
      ),
      note(bi("就 before a verb can mean “right then, as soon as”: 我今天晚上就买 (I'll buy it this very evening).", "Үйл үгийн өмнөх 就 нь “даруй, яг тэр үед” гэсэн утгатай: 我今天晚上就买 (Өнөө орой л авъя).")),
    ],
    vocabulary: [
      w("安排", "ānpái", "to arrange; plan", "зохион байгуулах; төлөвлөгөө"),
      w("只", "zhǐ", "only", "зөвхөн, ердөө"),
      w("半个小时", "bàn ge xiǎoshí", "half an hour", "хагас цаг"),
      w("包子", "bāozi", "steamed bun", "бууз"),
      w("船", "chuán", "boat", "завь, усан онгоц"),
      w("听起来", "tīng qǐlai", "it sounds…", "сонсоход…"),
      w("当天", "dàngtiān", "the same day", "тэр өдөртөө"),
      w("早点儿", "zǎo diǎnr", "a bit earlier, early", "эрт"),
    ],
    examples: [
      ex("这个周末你有什么打算？", "Zhè ge zhōumò nǐ yǒu shénme dǎsuàn?", "Энэ амралтын өдөр чамд ямар төлөвлөгөө байна?"),
      ex("坐高铁只要半个小时。", "Zuò gāotiě zhǐ yào bàn ge xiǎoshí.", "Хурдны галт тэргээр ердөө хагас цаг."),
      ex("你订酒店了吗？", "Nǐ dìng jiǔdiàn le ma?", "Чи зочид буудал захиалсан уу?"),
      ex("你早点儿买票吧。", "Nǐ zǎo diǎnr mǎi piào ba.", "Тасалбараа эрт аваарай."),
    ],
    quiz: quiz([
      q("q1", bi("How long does the train to Tianjin take?", "Тяньжин хүртэл галт тэргээр хэр удах вэ?"), [bi("Two hours", "Хоёр цаг"), bi("Half an hour", "Хагас цаг"), bi("Ten minutes", "Арван минут")], 1),
      q("q2", bi("Will 巴特 stay in a hotel?", "Бат зочид буудалд хонох уу?"), [bi("Yes, two nights", "Тийм, хоёр шөнө"), bi("Yes, one night", "Тийм, нэг шөнө"), bi("No, he'll come back the same day", "Үгүй, тэр өдөртөө буцна")], 2),
      q("q3", bi("Why should he buy the ticket early?", "Яагаад тасалбараа эрт авах ёстой вэ?"), [bi("Many people travel at the weekend", "Амралтын өдөр хүн их"), bi("Tickets get more expensive", "Тасалбар үнэтэй болно"), bi("The station closes", "Буудал хаагдана")], 0),
    ]),
  },
);

export const chineseA2Part2: Module[] = [
  mod(2, "plans-and-the-future", bi("Plans and the future", "Төлөвлөгөө ба ирээдүй"), bi("要, 会, 打算, 想, and 会 / 能 / 可以 for “can”.", "要, 会, 打算, 想, “чадах” гэсэн 会 / 能 / 可以."), [future, wouldLike, makingPlans, canMay, meetingFriend]),
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Measure words for clothes, 比 and 最, trying on and paying.", "Хувцасны тоо ширхэгийн үг, 比 ба 最, өмсөж үзэх, төлбөр."), [clothes, comparing, atTheShop, paying, present]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, what hurts, the pharmacy, the doctor (因为…所以…) and emergencies.", "Бие, өвдөлт, эмийн сан, эмч (因为…所以…), яаралтай тусламж."), [body, whatHurts, pharmacy, doctor, emergency]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("坐 and 打车, train tickets, 怎么走, hotels and 把.", "坐 ба 打车, галт тэрэгний тасалбар, 怎么走, зочид буудал, 把."), [gettingAround, ticket, askingWay, hotel, weekendTrip]),
];
