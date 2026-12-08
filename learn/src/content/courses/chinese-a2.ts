import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { a2Course, mod } from "./a2-common";
import { chineseA2Part2 } from "./chinese-a2-part2";
import { chineseA2Part3 } from "./chinese-a2-part3";

/* Chinese (Mandarin) — A2, for Mongolian speakers. To be checked by a Chinese teacher. Reading = pinyin. */

const timeWords = lesson(
  "zuotian-he-shang-ge-xingqi",
  bi("昨天, 上个星期, 以前", "昨天, 上个星期, 以前: өнгөрсөн цагийн үгс"),
  bi("Chinese verbs don't change for tense, so time words do the work.", "Хятад үйл үг цагаар өөрчлөгддөггүй тул цагийн үгс чухал."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        bi("Time words come early", "Цагийн үг өгүүлбэрийн эхэнд"),
        bi(
          "In Chinese the time word goes before the verb, usually right after the subject or at the very start: 我昨天去了北京 / 昨天我去了北京 (Yesterday I went to Beijing).\n\n昨天 yesterday, 前天 the day before yesterday, 昨天晚上 last night, 上个星期 last week, 上个月 last month, 去年 last year. Time + 以前 = ago: 两天以前 (two days ago).",
          "Хятад хэлэнд цагийн үг үйл үгийн өмнө, ихэвчлэн эзний дараа эсвэл өгүүлбэрийн эхэнд ордог: 我昨天去了北京 / 昨天我去了北京 (Өчигдөр би Бээжин явсан).\n\n昨天 өчигдөр, 前天 уржигдар, 昨天晚上 өчигдөр орой, 上个星期 өнгөрсөн долоо хоног, 上个月 өнгөрсөн сар, 去年 өнгөрсөн жил. Хугацаа + 以前 = “… өмнө”: 两天以前 (хоёр өдрийн өмнө).",
        ),
      ),
      note(bi("上 (up / before) means “last” and 下 (down / after) means “next”: 上个星期 last week, 下个星期 next week.", "上 нь “өмнөх”, 下 нь “дараагийн”: 上个星期 өнгөрсөн долоо хоног, 下个星期 ирэх долоо хоног.")),
    ],
    vocabulary: [
      w("昨天", "zuótiān", "yesterday", "өчигдөр"),
      w("前天", "qiántiān", "the day before yesterday", "уржигдар"),
      w("昨天晚上", "zuótiān wǎnshang", "last night", "өчигдөр орой"),
      w("上个星期", "shàng ge xīngqī", "last week", "өнгөрсөн долоо хоног"),
      w("去年", "qùnián", "last year", "өнгөрсөн жил"),
      w("两天以前", "liǎng tiān yǐqián", "two days ago", "хоёр өдрийн өмнө"),
    ],
    examples: [
      ex("我昨天在家。", "Wǒ zuótiān zài jiā.", "Би өчигдөр гэртээ байсан."),
      ex("上个星期我去了上海。", "Shàng ge xīngqī wǒ qù le Shànghǎi.", "Өнгөрсөн долоо хоногт би Шанхай явсан."),
      ex("去年我学了中文。", "Qùnián wǒ xué le Zhōngwén.", "Өнгөрсөн жил би хятад хэл сурсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Өчигдөр” in Chinese is…", "“Өчигдөр” хятадаар…"), [bi("昨天", "昨天"), bi("明天", "明天"), bi("今天", "今天")], 0),
      q("q2", bi("“Өнгөрсөн долоо хоног” is…", "“Өнгөрсөн долоо хоног” нь…"), [bi("下个星期", "下个星期"), bi("上个星期", "上个星期"), bi("这个星期", "这个星期")], 1),
      q("q3", bi("Where does the time word go?", "Цагийн үг хаана ордог вэ?"), [bi("At the end", "Төгсгөлд"), bi("After the verb", "Үйл үгийн дараа"), bi("Before the verb", "Үйл үгийн өмнө")], 2),
    ]),
  },
);

const le = lesson(
  "le-completed-action",
  bi("了: a completed action", "了: дууссан үйл"),
  bi("Use 了 after a verb to show that something happened.", "Үйл үгийн дараа 了 тавьж, үйл болж өнгөрснийг заах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Verb + 了", "Үйл үг + 了"),
        bi(
          "了 (le) after a verb shows the action is completed: 我买了一本书 (I bought a book). 他喝了两杯茶 (He drank two cups of tea).\n\nThe object usually has a number or a description: 我吃了饭 alone sounds unfinished; say 我吃了一碗面 (I ate a bowl of noodles) or 我吃饭了 (I've eaten).",
          "Үйл үгийн дараах 了 (le) нь үйл дууссаныг заана: 我买了一本书 (Би нэг ном авсан). 他喝了两杯茶 (Тэр хоёр аяга цай уусан).\n\nТусагдахуун ихэвчлэн тоо эсвэл тодотголтой байдаг: “我吃了饭” гэвэл дуусаагүй сонсогдоно; 我吃了一碗面 (Би нэг аяга гоймон идсэн) эсвэл 我吃饭了 (Би хоол идчихсэн) гэнэ.",
        ),
      ),
      note(bi("了 is not a past tense: it marks completion. For habits in the past (“I used to…”) you don't use 了.", "了 нь өнгөрсөн цаг биш, дууссаныг заадаг. Өнгөрсөнд давтагддаг байсан үйлд 了 хэрэглэхгүй.")),
    ],
    vocabulary: [
      w("了", "le", "(completed action)", "(дууссан үйл)"),
      w("买", "mǎi", "to buy", "худалдаж авах"),
      w("本", "běn", "(measure word for books)", "(номын тоо ширхэг)"),
      w("杯", "bēi", "cup (of)", "аяга"),
      w("碗", "wǎn", "bowl (of)", "аяга (шөл, гоймон)"),
      w("面", "miàn", "noodles", "гоймон"),
    ],
    examples: [
      ex("我买了一本书。", "Wǒ mǎi le yì běn shū.", "Би нэг ном авсан."),
      ex("他喝了两杯茶。", "Tā hē le liǎng bēi chá.", "Тэр хоёр аяга цай уусан."),
      ex("我吃了一碗面。", "Wǒ chī le yì wǎn miàn.", "Би нэг аяга гоймон идсэн."),
      ex("你昨天做了什么？", "Nǐ zuótiān zuò le shénme?", "Чи өчигдөр юу хийсэн бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Where does 了 go to show completion?", "Дууссаныг заахад 了 хаана ордог вэ?"), [bi("After the verb", "Үйл үгийн дараа"), bi("Before the subject", "Эзний өмнө"), bi("Before the verb", "Үйл үгийн өмнө")], 0),
      q("q2", bi("“He drank two cups of tea” is…", "“Тэр хоёр аяга цай уусан” нь…"), [bi("他两杯茶喝了。", "他两杯茶喝了。"), bi("他喝了两杯茶。", "他喝了两杯茶。"), bi("了他喝两杯茶。", "了他喝两杯茶。")], 1),
      q("q3", bi("Is 了 simply a past tense?", "了 нь зүгээр л өнгөрсөн цаг уу?"), [bi("Yes", "Тийм"), bi("Only in questions", "Зөвхөн асуултад"), bi("No, it marks completion", "Үгүй, дууссаныг заадаг")], 2),
    ]),
  },
);

const meiyou = lesson(
  "meiyou-did-not",
  bi("没(有): didn't", "没(有): …-аагүй"),
  bi("Say that something didn't happen, and ask “did you…?”.", "Болоогүй үйлийг хэлж, “…-сан уу?” гэж асуух."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Negative: 没 + verb, no 了", "Үгүйсгэл: 没 + үйл үг, 了-гүй"),
        bi(
          "To say something didn't happen, put 没 (or 没有) before the verb and drop 了: 我没去 (I didn't go). 他没吃早饭 (He didn't eat breakfast).\n\nQuestions: add 吗 or use verb + 没 + verb: 你去了吗？ / 你去没去？ (Did you go?). Short answers: 去了 (yes, I went) or 没去 (no, I didn't).",
          "Болоогүй үйлийг хэлэхдээ үйл үгийн өмнө 没 (эсвэл 没有) тавьж, 了-г хасна: 我没去 (Би яваагүй). 他没吃早饭 (Тэр өглөөний цай уугаагүй).\n\nАсуулт: 吗 нэмэх эсвэл үйл үг + 没 + үйл үг: 你去了吗？ / 你去没去？ (Чи явсан уу?). Товч хариулт: 去了 (явсан) эсвэл 没去 (яваагүй).",
        ),
      ),
      note(bi("不 is for the present, future and habits (我不去 I'm not going); 没 is for things that didn't happen.", "不 нь одоо, ирээдүй, зуршилд (我不去 Би явахгүй); 没 нь болоогүй үйлд.")),
    ],
    vocabulary: [
      w("没(有)", "méi(yǒu)", "didn't", "…-аагүй"),
      w("早饭", "zǎofàn", "breakfast", "өглөөний хоол"),
      w("看见", "kànjiàn", "to see", "харах, олж харах"),
      w("电影", "diànyǐng", "film", "кино"),
      w("还", "hái", "still, yet", "одоо болтол, хараахан"),
      w("吗", "ma", "(question particle)", "(асуулт)"),
    ],
    examples: [
      ex("我没去。", "Wǒ méi qù.", "Би яваагүй."),
      ex("他没吃早饭。", "Tā méi chī zǎofàn.", "Тэр өглөөний хоол идээгүй."),
      ex("你看了那个电影吗？", "Nǐ kàn le nà ge diànyǐng ma?", "Чи тэр киног үзсэн үү?"),
      ex("还没看。", "Hái méi kàn.", "Хараахан үзээгүй."),
    ],
    quiz: quiz([
      q("q1", bi("“I didn't go” is…", "“Би яваагүй” нь…"), [bi("我没去。", "我没去。"), bi("我不去了。", "我不去了。"), bi("我没去了。", "我没去了。")], 0),
      q("q2", bi("With 没, do you keep 了?", "没-тэй үед 了 үлдэх үү?"), [bi("Yes", "Тийм"), bi("No", "Үгүй"), bi("Only for questions", "Зөвхөн асуултад")], 1),
      q("q3", bi("“Not yet” is…", "“Хараахан …-аагүй” нь…"), [bi("不还", "不还"), bi("没了", "没了"), bi("还没", "还没")], 2),
    ]),
  },
);

const guo = lesson(
  "guo-experience",
  bi("过: have you ever…?", "过: …-ж байсан уу?"),
  bi("Talk about experiences with 过.", "过-ээр туршлагаа ярих."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Verb + 过", "Үйл үг + 过"),
        bi(
          "过 (guo) after a verb means you have had that experience at some time: 我去过中国 (I have been to China). 你吃过饺子吗？ (Have you ever eaten jiaozi?) Negative: 没 + verb + 过: 我没去过北京 (I've never been to Beijing).",
          "Үйл үгийн дараах 过 (guo) нь тухайн үйлийг хэзээ нэгэн цагт хийж байсныг заана: 我去过中国 (Би Хятадад очиж байсан). 你吃过饺子吗？ (Чи бууз (жяоз) идэж байсан уу?) Үгүйсгэл: 没 + үйл үг + 过: 我没去过北京 (Би Бээжинд очиж байгаагүй).",
        ),
      ),
    ],
    vocabulary: [
      w("过", "guo", "(have had the experience)", "(…-ж байсан)"),
      w("饺子", "jiǎozi", "jiaozi (dumplings)", "банш, жяоз"),
      w("长城", "Chángchéng", "the Great Wall", "Цагаан хэрэм"),
      w("次", "cì", "time(s)", "удаа"),
      w("从来没", "cónglái méi", "never (in the past)", "хэзээ ч … байгаагүй"),
      w("北京", "Běijīng", "Beijing", "Бээжин"),
    ],
    examples: [
      ex("我去过中国。", "Wǒ qù guo Zhōngguó.", "Би Хятадад очиж байсан."),
      ex("你吃过饺子吗？", "Nǐ chī guo jiǎozi ma?", "Чи жяоз идэж байсан уу?"),
      ex("我去过长城两次。", "Wǒ qù guo Chángchéng liǎng cì.", "Би Цагаан хэрэм дээр хоёр удаа очсон."),
      ex("我从来没去过北京。", "Wǒ cónglái méi qù guo Běijīng.", "Би Бээжинд хэзээ ч очиж байгаагүй."),
    ],
    quiz: quiz([
      q("q1", bi("“I have been to China” is…", "“Би Хятадад очиж байсан” нь…"), [bi("我去过中国。", "我去过中国。"), bi("我过去中国。", "我过去中国。"), bi("我中国去过了。", "我中国去过了。")], 0),
      q("q2", bi("Negative of 去过 is…", "去过-ийн үгүйсгэл нь…"), [bi("不去过", "不去过"), bi("没去过", "没去过"), bi("去没过", "去没过")], 1),
      q("q3", bi("过 talks about…", "过 нь юуг заадаг вэ?"), [bi("the future", "ирээдүйг"), bi("a habit now", "одоогийн зуршлыг"), bi("an experience", "туршлагыг")], 2),
    ]),
  },
);

const weekend = lesson(
  "duihua-wo-de-zhoumo",
  bi("Conversation: my weekend", "Яриа: миний амралтын өдөр"),
  bi("Ask and tell what you did at the weekend.", "Амралтын өдрөөр юу хийснээ асууж, ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小王：巴特，你周末做了什么？\n巴特：星期六我和朋友去了长城。\n小王：太好了！你以前去过吗？\n巴特：没去过，这是第一次。你呢？\n小王：我在家看了一本书，晚上看了一个电影。\n巴特：也不错！",
          "小王：巴特，你周末做了什么？ (Бат аа, чи амралтын өдрөөр юу хийсэн бэ?)\n巴特：星期六我和朋友去了长城。 (Бямба гарагт найзтайгаа Цагаан хэрэм явсан.)\n小王：太好了！你以前去过吗？ (Гоё! Өмнө нь очиж байсан уу?)\n巴特：没去过，这是第一次。你呢？ (Очиж байгаагүй, анх удаагаа. Чи?)\n小王：我在家看了一本书，晚上看了一个电影。 (Гэртээ ном уншаад, орой кино үзсэн.)\n巴特：也不错！ (Бас сайхан!)",
        ),
      ),
    ],
    vocabulary: [
      w("周末", "zhōumò", "weekend", "амралтын өдөр"),
      w("星期六", "xīngqīliù", "Saturday", "бямба гараг"),
      w("和", "hé", "and, with", "ба, -тай"),
      w("第一次", "dì yī cì", "the first time", "анх удаа"),
      w("你呢？", "nǐ ne?", "And you?", "Чи яасан бэ?"),
      w("不错", "búcuò", "not bad, good", "дажгүй, сайн"),
    ],
    examples: [
      ex("你周末做了什么？", "Nǐ zhōumò zuò le shénme?", "Чи амралтын өдрөөр юу хийсэн бэ?"),
      ex("星期六我和朋友去了长城。", "Xīngqīliù wǒ hé péngyou qù le Chángchéng.", "Бямба гарагт би найзтайгаа Цагаан хэрэм явсан."),
      ex("这是第一次。", "Zhè shì dì yī cì.", "Энэ анх удаа."),
    ],
    quiz: quiz([
      q("q1", bi("Where did 巴特 go?", "Бат хаашаа явсан бэ?"), [bi("The Great Wall", "Цагаан хэрэм"), bi("Shanghai", "Шанхай"), bi("Nowhere", "Хаашаа ч")], 0),
      q("q2", bi("Had 巴特 been there before?", "Бат өмнө нь тэнд очиж байсан уу?"), [bi("Yes, twice", "Тийм, хоёр удаа"), bi("No, it was the first time", "Үгүй, анх удаа"), bi("We don't know", "Мэдэхгүй")], 1),
      q("q3", bi("What did 小王 do in the evening?", "Сяо Ван орой юу хийсэн бэ?"), [bi("Went to the Great Wall", "Цагаан хэрэм явсан"), bi("Ate jiaozi", "Жяоз идсэн"), bi("Watched a film", "Кино үзсэн")], 2),
    ]),
  },
);

export const chineseA2 = a2Course({
  slug: "chinese-elementary-a2",
  // Owner\'s price (2026-12-08): $25 per Chinese level; all levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "chinese",
  subject: "zh",
  language: bi("Chinese", "Хятад"),
  subtitle: bi("了, 过 and 没, plans, and everyday situations in China (around HSK 2–3).", "了, 过, 没, төлөвлөгөө, Хятад дахь өдөр тутмын нөхцөл (HSK 2–3 орчим)."),
  image: "/images/chinese/hutong.jpg",
  imageAlt: bi("A Beijing hutong", "Бээжингийн хутун гудамж"),
  firstModule: mod(1, "the-past", bi("The past", "Өнгөрсөн цаг"), bi("Time words, 了, 没(有) and 过.", "Цагийн үгс, 了, 没(有), 过."), [timeWords, le, meiyou, guo, weekend]),
  rest: [...chineseA2Part2, ...chineseA2Part3],
});
