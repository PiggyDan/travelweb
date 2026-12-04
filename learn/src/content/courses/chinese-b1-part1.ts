import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Chinese (Mandarin) — B1, modules 1–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a Chinese teacher. Reading = pinyin. */

const mod = (slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number: 0, title, summary, lessons });

/* ───────────── Module 1: Life and experiences ───────────── */

const leChange = lesson(
  "le-change-of-state",
  bi("了 at the end: something has changed", "Төгсгөлийн 了: ямар нэг зүйл өөрчлөгдсөн"),
  bi("Sentence-final 了 shows a new situation: “now it's…”, “not any more”.", "Өгүүлбэрийн төгсгөлийн 了 нь шинэ нөхцөл байдлыг заана: “одоо …болсон”, “больсон”."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("A new situation", "Шинэ нөхцөл байдал"),
        bi(
          "At A2 you met 了 after a verb (completed action). 了 at the very end of a sentence does a different job: it says the situation is now different from before.\n\n天冷了 (It has got cold.) 我会说中文了 (I can speak Chinese now.) 他二十岁了 (He's twenty now.) 下雨了！ (It's started raining!)\n\nWith a negative it means “not any more”: 我不抽烟了 (I don't smoke any more.) 他不在这儿工作了 (He doesn't work here any more.)",
          "A2 түвшинд та үйл үгийн дараах 了-г (дууссан үйл) үзсэн. Өгүүлбэрийн хамгийн төгсгөлд орсон 了 өөр үүрэгтэй: нөхцөл байдал өмнөхөөсөө өөр болсныг хэлнэ.\n\n天冷了 (Хүйтэн болчихлоо.) 我会说中文了 (Би одоо хятадаар ярьдаг болсон.) 他二十岁了 (Тэр хорин настай болсон.) 下雨了！ (Бороо орж эхэллээ!)\n\nҮгүйсгэлтэй хэрэглэвэл “больсон” гэсэн утгатай: 我不抽烟了 (Би тамхиа больсон.) 他不在这儿工作了 (Тэр энд ажиллахаа больсон.)",
        ),
      ),
      text(
        bi("已经…了 and 快…了", "已经…了 ба 快…了"),
        bi(
          "已经 (already) usually comes with final 了: 我已经习惯了 (I've already got used to it.) 快…了 / 快要…了 means “soon, about to”: 快下雨了 (It's about to rain.) 我们快要毕业了 (We're about to graduate.)",
          "已经 (аль хэдийн) ихэвчлэн төгсгөлийн 了-тай хамт ирдэг: 我已经习惯了 (Би аль хэдийн дассан.) 快…了 / 快要…了 нь “удахгүй, …гэж байна” гэсэн утгатай: 快下雨了 (Бороо орох гэж байна.) 我们快要毕业了 (Бид удахгүй төгсөнө.)",
        ),
      ),
      note(bi("Compare: 我吃了饭 (I ate, completed) and 我不吃肉了 (I don't eat meat any more, a change). The position of 了 changes the meaning.", "Харьцуулаарай: 我吃了饭 (Би хоол идсэн, дууссан үйл) ба 我不吃肉了 (Би мах идэхээ больсон, өөрчлөлт). 了-гийн байрлал утгыг өөрчилнө.")),
    ],
    vocabulary: [
      w("变", "biàn", "to change, become", "өөрчлөгдөх, болох"),
      w("冷", "lěng", "cold", "хүйтэн"),
      w("胖", "pàng", "fat, plump", "тарган"),
      w("瘦", "shòu", "thin", "туранхай"),
      w("抽烟", "chōu yān", "to smoke", "тамхи татах"),
      w("已经", "yǐjīng", "already", "аль хэдийн"),
      w("习惯", "xíguàn", "to be used to; habit", "дасах; зуршил"),
      w("快…了", "kuài… le", "about to…", "удахгүй …гэж байна"),
    ],
    examples: [
      ex("天冷了，多穿点儿衣服。", "Tiān lěng le, duō chuān diǎnr yīfu.", "Хүйтэн болчихлоо, дулаан хувцаслаарай."),
      ex("我现在会说一点儿中文了。", "Wǒ xiànzài huì shuō yìdiǎnr Zhōngwén le.", "Би одоо жаахан хятадаар ярьдаг болсон."),
      ex("他不抽烟了。", "Tā bù chōu yān le.", "Тэр тамхиа больсон."),
      ex("我已经习惯北京的生活了。", "Wǒ yǐjīng xíguàn Běijīng de shēnghuó le.", "Би Бээжингийн амьдралд аль хэдийн дассан."),
    ],
    quiz: quiz([
      q("q1", bi("我不喝咖啡了 means…", "我不喝咖啡了 гэдэг нь…"), [bi("I didn't drink coffee", "Би кофе уугаагүй"), bi("I don't drink coffee any more", "Би кофе уухаа больсон"), bi("I'm about to drink coffee", "Би кофе уух гэж байна")], 1),
      q("q2", bi("Which sentence means “It's about to rain”?", "“Бороо орох гэж байна” аль нь вэ?"), [bi("下雨了。", "下雨了。"), bi("没下雨。", "没下雨。"), bi("快下雨了。", "快下雨了。")], 2),
      q("q3", bi("Sentence-final 了 mainly shows…", "Өгүүлбэрийн төгсгөлийн 了 голчлон юуг заадаг вэ?"), [bi("A change of situation", "Нөхцөл байдлын өөрчлөлт"), bi("A question", "Асуулт"), bi("Politeness", "Эелдэг байдал")], 0),
      q("q4", bi("“He is twenty now” is…", "“Тэр одоо хорин настай болсон” нь…"), [bi("他二十岁。", "他二十岁。"), bi("他了二十岁。", "他了二十岁。"), bi("他二十岁过。", "他二十岁过。"), bi("他二十岁了。", "他二十岁了。")], 3),
    ]),
  },
);

const shiDe = lesson(
  "shi-de-past-details",
  bi("是…的: when, where, how", "是…的: хэзээ, хаана, яаж"),
  bi("Ask and talk about the details of something that already happened.", "Аль хэдийн болсон үйлийн нарийн ширийнийг асууж, ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Focusing on a detail", "Нэг зүйлийг онцлох"),
        bi(
          "When both people already know something happened, 是…的 puts the focus on a detail: the time, the place, the way or the person. 是 goes right before the detail and 的 goes at the end (or before the object).\n\n你是什么时候来的？ (When did you come?) — 我是去年九月来的。 (I came last September.)\n你是怎么来的？ (How did you come?) — 我是坐火车来的。 (I came by train.)\n你是跟谁一起来的？ — 我是一个人来的。 (I came alone.)",
          "Хоёр тал үйл болсныг аль хэдийн мэдэж байгаа үед 是…的 нь нэг нарийн зүйлийг онцолно: цаг хугацаа, газар, арга, хэнтэй. 是 онцлох зүйлийн яг өмнө, 的 төгсгөлд (эсвэл тусагдахууны өмнө) ордог.\n\n你是什么时候来的？ (Чи хэзээ ирсэн бэ?) — 我是去年九月来的。 (Би өнгөрсөн оны есдүгээр сард ирсэн.)\n你是怎么来的？ (Чи юугаар ирсэн бэ?) — 我是坐火车来的。 (Би галт тэргээр ирсэн.)\n你是跟谁一起来的？ — 我是一个人来的。 (Би ганцаараа ирсэн.)",
        ),
      ),
      text(
        bi("Negative and short forms", "Үгүйсгэл ба товч хэлбэр"),
        bi(
          "In speech 是 is often dropped in positive sentences: 我昨天到的 (I arrived yesterday). But in the negative 不是 is needed: 我不是坐飞机来的 (I didn't come by plane — I came another way). With an object, 的 often goes before it: 我是在北京学的中文 (It was in Beijing that I learned Chinese).",
          "Ярианд эерэг өгүүлбэрт 是-г ихэвчлэн орхидог: 我昨天到的 (Би өчигдөр ирсэн). Харин үгүйсгэлд 不是 заавал хэрэгтэй: 我不是坐飞机来的 (Би онгоцоор ирээгүй, өөр замаар ирсэн). Тусагдахуунтай бол 的 ихэвчлэн түүний өмнө ордог: 我是在北京学的中文 (Би хятад хэлийг Бээжинд сурсан).",
        ),
      ),
      note(bi("Use 了 to say that something happened (我来了中国); use 是…的 when that is known and you talk about the details (我是去年来的).", "Үйл болсныг хэлэхэд 了 (我来了中国); тэр нь мэдэгдэж байгаа бол нарийн зүйлийг ярихад 是…的 (我是去年来的).")),
    ],
    vocabulary: [
      w("出生", "chūshēng", "to be born", "төрөх"),
      w("坐飞机", "zuò fēijī", "by plane", "онгоцоор"),
      w("一个人", "yí ge rén", "alone", "ганцаараа"),
      w("跟", "gēn", "with", "-тай, хамт"),
      w("认识", "rènshi", "to get to know", "танилцах, таних"),
      w("毕业", "bìyè", "to graduate", "төгсөх"),
      w("大学", "dàxué", "university", "их сургууль"),
      w("一起", "yìqǐ", "together", "хамт"),
    ],
    examples: [
      ex("你是在哪儿出生的？", "Nǐ shì zài nǎr chūshēng de?", "Чи хаана төрсөн бэ?"),
      ex("我是在乌兰巴托出生的。", "Wǒ shì zài Wūlánbātuō chūshēng de.", "Би Улаанбаатарт төрсөн."),
      ex("我们是在大学认识的。", "Wǒmen shì zài dàxué rènshi de.", "Бид их сургуульд танилцсан."),
      ex("我不是坐飞机来的，是坐火车来的。", "Wǒ bú shì zuò fēijī lái de, shì zuò huǒchē lái de.", "Би онгоцоор биш, галт тэргээр ирсэн."),
    ],
    quiz: quiz([
      q("q1", bi("What does 是…的 focus on?", "是…的 юуг онцолдог вэ?"), [bi("A future plan", "Ирээдүйн төлөвлөгөө"), bi("A detail of a past event", "Өнгөрсөн үйлийн нарийн зүйл"), bi("An ongoing action", "Үргэлжилж буй үйл")], 1),
      q("q2", bi("“I came by train” is…", "“Би галт тэргээр ирсэн” нь…"), [bi("我是坐火车来的。", "我是坐火车来的。"), bi("我坐火车是来。", "我坐火车是来。"), bi("我是来坐火车。", "我是来坐火车。")], 0),
      q("q3", bi("In the negative you say…", "Үгүйсгэлд…"), [bi("我没是一个人来的。", "我没是一个人来的。"), bi("我是一个人不来的。", "我是一个人不来的。"), bi("我不是一个人来的。", "我不是一个人来的。")], 2),
    ]),
  },
);

const yueLaiYue = lesson(
  "yue-lai-yue",
  bi("越来越: more and more", "越来越: улам бүр"),
  bi("Describe things that keep changing, and “the more…, the more…”.", "Байнга өөрчлөгдөж буй зүйлс болон “…хэдий чинээ …, төдий чинээ …”-г илэрхийлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("越来越 + adjective / feeling", "越来越 + тэмдэг нэр / сэтгэл"),
        bi(
          "越来越 means “more and more” and goes before an adjective or a verb of feeling. Final 了 is common because it is a change: 天气越来越热了 (The weather is getting hotter and hotter.) 我越来越喜欢中国菜了 (I like Chinese food more and more.) 他的中文越来越流利 (His Chinese is getting more and more fluent.)\n\nDon't add 很 or 非常: say 越来越好, not 越来越很好.",
          "越来越 нь “улам бүр” гэсэн утгатай бөгөөд тэмдэг нэр эсвэл сэтгэлийн үйл үгийн өмнө ордог. Өөрчлөлт учраас төгсгөлд 了 ихэвчлэн ордог: 天气越来越热了 (Цаг агаар улам бүр халуун болж байна.) 我越来越喜欢中国菜了 (Би хятад хоолонд улам дуртай болж байна.) 他的中文越来越流利 (Түүний хятад хэл улам чөлөөтэй болж байна.)\n\n很, 非常 нэмж болохгүй: 越来越好 гэнэ, 越来越很好 гэж болохгүй.",
        ),
      ),
      text(
        bi("越 A 越 B: the more A, the more B", "越 A 越 B: A хэдий чинээ, B төдий чинээ"),
        bi(
          "他越说越快 (The more he talked, the faster he got.) 雨越下越大 (The rain got heavier and heavier.) 越早越好 (The earlier the better.) With two subjects: 你越练习，你的中文就越好 (The more you practise, the better your Chinese gets.)",
          "他越说越快 (Тэр ярих тусам улам хурдан ярьсан.) 雨越下越大 (Бороо улам бүр хүчтэй орсон.) 越早越好 (Хэдий эрт байна, төдий сайн.) Хоёр эзэнтэй: 你越练习，你的中文就越好 (Хэдий их дасгал хийнэ, хятад хэл чинь төдий сайн болно.)",
        ),
      ),
    ],
    vocabulary: [
      w("越来越", "yuèláiyuè", "more and more", "улам бүр"),
      w("越…越…", "yuè… yuè…", "the more…, the more…", "хэдий чинээ…, төдий чинээ…"),
      w("热闹", "rènao", "lively, bustling", "хөл хөдөлгөөнтэй, шуугиантай"),
      w("流利", "liúlì", "fluent", "чөлөөтэй, урсгалтай"),
      w("贵", "guì", "expensive", "үнэтэй"),
      w("有意思", "yǒu yìsi", "interesting", "сонирхолтой"),
      w("水平", "shuǐpíng", "level", "түвшин"),
      w("练习", "liànxí", "to practise", "дасгал хийх"),
    ],
    examples: [
      ex("乌兰巴托越来越热闹了。", "Wūlánbātuō yuèláiyuè rènao le.", "Улаанбаатар улам бүр хөл хөдөлгөөнтэй болж байна."),
      ex("房子越来越贵。", "Fángzi yuèláiyuè guì.", "Байр улам бүр үнэтэй болж байна."),
      ex("中文越学越有意思。", "Zhōngwén yuè xué yuè yǒu yìsi.", "Хятад хэлийг сурах тусам улам сонирхолтой болдог."),
      ex("你越练习，水平就越高。", "Nǐ yuè liànxí, shuǐpíng jiù yuè gāo.", "Хэдий их дасгал хийнэ, түвшин чинь төдий өндөр болно."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("越来越很冷", "越来越很冷"), bi("越来越非常冷", "越来越非常冷"), bi("越来越冷", "越来越冷")], 2),
      q("q2", bi("雨越下越大 means…", "雨越下越大 гэдэг нь…"), [bi("The rain got heavier and heavier", "Бороо улам хүчтэй орсон"), bi("It stopped raining", "Бороо зогссон"), bi("It rains a lot here", "Энд их бороо ордог")], 0),
      q("q3", bi("“The earlier the better” is…", "“Хэдий эрт, төдий сайн” нь…"), [bi("越来越早", "越来越早"), bi("越早越好", "越早越好"), bi("早越好越", "早越好越")], 1),
    ]),
  },
);

const duration = lesson(
  "duration-and-experience",
  bi("How long, and “never ever”", "Хэр удаан, “хэзээ ч”"),
  bi("Say how long you've been doing something, and use 从来没…过 and 一直.", "Ямар нэг зүйлийг хэр удаан хийж байгаагаа хэлж, 从来没…过, 一直-г хэрэглэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Duration: verb + time (+ 了)", "Үргэлжлэх хугацаа: үйл үг + хугацаа (+ 了)"),
        bi(
          "The length of time goes after the verb: 我睡了八个小时 (I slept eight hours). With an object, repeat the verb: 我学中文学了两年 (I studied Chinese for two years), or put the time before the object: 我学了两年(的)中文.\n\nAdd a second 了 at the end and it means you are still doing it: 我学中文学了两年了 (I've been studying Chinese for two years, and still am). 我在这儿住了三年了 (I've lived here for three years).",
          "Хугацаа үйл үгийн дараа ордог: 我睡了八个小时 (Би найман цаг унтсан). Тусагдахуунтай бол үйл үгийг давтана: 我学中文学了两年 (Би хятад хэлийг хоёр жил сурсан), эсвэл хугацааг тусагдахууны өмнө тавина: 我学了两年(的)中文.\n\nТөгсгөлд хоёр дахь 了 нэмбэл одоо ч үргэлжилж байгааг заана: 我学中文学了两年了 (Би хятад хэлийг хоёр жил сурч байна, одоо ч сурсаар). 我在这儿住了三年了 (Би энд гурван жил амьдарч байна).",
        ),
      ),
      text(
        bi("从来 and 一直", "从来 ба 一直"),
        bi(
          "从来没(有) + verb + 过 = “have never ever…”: 我从来没吃过鸭血 (I've never ever eaten duck blood). 从来不 + verb = “never (as a habit)”: 他从来不喝酒 (He never drinks).\n\n一直 = “all along, continuously”: 我一直想去西藏 (I've always wanted to go to Tibet). 雨一直下 (It kept raining).",
          "从来没(有) + үйл үг + 过 = “хэзээ ч …-ж байгаагүй”: 我从来没吃过鸭血 (Би нугасны цус хэзээ ч идэж байгаагүй). 从来不 + үйл үг = “хэзээ ч …-дэггүй (зуршил)”: 他从来不喝酒 (Тэр хэзээ ч архи уудаггүй).\n\n一直 = “үргэлж, тасралтгүй”: 我一直想去西藏 (Би Түвд явахыг үргэлж хүсдэг байсан). 雨一直下 (Бороо тасралтгүй орсон).",
        ),
      ),
    ],
    vocabulary: [
      w("从来", "cónglái", "ever, always (with negatives: never)", "хэзээ ч (үгүйсгэлтэй)"),
      w("一直", "yìzhí", "all along, continuously", "үргэлж, тасралтгүй"),
      w("经历", "jīnglì", "experience (something lived)", "туршлага, туулсан зүйл"),
      w("小时", "xiǎoshí", "hour", "цаг (хугацаа)"),
      w("住", "zhù", "to live, stay", "амьдрах, байрлах"),
      w("国外", "guówài", "abroad", "гадаад"),
      w("难忘", "nánwàng", "unforgettable", "мартагдашгүй"),
      w("年", "nián", "year", "жил"),
    ],
    examples: [
      ex("我学中文学了两年了。", "Wǒ xué Zhōngwén xué le liǎng nián le.", "Би хятад хэлийг хоёр жил сурч байна."),
      ex("他在国外住了五年。", "Tā zài guówài zhù le wǔ nián.", "Тэр гадаадад таван жил амьдарсан."),
      ex("我从来没坐过飞机。", "Wǒ cónglái méi zuò guo fēijī.", "Би хэзээ ч онгоцонд сууж байгаагүй."),
      ex("那是一次难忘的经历。", "Nà shì yí cì nánwàng de jīnglì.", "Тэр бол мартагдашгүй туршлага байсан."),
    ],
    quiz: quiz([
      q("q1", bi("我在这儿住了三年了 means…", "我在这儿住了三年了 гэдэг нь…"), [bi("I lived here three years ago", "Би гурван жилийн өмнө энд амьдарч байсан"), bi("I will live here for three years", "Би энд гурван жил амьдарна"), bi("I've lived here for three years (and still do)", "Би энд гурван жил амьдарч байна (одоо ч)")], 2),
      q("q2", bi("“I've never ever been to Tibet” is…", "“Би Түвдэд хэзээ ч очиж байгаагүй” нь…"), [bi("我从来没去过西藏。", "我从来没去过西藏。"), bi("我从来不去西藏过。", "我从来不去西藏过。"), bi("我没从来去西藏。", "我没从来去西藏。")], 0),
      q("q3", bi("Where does the length of time go?", "Хугацаа хаана ордог вэ?"), [bi("Before the subject", "Эзний өмнө"), bi("After the verb", "Үйл үгийн дараа"), bi("At the very start", "Хамгийн эхэнд")], 1),
    ]),
  },
);

const myLife = lesson(
  "my-life-in-beijing",
  bi("Reading: my life in Beijing", "Унших: Бээжин дэх миний амьдрал"),
  bi("A Mongolian student describes how her life has changed.", "Монгол оюутан амьдрал нь хэрхэн өөрчлөгдсөнийг өгүүлнэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Read", "Уншаарай"),
        bi(
          "我叫萨仁，是蒙古人。我是两年前来北京的，是坐火车来的。刚来的时候，我一句中文也不会说，也不习惯这儿的天气和饭菜。\n\n现在我已经习惯了，中文也越来越流利了。我学中文学了两年了，每天都练习。我从来没想过自己能用中文跟中国朋友聊天。北京的生活越来越有意思，可是房子也越来越贵了。我快毕业了，以后想在这儿工作。",
          "我叫萨仁，是蒙古人。我是两年前来北京的，是坐火车来的。刚来的时候，我一句中文也不会说，也不习惯这儿的天气和饭菜。 (Намайг Сарантуяа гэдэг, монгол хүн. Би хоёр жилийн өмнө Бээжинд галт тэргээр ирсэн. Анх ирэхдээ ганц ч өгүүлбэр хятадаар ярьж чаддаггүй, энд цаг агаар, хоолонд ч дасаагүй байсан.)\n\n现在我已经习惯了，中文也越来越流利了。我学中文学了两年了，每天都练习。我从来没想过自己能用中文跟中国朋友聊天。北京的生活越来越有意思，可是房子也越来越贵了。我快毕业了，以后想在这儿工作。 (Одоо би дассан, хятад хэл маань ч улам чөлөөтэй болж байна. Би хятад хэлийг хоёр жил сурч байгаа, өдөр бүр дасгал хийдэг. Хятад найзуудтайгаа хятадаар ярилцана гэж хэзээ ч бодож байгаагүй. Бээжингийн амьдрал улам сонирхолтой болж байгаа ч байр ч улам үнэтэй болж байна. Би удахгүй төгсөнө, цаашид энд ажиллахыг хүсч байна.)",
        ),
      ),
      note(bi("Find the grammar: 是…的 (details of arrival), 了 for change (习惯了), duration (学了两年了), 从来没, 越来越 and 快…了.", "Дүрмээ олоорой: 是…的 (ирсэн нарийн зүйл), өөрчлөлтийн 了 (习惯了), хугацаа (学了两年了), 从来没, 越来越, 快…了.")),
    ],
    vocabulary: [
      w("刚", "gāng", "just (recently)", "саяхан, дөнгөж"),
      w("…的时候", "… de shíhou", "when…", "…үед, …байхад"),
      w("句", "jù", "sentence (measure word)", "өгүүлбэр (тооны үг)"),
      w("饭菜", "fàncài", "food, meals", "хоол"),
      w("聊天", "liáo tiān", "to chat", "ярилцах, чатлах"),
      w("自己", "zìjǐ", "oneself", "өөрөө"),
      w("以后", "yǐhòu", "later, in the future", "цаашид, дараа"),
      w("生活", "shēnghuó", "life", "амьдрал"),
    ],
    examples: [
      ex("刚来的时候，我不习惯。", "Gāng lái de shíhou, wǒ bù xíguàn.", "Анх ирэхдээ би дасаагүй байсан."),
      ex("我一句中文也不会说。", "Wǒ yí jù Zhōngwén yě bú huì shuō.", "Би ганц ч өгүүлбэр хятадаар ярьж чаддаггүй байсан."),
      ex("我快毕业了。", "Wǒ kuài bìyè le.", "Би удахгүй төгсөнө."),
    ],
    quiz: quiz([
      q("q1", bi("How did 萨仁 come to Beijing?", "Сарантуяа Бээжинд юугаар ирсэн бэ?"), [bi("By plane", "Онгоцоор"), bi("By car", "Машинаар"), bi("By train", "Галт тэргээр")], 2),
      q("q2", bi("How long has she been studying Chinese?", "Тэр хятад хэлийг хэр удаан сурч байна вэ?"), [bi("Two years", "Хоёр жил"), bi("Two months", "Хоёр сар"), bi("Three years", "Гурван жил")], 0),
      q("q3", bi("What is getting more expensive?", "Юу улам үнэтэй болж байна вэ?"), [bi("Food", "Хоол"), bi("Housing", "Байр"), bi("Train tickets", "Галт тэрэгний тасалбар")], 1),
      q("q4", bi("What does she want to do later?", "Тэр цаашид юу хийхийг хүсч байна вэ?"), [bi("Go back to Mongolia", "Монголд буцах"), bi("Study in Shanghai", "Шанхайд сурах"), bi("Become a teacher", "Багш болох"), bi("Work in Beijing", "Бээжинд ажиллах")], 3),
    ]),
  },
);

/* ───────────── Module 2: Travel in China ───────────── */

const dirSimple = lesson(
  "directional-lai-qu",
  bi("来 and 去 after a verb: direction", "Үйл үгийн дараах 来 ба 去: чиглэл"),
  bi("Show whether movement comes towards the speaker or goes away.", "Хөдөлгөөн ярьж буй хүн рүү ирж байна уу, холдож байна уу гэдгийг заах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Towards me or away from me", "Над руу эсвэл надаас холдох"),
        bi(
          "Put 来 after a verb of movement when it comes towards the speaker, and 去 when it goes away: 进来！ (Come in! — the speaker is inside.) 出去 (go out). 上来 (come up), 下去 (go down), 回来 (come back), 过去 (go over).\n\nThe same works with verbs like 拿 (take), 带 (bring), 寄 (send): 拿来 (bring here), 带去 (take there). 妈妈给我寄来了一些奶酪 (Mum sent me some cheese).",
          "Хөдөлгөөн ярьж буй хүн рүү чиглэвэл үйл үгийн дараа 来, холдвол 去 тавина: 进来！ (Ороод ир! — ярьж буй хүн дотор байна.) 出去 (гарч явах). 上来 (дээш гарч ирэх), 下去 (доош бууж явах), 回来 (буцаж ирэх), 过去 (давж очих).\n\n拿 (авах), 带 (авч явах), 寄 (илгээх) гэх мэт үйл үгтэй ч адил: 拿来 (авчрах), 带去 (авч очих). 妈妈给我寄来了一些奶酪 (Ээж надад бяслаг илгээсэн).",
        ),
      ),
      text(
        bi("Where does a place go?", "Газрын нэр хаана орох вэ?"),
        bi(
          "A place word goes between the verb and 来/去: 进教室来 (come into the classroom), 回家去 (go back home), 上楼来 (come upstairs). Never put the place after 来/去: 回去家 is wrong.",
          "Газрын нэр үйл үг ба 来/去-гийн хооронд ордог: 进教室来 (ангид орж ирэх), 回家去 (гэр лүүгээ буцах), 上楼来 (дээд давхарт гарч ирэх). Газрыг 来/去-гийн дараа хэзээ ч тавьдаггүй: 回去家 гэвэл буруу.",
        ),
      ),
    ],
    vocabulary: [
      w("进", "jìn", "to enter", "орох"),
      w("出", "chū", "to go out", "гарах"),
      w("上", "shàng", "to go up", "дээш гарах"),
      w("下", "xià", "to go down", "доош буух"),
      w("回", "huí", "to return", "буцах"),
      w("过", "guò", "to cross, go over", "давах, гарах"),
      w("拿", "ná", "to take, hold", "барих, авах"),
      w("带", "dài", "to bring, take along", "авч явах"),
    ],
    examples: [
      ex("请进来！", "Qǐng jìnlai!", "Ороод ирээрэй!"),
      ex("他已经回家去了。", "Tā yǐjīng huí jiā qù le.", "Тэр аль хэдийн гэр лүүгээ явчихсан."),
      ex("你下来吧，我在楼下等你。", "Nǐ xiàlai ba, wǒ zài lóu xià děng nǐ.", "Буугаад ир, би доор чамайг хүлээж байна."),
      ex("明天把护照带来。", "Míngtiān bǎ hùzhào dàilai.", "Маргааш паспортоо авчраарай."),
    ],
    quiz: quiz([
      q("q1", bi("You are inside and someone knocks. You say…", "Та дотор байхад хүн тогшив. Та…"), [bi("进去！", "进去！"), bi("进来！", "进来！"), bi("出来！", "出来！")], 1),
      q("q2", bi("Which is correct for “go back home”?", "“Гэр лүүгээ буцах” аль нь зөв бэ?"), [bi("回家去", "回家去"), bi("回去家", "回去家"), bi("去回家去", "去回家去")], 0),
      q("q3", bi("去 after a verb shows movement…", "Үйл үгийн дараах 去 хөдөлгөөнийг…"), [bi("towards the speaker", "ярьж буй хүн рүү"), bi("in the past", "өнгөрсөнд"), bi("away from the speaker", "ярьж буй хүнээс холдох")], 2),
    ]),
  },
);

const dirCompound = lesson(
  "compound-directional",
  bi("Compound directions: 走上来, 拿出来", "Нийлмэл чиглэл: 走上来, 拿出来"),
  bi("Combine a movement verb, a direction and 来/去.", "Хөдөлгөөний үйл үг, чиглэл, 来/去-г нийлүүлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verb + direction + 来/去", "Үйл үг + чиглэл + 来/去"),
        bi(
          "Many verbs take a two-part ending: a direction (上, 下, 进, 出, 回, 过, 起) plus 来 or 去. 他走上来了 (He walked up here.) 孩子跑出去了 (The child ran out.) 请站起来 (Please stand up.) 我把行李拿下来了 (I took the luggage down.)\n\nThe direction tells you how the thing moves; 来/去 tells you if it comes towards you or goes away.",
          "Олон үйл үг хоёр хэсэгтэй төгсгөл авдаг: чиглэл (上, 下, 进, 出, 回, 过, 起) + 来 эсвэл 去. 他走上来了 (Тэр алхаж дээш гарч ирсэн.) 孩子跑出去了 (Хүүхэд гүйж гарсан.) 请站起来 (Босоорой.) 我把行李拿下来了 (Би ачаагаа буулгасан.)\n\nЧиглэл нь юм хэрхэн хөдөлж байгааг, 来/去 нь тан руу ирж байна уу, холдож байна уу гэдгийг заана.",
        ),
      ),
      text(
        bi("Objects", "Тусагдахуун"),
        bi(
          "A place goes before 来/去: 他走进教室来了 (He walked into the classroom). A thing can go before 来/去 or after the whole group: 他拿出一本书来 / 他拿出来一本书 (He took out a book). 起来 also has extra meanings: 想起来 (to remember), 看起来 (to look, seem): 你看起来很累 (You look tired).",
          "Газар 来/去-гийн өмнө ордог: 他走进教室来了 (Тэр ангид орж ирсэн). Юм нь 来/去-гийн өмнө эсвэл бүх хэсгийн дараа орж болно: 他拿出一本书来 / 他拿出来一本书 (Тэр нэг ном гаргаж ирсэн). 起来 бас нэмэлт утгатай: 想起来 (санах), 看起来 (харагдах): 你看起来很累 (Чи ядарсан харагдаж байна).",
        ),
      ),
    ],
    vocabulary: [
      w("站起来", "zhàn qǐlai", "to stand up", "босох"),
      w("拿出来", "ná chūlai", "to take out", "гаргаж ирэх"),
      w("跑过去", "pǎo guòqu", "to run over (there)", "гүйж очих"),
      w("走上来", "zǒu shànglai", "to walk up (here)", "алхаж дээш гарч ирэх"),
      w("搬", "bān", "to move, carry", "зөөх"),
      w("行李", "xíngli", "luggage", "ачаа тээш"),
      w("箱子", "xiāngzi", "suitcase, box", "чемодан, хайрцаг"),
      w("想起来", "xiǎng qǐlai", "to remember", "санах"),
    ],
    examples: [
      ex("请帮我把箱子搬上去。", "Qǐng bāng wǒ bǎ xiāngzi bān shàngqu.", "Чемоданыг минь дээш зөөхөд туслаарай."),
      ex("他从包里拿出一张票来。", "Tā cóng bāo li ná chū yì zhāng piào lai.", "Тэр цүнхнээсээ нэг тасалбар гаргаж ирсэн."),
      ex("我想起来了，他叫小李。", "Wǒ xiǎng qǐlai le, tā jiào Xiǎo Lǐ.", "Санаж байна, түүнийг Сяо Ли гэдэг."),
      ex("你看起来很累。", "Nǐ kàn qǐlai hěn lèi.", "Чи их ядарсан харагдаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Please stand up” is…", "“Босоорой” нь…"), [bi("请站下来。", "请站下来。"), bi("请站出去。", "请站出去。"), bi("请站起来。", "请站起来。")], 2),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("他走进教室来了。", "他走进教室来了。"), bi("他走进来教室了。", "他走进来教室了。"), bi("他走来进教室了。", "他走来进教室了。")], 0),
      q("q3", bi("看起来 means…", "看起来 гэдэг нь…"), [bi("to look up", "дээш харах"), bi("to seem, look", "харагдах"), bi("to read aloud", "чангаар унших")], 1),
    ]),
  },
);

const potential = lesson(
  "potential-complements",
  bi("得 / 不: can you manage it? (听得懂, 买不到)", "得 / 不: чадах уу? (听得懂, 买不到)"),
  bi("Say whether a result is possible: understand, finish, get hold of.", "Үр дүнд хүрч чадах эсэхийг хэлэх: ойлгох, дуусгах, олж авах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Verb + 得/不 + result", "Үйл үг + 得/不 + үр дүн"),
        bi(
          "Put 得 or 不 between a verb and its result or direction to say whether you can reach that result: 听懂 (understand by listening) → 听得懂 (can understand) / 听不懂 (can't understand).\n\n看得见 / 看不见 (can / can't see), 买得到 / 买不到 (can / can't get, buy), 吃得完 / 吃不完 (can / can't finish eating), 上得去 / 上不去 (can / can't get up there), 来得及 / 来不及 (there is / isn't enough time).",
          "Үйл үг ба түүний үр дүн, чиглэлийн хооронд 得 эсвэл 不 тавьж, тэр үр дүнд хүрч чадах эсэхийг хэлнэ: 听懂 (сонсоод ойлгох) → 听得懂 (ойлгож чадна) / 听不懂 (ойлгож чадахгүй).\n\n看得见 / 看不见 (харж чадна / чадахгүй), 买得到 / 买不到 (олж авч чадна / чадахгүй), 吃得完 / 吃不完 (идэж дуусгаж чадна / чадахгүй), 上得去 / 上不去 (гарч чадна / чадахгүй), 来得及 / 来不及 (амжина / амжихгүй).",
        ),
      ),
      text(
        bi("能 or a potential complement?", "能 эсвэл чадамжийн нэмэлт?"),
        bi(
          "Use the potential form when the result depends on ability or circumstances: 他说得太快，我听不懂 (He speaks too fast, I can't understand). Questions: 你听得懂吗？ or 你听得懂听不懂？ For permission use 能/可以, not this form: 这儿不能抽烟 (You may not smoke here).",
          "Үр дүн нь чадвар эсвэл нөхцөл байдлаас хамаарах үед энэ хэлбэрийг хэрэглэнэ: 他说得太快，我听不懂 (Тэр хэтэрхий хурдан ярьж байна, би ойлгохгүй байна). Асуулт: 你听得懂吗？ эсвэл 你听得懂听不懂？ Зөвшөөрлийн хувьд энэ хэлбэр биш 能/可以 хэрэглэнэ: 这儿不能抽烟 (Энд тамхи татаж болохгүй).",
        ),
      ),
    ],
    vocabulary: [
      w("听得懂", "tīng de dǒng", "can understand (by listening)", "сонсоод ойлгож чадах"),
      w("看不清楚", "kàn bu qīngchu", "can't see clearly", "тод харж чадахгүй"),
      w("买不到", "mǎi bu dào", "can't get (buy)", "олж авч чадахгүй"),
      w("吃不完", "chī bu wán", "can't finish (eating)", "идэж дуусгаж чадахгүй"),
      w("来得及", "lái de jí", "to have enough time", "амжих"),
      w("来不及", "lái bu jí", "not enough time", "амжихгүй"),
      w("票", "piào", "ticket", "тасалбар"),
      w("字", "zì", "character, writing", "үсэг, ханз"),
    ],
    examples: [
      ex("老师说的话你听得懂吗？", "Lǎoshī shuō de huà nǐ tīng de dǒng ma?", "Багшийн яриаг чи ойлгож чадаж байна уу?"),
      ex("国庆节的火车票买不到了。", "Guóqìng Jié de huǒchē piào mǎi bu dào le.", "Үндэсний баярын үеийн галт тэрэгний тасалбар олдохоо байсан."),
      ex("菜太多了，我们吃不完。", "Cài tài duō le, wǒmen chī bu wán.", "Хоол хэтэрхий их байна, бид идэж дуусгаж чадахгүй."),
      ex("快走吧，要不来不及了！", "Kuài zǒu ba, yàobù lái bu jí le!", "Хурдан явъя, эс тэгвэл амжихгүй нь!"),
    ],
    quiz: quiz([
      q("q1", bi("“I can't understand (what I hear)” is…", "“Би (сонсоод) ойлгохгүй байна” нь…"), [bi("我不听懂。", "我不听懂。"), bi("我没听得懂。", "我没听得懂。"), bi("我听不懂。", "我听不懂。")], 2),
      q("q2", bi("买不到 means…", "买不到 гэдэг нь…"), [bi("can't get hold of / buy", "олж авч чадахгүй"), bi("don't want to buy", "авахыг хүсэхгүй"), bi("didn't buy", "аваагүй")], 0),
      q("q3", bi("“There's still enough time” is…", "“Амжина” нь…"), [bi("来不及", "来不及"), bi("来得及", "来得及"), bi("来了", "来了")], 1),
      q("q4", bi("For “You may not smoke here” use…", "“Энд тамхи татаж болохгүй” гэхэд…"), [bi("这儿抽不了烟。", "这儿抽不了烟。"), bi("这儿抽得烟。", "这儿抽得烟。"), bi("这儿抽烟不得到。", "这儿抽烟不得到。"), bi("这儿不能抽烟。", "这儿不能抽烟。")], 3),
    ]),
  },
);

const yiJiu = lesson(
  "yi-jiu-as-soon-as",
  bi("一…就…: as soon as", "一…就…: …мөчид л, …бол л"),
  bi("Link two actions that follow each other immediately.", "Бие биенээ шууд дагах хоёр үйлийг холбох."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("一 + action 1, 就 + action 2", "一 + 1-р үйл, 就 + 2-р үйл"),
        bi(
          "一…就… means “as soon as A, B”: 我一到北京就给你打电话 (As soon as I get to Beijing I'll call you). Both 一 and 就 go before verbs, after the subject: 他一下飞机就去了酒店.\n\nIt also describes something that always happens: 他一喝酒就脸红 (Whenever he drinks, his face goes red). 我一看书就想睡觉 (As soon as I read, I want to sleep).",
          "一…就… нь “A болмогц л B” гэсэн утгатай: 我一到北京就给你打电话 (Би Бээжинд очмогцоо чам руу залгана). 一 ба 就 хоёулаа эзний дараа, үйл үгийн өмнө ордог: 他一下飞机就去了酒店 (Тэр онгоцноос бууснаараа зочид буудал руу явсан).\n\nБас үргэлж давтагддаг зүйлийг хэлнэ: 他一喝酒就脸红 (Тэр архи уумагцаа нүүр нь улайдаг). 我一看书就想睡觉 (Би ном уншмагцаа нойр хүрдэг).",
        ),
      ),
      note(bi("With two different subjects: 你一来，我们就出发 (As soon as you come, we'll set off). 就 always follows the second subject.", "Хоёр өөр эзэнтэй: 你一来，我们就出发 (Чамайг ирмэгц бид хөдөлнө). 就 үргэлж хоёр дахь эзний дараа ордог.")),
    ],
    vocabulary: [
      w("一…就…", "yī… jiù…", "as soon as…", "…мөчид л"),
      w("到", "dào", "to arrive", "хүрэх, ирэх"),
      w("打电话", "dǎ diànhuà", "to phone", "утсаар ярих, залгах"),
      w("下飞机", "xià fēijī", "to get off the plane", "онгоцноос буух"),
      w("酒店", "jiǔdiàn", "hotel", "зочид буудал"),
      w("脸红", "liǎn hóng", "to blush, go red", "нүүр улайх"),
      w("出发", "chūfā", "to set off", "хөдлөх, мордох"),
      w("马上", "mǎshàng", "immediately", "даруй, шууд"),
    ],
    examples: [
      ex("我一到酒店就给你打电话。", "Wǒ yí dào jiǔdiàn jiù gěi nǐ dǎ diànhuà.", "Би зочид буудалд хүрмэгцээ чам руу залгана."),
      ex("他一下飞机就去吃烤鸭了。", "Tā yí xià fēijī jiù qù chī kǎoyā le.", "Тэр онгоцноос буунгуутаа шарсан нугас идэхээр явсан."),
      ex("你一来，我们就出发。", "Nǐ yì lái, wǒmen jiù chūfā.", "Чамайг ирмэгц бид хөдөлнө."),
    ],
    quiz: quiz([
      q("q1", bi("一…就… means…", "一…就… гэдэг нь…"), [bi("as soon as", "…мөчид л"), bi("although", "хэдийгээр"), bi("because", "учир нь")], 0),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("我就一到家给你打电话。", "我就一到家给你打电话。"), bi("一我到家就给你打电话。", "一我到家就给你打电话。"), bi("我一到家就给你打电话。", "我一到家就给你打电话。")], 2),
      q("q3", bi("他一喝酒就脸红 describes…", "他一喝酒就脸红 юуг илэрхийлж байна вэ?"), [bi("a plan", "төлөвлөгөө"), bi("something that always happens", "үргэлж болдог зүйл"), bi("a wish", "хүсэл")], 1),
    ]),
  },
);

const trainStation = lesson(
  "at-the-train-station",
  bi("Dialogue: buying a high-speed train ticket", "Яриа: хурдны галт тэрэгний тасалбар авах"),
  bi("Bat buys a ticket to Xi'an during a busy holiday.", "Бат баярын ачаалалтай үеэр Шиань руу тасалбар авна."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Listen and read", "Сонсож, уншаарай"),
        bi(
          "巴特：你好，我要一张明天去西安的高铁票。\n售票员：明天的票已经卖完了，买不到了。后天上午的可以吗？\n巴特：后天几点的？\n售票员：八点一刻的，二等座，五百一十五块。\n巴特：好，就要这张。我一到西安就要去看兵马俑。\n售票员：请把护照拿出来。\n巴特：给您。请问，我从哪儿进去？\n售票员：从三号口进去，上二楼。车开前五分钟停止检票，别来不及。",
          "巴特：你好，我要一张明天去西安的高铁票。 (Сайн байна уу, маргааш Шиань явах хурдны галт тэрэгний нэг тасалбар авъя.)\n售票员：明天的票已经卖完了，买不到了。后天上午的可以吗？ (Маргаашийн тасалбар дууссан, олдохгүй. Нөгөөдөр өглөөнийх болох уу?)\n巴特：后天几点的？ (Нөгөөдөр хэдэн цагийнх вэ?)\n售票员：八点一刻的，二等座，五百一十五块。 (Найман цаг арван тавын, хоёрдугаар зэрэг, 515 юань.)\n巴特：好，就要这张。我一到西安就要去看兵马俑。 (За, үүнийг авъя. Шианьд очмогцоо Терракот армийг үзнэ.)\n售票员：请把护照拿出来。 (Паспортоо гаргана уу.)\n巴特：给您。请问，我从哪儿进去？ (Энэ байна. Би хаанаас орох вэ?)\n售票员：从三号口进去，上二楼。车开前五分钟停止检票，别来不及。 (Гуравдугаар хаалгаар ороод хоёрдугаар давхарт гараарай. Галт тэрэг хөдлөхөөс таван минутын өмнө шалгалт зогсдог, битгий хоцроорой.)",
        ),
      ),
      note(bi("In China you need your passport (护照) or ID card (身份证) to buy a train ticket and to enter the station. Holiday tickets sell out fast: book early in an app.", "Хятадад галт тэрэгний тасалбар авах болон буудалд орохдоо паспорт (护照) эсвэл иргэний үнэмлэх (身份证) хэрэгтэй. Баярын үеийн тасалбар хурдан дуусдаг тул аппликейшнээр эрт захиалаарай.")),
    ],
    vocabulary: [
      w("高铁", "gāotiě", "high-speed rail", "хурдны галт тэрэг"),
      w("售票员", "shòupiàoyuán", "ticket seller", "тасалбар худалдагч"),
      w("卖完", "mài wán", "to be sold out", "зарагдаж дуусах"),
      w("后天", "hòutiān", "the day after tomorrow", "нөгөөдөр"),
      w("二等座", "èr děng zuò", "second-class seat", "хоёрдугаар зэрэглэлийн суудал"),
      w("护照", "hùzhào", "passport", "паспорт"),
      w("身份证", "shēnfènzhèng", "ID card", "иргэний үнэмлэх"),
      w("检票", "jiǎn piào", "to check tickets", "тасалбар шалгах"),
      w("兵马俑", "Bīngmǎyǒng", "Terracotta Army", "Терракот арми"),
    ],
    examples: [
      ex("明天的票已经卖完了。", "Míngtiān de piào yǐjīng mài wán le.", "Маргаашийн тасалбар аль хэдийн дууссан."),
      ex("请把护照拿出来。", "Qǐng bǎ hùzhào ná chūlai.", "Паспортоо гаргана уу."),
      ex("我从哪儿进去？", "Wǒ cóng nǎr jìnqu?", "Би хаанаас орох вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Bat travel tomorrow?", "Бат яагаад маргааш явж чадахгүй вэ?"), [bi("He is ill", "Өвчтэй"), bi("Tomorrow's tickets are sold out", "Маргаашийн тасалбар дууссан"), bi("The station is closed", "Буудал хаалттай")], 1),
      q("q2", bi("What time is his train?", "Түүний галт тэрэг хэдэн цагт вэ?"), [bi("8:15", "8:15"), bi("8:30", "8:30"), bi("5:15", "5:15")], 0),
      q("q3", bi("What does he want to do first in Xi'an?", "Тэр Шианьд эхлээд юу хийхийг хүсч байна вэ?"), [bi("Eat noodles", "Гоймон идэх"), bi("Go to the hotel", "Зочид буудалд очих"), bi("See the Terracotta Army", "Терракот армийг үзэх")], 2),
      q("q4", bi("When do ticket checks stop?", "Тасалбар шалгалт хэзээ зогсдог вэ?"), [bi("When the train leaves", "Галт тэрэг хөдлөхөд"), bi("One hour before", "Нэг цагийн өмнө"), bi("Fifteen minutes before", "Арван таван минутын өмнө"), bi("Five minutes before departure", "Хөдлөхөөс таван минутын өмнө")], 3),
    ]),
  },
);

/* ───────────── Module 3: Work and study ───────────── */

const baBasic = lesson(
  "ba-sentence-basics",
  bi("把: doing something to something", "把: ямар нэг зүйлд үйлдэл хийх"),
  bi("The 把 sentence: what you did with a specific thing and the result.", "把 өгүүлбэр: тодорхой нэг зүйлийг юу хийснийг, үр дүнг нь хэлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Subject + 把 + object + verb + result", "Эзэн + 把 + тусагдахуун + үйл үг + үр дүн"),
        bi(
          "把 moves the object in front of the verb, to show what happened to it: 我做完了作业 → 我把作业做完了 (I've finished the homework). 请把门关上 (Please close the door). 他把杯子打破了 (He broke the cup).\n\nThis is close to Mongolian word order, where the object (with -ыг/-ийг) comes before the verb: “Би даалгавраа хийж дуусгасан.”",
          "把 нь тусагдахууныг үйл үгийн өмнө шилжүүлж, түүнд юу болсныг харуулна: 我做完了作业 → 我把作业做完了 (Би даалгавраа хийж дуусгасан). 请把门关上 (Хаалгаа хаагаарай). 他把杯子打破了 (Тэр аягыг хагалсан).\n\nЭнэ нь монгол хэлний үгийн дараалалтай төстэй: тусагдахуун (-ыг/-ийг) үйл үгийн өмнө ордог: “Би даалгавраа хийж дуусгасан.”",
        ),
      ),
      text(
        bi("Three rules", "Гурван дүрэм"),
        bi(
          "1. The object is specific, known to both people: 把这本书, 把作业 (not 把一本书).\n2. The verb can't stand alone; it needs something after it: a result (完, 好, 上), a direction, 了, a place or a reduplicated verb: 把房间打扫打扫.\n3. Negatives and 能/要/想 go before 把: 我没把作业做完 (I didn't finish the homework). 你要把钱带好.\n\nVerbs with no effect on an object (是, 有, 知道, 喜欢, 觉得) are never used with 把.",
          "1. Тусагдахуун нь хоёр талд мэдэгдэж буй тодорхой зүйл байна: 把这本书, 把作业 (把一本书 биш).\n2. Үйл үг ганцаараа зогсож болохгүй, араасаа ямар нэг зүйлтэй байх ёстой: үр дүн (完, 好, 上), чиглэл, 了, газар эсвэл давхарласан үйл үг: 把房间打扫打扫.\n3. Үгүйсгэл болон 能/要/想 нь 把-ийн өмнө ордог: 我没把作业做完 (Би даалгавраа дуусгаагүй). 你要把钱带好.\n\nТусагдахуунд нөлөөлдөггүй үйл үгс (是, 有, 知道, 喜欢, 觉得) 把-тай хэзээ ч хэрэглэгддэггүй.",
        ),
      ),
    ],
    vocabulary: [
      w("把", "bǎ", "(moves the object before the verb)", "(тусагдахууныг үйл үгийн өмнө гаргана)"),
      w("关上", "guānshang", "to close, shut", "хаах"),
      w("打开", "dǎkāi", "to open", "нээх"),
      w("作业", "zuòyè", "homework", "гэрийн даалгавар"),
      w("做完", "zuò wán", "to finish doing", "хийж дуусгах"),
      w("报告", "bàogào", "report", "тайлан"),
      w("文件", "wénjiàn", "document, file", "бичиг баримт, файл"),
      w("打扫", "dǎsǎo", "to clean", "цэвэрлэх"),
    ],
    examples: [
      ex("请把门关上。", "Qǐng bǎ mén guānshang.", "Хаалгаа хаагаарай."),
      ex("我已经把报告写完了。", "Wǒ yǐjīng bǎ bàogào xiě wán le.", "Би тайлангаа бичиж дуусгасан."),
      ex("你把这个文件打开。", "Nǐ bǎ zhège wénjiàn dǎkāi.", "Чи энэ файлыг нээгээрэй."),
      ex("我还没把作业做完。", "Wǒ hái méi bǎ zuòyè zuò wán.", "Би даалгавраа хараахан дуусгаагүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which 把 sentence is correct?", "Аль 把 өгүүлбэр зөв бэ?"), [bi("我把作业做。", "我把作业做。"), bi("我把作业做完了。", "我把作业做完了。"), bi("我做把作业完了。", "我做把作业完了。")], 1),
      q("q2", bi("Where does 没 go?", "没 хаана ордог вэ?"), [bi("Before 把", "把-ийн өмнө"), bi("After the verb", "Үйл үгийн дараа"), bi("After 把", "把-ийн дараа")], 0),
      q("q3", bi("Which verb can't be used with 把?", "Аль үйл үгийг 把-тай хэрэглэж болохгүй вэ?"), [bi("写", "写"), bi("关", "关"), bi("喜欢", "喜欢")], 2),
      q("q4", bi("Why is 我把一本书看完了 odd?", "我把一本书看完了 яагаад хачин бэ?"), [bi("看 can't take 完", "看 нь 完 авдаггүй"), bi("了 is missing", "了 дутуу"), bi("把 must be at the end", "把 төгсгөлд байх ёстой"), bi("The object should be specific", "Тусагдахуун тодорхой байх ёстой")], 3),
    ]),
  },
);

const baPlace = lesson(
  "ba-with-place-and-result",
  bi("把…放在, 交给, 翻译成", "把…放在, 交给, 翻译成"),
  bi("Put things somewhere, hand them to someone, turn them into something.", "Юмыг хаа нэгтээ тавих, хэн нэгэнд өгөх, өөр зүйл болгох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Where to, to whom, into what", "Хаашаа, хэнд, юу болгож"),
        bi(
          "When a thing ends up in a place, with a person or as something else, Chinese almost always uses 把:\n\n把 + thing + 放在 + place: 请把文件放在桌子上 (Put the documents on the desk).\n把 + thing + 交给/送给 + person: 我把表格交给老板了 (I handed the form to the boss).\n把 + thing + 翻译成/换成 + new thing: 请把这句话翻译成蒙古语 (Translate this sentence into Mongolian). 我想把美元换成人民币 (I want to change dollars into RMB).\n把 + thing + 搬到/寄到 + place: 他把家搬到了上海 (He moved his home to Shanghai).",
          "Юм ямар нэг газар, хүнд хүрэх эсвэл өөр зүйл болох үед хятад хэлэнд бараг үргэлж 把 хэрэглэдэг:\n\n把 + юм + 放在 + газар: 请把文件放在桌子上 (Бичиг баримтыг ширээн дээр тавиарай).\n把 + юм + 交给/送给 + хүн: 我把表格交给老板了 (Би маягтыг даргад өгсөн).\n把 + юм + 翻译成/换成 + шинэ зүйл: 请把这句话翻译成蒙古语 (Энэ өгүүлбэрийг монгол хэл рүү орчуулаарай). 我想把美元换成人民币 (Би доллараа юань болгож солимоор байна).\n把 + юм + 搬到/寄到 + газар: 他把家搬到了上海 (Тэр Шанхай руу нүүсэн).",
        ),
      ),
      note(bi("You can't say 放文件在桌子上: with 放在, 交给, 翻译成 the 把 pattern is the normal way.", "放文件在桌子上 гэж хэлж болохгүй: 放在, 交给, 翻译成-тэй үед 把 хэлбэр нь ердийн хэлбэр юм.")),
    ],
    vocabulary: [
      w("放在", "fàng zài", "to put (in/on)", "…-д тавих"),
      w("交给", "jiāo gěi", "to hand to", "…-д хүлээлгэн өгөх"),
      w("翻译成", "fānyì chéng", "to translate into", "…руу орчуулах"),
      w("换成", "huàn chéng", "to change into", "…болгож солих"),
      w("搬到", "bān dào", "to move to", "…руу нүүх"),
      w("桌子", "zhuōzi", "table, desk", "ширээ"),
      w("老板", "lǎobǎn", "boss", "дарга, эзэн"),
      w("表格", "biǎogé", "form", "маягт"),
    ],
    examples: [
      ex("请把文件放在桌子上。", "Qǐng bǎ wénjiàn fàng zài zhuōzi shang.", "Бичиг баримтыг ширээн дээр тавиарай."),
      ex("我把表格交给老板了。", "Wǒ bǎ biǎogé jiāo gěi lǎobǎn le.", "Би маягтыг даргад өгсөн."),
      ex("请把这句话翻译成蒙古语。", "Qǐng bǎ zhè jù huà fānyì chéng Ménggǔyǔ.", "Энэ өгүүлбэрийг монгол хэл рүү орчуулаарай."),
      ex("他把公司搬到了深圳。", "Tā bǎ gōngsī bān dào le Shēnzhèn.", "Тэр компаниа Шэньжэнь рүү шилжүүлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Put the book on the table” is…", "“Номыг ширээн дээр тавь” нь…"), [bi("把书放在桌子上。", "把书放在桌子上。"), bi("放书在桌子上。", "放书在桌子上。"), bi("书把放在桌子上。", "书把放在桌子上。")], 0),
      q("q2", bi("翻译成 means…", "翻译成 гэдэг нь…"), [bi("to hand to", "өгөх"), bi("to move to", "нүүх"), bi("to translate into", "…руу орчуулах")], 2),
      q("q3", bi("我把表格交给老板了: who got the form?", "我把表格交给老板了: маягтыг хэн авсан бэ?"), [bi("Me", "Би"), bi("The boss", "Дарга"), bi("A colleague", "Хамтран ажиллагч")], 1),
    ]),
  },
);

const budanErqie = lesson(
  "budan-erqie",
  bi("不但…而且…: not only… but also…", "不但…而且…: зөвхөн … биш, бас …"),
  bi("Add a second, stronger point.", "Хоёр дахь, илүү хүчтэй санааг нэмэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Adding a point", "Санаа нэмэх"),
        bi(
          "不但 A，而且 B = not only A, but also B. B is usually the stronger point. 而且 is often followed by 还 or 也: 他不但聪明，而且很努力 (He's not only clever but also hard-working). 这份工作不但工资高，而且离家很近 (This job not only pays well but is also close to home).\n\nOne subject: put it before 不但. Two subjects: put each after its word: 不但我会说中文，而且我妹妹也会 (Not only I but also my younger sister can speak Chinese).",
          "不但 A，而且 B = зөвхөн A биш, бас B. B нь ихэвчлэн илүү хүчтэй санаа байна. 而且-ийн дараа ихэвчлэн 还 эсвэл 也 ордог: 他不但聪明，而且很努力 (Тэр зөвхөн ухаантай биш, бас их хичээнгүй). 这份工作不但工资高，而且离家很近 (Энэ ажил цалин өндөртэй төдийгүй гэрт ойрхон).\n\nНэг эзэнтэй бол 不但-ийн өмнө тавина. Хоёр эзэнтэй бол тус бүрийг холбоосын дараа тавина: 不但我会说中文，而且我妹妹也会 (Зөвхөн би биш, дүү маань ч хятадаар ярьдаг).",
        ),
      ),
      note(bi("In speech 不仅 (bùjǐn) is a common alternative to 不但.", "Ярианд 不但-ийн оронд 不仅 (bùjǐn) гэж бас олонтаа хэлдэг.")),
    ],
    vocabulary: [
      w("不但…而且…", "búdàn… érqiě…", "not only… but also…", "зөвхөн… биш, бас…"),
      w("聪明", "cōngming", "clever", "ухаантай"),
      w("努力", "nǔlì", "hard-working; to make an effort", "хичээнгүй; хичээх"),
      w("工资", "gōngzī", "salary", "цалин"),
      w("同事", "tóngshì", "colleague", "хамтран ажиллагч"),
      w("经验", "jīngyàn", "experience (skill)", "туршлага"),
      w("能力", "nénglì", "ability", "чадвар"),
      w("份", "fèn", "(measure word for jobs)", "(ажлын тооны үг)"),
    ],
    examples: [
      ex("她不但会说英语，而且会说日语。", "Tā búdàn huì shuō Yīngyǔ, érqiě huì shuō Rìyǔ.", "Тэр англиар ярьдаг төдийгүй япон хэлээр ч ярьдаг."),
      ex("这份工作不但工资高，而且很有意思。", "Zhè fèn gōngzuò búdàn gōngzī gāo, érqiě hěn yǒu yìsi.", "Энэ ажил цалин өндөртэй төдийгүй их сонирхолтой."),
      ex("他不但有经验，而且能力也很强。", "Tā búdàn yǒu jīngyàn, érqiě nénglì yě hěn qiáng.", "Тэр туршлагатай төдийгүй чадвар нь ч өндөр."),
    ],
    quiz: quiz([
      q("q1", bi("不但…而且… means…", "不但…而且… гэдэг нь…"), [bi("either… or…", "эсвэл… эсвэл…"), bi("because… so…", "учир нь… тиймээс…"), bi("not only… but also…", "зөвхөн… биш, бас…")], 2),
      q("q2", bi("Which is correct (one subject)?", "Аль нь зөв бэ (нэг эзэн)?"), [bi("他不但聪明，而且很努力。", "他不但聪明，而且很努力。"), bi("不但聪明他，而且很努力。", "不但聪明他，而且很努力。"), bi("他而且聪明，不但很努力。", "他而且聪明，不但很努力。")], 0),
      q("q3", bi("A word often used after 而且 is…", "而且-ийн дараа ихэвчлэн ордог үг…"), [bi("吗", "吗"), bi("也 / 还", "也 / 还"), bi("了", "了")], 1),
    ]),
  },
);

const chuleYiwai = lesson(
  "chule-yiwai",
  bi("除了…以外: besides, except", "除了…以外: …-аас гадна, …-аас бусад"),
  bi("Two meanings that depend on 还/也 or 都.", "还/也 эсвэл 都-оос хамаарах хоёр утга."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Besides (+ 还/也)", "…-аас гадна (+ 还/也)"),
        bi(
          "除了 A 以外，(subject) 还/也 B = besides A, also B. 除了中文以外，我还学英语 (Besides Chinese, I also study English). 除了上课以外，他还在一家公司实习 (Besides classes, he also does an internship at a company). 以外 can be dropped: 除了中文，我还学英语.",
          "除了 A 以外，(эзэн) 还/也 B = A-аас гадна бас B. 除了中文以外，我还学英语 (Хятад хэлнээс гадна би англи хэл сурдаг). 除了上课以外，他还在一家公司实习 (Хичээлээс гадна тэр нэг компанид дадлага хийдэг). 以外-г хасаж болно: 除了中文，我还学英语.",
        ),
      ),
      text(
        bi("Except (+ 都)", "…-аас бусад (+ 都)"),
        bi(
          "除了 A 以外，everyone/everything 都 B = except A, all B. 除了小王以外，大家都来了 (Everyone came except Xiao Wang). 除了星期天，我每天都加班 (I work overtime every day except Sunday).\n\nSo look at the second half: 还/也 adds, 都 excludes.",
          "除了 A 以外，бүгд 都 B = A-аас бусад бүгд B. 除了小王以外，大家都来了 (Сяо Ваноос бусад бүгд ирсэн). 除了星期天，我每天都加班 (Ням гарагаас бусад өдөр бүр би илүү цагаар ажилладаг).\n\nТиймээс хоёр дахь хэсгийг хараарай: 还/也 нэмдэг, 都 хасдаг.",
        ),
      ),
    ],
    vocabulary: [
      w("除了…以外", "chúle… yǐwài", "besides; except", "…-аас гадна; …-аас бусад"),
      w("专业", "zhuānyè", "major, speciality", "мэргэжил"),
      w("实习", "shíxí", "internship; to intern", "дадлага; дадлага хийх"),
      w("加班", "jiā bān", "to work overtime", "илүү цагаар ажиллах"),
      w("考试", "kǎoshì", "exam", "шалгалт"),
      w("上课", "shàng kè", "to attend / teach class", "хичээлд суух"),
      w("大家", "dàjiā", "everyone", "бүгд"),
      w("公司", "gōngsī", "company", "компани"),
    ],
    examples: [
      ex("除了中文以外，我还会说俄语。", "Chúle Zhōngwén yǐwài, wǒ hái huì shuō Éyǔ.", "Хятад хэлнээс гадна би орос хэлээр ярьдаг."),
      ex("除了巴特以外，大家都通过了考试。", "Chúle Bātè yǐwài, dàjiā dōu tōngguò le kǎoshì.", "Батаас бусад бүгд шалгалтандаа тэнцсэн."),
      ex("除了上课，我还在公司实习。", "Chúle shàng kè, wǒ hái zài gōngsī shíxí.", "Хичээлээс гадна би компанид дадлага хийдэг."),
      ex("除了周末，他每天都加班。", "Chúle zhōumò, tā měitiān dōu jiā bān.", "Амралтын өдрөөс бусад өдөр бүр тэр илүү цагаар ажилладаг."),
    ],
    quiz: quiz([
      q("q1", bi("除了小王以外，大家都来了 means…", "除了小王以外，大家都来了 гэдэг нь…"), [bi("Xiao Wang and everyone came", "Сяо Ван болон бүгд ирсэн"), bi("Everyone except Xiao Wang came", "Сяо Ваноос бусад бүгд ирсэн"), bi("Only Xiao Wang came", "Зөвхөн Сяо Ван ирсэн")], 1),
      q("q2", bi("For “besides”, the second half uses…", "“…-аас гадна” утгад хоёр дахь хэсэгт…"), [bi("还 / 也", "还 / 也"), bi("都", "都"), bi("没", "没")], 0),
      q("q3", bi("“Besides Chinese, I also study English” is…", "“Хятад хэлнээс гадна би англи хэл сурдаг” нь…"), [bi("除了中文以外，我都学英语。", "除了中文以外，我都学英语。"), bi("除了中文以外，我不学英语。", "除了中文以外，我不学英语。"), bi("除了中文以外，我还学英语。", "除了中文以外，我还学英语。")], 2),
    ]),
  },
);

const jobInterview = lesson(
  "job-interview",
  bi("Dialogue: a job interview", "Яриа: ажлын ярилцлага"),
  bi("Saran is interviewed for a job at a trading company.", "Сарантуяа худалдааны компанид ажлын ярилцлагад орно."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Listen and read", "Сонсож, уншаарай"),
        bi(
          "经理：请坐。请你先介绍一下自己。\n萨仁：好的。我叫萨仁，是蒙古人，在北京语言大学学的国际贸易专业，今年七月毕业。\n经理：你有工作经验吗？\n萨仁：有。除了上课以外，我还在一家物流公司实习了半年，主要负责翻译。我经常把中文合同翻译成蒙古语。\n经理：很好。你为什么想来我们公司？\n萨仁：贵公司不但跟蒙古有很多业务，而且很重视年轻人。我希望能把在学校学的东西用到工作中。\n经理：明白了。请把你的简历和毕业证留下，我们下周通知你。\n萨仁：谢谢您！",
          "经理：请坐。请你先介绍一下自己。 (Суугаарай. Эхлээд өөрийгөө танилцуулаач.)\n萨仁：好的。我叫萨仁，是蒙古人，在北京语言大学学的国际贸易专业，今年七月毕业。 (За. Намайг Сарантуяа гэдэг, монгол хүн. Бээжингийн Хэлний Их Сургуульд олон улсын худалдааны мэргэжлээр суралцсан, энэ оны долдугаар сард төгсөнө.)\n经理：你有工作经验吗？ (Ажлын туршлага бий юу?)\n萨仁：有。除了上课以外，我还在一家物流公司实习了半年，主要负责翻译。我经常把中文合同翻译成蒙古语。 (Бий. Хичээлээс гадна логистикийн компанид хагас жил дадлага хийж, голчлон орчуулга хариуцсан. Хятад гэрээг монгол хэл рүү байнга орчуулдаг байсан.)\n经理：很好。你为什么想来我们公司？ (Сайн байна. Яагаад манай компанид ирэхийг хүсэв?)\n萨仁：贵公司不但跟蒙古有很多业务，而且很重视年轻人。我希望能把在学校学的东西用到工作中。 (Танай компани Монголтой олон бизнестэй төдийгүй залуучуудыг их үнэлдэг. Сургуульд сурснаа ажилдаа хэрэглэж чадна гэж найдаж байна.)\n经理：明白了。请把你的简历和毕业证留下，我们下周通知你。 (Ойлголоо. Анкет, дипломоо үлдээгээрэй, бид ирэх долоо хоногт мэдэгдэнэ.)\n萨仁：谢谢您！ (Баярлалаа!)",
        ),
      ),
      note(bi("贵公司 (“your honourable company”) is the polite way to refer to the company you are speaking to in formal situations.", "贵公司 (“таны эрхэм компани”) нь албан ёсны нөхцөлд ярьж буй компаниа хүндэтгэлтэй нэрлэх хэлбэр.")),
    ],
    vocabulary: [
      w("经理", "jīnglǐ", "manager", "менежер"),
      w("介绍", "jièshào", "to introduce", "танилцуулах"),
      w("国际贸易", "guójì màoyì", "international trade", "олон улсын худалдаа"),
      w("负责", "fùzé", "to be responsible for", "хариуцах"),
      w("合同", "hétong", "contract", "гэрээ"),
      w("重视", "zhòngshì", "to value, take seriously", "үнэлэх, ач холбогдол өгөх"),
      w("简历", "jiǎnlì", "CV, résumé", "анкет, CV"),
      w("通知", "tōngzhī", "to notify", "мэдэгдэх"),
      w("毕业证", "bìyèzhèng", "diploma", "диплом"),
    ],
    examples: [
      ex("请你先介绍一下自己。", "Qǐng nǐ xiān jièshào yíxià zìjǐ.", "Эхлээд өөрийгөө танилцуулаач."),
      ex("我主要负责翻译。", "Wǒ zhǔyào fùzé fānyì.", "Би голчлон орчуулга хариуцдаг."),
      ex("我们下周通知你。", "Wǒmen xià zhōu tōngzhī nǐ.", "Бид ирэх долоо хоногт чамд мэдэгдэнэ."),
    ],
    quiz: quiz([
      q("q1", bi("What did Saran study?", "Сарантуяа юу сурсан бэ?"), [bi("Medicine", "Анагаах ухаан"), bi("Chinese literature", "Хятад уран зохиол"), bi("International trade", "Олон улсын худалдаа")], 2),
      q("q2", bi("What did she do during her internship?", "Дадлагын үеэр тэр юу хийсэн бэ?"), [bi("Mainly translation", "Голчлон орчуулга"), bi("Sales", "Борлуулалт"), bi("Driving", "Жолоодлого")], 0),
      q("q3", bi("How long was the internship?", "Дадлага хэр удаан байсан бэ?"), [bi("One year", "Нэг жил"), bi("Half a year", "Хагас жил"), bi("Two months", "Хоёр сар")], 1),
      q("q4", bi("When will the company tell her the result?", "Компани хариугаа хэзээ мэдэгдэх вэ?"), [bi("Tomorrow", "Маргааш"), bi("In July", "Долдугаар сард"), bi("Today", "Өнөөдөр"), bi("Next week", "Ирэх долоо хоногт")], 3),
    ]),
  },
);

/* ───────────── Module 4: Health ───────────── */

const bei = lesson(
  "bei-passive",
  bi("被: things that happen to you", "被: танд тохиолдсон зүйл"),
  bi("The 被 passive, usually for something unpleasant.", "被 үйлдэгдэх хэв, ихэвчлэн таагүй зүйлд."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Receiver + 被 + (doer) + verb + result", "Үйлдэл хүлээгч + 被 + (үйлдэгч) + үйл үг + үр дүн"),
        bi(
          "被 makes the receiver of an action the subject: 小偷偷了我的手机 (A thief stole my phone) → 我的手机被小偷偷了 (My phone was stolen by a thief). The doer can be left out: 我的手机被偷了.\n\nLike 把, the verb needs something after it (了, a result, a direction): 他被车撞伤了 (He was hit by a car and injured). 我被老师批评了一顿 (I was told off by the teacher). Negatives go before 被: 他没被撞伤 (He wasn't injured).",
          "被 нь үйлдлийг хүлээн авагчийг эзэн болгоно: 小偷偷了我的手机 (Хулгайч утсыг минь хулгайлсан) → 我的手机被小偷偷了 (Миний утас хулгайчид хулгайлагдсан). Үйлдэгчийг орхиж болно: 我的手机被偷了 (Миний утас хулгайд алдагдсан).\n\n把-тай адил үйл үг араасаа ямар нэг зүйлтэй байх ёстой (了, үр дүн, чиглэл): 他被车撞伤了 (Тэр машинд мөргүүлж гэмтсэн). 我被老师批评了一顿 (Би багшид загнуулсан). Үгүйсгэл 被-ийн өмнө ордог: 他没被撞伤 (Тэр гэмтээгүй).",
        ),
      ),
      note(bi("被 traditionally carries an “unlucky” feeling. For neutral facts Chinese often uses a plain sentence without 被: 作业写完了 (The homework is done). In speech 让 and 叫 can replace 被: 我的钱包让人偷了.", "被 уламжлалт байдлаар “азгүй” өнгө аястай. Энгийн баримтыг хятад хэлэнд ихэвчлэн 被-гүйгээр хэлдэг: 作业写完了 (Даалгавар хийгдэж дууссан). Ярианд 被-ийн оронд 让, 叫 хэрэглэж болно: 我的钱包让人偷了.")),
    ],
    vocabulary: [
      w("被", "bèi", "(passive marker)", "(үйлдэгдэх хэв)"),
      w("偷", "tōu", "to steal", "хулгайлах"),
      w("小偷", "xiǎotōu", "thief", "хулгайч"),
      w("撞", "zhuàng", "to hit, bump into", "мөргөх"),
      w("受伤", "shòu shāng", "to be injured", "гэмтэх"),
      w("批评", "pīpíng", "to criticise", "шүүмжлэх, загнах"),
      w("弄坏", "nòng huài", "to break, damage", "эвдэх"),
      w("腿", "tuǐ", "leg", "хөл"),
    ],
    examples: [
      ex("我的手机被偷了。", "Wǒ de shǒujī bèi tōu le.", "Миний утас хулгайд алдагдсан."),
      ex("他的腿被自行车撞伤了。", "Tā de tuǐ bèi zìxíngchē zhuàng shāng le.", "Түүний хөл унадаг дугуйд мөргүүлж гэмтсэн."),
      ex("我的电脑被弟弟弄坏了。", "Wǒ de diànnǎo bèi dìdi nòng huài le.", "Миний компьютерийг дүү маань эвдэлсэн."),
      ex("他没被老师批评。", "Tā méi bèi lǎoshī pīpíng.", "Тэр багшид загнуулаагүй."),
    ],
    quiz: quiz([
      q("q1", bi("我的钱包被偷了 means…", "我的钱包被偷了 гэдэг нь…"), [bi("I stole a wallet", "Би түрийвч хулгайлсан"), bi("My wallet was stolen", "Миний түрийвч хулгайд алдагдсан"), bi("I lost my wallet somewhere", "Би түрийвчээ хаа нэгтээ гээсэн")], 1),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("他没被车撞伤。", "他没被车撞伤。"), bi("他被车没撞伤。", "他被车没撞伤。"), bi("他被没车撞伤。", "他被没车撞伤。")], 0),
      q("q3", bi("What feeling does 被 traditionally carry?", "被 уламжлалт байдлаар ямар өнгө аястай вэ?"), [bi("Happy", "Баяртай"), bi("Polite", "Эелдэг"), bi("Unlucky, unpleasant", "Азгүй, таагүй")], 2),
    ]),
  },
);

const zhe = lesson(
  "zhe-ongoing-state",
  bi("着: a lasting state", "着: үргэлжилж буй байдал"),
  bi("Describe how things are: the door is open, he's lying down, a mask on.", "Юм ямар байдалтай байгааг дүрслэх: хаалга нээлттэй, тэр хэвтэж байна, маск зүүсэн."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verb + 着 = a state that continues", "Үйл үг + 着 = үргэлжилж буй байдал"),
        bi(
          "着 (zhe) after a verb shows the state that results from an action and continues: 门开着 (The door is open.) 他躺着 (He's lying down.) 她穿着白大褂 (She's wearing a white coat.) 病人戴着口罩 (The patient is wearing a mask.)\n\nNegative: 没 + verb + 着: 窗户没开着 (The window isn't open).",
          "Үйл үгийн дараах 着 (zhe) нь үйлдлийн үр дүнд бий болж үргэлжилж буй байдлыг заана: 门开着 (Хаалга нээлттэй байна.) 他躺着 (Тэр хэвтэж байна.) 她穿着白大褂 (Тэр цагаан халаад өмссөн байна.) 病人戴着口罩 (Өвчтөн маск зүүсэн байна.)\n\nҮгүйсгэл: 没 + үйл үг + 着: 窗户没开着 (Цонх нээлттэй биш байна).",
        ),
      ),
      text(
        bi("Place + verb + 着 + thing; verb₁着 verb₂", "Газар + үйл үг + 着 + юм; үйл₁着 үйл₂"),
        bi(
          "To describe what's in a place: 墙上挂着一张地图 (There's a map hanging on the wall). 桌子上放着很多药 (There are lots of medicines on the table).\n\nVerb₁ + 着 + verb₂ shows the manner of the second action: 躺着看书 (read lying down), 站着吃饭 (eat standing up), 医生笑着说 (the doctor said with a smile).",
          "Нэг газар юу байгааг дүрслэх: 墙上挂着一张地图 (Хананд газрын зураг өлгөөтэй байна). 桌子上放着很多药 (Ширээн дээр олон эм тавиастай байна).\n\nҮйл₁ + 着 + үйл₂ нь хоёр дахь үйлийн хэлбэрийг заана: 躺着看书 (хэвтээд ном унших), 站着吃饭 (зогсоогоо хоол идэх), 医生笑着说 (эмч инээмсэглэн хэлэв).",
        ),
      ),
      note(bi("正在 is about an action in progress (他正在吃饭 he's eating right now); 着 is about a state (他坐着 he's sitting).", "正在 нь явагдаж буй үйлийг (他正在吃饭 тэр яг одоо хоол идэж байна), 着 нь байдлыг (他坐着 тэр сууж байна) заадаг.")),
    ],
    vocabulary: [
      w("着", "zhe", "(lasting state)", "(үргэлжилж буй байдал)"),
      w("躺", "tǎng", "to lie down", "хэвтэх"),
      w("戴", "dài", "to wear (glasses, mask, hat)", "зүүх, өмсөх (нүдний шил, маск, малгай)"),
      w("口罩", "kǒuzhào", "face mask", "амны хаалт, маск"),
      w("挂", "guà", "to hang", "өлгөх"),
      w("病房", "bìngfáng", "hospital ward", "эмнэлгийн өрөө"),
      w("病人", "bìngrén", "patient", "өвчтөн"),
      w("白大褂", "báidàguà", "white coat", "цагаан халаад"),
    ],
    examples: [
      ex("病房的门开着。", "Bìngfáng de mén kāi zhe.", "Эмнэлгийн өрөөний хаалга нээлттэй байна."),
      ex("他在床上躺着。", "Tā zài chuáng shang tǎng zhe.", "Тэр орон дээр хэвтэж байна."),
      ex("医生戴着眼镜，穿着白大褂。", "Yīshēng dài zhe yǎnjìng, chuān zhe báidàguà.", "Эмч нүдний шил зүүж, цагаан халаад өмссөн байна."),
      ex("别躺着看手机。", "Bié tǎng zhe kàn shǒujī.", "Хэвтээд утас битгий үз."),
    ],
    quiz: quiz([
      q("q1", bi("门开着 means…", "门开着 гэдэг нь…"), [bi("Open the door!", "Хаалгаа нээ!"), bi("The door was opened yesterday", "Хаалгыг өчигдөр нээсэн"), bi("The door is open", "Хаалга нээлттэй байна")], 2),
      q("q2", bi("“There's a map hanging on the wall” is…", "“Хананд газрын зураг өлгөөтэй байна” нь…"), [bi("墙上挂着一张地图。", "墙上挂着一张地图。"), bi("墙上一张地图挂。", "墙上一张地图挂。"), bi("一张地图挂墙上着。", "一张地图挂墙上着。")], 0),
      q("q3", bi("躺着看书 means…", "躺着看书 гэдэг нь…"), [bi("to read, then lie down", "уншаад хэвтэх"), bi("to read lying down", "хэвтээд ном унших"), bi("to stop reading", "уншихаа болих")], 1),
    ]),
  },
);

const ruguo = lesson(
  "ruguo-jiu",
  bi("如果…就…: if… then…", "如果…就…: хэрэв… бол…"),
  bi("Give conditions and advice about health.", "Эрүүл мэндийн талаар нөхцөл болон зөвлөгөө өгөх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Condition + result", "Нөхцөл + үр дүн"),
        bi(
          "如果 A，(subject) 就 B = If A, then B. 如果你发烧，就去医院 (If you have a fever, go to the hospital). 如果明天不舒服，你就别来上班了 (If you don't feel well tomorrow, don't come to work).\n\n的话 can be added at the end of the condition, or used alone: 如果下雨的话… / 下雨的话… (If it rains…). In speech 要是 is a common alternative to 如果: 要是你累了，就休息一下.",
          "如果 A，(эзэн) 就 B = Хэрэв A бол B. 如果你发烧，就去医院 (Хэрэв халуурвал эмнэлэгт оч). 如果明天不舒服，你就别来上班了 (Маргааш бие чинь тавгүй байвал ажилдаа битгий ир).\n\nНөхцөлийн төгсгөлд 的话 нэмж эсвэл ганцаар нь хэрэглэж болно: 如果下雨的话… / 下雨的话… (Бороо орвол…). Ярианд 如果-ийн оронд 要是 гэж олонтаа хэлдэг: 要是你累了，就休息一下.",
        ),
      ),
      note(bi("就 goes after the subject of the second half: 如果你忙，我就自己去 (If you're busy, I'll go myself), not 就我自己去.", "就 хоёр дахь хэсгийн эзний дараа ордог: 如果你忙，我就自己去 (Чи завгүй бол би өөрөө явна), 就我自己去 гэж болохгүй.")),
    ],
    vocabulary: [
      w("如果", "rúguǒ", "if", "хэрэв"),
      w("的话", "dehuà", "if (at the end of a condition)", "…бол"),
      w("要是", "yàoshi", "if (spoken)", "хэрэв (ярианы)"),
      w("发烧", "fā shāo", "to have a fever", "халуурах"),
      w("咳嗽", "késou", "to cough", "ханиалгах"),
      w("感冒", "gǎnmào", "to catch a cold; a cold", "ханиад хүрэх; ханиад"),
      w("吃药", "chī yào", "to take medicine", "эм уух"),
      w("舒服", "shūfu", "comfortable, well", "тухтай, бие сайн"),
    ],
    examples: [
      ex("如果你发烧，就去医院看看。", "Rúguǒ nǐ fā shāo, jiù qù yīyuàn kànkan.", "Хэрэв халуурвал эмнэлэгт очиж үзүүл."),
      ex("要是感冒了，就多喝热水。", "Yàoshi gǎnmào le, jiù duō hē rè shuǐ.", "Ханиад хүрвэл бүлээн ус их уу."),
      ex("如果咳嗽还不好的话，就再吃三天药。", "Rúguǒ késou hái bù hǎo dehuà, jiù zài chī sān tiān yào.", "Ханиалга чинь эдгэхгүй бол дахиад гурван өдөр эм уу."),
    ],
    quiz: quiz([
      q("q1", bi("如果…就… means…", "如果…就… гэдэг нь…"), [bi("if… then…", "хэрэв… бол…"), bi("not only… but also…", "зөвхөн… биш, бас…"), bi("as soon as…", "…мөчид л")], 0),
      q("q2", bi("Which word is a spoken alternative to 如果?", "如果-ийн ярианы хувилбар аль нь вэ?"), [bi("而且", "而且"), bi("已经", "已经"), bi("要是", "要是")], 2),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("如果你忙，就我自己去。", "如果你忙，就我自己去。"), bi("如果你忙，我就自己去。", "如果你忙，我就自己去。"), bi("你忙如果，我自己就去。", "你忙如果，我自己就去。")], 1),
    ]),
  },
);

const healthyHabits = lesson(
  "healthy-habits",
  bi("Healthy habits: 越…越… and advice", "Эрүүл зуршил: 越…越… ба зөвлөгөө"),
  bi("Talk about sleep, exercise and food, and give advice with 应该 and 最好.", "Нойр, дасгал, хоолны талаар ярьж, 应该, 最好-оор зөвлөгөө өгөх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Advice", "Зөвлөгөө"),
        bi(
          "应该 (should): 你应该多锻炼 (You should exercise more). 最好 (had better): 你最好早点儿睡觉 (You'd better go to bed earlier). 别 / 不要 (don't): 别熬夜 (Don't stay up late). 少 + verb (do less): 少喝酒，少吃油腻的东西 (Drink less alcohol, eat less greasy food).",
          "应该 (…ёстой): 你应该多锻炼 (Чи их дасгал хийх ёстой). 最好 (…сан нь дээр): 你最好早点儿睡觉 (Чи эрт унтсан нь дээр). 别 / 不要 (битгий): 别熬夜 (Битгий шөнө орой болтол сэрүүн суу). 少 + үйл үг (бага …): 少喝酒，少吃油腻的东西 (Архи бага уу, тослог хоол бага ид).",
        ),
      ),
      text(
        bi("越…越… with health", "Эрүүл мэнд дэх 越…越…"),
        bi(
          "越锻炼，身体越好 (The more you exercise, the healthier you are). 睡得越晚，第二天越累 (The later you sleep, the more tired you are the next day). 他越胖越不想运动 (The fatter he gets, the less he wants to exercise).",
          "越锻炼，身体越好 (Хэдий их дасгал хийнэ, бие төдий эрүүл). 睡得越晚，第二天越累 (Хэдий орой унтана, маргааш нь төдий ядарна). 他越胖越不想运动 (Тэр таргалах тусам дасгал хийх дургүй болдог).",
        ),
      ),
    ],
    vocabulary: [
      w("锻炼", "duànliàn", "to work out, exercise", "биеийн тамир хийх"),
      w("运动", "yùndòng", "sport; to exercise", "спорт; хөдөлгөөн хийх"),
      w("健康", "jiànkāng", "healthy; health", "эрүүл; эрүүл мэнд"),
      w("身体", "shēntǐ", "body, health", "бие, эрүүл мэнд"),
      w("熬夜", "áo yè", "to stay up late", "шөнө орой болтол сэрүүн суух"),
      w("应该", "yīnggāi", "should", "…ёстой"),
      w("最好", "zuìhǎo", "had better", "…сан нь дээр"),
      w("油腻", "yóunì", "greasy", "тослог"),
      w("蔬菜", "shūcài", "vegetables", "ногоо"),
    ],
    examples: [
      ex("你应该多吃蔬菜。", "Nǐ yīnggāi duō chī shūcài.", "Чи их ногоо идэх ёстой."),
      ex("你最好别熬夜。", "Nǐ zuìhǎo bié áo yè.", "Чи шөнө орой болтол сэрүүн суухгүй байсан нь дээр."),
      ex("越锻炼，身体越健康。", "Yuè duànliàn, shēntǐ yuè jiànkāng.", "Хэдий их дасгал хийнэ, бие төдий эрүүл."),
      ex("我每天早上跑步半个小时。", "Wǒ měitiān zǎoshang pǎo bù bàn ge xiǎoshí.", "Би өглөө бүр хагас цаг гүйдэг."),
    ],
    quiz: quiz([
      q("q1", bi("熬夜 means…", "熬夜 гэдэг нь…"), [bi("to get up early", "эрт босох"), bi("to stay up late", "шөнө орой болтол сэрүүн суух"), bi("to take a nap", "богино унтах")], 1),
      q("q2", bi("“You'd better…” is…", "“…сан нь дээр” нь…"), [bi("最好", "最好"), bi("最近", "最近"), bi("已经", "已经")], 0),
      q("q3", bi("睡得越晚，第二天越累 means…", "睡得越晚，第二天越累 гэдэг нь…"), [bi("I sleep late every day", "Би өдөр бүр орой унтдаг"), bi("Sleep early tomorrow", "Маргааш эрт унт"), bi("The later you sleep, the more tired you are the next day", "Хэдий орой унтана, маргааш нь төдий ядарна")], 2),
    ]),
  },
);

const atDoctor = lesson(
  "at-the-doctor",
  bi("Dialogue: at the doctor's", "Яриа: эмчид үзүүлэх"),
  bi("Bat has a fever and a sore throat and sees a doctor in Beijing.", "Бат халуурч, хоолой нь өвдөөд Бээжинд эмчид үзүүлнэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Listen and read", "Сонсож, уншаарай"),
        bi(
          "医生：你哪儿不舒服？\n巴特：我嗓子疼，还有点儿咳嗽。昨天晚上开始发烧了。\n医生：我先给你量一下体温。……三十八度五。你最近是不是太累了？\n巴特：是的，这个星期我天天加班，每天都熬夜。昨天还被雨淋了。\n医生：是感冒了，不严重。我给你开点儿药，一天三次，饭后吃。\n巴特：要打针吗？\n医生：不用。如果三天以后还发烧，就再来医院。这几天多喝水，好好儿休息，别躺着看手机！\n巴特：好的，谢谢大夫。",
          "医生：你哪儿不舒服？ (Хаана чинь тавгүй байна?)\n巴特：我嗓子疼，还有点儿咳嗽。昨天晚上开始发烧了。 (Хоолой өвдөж байна, бас жаахан ханиалгаж байна. Өчигдөр оройноос халуурч эхэлсэн.)\n医生：我先给你量一下体温。……三十八度五。你最近是不是太累了？ (Эхлээд халуунаа үзье. ...38.5 хэм. Сүүлийн үед хэт ядарсан уу?)\n巴特：是的，这个星期我天天加班，每天都熬夜。昨天还被雨淋了。 (Тийм ээ, энэ долоо хоногт өдөр бүр илүү цагаар ажиллаж, орой болтол сэрүүн суусан. Өчигдөр бас бороонд норсон.)\n医生：是感冒了，不严重。我给你开点儿药，一天三次，饭后吃。 (Ханиад хүрсэн байна, хүнд биш. Эм бичиж өгье, өдөрт гурван удаа хоолны дараа уугаарай.)\n巴特：要打针吗？ (Тариа хийлгэх үү?)\n医生：不用。如果三天以后还发烧，就再来医院。这几天多喝水，好好儿休息，别躺着看手机！ (Хэрэггүй. Гурван өдрийн дараа халуурсаар байвал дахин эмнэлэгт ир. Энэ хэд хоногт их ус ууж, сайн амраарай, хэвтээд утас битгий үз!)\n巴特：好的，谢谢大夫。 (За, баярлалаа эмчээ.)",
        ),
      ),
      note(bi("大夫 (dàifu) is a friendly, common way to address a doctor. Many Chinese hospitals ask you to register (挂号 guà hào) first, often in an app.", "大夫 (dàifu) нь эмчид хандах түгээмэл, ойр дотно хэлбэр. Хятадын олон эмнэлэгт эхлээд бүртгүүлэх (挂号 guà hào) шаардлагатай, ихэвчлэн аппликейшнээр.")),
    ],
    vocabulary: [
      w("嗓子", "sǎngzi", "throat", "хоолой"),
      w("疼", "téng", "to hurt, ache", "өвдөх"),
      w("量体温", "liáng tǐwēn", "to take one's temperature", "халуун үзэх"),
      w("度", "dù", "degree", "хэм"),
      w("严重", "yánzhòng", "serious", "хүнд, ноцтой"),
      w("开药", "kāi yào", "to prescribe medicine", "эм бичиж өгөх"),
      w("打针", "dǎ zhēn", "to have / give an injection", "тариа хийх"),
      w("淋", "lín", "to get soaked (by rain)", "норох"),
      w("大夫", "dàifu", "doctor", "эмч"),
    ],
    examples: [
      ex("你哪儿不舒服？", "Nǐ nǎr bù shūfu?", "Хаана чинь тавгүй байна?"),
      ex("我嗓子疼，还有点儿咳嗽。", "Wǒ sǎngzi téng, hái yǒudiǎnr késou.", "Хоолой өвдөж байна, бас жаахан ханиалгаж байна."),
      ex("这个药一天三次，饭后吃。", "Zhège yào yì tiān sān cì, fàn hòu chī.", "Энэ эмийг өдөрт гурван удаа хоолны дараа уу."),
      ex("昨天我被雨淋了。", "Zuótiān wǒ bèi yǔ lín le.", "Өчигдөр би бороонд норсон."),
    ],
    quiz: quiz([
      q("q1", bi("What is Bat's temperature?", "Батын халуун хэд вэ?"), [bi("37.5", "37.5"), bi("39", "39"), bi("38.5", "38.5")], 2),
      q("q2", bi("Why might Bat be ill?", "Бат яагаад өвдсөн байж магадгүй вэ?"), [bi("Overwork, late nights and getting soaked", "Хэт ажилласан, орой унтсан, бороонд норсон"), bi("Bad food", "Муу хоол"), bi("He didn't sleep in a ger", "Гэрт унтаагүй")], 0),
      q("q3", bi("How often should he take the medicine?", "Тэр эмээ хэр олон уух ёстой вэ?"), [bi("Once a day", "Өдөрт нэг удаа"), bi("Three times a day after meals", "Өдөрт гурван удаа хоолны дараа"), bi("Before sleeping", "Унтахын өмнө")], 1),
      q("q4", bi("When should he come back?", "Тэр хэзээ дахин ирэх ёстой вэ?"), [bi("Tomorrow", "Маргааш"), bi("Next week in any case", "Ирэх долоо хоногт заавал"), bi("Never", "Хэзээ ч"), bi("If he still has a fever after three days", "Гурван өдрийн дараа халуурсаар байвал")], 3),
    ]),
  },
);

/* ───────────── Module 5: The environment ───────────── */

const lianDou = lesson(
  "lian-dou-ye",
  bi("连…都/也: even", "连…都/也: …ч гэсэн, бүр"),
  bi("Stress an extreme example: even children know, not even a drop.", "Туйлын жишээг онцлох: хүүхдүүд ч мэднэ, дусал ч үгүй."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("连 + extreme example + 都/也", "连 + туйлын жишээ + 都/也"),
        bi(
          "连 A 都/也 + verb means “even A”. A is the most surprising example: 这个道理连小孩子都知道 (Even children know this). 他忙得连饭都没时间吃 (He's so busy he doesn't even have time to eat).\n\nWith a negative, 连 + 一 + measure word + noun + 也/都 + 没/不 means “not even one”: 河里连一条鱼也没有了 (There isn't even one fish left in the river). 他连一个塑料袋都不用 (He doesn't use even one plastic bag).",
          "连 A 都/也 + үйл үг нь “бүр A ч гэсэн” гэсэн утгатай. A нь хамгийн гайхалтай жишээ: 这个道理连小孩子都知道 (Энэ учрыг хүүхдүүд ч мэднэ). 他忙得连饭都没时间吃 (Тэр хоол идэх ч завгүй байна).\n\nҮгүйсгэлтэй 连 + 一 + тооны үг + нэр + 也/都 + 没/不 нь “ганц ч үгүй” гэсэн утгатай: 河里连一条鱼也没有了 (Гол мөрөнд ганц ч загас үлдээгүй). 他连一个塑料袋都不用 (Тэр ганц ч гялгар уут хэрэглэдэггүй).",
        ),
      ),
      note(bi("连 can be left out in speech, but 都/也 must stay: 他一口水也没喝 (He didn't drink even a sip of water).", "Ярианд 连-г орхиж болох ч 都/也 заавал үлдэнэ: 他一口水也没喝 (Тэр нэг балга ус ч уугаагүй).")),
    ],
    vocabulary: [
      w("连…都/也", "lián… dōu/yě", "even…", "…ч гэсэн, бүр"),
      w("垃圾", "lājī", "rubbish", "хог"),
      w("塑料袋", "sùliàodài", "plastic bag", "гялгар уут"),
      w("扔", "rēng", "to throw (away)", "хаях"),
      w("干净", "gānjìng", "clean", "цэвэр"),
      w("河", "hé", "river", "гол мөрөн"),
      w("鱼", "yú", "fish", "загас"),
      w("道理", "dàolǐ", "reason, principle", "учир, утга"),
    ],
    examples: [
      ex("连小孩子都知道不能乱扔垃圾。", "Lián xiǎo háizi dōu zhīdào bù néng luàn rēng lājī.", "Хог замбараагүй хаяж болохгүйг хүүхдүүд ч мэднэ."),
      ex("这条河里连一条鱼也没有了。", "Zhè tiáo hé li lián yì tiáo yú yě méiyǒu le.", "Энэ гол мөрөнд ганц ч загас үлдээгүй."),
      ex("他连一个塑料袋都不用。", "Tā lián yí ge sùliàodài dōu bú yòng.", "Тэр ганц ч гялгар уут хэрэглэдэггүй."),
    ],
    quiz: quiz([
      q("q1", bi("连 means…", "连 гэдэг нь…"), [bi("even", "…ч гэсэн, бүр"), bi("also", "бас"), bi("only", "зөвхөн")], 0),
      q("q2", bi("Which word must follow the 连 part?", "连 хэсгийн дараа аль үг заавал ордог вэ?"), [bi("就", "就"), bi("才", "才"), bi("都 / 也", "都 / 也")], 2),
      q("q3", bi("河里连一条鱼也没有 means…", "河里连一条鱼也没有 гэдэг нь…"), [bi("There's one fish in the river", "Голд нэг загас байна"), bi("There isn't even one fish in the river", "Голд ганц ч загас алга"), bi("Fish like rivers", "Загас голд дуртай")], 1),
    ]),
  },
);

const zhiyao = lesson(
  "zhiyao-jiu",
  bi("只要…就…: as long as", "只要…就…: …л бол"),
  bi("A condition that is enough on its own.", "Өөрөө хангалттай байх нөхцөл."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("A sufficient condition", "Хангалттай нөхцөл"),
        bi(
          "只要 A，就 B = as long as A, B (A is enough). 只要每个人都节约一点儿，就能保护环境 (As long as everyone saves a little, we can protect the environment). 只要随手关灯，就能节约很多电 (Just by switching off the lights, you can save a lot of electricity).\n\n就 comes after the subject of the second clause: 只要你愿意，我就教你.",
          "只要 A，就 B = A л бол B (A нь хангалттай). 只要每个人都节约一点儿，就能保护环境 (Хүн бүр жаахан хэмнэл гаргавал байгаль орчныг хамгаалж чадна). 只要随手关灯，就能节约很多电 (Гэрлээ унтраадаг л бол их цахилгаан хэмнэж чадна).\n\n就 хоёр дахь өгүүлбэрийн эзний дараа ордог: 只要你愿意，我就教你 (Чи хүсвэл л би чамд заана).",
        ),
      ),
      note(bi("只要 makes things sound easy: “just do A”. In the next lesson you'll see 只有…才…, which makes things sound strict: “only A”.", "只要 нь зүйлийг хялбар сонсогдуулна: “зүгээр л A хий”. Дараагийн хичээлд 只有…才…-г үзнэ, энэ нь хатуу: “зөвхөн A”.")),
    ],
    vocabulary: [
      w("只要", "zhǐyào", "as long as", "…л бол"),
      w("节约", "jiéyuē", "to save, economise", "хэмнэх"),
      w("保护", "bǎohù", "to protect", "хамгаалах"),
      w("环境", "huánjìng", "environment", "байгаль орчин"),
      w("关灯", "guān dēng", "to switch off the light", "гэрэл унтраах"),
      w("电", "diàn", "electricity", "цахилгаан"),
      w("回收", "huíshōu", "to recycle", "дахин боловсруулах"),
      w("随手", "suíshǒu", "conveniently, in passing", "дашрамд, гарын үзүүрээр"),
    ],
    examples: [
      ex("只要每个人都节约用水，问题就能解决。", "Zhǐyào měi ge rén dōu jiéyuē yòng shuǐ, wèntí jiù néng jiějué.", "Хүн бүр усаа хэмнэвэл л асуудал шийдэгдэнэ."),
      ex("只要随手关灯，就能节约很多电。", "Zhǐyào suíshǒu guān dēng, jiù néng jiéyuē hěn duō diàn.", "Гэрлээ унтраадаг л бол их цахилгаан хэмнэнэ."),
      ex("这些瓶子只要洗干净，就可以回收。", "Zhèxiē píngzi zhǐyào xǐ gānjìng, jiù kěyǐ huíshōu.", "Эдгээр савыг цэвэр угаасан л бол дахин боловсруулж болно."),
    ],
    quiz: quiz([
      q("q1", bi("只要…就… means…", "只要…就… гэдэг нь…"), [bi("only if…", "зөвхөн… бол"), bi("as long as…", "…л бол"), bi("even…", "…ч гэсэн")], 1),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("只要你愿意，就我教你。", "只要你愿意，就我教你。"), bi("你只要愿意，我教你就。", "你只要愿意，我教你就。"), bi("只要你愿意，我就教你。", "只要你愿意，我就教你。")], 2),
      q("q3", bi("回收 means…", "回收 гэдэг нь…"), [bi("to recycle", "дахин боловсруулах"), bi("to throw away", "хаях"), bi("to protect", "хамгаалах")], 0),
    ]),
  },
);

const zhiyou = lesson(
  "zhiyou-cai",
  bi("只有…才…: only if", "只有…才…: зөвхөн … л бол"),
  bi("A strict condition, and how it differs from 只要…就….", "Хатуу нөхцөл, 只要…就…-аас ялгаатай нь."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The only way", "Цорын ганц зам"),
        bi(
          "只有 A，才 B = only if A, (then) B. Without A, B won't happen: 只有大家一起努力，才能解决污染问题 (Only if everyone works together can we solve the pollution problem). 只有减少汽车，空气才会变好 (Only by reducing cars will the air get better).\n\n才 goes after the subject of the second clause: 只有多练习，你才能说得流利.",
          "只有 A，才 B = зөвхөн A бол л B. A-гүйгээр B болохгүй: 只有大家一起努力，才能解决污染问题 (Бүгд хамтдаа хичээж байж л бохирдлын асуудлыг шийдэж чадна). 只有减少汽车，空气才会变好 (Машиныг цөөлж байж л агаар сайжирна).\n\n才 хоёр дахь өгүүлбэрийн эзний дараа ордог: 只有多练习，你才能说得流利 (Их дасгал хийж байж л чи чөлөөтэй ярьж чадна).",
        ),
      ),
      text(
        bi("只要 vs 只有", "只要 ба 只有"),
        bi(
          "只要…就…: A is enough (easy). 只要有时间，我就去 (As long as I have time, I'll go).\n只有…才…: only A works (strict). 只有周末，我才有时间 (Only at weekends do I have time).\n\nNever mix them: 只要…才 and 只有…就 are wrong.",
          "只要…就…: A хангалттай (хялбар). 只要有时间，我就去 (Цаг гарвал л би явна).\n只有…才…: зөвхөн A л болно (хатуу). 只有周末，我才有时间 (Зөвхөн амралтын өдөр л надад цаг гардаг).\n\nХэзээ ч хольж болохгүй: 只要…才, 只有…就 буруу.",
        ),
      ),
    ],
    vocabulary: [
      w("只有", "zhǐyǒu", "only (if)", "зөвхөн"),
      w("才", "cái", "only then", "сая, байж л"),
      w("污染", "wūrǎn", "pollution; to pollute", "бохирдол; бохирдуулах"),
      w("空气", "kōngqì", "air", "агаар"),
      w("减少", "jiǎnshǎo", "to reduce", "багасгах"),
      w("解决", "jiějué", "to solve", "шийдэх"),
      w("政府", "zhèngfǔ", "government", "засгийн газар"),
      w("问题", "wèntí", "problem, question", "асуудал"),
    ],
    examples: [
      ex("只有大家一起努力，才能解决污染问题。", "Zhǐyǒu dàjiā yìqǐ nǔlì, cái néng jiějué wūrǎn wèntí.", "Бүгд хамтдаа хичээж байж л бохирдлын асуудлыг шийдэж чадна."),
      ex("只有减少用煤，冬天的空气才会变好。", "Zhǐyǒu jiǎnshǎo yòng méi, dōngtiān de kōngqì cái huì biàn hǎo.", "Нүүрс хэрэглээг багасгаж байж л өвлийн агаар сайжирна."),
      ex("只有周末我才有时间。", "Zhǐyǒu zhōumò wǒ cái yǒu shíjiān.", "Зөвхөн амралтын өдөр л надад цаг гардаг."),
    ],
    quiz: quiz([
      q("q1", bi("只有 pairs with…", "只有 юутай хослодог вэ?"), [bi("就", "就"), bi("才", "才"), bi("都", "都")], 1),
      q("q2", bi("Which sounds strict (“only this way”)?", "Аль нь хатуу (“зөвхөн ингэж”) сонсогддог вэ?"), [bi("只要…就…", "只要…就…"), bi("一…就…", "一…就…"), bi("只有…才…", "只有…才…")], 2),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("只有多练习，你才能说得流利。", "只有多练习，你才能说得流利。"), bi("只有多练习，你就能说得流利。", "只有多练习，你就能说得流利。"), bi("只要多练习，你才能说得流利。", "只要多练习，你才能说得流利。")], 0),
    ]),
  },
);

const jiran = lesson(
  "jiran-since",
  bi("既然: since (that's the case)", "既然: нэгэнт (тийм юм бол)"),
  bi("Draw a conclusion from a known fact: dust storms, smog and how to get around.", "Мэдэгдэж буй баримтаас дүгнэлт хийх: шороон шуурга, утаа, хэрхэн зорчих."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("既然 A，就 B", "既然 A，就 B"),
        bi(
          "既然 introduces a fact both people already accept, and the second half gives the logical conclusion, often advice: 既然今天有沙尘暴，你就别出门了 (Since there's a dust storm today, don't go out). 既然空气这么差，我们就戴口罩吧 (Since the air is so bad, let's wear masks).\n\n既然 can come before or after the subject; 就 or 也 often appears in the second half: 你既然来了，就多住几天吧 (Since you've come, stay a few more days).",
          "既然 нь хоёр тал хүлээн зөвшөөрсөн баримтыг оруулж, хоёр дахь хэсэг нь логик дүгнэлтийг, ихэвчлэн зөвлөгөөг өгнө: 既然今天有沙尘暴，你就别出门了 (Өнөөдөр шороон шуурга байгаа юм чинь гадагшаа битгий гар). 既然空气这么差，我们就戴口罩吧 (Агаар ийм муу байгаа юм чинь маск зүүцгээе).\n\n既然 эзний өмнө эсвэл дараа орж болно; хоёр дахь хэсэгт ихэвчлэн 就 эсвэл 也 ордог: 你既然来了，就多住几天吧 (Нэгэнт ирсэн юм чинь хэд хоног илүү байгаарай).",
        ),
      ),
      note(bi("因为 explains a reason (“because”); 既然 starts from a known fact and leads to a suggestion (“since that's so, then…”).", "因为 шалтгааныг тайлбарладаг (“учир нь”); 既然 мэдэгдэж буй баримтаас эхэлж санал руу хөтөлдөг (“тийм юм бол…”).")),
    ],
    vocabulary: [
      w("既然", "jìrán", "since, now that", "нэгэнт, …юм чинь"),
      w("沙尘暴", "shāchénbào", "dust storm", "шороон шуурга"),
      w("雾霾", "wùmái", "smog", "утаа, манан"),
      w("出门", "chū mén", "to go out", "гадагш гарах"),
      w("骑自行车", "qí zìxíngchē", "to ride a bicycle", "унадаг дугуй унах"),
      w("公共交通", "gōnggòng jiāotōng", "public transport", "нийтийн тээвэр"),
      w("差", "chà", "poor, bad", "муу"),
      w("开车", "kāi chē", "to drive", "машин жолоодох"),
    ],
    examples: [
      ex("既然今天有沙尘暴，你就别出门了。", "Jìrán jīntiān yǒu shāchénbào, nǐ jiù bié chū mén le.", "Өнөөдөр шороон шуурга байгаа юм чинь гадагшаа битгий гар."),
      ex("既然雾霾这么严重，我们就坐地铁吧，别开车了。", "Jìrán wùmái zhème yánzhòng, wǒmen jiù zuò dìtiě ba, bié kāi chē le.", "Утаа ийм хүнд байгаа юм чинь метрогоор явъя, машин битгий бариарай."),
      ex("你既然想保护环境，就多骑自行车吧。", "Nǐ jìrán xiǎng bǎohù huánjìng, jiù duō qí zìxíngchē ba.", "Байгаль орчноо хамгаалахыг хүсэж байгаа юм бол дугуй их унаарай."),
    ],
    quiz: quiz([
      q("q1", bi("既然 means…", "既然 гэдэг нь…"), [bi("although", "хэдийгээр"), bi("if", "хэрэв"), bi("since (that's the case)", "нэгэнт, тийм юм бол")], 2),
      q("q2", bi("沙尘暴 is…", "沙尘暴 бол…"), [bi("a dust storm", "шороон шуурга"), bi("a snowstorm", "цасан шуурга"), bi("heavy rain", "аадар бороо")], 0),
      q("q3", bi("What usually follows a 既然 clause?", "既然-тэй хэсгийн дараа ихэвчлэн юу ирдэг вэ?"), [bi("A question about the past", "Өнгөрсний тухай асуулт"), bi("A conclusion or suggestion (with 就)", "Дүгнэлт эсвэл санал (就-тай)"), bi("A list of numbers", "Тоонуудын жагсаалт")], 1),
    ]),
  },
);

const grassland = lesson(
  "protecting-the-grassland",
  bi("Reading: protecting Mongolia's grasslands", "Унших: Монголын бэлчээрийг хамгаалах"),
  bi("A short article about desertification, herders and what can be done.", "Цөлжилт, малчид болон юу хийж болох тухай богино нийтлэл."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Read", "Уншаарай"),
        bi(
          "蒙古的草原又大又美，可是这几十年，沙漠化越来越严重了。有些地方以前草很多，现在连一棵草也没有了。每年春天，沙尘暴不但影响蒙古，而且会被风吹到中国和韩国。\n\n为什么会这样？除了气候变化以外，牲畜太多也是一个重要原因。只有保护好草原，牧民的生活才能越来越好。现在很多人开始种树，学校也教孩子们保护环境。只要每个人都做一点儿，草原就会重新变绿。既然草原是我们共同的家，我们就应该一起保护它。",
          "蒙古的草原又大又美，可是这几十年，沙漠化越来越严重了。有些地方以前草很多，现在连一棵草也没有了。每年春天，沙尘暴不但影响蒙古，而且会被风吹到中国和韩国。 (Монголын тал нутаг өргөн уудам, үзэсгэлэнтэй ч сүүлийн хэдэн арван жилд цөлжилт улам бүр хүнд болж байна. Зарим газарт өмнө нь өвс их байсан бол одоо ганц ч өвс үлдээгүй. Жил бүрийн хавар шороон шуурга зөвхөн Монголд нөлөөлөөд зогсохгүй салхинд хийсч Хятад, Солонгост хүрдэг.)\n\n为什么会这样？除了气候变化以外，牲畜太多也是一个重要原因。只有保护好草原，牧民的生活才能越来越好。现在很多人开始种树，学校也教孩子们保护环境。只要每个人都做一点儿，草原就会重新变绿。既然草原是我们共同的家，我们就应该一起保护它。 (Яагаад ийм болов? Уур амьсгалын өөрчлөлтөөс гадна мал хэт олон байгаа нь бас нэг чухал шалтгаан. Бэлчээрээ сайн хамгаалж байж л малчдын амьдрал улам сайжирна. Одоо олон хүн мод тарьж эхэлсэн, сургуулиуд ч хүүхдүүдэд байгаль орчноо хамгаалахыг заадаг. Хүн бүр жаахан ч гэсэн хийвэл тал нутаг дахин ногоорно. Тал нутаг бидний нийтийн гэр юм чинь бид хамтдаа хамгаалах ёстой.)",
        ),
      ),
      note(bi("This reading uses almost all of Module 5: 连…也, 不但…而且, 被, 除了…以外, 只有…才, 只要…就 and 既然…就.", "Энэ уншлагад 5-р бүлгийн бараг бүх дүрэм бий: 连…也, 不但…而且, 被, 除了…以外, 只有…才, 只要…就, 既然…就.")),
    ],
    vocabulary: [
      w("草原", "cǎoyuán", "grassland, steppe", "тал нутаг, бэлчээр"),
      w("沙漠化", "shāmòhuà", "desertification", "цөлжилт"),
      w("影响", "yǐngxiǎng", "to affect; influence", "нөлөөлөх; нөлөө"),
      w("气候变化", "qìhòu biànhuà", "climate change", "уур амьсгалын өөрчлөлт"),
      w("牲畜", "shēngchù", "livestock", "мал"),
      w("原因", "yuányīn", "reason, cause", "шалтгаан"),
      w("牧民", "mùmín", "herder", "малчин"),
      w("种树", "zhòng shù", "to plant trees", "мод тарих"),
      w("共同", "gòngtóng", "common, shared", "нийтийн, хамтын"),
    ],
    examples: [
      ex("沙漠化越来越严重了。", "Shāmòhuà yuèláiyuè yánzhòng le.", "Цөлжилт улам бүр хүнд болж байна."),
      ex("牲畜太多也是一个重要原因。", "Shēngchù tài duō yě shì yí ge zhòngyào yuányīn.", "Мал хэт олон байгаа нь бас нэг чухал шалтгаан."),
      ex("很多人开始种树了。", "Hěn duō rén kāishǐ zhòng shù le.", "Олон хүн мод тарьж эхэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("What is getting more and more serious?", "Юу улам бүр хүнд болж байна вэ?"), [bi("Traffic", "Түгжрэл"), bi("Desertification", "Цөлжилт"), bi("Floods", "Үер")], 1),
      q("q2", bi("Where do the spring dust storms reach?", "Хаврын шороон шуурга хаана хүрдэг вэ?"), [bi("China and Korea", "Хятад, Солонгос"), bi("Only Mongolia", "Зөвхөн Монгол"), bi("Russia and Japan", "Орос, Япон")], 0),
      q("q3", bi("Besides climate change, what is a cause?", "Уур амьсгалын өөрчлөлтөөс гадна ямар шалтгаан бий вэ?"), [bi("Too many tourists", "Хэт олон жуулчин"), bi("Too many factories", "Хэт олон үйлдвэр"), bi("Too much livestock", "Хэт олон мал")], 2),
      q("q4", bi("What are many people doing now?", "Одоо олон хүн юу хийж байна вэ?"), [bi("Moving to the city", "Хот руу нүүж байна"), bi("Buying cars", "Машин авч байна"), bi("Selling livestock", "Мал зарж байна"), bi("Planting trees", "Мод тарьж байна")], 3),
    ]),
  },
);

export const chineseB1Part1: Module[] = [
  mod("life-and-experiences", bi("Life and experiences", "Амьдрал ба туршлага"), bi("了 for change, 是…的, 越来越, duration and 从来没…过.", "Өөрчлөлтийн 了, 是…的, 越来越, хугацаа, 从来没…过."), [leChange, shiDe, yueLaiYue, duration, myLife]),
  mod("travel-in-china", bi("Travel in China", "Хятадаар аялах"), bi("Directional and potential complements, 一…就…, buying train tickets.", "Чиглэлийн болон чадамжийн нэмэлт, 一…就…, галт тэрэгний тасалбар авах."), [dirSimple, dirCompound, potential, yiJiu, trainStation]),
  mod("work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("把 sentences, 不但…而且…, 除了…以外 and a job interview.", "把 өгүүлбэр, 不但…而且…, 除了…以外, ажлын ярилцлага."), [baBasic, baPlace, budanErqie, chuleYiwai, jobInterview]),
  mod("health", bi("Health", "Эрүүл мэнд"), bi("被, 着, 如果…就…, healthy habits and a visit to the doctor.", "被, 着, 如果…就…, эрүүл зуршил, эмчид үзүүлэх."), [bei, zhe, ruguo, healthyHabits, atDoctor]),
  mod("the-environment", bi("The environment", "Байгаль орчин"), bi("连…都/也, 只要…就…, 只有…才…, 既然 and Mongolia's grasslands.", "连…都/也, 只要…就…, 只有…才…, 既然, Монголын бэлчээр."), [lianDou, zhiyao, zhiyou, jiran, grassland]),
];
