import type { Lesson } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Chinese (Mandarin) for Beginners — A1, modules 1–4. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified Chinese teacher. Simplified characters, as used in
 * mainland China. The reading column is pinyin with tone marks; "Listen" uses the device's Chinese voice.
 */

export const whyChinese: Lesson = lesson(
  "why-learn-chinese",
  bi("Why learn Chinese?", "Яагаад хятад хэл сурах вэ?"),
  bi("Mandarin, our southern neighbour, and how this course works.", "Мандарин хэл, өмнөд хөрш, сургалт хэрхэн явагдах вэ."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        bi("The most spoken first language", "Хамгийн олон хүний эх хэл"),
        bi(
          "Mandarin Chinese (普通话, pǔtōnghuà) is the first language of more people than any other: over 900 million, and more than a billion speak it overall. It is the official language of China and Taiwan, and one of the official languages of Singapore.\n\nFor Mongolians, Chinese is especially useful: China is our largest trading partner, many Mongolians study at Chinese universities, and Inner Mongolia is part of China.",
          "Хятадын мандарин хэл (普通话, пүтүнхуа) бол дэлхийд хамгийн олон хүний эх хэл: 900 гаруй сая хүн эх хэлээрээ, нийтдээ тэрбум гаруй хүн ярьдаг. Хятад, Тайванийн албан ёсны хэл бөгөөд Сингапурын албан ёсны хэлний нэг.\n\nМонголчуудад хятад хэл онцгой хэрэгтэй: Хятад бол манай хамгийн том худалдааны түнш, олон монгол оюутан Хятадын их сургуульд суралцдаг, Өвөр Монгол нь Хятадын бүрэлдэхүүнд байдаг.",
        ),
      ),
      text(
        bi("How this course works", "Сургалт хэрхэн явагдах вэ"),
        bi(
          "Chinese is written with characters (汉字, hànzì), not letters. To read them aloud, learners use pinyin: the sounds written in Latin letters with tone marks, like nǐ hǎo. Every word in this course has its characters, its pinyin and its meaning, and a speaker button so you can hear it.\n\nGood news: Chinese grammar is simple. Verbs never change: no endings for person or time.",
          "Хятад хэлийг үсгээр биш ханз (汉字, ханьзы) тэмдэгтээр бичдэг. Тэдгээрийг уншихын тулд пиньинь хэрэглэдэг: авиаг латин үсэг, аяны тэмдэгтэйгээр бичсэн хэлбэр, жишээ нь nǐ hǎo. Энэ сургалтын үг бүр ханз, пиньинь, утгатай бөгөөд сонсох товчтой.\n\nСайн мэдээ: хятад хэлний дүрэм энгийн. Үйл үг хэзээ ч хувирдаггүй: хүн, цагийн нөхцөл байхгүй.",
        ),
      ),
      note(
        bi(
          "This course uses simplified characters, as written in mainland China today.",
          "Энэ сургалтад өнөөгийн эх газрын Хятадад хэрэглэдэг хялбаршуулсан ханзыг ашиглана.",
        ),
      ),
    ],
    vocabulary: [
      w("中文", "zhōngwén", "Chinese (language)", "хятад хэл"),
      w("汉字", "hànzì", "Chinese character", "ханз"),
      w("中国", "zhōngguó", "China", "Хятад улс"),
      w("学习", "xuéxí", "to study", "суралцах"),
    ],
    quiz: quiz([
      q("wc1", bi("What is pinyin?", "Пиньинь гэж юу вэ?"), [bi("Chinese sounds written in Latin letters", "Хятад авиаг латин үсгээр бичсэн нь"), bi("A kind of character", "Нэг төрлийн ханз"), bi("A Chinese city", "Хятадын хот")], 0),
      q("wc2", bi("Do Chinese verbs change with the person?", "Хятад үйл үг хүнээсээ хамаарч хувирдаг уу?"), [bi("No, never", "Үгүй, хэзээ ч"), bi("Yes, always", "Тийм, үргэлж")], 0),
    ]),
  },
);

export const tones: Lesson = lesson(
  "pinyin-and-the-four-tones",
  bi("Pinyin and the four tones", "Пиньинь ба дөрвөн ая"),
  bi("The same syllable with a different tone is a different word.", "Нэг үе өөр аятай бол өөр үг болно."),
  {
    minutes: 15,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Every Chinese syllable has a tone: the pitch of your voice. Change the tone and the word changes. The classic example is ma:\n\nmā (1st, high and flat) 妈 mother\nmá (2nd, rising, like a question) 麻 hemp\nmǎ (3rd, low, dipping) 马 horse\nmà (4th, falling, sharp) 骂 to scold\nma (neutral, light and short) 吗 a question word",
          "Хятад үе бүр аятай: дуу хоолойн өндөр нам. Аяаа өөрчилбөл үг өөрчлөгдөнө. Сонгодог жишээ нь ma:\n\nmā (1-р ая, өндөр, тэгш) 妈 ээж\nmá (2-р ая, өгсөх, асуулт шиг) 麻 олсны ургамал\nmǎ (3-р ая, доош бууж өгсөх) 马 морь\nmà (4-р ая, огцом унах) 骂 загнах\nma (саармаг ая, хөнгөн, богино) 吗 асуултын сул үг",
        ),
      ),
      text(
        bi("Sounds to watch", "Анхаарах авиа"),
        bi(
          "Some pinyin letters don't sound like English or Mongolian: x is like a soft ш (xiè ≈ шиэ), q is like a soft ч with a puff of air (qī ≈ чи), j is like ж/дж (jiā ≈ жя), zh is like ж (zhōng ≈ жун), c is like ц (cài ≈ цай), and ü is like Mongolian ү (nǚ ≈ нү).",
          "Зарим пиньинь үсэг англи, монголоос өөрөөр дуудагдана: x нь зөөлөн ш (xiè ≈ шиэ), q нь амьсгалтай зөөлөн ч (qī ≈ чи), j нь ж/дж (jiā ≈ жя), zh нь ж (zhōng ≈ жун), c нь ц (cài ≈ цай), ü нь монгол ү (nǚ ≈ нү) шиг.",
        ),
      ),
      note(
        bi(
          "Press the speaker for each word below and copy the melody, not just the sounds. Tones are what make you understood.",
          "Доорх үг бүрийг сонсож, зөвхөн авиа биш аялгууг нь давтаарай. Таныг ойлгуулдаг зүйл бол ая.",
        ),
      ),
    ],
    vocabulary: [
      w("妈", "mā", "mother", "ээж"),
      w("马", "mǎ", "horse", "морь"),
      w("骂", "mà", "to scold", "загнах"),
      w("吗", "ma", "question word", "асуултын сул үг"),
      w("谢谢", "xièxie", "thank you", "баярлалаа"),
      w("女", "nǚ", "woman, female", "эмэгтэй"),
    ],
    quiz: quiz([
      q("to1", bi("How many main tones does Mandarin have?", "Мандарин хэл хэдэн үндсэн аятай вэ?"), [bi("Four (plus a neutral tone)", "Дөрөв (мөн саармаг ая)"), bi("Two", "Хоёр"), bi("None", "Байхгүй")], 0),
      q("to2", bi("Which one means “horse”?", "Аль нь «морь» гэсэн утгатай вэ?"), [bi("mǎ", "mǎ"), bi("mā", "mā"), bi("mà", "mà")], 0),
      q("to3", bi("The 4th tone is…", "4-р ая нь…"), [bi("falling and sharp", "огцом унах"), bi("high and flat", "өндөр, тэгш"), bi("rising", "өгсөх")], 0),
    ]),
  },
);

export const characters: Lesson = lesson(
  "your-first-characters",
  bi("Your first characters", "Анхны ханз"),
  bi("How characters are built, and ten easy ones.", "Ханз хэрхэн бүтдэг, хялбар арван ханз."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Each character is one syllable and usually one meaning. Many began as pictures: 人 (rén, person) is a walking person, 山 (shān, mountain) three peaks, 日 (rì, sun) and 月 (yuè, moon).\n\nMost characters combine a part that hints at the meaning with a part that hints at the sound. Words are often two characters: 中 (middle) + 国 (country) = 中国 China, “the middle kingdom”.\n\nWrite characters stroke by stroke, top to bottom and left to right. You don't need to write well to start speaking: begin by recognising them.",
          "Ханз бүр нэг үе, ихэвчлэн нэг утгатай. Олонх нь зургаас үүссэн: 人 (жэнь, хүн) явж буй хүн, 山 (шань, уул) гурван оргил, 日 (жы, нар), 月 (юэ, сар).\n\nИхэнх ханз утгыг илтгэх хэсэг, дуудлагыг илтгэх хэсгээс бүтдэг. Үг ихэвчлэн хоёр ханзтай: 中 (дунд) + 国 (улс) = 中国 Хятад, «дундад улс».\n\nХанзыг зураас зураасаар, дээрээс доош, зүүнээс баруун тийш бичнэ. Ярьж эхлэхийн тулд сайн бичих шаардлагагүй: эхлээд таньж сураарай.",
        ),
      ),
      {
        type: "letters",
        title: bi("Ten easy characters", "Хялбар арван ханз"),
        items: [
          { letter: "人", latin: "rén", hint: bi("person", "хүн") },
          { letter: "大", latin: "dà", hint: bi("big", "том") },
          { letter: "小", latin: "xiǎo", hint: bi("small", "жижиг") },
          { letter: "山", latin: "shān", hint: bi("mountain", "уул") },
          { letter: "水", latin: "shuǐ", hint: bi("water", "ус") },
          { letter: "日", latin: "rì", hint: bi("sun, day", "нар, өдөр") },
          { letter: "月", latin: "yuè", hint: bi("moon, month", "сар") },
          { letter: "中", latin: "zhōng", hint: bi("middle", "дунд") },
          { letter: "口", latin: "kǒu", hint: bi("mouth", "ам") },
          { letter: "马", latin: "mǎ", hint: bi("horse", "морь") },
        ],
      },
    ],
    vocabulary: [
      w("人", "rén", "person", "хүн"),
      w("中国人", "zhōngguó rén", "Chinese person", "хятад хүн"),
      w("蒙古", "měnggǔ", "Mongolia", "Монгол"),
      w("蒙古人", "měnggǔ rén", "Mongolian person", "монгол хүн"),
    ],
    quiz: quiz([
      q("ch1", bi("What does 人 mean?", "人 юу гэсэн утгатай вэ?"), [bi("person", "хүн"), bi("mountain", "уул"), bi("water", "ус")], 0),
      q("ch2", bi("中国 literally means…", "中国 шууд утгаараа…"), [bi("middle country", "дундад улс"), bi("big mountain", "том уул"), bi("small horse", "жижиг морь")], 0),
      q("ch3", bi("How do you say “Mongolian person”?", "«Монгол хүн» гэж яаж хэлэх вэ?"), [bi("蒙古人", "蒙古人"), bi("中国人", "中国人"), bi("大人", "大人")], 0),
    ]),
  },
);

export const niHao: Lesson = lesson(
  "ni-hao-hello",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("你好, 您好 and 再见.", "你好, 您好, 再见."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "你好 (nǐ hǎo, “you good”) is the basic hello. To be respectful to older people, teachers or customers, use 您好 (nín hǎo): 您 is the polite “you”, like Mongolian та.\n\nIn the morning you can say 早上好 (zǎoshang hǎo) or just 早 (zǎo). To greet a group: 大家好 (dàjiā hǎo, hello everyone).\n\nGoodbye is 再见 (zàijiàn, “see again”). Friends also say 拜拜 (báibái, bye-bye) and 明天见 (míngtiān jiàn, see you tomorrow).",
          "你好 (нихао, «чи сайн») бол үндсэн мэндчилгээ. Ахмад хүн, багш, үйлчлүүлэгчид хүндэтгэлтэй хандахдаа 您好 (нинхао) гэнэ: 您 бол монгол «та» шиг хүндэтгэлийн хэлбэр.\n\nӨглөө 早上好 (заошан хао) эсвэл зүгээр 早 (зао) гэж болно. Олон хүнтэй мэндлэхдээ: 大家好 (дажя хао, бүгдэд нь сайн байна уу).\n\nБаяртай гэдэг нь 再见 (зайжянь, «дахин уулзъя»). Найзууд 拜拜 (байбай), 明天见 (минтянь жянь, маргааш уулзъя) гэж бас хэлдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("你好", "nǐ hǎo", "hello", "сайн байна уу"),
      w("您好", "nín hǎo", "hello (polite)", "сайн байна уу (хүндэтгэлтэй)"),
      w("早上好", "zǎoshang hǎo", "good morning", "өглөөний мэнд"),
      w("大家好", "dàjiā hǎo", "hello everyone", "бүгдэд нь сайн байна уу"),
      w("再见", "zàijiàn", "goodbye", "баяртай"),
      w("明天见", "míngtiān jiàn", "see you tomorrow", "маргааш уулзъя"),
    ],
    examples: [
      ex("老师，您好！", "lǎoshī, nín hǎo!", "Багшаа, сайн байна уу!"),
      ex("你好吗？— 我很好，谢谢。", "nǐ hǎo ma? — wǒ hěn hǎo, xièxie.", "Сайн уу? — Би сайн, баярлалаа."),
    ],
    quiz: quiz([
      q("nh1", bi("You greet your teacher. You say…", "Багштайгаа мэндлэхдээ…"), [bi("您好", "您好"), bi("拜拜", "拜拜"), bi("再见", "再见")], 0),
      q("nh2", bi("再见 means…", "再见 гэдэг нь…"), [bi("goodbye", "баяртай"), bi("hello", "сайн байна уу"), bi("thank you", "баярлалаа")], 0),
    ]),
  },
);

export const introduceZh: Lesson = lesson(
  "introducing-yourself-in-chinese",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("我叫…, 我是蒙古人 and questions with 吗.", "我叫…, 我是蒙古人, 吗-тэй асуулт."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "My name: 我叫 Bat (wǒ jiào Bat, I am called Bat). To ask: 你叫什么名字？ (nǐ jiào shénme míngzi? what is your name?).\n\nNationality uses 是 (shì, to be): 我是蒙古人 (wǒ shì měnggǔ rén, I am Mongolian). Job: 我是学生 (I am a student).\n\nThe easiest question: add 吗 (ma) to the end of a sentence. 你是中国人。(You are Chinese.) → 你是中国人吗？(Are you Chinese?) To answer “no”, put 不 (bù) before the verb: 我不是中国人 (I'm not Chinese).",
          "Нэрээ хэлэхдээ: 我叫 Бат (во жяо Бат, намайг Бат гэдэг). Асуухдаа: 你叫什么名字？ (ни жяо шэньмэ минзы? чамайг хэн гэдэг вэ?).\n\nҮндэс угсааг 是 (шы, байх) үйл үгээр хэлнэ: 我是蒙古人 (во шы мэнгү жэнь, би монгол хүн). Мэргэжил: 我是学生 (би оюутан).\n\nХамгийн хялбар асуулт: өгүүлбэрийн төгсгөлд 吗 (ма) нэмнэ. 你是中国人。(Чи хятад хүн.) → 你是中国人吗？(Чи хятад хүн үү?) «Үгүй» гэхдээ үйл үгийн өмнө 不 (бү) тавина: 我不是中国人 (Би хятад хүн биш).",
        ),
      ),
      note(
        bi(
          "认识你很高兴 (rènshi nǐ hěn gāoxìng): nice to meet you.",
          "认识你很高兴 (жэньшы ни хэнь гаошин): танилцсандаа баяртай байна.",
        ),
      ),
    ],
    vocabulary: [
      w("我", "wǒ", "I, me", "би"),
      w("你", "nǐ", "you", "чи"),
      w("叫", "jiào", "to be called", "гэж нэрлэгдэх"),
      w("名字", "míngzi", "name", "нэр"),
      w("是", "shì", "to be", "байх, мөн"),
      w("不", "bù", "not", "үгүй, биш"),
      w("学生", "xuésheng", "student", "оюутан, сурагч"),
      w("老师", "lǎoshī", "teacher", "багш"),
    ],
    examples: [
      ex("你好！我叫巴特，我是蒙古人。", "nǐ hǎo! wǒ jiào Bātè, wǒ shì měnggǔ rén.", "Сайн уу! Намайг Бат гэдэг, би монгол хүн."),
      ex("你是老师吗？— 不是，我是学生。", "nǐ shì lǎoshī ma? — bú shì, wǒ shì xuésheng.", "Та багш уу? — Үгүй, би оюутан."),
    ],
    quiz: quiz([
      q("iz1", bi("How do you ask someone's name?", "Хүний нэрийг яаж асуух вэ?"), [bi("你叫什么名字？", "你叫什么名字？"), bi("你好吗？", "你好吗？"), bi("再见！", "再见！")], 0),
      q("iz2", bi("To make a yes/no question, add… at the end.", "Тийм/үгүй асуулт болгохдоо төгсгөлд нь… нэмнэ."), [bi("吗", "吗"), bi("不", "不"), bi("是", "是")], 0),
      q("iz3", bi("“I'm not a teacher.”", "«Би багш биш.»"), [bi("我不是老师。", "我不是老师。"), bi("我是不老师。", "我是不老师。"), bi("不我是老师。", "不我是老师。")], 0),
    ]),
  },
);

export const thanksZh: Lesson = lesson(
  "thank-you-and-sorry-in-chinese",
  bi("Thank you and sorry", "Баярлалаа, уучлаарай"),
  bi("谢谢, 不客气, 对不起 and 没关系.", "谢谢, 不客气, 对不起, 没关系."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "谢谢 (xièxie) is thank you; the answer is 不客气 (bú kèqi, you're welcome) or 不用谢 (no need to thank).\n\n对不起 (duìbuqǐ) is sorry; the answer is 没关系 (méi guānxi, it doesn't matter).\n\n请 (qǐng) means please and comes at the start: 请进 (come in, please), 请坐 (sit down, please). To get someone's attention, say 请问 (qǐngwèn, may I ask…).",
          "谢谢 (шешэ) баярлалаа; хариу нь 不客气 (бү кэчи, зүгээр ээ) эсвэл 不用谢 (талархах хэрэггүй).\n\n对不起 (дуйбүчи) уучлаарай; хариу нь 没关系 (мэй гуаньши, зүгээр, хамаагүй).\n\n请 (чин) гуйя гэсэн утгатай бөгөөд эхэнд нь ирнэ: 请进 (ороорой), 请坐 (сууна уу). Хүний анхаарал татахдаа 请问 (чинвэнь, асууя…) гэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("谢谢", "xièxie", "thank you", "баярлалаа"),
      w("不客气", "bú kèqi", "you're welcome", "зүгээр ээ"),
      w("对不起", "duìbuqǐ", "sorry", "уучлаарай"),
      w("没关系", "méi guānxi", "it doesn't matter", "зүгээр, хамаагүй"),
      w("请", "qǐng", "please", "гуйя"),
      w("请问", "qǐngwèn", "excuse me, may I ask", "асууя"),
      w("是的", "shì de", "yes, that's right", "тийм"),
    ],
    examples: [
      ex("请问，厕所在哪儿？", "qǐngwèn, cèsuǒ zài nǎr?", "Асууя, бие засах газар хаана байдаг вэ?"),
      ex("对不起！— 没关系。", "duìbuqǐ! — méi guānxi.", "Уучлаарай! — Зүгээр ээ."),
    ],
    quiz: quiz([
      q("tz1", bi("The answer to 谢谢 is…", "谢谢-ийн хариу…"), [bi("不客气", "不客气"), bi("对不起", "对不起"), bi("再见", "再见")], 0),
      q("tz2", bi("The answer to 对不起 is…", "对不起-ийн хариу…"), [bi("没关系", "没关系"), bi("你好", "你好"), bi("谢谢", "谢谢")], 0),
    ]),
  },
);

export const numbersZh: Lesson = lesson(
  "numbers-in-chinese",
  bi("Numbers", "Тоо"),
  bi("One to ten, and every number up to 99 from them.", "Нэгээс арав, тэднээс 99 хүртэлх бүх тоо."),
  {
    minutes: 14,
    blocks: [
      {
        type: "letters",
        title: bi("Zero to ten", "Тэгээс арав"),
        items: [
          { letter: "零 0", latin: "líng" },
          { letter: "一 1", latin: "yī" },
          { letter: "二 2", latin: "èr" },
          { letter: "三 3", latin: "sān" },
          { letter: "四 4", latin: "sì" },
          { letter: "五 5", latin: "wǔ" },
          { letter: "六 6", latin: "liù" },
          { letter: "七 7", latin: "qī" },
          { letter: "八 8", latin: "bā" },
          { letter: "九 9", latin: "jiǔ" },
          { letter: "十 10", latin: "shí" },
        ],
      },
      text(
        bi("Building bigger numbers", "Том тоо бүтээх"),
        bi(
          "Chinese numbers are perfectly logical, like Mongolian: 十一 (ten-one) = 11, 十五 = 15, 二十 (two-ten) = 20, 二十五 = 25, 九十九 = 99, 一百 = 100.\n\nAge: 我二十岁 (wǒ èrshí suì, I'm 20). Ask: 你多大？ (how old are you?). For counting things, “two” is 两 (liǎng): 两个人 (two people).",
          "Хятад тоо монгол тоо шиг маш логиктой: 十一 (арав-нэг) = 11, 十五 = 15, 二十 (хоёр-арав) = 20, 二十五 = 25, 九十九 = 99, 一百 = 100.\n\nНас: 我二十岁 (во эршы суй, би 20 настай). Асуухдаа: 你多大？ (чи хэдэн настай вэ?). Юм тоолохдоо «хоёр»-ыг 两 (лян) гэнэ: 两个人 (хоёр хүн).",
        ),
      ),
      note(
        bi(
          "8 (bā) sounds like 发 (fā, to prosper) and is a lucky number; 4 (sì) sounds like 死 (sǐ, death) and is avoided.",
          "8 (ба) нь 发 (фа, цэцэглэх)-тэй төстэй сонсогддог тул азын тоо; 4 (сы) нь 死 (сы, үхэх)-тэй төстэй тул зайлсхийдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("十一", "shíyī", "eleven", "арван нэг"),
      w("二十", "èrshí", "twenty", "хорь"),
      w("一百", "yìbǎi", "one hundred", "зуу"),
      w("两", "liǎng", "two (of something)", "хоёр (зүйл)"),
      w("岁", "suì", "years (of age)", "нас"),
      w("个", "gè", "general counting word", "ерөнхий тооны сул үг"),
    ],
    examples: [
      ex("你多大？— 我二十五岁。", "nǐ duō dà? — wǒ èrshíwǔ suì.", "Чи хэдэн настай вэ? — Би хорин таван настай."),
      ex("我有两个弟弟。", "wǒ yǒu liǎng ge dìdi.", "Би хоёр эрэгтэй дүүтэй."),
    ],
    quiz: quiz([
      q("nz1", bi("What is 三十?", "三十 хэд вэ?"), [bi("30", "30"), bi("13", "13"), bi("3", "3")], 0),
      q("nz2", bi("Which number is considered lucky?", "Аль тоог азтай гэж үздэг вэ?"), [bi("8", "8"), bi("4", "4")], 0),
      q("nz3", bi("“Two people” is…", "«Хоёр хүн»…"), [bi("两个人", "两个人"), bi("二人个", "二人个"), bi("人两", "人两")], 0),
    ]),
  },
);

export const timeZh: Lesson = lesson(
  "time-and-dates-in-chinese",
  bi("Time, days and months", "Цаг, гараг, сар"),
  bi("点, 分, 半: clock time; and the numbered days and months.", "点, 分, 半: цаг; дугаартай гараг, сарууд."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("The clock", "Цаг"),
        bi(
          "现在几点？ (xiànzài jǐ diǎn? what time is it now?). Hours are 点 (diǎn), minutes 分 (fēn), half 半 (bàn): 三点 (3:00), 三点十分 (3:10), 三点半 (3:30). Morning is 上午 (shàngwǔ), afternoon 下午 (xiàwǔ), evening 晚上 (wǎnshang): 晚上八点 (8 pm).",
          "现在几点？ (шяньзай жи дянь? одоо хэдэн цаг болж байна?). Цаг нь 点 (дянь), минут 分 (фэнь), хагас 半 (бань): 三点 (3:00), 三点十分 (3:10), 三点半 (3:30). Үдээс өмнө 上午 (шанъү), үдээс хойш 下午 (шяү), орой 晚上 (ваньшан): 晚上八点 (оройн 8 цаг).",
        ),
      ),
      text(
        bi("Days and months: just numbers", "Гараг, сар: зүгээр тоо"),
        bi(
          "Like Mongolian, Chinese numbers its months: 一月 (January), 二月 (February)… 十二月 (December). Days of the week are 星期 (xīngqī, week) + a number: 星期一 Monday, 星期二 Tuesday… 星期六 Saturday. Sunday is 星期天 (xīngqītiān).\n\nDates go from big to small, as in Mongolian: 2026年12月2日 (year, month, day).",
          "Монгол хэлтэй адил хятад хэлэнд сарыг дугаарлана: 一月 (1-р сар), 二月 (2-р сар)… 十二月 (12-р сар). Гараг нь 星期 (шинчи, долоо хоног) + тоо: 星期一 Даваа, 星期二 Мягмар… 星期六 Бямба. Ням бол 星期天 (шинчитянь).\n\nОгноог монголын адил томоос жижиг рүү бичнэ: 2026年12月2日 (он, сар, өдөр).",
        ),
      ),
    ],
    vocabulary: [
      w("点", "diǎn", "o'clock", "цаг"),
      w("半", "bàn", "half", "хагас"),
      w("现在", "xiànzài", "now", "одоо"),
      w("今天", "jīntiān", "today", "өнөөдөр"),
      w("明天", "míngtiān", "tomorrow", "маргааш"),
      w("星期一", "xīngqīyī", "Monday", "Даваа"),
      w("星期天", "xīngqītiān", "Sunday", "Ням"),
      w("七月", "qīyuè", "July", "7-р сар"),
    ],
    examples: [
      ex("现在几点？— 两点半。", "xiànzài jǐ diǎn? — liǎng diǎn bàn.", "Одоо хэдэн цаг болж байна? — Хоёр цаг хагас."),
      ex("今天星期五。", "jīntiān xīngqīwǔ.", "Өнөөдөр Баасан гараг."),
    ],
    quiz: quiz([
      q("tm1", bi("星期三 is…", "星期三 бол…"), [bi("Wednesday", "Лхагва"), bi("Tuesday", "Мягмар"), bi("March", "3-р сар")], 0),
      q("tm2", bi("“Half past four” is…", "«Дөрвөн цаг хагас»…"), [bi("四点半", "四点半"), bi("半四点", "半四点"), bi("四月半", "四月半")], 0),
    ]),
  },
);
