import type { Course, Lesson, Module } from "../types";
import { characters, introduceZh, niHao, numbersZh, thanksZh, timeZh, tones, whyChinese } from "./chinese-a1";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Chinese for Beginners — A1, modules 5–11 and the course. DRAFT CONTENT, same status as chinese-a1.ts. */

const wordOrderZh: Lesson = lesson(
  "chinese-word-order",
  bi("Word order and 的", "Үгийн дараалал ба 的"),
  bi("Subject, verb, object, and how to say “my” and “your”.", "Эзэн, үйл үг, тусагдахуун, «миний», «чиний»."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "Chinese word order is subject → verb → object, like English and unlike Mongolian: 我喝茶 (I drink tea). Time and place come before the verb: 我今天在家喝茶 (I today at home drink tea).\n\n的 (de) links an owner and a thing, like Mongolian -ын/-ийн: 我的书 (my book), 老师的名字 (the teacher's name). With close family it's often dropped: 我妈妈 (my mum).\n\nTo say “not” use 不 (bù): 我不喝咖啡 (I don't drink coffee). For “have”, use 有 (yǒu); its negative is 没有 (méiyǒu).",
          "Хятад хэлний үгийн дараалал эзэн → үйл үг → тусагдахуун, англи хэл шиг, монголоос өөр: 我喝茶 (би цай уудаг). Цаг, байрыг үйл үгийн өмнө тавина: 我今天在家喝茶 (би өнөөдөр гэртээ цай уух).\n\n的 (дэ) эзэн ба зүйлийг холбоно, монгол -ын/-ийн шиг: 我的书 (миний ном), 老师的名字 (багшийн нэр). Ойр дотны гэр бүлийнхний өмнө ихэвчлэн хэрэглэдэггүй: 我妈妈 (миний ээж).\n\nҮгүйсгэхдээ 不 (бү) хэрэглэнэ: 我不喝咖啡 (би кофе уудаггүй). «Байх, -тай»-д 有 (ёу); үгүйсгэл нь 没有 (мэйёу).",
        ),
      ),
    ],
    vocabulary: [
      w("喝", "hē", "to drink", "уух"),
      w("吃", "chī", "to eat", "идэх"),
      w("看", "kàn", "to look, read, watch", "харах, унших, үзэх"),
      w("书", "shū", "book", "ном"),
      w("的", "de", "possessive word ('s)", "-ын/-ийн"),
      w("有", "yǒu", "to have; there is", "байх, -тай"),
      w("没有", "méiyǒu", "not have", "байхгүй"),
      w("在", "zài", "at, in; to be at", "-д, -т; байх"),
    ],
    examples: [
      ex("我喝茶，不喝咖啡。", "wǒ hē chá, bù hē kāfēi.", "Би цай уудаг, кофе уудаггүй."),
      ex("这是我的书。", "zhè shì wǒ de shū.", "Энэ бол миний ном."),
      ex("你有中文书吗？", "nǐ yǒu zhōngwén shū ma?", "Чамд хятад ном байна уу?"),
    ],
    quiz: quiz([
      q("wo1", bi("Choose the correct order: “I eat rice.”", "Зөв дараалал: «Би будаа иднэ.»"), [bi("我吃米饭。", "我吃米饭。"), bi("我米饭吃。", "我米饭吃。"), bi("米饭我吃。", "米饭我吃。")], 0),
      q("wo2", bi("“My teacher's book”", "«Миний багшийн ном»"), [bi("我老师的书", "我老师的书"), bi("书的我老师", "书的我老师"), bi("我的书老师", "我的书老师")], 0),
      q("wo3", bi("The negative of 有 is…", "有-ийн үгүйсгэл нь…"), [bi("没有", "没有"), bi("不有", "不有"), bi("不是", "不是")], 0),
    ]),
  },
);

const familyZh: Lesson = lesson(
  "family-in-chinese",
  bi("My family", "Миний гэр бүл"),
  bi("Older and younger brothers and sisters, just like Mongolian.", "Ах, дүү, эгч, дүү: яг монгол хэл шиг."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Like Mongolian, Chinese separates older and younger siblings: 哥哥 (gēge) ах, 弟弟 (dìdi) эрэгтэй дүү, 姐姐 (jiějie) эгч, 妹妹 (mèimei) эмэгтэй дүү.\n\nTo ask about family: 你家有几口人？ (how many people are in your family?) — 我家有五口人 (there are five in my family). 口 (mouth) is the counting word for family members.",
          "Монгол хэлтэй адил хятад хэлэнд ах, дүүг ялгадаг: 哥哥 (гэгэ) ах, 弟弟 (диди) эрэгтэй дүү, 姐姐 (жежэ) эгч, 妹妹 (мэймэй) эмэгтэй дүү.\n\nГэр бүлийн тухай асуухдаа: 你家有几口人？ (танай гэр бүл хэдүүлээ вэ?) — 我家有五口人 (манайх таван хүнтэй). 口 (ам) нь гэр бүлийн гишүүдийг тоолох сул үг.",
        ),
      ),
      text(
        bi("Describing people", "Хүнийг тодорхойлох"),
        bi(
          "Adjectives work like verbs and usually take 很 (hěn, very) in front: 她很高 (she is tall), 他很忙 (he is busy). There's no 是 here: not 她是高.",
          "Тэмдэг нэр үйл үг шиг ажиллаж, ихэвчлэн өмнөө 很 (хэнь, маш) авна: 她很高 (тэр өндөр), 他很忙 (тэр завгүй). Энд 是 хэрэглэхгүй: 她是高 гэж болохгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("爸爸", "bàba", "dad", "аав"),
      w("妈妈", "māma", "mum", "ээж"),
      w("哥哥", "gēge", "older brother", "ах"),
      w("姐姐", "jiějie", "older sister", "эгч"),
      w("弟弟", "dìdi", "younger brother", "эрэгтэй дүү"),
      w("妹妹", "mèimei", "younger sister", "эмэгтэй дүү"),
      w("他 / 她", "tā", "he / she", "тэр (эрэгтэй / эмэгтэй)"),
      w("很", "hěn", "very", "маш"),
      w("高", "gāo", "tall", "өндөр"),
      w("漂亮", "piàoliang", "pretty", "хөөрхөн"),
    ],
    examples: [
      ex("我家有四口人：爸爸、妈妈、姐姐和我。", "wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.", "Манайх дөрвүүлээ: аав, ээж, эгч бид хоёр."),
      ex("我哥哥很高。", "wǒ gēge hěn gāo.", "Миний ах өндөр."),
    ],
    quiz: quiz([
      q("fz1", bi("妹妹 is…", "妹妹 бол…"), [bi("younger sister", "эмэгтэй дүү"), bi("older sister", "эгч"), bi("mother", "ээж")], 0),
      q("fz2", bi("“She is pretty.”", "«Тэр хөөрхөн.»"), [bi("她很漂亮。", "她很漂亮。"), bi("她是漂亮。", "她是漂亮。"), bi("漂亮她。", "漂亮她。")], 0),
    ]),
  },
);

const foodZh: Lesson = lesson(
  "food-and-ordering-in-chinese",
  bi("Food and ordering", "Хоол, захиалга"),
  bi("Rice, noodles, dumplings, and 我要….", "Будаа, гоймон, банш, 我要…."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "To order, say 我要… (wǒ yào, I want) — in Chinese restaurants this is normal and polite enough. Add a number and a counting word: 我要一碗面条 (a bowl of noodles), 两杯茶 (two cups of tea).\n\nCall the waiter with 服务员！ (fúwùyuán). When you've finished: 买单 (mǎidān, the bill, please). Many places in China are paid by phone (WeChat Pay or Alipay); ask 可以刷卡吗？ (can I pay by card?).",
          "Захиалахдаа 我要… (во яо, би авъя) гэнэ — хятад ресторанд энэ хэвийн, хангалттай эелдэг. Тоо, тооны сул үг нэмнэ: 我要一碗面条 (нэг аяга гоймон), 两杯茶 (хоёр аяга цай).\n\nЗөөгчийг 服务员！ (фүүюань) гэж дуудна. Идэж дуусаад: 买单 (майдань, тооцоо). Хятадад олон газар утсаар (WeChat Pay, Alipay) төлдөг; 可以刷卡吗？ (картаар төлж болох уу?) гэж асуугаарай.",
        ),
      ),
      note(
        bi(
          "饺子 (jiǎozi) are close cousins of our банш, and 包子 (bāozi) of бууз!",
          "饺子 (жяоз) манай баншны, 包子 (баоз) манай буузны ойрын хамаатан!",
        ),
      ),
    ],
    vocabulary: [
      w("米饭", "mǐfàn", "cooked rice", "цагаан будаа"),
      w("面条", "miàntiáo", "noodles", "гоймон"),
      w("饺子", "jiǎozi", "dumplings", "банш"),
      w("包子", "bāozi", "steamed buns", "бууз"),
      w("茶", "chá", "tea", "цай"),
      w("水", "shuǐ", "water", "ус"),
      w("要", "yào", "to want", "авах, хүсэх"),
      w("服务员", "fúwùyuán", "waiter", "зөөгч"),
      w("买单", "mǎidān", "the bill", "тооцоо"),
      w("好吃", "hǎochī", "delicious", "амттай"),
    ],
    examples: [
      ex("服务员，我要一碗面条和一杯茶。", "fúwùyuán, wǒ yào yì wǎn miàntiáo hé yì bēi chá.", "Зөөгчөө, надад нэг аяга гоймон, нэг аяга цай өгөөч."),
      ex("很好吃！买单。", "hěn hǎochī! mǎidān.", "Их амттай байлаа! Тооцоо."),
    ],
    quiz: quiz([
      q("fo1", bi("饺子 are…", "饺子 бол…"), [bi("dumplings", "банш"), bi("noodles", "гоймон"), bi("rice", "будаа")], 0),
      q("fo2", bi("To ask for the bill, say…", "Тооцоо гуйхдаа…"), [bi("买单", "买单"), bi("你好", "你好"), bi("好吃", "好吃")], 0),
    ]),
  },
);

const shoppingZh: Lesson = lesson(
  "shopping-in-chinese",
  bi("Shopping and bargaining", "Дэлгүүр, үнэ хаялцах"),
  bi("多少钱?, 块 and 太贵了.", "多少钱?, 块, 太贵了."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "The price question is 多少钱？ (duōshao qián? how much money?). Chinese money is the yuan (元); in speech people say 块 (kuài): 十块 (10 yuan).\n\n这个 (zhège) is “this one”, 那个 (nàge) “that one”. In markets you can bargain: 太贵了！ (tài guì le, too expensive!) 便宜一点儿吧 (piányi yìdiǎnr ba, a bit cheaper, please). In shopping malls prices are fixed.\n\nColours: 红色 red (a lucky colour), 白色 white, 黑色 black, 蓝色 blue, 绿色 green, 黄色 yellow.",
          "Үнэ асуухдаа 多少钱？ (дуошао чянь? хэдэн төгрөг вэ?) гэнэ. Хятад мөнгө нь юань (元); ярианд 块 (куай) гэдэг: 十块 (10 юань).\n\n这个 (жэгэ) «энэ», 那个 (нагэ) «тэр». Зах дээр үнэ хаялцаж болно: 太贵了！ (тай гуй лэ, хэтэрхий үнэтэй!) 便宜一点儿吧 (пянь и дянр ба, арай хямдруулаач). Худалдааны төвд үнэ тогтмол.\n\nӨнгө: 红色 улаан (азын өнгө), 白色 цагаан, 黑色 хар, 蓝色 цэнхэр, 绿色 ногоон, 黄色 шар.",
        ),
      ),
    ],
    vocabulary: [
      w("多少钱", "duōshao qián", "how much?", "хэд вэ?"),
      w("块", "kuài", "yuan (spoken)", "юань (ярианд)"),
      w("这个", "zhège", "this one", "энэ"),
      w("那个", "nàge", "that one", "тэр"),
      w("贵", "guì", "expensive", "үнэтэй"),
      w("便宜", "piányi", "cheap", "хямд"),
      w("买", "mǎi", "to buy", "худалдаж авах"),
      w("红色", "hóngsè", "red", "улаан"),
      w("衣服", "yīfu", "clothes", "хувцас"),
    ],
    examples: [
      ex("这个多少钱？— 五十块。", "zhège duōshao qián? — wǔshí kuài.", "Энэ хэд вэ? — Тавин юань."),
      ex("太贵了！便宜一点儿吧。", "tài guì le! piányi yìdiǎnr ba.", "Хэтэрхий үнэтэй юм! Арай хямдруулаач."),
    ],
    quiz: quiz([
      q("sz1", bi("How do you ask the price?", "Үнийг яаж асуух вэ?"), [bi("多少钱？", "多少钱？"), bi("几点？", "几点？"), bi("你多大？", "你多大？")], 0),
      q("sz2", bi("太贵了 means…", "太贵了 гэдэг нь…"), [bi("too expensive", "хэтэрхий үнэтэй"), bi("very cheap", "маш хямд"), bi("I'll buy it", "авъя")], 0),
    ]),
  },
);

const dailyZh: Lesson = lesson(
  "daily-life-and-weather-in-chinese",
  bi("Daily life and weather", "Өдөр тутам, цаг агаар"),
  bi("Your routine with time words, and 冷, 热, 下雨.", "Цаг заасан үгтэй өдрийн хэвшил, 冷, 热, 下雨."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Time words come before the verb: 我七点起床 (I get up at seven), 我八点上班 (I start work at eight), 我晚上十一点睡觉 (I go to sleep at 11 pm).\n\nWeather: 今天很冷 (today is cold), 很热 (hot), 下雨 (it's raining), 下雪 (it's snowing). Ask: 今天天气怎么样？ (how is the weather today?).",
          "Цаг заасан үг үйл үгийн өмнө ирнэ: 我七点起床 (би долоон цагт босдог), 我八点上班 (би найман цагт ажилдаа ордог), 我晚上十一点睡觉 (би оройн 11 цагт унтдаг).\n\nЦаг агаар: 今天很冷 (өнөөдөр хүйтэн), 很热 (халуун), 下雨 (бороо орж байна), 下雪 (цас орж байна). Асуухдаа: 今天天气怎么样？ (өнөөдөр цаг агаар ямар байна?).",
        ),
      ),
    ],
    vocabulary: [
      w("起床", "qǐchuáng", "to get up", "босох"),
      w("上班", "shàngbān", "to go to work", "ажилдаа явах"),
      w("上课", "shàngkè", "to go to class", "хичээлдээ орох"),
      w("睡觉", "shuìjiào", "to sleep", "унтах"),
      w("天气", "tiānqì", "weather", "цаг агаар"),
      w("冷", "lěng", "cold", "хүйтэн"),
      w("热", "rè", "hot", "халуун"),
      w("下雨", "xià yǔ", "to rain", "бороо орох"),
      w("下雪", "xià xuě", "to snow", "цас орох"),
    ],
    examples: [
      ex("我每天七点起床。", "wǒ měitiān qī diǎn qǐchuáng.", "Би өдөр бүр долоон цагт босдог."),
      ex("乌兰巴托冬天很冷。", "Wūlánbātuō dōngtiān hěn lěng.", "Улаанбаатар өвөлдөө маш хүйтэн."),
    ],
    quiz: quiz([
      q("dz1", bi("Where does the time go? “I sleep at 11.”", "Цаг хаана орох вэ? «Би 11 цагт унтдаг.»"), [bi("我十一点睡觉。", "我十一点睡觉。"), bi("我睡觉十一点。", "我睡觉十一点。")], 0),
      q("dz2", bi("下雪 means…", "下雪 гэдэг нь…"), [bi("it's snowing", "цас орж байна"), bi("it's hot", "халуун байна"), bi("get up", "босох")], 0),
    ]),
  },
);

const directionsZh: Lesson = lesson(
  "directions-and-transport-in-chinese",
  bi("Directions and transport", "Зам, тээвэр"),
  bi("在哪儿?, left, right, and the train station.", "在哪儿?, зүүн, баруун, галт тэрэгний буудал."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "Ask “where is…?” with 在哪儿 (zài nǎr) at the end: 地铁站在哪儿？ (where is the metro station?).\n\nYou will hear: 一直走 (yìzhí zǒu, go straight), 往左拐 (turn left), 往右拐 (turn right), 在前边 (it's ahead), 很近 (very near), 很远 (far).\n\nTransport: 坐地铁 (take the metro), 坐公交车 (take the bus), 打车 (take a taxi). Tell the taxi driver: 我去火车站 (I'm going to the train station). 机场 is the airport, 酒店 a hotel.",
          "«…хаана байдаг вэ?» гэж асуухдаа төгсгөлд нь 在哪儿 (зай нар) нэмнэ: 地铁站在哪儿？ (метроны буудал хаана байдаг вэ?).\n\nИйм хариулт сонсоно: 一直走 (ижы зоу, чигээрээ яв), 往左拐 (зүүн тийш эргэ), 往右拐 (баруун тийш эргэ), 在前边 (урд талд), 很近 (ойрхон), 很远 (хол).\n\nТээвэр: 坐地铁 (метрогоор явах), 坐公交车 (автобусаар явах), 打车 (такси барих). Таксины жолоочид: 我去火车站 (би галт тэрэгний буудал руу явна). 机场 нисэх буудал, 酒店 зочид буудал.",
        ),
      ),
      note(
        bi(
          "The train between Ulaanbaatar and Beijing takes about 30 hours and is a classic journey.",
          "Улаанбаатар–Бээжингийн галт тэрэг 30 орчим цаг явдаг, сонгодог аялал.",
        ),
      ),
    ],
    vocabulary: [
      w("在哪儿", "zài nǎr", "where is…?", "хаана байдаг вэ?"),
      w("一直走", "yìzhí zǒu", "go straight", "чигээрээ яв"),
      w("左", "zuǒ", "left", "зүүн"),
      w("右", "yòu", "right", "баруун"),
      w("地铁", "dìtiě", "metro", "метро"),
      w("火车站", "huǒchē zhàn", "train station", "галт тэрэгний буудал"),
      w("机场", "jīchǎng", "airport", "нисэх буудал"),
      w("酒店", "jiǔdiàn", "hotel", "зочид буудал"),
      w("去", "qù", "to go", "явах"),
    ],
    examples: [
      ex("请问，地铁站在哪儿？", "qǐngwèn, dìtiě zhàn zài nǎr?", "Асууя, метроны буудал хаана байдаг вэ?"),
      ex("一直走，然后往右拐。", "yìzhí zǒu, ránhòu wǎng yòu guǎi.", "Чигээрээ яваад баруун тийш эргэ."),
      ex("师傅，我去机场。", "shīfu, wǒ qù jīchǎng.", "Жолоочоо, би нисэх буудал руу явна."),
    ],
    quiz: quiz([
      q("dr1", bi("往左拐 means…", "往左拐 гэдэг нь…"), [bi("turn left", "зүүн тийш эргэ"), bi("turn right", "баруун тийш эргэ"), bi("go straight", "чигээрээ яв")], 0),
      q("dr2", bi("“Where is the airport?”", "«Нисэх буудал хаана байдаг вэ?»"), [bi("机场在哪儿？", "机场在哪儿？"), bi("在哪儿机场？", "在哪儿机场？"), bi("机场多少钱？", "机场多少钱？")], 0),
    ]),
  },
);

const reviewZh: Lesson = lesson(
  "chinese-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("What you can now do", "Одоо юу хийж чадах вэ"),
        bi(
          "You can read pinyin and hear the four tones, recognise your first characters, greet people politely, introduce yourself, count, tell the time and dates, talk about your family, order food, shop and bargain, describe your day and the weather, and find your way by metro, taxi and train.",
          "Та одоо пиньинь уншиж, дөрвөн аяыг ялгаж, анхны ханзуудаа таньж, эелдгээр мэндэлж, өөрийгөө танилцуулж, тоолж, цаг, огноо хэлж, гэр бүлийнхээ тухай ярьж, хоол захиалж, дэлгүүр хэсэж, үнэ хаялцаж, өдөр болон цаг агаарынхаа тухай ярьж, метро, такси, галт тэргээр замаа олж чадна.",
        ),
      ),
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. Tones change meaning: mā, má, mǎ, mà.\n2. Verbs never change: 我去, 他去.\n3. Word order: subject → time/place → verb → object.\n4. Questions: add 吗 at the end.\n5. Adjectives take 很, not 是: 她很高.",
          "1. Ая утгыг өөрчилнө: mā, má, mǎ, mà.\n2. Үйл үг хэзээ ч хувирдаггүй: 我去, 他去.\n3. Дараалал: эзэн → цаг/байр → үйл үг → тусагдахуун.\n4. Асуулт: төгсгөлд нь 吗 нэмнэ.\n5. Тэмдэг нэр 是 биш 很 авна: 她很高.",
        ),
      ),
      note(
        bi(
          "Next step: the HSK 1 exam is the official first level of Chinese. This course covers much of its vocabulary.",
          "Дараагийн алхам: HSK 1 бол хятад хэлний албан ёсны анхны түвшний шалгалт. Энэ сургалт түүний үгийн сангийн ихэнхийг хамарна.",
        ),
      ),
    ],
  },
);

const assessmentZh: Lesson = lesson(
  "chinese-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [
      text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно.")),
    ],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("za1", bi("mǎ (3rd tone) means…", "mǎ (3-р ая) гэдэг нь…"), [bi("horse", "морь"), bi("mother", "ээж"), bi("to scold", "загнах")], 0),
        q("za2", bi("The polite “hello” is…", "Хүндэтгэлийн «сайн байна уу»…"), [bi("您好", "您好"), bi("拜拜", "拜拜"), bi("谢谢", "谢谢")], 0),
        q("za3", bi("“I am Mongolian.”", "«Би монгол хүн.»"), [bi("我是蒙古人。", "我是蒙古人。"), bi("我蒙古人是。", "我蒙古人是。"), bi("是我蒙古人。", "是我蒙古人。")], 0),
        q("za4", bi("The answer to 对不起 is…", "对不起-ийн хариу…"), [bi("没关系", "没关系"), bi("不客气", "不客气"), bi("再见", "再见")], 0),
        q("za5", bi("四十五 is…", "四十五 бол…"), [bi("45", "45"), bi("54", "54"), bi("405", "405")], 0),
        q("za6", bi("星期天 is…", "星期天 бол…"), [bi("Sunday", "Ням"), bi("Monday", "Даваа"), bi("July", "7-р сар")], 0),
        q("za7", bi("“My older sister” is…", "«Миний эгч»…"), [bi("我姐姐", "我姐姐"), bi("我妹妹", "我妹妹"), bi("我哥哥", "我哥哥")], 0),
        q("za8", bi("“He is busy.”", "«Тэр завгүй.»"), [bi("他很忙。", "他很忙。"), bi("他是忙。", "他是忙。"), bi("他忙是。", "他忙是。")], 0),
        q("za9", bi("To order, you can say…", "Захиалахдаа…"), [bi("我要…", "我要…"), bi("我叫…", "我叫…"), bi("我是…", "我是…")], 0),
        q("za10", bi("多少钱？ asks about…", "多少钱？ юуг асууж байна вэ?"), [bi("the price", "үнэ"), bi("the time", "цаг"), bi("age", "нас")], 0),
        q("za11", bi("Where does the time go? “I get up at 7.”", "«Би 7 цагт босдог.»"), [bi("我七点起床。", "我七点起床。"), bi("我起床七点。", "我起床七点。")], 0),
        q("za12", bi("火车站 is…", "火车站 бол…"), [bi("the train station", "галт тэрэгний буудал"), bi("the airport", "нисэх буудал"), bi("a hotel", "зочид буудал")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to Chinese", "Хятад хэлэнд тавтай морил"), summary: bi("Why Chinese, and how the course works.", "Яагаад хятад хэл, сургалт хэрхэн явагдах вэ."), lessons: [whyChinese] },
  { slug: "sounds-and-characters", number: 2, title: bi("Sounds and Characters", "Авиа ба ханз"), summary: bi("Pinyin, the four tones and your first characters.", "Пиньинь, дөрвөн ая, анхны ханз."), lessons: [tones, characters] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [niHao, introduceZh, thanksZh] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Count, tell the time, days and months.", "Тоолох, цаг, гараг, сар."), lessons: [numbersZh, timeZh] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("Word order, 的, 有 and 不.", "Үгийн дараалал, 的, 有, 不."), lessons: [wordOrderZh] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family members and describing people.", "Гэр бүлийн гишүүд, хүнийг тодорхойлох."), lessons: [familyZh] },
  { slug: "food", number: 7, title: bi("Food and Restaurants", "Хоол ба зоогийн газар"), summary: bi("Dishes, ordering and paying.", "Хоол, захиалах, төлөх."), lessons: [foodZh] },
  { slug: "shopping", number: 8, title: bi("Shopping", "Дэлгүүр хэсэх"), summary: bi("Prices, bargaining and colours.", "Үнэ, хаялцах, өнгө."), lessons: [shoppingZh] },
  { slug: "daily-life", number: 9, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Routine and weather.", "Хэвшил ба цаг агаар."), lessons: [dailyZh] },
  { slug: "travel", number: 10, title: bi("Travel", "Аялал"), summary: bi("Directions, metro, taxis and trains.", "Зам, метро, такси, галт тэрэг."), lessons: [directionsZh] },
  { slug: "final-assessment", number: 11, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review everything and take the A1 assessment.", "Бүгдийг давтаж, A1 шалгалт өгөх."), lessons: [reviewZh, assessmentZh] },
];

export const chineseA1: Course = {
  slug: "chinese-for-beginners-a1",
  category: "chinese",
  subject: "zh",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Chinese for Beginners — A1", "Хятад хэлний анхан шат — A1"),
  subtitle: bi("Pinyin, the four tones, your first characters and everyday Mandarin.", "Пиньинь, дөрвөн ая, анхны ханз, өдөр тутмын мандарин хэл."),
  description: bi(
    "A first course in Mandarin Chinese for Mongolian speakers. Start with pinyin, the four tones and your first characters, then learn greetings, numbers, time, family, food, shopping, daily life and travel, finishing with an A1 assessment. Every word has its characters, pinyin and meaning, and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан мандарин хятад хэлний анхан шатны сургалт. Пиньинь, дөрвөн ая, анхны ханзаас эхэлж, мэндчилгээ, тоо, цаг, гэр бүл, хоол, дэлгүүр, өдөр тутам, аялалын тухай сурч, A1 шалгалтаар төгсөнө. Үг бүр ханз, пиньинь, утгатай бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/chinese/hutong.jpg",
  imageAlt: bi("A hutong lane in Beijing", "Бээжингийн хутун гудамж"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read pinyin and pronounce the four tones", "Пиньинь уншиж, дөрвөн аяыг зөв дуудах"),
    bi("Recognise common characters", "Түгээмэл ханзуудыг таних"),
    bi("Greet people, introduce yourself and talk about your family", "Мэндлэх, өөрийгөө танилцуулах, гэр бүлийнхээ тухай ярих"),
    bi("Order food, shop, bargain and get around a Chinese city", "Хоол захиалах, дэлгүүр хэсэх, үнэ хаялцах, хятад хотод зорчих"),
  ],
  // Owner's choice (2026-12-02): same price as the other beginner courses.
  price: { usd: 39, mnt: 135000 },
  modules,
};
