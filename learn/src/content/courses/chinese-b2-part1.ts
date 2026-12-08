import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Chinese (Mandarin) — B2, modules 1–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a Chinese teacher. Reading = pinyin. */

const mod = (slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number: 0, title, summary, lessons });
/** A Chinese option that is the same in both platform languages. */
const c = (s: string): Bi => bi(s, s);

/* ───────────── Module 1: People and relationships ───────────── */

const zhiyaoJiu = lesson(
  "b2-zhiyao-jiu",
  bi("只要…就…: as long as", "只要…就…: …л бол хангалттай"),
  bi("State a sufficient condition: one thing is enough for the result.", "Хүрэлцээтэй нөхцөл хэлэх: нэг зүйл л байхад үр дүн гарна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("A sufficient condition", "Хүрэлцээтэй нөхцөл"),
        bi(
          "只要 A，就 B means “as long as A, then B”. A is enough to bring about B; it does not have to be the only way. 只要你努力，就一定能成功 (As long as you work hard, you will succeed). 只要有耐心，就能和孩子好好相处 (With patience, you can get along well with children).\n\n只要 goes at the start of the condition clause, and 就 must stand before the verb of the result clause. The result is often a modal: 就能, 就会, 就可以, 就不会. The subject can come before 只要 or after the comma: 你只要说一声，我就来.",
          "只要 A，就 B нь “А л байвал В болно” гэсэн утгатай. А нь В-г бий болгоход хангалттай, гэхдээ цорын ганц арга байх албагүй. 只要你努力，就一定能成功 (Чи хичээж л байвал заавал амжилтад хүрнэ). 只要有耐心，就能和孩子好好相处 (Тэвчээртэй л бол хүүхэдтэй сайн харилцаж чадна).\n\n只要 нөхцөлт өгүүлбэрийн эхэнд, 就 нь үр дүнгийн үйл үгийн өмнө орно. Үр дүн дээр ихэвчлэн 就能, 就会, 就可以, 就不会 гэх мэт тусгай үйл үг ордог. Эзэн нь 只要-ийн өмнө ч, таслалын ард ч орж болно: 你只要说一声，我就来.",
        ),
      ),
      text(
        bi("Common mistakes", "Түгээмэл алдаа"),
        bi(
          "1) Do not leave out 就. Chinese speakers expect the pair: 只要…就…. 2) Do not mix it with 只有…才…, which means the condition is the only way (next lesson). 3) 只要 can be followed by a noun or a short clause: 只要明天不下雨，我们就去爬山 (As long as it doesn't rain tomorrow, we will go hiking).\n\nA useful variant for negatives: 只要不…就…, “as long as you don't…”: 只要不迟到，老师就不会生气.",
          "1) 就-г орхиж болохгүй. Хятад хүн хос хэлбэрийг хүлээдэг: 只要…就…. 2) 只有…才… гэсэн хэлбэртэй бүү хольж хэрэглэ. Тэр нь нөхцөл цорын ганц арга гэсэн утгатай (дараагийн хичээл). 3) 只要-ийн ард нэр үг эсвэл богино өгүүлбэр орж болно: 只要明天不下雨，我们就去爬山 (Маргааш бороо ороогүй л бол бид уул авирна).\n\nҮгүйсгэлийн хэрэгтэй хувилбар: 只要不…就…, “… биш л бол”: 只要不迟到，老师就不会生气.",
        ),
      ),
    ],
    vocabulary: [
      w("只要", "zhǐyào", "as long as", "…л бол"),
      w("性格", "xìnggé", "personality, character", "зан чанар"),
      w("耐心", "nàixīn", "patience; patient", "тэвчээр; тэвчээртэй"),
      w("相处", "xiāngchǔ", "to get along with", "харилцах, нийцэх"),
      w("尊重", "zūnzhòng", "to respect", "хүндэтгэх"),
      w("矛盾", "máodùn", "conflict, contradiction", "зөрчил, маргаан"),
      w("合得来", "hé de lái", "to get along well (of people)", "сэтгэл нийлэх, зохицох"),
      w("互相", "hùxiāng", "each other", "бие биенээ"),
      w("年龄", "niánlíng", "age", "нас"),
    ],
    examples: [
      ex("只要你有耐心，就能和孩子好好相处。", "Zhǐyào nǐ yǒu nàixīn, jiù néng hé háizi hǎohāo xiāngchǔ.", "Чи тэвчээртэй л бол хүүхэдтэй сайн харилцаж чадна."),
      ex("只要大家互相尊重，就不会有太多矛盾。", "Zhǐyào dàjiā hùxiāng zūnzhòng, jiù bú huì yǒu tài duō máodùn.", "Хүн бүр бие биенээ хүндэлж л байвал нэг их зөрчил гарахгүй."),
      ex("只要你说一声，我就马上过来。", "Zhǐyào nǐ shuō yì shēng, wǒ jiù mǎshàng guòlái.", "Чи нэг хэлчихэд л би шууд очно."),
      ex("只要性格合得来，年龄差别不算什么。", "Zhǐyào xìnggé hé de lái, niánlíng chābié bú suàn shénme.", "Зан чанар нийлж байвал насны зөрүү ямар ч биш."),
    ],
    quiz: quiz([
      q("q1", bi("Which word completes the sentence? 只要你努力，____ 能成功。", "Аль үг өгүүлбэрийг гүйцээх вэ? 只要你努力，____ 能成功。"), [c("才"), c("就"), c("又"), c("还")], 1, bi("只要 is paired with 就.", "只要-ийн хос нь 就.")),
      q("q2", bi("“As long as you don't be late, the teacher won't be angry.”", "“Чи хоцрохгүй л бол багш уурлахгүй.”"), [c("只有不迟到，老师才不生气。"), c("只要不迟到，老师就不会生气。"), c("只要不迟到，老师才不会生气。")], 1),
      q("q3", bi("只要 A，就 B means that A is…", "只要 A，就 B-д А нь…"), [bi("the only way to get B", "В-д хүрэх цорын ганц арга"), bi("a reason that is not enough", "хүрэлцээгүй шалтгаан"), bi("enough to get B", "В-д хүрэхэд хангалттай")], 2),
      q("q4", bi("“As long as it does not rain, we will go.”", "“Бороо ороогүй л бол бид явна.”"), [c("只要不下雨，我们就去。"), c("只要下雨，我们就去。"), c("不下雨只要，我们去就。")], 0),
    ]),
  },
);

const zhiyouCai = lesson(
  "b2-zhiyou-cai",
  bi("只有…才…: only if", "只有…才…: зөвхөн … бол л"),
  bi("State a necessary condition: without it, the result will not happen.", "Зайлшгүй нөхцөл хэлэх: энэ нөхцөлгүйгээр үр дүн гарахгүй."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The only way", "Цорын ганц арга"),
        bi(
          "只有 A，才 B means “only if A, then B”. A is the one necessary condition; without A there is no B. 只有你亲自去道歉，她才会原谅你 (Only if you apologise in person will she forgive you). 只有真诚，才能赢得别人的信任 (Only sincerity can win other people's trust).\n\nCompare: 只要你来，我就高兴 (If you come, I'll be happy — others might also make me happy). 只有你来，我才高兴 (Only if you come will I be happy — nobody else will do). 才 here carries the feeling of “not until”, “only then”, so it often sounds a little strict or late.",
          "只有 A，才 B нь “зөвхөн А бол л В” гэсэн утгатай. А нь цорын ганц зайлшгүй нөхцөл, А байхгүй бол В байхгүй. 只有你亲自去道歉，她才会原谅你 (Чи өөрөө очиж уучлал гуймагц л тэр уучилна). 只有真诚，才能赢得别人的信任 (Үнэнч шударга байж л бусдын итгэлийг хүлээнэ).\n\nХарьцуул: 只要你来，我就高兴 (Чи ирвэл би баярлана; өөр зүйл ч баярлуулж магадгүй). 只有你来，我才高兴 (Зөвхөн чи ирвэл л би баярлана; өөр хэн ч болохгүй). Энд 才 нь “тэр үед л”, “дараа нь л” гэсэн мэдрэмжтэй тул арай хатуу, оройтсон сонсогдоно.",
        ),
      ),
      text(
        bi("Word order and emphasis", "Үгийн дараалал ба цохолт"),
        bi(
          "只有 is followed by the condition and can be placed before a subject: 只有他本人同意，这件事才能决定 (Only if he himself agrees can this be decided). 才 stands before the verb of the result clause, usually with 能 or 会. You can also stress the condition itself with 是…的 or put 才 after a time word: 只有周末我才有空 (Only at weekends am I free).\n\nBoth 只要…就 and 只有…才 can be shortened in speech, but in writing keep both halves. If you are unsure which to use, ask: “Is there any other way to get the result?” If yes, 只要…就; if no, 只有…才.",
          "只有-ийн ард нөхцөл орох бөгөөд эзний өмнө ч орж болно: 只有他本人同意，这件事才能决定 (Зөвхөн тэр өөрөө зөвшөөрвөл энэ асуудлыг шийдэж болно). 才 нь үр дүнгийн үйл үгийн өмнө, ихэвчлэн 能 эсвэл 会-тэй орно. Цаг заасан үгийн ард 才 тавьж болно: 只有周末我才有空 (Зөвхөн амралтын өдөр л би чөлөөтэй).\n\nЯриандаа хоёр хэсгийг товчилж болох ч бичихдээ хоёуланг нь хадгал. Алийг нь сонгохоо мэдэхгүй бол асуу: “Үр дүнд хүрэх өөр арга бий юу?” Бий бол 只要…就, байхгүй бол 只有…才.",
        ),
      ),
      note(bi("Trick for choosing: 只要…就 = “enough”; 只有…才 = “necessary”.", "Сонгох заль: 只要…就 = “хангалттай”; 只有…才 = “зайлшгүй”.")),
    ],
    vocabulary: [
      w("只有", "zhǐyǒu", "only if", "зөвхөн … бол"),
      w("真诚", "zhēnchéng", "sincere", "үнэн сэтгэлийн"),
      w("信任", "xìnrèn", "trust; to trust", "итгэл; итгэх"),
      w("赢得", "yíngdé", "to win, to earn", "хүлээн авах, олж авах"),
      w("陌生", "mòshēng", "unfamiliar, strange", "танихгүй, ойр биш"),
      w("联系", "liánxì", "to contact; contact", "холбоо барих; холбоо"),
      w("亲自", "qīnzì", "in person", "биечлэн, өөрөө"),
      w("原谅", "yuánliàng", "to forgive", "уучлах"),
      w("角度", "jiǎodù", "angle, point of view", "өнцөг, талаас"),
      w("对方", "duìfāng", "the other side", "эсрэг тал, нөгөө хүн"),
    ],
    examples: [
      ex("只有真诚，才能赢得别人的信任。", "Zhǐyǒu zhēnchéng, cái néng yíngdé biérén de xìnrèn.", "Үнэн сэтгэлтэй байж л бусдын итгэлийг хүлээнэ."),
      ex("只有经常联系，朋友才不会变得陌生。", "Zhǐyǒu jīngcháng liánxì, péngyou cái bú huì biàn de mòshēng.", "Байнга холбоотой байж л найз бие биедээ танихгүй болохгүй."),
      ex("只有他本人同意，这件事才能决定。", "Zhǐyǒu tā běnrén tóngyì, zhè jiàn shì cái néng juédìng.", "Зөвхөн тэр өөрөө зөвшөөрвөл энэ асуудлыг шийдэж болно."),
      ex("只有站在对方的角度想，才能真正理解他。", "Zhǐyǒu zhàn zài duìfāng de jiǎodù xiǎng, cái néng zhēnzhèng lǐjiě tā.", "Нөгөө хүний байр сууринаас бодож байж л түүнийг жинхэнэ ойлгоно."),
    ],
    quiz: quiz([
      q("q1", bi("Which pair expresses a NECESSARY condition?", "Аль хос ЗАЙЛШГҮЙ нөхцөлийг илэрхийлэх вэ?"), [c("只要…就…"), c("只有…才…"), c("既…又…"), c("虽然…但是…")], 1),
      q("q2", bi("“Only if you apologise in person will she forgive you.”", "“Чи биечлэн уучлал гуймагц л тэр уучилна.”"), [c("只要你亲自道歉，她才原谅你。"), c("只有你亲自道歉，她才会原谅你。"), c("只有你亲自道歉，她就会原谅你。")], 1),
      q("q3", bi("Which sentence says that nobody else will do?", "Аль өгүүлбэр өөр хэн ч болохгүй гэж хэлж байна вэ?"), [c("只要你来，我就高兴。"), c("你来我就高兴。"), c("只有你来，我才高兴。")], 2),
      q("q4", bi("Fill in: 只有周末我____有空。", "Нөхөж бич: 只有周末我____有空。"), [c("就"), c("才"), c("也"), c("都")], 1),
    ]),
  },
);

const jiYou = lesson(
  "b2-ji-you",
  bi("既…又…: both… and…", "既…又…: …ч …ч"),
  bi("Describe two qualities or actions of the same person or thing.", "Нэг хүн, зүйлийн хоёр шинж, үйлийг хамтад нь тодорхойлох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Two qualities at once", "Хоёр шинж зэрэг"),
        bi(
          "既 A 又 B means “both A and B”. A and B are usually adjectives or verb phrases of the same kind and the same type of meaning (both good, or both bad). 她既聪明又努力 (She is both clever and hard-working). 这个办法既省钱又省时间 (This method saves both money and time). You can use 也 instead of 又: 既…也… sounds slightly more formal and often follows 既是…也是….\n\nA common frame for people: 她既是我的同事，又是我最好的朋友 (She is both my colleague and my best friend).",
          "既 A 又 B нь “А ч, В ч” гэсэн утгатай. А ба В нь ихэвчлэн ижил төрлийн, ижил утга чиглэлийн (хоёулаа сайн, эсвэл хоёулаа муу) тэмдэг нэр эсвэл үйл үгийн хэллэг байна. 她既聪明又努力 (Тэр ухаалаг ч, хөдөлмөрч ч). 这个办法既省钱又省时间 (Энэ арга мөнгө ч, цаг ч хэмнэнэ). 又-ийн оронд 也 хэрэглэж болно: 既…也… арай албан ёсны сонсогдох бөгөөд 既是…也是… гэсэн хэлбэрт ихэвчлэн ордог.\n\nХүнийг тодорхойлох түгээмэл загвар: 她既是我的同事，又是我最好的朋友 (Тэр миний хамт олон ч, хамгийн сайн найз ч).",
        ),
      ),
      text(
        bi("Negatives and balance", "Үгүйсгэл ба тэнцвэр"),
        bi(
          "Negate both parts with 既不…也不…: 他既不爱说话，也不喜欢热闹 (He neither likes talking nor likes noise). Do not put 很 before 既. The two parts must be balanced: do not join a positive and a negative idea (✗ 既聪明又懒 sounds odd; use 虽然…但是 or 却 for contrast). In writing, 既…又… is more common than in speech, where people say 又…又…: 又高又瘦.",
          "Хоёр хэсгийг 既不…也不… гэж үгүйсгэнэ: 他既不爱说话，也不喜欢热闹 (Тэр ярих дургүй, шуугиан ч үзэхгүй). 既-ийн өмнө 很 тавьж болохгүй. Хоёр хэсэг тэнцүү байх ёстой: эерэг ба сөрөг утгыг холбож болохгүй (✗ 既聪明又懒 гэвэл хачин сонсогдоно; эсрэгцүүлэхэд 虽然…但是 эсвэл 却 хэрэглэ). Бичгийн хэлэнд 既…又… илүү түгээмэл, ярианд 又…又… гэдэг: 又高又瘦.",
        ),
      ),
    ],
    vocabulary: [
      w("既…又…", "jì… yòu…", "both… and…", "…ч …ч"),
      w("幽默", "yōumò", "humorous", "хошин, хөгжилтэй"),
      w("体贴", "tǐtiē", "considerate", "халамжтай, анхааралтай"),
      w("开朗", "kāilǎng", "cheerful, outgoing", "нээлттэй, цайлган"),
      w("外向", "wàixiàng", "extroverted", "нээлттэй, хүмүүстэй нөхөрсөг"),
      w("内向", "nèixiàng", "introverted", "дотогшоо, ичимхий"),
      w("热闹", "rènao", "lively, bustling", "шуугиантай, хөл хөдөлгөөнтэй"),
      w("省", "shěng", "to save", "хэмнэх"),
      w("同事", "tóngshì", "colleague", "хамт олон, хамтран ажиллагч"),
    ],
    examples: [
      ex("他既幽默又体贴，大家都喜欢他。", "Tā jì yōumò yòu tǐtiē, dàjiā dōu xǐhuan tā.", "Тэр хөгжилтэй ч, халамжтай ч тул бүгд түүнд дуртай."),
      ex("这个办法既省钱又省时间。", "Zhège bànfǎ jì shěng qián yòu shěng shíjiān.", "Энэ арга мөнгө ч, цаг ч хэмнэнэ."),
      ex("她既是我的同事，又是我最好的朋友。", "Tā jì shì wǒ de tóngshì, yòu shì wǒ zuì hǎo de péngyou.", "Тэр миний хамт олон ч, хамгийн сайн найз ч мөн."),
      ex("他既不爱说话，也不喜欢热闹。", "Tā jì bú ài shuōhuà, yě bù xǐhuan rènao.", "Тэр ярих дургүй, шуугиантай газар ч таалагддаггүй."),
    ],
    quiz: quiz([
      q("q1", bi("Choose the natural sentence.", "Аль өгүүлбэр байгалийн вэ?"), [c("她既聪明又努力。"), c("她很既聪明又努力。"), c("她既聪明就努力。")], 0),
      q("q2", bi("“He is neither shy nor talkative.” (既不…也不…)", "“Тэр ичимхий ч биш, ярианч ч биш.” (既不…也不…)"), [c("他既害羞也不爱说话。"), c("他既不害羞，也不多话。"), c("他不既害羞，也不多话。")], 1),
      q("q3", bi("Which pair of ideas fits 既…又… best?", "Аль хос санаа 既…又…-д хамгийн тохирох вэ?"), [bi("kind / patient", "сайхан сэтгэлтэй / тэвчээртэй"), bi("kind / lazy", "сайхан сэтгэлтэй / залхуу"), bi("patient / rude", "тэвчээртэй / бүдүүлэг")], 0),
      q("q4", bi("In speech people often say…", "Ярианд ихэвчлэн хэлдэг нь…"), [c("又高又瘦"), c("既高才瘦"), c("只要高就瘦")], 0),
    ]),
  },
);

const yifangmian = lesson(
  "b2-yifangmian",
  bi("一方面…另一方面…: on the one hand…", "一方面…另一方面…: нэг талаас…, нөгөө талаас…"),
  bi("Give two sides of a situation, a feeling or a reason.", "Нөхцөл байдал, мэдрэмж, шалтгааны хоёр талыг хэлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Two sides", "Хоёр тал"),
        bi(
          "一方面 A，另一方面 B shows two aspects that exist at the same time. They may add up (two reasons) or pull against each other (a dilemma). 一方面我想多陪家人，另一方面我也要努力工作 (On the one hand I want to spend time with my family, on the other I must work hard). In speech 另 is often dropped: 一方面…，一方面…. Add 又 or 也 for a smoother link: 一方面…，一方面又….\n\nThis pattern is common in essays and arguments: 一方面是…，另一方面是… (on the one hand it is a matter of …, on the other of …).",
          "一方面 A，另一方面 B нь зэрэг оршиж буй хоёр талыг харуулна. Тэд нийлж (хоёр шалтгаан) ч болно, эсвэл бие биедээ харш (эргэлзээ) ч байж болно. 一方面我想多陪家人，另一方面我也要努力工作 (Нэг талаас гэр бүлтэйгээ олон байхыг хүсдэг, нөгөө талаас шаргуу ажиллах ёстой). Ярианд 另-г ихэвчлэн хасдаг: 一方面…，一方面…. Холбоог зөөлрүүлэх гэж 又 эсвэл 也 нэмнэ: 一方面…，一方面又….\n\nЭнэ загвар эссэ, маргаанд түгээмэл: 一方面是…，另一方面是… (нэг талаас … , нөгөө талаас …).",
        ),
      ),
      text(
        bi("Using it well", "Зөв хэрэглэх"),
        bi(
          "Use it for real contrast or two complementary aspects, not for two unrelated facts. Put the subject before 一方面 if both halves share it: 父母一方面希望孩子独立，一方面又舍不得他离开 (Parents hope on the one hand that the child will be independent, on the other they cannot bear to let him leave). If the subjects differ, put each after its 一方面.\n\nTo add a conclusion, use 总之 or 所以: 一方面…，另一方面…，所以我还没决定 (…so I haven't decided yet). Do not confuse it with 一边…一边… (do two actions at the same time): 他一边吃饭一边看手机.",
          "Жинхэнэ эсрэгцэл эсвэл бие биеийг нөхөх хоёр талд хэрэглэ, хамааралгүй хоёр баримтад биш. Хоёр хэсэг ижил эзэнтэй бол эзнийг 一方面-ийн өмнө тавина: 父母一方面希望孩子独立，一方面又舍不得他离开 (Эцэг эх нэг талаас хүүхдээ бие даахыг хүсэж, нөгөө талаас явуулахыг хүсдэггүй). Эзэн нь өөр бол 一方面 бүрийн ард тавина.\n\nДүгнэлт нэмэхдээ 总之 эсвэл 所以: 一方面…，另一方面…，所以我还没决定 (…тиймээс би хараахан шийдээгүй). 一边…一边… (хоёр үйлийг зэрэг хийх) гэдэгтэй бүү хольж хэрэглэ: 他一边吃饭一边看手机.",
        ),
      ),
      note(bi("一方面 compares aspects of a situation; 一边 joins two actions done at the same moment.", "一方面 нь нөхцөл байдлын талуудыг харьцуулдаг; 一边 нь нэгэн зэрэг хийх хоёр үйлийг холбодог.")),
    ],
    vocabulary: [
      w("一方面", "yì fāngmiàn", "on the one hand", "нэг талаас"),
      w("另一方面", "lìng yì fāngmiàn", "on the other hand", "нөгөө талаас"),
      w("固执", "gùzhi", "stubborn", "зөрүүд"),
      w("独立", "dúlì", "independent", "бие даасан"),
      w("舍不得", "shěbude", "to be reluctant to part with", "салахыг хүсэхгүй, харамсах"),
      w("习惯", "xíguàn", "habit; to be used to", "дадал; дасах"),
      w("陪", "péi", "to accompany, keep company", "хамт байх, дагалдах"),
      w("误会", "wùhuì", "misunderstanding", "ташаа ойлголт"),
      w("讲义气", "jiǎng yìqì", "to be loyal to friends", "нөхөрсөг, итгэлтэй"),
      w("亲戚", "qīnqi", "relative", "хамаатан садан"),
    ],
    examples: [
      ex("一方面我想多陪家人，另一方面我也要努力工作。", "Yì fāngmiàn wǒ xiǎng duō péi jiārén, lìng yì fāngmiàn wǒ yě yào nǔlì gōngzuò.", "Нэг талаас гэр бүлтэйгээ илүү цагийг өнгөрүүлмээр байна, нөгөө талаас шаргуу ажиллах ёстой."),
      ex("他一方面很固执，另一方面又很讲义气。", "Tā yì fāngmiàn hěn gùzhi, lìng yì fāngmiàn yòu hěn jiǎng yìqì.", "Тэр нэг талаас зөрүүд, нөгөө талаас нөхөрсөг."),
      ex("我们吵架，一方面是性格不同，另一方面是生活习惯不一样。", "Wǒmen chǎojià, yì fāngmiàn shì xìnggé bù tóng, lìng yì fāngmiàn shì shēnghuó xíguàn bù yíyàng.", "Бид хэрэлддэг нь нэг талаас зан чанар өөр, нөгөө талаас амьдралын дадал өөр байдагтай холбоотой."),
      ex("父母一方面希望孩子独立，一方面又舍不得他离开。", "Fùmǔ yì fāngmiàn xīwàng háizi dúlì, yì fāngmiàn yòu shěbude tā líkāi.", "Эцэг эх нэг талаас хүүхдээ бие даахыг хүсэж, нөгөө талаас явуулахад харамсдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Which means “doing two things at the same time”?", "Аль нь “хоёр зүйлийг зэрэг хийх” гэсэн утгатай вэ?"), [c("一方面…另一方面…"), c("一边…一边…"), c("只要…就…"), c("既…又…")], 1),
      q("q2", bi("The pattern 一方面…另一方面… is used to…", "一方面…另一方面… загварыг ямар зорилгоор хэрэглэх вэ?"), [bi("give two aspects of a situation", "нөхцөл байдлын хоёр талыг өгөх"), bi("give a necessary condition", "зайлшгүй нөхцөл хэлэх"), bi("say two actions happen together", "хоёр үйл зэрэг болдгийг хэлэх")], 0),
      q("q3", bi("Choose the correct frame.", "Зөв хэлбэрийг сонго."), [c("一方面我很忙，另一方面我很累。"), c("一方面我很忙，一边我很累。"), c("一边我很忙，另一边我很累。")], 0),
      q("q4", bi("父母一方面希望孩子独立，一方面又舍不得他离开 shows…", "父母一方面希望孩子独立，一方面又舍不得他离开 нь…"), [bi("a dilemma", "эргэлзээтэй байдлыг"), bi("a single reason", "ганц шалтгааныг"), bi("a rule", "дүрмийг")], 0),
    ]),
  },
);

const dialogueFriends = lesson(
  "b2-dialogue-colleagues",
  bi("Dialogue: getting along with others", "Харилцан яриа: бусадтай хэрхэн харилцах"),
  bi("Read a conversation about a new colleague and a difficult flatmate.", "Шинэ хамт олон ба хэцүү өрөөний найзын тухай яриаг уншина."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "A：你和新同事相处得怎么样？\nNǐ hé xīn tóngshì xiāngchǔ de zěnmeyàng?\nB：还不错。她既热情又耐心，只要我有问题，她就会帮我。\nHái búcuò. Tā jì rèqíng yòu nàixīn, zhǐyào wǒ yǒu wèntí, tā jiù huì bāng wǒ.\nA：那很好。我的室友就比较麻烦，脾气大，还很固执。\nNà hěn hǎo. Wǒ de shìyǒu jiù bǐjiào máfan, píqi dà, hái hěn gùzhi.\nB：一方面要理解他，另一方面也要把话说清楚。\nYì fāngmiàn yào lǐjiě tā, lìng yì fāngmiàn yě yào bǎ huà shuō qīngchu.\nA：你说得对。只有说清楚，才能避免误会。\nNǐ shuō de duì. Zhǐyǒu shuō qīngchu, cái néng bìmiǎn wùhuì.\n\nA: How are you getting along with your new colleague?\nB: Quite well. She is both warm and patient, and as long as I have a question, she helps me.\nA: That's good. My flatmate is more of a problem: bad-tempered and stubborn.\nB: On the one hand you need to understand him, on the other you should say things clearly.\nA: You're right. Only by being clear can we avoid misunderstandings.",
          "A：你和新同事相处得怎么样？\nNǐ hé xīn tóngshì xiāngchǔ de zěnmeyàng?\nB：还不错。她既热情又耐心，只要我有问题，她就会帮我。\nHái búcuò. Tā jì rèqíng yòu nàixīn, zhǐyào wǒ yǒu wèntí, tā jiù huì bāng wǒ.\nA：那很好。我的室友就比较麻烦，脾气大，还很固执。\nNà hěn hǎo. Wǒ de shìyǒu jiù bǐjiào máfan, píqi dà, hái hěn gùzhi.\nB：一方面要理解他，另一方面也要把话说清楚。\nYì fāngmiàn yào lǐjiě tā, lìng yì fāngmiàn yě yào bǎ huà shuō qīngchu.\nA：你说得对。只有说清楚，才能避免误会。\nNǐ shuō de duì. Zhǐyǒu shuō qīngchu, cái néng bìmiǎn wùhuì.\n\nA: Шинэ хамт олонтойгоо ямар харилцаатай байна?\nB: Муугүй. Тэр дулаахан ч, тэвчээртэй ч хүн. Надад асуулт гарвал л тусалдаг.\nA: Сайн байна. Миний өрөөний найз арай төвөгтэй: бухимдуу, зөрүүд.\nB: Нэг талаас түүнийг ойлгох хэрэгтэй, нөгөө талаас юмаа тодорхой хэлэх хэрэгтэй.\nA: Зөв. Тодорхой хэлж байж л ташаа ойлголтоос зайлсхийнэ.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "The conversation uses all four patterns of this module: 既…又… (describing a person), 只要…就… (an easy condition), 一方面…另一方面… (two sides of advice), 只有…才… (the only way). Notice 相处得怎么样 (degree complement) and 把话说清楚 (the 把 structure with a result complement). Read the dialogue aloud, then change the people and the problem: a boss, a neighbour or a relative.",
          "Энэ ярианд модулийн дөрвөн загвар бүгд орсон: 既…又… (хүнийг дүрслэх), 只要…就… (хялбар нөхцөл), 一方面…另一方面… (зөвлөгөөний хоёр тал), 只有…才… (цорын ганц арга). 相处得怎么样 (зэргийн нэмэлт) ба 把话说清楚 (үр дүнгийн нэмэлттэй 把 бүтэц)-ийг анхаар. Яриаг чангаар унш, дараа нь хүмүүс болон асуудлыг солих: даргa, хөрш, хамаатан.",
        ),
      ),
    ],
    vocabulary: [
      w("热情", "rèqíng", "warm, enthusiastic", "дулаахан, халуун сэтгэлтэй"),
      w("脾气", "píqi", "temper", "зан, уур хүйтэн"),
      w("室友", "shìyǒu", "roommate", "өрөөний найз"),
      w("麻烦", "máfan", "troublesome; trouble", "төвөгтэй; төвөг"),
      w("理解", "lǐjiě", "to understand, empathise", "ойлгох, сэтгэлийг нь ойлгох"),
      w("避免", "bìmiǎn", "to avoid", "зайлсхийх"),
      w("把话说清楚", "bǎ huà shuō qīngchu", "to say things clearly", "юмаа тодорхой хэлэх"),
      w("相处", "xiāngchǔ", "to get along", "харилцах"),
    ],
    examples: [
      ex("你和新同事相处得怎么样？", "Nǐ hé xīn tóngshì xiāngchǔ de zěnmeyàng?", "Шинэ хамт олонтойгоо ямар харилцаатай байна?"),
      ex("她既热情又耐心。", "Tā jì rèqíng yòu nàixīn.", "Тэр дулаахан ч, тэвчээртэй ч хүн."),
      ex("我的室友脾气大，还很固执。", "Wǒ de shìyǒu píqi dà, hái hěn gùzhi.", "Миний өрөөний найз бухимдуу, бас зөрүүд."),
      ex("只有说清楚，才能避免误会。", "Zhǐyǒu shuō qīngchu, cái néng bìmiǎn wùhuì.", "Тодорхой хэлж байж л ташаа ойлголтоос зайлсхийнэ."),
    ],
    quiz: quiz([
      q("q1", bi("How is the new colleague described?", "Шинэ хамт олныг хэрхэн дүрсэлсэн бэ?"), [bi("warm and patient", "дулаахан, тэвчээртэй"), bi("shy and stubborn", "ичимхий, зөрүүд"), bi("funny but lazy", "хөгжилтэй ч залхуу")], 0),
      q("q2", bi("What does B advise about the flatmate?", "B өрөөний найзын талаар юу зөвлөсөн бэ?"), [bi("move out", "нүүх"), bi("understand him and speak clearly", "түүнийг ойлгож, тодорхой ярих"), bi("ignore him", "үл тоох")], 1),
      q("q3", bi("Which pattern shows the only way to avoid misunderstanding?", "Ташаа ойлголтоос зайлсхийх цорын ганц аргыг аль загвар харуулж байна вэ?"), [c("只要…就…"), c("既…又…"), c("只有…才…")], 2),
      q("q4", bi("Choose the correct reply: 他很固执。", "Зөв хариуг сонго: 他很固执。"), [c("一方面要理解他，另一方面要说清楚。"), c("只要要理解他才说清楚。"), c("既要理解他一边说清楚。")], 0),
    ]),
  },
);

const module1: Module = mod(
  "people-and-relationships",
  bi("People and relationships", "Хүмүүс ба харилцаа"),
  bi("Describe personality and relationships, and link conditions and aspects: 只要…就, 只有…才, 既…又, 一方面…另一方面.", "Зан чанар, харилцааг дүрсэлж, нөхцөл ба талуудыг холбох: 只要…就, 只有…才, 既…又, 一方面…另一方面."),
  [zhiyaoJiu, zhiyouCai, jiYou, yifangmian, dialogueFriends],
);

/* ───────────── Module 2: Work and careers ───────────── */

const budebu = lesson(
  "b2-budebu",
  bi("不得不: have no choice but to", "不得不: …х аргагүй болох"),
  bi("Say that circumstances force you to do something.", "Нөхцөл байдал ямар нэг зүйл хийхийг албадаж байгааг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Forced by circumstances", "Нөхцөл байдлаас болж"),
        bi(
          "不得不 + verb means “cannot help but, have to, must (because there is no other choice)”. It is a double negative (不得 = cannot, 不 = not), but it simply says the action is unavoidable and often unwelcome. 公司要裁员，他不得不另找工作 (The company is cutting staff, so he had to look for another job). 为了完成项目，我们不得不加班 (To finish the project, we had to work overtime).\n\nThe reason usually comes first, in an earlier clause: 因为…，不得不…; 由于…，不得不…. The sentence often sounds reluctant: the speaker would prefer not to.",
          "不得不 + үйл үг нь “өөр сонголт байхгүйн улмаас хийхээс аргагүй” гэсэн утгатай. Энэ нь давхар үгүйсгэл (不得 = чадахгүй, 不 = үгүй) боловч үйлийг зайлшгүй, ихэнхдээ дургүйцэхээр хийх болсныг илэрхийлнэ. 公司要裁员，他不得不另找工作 (Компани ажилтан цомхотгох болсон тул тэр өөр ажил хайхаас аргагүй болсон). 为了完成项目，我们不得不加班 (Төслөө дуусгахын тулд бид илүү цагаар ажиллахаас өөр аргагүй байсан).\n\nШалтгаан нь ихэвчлэн өмнөх өгүүлбэрт ордог: 因为…，不得不…; 由于…，不得不…. Өгүүлбэр ихэнхдээ дургүйцсэн өнгө аястай, ярьж буй хүн хийхийг хүсээгүй гэсэн утга өгнө.",
        ),
      ),
      text(
        bi("不得不 vs similar words", "不得不 ба төстэй үгс"),
        bi(
          "不得不 is stronger than 只好 (“had to, the only thing left”), which you also use for a past or planned choice. 不得不 is the better word for a real obligation caused by outside forces. Do not confuse it with 不能不, which means “must, should” and often expresses duty or logic: 我们不能不考虑成本 (We cannot fail to consider the cost). Another set phrase: 我不得不承认… (I have to admit…), used for polite concession in discussions.",
          "不得不 нь 只好 (“өөр арга үлдээгүй”)-оос хүчтэй бөгөөд 只好 нь өнгөрсөн болон төлөвлөсөн сонголтод ч хэрэглэгддэг. Гадаад хүчин зүйлээс үүдсэн жинхэнэ үүрэгт 不得不 илүү тохиромжтой. 不能不-тэй бүү хольж хэрэглэ: “заавал, зайлшгүй” гэсэн утгатай бөгөөд үүрэг, логикийг илэрхийлдэг: 我们不能不考虑成本 (Бид зардлыг тооцохгүй байж болохгүй). Тогтсон хэллэг: 我不得不承认… (Би хүлээн зөвшөөрөхөөс аргагүй…), хэлэлцүүлэгт эелдгээр буулт хийхэд хэрэглэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("不得不", "bùdébù", "have no choice but to", "…хээс аргагүй"),
      w("裁员", "cáiyuán", "to lay off staff", "ажилтан цомхотгох"),
      w("加班", "jiābān", "to work overtime", "илүү цагаар ажиллах"),
      w("项目", "xiàngmù", "project", "төсөл"),
      w("承认", "chéngrèn", "to admit", "хүлээн зөвшөөрөх"),
      w("方案", "fāng'àn", "plan, proposal", "төлөвлөгөө, санал"),
      w("辞职", "cízhí", "to resign", "ажлаас гарах"),
      w("薪水", "xīnshui", "salary", "цалин"),
      w("迫不得已", "pòbùdéyǐ", "to be forced, have no way out", "албадагдсан, өөр арга үгүй"),
    ],
    examples: [
      ex("公司要裁员，他不得不另找工作。", "Gōngsī yào cáiyuán, tā bùdébù lìng zhǎo gōngzuò.", "Компани ажилтан цомхотгох болсон тул тэр өөр ажил хайхаас аргагүй болсон."),
      ex("为了完成项目，我们不得不加班。", "Wèile wánchéng xiàngmù, wǒmen bùdébù jiābān.", "Төслөө дуусгахын тулд бид илүү цагаар ажиллахаас өөр аргагүй байсан."),
      ex("我不得不承认，你的方案比我的好。", "Wǒ bùdébù chéngrèn, nǐ de fāng'àn bǐ wǒ de hǎo.", "Чиний санал минийхээс дээр гэдгийг би хүлээн зөвшөөрөхөөс аргагүй."),
      ex("因为薪水太低，他不得不辞职。", "Yīnwèi xīnshui tài dī, tā bùdébù cízhí.", "Цалин хэт бага тул тэр ажлаасаа гарахаас аргагүй болсон."),
    ],
    quiz: quiz([
      q("q1", bi("不得不 expresses…", "不得不 нь юуг илэрхийлэх вэ?"), [bi("a free choice", "чөлөөт сонголт"), bi("no other choice, forced", "өөр сонголтгүй, албадагдсан"), bi("a wish", "хүсэл")], 1),
      q("q2", bi("“Because of the bad weather, we had to cancel the meeting.”", "“Цаг агаар муу байсан тул бид хурлаа цуцлахаас аргагүй болсон.”"), [c("因为天气不好，我们不得不取消会议。"), c("因为天气不好，我们不得取消会议。"), c("因为天气不好，我们不好取消会议。")], 0),
      q("q3", bi("我们不能不考虑成本 means…", "我们不能不考虑成本 гэдэг нь…"), [bi("We don't need to consider cost", "Бид зардлыг тооцох шаардлагагүй"), bi("We must consider cost", "Бид зардлыг заавал тооцох ёстой"), bi("We can't afford it", "Бидэнд мөнгө хүрэхгүй")], 1),
      q("q4", bi("Which phrase politely concedes a point?", "Аль хэллэг эелдгээр зөвшөөрч буйг харуулах вэ?"), [c("我不得不承认…"), c("我才不承认…"), c("我就不承认…")], 0),
    ]),
  },
);

const nanmian = lesson(
  "b2-nanmian",
  bi("难免: hard to avoid", "难免: зайлсхийхэд хэцүү"),
  bi("Say what is bound to happen at some point, especially mistakes and nerves.", "Заавал нэг удаа тохиолдох зүйлийг, ялангуяа алдаа, түгшүүрийг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("What is bound to happen", "Тохиолдохоос аргагүй зүйл"),
        bi(
          "难免 means “hard to avoid, it is natural that…”. It marks results that are not pleasant but understandable. As an adverb it stands before the verb: 新员工刚入职，难免会紧张 (A new employee just starting will inevitably be nervous). As a predicate: 工作中有矛盾是难免的 (Conflict at work is unavoidable). Used with 会 or 要 for expectations.\n\nA close word is 免不了 (miǎnbuliǎo): 第一次面试，免不了有点儿紧张. 难免 is more common in writing and more neutral, while 免不了 is more colloquial.",
          "难免 нь “зайлсхийхэд хэцүү, байгалийн хэрэг” гэсэн утгатай. Таатай биш ч ойлгомжтой үр дүнг заана. Дайвар үг болж үйл үгийн өмнө ордог: 新员工刚入职，难免会紧张 (Шинэ ажилтан дөнгөж ажилд орох үедээ түгших нь аргагүй). Хэлэгдэхүүн болж ч орно: 工作中有矛盾是难免的 (Ажил дээр зөрчил гарах нь зайлшгүй). 会 эсвэл 要-тэй хамт хүлээлтийг илэрхийлнэ.\n\nОйролцоо үг нь 免不了 (miǎnbuliǎo): 第一次面试，免不了有点儿紧张. 难免 нь бичгийн хэлэнд түгээмэл, төвийг сахисан; 免不了 нь ярианд илүү хэрэглэгдэнэ.",
        ),
      ),
      text(
        bi("Typical patterns", "Ердийн загвар"),
        bi(
          "Reason or situation, then 难免…: 人多了，意见难免不一致 (With many people, opinions will inevitably differ). You can add 也 to soften an apology: 初学者难免也会犯错 (Beginners inevitably make mistakes too). Do not use 难免 for good results: ✗ 努力工作，难免会成功. For good outcomes use 自然 or 当然: 努力工作，自然会有收获.\n\nThe pattern 难免…，但… is useful for balanced comments: 难免会出错，但要及时改正 (Mistakes are inevitable, but they must be corrected in time).",
          "Эхлээд шалтгаан эсвэл нөхцөл, дараа нь 难免…: 人多了，意见难免不一致 (Хүн олуулаа бол санал зөрөх нь аргагүй). Уучлалт хүсэхэд 也-г нэмж зөөлрүүлж болно: 初学者难免也会犯错 (Анхлан суралцагч алдах нь байдаг). Сайн үр дүнд 难免 хэрэглэж болохгүй: ✗ 努力工作，难免会成功. Сайн үр дүнд 自然 эсвэл 当然 хэрэглэнэ: 努力工作，自然会有收获.\n\n难免…，但… хэлбэр нь тэнцвэртэй сэтгэгдэл хэлэхэд тустай: 难免会出错，但要及时改正 (Алдаа гарах нь аргагүй, гэхдээ цаг тухайд нь засах хэрэгтэй).",
        ),
      ),
    ],
    vocabulary: [
      w("难免", "nánmiǎn", "hard to avoid, bound to", "зайлшгүй, аргагүй"),
      w("免不了", "miǎnbuliǎo", "unavoidable (colloquial)", "зайлсхийх аргагүй (ярианы)"),
      w("员工", "yuángōng", "employee", "ажилтан"),
      w("入职", "rùzhí", "to start a job", "ажилд орох"),
      w("面试", "miànshì", "interview", "ярилцлага"),
      w("犯错", "fàncuò", "to make a mistake", "алдаа гаргах"),
      w("紧张", "jǐnzhāng", "nervous; tense", "түгшсэн; хурцадмал"),
      w("经验", "jīngyàn", "experience", "туршлага"),
      w("意见", "yìjiàn", "opinion, view", "санал, үзэл бодол"),
      w("压力", "yālì", "pressure, stress", "дарамт, стресс"),
    ],
    examples: [
      ex("新员工刚入职，难免会紧张。", "Xīn yuángōng gāng rùzhí, nánmiǎn huì jǐnzhāng.", "Шинэ ажилтан дөнгөж ажилд ороход түгших нь аргагүй."),
      ex("工作中有矛盾是难免的。", "Gōngzuò zhōng yǒu máodùn shì nánmiǎn de.", "Ажил дээр зөрчил гарах нь зайлшгүй."),
      ex("第一次面试，难免有点儿紧张。", "Dì yī cì miànshì, nánmiǎn yǒudiǎnr jǐnzhāng.", "Анхны ярилцлагад бага зэрэг түгших нь аргагүй."),
      ex("人多了，意见难免不一致。", "Rén duō le, yìjiàn nánmiǎn bù yízhì.", "Хүн олуулаа болоход санал зөрөх нь аргагүй."),
    ],
    quiz: quiz([
      q("q1", bi("Which result fits 难免?", "Аль үр дүн 难免-д тохирох вэ?"), [bi("making mistakes at first", "анх алдаа гаргах"), bi("winning a prize", "шагнал авах"), bi("getting promoted", "албан тушаал ахих")], 0),
      q("q2", bi("A more colloquial word for 难免 is…", "难免-ийн илүү ярианы үг нь…"), [c("免不了"), c("不得不"), c("何况"), c("甚至")], 0),
      q("q3", bi("“Conflict is unavoidable in a team.”", "“Багт зөрчил гарах нь зайлшгүй.”"), [c("团队里有矛盾是难免的。"), c("团队里难免有矛盾的是。"), c("团队里不难免有矛盾。")], 0),
      q("q4", bi("Why is ✗ 努力工作，难免会成功 wrong?", "✗ 努力工作，难免会成功 яагаад буруу вэ?"), [bi("难免 is used for good outcomes only", "难免 зөвхөн сайн үр дүнд хэрэглэгддэг"), bi("难免 is for unwelcome but understandable results", "难免 нь таагүй боловч ойлгомжтой үр дүнд хэрэглэгддэг"), bi("会 cannot follow 难免", "会 нь 难免-ийн ард орж болохгүй")], 1),
    ]),
  },
);

const hekuang = lesson(
  "b2-hekuang",
  bi("何况: let alone, besides", "何况: бүр тэр битгий хэл, үүнээс гадна"),
  bi("Use a rhetorical question to strengthen an argument.", "Эсрэг асуултаар аргументаа хүчтэй болгох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Two uses", "Хоёр хэрэглээ"),
        bi(
          "1) Stronger comparison: A 尚且/都…，何况 B (“even A…, how much more B / let alone B”). The first case is the easier or smaller one; if it already holds, the second certainly does. 连老板都经常加班，何况普通员工呢？ (Even the boss often works overtime — let alone ordinary employees!) 这么简单的事他都做不好，何况复杂的呢？ (He can't do even such a simple thing, so how could he do a complicated one?)\n\n2) Adding a reason: …，何况… (“besides, moreover”). 这份工作工资不高，何况离家又远，我不想去 (This job doesn't pay well, and besides it's far from home, so I don't want to go).",
          "1) Илүү хүчтэй харьцуулалт: A 尚且/都…，何况 B (“А хүртэл… бол В бүр ч тэр”). Эхний тохиолдол нь хялбар эсвэл жижиг, түүнд нь аль хэдийн мөн бол хоёр дахь нь бүр ч мөн. 连老板都经常加班，何况普通员工呢？ (Даргa хүртэл байнга илүү цаг ажилладаг, энгийн ажилтан бүр ч тэр!) 这么简单的事他都做不好，何况复杂的呢？ (Ийм энгийн ажлыг ч хийж чадахгүй хүн нарийн ажлыг яаж хийх вэ?)\n\n2) Шалтгаан нэмэх: …，何况… (“үүнээс гадна, мөн”). 这份工作工资不高，何况离家又远，我不想去 (Энэ ажлын цалин өндөр биш, бас гэрээс хол тул би очихыг хүсэхгүй байна).",
        ),
      ),
      text(
        bi("Form and tone", "Хэлбэр ба өнгө аяс"),
        bi(
          "何况 is usually followed by a rhetorical question, with 呢 or 吗 at the end, but a statement is also possible. In the first use, it often pairs with 连…都… or 尚且: 连专家都不懂，何况我们呢？ In the second use it is usually followed by 又 or 还: 大城市机会多，何况你又年轻，应该去试试. 何况 is a little more formal than 再说 (“besides”, colloquial): 太贵了，再说我也不需要. Do not use it for contrast with 但是.",
          "何况-ийн ард ихэвчлэн эсрэг асуулт орж, төгсгөлд нь 呢 эсвэл 吗 тавьдаг боловч мэдэгдэх өгүүлбэр ч байж болно. Эхний хэрэглээнд 连…都… эсвэл 尚且-тай нийлдэг: 连专家都不懂，何况我们呢？ Хоёр дахь хэрэглээнд ард нь 又 эсвэл 还 ордог: 大城市机会多，何况你又年轻，应该去试试. 何况 нь ярианы 再说 (“мөн”)-оос арай албан ёсны: 太贵了，再说我也不需要. 但是-тэй эсрэгцүүлэхэд хэрэглэж болохгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("何况", "hékuàng", "let alone; besides", "бүр тэр битгий хэл; үүнээс гадна"),
      w("尚且", "shàngqiě", "even (formal)", "хүртэл (албан ёсны)"),
      w("再说", "zàishuō", "besides (colloquial)", "мөн (ярианы)"),
      w("工资", "gōngzī", "wages", "цалин хөлс"),
      w("老板", "lǎobǎn", "boss, owner", "эзэн, дарга"),
      w("普通", "pǔtōng", "ordinary", "энгийн"),
      w("机会", "jīhuì", "opportunity", "боломж"),
      w("复杂", "fùzá", "complicated", "нарийн төвөгтэй"),
      w("专家", "zhuānjiā", "expert", "мэргэжилтэн"),
    ],
    examples: [
      ex("连老板都经常加班，何况普通员工呢？", "Lián lǎobǎn dōu jīngcháng jiābān, hékuàng pǔtōng yuángōng ne?", "Дарга хүртэл байнга илүү цаг ажилладаг, энгийн ажилтан бүр ч тэр."),
      ex("这份工作工资不高，何况离家又远，我不想去。", "Zhè fèn gōngzuò gōngzī bù gāo, hékuàng lí jiā yòu yuǎn, wǒ bù xiǎng qù.", "Энэ ажлын цалин өндөр биш, бас гэрээс хол тул би очихыг хүсэхгүй байна."),
      ex("大城市机会多，何况你又年轻，应该去试试。", "Dà chéngshì jīhuì duō, hékuàng nǐ yòu niánqīng, yīnggāi qù shìshi.", "Томоохон хотод боломж их, бас чи залуу тул оролдох хэрэгтэй."),
      ex("这么简单的事他都做不好，何况复杂的呢？", "Zhème jiǎndān de shì tā dōu zuò bu hǎo, hékuàng fùzá de ne?", "Ийм энгийн ажлыг ч хийж чадахгүй хүн нарийн ажлыг яаж хийх вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("连专家都不懂，____我们呢？", "连专家都不懂，____我们呢？"), [c("但是"), c("何况"), c("虽然"), c("既然")], 1),
      q("q2", bi("In the first use, 何况 introduces a case that is…", "Эхний хэрэглээнд 何况 ямар тохиолдлыг оруулдаг вэ?"), [bi("even clearer or more extreme", "бүр ч тодорхой, туйлын"), bi("the opposite", "эсрэг"), bi("unrelated", "хамааралгүй")], 0),
      q("q3", bi("Which sentence uses 何况 to add a reason?", "Аль өгүүлбэр 何况-ийг шалтгаан нэмэхэд хэрэглэсэн бэ?"), [c("他连汉字都不会写，何况句子呢？"), c("天气不好，何况又很晚了，我们别去了。"), c("他很忙，所以没来。")], 1),
      q("q4", bi("A colloquial replacement for the second use is…", "Хоёр дахь хэрэглээний ярианы орлуулагч нь…"), [c("再说"), c("因此"), c("假如"), c("不但")], 0),
    ]),
  },
);

const shenzhi = lesson(
  "b2-shenzhi",
  bi("甚至: even, to the point that", "甚至: бүр ч гэх"),
  bi("Raise the level: the last example is the most extreme.", "Түвшинг өсгөх: сүүлийн жишээ хамгийн туйлын нь байна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Climbing to an extreme", "Туйл руу авирах"),
        bi(
          "甚至 introduces a more extreme or surprising item at the end of a list or a sentence. 他工作太忙，甚至忘了吃午饭 (He was so busy at work that he even forgot to eat lunch). 现在很多人，甚至老年人，都用手机支付 (Nowadays many people, even old people, pay by phone). Often 都, 也 or 连…都 follow: 甚至连标点符号都要检查 (He even checks the punctuation marks).\n\nA, B, 甚至 C: the three-part list is natural: 他会说英语、日语，甚至蒙古语.",
          "甚至 нь жагсаалтын төгсгөл эсвэл өгүүлбэрт илүү туйлын, гайхмаар зүйлийг оруулна. 他工作太忙，甚至忘了吃午饭 (Тэр ажилдаа маш завгүй, бүр өдрийн хоолоо ч мартсан). 现在很多人，甚至老年人，都用手机支付 (Одоо олон хүн, бүр өтгөд хүртэл утсаар төлбөр төлдөг). Ихэвчлэн ард нь 都, 也 эсвэл 连…都 орно: 甚至连标点符号都要检查 (Бүр цэг таслал хүртэл шалгадаг).\n\nA, B, 甚至 C: гурван хэсэгтэй жагсаалт байгалийн: 他会说英语、日语，甚至蒙古语.",
        ),
      ),
      text(
        bi("甚至 vs 而且 and 连…都", "甚至 ба 而且, 连…都"),
        bi(
          "而且 adds more of the same level; 甚至 adds something stronger. 这家公司工资高，而且福利好 (…and benefits are good) vs 这家公司工作压力很大，甚至有人因此辞职 (…so big that people even resign). 甚至 is often followed by 连: 他甚至连自己的名字都写错了. It can also begin the second clause after a comma and stand in front of the verb: 他甚至不愿意见我 (He did not even want to see me). Written Chinese often also uses 甚至于, which is the same.",
          "而且 нь ижил түвшний нэмэлт мэдээлэл оруулдаг; 甚至 нь илүү хүчтэй зүйл нэмнэ. 这家公司工资高，而且福利好 (…бас тэтгэмж сайн) гэхэд 这家公司工作压力很大，甚至有人因此辞职 (…бүр хүн ажлаасаа гарах хэмжээнд) гэнэ. 甚至-гийн ард ихэвчлэн 连 орно: 他甚至连自己的名字都写错了. Таслалын ард хоёр дахь өгүүлбэрийг эхлүүлж, үйл үгийн өмнө ч орж болно: 他甚至不愿意见我 (Тэр бүр надтай уулзахыг ч хүсээгүй). Бичгийн хэлэнд 甚至于 ч хэрэглэнэ, ижил утгатай.",
        ),
      ),
    ],
    vocabulary: [
      w("甚至", "shènzhì", "even, to the point of", "бүр ч, бүр гэхэд"),
      w("连…都", "lián… dōu", "even…", "…хүртэл"),
      w("忘", "wàng", "to forget", "мартах"),
      w("老年人", "lǎoniánrén", "elderly people", "настай хүмүүс"),
      w("支付", "zhīfù", "to pay", "төлбөр төлөх"),
      w("检查", "jiǎnchá", "to check, inspect", "шалгах"),
      w("因此", "yīncǐ", "therefore", "тиймээс"),
      w("职位", "zhíwèi", "position, post", "албан тушаал"),
      w("福利", "fúlì", "benefits, welfare", "тэтгэмж, хангамж"),
    ],
    examples: [
      ex("他工作太忙，甚至忘了吃午饭。", "Tā gōngzuò tài máng, shènzhì wàng le chī wǔfàn.", "Тэр ажилдаа маш завгүй, бүр өдрийн хоолоо ч мартсан."),
      ex("现在很多人，甚至老年人，都用手机支付。", "Xiànzài hěn duō rén, shènzhì lǎoniánrén, dōu yòng shǒujī zhīfù.", "Одоо олон хүн, бүр настай хүмүүс хүртэл утсаар төлбөр төлдөг."),
      ex("这家公司的压力很大，甚至有人因此辞职。", "Zhè jiā gōngsī de yālì hěn dà, shènzhì yǒu rén yīncǐ cízhí.", "Энэ компанийн дарамт маш их, бүр хүн үүнээс болж ажлаасаа гарсан."),
      ex("他对工作很认真，甚至连标点符号都要检查。", "Tā duì gōngzuò hěn rènzhēn, shènzhì lián biāodiǎn fúhào dōu yào jiǎnchá.", "Тэр ажилдаа маш хариуцлагатай, бүр цэг таслал хүртэл шалгадаг."),
    ],
    quiz: quiz([
      q("q1", bi("甚至 introduces…", "甚至-ийн ард…"), [bi("a weaker point", "сул санаа"), bi("a more extreme point", "илүү туйлын санаа"), bi("a contrast with 但是", "但是-тэй эсрэг санаа")], 1),
      q("q2", bi("Which goes with 甚至 most naturally?", "Аль нь 甚至-тай хамгийн байгалийн нийлэх вэ?"), [c("连…都"), c("既…又"), c("只要…就"), c("不得不")], 0),
      q("q3", bi("“He can even speak Mongolian.”", "“Тэр бүр монголоор ч ярьдаг.”"), [c("他甚至会说蒙古语。"), c("他甚至说会蒙古语。"), c("他会甚至说蒙古语。")], 0),
      q("q4", bi("甚至 differs from 而且 because it…", "甚至 нь 而且-оос юугаараа ялгагдах вэ?"), [bi("adds the same level", "ижил түвшнийг нэмдэг"), bi("raises the level", "түвшинг өсгөдөг"), bi("negates the sentence", "өгүүлбэрийг үгүйсгэдэг")], 1),
    ]),
  },
);

const formalColloquial = lesson(
  "b2-formal-colloquial-interview",
  bi("Formal vs colloquial work language", "Албан ёсны ба ярианы ажлын хэл"),
  bi("Choose the right register for a job application, an interview and a chat with friends.", "Ажлын өргөдөл, ярилцлага, найзуудтайгаа яриа тус бүрд зохих хэлний хэв маягийг сонгох."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Pairs to know", "Мэдэх ёстой хосууд"),
        bi(
          "Chinese has a clear gap between written/formal (书面语) and spoken (口语) words. Common pairs: 应聘 (formal) — 找工作 (colloquial); 辞职 — 不干了; 薪资 — 工资; 因此 — 所以; 此外 — 另外; 并且 — 而且; 询问 — 问; 尽快 — 赶紧; 贵公司 — 你们公司; 本人 — 我. Formal words are usually two-syllable and Latin-like in tone; they appear in emails, letters, contracts and interviews. Use colloquial words with friends and colleagues you know well.\n\nBe careful: a formal word in a casual chat sounds stiff or humorous; a colloquial word in a cover letter sounds careless.",
          "Хятад хэлэнд бичгийн (书面语) ба ярианы (口语) үгсийн зөрүү тод байдаг. Түгээмэл хосууд: 应聘 (албан ёсны) — 找工作 (ярианы); 辞职 — 不干了; 薪资 — 工资; 因此 — 所以; 此外 — 另外; 并且 — 而且; 询问 — 问; 尽快 — 赶紧; 贵公司 — 你们公司; 本人 — 我. Албан ёсны үгс ихэвчлэн хоёр үгийн цоморлиг бөгөөд имэйл, захидал, гэрээ, ярилцлагад гардаг. Ярианы үгсийг сайн танил найз, хамт олонтойгоо хэрэглэ.\n\nСанамж: албан ёсны үгийг энгийн ярианд хэрэглэвэл хатуу эсвэл хөгтэй сонсогдоно; ярианы үгийг өргөдөл захидалд хэрэглэвэл хайхрамжгүй харагдана.",
        ),
      ),
      text(
        bi("Dialogue: interview and aftermath", "Харилцан яриа: ярилцлага ба дараа нь"),
        bi(
          "面试官：请介绍一下你自己。\nQǐng jièshào yíxià nǐ zìjǐ.\n应聘者：我毕业于北京大学，有三年市场工作经验。\nWǒ bìyè yú Běijīng Dàxué, yǒu sān nián shìchǎng gōngzuò jīngyàn.\n面试官：你为什么想辞去现在的工作？\nNǐ wèishénme xiǎng cíqù xiànzài de gōngzuò?\n应聘者：现在的公司发展空间有限，因此我希望寻找新的机会。\nXiànzài de gōngsī fāzhǎn kōngjiān yǒuxiàn, yīncǐ wǒ xīwàng xúnzhǎo xīn de jīhuì.\n（Later, to a friend）我跟你说，面试还行，就是有点儿紧张。我现在的公司没什么前途，所以想换个地方。\nWǒ gēn nǐ shuō, miànshì hái xíng, jiùshì yǒudiǎnr jǐnzhāng. Wǒ xiànzài de gōngsī méi shénme qiántú, suǒyǐ xiǎng huàn ge dìfang.\n\nInterviewer: Please introduce yourself.\nCandidate: I graduated from Peking University and have three years of marketing experience.\nInterviewer: Why do you want to leave your current job?\nCandidate: My current company offers limited room to grow, so I hope to look for new opportunities.\n(To a friend) Honestly, the interview was OK, just a bit nerve-racking. My company has no future, so I want to move somewhere else.",
          "面试官：请介绍一下你自己。\nQǐng jièshào yíxià nǐ zìjǐ.\n应聘者：我毕业于北京大学，有三年市场工作经验。\nWǒ bìyè yú Běijīng Dàxué, yǒu sān nián shìchǎng gōngzuò jīngyàn.\n面试官：你为什么想辞去现在的工作？\nNǐ wèishénme xiǎng cíqù xiànzài de gōngzuò?\n应聘者：现在的公司发展空间有限，因此我希望寻找新的机会。\nXiànzài de gōngsī fāzhǎn kōngjiān yǒuxiàn, yīncǐ wǒ xīwàng xúnzhǎo xīn de jīhuì.\n（Дараа нь найздаа）我跟你说，面试还行，就是有点儿紧张。我现在的公司没什么前途，所以想换个地方。\nWǒ gēn nǐ shuō, miànshì hái xíng, jiùshì yǒudiǎnr jǐnzhāng. Wǒ xiànzài de gōngsī méi shénme qiántú, suǒyǐ xiǎng huàn ge dìfang.\n\nЯрилцлага авагч: Өөрийгөө танилцуулна уу.\nАжилд орогч: Би Бээжингийн их сургуулийг төгссөн, маркетингийн салбарт гурван жилийн туршлагатай.\nЯрилцлага авагч: Та яагаад одоогийн ажлаасаа гарахыг хүсэж байна вэ?\nАжилд орогч: Одоогийн компанид хөгжих орон зай хязгаарлагдмал тул шинэ боломж эрэлхийлэхийг хүсэж байна.\n(Найздаа) Чамд хэлэхэд, ярилцлага муугүй болсон, зүгээр бага зэрэг түгшсэн. Миний одоогийн компани ирээдүйгүй, тиймээс өөр газар руу шилжмээр байна.",
        ),
      ),
      note(bi("Same meaning, different register: 因此 → 所以, 希望寻找 → 想找, 贵公司 → 你们公司.", "Ижил утга, өөр хэв маяг: 因此 → 所以, 希望寻找 → 想找, 贵公司 → 你们公司.")),
    ],
    vocabulary: [
      w("应聘", "yìngpìn", "to apply for a job (formal)", "ажилд өргөдөл өгөх (албан ёсны)"),
      w("辞去", "cíqù", "to resign from (formal)", "огцрох, гарах (албан ёсны)"),
      w("薪资", "xīnzī", "pay, salary (formal)", "цалин (албан ёсны)"),
      w("此外", "cǐwài", "in addition (formal)", "үүнээс гадна (албан ёсны)"),
      w("并且", "bìngqiě", "and, moreover (formal)", "мөн, бас (албан ёсны)"),
      w("询问", "xúnwèn", "to inquire (formal)", "лавлах (албан ёсны)"),
      w("尽快", "jǐnkuài", "as soon as possible", "аль болох түргэн"),
      w("前途", "qiántú", "future prospects", "ирээдүй, хэтийн төлөв"),
      w("发展空间", "fāzhǎn kōngjiān", "room to grow", "хөгжих орон зай"),
    ],
    examples: [
      ex("我想应聘贵公司的市场经理一职。", "Wǒ xiǎng yìngpìn guì gōngsī de shìchǎng jīnglǐ yì zhí.", "Би танай компанийн маркетингийн менежерийн албан тушаалд өргөдөл гаргахыг хүсч байна."),
      ex("我想找个市场经理的工作。", "Wǒ xiǎng zhǎo ge shìchǎng jīnglǐ de gōngzuò.", "Би маркетингийн менежерийн ажил хайж байна."),
      ex("现在的公司发展空间有限，因此我希望寻找新的机会。", "Xiànzài de gōngsī fāzhǎn kōngjiān yǒuxiàn, yīncǐ wǒ xīwàng xúnzhǎo xīn de jīhuì.", "Одоогийн компанид хөгжих орон зай хязгаарлагдмал тул би шинэ боломж эрэлхийлэхийг хүсэж байна."),
      ex("我现在的公司没什么前途，所以想换个地方。", "Wǒ xiànzài de gōngsī méi shénme qiántú, suǒyǐ xiǎng huàn ge dìfang.", "Миний одоогийн компани ирээдүйгүй тул өөр газар руу шилжмээр байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which is the colloquial form of 因此?", "因此-ийн ярианы хувилбар аль нь вэ?"), [c("所以"), c("此外"), c("并且"), c("询问")], 0),
      q("q2", bi("In an email to a company you write…", "Компанид имэйл бичихдээ…"), [c("你们公司"), c("贵公司"), c("那家公司")], 1),
      q("q3", bi("“I quit!” to a friend is more natural as…", "Найздаа “Би гарлаа!” гэдгийг илүү байгалиар…"), [c("我辞去职位。"), c("我不干了！"), c("我申请离职。")], 1),
      q("q4", bi("Which word is formal for “in addition”?", "“Үүнээс гадна” гэдгийн албан ёсны үг аль нь вэ?"), [c("另外"), c("再说"), c("此外"), c("还有")], 2),
    ]),
  },
);

const module2: Module = mod(
  "work-and-careers",
  bi("Work and careers", "Ажил ба карьер"),
  bi("Talk about jobs and the workplace with 不得不, 难免, 何况, 甚至, and choose formal or colloquial words.", "Ажил, ажлын байрны тухай 不得不, 难免, 何况, 甚至-г ашиглан ярьж, албан ёсны болон ярианы үгийг ялгах."),
  [budebu, nanmian, hekuang, shenzhi, formalColloquial],
);

/* ───────────── Module 3: Health and lifestyle ───────────── */

const qilai = lesson(
  "b2-qilai",
  bi("起来: beginning, appearance, recall", "起来: эхлэх, харагдах, санах"),
  bi("Go beyond “get up”: 起来 starts actions and gives impressions.", "“Босох”-оос цааш: 起来 нь үйлийн эхлэл ба сэтгэгдлийг илэрхийлнэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Extended meanings of 起来", "起来-ийн өргөтгөсөн утга"),
        bi(
          "The basic meaning is upward movement: 站起来 (stand up). At B2 you need its abstract meanings:\n\n1) Beginning of an action or state: 笑起来 (start to laugh), 下起雨来了 (it started to rain), 他的病好起来了 (he is getting better).\n2) Judgement from appearance: 看起来 / 听起来 / 吃起来 / 闻起来 — “it looks / sounds / tastes / smells…”: 你看起来很累 (You look tired). 这个药吃起来很苦 (This medicine tastes bitter).\n3) Recall or realise: 想起来 (remember), 记起来. 我想起来了，药放在抽屉里.\n4) Assessment while doing: 说起来容易，做起来难 (Easy to say, hard to do).",
          "Үндсэн утга нь дээш хөдлөх: 站起来 (босох). B2 түвшинд хийсвэр утгуудыг мэдэх хэрэгтэй:\n\n1) Үйл, төлөвийн эхлэл: 笑起来 (инээж эхлэх), 下起雨来了 (бороо орж эхэллээ), 他的病好起来了 (Түүний өвчин сайжирч байна).\n2) Харагдах байдлаар дүгнэх: 看起来 / 听起来 / 吃起来 / 闻起来 — “харахад / сонсоход / амтлахад / үнэртэхэд…”: 你看起来很累 (Чи ядарсан харагдаж байна). 这个药吃起来很苦 (Энэ эм ууход гашуун).\n3) Санах, ухаарах: 想起来 (санах), 记起来. 我想起来了，药放在抽屉里 (Би санлаа, эм шургуулганд байгаа).\n4) Хийх явцад хийх дүгнэлт: 说起来容易，做起来难 (Хэлэхэд хялбар, хийхэд хэцүү).",
        ),
      ),
      text(
        bi("Objects and 了", "Тусагдахуун ба 了"),
        bi(
          "When the verb takes an object, the object usually goes between 起 and 来: 下起雨来了, 唱起歌来. For place words, the object stays before 来: 他跑起步来. With 看起来 you can use a degree word directly: 她看起来很年轻. If the sentence expresses a result already reached, add 了 at the end: 天气暖和起来了 (It has got warmer).",
          "Үйл үг тусагдахуунтай бол тусагдахуун нь ихэвчлэн 起 ба 来-ийн дунд орно: 下起雨来了, 唱起歌来. 看起来-ийн ард зэргийн үгийг шууд хэрэглэж болно: 她看起来很年轻. Үйлийн үр дүнд хүрсэн бол төгсгөлд 了 нэмнэ: 天气暖和起来了 (Цаг агаар дулаарлаа).",
        ),
      ),
    ],
    vocabulary: [
      w("起来", "qǐlái", "begin to; up", "эхлэх; дээш"),
      w("看起来", "kàn qǐlái", "it looks as if", "харахад"),
      w("想起来", "xiǎng qǐlái", "to recall", "санах"),
      w("失眠", "shīmián", "insomnia; to be unable to sleep", "нойргүйдэл; унтаж чадахгүй"),
      w("健康", "jiànkāng", "health; healthy", "эрүүл мэнд; эрүүл"),
      w("抽屉", "chōuti", "drawer", "шургуулга"),
      w("消息", "xiāoxi", "news, message", "мэдээ, мэдээлэл"),
      w("疲劳", "píláo", "tired, fatigue", "ядрах, ядаргаа"),
      w("精神", "jīngshen", "energy, spirit", "хүч чадал, сэтгэл санаа"),
    ],
    examples: [
      ex("听到这个好消息，大家都笑起来了。", "Tīngdào zhège hǎo xiāoxi, dàjiā dōu xiào qǐlái le.", "Энэ сайн мэдээг сонсоод хүн бүр инээж эхэлсэн."),
      ex("你看起来很累，是不是没睡好？", "Nǐ kàn qǐlái hěn lèi, shì bu shì méi shuì hǎo?", "Чи ядарсан харагдаж байна, сайн унтаагүй юм уу?"),
      ex("我想起来了，药放在抽屉里。", "Wǒ xiǎng qǐlái le, yào fàng zài chōuti lǐ.", "Би санлаа, эм шургуулганд байгаа."),
      ex("说起来容易，做起来难。", "Shuō qǐlái róngyì, zuò qǐlái nán.", "Хэлэхэд хялбар, хийхэд хэцүү."),
    ],
    quiz: quiz([
      q("q1", bi("你看起来很累 means…", "你看起来很累 гэдэг нь…"), [bi("You look tired", "Чи ядарсан харагдаж байна"), bi("You wake up tired", "Чи ядарч босдог"), bi("You will be tired", "Чи ядрах болно")], 0),
      q("q2", bi("“It started to rain.”", "“Бороо орж эхэллээ.”"), [c("下雨起来了。"), c("下起雨来了。"), c("起来下雨了。")], 1),
      q("q3", bi("Which 起来 means “remember”?", "Аль 起来 нь “санах” гэсэн утгатай вэ?"), [c("站起来"), c("笑起来"), c("想起来"), c("看起来")], 2),
      q("q4", bi("说起来容易，做起来难 means…", "说起来容易，做起来难 гэдэг нь…"), [bi("Saying is hard, doing is easy", "Хэлэхэд хэцүү, хийхэд хялбар"), bi("Easy to say, hard to do", "Хэлэхэд хялбар, хийхэд хэцүү"), bi("Easy to say and to do", "Хэлэх, хийх хоёулаа хялбар")], 1),
    ]),
  },
);

const xiaqu = lesson(
  "b2-xiaqu",
  bi("下去: continuing and declining", "下去: үргэлжлэх ба буурах"),
  bi("Say “keep doing it” and “getting worse”.", "“Үргэлжлүүлэх” ба “улам дордох”-ыг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Continuing from now on", "Одооноос үргэлжлэх"),
        bi(
          "The basic meaning of 下去 is movement down and away from the speaker: 走下去 (walk down). Its abstract meaning is “to continue into the future”: 请你继续说下去 (Please keep talking), 减肥要坚持下去才有效果 (Weight loss only works if you keep going). It usually follows verbs of duration such as 说, 做, 看, 学, 坚持, 活, 干.\n\nUse it when the action has already started and the speaker expects, hopes or fears that it will go on: 这样熬夜下去，身体会垮的 (If you keep staying up like this, your health will collapse).",
          "下去-ийн үндсэн утга нь ярьж буй хүнээс доош, холдох хөдөлгөөн: 走下去 (доош алхах). Хийсвэр утга нь “ирээдүйд үргэлжлэх”: 请你继续说下去 (Үргэлжлүүлэн ярь), 减肥要坚持下去才有效果 (Турахад тууштай үргэлжлүүлж байж л үр дүнтэй). Ихэвчлэн 说, 做, 看, 学, 坚持, 活, 干 зэрэг үргэлжилдэг үйл үгийн ард ордог.\n\nЯриа эхэлсэн үйл цаашид үргэлжлэх, эсвэл ярьж буй хүн итгэх, найдах, айх үед хэрэглэнэ: 这样熬夜下去，身体会垮的 (Ингэж шөнөжин сэрүүн байвал бие чинь доройтно).",
        ),
      ),
      text(
        bi("Getting worse", "Дордох"),
        bi(
          "With adjectives and verbs of change, 下去 shows a gradual decline: 瘦下去 (get thinner), 暗下去 (get darker), 低下去 (drop). This often has a negative feel: 他最近一直瘦下去，得去医院检查 (He keeps losing weight; he should go to the hospital). Do not confuse it with 下来, which often looks back from the present (next lesson).\n\nNegative sentences: 我再也坚持不下去了 (I can't go on any longer) uses a potential complement, a typical B2 pattern.",
          "Тэмдэг нэр болон өөрчлөлтийн үйл үгтэй 下去 нь аажим буурах, доройтохыг харуулна: 瘦下去 (турах), 暗下去 (харанхуйлах), 低下去 (буурах). Ихэвчлэн сөрөг өнгө аястай: 他最近一直瘦下去，得去医院检查 (Тэр сүүлийн үед байнга турж байна, эмнэлэгт үзүүлэх хэрэгтэй). 下来-тай бүү хольж хэрэглэ, тэр нь одооноос ухарч харахад хэрэглэгддэг (дараагийн хичээл).\n\nҮгүйсгэл: 我再也坚持不下去了 (Би цаашид тэсч чадахгүй нь) нь чадамжийн нэмэлт хэрэглэсэн B2 түвшний ердийн загвар.",
        ),
      ),
    ],
    vocabulary: [
      w("下去", "xiàqù", "to continue; down", "үргэлжлүүлэх; доош"),
      w("熬夜", "áoyè", "to stay up late", "шөнөжин сэрүүн байх"),
      w("垮", "kuǎ", "to collapse, break down", "нурах, доройтох"),
      w("坚持", "jiānchí", "to persist", "тэвчиж үргэлжлүүлэх"),
      w("减肥", "jiǎnféi", "to lose weight", "турах"),
      w("效果", "xiàoguǒ", "effect, result", "үр дүн"),
      w("继续", "jìxù", "to continue", "үргэлжлүүлэх"),
      w("瘦", "shòu", "thin; to lose weight", "туранхай; турах"),
      w("医院", "yīyuàn", "hospital", "эмнэлэг"),
    ],
    examples: [
      ex("这样熬夜下去，身体会垮的。", "Zhèyàng áoyè xiàqù, shēntǐ huì kuǎ de.", "Ингэж шөнөжин сэрүүн байвал бие чинь доройтно."),
      ex("请你继续说下去，我在听。", "Qǐng nǐ jìxù shuō xiàqù, wǒ zài tīng.", "Үргэлжлүүлж ярь, би сонсож байна."),
      ex("减肥要坚持下去才有效果。", "Jiǎnféi yào jiānchí xiàqù cái yǒu xiàoguǒ.", "Турахад тууштай үргэлжлүүлж байж үр дүн гарна."),
      ex("他最近一直瘦下去，得去医院检查。", "Tā zuìjìn yìzhí shòu xiàqù, děi qù yīyuàn jiǎnchá.", "Тэр сүүлийн үед байнга турж байгаа тул эмнэлэгт үзүүлэх хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("“Keep talking!”", "“Үргэлжлүүлэн ярь!”"), [c("你说下来！"), c("你说下去！"), c("你说起来！")], 1),
      q("q2", bi("我再也坚持不下去了 means…", "我再也坚持不下去了 гэдэг нь…"), [bi("I will keep going", "Би үргэлжлүүлнэ"), bi("I can't go on any more", "Би цаашид тэсч чадахгүй"), bi("I just started", "Би дөнгөж эхэлсэн")], 1),
      q("q3", bi("Which verb suits 下去 best?", "Аль үйл үг 下去-д хамгийн тохирох вэ?"), [c("坚持"), c("看见"), c("到达"), c("找到")], 0),
      q("q4", bi("天色暗下去 shows…", "天色暗下去 нь юуг харуулна вэ?"), [bi("a gradual change", "аажим өөрчлөлт"), bi("a sudden event", "гэнэтийн үйл явдал"), bi("a command", "тушаал")], 0),
    ]),
  },
);

const chulai = lesson(
  "b2-chulai",
  bi("出来: discovering and producing", "出来: илрүүлэх ба бүтээх"),
  bi("Use 出来 for recognising something and for creating a result.", "Юмыг таних, үр дүн бий болгоход 出来 хэрэглэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Coming out into view", "Ил болох"),
        bi(
          "Beyond “go out”, 出来 means that something becomes visible or known. After perception verbs it means “identify, make out”: 看出来 (see through, notice), 听出来 (recognise by sound), 认出来 (recognise a face), 闻出来. 我一听就听出来是你的声音 (I recognised your voice as soon as I heard it). 医生看出来他有点儿贫血 (The doctor could tell he was a bit anaemic).\n\nNegative potential form: 我看不出来 (I can't tell), 认不出来 (can't recognise).",
          "“Гарах”-аас гадна 出来 нь юм ил болох, мэдэгдэх утгатай. Мэдрэхүйн үйл үгийн ард “таних, олж харах” гэсэн утга өгнө: 看出来 (анзаарах), 听出来 (дуунаас нь таних), 认出来 (царайгаар таних), 闻出来. 我一听就听出来是你的声音 (Сонсмогц чиний дуу гэдгийг таньсан). 医生看出来他有点儿贫血 (Эмч түүнийг бага зэрэг цус багадалттай гэдгийг анзаарсан).\n\nЧадамжийн үгүйсгэл: 我看不出来 (Би олж харахгүй байна), 认不出来 (таних аргагүй).",
        ),
      ),
      text(
        bi("Making something appear", "Ямар нэг юмыг бий болгох"),
        bi(
          "With creating or thinking verbs, 出来 means that something is produced or found: 想出来 (think of), 做出来 (make), 写出来 (write out), 说出来 (say it aloud), 算出来 (work out). 这个办法是我想出来的 (I came up with this idea). 有话就说出来，别憋着 (If you have something to say, say it, don't hold it in).\n\nCompare: 想起来 (recall something forgotten) vs 想出来 (come up with something new). 看起来 (seems) vs 看出来 (discover a fact). Good B2 listeners hear this difference.",
          "Бүтээх, бодох үйл үгтэй 出来 нь шинээр бий болсон эсвэл олдсон гэсэн утгатай: 想出来 (бодож олох), 做出来 (хийж гаргах), 写出来 (бичиж гаргах), 说出来 (хэлэх), 算出来 (бодож гаргах). 这个办法是我想出来的 (Энэ аргыг би бодож олсон). 有话就说出来，别憋着 (Хэлэх юм байвал хэл, битгий дотроо хий).\n\nХарьцуул: 想起来 (мартсанаа санах) ба 想出来 (шинэ юм бодох). 看起来 (шиг харагдах) ба 看出来 (баримтыг олж харах). B2 түвшний сонсогч энэ ялгааг сонсож мэдэх ёстой.",
        ),
      ),
    ],
    vocabulary: [
      w("出来", "chūlái", "out; to emerge, make out", "гарч ирэх; тодорч гарах"),
      w("听出来", "tīng chūlái", "to recognise by listening", "сонсоод таних"),
      w("认出来", "rèn chūlái", "to recognise", "таних"),
      w("看出来", "kàn chūlái", "to notice, tell", "анзаарах, олж харах"),
      w("贫血", "pínxuè", "anaemia", "цус багадалт"),
      w("声音", "shēngyīn", "voice, sound", "дуу хоолой, дуу чимээ"),
      w("差点儿", "chàdiǎnr", "almost", "бараг, жаахныг дутуу"),
      w("症状", "zhèngzhuàng", "symptom", "шинж тэмдэг"),
      w("发现", "fāxiàn", "to discover", "олж мэдэх, илрүүлэх"),
    ],
    examples: [
      ex("我一听就听出来是你的声音。", "Wǒ yì tīng jiù tīng chūlái shì nǐ de shēngyīn.", "Би сонсмогц чиний дуу гэдгийг таньсан."),
      ex("她瘦了很多，我差点儿没认出来。", "Tā shòu le hěn duō, wǒ chàdiǎnr méi rèn chūlái.", "Тэр маш их турсан тул би бараг танихгүй байлаа."),
      ex("医生看出来他有点儿贫血。", "Yīshēng kàn chūlái tā yǒudiǎnr pínxuè.", "Эмч түүнийг бага зэрэг цус багадалттай гэдгийг анзаарсан."),
      ex("这个办法是我想出来的。", "Zhège bànfǎ shì wǒ xiǎng chūlái de.", "Энэ аргыг би бодож олсон."),
    ],
    quiz: quiz([
      q("q1", bi("“I can't recognise him.”", "“Би түүнийг таньж чадахгүй байна.”"), [c("我认不出来他。"), c("我认不出他来。"), c("我不认出来他。")], 1, bi("Both 认不出他来 and 他我认不出来 are used; the object goes before 来 or comes first.", "Тусагдахуун нь 来-ийн өмнө эсвэл өгүүлбэрийн эхэнд орно.")),
      q("q2", bi("Which means “come up with a solution”?", "Аль нь “шийдэл бодож олох” гэсэн утгатай вэ?"), [c("想起办法"), c("想出办法来"), c("想下去办法")], 1),
      q("q3", bi("听出来 means…", "听出来 гэдэг нь…"), [bi("to start listening", "сонсож эхлэх"), bi("to recognise by listening", "сонсоод таних"), bi("to keep listening", "сонсоцгоох")], 1),
      q("q4", bi("Which is a factual discovery, not an impression?", "Аль нь сэтгэгдэл биш, баримтыг олж харсан нь вэ?"), [c("你看起来很累。"), c("我看出来你很累。"), c("你累起来了。")], 1),
    ]),
  },
);

const xialai = lesson(
  "b2-xialai",
  bi("下来: slowing, fixing and surviving", "下来: удаашрах, тогтоох, даван туулах"),
  bi("Use 下来 for stopping, calming, recording and lasting through time.", "Зогсох, тайвшрах, тэмдэглэх, цаг хугацаанд тэсэх утгаар 下来 хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Stopping and settling", "Зогсох ба тогтох"),
        bi(
          "下来 basically means downward movement towards the speaker: 走下来. Its abstract uses at B2:\n\n1) Stop or become still: 停下来 (stop), 安静下来 (calm down), 冷静下来 (cool down), 慢下来 (slow down). 累了就停下来休息一会儿 (If you're tired, stop and rest).\n2) Fix or leave behind: 记下来 (write down), 留下来 (stay behind), 保存下来 (preserve). 医生的建议我都记下来了.\n3) Light/sound getting weaker: 天黑下来 (it got dark), 声音低下来.",
          "下来-ийн үндсэн утга нь ярьж буй хүн рүү доош хөдлөх: 走下来. B2 түвшний хийсвэр хэрэглээ:\n\n1) Зогсох, тогтох: 停下来 (зогсох), 安静下来 (тайвшрах), 冷静下来 (тайвширч сэрүүн болох), 慢下来 (удаашрах). 累了就停下来休息一会儿 (Ядарвал зогсоод жаахан амар).\n2) Тэмдэглэх, үлдээх: 记下来 (тэмдэглэж авах), 留下来 (үлдэх), 保存下来 (хадгалагдах). 医生的建议我都记下来了 (Эмчийн зөвлөгөөг би бүгдийг нь тэмдэглэж авсан).\n3) Гэрэл, дуу сулрах: 天黑下来 (харанхуй болсон), 声音低下来.",
        ),
      ),
      text(
        bi("下来 vs 下去", "下来 ба 下去"),
        bi(
          "4) From the past up to now, “survived, got through”: 坚持下来 (kept going and made it), 活下来 (survived), 熬下来. 她每天跑步，一年坚持下来，体重减轻了十公斤 (She ran every day; after a year of persistence, she lost ten kilos).\n\nKey contrast: 坚持下来 looks back and the result is achieved; 坚持下去 looks forward and the action continues. 把这件事坚持下来 vs 把这件事坚持下去. If the sentence ends with 了 and talks about a completed period, choose 下来; if it contains 要, 会 or an encouragement, choose 下去.",
          "4) Өнгөрснөөс одоог хүртэл “даван туулсан, амьд үлдсэн”: 坚持下来 (тэвчиж амжилтад хүрсэн), 活下来 (амьд үлдсэн), 熬下来. 她每天跑步，一年坚持下来，体重减轻了十公斤 (Тэр өдөр бүр гүйж, нэг жил тууштай байж арван кг турсан).\n\nГол ялгаа: 坚持下来 нь ухарч харж үр дүнд хүрснийг, 坚持下去 нь урагш харж үйл үргэлжилж байгааг илэрхийлнэ. Өгүүлбэр 了-аар төгсөж, дууссан хугацааг хэлж байвал 下来, 要, 会 эсвэл урамшуулал агуулж байвал 下去-г сонго.",
        ),
      ),
      note(bi("下来 = look back and finish; 下去 = look ahead and continue.", "下来 = ухарч харж, дуусгасан; 下去 = урагш харж, үргэлжлүүлэх.")),
    ],
    vocabulary: [
      w("下来", "xiàlái", "down; settle, last", "доош; тогтох, үлдэх"),
      w("停下来", "tíng xiàlái", "to stop", "зогсох"),
      w("安静", "ānjìng", "quiet, calm", "нам гүм, тайван"),
      w("冷静", "lěngjìng", "calm, composed", "тайван, хүйтэн цустай"),
      w("深呼吸", "shēn hūxī", "deep breath", "гүн амьсгал"),
      w("建议", "jiànyì", "suggestion; to suggest", "зөвлөгөө; зөвлөх"),
      w("记下来", "jì xiàlái", "to write down", "тэмдэглэж авах"),
      w("体重", "tǐzhòng", "body weight", "биеийн жин"),
      w("血压", "xuèyā", "blood pressure", "цусны даралт"),
    ],
    examples: [
      ex("累了就停下来休息一会儿。", "Lèi le jiù tíng xiàlái xiūxi yíhuìr.", "Ядарвал зогсоод жаахан амар."),
      ex("深呼吸，让自己安静下来。", "Shēn hūxī, ràng zìjǐ ānjìng xiàlái.", "Гүнзгий амьсгалаад өөрийгөө тайвшруул."),
      ex("医生的建议我都记下来了。", "Yīshēng de jiànyì wǒ dōu jì xiàlái le.", "Эмчийн зөвлөгөөг би бүгдийг нь тэмдэглэж авсан."),
      ex("她每天跑步，一年坚持下来，体重减轻了十公斤。", "Tā měi tiān pǎobù, yì nián jiānchí xiàlái, tǐzhòng jiǎnqīng le shí gōngjīn.", "Тэр өдөр бүр гүйж, нэг жил тууштай байгаад арван кг турсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Calm down first!”", "“Эхлээд тайвшир!”"), [c("你先安静起来！"), c("你先安静下去！"), c("你先安静下来！")], 2),
      q("q2", bi("Which sentence looks BACK at a finished effort?", "Аль өгүүлбэр дууссан хүчин чармайлтыг ухарч харж байна вэ?"), [c("我会坚持下去。"), c("我坚持下来了。"), c("请你坚持下去。")], 1),
      q("q3", bi("医生的话我都记下来了 means…", "医生的话我都记下来了 гэдэг нь…"), [bi("I wrote down what the doctor said", "Би эмчийн хэлснийг тэмдэглэж авсан"), bi("I forgot the doctor's words", "Би эмчийн хэлснийг мартсан"), bi("I recalled the doctor's words", "Би эмчийн хэлснийг санасан")], 0),
      q("q4", bi("天黑下来了 means…", "天黑下来了 гэдэг нь…"), [bi("It got dark", "Харанхуй болсон"), bi("It's still bright", "Одоо ч гэгээтэй"), bi("It will rain", "Бороо орох гэж байна")], 0),
    ]),
  },
);

const readingHabits = lesson(
  "b2-reading-healthy-habits",
  bi("Reading: a healthier life", "Унших: эрүүл амьдрал"),
  bi("Read a short story about changing habits; spot all four directional complements.", "Зуршлаа өөрчилсөн богино түүхийг уншиж, дөрвөн чиглэлийн нэмэлтийг ол."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Reading", "Уншлага"),
        bi(
          "小李以前工作很忙，常常熬夜，整个人看起来没精神。\nXiǎo Lǐ yǐqián gōngzuò hěn máng, chángcháng áoyè, zhěng ge rén kàn qǐlái méi jīngshen.\n医生看出来他压力太大，建议他每天运动。\nYīshēng kàn chūlái tā yālì tài dà, jiànyì tā měi tiān yùndòng.\n刚开始，他跑五分钟就得停下来喘气。\nGāng kāishǐ, tā pǎo wǔ fēnzhōng jiù děi tíng xiàlái chuǎnqì.\n可是他坚持下来了。三个月后，他的精神好起来了，也不再失眠。\nKěshì tā jiānchí xiàlái le. Sān ge yuè hòu, tā de jīngshen hǎo qǐlái le, yě bú zài shīmián.\n现在他常说：只要坚持下去，身体就会越来越好。\nXiànzài tā cháng shuō: zhǐyào jiānchí xiàqù, shēntǐ jiù huì yuèláiyuè hǎo.\n\nXiao Li used to be very busy at work and often stayed up late, and he looked low on energy. The doctor could tell that his stress was too high and advised him to exercise every day. At first he had to stop and catch his breath after running five minutes. But he stuck with it. After three months his energy improved and he no longer had insomnia. Now he often says: as long as you keep going, your health will get better and better.",
          "小李以前工作很忙，常常熬夜，整个人看起来没精神。\nXiǎo Lǐ yǐqián gōngzuò hěn máng, chángcháng áoyè, zhěng ge rén kàn qǐlái méi jīngshen.\n医生看出来他压力太大，建议他每天运动。\nYīshēng kàn chūlái tā yālì tài dà, jiànyì tā měi tiān yùndòng.\n刚开始，他跑五分钟就得停下来喘气。\nGāng kāishǐ, tā pǎo wǔ fēnzhōng jiù děi tíng xiàlái chuǎnqì.\n可是他坚持下来了。三个月后，他的精神好起来了，也不再失眠。\nKěshì tā jiānchí xiàlái le. Sān ge yuè hòu, tā de jīngshen hǎo qǐlái le, yě bú zài shīmián.\n现在他常说：只要坚持下去，身体就会越来越好。\nXiànzài tā cháng shuō: zhǐyào jiānchí xiàqù, shēntǐ jiù huì yuèláiyuè hǎo.\n\nСяо Ли урьд нь ажил маш завгүй, байнга шөнөжин сэрүүн байдаг байсан бөгөөд хүч чадалгүй харагддаг байв. Эмч түүний стресс хэт өндөр гэдгийг анзаарч, өдөр бүр хөдөлгөөн хийхийг зөвлөсөн. Эхэндээ тэр таван минут гүйгээд зогсож амьсгаа авахаас аргагүй болдог байв. Гэвч тэр тууштай үргэлжлүүлж чадсан. Гурван сарын дараа түүний хүч чадал сайжирч, нойргүйдэл ч арилсан. Одоо тэр байнга хэлдэг: тууштай үргэлжлүүлсээр байвал бие чинь улам л сайжирна.",
        ),
      ),
      text(
        bi("Work with the text", "Текстээр ажиллах"),
        bi(
          "Underline the four directional complements: 看起来, 看出来, 停下来, 好起来, 坚持下来, 坚持下去. Why does the author use 坚持下来 in the past story, but 坚持下去 in Xiao Li's advice? (Past result vs future continuation.) Then retell the story about someone you know, using at least one example of each of 起来, 下去, 出来 and 下来. Add a health tip with 只要…就….",
          "Дөрвөн чиглэлийн нэмэлтийг доогуур нь зур: 看起来, 看出来, 停下来, 好起来, 坚持下来, 坚持下去. Яагаад өнгөрсөн түүхэнд 坚持下来, Сяо Ли-ийн зөвлөгөөнд 坚持下去 хэрэглэсэн бэ? (Өнгөрсөн үр дүн ба ирээдүйн үргэлжлэл.) Дараа нь танил хүнийхээ тухай түүхийг дахин ярьж, 起来, 下去, 出来, 下来 тус бүрээс хамгийн багадаа нэг жишээ хэрэглэ. 只要…就… загвартай эрүүл мэндийн зөвлөгөө нэм.",
        ),
      ),
    ],
    vocabulary: [
      w("喘气", "chuǎnqì", "to pant, catch one's breath", "амьсгаадах, амьсгаа авах"),
      w("运动", "yùndòng", "exercise; sport", "хөдөлгөөн; спорт"),
      w("越来越", "yuèláiyuè", "more and more", "улам бүр"),
      w("规律", "guīlǜ", "regular; pattern", "тогтмол; зүй тогтол"),
      w("作息", "zuòxī", "daily routine", "өдөр тутмын хуваарь"),
      w("饮食", "yǐnshí", "diet, food and drink", "хооллолт"),
      w("整个人", "zhěng ge rén", "the whole person", "бүхэл бүтэн хүн, бүхэлдээ"),
      w("压力", "yālì", "stress, pressure", "стресс, дарамт"),
    ],
    examples: [
      ex("小李以前常常熬夜，整个人看起来没精神。", "Xiǎo Lǐ yǐqián chángcháng áoyè, zhěng ge rén kàn qǐlái méi jīngshen.", "Сяо Ли урьд нь байнга шөнөжин сэрүүн байдаг, бүхэлдээ хүч чадалгүй харагддаг байв."),
      ex("医生看出来他压力太大。", "Yīshēng kàn chūlái tā yālì tài dà.", "Эмч түүний стресс хэт их гэдгийг анзаарсан."),
      ex("三个月后，他的精神好起来了。", "Sān ge yuè hòu, tā de jīngshen hǎo qǐlái le.", "Гурван сарын дараа түүний хүч чадал сайжирсан."),
      ex("只要坚持下去，身体就会越来越好。", "Zhǐyào jiānchí xiàqù, shēntǐ jiù huì yuèláiyuè hǎo.", "Тууштай үргэлжлүүлж л байвал бие улам сайжирна."),
    ],
    quiz: quiz([
      q("q1", bi("Why did the doctor advise exercise?", "Эмч яагаад хөдөлгөөн хийхийг зөвлөсөн бэ?"), [bi("Xiao Li's stress was too high", "Сяо Лигийн стресс хэт өндөр байсан"), bi("He wanted to lose weight", "Тэр турахыг хүссэн"), bi("He had a broken leg", "Тэр хөлөө гэмтээсэн")], 0),
      q("q2", bi("他的精神好起来了 shows…", "他的精神好起来了 нь…"), [bi("his energy improved", "хүч чадал нь сайжирснийг"), bi("he stood up", "түүний босоод зогссоныг"), bi("he remembered something", "ямар нэг юм санасныг")], 0),
      q("q3", bi("Which fits Xiao Li's advice?", "Аль нь Сяо Ли-ийн зөвлөгөөнд тохирох вэ?"), [c("只要坚持下去，身体就会好。"), c("只要坚持下来，身体就会好。"), c("只有坚持起来，身体就好。")], 0),
      q("q4", bi("刚开始，他跑五分钟就得停下来 means…", "刚开始，他跑五分钟就得停下来 гэдэг нь…"), [bi("he had to stop after five minutes", "тэр таван минутын дараа зогсох хэрэгтэй болдог байсан"), bi("he ran for five hours", "тэр таван цаг гүйсэн"), bi("he never stopped", "тэр хэзээ ч зогсоогүй")], 0),
    ]),
  },
);

const module3: Module = mod(
  "health-and-lifestyle",
  bi("Health and lifestyle", "Эрүүл мэнд ба амьдралын хэв маяг"),
  bi("Talk about health habits with the extended meanings of 起来, 下去, 出来 and 下来.", "起来, 下去, 出来, 下来-ийн өргөтгөсөн утгаар эрүүл мэнд, зуршлын тухай ярих."),
  [qilai, xiaqu, chulai, xialai, readingHabits],
);

/* ───────────── Module 4: Cities and change ───────────── */

const suizhe = lesson(
  "b2-suizhe",
  bi("随着: along with, as", "随着: …дагаад, …өөрчлөгдөхийн хирээр"),
  bi("Describe a change that brings another change with it.", "Нэг өөрчлөлт нөгөөг дагуулж ирэхийг тодорхойлох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Change that brings change", "Өөрчлөлт өөрчлөлтийг дагуулна"),
        bi(
          "随着 + a changing noun phrase (often ending in 的 + a noun of change) means “as, along with, following”. The second clause describes the result of that change, often with 越来越 or 也. 随着经济的发展，越来越多的人搬到城市生活 (As the economy develops, more and more people move to cities). 随着地铁的开通，上班时间缩短了 (With the opening of the metro, commuting time got shorter).\n\nTypical nouns after 随着…的: 发展, 增长, 提高, 变化, 开通, 推移, 普及. Because 随着 needs a process, it cannot be followed by a single fixed fact: ✗ 随着他是学生.",
          "随着 + өөрчлөгдөж буй нэр үгийн хэллэг (ихэвчлэн 的 + өөрчлөлтийг заасан нэр үг-ээр төгсөнө) нь “…дагаад, …-тай хамт” гэсэн утгатай. Хоёр дахь хэсэг нь тэр өөрчлөлтийн үр дүнг ихэвчлэн 越来越 эсвэл 也-тэй хамт хэлнэ. 随着经济的发展，越来越多的人搬到城市生活 (Эдийн засаг хөгжихийн хирээр улам олон хүн хот руу нүүж амьдарч байна). 随着地铁的开通，上班时间缩短了 (Метро нээгдсэнээр ажилдаа очих хугацаа багассан).\n\n随着…的-ийн ард ордог нийтлэг нэр үгс: 发展, 增长, 提高, 变化, 开通, 推移, 普及. 随着 нь явц шаарддаг тул нэг тогтсон баримтын өмнө орж болохгүй: ✗ 随着他是学生.",
        ),
      ),
      text(
        bi("Position and style", "Байрлал ба хэв маяг"),
        bi(
          "随着 starts the sentence and is followed by a comma; the subject of the main clause comes after the comma. It is neutral to formal and common in news and essays. Variants: 随着…的…，…也…. Add 而 to link with another change: 随着收入的增加，人们的消费也在增加; or 随之 (“accordingly”): 城市扩大了，问题也随之出现 (The city grew and problems appeared with it).",
          "随着 нь өгүүлбэрийн эхэнд, ард нь таслал орно; гол өгүүлбэрийн эзэн таслалын ард байна. Төвийг сахисан болон албан ёсны хэв маягт, мэдээ эссэнд түгээмэл. Хувилбар: 随着…的…，…也…. 随之 (“үүнийг дагаад”) нэмж болно: 城市扩大了，问题也随之出现 (Хот томорч, асуудал ч дагаж гарч ирсэн).",
        ),
      ),
    ],
    vocabulary: [
      w("随着", "suízhe", "along with, as", "…дагаад, …хирээр"),
      w("城市化", "chéngshìhuà", "urbanisation", "хотжилт"),
      w("发展", "fāzhǎn", "development; to develop", "хөгжил; хөгжих"),
      w("拥挤", "yōngjǐ", "crowded", "дүүрэн, нягтарсан"),
      w("开通", "kāitōng", "to open (a line)", "нээх, ашиглалтад оруулах"),
      w("缩短", "suōduǎn", "to shorten", "богиносгох"),
      w("繁华", "fánhuá", "bustling, prosperous", "цэцэглэн хөгжсөн, шуугиантай"),
      w("推移", "tuīyí", "passage (of time)", "цаг хугацаа өнгөрөх"),
      w("增长", "zēngzhǎng", "growth; to grow", "өсөлт; өсөх"),
    ],
    examples: [
      ex("随着经济的发展，越来越多的人搬到城市生活。", "Suízhe jīngjì de fāzhǎn, yuèláiyuè duō de rén bān dào chéngshì shēnghuó.", "Эдийн засаг хөгжихийн хирээр улам олон хүн хот руу нүүж амьдарч байна."),
      ex("随着地铁的开通，上班时间缩短了。", "Suízhe dìtiě de kāitōng, shàngbān shíjiān suōduǎn le.", "Метро нээгдсэнээр ажилдаа очих хугацаа багассан."),
      ex("随着年龄的增长，他对家乡的感情越来越深。", "Suízhe niánlíng de zēngzhǎng, tā duì jiāxiāng de gǎnqíng yuèláiyuè shēn.", "Нас ахихын хирээр түүний төрсөн нутагт хандах сэтгэл улам гүнзгийрсэн."),
      ex("随着时间的推移，这个小镇变成了繁华的都市。", "Suízhe shíjiān de tuīyí, zhège xiǎozhèn biànchéng le fánhuá de dūshì.", "Цаг хугацаа өнгөрөхийн хирээр энэ жижиг хот цэцэглэн хөгжсөн хот болжээ."),
    ],
    quiz: quiz([
      q("q1", bi("随着 is followed by…", "随着-ийн ард…"), [bi("a changing process", "өөрчлөгдөж буй явц"), bi("a fixed identity", "тогтсон байдал"), bi("a question", "асуулт")], 0),
      q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [c("随着科技的发展，生活越来越方便。"), c("随着他是学生，生活越来越方便。"), c("随着科技发展了，生活就方便。")], 0),
      q("q3", bi("随之 means…", "随之 гэдэг нь…"), [bi("accordingly, along with it", "үүнийг дагаад"), bi("in spite of it", "үүнийг үл харгалзан"), bi("before it", "үүний өмнө")], 0),
      q("q4", bi("“As incomes rise, consumption rises too.”", "“Орлого өсөхийн хирээр хэрэглээ ч өснө.”"), [c("随着收入的增加，消费也增加了。"), c("收入随着增加的，消费也增加了。"), c("随着收入增加，消费不也。")], 0),
    ]),
  },
);

const youyu = lesson(
  "b2-youyu-zhisuoyi",
  bi("由于 and 之所以…是因为…", "由于 ба 之所以…是因为…"),
  bi("Give reasons in formal Chinese, and put the reason last for emphasis.", "Албан ёсны хэлээр шалтгаан хэлэх, онцлох шалтгааныг сүүлд тавих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("由于: formal “because”", "由于: албан ёсны “учир нь”"),
        bi(
          "由于 + reason, (所以/因此) + result. It is more formal than 因为, used in news, reports and speeches. 由于交通拥堵，很多人选择乘地铁上班 (Due to traffic jams, many choose the metro). 由于房价上涨，年轻人买不起房子. The result may start with 因此, 所以 or nothing. 由于 stands at the start of a sentence or after the subject, and can also be followed by a noun: 由于天气原因，航班取消了 (Because of the weather, the flight was cancelled).\n\nDo not pair 由于 with 因为 in the same clause. Modern writing accepts 由于…所以…, although older style prefers 由于…因此….",
          "由于 + шалтгаан, (所以/因此) + үр дүн. 因为-аас албан ёсны, мэдээ, тайлан, илтгэлд хэрэглэнэ. 由于交通拥堵，很多人选择乘地铁上班 (Түгжрэлээс болж олон хүн метроор ажилдаа явахыг сонгодог). 由于房价上涨，年轻人买不起房子 (Орон сууцны үнэ өсөхөөс болж залуус орон сууц авч чадахгүй). Үр дүнгийн хэсгийг 因此, 所以-гоор эхлүүлж болно, юугаар ч эхлүүлэхгүй байж болно. 由于 нь өгүүлбэрийн эхэнд эсвэл эзний ард орно, нэр үгтэй ч нийлнэ: 由于天气原因，航班取消了 (Цаг агаарын шалтгааны улмаас нислэг цуцлагдсан).\n\n同 өгүүлбэрт 由于-г 因为-тай хослуулж болохгүй. Орчин үеийн бичгийн хэлэнд 由于…所以… хүлээн зөвшөөрөгддөг ч уламжлалт хэв маяг 由于…因此…-ийг илүүд үздэг.",
        ),
      ),
      text(
        bi("之所以…是因为…: stressing the reason", "之所以…是因为…: шалтгааныг онцлох"),
        bi(
          "之所以 A，是因为 B puts the result first and the real reason second: “The reason why A is that B.” 他之所以搬到郊区，是因为那里空气好 (The reason he moved to the suburbs is that the air there is good). 这座城市之所以吸引人，是因为它既现代又有历史. It is used when the result is known or obvious and the reason is the new information, often to explain or correct an assumption.\n\nDo not mix with 所以: ✗ 之所以…所以…. The pair is 之所以…是因为…, or 之所以…，原因在于…. Compare: 因为 B，所以 A (reason first) and 之所以 A，是因为 B (result first).",
          "之所以 A，是因为 B нь үр дүнг эхэнд, жинхэнэ шалтгааныг хоёр дахь хэсэгт тавина: “А болсон шалтгаан нь В”. 他之所以搬到郊区，是因为那里空气好 (Тэр хотын захад нүүсэн шалтгаан нь тэнд агаар сайн байдагт оршино). 这座城市之所以吸引人，是因为它既现代又有历史 (Энэ хотыг татагдмаар болгодог шалтгаан нь орчин үеийн мөртлөө түүхтэй явдал). Үр дүн нь мэдэгдэж, ойлгомжтой, шалтгаан нь шинэ мэдээлэл болох үед, төөрөгдөл засахад хэрэглэнэ.\n\n所以-тай бүү хольж хэрэглэ: ✗ 之所以…所以…. Зөв хос нь 之所以…是因为…, эсвэл 之所以…，原因在于…. Харьцуул: 因为 B，所以 A (шалтгаан эхэнд) ба 之所以 A，是因为 B (үр дүн эхэнд).",
        ),
      ),
    ],
    vocabulary: [
      w("由于", "yóuyú", "due to, because of", "…ийн улмаас"),
      w("之所以", "zhīsuǒyǐ", "the reason why", "…х болсон шалтгаан нь"),
      w("拥堵", "yōngdǔ", "congestion, traffic jam", "түгжрэл"),
      w("房价", "fángjià", "house price", "орон сууцны үнэ"),
      w("上涨", "shàngzhǎng", "to rise (prices)", "өсөх (үнэ)"),
      w("吸引", "xīyǐn", "to attract", "татах"),
      w("郊区", "jiāoqū", "suburb", "хотын захын бүс"),
      w("空气", "kōngqì", "air", "агаар"),
      w("选择", "xuǎnzé", "to choose; choice", "сонгох; сонголт"),
      w("现代", "xiàndài", "modern", "орчин үеийн"),
    ],
    examples: [
      ex("由于交通拥堵，很多人选择乘地铁上班。", "Yóuyú jiāotōng yōngdǔ, hěn duō rén xuǎnzé chéng dìtiě shàngbān.", "Түгжрэлээс болж олон хүн метроор ажилдаа явахыг сонгодог."),
      ex("由于房价上涨，年轻人买不起房子。", "Yóuyú fángjià shàngzhǎng, niánqīngrén mǎi bu qǐ fángzi.", "Орон сууцны үнэ өссөнөөс залуус орон сууц авч чадахгүй байна."),
      ex("这座城市之所以吸引人，是因为它既现代又有历史。", "Zhè zuò chéngshì zhīsuǒyǐ xīyǐn rén, shì yīnwèi tā jì xiàndài yòu yǒu lìshǐ.", "Энэ хотыг татагдмаар болгодог шалтгаан нь орчин үеийн мөртлөө түүхтэй байдагт оршино."),
      ex("他之所以搬到郊区，是因为那里空气好。", "Tā zhīsuǒyǐ bān dào jiāoqū, shì yīnwèi nàlǐ kōngqì hǎo.", "Тэр хотын захад нүүсэн шалтгаан нь тэнд агаар сайн байдагт оршино."),
    ],
    quiz: quiz([
      q("q1", bi("Which is more formal?", "Аль нь илүү албан ёсны вэ?"), [c("因为"), c("由于"), c("所以"), c("但是")], 1),
      q("q2", bi("“The reason I am tired is that I slept late.”", "“Миний ядарсан шалтгаан нь оройтож унтсан явдал.”"), [c("我之所以累，所以我睡得晚。"), c("我之所以累，是因为我睡得晚。"), c("我之所以累，是由于所以睡得晚。")], 1),
      q("q3", bi("之所以 A，是因为 B puts the reason…", "之所以 A，是因为 B-д шалтгааныг…"), [bi("first", "эхэнд"), bi("last", "сүүлд"), bi("in the middle", "дунд нь")], 1),
      q("q4", bi("Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?"), [c("由于下雨，比赛取消了。"), c("之所以迟到，是因为堵车。"), c("之所以迟到，所以堵车。")], 2),
    ]),
  },
);

const yibian = lesson(
  "b2-yibian",
  bi("以便: so that, in order to", "以便: …бол…гэж, …гэх зорилгоор"),
  bi("Add a purpose after the main action.", "Үндсэн үйлийн ард зорилго нэмэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Purpose after the action", "Үйлийн ард орох зорилго"),
        bi(
          "以便 introduces a purpose or intended convenience, and it comes in the second clause: do X, 以便 Y. 政府修了新地铁，以便市民出行 (The government built a new metro line so that citizens can travel). 请把地址发给我，以便我提前安排路线 (Please send me the address so that I can plan the route in advance). 以便 literally means “so as to make convenient”. The result Y is something easier or possible after X.\n\nCompare 为了, which usually comes first and can state any goal: 为了出行方便，政府修了新地铁. 以便 is more formal and stays in the second part.",
          "以便 нь зорилго, хялбар байдлыг оруулдаг бөгөөд хоёр дахь хэсэгт ордог: X хийх, 以便 Y. 政府修了新地铁，以便市民出行 (Засгийн газар иргэд зорчоход зориулан шинэ метро барилаа). 请把地址发给我，以便我提前安排路线 (Хаягийг надад илгээнэ үү, би замаа урьдчилан төлөвлөхийн тулд). 以便 нь шууд утгаараа “тохиромжтой болгохын тулд”. Y нь X-ийн дараа хялбар, боломжтой болдог зүйл.\n\n为了-тай харьцуул: 为了 нь ихэвчлэн өгүүлбэрийн эхэнд орж ямар ч зорилгыг заана: 为了出行方便，政府修了新地铁. 以便 нь илүү албан ёсны бөгөөд хоёр дахь хэсэгт үлддэг.",
        ),
      ),
      text(
        bi("Typical use", "Ердийн хэрэглээ"),
        bi(
          "以便 is common in notices, emails and instructions: 请提前预约，以便我们安排时间 (Please book ahead so that we can arrange time). The subject of the second clause may be different from the first. Do not use 以便 for an unplanned result — that is 从而 or 结果 (next lesson). Do not put 为了 and 以便 in the same sentence for the same purpose.",
          "以便 нь мэдэгдэл, имэйл, зааварт түгээмэл: 请提前预约，以便我们安排时间 (Цагаа урьдчилан захиалаарай, бид цагийг тохируулахын тулд). Хоёр дахь хэсгийн эзэн эхний хэсгийнхээс өөр байж болно. Төлөвлөөгүй үр дүнд 以便 хэрэглэж болохгүй, тэр нь 从而 эсвэл 结果 (дараагийн хичээл). Нэг зорилгод 为了 ба 以便-г нэг өгүүлбэрт хослуулж болохгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("以便", "yǐbiàn", "so that, in order to", "…зорилгоор, …хэмээн"),
      w("政府", "zhèngfǔ", "government", "засгийн газар"),
      w("市民", "shìmín", "city resident", "хотын иргэн"),
      w("出行", "chūxíng", "to travel, go out", "зорчих"),
      w("地址", "dìzhǐ", "address", "хаяг"),
      w("路线", "lùxiàn", "route", "чиглэл, маршрут"),
      w("居民", "jūmín", "resident", "оршин суугч"),
      w("公共", "gōnggòng", "public", "нийтийн"),
      w("安排", "ānpái", "to arrange", "зохион байгуулах, төлөвлөх"),
    ],
    examples: [
      ex("政府修了新地铁，以便市民出行。", "Zhèngfǔ xiū le xīn dìtiě, yǐbiàn shìmín chūxíng.", "Засгийн газар иргэд зорчоход зориулан шинэ метро барьсан."),
      ex("请把地址发给我，以便我提前安排路线。", "Qǐng bǎ dìzhǐ fā gěi wǒ, yǐbiàn wǒ tíqián ānpái lùxiàn.", "Хаягаа надад явуулаарай, би замаа урьдчилан төлөвлөхийн тулд."),
      ex("他搬到市中心，以便上班更方便。", "Tā bān dào shì zhōngxīn, yǐbiàn shàngbān gèng fāngbiàn.", "Тэр ажилдаа очихад илүү тохиромжтой болохын тулд хотын төв рүү нүүсэн."),
      ex("城市增加了公共自行车，以便居民短途出行。", "Chéngshì zēngjiā le gōnggòng zìxíngchē, yǐbiàn jūmín duǎntú chūxíng.", "Хот иргэд ойрын зайд зорчихын тулд нийтийн дугуй нэмсэн."),
    ],
    quiz: quiz([
      q("q1", bi("以便 comes…", "以便 хаана ордог вэ?"), [bi("in the second clause", "хоёр дахь хэсэгт"), bi("at the very start", "яг эхэнд"), bi("before the subject always", "үргэлж эзний өмнө")], 0),
      q("q2", bi("“Please leave your number so that we can contact you.”", "“Бид холбоо барихын тулд дугаараа үлдээнэ үү.”"), [c("请留下号码，以便我们联系你。"), c("以便请留下号码，我们联系你。"), c("请留下号码，因此以便联系你。")], 0),
      q("q3", bi("为了 differs from 以便 because it…", "为了 нь 以便-аас юугаараа ялгагдах вэ?"), [bi("usually starts the sentence", "ихэвчлэн өгүүлбэрийн эхэнд ордог"), bi("shows a result", "үр дүн заадаг"), bi("is negative", "сөрөг утгатай")], 0),
      q("q4", bi("Which sentence is a purpose, not a result?", "Аль өгүүлбэр үр дүн биш, зорилго вэ?"), [c("他搬到市中心，以便上班方便。"), c("他搬到市中心，结果迟到了。"), c("他搬到市中心，所以很累。")], 0),
    ]),
  },
);

const congER = lesson(
  "b2-congER",
  bi("从而: thereby, thus", "从而: үүнээр, тэгснээр"),
  bi("Link an action with the result it produces.", "Үйлийг түүний үр дүнтэй холбох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Action and its result", "Үйл ба түүний үр дүн"),
        bi(
          "从而 connects an action or condition with the result it brings: “thereby, thus, and so”. 政府增加了公交线路，从而缓解了交通压力 (The government added bus routes and thereby eased the traffic pressure). 发展旅游业可以增加收入，从而改善居民的生活. It is formal and written, and the second clause usually has the same subject (omitted). The result is often positive and often with a verb of change: 缓解, 改善, 提高, 降低, 促进.\n\nIn the second clause 从而 may be followed by 使, 让 or 可以: 他们种了很多树，从而使空气变得更清新.",
          "从而 нь үйл эсвэл нөхцөл ба түүний авчирсан үр дүнг холбоно: “үүнээр, тиймээс”. 政府增加了公交线路，从而缓解了交通压力 (Засгийн газар автобусны чиглэл нэмж, ингэснээр тээврийн ачааллыг бууруулсан). 发展旅游业可以增加收入，从而改善居民的生活 (Аялал жуулчлалыг хөгжүүлснээр орлого нэмэгдэж, улмаар оршин суугчдын амьдрал сайжирна). Албан ёсны бичгийн хэлэнд хэрэглэгдэх бөгөөд хоёр дахь хэсэгт ихэвчлэн ижил эзэн (хасагдсан) байна. Үр дүн нь ихэвчлэн сайн, 缓解, 改善, 提高, 降低, 促进 зэрэг өөрчлөлтийн үйл үгтэй.\n\nХоёр дахь хэсэгт 从而-ийн ард 使, 让 эсвэл 可以 орж болно: 他们种了很多树，从而使空气变得更清新.",
        ),
      ),
      text(
        bi("从而 vs 以便 vs 所以", "从而, 以便, 所以"),
        bi(
          "以便 states an intended purpose (“so that I can”): 请提前预约，以便我们安排时间. 从而 states the result of an action, planned or not (“thereby”). 所以 is general and colloquial, and it does not require the same subject. Use 从而 when you build an argument: A leads to B, which leads to C. Do not start a sentence with 从而 and do not use it for a negative surprise (use 结果).",
          "以便 нь зорилгыг (“би … чадахын тулд”): 请提前预约，以便我们安排时间. 从而 нь үйлийн үр дүнг (төлөвлөсөн ч, төлөвлөөгүй ч) илэрхийлнэ. 所以 нь ерөнхий, ярианы бөгөөд ижил эзэн шаардахгүй. Аргумент бүтээхдээ 从而 хэрэглэ: А нь В-д, В нь С-д хүргэнэ. Өгүүлбэрийн эхэнд 从而 бүү тавь, гэнэтийн сөрөг үр дүнд бүү хэрэглэ (тэнд 结果 хэрэглэнэ).",
        ),
      ),
    ],
    vocabulary: [
      w("从而", "cóng'ér", "thereby, thus", "үүнээр, тэгснээр"),
      w("缓解", "huǎnjiě", "to ease, relieve", "багасгах, намжаах"),
      w("线路", "xiànlù", "route, line", "чиглэл, шугам"),
      w("旅游业", "lǚyóuyè", "tourism industry", "аялал жуулчлалын салбар"),
      w("改善", "gǎishàn", "to improve", "сайжруулах"),
      w("清新", "qīngxīn", "fresh, clean", "цэвэр, сэрүүн"),
      w("效率", "xiàolǜ", "efficiency", "үр ашиг"),
      w("降低", "jiàngdī", "to reduce, lower", "бууруулах"),
      w("成本", "chéngběn", "cost", "зардал"),
      w("收入", "shōurù", "income", "орлого"),
    ],
    examples: [
      ex("政府增加了公交线路，从而缓解了交通压力。", "Zhèngfǔ zēngjiā le gōngjiāo xiànlù, cóng'ér huǎnjiě le jiāotōng yālì.", "Засгийн газар автобусны чиглэл нэмж, ингэснээр тээврийн ачааллыг бууруулсан."),
      ex("发展旅游业，可以增加收入，从而改善居民生活。", "Fāzhǎn lǚyóuyè, kěyǐ zēngjiā shōurù, cóng'ér gǎishàn jūmín shēnghuó.", "Аялал жуулчлалыг хөгжүүлснээр орлого нэмэгдэж, улмаар оршин суугчдын амьдрал сайжирна."),
      ex("他们种了很多树，从而使空气变得更清新。", "Tāmen zhòng le hěn duō shù, cóng'ér shǐ kōngqì biàn de gèng qīngxīn.", "Тэд олон мод тарьж, ингэснээр агаар илүү цэвэр болсон."),
      ex("新技术提高了效率，从而降低了成本。", "Xīn jìshù tígāo le xiàolǜ, cóng'ér jiàngdī le chéngběn.", "Шинэ технологи үр ашгийг дээшлүүлж, ингэснээр зардлыг бууруулсан."),
    ],
    quiz: quiz([
      q("q1", bi("从而 links an action with…", "从而 нь үйлийг юутай холбодог вэ?"), [bi("its result", "түүний үр дүн"), bi("its cause only", "зөвхөн шалтгаан"), bi("a question", "асуулт")], 0),
      q("q2", bi("Which is a purpose, not a result?", "Аль нь үр дүн биш, зорилго вэ?"), [c("请提前预约，以便我们安排时间。"), c("新技术提高了效率，从而降低了成本。"), c("增加了公交，从而缓解了压力。")], 0),
      q("q3", bi("从而 usually appears…", "从而 ихэвчлэн хаана гардаг вэ?"), [bi("in the second clause", "хоёр дахь хэсэгт"), bi("at the start of the whole sentence", "бүх өгүүлбэрийн эхэнд"), bi("only in questions", "зөвхөн асуултад")], 0),
      q("q4", bi("Which verb pairs naturally with 从而?", "Аль үйл үг 从而-тай байгалиар нийлэх вэ?"), [c("改善"), c("吃饭"), c("睡觉"), c("看见")], 0),
    ]),
  },
);

const readingCity = lesson(
  "b2-reading-city-change",
  bi("Reading: a changing capital", "Унших: өөрчлөгдөж буй нийслэл"),
  bi("Read a short essay about urban growth and spot all five connectors.", "Хотын өсөлтийн тухай богино эссэ уншиж, таван холбоос үгийг ол."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Reading", "Уншлага"),
        bi(
          "这几十年，乌兰巴托的变化很大。\nZhè jǐ shí nián, Wūlánbātuō de biànhuà hěn dà.\n随着经济的发展，越来越多的人从农村搬到城市。\nSuízhe jīngjì de fāzhǎn, yuèláiyuè duō de rén cóng nóngcūn bān dào chéngshì.\n由于人口增加得太快，交通变得非常拥挤，空气也不如以前清新。\nYóuyú rénkǒu zēngjiā de tài kuài, jiāotōng biàn de fēicháng yōngjǐ, kōngqì yě bùrú yǐqián qīngxīn.\n为了解决这些问题，政府修建了新的道路，以便市民出行；\nWèile jiějué zhèxiē wèntí, zhèngfǔ xiūjiàn le xīn de dàolù, yǐbiàn shìmín chūxíng;\n同时鼓励大家乘坐公共交通，从而减少汽车的数量。\ntóngshí gǔlì dàjiā chéngzuò gōnggòng jiāotōng, cóng'ér jiǎnshǎo qìchē de shùliàng.\n这座城市之所以让人又爱又烦，是因为它既充满机会，又有很多压力。\nZhè zuò chéngshì zhīsuǒyǐ ràng rén yòu ài yòu fán, shì yīnwèi tā jì chōngmǎn jīhuì, yòu yǒu hěn duō yālì.\n\nIn the last decades, Ulaanbaatar has changed a great deal. As the economy developed, more and more people moved from the countryside to the city. Because the population grew too fast, traffic became very crowded and the air is no longer as fresh as before. To solve these problems, the government built new roads so that residents can travel, and at the same time encouraged people to use public transport, thereby reducing the number of cars. The reason the city makes people both love and hate it is that it is full of opportunities and also full of pressure.",
          "这几十年，乌兰巴托的变化很大。\nZhè jǐ shí nián, Wūlánbātuō de biànhuà hěn dà.\n随着经济的发展，越来越多的人从农村搬到城市。\nSuízhe jīngjì de fāzhǎn, yuèláiyuè duō de rén cóng nóngcūn bān dào chéngshì.\n由于人口增加得太快，交通变得非常拥挤，空气也不如以前清新。\nYóuyú rénkǒu zēngjiā de tài kuài, jiāotōng biàn de fēicháng yōngjǐ, kōngqì yě bùrú yǐqián qīngxīn.\n为了解决这些问题，政府修建了新的道路，以便市民出行；\nWèile jiějué zhèxiē wèntí, zhèngfǔ xiūjiàn le xīn de dàolù, yǐbiàn shìmín chūxíng;\n同时鼓励大家乘坐公共交通，从而减少汽车的数量。\ntóngshí gǔlì dàjiā chéngzuò gōnggòng jiāotōng, cóng'ér jiǎnshǎo qìchē de shùliàng.\n这座城市之所以让人又爱又烦，是因为它既充满机会，又有很多压力。\nZhè zuò chéngshì zhīsuǒyǐ ràng rén yòu ài yòu fán, shì yīnwèi tā jì chōngmǎn jīhuì, yòu yǒu hěn duō yālì.\n\nСүүлийн хэдэн арван жилд Улаанбаатар маш их өөрчлөгдсөн. Эдийн засаг хөгжихийн хирээр улам олон хүн хөдөөнөөс хот руу нүүсэн. Хүн ам хэт хурдан өссөнөөс тээвэр маш их түгжирч, агаар өмнөх шигээ цэвэр биш болсон. Эдгээр асуудлыг шийдэхийн тулд засгийн газар иргэд зорчоход зориулан шинэ зам барьж, нэгэн зэрэг нийтийн тээврийг ашиглахыг уриалж, ингэснээр машины тоог цөөлөхийг оролдсон. Энэ хотыг хүмүүст хайртай бас залхмаар болгодог шалтгаан нь боломжоор дүүрэн мөртлөө дарамт ихтэй байдагт оршино.",
        ),
      ),
      text(
        bi("Questions and writing task", "Асуулт ба бичих даалгавар"),
        bi(
          "Find the five connectors: 随着, 由于, 以便, 从而, 之所以…是因为. Say what each one links. Then write 5 sentences about your own city or village: what changed, why, and how people respond. Use 随着 for the change, 由于 for a cause, 以便 for a purpose and 从而 for a result. Finish with 之所以…是因为 for your opinion. Check that you did not mix 所以 with 之所以.",
          "Таван холбоос үгийг ол: 随着, 由于, 以便, 从而, 之所以…是因为. Тус бүр юуг холбож байгааг хэл. Дараа нь өөрийн хот, суурингийнхаа тухай 5 өгүүлбэр бич: юу өөрчлөгдсөн, яагаад, хүмүүс хэрхэн хариу үйлдэл үзүүлсэн. Өөрчлөлтөд 随着, шалтгаанд 由于, зорилгод 以便, үр дүнд 从而 хэрэглэ. Өөрийн бодлоо 之所以…是因为-гаар төгсгө. 所以-г 之所以-тай хольсон эсэхээ шалга.",
        ),
      ),
    ],
    vocabulary: [
      w("变化", "biànhuà", "change", "өөрчлөлт"),
      w("农村", "nóngcūn", "countryside", "хөдөө, хөдөө орон нутаг"),
      w("人口", "rénkǒu", "population", "хүн ам"),
      w("修建", "xiūjiàn", "to build", "барих"),
      w("道路", "dàolù", "road", "зам"),
      w("鼓励", "gǔlì", "to encourage", "урамшуулах, уриалах"),
      w("数量", "shùliàng", "quantity, number", "тоо хэмжээ"),
      w("充满", "chōngmǎn", "to be full of", "дүүрэн байх"),
      w("解决", "jiějué", "to solve", "шийдвэрлэх"),
    ],
    examples: [
      ex("随着经济的发展，越来越多的人从农村搬到城市。", "Suízhe jīngjì de fāzhǎn, yuèláiyuè duō de rén cóng nóngcūn bān dào chéngshì.", "Эдийн засаг хөгжихийн хирээр улам олон хүн хөдөөнөөс хот руу нүүсэн."),
      ex("由于人口增加得太快，交通变得非常拥挤。", "Yóuyú rénkǒu zēngjiā de tài kuài, jiāotōng biàn de fēicháng yōngjǐ.", "Хүн ам хэт хурдан өссөнөөс тээвэр маш их түгжирсэн."),
      ex("政府修建了新的道路，以便市民出行。", "Zhèngfǔ xiūjiàn le xīn de dàolù, yǐbiàn shìmín chūxíng.", "Засгийн газар иргэд зорчоход зориулан шинэ зам барьсан."),
      ex("鼓励大家乘坐公共交通，从而减少汽车的数量。", "Gǔlì dàjiā chéngzuò gōnggòng jiāotōng, cóng'ér jiǎnshǎo qìchē de shùliàng.", "Нийтийн тээврийг ашиглахыг уриалж, ингэснээр машины тоог цөөлнө."),
    ],
    quiz: quiz([
      q("q1", bi("Why did traffic become crowded?", "Тээвэр яагаад түгжирсэн бэ?"), [bi("the population grew too fast", "хүн ам хэт хурдан өссөн"), bi("the roads were closed", "замууд хаагдсан"), bi("there were no buses", "автобус байгаагүй")], 0),
      q("q2", bi("What was the aim of building new roads?", "Шинэ зам барьсан зорилго юу вэ?"), [bi("so that residents can travel", "иргэд зорчихын тулд"), bi("to attract tourists", "жуулчдыг татахын тулд"), bi("to build houses", "орон сууц барихын тулд")], 0),
      q("q3", bi("Which connector shows the result of encouraging public transport?", "Нийтийн тээврийг уриалсны үр дүнг аль холбоос харуулж байна вэ?"), [c("从而"), c("随着"), c("由于"), c("以便")], 0),
      q("q4", bi("之所以让人又爱又烦，是因为… gives…", "之所以让人又爱又烦，是因为… нь…"), [bi("the reason for the feeling", "мэдрэмжийн шалтгааныг"), bi("a purpose", "зорилгыг"), bi("a condition", "нөхцөлийг")], 0),
    ]),
  },
);

const module4: Module = mod(
  "cities-and-change",
  bi("Cities and change", "Хот ба өөрчлөлт"),
  bi("Discuss urbanisation and its causes and effects with 随着, 由于, 之所以…是因为, 以便 and 从而.", "Хотжилт, түүний шалтгаан ба үр дагаврыг 随着, 由于, 之所以…是因为, 以便, 从而-аар ярих."),
  [suizhe, youyu, yibian, congER, readingCity],
);

/* ───────────── Module 5: Money and consumption ───────────── */

const faner = lesson(
  "b2-faner",
  bi("反而: on the contrary, instead", "反而: харин эсрэгээрээ"),
  bi("Express a result that is the opposite of what you expected.", "Хүлээснээс эсрэг гарсан үр дүнг илэрхийлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The unexpected opposite", "Гэнэтийн эсрэг үр дүн"),
        bi(
          "反而 introduces a result that is the opposite of what the first clause suggests, or of normal expectation. 价格下降了，销量反而没有增加 (Prices fell, but sales did not go up — on the contrary). 我以为他会生气，他反而笑了 (I thought he'd get angry, but he laughed instead). It always comes before the verb or adjective of the second clause and often sounds surprised.\n\nThe frame is: expected situation / normal result → 反而 + unexpected fact. 药吃多了，病反而更重了 (More medicine, and the illness got worse instead).",
          "反而 нь эхний хэсгээс хүлээгдэх эсвэл ердийн үр дүнгийн эсрэг үр дүнг оруулна. 价格下降了，销量反而没有增加 (Үнэ буурсан ч борлуулалт нэмэгдээгүй, харин эсрэгээрээ). 我以为他会生气，他反而笑了 (Би түүнийг уурлана гэж бодсон ч тэр харин инээсэн). Хоёр дахь хэсгийн үйл үг, тэмдэг нэрийн өмнө үргэлж ордог бөгөөд ихэвчлэн гайхсан өнгө аястай.\n\nЗагвар: хүлээгдэж буй байдал / ердийн үр дүн → 反而 + гэнэтийн баримт. 药吃多了，病反而更重了 (Эм их уусан ч өвчин харин улам хүндэрсэн).",
        ),
      ),
      text(
        bi("不但没…反而…", "不但没…反而…"),
        bi(
          "The most common frame is 不但（不）… 反而…: 下雨天，外卖订单不但没少，反而多了 (On rainy days, delivery orders did not drop, they increased). It negates the expected result in the first part, and then states the opposite. 反而 is not “but”: do not use it for a simple contrast. Use 但是 or 可是 for that. 反而 needs a surprising reversal.",
          "Хамгийн түгээмэл загвар нь 不但（不）… 反而…: 下雨天，外卖订单不但没少，反而多了 (Бороотой өдөр хүргэлтийн захиалга багасахгүй, харин нэмэгдсэн). Эхний хэсэгт хүлээгдэж буй үр дүнг үгүйсгэж, дараа нь эсрэгийг хэлнэ. 反而 нь “гэхдээ” биш: энгийн эсрэгцүүлэлд бүү хэрэглэ, түүнд 但是 эсвэл 可是. 反而-д гайхмаар эргэлт хэрэгтэй.",
        ),
      ),
    ],
    vocabulary: [
      w("反而", "fǎn'ér", "on the contrary, instead", "харин эсрэгээрээ"),
      w("销量", "xiāoliàng", "sales volume", "борлуулалтын хэмжээ"),
      w("满意", "mǎnyì", "satisfied", "сэтгэл хангалуун"),
      w("订单", "dìngdān", "order", "захиалга"),
      w("外卖", "wàimài", "takeaway delivery", "хүргэлтийн хоол"),
      w("降价", "jiàngjià", "to cut prices", "үнэ буулгах"),
      w("顾客", "gùkè", "customer", "хэрэглэгч, үйлчлүүлэгч"),
      w("以为", "yǐwéi", "to think (wrongly)", "андуурч бодох"),
      w("意外", "yìwài", "unexpected; accident", "гэнэтийн; осол"),
    ],
    examples: [
      ex("价格下降了，销量反而没有增加。", "Jiàgé xiàjiàng le, xiāoliàng fǎn'ér méiyǒu zēngjiā.", "Үнэ буурсан ч борлуулалт харин нэмэгдээгүй."),
      ex("我以为他会生气，他反而笑了。", "Wǒ yǐwéi tā huì shēngqì, tā fǎn'ér xiào le.", "Би түүнийг уурлана гэж бодсон ч тэр харин инээсэн."),
      ex("买了新手机，他反而更不满意了。", "Mǎi le xīn shǒujī, tā fǎn'ér gèng bù mǎnyì le.", "Шинэ утас авсан ч тэр харин улам сэтгэл дундуур болсон."),
      ex("下雨天，外卖订单不但没少，反而多了。", "Xiàyǔ tiān, wàimài dìngdān bú dàn méi shǎo, fǎn'ér duō le.", "Бороотой өдөр хүргэлтийн захиалга багасахгүй, харин нэмэгдсэн."),
    ],
    quiz: quiz([
      q("q1", bi("反而 expresses…", "反而-ийн утга…"), [bi("an unexpected opposite result", "гэнэтийн эсрэг үр дүн"), bi("a simple contrast", "энгийн эсрэгцүүлэл"), bi("a condition", "нөхцөл")], 0),
      q("q2", bi("Which is natural?", "Аль нь байгалийн вэ?"), [c("他吃了药，病反而重了。"), c("他吃了药，病所以好了。"), c("他吃了药，病反而好了，也是。")], 0),
      q("q3", bi("“The more I save, the more I spend instead.”", "“Хэмнэх тусам би харин илүү зарцуулдаг.”"), [c("我越省钱，反而越花钱。"), c("我越省钱，所以越花钱。"), c("我省钱，反而不如。")], 0),
      q("q4", bi("Do NOT use 反而 for…", "反而-г дараахад бүү хэрэглэ…"), [bi("a plain contrast like “cheap but poor”", "“хямд боловч муу” гэх мэт энгийн эсрэгцүүлэл"), bi("an unexpected result", "гэнэтийн үр дүн"), bi("after 不但没", "不但没-ийн ард")], 0),
    ]),
  },
);

const bing = lesson(
  "b2-bing-negative",
  bi("并 + negative: not at all, actually not", "并 + үгүйсгэл: огт үгүй, үнэндээ үгүй"),
  bi("Stress a negative to correct a false belief.", "Буруу ойлголтыг засахдаа үгүйсгэлийг хүчтэй хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Emphatic denial", "Хүчтэй үгүйсгэл"),
        bi(
          "并 before 不, 没, 没有 or 非 makes a denial stronger. It means “actually not, not at all” and usually corrects an assumption: 这件衣服并不便宜 (This coat is actually not cheap). 我并没有说过这样的话 (I never said such a thing). 网上的东西并不一定便宜 (Things online are not necessarily cheap). 并 appears before the negative word, never after it: ✗ 不并.\n\nIt often follows a statement that the speaker disagrees with, or a statement that the listener may believe: 大家都以为贵的就是好的，其实并不总是这样.",
          "并-г 不, 没, 没有 эсвэл 非-ийн өмнө тавьбал үгүйсгэл хүчтэй болно. “Үнэндээ үгүй, огт үгүй” гэсэн утгатай бөгөөд ихэвчлэн таамаглалыг засдаг: 这件衣服并不便宜 (Энэ хувцас үнэндээ хямд биш). 我并没有说过这样的话 (Би ийм юм хэзээ ч хэлж байгаагүй). 网上的东西并不一定便宜 (Онлайн бараа заавал хямд байдаггүй). 并 нь үгүйсгэх үгийн өмнө ордог, ард нь хэзээ ч ордоггүй: ✗ 不并.\n\nЯриаж буй хүн зөвшөөрөхгүй, эсвэл сонсогч итгэж байж болох мэдэгдлийн ард ихэвчлэн ордог: 大家都以为贵的就是好的，其实并不总是这样 (Бүгд үнэтэй бол сайн гэж боддог ч үнэндээ тийм биш).",
        ),
      ),
      text(
        bi("Common combinations", "Түгээмэл хослол"),
        bi(
          "并不 + adjective/verb, 并没(有) + verb for past, 并非 (formal) = 并不是: 他并非不想买，而是没有钱 (It's not that he doesn't want to buy, he doesn't have the money). 并不一定 (not necessarily), 并不总是 (not always), 并不太 (not very). Use 其实 (in fact) with it for contrast. Do not use 并 with a positive sentence: ✗ 并很贵. In speech, a gentler version is 倒不 or 也不.",
          "并不 + тэмдэг нэр/үйл үг, өнгөрсөн цагт 并没(有) + үйл үг, 并非 (албан ёсны) = 并不是: 他并非不想买，而是没有钱 (Тэр худалдаж авахыг хүсэхгүй байгаа биш, мөнгөгүй юм). 并不一定 (заавал биш), 并不总是 (үргэлж биш), 并不太 (тийм ч … биш). Эсрэгцүүлэхэд 其实 (үнэндээ)-тэй хамт хэрэглэ. Эерэг өгүүлбэрт 并 хэрэглэж болохгүй: ✗ 并很贵. Ярианд зөөлөн хувилбар нь 倒不 эсвэл 也不.",
        ),
      ),
    ],
    vocabulary: [
      w("并", "bìng", "actually (before a negative)", "үнэндээ (үгүйсгэлийн өмнө)"),
      w("并非", "bìngfēi", "is not at all (formal)", "огт биш (албан ёсны)"),
      w("一定", "yídìng", "certainly, necessarily", "заавал, лавтай"),
      w("总是", "zǒngshì", "always", "үргэлж"),
      w("质量", "zhìliàng", "quality", "чанар"),
      w("其实", "qíshí", "in fact", "үнэндээ"),
      w("价格", "jiàgé", "price", "үнэ"),
      w("而是", "érshì", "but rather", "харин"),
      w("品牌", "pǐnpái", "brand", "брэнд"),
    ],
    examples: [
      ex("网上的东西并不一定便宜。", "Wǎngshàng de dōngxi bìng bù yídìng piányi.", "Онлайн бараа заавал хямд байдаггүй."),
      ex("我并没有说过这样的话。", "Wǒ bìng méiyǒu shuōguo zhèyàng de huà.", "Би ийм юм хэзээ ч хэлж байгаагүй."),
      ex("贵的东西并不总是好的。", "Guì de dōngxi bìng bù zǒngshì hǎo de.", "Үнэтэй зүйл үргэлж сайн байдаггүй."),
      ex("他并非不想买，而是没有钱。", "Tā bìngfēi bù xiǎng mǎi, érshì méiyǒu qián.", "Тэр худалдаж авахыг хүсэхгүй байгаа биш, мөнгөгүй юм."),
    ],
    quiz: quiz([
      q("q1", bi("Where does 并 go?", "并 хаана орох вэ?"), [c("他并不高兴。"), c("他不并高兴。"), c("他高兴并不。")], 0),
      q("q2", bi("并不一定便宜 means…", "并不一定便宜 гэдэг нь…"), [bi("not necessarily cheap", "заавал хямд биш"), bi("definitely cheap", "лавтай хямд"), bi("very cheap", "маш хямд")], 0),
      q("q3", bi("“I really didn't buy it.” (emphatic)", "“Би үнэхээр аваагүй.” (хүчтэй)"), [c("我并没有买。"), c("我并有买。"), c("我没并买。")], 0),
      q("q4", bi("并非 is…", "并非 нь…"), [bi("formal, like 并不是", "албан ёсны, 并不是-тэй адил"), bi("colloquial slang", "ярианы хэллэг"), bi("a positive form", "эерэг хэлбэр")], 0),
    ]),
  },
);

const bujinHai = lesson(
  "b2-bujin-hai",
  bi("不仅…还…: not only… but also…", "不仅…还…: зөвхөн … биш, бас …"),
  bi("Add information that goes beyond the first point.", "Эхний санаанаас цааш мэдээлэл нэмэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Adding a further point", "Нэмэлт санаа оруулах"),
        bi(
          "不仅 A，还/而且/也 B means “not only A, but also B”. B is an extra point, often a stronger or more surprising one. 这家网店不仅价格低，还送货快 (This online shop not only has low prices but also delivers fast). 手机支付不仅方便，而且很安全 (Mobile payment is not only convenient but also very safe). 他不仅会赚钱，还很会存钱 (He not only earns money, he also saves well). 不但 is the same as 不仅, a bit more colloquial; 不光 is even more colloquial.\n\nThe second clause can begin with 还, 也, 而且, 并且 or 甚至. 而且 is the safest choice in writing.",
          "不仅 A，还/而且/也 B нь “зөвхөн А биш, бас В” гэсэн утгатай. В нь нэмэлт, ихэвчлэн хүчтэй эсвэл гайхмаар санаа. 这家网店不仅价格低，还送货快 (Энэ онлайн дэлгүүр үнэ хямд төдийгүй хүргэлт хурдан). 手机支付不仅方便，而且很安全 (Утсаар төлбөр төлөх нь тохиромжтой төдийгүй маш аюулгүй). 他不仅会赚钱，还很会存钱 (Тэр мөнгө олохоос гадна хэмнэж ч чаддаг). 不但 нь 不仅-тай адил, арай ярианы; 不光 нь бүр ярианы.\n\nХоёр дахь хэсгийг 还, 也, 而且, 并且 эсвэл 甚至-гаар эхлүүлж болно. Бичгийн хэлэнд 而且 хамгийн найдвартай.",
        ),
      ),
      text(
        bi("Subject position", "Эзний байрлал"),
        bi(
          "If both clauses share a subject, put it before 不仅: 他不仅会赚钱，还会存钱. If the subjects differ, put 不仅 first: 不仅年轻人喜欢网购，老年人也开始尝试了 (Not only young people like shopping online, older people have started to try it too). The two parts should have a similar structure and the second must be at least as strong as the first. Do not use 不仅 with 但是: ✗ 不仅…但是…. For the same-level addition without “not only” use 而且 or 还.",
          "Хоёр хэсэг ижил эзэнтэй бол эзнийг 不仅-ийн өмнө тавина: 他不仅会赚钱，还会存钱. Эзэн нь өөр бол 不仅-г эхэнд тавина: 不仅年轻人喜欢网购，老年人也开始尝试了 (Зөвхөн залуус биш настай хүмүүс ч онлайнаар худалдан авч эхэлжээ). Хоёр хэсэг ижил бүтэцтэй, хоёр дахь нь хамгийн багадаа эхнийхтэй адил хүчтэй байх ёстой. 不仅-г 但是-тэй хэрэглэж болохгүй: ✗ 不仅…但是…. “Зөвхөн биш” гэхгүйгээр ижил түвшний нэмэлтэд 而且 эсвэл 还.",
        ),
      ),
    ],
    vocabulary: [
      w("不仅", "bùjǐn", "not only", "зөвхөн … биш"),
      w("网店", "wǎngdiàn", "online shop", "онлайн дэлгүүр"),
      w("赚钱", "zhuànqián", "to earn money", "мөнгө олох"),
      w("存钱", "cúnqián", "to save money", "мөнгө хадгалах"),
      w("安全", "ānquán", "safe", "аюулгүй"),
      w("网购", "wǎnggòu", "online shopping", "онлайн худалдан авалт"),
      w("尝试", "chángshì", "to try", "оролдох"),
      w("送货", "sòng huò", "to deliver goods", "бараа хүргэх"),
      w("支付", "zhīfù", "payment; to pay", "төлбөр; төлөх"),
    ],
    examples: [
      ex("这家网店不仅价格低，还送货快。", "Zhè jiā wǎngdiàn bùjǐn jiàgé dī, hái sòng huò kuài.", "Энэ онлайн дэлгүүр үнэ хямд төдийгүй хүргэлт хурдан."),
      ex("他不仅会赚钱，还很会存钱。", "Tā bùjǐn huì zhuàn qián, hái hěn huì cún qián.", "Тэр мөнгө олохоос гадна хэмнэж ч сайн чаддаг."),
      ex("手机支付不仅方便，而且很安全。", "Shǒujī zhīfù bùjǐn fāngbiàn, érqiě hěn ānquán.", "Утсаар төлбөр төлөх нь тохиромжтой төдийгүй маш аюулгүй."),
      ex("不仅年轻人喜欢网购，老年人也开始尝试了。", "Bùjǐn niánqīngrén xǐhuan wǎnggòu, lǎonián rén yě kāishǐ chángshì le.", "Зөвхөн залуус биш настай хүмүүс ч онлайн худалдан авалтыг туршиж эхэлжээ."),
    ],
    quiz: quiz([
      q("q1", bi("Which completes the sentence? 她不仅聪明，____很努力。", "Аль нь өгүүлбэрийг гүйцээх вэ? 她不仅聪明，____很努力。"), [c("但是"), c("所以"), c("而且"), c("虽然")], 2),
      q("q2", bi("When the subjects differ, 不仅 stands…", "Эзэн нь өөр үед 不仅 хаана ордог вэ?"), [bi("before the first subject", "эхний эзний өмнө"), bi("after the second subject", "хоёр дахь эзний ард"), bi("at the end", "төгсгөлд")], 0),
      q("q3", bi("A more colloquial form of 不仅 is…", "不仅-ийн илүү ярианы хэлбэр нь…"), [c("不光"), c("并非"), c("从而"), c("以便")], 0),
      q("q4", bi("Which is wrong?", "Аль нь буруу вэ?"), [c("他不仅聪明，还很勤奋。"), c("不仅他聪明，但是他很懒。"), c("不仅价格低，而且质量好。")], 1),
    ]),
  },
);

const yuqiNingke = lesson(
  "b2-yuqi-ningke",
  bi("与其…不如… and 宁可…也不…", "与其…不如… ба 宁可…也不…"),
  bi("Compare two choices and say which one you prefer.", "Хоёр сонголтыг харьцуулж, аль нь илүү болохыг хэлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("与其 A，不如 B: B is better", "与其 A，不如 B: В нь дээр"),
        bi(
          "与其 A，不如 B means “rather than A, it is better to B”. A is the option you drop and B is the one you recommend. 与其花钱买一堆没用的东西，不如存起来 (Rather than spend money on lots of useless things, you'd better save it). 与其在网上比价半天，不如直接去商店看看 (Rather than compare prices online for hours, go to the shop and look). It sounds like advice or a judgement. 不如 can be shortened to 倒不如 or 还不如, which are softer.\n\nNote: both choices are possible, and the speaker thinks B is better. 与其 only lets you weigh the two.",
          "与其 A，不如 B нь “А-гаас илүү В хийсэн нь дээр” гэсэн утгатай. А нь орхих сонголт, В нь санал болгож буй сонголт. 与其花钱买一堆没用的东西，不如存起来 (Хэрэггүй юм олноор авахаас хадгалсан нь дээр). 与其在网上比价半天，不如直接去商店看看 (Онлайнаар удаан үнэ харьцуулахаас дэлгүүрт очиж үзсэн нь дээр). Зөвлөгөө, дүгнэлт мэт сонсогдоно. 不如-г 倒不如 эсвэл 还不如 болгож зөөлрүүлж болно.\n\nАнхаар: хоёр сонголт хоёулаа боломжтой, ярьж буй хүн В-г илүү гэж үздэг. 与其 нь хоёрыг жинлэх л зорилготой.",
        ),
      ),
      text(
        bi("宁可 A，也不 B: A is acceptable, B is not", "宁可 A，也不 B: А боломжтой, В боломжгүй"),
        bi(
          "宁可 A，也不 B (also 宁愿 / 宁肯) means “would rather A than B”. A is the lesser evil that you accept, B is the thing you refuse. 我宁可多花点钱，也不买质量差的东西 (I'd rather spend more than buy poor quality). 他宁可不吃饭，也不愿意借钱 (He would rather skip meals than borrow money). A often has a cost, and shows determination.\n\nCompare: 与其 A，不如 B drops A; 宁可 A，也不 B chooses A. Both show preference, but 宁可 expresses a stronger will and moral position. Be careful with the order: the second part has the thing you refuse.",
          "宁可 A，也不 B (мөн 宁愿 / 宁肯) нь “В хийхээс А хийсэн нь дээр” гэсэн утгатай. А нь хүлээн зөвшөөрөх бага муу сонголт, В нь татгалзаж буй зүйл. 我宁可多花点钱，也不买质量差的东西 (Чанар муутай юм авахаас илүү мөнгө зарсан нь дээр). 他宁可不吃饭，也不愿意借钱 (Тэр мөнгө зээлэхээс хоол идэхгүй байсан нь дээр гэж үздэг). А нь ихэвчлэн өртөгтэй бөгөөд шийдэмгий байдлыг харуулна.\n\nХарьцуул: 与其 A，不如 B нь А-г орхидог; 宁可 A，也不 B нь А-г сонгодог. Хоёулаа давуу сонголтыг заадаг ч 宁可 нь хүчтэй хүсэл зориг, ёс суртахууны байр суурийг илэрхийлнэ. Дарааллыг анхаар: хоёр дахь хэсэгт татгалзаж буй зүйл ордог.",
        ),
      ),
    ],
    vocabulary: [
      w("与其", "yǔqí", "rather than", "…хийхээс"),
      w("不如", "bùrú", "it would be better to; not as good as", "…сайн; …-аас дор"),
      w("宁可", "nìngkě", "would rather", "…хийсэн нь дээр"),
      w("宁愿", "nìngyuàn", "would rather", "…хийхийг илүүд үзэх"),
      w("比价", "bǐjià", "to compare prices", "үнэ харьцуулах"),
      w("存", "cún", "to save, store", "хадгалах"),
      w("借钱", "jiè qián", "to borrow money", "мөнгө зээлэх"),
      w("浪费", "làngfèi", "to waste", "үрэх"),
      w("省钱", "shěng qián", "to save money", "мөнгө хэмнэх"),
    ],
    examples: [
      ex("与其花钱买一堆没用的东西，不如存起来。", "Yǔqí huā qián mǎi yì duī méi yòng de dōngxi, bùrú cún qǐlái.", "Хэрэггүй юм олноор авахаас хадгалсан нь дээр."),
      ex("与其在网上比价半天，不如直接去商店看看。", "Yǔqí zài wǎngshàng bǐjià bàntiān, bùrú zhíjiē qù shāngdiàn kànkan.", "Онлайнаар удаан үнэ харьцуулахаас дэлгүүрт очиж үзсэн нь дээр."),
      ex("我宁可多花点钱，也不买质量差的东西。", "Wǒ nìngkě duō huā diǎn qián, yě bù mǎi zhìliàng chà de dōngxi.", "Чанар муутай юм авахаас илүү мөнгө зарсан нь дээр."),
      ex("他宁可不吃饭，也不愿意借钱。", "Tā nìngkě bù chīfàn, yě bú yuànyì jiè qián.", "Тэр мөнгө зээлэхээс хоол идэхгүй байсан нь дээр гэж үздэг."),
    ],
    quiz: quiz([
      q("q1", bi("In 与其 A，不如 B, which do you recommend?", "与其 A，不如 B-д аль нь санал болгосон сонголт вэ?"), [c("A"), c("B"), bi("neither", "аль нь ч биш")], 1),
      q("q2", bi("In 宁可 A，也不 B, which do you refuse?", "宁可 A，也不 B-д аль нь татгалзсан сонголт вэ?"), [c("A"), c("B"), bi("both", "хоёулаа")], 1),
      q("q3", bi("“I'd rather walk than take an expensive taxi.”", "“Үнэтэй таксинд суухаас алхсан нь дээр.”"), [c("我宁可走路，也不坐贵的出租车。"), c("我与其走路，不如坐贵的出租车。"), c("我宁可坐贵的出租车，也不走路。")], 0),
      q("q4", bi("“Rather than waste time, better to study.”", "“Цаг үрэхээс сурсан нь дээр.”"), [c("与其浪费时间，不如学习。"), c("与其学习，不如浪费时间。"), c("宁可浪费时间，也不学习。")], 0),
    ]),
  },
);

const dialogueShopping = lesson(
  "b2-dialogue-online-shopping",
  bi("Dialogue: online shopping", "Харилцан яриа: онлайн худалдан авалт"),
  bi("Read a conversation about a sale, quality and spending wisely.", "Хямдрал, чанар, ухаалаг зарцуулалтын тухай яриаг унших."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "A：你又在网上买东西了？\nNǐ yòu zài wǎngshàng mǎi dōngxi le?\nB：对，这件外套正在打折，不仅便宜，还包邮。\nDuì, zhè jiàn wàitào zhèngzài dǎzhé, bùjǐn piányi, hái bāoyóu.\nA：别被广告骗了。打折的东西并不一定划算。\nBié bèi guǎnggào piàn le. Dǎzhé de dōngxi bìng bù yídìng huásuàn.\nB：我知道，不过我看了评价，质量不错。\nWǒ zhīdào, búguò wǒ kàn le píngjià, zhìliàng búcuò.\nA：与其买一堆便宜货，不如买一件好的。\nYǔqí mǎi yì duī piányi huò, bùrú mǎi yí jiàn hǎo de.\nB：你说得对。我宁可少买一点，也不浪费钱。\nNǐ shuō de duì. Wǒ nìngkě shǎo mǎi yìdiǎn, yě bú làngfèi qián.\nA：上次你想省钱，买了双便宜鞋，反而多花了钱。\nShàng cì nǐ xiǎng shěng qián, mǎi le shuāng piányi xié, fǎn'ér duō huā le qián.\n\nA: Shopping online again?\nB: Yes, this coat is on sale: not only cheap, but also free shipping.\nA: Don't be fooled by ads. Discounted things are not necessarily good value.\nB: I know, but I read the reviews and the quality is fine.\nA: Rather than buy a pile of cheap stuff, buy one good thing.\nB: You're right. I'd rather buy less than waste money.\nA: Last time you wanted to save money, bought cheap shoes and ended up spending more instead.",
          "A：你又在网上买东西了？\nNǐ yòu zài wǎngshàng mǎi dōngxi le?\nB：对，这件外套正在打折，不仅便宜，还包邮。\nDuì, zhè jiàn wàitào zhèngzài dǎzhé, bùjǐn piányi, hái bāoyóu.\nA：别被广告骗了。打折的东西并不一定划算。\nBié bèi guǎnggào piàn le. Dǎzhé de dōngxi bìng bù yídìng huásuàn.\nB：我知道，不过我看了评价，质量不错。\nWǒ zhīdào, búguò wǒ kàn le píngjià, zhìliàng búcuò.\nA：与其买一堆便宜货，不如买一件好的。\nYǔqí mǎi yì duī piányi huò, bùrú mǎi yí jiàn hǎo de.\nB：你说得对。我宁可少买一点，也不浪费钱。\nNǐ shuō de duì. Wǒ nìngkě shǎo mǎi yìdiǎn, yě bú làngfèi qián.\nA：上次你想省钱，买了双便宜鞋，反而多花了钱。\nShàng cì nǐ xiǎng shěng qián, mǎi le shuāng piányi xié, fǎn'ér duō huā le qián.\n\nA: Дахиад онлайнаар юм авч байна уу?\nB: Тийм ээ, энэ цув хямдарч байгаа, хямд төдийгүй хүргэлт үнэгүй.\nA: Сурталчилгаанд битгий хууртаарай. Хямдралтай бараа заавал ашигтай байдаггүй.\nB: Мэдэж байна, гэхдээ сэтгэгдлийг нь уншсан, чанар нь муугүй.\nA: Нэг овоо хямд юм авахаас нэг сайныг авсан нь дээр.\nB: Чиний зөв. Мөнгөө үрэхээс цөөн авсан нь дээр.\nA: Өнгөрсөн удаад чи мөнгө хэмнэе гэж хямд гутал авч, харин эсрэгээрээ илүү мөнгө зарсан шүү дээ.",
        ),
      ),
      text(
        bi("Language to notice", "Анхаарах хэллэг"),
        bi(
          "Find: 不仅…还… (adding), 并不一定 (correcting), 与其…不如… (advice), 宁可…也不… (determination) and 反而 (the opposite result). Practise by changing the product: a phone, shoes or a laptop. Add the words 评价 (reviews), 退货 (return goods) and 优惠 (discount). Try to say a rule you follow when shopping, using 宁可…也不….",
          "Дараахыг ол: 不仅…还… (нэмэх), 并不一定 (засах), 与其…不如… (зөвлөгөө), 宁可…也不… (шийдэмгий байдал), 反而 (эсрэг үр дүн). Бүтээгдэхүүнээ сольж дадлага хий: утас, гутал, зөөврийн компьютер. 评价 (сэтгэгдэл), 退货 (бараа буцаах), 优惠 (хөнгөлөлт) гэсэн үгсийг нэм. Дэлгүүр хэсэхдээ дагадаг дүрмээ 宁可…也不…-гаар хэлж үз.",
        ),
      ),
    ],
    vocabulary: [
      w("外套", "wàitào", "coat, jacket", "цув, хүрэм"),
      w("打折", "dǎzhé", "to discount", "хямдрах, хөнгөлөх"),
      w("包邮", "bāoyóu", "free shipping", "үнэгүй хүргэлт"),
      w("广告", "guǎnggào", "advertisement", "сурталчилгаа"),
      w("划算", "huásuàn", "good value", "ашигтай, зохимжтой"),
      w("评价", "píngjià", "review; to evaluate", "сэтгэгдэл; үнэлэх"),
      w("骗", "piàn", "to deceive", "хуурах"),
      w("便宜货", "piányi huò", "cheap goods", "хямдхан бараа"),
      w("退货", "tuìhuò", "to return goods", "бараа буцаах"),
    ],
    examples: [
      ex("这件外套正在打折，不仅便宜，还包邮。", "Zhè jiàn wàitào zhèngzài dǎzhé, bùjǐn piányi, hái bāoyóu.", "Энэ цув хямдарч байгаа, хямд төдийгүй хүргэлт үнэгүй."),
      ex("打折的东西并不一定划算。", "Dǎzhé de dōngxi bìng bù yídìng huásuàn.", "Хямдралтай бараа заавал ашигтай байдаггүй."),
      ex("与其买一堆便宜货，不如买一件好的。", "Yǔqí mǎi yì duī piányi huò, bùrú mǎi yí jiàn hǎo de.", "Нэг овоо хямд юм авахаас нэг сайныг авсан нь дээр."),
      ex("我宁可少买一点，也不浪费钱。", "Wǒ nìngkě shǎo mǎi yìdiǎn, yě bú làngfèi qián.", "Мөнгөө үрэхээс цөөн авсан нь дээр."),
    ],
    quiz: quiz([
      q("q1", bi("What is special about the coat?", "Цувны онцлог юу вэ?"), [bi("cheap and free shipping", "хямд, үнэгүй хүргэлттэй"), bi("expensive but good", "үнэтэй боловч сайн"), bi("out of stock", "дууссан")], 0),
      q("q2", bi("What does A warn about?", "A юуны талаар сэрэмжлүүлж байна вэ?"), [bi("discounts are not always good value", "хямдрал заавал ашигтай биш"), bi("shopping is illegal", "худалдан авалт хууль бус"), bi("coats are too warm", "цув хэтэрхий дулаан")], 0),
      q("q3", bi("Which pattern gives A's advice?", "A-ийн зөвлөгөөг аль загвар өгч байна вэ?"), [c("与其…不如…"), c("宁可…也不…"), c("不仅…还…")], 0),
      q("q4", bi("反而 in the last line shows…", "Сүүлчийн өгүүлбэр дэх 反而 нь…"), [bi("an unexpected, opposite result", "гэнэтийн, эсрэг үр дүнг"), bi("a plan", "төлөвлөгөөг"), bi("a condition", "нөхцөлийг")], 0),
    ]),
  },
);

const module5: Module = mod(
  "money-and-consumption",
  bi("Money and consumption", "Мөнгө ба хэрэглээ"),
  bi("Talk about money and online shopping with 反而, 并 + negative, 不仅…还, 与其…不如 and 宁可…也不.", "Мөнгө, онлайн худалдан авалтын тухай 反而, 并 + үгүйсгэл, 不仅…还, 与其…不如, 宁可…也不-гоор ярих."),
  [faner, bing, bujinHai, yuqiNingke, dialogueShopping],
);

/** Rotates each question's options so the correct answer lands in varied positions (most were written first). */
let qCount = 0;
const varyAnswers = (m: Module): Module => ({
  ...m,
  lessons: m.lessons.map((l) =>
    l.quiz
      ? {
          ...l,
          quiz: {
            ...l.quiz,
            questions: l.quiz.questions.map((x) => {
              const n = x.options.length;
              const shift = (qCount++ * 3 + 1) % n;
              return { ...x, options: x.options.map((_, i) => x.options[(i - shift + n) % n]!), answer: (x.answer + shift) % n };
            }),
          },
        }
      : l,
  ),
});

export const chineseB2Part1: Module[] = [module1, module2, module3, module4, module5].map((m, i) => varyAnswers({ ...m, number: i + 1 }));
