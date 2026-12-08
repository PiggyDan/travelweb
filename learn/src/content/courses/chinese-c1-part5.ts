import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C1 (Advanced), modules 9–10, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 9: Nuance and tone ───────────── */

const m9 = [
  L(
    "zc1-modal-particles",
    ["Tone particles: 嘛, 呗, 罢了, 而已", "Өнгө аясын сул үгс: 嘛, 呗, 罢了, 而已"],
    ["Small words at the end of a sentence that change its attitude.", "Өгүүлбэрийн төгсгөлд ирж хандлагыг нь өөрчилдөг жижиг үгс."],
    25,
    [
      T(
        "嘛 and 呗: obvious and casual",
        "嘛 ба 呗: илэрхий ба хайхрамжгүй",
        "嘛 marks something as obvious, often with mild impatience or persuasion: 这是我的事嘛！ (This is my business, obviously!), 有话好好说嘛 (Come on, let's talk calmly). It also softens a request: 你就去嘛 (Oh, just go).\n\n呗 (bei) is casual and a bit resigned or offhand: 'well then, just…': 不懂就问呗 (If you don't understand, just ask), 想去就去呗 (If you want to go, then go). 呗 can sound careless or rude to someone older, so use it with friends.",
        "嘛 нь ямар нэг зүйлийг илэрхий гэж тэмдэглэнэ, ихэвчлэн үл ялиг тэвчээргүй эсвэл ятгах өнгөтэй: 这是我的事嘛！ (Энэ чинь миний л асуудал шүү дээ!), 有话好好说嘛 (За, тайван ярилцъя л даа). Мөн хүсэлтийг зөөлрүүлнэ: 你就去嘛 (Зүгээр л яваад өгөөч дээ).\n\n呗 (bei) хайхрамжгүй, жаахан эвлэрсэн өнгөтэй: «за тэгвэл зүгээр л…»: 不懂就问呗 (Ойлгохгүй бол асуучих л даа), 想去就去呗 (Явмаар байвал яв л даа). 呗 ахмад хүнд хайхрамжгүй, бүдүүлэг сонсогдож болох тул найзуудтайгаа хэрэглэ.",
      ),
      T(
        "罢了 and 而已: only, merely",
        "罢了 ба 而已: зөвхөн, дөнгөж",
        "罢了 and 而已 mean 'that's all, merely' and play something down. They often combine with 只是 / 不过 / 只: 我只是随便问问罢了 (I was just asking, that's all), 这不过是个开始而已 (This is merely the beginning). 而已 is a little more written; 罢了 a little more spoken.\n\nThey are useful for modesty: 我只是做了自己应该做的事而已 (I only did what I should have done).",
        "罢了 ба 而已 «тэгээд л болоо, зөвхөн» гэсэн утгатай бөгөөд ямар нэг зүйлийг багасгаж хэлнэ. Ихэвчлэн 只是 / 不过 / 只-тэй хослоно: 我只是随便问问罢了 (Би зүгээр л асуусан юм, тэгээд л болоо), 这不过是个开始而已 (Энэ дөнгөж эхлэл). 而已 арай илүү бичгийн; 罢了 арай илүү ярианы.\n\nДаруу байхад хэрэгтэй: 我只是做了自己应该做的事而已 (Би зөвхөн хийх ёстой зүйлээ л хийсэн).",
      ),
      N("Mongolian has its own particles with similar jobs: «шүү дээ», «л даа», «л». 嘛 ≈ «шүү дээ», 呗 ≈ «л даа», 而已 ≈ «л, тэгээд л болоо».", "Монгол хэлэнд ижил үүрэгтэй сул үгс бий: «шүү дээ», «л даа», «л». 嘛 ≈ «шүү дээ», 呗 ≈ «л даа», 而已 ≈ «л, тэгээд л болоо»."),
    ],
    [
      ["嘛", "ma", "particle: obviously, come on", "шүү дээ"],
      ["呗", "bei", "particle: well then, just (casual)", "л даа"],
      ["罢了", "bàle", "that's all, merely", "тэгээд л болоо"],
      ["而已", "éryǐ", "only, merely", "зөвхөн, л"],
      ["随便", "suíbiàn", "casually, as one likes", "зүгээр л, дураараа"],
      ["不过", "búguò", "only, merely; but", "зөвхөн; гэвч"],
    ],
    [
      ["别生气嘛，我开玩笑的。", "Bié shēngqì ma, wǒ kāi wánxiào de.", "Битгий уурла л даа, би тоглосон юм."],
      ["没带伞？那就淋雨呗。", "Méi dài sǎn? Nà jiù lín yǔ bei.", "Шүхэр аваагүй юу? Тэгвэл бороонд норох л байлгүй."],
      ["我只是运气好而已。", "Wǒ zhǐshì yùnqi hǎo éryǐ.", "Би зүгээр л азтай байсан юм."],
    ],
    [
      ["Which particle marks something as obvious?", "Аль сул үг ямар нэг зүйлийг илэрхий гэж тэмдэглэдэг вэ?", ["而已", "嘛", "罢了", "吗"], 1],
      ["Which particle may sound offhand to an older person?", "Аль сул үг ахмад хүнд хайхрамжгүй сонсогдож болох вэ?", ["呗", "嘛", "吗", "呢"], 0],
      ["这不过是个开始而已 means…", "这不过是个开始而已 гэдэг нь…", ["This is the end.", "This is merely the beginning.", "This isn't a beginning.", "It began long ago."], 1],
      ["Which word often combines with 罢了 and 而已?", "罢了, 而已-тэй аль үг ихэвчлэн хослодог вэ?", ["只是", "因为", "已经", "所以"], 0],
    ],
  ),
  L(
    "zc1-double-negatives",
    ["Double negatives for emphasis", "Онцлох давхар үгүйсгэл"],
    ["非…不可, 不得不, 没有…不, 不是不…: negatives that make a strong positive.", "非…不可, 不得不, 没有…不, 不是不…: хүчтэй батлал болох үгүйсгэлүүд."],
    25,
    [
      T(
        "Strong necessity and 'everyone'",
        "Хүчтэй шаардлага ба «хүн бүр»",
        "非…不可 means 'must absolutely, cannot do without': 这件事非你去不可 (You absolutely have to go for this). It can also express determination: 我今天非把这本书看完不可 (I'm determined to finish this book today). In speech 不可 is sometimes dropped: 我非去!\n\n没有…不… means 'there is no… that doesn't…', i.e. 'every…': 没有人不喜欢她 (There is nobody who doesn't like her = everyone likes her). 没有一个…不… is even stronger. 无…不… is the written version: 无人不知 (everyone knows).",
        "非…不可 «заавал, … хийхгүй бол болохгүй» гэсэн утгатай: 这件事非你去不可 (Энэ ажилд заавал чи явах ёстой). Мөн шийдэмгий байдлыг илэрхийлнэ: 我今天非把这本书看完不可 (Би өнөөдөр энэ номыг заавал уншиж дуусгана). Ярианд 不可-г заримдаа орхино: 我非去! (Би заавал явна!)\n\n没有…不… «…-гүй … байхгүй», өөрөөр хэлбэл «бүх …» гэсэн утгатай: 没有人不喜欢她 (Түүнд дургүй хүн байхгүй = бүгд түүнд дуртай). 没有一个…不… бүр ч хүчтэй. 无…不… нь бичгийн хувилбар: 无人不知 (мэдэхгүй хүн гэж үгүй).",
      ),
      T(
        "不是不…，而是…: not that… but",
        "不是不…，而是…: … биш, харин …",
        "不是不 + verb softens a refusal and explains: 我不是不想帮你，而是真的没时间 (It's not that I don't want to help you; I really have no time). 不能不 means 'cannot but, must': 这个问题我们不能不考虑 (We have to consider this problem). 不得不 (B2) means 'be forced to'.\n\nDouble negatives are emphatic. Compare 大家都知道 (everyone knows) with 没有人不知道 (there's no one who doesn't know): the second sounds stronger and more rhetorical.",
        "不是不 + үйл үг нь татгалзлыг зөөлрүүлж, тайлбарлана: 我不是不想帮你，而是真的没时间 (Би чамд туслахыг хүсэхгүй байгаа юм биш, үнэхээр завгүй байна). 不能不 «… хийхээс аргагүй, заавал» гэсэн утгатай: 这个问题我们不能不考虑 (Энэ асуудлыг бид заавал бодолцох ёстой). 不得不 (B2) «албадан …» гэсэн утгатай.\n\nДавхар үгүйсгэл онцлох шинжтэй. 大家都知道 (бүгд мэднэ) ба 没有人不知道 (мэдэхгүй хүн байхгүй)-г харьцуул: хоёр дахь нь илүү хүчтэй, риторик сонсогдоно.",
      ),
      N("Mongolian uses the same trick: «мэдэхгүй хүн гэж үгүй», «явахгүй бол болохгүй».", "Монгол хэлэнд ч ийм арга бий: «мэдэхгүй хүн гэж үгүй», «явахгүй бол болохгүй»."),
    ],
    [
      ["非…不可", "fēi… bùkě", "must absolutely", "заавал … ёстой"],
      ["没有…不", "méiyǒu… bù", "there is no… that doesn't (= all)", "…-гүй … байхгүй"],
      ["无人不知", "wú rén bù zhī", "everyone knows", "мэдэхгүй хүн гэж үгүй"],
      ["不能不", "bù néng bù", "cannot but, must", "… хийхээс аргагүй"],
      ["不是不…而是", "bú shì bù… ér shì", "it's not that… but rather", "… биш, харин …"],
      ["决心", "juéxīn", "determination", "шийдэмгий байдал"],
    ],
    [
      ["要学好中文，非下功夫不可。", "Yào xuéhǎo Zhōngwén, fēi xià gōngfu bùkě.", "Хятад хэлийг сайн сурахын тулд заавал хичээх ёстой."],
      ["在蒙古，没有人不知道成吉思汗。", "Zài Měnggǔ, méiyǒu rén bù zhīdào Chéngjísīhán.", "Монголд Чингис хааныг мэдэхгүй хүн гэж үгүй."],
      ["我不是不愿意，而是做不到。", "Wǒ bú shì bú yuànyì, ér shì zuò bu dào.", "Би хүсэхгүй байгаа юм биш, хийж чадахгүй байна."],
    ],
    [
      ["没有人不喜欢她 means…", "没有人不喜欢她 гэдэг нь…", ["Nobody likes her.", "Everyone likes her.", "Some people like her.", "She likes nobody."], 1],
      ["Which expresses strong necessity?", "Аль нь хүчтэй шаардлагыг илэрхийлж байна вэ?", ["非…不可", "不是不…而是", "罢了", "差点儿"], 0],
      ["我不是不想去，而是没时间 — does the speaker want to go?", "我不是不想去，而是没时间 — ярьж буй хүн явахыг хүсч байна уу?", ["No", "Yes, but has no time", "Doesn't know", "Has already gone"], 1],
      ["What is the written form of 没有人不知道?", "没有人不知道-ийн бичгийн хэлбэр аль вэ?", ["人人不知", "无人知道", "无人不知", "不知人无"], 2],
    ],
  ),
  L(
    "zc1-polite-refusal",
    ["Indirect refusal and euphemism", "Шууд бус татгалзал ба эвфемизм"],
    ["Understand what Chinese speakers mean when they don't say 'no'.", "Хятадууд «үгүй» гэж хэлэхгүй байхдаа юу хэлж буйг ойлгох."],
    25,
    [
      T(
        "How 'no' is said without 'no'",
        "«Үгүй»-г «үгүй»-гүйгээр хэрхэн хэлэх вэ",
        "In Chinese, a direct 不行 can damage the relationship, so refusals are often indirect. 我考虑考虑 / 我们研究一下 (I'll think about it / we'll look into it) frequently means 'probably not'. 这个恐怕不太方便 (I'm afraid this isn't very convenient) = no. 再说吧 (let's talk about it later) = not now, maybe never. 有点难度 (it's a bit difficult) = very difficult or impossible.\n\nA C1 listener reads the situation (看情况) and the tone, not just the words. If someone says 原则上可以 (in principle, yes), expect conditions.",
        "Хятадад шууд 不行 (болохгүй) харилцааг сүйтгэж болох тул татгалзал ихэвчлэн шууд бус байдаг. 我考虑考虑 / 我们研究一下 (Бодож үзье / судалж үзье) нь ихэнхдээ «магадгүй үгүй» гэсэн утгатай. 这个恐怕不太方便 (Энэ тийм ч тохиромжгүй байх) = үгүй. 再说吧 (дараа ярья) = одоо биш, магадгүй хэзээ ч үгүй. 有点难度 (жаахан хэцүү) = маш хэцүү эсвэл боломжгүй.\n\nC1 түвшний сонсогч зөвхөн үгийг биш, нөхцөл байдал (看情况), өнгө аясыг уншдаг. Хэн нэгэн 原则上可以 (зарчмын хувьд болно) гэвэл нөхцөл тавина гэж хүлээ.",
      ),
      T(
        "Euphemisms (委婉语)",
        "Эвфемизм (委婉语)",
        "委婉语 replace unpleasant words: 去世 / 走了 (passed away) instead of 死, 身体不舒服 (unwell) for serious illness, 上了年纪 (getting on in years) instead of 老, 发福 (to put on weight, literally 'to become prosperous') instead of 胖, 洗手间 for 厕所, 下岗 / 被优化 (laid off) instead of 被开除 (fired).\n\nTo refuse an invitation politely, give a reason and a thanks: 谢谢您的好意，可惜那天我已经有安排了 (Thank you for your kindness; unfortunately I already have plans that day).",
        "委婉语 тааламжгүй үгсийг орлоно: 死 (үхэх)-ийн оронд 去世 / 走了 (нас барах, явах), хүнд өвчний оронд 身体不舒服 (бие тавгүй), 老 (хөгшин)-ийн оронд 上了年纪 (нас өндөр болсон), 胖 (тарган)-ий оронд 发福 (биежих, шууд утгаараа «баяжих»), 厕所-ийн оронд 洗手间 (ариун цэврийн өрөө), 被开除 (ажлаас халагдах)-ийн оронд 下岗 / 被优化 (цомхотгогдох).\n\nУрилгаас эелдэгээр татгалзахдаа шалтгаан, талархал хэлнэ: 谢谢您的好意，可惜那天我已经有安排了 (Сайхан сэтгэлд тань баярлалаа, харамсалтай нь тэр өдөр надад төлөвлөгөө байна).",
      ),
      N("Mongolian also avoids death words: «бурхан болох», «насан өөд болох» are the Mongolian 去世.", "Монголчууд ч үхлийн үгнээс зайлсхийдэг: «бурхан болох», «насан өөд болох» нь монгол хэлний 去世."),
    ],
    [
      ["考虑", "kǎolǜ", "to consider", "бодолцох"],
      ["恐怕", "kǒngpà", "I'm afraid (that)", "… байх гэж айж байна"],
      ["委婉", "wěiwǎn", "tactful, indirect", "уян зөөлөн, шууд бус"],
      ["去世", "qùshì", "to pass away", "нас барах"],
      ["发福", "fāfú", "to put on weight (polite)", "биежих"],
      ["好意", "hǎoyì", "kindness, good intention", "сайхан сэтгэл"],
    ],
    [
      ["这个要求恐怕有点难度。", "Zhège yāoqiú kǒngpà yǒudiǎn nándù.", "Энэ шаардлага арай хэцүү байх."],
      ["谢谢您的好意，可惜我那天已经有安排了。", "Xièxie nín de hǎoyì, kěxī wǒ nà tiān yǐjīng yǒu ānpái le.", "Сайхан сэтгэлд тань баярлалаа, харамсалтай нь тэр өдөр надад төлөвлөгөө бий."],
      ["他爷爷去年去世了。", "Tā yéye qùnián qùshì le.", "Түүний өвөө өнгөрсөн жил нас барсан."],
    ],
    [
      ["A partner says 我们研究一下. What does it often mean?", "Түнш 我们研究一下 гэвэл ихэнхдээ юу гэсэн үг вэ?", ["Yes, immediately", "Probably not", "We will research for years", "We agree completely"], 1],
      ["Which is a euphemism for 'died'?", "Аль нь «нас барсан» гэсэн эвфемизм вэ?", ["发福", "下岗", "去世", "上了年纪"], 2],
      ["What does 原则上可以 suggest?", "原则上可以 юуг илтгэдэг вэ?", ["Absolutely no", "Yes, but with conditions", "No principles", "It's free"], 1],
      ["Which is the politest way to refuse an invitation?", "Урилгаас татгалзах хамгийн эелдэг арга аль вэ?", ["不去。", "没兴趣。", "我不想去。", "谢谢您的好意，可惜那天我已经有安排了。"], 3],
    ],
  ),
  L(
    "zc1-dao-que-pianpian",
    ["倒, 却 and 偏偏: against expectation", "倒, 却 ба 偏偏: хүлээлтийн эсрэг"],
    ["Show surprise, contrast and stubbornness with three small adverbs.", "Гурван жижиг дайвар үгээр гайхшрал, эсрэгцэл, зөрүүд байдлыг харуулах."],
    25,
    [
      T(
        "却 and 倒",
        "却 ба 倒",
        "却 (què) marks a contrast with what was expected or with the first clause; it goes after the subject: 他很有钱，却不快乐 (He's rich, yet he's not happy). It is more written than 但是 and can combine with it: 但他却….\n\n倒 (dào) also marks the unexpected, but with a lighter, often positive or ironic tone: 这家店不大，菜倒挺好吃的 (This place isn't big, but the food is actually quite good). 你说得倒容易！ (That's easy for you to say!). 倒是 is common in speech: 他倒是没说什么 (Actually he didn't say anything).",
        "却 (què) нь хүлээж байснаас эсвэл эхний өгүүлбэрээс ялгаатайг тэмдэглэнэ; эзэн үгийн дараа байрлана: 他很有钱，却不快乐 (Тэр их баян, гэтэл аз жаргалгүй). 但是-ээс илүү бичгийн бөгөөд түүнтэй хослож болно: 但他却….\n\n倒 (dào) мөн гэнэтийн зүйлийг тэмдэглэх боловч илүү хөнгөн, ихэвчлэн эерэг эсвэл егөөдлийн өнгөтэй: 这家店不大，菜倒挺好吃的 (Энэ газар том биш ч хоол нь харин их амттай). 你说得倒容易！ (Чамд хэлэхэд амархан л даа!). 倒是 ярианд түгээмэл: 他倒是没说什么 (Тэр харин юу ч хэлсэнгүй).",
      ),
      T(
        "偏偏: just, stubbornly, as luck would have it",
        "偏偏: яг л, зөрүүдлэн, аз болоход",
        "偏偏 (piānpiān) has two uses. First, deliberately going against advice or expectation: 大家都劝他别去，他偏偏要去 (Everyone told him not to go, but he insisted on going). Second, bad luck, things going against your wishes: 我急着出门，偏偏电梯坏了 (I was in a hurry to leave, and just then the lift broke down).\n\n偏 alone (without repeating) is also used in speech: 你不让我说，我偏说！ (You don't want me to say it? I'll say it anyway!).",
        "偏偏 (piānpiān) хоёр хэрэглээтэй. Нэгдүгээрт, зөвлөгөө эсвэл хүлээлтийн эсрэг зориуд үйлдэх: 大家都劝他别去，他偏偏要去 (Бүгд түүнийг битгий яв гэж ятгасан ч тэр зөрүүдлэн явахаар болов). Хоёрдугаарт, азгүйтэл, хүслийн эсрэг болох: 我急着出门，偏偏电梯坏了 (Би яаран гарах гэтэл яг тэр үед цахилгаан шат эвдэрчихэв).\n\n偏 ганцаараа (давхарлахгүйгээр) ярианд хэрэглэгдэнэ: 你不让我说，我偏说！ (Намайг битгий хэл гэж байна уу? Би заавал хэлнэ!).",
      ),
      N("却 = yet (neutral contrast); 倒 = actually, surprisingly (lighter); 偏偏 = stubbornly / just my luck.", "却 = гэтэл (саармаг эсэргүүцэл); 倒 = харин, гэнэт (хөнгөн); 偏偏 = зөрүүдлэн / яг л азгүйтэл."),
    ],
    [
      ["却", "què", "yet, but (contrast)", "гэтэл, харин"],
      ["倒", "dào", "actually, contrary to expectation", "харин, гэнэт"],
      ["偏偏", "piānpiān", "stubbornly; as luck would have it", "зөрүүдлэн; яг л"],
      ["劝", "quàn", "to advise, to persuade", "ятгах, зөвлөх"],
      ["急着", "jízhe", "in a hurry to", "яаран"],
      ["电梯", "diàntī", "lift, elevator", "цахилгаан шат"],
    ],
    [
      ["天气预报说晴天，却下了一整天雨。", "Tiānqì yùbào shuō qíngtiān, què xià le yì zhěng tiān yǔ.", "Цаг агаарын мэдээ цэлмэг гэсэн, гэтэл өдөржин бороо оров."],
      ["这个办法听起来奇怪，效果倒不错。", "Zhège bànfǎ tīng qǐlái qíguài, xiàoguǒ dào búcuò.", "Энэ арга сонсоход хачин ч үр дүн нь харин сайн."],
      ["我今天没带伞，偏偏下起了大雨。", "Wǒ jīntiān méi dài sǎn, piānpiān xià qǐ le dà yǔ.", "Би өнөөдөр шүхэр аваагүй, яг тэгтэл аадар бороо орж эхлэв."],
    ],
    [
      ["Which word shows stubbornly going against advice?", "Аль үг зөвлөгөөний эсрэг зөрүүдлэн үйлдэхийг харуулдаг вэ?", ["却", "偏偏", "倒", "而已"], 1],
      ["你说得倒容易 expresses…", "你说得倒容易 юуг илэрхийлж байна вэ?", ["praise", "irony: it's easy for you to say", "agreement", "a question"], 1],
      ["Where does 却 go?", "却 хаана байрлах вэ?", ["Before the subject", "After the subject", "At the end", "After the object"], 1],
      ["Choose: 我正要出门，___有客人来了。", "Сонго: 我正要出门，___有客人来了。", ["偏偏", "倒是", "罢了", "而已"], 0],
    ],
  ),
  L(
    "zc1-dialogue-between-lines",
    ["Dialogue: reading between the lines", "Харилцан яриа: мөр хооронд унших"],
    ["A Mongolian intern learns what her Chinese colleagues really mean.", "Монгол дадлагажигч хятад хамтрагчдынхаа үнэхээр юу хэлж буйг ойлгож сурна."],
    30,
    [
      T(
        "After the meeting",
        "Хурлын дараа",
        "诺敏：张姐，刚才我提的建议，李总说“考虑考虑”，是不是有希望？\n张姐：嗯……我看不见得。李总说“考虑考虑”，一般就是不太同意。\n诺敏：那他为什么不直接说呢？\n张姐：直接说多伤面子嘛。他不是不喜欢你的想法，而是觉得现在时机不对。\n诺敏：原来如此。可是我觉得这个想法挺好的呀。\n张姐：好倒是好，就是预算不够。你偏偏在年底提，大家都在算账呢。\n诺敏：那我该怎么办？\n张姐：别灰心。明年初再提一次，带上数据，非让他们看到效果不可。我只是给你提个醒罢了。\n诺敏：谢谢张姐！您说得太有道理了。",
        "Орчуулга:\nНомин: Жан эгч ээ, түрүүн миний дэвшүүлсэн саналд Ли захирал «бодож үзье» гэсэн, найдвар байна уу?\nЖан эгч: Хм… тийм гэж бодохгүй байна. Ли захирал «бодож үзье» гэвэл ихэвчлэн тийм ч таатай биш гэсэн үг.\nНомин: Тэгвэл яагаад шууд хэлдэггүй юм бэ?\nЖан эгч: Шууд хэлбэл нүүр хичнээн алдуулах билээ. Тэр чиний санаанд дургүй байгаа юм биш, одоо цаг нь тохирохгүй байна гэж бодож байгаа юм.\nНомин: Тийм юм байна. Гэхдээ энэ санаа их сайн гэж би бодож байна шүү дээ.\nЖан эгч: Сайн нь харин сайн, гэхдээ төсөв хүрэлцэхгүй. Чи яг жилийн эцэст дэвшүүлчихлээ, бүгд тооцоо хийж байгаа үе.\nНомин: Тэгвэл би яах ёстой вэ?\nЖан эгч: Бүү шантар. Ирэх оны эхээр тоо баримттай нь дахин дэвшүүл, үр дүнг нь заавал харуулах хэрэгтэй. Би зүгээр л сануулж байгаа юм.\nНомин: Баярлалаа, Жан эгч ээ! Таны хэлсэн үнэхээр зөв.",
      ),
      T(
        "What Nomin learned",
        "Номин юу сурсан бэ",
        "The dialogue uses most of the module: 考虑考虑 as indirect refusal, 不见得, 嘛 (obviously), 不是不…而是, 倒是 (it's good, admittedly), 偏偏 (of all times, at the end of the year), 非…不可, 罢了. Notice also 张姐 (Big Sister Zhang): calling an older female colleague 姐 is friendly and respectful in Chinese offices, a bit like Mongolian «эгч».\n\n提个醒 means 'to give a reminder, a heads-up', and 原来如此 'so that's how it is'.",
        "Яриа модулийн ихэнхийг хэрэглэж байна: шууд бус татгалзал болох 考虑考虑, 不见得, 嘛 (илэрхий), 不是不…而是, 倒是 (сайн нь л сайн), 偏偏 (яг жилийн эцэст), 非…不可, 罢了. Мөн 张姐 (Жан эгч)-ийг анзаар: хятад оффист ахмад эмэгтэй хамтрагчаа 姐 гэж дуудах нь найрсаг, хүндэтгэлтэй, монгол «эгч»-тэй төстэй.\n\n提个醒 «сануулах», 原来如此 «тийм юм байна» гэсэн утгатай.",
      ),
      N("At C1, understanding the unsaid is as important as understanding the words.", "C1 түвшинд хэлээгүй зүйлийг ойлгох нь үгийг ойлгохтой адил чухал."),
    ],
    [
      ["伤面子", "shāng miànzi", "to hurt someone's face (dignity)", "нүүр алдуулах"],
      ["时机", "shíjī", "timing, opportunity", "цаг үе, боломж"],
      ["预算", "yùsuàn", "budget", "төсөв"],
      ["灰心", "huīxīn", "to lose heart", "шантрах"],
      ["提醒", "tíxǐng", "to remind", "сануулах"],
      ["原来如此", "yuánlái rúcǐ", "so that's how it is", "тийм юм байна"],
    ],
    [
      ["李总说“考虑考虑”，一般就是不太同意。", "Lǐ zǒng shuō “kǎolǜ kǎolǜ”, yìbān jiù shì bú tài tóngyì.", "Ли захирал «бодож үзье» гэвэл ихэвчлэн тийм ч таатай биш гэсэн үг."],
      ["他不是不喜欢你的想法，而是觉得时机不对。", "Tā bú shì bù xǐhuan nǐ de xiǎngfǎ, ér shì juéde shíjī bú duì.", "Тэр чиний санаанд дургүй байгаа юм биш, цаг нь тохирохгүй гэж бодож байгаа юм."],
      ["别灰心，明年再试一次。", "Bié huīxīn, míngnián zài shì yí cì.", "Бүү шантар, ирэх жил дахин оролдоорой."],
    ],
    [
      ["What did Manager Li's 考虑考虑 really mean?", "Ли захирлын 考虑考虑 үнэндээ юу гэсэн утгатай байсан бэ?", ["Yes, definitely", "Probably not", "He needs a week", "He didn't hear"], 1],
      ["Why wasn't the idea accepted now?", "Санааг яагаад одоо хүлээж аваагүй вэ?", ["It was a bad idea.", "The timing was wrong and the budget was short.", "Nomin was rude.", "It was too cheap."], 1],
      ["What does Sister Zhang advise?", "Жан эгч юу зөвлөсөн бэ?", ["Give up", "Complain to the boss", "Propose it again early next year with data", "Change jobs"], 2],
      ["Why does Nomin call her colleague 张姐?", "Номин хамтрагчаа яагаад 张姐 гэж дууддаг вэ?", ["She is her real sister.", "It is required by law.", "It is her first name.", "It is a friendly, respectful way to address an older female colleague."], 3],
    ],
  ),
];

/* ───────────── Module 10: C1 review and assessment ───────────── */

const m10 = [
  L(
    "zc1-review-written-style",
    ["Review: formal written style", "Давтлага: албан бичгийн хэв маяг"],
    ["Rewrite spoken Chinese as formal Chinese using the whole course.", "Курсын бүх мэдлэгээ ашиглан ярианы хятад хэлийг албан хэлбэрт шилжүүлэх."],
    25,
    [
      T(
        "From spoken to written",
        "Ярианаас бичиг рүү",
        "Spoken: 因为最近来的人少了，学校同意了，所以图书馆的时间改了。如果你还没还书，也要快点去还，不然会被罚。\n\nWritten: 鉴于近期读者人数有所减少，经学校批准，图书馆开放时间调整如下。若尚未归还图书，亦须尽快前往归还，逾期者将予以处罚。\n\nChanges: 因为 → 鉴于; 少了 → 有所减少; 学校同意了 → 经学校批准; 改了 → 调整; 如果 → 若; 还没 → 尚未; 也 → 亦; 要 → 须; 去 → 前往; 不然会被罚 → 逾期者将予以处罚.",
        "Яриа: 因为最近来的人少了，学校同意了，所以图书馆的时间改了。如果你还没还书，也要快点去还，不然会被罚。\n\nБичиг: 鉴于近期读者人数有所减少，经学校批准，图书馆开放时间调整如下。若尚未归还图书，亦须尽快前往归还，逾期者将予以处罚。\n\nӨөрчлөлтүүд: 因为 → 鉴于; 少了 → 有所减少; 学校同意了 → 经学校批准; 改了 → 调整; 如果 → 若; 还没 → 尚未; 也 → 亦; 要 → 须; 去 → 前往; 不然会被罚 → 逾期者将予以处罚.",
      ),
      T(
        "Checklist for formal writing",
        "Албан бичгийн шалгах жагсаалт",
        "1. Replace spoken connectors (因为, 所以, 如果, 但是) with written ones (鉴于 / 由于, 因此, 若, 然而). 2. Use one-character written words (均, 亦, 仍, 未, 须, 于). 3. Turn actions into nouns with 进行 / 加以 / 予以. 4. Cite sources with 据 and frame aspects with 就…而言. 5. Use 其 and 所 instead of 他的 and relative clauses. 6. Remove particles like 嘛, 呗, 了 where not needed. 7. Prefer precise verbs (提高, 促进, 导致) to general ones (变好, 让).\n\nDo not overdo it: a text with every sentence in classical style becomes hard to read. Aim for clear, formal modern Chinese.",
        "1. Ярианы холбоос үгсийг (因为, 所以, 如果, 但是) бичгийнхээр (鉴于 / 由于, 因此, 若, 然而) соль. 2. Нэг ханзтай бичгийн үгс хэрэглэ (均, 亦, 仍, 未, 须, 于). 3. 进行 / 加以 / 予以-ээр үйлдлийг нэр үг болго. 4. 据-ээр эх сурвалжаас иш тат, 就…而言-ээр талыг тодорхойл. 5. 他的 болон тодотгол өгүүлбэрийн оронд 其, 所 хэрэглэ. 6. Шаардлагагүй 嘛, 呗, 了 зэрэг сул үгсийг хас. 7. Ерөнхий үйл үгийн (变好, 让) оронд нарийн үйл үгийг (提高, 促进, 导致) сонго.\n\nХэтрүүлж болохгүй: өгүүлбэр бүр эртний хэв маягтай бичвэрийг уншихад хэцүү. Тодорхой, албан орчин үеийн хятад хэлийг зорь.",
      ),
      N("Good formal Chinese is concise: it often uses fewer characters than the spoken version.", "Сайн албан хятад хэл товч: ихэнхдээ ярианы хувилбараас цөөн ханз хэрэглэдэг."),
    ],
    [
      ["近期", "jìnqī", "recently, in the near term", "сүүлийн үед"],
      ["归还", "guīhuán", "to return (formal)", "буцаан өгөх"],
      ["尽快", "jǐnkuài", "as soon as possible", "аль болох хурдан"],
      ["因此", "yīncǐ", "therefore", "иймээс"],
      ["简洁", "jiǎnjié", "concise", "товч тодорхой"],
      ["书面语", "shūmiànyǔ", "written language", "бичгийн хэл"],
    ],
    [
      ["若尚未归还图书，亦须尽快前往归还。", "Ruò shàngwèi guīhuán túshū, yì xū jǐnkuài qiánwǎng guīhuán.", "Номоо хараахан буцаагаагүй бол аль болох хурдан очиж буцаана уу."],
      ["由于天气原因，航班均已取消。", "Yóuyú tiānqì yuányīn, hángbān jūn yǐ qǔxiāo.", "Цаг агаарын улмаас бүх нислэг цуцлагдсан."],
      ["好的书面语既正式又简洁。", "Hǎo de shūmiànyǔ jì zhèngshì yòu jiǎnjié.", "Сайн бичгийн хэл албан ёсны хэрнээ товч."],
    ],
    [
      ["What is the written form of 还没?", "还没-ийн бичгийн хэлбэр аль вэ?", ["尚未", "亦", "须", "均"], 0],
      ["Which phrase replaces 学校同意了 in formal style?", "Албан хэв маягт 学校同意了-г аль хэллэг орлох вэ?", ["学校说好", "经学校批准", "学校嘛同意", "学校进行同意"], 1],
      ["Which is NOT on the formal-writing checklist?", "Аль нь албан бичгийн шалгах жагсаалтад БАЙХГҮЙ вэ?", ["Use 其 and 所", "Cite sources with 据", "Add 嘛 and 呗 for tone", "Use 进行 / 予以"], 2],
      ["What is the risk of overdoing classical style?", "Эртний хэв маягийг хэтрүүлэхийн эрсдэл юу вэ?", ["The text becomes too short.", "The text becomes hard to read.", "The text becomes spoken.", "There is no risk."], 1],
    ],
  ),
  L(
    "zc1-review-connectors",
    ["Review: advanced connectors and nuance", "Давтлага: ахисан холбоос үгс ба нарийн утга"],
    ["Choose the right connector for each logical relation.", "Логик холбоо бүрт тохирох холбоос үгийг сонгох."],
    25,
    [
      T(
        "A map of C1 connectors",
        "C1 холбоос үгсийн зураглал",
        "Concession: 固然…但 (admittedly), 虽然…却. Escalation: 尚且…何况 (even… let alone). Turning point / condition: 一旦…就 (once), 除非…否则 (unless). Purpose to avoid: 以免, 以防. Result: 以至于 (to the point that), 以致 (bad result), 从而 (thereby). Reframing: 与其说…不如说. Limiting: 不至于 (not so bad as), 未必 / 不见得 (not necessarily). Change over time: 随着…, 日益. Basis: 鉴于, 基于, 根据 / 依据 / 按照. Aspect: 就…而言. Universal: 凡是…都, 一律, 没有…不. Necessity: 非…不可.\n\nWhen you write, ask first: what is the logical relation between my two ideas? Then choose the connector.",
        "Буулт: 固然…但 (мэдээж … гэхдээ), 虽然…却. Өсгөлт: 尚且…何况 (… ч гэсэн … бүр ч). Эргэлт / нөхцөл: 一旦…就 (нэгэнт), 除非…否则 (… л биш бол). Зайлсхийх зорилго: 以免, 以防. Үр дүн: 以至于 (… тул бүр), 以致 (муу үр дүн), 从而 (улмаар). Дахин тодорхойлох: 与其说…不如说. Хязгаарлах: 不至于 (тийм муу биш), 未必 / 不见得 (заавал биш). Цаг хугацааны өөрчлөлт: 随着…, 日益. Үндэслэл: 鉴于, 基于, 根据 / 依据 / 按照. Тал: 就…而言. Бүх нийтийн: 凡是…都, 一律, 没有…不. Шаардлага: 非…不可.\n\nБичихдээ эхлээд асуу: миний хоёр санааны логик холбоо юу вэ? Дараа нь холбоос үгээ сонго.",
      ),
      T(
        "Tone and attitude",
        "Өнгө аяс ба хандлага",
        "Remember the small words that change attitude: 嘛 (obviously), 呗 (well then), 罢了 / 而已 (merely), 却 (yet), 倒 (actually, surprisingly), 偏偏 (stubbornly; as luck would have it), 简直 (simply, emotional), 差点儿 (nearly). And the polite indirect forms: 考虑考虑, 恐怕, 不太方便, 持保留意见, 不妨.\n\nAt C1 the same fact can be said in many tones. 他没来 is neutral; 他偏偏没来 shows annoyance; 他倒没来 shows surprise; 他没来而已 plays it down.",
        "Хандлагыг өөрчилдөг жижиг үгсийг санаарай: 嘛 (шүү дээ), 呗 (л даа), 罢了 / 而已 (зөвхөн), 却 (гэтэл), 倒 (харин, гэнэт), 偏偏 (зөрүүдлэн; яг л), 简直 (яг л, сэтгэл хөдлөлтэй), 差点儿 (бараг). Мөн эелдэг шууд бус хэлбэрүүд: 考虑考虑, 恐怕, 不太方便, 持保留意见, 不妨.\n\nC1 түвшинд нэг баримтыг олон өнгөөр хэлж болно. 他没来 саармаг; 他偏偏没来 бухимдлыг; 他倒没来 гайхшралыг; 他没来而已 ач холбогдлыг нь багасгана.",
      ),
      N("Make your own one-page table of these connectors with one Mongolian example each — it is the best revision tool.", "Эдгээр холбоос үгсийн нэг хуудас хүснэгтийг тус бүрд нь нэг монгол жишээтэй гаргаарай — энэ бол хамгийн сайн давтлагын хэрэгсэл."),
    ],
    [
      ["逻辑", "luójí", "logic", "логик"],
      ["关系", "guānxi", "relation", "холбоо"],
      ["让步", "ràngbù", "concession (logic)", "буулт"],
      ["递进", "dìjìn", "escalation, progression (logic)", "өсгөлт"],
      ["转折", "zhuǎnzhé", "turn, contrast (logic)", "эргэлт, эсрэгцэл"],
      ["语气", "yǔqì", "tone, mood", "өнгө аяс"],
    ],
    [
      ["这个计划固然有风险，但值得一试。", "Zhège jìhuà gùrán yǒu fēngxiǎn, dàn zhídé yí shì.", "Энэ төлөвлөгөө мэдээж эрсдэлтэй, гэхдээ оролдоод үзэх нь зүйтэй."],
      ["一旦错过这次机会，就很难再有了。", "Yídàn cuòguò zhè cì jīhuì, jiù hěn nán zài yǒu le.", "Энэ боломжийг алдвал дахин олдоход хэцүү."],
      ["与其说他聪明，不如说他努力。", "Yǔqí shuō tā cōngming, bùrú shuō tā nǔlì.", "Тэр ухаантай гэхээсээ илүү хичээнгүй."],
    ],
    [
      ["Which connector expresses escalation (even… let alone)?", "Аль холбоос үг өсгөлтийг (… ч гэсэн … бүр ч) илэрхийлдэг вэ?", ["固然…但", "尚且…何况", "以免", "随着"], 1],
      ["Which connector is for a bad result?", "Аль холбоос үг муу үр дүнд зориулагдсан бэ?", ["从而", "以致", "以免", "就…而言"], 1],
      ["他偏偏没来 shows…", "他偏偏没来 юуг харуулж байна вэ?", ["surprise and pleasure", "annoyance: of all times, he didn't come", "that it's not important", "a question"], 1],
      ["Choose: ___价格而言，这家更便宜。", "Сонго: ___价格而言，这家更便宜。", ["鉴于", "随着", "就", "凡是"], 2],
    ],
  ),
  L(
    "zc1-argumentative-essay",
    ["Writing an argumentative essay (议论文)", "Үндэслэл бүхий эсээ (议论文) бичих"],
    ["Plan and write a C1-level essay with a clear thesis and evidence.", "Тодорхой гол санаа, нотолгоотой C1 түвшний эсээ төлөвлөж бичих."],
    30,
    [
      T(
        "The structure of 议论文",
        "议论文-ийн бүтэц",
        "A Chinese argumentative essay has three elements: 论点 (thesis, your claim), 论据 (evidence: facts, statistics, examples, quotations) and 论证 (reasoning that connects them). The usual structure: 1. 开头 (opening): introduce the topic with 随着… and state your 论点. 2. 正文 (body): two or three paragraphs, each with one argument, using 首先 / 其次 / 此外 and evidence (据统计, 以…为例, 鲁迅说过…). Include one 让步 (concession) with 固然…但. 3. 结尾 (conclusion): restate the thesis, often with 总之 / 综上所述 (to sum up), and end with a call or hope.\n\nTitle ideas: 网络让人更近还是更远？ 传统文化应该如何传承？ 保护环境与发展经济.",
        "Хятад үндэслэл бүхий эсээ гурван элементтэй: 论点 (гол санаа, таны батлах зүйл), 论据 (нотолгоо: баримт, статистик, жишээ, ишлэл), 论证 (тэдгээрийг холбох үндэслэл). Ердийн бүтэц: 1. 开头 (оршил): сэдвийг 随着…-ээр танилцуулж, 论点-оо илэрхийл. 2. 正文 (гол хэсэг): хоёр гурван догол мөр, тус бүр нэг үндэслэлтэй, 首先 / 其次 / 此外 болон нотолгоо (据统计, 以…为例, 鲁迅说过…) хэрэглэ. 固然…但-ээр нэг 让步 (буулт) оруул. 3. 结尾 (дүгнэлт): гол санаагаа дахин илэрхийл, ихэвчлэн 总之 / 综上所述 (дүгнэж хэлэхэд)-ээр, уриалга эсвэл найдвараар төгсгө.\n\nСэдвийн санаа: 网络让人更近还是更远？ (Интернет хүмүүсийг ойртуулж байна уу, холдуулж байна уу?) 传统文化应该如何传承？ (Уламжлалт соёлыг хэрхэн өвлүүлэх вэ?) 保护环境与发展经济 (Байгаль хамгаалал ба эдийн засгийн хөгжил).",
      ),
      T(
        "A model opening and conclusion",
        "Оршил ба дүгнэлтийн жишээ",
        "开头：随着互联网的普及，人们的交流方式发生了巨大变化。有人认为网络让人与人之间更近了，也有人认为网络反而让人更孤独。我认为，网络本身并无好坏，关键在于我们如何使用它。\n\n结尾：综上所述，网络固然带来了一些问题，但与其说是网络让人疏远，不如说是我们没有学会正确使用它。只要我们合理安排时间，网络就能成为连接彼此的桥梁。",
        "Орчуулга — Оршил: «Интернет дэлгэрэхийн хэрээр хүмүүсийн харилцах арга асар их өөрчлөгдсөн. Зарим хүн интернет хүмүүсийг бие биедээ ойртуулсан гэж үздэг бол зарим нь интернет харин ч хүмүүсийг илүү ганцаардуулсан гэж үздэг. Миний бодлоор интернет өөрөө сайн муу гэж байхгүй, гол нь бид түүнийг хэрхэн ашиглахад оршино.»\n\nДүгнэлт: «Дүгнэж хэлэхэд, интернет мэдээж зарим асуудал дагуулсан, гэхдээ интернет хүмүүсийг холдуулсан гэхээсээ илүү бид түүнийг зөв ашиглаж сураагүй гэх нь зүйтэй. Цагаа зөв зохицуулбал интернет бие биенээ холбох гүүр болж чадна.»",
      ),
      N("HSK 6 writing asks you to read a story and summarise it in about 400 characters; the skills here (structure, connectors, formal style) are the same.", "HSK 6-ийн бичих хэсэгт өгүүллэг уншиж, 400 орчим ханзаар хураангуйлахыг шаарддаг; энд сурсан ур чадвар (бүтэц, холбоос үг, албан хэв маяг) ижил."),
    ],
    [
      ["议论文", "yìlùnwén", "argumentative essay", "үндэслэл бүхий эсээ"],
      ["论点", "lùndiǎn", "thesis, argument", "гол санаа"],
      ["论据", "lùnjù", "evidence", "нотолгоо"],
      ["综上所述", "zōng shàng suǒ shù", "to sum up", "дүгнэж хэлэхэд"],
      ["关键在于", "guānjiàn zàiyú", "the key lies in", "гол нь … -д оршино"],
      ["桥梁", "qiáoliáng", "bridge", "гүүр"],
    ],
    [
      ["网络本身并无好坏，关键在于我们如何使用它。", "Wǎngluò běnshēn bìng wú hǎohuài, guānjiàn zàiyú wǒmen rúhé shǐyòng tā.", "Интернет өөрөө сайн муу гэж байхгүй, гол нь бид түүнийг хэрхэн ашиглахад оршино."],
      ["综上所述，保护传统文化刻不容缓。", "Zōng shàng suǒ shù, bǎohù chuántǒng wénhuà kè bù róng huǎn.", "Дүгнэж хэлэхэд, уламжлалт соёлыг хамгаалах нь нэн яаралтай."],
      ["以蒙古的那达慕为例，传统节日也可以吸引年轻人。", "Yǐ Měnggǔ de Nàdámù wéi lì, chuántǒng jiérì yě kěyǐ xīyǐn niánqīngrén.", "Монголын наадмыг жишээ болгон авбал уламжлалт баяр ч залуучуудыг татаж чадна."],
    ],
    [
      ["What is 论据?", "论据 гэж юу вэ?", ["the title", "evidence", "the conclusion", "the thesis"], 1],
      ["Which phrase typically opens a conclusion?", "Аль хэллэг ихэвчлэн дүгнэлтийг эхлүүлдэг вэ?", ["首先", "以…为例", "综上所述", "据统计"], 2],
      ["Where should a concession (固然…但) usually go?", "Буулт (固然…但) ихэвчлэн хаана байх ёстой вэ?", ["Only in the title", "In the body or conclusion, before your stronger point", "Nowhere", "Only in the first word"], 1],
      ["What is the thesis of the model essay?", "Жишээ эсээний гол санаа юу вэ?", ["The internet is bad.", "The internet is good.", "Ban the internet for children.", "The internet is neutral; what matters is how we use it."], 3],
    ],
  ),
  L(
    "zc1-giving-a-speech",
    ["Giving a speech (演讲)", "Илтгэл (演讲) тавих"],
    ["Open, structure and close a short speech in Chinese.", "Хятад хэлээр богино илтгэлийг эхлүүлэх, бүтэцлэх, төгсгөх."],
    25,
    [
      T(
        "Opening and closing formulas",
        "Эхлэл ба төгсгөлийн хэлц",
        "A Chinese speech opens with a greeting to the audience: 尊敬的各位领导、各位老师，亲爱的同学们：大家好！ (Respected leaders, teachers, dear fellow students: hello everyone!). Then the topic: 今天我演讲的题目是《…》 (The title of my speech today is…). Or a hook: a question, a story, a quotation.\n\nClosing: 最后，我想用一句话结束我的演讲：… (Finally, I'd like to end my speech with one sentence…), 让我们一起努力！ (Let us work together!), 我的演讲完毕，谢谢大家！ (My speech is finished; thank you all!).",
        "Хятад илтгэл үзэгчдэд хандсан мэндчилгээгээр эхэлнэ: 尊敬的各位领导、各位老师，亲爱的同学们：大家好！ (Эрхэм хүндэт удирдлагууд, багш нар, хайрт оюутнууд аа: сайн байцгаана уу!). Дараа нь сэдэв: 今天我演讲的题目是《…》 (Өнөөдрийн миний илтгэлийн сэдэв бол …). Эсвэл анхаарал татах арга: асуулт, түүх, ишлэл.\n\nТөгсгөл: 最后，我想用一句话结束我的演讲：… (Эцэст нь илтгэлээ нэг өгүүлбэрээр төгсгөмөөр байна: …), 让我们一起努力！ (Хамтдаа хичээцгээе!), 我的演讲完毕，谢谢大家！ (Миний илтгэл дууслаа, бүгдэд баярлалаа!).",
      ),
      T(
        "Making it memorable",
        "Санаанд үлдэхүйц болгох",
        "Spoken speeches use rhetoric more than essays: 排比 (三个“因为”…), rhetorical questions (难道我们不应该…吗？), short stories and a clear structure the audience can follow (第一…第二…第三…). Pause after key sentences. Repeat your main message at the end.\n\nA short sample: 朋友们，草原是我们的家。草原给了我们牛羊，给了我们歌声，给了我们自由。难道我们不应该保护它吗？ (Friends, the grassland is our home. It gave us cattle and sheep, it gave us songs, it gave us freedom. Shouldn't we protect it?)",
        "Ярианы илтгэл эсээнээс илүү уран илэрхийлэл хэрэглэдэг: 排比 (гурван «учир нь»…), риторик асуулт (难道我们不应该…吗？ — бид … ёстой биш гэж үү?), богино түүх, үзэгчдийн дагаж чадах тодорхой бүтэц (第一…第二…第三…). Гол өгүүлбэрийн дараа завсарлага ав. Гол санаагаа төгсгөлд давт.\n\nБогино жишээ: 朋友们，草原是我们的家。草原给了我们牛羊，给了我们歌声，给了我们自由。难道我们不应该保护它吗？ (Найзууд аа, тал нутаг бол бидний гэр. Тал нутаг бидэнд мал сүрэг, дуу хуур, эрх чөлөө өгсөн. Бид түүнийг хамгаалах ёстой биш гэж үү?)",
      ),
      N("In Chinese ceremonies the order of greetings follows rank: leaders first, then teachers or guests, then everyone else.", "Хятад ёслолд мэндчилгээний дараалал зэрэг дэвээр явдаг: эхлээд удирдлагууд, дараа нь багш эсвэл зочид, дараа нь бусад."),
    ],
    [
      ["演讲", "yǎnjiǎng", "speech; to give a speech", "илтгэл"],
      ["题目", "tímù", "title, topic", "сэдэв"],
      ["各位", "gèwèi", "everyone (respectful)", "та бүхэн"],
      ["完毕", "wánbì", "finished, completed", "дууссан"],
      ["自由", "zìyóu", "freedom", "эрх чөлөө"],
      ["难道", "nándào", "could it be that…? (rhetorical)", "… гэж үү?"],
    ],
    [
      ["今天我演讲的题目是《我的家乡》。", "Jīntiān wǒ yǎnjiǎng de tímù shì 《Wǒ de jiāxiāng》.", "Өнөөдрийн миний илтгэлийн сэдэв бол «Миний төрсөн нутаг»."],
      ["难道我们不应该保护它吗？", "Nándào wǒmen bù yīnggāi bǎohù tā ma?", "Бид түүнийг хамгаалах ёстой биш гэж үү?"],
      ["我的演讲完毕，谢谢大家！", "Wǒ de yǎnjiǎng wánbì, xièxie dàjiā!", "Миний илтгэл дууслаа, бүгдэд баярлалаа!"],
    ],
    [
      ["Whom do you greet first in a formal Chinese speech?", "Албан хятад илтгэлд хэнд хамгийн түрүүнд мэндчилэх вэ?", ["Fellow students", "Leaders", "Friends", "Parents"], 1],
      ["Which sentence closes a speech?", "Аль өгүүлбэр илтгэлийг төгсгөдөг вэ?", ["今天我演讲的题目是…", "我的演讲完毕，谢谢大家！", "各位好！", "首先…"], 1],
      ["给了我们牛羊，给了我们歌声，给了我们自由 is an example of…", "给了我们牛羊，给了我们歌声，给了我们自由 нь …-ийн жишээ", ["拟人", "夸张", "排比", "对仗"], 2],
      ["What does 难道…吗 create?", "难道…吗 юуг үүсгэдэг вэ?", ["A command", "A rhetorical question", "A statistic", "A greeting"], 1],
    ],
  ),
  L(
    "zc1-assessment",
    ["C1 assessment", "C1 үнэлгээ"],
    ["A final test on the grammar, vocabulary and culture of the whole C1 course.", "C1 курсын бүх дүрэм, үгсийн сан, соёлын эцсийн шалгалт."],
    35,
    [
      T(
        "How to take this assessment",
        "Энэ үнэлгээг хэрхэн өгөх вэ",
        "This assessment covers all ten modules: formal written style, advanced connectors, business Chinese, science and technology, law, mind and health, literature, economy and environment, and tone. Answer the questions below without looking back at the lessons, then check your results. A score of 70% or more shows you are ready to use Chinese at C1 level (around HSK 5–6).\n\nAfter the quiz, write a 400-character essay on one of these titles and, if possible, ask a Chinese teacher or friend to check it: 1. 网络让人更近还是更远？ 2. 如何在发展经济的同时保护草原？ 3. 我最喜欢的一本书.",
        "Энэ үнэлгээ арван модулийг бүгдийг хамарна: албан бичгийн хэв маяг, ахисан холбоос үгс, бизнесийн хятад хэл, шинжлэх ухаан ба технологи, хууль, сэтгэл ба эрүүл мэнд, уран зохиол, эдийн засаг ба байгаль орчин, өнгө аяс. Хичээлүүдээ эргэж харалгүйгээр доорх асуултад хариулаад, дүнгээ шалга. 70% ба түүнээс дээш оноо нь та хятад хэлийг C1 түвшинд (HSK 5–6 орчим) хэрэглэхэд бэлэн гэдгийг харуулна.\n\nШалгалтын дараа эдгээр сэдвийн аль нэгээр 400 ханзтай эсээ бичиж, боломжтой бол хятад багш эсвэл найзаараа шалгуулаарай: 1. 网络让人更近还是更远？ (Интернет хүмүүсийг ойртуулж байна уу, холдуулж байна уу?) 2. 如何在发展经济的同时保护草原？ (Эдийн засгаа хөгжүүлэхийн зэрэгцээ тал нутгаа хэрхэн хамгаалах вэ?) 3. 我最喜欢的一本书 (Миний хамгийн дуртай ном).",
      ),
      T(
        "What comes next",
        "Цаашид юу хийх вэ",
        "After C1, the C2 course moves towards near-native mastery: more 成语 and classical Chinese, academic writing, Chinese media and film, regional varieties, and fine distinctions of tone and register. Keep reading Chinese news (新华网, 人民网), listen to podcasts, and above all keep speaking.\n\n恭喜你完成了C1课程！ Congratulations on completing the C1 course!",
        "C1-ийн дараа C2 курс эх хэлтэйтэй ойролцоо түвшин рүү хөтөлнө: илүү олон 成语 ба эртний хятад хэл, эрдэм шинжилгээний бичиг, хятад хэвлэл мэдээлэл ба кино, нутгийн аялгуу, өнгө аяс, хэв маягийн нарийн ялгаа. Хятад мэдээ (新华网, 人民网) уншиж, подкаст сонсож, хамгийн гол нь ярьсаар байгаарай.\n\n恭喜你完成了C1课程！ C1 курсыг дүүргэсэнд баяр хүргэе!",
      ),
      N("Do the quiz twice: once now, once a week later. The second score shows what you really remember.", "Шалгалтыг хоёр удаа өг: нэг удаа одоо, нэг удаа долоо хоногийн дараа. Хоёр дахь оноо таны үнэхээр санаж буй зүйлийг харуулна."),
    ],
    [
      ["评估", "pínggū", "assessment", "үнэлгээ"],
      ["水平", "shuǐpíng", "level", "түвшин"],
      ["复习", "fùxí", "to revise, review", "давтах"],
      ["恭喜", "gōngxǐ", "congratulations", "баяр хүргэе"],
      ["课程", "kèchéng", "course", "курс, хичээл"],
      ["完成", "wánchéng", "to complete", "дуусгах"],
    ],
    [
      ["恭喜你完成了C1课程！", "Gōngxǐ nǐ wánchéng le C1 kèchéng!", "C1 курсыг дүүргэсэнд баяр хүргэе!"],
      ["我每天坚持读一篇中文新闻。", "Wǒ měitiān jiānchí dú yì piān Zhōngwén xīnwén.", "Би өдөр бүр нэг хятад мэдээ тууштай уншдаг."],
      ["只要坚持，就一定能达到更高的水平。", "Zhǐyào jiānchí, jiù yídìng néng dádào gèng gāo de shuǐpíng.", "Тууштай байвал заавал илүү өндөр түвшинд хүрнэ."],
    ],
    [
      ["Choose the written form: 如果有问题，请去服务台。", "Бичгийн хэлбэрийг сонго: 如果有问题，请去服务台。", ["若有疑问，请前往服务台。", "如果有问题嘛，去服务台呗。", "若有问题了，请去服务台吧。", "有问题的话，服务台进行。"], 0],
      ["Complete: 这件事专家___不清楚，何况我们呢？", "Гүйцээ: 这件事专家___不清楚，何况我们呢？", ["固然", "尚且", "一旦", "以免"], 1],
      ["销售额从100万增长到了150万. By how much did sales grow?", "销售额从100万增长到了150万. Борлуулалт хэдээр өссөн бэ?", ["150万", "50万", "100%", "翻了一番"], 1],
      ["Which word fits a law? ___《劳动法》第三十条…", "Аль үг хуульд тохирох вэ? ___《劳动法》第三十条…", ["据说", "依据", "随着", "偏偏"], 1],
      ["我差点儿没赶上火车 — what happened?", "我差点儿没赶上火车 — юу болсон бэ?", ["I missed the train.", "I caught the train, just in time.", "I didn't want to go.", "The train was cancelled."], 1],
      ["Which line is from Li Bai's 'Quiet Night Thoughts'?", "Аль мөр Ли Байн «Нам гүм шөнийн бодол»-оос вэ?", ["学而时习之", "走的人多了，也便成了路", "举头望明月，低头思故乡", "不亦说乎"], 2],
      ["Which phrase reframes: 'It's not so much A as B'?", "Аль хэллэг «A гэхээсээ илүү B» гэж дахин тодорхойлдог вэ?", ["与其说…不如说", "不至于", "非…不可", "就…而言"], 0],
      ["A partner says 这个恐怕不太方便. What do they mean?", "Түнш 这个恐怕不太方便 гэвэл юу гэсэн үг вэ?", ["Yes, gladly", "It is convenient", "No, politely", "Please wait"], 2],
      ["Which connector is used only for bad results?", "Аль холбоос үг зөвхөн муу үр дүнд хэрэглэгддэг вэ?", ["从而", "以致", "以免", "随着"], 1],
      ["没有人不知道 means…", "没有人不知道 гэдэг нь…", ["Nobody knows.", "Some people know.", "Everybody knows.", "Nobody wants to know."], 2],
    ],
  ),
];

export const chineseC1Part5: Module[] = [
  mod(9, "nuance-and-tone", bi("Nuance and tone", "Нарийн утга ба өнгө аяс"), bi("Tone particles, double negatives, indirect refusal and euphemism, 倒/却/偏偏, and reading between the lines at work.", "Өнгө аясын сул үгс, давхар үгүйсгэл, шууд бус татгалзал ба эвфемизм, 倒/却/偏偏, ажил дээр мөр хооронд унших."), m9),
  mod(10, "c1-review-and-assessment", bi("C1 review and assessment", "C1 давтлага ба үнэлгээ"), bi("Review of formal style and connectors, an argumentative essay, giving a speech, and the final assessment.", "Албан хэв маяг ба холбоос үгсийн давтлага, үндэслэл бүхий эсээ, илтгэл тавих, эцсийн үнэлгээ."), m10),
];
