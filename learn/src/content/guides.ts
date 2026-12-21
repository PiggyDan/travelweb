import type { Bi, Locale } from "./types";
import { GUIDES_2 } from "./guides-2";

/** Free how-to articles people search for. Each one leads to the matching free lessons and courses. */
export type GuideBlock = { h: Bi } | { p: Bi } | { list: Bi[] };

export interface Guide {
  slug: string;
  title: Bi;
  description: Bi;
  image: string;
  imageAlt: Bi;
  /** Courses the article recommends, best first. */
  courses: string[];
  /** ISO date first published. */
  published: string;
  /** Locales the guide is written in; all of them when not set. A guide for English speakers learning Mongolian has no /mn page. */
  locales?: Locale[];
  /** Where facts in the guide come from, listed under the article. */
  sources?: { title: string; url: string }[];
  body: GuideBlock[];
}

const b = (en: string, mn: string): Bi => ({ en, mn });
const h = (en: string, mn: string): GuideBlock => ({ h: b(en, mn) });
const p = (en: string, mn: string): GuideBlock => ({ p: b(en, mn) });
const list = (...items: [string, string][]): GuideBlock => ({ list: items.map(([en, mn]) => b(en, mn)) });

const GUIDES_1: Guide[] = [
  {
    slug: "how-to-start-learning-korean",
    title: b("How to start learning Korean: a plan for Mongolian speakers", "Солонгос хэлийг хэрхэн эхэлж сурах вэ: Монгол хүнд зориулсан төлөвлөгөө"),
    description: b(
      "Read Hangul in a few days, use the grammar you already know from Mongolian, and learn the phrases you need first. A clear first-month plan.",
      "Хангылыг хэдхэн хоногт уншиж сур, монгол хэлтэй төстэй дүрмээ ашигла, хамгийн хэрэгтэй хэллэгээсээ эхэл. Эхний сарын тодорхой төлөвлөгөө.",
    ),
    image: "/images/korean/seoul-han-river.jpg",
    imageAlt: b("Seoul and the Han River", "Сөүл хот ба Хан мөрөн"),
    courses: ["korean-for-beginners-a1", "korean-culture-and-customs", "korean-history-introduction"],
    published: "2026-12-03",
    body: [
      p(
        "Korean is one of the easiest foreign languages for a Mongolian speaker. That surprises people, but it is true: the alphabet is simple, and the grammar works much like Mongolian. Here is how to start.",
        "Солонгос хэл бол монгол хүнд хамгийн амархан гадаад хэлний нэг. Олон хүн гайхдаг ч энэ үнэн: цагаан толгой нь энгийн, дүрэм нь монгол хэлтэй их төстэй. Яаж эхлэхээ доороос уншаарай.",
      ),
      h("1. Learn Hangul first (3–5 days)", "1. Эхлээд хангыл сур (3–5 хоног)"),
      p(
        "Hangul, the Korean alphabet, has 14 basic consonants and 10 basic vowels. Letters are grouped into syllable blocks: 한 = ㅎ + ㅏ + ㄴ (h + a + n). Don't learn Korean through Cyrillic or Latin spelling; after a few days you can read the real letters, and everything gets easier.",
        "Солонгос цагаан толгой буюу хангыл нь 14 үндсэн гийгүүлэгч, 10 үндсэн эгшигтэй. Үсгүүд үе болж нийлдэг: 한 = ㅎ + ㅏ + ㄴ (х + а + н). Солонгос хэлийг кирилл, латин үсгээр бичиж сурах хэрэггүй. Хэдхэн хоногийн дараа жинхэнэ үсгээ уншиж чаддаг болоход бүх зүйл амар болно.",
      ),
      h("2. Use what you already know: the grammar is like Mongolian", "2. Мэддэг зүйлээ ашигла: дүрэм нь монгол хэлтэй адил"),
      p(
        "In Korean, as in Mongolian, the verb comes at the end, and small endings show the role of each word, like our -ыг, -д, -аас. \"Би сургууль руу явна\" is 저는 학교에 가요: I – school – to – go. You don't need to change how you think, only learn the new endings.",
        "Солонгос хэлэнд, яг монгол хэлтэй адил, үйл үг өгүүлбэрийн төгсгөлд ирдэг. Үгийн үүргийг -ыг, -д, -аас шиг жижиг нөхцөл заадаг. \"Би сургууль руу явна\" гэдэг нь 저는 학교에 가요: би – сургууль – руу – явна. Сэтгэх аргаа өөрчлөх шаардлагагүй, зөвхөн шинэ нөхцлүүдийг сурна.",
      ),
      h("3. Learn polite speech from day one", "3. Эхний өдрөөс хүндэтгэлийн хэлбэр сур"),
      p(
        "Korean changes verb endings depending on who you speak to. Start with the polite -요 form (가요, 먹어요). It is right with colleagues, shop staff and people you don't know well: the situations a beginner meets most.",
        "Солонгос хэлэнд хэнтэй ярьж байгаагаас хамаарч үйл үгийн төгсгөл өөрчлөгддөг. Эелдэг -요 хэлбэрээс эхэл (가요, 먹어요). Энэ нь хамт ажиллагсад, дэлгүүрийн ажилтан, сайн танихгүй хүнтэй ярихад тохирно. Анхлан суралцагчид хамгийн их тааралддаг нөхцөл эдгээр.",
      ),
      h("4. A simple plan for your first month", "4. Эхний сарын энгийн төлөвлөгөө"),
      list(
        ["Week 1: Hangul. Read every Korean sign and menu you see.", "1-р долоо хоног: хангыл. Харсан солонгос бичиг, цэс болгоноо уншиж үз."],
        ["Week 2: greetings, introducing yourself, numbers.", "2-р долоо хоног: мэндчилгээ, өөрийгөө танилцуулах, тоо."],
        ["Week 3: shopping, food, asking the way.", "3-р долоо хоног: дэлгүүр, хоол, зам асуух."],
        ["Week 4: work and daily life phrases; review everything.", "4-р долоо хоног: ажил, өдөр тутмын хэллэг; бүгдийг давтах."],
        ["Every day: 20–30 minutes is better than 3 hours once a week.", "Өдөр бүр: долоо хоногт нэг удаа 3 цаг суухаас өдөр бүр 20–30 минут дээр."],
      ),
      h("5. Planning to work or study in Korea?", "5. Солонгост ажиллах, сурах гэж байна уу?"),
      p(
        "Many Mongolians learn Korean for work through the Employment Permit System, which uses the EPS-TOPIK test, or for university study, which usually asks for a TOPIK level. Both start with the same base: Hangul, polite speech and everyday words. Get that base right first, then move on to exam practice.",
        "Олон монгол хүн EPS-TOPIK шалгалттай Хөдөлмөрийн зөвшөөрлийн хөтөлбөрөөр ажиллах, эсвэл TOPIK-ийн түвшин шаарддаг их сургуульд сурахын тулд солонгос хэл сурдаг. Хоёулаа ижил суурьтай: хангыл, эелдэг яриа, өдөр тутмын үг. Эхлээд энэ суурийг сайн тавиад дараа нь шалгалтын бэлтгэл рүү ор.",
      ),
      p(
        "Our Korean for Beginners course is written in Mongolian, with a sound guide and a Listen button on every word. The first lessons are free: start with Hangul today.",
        "Манай \"Солонгос хэл: анхан шат\" сургалт монгол хэл дээр, үг бүр дуудлагын заавар, \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй: өнөөдрөөс хангылаар эхлээрэй.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-english",
    title: b("How to start learning English from zero", "Англи хэлийг тэгээс хэрхэн эхэлж сурах вэ"),
    description: b(
      "Where a Mongolian speaker should begin with English: sounds, the 300 most useful words, simple sentences and a daily habit that lasts.",
      "Монгол хүн англи хэлийг хаанаас эхлэх вэ: дуудлага, хамгийн хэрэгтэй 300 үг, энгийн өгүүлбэр, тогтвортой өдөр тутмын дадал.",
    ),
    image: "/images/english/london-thames.jpg",
    imageAlt: b("London and the Thames", "Лондон ба Темз мөрөн"),
    courses: ["english-for-beginners-a1", "english-speaking-world-culture", "story-of-english-introduction"],
    published: "2026-12-03",
    body: [
      p(
        "English opens the most doors: jobs, study abroad, travel and the internet. Many people start and stop many times. The secret is not talent but a small, clear plan.",
        "Англи хэл хамгийн олон хаалга нээдэг: ажил, гадаадад сурах, аялал, интернэт. Олон хүн хэд хэдэн удаа эхлээд зогсдог. Нууц нь авъяас биш, жижиг бөгөөд тодорхой төлөвлөгөө.",
      ),
      h("1. Start with sounds, not grammar books", "1. Дүрмийн номоос биш, дуудлагаас эхэл"),
      p(
        "English spelling and sound often don't match: \"know\" sounds like \"ноу\". Listen first and copy what you hear. The th sound (think, this) and the difference between v and w don't exist in Mongolian, so practise them early.",
        "Англи үгийн бичлэг, дуудлага ихэнхдээ таардаггүй: \"know\" гэдгийг \"ноу\" гэж дууддаг. Эхлээд сонсоод, сонссоноо дуурай. th авиа (think, this), v ба w-ийн ялгаа монгол хэлэнд байхгүй тул эртнээс дасгал хий.",
      ),
      h("2. Learn the words you will use every day", "2. Өдөр бүр хэрэглэх үгээ сур"),
      p(
        "About 300 common words cover a large part of everyday speech: I, you, have, want, go, today, how much, where. Learn them in short phrases (\"I want water\", \"Where is the bus?\") instead of long word lists.",
        "Ойролцоогоор 300 түгээмэл үг өдөр тутмын ярианы ихэнхийг хамардаг: I, you, have, want, go, today, how much, where. Тэдгээрийг урт жагсаалтаар биш, богино хэллэгээр сур (\"I want water\", \"Where is the bus?\").",
      ),
      h("3. Remember the word order: it is different from Mongolian", "3. Үгийн дарааллыг санаарай: монгол хэлнээс өөр"),
      p(
        "Mongolian says \"Би ус уумаар байна\" (I – water – want). English says \"I want water\": the verb comes in the middle. This one rule fixes most beginner mistakes.",
        "Монголоор \"Би ус уумаар байна\" (би – ус – хүсэх) гэдэг. Англиар \"I want water\": үйл үг дунд ирдэг. Энэ нэг дүрэм л анхлан суралцагчийн ихэнх алдааг засна.",
      ),
      h("4. A daily habit that works", "4. Үр дүнтэй өдөр тутмын дадал"),
      list(
        ["One short lesson a day (15–20 minutes).", "Өдөрт нэг богино хичээл (15–20 минут)."],
        ["Say every new phrase out loud three times.", "Шинэ хэллэг бүрийг чангаар гурван удаа хэл."],
        ["Change your phone's language to English.", "Утасныхаа хэлийг англи болго."],
        ["Once a week, review everything from the week.", "Долоо хоногт нэг удаа тэр долоо хоногийнхоо бүгдийг давт."],
      ),
      h("5. Exams like IELTS come later", "5. IELTS гэх мэт шалгалт дараа нь"),
      p(
        "If you plan to study abroad you may need IELTS or a similar test, but that is a later step. First build a real beginner base (level A1), then an exam course will make sense.",
        "Гадаадад сурах гэж байгаа бол IELTS эсвэл түүнтэй адил шалгалт хэрэг болж магадгүй, гэхдээ энэ бол дараагийн алхам. Эхлээд жинхэнэ анхан шатны суурь (A1 түвшин) тавь, тэгвэл шалгалтын бэлтгэл утгатай болно.",
      ),
      p(
        "Our English for Beginners course is explained in Mongolian, with a sound guide and a Listen button on every word. The first lessons are free.",
        "Манай \"Англи хэл: анхан шат\" сургалтыг монголоор тайлбарласан, үг бүр дуудлагын заавар, \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-chinese",
    title: b("Learning Chinese as a Mongolian speaker: tones, pinyin and first characters", "Хятад хэл сурах нь: аялга, пиньинь, анхны ханз"),
    description: b(
      "Chinese is not as hard as it looks. Start with pinyin and the four tones, then a few hundred characters. A practical start for Mongolian speakers.",
      "Хятад хэл харагдаж байгаа шигээ хэцүү биш. Пиньинь ба дөрвөн аялгаас эхлээд, дараа нь хэдэн зуун ханз. Монгол хүнд зориулсан бодит эхлэл.",
    ),
    image: "/images/chinese/great-wall.jpg",
    imageAlt: b("The Great Wall of China", "Хятадын цагаан хэрэм"),
    courses: ["chinese-for-beginners-a1", "chinese-culture-and-customs", "chinese-history-introduction"],
    published: "2026-12-03",
    body: [
      p(
        "China is Mongolia's biggest trading partner, and Chinese is useful for business, trade and study. It looks hard because of the characters, but the grammar is simple: no cases, no verb endings, no plural forms.",
        "Хятад бол Монголын хамгийн том худалдааны түнш тул хятад хэл бизнес, худалдаа, сургуульд их хэрэгтэй. Ханзаас болж хэцүү харагддаг ч дүрэм нь энгийн: тийн ялгал, үйл үгийн нөхцөл, олон тооны хэлбэр байхгүй.",
      ),
      h("1. Learn pinyin first", "1. Эхлээд пиньинь сур"),
      p(
        "Pinyin writes Chinese sounds with Latin letters: 你好 = nǐ hǎo. With pinyin you can read any word in a dictionary and type Chinese on your phone. Some letters don't sound as in English: x is close to our \"ш\", q to \"ч\", zh to a hard \"ж\".",
        "Пиньинь нь хятад авиаг латин үсгээр бичдэг: 你好 = nǐ hǎo. Пиньинь мэдвэл толь бичгээс ямар ч үг уншиж, утсандаа хятадаар бичиж чадна. Зарим үсэг англи шиг дуудагддаггүй: x нь манай \"ш\", q нь \"ч\", zh нь хатуу \"ж\"-тэй ойролцоо.",
      ),
      h("2. The four tones change meaning", "2. Дөрвөн аялга утгыг өөрчилдөг"),
      p(
        "mā (mother), má (hemp), mǎ (horse), mà (to scold): same sounds, different tones, different words. Mongolian doesn't use tones, so listen and copy a lot at the start. It feels strange for two weeks, then it becomes normal.",
        "mā (ээж), má (олсны ургамал), mǎ (морь), mà (загнах): авиа нь адил, аялга нь өөр, утга нь өөр. Монгол хэлэнд аялга байхгүй тул эхэндээ их сонсож, дуурай. Хоёр долоо хоног сонин санагдаад дараа нь дасна.",
      ),
      h("3. Characters: learn the parts, not just the whole", "3. Ханз: бүхлээр нь биш, хэсгээр нь сур"),
      p(
        "Characters are built from repeated parts. 好 (good) is 女 (woman) + 子 (child). Once you know the common parts, new characters are much easier to remember. Start with the 100–150 characters you meet most.",
        "Ханз нь давтагддаг хэсгүүдээс бүтдэг. 好 (сайн) = 女 (эмэгтэй) + 子 (хүүхэд). Түгээмэл хэсгүүдийг мэдвэл шинэ ханз цээжлэх их амар болно. Хамгийн их тааралддаг 100–150 ханзаас эхэл.",
      ),
      h("4. Your first month", "4. Эхний сар"),
      list(
        ["Week 1: pinyin and the four tones.", "1-р долоо хоног: пиньинь ба дөрвөн аялга."],
        ["Week 2: greetings, numbers, introducing yourself.", "2-р долоо хоног: мэндчилгээ, тоо, өөрийгөө танилцуулах."],
        ["Week 3: shopping, prices, food.", "3-р долоо хоног: дэлгүүр, үнэ, хоол."],
        ["Week 4: time, directions and your first 100 characters.", "4-р долоо хоног: цаг, зам заах, анхны 100 ханз."],
      ),
      p(
        "Later you can take the HSK, the official Chinese test, which is often asked for by universities in China. Our Chinese for Beginners course is in Mongolian, with pinyin and a Listen button on every word. The first lessons are free.",
        "Дараа нь Хятадын их сургуулиуд ихэвчлэн шаарддаг HSK албан ёсны шалгалт өгч болно. Манай \"Хятад хэл: анхан шат\" сургалт монголоор, үг бүр пиньинь, \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-russian",
    title: b("Russian for Mongolian speakers: you already know the alphabet", "Орос хэл: та цагаан толгойг нь аль хэдийн мэднэ"),
    description: b(
      "Mongolians read Cyrillic, so Russian starts with a head start. What's different: stress, gender and cases, and how to learn them without stress.",
      "Монгол хүн кирилл уншдаг тул орос хэлийг давуу талтай эхэлдэг. Юу нь өөр вэ: өргөлт, хүйс, тийн ялгал, тэдгээрийг хялбар сурах арга.",
    ),
    image: "/images/russian/palace-square.jpg",
    imageAlt: b("Palace Square, Saint Petersburg", "Санкт-Петербургийн Ордны талбай"),
    courses: ["russian-for-beginners-a1", "russian-culture-and-customs", "russian-history-introduction"],
    published: "2026-12-03",
    body: [
      p(
        "Russian has 33 letters and Mongolian Cyrillic has 35: our extra letters are Ө and Ү. So from the first day you can read Russian words. That saves weeks compared with learners from other countries.",
        "Орос цагаан толгой 33 үсэгтэй, монгол кирилл 35: бидний нэмэлт үсэг нь Ө, Ү. Тиймээс эхний өдрөөс орос үг уншиж чадна. Бусад орны суралцагчдаас хэдэн долоо хоног хэмнэнэ гэсэн үг.",
      ),
      h("1. Learn the stress with every word", "1. Үг бүрийн өргөлтийг хамт сур"),
      p(
        "Russian words have one stressed syllable, and unstressed о often sounds like а: молоко sounds like \"малако\". Dictionaries and good courses mark the stress (молоко́). Learn it with the word from the start.",
        "Орос үг нэг өргөлттэй үетэй бөгөөд өргөлтгүй о ихэвчлэн а шиг дуудагддаг: молоко гэдгийг \"малако\" гэж дууддаг. Толь бичиг, сайн сургалт өргөлтийг тэмдэглэдэг (молоко́). Эхнээс нь үгтэй нь хамт сур.",
      ),
      h("2. Gender: look at the ending", "2. Хүйс: төгсгөлийг нь хар"),
      p(
        "Every noun is masculine, feminine or neuter, and the ending usually tells you which: стол (m.), книга (f.), окно (n.). Learn the three patterns and most words fall into place.",
        "Нэр үг бүр эр, эм, саармаг хүйстэй бөгөөд ихэвчлэн төгсгөл нь хэлж өгдөг: стол (эр), книга (эм), окно (саармаг). Гурван хэв маягаа сурвал ихэнх үг байраа олно.",
      ),
      h("3. Cases are like our endings", "3. Тийн ялгал манай нөхцөлтэй адил"),
      p(
        "Russian cases change the end of a word, just as Mongolian adds -ын, -д, -аас: в Москве (in Moscow), из Москвы (from Moscow). Mongolian speakers understand the idea quickly. Learn the cases one at a time, in real phrases.",
        "Орос хэлний тийн ялгал нь монгол хэлэнд -ын, -д, -аас нэмдэгтэй адил үгийн төгсгөлийг өөрчилдөг: в Москве (Москвад), из Москвы (Москвагаас). Монгол хүн энэ санааг хурдан ойлгодог. Тийн ялгалыг нэг нэгээр нь, бодит хэллэгээр сур.",
      ),
      h("4. Use the words you already know", "4. Мэддэг үгээ ашигла"),
      p(
        "Mongolian borrowed many words from Russian: машин, компьютер, автобус, банк, шоколад. Start your vocabulary from these familiar words and build out.",
        "Монгол хэл оросоос олон үг авсан: машин, компьютер, автобус, банк, шоколад. Эдгээр танил үгээсээ үгсийн сангаа эхлүүлээд өргөжүүл.",
      ),
      p(
        "Our Russian for Beginners course is in Mongolian, with the stress marked on every word and a Listen button. The first lessons are free.",
        "Манай \"Орос хэл: анхан шат\" сургалт монголоор, үг бүр өргөлттэй, \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-german",
    title: b("Learning German from zero: a guide for Mongolian speakers", "Герман хэлийг тэгээс сурах нь: Монгол хүнд зориулсан заавар"),
    description: b(
      "German ö and ü are our ө and ү. Where to start, what is hard (der, die, das), and why level A1 matters for study, work and family visas.",
      "Герман ö, ü нь манай ө, ү. Хаанаас эхлэх, юу нь хэцүү (der, die, das), A1 түвшин сурах, ажиллах, гэр бүлийн визэд яагаад чухал вэ.",
    ),
    image: "/images/german/neuschwanstein.jpg",
    imageAlt: b("Neuschwanstein Castle, Germany", "Германы Нойшванштайн цайз"),
    courses: ["german-for-beginners-a1", "german-culture-and-customs", "german-history-introduction"],
    published: "2026-12-03",
    body: [
      p(
        "Germany is popular with Mongolians for study, nursing and skilled jobs. German has a reputation for being hard, but its spelling is regular: once you know the rules, you can read words you've never seen.",
        "Герман улс сурах, сувилагч, мэргэжлийн ажлаар Монгол хүмүүсийн дунд их эрэлттэй. Герман хэлийг хэцүү гэдэг ч бичлэг нь дүрэмтэй: дүрмээ мэдвэл хэзээ ч хараагүй үгээ уншиж чадна.",
      ),
      h("1. The sounds are friendlier than you think", "1. Дуудлага нь бодсоноос тань амар"),
      p(
        "German ö and ü sound very close to our ө and ү: schön (beautiful), müde (tired). ch in ich is soft, and in Buch it is like our х. Many English speakers struggle with these sounds; Mongolians often don't.",
        "Герман ö, ü нь манай ө, ү-тэй маш ойролцоо: schön (сайхан), müde (ядарсан). ich дэх ch зөөлөн, Buch дахь нь манай х шиг. Англи хэлтнүүд эдгээр авиаг хэцүүхэн дууддаг бол монгол хүнд ихэвчлэн амархан.",
      ),
      h("2. der, die, das: learn each noun with its article", "2. der, die, das: нэр үг бүрийг артикльтай нь сур"),
      p(
        "Every German noun has a gender shown by der, die or das: der Tisch, die Tür, das Haus. There are only partial rules, so always learn the article together with the word, never the word alone.",
        "Герман нэр үг бүр der, die, das-аар илэрдэг хүйстэй: der Tisch, die Tür, das Haus. Дүрэм нь бүрэн биш тул артиклийг үргэлж үгтэй нь хамт сур, үгийг дангаар нь хэзээ ч битгий цээжил.",
      ),
      h("3. The verb has a fixed place", "3. Үйл үг тогтмол байрлалтай"),
      p(
        "In a simple German sentence the verb is always second: Heute gehe ich nach Hause (Today go I home). In some sentences part of the verb goes to the end, which will feel familiar to a Mongolian speaker.",
        "Энгийн герман өгүүлбэрт үйл үг үргэлж хоёрдугаар байранд байдаг: Heute gehe ich nach Hause (Өнөөдөр явна би гэр лүүгээ). Зарим өгүүлбэрт үйл үгийн хэсэг төгсгөлд очдог нь монгол хүнд танил санагдана.",
      ),
      h("4. Why A1 matters", "4. A1 яагаад чухал вэ"),
      p(
        "Many German visa and study routes ask for a language certificate, and a spouse joining a partner in Germany usually needs at least A1. A1 means you can introduce yourself, ask simple questions and understand everyday phrases. It is a clear first goal.",
        "Германы олон виз, сургалтын хөтөлбөр хэлний гэрчилгээ шаарддаг бөгөөд Германд байгаа хань дээрээ очих хүнд ихэвчлэн хамгийн багадаа A1 хэрэгтэй. A1 гэдэг нь өөрийгөө танилцуулах, энгийн асуулт асуух, өдөр тутмын хэллэг ойлгох түвшин. Энэ бол тодорхой эхний зорилго.",
      ),
      p(
        "Our German for Beginners course is written in Mongolian and covers level A1, with a Listen button on every word. The first lessons are free. Always check the exact requirements for your visa with the German embassy.",
        "Манай \"Герман хэл: анхан шат\" сургалт монгол хэл дээр, A1 түвшнийг хамардаг, үг бүр \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй. Визийнхээ яг шаардлагыг Германы элчин сайдын яамнаас заавал лавлаарай.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-mongolian",
    title: b("How to start learning Mongolian: a beginner's roadmap", "Монгол хэлийг хэрхэн эхэлж сурах вэ: гадаад хүнд зориулсан зам"),
    description: b(
      "Read Mongolian Cyrillic in a week, get the vowel harmony idea, and learn the phrases travellers and newcomers use most. Free first lessons.",
      "Монгол кириллийг долоо хоногт уншиж, эгшиг зохицох ёсыг ойлгож, аялагч, шинээр ирсэн хүмүүсийн хамгийн их хэрэглэдэг хэллэгийг сур.",
    ),
    image: "/images/terelj-steppe.jpg",
    imageAlt: b("The steppe at Terelj", "Тэрэлжийн тал"),
    courses: ["mongolian-for-beginners-a1", "traditional-script-first-steps", "life-in-the-ger"],
    published: "2026-12-03",
    body: [
      p(
        "Mongolian is spoken by about three million people in Mongolia and millions more in Inner Mongolia. Few courses exist in English, which makes it feel harder than it is. Here is a clear way in.",
        "Монгол хэлээр Монгол улсад гурван сая орчим, Өвөр Монголд хэдэн сая хүн ярьдаг. Англи хэл дээрх сургалт цөөн тул байгаагаасаа хэцүү санагддаг. Энд тодорхой эхлэлийг санал болгож байна.",
      ),
      h("1. Learn Cyrillic in a week", "1. Кириллийг долоо хоногт сур"),
      p(
        "Mongolia uses the Cyrillic alphabet with two extra letters, Ө and Ү. Many letters look like Latin ones but sound different: Р is r, Н is n, С is s. Spend a week on the letters and you can read street signs, menus and bus routes.",
        "Монголд кирилл үсгийг Ө, Ү гэсэн хоёр нэмэлт үсэгтэйгээр хэрэглэдэг. Олон үсэг латин үсэгтэй адилхан харагддаг ч өөрөөр дуудагдана: Р нь r, Н нь n, С нь s. Үсэгт долоо хоног зарцуулбал гудамжны бичиг, цэс, автобусны чиглэл уншиж чадна.",
      ),
      h("2. Vowel harmony: the key idea", "2. Эгшиг зохицох ёс: гол санаа"),
      p(
        "Mongolian words use either \"back\" vowels (а, о, у) or \"front\" vowels (э, ө, ү), and endings change to match: гэр-т (to the ger) but хот-од (to the city). Once you see the pattern, endings stop being random.",
        "Монгол үг \"хойт\" эгшиг (а, о, у) эсвэл \"өмнөт\" эгшиг (э, ө, ү)-тэй байдаг бөгөөд нөхцөл нь түүнд тохирч өөрчлөгддөг: гэр-т, харин хот-од. Энэ зүй тогтлыг ойлговол нөхцөлүүд санамсаргүй санагдахаа больдог.",
      ),
      h("3. The verb goes last", "3. Үйл үг хамгийн сүүлд"),
      p(
        "Би цай уумаар байна: I – tea – want to drink. Like Korean, Japanese and Turkish, Mongolian puts the verb at the end and uses endings instead of prepositions.",
        "Би цай уумаар байна: би – цай – уумаар байна. Солонгос, япон, турк хэлтэй адил монгол хэл үйл үгийг төгсгөлд тавьж, угтвар үгийн оронд нөхцөл хэрэглэдэг.",
      ),
      h("4. Phrases to learn first", "4. Эхэлж сурах хэллэг"),
      list(
        ["Сайн байна уу? (Hello, how are you?)", "Сайн байна уу?"],
        ["Баярлалаа (Thank you)", "Баярлалаа"],
        ["Энэ хэд вэ? (How much is this?)", "Энэ хэд вэ?"],
        ["Би ойлгохгүй байна (I don't understand)", "Би ойлгохгүй байна"],
      ),
      p(
        "Our Mongolian for Beginners course explains everything in English, with a pronunciation guide for every word. Its first lessons are free.",
        "Манай \"Монгол хэл: анхан шат\" сургалт бүгдийг англиар тайлбарлаж, үг бүрт дуудлагын заавартай. Эхний хичээлүүд нь үнэгүй.",
      ),
    ],
  },
];

export const GUIDES: Guide[] = [...GUIDES_2, ...GUIDES_1];

export const guideLocales = (g: Guide): Locale[] => g.locales ?? ["en", "mn"];

/** Guides that exist in a locale, newest first. */
export const guidesIn = (locale: Locale) => GUIDES.filter((g) => guideLocales(g).includes(locale));

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
