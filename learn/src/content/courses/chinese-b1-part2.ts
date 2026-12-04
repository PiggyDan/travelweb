import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Chinese (Mandarin) — B1, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a Chinese teacher. Reading = pinyin. */

const mod = (slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number: 0, title, summary, lessons });

/* ───────────── Module 6: Media and technology ───────────── */

const resultComplements = lesson(
  "result-complements-wan-dao-hao-dong",
  bi("Result complements: 完, 到, 好, 懂", "Үр дүнгийн нэмэлт: 完, 到, 好, 懂"),
  bi("Add a result to the verb: finished, achieved, ready, understood.", "Үйл үгэнд үр дүнг нэмэх: дууссан, олсон, бэлэн болсон, ойлгосон."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verb + result", "Үйл үг + үр дүн"),
        bi(
          "A result complement comes straight after the verb and tells you how the action turned out. The most useful ones:\n\n完 (finished): 吃完, 做完, 写完 — 作业我已经做完了 (I've finished my homework).\n到 (reached, got it): 找到, 买到, 看到 — 我找到手机了 (I found my phone).\n好 (done properly, ready): 准备好, 做好, 写好 — 饭做好了 (The meal is ready).\n懂 (understood): 听懂, 看懂 — 我看懂了 (I understood it).\n见 (perceived): 看见, 听见 — 我听见有人说话 (I heard someone talking).\n错 (wrongly): 写错, 说错, 听错.",
          "Үр дүнгийн нэмэлт нь үйл үгийн шууд ард орж, үйл хэрхэн дууссаныг хэлнэ. Хамгийн хэрэгтэй нь:\n\n完 (дууссан): 吃完, 做完, 写完 — 作业我已经做完了 (Гэрийн даалгавраа хийж дуусгасан).\n到 (хүрсэн, олсон): 找到, 买到, 看到 — 我找到手机了 (Утсаа олсон).\n好 (сайн хийсэн, бэлэн): 准备好, 做好, 写好 — 饭做好了 (Хоол бэлэн боллоо).\n懂 (ойлгосон): 听懂, 看懂 — 我看懂了 (Би ойлгосон).\n见 (мэдэрсэн): 看见, 听见 — 我听见有人说话 (Хэн нэгэн ярихыг сонссон).\n错 (андуурч): 写错, 说错, 听错.",
        ),
      ),
      text(
        bi("Negatives and questions", "Үгүйсгэл ба асуулт"),
        bi(
          "Use 没(有), not 不, to say the result did not happen: 我没听懂 (I didn't understand), 我还没吃完 (I haven't finished eating yet). Ask with 了吗 or 没有: 你看完了吗？ / 你看完没有？ Compare with a potential complement: 我没听懂 (I didn't understand — it already happened), 我听不懂 (I can't understand — in general).",
          "Үр дүн гараагүй гэж хэлэхдээ 不 биш 没(有) хэрэглэнэ: 我没听懂 (Би ойлгоогүй), 我还没吃完 (Би идэж дуусаагүй байна). Асуухдаа 了吗 эсвэл 没有: 你看完了吗？ / 你看完没有？ Чадамжийн нэмэлттэй харьцуул: 我没听懂 (Би ойлгоогүй, болоод өнгөрсөн), 我听不懂 (Би ойлгож чадахгүй, ерөнхийд нь).",
        ),
      ),
      note(bi("The result word is part of the verb: the object and 了 come after it — 我写完了作业 or 作业我写完了.", "Үр дүнгийн үг нь үйл үгийн нэг хэсэг: тусагдахуун ба 了 түүний ард ирнэ — 我写完了作业 эсвэл 作业我写完了.")),
    ],
    vocabulary: [
      w("做完", "zuòwán", "to finish doing", "хийж дуусгах"),
      w("找到", "zhǎodào", "to find", "олох"),
      w("买到", "mǎidào", "to manage to buy", "худалдаж авч чадах"),
      w("准备好", "zhǔnbèi hǎo", "to get ready", "бэлтгэж дуусгах"),
      w("听懂", "tīngdǒng", "to understand (by listening)", "сонсоод ойлгох"),
      w("看见", "kànjiàn", "to see, catch sight of", "харах, олж харах"),
      w("写错", "xiěcuò", "to write wrongly", "буруу бичих"),
      w("作业", "zuòyè", "homework", "гэрийн даалгавар"),
    ],
    examples: [
      ex("作业我已经做完了。", "Zuòyè wǒ yǐjīng zuòwán le.", "Гэрийн даалгавраа аль хэдийн хийж дууссан."),
      ex("你看到我的手机了吗？", "Nǐ kàndào wǒ de shǒujī le ma?", "Чи миний утсыг харсан уу?"),
      ex("他说得太快，我没听懂。", "Tā shuō de tài kuài, wǒ méi tīngdǒng.", "Тэр хэтэрхий хурдан ярьсан болохоор би ойлгоогүй."),
      ex("对不起，我写错了一个字。", "Duìbuqǐ, wǒ xiěcuò le yí ge zì.", "Уучлаарай, би нэг үсгийг буруу бичсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“I haven't finished eating yet” is…", "“Би хараахан идэж дуусаагүй байна” нь…"), [bi("我不吃完。", "我不吃完。"), bi("我还没吃完。", "我还没吃完。"), bi("我没吃了完。", "我没吃了完。")], 1),
      q("q2", bi("Which complement means “understood”?", "Аль нэмэлт “ойлгосон” гэсэн утгатай вэ?"), [bi("好", "好"), bi("完", "完"), bi("到", "到"), bi("懂", "懂")], 3),
      q("q3", bi("“I found my keys” is…", "“Би түлхүүрээ олсон” нь…"), [bi("我找到钥匙了。", "我找到钥匙了。"), bi("我找完钥匙了。", "我找完钥匙了。"), bi("我找懂钥匙了。", "我找懂钥匙了。")], 0),
    ]),
  },
);

const degreeComplement = lesson(
  "degree-complement-de",
  bi("Degree complement with 得", "得-тэй зэргийн нэмэлт"),
  bi("Say how well, how fast or how much someone does something.", "Хэн нэгэн ямар сайн, хэр хурдан хийж байгааг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verb + 得 + adjective", "Үйл үг + 得 + тэмдэг нэр"),
        bi(
          "To describe the manner or quality of an action, add 得 after the verb, then an adjective (usually with 很): 他说得很好 (He speaks very well). 她跑得很快 (She runs fast). 你写得太小了 (You write too small).\n\nWhen the verb has an object, repeat the verb: 他说中文说得很好, or move the object to the front: 他中文说得很好 (He speaks Chinese very well). Don't put the object between 说 and 得.",
          "Үйлийн арга, чанарыг тодорхойлохдоо үйл үгийн ард 得, дараа нь тэмдэг нэр (ихэвчлэн 很-тэй) тавина: 他说得很好 (Тэр маш сайн ярьдаг). 她跑得很快 (Тэр хурдан гүйдэг). 你写得太小了 (Чи хэтэрхий жижиг бичжээ).\n\nҮйл үг тусагдахуунтай бол үйл үгийг давтана: 他说中文说得很好, эсвэл тусагдахууныг урд нь гаргана: 他中文说得很好 (Тэр хятадаар маш сайн ярьдаг). 说 ба 得-ын дунд тусагдахуун оруулж болохгүй.",
        ),
      ),
      text(
        bi("Negative and questions", "Үгүйсгэл ба асуулт"),
        bi(
          "Negate the adjective, not the verb: 他说得不太好 (He doesn't speak very well). Ask: 他说得怎么样？ or 他说得好不好？ Add 多 to ask “how much” in comments: 你唱得真好听！ With 得 you can also describe a result or a feeling: 他高兴得跳起来了 (He was so happy he jumped up), 我累得不想说话 (I'm so tired I don't want to speak).",
          "Үйл үгийг биш, тэмдэг нэрийг үгүйсгэнэ: 他说得不太好 (Тэр ярихдаа тийм ч сайн биш). Асуулт: 他说得怎么样？ эсвэл 他说得好不好？ 得-ийг үр дүн, мэдрэмж илэрхийлэхэд ч хэрэглэнэ: 他高兴得跳起来了 (Тэр баярлаж үсэрчихлээ), 我累得不想说话 (Би ядарсандаа ярихыг ч хүсэхгүй байна).",
        ),
      ),
    ],
    vocabulary: [
      w("跳舞", "tiàowǔ", "to dance", "бүжиглэх"),
      w("唱歌", "chànggē", "to sing", "дуулах"),
      w("开车", "kāichē", "to drive", "машин жолоодох"),
      w("做饭", "zuòfàn", "to cook", "хоол хийх"),
      w("好听", "hǎotīng", "pleasant to hear", "сонсоход таатай"),
      w("清楚", "qīngchu", "clear", "тод, ойлгомжтой"),
      w("慢", "màn", "slow", "удаан"),
      w("认真", "rènzhēn", "serious, careful", "ноцтой, анхааралтай"),
    ],
    examples: [
      ex("她唱歌唱得很好听。", "Tā chànggē chàng de hěn hǎotīng.", "Тэр маш сайхан дуулдаг."),
      ex("你车开得太快了，慢一点儿！", "Nǐ chē kāi de tài kuài le, màn yìdiǎnr!", "Чи машинаа хэтэрхий хурдан жолооддог, удаанаарай!"),
      ex("我汉字写得不太好。", "Wǒ Hànzì xiě de bú tài hǎo.", "Би хятад иероглифээ тийм ч сайн бичдэггүй."),
      ex("他做饭做得怎么样？", "Tā zuòfàn zuò de zěnmeyàng?", "Тэр хоол хэр сайн хийдэг вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("“He dances very well” is…", "“Тэр маш сайн бүжиглэдэг” нь…"), [bi("他跳舞得很好。", "他跳舞得很好。"), bi("他跳得舞很好。", "他跳得舞很好。"), bi("他跳舞跳得很好。", "他跳舞跳得很好。")], 2),
      q("q2", bi("Where does 不 go?", "不 хаана орох вэ?"), [bi("他说得不好。", "他说得不好。"), bi("他不说得好。", "他不说得好。"), bi("他说不得好。", "他说不得好。")], 0),
      q("q3", bi("我累得不想说话 means…", "我累得不想说话 гэдэг нь…"), [bi("I don't want to talk to you", "Би чамтай ярихыг хүсэхгүй байна"), bi("I'm so tired I don't want to talk", "Би ядарсандаа ярихыг ч хүсэхгүй байна"), bi("I'm not tired", "Би ядраагүй")], 1),
    ]),
  },
);

const biComparison = lesson(
  "bi-comparisons",
  bi("比 comparisons: 比, 没有, 一样", "比-тэй харьцуулалт: 比, 没有, 一样"),
  bi("Compare phones, prices, people and places in different ways.", "Утас, үнэ, хүн, газрыг янз бүрээр харьцуулах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("A 比 B + adjective", "A 比 B + тэмдэг нэр"),
        bi(
          "A 比 B + adjective means “A is more … than B”: 这个手机比那个贵 (This phone is more expensive than that one). Do not use 很 or 非常 after 比. To strengthen, use 更 or 还 (even more), or add a difference after the adjective: 这个比那个贵一百块 (…100 yuan more expensive). 他比我高五厘米 (He's 5 cm taller than me). 一点儿 and 多了 mean “a little” and “much”: 便宜一点儿, 好多了.\n\nWith verbs and 得: 他跑得比我快 (He runs faster than me). With 多/少: 他比我多吃了一碗 (He ate one more bowl than me).",
          "A 比 B + тэмдэг нэр нь “A нь B-ээс … ” гэсэн утгатай: 这个手机比那个贵 (Энэ утас тэр утснаас үнэтэй). 比-ийн дараа 很, 非常 хэрэглэж болохгүй. Хүчтэй болгохдоо 更 эсвэл 还 (бүр), эсвэл тэмдэг нэрийн ард зөрүүг нэмнэ: 这个比那个贵一百块 (100 юанаар үнэтэй). 他比我高五厘米 (Тэр надаас 5 см өндөр). 一点儿 (бага зэрэг), 多了 (хавьгүй): 便宜一点儿, 好多了.\n\nҮйл үг ба 得-тэй: 他跑得比我快 (Тэр надаас хурдан гүйдэг). 多/少-тэй: 他比我多吃了一碗 (Тэр надаас нэг аяга илүү идсэн).",
        ),
      ),
      text(
        bi("Negative and “the same”", "Үгүйсгэл ба “адил”"),
        bi(
          "Do not say 不比 for “less than”. Use 没有: 这个手机没有那个贵 (This phone isn't as expensive as that one). Add 那么/这么 for a natural tone: 今天没有昨天那么冷 (Today isn't as cold as yesterday). Same: A 跟/和 B 一样 + adjective: 这两个手机一样大 / 这个跟那个一样好 (This is as good as that). 不一样 means “different”. 差不多 = about the same.",
          "“Бага” гэж хэлэхдээ 不比 хэрэглэхгүй, 没有 хэрэглэнэ: 这个手机没有那个贵 (Энэ утас тэр шиг үнэтэй биш). Байгалийн өнгө аяс өгөхөд 那么/这么 нэмнэ: 今天没有昨天那么冷 (Өнөөдөр өчигдрийн шиг хүйтэн биш). Адил: A 跟/和 B 一样 + тэмдэг нэр: 这两个手机一样大 / 这个跟那个一样好 (Энэ нь тэр шиг сайн). 不一样 нь “өөр”. 差不多 = ойролцоо адил.",
        ),
      ),
      note(bi("不比 exists but means something else (“not more than”, often an argument): 他不比我高 = He's no taller than me.", "不比 гэж бий боловч өөр утгатай (“-аас илүү биш”, маргаанд): 他不比我高 = Тэр надаас өндөр биш.")),
    ],
    vocabulary: [
      w("比", "bǐ", "than, compared with", "-аас, харьцуулбал"),
      w("更", "gèng", "even more", "бүр илүү"),
      w("没有", "méiyǒu", "not as… as", "-тай адил биш"),
      w("一样", "yíyàng", "the same", "адилхан"),
      w("差不多", "chàbuduō", "about the same", "ойролцоо"),
      w("厘米", "límǐ", "centimetre", "сантиметр"),
      w("便宜", "piányi", "cheap", "хямд"),
      w("功能", "gōngnéng", "function, feature", "функц, боломж"),
    ],
    examples: [
      ex("这个手机比那个便宜两百块。", "Zhège shǒujī bǐ nàge piányi liǎng bǎi kuài.", "Энэ утас тэр утснаас хоёр зуун юаниар хямд."),
      ex("今天没有昨天那么冷。", "Jīntiān méiyǒu zuótiān nàme lěng.", "Өнөөдөр өчигдрийн шиг хүйтэн биш."),
      ex("新手机的功能比旧的更多。", "Xīn shǒujī de gōngnéng bǐ jiù de gèng duō.", "Шинэ утасны боломж хуучнаасаа бүр их."),
      ex("这两个电脑差不多一样大。", "Zhè liǎng ge diànnǎo chàbuduō yíyàng dà.", "Эдгээр хоёр компьютер ойролцоогоор ижил хэмжээтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("他比我很高。", "他比我很高。"), bi("他比我高。", "他比我高。"), bi("他很比我高。", "他很比我高。")], 1),
      q("q2", bi("“Today is not as hot as yesterday” is…", "“Өнөөдөр өчигдрийн шиг халуун биш” нь…"), [bi("今天没有昨天那么热。", "今天没有昨天那么热。"), bi("今天不比昨天那么热。", "今天不比昨天那么热。"), bi("今天比昨天没热。", "今天比昨天没热。")], 0),
      q("q3", bi("这个跟那个一样好 means…", "这个跟那个一样好 гэдэг нь…"), [bi("This is better than that", "Энэ нь тэрнээс дээр"), bi("This is worse than that", "Энэ нь тэрнээс муу"), bi("This is as good as that", "Энэ нь тэр шиг сайн")], 2),
      q("q4", bi("He is 3 cm taller than me.", "Тэр надаас 3 см өндөр."), [bi("他比我高三厘米。", "他比我高三厘米。"), bi("他比我三厘米高。", "他比我三厘米高。"), bi("他高比我三厘米。", "他高比我三厘米。")], 0),
    ]),
  },
);

const suiran = lesson(
  "suiran-danshi",
  bi("虽然…但是…: although…, still…", "虽然…但是…: …ч гэсэн …"),
  bi("Admit one fact and then give the contrast.", "Нэг баримтыг хүлээн зөвшөөрч, эсрэг талыг хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Both words in Chinese", "Хоёр үг хоёулаа хэрэглэгдэнэ"),
        bi(
          "English uses “although … but”, never both together. Chinese uses both: 虽然手机很方便，但是看太久对眼睛不好 (Although phones are convenient, looking too long is bad for the eyes). The second part can begin with 但是, 可是 or 不过 (a softer “however”). You may drop 虽然 and keep 但是: 手机很方便，但是看太久对眼睛不好.\n\nIf the subject is the same, put it before 虽然; if the subjects differ, put each after its word: 虽然我很累，但是我很高兴. 虽然天气不好，但是我们还是去了 (Although the weather was bad, we went anyway — 还是 adds “still”).",
          "Англи хэлэнд “although” ба “but”-ыг хамт хэрэглэдэггүй. Хятад хэлэнд хоёуланг нь хэрэглэнэ: 虽然手机很方便，但是看太久对眼睛不好 (Утас тохиромжтой ч удаан харах нь нүдэнд муу). Хоёр дахь хэсгийг 但是, 可是 эсвэл 不过 (зөөлөн “гэхдээ”) гэж эхлүүлнэ. 虽然-г орхиж, 但是-г үлдээж болно: 手机很方便，但是看太久对眼睛不好.\n\nЭзэн нэг бол 虽然-ийн өмнө, өөр бол үг бүрийн ард тавина: 虽然我很累，但是我很高兴. 虽然天气不好，但是我们还是去了 (Цаг агаар муу байсан ч бид явсан; 还是 нь “ямартай ч” гэсэн утга нэмнэ).",
        ),
      ),
      note(bi("Never drop 但是/可是 when you use 虽然: 虽然…，我…is an unfinished sentence to a Chinese ear.", "虽然 хэрэглэвэл 但是/可是-г орхиж болохгүй: 虽然…，我… гэвэл хятад хүний чихэнд дутуу өгүүлбэр.")),
    ],
    vocabulary: [
      w("虽然", "suīrán", "although", "…ч гэсэн"),
      w("但是", "dànshì", "but", "гэвч"),
      w("可是", "kěshì", "but", "харин, гэвч"),
      w("不过", "búguò", "however", "гэхдээ"),
      w("方便", "fāngbiàn", "convenient", "тохиромжтой"),
      w("信息", "xìnxī", "information", "мэдээлэл"),
      w("新闻", "xīnwén", "news", "мэдээ"),
      w("网络", "wǎngluò", "internet, network", "интернет, сүлжээ"),
    ],
    examples: [
      ex("虽然网上的信息很多，但是不都是真的。", "Suīrán wǎng shàng de xìnxī hěn duō, dànshì bù dōu shì zhēn de.", "Интернэтийн мэдээлэл олон ч бүгд үнэн биш."),
      ex("虽然他很忙，可是每天都看新闻。", "Suīrán tā hěn máng, kěshì měi tiān dōu kàn xīnwén.", "Тэр маш завгүй ч өдөр бүр мэдээ үздэг."),
      ex("手机很方便，不过我还是喜欢看纸书。", "Shǒujī hěn fāngbiàn, búguò wǒ háishi xǐhuan kàn zhǐ shū.", "Утас тохиромжтой ч гэсэн би цаасан ном унших дуртай."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is natural Chinese?", "Аль өгүүлбэр байгалийн хятад хэл вэ?"), [bi("虽然很累，我很高兴。", "虽然很累，我很高兴。"), bi("虽然很累，但是我很高兴。", "虽然很累，但是我很高兴。"), bi("但是虽然很累，我很高兴。", "但是虽然很累，我很高兴。")], 1),
      q("q2", bi("A softer word for “however” is…", "“Гэхдээ” гэсэн зөөлөн үг нь…"), [bi("不过", "不过"), bi("所以", "所以"), bi("因为", "因为")], 0),
      q("q3", bi("Which can replace 但是?", "Аль нь 但是-г орлож чадах вэ?"), [bi("然后", "然后"), bi("如果", "如果"), bi("可是", "可是")], 2),
    ]),
  },
);

const shoppingDialogue = lesson(
  "buying-a-phone-online",
  bi("Dialogue: buying a phone online", "Харилцан яриа: онлайнаар утас авах"),
  bi("Use comparisons, result complements and 虽然…但是 in a real shopping chat.", "Жинхэнэ худалдааны ярианд харьцуулалт, үр дүнгийн нэмэлт, 虽然…但是-г хэрэглэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue: choosing a phone", "Харилцан яриа: утас сонгох"),
        bi(
          "A：你在看什么？ (What are you looking at?)\nB：我想网购一个新手机。这个比那个便宜，但是质量没有那个好。\nA：你看评价了吗？ (Did you read the reviews?)\nB：看了。虽然这个牌子有点儿贵，但是大家都说拍照拍得很清楚。\nA：那就买这个吧。你付款了没有？\nB：还没付完，系统说我的银行卡有问题。\nA：别着急，换一张卡试试。快递三天就能收到。\nB：好的，我要是买到了，就给你看。",
          "A：你在看什么？ (Чи юу харж байна?)\nB：我想网购一个新手机。这个比那个便宜，但是质量没有那个好。 (Би шинэ утас онлайнаар авмаар байна. Энэ нь тэрнээс хямд ч чанар нь тэр шиг сайн биш.)\nA：你看评价了吗？ (Сэтгэгдлийг нь үзсэн үү?)\nB：看了。虽然这个牌子有点儿贵，但是大家都说拍照拍得很清楚。 (Үзсэн. Энэ брэнд жаахан үнэтэй ч зураг маш тод авдаг гэж бүгд хэлдэг.)\nA：那就买这个吧。你付款了没有？ (Тэгвэл үүнийг ав. Төлсөн үү?)\nB：还没付完，系统说我的银行卡有问题。 (Төлж дуусаагүй, системд миний картад асуудал байна гэнэ.)\nA：别着急，换一张卡试试。快递三天就能收到。 (Бүү түгш, өөр карт оролд. Хүргэлт гурван өдрийн дотор очино.)\nB：好的，我要是买到了，就给你看。 (За, аваад чамд үзүүлье.)",
        ),
      ),
      note(bi("Watch for 比…便宜 / 没有…好 (comparison), 付完 / 买到 (result complements), 虽然…但是 (contrast) and 拍得很清楚 (degree complement).", "Анхаарах: 比…便宜 / 没有…好 (харьцуулалт), 付完 / 买到 (үр дүн), 虽然…但是 (эсрэг), 拍得很清楚 (зэргийн нэмэлт).")),
    ],
    vocabulary: [
      w("网购", "wǎnggòu", "to shop online", "онлайнаар худалдан авалт хийх"),
      w("价格", "jiàgé", "price", "үнэ"),
      w("质量", "zhìliàng", "quality", "чанар"),
      w("评价", "píngjià", "review, evaluation", "сэтгэгдэл, үнэлгээ"),
      w("付款", "fùkuǎn", "to pay", "төлбөр төлөх"),
      w("快递", "kuàidì", "courier, express delivery", "шуурхай хүргэлт"),
      w("退货", "tuìhuò", "to return goods", "бараа буцаах"),
      w("牌子", "páizi", "brand", "брэнд"),
    ],
    examples: [
      ex("这个比那个便宜，但是质量没有那个好。", "Zhège bǐ nàge piányi, dànshì zhìliàng méiyǒu nàge hǎo.", "Энэ нь тэрнээс хямд ч чанар нь тэр шиг сайн биш."),
      ex("你看评价了吗？", "Nǐ kàn píngjià le ma?", "Чи сэтгэгдлийг нь үзсэн үү?"),
      ex("我还没付完款。", "Wǒ hái méi fùwán kuǎn.", "Би төлбөрөө хараахан төлж дуусаагүй."),
      ex("如果不喜欢，七天内可以退货。", "Rúguǒ bù xǐhuan, qī tiān nèi kěyǐ tuìhuò.", "Таалагдахгүй бол долоо хоногийн дотор буцааж болно."),
    ],
    quiz: quiz([
      q("q1", bi("B says the phone is… than the other one.", "B энэ утас нөгөөгөөсөө…гэж хэлсэн."), [bi("more expensive", "илүү үнэтэй"), bi("cheaper", "илүү хямд"), bi("the same price", "ижил үнэтэй")], 1),
      q("q2", bi("What problem does B have when paying?", "B төлөхдөө ямар асуудалтай болсон бэ?"), [bi("The bank card has a problem", "Банкны картад асуудал гарсан"), bi("The phone is out of stock", "Утас дууссан"), bi("The courier is late", "Хүргэлт хоцорсон")], 0),
      q("q3", bi("“I haven't finished paying” is…", "“Би төлж дуусаагүй” нь…"), [bi("我不付完。", "我不付完。"), bi("我付完不了。", "我付完不了。"), bi("我还没付完。", "我还没付完。")], 2),
    ]),
  },
);

/* ───────────── Module 7: Education ───────────── */

const yinwei = lesson(
  "yinwei-suoyi",
  bi("因为…所以…: giving reasons", "因为…所以…: шалтгаан хэлэх"),
  bi("Explain why something happened and what followed.", "Яагаад ийм болсон, дараа нь юу болсныг тайлбарлах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Cause and result", "Шалтгаан ба үр дагавар"),
        bi(
          "因为 (because) introduces the reason and 所以 (so) introduces the result: 因为我努力学习，所以考试考得很好 (Because I studied hard, I did well in the exam). Unlike English, Chinese often uses both. You can drop either one: 因为下雨，我们没去 / 下雨了，所以我们没去.\n\nAnswer 为什么 with 因为 alone: 你为什么迟到？ — 因为路上堵车。 (Why were you late? — Because of the traffic.) 由于 is the written “owing to”: 由于天气原因，航班取消了.",
          "因为 (учир нь) шалтгааныг, 所以 (тиймээс) үр дагаврыг эхлүүлнэ: 因为我努力学习，所以考试考得很好 (Би хичээнгүйлэн сурсан тул шалгалтаа сайн өгсөн). Англиар ялгаатай нь хятад хэлэнд хоёуланг нь ихэвчлэн хэрэглэнэ. Аль нэгийг нь орхиж болно: 因为下雨，我们没去 / 下雨了，所以我们没去.\n\n为什么-д 因为-аар дангаар хариулна: 你为什么迟到？ — 因为路上堵车。 (Чи яагаад хоцорсон бэ? — Замд түгжрэл байсан.) 由于 нь бичгийн хэлний “-аас шалтгаалан”: 由于天气原因，航班取消了.",
        ),
      ),
      note(bi("Don't combine 因为 with 但是 or 虽然 with 所以: the pairs are 因为…所以 and 虽然…但是.", "因为-г 但是-тэй, 虽然-г 所以-той хослуулж болохгүй: хос нь 因为…所以, 虽然…但是.")),
    ],
    vocabulary: [
      w("因为", "yīnwèi", "because", "учир нь"),
      w("所以", "suǒyǐ", "so, therefore", "тиймээс"),
      w("由于", "yóuyú", "owing to", "-аас шалтгаалан"),
      w("原因", "yuányīn", "reason", "шалтгаан"),
      w("考试", "kǎoshì", "exam", "шалгалт"),
      w("成绩", "chéngjì", "grades, results", "дүн, амжилт"),
      w("努力", "nǔlì", "to work hard", "хичээх"),
      w("迟到", "chídào", "to be late", "хоцрох"),
    ],
    examples: [
      ex("因为我努力学习，所以考试考得很好。", "Yīnwèi wǒ nǔlì xuéxí, suǒyǐ kǎoshì kǎo de hěn hǎo.", "Би хичээнгүйлэн сурсан болохоор шалгалтаа сайн өгсөн."),
      ex("你为什么迟到了？——因为路上堵车。", "Nǐ wèishénme chídào le? —Yīnwèi lù shàng dǔchē.", "Чи яагаад хоцорсон бэ? — Замд түгжрэл байсан."),
      ex("由于天气原因，航班取消了。", "Yóuyú tiānqì yuányīn, hángbān qǔxiāo le.", "Цаг агаарын улмаас нислэг цуцлагдсан."),
    ],
    quiz: quiz([
      q("q1", bi("Which pair is correct?", "Аль хос зөв бэ?"), [bi("因为…但是", "因为…但是"), bi("因为…所以", "因为…所以"), bi("虽然…所以", "虽然…所以")], 1),
      q("q2", bi("You can answer 为什么 with…", "为什么-д…гэж хариулж болно."), [bi("所以…", "所以…"), bi("虽然…", "虽然…"), bi("因为…", "因为…")], 2),
      q("q3", bi("由于 is mostly…", "由于 голдуу…"), [bi("written, formal", "бичгийн, албан"), bi("slang", "хэлц, ярианы"), bi("a question word", "асуух үг")], 0),
    ]),
  },
);

const baGeiCheng = lesson(
  "ba-gei-cheng",
  bi("把 with 给, 成 and 作", "把 + 给, 成, 作"),
  bi("Hand over, translate, turn into: more patterns with 把.", "Гардуулах, орчуулах, болгох: 把-тай дахин хэд хэдэн хэлбэр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("把 + object + verb + 给 / 成 / 作", "把 + тусагдахуун + үйл үг + 给 / 成 / 作"),
        bi(
          "You already know 把 with a place and with a result. Three more endings are very common at university:\n\n给 (give to someone): 我把作业交给老师了 (I handed my homework in to the teacher). 我想把这本书借给你 (I'd like to lend this book to you).\n成 (turn into, treat as): 请把这句话翻译成蒙古语 (Please translate this sentence into Mongolian). 他把 3 看成了 8 (He mistook 3 for 8).\n作 / 当作 (regard as): 大家都把他当作老师 (Everybody regards him as a teacher).",
          "Та 把-г газар болон үр дүнтэй нь аль хэдийн мэднэ. Их сургуульд маш их хэрэглэгддэг гурван төгсгөл нэмье:\n\n给 (хэн нэгэнд өгөх): 我把作业交给老师了 (Би даалгавраа багшид өгсөн). 我想把这本书借给你 (Би энэ номыг чамд зээлүүлэх гэсэн юм).\n成 (болгох, гэж үзэх): 请把这句话翻译成蒙古语 (Энэ өгүүлбэрийг монгол хэл рүү орчуулна уу). 他把 3 看成了 8 (Тэр 3-ыг 8 гэж андуурсан).\n作 / 当作 (мэтээр үзэх): 大家都把他当作老师 (Бүгд түүнийг багш гэж үздэг).",
        ),
      ),
      note(bi("The object of 把 must be specific (这本书, 我的作业), not a vague “a book”. The verb cannot stand alone: 翻译成, 交给, 借给.", "把-ын тусагдахуун тодорхой байх ёстой (这本书, 我的作业), “нэг ном” шиг тодорхойгүй биш. Үйл үг дангаараа ирж болохгүй: 翻译成, 交给, 借给.")),
    ],
    vocabulary: [
      w("翻译", "fānyì", "to translate", "орчуулах"),
      w("交", "jiāo", "to hand in", "өгөх, хүлээлгэн өгөх"),
      w("借", "jiè", "to borrow, to lend", "зээлэх, зээлүүлэх"),
      w("还", "huán", "to return (something)", "буцааж өгөх"),
      w("成", "chéng", "to become, into", "болох, болгох"),
      w("当作", "dàngzuò", "to regard as", "гэж үзэх"),
      w("论文", "lùnwén", "essay, thesis", "эссэ, диссертаци"),
      w("发给", "fāgěi", "to send to", "илгээх, тараах"),
    ],
    examples: [
      ex("请把这句话翻译成蒙古语。", "Qǐng bǎ zhè jù huà fānyì chéng Ménggǔyǔ.", "Энэ өгүүлбэрийг монгол хэл рүү орчуулна уу."),
      ex("我已经把论文交给老师了。", "Wǒ yǐjīng bǎ lùnwén jiāogěi lǎoshī le.", "Би эссэгээ багшид аль хэдийн өгсөн."),
      ex("你能把那本书借给我吗？", "Nǐ néng bǎ nà běn shū jiè gěi wǒ ma?", "Чи тэр номоо надад зээлүүлж чадах уу?"),
      ex("他把 3 看成了 8。", "Tā bǎ sān kànchéng le bā.", "Тэр 3-ыг 8 гэж андуурсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Translate it into English” is…", "“Үүнийг англи хэл рүү орчуул” нь…"), [bi("把它翻译成英语。", "把它翻译成英语。"), bi("把它翻译给英语。", "把它翻译给英语。"), bi("翻译把它英语。", "翻译把它英语。")], 0),
      q("q2", bi("Which ending means “to someone”?", "Аль төгсгөл “хэн нэгэнд” гэсэн утгатай вэ?"), [bi("成", "成"), bi("给", "给"), bi("完", "完")], 1),
      q("q3", bi("Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?"), [bi("我把书还给他了。", "我把书还给他了。"), bi("我把作业交给老师。", "我把作业交给老师。"), bi("我把一本书借。", "我把一本书借。")], 2),
    ]),
  },
);

const potentialLiao = lesson(
  "potential-liao-qi",
  bi("得了 / 不了 and 得起 / 不起", "得了 / 不了 ба 得起 / 不起"),
  bi("Say what you can or cannot manage: eat, attend, afford, still make it.", "Хийж чадах, чадахгүйг хэлэх: идэх, оролцох, мөнгө нь хүрэх, амжих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("V + 得了 / 不了", "V + 得了 / 不了"),
        bi(
          "V + 得了 (liǎo) means “able to” and V + 不了 means “unable to”. It often says the amount is too large or that circumstances prevent it: 这么多菜，我一个人吃不了 (I can't finish this much food alone). 明天的会我去不了 (I can't make it to tomorrow's meeting). 这个箱子你拿得了吗？ (Can you carry this box?) Don't confuse it with the sentence-final 了.",
          "V + 得了 (liǎo) нь “чадна”, V + 不了 нь “чадахгүй” гэсэн утгатай. Хэт их хэмжээ, нөхцөл байдал саад болохыг ихэвчлэн хэлнэ: 这么多菜，我一个人吃不了 (Ийм их хоолыг ганцаараа идэж дуусгаж чадахгүй). 明天的会我去不了 (Маргаашийн хуралд би очиж чадахгүй). 这个箱子你拿得了吗？ (Энэ хайрцгийг чи авч чадах уу?) Өгүүлбэрийн төгсгөлийн 了-тэй бүү андуур.",
        ),
      ),
      text(
        bi("得起 / 不起, 来得及 / 来不及", "得起 / 不起, 来得及 / 来不及"),
        bi(
          "V + 得起 / 不起 shows whether you can afford something: 我买不起这么贵的手机 (I can't afford such an expensive phone). 来得及 / 来不及 = there is / isn't enough time: 现在去还来得及 (We can still make it if we go now). 来不及了，火车已经开了 (Too late — the train has already left). Others: 忘不了 (can't forget), 记得住 (can remember), 听得懂 / 听不懂 (can / can't understand by listening).",
          "V + 得起 / 不起 нь мөнгө хүрэх эсэхийг хэлнэ: 我买不起这么贵的手机 (Ийм үнэтэй утас авах мөнгө надад байхгүй). 来得及 / 来不及 = цаг хүрэх / хүрэхгүй: 现在去还来得及 (Одоо явбал амжина). 来不及了，火车已经开了 (Амжихгүй боллоо, галт тэрэг явчихсан). Бусад: 忘不了 (мартаж чадахгүй), 记得住 (санаж чадна), 听得懂 / 听不懂 (сонсоод ойлгож чадна / чадахгүй).",
        ),
      ),
    ],
    vocabulary: [
      w("吃不了", "chī bu liǎo", "can't finish eating", "идэж дуусгаж чадахгүй"),
      w("去不了", "qù bu liǎo", "can't go", "очиж чадахгүй"),
      w("买得起", "mǎi de qǐ", "can afford", "мөнгө нь хүрэх"),
      w("买不起", "mǎi bu qǐ", "can't afford", "мөнгө нь хүрэхгүй"),
      w("来得及", "láidejí", "to be in time", "амжих"),
      w("来不及", "láibují", "to be too late", "амжихгүй"),
      w("忘不了", "wàng bu liǎo", "can't forget", "мартаж чадахгүй"),
      w("记得住", "jì de zhù", "able to remember", "санаж чадах"),
    ],
    examples: [
      ex("这么多菜，我一个人吃不了。", "Zhème duō cài, wǒ yí ge rén chī bu liǎo.", "Ийм их хоолыг би ганцаараа идэж дуусгаж чадахгүй."),
      ex("明天的考试我去不了，我要去医院。", "Míngtiān de kǎoshì wǒ qù bu liǎo, wǒ yào qù yīyuàn.", "Маргаашийн шалгалтанд би очиж чадахгүй, эмнэлэг явна."),
      ex("留学太贵了，我们买不起。", "Liúxué tài guì le, wǒmen mǎi bu qǐ.", "Гадаадад сурах нь хэт үнэтэй, бидний мөнгө хүрэхгүй."),
      ex("现在去还来得及。", "Xiànzài qù hái láidejí.", "Одоо явбал амжина."),
    ],
    quiz: quiz([
      q("q1", bi("“I can't afford it” is…", "“Миний мөнгө хүрэхгүй” нь…"), [bi("我买不到。", "我买不到。"), bi("我不买了。", "我不买了。"), bi("我买不起。", "我买不起。")], 2),
      q("q2", bi("来不及 means…", "来不及 гэдэг нь…"), [bi("there isn't enough time", "цаг хүрэхгүй"), bi("not coming", "ирэхгүй"), bi("cannot afford", "мөнгө хүрэхгүй")], 0),
      q("q3", bi("“I can't go tomorrow” is…", "“Би маргааш очиж чадахгүй” нь…"), [bi("我明天不去得了。", "我明天不去得了。"), bi("我明天去不了。", "我明天去不了。"), bi("我明天去了不。", "我明天去了不。")], 1),
    ]),
  },
);

const sequence = lesson(
  "study-sequence-words",
  bi("先…再…, 一边…一边…, 又…又…", "先…再…, 一边…一边…, 又…又…"),
  bi("Organise actions in order and do two things at once.", "Үйлүүдийг дарааллаар нь зохион байгуулах, хоёр зүйлийг зэрэг хийх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Order: 先, 然后, 最后", "Дараалал: 先, 然后, 最后"),
        bi(
          "先…，然后/再…，最后… gives steps in order: 我先预习，然后上课，最后复习 (First I preview, then I go to class, and finally I review). 先…再… is useful for plans and instructions: 先写完作业再玩儿 (Finish your homework before you play). For a past event use 先…然后…: 我先吃了饭，然后去了图书馆.",
          "先…，然后/再…，最后… нь алхмуудыг дарааллаар нь өгнө: 我先预习，然后上课，最后复习 (Би эхлээд өмнө нь уншаад, дараа нь хичээлд орж, эцэст нь давтана). 先…再… нь төлөвлөгөө, зааварт тохиромжтой: 先写完作业再玩儿 (Эхлээд даалгавраа хийж дуусгаад тоглоорой). Өнгөрсөн явдалд 先…然后…: 我先吃了饭，然后去了图书馆.",
        ),
      ),
      text(
        bi("Two things at once", "Хоёр зүйлийг зэрэг"),
        bi(
          "一边 A 一边 B means doing A and B at the same time: 他一边听音乐，一边做作业 (He does homework while listening to music). 又 A 又 B joins two qualities of one thing: 这个学校又大又漂亮 (This school is both big and beautiful), 她又聪明又努力. Both parts must be similar: two positive or two negative qualities.",
          "一边 A 一边 B нь A ба B-г зэрэг хийхийг хэлнэ: 他一边听音乐，一边做作业 (Тэр хөгжим сонсож байгаад даалгавраа хийдэг). 又 A 又 B нь нэг зүйлийн хоёр шинжийг холбоно: 这个学校又大又漂亮 (Энэ сургууль том ч, үзэсгэлэнтэй ч), 她又聪明又努力. Хоёр хэсэг нь адил төрлийн байх ёстой: хоёулаа сайн, эсвэл хоёулаа муу шинж.",
        ),
      ),
    ],
    vocabulary: [
      w("先", "xiān", "first", "эхлээд"),
      w("然后", "ránhòu", "then, afterwards", "дараа нь"),
      w("最后", "zuìhòu", "finally", "эцэст нь"),
      w("再", "zài", "then, again", "дараа нь, дахин"),
      w("一边", "yìbiān", "while (doing)", "…ж байхдаа"),
      w("又…又…", "yòu… yòu…", "both… and…", "…ч, …ч"),
      w("预习", "yùxí", "to preview", "урьдчилан судлах"),
      w("复习", "fùxí", "to review", "давтах"),
    ],
    examples: [
      ex("我先预习，然后上课，最后复习。", "Wǒ xiān yùxí, ránhòu shàngkè, zuìhòu fùxí.", "Би эхлээд урьдчилан уншаад, дараа нь хичээлд орж, эцэст нь давтана."),
      ex("先写完作业再玩儿。", "Xiān xiěwán zuòyè zài wánr.", "Эхлээд даалгавраа хийж дуусгаад дараа нь тоглоорой."),
      ex("他一边听音乐，一边做作业。", "Tā yìbiān tīng yīnyuè, yìbiān zuò zuòyè.", "Тэр хөгжим сонсож байгаад даалгавраа хийдэг."),
      ex("图书馆又大又安静。", "Túshūguǎn yòu dà yòu ānjìng.", "Номын сан том ч, чимээгүй ч байдаг."),
    ],
    quiz: quiz([
      q("q1", bi("“He eats while watching TV” is…", "“Тэр зурагт үзэж байгаад хоол иддэг” нь…"), [bi("他又看电视又吃饭。", "他又看电视又吃饭。"), bi("他一边看电视一边吃饭。", "他一边看电视一边吃饭。"), bi("他先看电视再吃饭。", "他先看电视再吃饭。")], 1),
      q("q2", bi("又…又… joins…", "又…又… нь…холбоно."), [bi("two actions in order", "дараалсан хоёр үйл"), bi("two reasons", "хоёр шалтгаан"), bi("two qualities", "хоёр шинж")], 2),
      q("q3", bi("“Finish homework first, then play” is…", "“Эхлээд даалгавраа хийгээд дараа нь тогло” нь…"), [bi("先做作业再玩。", "先做作业再玩。"), bi("再做作业先玩。", "再做作业先玩。"), bi("一边做作业一边玩。", "一边做作业一边玩。")], 0),
    ]),
  },
);

const universityDialogue = lesson(
  "at-the-university-office",
  bi("Dialogue: applying to study abroad", "Харилцан яриа: гадаадад суралцахаар материал өгөх"),
  bi("Ask an office about scholarships and documents.", "Албанаас тэтгэлэг, материалын талаар асуух."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue: at the international office", "Харилцан яриа: олон улсын хэлтэст"),
        bi(
          "A：老师，您好。我想申请去中国留学，请问需要准备什么材料？ (Hello, teacher. I'd like to apply to study in China. What documents do I need to prepare?)\nB：你先填申请表，然后交成绩单和推荐信。\nA：奖学金也要一起申请吗？\nB：对，因为奖学金的名额很少，所以要早点儿报名。\nA：截止日期是什么时候？\nB：下个月十五号。你现在准备还来得及。\nA：好的。我的汉语水平考试成绩可以吗？\nB：虽然你的成绩不是最高的，但是很不错。努力吧！",
          "A：老师，您好。我想申请去中国留学，请问需要准备什么材料？ (Сайн байна уу, багш аа. Би Хятадад суралцахаар материал өгөх гэсэн юм. Ямар материал бэлтгэх вэ?)\nB：你先填申请表，然后交成绩单和推荐信。 (Эхлээд өргөдлийн маягт бөглөөд, дараа нь дүнгийн хуудас, тодорхойлолт өгнө.)\nA：奖学金也要一起申请吗？ (Тэтгэлэгт мөн хамт хамрагдах уу?)\nB：对，因为奖学金的名额很少，所以要早点儿报名。 (Тийм, тэтгэлгийн байр цөөн тул эрт бүртгүүлэх хэрэгтэй.)\nA：截止日期是什么时候？ (Эцсийн хугацаа хэзээ вэ?)\nB：下个月十五号。你现在准备还来得及。 (Дараа сарын 15. Одоо бэлтгэвэл амжина.)\nA：好的。我的汉语水平考试成绩可以吗？ (За. Миний HSK дүн болох уу?)\nB：虽然你的成绩不是最高的，但是很不错。努力吧！ (Дүн чинь хамгийн өндөр биш ч сайн байна. Хичээгээрэй!)",
        ),
      ),
    ],
    vocabulary: [
      w("留学", "liúxué", "to study abroad", "гадаадад суралцах"),
      w("申请", "shēnqǐng", "to apply", "өргөдөл гаргах"),
      w("材料", "cáiliào", "documents, materials", "материал"),
      w("奖学金", "jiǎngxuéjīn", "scholarship", "тэтгэлэг"),
      w("推荐信", "tuījiànxìn", "reference letter", "тодорхойлолт, зөвлөмж"),
      w("报名", "bàomíng", "to sign up", "бүртгүүлэх"),
      w("截止日期", "jiézhǐ rìqī", "deadline", "эцсийн хугацаа"),
      w("成绩单", "chéngjìdān", "transcript", "дүнгийн хуудас"),
    ],
    examples: [
      ex("请问需要准备什么材料？", "Qǐngwèn xūyào zhǔnbèi shénme cáiliào?", "Ямар материал бэлтгэх шаардлагатай вэ?"),
      ex("你先填申请表，然后交成绩单。", "Nǐ xiān tián shēnqǐngbiǎo, ránhòu jiāo chéngjìdān.", "Эхлээд өргөдлийн маягт бөглөөд, дараа нь дүнгийн хуудсаа өг."),
      ex("因为名额很少，所以要早点儿报名。", "Yīnwèi míng'é hěn shǎo, suǒyǐ yào zǎodiǎnr bàomíng.", "Байр цөөн учир эрт бүртгүүлэх хэрэгтэй."),
      ex("现在准备还来得及。", "Xiànzài zhǔnbèi hái láidejí.", "Одоо бэлтгэвэл амжина."),
    ],
    quiz: quiz([
      q("q1", bi("Why should A register early?", "A яагаад эрт бүртгүүлэх ёстой вэ?"), [bi("The fee is cheaper", "Хураамж нь хямд"), bi("There are few scholarship places", "Тэтгэлгийн байр цөөн"), bi("The office closes", "Алба хаагдах гэж байна")], 1),
      q("q2", bi("What does A submit after the form?", "Маягтын дараа юу өгөх вэ?"), [bi("A transcript and a reference letter", "Дүнгийн хуудас ба тодорхойлолт"), bi("A passport only", "Зөвхөн паспорт"), bi("Nothing", "Юу ч биш")], 0),
      q("q3", bi("How is B's attitude to A's HSK result?", "B нь A-гийн HSK дүнг хэрхэн үнэлсэн бэ?"), [bi("Too low", "Хэт бага"), bi("Perfect", "Төгс"), bi("Not the highest but good", "Хамгийн өндөр биш ч сайн")], 2),
    ]),
  },
);

/* ───────────── Module 9: Everyday problems ───────────── */

const politeRequests = lesson(
  "polite-requests-and-apologies",
  bi("Polite requests and apologies", "Эелдэг хүсэлт ба уучлалт"),
  bi("Ask for help, complain gently and apologise in a natural way.", "Тусламж хүсэх, зөөлөн гомдоллох, байгалиар уучлал гуйх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Asking politely", "Эелдэгээр хүсэх"),
        bi(
          "Soften a request with 请问 (excuse me, may I ask), 麻烦你 (sorry to trouble you), 能不能…？ / 可不可以…？ (could you…?): 麻烦你把空调关小一点儿，好吗？ (Could you turn the air conditioning down a bit?) 能不能帮我拿一下？ Add 一下 or 一点儿 to make it light.\n\nAnswer with 没问题, 好的, 当然可以, or refuse politely: 不好意思，现在不行 (Sorry, not right now).",
          "Хүсэлтийг 请问 (уучлаарай, асууя), 麻烦你 (зовоож байгаад уучлаарай), 能不能…？ / 可不可以…？ (…чадах уу?) гэж зөөлрүүлнэ: 麻烦你把空调关小一点儿，好吗？ (Агааржуулагчийг бага зэрэг багасгаж өгөөч?) 能不能帮我拿一下？ Хөнгөн болгохын тулд 一下, 一点儿 нэм.\n\nХариулт: 没问题, 好的, 当然可以, эсвэл эелдэгээр татгалзах: 不好意思，现在不行 (Уучлаарай, одоо болохгүй).",
        ),
      ),
      text(
        bi("Apologising and complaining", "Уучлал гуйх ба гомдоллох"),
        bi(
          "对不起 and 不好意思 are both “sorry”; 不好意思 is lighter. 抱歉 is more formal. To complain: 我觉得…有问题 (I think there's a problem with…), 能不能给我换一个？ (Could you change it for me?) Answer an apology with 没关系 or 没事儿.",
          "对不起 ба 不好意思 хоёулаа “уучлаарай”; 不好意思 нь хөнгөн. 抱歉 нь илүү албан. Гомдоллохдоо: 我觉得…有问题 (Миний бодлоор …-д асуудал байна), 能不能给我换一个？ (Надад солиод өгч болох уу?) Уучлалд 没关系 эсвэл 没事儿 гэж хариулна.",
        ),
      ),
    ],
    vocabulary: [
      w("请问", "qǐngwèn", "excuse me, may I ask", "уучлаарай, асууя"),
      w("麻烦", "máfan", "to trouble; troublesome", "зовоох; төвөгтэй"),
      w("能不能", "néng bu néng", "could you…?", "чадах уу?"),
      w("不好意思", "bù hǎoyìsi", "sorry, embarrassed", "уучлаарай, ичмээр"),
      w("抱歉", "bàoqiàn", "to be sorry (formal)", "харамсах (албан)"),
      w("没关系", "méi guānxi", "it doesn't matter", "зүгээр"),
      w("换", "huàn", "to change, exchange", "солих"),
      w("空调", "kōngtiáo", "air conditioning", "агааржуулагч"),
    ],
    examples: [
      ex("麻烦你把空调关小一点儿，好吗？", "Máfan nǐ bǎ kōngtiáo guān xiǎo yìdiǎnr, hǎo ma?", "Агааржуулагчийг бага зэрэг багасгаж өгч болох уу?"),
      ex("不好意思，我来晚了。", "Bù hǎoyìsi, wǒ lái wǎn le.", "Уучлаарай, би хоцорчихлоо."),
      ex("能不能给我换一个新的？", "Néng bu néng gěi wǒ huàn yí ge xīn de?", "Надад шинийг нь солиод өгч болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("A light “sorry” is…", "Хөнгөн “уучлаарай” нь…"), [bi("抱歉", "抱歉"), bi("不好意思", "不好意思"), bi("谢谢", "谢谢")], 1),
      q("q2", bi("Which opens a polite request?", "Аль нь эелдэг хүсэлтийг эхлүүлдэг вэ?"), [bi("麻烦你…", "麻烦你…"), bi("因为你…", "因为你…"), bi("虽然你…", "虽然你…")], 0),
      q("q3", bi("A reply to “对不起” is…", "“对不起”-д хариулах нь…"), [bi("不用谢", "不用谢"), bi("没关系", "没关系"), bi("再见", "再见")], 1),
    ]),
  },
);

const wentWrong = lesson(
  "something-went-wrong",
  bi("When things go wrong", "Юм буруудах үед"),
  bi("Describe lost, broken and forgotten things with 了, 把 and 被.", "Алдсан, эвдэрсэн, мартсан зүйлийг 了, 把, 被-ээр тайлбарлах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Describing the problem", "Асуудлыг тайлбарлах"),
        bi(
          "Use short sentences with 了 for a new problem: 手机没电了 (The phone is out of battery). 网络坏了 (The internet is down). 我的钱包丢了 (I've lost my wallet).\n\nWhen you did it yourself, use 把 + 忘在 / 丢在 / 弄坏: 我把钥匙忘在家里了 (I left my keys at home). 他把电脑弄坏了. When it was done to you, use 被: 我的包被偷了.",
          "Шинэ асуудлыг 了-тэй богино өгүүлбэрээр хэл: 手机没电了 (Утасны цэнэг дууссан). 网络坏了 (Интернэт эвдэрсэн). 我的钱包丢了 (Түрийвчээ гээчихлээ).\n\nӨөрөө хийсэн бол 把 + 忘在 / 丢在 / 弄坏: 我把钥匙忘在家里了 (Түлхүүрээ гэртээ мартчихсан). 他把电脑弄坏了. Танд тохиолдсон бол 被: 我的包被偷了.",
        ),
      ),
      text(
        bi("Asking for help", "Тусламж гуйх"),
        bi(
          "Useful sentences: 你能帮我修一下吗？ (Can you fix it for me?) 我想联系我的朋友，可是我的手机没电了 (I want to contact my friend, but my phone is dead). 我该怎么办？ (What should I do?) 别着急 (Don't worry). 先充电，然后再试试.",
          "Хэрэгтэй өгүүлбэр: 你能帮我修一下吗？ (Надад засаж өгч чадах уу?) 我想联系我的朋友，可是我的手机没电了 (Найзтайгаа холбогдохыг хүсэж байна, гэвч утасны цэнэг дууссан). 我该怎么办？ (Би яах вэ?) 别着急 (Бүү түгш). 先充电，然后再试试.",
        ),
      ),
    ],
    vocabulary: [
      w("坏", "huài", "broken, bad", "эвдэрсэн, муу"),
      w("没电", "méi diàn", "out of battery", "цэнэггүй"),
      w("充电", "chōngdiàn", "to charge", "цэнэглэх"),
      w("丢", "diū", "to lose", "гээх"),
      w("忘", "wàng", "to forget", "мартах"),
      w("钥匙", "yàoshi", "key", "түлхүүр"),
      w("修", "xiū", "to repair", "засах"),
      w("联系", "liánxì", "to contact", "холбогдох"),
    ],
    examples: [
      ex("我的手机没电了。", "Wǒ de shǒujī méi diàn le.", "Миний утасны цэнэг дууссан."),
      ex("我把钥匙忘在家里了。", "Wǒ bǎ yàoshi wàng zài jiā lǐ le.", "Би түлхүүрээ гэртээ мартчихсан."),
      ex("你能帮我修一下电脑吗？", "Nǐ néng bāng wǒ xiū yíxià diànnǎo ma?", "Чи надад компьютерийг засаж өгч чадах уу?"),
      ex("我的包被偷了，怎么办？", "Wǒ de bāo bèi tōu le, zěnme bàn?", "Миний цүнх хулгайд алдагдсан, яах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("“I left my keys at home” is…", "“Би түлхүүрээ гэртээ мартсан” нь…"), [bi("我钥匙被忘在家。", "我钥匙被忘在家。"), bi("我忘了钥匙家里。", "我忘了钥匙家里。"), bi("我把钥匙忘在家里了。", "我把钥匙忘在家里了。")], 2),
      q("q2", bi("手机没电了 means…", "手机没电了 гэдэг нь…"), [bi("The phone is out of battery", "Утасны цэнэг дууссан"), bi("The phone is expensive", "Утас үнэтэй"), bi("The phone is new", "Утас шинэ")], 0),
      q("q3", bi("Which means “What should I do?”", "Аль нь “Би яах вэ?” гэсэн утгатай вэ?"), [bi("别着急", "别着急"), bi("我该怎么办？", "我该怎么办？"), bi("没关系", "没关系")], 1),
    ]),
  },
);

const yaoshi = lesson(
  "yaoshi-wanyi-buran",
  bi("要是, 万一, 不然, 免得", "要是, 万一, 不然, 免得"),
  bi("Talk about “what if” and warn about consequences.", "“Хэрвээ” ба сануулгыг хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Conditions", "Нөхцөл"),
        bi(
          "要是…就… is the spoken twin of 如果…就…: 要是你有空，就来我家吧 (If you're free, come to my place). 万一 (just in case, in the unlikely event) is for a risk: 万一下雨，我们就改天去 (If it should rain, we'll go another day). 带上伞，万一下雨呢？",
          "要是…就… нь 如果…就…-ийн ярианы хэлбэр: 要是你有空，就来我家吧 (Чөлөөтэй бол манайд ирээрэй). 万一 (бүү мэд, хэрэв гэнэт) нь эрсдэлд хэрэглэгдэнэ: 万一下雨，我们就改天去 (Бороо орвол өөр өдөр явна). 带上伞，万一下雨呢？",
        ),
      ),
      text(
        bi("Warnings: 不然 and 免得", "Сануулга: 不然 ба 免得"),
        bi(
          "不然 (otherwise) shows what would happen if not: 快走吧，不然会迟到 (Hurry, or you'll be late). 免得 (so as not to) gives a precaution: 多穿点儿衣服，免得感冒 (Wear more so you don't catch a cold). 我写下来，免得忘了 (I'll write it down so I don't forget).",
          "不然 (үгүй бол) нь тэгэхгүй бол юу болохыг хэлнэ: 快走吧，不然会迟到 (Хурдлаарай, үгүй бол хоцрох болно). 免得 (…гэхгүйн тулд) нь урьдчилсан сэрэмжлэл: 多穿点儿衣服，免得感冒 (Дулаан хувцаслаарай, ханиад хүрэхгүйн тулд). 我写下来，免得忘了 (Мартахгүйн тулд бичиж авлаа).",
        ),
      ),
    ],
    vocabulary: [
      w("要是", "yàoshi", "if (spoken)", "хэрвээ (ярианд)"),
      w("万一", "wànyī", "in case", "бүү мэд, гэнэт"),
      w("不然", "bùrán", "otherwise", "үгүй бол"),
      w("免得", "miǎnde", "so as not to", "…гэхгүйн тулд"),
      w("改天", "gǎitiān", "another day", "өөр өдөр"),
      w("感冒", "gǎnmào", "to catch a cold", "ханиад хүрэх"),
      w("带上", "dàishang", "to bring along", "аваад явах"),
      w("写下来", "xiě xiàlai", "to write down", "бичиж авах"),
    ],
    examples: [
      ex("要是你有空，就来我家吧。", "Yàoshi nǐ yǒu kòng, jiù lái wǒ jiā ba.", "Чөлөөтэй бол манайд ирээрэй."),
      ex("万一下雨，我们就改天去。", "Wànyī xiàyǔ, wǒmen jiù gǎitiān qù.", "Бороо орвол өөр өдөр явна."),
      ex("快走吧，不然会迟到。", "Kuài zǒu ba, bùrán huì chídào.", "Хурдлаарай, үгүй бол хоцрох болно."),
      ex("多穿点儿，免得感冒。", "Duō chuān diǎnr, miǎnde gǎnmào.", "Ханиад хүрэхгүйн тулд дулаан хувцаслаарай."),
    ],
    quiz: quiz([
      q("q1", bi("“…so as not to catch a cold” is…", "“…ханиад хүрэхгүйн тулд” нь…"), [bi("不然感冒", "不然感冒"), bi("万一感冒", "万一感冒"), bi("免得感冒", "免得感冒")], 2),
      q("q2", bi("要是 is the spoken form of…", "要是 нь…-ийн ярианы хэлбэр."), [bi("如果", "如果"), bi("虽然", "虽然"), bi("因为", "因为")], 0),
      q("q3", bi("不然 means…", "不然 гэдэг нь…"), [bi("because", "учир нь"), bi("otherwise", "үгүй бол"), bi("although", "…ч гэсэн")], 1),
    ]),
  },
);

const unexpected = lesson(
  "unexpected-results",
  bi("居然, 其实, 本来, 结果, 终于", "居然, 其实, 本来, 结果, 终于"),
  bi("Express surprise, expectation and how a story turned out.", "Гайхшрал, хүлээлт, явдлын төгсгөлийг илэрхийлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Words that tell a story", "Түүх ярьдаг үгс"),
        bi(
          "本来 (originally, was supposed to): 我本来想去，可是太累了. 其实 (actually): 其实我不太喜欢吃辣. 结果 (as a result, in the end): 我没带伞，结果被雨淋湿了. 终于 (at last): 我终于买到票了. 居然 / 竟然 (surprisingly): 他居然忘了自己的生日 (He actually forgot his own birthday). 没想到 (I never expected): 没想到你来得这么早. 差点儿 (almost): 我差点儿迟到.",
          "本来 (анх, төлөвлөж байсан): 我本来想去，可是太累了. 其实 (үнэндээ): 其实我不太喜欢吃辣. 结果 (үр дүнд нь): 我没带伞，结果被雨淋湿了. 终于 (эцэст нь): 我终于买到票了. 居然 / 竟然 (гэнэтийн, гайхалтай нь): 他居然忘了自己的生日 (Тэр өөрийн төрсөн өдрөө мартжээ). 没想到 (санасангүй): 没想到你来得这么早. 差点儿 (бараг): 我差点儿迟到.",
        ),
      ),
      note(bi("差点儿 + a bad result you avoided: 我差点儿摔倒 (I nearly fell). 差点儿没 + verb sounds negative but means the same thing: 差点儿没摔倒.", "差点儿 + зайлсхийсэн муу үр дүн: 我差点儿摔倒 (Би унахын даваан дээр байсан). 差点儿没 + үйл үг нь үгүйсгэлтэй сонсогдох ч адил утгатай: 差点儿没摔倒.")),
    ],
    vocabulary: [
      w("本来", "běnlái", "originally", "анх"),
      w("其实", "qíshí", "actually", "үнэндээ"),
      w("结果", "jiéguǒ", "result; in the end", "үр дүн; эцэст нь"),
      w("终于", "zhōngyú", "finally", "эцэст нь"),
      w("居然", "jūrán", "unexpectedly", "гэнэтийн, гайхалтай нь"),
      w("没想到", "méi xiǎngdào", "never expected", "санасангүй"),
      w("差点儿", "chàdiǎnr", "almost", "бараг"),
      w("摔倒", "shuāidǎo", "to fall over", "унах"),
    ],
    examples: [
      ex("我本来想去，可是太累了。", "Wǒ běnlái xiǎng qù, kěshì tài lèi le.", "Би анх очихыг хүссэн ч хэтэрхий ядарсан."),
      ex("我没带伞，结果被雨淋湿了。", "Wǒ méi dài sǎn, jiéguǒ bèi yǔ línshī le.", "Би шүхэр авч яваагүй тул бороонд норсон."),
      ex("他居然忘了自己的生日。", "Tā jūrán wàng le zìjǐ de shēngrì.", "Тэр өөрийн төрсөн өдрөө мартжээ."),
      ex("我终于买到票了！", "Wǒ zhōngyú mǎidào piào le!", "Би эцэст нь тасалбар авч чадлаа!"),
    ],
    quiz: quiz([
      q("q1", bi("“At last” is…", "“Эцэст нь” нь…"), [bi("本来", "本来"), bi("终于", "终于"), bi("其实", "其实")], 1),
      q("q2", bi("居然 shows…", "居然 нь…илэрхийлнэ."), [bi("surprise", "гайхшрал"), bi("a condition", "нөхцөл"), bi("a reason", "шалтгаан")], 0),
      q("q3", bi("“Actually” is…", "“Үнэндээ” нь…"), [bi("结果", "结果"), bi("差点儿", "差点儿"), bi("其实", "其实")], 2),
    ]),
  },
);

const repairShop = lesson(
  "phone-repair-shop",
  bi("Dialogue: at the repair shop", "Харилцан яриа: засварын газар"),
  bi("Explain a problem, ask the price and agree on a time.", "Асуудлаа тайлбарлаж, үнэ асууж, цаг товлох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue: a cracked screen", "Харилцан яриа: хагарсан дэлгэц"),
        bi(
          "A：你好，我的手机屏幕被摔坏了，你能修吗？ (Hello, my phone screen was broken in a fall. Can you fix it?)\nB：我看看……换一个屏幕就行。 (Let me see… changing the screen will do.)\nA：要多少钱？什么时候能修好？ (How much? When will it be ready?)\nB：三百块，当天就能取。 (300 yuan, you can collect it the same day.)\nA：太贵了，有没有便宜一点儿的？ (Too expensive. Is there a cheaper one?)\nB：有，不过质量没有原来的好。要是你想用得久，我建议换原来的。 (Yes, but the quality isn't as good as the original. If you want it to last, I suggest the original.)\nA：那就换原来的吧。虽然贵一点儿，但是更放心。 (Then the original. It's a bit more expensive, but I feel safer.)\nB：好的。请把手机放在这儿，下午五点来取。 (OK. Please leave the phone here and collect it at 5 p.m.)",
          "A：你好，我的手机屏幕被摔坏了，你能修吗？ (Сайн байна уу, миний утасны дэлгэц унаж хагарсан. Засаж чадах уу?)\nB：我看看……换一个屏幕就行。 (Харъя... Дэлгэцийг солиход болно.)\nA：要多少钱？什么时候能修好？ (Хэдэн төгрөг вэ? Хэзээ засагдах вэ?)\nB：三百块，当天就能取。 (300 юань, тэр өдөртөө авч болно.)\nA：太贵了，有没有便宜一点儿的？ (Хэтэрхий үнэтэй, арай хямдхан нь байна уу?)\nB：有，不过质量没有原来的好。要是你想用得久，我建议换原来的。 (Бий, гэхдээ анхных шиг чанартай биш. Удаан хэрэглэх бол анхных нь сайн.)\nA：那就换原来的吧。虽然贵一点儿，但是更放心。 (Тэгвэл анхных нь солиорой. Жаахан үнэтэй ч илүү итгэлтэй.)\nB：好的。请把手机放在这儿，下午五点来取。 (За. Утсаа энд тавиад, үдээс хойш таван цагт ирж аваарай.)",
        ),
      ),
    ],
    vocabulary: [
      w("屏幕", "píngmù", "screen", "дэлгэц"),
      w("摔坏", "shuāihuài", "to break by dropping", "унагаж эвдэх"),
      w("修理", "xiūlǐ", "to repair", "засварлах"),
      w("取", "qǔ", "to pick up, collect", "авах"),
      w("当天", "dàngtiān", "the same day", "тэр өдөр"),
      w("建议", "jiànyì", "to suggest; suggestion", "санал болгох; санал"),
      w("放心", "fàngxīn", "to feel at ease", "тайвширах, итгэх"),
      w("发票", "fāpiào", "receipt, invoice", "падаан, нэхэмжлэх"),
    ],
    examples: [
      ex("我的手机屏幕被摔坏了。", "Wǒ de shǒujī píngmù bèi shuāihuài le.", "Миний утасны дэлгэц унаж эвдэрсэн."),
      ex("什么时候能修好？", "Shénme shíhou néng xiūhǎo?", "Хэзээ засагдах вэ?"),
      ex("这个质量没有原来的好。", "Zhège zhìliàng méiyǒu yuánlái de hǎo.", "Энэ нь анхных шиг чанартай биш."),
      ex("请把手机放在这儿。", "Qǐng bǎ shǒujī fàng zài zhèr.", "Утсаа энд тавина уу."),
    ],
    quiz: quiz([
      q("q1", bi("What is wrong with the phone?", "Утасны асуудал юу вэ?"), [bi("The battery is empty", "Цэнэг дууссан"), bi("The screen is broken", "Дэлгэц эвдэрсэн"), bi("It was stolen", "Хулгайлагдсан")], 1),
      q("q2", bi("Which screen does A choose?", "A аль дэлгэцийг сонгосон бэ?"), [bi("The original one", "Анхных нь"), bi("The cheaper one", "Хямд нь"), bi("None", "Аль нь ч биш")], 0),
      q("q3", bi("When can A collect the phone?", "A утсаа хэзээ авах вэ?"), [bi("Next week", "Дараа долоо хоногт"), bi("The same day, at 5 p.m.", "Тэр өдөр таван цагт"), bi("Tomorrow morning", "Маргааш өглөө")], 1),
    ]),
  },
);

/* ───────────── Module 8: Culture and society ───────────── */

const aspectReview = lesson(
  "aspect-review-le-zhe-guo",
  bi("Review: 了, 着, 过 and 在", "Давтлага: 了, 着, 过, 在"),
  bi("Choose the right aspect: finished, ongoing, lasting state or past experience.", "Зөв хэлбэрийг сонгох: дууссан, үргэлжилж буй, тогтсон байдал, өнгөрсөн туршлага."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Four small words, four pictures", "Дөрвөн жижиг үг, дөрвөн дүр зураг"),
        bi(
          "了 (after the verb): the action is completed — 我吃了饭就走 (I'll go as soon as I've eaten).\n(正)在 + verb: the action is happening now — 他们正在看电影 (They are watching a film).\n着 (after the verb): a state that continues — 墙上挂着一幅画 (A painting is hanging on the wall); 门开着 (The door is open). 着 also joins two actions: 他笑着说 (He said, smiling).\n过 (after the verb): you have had this experience — 我去过内蒙古 (I've been to Inner Mongolia). Negative: 没去过; 从来没…过 = never.",
          "了 (үйл үгийн ард): үйл дууссан — 我吃了饭就走 (Хоолоо идээд л явна).\n(正)在 + үйл үг: үйл яг одоо болж байна — 他们正在看电影 (Тэд кино үзэж байна).\n着 (үйл үгийн ард): үргэлжилсээр буй байдал — 墙上挂着一幅画 (Ханан дээр зураг өлгөөстэй байна); 门开着 (Хаалга онгорхой). 着 нь хоёр үйлийг ч холбоно: 他笑着说 (Тэр инээж байгаад хэлэв).\n过 (үйл үгийн ард): ийм туршлагатай — 我去过内蒙古 (Би Өвөр Монголд очиж байсан). Үгүйсгэл: 没去过; 从来没…过 = хэзээ ч байгаагүй.",
        ),
      ),
      text(
        bi("Typical mistakes", "Түгээмэл алдаа"),
        bi(
          "• Don't add 了 to a repeated or habitual past action: 我去年每天跑步 (not …跑步了).\n• In the negative of 了 use 没, and drop 了: 我没吃饭.\n• 着 describes a state, so verbs of position (站, 坐, 躺, 挂, 放, 拿, 穿) work best: 他穿着红色的衣服.\n• 过 and 了 mean different things: 我吃过北京烤鸭 (I've had Peking duck at some time) vs 我吃了北京烤鸭 (I ate the duck).",
          "• Давтагддаг, заншилтай өнгөрсөн үйлд 了 нэмэхгүй: 我去年每天跑步 (…跑步了 биш).\n• 了-тэй өгүүлбэрийн үгүйсгэлд 没 хэрэглэж, 了-г орхино: 我没吃饭.\n• 着 нь байдал заадаг тул байрлал бүхий үйл үг (站, 坐, 躺, 挂, 放, 拿, 穿) хамгийн сайн тохирно: 他穿着红色的衣服.\n• 过 ба 了 өөр утгатай: 我吃过北京烤鸭 (Бээжин нугасыг нэг удаа идэж үзсэн) ба 我吃了北京烤鸭 (Нугасыг идсэн).",
        ),
      ),
    ],
    vocabulary: [
      w("正在", "zhèngzài", "in the process of", "яг одоо …ж байгаа"),
      w("挂", "guà", "to hang", "өлгөх"),
      w("站", "zhàn", "to stand", "зогсох"),
      w("躺", "tǎng", "to lie down", "хэвтэх"),
      w("穿", "chuān", "to wear", "өмсөх"),
      w("拿", "ná", "to hold, to take", "барих, авах"),
      w("笑", "xiào", "to laugh, smile", "инээх"),
      w("从来", "cónglái", "ever, always", "хэзээ ч, урьд нь"),
    ],
    examples: [
      ex("墙上挂着一幅画。", "Qiáng shàng guàzhe yì fú huà.", "Ханан дээр нэг зураг өлгөөстэй байна."),
      ex("我去过内蒙古，没去过新疆。", "Wǒ qù guo Nèiménggǔ, méi qù guo Xīnjiāng.", "Би Өвөр Монголд очиж байсан, Шинжаанд очоогүй."),
      ex("他们正在看电影呢。", "Tāmen zhèngzài kàn diànyǐng ne.", "Тэд яг одоо кино үзэж байна."),
      ex("他笑着说：“欢迎！”", "Tā xiàozhe shuō: “Huānyíng!”", "Тэр инээмсэглээд “Тавтай морил!” гэв."),
    ],
    quiz: quiz([
      q("q1", bi("“The door is open (state)” is…", "“Хаалга онгорхой” (байдал) нь…"), [bi("门开了过。", "门开了过。"), bi("门开着。", "门开着。"), bi("门在开。", "门在开。")], 1),
      q("q2", bi("“I've been to Beijing” is…", "“Би Бээжинд очиж байсан” нь…"), [bi("我去过北京。", "我去过北京。"), bi("我去着北京。", "我去着北京。"), bi("我在去北京。", "我在去北京。")], 0),
      q("q3", bi("The negative of 我吃了饭 is…", "我吃了饭-ын үгүйсгэл нь…"), [bi("我不吃了饭。", "我不吃了饭。"), bi("我没吃了饭。", "我没吃了饭。"), bi("我没吃饭。", "我没吃饭。")], 2),
    ]),
  },
);

const beiRangJiao = lesson(
  "bei-rang-jiao-gei",
  bi("被, 让, 叫 and 给 in the passive", "Үйлт хэлбэрийн 被, 让, 叫, 给"),
  bi("Say what happened to people and things, formally and in everyday speech.", "Хүн, эд юмсад юу тохиолдсоныг албан ба ярианы хэлээр хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Colloquial passives", "Ярианы үйлт хэлбэр"),
        bi(
          "In speech 让 and 叫 often replace 被, but with them the doer cannot be dropped: 我的杯子被弟弟打破了 / 我的杯子让弟弟打破了, while 我的杯子被打破了 works only with 被. 他叫雨淋湿了 (He got soaked by the rain). For emphasis, 给 can be added before the verb: 被/让/叫 + doer + 给 + verb — 我的钱包被小偷给偷走了 (My wallet was stolen by a thief).",
          "Ярианд 让 ба 叫 нь 被-г ихэвчлэн орлодог ч тэдэнтэй хамт үйлдэгчийг орхиж болохгүй: 我的杯子被弟弟打破了 / 我的杯子让弟弟打破了, харин 我的杯子被打破了 нь зөвхөн 被-тэй болно. 他叫雨淋湿了 (Тэр борооны усанд норжээ). Онцлохын тулд үйл үгийн өмнө 给 нэмж болно: 被/让/叫 + үйлдэгч + 给 + үйл үг — 我的钱包被小偷给偷走了 (Түрийвчийг минь хулгайч хулгайлсан).",
        ),
      ),
      text(
        bi("When to use it", "Хэзээ хэрэглэх"),
        bi(
          "The passive often describes something unpleasant or unexpected: 手机被我弄坏了, 我被老师批评了. For neutral or good news, Chinese often prefers an active sentence or 受到 (receive): 他受到了大家的欢迎 (He was welcomed by everybody). Put negatives and adverbs before 被: 他没被发现 (He was not discovered).",
          "Үйлт хэлбэр нь ихэвчлэн таагүй, гэнэтийн зүйлийг хэлдэг: 手机被我弄坏了, 我被老师批评了. Саармаг эсвэл сайн мэдээнд хятад хэл ихэвчлэн үйлт бус хэлбэр эсвэл 受到 (хүлээн авах)-ийг илүүд үздэг: 他受到了大家的欢迎 (Тэр бүгдэд халуунаар угтагдсан). Үгүйсгэл ба дайвар үгийг 被-ийн өмнө тавина: 他没被发现 (Түүнийг илрүүлээгүй).",
        ),
      ),
    ],
    vocabulary: [
      w("让", "ràng", "to let; (passive marker)", "зөвшөөрөх; үйлт хэлбэрийн үг"),
      w("叫", "jiào", "to call; (passive marker)", "дуудах; үйлт хэлбэрийн үг"),
      w("弄坏", "nònghuài", "to break", "эвдэх"),
      w("打破", "dǎpò", "to smash", "хагалах"),
      w("偷", "tōu", "to steal", "хулгайлах"),
      w("丢", "diū", "to lose", "гээх"),
      w("淋湿", "línshī", "to get soaked", "норох"),
      w("批评", "pīpíng", "to criticise", "шүүмжлэх"),
    ],
    examples: [
      ex("我的杯子被弟弟打破了。", "Wǒ de bēizi bèi dìdi dǎpò le.", "Миний аягыг дүү минь хагалсан."),
      ex("他叫雨淋湿了。", "Tā jiào yǔ línshī le.", "Тэр бороонд норчихсон."),
      ex("钱包被小偷偷走了。", "Qiánbāo bèi xiǎotōu tōuzǒu le.", "Түрийвчийг хулгайч аваад явсан."),
      ex("他没被老师发现。", "Tā méi bèi lǎoshī fāxiàn.", "Түүнийг багш анзаарсангүй."),
    ],
    quiz: quiz([
      q("q1", bi("Where does 没 go?", "没 хаана орох вэ?"), [bi("他被没发现。", "他被没发现。"), bi("他没被发现。", "他没被发现。"), bi("他被发现没。", "他被发现没。")], 1),
      q("q2", bi("Which word can replace 被 in speech?", "Ярианд 被-г аль нь орлож чадах вэ?"), [bi("把", "把"), bi("比", "比"), bi("叫", "叫")], 2),
      q("q3", bi("The passive often describes…", "Үйлт хэлбэр ихэвчлэн…"), [bi("something unpleasant or unexpected", "таагүй эсвэл гэнэтийн зүйлийг хэлдэг"), bi("future plans", "ирээдүйн төлөвлөгөөг хэлдэг"), bi("questions", "асуултыг хэлдэг")], 0),
    ]),
  },
);

const buguan = lesson(
  "buguan-dou",
  bi("不管 / 无论…都…: no matter what", "不管 / 无论…都…: яахаас үл хамаарч"),
  bi("Say that something is true whatever the situation.", "Нөхцөл ямар ч байсан ямар нэг зүйл хэвээр гэж хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Question word + 都", "Асуух үг + 都"),
        bi(
          "不管 (spoken) and 无论 (more formal) mean “no matter…”. They are followed by a question word, a choice (A还是B) or 多么 + adjective, and the main clause needs 都 or 也: 不管谁来，我们都欢迎 (No matter who comes, we welcome them). 无论你去哪儿，我都跟你去 (Wherever you go, I'll go with you). 不管天气好不好，我们都去 (Whether the weather is good or not, we'll go). 不管多忙，他每天都锻炼 (No matter how busy, he exercises every day).",
          "不管 (ярианд) ба 无论 (илүү албан) нь “ямар ч байсан” гэсэн утгатай. Дараа нь асуух үг, сонголт (A还是B) эсвэл 多么 + тэмдэг нэр ирж, үндсэн өгүүлбэрт 都 эсвэл 也 заавал хэрэгтэй: 不管谁来，我们都欢迎 (Хэн ирсэн ч бид угтана). 无论你去哪儿，我都跟你去 (Чи хаа ч явсан би чамтай хамт явна). 不管天气好不好，我们都去 (Цаг агаар сайн ч муу ч бид явна). 不管多忙，他每天都锻炼 (Хичнээн завгүй ч тэр өдөр бүр дасгал хийдэг).",
        ),
      ),
      note(bi("Compare with 如果…就: 如果 is one possible case; 不管…都 covers every case.", "如果…就-тай харьцуул: 如果 нь нэг боломжит тохиолдол; 不管…都 нь бүх тохиолдлыг хамарна.")),
    ],
    vocabulary: [
      w("不管", "bùguǎn", "no matter", "ямар ч байсан"),
      w("无论", "wúlùn", "regardless of", "хамаарахгүйгээр"),
      w("多么", "duōme", "how (adj.)", "хичнээн"),
      w("传统", "chuántǒng", "tradition", "уламжлал"),
      w("习俗", "xísú", "custom", "заншил"),
      w("节日", "jiérì", "festival, holiday", "баяр ёслол"),
      w("尊重", "zūnzhòng", "to respect", "хүндэтгэх"),
      w("坚持", "jiānchí", "to persist", "тууштай үргэлжлүүлэх"),
    ],
    examples: [
      ex("不管谁来，我们都欢迎。", "Bùguǎn shéi lái, wǒmen dōu huānyíng.", "Хэн ирсэн ч бид угтана."),
      ex("无论你去哪儿，我都跟你去。", "Wúlùn nǐ qù nǎr, wǒ dōu gēn nǐ qù.", "Чи хаа ч явсан би чамтай хамт явна."),
      ex("不管多忙，他每天都坚持锻炼。", "Bùguǎn duō máng, tā měi tiān dōu jiānchí duànliàn.", "Хичнээн завгүй ч тэр өдөр бүр тууштай дасгал хийдэг."),
      ex("我们要尊重每个国家的传统。", "Wǒmen yào zūnzhòng měi ge guójiā de chuántǒng.", "Бид улс бүрийн уламжлалыг хүндэтгэх ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("What must the main clause contain?", "Үндсэн өгүүлбэр юуг агуулах ёстой вэ?"), [bi("就", "就"), bi("才", "才"), bi("都 / 也", "都 / 也")], 2),
      q("q2", bi("“No matter who comes…” is…", "“Хэн ирсэн ч…” нь…"), [bi("不管谁来，都…", "不管谁来，都…"), bi("如果谁来，就…", "如果谁来，就…"), bi("因为谁来，所以…", "因为谁来，所以…")], 0),
      q("q3", bi("无论 is…", "无论 бол…"), [bi("slang only", "зөвхөн хэлц"), bi("a bit more formal than 不管", "不管-ээс арай албан"), bi("a question word", "асуух үг")], 1),
    ]),
  },
);

const duiLaishuo = lesson(
  "dui-laishuo-guanyu",
  bi("对…来说, 关于, 对…感兴趣", "对…来说, 关于, 对…感兴趣"),
  bi("Give your point of view and name the topic.", "Өөрийн байр суурийг хэлж, сэдвийг нэрлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Viewpoint and topic", "Байр суурь ба сэдэв"),
        bi(
          "对…来说 = “for…, from the point of view of…”: 对年轻人来说，网络是生活的一部分 (For young people the internet is part of life). 对我来说，家人最重要 (For me family is most important).\n\n关于 = “about, concerning”, used for topics: 关于这个问题，我有一些想法 (Regarding this question, I have some ideas). 这是一本关于蒙古历史的书 (This is a book about Mongolian history).\n\nOther 对 patterns: 对…感兴趣 (be interested in), 对…有帮助 (be helpful to), 对…好 / 不好 (be good / bad for): 运动对身体很好.",
          "对…来说 = “…-д хувьд, …-ийн үүднээс”: 对年轻人来说，网络是生活的一部分 (Залуучуудын хувьд интернэт бол амьдралын нэг хэсэг). 对我来说，家人最重要 (Миний хувьд гэр бүл хамгийн чухал).\n\n关于 = “-ийн тухай”, сэдвийг нэрлэнэ: 关于这个问题，我有一些想法 (Энэ асуудлын талаар надад зарим санаа бий). 这是一本关于蒙古历史的书 (Энэ бол Монголын түүхийн тухай ном).\n\nБусад 对-ийн хэлбэр: 对…感兴趣 (…-д сонирхолтой), 对…有帮助 (…-д тустай), 对…好 / 不好 (…-д сайн / муу): 运动对身体很好.",
        ),
      ),
    ],
    vocabulary: [
      w("对…来说", "duì… láishuō", "for…, as far as… is concerned", "…-ийн хувьд"),
      w("关于", "guānyú", "about, regarding", "-ийн тухай"),
      w("感兴趣", "gǎn xìngqù", "to be interested", "сонирхох"),
      w("帮助", "bāngzhù", "help; to help", "тусламж; туслах"),
      w("文化", "wénhuà", "culture", "соёл"),
      w("社会", "shèhuì", "society", "нийгэм"),
      w("年轻人", "niánqīngrén", "young people", "залуучууд"),
      w("重要", "zhòngyào", "important", "чухал"),
    ],
    examples: [
      ex("对我来说，家人最重要。", "Duì wǒ láishuō, jiārén zuì zhòngyào.", "Миний хувьд гэр бүл хамгийн чухал."),
      ex("这是一本关于蒙古历史的书。", "Zhè shì yì běn guānyú Měnggǔ lìshǐ de shū.", "Энэ бол Монголын түүхийн тухай ном."),
      ex("很多外国人对蒙古文化很感兴趣。", "Hěn duō wàiguórén duì Měnggǔ wénhuà hěn gǎn xìngqù.", "Олон гадаадын хүн Монголын соёлыг сонирхдог."),
      ex("运动对身体很有帮助。", "Yùndòng duì shēntǐ hěn yǒu bāngzhù.", "Спорт биед маш тустай."),
    ],
    quiz: quiz([
      q("q1", bi("“I'm interested in music” is…", "“Би хөгжимд сонирхолтой” нь…"), [bi("我对音乐很感兴趣。", "我对音乐很感兴趣。"), bi("我关于音乐很感兴趣。", "我关于音乐很感兴趣。"), bi("我来说音乐感兴趣。", "我来说音乐感兴趣。")], 0),
      q("q2", bi("关于 introduces…", "关于 нь…"), [bi("a viewpoint", "байр суурийг эхлүүлнэ"), bi("a topic", "сэдвийг эхлүүлнэ"), bi("a reason", "шалтгааныг эхлүүлнэ")], 1),
      q("q3", bi("对…来说 means…", "对…来说 гэдэг нь…"), [bi("because of", "учир нь"), bi("after that", "тэгээд"), bi("for…, from the view of…", "…-ийн хувьд")], 2),
    ]),
  },
);

const festivalReading = lesson(
  "naadam-and-tsagaan-sar",
  bi("Reading: Naadam and Tsagaan Sar", "Уншлага: Наадам ба Цагаан сар"),
  bi("A short text about Mongolian festivals, with the grammar of this module.", "Монголын баярын тухай богино ном, энэ модулийн дүрэмтэй."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text: 蒙古的节日", "Ном: 蒙古的节日"),
        bi(
          "蒙古有很多传统节日，其中最有名的是那达慕和白月。\n\n那达慕在每年七月举行，有摔跤、赛马和射箭三种比赛。虽然比赛很累，但是大家都很高兴。不管天气多热，人们都会去体育场看比赛。\n\n白月是蒙古人的新年，一般在二月。过节以前，家人要先打扫房子，然后准备很多吃的，比如包子、奶茶和奶制品。大家见面的时候，一边问好，一边互相敬酒。对蒙古人来说，白月是和家人在一起的最重要的时间。\n\n(Mongolia has many traditional festivals; the best known are Naadam and Tsagaan Sar. Naadam is held every July with wrestling, horse racing and archery. Although the contests are tiring, everyone is happy. No matter how hot, people go to the stadium. Tsagaan Sar is the Mongolian New Year, generally in February. Before it, families first clean the house, then prepare lots of food such as buuz, milk tea and dairy products. When people meet, they greet and offer drinks at the same time. For Mongolians it is the most important time to be with family.)",
          "蒙古有很多传统节日，其中最有名的是那达慕和白月。\n\n那达慕在每年七月举行，有摔跤、赛马和射箭三种比赛。虽然比赛很累，但是大家都很高兴。不管天气多热，人们都会去体育场看比赛。\n\n白月是蒙古人的新年，一般在二月。过节以前，家人要先打扫房子，然后准备很多吃的，比如包子、奶茶和奶制品。大家见面的时候，一边问好，一边互相敬酒。对蒙古人来说，白月是和家人在一起的最重要的时间。\n\n(Монголд уламжлалт баяр олон бий; хамгийн алдартай нь Наадам ба Цагаан сар. Наадам жил бүрийн долдугаар сард болж, барилдаан, морь уралдаан, сур харваа гэсэн гурван төрөлтэй. Тэмцээн ядаргаатай ч бүгд баяртай. Хичнээн халуун байсан ч хүмүүс цэнгэлдэх рүү очдог. Цагаан сар бол монголчуудын шинэ жил, ерөнхийдөө хоёрдугаар сард. Баярын өмнө гэр бүл эхлээд гэрээ цэвэрлэж, дараа нь бууз, сүүтэй цай, цагаан идээ зэргийг бэлтгэнэ. Уулзахдаа мэндлэж байгаад бие биедээ архи барина. Монголчуудын хувьд Цагаан сар бол гэр бүлтэйгээ хамт байх хамгийн чухал цаг.)",
        ),
      ),
      note(bi("Find: 虽然…但是, 不管…都, 先…然后, 一边…一边, 对…来说.", "Хайх: 虽然…但是, 不管…都, 先…然后, 一边…一边, 对…来说.")),
    ],
    vocabulary: [
      w("那达慕", "Nàdámù", "Naadam", "Наадам"),
      w("摔跤", "shuāijiāo", "wrestling", "барилдаан"),
      w("赛马", "sàimǎ", "horse racing", "морь уралдаан"),
      w("射箭", "shèjiàn", "archery", "сур харваа"),
      w("白月", "Báiyuè", "Tsagaan Sar (White Moon)", "Цагаан сар"),
      w("奶茶", "nǎichá", "milk tea", "сүүтэй цай"),
      w("打扫", "dǎsǎo", "to clean", "цэвэрлэх"),
      w("敬酒", "jìngjiǔ", "to offer a toast", "архи барих"),
    ],
    examples: [
      ex("那达慕有摔跤、赛马和射箭三种比赛。", "Nàdámù yǒu shuāijiāo, sàimǎ hé shèjiàn sān zhǒng bǐsài.", "Наадамд барилдаан, морь уралдаан, сур харваа гэсэн гурван төрөл бий."),
      ex("过节以前，家人要先打扫房子，然后准备吃的。", "Guòjié yǐqián, jiārén yào xiān dǎsǎo fángzi, ránhòu zhǔnbèi chī de.", "Баярын өмнө гэр бүл эхлээд гэрээ цэвэрлэж, дараа нь хоол бэлтгэнэ."),
      ex("对蒙古人来说，白月最重要。", "Duì Měnggǔrén láishuō, Báiyuè zuì zhòngyào.", "Монголчуудын хувьд Цагаан сар хамгийн чухал."),
    ],
    quiz: quiz([
      q("q1", bi("Which is NOT one of the three Naadam contests?", "Наадмын гурван төрлийн аль нь биш вэ?"), [bi("摔跤", "摔跤"), bi("射箭", "射箭"), bi("踢足球", "踢足球"), bi("赛马", "赛马")], 2),
      q("q2", bi("What do families do before Tsagaan Sar?", "Цагаан сарын өмнө гэр бүл юу хийдэг вэ?"), [bi("Clean the house, then prepare food", "Гэрээ цэвэрлээд, хоол бэлтгэнэ"), bi("Travel abroad", "Гадаад явна"), bi("Hold a race", "Уралдаан зохионо")], 0),
      q("q3", bi("When is Naadam held?", "Наадам хэзээ болдог вэ?"), [bi("February", "Хоёрдугаар сард"), bi("July", "Долдугаар сард"), bi("October", "Аравдугаар сард")], 1),
    ]),
  },
);

/* ───────────── Module 10: Review and practice ───────────── */

const reviewVerbs = lesson(
  "review-ba-bei-complements",
  bi("Review: 把, 被 and complements", "Давтлага: 把, 被, нэмэлтүүд"),
  bi("Put the sentence patterns of B1 side by side.", "B1-ийн өгүүлбэрийн хэлбэрүүдийг зэрэгцүүлэн харах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Three ways to say one thing", "Нэг зүйлийг гурван янзаар хэлэх"),
        bi(
          "Active: 小偷偷了我的手机。\n把: 小偷把我的手机偷走了。 (The thief took my phone away.)\n被: 我的手机被小偷偷走了。 (My phone was stolen by the thief.)\n\nChoose 把 when you stress what happens to a specific thing, 被 when the receiver is the topic and the event is unpleasant or unexpected. In both, the verb needs a result: 了, 走, 坏, 完, 成, 给, 在.",
          "Үйлт бус: 小偷偷了我的手机。\n把: 小偷把我的手机偷走了。 (Хулгайч миний утсыг аваад явсан.)\n被: 我的手机被小偷偷走了。 (Миний утсыг хулгайч хулгайлсан.)\n\nТодорхой зүйлд юу хийснийг онцлохдоо 把, хүлээн авагч нь сэдэв бөгөөд явдал таагүй эсвэл гэнэтийн үед 被-г сонго. Хоёуланд нь үйл үг үр дүнтэй байх ёстой: 了, 走, 坏, 完, 成, 给, 在.",
        ),
      ),
      text(
        bi("Complements at a glance", "Нэмэлтүүдийн товч"),
        bi(
          "Result: 做完, 找到, 听懂 (negative 没). Direction: 走进来, 拿出去. Potential: 听得懂 / 听不懂, 去得了 / 去不了, 买得起 / 买不起. Degree: 说得很好, 跑得比我快. Every one of these comes directly after the verb; the object goes before the verb (with 把) or after the complement.",
          "Үр дүн: 做完, 找到, 听懂 (үгүйсгэл 没). Чиглэл: 走进来, 拿出去. Чадамж: 听得懂 / 听不懂, 去得了 / 去不了, 买得起 / 买不起. Зэрэг: 说得很好, 跑得比我快. Эдгээр бүгд үйл үгийн шууд ард орно; тусагдахуун нь (把-тай бол) үйл үгийн өмнө, эсвэл нэмэлтийн ард ирнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("小偷", "xiǎotōu", "thief", "хулгайч"),
      w("走进来", "zǒu jìnlai", "to walk in", "алхаж орж ирэх"),
      w("拿出去", "ná chūqu", "to take out", "аваад гарах"),
      w("结果", "jiéguǒ", "result", "үр дүн"),
      w("句子", "jùzi", "sentence", "өгүүлбэр"),
      w("语法", "yǔfǎ", "grammar", "дүрэм"),
      w("掌握", "zhǎngwò", "to master", "эзэмших"),
      w("容易", "róngyì", "easy", "хялбар"),
    ],
    examples: [
      ex("小偷把我的手机偷走了。", "Xiǎotōu bǎ wǒ de shǒujī tōuzǒu le.", "Хулгайч миний утсыг аваад явсан."),
      ex("我的手机被小偷偷走了。", "Wǒ de shǒujī bèi xiǎotōu tōuzǒu le.", "Миний утсыг хулгайч хулгайлсан."),
      ex("这句话我听不懂。", "Zhè jù huà wǒ tīng bu dǒng.", "Энэ өгүүлбэрийг би ойлгохгүй байна."),
      ex("他汉语说得比我流利。", "Tā Hànyǔ shuō de bǐ wǒ liúlì.", "Тэр хятад хэлийг надаас чөлөөтэй ярьдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("我把书看。", "我把书看。"), bi("我把书看完了。", "我把书看完了。"), bi("我看把书完了。", "我看把书完了。")], 1),
      q("q2", bi("“My bike was stolen” is…", "“Миний дугуйг хулгайлсан” нь…"), [bi("我的自行车被偷了。", "我的自行车被偷了。"), bi("我的自行车把偷了。", "我的自行车把偷了。"), bi("我的自行车比偷了。", "我的自行车比偷了。")], 0),
      q("q3", bi("“Can't understand (listening)” is…", "“Сонсоод ойлгохгүй” нь…"), [bi("没听懂得", "没听懂得"), bi("听不了", "听不了"), bi("听不懂", "听不懂")], 2),
    ]),
  },
);

const reviewConnectors = lesson(
  "review-connectors",
  bi("Review: connecting ideas", "Давтлага: санааг холбох"),
  bi("Join sentences with reason, contrast, condition and degree.", "Шалтгаан, эсрэг, нөхцөл, зэргээр өгүүлбэрүүдийг холбох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Pairs to remember", "Цээжлэх хосууд"),
        bi(
          "Reason: 因为…所以… / 既然…就…\nContrast: 虽然…但是… / 不但…而且…\nCondition: 如果(要是)…就… / 只要…就… / 只有…才… / 不管…都…\nSequence: 先…然后… / 一…就… / 一边…一边…\nDegree: 越来越… / 越…越… / 连…都… / 除了…以外\n\nIn Chinese the first half sets the scene and the second half states the point, so the pair is usually complete: 虽然…，但是…, never 虽然…，所以….",
          "Шалтгаан: 因为…所以… / 既然…就…\nЭсрэг: 虽然…但是… / 不但…而且…\nНөхцөл: 如果(要是)…就… / 只要…就… / 只有…才… / 不管…都…\nДараалал: 先…然后… / 一…就… / 一边…一边…\nЗэрэг: 越来越… / 越…越… / 连…都… / 除了…以外\n\nХятад хэлэнд эхний хэсэг нөхцөл байдлыг тодорхойлж, хоёр дахь хэсэг гол санааг хэлдэг тул хос нь ихэвчлэн бүтэн байна: 虽然…，但是…, хэзээ ч 虽然…，所以… биш.",
        ),
      ),
      note(bi("只要 gives an easy condition (as long as); 只有 gives the only condition (only if) and needs 才: 只有努力，才能成功.", "只要 нь хөнгөн нөхцөл (хүртэл); 只有 нь цорын ганц нөхцөл (зөвхөн) бөгөөд 才-тэй хамт ирнэ: 只有努力，才能成功.")),
    ],
    vocabulary: [
      w("成功", "chénggōng", "to succeed; success", "амжилтад хүрэх; амжилт"),
      w("既然", "jìrán", "since, now that", "аль хэдийн"),
      w("只要", "zhǐyào", "as long as", "хэрвээ л"),
      w("只有", "zhǐyǒu", "only if", "зөвхөн"),
      w("除了", "chúle", "apart from", "-аас гадна"),
      w("越…越…", "yuè… yuè…", "the more… the more…", "хэдий чинээ… төдий чинээ…"),
      w("而且", "érqiě", "and moreover", "түүнээс гадна"),
      w("连…都", "lián… dōu", "even…", "бүр …ч гэсэн"),
    ],
    examples: [
      ex("只有努力，才能成功。", "Zhǐyǒu nǔlì, cái néng chénggōng.", "Зөвхөн хичээж байж амжилтад хүрнэ."),
      ex("既然你累了，就早点儿休息吧。", "Jìrán nǐ lèi le, jiù zǎodiǎnr xiūxi ba.", "Чи ядарсан юм чинь эрт амар."),
      ex("他不但会说中文，而且会说日语。", "Tā búdàn huì shuō Zhōngwén, érqiě huì shuō Rìyǔ.", "Тэр хятадаар ярьдаг төдийгүй япон хэлээр ч ярьдаг."),
      ex("连小孩子都知道这件事。", "Lián xiǎo háizi dōu zhīdào zhè jiàn shì.", "Бүр жижиг хүүхэд ч энэ явдлыг мэднэ."),
    ],
    quiz: quiz([
      q("q1", bi("Which pair is correct?", "Аль хос зөв бэ?"), [bi("虽然…所以…", "虽然…所以…"), bi("只有…才…", "只有…才…"), bi("因为…但是…", "因为…但是…")], 1),
      q("q2", bi("“As long as you try, you will…” uses…", "“Хичээж байвал…” нь…хэрэглэнэ."), [bi("只要…就…", "只要…就…"), bi("只有…才…", "只有…才…"), bi("除了…以外", "除了…以外")], 0),
      q("q3", bi("“Even a child knows” is…", "“Бүр хүүхэд ч мэднэ” нь…"), [bi("越小孩子越知道", "越小孩子越知道"), bi("连小孩子都知道", "连小孩子都知道"), bi("一小孩子就知道", "一小孩子就知道")], 1),
    ]),
  },
);

const writingPractice = lesson(
  "writing-a-short-essay",
  bi("Writing a short essay", "Богино эсседэх"),
  bi("Organise a paragraph with 首先, 其次, 最后 and 总之.", "首先, 其次, 最后, 总之-ээр догол мөрийг зохион байгуулах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Structure of an opinion", "Саналын бүтэц"),
        bi(
          "A short opinion text at B1 follows a simple frame:\n1. State your view: 我认为…… / 我觉得……\n2. Give reasons in order: 首先…… (first), 其次…… (second), 最后…… (finally)\n3. Admit another side: 虽然……，但是……\n4. Conclude: 总之…… (in short) / 所以……\n\nExample: 我认为学外语很重要。首先，它对工作有帮助；其次，可以了解别的文化；最后，学得越多，越有意思。总之，不管学什么语言，都要坚持。",
          "B1 түвшний богино санал бичвэр энгийн бүтэцтэй:\n1. Байр сууриа хэл: 我认为…… / 我觉得……\n2. Шалтгааныг дарааллаар: 首先…… (нэгдүгээрт), 其次…… (хоёрдугаарт), 最后…… (эцэст нь)\n3. Нөгөө талыг хүлээн зөвшөөр: 虽然……，但是……\n4. Дүгнэ: 总之…… (товчхондоо) / 所以……\n\nЖишээ: 我认为学外语很重要。首先，它对工作有帮助；其次，可以了解别的文化；最后，学得越多，越有意思。总之，不管学什么语言，都要坚持。",
        ),
      ),
      note(bi("Tip: write short sentences, check every verb for a needed 了, 过 or complement, and read the text aloud once.", "Зөвлөгөө: богино өгүүлбэр бич, үйл үг бүрт хэрэгтэй 了, 过, нэмэлт байгаа эсэхийг шалга, нэг удаа чангаар унш.")),
    ],
    vocabulary: [
      w("认为", "rènwéi", "to think, consider", "гэж үзэх"),
      w("首先", "shǒuxiān", "first of all", "нэгдүгээрт"),
      w("其次", "qícì", "secondly", "хоёрдугаарт"),
      w("总之", "zǒngzhī", "in short", "товчхондоо"),
      w("外语", "wàiyǔ", "foreign language", "гадаад хэл"),
      w("了解", "liǎojiě", "to understand, learn about", "мэдэх, танилцах"),
      w("意见", "yìjiàn", "opinion", "санал бодол"),
      w("段", "duàn", "paragraph", "догол мөр"),
    ],
    examples: [
      ex("我认为学外语很重要。", "Wǒ rènwéi xué wàiyǔ hěn zhòngyào.", "Миний бодлоор гадаад хэл сурах нь маш чухал."),
      ex("首先，它对工作有帮助。", "Shǒuxiān, tā duì gōngzuò yǒu bāngzhù.", "Нэгдүгээрт, энэ нь ажилд тустай."),
      ex("其次，可以了解别的文化。", "Qícì, kěyǐ liǎojiě bié de wénhuà.", "Хоёрдугаарт, бусад соёлтой танилцаж болно."),
      ex("总之，不管学什么语言，都要坚持。", "Zǒngzhī, bùguǎn xué shénme yǔyán, dōu yào jiānchí.", "Товчхондоо, ямар хэл сурсан ч тууштай байх хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Which word begins the conclusion?", "Аль үг дүгнэлтийг эхлүүлэх вэ?"), [bi("首先", "首先"), bi("其次", "其次"), bi("总之", "总之")], 2),
      q("q2", bi("“First of all” is…", "“Нэгдүгээрт” нь…"), [bi("首先", "首先"), bi("最后", "最后"), bi("其实", "其实")], 0),
      q("q3", bi("To state your view, begin with…", "Байр сууриа хэлэхдээ…гэж эхэл."), [bi("总之…", "总之…"), bi("我认为…", "我认为…"), bi("结果…", "结果…")], 1),
    ]),
  },
);

const readingPractice = lesson(
  "reading-a-year-in-beijing",
  bi("Reading: a year in Beijing", "Уншлага: Бээжин дэх нэг жил"),
  bi("Read a longer text and spot the B1 patterns.", "Урт бичвэрийг уншиж, B1-ийн хэлбэрүүдийг олох."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Text: 我在北京的一年", "Ном: 我在北京的一年"),
        bi(
          "去年九月，我来北京留学。刚到的时候，我什么都听不懂，也不敢说话。虽然很难，但是我每天都坚持练习。我先预习，然后上课，最后复习。\n\n一个月以后，我的汉语越来越好了。我常常一边坐地铁，一边听中文歌。有一次，我把手机忘在出租车上，司机居然给我打了电话！我终于明白了：不管在哪儿，好人都很多。\n\n现在我已经习惯了这里的生活。对我来说，这一年是最难忘的一年。\n\n(Last September I came to Beijing to study. When I had just arrived, I couldn't understand anything and didn't dare to speak. Although it was hard, I practised every day: first preview, then class, and finally review. A month later my Chinese was getting better and better. I often listened to Chinese songs on the metro. Once I left my phone in a taxi and the driver actually phoned me! I finally understood: wherever you are, there are many good people. Now I'm used to life here. For me, this was the most unforgettable year.)",
          "去年九月，我来北京留学。刚到的时候，我什么都听不懂，也不敢说话。虽然很难，但是我每天都坚持练习。我先预习，然后上课，最后复习。\n\n一个月以后，我的汉语越来越好了。我常常一边坐地铁，一边听中文歌。有一次，我把手机忘在出租车上，司机居然给我打了电话！我终于明白了：不管在哪儿，好人都很多。\n\n现在我已经习惯了这里的生活。对我来说，这一年是最难忘的一年。\n\n(Өнгөрсөн оны есдүгээр сард би Бээжинд сурахаар ирсэн. Дөнгөж ирэхэд юу ч ойлгохгүй, ярихаас ч зүрхлэхгүй байсан. Хэцүү ч би өдөр бүр тууштай дадлага хийсэн: эхлээд өмнө нь уншаад, дараа нь хичээлд орж, эцэст нь давтсан. Сарын дараа хятад хэл маань улам сайн болсон. Би метронд явж байхдаа хятад дуу сонсдог болсон. Нэг удаа би утсаа таксинд мартсан чинь жолооч над руу залгасан! Би эцэст нь ойлгосон: хаана ч сайн хүн олон. Одоо би энд амьдралд дассан. Миний хувьд энэ жил хамгийн мартагдашгүй жил байлаа.)",
        ),
      ),
      note(bi("Find: 听不懂, 虽然…但是, 先…然后, 越来越, 一边…一边, 把…忘在, 居然, 终于, 不管…都, 对…来说.", "Хайх: 听不懂, 虽然…但是, 先…然后, 越来越, 一边…一边, 把…忘在, 居然, 终于, 不管…都, 对…来说.")),
    ],
    vocabulary: [
      w("刚", "gāng", "just (now)", "дөнгөж"),
      w("敢", "gǎn", "to dare", "зүрхлэх"),
      w("地铁", "dìtiě", "metro, subway", "метро"),
      w("出租车", "chūzūchē", "taxi", "такси"),
      w("司机", "sījī", "driver", "жолооч"),
      w("明白", "míngbai", "to understand", "ойлгох"),
      w("习惯", "xíguàn", "to get used to", "дасах"),
      w("难忘", "nánwàng", "unforgettable", "мартагдашгүй"),
    ],
    examples: [
      ex("刚到的时候，我什么都听不懂。", "Gāng dào de shíhou, wǒ shénme dōu tīng bu dǒng.", "Дөнгөж ирэхэд би юу ч ойлгохгүй байсан."),
      ex("我把手机忘在出租车上了。", "Wǒ bǎ shǒujī wàng zài chūzūchē shàng le.", "Би утсаа таксинд мартчихсан."),
      ex("司机居然给我打了电话！", "Sījī jūrán gěi wǒ dǎ le diànhuà!", "Жолооч над руу залгачихсан юм!"),
      ex("对我来说，这一年最难忘。", "Duì wǒ láishuō, zhè yì nián zuì nánwàng.", "Миний хувьд энэ жил хамгийн мартагдашгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Where did the writer leave the phone?", "Зохиолч утсаа хаана мартсан бэ?"), [bi("On the metro", "Метронд"), bi("In a taxi", "Таксинд"), bi("At school", "Сургуульд")], 1),
      q("q2", bi("How does the writer study?", "Зохиолч хэрхэн суралцсан бэ?"), [bi("Preview, class, review", "Урьдчилан унших, хичээл, давтах"), bi("Only review", "Зөвхөн давтах"), bi("Only class", "Зөвхөн хичээл")], 0),
      q("q3", bi("What did the writer learn from the story?", "Зохиолч энэ явдлаас юу ойлгосон бэ?"), [bi("Taxis are expensive", "Такси үнэтэй"), bi("Phones are useful", "Утас хэрэгтэй"), bi("There are many good people everywhere", "Хаана ч сайн хүн олон")], 2),
    ]),
  },
);

const assessment = lesson(
  "b1-assessment",
  bi("B1 assessment", "B1 түвшний шалгалт"),
  bi("Ten questions on the grammar of the whole course.", "Бүх курсийн дүрмийн арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Final check", "Төгсгөлийн шалгалт"),
        bi(
          "Answer the ten questions below. They cover result, potential and degree complements, 把 and 被, comparisons, and the connectors you have met in modules 1–9. Pass mark: 60%. If a question is hard, go back to the lesson with the same pattern and try again.",
          "Доорх арван асуултад хариул. Үр дүн, чадамж, зэргийн нэмэлт, 把 ба 被, харьцуулалт, 1–9-р модульд үзсэн холбоос үгсийг хамарсан. Тэнцэх босго: 60%. Хэцүү асуулт гарвал ижил хэлбэртэй хичээл рүүгээ буцаж дахин үз.",
        ),
      ),
    ],
    vocabulary: [
      w("复习", "fùxí", "to review", "давтах"),
      w("考试", "kǎoshì", "exam", "шалгалт"),
      w("语法", "yǔfǎ", "grammar", "дүрэм"),
      w("进步", "jìnbù", "to make progress", "ахих"),
      w("通过", "tōngguò", "to pass", "тэнцэх"),
      w("继续", "jìxù", "to continue", "үргэлжлүүлэх"),
    ],
    examples: [
      ex("你的汉语进步得很快。", "Nǐ de Hànyǔ jìnbù de hěn kuài.", "Таны хятад хэл маш хурдан ахисан."),
      ex("我要继续努力学习。", "Wǒ yào jìxù nǔlì xuéxí.", "Би үргэлжлүүлэн хичээнгүйлэн суралцана."),
      ex("祝你考试顺利！", "Zhù nǐ kǎoshì shùnlì!", "Шалгалт чинь амжилттай болтугай!"),
    ],
    quiz: quiz([
      q("q1", bi("“I haven't finished my homework.”", "“Би даалгавраа хийж дуусаагүй байна.”"), [bi("我不做完作业。", "我不做完作业。"), bi("我没做完作业。", "我没做完作业。"), bi("我没做作业完。", "我没做作业完。")], 1),
      q("q2", bi("“She sings very well.”", "“Тэр маш сайн дуулдаг.”"), [bi("她唱歌唱得很好。", "她唱歌唱得很好。"), bi("她唱得歌很好。", "她唱得歌很好。"), bi("她很好唱歌。", "她很好唱歌。")], 0),
      q("q3", bi("“This phone is more expensive than that one.”", "“Энэ утас тэр утснаас үнэтэй.”"), [bi("这个手机比那个很贵。", "这个手机比那个很贵。"), bi("这个手机很比那个贵。", "这个手机很比那个贵。"), bi("这个手机比那个贵。", "这个手机比那个贵。")], 2),
      q("q4", bi("“Although it's hard, I like it.”", "“Хэцүү ч надад таалагддаг.”"), [bi("虽然很难，所以我喜欢。", "虽然很难，所以我喜欢。"), bi("虽然很难，但是我喜欢。", "虽然很难，但是我喜欢。"), bi("因为很难，但是我喜欢。", "因为很难，但是我喜欢。")], 1),
      q("q5", bi("“My wallet was stolen.”", "“Миний түрийвчийг хулгайлсан.”"), [bi("我的钱包被偷了。", "我的钱包被偷了。"), bi("我的钱包把偷了。", "我的钱包把偷了。"), bi("我的钱包偷被了。", "我的钱包偷被了。")], 0),
      q("q6", bi("“I can't afford it.”", "“Миний мөнгө хүрэхгүй.”"), [bi("我买不到。", "我买不到。"), bi("我买不起。", "我买不起。"), bi("我买不了得。", "我买不了得。")], 1),
      q("q7", bi("“No matter who comes, we welcome them.”", "“Хэн ирсэн ч бид угтана.”"), [bi("如果谁来，我们就欢迎。", "如果谁来，我们就欢迎。"), bi("因为谁来，我们欢迎。", "因为谁来，我们欢迎。"), bi("不管谁来，我们都欢迎。", "不管谁来，我们都欢迎。")], 2),
      q("q8", bi("“Please translate this into Mongolian.”", "“Үүнийг монгол хэл рүү орчуулна уу.”"), [bi("请把这个翻译成蒙古语。", "请把这个翻译成蒙古语。"), bi("请这个翻译把蒙古语。", "请这个翻译把蒙古语。"), bi("请翻译给蒙古语这个。", "请翻译给蒙古语这个。")], 0),
      q("q9", bi("“Only if you work hard will you succeed.”", "“Зөвхөн хичээвэл амжилтад хүрнэ.”"), [bi("只要努力，才能成功。", "只要努力，才能成功。"), bi("只有努力，才能成功。", "只有努力，才能成功。"), bi("只有努力，就能成功。", "只有努力，就能成功。")], 1),
      q("q10", bi("“It's getting hotter and hotter.”", "“Улам бүр халуун болж байна.”"), [bi("越来越很热了。", "越来越很热了。"), bi("越热越来了。", "越热越来了。"), bi("越来越热了。", "越来越热了。")], 2),
    ]),
  },
);

export const chineseB1Part2: Module[] = [
  mod("media-and-technology", bi("Media and technology", "Хэвлэл мэдээлэл ба технологи"), bi("Result and degree complements, 比 comparisons, 虽然…但是… and shopping online.", "Үр дүн ба зэргийн нэмэлт, 比-ийн харьцуулалт, 虽然…但是…, онлайн худалдаа."), [resultComplements, degreeComplement, biComparison, suiran, shoppingDialogue]),
  mod("education", bi("Education", "Боловсрол"), bi("因为…所以…, 把 with 给 and 成, 得了 / 不了, sequence words and applying abroad.", "因为…所以…, 把 + 给, 成, 得了 / 不了, дарааллын үгс, гадаадад суралцахаар материал өгөх."), [yinwei, baGeiCheng, potentialLiao, sequence, universityDialogue]),
  mod("culture-and-society", bi("Culture and society", "Соёл ба нийгэм"), bi("了, 着, 过 review, 被/让/叫, 不管…都…, 对…来说 and Mongolian festivals.", "了, 着, 过-ийн давтлага, 被/让/叫, 不管…都…, 对…来说, Монголын баяр."), [aspectReview, beiRangJiao, buguan, duiLaishuo, festivalReading]),
  mod("everyday-problems", bi("Everyday problems", "Өдөр тутмын асуудал"), bi("Polite requests, things going wrong, 要是, 万一, 不然, surprise words and a repair shop.", "Эелдэг хүсэлт, юм буруудах, 要是, 万一, 不然, гайхшралын үгс, засварын газар."), [politeRequests, wentWrong, yaoshi, unexpected, repairShop]),
  mod("review-and-practice", bi("Review and practice", "Давтлага ба дадлага"), bi("Review of 把, 被 and complements and connectors, a short essay, a reading and the B1 assessment.", "把, 被, нэмэлт ба холбоос үгсийн давтлага, богино эссэ, уншлага, B1 шалгалт."), [reviewVerbs, reviewConnectors, writingPractice, readingPractice, assessment]),
];
