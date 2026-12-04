import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* Chinese (Mandarin) — A2, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 6: Home and daily life ───────────── */

const myHome = lesson(
  "my-home",
  bi("My home: rooms and furniture", "Миний гэр: өрөө ба тавилга"),
  bi("Say what is in your home and where things are.", "Гэртээ юу байгаа, юм хаана байгааг хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Rooms and furniture", "Өрөө ба тавилга"),
        bi(
          "客厅 living room, 卧室 bedroom, 厨房 kitchen, 卫生间 bathroom/toilet, 阳台 balcony. Furniture: 沙发 sofa, 床 bed, 桌子 table, 椅子 chair, 冰箱 fridge.\n\nMeasure words: 一张床, 一张桌子 (张 for flat surfaces), 一把椅子 (把 for things with a handle or back), 一个沙发.\n\nFlats are often described by rooms: 两室一厅 = two bedrooms and a living room.",
          "客厅 зочны өрөө, 卧室 унтлагын өрөө, 厨房 гал тогоо, 卫生间 угаалгын өрөө/жорлон, 阳台 тагт. Тавилга: 沙发 буйдан, 床 ор, 桌子 ширээ, 椅子 сандал, 冰箱 хөргөгч.\n\nТоо ширхэгийн үг: 一张床, 一张桌子 (张 хавтгай гадаргуутай зүйлд), 一把椅子 (把 бариултай эсвэл түшлэгтэй зүйлд), 一个沙发.\n\nБайрыг өрөөгөөр нь хэлдэг: 两室一厅 = хоёр унтлагын өрөө, нэг зочны өрөө.",
        ),
      ),
      text(
        bi("There is… / It's in…", "…байна / …-д байна"),
        bi(
          "Place + 有 + thing = there is: 客厅里有一个沙发 (There's a sofa in the living room).\nThing + 在 + place = it is in/at: 卫生间在卧室旁边 (The bathroom is next to the bedroom).\n\nAdd 里 (inside) or 上 (on) after the place: 房间里 in the room, 桌子上 on the table.",
          "Газар + 有 + юм = …-д … байна: 客厅里有一个沙发 (Зочны өрөөнд буйдан байна).\nЮм + 在 + газар = …-д байрладаг: 卫生间在卧室旁边 (Угаалгын өрөө унтлагын өрөөний хажууд байдаг).\n\nГазрын ард 里 (дотор) эсвэл 上 (дээр) нэмнэ: 房间里 өрөөнд, 桌子上 ширээн дээр.",
        ),
      ),
    ],
    vocabulary: [
      w("客厅", "kètīng", "living room", "зочны өрөө"),
      w("卧室", "wòshì", "bedroom", "унтлагын өрөө"),
      w("厨房", "chúfáng", "kitchen", "гал тогоо"),
      w("卫生间", "wèishēngjiān", "bathroom, toilet", "угаалгын өрөө, жорлон"),
      w("沙发", "shāfā", "sofa", "буйдан"),
      w("床", "chuáng", "bed", "ор"),
      w("桌子", "zhuōzi", "table", "ширээ"),
      w("椅子", "yǐzi", "chair", "сандал"),
      w("楼", "lóu", "floor (storey); building", "давхар; байр"),
    ],
    examples: [
      ex("我家有三个房间。", "Wǒ jiā yǒu sān ge fángjiān.", "Манай гэр гурван өрөөтэй."),
      ex("客厅里有一张桌子和四把椅子。", "Kètīng li yǒu yì zhāng zhuōzi hé sì bǎ yǐzi.", "Зочны өрөөнд нэг ширээ, дөрвөн сандал бий."),
      ex("卫生间在卧室旁边。", "Wèishēngjiān zài wòshì pángbiān.", "Угаалгын өрөө унтлагын өрөөний хажууд байдаг."),
      ex("我住在十二楼。", "Wǒ zhù zài shí'èr lóu.", "Би арван хоёрдугаар давхарт амьдардаг."),
    ],
    quiz: quiz([
      q("q1", bi("厨房 is…", "厨房 нь…"), [bi("bedroom", "унтлагын өрөө"), bi("kitchen", "гал тогоо"), bi("balcony", "тагт")], 1),
      q("q2", bi("Measure word in 四___椅子?", "四___椅子-д аль нь орох вэ?"), [bi("把", "把"), bi("条", "条"), bi("双", "双")], 0),
      q("q3", bi("“There's a sofa in the living room” is…", "“Зочны өрөөнд буйдан байна” нь…"), [bi("沙发有客厅里。", "沙发有客厅里。"), bi("客厅在一个沙发。", "客厅在一个沙发。"), bi("客厅里有一个沙发。", "客厅里有一个沙发。")], 2),
    ]),
  },
);

const housework = lesson(
  "housework",
  bi("Housework: 完, 好, 到 and 把", "Гэрийн ажил: 完, 好, 到 ба 把"),
  bi("Chores, saying a job is finished, and asking someone to do it.", "Гэрийн ажил, ажил дууссаныг хэлэх, хэн нэгнээр хийлгэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Result complements", "Үр дүнгийн нөхвөр"),
        bi(
          "A second word after the verb shows the result:\n• 完 (wán) finished: 我洗完碗了 (I've finished washing the dishes).\n• 好 (hǎo) done and ready / done well: 饭做好了 (The food is ready).\n• 到 (dào) reached, managed to: 我找到钥匙了 (I found the keys). 你看到我的手机了吗？ (Have you seen my phone?)\n\nNegative: 没 + verb + result, no 了: 我还没洗完 (I haven't finished washing yet).",
          "Үйл үгийн ард нэмэгдэх хоёр дахь үг нь үр дүнг заана:\n• 完 (wán) дууссан: 我洗完碗了 (Би аяга таваг угааж дууслаа).\n• 好 (hǎo) бэлэн болсон / сайн хийсэн: 饭做好了 (Хоол болчихлоо).\n• 到 (dào) хүрсэн, олсон, чадсан: 我找到钥匙了 (Би түлхүүрээ оллоо). 你看到我的手机了吗？ (Чи миний утсыг харсан уу?)\n\nҮгүйсгэл: 没 + үйл үг + үр дүн, 了-гүй: 我还没洗完 (Би хараахан угааж дуусаагүй байна).",
        ),
      ),
      text(
        bi("把 with chores", "Гэрийн ажилд 把"),
        bi(
          "把 is very common when you ask someone to deal with something: 请把垃圾扔了 (Please throw out the rubbish). 你把房间收拾一下吧 (Tidy your room a bit). 我把衣服洗好了 (I've washed the clothes).\n\nRemember: 把 + object + verb + something more (了, 一下, 好, 完…).",
          "Хэн нэгнээр юм хийлгэхэд 把 их хэрэглэгддэг: 请把垃圾扔了 (Хогоо хаячихаарай). 你把房间收拾一下吧 (Өрөөгөө жаахан цэвэрлэчих). 我把衣服洗好了 (Би хувцсаа угаачихлаа).\n\nСана: 把 + тусагдахуун + үйл үг + нэмэлт зүйл (了, 一下, 好, 完…).",
        ),
      ),
    ],
    vocabulary: [
      w("做饭", "zuò fàn", "to cook", "хоол хийх"),
      w("洗碗", "xǐ wǎn", "to wash the dishes", "аяга таваг угаах"),
      w("洗衣服", "xǐ yīfu", "to do the laundry", "хувцас угаах"),
      w("打扫", "dǎsǎo", "to clean, sweep", "цэвэрлэх"),
      w("收拾", "shōushi", "to tidy up", "эмхэлж цэгцлэх"),
      w("扔垃圾", "rēng lājī", "to throw out the rubbish", "хог хаях"),
      w("完", "wán", "finished (after a verb)", "дуусах"),
      w("找到", "zhǎodào", "to find", "олох"),
      w("钥匙", "yàoshi", "key", "түлхүүр"),
    ],
    examples: [
      ex("我洗完碗了。", "Wǒ xǐ wán wǎn le.", "Би аяга таваг угааж дууслаа."),
      ex("饭做好了，来吃吧！", "Fàn zuò hǎo le, lái chī ba!", "Хоол болчихлоо, ирж ид!"),
      ex("请把垃圾扔了。", "Qǐng bǎ lājī rēng le.", "Хогоо хаячихаарай."),
      ex("我还没找到钥匙。", "Wǒ hái méi zhǎodào yàoshi.", "Би түлхүүрээ хараахан олоогүй байна."),
      ex("在我家，爸爸做饭，我洗碗。", "Zài wǒ jiā, bàba zuò fàn, wǒ xǐ wǎn.", "Манайд аав хоол хийж, би аяга таваг угаадаг."),
    ],
    quiz: quiz([
      q("q1", bi("“I've finished washing the dishes” is…", "“Би аяга таваг угааж дууслаа” нь…"), [bi("我洗了碗完。", "我洗了碗完。"), bi("我完洗碗了。", "我完洗碗了。"), bi("我洗完碗了。", "我洗完碗了。")], 2),
      q("q2", bi("饭做好了 means…", "饭做好了 нь…"), [bi("The food is ready", "Хоол болчихлоо"), bi("The food is good", "Хоол амттай"), bi("I like cooking", "Би хоол хийх дуртай")], 0),
      q("q3", bi("Negative of 找到了 is…", "找到了-ийн үгүйсгэл нь…"), [bi("不找到", "不找到"), bi("没找到", "没找到"), bi("没找到了", "没找到了")], 1),
      q("q4", bi("Which 把 sentence is correct?", "Аль 把-тэй өгүүлбэр зөв бэ?"), [bi("你把房间收拾一下吧。", "你把房间收拾一下吧。"), bi("你收拾把房间吧。", "你收拾把房间吧。"), bi("你把收拾房间吧。", "你把收拾房间吧。")], 0),
    ]),
  },
);

const routine = lesson(
  "daily-routine",
  bi("My daily routine", "Миний өдөр"),
  bi("From getting up to going to bed: times, 先…然后…, 以后 and 以前.", "Босохоос унтах хүртэл: цаг, 先…然后…, 以后, 以前."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Times and order", "Цаг ба дараалал"),
        bi(
          "Time goes before the verb: 我七点起床 (I get up at seven). 七点半 = 7:30, 八点一刻 = 8:15, 差五分九点 = 8:55.\n\nOrder: 先…然后… (first… then…), and event + 以后 = after, event + 以前 = before: 下班以后我去健身房 (After work I go to the gym). 睡觉以前我看书 (Before bed I read).",
          "Цаг үйл үгийн өмнө ордог: 我七点起床 (Би долоон цагт босдог). 七点半 = 7:30, 八点一刻 = 8:15, 差五分九点 = 8:55.\n\nДараалал: 先…然后… (эхлээд… дараа нь…), үйл явдал + 以后 = …-ны дараа, үйл явдал + 以前 = …-ны өмнө: 下班以后我去健身房 (Ажлын дараа би фитнесс явдаг). 睡觉以前我看书 (Унтахын өмнө би ном уншдаг).",
        ),
      ),
      note(bi("以后/以前 come AFTER the event, like Mongolian “ажлын дараа”, “унтахын өмнө”.", "以后/以前 нь үйл явдлын ДАРАА ордог, монголын “ажлын дараа”, “унтахын өмнө”-тэй адил.")),
    ],
    vocabulary: [
      w("起床", "qǐ chuáng", "to get up", "босох"),
      w("刷牙", "shuā yá", "to brush teeth", "шүдээ угаах"),
      w("洗澡", "xǐ zǎo", "to shower, bathe", "усанд орох"),
      w("上班", "shàng bān", "to go to work", "ажилдаа явах"),
      w("下班", "xià bān", "to finish work", "ажлаа тарах"),
      w("睡觉", "shuì jiào", "to sleep, go to bed", "унтах"),
      w("以后", "yǐhòu", "after", "…-ны дараа"),
      w("一般", "yìbān", "usually", "ихэвчлэн"),
      w("健身房", "jiànshēnfáng", "gym", "фитнесс заал"),
    ],
    examples: [
      ex("我每天早上七点起床。", "Wǒ měi tiān zǎoshang qī diǎn qǐ chuáng.", "Би өдөр бүр өглөө долоон цагт босдог."),
      ex("我先刷牙，然后吃早饭。", "Wǒ xiān shuā yá, ránhòu chī zǎofàn.", "Би эхлээд шүдээ угаагаад, дараа нь өглөөний цай уудаг."),
      ex("下班以后我去健身房。", "Xià bān yǐhòu wǒ qù jiànshēnfáng.", "Ажлын дараа би фитнесс явдаг."),
      ex("我一般十一点睡觉。", "Wǒ yìbān shíyī diǎn shuì jiào.", "Би ихэвчлэн арван нэгэн цагт унтдаг."),
    ],
    quiz: quiz([
      q("q1", bi("“After work” is…", "“Ажлын дараа” нь…"), [bi("以后下班", "以后下班"), bi("下班以后", "下班以后"), bi("下班以前", "下班以前")], 1),
      q("q2", bi("七点半 is…", "七点半 нь…"), [bi("7:30", "7:30"), bi("7:15", "7:15"), bi("6:30", "6:30")], 0),
      q("q3", bi("Where does the time go?", "Цаг хаана ордог вэ?"), [bi("After the verb", "Үйл үгийн дараа"), bi("At the end", "Төгсгөлд"), bi("Before the verb", "Үйл үгийн өмнө")], 2),
    ]),
  },
);

const renting = lesson(
  "renting-a-flat",
  bi("Renting a flat", "Байр түрээслэх"),
  bi("Rooms, rent, deposit and bills.", "Өрөө, түрээс, барьцаа, төлбөр."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Talking to a landlord or agent", "Байрны эзэн, зуучтай ярих"),
        bi(
          "租 (zū) = to rent: 我想租一个两室一厅的房子 (I'd like to rent a two-bedroom flat). 房东 landlord, 中介 agent.\n\n房租一个月多少钱？ (How much is the rent per month?) In Chinese, the unit comes first: 一个月四千 (4,000 a month). A common deal is 押一付三: one month's deposit, pay three months at a time.",
          "租 (zū) = түрээслэх: 我想租一个两室一厅的房子 (Би хоёр өрөө, нэг зочны өрөөтэй байр түрээсэлмээр байна). 房东 байрны эзэн, 中介 зуучлагч.\n\n房租一个月多少钱？ (Түрээс сардаа хэд вэ?) Хятадаар нэгж нь урд ордог: 一个月四千 (сард 4000). Түгээмэл нөхцөл бол 押一付三: нэг сарын барьцаа, гурван сарынхыг нэг дор төлөх.",
        ),
      ),
      text(
        bi("Bills and the area", "Төлбөр ба орчин"),
        bi(
          "水电费 water and electricity, 网费 internet, 物业费 building management fee. 水电费包括在房租里吗？ (Are water and electricity included in the rent?)\n\nAsk about the area: 附近有地铁站吗？ (Is there a metro station nearby?) 有家具吗？ (Is it furnished?)",
          "水电费 ус, цахилгааны төлбөр, 网费 интернэт, 物业费 СӨХ-ийн төлбөр. 水电费包括在房租里吗？ (Ус, цахилгааны төлбөр түрээсэндээ багтсан уу?)\n\nОрчныг асуух: 附近有地铁站吗？ (Ойролцоо метроны буудал байна уу?) 有家具吗？ (Тавилгатай юу?)",
        ),
      ),
    ],
    vocabulary: [
      w("租", "zū", "to rent", "түрээслэх"),
      w("房子", "fángzi", "flat, house", "байр, байшин"),
      w("房租", "fángzū", "rent", "түрээсийн төлбөр"),
      w("房东", "fángdōng", "landlord", "байрны эзэн"),
      w("押金", "yājīn", "deposit", "барьцаа мөнгө"),
      w("水电费", "shuǐdiàn fèi", "water and electricity bills", "ус, цахилгааны төлбөр"),
      w("包括", "bāokuò", "to include", "багтах, оруулах"),
      w("附近", "fùjìn", "nearby", "ойролцоо"),
      w("家具", "jiājù", "furniture", "тавилга"),
    ],
    examples: [
      ex("我想租一个两室一厅的房子。", "Wǒ xiǎng zū yí ge liǎng shì yì tīng de fángzi.", "Би хоёр өрөө, нэг зочны өрөөтэй байр түрээсэлмээр байна."),
      ex("房租一个月多少钱？", "Fángzū yí ge yuè duōshao qián?", "Түрээс сардаа хэд вэ?"),
      ex("一个月四千块，押一付三。", "Yí ge yuè sìqiān kuài, yā yī fù sān.", "Сард дөрвөн мянган юань, нэг сарын барьцаа, гурван сараар төлнө."),
      ex("水电费包括在房租里吗？", "Shuǐdiàn fèi bāokuò zài fángzū li ma?", "Ус, цахилгааны төлбөр түрээсэндээ багтсан уу?"),
      ex("附近有地铁站吗？", "Fùjìn yǒu dìtiězhàn ma?", "Ойролцоо метроны буудал байна уу?"),
    ],
    quiz: quiz([
      q("q1", bi("房东 is…", "房东 нь…"), [bi("the agent", "зуучлагч"), bi("the neighbour", "хөрш"), bi("the landlord", "байрны эзэн")], 2),
      q("q2", bi("“4,000 a month” is…", "“Сард 4000” нь…"), [bi("一个月四千", "一个月四千"), bi("四千一个月的", "四千一个月的"), bi("月一个四千", "月一个四千")], 0),
      q("q3", bi("押一付三 means…", "押一付三 нь…"), [bi("three months' deposit", "гурван сарын барьцаа"), bi("one month's deposit, pay three months at a time", "нэг сарын барьцаа, гурван сараар төлөх"), bi("three rooms, one bathroom", "гурван өрөө, нэг угаалгын өрөө")], 1),
    ]),
  },
);

const visiting = lesson(
  "conversation-visiting-friends",
  bi("Conversation: visiting friends", "Яриа: найзынд зочлох"),
  bi("Being a guest in a Chinese home.", "Хятад айлд зочлох ёс."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小李：欢迎欢迎！快请进！\n娜拉：你好！这是从蒙古带来的奶茶，一点儿小意思。\n小李：你太客气了！请坐。你喝茶还是喝咖啡？\n娜拉：喝茶吧，谢谢。你家真漂亮！\n小李：哪里哪里。饭马上就做好了，你先坐一会儿。\n……\n娜拉：时间不早了，我该走了。谢谢你的招待！\n小李：别客气，有空常来玩儿！",
          "小李：欢迎欢迎！快请进！ (Тавтай морил! Ороорой!)\n娜拉：你好！这是从蒙古带来的奶茶，一点儿小意思。 (Сайн уу! Энэ Монголоос авчирсан сүүтэй цай, өчүүхэн бэлэг.)\n小李：你太客气了！请坐。你喝茶还是喝咖啡？ (Хэрэггүй юм аа! Суугаарай. Цай уух уу, кофе уух уу?)\n娜拉：喝茶吧，谢谢。你家真漂亮！ (Цай ууя, баярлалаа. Танай гэр үнэхээр гоё юм!)\n小李：哪里哪里。饭马上就做好了，你先坐一会儿。 (Юу ч биш ээ. Хоол удахгүй болно, жаахан сууж бай.)\n……\n娜拉：时间不早了，我该走了。谢谢你的招待！ (Орой болчихлоо, би явах ёстой. Дайлсанд баярлалаа!)\n小李：别客气，有空常来玩儿！ (Зүгээр ээ, завтай үедээ байнга ирж байгаарай!)",
        ),
      ),
      note(bi("Chinese hosts answer compliments modestly with 哪里哪里 (oh, not at all). Bring a small gift (fruit, tea, sweets) when visiting; don't give a clock (送钟 sounds like “seeing someone off to death”).", "Хятад гэрийн эзэн магтаалд даруухнаар 哪里哪里 (юу ч биш ээ) гэж хариулдаг. Зочлохдоо жижиг бэлэг (жимс, цай, чихэр) авч оч; цаг бэлэглэж болохгүй (送钟 нь “оршуулах”-тай ижил дуудлагатай).")),
    ],
    vocabulary: [
      w("欢迎", "huānyíng", "welcome", "тавтай морил"),
      w("请进", "qǐng jìn", "please come in", "ороорой"),
      w("小意思", "xiǎo yìsi", "a small token (gift)", "өчүүхэн бэлэг"),
      w("客气", "kèqi", "polite, too kind", "эелдэг, ёсорхох"),
      w("还是", "háishi", "or (in questions)", "эсвэл (асуултад)"),
      w("哪里哪里", "nǎli nǎli", "not at all (modest reply)", "юу ч биш ээ"),
      w("一会儿", "yíhuìr", "a moment", "хэсэг зуур"),
      w("该", "gāi", "should, it's time to", "…-х ёстой, …-х цаг болсон"),
    ],
    examples: [
      ex("快请进！", "Kuài qǐng jìn!", "Ороорой!"),
      ex("你喝茶还是喝咖啡？", "Nǐ hē chá háishi hē kāfēi?", "Цай уух уу, кофе уух уу?"),
      ex("时间不早了，我该走了。", "Shíjiān bù zǎo le, wǒ gāi zǒu le.", "Орой болчихлоо, би явах ёстой."),
      ex("有空常来玩儿！", "Yǒu kòng cháng lái wánr!", "Завтай үедээ байнга ирж байгаарай!"),
    ],
    quiz: quiz([
      q("q1", bi("What gift did 娜拉 bring?", "Нараа ямар бэлэг авчирсан бэ?"), [bi("Fruit", "Жимс"), bi("Milk tea from Mongolia", "Монголоос сүүтэй цай"), bi("A clock", "Цаг")], 1),
      q("q2", bi("还是 is used in…", "还是 хаана хэрэглэгддэг вэ?"), [bi("“or” questions", "“эсвэл” гэсэн асуултад"), bi("comparisons", "харьцуулалтад"), bi("the past", "өнгөрсөн цагт")], 0),
      q("q3", bi("A polite answer to “Your home is beautiful!” is…", "“Танай гэр гоё юм!”-д эелдэг хариулт нь…"), [bi("对，很漂亮。", "对，很漂亮。"), bi("不客气。", "不客气。"), bi("哪里哪里。", "哪里哪里。")], 2),
    ]),
  },
);

/* ───────────── Module 7: Work and study ───────────── */

const jobs = lesson(
  "jobs",
  bi("Jobs: 你做什么工作?", "Мэргэжил: 你做什么工作?"),
  bi("Say what you do and where you work.", "Юу хийдэг, хаана ажилладгаа хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Asking and answering", "Асуух ба хариулах"),
        bi(
          "你做什么工作？ (What do you do?) Answer with 是: 我是老师 (I'm a teacher), or with 在 + place + 工作: 我在一家银行工作 (I work at a bank). Note that 在 + place comes BEFORE the verb. 家 is the measure word for companies, shops and restaurants.\n\n当 (dāng) = to work as, become: 我想当导游 (I want to be a tour guide).",
          "你做什么工作？ (Чи ямар ажил хийдэг вэ?) 是-ээр хариулна: 我是老师 (Би багш), эсвэл 在 + газар + 工作: 我在一家银行工作 (Би банкинд ажилладаг). 在 + газар үйл үгийн ӨМНӨ ордгийг анхаар. 家 нь компани, дэлгүүр, ресторанд хэрэглэх тоо ширхэгийн үг.\n\n当 (dāng) = …-аар ажиллах, болох: 我想当导游 (Би хөтөч болмоор байна).",
        ),
      ),
    ],
    vocabulary: [
      w("工作", "gōngzuò", "job; to work", "ажил; ажиллах"),
      w("老师", "lǎoshī", "teacher", "багш"),
      w("医生", "yīshēng", "doctor", "эмч"),
      w("工程师", "gōngchéngshī", "engineer", "инженер"),
      w("司机", "sījī", "driver", "жолооч"),
      w("导游", "dǎoyóu", "tour guide", "аялалын хөтөч"),
      w("公司", "gōngsī", "company", "компани"),
      w("银行", "yínháng", "bank", "банк"),
      w("当", "dāng", "to work as, become", "…болох, …-аар ажиллах"),
    ],
    examples: [
      ex("你做什么工作？", "Nǐ zuò shénme gōngzuò?", "Чи ямар ажил хийдэг вэ?"),
      ex("我在一家银行工作。", "Wǒ zài yì jiā yínháng gōngzuò.", "Би нэг банкинд ажилладаг."),
      ex("我姐姐是医生。", "Wǒ jiějie shì yīshēng.", "Миний эгч эмч."),
      ex("我想当导游。", "Wǒ xiǎng dāng dǎoyóu.", "Би аялалын хөтөч болмоор байна."),
    ],
    quiz: quiz([
      q("q1", bi("“I work at a company” is…", "“Би компанид ажилладаг” нь…"), [bi("我工作在公司。", "我工作在公司。"), bi("我在公司工作。", "我在公司工作。"), bi("我公司在工作。", "我公司在工作。")], 1),
      q("q2", bi("司机 is…", "司机 нь…"), [bi("driver", "жолооч"), bi("engineer", "инженер"), bi("guide", "хөтөч")], 0),
      q("q3", bi("Measure word for a bank or company?", "Банк, компанийн тоо ширхэгийн үг?"), [bi("张", "张"), bi("件", "件"), bi("家", "家")], 2),
    ]),
  },
);

const atWork = lesson(
  "at-work",
  bi("At work: 在 and 正在…呢", "Ажил дээр: 在 ба 正在…呢"),
  bi("Say what someone is doing right now.", "Хэн нэгэн яг одоо юу хийж байгааг хэлэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("In the middle of doing something", "Яг одоо хийж байна"),
        bi(
          "在 (zài) before a verb = is doing (right now): 我在写邮件 (I'm writing an email). 正在 is a bit stronger (“right in the middle of”), and 呢 at the end adds the same feeling: 经理正在开会呢 (The manager is in a meeting right now). You can use any of them alone or together: 他在开会 / 他开会呢 / 他正在开会呢.\n\nNegative: 没(在) + verb: 他没在工作，他在喝咖啡 (He isn't working, he's drinking coffee).",
          "Үйл үгийн өмнөх 在 (zài) = (яг одоо) …-ж байна: 我在写邮件 (Би имэйл бичиж байна). 正在 нь арай хүчтэй (“яг дундаа”), өгүүлбэрийн төгсгөлийн 呢 ч ижил өнгө нэмнэ: 经理正在开会呢 (Менежер яг одоо хуралдаж байна). Тусад нь ч, хамт ч хэрэглэж болно: 他在开会 / 他开会呢 / 他正在开会呢.\n\nҮгүйсгэл: 没(在) + үйл үг: 他没在工作，他在喝咖啡 (Тэр ажиллаагүй байна, кофе ууж байна).",
        ),
      ),
      text(
        bi("Office words", "Албан газрын үгс"),
        bi(
          "开会 have a meeting, 发邮件 send an email, 打电话 make a phone call, 加班 work overtime, 同事 colleague, 经理 manager, 办公室 office. Result complement 到 again: 你收到我的邮件了吗？ (Did you receive my email?)",
          "开会 хуралдах, 发邮件 имэйл илгээх, 打电话 утсаар ярих, 加班 илүү цагаар ажиллах, 同事 хамт ажиллагч, 经理 менежер, 办公室 оффис. Үр дүнгийн 到 дахин: 你收到我的邮件了吗？ (Чи миний имэйлийг хүлээж авсан уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("正在", "zhèngzài", "in the middle of (doing)", "яг …-ж байна"),
      w("开会", "kāi huì", "to have a meeting", "хуралдах"),
      w("邮件", "yóujiàn", "email", "имэйл"),
      w("打电话", "dǎ diànhuà", "to make a phone call", "утсаар ярих"),
      w("同事", "tóngshì", "colleague", "хамт ажиллагч"),
      w("经理", "jīnglǐ", "manager", "менежер"),
      w("办公室", "bàngōngshì", "office", "оффис, ажлын өрөө"),
      w("加班", "jiā bān", "to work overtime", "илүү цагаар ажиллах"),
      w("收到", "shōudào", "to receive", "хүлээн авах"),
    ],
    examples: [
      ex("经理正在开会呢。", "Jīnglǐ zhèngzài kāi huì ne.", "Менежер яг одоо хуралдаж байна."),
      ex("我在写邮件，等一下。", "Wǒ zài xiě yóujiàn, děng yíxià.", "Би имэйл бичиж байна, түр хүлээгээрэй."),
      ex("他没在工作，他在喝咖啡。", "Tā méi zài gōngzuò, tā zài hē kāfēi.", "Тэр ажиллаагүй байна, кофе ууж байна."),
      ex("你收到我的邮件了吗？", "Nǐ shōudào wǒ de yóujiàn le ma?", "Чи миний имэйлийг хүлээж авсан уу?"),
      ex("我今天要加班。", "Wǒ jīntiān yào jiā bān.", "Би өнөөдөр илүү цагаар ажиллана."),
    ],
    quiz: quiz([
      q("q1", bi("“The manager is in a meeting right now” is…", "“Менежер яг одоо хуралдаж байна” нь…"), [bi("经理开会了。", "经理开会了。"), bi("经理开过会。", "经理开过会。"), bi("经理正在开会呢。", "经理正在开会呢。")], 2),
      q("q2", bi("Negative of 他在工作 is…", "他在工作-ийн үгүйсгэл нь…"), [bi("他没在工作。", "他没在工作。"), bi("他不在了工作。", "他不在了工作。"), bi("他在不工作。", "他在不工作。")], 0),
      q("q3", bi("同事 is…", "同事 нь…"), [bi("manager", "менежер"), bi("colleague", "хамт ажиллагч"), bi("office", "оффис")], 1),
    ]),
  },
);

const studying = lesson(
  "studying",
  bi("School and university: 学了两年", "Сургууль, их сургууль: 学了两年"),
  bi("Subjects, exams and how long you have studied.", "Хичээл, шалгалт, хэр удаан сурснаа хэлэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("How long: verb + 了 + duration", "Хэр удаан: үйл үг + 了 + хугацаа"),
        bi(
          "The duration goes AFTER the verb: 我学了两年中文 (I studied Chinese for two years). With the object you can also repeat the verb: 我学中文学了两年.\n\nAdd 了 at the end too, and it means “and I still am”: 我学了两年中文了 (I've been studying Chinese for two years, and still am).\n\nAsk: 你学了多长时间？ (How long have you studied?)",
          "Хугацаа үйл үгийн ДАРАА ордог: 我学了两年中文 (Би хоёр жил хятад хэл сурсан). Тусагдахуунтай үед үйл үгийг давтаж болно: 我学中文学了两年.\n\nТөгсгөлд нь бас 了 нэмбэл “одоо ч үргэлжилж байна” гэсэн утга гарна: 我学了两年中文了 (Би хятад хэлийг хоёр жил сурч байна, одоо ч сурсаар).\n\nАсуух: 你学了多长时间？ (Чи хэр удаан сурсан бэ?)",
        ),
      ),
      text(
        bi("School words", "Сургуулийн үгс"),
        bi(
          "大学 university, 专业 major, 考试 exam, 考 to take an exam, 毕业 to graduate, 留学 to study abroad. Subjects: 数学 maths, 历史 history, 英语 English.\n\n你的专业是什么？ (What's your major?) 我在北京大学留学 (I'm studying abroad at Peking University).",
          "大学 их сургууль, 专业 мэргэжил (сурч буй), 考试 шалгалт, 考 шалгалт өгөх, 毕业 төгсөх, 留学 гадаадад сурах. Хичээл: 数学 математик, 历史 түүх, 英语 англи хэл.\n\n你的专业是什么？ (Чиний мэргэжил юу вэ?) 我在北京大学留学 (Би Бээжингийн их сургуульд гадаад оюутнаар сурч байна).",
        ),
      ),
      note(bi("Time point (when) goes before the verb: 我去年学了中文. Time duration (how long) goes after it: 我学了一年.", "Цаг хугацааны цэг (хэзээ) үйл үгийн өмнө: 我去年学了中文. Үргэлжлэх хугацаа (хэр удаан) үйл үгийн дараа: 我学了一年.")),
    ],
    vocabulary: [
      w("大学", "dàxué", "university", "их сургууль"),
      w("专业", "zhuānyè", "major, speciality", "мэргэжил"),
      w("考试", "kǎoshì", "exam", "шалгалт"),
      w("毕业", "bìyè", "to graduate", "төгсөх"),
      w("留学", "liúxué", "to study abroad", "гадаадад суралцах"),
      w("数学", "shùxué", "mathematics", "математик"),
      w("历史", "lìshǐ", "history", "түүх"),
      w("年", "nián", "year", "жил"),
      w("多长时间", "duō cháng shíjiān", "how long", "хэр удаан"),
    ],
    examples: [
      ex("我学了两年中文。", "Wǒ xué le liǎng nián Zhōngwén.", "Би хоёр жил хятад хэл сурсан."),
      ex("我学了两年中文了。", "Wǒ xué le liǎng nián Zhōngwén le.", "Би хятад хэлийг хоёр жил сурч байна."),
      ex("你的专业是什么？", "Nǐ de zhuānyè shì shénme?", "Чиний мэргэжил юу вэ?"),
      ex("我在北京大学留学。", "Wǒ zài Běijīng Dàxué liúxué.", "Би Бээжингийн их сургуульд гадаад оюутнаар сурч байна."),
      ex("明天有数学考试。", "Míngtiān yǒu shùxué kǎoshì.", "Маргааш математикийн шалгалттай."),
    ],
    quiz: quiz([
      q("q1", bi("“I studied for three years” is…", "“Би гурван жил сурсан” нь…"), [bi("我三年学了。", "我三年学了。"), bi("我学了三年。", "我学了三年。"), bi("我学三年过。", "我学三年过。")], 1),
      q("q2", bi("我学了两年中文了 means…", "我学了两年中文了 нь…"), [bi("I have been studying for two years (and still am)", "Хоёр жил сурч байна (одоо ч сурсаар)"), bi("I will study for two years", "Хоёр жил сурна"), bi("I studied two years ago", "Хоёр жилийн өмнө сурсан")], 0),
      q("q3", bi("毕业 means…", "毕业 нь…"), [bi("to take an exam", "шалгалт өгөх"), bi("to study abroad", "гадаадад сурах"), bi("to graduate", "төгсөх")], 2),
    ]),
  },
);

const haveYouEver = lesson(
  "have-you-ever",
  bi("Have you ever…? Experience with 过", "Та …-ж байсан уу? 过 ба туршлага"),
  bi("Talk about work experience: 过, how many times, 已经 and 还没.", "Ажлын туршлага: 过, хэдэн удаа, 已经, 还没."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("过 for experience, again", "Туршлагын 过 дахин"),
        bi(
          "你做过导游吗？ (Have you ever worked as a guide?) 我在一家公司实习过三个月 (I did a three-month internship at a company). The number of times goes after 过: 我去过上海两次 (I've been to Shanghai twice).\n\nNever, not even once: 一次也没 + verb + 过: 我一次也没去过 (I've never been, not even once).",
          "你做过导游吗？ (Та хөтчөөр ажиллаж байсан уу?) 我在一家公司实习过三个月 (Би нэг компанид гурван сар дадлага хийж байсан). Удаагийн тоо 过-ийн дараа ордог: 我去过上海两次 (Би Шанхайд хоёр удаа очиж байсан).\n\nНэг ч удаа …-аагүй: 一次也没 + үйл үг + 过: 我一次也没去过 (Би нэг ч удаа очиж байгаагүй).",
        ),
      ),
      text(
        bi("Already and not yet", "Аль хэдийн ба хараахан"),
        bi(
          "已经 (yǐjīng) … 了 = already: 我已经毕业了 (I've already graduated). 还没 … (呢) = not yet: 我还没找到工作呢 (I haven't found a job yet). 有经验 = to have experience: 你有工作经验吗？",
          "已经 (yǐjīng) … 了 = аль хэдийн: 我已经毕业了 (Би аль хэдийн төгссөн). 还没 … (呢) = хараахан …-аагүй: 我还没找到工作呢 (Би хараахан ажил олоогүй байна). 有经验 = туршлагатай: 你有工作经验吗？ (Танд ажлын туршлага байна уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("过", "guo", "(have had the experience)", "(…-ж байсан)"),
      w("实习", "shíxí", "to do an internship", "дадлага хийх"),
      w("经验", "jīngyàn", "experience", "туршлага"),
      w("已经", "yǐjīng", "already", "аль хэдийн"),
      w("还没", "hái méi", "not yet", "хараахан …-аагүй"),
      w("一次也没", "yí cì yě méi", "not even once", "нэг ч удаа …-аагүй"),
      w("找工作", "zhǎo gōngzuò", "to look for a job", "ажил хайх"),
      w("游客", "yóukè", "tourist", "жуулчин"),
    ],
    examples: [
      ex("你做过导游吗？", "Nǐ zuò guo dǎoyóu ma?", "Та хөтчөөр ажиллаж байсан уу?"),
      ex("我在一家公司实习过三个月。", "Wǒ zài yì jiā gōngsī shíxí guo sān ge yuè.", "Би нэг компанид гурван сар дадлага хийж байсан."),
      ex("我去过上海两次。", "Wǒ qù guo Shànghǎi liǎng cì.", "Би Шанхайд хоёр удаа очиж байсан."),
      ex("我一次也没去过。", "Wǒ yí cì yě méi qù guo.", "Би нэг ч удаа очиж байгаагүй."),
      ex("我已经毕业了，还没找到工作呢。", "Wǒ yǐjīng bìyè le, hái méi zhǎodào gōngzuò ne.", "Би төгсчихсөн, гэхдээ хараахан ажил олоогүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Have you ever been a guide?” is…", "“Та хөтчөөр ажиллаж байсан уу?” нь…"), [bi("你做导游了吗？", "你做导游了吗？"), bi("你在做导游吗？", "你在做导游吗？"), bi("你做过导游吗？", "你做过导游吗？")], 2),
      q("q2", bi("已经 means…", "已经 нь…"), [bi("already", "аль хэдийн"), bi("not yet", "хараахан"), bi("never", "хэзээ ч")], 0),
      q("q3", bi("“I've never been, not even once” is…", "“Нэг ч удаа очиж байгаагүй” нь…"), [bi("我一次也不去。", "我一次也不去。"), bi("我一次也没去过。", "我一次也没去过。"), bi("我去过一次。", "我去过一次。")], 1),
    ]),
  },
);

const interview = lesson(
  "conversation-a-short-interview",
  bi("Conversation: a short interview", "Яриа: товч ярилцлага"),
  bi("Introduce your studies and work experience.", "Сургууль, ажлын туршлагаа танилцуулах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "经理：请简单介绍一下你自己。\n巴特：我叫巴特，是蒙古人，今年二十五岁。我在蒙古国立大学学了四年中文。\n经理：你的汉语说得很好！你做过什么工作？\n巴特：我做过两年导游，带过很多中国游客。\n经理：你为什么想来我们公司工作？\n巴特：因为你们公司和蒙古有很多合作，我会说中文、蒙古语和英语，所以我觉得我能做好这个工作。\n经理：很好。你什么时候能开始上班？\n巴特：下个月就可以。",
          "经理：请简单介绍一下你自己。 (Өөрийгөө товч танилцуулна уу.)\n巴特：我叫巴特，是蒙古人，今年二十五岁。我在蒙古国立大学学了四年中文。 (Намайг Бат гэдэг, монгол хүн, энэ жил хорин тавтай. МУИС-д дөрвөн жил хятад хэл сурсан.)\n经理：你的汉语说得很好！你做过什么工作？ (Та хятадаар их сайн ярьж байна! Ямар ажил хийж байсан бэ?)\n巴特：我做过两年导游，带过很多中国游客。 (Хоёр жил хөтчөөр ажилласан, олон хятад жуулчин дагуулж байсан.)\n经理：你为什么想来我们公司工作？ (Та яагаад манай компанид ажиллахыг хүсэж байна вэ?)\n巴特：因为你们公司和蒙古有很多合作，我会说中文、蒙古语和英语，所以我觉得我能做好这个工作。 (Танай компани Монголтой их хамтран ажилладаг, би хятад, монгол, англи хэлээр ярьдаг учраас энэ ажлыг сайн хийж чадна гэж бодож байна.)\n经理：很好。你什么时候能开始上班？ (Сайн байна. Хэзээнээс ажилдаа гарч чадах вэ?)\n巴特：下个月就可以。 (Ирэх сараас болно.)",
        ),
      ),
      note(bi("说得很好 uses the degree complement 得: verb + 得 + how well. You'll practise it in the next module.", "说得很好 нь зэргийн нөхвөр 得-ийг хэрэглэж байна: үйл үг + 得 + хэр сайн. Дараагийн бүлэгт дадлагажуулна.")),
    ],
    vocabulary: [
      w("介绍", "jièshào", "to introduce", "танилцуулах"),
      w("简单", "jiǎndān", "simple, brief", "энгийн, товч"),
      w("自己", "zìjǐ", "oneself", "өөрөө"),
      w("带", "dài", "to lead, take (people)", "дагуулах, авч явах"),
      w("合作", "hézuò", "cooperation", "хамтын ажиллагаа"),
      w("觉得", "juéde", "to think, feel", "бодох, санагдах"),
      w("开始", "kāishǐ", "to begin", "эхлэх"),
      w("汉语", "Hànyǔ", "Chinese (language)", "хятад хэл"),
    ],
    examples: [
      ex("请简单介绍一下你自己。", "Qǐng jiǎndān jièshào yíxià nǐ zìjǐ.", "Өөрийгөө товч танилцуулна уу."),
      ex("我做过两年导游。", "Wǒ zuò guo liǎng nián dǎoyóu.", "Би хоёр жил хөтчөөр ажиллаж байсан."),
      ex("你为什么想来我们公司工作？", "Nǐ wèishénme xiǎng lái wǒmen gōngsī gōngzuò?", "Та яагаад манай компанид ажиллахыг хүсэж байна вэ?"),
      ex("你什么时候能开始上班？", "Nǐ shénme shíhou néng kāishǐ shàng bān?", "Та хэзээнээс ажилдаа гарч чадах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("How long did 巴特 study Chinese?", "Бат хятад хэлийг хэр удаан сурсан бэ?"), [bi("Two years", "Хоёр жил"), bi("Four years", "Дөрвөн жил"), bi("Twenty-five years", "Хорин таван жил")], 1),
      q("q2", bi("What job has he done?", "Тэр ямар ажил хийж байсан бэ?"), [bi("Teacher", "Багш"), bi("Driver", "Жолооч"), bi("Tour guide", "Хөтөч")], 2),
      q("q3", bi("When can he start?", "Тэр хэзээ ажилдаа гарч чадах вэ?"), [bi("Next month", "Ирэх сард"), bi("Tomorrow", "Маргааш"), bi("Next year", "Ирэх жил")], 0),
    ]),
  },
);

/* ───────────── Module 8: Free time and hobbies ───────────── */

const hobbies = lesson(
  "hobbies",
  bi("Hobbies: 爱好, 喜欢, 感兴趣", "Хобби: 爱好, 喜欢, 感兴趣"),
  bi("Say what you like doing and what interests you.", "Юу хийх дуртай, юу сонирхдогоо хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Likes and interests", "Дуртай зүйл, сонирхол"),
        bi(
          "你有什么爱好？ (What are your hobbies?) 喜欢 + verb: 我喜欢爬山 (I like hiking). 爱 is stronger: 我爱看书 (I love reading).\n\n对 + topic + 感兴趣 = to be interested in: 我对中国历史很感兴趣 (I'm very interested in Chinese history). Note the order: 对 … comes first, 感兴趣 at the end, like Mongolian “Хятадын түүхийг сонирхдог”.",
          "你有什么爱好？ (Чиний хобби юу вэ?) 喜欢 + үйл үг: 我喜欢爬山 (Би ууланд авирах дуртай). 爱 нь илүү хүчтэй: 我爱看书 (Би ном унших их дуртай).\n\n对 + сэдэв + 感兴趣 = …-г сонирхох: 我对中国历史很感兴趣 (Би Хятадын түүхийг их сонирхдог). Дарааллыг анхаар: 对 … эхэнд, 感兴趣 төгсгөлд, монголоор “Хятадын түүхийг сонирхдог” гэдэгтэй төстэй.",
        ),
      ),
    ],
    vocabulary: [
      w("爱好", "àihào", "hobby", "хобби"),
      w("喜欢", "xǐhuan", "to like", "дуртай"),
      w("感兴趣", "gǎn xìngqù", "to be interested", "сонирхох"),
      w("爬山", "pá shān", "to hike, climb mountains", "ууланд авирах"),
      w("看书", "kàn shū", "to read", "ном унших"),
      w("听音乐", "tīng yīnyuè", "to listen to music", "хөгжим сонсох"),
      w("画画儿", "huà huàr", "to draw, paint", "зураг зурах"),
      w("照相", "zhào xiàng", "to take photos", "зураг авах"),
    ],
    examples: [
      ex("你有什么爱好？", "Nǐ yǒu shénme àihào?", "Чиний хобби юу вэ?"),
      ex("我喜欢爬山和看书。", "Wǒ xǐhuan pá shān hé kàn shū.", "Би ууланд авирах, ном унших дуртай."),
      ex("我对中国历史很感兴趣。", "Wǒ duì Zhōngguó lìshǐ hěn gǎn xìngqù.", "Би Хятадын түүхийг их сонирхдог."),
      ex("周末我常常去公园画画儿。", "Zhōumò wǒ chángcháng qù gōngyuán huà huàr.", "Амралтын өдрөөр би цэцэрлэгт хүрээлэнд зураг зурахаар байнга явдаг."),
    ],
    quiz: quiz([
      q("q1", bi("“I'm interested in music” is…", "“Би хөгжим сонирхдог” нь…"), [bi("我感兴趣音乐。", "我感兴趣音乐。"), bi("我对音乐很感兴趣。", "我对音乐很感兴趣。"), bi("音乐对我感兴趣。", "音乐对我感兴趣。")], 1),
      q("q2", bi("爱好 means…", "爱好 нь…"), [bi("hobby", "хобби"), bi("love", "хайр"), bi("good", "сайн")], 0),
      q("q3", bi("爬山 is…", "爬山 нь…"), [bi("swimming", "сэлэх"), bi("drawing", "зураг зурах"), bi("hiking", "ууланд авирах")], 2),
    ]),
  },
);

const sport = lesson(
  "sport",
  bi("Sport and the degree complement 得", "Спорт ба зэргийн нөхвөр 得"),
  bi("Say how well someone does something: 他跑得很快.", "Хэн нэгэн хэр сайн хийдгийг хэлэх: 他跑得很快."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Verb + 得 + how", "Үйл үг + 得 + хэр"),
        bi(
          "To say how well or how fast someone does something: verb + 得 (de) + adjective: 他跑得很快 (He runs fast). 你说得很好 (You speak well).\n\nWith an object, repeat the verb, or put the object first: 他踢足球踢得很好 / 他足球踢得很好 (He plays football well). You can't say 他踢得足球很好.\n\nNegative: 不 goes before the adjective: 我游得不好 / 我游得不太好 (I don't swim (very) well). Question: 你游得怎么样？ (How well do you swim?)",
          "Хэн нэгэн хэр сайн, хэр хурдан хийдгийг хэлэхдээ: үйл үг + 得 (de) + тэмдэг нэр: 他跑得很快 (Тэр хурдан гүйдэг). 你说得很好 (Чи сайн ярьж байна).\n\nТусагдахуунтай үед үйл үгийг давтах эсвэл тусагдахууныг урд нь тавина: 他踢足球踢得很好 / 他足球踢得很好 (Тэр хөл бөмбөг сайн тоглодог). 他踢得足球很好 гэж болохгүй.\n\nҮгүйсгэл: 不 тэмдэг нэрийн өмнө: 我游得不好 / 我游得不太好 (Би (тийм ч) сайн сэлдэггүй). Асуулт: 你游得怎么样？ (Чи хэр сайн сэлдэг вэ?)",
        ),
      ),
      text(
        bi("Sports", "Спортын төрлүүд"),
        bi(
          "踢足球 play football, 打篮球 play basketball, 打乒乓球 play table tennis, 游泳 swim, 跑步 run, 滑雪 ski. Football uses 踢 (kick); ball games with the hands use 打. Mongolian sports: 摔跤 wrestling, 射箭 archery, 赛马 horse racing.",
          "踢足球 хөл бөмбөг тоглох, 打篮球 сагсан бөмбөг тоглох, 打乒乓球 ширээний теннис тоглох, 游泳 сэлэх, 跑步 гүйх, 滑雪 цанаар гулгах. Хөл бөмбөгт 踢 (өшиглөх), гараар тоглодог бөмбөгт 打. Монгол спорт: 摔跤 бөх, 射箭 сур харваа, 赛马 морин уралдаан.",
        ),
      ),
    ],
    vocabulary: [
      w("得", "de", "(links a verb to how well)", "(хэр сайн хийхийг холбоно)"),
      w("踢足球", "tī zúqiú", "to play football", "хөл бөмбөг тоглох"),
      w("打篮球", "dǎ lánqiú", "to play basketball", "сагсан бөмбөг тоглох"),
      w("跑步", "pǎo bù", "to run, jog", "гүйх"),
      w("快", "kuài", "fast", "хурдан"),
      w("慢", "màn", "slow", "удаан"),
      w("比赛", "bǐsài", "match, competition", "тэмцээн"),
      w("摔跤", "shuāijiāo", "wrestling", "бөх"),
      w("射箭", "shèjiàn", "archery", "сур харваа"),
    ],
    examples: [
      ex("他跑得很快。", "Tā pǎo de hěn kuài.", "Тэр их хурдан гүйдэг."),
      ex("我哥哥篮球打得很好。", "Wǒ gēge lánqiú dǎ de hěn hǎo.", "Миний ах сагсан бөмбөг сайн тоглодог."),
      ex("你游泳游得怎么样？", "Nǐ yóuyǒng yóu de zěnmeyàng?", "Чи хэр сайн сэлдэг вэ?"),
      ex("我游得不太好。", "Wǒ yóu de bú tài hǎo.", "Би тийм ч сайн сэлдэггүй."),
      ex("昨天的足球比赛你看了吗？", "Zuótiān de zúqiú bǐsài nǐ kàn le ma?", "Өчигдрийн хөл бөмбөгийн тэмцээнийг чи үзсэн үү?"),
    ],
    quiz: quiz([
      q("q1", bi("“He runs fast” is…", "“Тэр хурдан гүйдэг” нь…"), [bi("他跑很快。", "他跑很快。"), bi("他很快得跑。", "他很快得跑。"), bi("他跑得很快。", "他跑得很快。")], 2),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("他踢足球踢得很好。", "他踢足球踢得很好。"), bi("他踢得足球很好。", "他踢得足球很好。"), bi("他踢足球得很好。", "他踢足球得很好。")], 0),
      q("q3", bi("“I don't swim well” is…", "“Би сайн сэлдэггүй” нь…"), [bi("我不游得好。", "我不游得好。"), bi("我游得不好。", "我游得不好。"), bi("我没游得好。", "我没游得好。")], 1),
      q("q4", bi("Football uses the verb…", "Хөл бөмбөгт аль үйл үг вэ?"), [bi("打", "打"), bi("玩", "玩"), bi("踢", "踢")], 2),
    ]),
  },
);

const filmsMusic = lesson(
  "films-and-music",
  bi("Films and music: 觉得, 虽然…但是…", "Кино ба хөгжим: 觉得, 虽然…但是…"),
  bi("Give your opinion and say “although…, …”.", "Санал бодлоо хэлэх, “хэдийгээр…, гэхдээ…”."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Opinions with 觉得", "觉得-ээр санал хэлэх"),
        bi(
          "我觉得… = I think / I feel…: 我觉得这个电影很有意思 (I think this film is interesting). 你觉得怎么样？ (What do you think?)\n\nUseful adjectives: 有意思 interesting, 没意思 boring, 好看 good (to watch), 好听 nice (to hear), 感人 moving, 可怕 scary.",
          "我觉得… = Би … гэж бодож байна / санагдаж байна: 我觉得这个电影很有意思 (Энэ кино их сонирхолтой санагдаж байна). 你觉得怎么样？ (Чи юу гэж бодож байна?)\n\nХэрэгтэй тэмдэг нэрс: 有意思 сонирхолтой, 没意思 уйтгартай, 好看 үзэхэд гоё, 好听 сонсоход гоё, 感人 сэтгэл хөдөлгөм, 可怕 аймаар.",
        ),
      ),
      text(
        bi("虽然…但是…: although", "虽然…但是…: хэдийгээр…, гэхдээ…"),
        bi(
          "虽然 (suīrán) … 但是 (dànshì) … = although…, (but)…: 虽然这首歌很老，但是很好听 (Although this song is old, it's lovely). Unlike English, Chinese keeps both words. 但是 can also be 可是.",
          "虽然 (suīrán) … 但是 (dànshì) … = хэдийгээр …-ч, гэхдээ…: 虽然这首歌很老，但是很好听 (Энэ дуу хэдийгээр хуучин ч, сонсоход их гоё). Англи хэлнээс ялгаатай нь хятадаар хоёр үгийг хоёуланг нь хэрэглэдэг. 但是-гийн оронд 可是 гэж болно.",
        ),
      ),
      note(bi("首 (shǒu) is the measure word for songs and poems: 一首歌. 部 (bù) is for films: 一部电影 (个 is also fine).", "首 (shǒu) нь дуу, шүлгийн тоо ширхэгийн үг: 一首歌. 部 (bù) нь кинонд: 一部电影 (个 ч болно).")),
    ],
    vocabulary: [
      w("觉得", "juéde", "to think, feel", "бодох, санагдах"),
      w("有意思", "yǒu yìsi", "interesting", "сонирхолтой"),
      w("没意思", "méi yìsi", "boring", "уйтгартай"),
      w("好听", "hǎotīng", "nice to listen to", "сонсоход гоё"),
      w("虽然", "suīrán", "although", "хэдийгээр"),
      w("但是", "dànshì", "but", "гэхдээ"),
      w("首", "shǒu", "(measure word for songs)", "(дууны тоо ширхэг)"),
      w("歌", "gē", "song", "дуу"),
      w("电视剧", "diànshìjù", "TV series", "олон ангит кино"),
    ],
    examples: [
      ex("我觉得这个电影很有意思。", "Wǒ juéde zhè ge diànyǐng hěn yǒu yìsi.", "Энэ кино их сонирхолтой санагдаж байна."),
      ex("虽然这首歌很老，但是很好听。", "Suīrán zhè shǒu gē hěn lǎo, dànshì hěn hǎotīng.", "Энэ дуу хэдийгээр хуучин ч, сонсоход их гоё."),
      ex("虽然我听不懂，但是我很喜欢。", "Suīrán wǒ tīng bu dǒng, dànshì wǒ hěn xǐhuan.", "Хэдийгээр би ойлгохгүй ч, их таалагддаг."),
      ex("你喜欢看中国电视剧吗？", "Nǐ xǐhuan kàn Zhōngguó diànshìjù ma?", "Чи хятад олон ангит кино үзэх дуртай юу?"),
    ],
    quiz: quiz([
      q("q1", bi("虽然 is paired with…", "虽然 юутай хослодог вэ?"), [bi("所以", "所以"), bi("但是", "但是"), bi("然后", "然后")], 1),
      q("q2", bi("没意思 means…", "没意思 нь…"), [bi("boring", "уйтгартай"), bi("interesting", "сонирхолтой"), bi("no meaning", "утгагүй")], 0),
      q("q3", bi("Measure word for 歌 (song)?", "歌 (дуу)-ны тоо ширхэгийн үг?"), [bi("张", "张"), bi("条", "条"), bi("首", "首")], 2),
    ]),
  },
);

const howOften = lesson(
  "how-often",
  bi("How often? 常常, 有时候, 从来不", "Хэр олон удаа? 常常, 有时候, 从来不"),
  bi("Always, often, sometimes, never, and “twice a week”.", "Үргэлж, байнга, заримдаа, хэзээ ч, “долоо хоногт хоёр удаа”."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Frequency words", "Давтамжийн үгс"),
        bi(
          "From most to least: 总是 always, 每天 every day, 常常 / 经常 often, 有时候 sometimes, 很少 rarely, 从来不 never. They go before the verb: 我常常看电影 (I often watch films). 他从来不喝酒 (He never drinks alcohol).\n\n从来不 = never (as a habit, now). 从来没 + verb + 过 = have never (in the past): 我从来没去过 (I've never been).",
          "Ихээс бага руу: 总是 үргэлж, 每天 өдөр бүр, 常常 / 经常 байнга, 有时候 заримдаа, 很少 ховор, 从来不 хэзээ ч … -дэггүй. Үйл үгийн өмнө ордог: 我常常看电影 (Би байнга кино үздэг). 他从来不喝酒 (Тэр хэзээ ч архи уудаггүй).\n\n从来不 = хэзээ ч …-дэггүй (зуршил). 从来没 + үйл үг + 过 = хэзээ ч …-ж байгаагүй: 我从来没去过 (Би хэзээ ч очиж байгаагүй).",
        ),
      ),
      text(
        bi("Times a week", "Долоо хоногт хэдэн удаа"),
        bi(
          "Period + verb + number + 次: 我一个星期去两次健身房 (I go to the gym twice a week). Ask: 你多长时间回一次家？ (How often do you go home?) or 你一个月看几次电影？ (How many times a month do you watch a film?)",
          "Хугацаа + үйл үг + тоо + 次: 我一个星期去两次健身房 (Би долоо хоногт хоёр удаа фитнесс явдаг). Асуух: 你多长时间回一次家？ (Чи хэр олон удаа гэртээ харьдаг вэ?) эсвэл 你一个月看几次电影？ (Чи сард хэдэн удаа кино үздэг вэ?)",
        ),
      ),
    ],
    vocabulary: [
      w("总是", "zǒngshì", "always", "үргэлж"),
      w("每天", "měi tiān", "every day", "өдөр бүр"),
      w("常常", "chángcháng", "often", "байнга"),
      w("有时候", "yǒu shíhou", "sometimes", "заримдаа"),
      w("很少", "hěn shǎo", "rarely", "ховор"),
      w("从来不", "cónglái bù", "never (habit)", "хэзээ ч …-дэггүй"),
      w("次", "cì", "time(s)", "удаа"),
      w("喝酒", "hē jiǔ", "to drink alcohol", "архи уух"),
    ],
    examples: [
      ex("我每天跑步。", "Wǒ měi tiān pǎo bù.", "Би өдөр бүр гүйдэг."),
      ex("我一个星期去两次健身房。", "Wǒ yí ge xīngqī qù liǎng cì jiànshēnfáng.", "Би долоо хоногт хоёр удаа фитнесс явдаг."),
      ex("我有时候看电影。", "Wǒ yǒu shíhou kàn diànyǐng.", "Би заримдаа кино үздэг."),
      ex("他从来不喝酒。", "Tā cónglái bù hē jiǔ.", "Тэр хэзээ ч архи уудаггүй."),
      ex("你多长时间回一次家？", "Nǐ duō cháng shíjiān huí yí cì jiā?", "Чи хэр олон удаа гэртээ харьдаг вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("有时候 means…", "有时候 нь…"), [bi("sometimes", "заримдаа"), bi("always", "үргэлж"), bi("never", "хэзээ ч")], 0),
      q("q2", bi("“Twice a week” in a sentence: 我一个星期去___健身房.", "“Долоо хоногт хоёр удаа”: 我一个星期去___健身房."), [bi("二次", "二次"), bi("两个", "两个"), bi("两次", "两次")], 2),
      q("q3", bi("“He never drinks coffee” (habit) is…", "“Тэр хэзээ ч кофе уудаггүй” нь…"), [bi("他从来没喝咖啡。", "他从来没喝咖啡。"), bi("他从来不喝咖啡。", "他从来不喝咖啡。"), bi("他不从来喝咖啡。", "他不从来喝咖啡。")], 1),
    ]),
  },
);

const freeEvening = lesson(
  "conversation-a-free-evening",
  bi("Conversation: a free evening", "Яриа: чөлөөт орой"),
  bi("Decide together what to do tonight.", "Өнөө орой юу хийхээ хамт шийдэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小王：今天晚上你有什么安排？\n娜拉：没什么安排。你想做什么？\n小王：我们去唱卡拉OK吧！\n娜拉：虽然我很喜欢唱歌，但是我唱得不好。\n小王：没关系，我们就是去玩儿。\n娜拉：那好吧。我们先去吃饭，然后去唱歌，怎么样？\n小王：好主意！我知道一家很好吃的火锅店。\n娜拉：太好了，我最喜欢吃火锅！",
          "小王：今天晚上你有什么安排？ (Өнөө орой чамд ямар төлөвлөгөө байна?)\n娜拉：没什么安排。你想做什么？ (Онцын төлөвлөгөө алга. Чи юу хиймээр байна?)\n小王：我们去唱卡拉OK吧！ (Караоке явцгаая!)\n娜拉：虽然我很喜欢唱歌，但是我唱得不好。 (Би дуулах их дуртай ч, сайн дуулдаггүй.)\n小王：没关系，我们就是去玩儿。 (Зүгээр дээ, бид зүгээр л зугаацахаар явна.)\n娜拉：那好吧。我们先去吃饭，然后去唱歌，怎么样？ (За тэгье. Эхлээд хоол идээд, дараа нь дуулахаар явбал ямар вэ?)\n小王：好主意！我知道一家很好吃的火锅店。 (Сайхан санаа! Би нэг амттай хого (халуун тогоо)-ны газар мэднэ.)\n娜拉：太好了，我最喜欢吃火锅！ (Гоё, би хогонд хамгийн дуртай!)",
        ),
      ),
    ],
    vocabulary: [
      w("安排", "ānpái", "plan, arrangement", "төлөвлөгөө"),
      w("卡拉OK", "kǎlā OK", "karaoke", "караоке"),
      w("唱歌", "chàng gē", "to sing", "дуулах"),
      w("没关系", "méi guānxi", "it doesn't matter", "зүгээр дээ"),
      w("主意", "zhǔyi", "idea", "санаа"),
      w("知道", "zhīdào", "to know", "мэдэх"),
      w("火锅", "huǒguō", "hotpot", "хого, халуун тогоо"),
      w("店", "diàn", "shop, restaurant", "дэлгүүр, газар"),
    ],
    examples: [
      ex("今天晚上你有什么安排？", "Jīntiān wǎnshang nǐ yǒu shénme ānpái?", "Өнөө орой чамд ямар төлөвлөгөө байна?"),
      ex("虽然我很喜欢唱歌，但是我唱得不好。", "Suīrán wǒ hěn xǐhuan chàng gē, dànshì wǒ chàng de bù hǎo.", "Би дуулах их дуртай ч, сайн дуулдаггүй."),
      ex("好主意！", "Hǎo zhǔyi!", "Сайхан санаа!"),
      ex("我知道一家很好吃的火锅店。", "Wǒ zhīdào yì jiā hěn hǎochī de huǒguō diàn.", "Би нэг амттай хогоны газар мэднэ."),
    ],
    quiz: quiz([
      q("q1", bi("What does 小王 suggest first?", "Сяо Ван эхлээд юу санал болгосон бэ?"), [bi("Watching a film", "Кино үзэх"), bi("Karaoke", "Караоке"), bi("Hiking", "Ууланд авирах")], 1),
      q("q2", bi("What does 娜拉 say about her singing?", "Нараа дуулах тухайгаа юу гэсэн бэ?"), [bi("She sings very well", "Их сайн дуулдаг"), bi("She never sings", "Хэзээ ч дуулдаггүй"), bi("She likes it but doesn't sing well", "Дуртай ч сайн дуулдаггүй")], 2),
      q("q3", bi("What will they do first?", "Тэд эхлээд юу хийх вэ?"), [bi("Eat hotpot", "Хого идэх"), bi("Sing", "Дуулах"), bi("Go home", "Гэртээ харих")], 0),
    ]),
  },
);

/* ───────────── Module 9: Celebrations and traditions ───────────── */

const holidays = lesson(
  "holidays",
  bi("Holidays of the year", "Жилийн баярууд"),
  bi("Spring Festival, Mid-Autumn, National Day and more.", "Хаврын баяр, Сарны баяр, Үндэсний баяр гэх мэт."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("The big festivals", "Томоохон баярууд"),
        bi(
          "春节 (Chūnjié) Spring Festival, the Lunar New Year: the most important festival. Families gather (回家过年), eat a big New Year's Eve dinner and give red envelopes (红包). It often falls on the same day as Tsagaan Sar, but not always.\n\n元宵节 Lantern Festival (15th day of the first month), 端午节 Dragon Boat Festival, 中秋节 Mid-Autumn Festival (moon, mooncakes), 国庆节 National Day (October 1st, a week off).",
          "春节 (Chūnjié) Хаврын баяр, билгийн тооллын шинэ жил: хамгийн чухал баяр. Гэр бүлүүд цуглаж (回家过年), битүүний оройн том зоог барьж, улаан дугтуй (红包) өгдөг. Ихэвчлэн Цагаан сартай нэг өдөр таардаг ч үргэлж биш.\n\n元宵节 Дэнлүүний баяр (нэгдүгээр сарын 15), 端午节 Луут завины баяр, 中秋节 Сарны баяр (сар, сарны боов), 国庆节 Үндэсний баяр (10-р сарын 1, долоо хоног амарна).",
        ),
      ),
      text(
        bi("Talking about festivals", "Баярын тухай ярих"),
        bi(
          "过节 = to celebrate a festival, 过年 = to celebrate the New Year. …的时候 = when / at the time of: 春节的时候，大家回家过年 (At Spring Festival everyone goes home to celebrate). Dates: 十月一号 (October 1st): month first, then day, like Mongolian.",
          "过节 = баяр тэмдэглэх, 过年 = шинэ жил тэмдэглэх. …的时候 = …үед: 春节的时候，大家回家过年 (Хаврын баярын үеэр бүгд гэртээ харьж шинэлдэг). Огноо: 十月一号 (10-р сарын 1): монголтой адил эхлээд сар, дараа нь өдөр.",
        ),
      ),
    ],
    vocabulary: [
      w("春节", "Chūnjié", "Spring Festival", "Хаврын баяр (Цагаан сар)"),
      w("中秋节", "Zhōngqiūjié", "Mid-Autumn Festival", "Сарны баяр"),
      w("国庆节", "Guóqìngjié", "National Day", "Үндэсний баяр"),
      w("节日", "jiérì", "festival, holiday", "баяр"),
      w("过年", "guò nián", "to celebrate the New Year", "шинэлэх"),
      w("红包", "hóngbāo", "red envelope (money gift)", "улаан дугтуй (мөнгөн бэлэг)"),
      w("月饼", "yuèbing", "mooncake", "сарны боов"),
      w("重要", "zhòngyào", "important", "чухал"),
      w("…的时候", "…de shíhou", "when…, at the time of…", "…үед"),
    ],
    examples: [
      ex("春节是中国最重要的节日。", "Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.", "Хаврын баяр бол Хятадын хамгийн чухал баяр."),
      ex("春节的时候，大家回家过年。", "Chūnjié de shíhou, dàjiā huí jiā guò nián.", "Хаврын баярын үеэр бүгд гэртээ харьж шинэлдэг."),
      ex("中秋节我们吃月饼、看月亮。", "Zhōngqiūjié wǒmen chī yuèbing, kàn yuèliang.", "Сарны баяраар бид сарны боов идэж, сар хардаг."),
      ex("国庆节放七天假。", "Guóqìngjié fàng qī tiān jià.", "Үндэсний баяраар долоо хоног амардаг."),
    ],
    quiz: quiz([
      q("q1", bi("The most important Chinese festival is…", "Хятадын хамгийн чухал баяр…"), [bi("国庆节", "国庆节"), bi("中秋节", "中秋节"), bi("春节", "春节")], 2),
      q("q2", bi("What do people eat at 中秋节?", "中秋节-аар юу иддэг вэ?"), [bi("Mooncakes", "Сарны боов"), bi("Hotpot", "Хого"), bi("Birthday cake", "Төрсөн өдрийн бялуу")], 0),
      q("q3", bi("红包 is…", "红包 нь…"), [bi("a red bag", "улаан цүнх"), bi("a red envelope with money", "мөнгөтэй улаан дугтуй"), bi("a red dress", "улаан даашинз")], 1),
    ]),
  },
);

const birthdays = lesson(
  "birthdays",
  bi("Birthdays and wishes: 祝你…", "Төрсөн өдөр ба ерөөл: 祝你…"),
  bi("Wish someone a happy birthday and good things.", "Төрсөн өдрийн мэнд хүргэж, сайн сайхныг ерөөх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("祝 + person + wish", "祝 + хүн + ерөөл"),
        bi(
          "祝 (zhù) = to wish: 祝你生日快乐！ (Happy birthday!) 祝你身体健康！ (Wishing you good health!) 祝你工作顺利！ (I wish you success at work!) 祝你一路平安！ (Have a safe journey!)\n\nFor good news (a new job, a wedding, a baby): 恭喜！/ 恭喜你！ (Congratulations!)",
          "祝 (zhù) = ерөөх: 祝你生日快乐！ (Төрсөн өдрийн мэнд хүргэе!) 祝你身体健康！ (Эрүүл энх байхыг ерөөе!) 祝你工作顺利！ (Ажилд чинь амжилт хүсье!) 祝你一路平安！ (Сайн яваарай!)\n\nСайхан мэдээнд (шинэ ажил, хурим, хүүхэд): 恭喜！/ 恭喜你！ (Баяр хүргэе!)",
        ),
      ),
      text(
        bi("Birthday talk", "Төрсөн өдрийн тухай"),
        bi(
          "你的生日是几月几号？ (When is your birthday?) 我的生日是五月八号 (My birthday is May 8th). 送 (sòng) = to give (as a present): 我送你一个小礼物 (Here's a little present for you). Many Chinese families eat 长寿面 (long-life noodles) on birthdays.",
          "你的生日是几月几号？ (Чиний төрсөн өдөр хэдэн сарын хэдэнд вэ?) 我的生日是五月八号 (Миний төрсөн өдөр 5-р сарын 8). 送 (sòng) = бэлэглэх: 我送你一个小礼物 (Чамд жижиг бэлэг байна). Хятадын олон айл төрсөн өдрөөр 长寿面 (урт насны гоймон) иддэг.",
        ),
      ),
    ],
    vocabulary: [
      w("生日", "shēngrì", "birthday", "төрсөн өдөр"),
      w("祝", "zhù", "to wish", "ерөөх"),
      w("快乐", "kuàilè", "happy", "баяртай, жаргалтай"),
      w("健康", "jiànkāng", "healthy, health", "эрүүл, эрүүл мэнд"),
      w("顺利", "shùnlì", "smooth, successful", "саадгүй, амжилттай"),
      w("恭喜", "gōngxǐ", "congratulations", "баяр хүргэе"),
      w("送", "sòng", "to give (a present)", "бэлэглэх"),
      w("蛋糕", "dàngāo", "cake", "бялуу"),
      w("长寿面", "chángshòumiàn", "long-life noodles", "урт насны гоймон"),
    ],
    examples: [
      ex("祝你生日快乐！", "Zhù nǐ shēngrì kuàilè!", "Төрсөн өдрийн мэнд хүргэе!"),
      ex("你的生日是几月几号？", "Nǐ de shēngrì shì jǐ yuè jǐ hào?", "Чиний төрсөн өдөр хэдэн сарын хэдэнд вэ?"),
      ex("我送你一个小礼物。", "Wǒ sòng nǐ yí ge xiǎo lǐwù.", "Чамд жижиг бэлэг өгье."),
      ex("祝你身体健康，工作顺利！", "Zhù nǐ shēntǐ jiànkāng, gōngzuò shùnlì!", "Эрүүл энх, ажилдаа амжилттай байхыг ерөөе!"),
      ex("恭喜你！", "Gōngxǐ nǐ!", "Баяр хүргэе!"),
    ],
    quiz: quiz([
      q("q1", bi("“Happy birthday!” is…", "“Төрсөн өдрийн мэнд хүргэе!” нь…"), [bi("恭喜生日！", "恭喜生日！"), bi("祝你生日快乐！", "祝你生日快乐！"), bi("生日你快乐了！", "生日你快乐了！")], 1),
      q("q2", bi("A friend got a new job. You say…", "Найз чинь шинэ ажилд орсон. Чи…"), [bi("恭喜你！", "恭喜你！"), bi("没关系！", "没关系！"), bi("对不起！", "对不起！")], 0),
      q("q3", bi("送 here means…", "Энд 送 нь…"), [bi("to send a letter", "захидал илгээх"), bi("to sell", "зарах"), bi("to give as a present", "бэлэглэх")], 2),
    ]),
  },
);

const invitations = lesson(
  "invitations",
  bi("Invitations: accept and decline", "Урилга: зөвшөөрөх, татгалзах"),
  bi("Invite someone, accept, decline politely and give a reason.", "Урих, зөвшөөрөх, эелдгээр татгалзаж шалтгаанаа хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Inviting", "Урих"),
        bi(
          "请 (qǐng) also means “to invite” or “to treat”: 星期六我过生日，请你来参加我的聚会 (It's my birthday on Saturday, please come to my party). 今天我请客 (Today it's my treat). 你能来吗？ (Can you come?)",
          "请 (qǐng) нь бас “урих”, “дайлах” гэсэн утгатай: 星期六我过生日，请你来参加我的聚会 (Бямба гарагт миний төрсөн өдөр, үдэшлэгт минь ирээрэй). 今天我请客 (Өнөөдөр би дайлъя). 你能来吗？ (Чи ирж чадах уу?)",
        ),
      ),
      text(
        bi("Yes and no", "Тийм ба үгүй"),
        bi(
          "Accept: 好啊！ / 我一定去！ (I'll definitely come!) Decline politely: 不好意思，那天我有事 (Sorry, I'm busy that day). 去不了 = can't make it. 下次吧 (Maybe next time).\n\nIf someone asks 为什么？ (Why?), answer with 因为: 因为我要去机场接我妈妈 (Because I have to pick up my mum at the airport).",
          "Зөвшөөрөх: 好啊！ / 我一定去！ (Заавал очно!) Эелдгээр татгалзах: 不好意思，那天我有事 (Уучлаарай, тэр өдөр ажилтай). 去不了 = очиж чадахгүй. 下次吧 (Дараагийн удаа болъё).\n\nХэрэв 为什么？ (Яагаад?) гэж асуувал 因为-аар хариулна: 因为我要去机场接我妈妈 (Учир нь би нисэх буудлаас ээжийгээ тосох ёстой).",
        ),
      ),
      note(bi("Chinese often decline indirectly: 我看看吧 or 再说吧 (“we'll see”) frequently means “probably not”.", "Хятадууд ихэвчлэн шууд бус татгалздаг: 我看看吧, 再说吧 (“үзье дээ”) гэвэл ихэнхдээ “магадгүй үгүй” гэсэн утгатай.")),
    ],
    vocabulary: [
      w("请", "qǐng", "to invite; to treat", "урих; дайлах"),
      w("参加", "cānjiā", "to take part in, attend", "оролцох"),
      w("聚会", "jùhuì", "party, get-together", "үдэшлэг, цугларалт"),
      w("一定", "yídìng", "definitely", "заавал"),
      w("不好意思", "bù hǎoyìsi", "sorry, excuse me", "уучлаарай"),
      w("有事", "yǒu shì", "to be busy, have something on", "ажилтай"),
      w("下次", "xià cì", "next time", "дараагийн удаа"),
      w("接", "jiē", "to pick up, meet (someone)", "тосох"),
    ],
    examples: [
      ex("星期六我过生日，请你来参加我的聚会。", "Xīngqīliù wǒ guò shēngrì, qǐng nǐ lái cānjiā wǒ de jùhuì.", "Бямба гарагт миний төрсөн өдөр, үдэшлэгт минь ирээрэй."),
      ex("我一定去！", "Wǒ yídìng qù!", "Би заавал очно!"),
      ex("不好意思，那天我有事，去不了。", "Bù hǎoyìsi, nà tiān wǒ yǒu shì, qù bu liǎo.", "Уучлаарай, тэр өдөр ажилтай, очиж чадахгүй нь."),
      ex("你为什么不能来？", "Nǐ wèishénme bù néng lái?", "Чи яагаад ирж чадахгүй гэж?"),
      ex("因为我要去机场接我妈妈。", "Yīnwèi wǒ yào qù jīchǎng jiē wǒ māma.", "Учир нь би нисэх буудлаас ээжийгээ тосох ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("“I'll definitely come!” is…", "“Заавал очно!” нь…"), [bi("我一定去！", "我一定去！"), bi("我去不了！", "我去不了！"), bi("我看看吧！", "我看看吧！")], 0),
      q("q2", bi("去不了 means…", "去不了 нь…"), [bi("I've already gone", "Аль хэдийн явсан"), bi("I don't want to go", "Явмааргүй байна"), bi("I can't make it", "Очиж чадахгүй")], 2),
      q("q3", bi("A good answer to 为什么？ starts with…", "为什么？-д хариулахдаа юугаар эхлэх вэ?"), [bi("所以", "所以"), bi("因为", "因为"), bi("但是", "但是")], 1),
    ]),
  },
);

const festiveFood = lesson(
  "food-for-celebrations",
  bi("Food for celebrations", "Баярын хоол"),
  bi("Jiaozi, fish, mooncakes, zongzi and what they mean.", "Жяоз, загас, сарны боов, зунз ба тэдгээрийн утга."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Festival dishes", "Баярын хоол"),
        bi(
          "除夕 (New Year's Eve): the family eats 年夜饭 (New Year's Eve dinner). In the north people make 饺子 together; there is always 鱼 (fish), because 鱼 (yú) sounds like 余 (yú, surplus): 年年有余 (may every year bring more than enough). 年糕 (rice cake) sounds like “higher every year”.\n\n元宵节: 汤圆 (sweet rice balls). 端午节: 粽子 (sticky rice in leaves). 中秋节: 月饼 (mooncakes).",
          "除夕 (битүүн): гэр бүлээрээ 年夜饭 (битүүний зоог) иднэ. Хойд нутагт хамтдаа 饺子 хийдэг; загас (鱼) заавал байдаг, учир нь 鱼 (yú) нь 余 (yú, илүүдэл)-тэй адил дуудлагатай: 年年有余 (жил бүр илүүтэй байх болтугай). 年糕 (цагаан будааны бялуу) нь “жил бүр өндөрсөх” гэдэгтэй ойр сонсогддог.\n\n元宵节: 汤圆 (чихэрлэг будааны бөмбөлөг). 端午节: 粽子 (навчинд ороосон наалдамхай будаа). 中秋节: 月饼 (сарны боов).",
        ),
      ),
      text(
        bi("Making jiaozi: 先…然后…", "Жяоз хийх: 先…然后…"),
        bi(
          "包饺子 = to make (wrap) jiaozi. 先和面，然后做馅儿，最后包饺子 (First make the dough, then the filling, and finally wrap the jiaozi). 你会包饺子吗？ (Can you make jiaozi?) Mongolians making buuz for Tsagaan Sar know this well!",
          "包饺子 = жяоз чимхэх. 先和面，然后做馅儿，最后包饺子 (Эхлээд гурил зуурч, дараа нь мах (чанамал) бэлдээд, эцэст нь жяоз чимхэнэ). 你会包饺子吗？ (Чи жяоз чимхэж чадах уу?) Цагаан сараар бууз чимхдэг монголчуудад танил зүйл!",
        ),
      ),
    ],
    vocabulary: [
      w("年夜饭", "niányèfàn", "New Year's Eve dinner", "битүүний зоог"),
      w("除夕", "chúxī", "New Year's Eve", "битүүн"),
      w("鱼", "yú", "fish", "загас"),
      w("包饺子", "bāo jiǎozi", "to make jiaozi", "жяоз чимхэх"),
      w("汤圆", "tāngyuán", "sweet rice balls", "чихэрлэг будааны бөмбөлөг"),
      w("粽子", "zòngzi", "zongzi (rice in leaves)", "зунз (навчинд ороосон будаа)"),
      w("年糕", "niángāo", "New Year rice cake", "шинэ жилийн будааны бялуу"),
      w("甜", "tián", "sweet", "чихэрлэг"),
    ],
    examples: [
      ex("除夕晚上，我们一家人一起吃年夜饭。", "Chúxī wǎnshang, wǒmen yì jiā rén yìqǐ chī niányèfàn.", "Битүүний орой манай гэр бүл хамтдаа битүүний зоог иднэ."),
      ex("北方人过年吃饺子。", "Běifāng rén guò nián chī jiǎozi.", "Хойд нутгийнхан шинэлэхдээ жяоз иддэг."),
      ex("年夜饭一定要有鱼。", "Niányèfàn yídìng yào yǒu yú.", "Битүүний зоогт заавал загас байх ёстой."),
      ex("端午节吃粽子。", "Duānwǔjié chī zòngzi.", "Луут завины баяраар зунз иддэг."),
      ex("你会包饺子吗？", "Nǐ huì bāo jiǎozi ma?", "Чи жяоз чимхэж чадах уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Why is fish eaten at New Year?", "Шинэ жилээр яагаад загас иддэг вэ?"), [bi("It's cheap in winter", "Өвөл хямд"), bi("鱼 sounds like 余 (surplus)", "鱼 нь 余 (илүүдэл)-тэй адил сонсогддог"), bi("It's red", "Улаан өнгөтэй")], 1),
      q("q2", bi("粽子 are eaten at…", "粽子-г аль баяраар иддэг вэ?"), [bi("端午节", "端午节"), bi("中秋节", "中秋节"), bi("国庆节", "国庆节")], 0),
      q("q3", bi("“To make jiaozi” is…", "“Жяоз чимхэх” нь…"), [bi("做饺子面", "做饺子面"), bi("吃饺子", "吃饺子"), bi("包饺子", "包饺子")], 2),
    ]),
  },
);

const party = lesson(
  "conversation-at-a-party",
  bi("Conversation: at a party", "Яриа: үдэшлэгт"),
  bi("Greet the host, meet people, accept a compliment and say thank you.", "Гэрийн эзэнтэй мэндлэх, хүмүүстэй танилцах, магтаалд хариулах, баярлалаа хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "小李：娜拉，你来了！欢迎欢迎。\n娜拉：生日快乐！这是送你的礼物。\n小李：谢谢！你太客气了。来，我给你介绍一下，这是我同事小张。\n小张：你好！听说你是蒙古人？\n娜拉：对，我是从乌兰巴托来的。我在这儿学了一年中文了。\n小张：你的中文说得真好！\n娜拉：哪里哪里，还差得远呢。\n小李：大家来吃蛋糕吧！\n……\n娜拉：今天玩儿得很开心，谢谢你的邀请！\n小李：谢谢你来！路上小心！",
          "小李：娜拉，你来了！欢迎欢迎。 (Нараа, ирчихлээ юу! Тавтай морил.)\n娜拉：生日快乐！这是送你的礼物。 (Төрсөн өдрийн мэнд хүргэе! Энэ чамд өгөх бэлэг.)\n小李：谢谢！你太客气了。来，我给你介绍一下，这是我同事小张。 (Баярлалаа! Хэрэггүй юм аа. Нааш ир, танилцуулъя, энэ миний хамт ажилладаг Сяо Жан.)\n小张：你好！听说你是蒙古人？ (Сайн уу! Чамайг монгол хүн гэж сонссон?)\n娜拉：对，我是从乌兰巴托来的。我在这儿学了一年中文了。 (Тийм, би Улаанбаатараас ирсэн. Энд нэг жил хятад хэл сурч байна.)\n小张：你的中文说得真好！ (Чи хятадаар үнэхээр сайн ярьдаг юм!)\n娜拉：哪里哪里，还差得远呢。 (Юу ч биш ээ, одоохондоо хол байна.)\n小李：大家来吃蛋糕吧！ (Бүгдээрээ бялуу идэцгээе!)\n……\n娜拉：今天玩儿得很开心，谢谢你的邀请！ (Өнөөдөр их хөгжилтэй байлаа, урьсанд баярлалаа!)\n小李：谢谢你来！路上小心！ (Ирсэнд баярлалаа! Замдаа болгоомжтой яваарай!)",
        ),
      ),
      note(bi("是…的 stresses when, where or how something happened: 我是从乌兰巴托来的 (I came from Ulaanbaatar). 我是坐飞机来的 (I came by plane).", "是…的 нь хэзээ, хаана, яаж болсныг онцолно: 我是从乌兰巴托来的 (Би Улаанбаатараас ирсэн). 我是坐飞机来的 (Би онгоцоор ирсэн).")),
    ],
    vocabulary: [
      w("听说", "tīngshuō", "I heard that…", "…гэж сонссон"),
      w("介绍", "jièshào", "to introduce", "танилцуулах"),
      w("是…的", "shì…de", "(stresses when/where/how)", "(хэзээ/хаана/яаж-ийг онцлох)"),
      w("差得远", "chà de yuǎn", "far from good (modest)", "одоохондоо хол (даруу)"),
      w("开心", "kāixīn", "happy, having fun", "хөгжилтэй, баяртай"),
      w("邀请", "yāoqǐng", "invitation; to invite", "урилга; урих"),
      w("路上小心", "lùshang xiǎoxīn", "take care on the way", "замдаа болгоомжтой"),
      w("大家", "dàjiā", "everyone", "бүгд"),
    ],
    examples: [
      ex("我给你介绍一下，这是我同事小张。", "Wǒ gěi nǐ jièshào yíxià, zhè shì wǒ tóngshì Xiǎo Zhāng.", "Танилцуулъя, энэ миний хамт ажилладаг Сяо Жан."),
      ex("我是从乌兰巴托来的。", "Wǒ shì cóng Wūlánbātuō lái de.", "Би Улаанбаатараас ирсэн."),
      ex("你的中文说得真好！", "Nǐ de Zhōngwén shuō de zhēn hǎo!", "Чи хятадаар үнэхээр сайн ярьдаг юм!"),
      ex("今天玩儿得很开心。", "Jīntiān wánr de hěn kāixīn.", "Өнөөдөр их хөгжилтэй байлаа."),
    ],
    quiz: quiz([
      q("q1", bi("Who is 小张?", "Сяо Жан хэн бэ?"), [bi("小李's brother", "Сяо Лигийн ах"), bi("娜拉's teacher", "Нараагийн багш"), bi("小李's colleague", "Сяо Лигийн хамт ажиллагч")], 2),
      q("q2", bi("How long has 娜拉 studied Chinese there?", "Нараа тэнд хятад хэлийг хэр удаан сурч байна?"), [bi("One year", "Нэг жил"), bi("Two years", "Хоёр жил"), bi("Six months", "Зургаан сар")], 0),
      q("q3", bi("还差得远呢 is…", "还差得远呢 нь…"), [bi("a complaint about distance", "зайны тухай гомдол"), bi("a modest reply to a compliment", "магтаалд даруухан хариулт"), bi("a goodbye", "салах ёс")], 1),
    ]),
  },
);

/* ───────────── Module 10: Review and A2 assessment ───────────── */

const reviewGrammar = lesson(
  "review-grammar",
  bi("Review: grammar", "Давтлага: дүрэм"),
  bi("All the grammar of A2 in one place.", "A2-ын бүх дүрэм нэг дор."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Time, plans and ability", "Цаг, төлөвлөгөө, чадвар"),
        bi(
          "Past: verb + 了 (我买了一本书), 没 + verb (我没去), verb + 过 (我去过中国).\nFuture: 要 / 会 / 打算 + verb (明天会下雨, 我打算去北京). Wishes: 想 + verb (我想休息).\nCan: 会 skill (我会游泳), 能 able (我今天不能去), 可以 allowed (这儿可以拍照吗？).\nNow: 在 / 正在 … 呢 (他正在开会呢).",
          "Өнгөрсөн: үйл үг + 了 (我买了一本书), 没 + үйл үг (我没去), үйл үг + 过 (我去过中国).\nИрээдүй: 要 / 会 / 打算 + үйл үг (明天会下雨, 我打算去北京). Хүсэл: 想 + үйл үг (我想休息).\nЧадах: 会 сурсан чадвар (我会游泳), 能 боломж (我今天不能去), 可以 зөвшөөрөл (这儿可以拍照吗？).\nОдоо: 在 / 正在 … 呢 (他正在开会呢).",
        ),
      ),
      text(
        bi("Complements, comparisons and 把", "Нөхвөр, харьцуулалт, 把"),
        bi(
          "Degree: verb + 得 + adjective (他说得很好, 他足球踢得很好).\nResult: verb + 完 / 好 / 到 (我洗完了, 饭做好了, 我找到了).\nDuration: verb + 了 + time (我学了两年中文).\nComparison: A 比 B + adj (+ 一点儿 / 多了), A 没有 B + adj, 最 + adj.\n把: 把 + object + verb + more (请把护照给我).",
          "Зэрэг: үйл үг + 得 + тэмдэг нэр (他说得很好, 他足球踢得很好).\nҮр дүн: үйл үг + 完 / 好 / 到 (我洗完了, 饭做好了, 我找到了).\nҮргэлжлэх хугацаа: үйл үг + 了 + хугацаа (我学了两年中文).\nХарьцуулалт: A 比 B + тэмдэг нэр (+ 一点儿 / 多了), A 没有 B + тэмдэг нэр, 最 + тэмдэг нэр.\n把: 把 + тусагдахуун + үйл үг + нэмэлт (请把护照给我).",
        ),
      ),
      text(
        bi("Linking words and questions", "Холбох үг ба асуулт"),
        bi(
          "因为…所以… (because… so…), 虽然…但是… (although… but…), 先…然后… (first… then…).\nQuestion words: 怎么 how (怎么走？), 为什么 why, 多少 how many / how much (多少钱？), 几 how many (small numbers), 多长时间 how long, 怎么样 how about / how is it.",
          "因为…所以… (учир нь… тиймээс…), 虽然…但是… (хэдийгээр… гэхдээ…), 先…然后… (эхлээд… дараа нь…).\nАсуух үгс: 怎么 яаж (怎么走？), 为什么 яагаад, 多少 хэд, хэдий хэр (多少钱？), 几 хэд (бага тоо), 多长时间 хэр удаан, 怎么样 ямар вэ.",
        ),
      ),
    ],
    vocabulary: [
      w("了", "le", "(completed action / new situation)", "(дууссан үйл / шинэ байдал)"),
      w("过", "guo", "(experience)", "(туршлага)"),
      w("得", "de", "(degree complement)", "(зэргийн нөхвөр)"),
      w("比", "bǐ", "than", "-ээс"),
      w("把", "bǎ", "(object before verb)", "(тусагдахууныг урагшлуулна)"),
      w("正在", "zhèngzai", "in the middle of", "яг …-ж байна"),
      w("因为", "yīnwèi", "because", "учир нь"),
      w("虽然", "suīrán", "although", "хэдийгээр"),
    ],
    examples: [
      ex("因为下雨了，所以我们没去爬山。", "Yīnwèi xià yǔ le, suǒyǐ wǒmen méi qù pá shān.", "Бороо орсон учраас бид ууланд гараагүй."),
      ex("虽然中文很难，但是很有意思。", "Suīrán Zhōngwén hěn nán, dànshì hěn yǒu yìsi.", "Хятад хэл хэдийгээр хэцүү ч, их сонирхолтой."),
      ex("我把作业写完了。", "Wǒ bǎ zuòyè xiě wán le.", "Би даалгавраа бичиж дууслаа."),
      ex("她汉语说得比我好。", "Tā Hànyǔ shuō de bǐ wǒ hǎo.", "Тэр надаас илүү сайн хятадаар ярьдаг."),
      ex("我在北京住了三年了。", "Wǒ zài Běijīng zhù le sān nián le.", "Би Бээжинд гурван жил амьдарч байна."),
    ],
    quiz: quiz([
      q("q1", bi("Choose the correct sentence.", "Зөв өгүүлбэрийг сонго."), [bi("我学了中文两年。", "我学了中文两年。"), bi("我两年学了中文。", "我两年学了中文。"), bi("我学了两年中文。", "我学了两年中文。")], 2),
      q("q2", bi("“She speaks better than me” is…", "“Тэр надаас илүү сайн ярьдаг” нь…"), [bi("她说得比我好。", "她说得比我好。"), bi("她比我说得很好。", "她比我说得很好。"), bi("她说比我得好。", "她说比我得好。")], 0),
      q("q3", bi("Which pair means “although… but…”?", "“Хэдийгээр… гэхдээ…” аль хос вэ?"), [bi("因为…所以…", "因为…所以…"), bi("虽然…但是…", "虽然…但是…"), bi("先…然后…", "先…然后…")], 1),
      q("q4", bi("“I've found my keys” is…", "“Би түлхүүрээ оллоо” нь…"), [bi("我找钥匙了过。", "我找钥匙了过。"), bi("我在找钥匙。", "我在找钥匙。"), bi("我找到钥匙了。", "我找到钥匙了。")], 2),
    ]),
  },
);

const reviewVocab = lesson(
  "review-vocabulary",
  bi("Review: vocabulary and measure words", "Давтлага: үгсийн сан, тоо ширхэгийн үг"),
  bi("The key words of the level, grouped by topic.", "Түвшний гол үгс, сэдвээр нь."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Measure words", "Тоо ширхэгийн үгс"),
        bi(
          "个 general, 本 books, 杯 cups, 碗 bowls, 件 tops and coats, 条 trousers, skirts, scarves, 双 pairs (shoes, socks, chopsticks), 张 flat things (tickets, tables, beds, photos), 把 chairs and things with handles, 首 songs, 家 companies and shops, 次 times.",
          "个 ерөнхий, 本 ном, 杯 аяга (ундаа), 碗 аяга (хоол), 件 цамц, пальто, 条 өмд, юбка, ороолт, 双 хос (гутал, оймс, савх), 张 хавтгай зүйл (тасалбар, ширээ, ор, зураг), 把 сандал, бариултай зүйл, 首 дуу, 家 компани, дэлгүүр, 次 удаа.",
        ),
      ),
      text(
        bi("Topics of A2", "A2-ын сэдвүүд"),
        bi(
          "Shopping: 贵, 便宜, 试, 换, 刷卡, 扫码. Health: 疼, 感冒, 发烧, 药, 医院. Travel: 地铁, 高铁, 票, 往左拐, 酒店, 退房. Home: 客厅, 厨房, 洗碗, 房租. Work and study: 公司, 同事, 开会, 专业, 考试. Free time: 爱好, 爬山, 唱歌, 比赛. Celebrations: 春节, 生日, 礼物, 祝, 恭喜.",
          "Дэлгүүр: 贵, 便宜, 试, 换, 刷卡, 扫码. Эрүүл мэнд: 疼, 感冒, 发烧, 药, 医院. Аялал: 地铁, 高铁, 票, 往左拐, 酒店, 退房. Гэр: 客厅, 厨房, 洗碗, 房租. Ажил, сургууль: 公司, 同事, 开会, 专业, 考试. Чөлөөт цаг: 爱好, 爬山, 唱歌, 比赛. Баяр: 春节, 生日, 礼物, 祝, 恭喜.",
        ),
      ),
    ],
    vocabulary: [
      w("件", "jiàn", "(tops, coats)", "(цамц, пальто)"),
      w("条", "tiáo", "(trousers, skirts, scarves)", "(өмд, юбка, ороолт)"),
      w("双", "shuāng", "pair", "хос"),
      w("张", "zhāng", "(flat things)", "(хавтгай зүйл)"),
      w("杯", "bēi", "cup (of)", "аяга"),
      w("把", "bǎ", "(chairs, things with handles)", "(сандал, бариултай зүйл)"),
      w("首", "shǒu", "(songs)", "(дуу)"),
      w("家", "jiā", "(companies, shops)", "(компани, дэлгүүр)"),
    ],
    examples: [
      ex("我买了一件衬衫和一双鞋。", "Wǒ mǎi le yí jiàn chènshān hé yì shuāng xié.", "Би нэг цамц, нэг хос гутал авсан."),
      ex("请给我两张票。", "Qǐng gěi wǒ liǎng zhāng piào.", "Надад хоёр тасалбар өгөөч."),
      ex("我想喝一杯茶。", "Wǒ xiǎng hē yì bēi chá.", "Би нэг аяга цай уумаар байна."),
      ex("这首歌很好听。", "Zhè shǒu gē hěn hǎotīng.", "Энэ дуу их сонсголонтой."),
    ],
    quiz: quiz([
      q("q1", bi("一___裤子", "一___裤子"), [bi("件", "件"), bi("条", "条"), bi("张", "张")], 1),
      q("q2", bi("两___票", "两___票"), [bi("张", "张"), bi("双", "双"), bi("本", "本")], 0),
      q("q3", bi("Which word belongs to health?", "Аль үг эрүүл мэндийн сэдэвт хамаарах вэ?"), [bi("退房", "退房"), bi("刷卡", "刷卡"), bi("发烧", "发烧")], 2),
      q("q4", bi("一___鞋", "一___鞋"), [bi("件", "件"), bi("条", "条"), bi("双", "双")], 2),
    ]),
  },
);

const listening = lesson(
  "listening-practice",
  bi("Listening practice: short dialogues", "Сонсгол: богино яриа"),
  bi("Read (or listen to) two short dialogues and answer the questions.", "Хоёр богино яриаг уншиж (сонсож) асуултад хариулах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue 1: at the station", "Яриа 1: буудал дээр"),
        bi(
          "男：你好，我要两张去上海的票，明天上午的。\n女：明天上午九点有一班高铁，二等座五百五十三块一张。\n男：有没有早一点儿的？\n女：七点半还有一班，不过只有一等座了。\n男：那我要九点的吧。可以刷卡吗？\n女：可以。请把护照给我。",
          "男：你好，我要两张去上海的票，明天上午的。 (Сайн байна уу, маргааш үдээс өмнө Шанхай руу явах хоёр тасалбар авъя.)\n女：明天上午九点有一班高铁，二等座五百五十三块一张。 (Маргааш өглөө есөн цагт хурдны галт тэрэг байна, хоёрдугаар зэрэг нэг нь 553 юань.)\n男：有没有早一点儿的？ (Арай эрт нь байна уу?)\n女：七点半还有一班，不过只有一等座了。 (Долоо хагаст бас байгаа, гэхдээ зөвхөн нэгдүгээр зэрэг үлдсэн.)\n男：那我要九点的吧。可以刷卡吗？ (Тэгвэл есөн цагийнхыг авъя. Картаар болох уу?)\n女：可以。请把护照给我。 (Болно. Паспортаа өгнө үү.)",
        ),
      ),
      text(
        bi("Dialogue 2: on the phone", "Яриа 2: утсаар"),
        bi(
          "女：喂，你在做什么呢？\n男：我正在看足球比赛呢。怎么了？\n女：我有点儿不舒服，头疼，还发烧。\n男：你吃药了吗？\n女：还没吃。家里没有药了。\n男：别着急，我现在就去药店给你买。",
          "女：喂，你在做什么呢？ (Байна уу, чи юу хийж байна?)\n男：我正在看足球比赛呢。怎么了？ (Хөл бөмбөгийн тэмцээн үзэж байна. Юу болов?)\n女：我有点儿不舒服，头疼，还发烧。 (Миний бие жаахан тавгүй байна, толгой өвдөөд, бас халуурч байна.)\n男：你吃药了吗？ (Эм уусан уу?)\n女：还没吃。家里没有药了。 (Хараахан уугаагүй. Гэрт эм дуусчихсан.)\n男：别着急，我现在就去药店给你买。 (Бүү сандар, би одоо эмийн сан орж авчирч өгье.)",
        ),
      ),
      note(bi("When you listen, first catch the numbers, times and question words; you don't need every word.", "Сонсохдоо эхлээд тоо, цаг, асуух үгсийг барь; бүх үгийг ойлгох шаардлагагүй.")),
    ],
    vocabulary: [
      w("喂", "wéi", "hello (on the phone)", "байна уу (утсаар)"),
      w("上午", "shàngwǔ", "morning (before noon)", "үдээс өмнө"),
      w("不过", "búguò", "but, however", "гэхдээ"),
      w("一等座", "yīděngzuò", "first-class seat", "нэгдүгээр зэргийн суудал"),
      w("现在", "xiànzài", "now", "одоо"),
      w("家里", "jiā li", "at home", "гэртээ"),
    ],
    examples: [
      ex("我要两张去上海的票。", "Wǒ yào liǎng zhāng qù Shànghǎi de piào.", "Шанхай руу хоёр тасалбар авъя."),
      ex("有没有早一点儿的？", "Yǒu méiyǒu zǎo yìdiǎnr de?", "Арай эрт нь байна уу?"),
      ex("喂，你在做什么呢？", "Wéi, nǐ zài zuò shénme ne?", "Байна уу, чи юу хийж байна?"),
      ex("我现在就去药店给你买。", "Wǒ xiànzài jiù qù yàodiàn gěi nǐ mǎi.", "Би одоо эмийн сан орж авчирч өгье."),
    ],
    quiz: quiz([
      q("q1", bi("Dialogue 1: how many tickets does the man want?", "Яриа 1: эрэгтэй хэдэн тасалбар авах вэ?"), [bi("One", "Нэг"), bi("Two", "Хоёр"), bi("Three", "Гурав")], 1),
      q("q2", bi("Dialogue 1: which train does he choose?", "Яриа 1: аль галт тэргийг сонгосон бэ?"), [bi("7:30, first class", "7:30, нэгдүгээр зэрэг"), bi("9:30, second class", "9:30, хоёрдугаар зэрэг"), bi("9:00, second class", "9:00, хоёрдугаар зэрэг")], 2),
      q("q3", bi("Dialogue 2: what is the man doing?", "Яриа 2: эрэгтэй юу хийж байна?"), [bi("Watching a football match", "Хөл бөмбөгийн тэмцээн үзэж байна"), bi("Playing football", "Хөл бөмбөг тоглож байна"), bi("Buying medicine", "Эм авч байна")], 0),
      q("q4", bi("Dialogue 2: why hasn't the woman taken medicine?", "Яриа 2: эмэгтэй яагаад эм уугаагүй вэ?"), [bi("She doesn't like medicine", "Эмэнд дургүй"), bi("There's none left at home", "Гэрт эм дууссан"), bi("The doctor said no", "Эмч болохгүй гэсэн")], 1),
    ]),
  },
);

const reading = lesson(
  "reading-practice",
  bi("Reading practice: 我在北京的生活", "Уншлага: 我在北京的生活"),
  bi("Read a short text about life in Beijing and answer questions.", "Бээжин дэх амьдралын тухай богино бичвэр уншиж асуултад хариулах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Text", "Бичвэр"),
        bi(
          "我叫巴特，是蒙古人。我在北京住了两年了，现在在一家旅游公司工作。\n\n我每天早上七点起床，先跑步，然后吃早饭。我坐地铁上班，要四十分钟。公司离我家不太远，但是地铁上人很多。\n\n虽然工作很忙，但是我很喜欢。我常常带蒙古游客去长城和故宫。周末我有时候和朋友去爬山，有时候在家做饭。\n\n明年春节我打算回乌兰巴托，因为我很想我的家人。",
          "我叫巴特，是蒙古人。我在北京住了两年了，现在在一家旅游公司工作。 (Намайг Бат гэдэг, монгол хүн. Бээжинд хоёр жил амьдарч байна, одоо нэг аялал жуулчлалын компанид ажилладаг.)\n\n我每天早上七点起床，先跑步，然后吃早饭。我坐地铁上班，要四十分钟。公司离我家不太远，但是地铁上人很多。 (Би өдөр бүр өглөө долоон цагт босож, эхлээд гүйгээд, дараа нь өглөөний цай уудаг. Ажилдаа метрогоор явдаг, дөчин минут болдог. Компани гэрээс тийм ч хол биш, гэхдээ метронд хүн их.)\n\n虽然工作很忙，但是我很喜欢。我常常带蒙古游客去长城和故宫。周末我有时候和朋友去爬山，有时候在家做饭。 (Ажил хэдийгээр завгүй ч, би их дуртай. Монгол жуулчдыг Цагаан хэрэм, Хаадын ордон руу байнга дагуулдаг. Амралтын өдөр заримдаа найзуудтайгаа ууланд гардаг, заримдаа гэртээ хоол хийдэг.)\n\n明年春节我打算回乌兰巴托，因为我很想我的家人。 (Ирэх жилийн Хаврын баяраар Улаанбаатар буцахаар төлөвлөж байна, учир нь гэр бүлээ их санаж байна.)",
        ),
      ),
      note(bi("Read the questions first, then look for the answers in the text: numbers, times and linking words (虽然, 因为) are good signposts.", "Эхлээд асуултаа уншаад, дараа нь хариултыг бичвэрээс хай: тоо, цаг, холбох үгс (虽然, 因为) сайн чиглүүлэгч.")),
    ],
    vocabulary: [
      w("生活", "shēnghuó", "life", "амьдрал"),
      w("住", "zhù", "to live", "амьдрах"),
      w("旅游公司", "lǚyóu gōngsī", "travel company", "аялал жуулчлалын компани"),
      w("故宫", "Gùgōng", "the Forbidden City", "Хаадын ордон (Гүгун)"),
      w("家人", "jiārén", "family members", "гэр бүлийнхэн"),
      w("想", "xiǎng", "to miss", "санах"),
    ],
    examples: [
      ex("我在北京住了两年了。", "Wǒ zài Běijīng zhù le liǎng nián le.", "Би Бээжинд хоёр жил амьдарч байна."),
      ex("公司离我家不太远。", "Gōngsī lí wǒ jiā bú tài yuǎn.", "Компани гэрээс тийм ч хол биш."),
      ex("我很想我的家人。", "Wǒ hěn xiǎng wǒ de jiārén.", "Би гэр бүлээ их санаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("How long has 巴特 lived in Beijing?", "Бат Бээжинд хэр удаан амьдарч байна?"), [bi("One year", "Нэг жил"), bi("Four years", "Дөрвөн жил"), bi("Two years", "Хоёр жил")], 2),
      q("q2", bi("How does he get to work?", "Ажилдаа яаж явдаг вэ?"), [bi("By metro", "Метрогоор"), bi("By bus", "Автобусаар"), bi("On foot", "Явганаар")], 0),
      q("q3", bi("What does he do first in the morning?", "Өглөө эхлээд юу хийдэг вэ?"), [bi("Eats breakfast", "Өглөөний цай уудаг"), bi("Goes running", "Гүйдэг"), bi("Cooks", "Хоол хийдэг")], 1),
      q("q4", bi("Why will he go back to Ulaanbaatar?", "Яагаад Улаанбаатар буцах вэ?"), [bi("For work", "Ажлаар"), bi("He doesn't like Beijing", "Бээжинд дургүй"), bi("He misses his family", "Гэр бүлээ санаж байна")], 2),
    ]),
  },
);

const assessment = lesson(
  "a2-assessment",
  bi("A2 assessment", "A2 шалгалт"),
  bi("The final test of the level: ten questions on grammar, words and situations.", "Түвшний төгсгөлийн шалгалт: дүрэм, үг, нөхцөл байдлын арван асуулт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Before you start", "Эхлэхийн өмнө"),
        bi(
          "Ten questions cover the whole level: the past and the future, can and may, comparisons, 得, result complements, 把, measure words, linking words and everyday situations. You need 70% to pass. Take your time, and review the lessons for any question you get wrong.",
          "Арван асуулт бүх түвшнийг хамарна: өнгөрсөн ба ирээдүй цаг, чадах ба болох, харьцуулалт, 得, үр дүнгийн нөхвөр, 把, тоо ширхэгийн үг, холбох үг, өдөр тутмын нөхцөл байдал. Тэнцэхийн тулд 70% авах хэрэгтэй. Яаралгүй хийж, буруу хариулсан асуултынхаа хичээлийг давтаарай.",
        ),
      ),
    ],
    quiz: quiz(
      [
        q("q1", bi("“I didn't go yesterday” is…", "“Би өчигдөр яваагүй” нь…"), [bi("我昨天不去了。", "我昨天不去了。"), bi("我昨天没去。", "我昨天没去。"), bi("我昨天没去了。", "我昨天没去了。")], 1),
        q("q2", bi("“It will rain tomorrow” (prediction) is…", "“Маргааш бороо орох байх” нь…"), [bi("明天会下雨。", "明天会下雨。"), bi("明天下雨了。", "明天下雨了。"), bi("明天下过雨。", "明天下过雨。")], 0),
        q("q3", bi("Asking permission: “Can I sit here?”", "Зөвшөөрөл асуух: “Энд сууж болох уу?”"), [bi("我会坐这儿吗？", "我会坐这儿吗？"), bi("我坐过这儿吗？", "我坐过这儿吗？"), bi("我可以坐这儿吗？", "我可以坐这儿吗？")], 2),
        q("q4", bi("Which comparison is correct?", "Аль харьцуулалт зөв бэ?"), [bi("我比他很高。", "我比他很高。"), bi("我比他高一点儿。", "我比他高一点儿。"), bi("我高比他。", "我高比他。")], 1),
        q("q5", bi("“He plays basketball well” is…", "“Тэр сагсан бөмбөг сайн тоглодог” нь…"), [bi("他篮球打得很好。", "他篮球打得很好。"), bi("他打得篮球很好。", "他打得篮球很好。"), bi("他很好打篮球得。", "他很好打篮球得。")], 0),
        q("q6", bi("一___票 (a ticket)", "一___票 (нэг тасалбар)"), [bi("件", "件"), bi("条", "条"), bi("张", "张"), bi("双", "双")], 2),
        q("q7", bi("“Please give me your passport” is…", "“Паспортаа надад өгнө үү” нь…"), [bi("请把给我护照。", "请把给我护照。"), bi("请护照把给我。", "请护照把给我。"), bi("请给把护照我。", "请给把护照我。"), bi("请把护照给我。", "请把护照给我。")], 3),
        q("q8", bi("“I've been studying Chinese for two years (and still am)” is…", "“Би хятад хэлийг хоёр жил сурч байна (одоо ч)” нь…"), [bi("我两年学中文了。", "我两年学中文了。"), bi("我学了两年中文了。", "我学了两年中文了。"), bi("我学中文两年过。", "我学中文两年过。")], 1),
        q("q9", bi("Complete: ___我感冒了，___今天没去上班。", "Нөхөх: ___我感冒了，___今天没去上班。"), [bi("虽然…但是…", "虽然…但是…"), bi("先…然后…", "先…然后…"), bi("因为…所以…", "因为…所以…")], 2),
        q("q10", bi("You want to know how to get to the station. You ask…", "Буудал руу яаж явахыг асуух гэвэл…"), [bi("请问，火车站怎么走？", "请问，火车站怎么走？"), bi("请问，火车站多少钱？", "请问，火车站多少钱？"), bi("请问，火车站为什么？", "请问，火车站为什么？"), bi("请问，火车站几点？", "请问，火车站几点？")], 0),
      ],
      70,
    ),
  },
);

export const chineseA2Part3: Module[] = [
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутам"), bi("Rooms, chores with 完 / 好 / 到 and 把, routines, renting and being a guest.", "Өрөө, 完 / 好 / 到 ба 把-тэй гэрийн ажил, өдрийн дэглэм, түрээс, зочлох ёс."), [myHome, housework, routine, renting, visiting]),
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, 正在…呢 at work, duration (学了两年), experience and an interview.", "Мэргэжил, ажил дээрх 正在…呢, үргэлжлэх хугацаа (学了两年), туршлага, ярилцлага."), [jobs, atWork, studying, haveYouEver, interview]),
  mod(8, "free-time", bi("Free time and hobbies", "Чөлөөт цаг, хобби"), bi("Hobbies, sport and 得, opinions with 虽然…但是…, and how often.", "Хобби, спорт ба 得, 虽然…但是…-тэй санал бодол, давтамж."), [hobbies, sport, filmsMusic, howOften, freeEvening]),
  mod(9, "celebrations-and-traditions", bi("Celebrations and traditions", "Баяр ёслол, уламжлал"), bi("Chinese festivals, birthday wishes, invitations and festive food.", "Хятадын баярууд, төрсөн өдрийн ерөөл, урилга, баярын хоол."), [holidays, birthdays, invitations, festiveFood, party]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the level and take the A2 assessment.", "Түвшнээ давтаж, A2 шалгалт өгөх."), [reviewGrammar, reviewVocab, listening, reading, assessment]),
];
