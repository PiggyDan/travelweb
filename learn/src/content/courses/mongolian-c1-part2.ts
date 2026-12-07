import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — C1 (Advanced), modules 6–10.
 *
 * DRAFT CONTENT: must be checked by a qualified Mongolian teacher.
 */

const v = (mn: string, latin: string, en: string): VocabularyItem => ({ mn, latin, en });
const ex = (mn: string, latin: string, en: string) => ({ mn, latin, en });

const T = (te: string, tm: string, be: string, bm: string): LessonBlock => text(bi(te, tm), bi(be, bm));
const N = (e: string, m: string): LessonBlock => note(bi(e, m));
const Q = (id: string, pe: string, pm: string, opts: string[], answer: number, ee?: string, em?: string): QuizQuestion =>
  q(id, bi(pe, pm), opts.map((o) => bi(o, o)), answer, ee && em ? bi(ee, em) : undefined);

const L = (
  slug: string,
  te: string,
  tm: string,
  se: string,
  sm: string,
  minutes: number,
  blocks: LessonBlock[],
  vocabulary: VocabularyItem[],
  examples: { mn: string; latin: string; en: string }[],
  qs: QuizQuestion[],
): Lesson => lesson(slug, bi(te, tm), bi(se, sm), { minutes, blocks, vocabulary, examples, quiz: quiz(qs) });

const mod = (number: number, slug: string, title: [string, string], summary: [string, string], lessons: Lesson[]): Module => ({
  slug,
  number,
  title: bi(title[0], title[1]),
  summary: bi(summary[0], summary[1]),
  lessons,
});

/* ───────────── Module 6: Media and rhetoric ───────────── */

const mediaLandscape = L(
  "c1-media-landscape",
  "The media landscape",
  "Хэвлэл мэдээллийн орчин",
  "Press freedom, ownership and how to read Mongolian media critically.",
  "Хэвлэлийн эрх чөлөө, өмчлөл, монгол хэвлэл мэдээллийг шүүмжлэлтэй унших.",
  21,
  [
    T(
      "Talking about the media",
      "Хэвлэл мэдээллийн тухай",
      "Since 1990 Mongolia has had a free and lively press, with many TV channels, news websites and newspapers such as Өдрийн сонин and Зууны мэдээ. Key words: хэвлэл мэдээлэл (the media), сэтгүүлч (journalist), эрх чөлөө (freedom), хараат бус (independent), өмчлөгч (owner), цензур (censorship), эх сурвалж (source), баримт шалгах (fact-checking), үзэгчид (audience), уншигчид (readers).\n\nA common criticism is that some outlets depend on political or business owners. Readers learn to ask: Энэ мэдээний эх сурвалж хэн бэ? (Who is the source of this news?)",
      "1990 оноос хойш Монголд олон телевиз, мэдээллийн сайт, Өдрийн сонин, Зууны мэдээ зэрэг сонин бүхий чөлөөт, идэвхтэй хэвлэл бий болсон. Гол үгс: хэвлэл мэдээлэл, сэтгүүлч, эрх чөлөө, хараат бус, өмчлөгч, цензур, эх сурвалж, баримт шалгах, үзэгчид, уншигчид.\n\nЗарим хэвлэл улс төр, бизнесийн өмчлөгчөөс хамааралтай гэсэн шүүмжлэл түгээмэл. Уншигч “Энэ мэдээний эх сурвалж хэн бэ?” гэж асуухад суралцана.",
    ),
    T(
      "Fact versus opinion",
      "Баримт ба үзэл бодол",
      "Distinguish reporting verbs. Neutral: мэдээлэв (reported), мэдэгдэв (announced), хэлэв (said). Loaded: илчлэв (exposed), няцаав (denied, rebutted), шүүмжлэв (criticised), сануулав (warned). Opinion markers: … гэж үзэж байна (believes that), … бололтой (apparently). A headline like Сайд хуулийг зөрчсөн нь илэрлээ (The minister's violation of the law has come to light) already contains a judgment; a neutral one would be Сайдад хууль зөрчсөн гэх буруутгал гарчээ.",
      "Мэдээлэх үйл үгсийг ялга. Төвийг сахисан: мэдээлэв, мэдэгдэв, хэлэв. Үнэлэмжтэй: илчлэв, няцаав, шүүмжлэв, сануулав. Үзэл бодлын тэмдэг: … гэж үзэж байна, … бололтой. “Сайд хуулийг зөрчсөн нь илэрлээ” гэсэн гарчиг аль хэдийн дүгнэлт агуулж байна; төвийг сахисан хувилбар нь “Сайдад хууль зөрчсөн гэх буруутгал гарчээ”.",
    ),
  ],
  [
    v("хэвлэл мэдээлэл", "khevlel medeelel", "the media"),
    v("сэтгүүлч", "setgüülch", "journalist"),
    v("хараат бус", "kharaat bus", "independent"),
    v("эх сурвалж", "ekh survalj", "source"),
    v("баримт шалгах", "barimt shalgakh", "fact-checking"),
    v("илчлэх", "ilchlekh", "to expose"),
    v("няцаах", "nyatsaakh", "to deny, rebut"),
    v("буруутгал", "buruutgal", "accusation"),
  ],
  [
    ex("Сэтгүүлч эх сурвалжаа нууцлах эрхтэй.", "Setgüülch ekh survaljaa nuutslakh erkhtei.", "A journalist has the right to keep a source confidential."),
    ex("Яам энэ мэдээллийг няцаав.", "Yaam ene medeelliig nyatsaav.", "The ministry denied this information."),
    ex("Мэдээг хуваалцахаасаа өмнө баримтыг шалгаарай.", "Medeeg khuvaaltsakhaasaa ömnö barimtiig shalgaarai.", "Check the facts before sharing news."),
    ex("Хараат бус хэвлэл ардчиллын тулгуур юм.", "Kharaat bus khevlel ardchilliin tulguur yum.", "An independent press is a pillar of democracy."),
  ],
  [
    Q("q1", "Which verb is neutral?", "Аль үйл үг төвийг сахисан бэ?", ["мэдээлэв", "илчлэв", "шүүмжлэв"], 0),
    Q("q2", "“Source” of information is…", "Мэдээллийн “source” гэдэг нь…", ["эх сурвалж", "өмчлөгч", "цензур"], 0),
    Q("q3", "“To deny, rebut” is…", "“To deny” гэдэг нь…", ["няцаах", "илчлэх", "мэдэгдэх"], 0),
    Q("q4", "“Independent press” is…", "“Independent press” гэдэг нь…", ["хараат бус хэвлэл", "албан хэвлэл", "хувийн хэвлэл"], 0),
  ],
);

const persuasion = L(
  "c1-persuasion",
  "The art of persuasion",
  "Ятгах ур ухаан",
  "Rhetorical questions, emphasis and appeals in speeches.",
  "Илтгэлд асуултаар ятгах, онцлох, хандах арга.",
  22,
  [
    T(
      "Rhetorical questions",
      "Уран илтгэлийн асуулт",
      "Speakers involve the audience with questions that expect no answer. Common forms: … биш гэж үү? (isn't it …?), … юм биш үү? (surely …?), Хэн … вэ? (Who would …?), Яагаад … болохгүй гэж? (Why shouldn't …?). Бидний хүүхдүүд цэвэр агаараар амьсгалах ёстой биш гэж үү? (Shouldn't our children breathe clean air?) Байгалиа хайрлахгүй монгол хүн гэж байх уу? (Is there such a thing as a Mongolian who does not love nature?)",
      "Илтгэгч хариулт хүлээдэггүй асуултаар сонсогчдыг татан оролцуулна. Түгээмэл хэлбэр: … биш гэж үү?, … юм биш үү?, Хэн … вэ?, Яагаад … болохгүй гэж? Бидний хүүхдүүд цэвэр агаараар амьсгалах ёстой биш гэж үү? Байгалиа хайрлахгүй монгол хүн гэж байх уу?",
    ),
    T(
      "Emphasis and appeals",
      "Онцлох ба хандах",
      "Emphatic particles: л (just, exactly), ч (even), шүү (I assure you), даа (softening insistence), бүр (even, completely). Ганцхан л зүйл хэрэгтэй: эв нэгдэл. (Only one thing is needed: unity.) Appeals: Эрхэм ард түмэн минь! (My dear people!), Хүндэт зочид оо! (Honoured guests!), Залуучууд аа! The vocative particle аа/ээ/оо/өө after a noun calls the audience. Repetition in threes (гурвалсан давталт) is a favourite device: Бид чадна, бид хийнэ, бид ялна!",
      "Онцлох сул үг: л, ч, шүү, даа, бүр. Ганцхан л зүйл хэрэгтэй: эв нэгдэл. Хандах үг: Эрхэм ард түмэн минь!, Хүндэт зочид оо!, Залуучууд аа! Нэрийн дараах аа, ээ, оо, өө сул үг сонсогчдод хандана. Гурвалсан давталт дуртай арга: Бид чадна, бид хийнэ, бид ялна!",
    ),
  ],
  [
    v("ятгах", "yatgakh", "to persuade"),
    v("илтгэл", "iltgel", "speech, presentation"),
    v("илтгэгч", "iltgegch", "speaker"),
    v("сонсогч", "sonsogch", "listener"),
    v("эв нэгдэл", "ev negdel", "unity"),
    v("онцлох", "ontslokh", "to emphasise"),
    v("уриалах", "urialakh", "to call on, appeal"),
    v("давталт", "davtalt", "repetition"),
  ],
  [
    ex("Энэ бол бидний нийтлэг үүрэг биш гэж үү?", "Ene bol bidnii niitleg üüreg bish gej üü?", "Isn't this our common duty?"),
    ex("Эрхэм ард түмэн минь, өнөөдөр түүхэн өдөр.", "Erkhem ard tümen min', önöödör tüükhen ödör.", "My dear people, today is a historic day."),
    ex("Би бүх залуучуудыг сонгуульд оролцохыг уриалж байна.", "Bi bükh zaluuchuudiig songuul'd oroltsokhiig urialj baina.", "I call on all young people to take part in the election."),
    ex("Ганцхан л зүйл хэрэгтэй: итгэл.", "Gantskhan l züil kheregtei: itgel.", "Only one thing is needed: trust."),
  ],
  [
    Q("q1", "Which ending makes a rhetorical question?", "Аль хэлбэр уран илтгэлийн асуулт үүсгэх вэ?", ["… биш гэж үү?", "… -на уу?", "… -сан уу?"], 0),
    Q("q2", "“To persuade” is…", "“To persuade” гэдэг нь…", ["ятгах", "уриалах", "онцлох"], 0),
    Q("q3", "Which particle adds “I assure you” emphasis?", "Аль сул үг итгүүлэх өнгө нэмэх вэ?", ["шүү", "уу", "бэ"], 0),
    Q("q4", "“Залуучууд аа!” is an example of…", "“Залуучууд аа!” нь юуны жишээ вэ?", ["a vocative appeal", "a passive", "a conditional"], 0),
  ],
);

const advertising = L(
  "c1-advertising",
  "Advertising and slogans",
  "Сурталчилгаа ба уриа",
  "Analyse the language of ads, slogans and campaigns.",
  "Сурталчилгаа, уриа, кампанит ажлын хэлийг задлан шинжлэх.",
  20,
  [
    T(
      "How ads speak",
      "Сурталчилгааны хэл",
      "Ads use short imperatives (Туршаад үз! Try it!), superlatives (хамгийн, дээд зэргийн), alliteration (толгой холбох: Цэвэр, цэнгэг, цэлгэр), invented compounds and English words (Шинэ! Premium!). They often appeal to tradition: Монгол малын цэвэр сүү. Words: сурталчилгаа (advertisement), уриа (slogan), брэнд, хэрэглэгч (consumer), хямдрал (discount, sale), урамшуулал (promotion, bonus), чанартай (high-quality), байгалийн гаралтай (natural origin).",
      "Сурталчилгаанд богино тушаах хэлбэр (Туршаад үз!), хамгийн дээд зэрэг (хамгийн, дээд зэргийн), толгой холболт (Цэвэр, цэнгэг, цэлгэр), шинэ нийлмэл үг, англи үг (Шинэ! Premium!) хэрэглэнэ. Уламжлалд хандах нь түгээмэл: Монгол малын цэвэр сүү. Үгс: сурталчилгаа, уриа, брэнд, хэрэглэгч, хямдрал, урамшуулал, чанартай, байгалийн гаралтай.",
    ),
    T(
      "Reading between the lines",
      "Далд утгыг ойлгох",
      "Notice what ads leave out. Хямдрал 70% хүртэл means “up to 70%”, so most items may be much less discounted. Байгалийн гаралтай does not mean organic. To criticise: Энэ сурталчилгаа хэрэглэгчийг төөрөгдүүлж байна. (This ad misleads consumers.) Хэтрүүлсэн (exaggerated), худал амлалт (false promise), далд утга (hidden meaning).",
      "Сурталчилгаа юуг дурдаагүйг анзаар. “Хямдрал 70% хүртэл” гэвэл ихэнх бараа хамаагүй бага хямдарсан байж болно. “Байгалийн гаралтай” гэдэг нь органик гэсэн үг биш. Шүүмжлэхдээ: Энэ сурталчилгаа хэрэглэгчийг төөрөгдүүлж байна. Хэтрүүлсэн, худал амлалт, далд утга.",
    ),
  ],
  [
    v("сурталчилгаа", "surtalchilgaa", "advertisement"),
    v("уриа", "uria", "slogan"),
    v("хямдрал", "khyamdral", "discount, sale"),
    v("урамшуулал", "uramshuulal", "promotion, bonus"),
    v("төөрөгдүүлэх", "töörögdüülekh", "to mislead"),
    v("хэтрүүлэх", "khetrüülekh", "to exaggerate"),
    v("далд утга", "dald utga", "hidden meaning"),
    v("толгой холбох", "tolgoi kholbokh", "alliteration"),
  ],
  [
    ex("Энэ уриа маш амархан цээжлэгддэг.", "Ene uria mash amarkhan tseejlegddeg.", "This slogan is very easy to remember."),
    ex("Баасан гарагт бүх бараанд хямдрал зарлалаа.", "Baasan garagt bükh baraand khyamdral zarlalaa.", "A sale on all goods was announced for Friday."),
    ex("Сурталчилгаа ашиг тусыг нь хэтрүүлсэн байна.", "Surtalchilgaa ashig tusiig n' khetrüülsen baina.", "The ad exaggerated its benefits."),
    ex("Худал амлалт хэрэглэгчийг төөрөгдүүлдэг.", "Khudal amlalt khereglegchiig töörögdüüldeg.", "False promises mislead consumers."),
  ],
  [
    Q("q1", "“Slogan” is…", "“Slogan” гэдэг нь…", ["уриа", "хямдрал", "брэнд"], 0),
    Q("q2", "Цэвэр, цэнгэг, цэлгэр is an example of…", "“Цэвэр, цэнгэг, цэлгэр” нь юуны жишээ вэ?", ["alliteration", "a passive", "a loanword"], 0),
    Q("q3", "“To mislead” is…", "“To mislead” гэдэг нь…", ["төөрөгдүүлэх", "хэтрүүлэх", "урамшуулах"], 0),
    Q("q4", "Хямдрал 70% хүртэл means…", "“Хямдрал 70% хүртэл” гэдэг нь…", ["up to 70% off", "exactly 70% off on everything", "70% more expensive"], 0),
  ],
);

const interviewSkills = L(
  "c1-interviews",
  "Interviews and debates on air",
  "Ярилцлага ба шууд мэтгэлцээн",
  "Interrupt politely, hold the floor and avoid answering.",
  "Эелдэгээр үг таслах, үгээ хадгалах, хариултаас зайлсхийх.",
  21,
  [
    T(
      "Managing the conversation",
      "Ярианы урсгалыг удирдах",
      "To interrupt politely: Уучлаарай, нэг зүйл нэмэхэд … (Sorry, may I add one thing …), Таны үгийг таслахад … To hold the floor: Үгээ дуусгая. (Let me finish.) Нэг минут, би хэлж дуусаагүй байна. To bring the discussion back: Гол асуудал руугаа буцъя. (Let us return to the main issue.) To ask for precision: Тодруулж хэлнэ үү? (Could you be more specific?) Тоо баримтаар нотолж чадах уу? (Can you prove it with figures?)",
      "Эелдэгээр үг таслах: Уучлаарай, нэг зүйл нэмэхэд …, Таны үгийг таслахад … Үгээ хадгалах: Үгээ дуусгая. Нэг минут, би хэлж дуусаагүй байна. Сэдэв рүү буцаах: Гол асуудал руугаа буцъя. Тодруулга асуух: Тодруулж хэлнэ үү? Тоо баримтаар нотолж чадах уу?",
    ),
    T(
      "Evasive answers",
      "Мултран зайлах хариулт",
      "Politicians sometimes dodge questions. Recognise phrases like: Энэ асуудлыг холбогдох байгууллага шийдвэрлэх байх. (The relevant body will probably resolve this.), Бид судалж байна. (We are studying it.), Цаг нь болохоор мэдэгдэнэ. (We will announce it in due time.) An interviewer insists: Та миний асуултад хариулаагүй байна. (You have not answered my question.) Тийм эсвэл үгүй гэж хариулна уу. (Please answer yes or no.)",
      "Улс төрчид заримдаа асуултаас зайлсхийдэг. Ийм хэллэгийг тань: Энэ асуудлыг холбогдох байгууллага шийдвэрлэх байх. Бид судалж байна. Цаг нь болохоор мэдэгдэнэ. Сэтгүүлч шаардах нь: Та миний асуултад хариулаагүй байна. Тийм эсвэл үгүй гэж хариулна уу.",
    ),
  ],
  [
    v("ярилцлага", "yariltslaga", "interview"),
    v("мэтгэлцээн", "metgeltseen", "debate"),
    v("үг таслах", "üg taslakh", "to interrupt"),
    v("тодруулах", "todruulakh", "to clarify"),
    v("нотлох", "notlokh", "to prove"),
    v("холбогдох байгууллага", "kholbogdokh baiguullaga", "the relevant body"),
    v("зайлсхийх", "zailskhiikh", "to avoid, evade"),
  ],
  [
    ex("Уучлаарай, таны үгийг таслахад, энэ тоо буруу байна.", "Uuchlaarai, tanii ügiig taslakhad, ene too buruu baina.", "Sorry to interrupt you, but this figure is wrong."),
    ex("Гол асуудал руугаа буцъя.", "Gol asuudal ruugaa butsya.", "Let's return to the main issue."),
    ex("Та миний асуултад шууд хариулаагүй байна.", "Ta minii asuultad shuud khariulaagüi baina.", "You haven't answered my question directly."),
    ex("Тоо баримтаар нотолж чадах уу?", "Too barimtaar notolj chadakh uu?", "Can you prove it with figures?"),
  ],
  [
    Q("q1", "“Let me finish” is…", "“Let me finish” гэдэг нь…", ["Үгээ дуусгая.", "Гол асуудал руугаа буцъя.", "Тодруулж хэлнэ үү?"], 0),
    Q("q2", "Which is an evasive answer?", "Аль нь мултран зайлах хариулт вэ?", ["Бид судалж байна.", "Тийм, би буруу байсан.", "Үгүй, ингэхгүй."], 0),
    Q("q3", "“To clarify” is…", "“To clarify” гэдэг нь…", ["тодруулах", "нотлох", "таслах"], 0),
    Q("q4", "“Debate” is…", "“Debate” гэдэг нь…", ["мэтгэлцээн", "ярилцлага", "илтгэл"], 0),
  ],
);

const speechWriting = L(
  "c1-speech-writing",
  "Giving a formal speech",
  "Албан ёсны үг хэлэх",
  "Openings, structure and closings for toasts, ceremonies and presentations.",
  "Хүндэтгэлийн үг, ёслол, илтгэлийн эхлэл, бүтэц, төгсгөл.",
  22,
  [
    T(
      "Openings and closings",
      "Эхлэл ба төгсгөл",
      "A formal speech opens by addressing the audience in order of rank: Эрхэм хүндэт сайд аа, хүндэт зочид оо, хамт олон оо! Then thanks: Энэ арга хэмжээнд урьсанд баярлалаа. The closing often contains wishes (ерөөл): Та бүхэнд эрүүл энх, сайн сайхан бүхнийг хүсье! At celebrations Mongolians may close with a short ерөөл in verse. Presentations close with: Анхаарал хандуулсанд баярлалаа. (Thank you for your attention.) Асуулт байвал хариулахад бэлэн байна.",
      "Албан ёсны үг сонсогчдод зэрэг дэвээр нь хандаж эхэлнэ: Эрхэм хүндэт сайд аа, хүндэт зочид оо, хамт олон оо! Дараа нь талархал: Энэ арга хэмжээнд урьсанд баярлалаа. Төгсгөлд ерөөл хэлнэ: Та бүхэнд эрүүл энх, сайн сайхан бүхнийг хүсье! Баяр ёслолд богино шүлэглэсэн ерөөлөөр төгсгөж болно. Илтгэлийн төгсгөл: Анхаарал хандуулсанд баярлалаа. Асуулт байвал хариулахад бэлэн байна.",
    ),
    T(
      "Signposting",
      "Чиглүүлэх хэллэг",
      "Tell listeners where you are: Өнөөдөр би гурван зүйлийн талаар ярих болно. (Today I will talk about three things.) Эхлээд …, Дараа нь …, Эцэст нь … Одоо … руу шилжье. (Now let me move on to …) Дээр дурдсанчлан (as mentioned above), Товчхон хэлбэл (briefly put). Signposting keeps a long speech easy to follow, especially in a language with long, verb-final sentences.",
      "Сонсогчдод хаана явааг хэл: Өнөөдөр би гурван зүйлийн талаар ярих болно. Эхлээд …, Дараа нь …, Эцэст нь … Одоо … руу шилжье. Дээр дурдсанчлан, Товчхон хэлбэл. Үйл үг нь төгсгөлдөө байдаг урт өгүүлбэртэй хэлэнд чиглүүлэх хэллэг урт үгийг ойлгоход тусална.",
    ),
  ],
  [
    v("арга хэмжээ", "arga khemjee", "event"),
    v("ерөөл", "yerööl", "blessing, good wishes"),
    v("анхаарал", "ankhaaral", "attention"),
    v("шилжих", "shiljikh", "to move on, switch"),
    v("дурдах", "durdakh", "to mention"),
    v("товчхон", "tovchkhon", "briefly"),
    v("эрхэм хүндэт", "erkhem khündet", "esteemed, honourable"),
  ],
  [
    ex("Эрхэм хүндэт зочид оо, сайн байцгаана уу!", "Erkhem khündet zochid oo, sain baitsgaana uu!", "Honoured guests, good day to you all!"),
    ex("Өнөөдөр би гурван зүйлийн талаар ярих болно.", "Önöödör bi gurvan züiliin talaar yarikh bolno.", "Today I will talk about three things."),
    ex("Одоо хоёр дахь асуудал руу шилжье.", "Odoo khoyor dakhi asuudal ruu shiljye.", "Now let me move on to the second issue."),
    ex("Анхаарал хандуулсанд баярлалаа.", "Ankhaaral khanduulsand bayarlalaa.", "Thank you for your attention."),
  ],
  [
    Q("q1", "How does a presentation usually close?", "Илтгэл ихэвчлэн юугаар төгсдөг вэ?", ["Анхаарал хандуулсанд баярлалаа.", "За, болоо.", "Дараа уулзъя."], 0),
    Q("q2", "“Blessing, good wishes” is…", "“Blessing” гэдэг нь…", ["ерөөл", "уриа", "илтгэл"], 0),
    Q("q3", "“As mentioned above” is…", "“As mentioned above” гэдэг нь…", ["дээр дурдсанчлан", "эцэст нь", "дараа нь"], 0),
    Q("q4", "In what order do you address the audience?", "Сонсогчдод ямар дарааллаар хандах вэ?", ["by rank, highest first", "youngest first", "alphabetically"], 0),
  ],
);

const module6 = mod(
  6,
  "media-and-rhetoric",
  ["Media and rhetoric", "Хэвлэл мэдээлэл, уран илтгэх"],
  ["Critical media reading, persuasion, advertising, interviews and formal speeches.", "Хэвлэлийг шүүмжлэлтэй унших, ятгах, сурталчилгаа, ярилцлага, албан үг."],
  [mediaLandscape, persuasion, advertising, interviewSkills, speechWriting],
);

/* ───────────── Module 7: Economy and development ───────────── */

const mining = L(
  "c1-mining",
  "Mining and resources",
  "Уул уурхай ба байгалийн баялаг",
  "Oyu Tolgoi, Tavan Tolgoi and the debate about resource wealth.",
  "Оюу толгой, Тавантолгой, байгалийн баялгийн тухай мэтгэлцээн.",
  22,
  [
    T(
      "A resource economy",
      "Баялгийн эдийн засаг",
      "Mining (уул уурхай) dominates Mongolia's exports. Major deposits (орд): Оюу толгой (copper and gold), Тавантолгой (coal), Эрдэнэт (copper). Words: ашигт малтмал (minerals), олборлох (to extract), экспорт, гадаадын шууд хөрөнгө оруулалт (foreign direct investment), лиценз, нөөц (reserves), нүүрс (coal), зэс (copper), алт (gold), хэтийн төлөв (prospects).\n\nThe Монголын баялгийн сан idea and the phrase Баялгийн хараал (the resource curse) appear constantly in debates about how mining income should benefit citizens.",
      "Уул уурхай Монголын экспортод давамгайлдаг. Томоохон орд: Оюу толгой (зэс, алт), Тавантолгой (нүүрс), Эрдэнэт (зэс). Үгс: ашигт малтмал, олборлох, экспорт, гадаадын шууд хөрөнгө оруулалт, лиценз, нөөц, нүүрс, зэс, алт, хэтийн төлөв.\n\nУул уурхайн орлогыг иргэдэд хэрхэн хүртээх тухай мэтгэлцээнд “баялгийн сан”, “баялгийн хараал” гэсэн ойлголт байнга гардаг.",
    ),
    T(
      "Balancing benefits and costs",
      "Ашиг ба хохирлыг жинлэх",
      "Express trade-offs with … хэдий ч … (although …), … -ын зэрэгцээ (at the same time as …), … -ын хариуд (in return for …), … -ын үнээр (at the cost of …). Уул уурхай эдийн засгийг тэтгэхийн зэрэгцээ байгаль орчинд дарамт учруулж байна. (While supporting the economy, mining puts pressure on the environment.) Also: тэнцвэржүүлэх (to balance), тогтвортой хөгжил (sustainable development).",
      "Ашиг, хохирлыг харьцуулахдаа: … хэдий ч …, … -ын зэрэгцээ, … -ын хариуд, … -ын үнээр. Уул уурхай эдийн засгийг тэтгэхийн зэрэгцээ байгаль орчинд дарамт учруулж байна. Мөн: тэнцвэржүүлэх, тогтвортой хөгжил.",
    ),
  ],
  [
    v("уул уурхай", "uul uurkhai", "mining"),
    v("орд", "ord", "deposit (of minerals)"),
    v("ашигт малтмал", "ashigt maltmal", "minerals"),
    v("олборлох", "olborlokh", "to extract, mine"),
    v("зэс", "zes", "copper"),
    v("нүүрс", "nüürs", "coal"),
    v("хөрөнгө оруулалт", "khöröngö oruulalt", "investment"),
    v("тогтвортой хөгжил", "togtvortoi khögjil", "sustainable development"),
  ],
  [
    ex("Оюу толгой бол дэлхийн томоохон зэсийн ордын нэг.", "Oyuu tolgoi bol delkhiin tomookhon zesiin ordiin neg.", "Oyu Tolgoi is one of the world's major copper deposits."),
    ex("Нүүрсний экспорт сүүлийн жилүүдэд өссөн.", "Nüürsnii eksport süüliin jilüüded össön.", "Coal exports have grown in recent years."),
    ex("Уул уурхай ажлын байр бий болгохын зэрэгцээ бэлчээрийг сүйтгэж байна.", "Uul uurkhai ajliin bair bii bolgokhiin zeregtsee belcheeriig süitgej baina.", "While creating jobs, mining is damaging pasture."),
    ex("Баялгийн орлогыг тогтвортой хөгжилд зарцуулах ёстой.", "Bayalgiin orlogiig togtvortoi khögjild zartsuulakh yostoi.", "Resource income should be spent on sustainable development."),
  ],
  [
    Q("q1", "What is mined at Oyu Tolgoi?", "Оюу толгойгоос юу олборлодог вэ?", ["copper and gold", "coal only", "oil"], 0),
    Q("q2", "“At the same time as …” is…", "“At the same time as …” гэдэг нь…", ["… -ын зэрэгцээ", "… -ын улмаас", "… -ын дараа"], 0),
    Q("q3", "“Deposit (of minerals)” is…", "“Deposit” гэдэг нь…", ["орд", "нөөц", "лиценз"], 0),
    Q("q4", "“Sustainable development” is…", "“Sustainable development” гэдэг нь…", ["тогтвортой хөгжил", "хурдан өсөлт", "хөрөнгө оруулалт"], 0),
  ],
);

const dataDescription = L(
  "c1-describing-data",
  "Describing statistics and charts",
  "Статистик, график тайлбарлах",
  "Percentages, multiples, fractions and comparisons in reports.",
  "Тайланд хувь, дахин, бутархай, харьцуулалтыг илэрхийлэх.",
  22,
  [
    T(
      "Numbers in context",
      "Тоо баримт",
      "Percentages: 15 хувь (15 per cent), 15 хувиар өссөн (rose by 15%), 15 хувьд хүрсэн (reached 15%). Multiples: хоёр дахин (twice, two times), гурав дахин өссөн (tripled). Fractions: гуравны нэг (one third), дөрөвний гурав (three quarters), тал хувь (half). Approximation: орчим (about), гаруй (over), шахам (almost), дөхөм (nearly). Хүн амын гуравны нэг орчим нь хөдөө амьдардаг. (About one third of the population lives in the countryside.)",
      "Хувь: 15 хувь, 15 хувиар өссөн, 15 хувьд хүрсэн. Дахин: хоёр дахин, гурав дахин өссөн. Бутархай: гуравны нэг, дөрөвний гурав, тал хувь. Ойролцоо: орчим, гаруй, шахам, дөхөм. Хүн амын гуравны нэг орчим нь хөдөө амьдардаг.",
    ),
    T(
      "Describing a chart",
      "Графикийг тайлбарлах",
      "Graph language: график (chart), хүснэгт (table), тэнхлэг (axis), оргил цэг (peak), хамгийн бага түвшин (lowest point), огцом (sharply), тогтвортой (steadily), хэлбэлзэх (to fluctuate). 2020 онд огцом унасны дараа аялал жуулчлалын орлого 2023 онд оргил цэгтээ хүрсэн. (After falling sharply in 2020, tourism revenue reached its peak in 2023.) Compare with -аас илүү/дутуу and хамгийн.",
      "Графикийн хэл: график, хүснэгт, тэнхлэг, оргил цэг, хамгийн бага түвшин, огцом, тогтвортой, хэлбэлзэх. 2020 онд огцом унасны дараа аялал жуулчлалын орлого 2023 онд оргил цэгтээ хүрсэн. -аас илүү, дутуу, хамгийн гэх үгээр харьцуул.",
    ),
  ],
  [
    v("хувь", "khuv'", "per cent, share"),
    v("дахин", "dakhin", "times (multiple)"),
    v("гуравны нэг", "guravnii neg", "one third"),
    v("гаруй", "garui", "over, more than"),
    v("шахам", "shakham", "almost"),
    v("оргил цэг", "orgil tseg", "peak"),
    v("огцом", "ogtsom", "sharply, abruptly"),
    v("хэлбэлзэх", "khelbelzekh", "to fluctuate"),
  ],
  [
    ex("Инфляц 10 хувиас давжээ.", "Inflyats 10 khuviaas davjee.", "Inflation exceeded 10 per cent."),
    ex("Экспорт өмнөх оныхоос хоёр дахин өссөн.", "Eksport ömnökh onikhoos khoyor dakhin össön.", "Exports doubled compared with the previous year."),
    ex("Оюутнуудын дөрөвний гурав нь ажил хийдэг.", "Oyuutnuudiin dörövnii gurav n' ajil khiideg.", "Three quarters of students have a job."),
    ex("Валютын ханш жилийн турш хэлбэлзсэн.", "Valyutiin khansh jiliin tursh khelbelzsen.", "The exchange rate fluctuated throughout the year."),
  ],
  [
    Q("q1", "“Rose by 15%” is…", "“Rose by 15%” гэдэг нь…", ["15 хувиар өссөн", "15 хувьд хүрсэн", "15 дахин өссөн"], 0),
    Q("q2", "“One third” is…", "“One third” гэдэг нь…", ["гуравны нэг", "гурав дахин", "гурван хувь"], 0),
    Q("q3", "“To fluctuate” is…", "“To fluctuate” гэдэг нь…", ["хэлбэлзэх", "огцом унах", "тогтворжих"], 0),
    Q("q4", "Which means “almost”?", "“Almost” гэсэн үг аль нь вэ?", ["шахам", "гаруй", "дахин"], 0),
  ],
);

const entrepreneurship = L(
  "c1-business-negotiation",
  "Business and negotiation",
  "Бизнес ба хэлэлцээ",
  "Start-ups, partners and negotiating terms in Mongolian.",
  "Гарааны бизнес, түнш, нөхцөлийн талаар монголоор хэлэлцэх.",
  21,
  [
    T(
      "The vocabulary of business",
      "Бизнесийн үгс",
      "аж ахуйн нэгж (enterprise, company), гарааны бизнес (start-up), хувь нийлүүлэгч (shareholder), түнш (partner), ашиг (profit), алдагдал (loss), зээл (loan), хүү (interest), хөрөнгө (capital, assets), зах зээл (market), өрсөлдөгч (competitor), нийлүүлэгч (supplier), хэлэлцээр (negotiation, agreement), санал (offer, proposal).",
      "Аж ахуйн нэгж, гарааны бизнес, хувь нийлүүлэгч, түнш, ашиг, алдагдал, зээл, хүү, хөрөнгө, зах зээл, өрсөлдөгч, нийлүүлэгч, хэлэлцээр, санал.",
    ),
    T(
      "Negotiating politely",
      "Эелдэгээр хэлэлцэх",
      "Make an offer: Бид … санал болгож байна. Conditional offers: Хэрэв та … бол бид … (If you …, we will …). Counter-offer: Бидний хувьд … илүү тохиромжтой. (For us, … would be more suitable.) Concede: Энэ талаар бид уян хатан хандаж болно. (We can be flexible on this.) Close: Тэгвэл тохиролцлоо. (Then we have a deal.) Mongolians value relationships, so negotiations often start with tea and small talk before business.",
      "Санал тавих: Бид … санал болгож байна. Нөхцөлтэй санал: Хэрэв та … бол бид … Эсрэг санал: Бидний хувьд … илүү тохиромжтой. Буулт: Энэ талаар бид уян хатан хандаж болно. Тохиролцох: Тэгвэл тохиролцлоо. Монголчууд харилцааг эрхэмлэдэг тул хэлэлцээ ихэвчлэн цай, яриагаар эхэлдэг.",
    ),
  ],
  [
    v("аж ахуйн нэгж", "aj akhuin negj", "enterprise, company"),
    v("гарааны бизнес", "garaanii biznes", "start-up"),
    v("түнш", "tünsh", "partner"),
    v("ашиг", "ashig", "profit"),
    v("зээл", "zeel", "loan"),
    v("хүү", "khüü", "interest (on a loan)"),
    v("хэлэлцээр", "kheleltseer", "negotiation, agreement"),
    v("уян хатан", "uyan khatan", "flexible"),
  ],
  [
    ex("Бид гурван жилийн гэрээ санал болгож байна.", "Bid gurvan jiliin geree sanal bolgoj baina.", "We are proposing a three-year contract."),
    ex("Хэрэв та их хэмжээгээр захиалвал бид үнийг бууруулна.", "Kherev ta ikh khemjeegeer zakhiaval bid üniig buuruulna.", "If you order in large quantities, we will lower the price."),
    ex("Бидний хувьд төлбөрийг хоёр хувааж төлөх нь илүү тохиромжтой.", "Bidnii khuvid tölböriig khoyor khuvaaj tölökh n' ilüü tokhiromjtoi.", "For us it would be more suitable to pay in two instalments."),
    ex("Тэгвэл тохиролцлоо, гэрээгээ ирэх долоо хоногт байгуулъя.", "Tegvel tokhiroltsloo, gereegee irekh doloo khonogt baiguulya.", "Then we have a deal; let's sign the contract next week."),
  ],
  [
    Q("q1", "“Start-up” is…", "“Start-up” гэдэг нь…", ["гарааны бизнес", "аж ахуйн нэгж", "хувь нийлүүлэгч"], 0),
    Q("q2", "Which sentence closes a deal?", "Аль өгүүлбэр хэлэлцээрийг дуусгах вэ?", ["Тэгвэл тохиролцлоо.", "Бид бодож үзье.", "Үгүй ээ."], 0),
    Q("q3", "“Interest” on a loan is…", "Зээлийн “interest” гэдэг нь…", ["хүү", "ашиг", "хөрөнгө"], 0),
    Q("q4", "“Flexible” is…", "“Flexible” гэдэг нь…", ["уян хатан", "хатуу", "тохиромжтой"], 0),
  ],
);

const developmentDebate = L(
  "c1-development-debate",
  "Development and the future",
  "Хөгжил ба ирээдүй",
  "Vision 2050, diversification and regional development.",
  "Алсын хараа 2050, эдийн засгийн төрөлжилт, бүс нутгийн хөгжил.",
  21,
  [
    T(
      "Plans for the future",
      "Ирээдүйн төлөвлөгөө",
      "Mongolia's long-term policy Алсын хараа 2050 (Vision 2050) aims to diversify the economy (эдийн засгийг төрөлжүүлэх), develop regions (бүсчилсэн хөгжил) and reduce dependence on mining. Recurring topics: дэд бүтэц (infrastructure), төмөр зам (railway), сэргээгдэх эрчим хүч (renewable energy), хөдөө аж ахуй (agriculture), боловсруулах үйлдвэр (processing industry), ноолуур (cashmere), аялал жуулчлал (tourism).",
      "Монгол Улсын урт хугацааны бодлого “Алсын хараа 2050” нь эдийн засгийг төрөлжүүлэх, бүсчилсэн хөгжлийг дэмжих, уул уурхайгаас хамаарах хамаарлыг бууруулахыг зорьдог. Давтагддаг сэдэв: дэд бүтэц, төмөр зам, сэргээгдэх эрчим хүч, хөдөө аж ахуй, боловсруулах үйлдвэр, ноолуур, аялал жуулчлал.",
    ),
    T(
      "Future and purpose: -хаар, -х зорилготой, -хын тулд",
      "Ирээдүй ба зорилго",
      "Plans use purpose forms: -хын тулд (in order to), -х зорилготой (with the aim of), -хаар төлөвлөж байна (is planned to), -хаар болсон (it has been decided that). Засгийн газар 2030 он гэхэд … -ыг хоёр дахин нэмэгдүүлэх зорилт тавьсан. (The government has set the goal of doubling … by 2030.) гэхэд (by) after a date gives a deadline.",
      "Төлөвлөгөөнд зорилгын хэлбэр хэрэглэнэ: -хын тулд, -х зорилготой, -хаар төлөвлөж байна, -хаар болсон. Засгийн газар 2030 он гэхэд … -ыг хоёр дахин нэмэгдүүлэх зорилт тавьсан. Огнооны дараах “гэхэд” эцсийн хугацааг заана.",
    ),
  ],
  [
    v("алсын хараа", "alsiin kharaa", "vision"),
    v("төрөлжүүлэх", "töröljüülekh", "to diversify"),
    v("дэд бүтэц", "ded bütets", "infrastructure"),
    v("зорилт", "zorilt", "target, objective"),
    v("ноолуур", "nooluur", "cashmere"),
    v("боловсруулах үйлдвэр", "bolovsruulakh üildver", "processing industry"),
    v("гэхэд", "gekhed", "by (a date)"),
  ],
  [
    ex("2030 он гэхэд шинэ төмөр зам ашиглалтад орно.", "2030 on gekhed shine tömör zam ashiglaltad orno.", "By 2030 the new railway will be in operation."),
    ex("Ноолуурыг дотооддоо боловсруулах зорилготой.", "Nooluuriig dotooddoo bolovsruulakh zorilgotoi.", "The aim is to process cashmere domestically."),
    ex("Эдийн засгийг төрөлжүүлэхийн тулд жижиг бизнесийг дэмжих хэрэгтэй.", "Ediin zasgiig töröljüülekhiin tuld jijig biznesiig demjikh kheregtei.", "Small businesses must be supported in order to diversify the economy."),
    ex("Аймгуудад дэд бүтцийг сайжруулахаар төлөвлөж байна.", "Aimguudad ded bütsiig saijruulakhaar tölövlöj baina.", "Infrastructure in the provinces is planned to be improved."),
  ],
  [
    Q("q1", "“By 2030” is…", "“By 2030” гэдэг нь…", ["2030 он гэхэд", "2030 оноос", "2030 онд хүртэл"], 0),
    Q("q2", "“To diversify” is…", "“To diversify” гэдэг нь…", ["төрөлжүүлэх", "төвлөрүүлэх", "бууруулах"], 0),
    Q("q3", "“In order to” is…", "“In order to” гэдэг нь…", ["-хын тулд", "-сны улмаас", "-сан ч"], 0),
    Q("q4", "What is the name of Mongolia's long-term development policy?", "Монголын урт хугацааны хөгжлийн бодлогын нэр юу вэ?", ["Алсын хараа 2050", "Шинэ сэргэлт 1990", "Их засаг"], 0),
  ],
);

const tourismEconomy = L(
  "c1-tourism-economy",
  "Tourism as an industry",
  "Аялал жуулчлалын салбар",
  "Seasonality, eco-tourism and the visitor economy.",
  "Улирлын хамаарал, эко аялал, жуулчдын эдийн засаг.",
  20,
  [
    T(
      "Strengths and challenges",
      "Давуу ба сул тал",
      "Mongolia's tourism strengths are nature, nomadic culture and festivals such as Naadam and the Golden Eagle Festival. Challenges: улирлын хамаарал (seasonality: most visitors come in June–August), дэд бүтэц, нислэгийн өндөр үнэ (expensive flights), үйлчилгээний чанар. Words: жуулчин (tourist), аяллын компани (tour operator), жуулчны бааз (tourist ger camp), эко аялал (eco-tourism), орон нутгийн иргэд (local communities), орлого (income).",
      "Монголын аялал жуулчлалын давуу тал нь байгаль, нүүдлийн соёл, Наадам, Бүргэдийн баяр зэрэг наадам. Бэрхшээл: улирлын хамаарал (ихэнх жуулчин 6–8-р сард ирдэг), дэд бүтэц, нислэгийн өндөр үнэ, үйлчилгээний чанар. Үгс: жуулчин, аяллын компани, жуулчны бааз, эко аялал, орон нутгийн иргэд, орлого.",
    ),
    T(
      "Recommending solutions",
      "Шийдэл санал болгох",
      "Formal recommendations: … -ыг санал болгож байна (we recommend …), … -вал зохистой (it would be appropriate to …), … -х нь чухал (it is important to …), … анхаарах хэрэгтэй (attention should be paid to …). Өвлийн аялал жуулчлалыг хөгжүүлбэл улирлын хамаарлыг бууруулах боломжтой. (Developing winter tourism could reduce seasonality.)",
      "Албан зөвлөмж: … -ыг санал болгож байна, … -вал зохистой, … -х нь чухал, … анхаарах хэрэгтэй. Өвлийн аялал жуулчлалыг хөгжүүлбэл улирлын хамаарлыг бууруулах боломжтой.",
    ),
  ],
  [
    v("жуулчин", "juulchin", "tourist"),
    v("жуулчны бааз", "juulchnii baaz", "tourist ger camp"),
    v("улирлын хамаарал", "ulirliin khamaaral", "seasonality"),
    v("эко аялал", "eko ayalal", "eco-tourism"),
    v("орон нутаг", "oron nutag", "locality, local area"),
    v("үйлчилгээний чанар", "üilchilgeenii chanar", "quality of service"),
    v("зохистой", "zokhistoi", "appropriate"),
  ],
  [
    ex("Ихэнх жуулчин зуны гурван сард ирдэг.", "Ikhenkh juulchin zunii gurvan sard irdeg.", "Most tourists come in the three summer months."),
    ex("Эко аялал орон нутгийн иргэдэд орлого авчирдаг.", "Eko ayalal oron nutgiin irgeded orlogo avchirdag.", "Eco-tourism brings income to local communities."),
    ex("Үйлчилгээний чанарт анхаарах хэрэгтэй.", "Üilchilgeenii chanart ankhaarakh kheregtei.", "Attention should be paid to the quality of service."),
    ex("Өвлийн наадмыг сурталчилбал зохистой.", "Övliin naadmiig surtalchilbal zokhistoi.", "It would be appropriate to promote winter festivals."),
  ],
  [
    Q("q1", "“Seasonality” is…", "“Seasonality” гэдэг нь…", ["улирлын хамаарал", "цаг агаар", "жуулчны бааз"], 0),
    Q("q2", "When do most tourists visit Mongolia?", "Ихэнх жуулчин Монголд хэзээ ирдэг вэ?", ["June–August", "December–February", "evenly all year"], 0),
    Q("q3", "Which phrase makes a formal recommendation?", "Аль хэллэг албан зөвлөмж илэрхийлэх вэ?", ["… -вал зохистой", "… -аарай", "… -чих"], 0),
    Q("q4", "“Tourist ger camp” is…", "“Tourist ger camp” гэдэг нь…", ["жуулчны бааз", "аяллын компани", "зочид буудал"], 0),
  ],
);

const module7 = mod(
  7,
  "economy-and-development",
  ["Economy and development", "Эдийн засаг ба хөгжил"],
  ["Mining, statistics, negotiation, development policy and tourism.", "Уул уурхай, статистик, хэлэлцээ, хөгжлийн бодлого, аялал жуулчлал."],
  [mining, dataDescription, entrepreneurship, developmentDebate, tourismEconomy],
);

/* ───────────── Module 8: Classical literature ───────────── */

const secretHistory = L(
  "c1-secret-history",
  "The Secret History of the Mongols",
  "Монголын нууц товчоо",
  "The oldest Mongolian literary and historical work.",
  "Монголын хамгийн эртний уран зохиол, түүхийн бүтээл.",
  23,
  [
    T(
      "A classic text",
      "Сонгодог бүтээл",
      "Монголын нууц товчоо (The Secret History of the Mongols) was written in the thirteenth century, traditionally dated to 1240 (the Year of the Mouse). It tells the ancestry and life of Chinggis Khaan and the reign of Ögedei. The original Mongolian text survived only in Chinese characters; scholars reconstructed it, and Ц. Дамдинсүрэн published a famous modern Mongolian version in 1947. In 2004 UNESCO listed a manuscript copy in its Memory of the World register.\n\nIts opening: Чингис хааны язгуур дээр тэнгэрээс заяат төрсөн Бөртэ чоно ажээ. Гэргий нь Гуа марал ажээ. (The origin of Chinggis Khaan was the bluish-grey wolf, born with a destiny from Heaven above. His wife was the fallow doe.)",
      "Монголын нууц товчоо XIII зуунд, уламжлал ёсоор 1240 оны хулгана жилд бичигдсэн. Чингис хааны угсаа, амьдрал, Өгөдэй хааны засаглалыг өгүүлнэ. Монгол эх нь зөвхөн хятад үсгээр галиглагдан үлдсэн бөгөөд эрдэмтэд сэргээн босгосон; Ц. Дамдинсүрэн 1947 онд орчин үеийн хэлээр алдартай хөрвүүлгээ хэвлүүлсэн.\n\nЭхлэл: Чингис хааны язгуур дээр тэнгэрээс заяат төрсөн Бөртэ чоно ажээ. Гэргий нь Гуа марал ажээ.",
    ),
    T(
      "Archaic forms",
      "Хуучин хэлбэрүүд",
      "Classical narrative uses forms rare in speech: ажээ (it was, narrative past of байх), хэмээх (to say, call: = гэх), хэмээн (= гэж), буй (= байгаа), бөлгөө (it was, emphatic past), язгуур (origin), гэргий (wife, consort), заяа (destiny), зарлиг (decree), өчих (to say humbly to a superior). Recognising them is enough at C1; you do not need to use them in conversation.",
      "Сонгодог өгүүлэмжид ярианд ховор хэлбэр гардаг: ажээ (байх-ын өгүүлэх өнгөрсөн), хэмээх (= гэх), хэмээн (= гэж), буй (= байгаа), бөлгөө (онцолсон өнгөрсөн), язгуур, гэргий, заяа, зарлиг, өчих (дээд хүнд даруухан хэлэх). C1 түвшинд эдгээрийг таньж мэдэхэд хангалттай.",
    ),
  ],
  [
    v("нууц товчоо", "nuuts tovchoo", "secret history (chronicle)"),
    v("язгуур", "yazguur", "origin, root"),
    v("заяа", "zayaa", "destiny, fate"),
    v("гэргий", "gergii", "wife, consort"),
    v("ажээ", "ajee", "it was (classical narrative)"),
    v("хэмээх", "khemeekh", "to say, call (classical)"),
    v("зарлиг", "zarlig", "decree"),
    v("бөлгөө", "bölgöö", "it was (emphatic, classical)"),
  ],
  [
    ex("Тэмүжин хэмээх хүү төржээ.", "Temüjin khemeekh khüü törjee.", "A boy called Temüjin was born."),
    ex("Нууц товчоог 1240 онд бичсэн гэж үздэг.", "Nuuts tovchoog 1240 ond bichsen gej üzdeg.", "The Secret History is thought to have been written in 1240."),
    ex("Тэр тэнгэрээс заяатай хүн ажээ.", "Ter tengerees zayaatai khün ajee.", "He was a man destined by Heaven."),
    ex("Хааны зарлигийг бүгд дагажээ.", "Khaanii zarligiig bügd dagajee.", "Everyone followed the khan's decree."),
  ],
  [
    Q("q1", "In what century was the Secret History written?", "Нууц товчоо хэдэн зуунд бичигдсэн бэ?", ["13th", "17th", "20th"], 0),
    Q("q2", "хэмээх is the classical equivalent of…", "“Хэмээх” нь аль үгийн сонгодог хэлбэр вэ?", ["гэх", "байх", "явах"], 0),
    Q("q3", "Who is the ancestor in the opening line?", "Эхний мөрөнд гардаг өвөг хэн бэ?", ["Бөртэ чоно", "Бөртэ үжин", "Өгөдэй"], 0),
    Q("q4", "Who published a famous modern version in 1947?", "1947 онд орчин үеийн хувилбарыг хэн хэвлүүлсэн бэ?", ["Ц. Дамдинсүрэн", "Д. Нацагдорж", "Б. Явуухулан"], 0),
  ],
);

const natsagdorj = L(
  "c1-natsagdorj",
  "D. Natsagdorj and modern literature",
  "Д. Нацагдорж ба орчин үеийн уран зохиол",
  "“My Native Land” and the founders of modern Mongolian literature.",
  "“Миний нутаг” болон орчин үеийн монгол уран зохиолын үндэслэгчид.",
  22,
  [
    T(
      "My Native Land",
      "Миний нутаг",
      "Дашдоржийн Нацагдорж (1906–1937) is considered the founder of modern Mongolian literature. His poem Миний нутаг (My Native Land, 1933) is learned by heart by every schoolchild:\nХэнтий, Хангай, Соёны\nӨндөр сайхан нуруунууд\nХойд зүгийн чимэг болсон\nОй хөвч уулнууд\nThe poem lists the landscapes of Mongolia, each stanza ending with the refrain Энэ бол миний төрсөн нутаг / Монголын сайхан орон. Other works: the story Харанхуй хад (Dark Rocks) and the libretto Учиртай гурван толгой (Three Fateful Hills).",
      "Дашдоржийн Нацагдорж (1906–1937) орчин үеийн монгол уран зохиолыг үндэслэгч гэж тооцогддог. Түүний “Миний нутаг” (1933) шүлгийг сурагч бүр цээжээр мэднэ:\nХэнтий, Хангай, Соёны\nӨндөр сайхан нуруунууд\nХойд зүгийн чимэг болсон\nОй хөвч уулнууд\nШүлэг Монголын байгалийг дүрсэлж, бадаг бүр “Энэ бол миний төрсөн нутаг / Монголын сайхан орон” гэсэн давталтаар төгсдөг. Бусад бүтээл: “Харанхуй хад” өгүүллэг, “Учиртай гурван толгой” дуурийн зохиол.",
    ),
    T(
      "Talking about a literary work",
      "Уран зохиолын бүтээлийн тухай ярих",
      "Vocabulary for analysis: зохиолч (writer), яруу найрагч (poet), шүлэг (poem), бадаг (stanza), мөр (line), уянга (lyricism), дүр (character), сэдэв (theme), санаа (idea), уран дүрслэл (imagery), эх оронч үзэл (patriotism). Analytical sentences: Энэ шүлэгт эх орноо хайрлах сэдэв гол байр эзэлдэг. (The theme of love for the homeland is central to this poem.) Зохиолч … -ыг … -аар дүрсэлжээ. (The writer depicts … through …)",
      "Задлан шинжлэх үгс: зохиолч, яруу найрагч, шүлэг, бадаг, мөр, уянга, дүр, сэдэв, санаа, уран дүрслэл, эх оронч үзэл. Жишээ: Энэ шүлэгт эх орноо хайрлах сэдэв гол байр эзэлдэг. Зохиолч … -ыг … -аар дүрсэлжээ.",
    ),
  ],
  [
    v("яруу найрагч", "yaruu nairagch", "poet"),
    v("шүлэг", "shüleg", "poem"),
    v("бадаг", "badag", "stanza"),
    v("мөр", "mör", "line (of verse)"),
    v("сэдэв", "sedev", "theme"),
    v("уран дүрслэл", "uran dürslel", "imagery"),
    v("эх оронч", "ekh oronch", "patriotic"),
    v("цээжлэх", "tseejlekh", "to learn by heart"),
  ],
  [
    ex("Би “Миний нутаг” шүлгийг цээжээр мэднэ.", "Bi “Minii nutag” shülgiig tseejeer medne.", "I know “My Native Land” by heart."),
    ex("Шүлэг бүр бадаг дөрвөн мөртэй.", "Shüleg bür badag dörvön mörtei.", "Each stanza of the poem has four lines."),
    ex("Зохиолч эх нутгийн байгалийг уянгалаг дүрсэлжээ.", "Zokhiolch ekh nutgiin baigaliig uyangalag dürseljee.", "The writer depicted the nature of the homeland lyrically."),
    ex("Энэ бүтээлийн гол сэдэв нь эх оронч үзэл.", "Ene büteeliin gol sedev n' ekh oronch üzel.", "The main theme of this work is patriotism."),
  ],
  [
    Q("q1", "Who wrote “Миний нутаг”?", "“Миний нутаг” шүлгийг хэн бичсэн бэ?", ["Д. Нацагдорж", "Ц. Дамдинсүрэн", "Б. Ринчен"], 0),
    Q("q2", "“Stanza” is…", "“Stanza” гэдэг нь…", ["бадаг", "мөр", "сэдэв"], 0),
    Q("q3", "Which mountain ranges open the poem?", "Шүлэг аль нурууг дурдаж эхэлдэг вэ?", ["Хэнтий, Хангай, Соёны", "Алтай, Говь, Хангай", "Богд, Чингэлтэй, Сонгино"], 0),
    Q("q4", "“To learn by heart” is…", "“To learn by heart” гэдэг нь…", ["цээжлэх", "уншиж өгөх", "орчуулах"], 0),
  ],
);

const alliteration = L(
  "c1-verse-alliteration",
  "Alliteration and Mongolian verse",
  "Толгой холбоо ба монгол шүлэг",
  "How traditional Mongolian poetry rhymes at the start of the line.",
  "Монгол шүлэг мөрийн эхэнд хэрхэн холбогддог.",
  21,
  [
    T(
      "Head rhyme",
      "Толгой холбоо",
      "Unlike European poetry, which rhymes at the end of the line, traditional Mongolian verse links lines at the beginning: толгой холбоо (head rhyme, alliteration). The first sound of each line in a stanza is the same or similar:\nАлтан наран мандаж,\nАргал түлээ бэлдэж,\nАав ээж минь босоод,\nАйраг сүүгээ өргөнө.\nAlso common: сүүл холбоо (end rhyme), parallelism (зэрэгцүүлэл) where two lines repeat a structure with new words, and the number symbolism of three, seven and nine.",
      "Мөрийн төгсгөлд холбогддог европ шүлгээс ялгаатай нь монгол уламжлалт шүлэг мөрийн эхэнд холбогддог: толгой холбоо. Бадгийн мөр бүр ижил буюу ойролцоо авиагаар эхэлнэ:\nАлтан наран мандаж,\nАргал түлээ бэлдэж,\nАав ээж минь босоод,\nАйраг сүүгээ өргөнө.\nМөн сүүл холбоо, хоёр мөрөнд бүтцийг шинэ үгээр давтах зэрэгцүүлэл, гурав, долоо, есөн тооны бэлгэдэл түгээмэл.",
    ),
    T(
      "Try it yourself",
      "Өөрөө оролдоод үз",
      "Choose a letter and write four lines that begin with it. Start from nature words: Сар (moon), Салхи (wind), Сүү (milk), Сэтгэл (heart, soul). Сайхан сарны гэрэлд / Салхи зөөлөн үлээнэ / Сэтгэл минь тайвширна / Сүүн цагаан тал минь. Reading your lines aloud helps you hear the rhythm (хэм хэмжээ), usually seven or eight syllables per line.",
      "Нэг үсэг сонгоод түүгээр эхэлсэн дөрвөн мөр бич. Байгалийн үгээс эхэл: Сар, Салхи, Сүү, Сэтгэл. Сайхан сарны гэрэлд / Салхи зөөлөн үлээнэ / Сэтгэл минь тайвширна / Сүүн цагаан тал минь. Чангаар уншвал хэм хэмжээг сонсоно; мөр бүр ихэвчлэн долоо, найман үетэй.",
    ),
  ],
  [
    v("толгой холбоо", "tolgoi kholboo", "head rhyme, alliteration"),
    v("сүүл холбоо", "süül kholboo", "end rhyme"),
    v("зэрэгцүүлэл", "zeregtsüülel", "parallelism"),
    v("хэм хэмжээ", "khem khemjee", "rhythm, metre"),
    v("үе", "üe", "syllable"),
    v("бэлгэдэл", "belgedel", "symbolism"),
    v("уянгалаг", "uyangalag", "melodious, lyrical"),
  ],
  [
    ex("Монгол шүлэг толгой холбоотой байдаг.", "Mongol shüleg tolgoi kholbootoi baidag.", "Mongolian poems have head rhyme."),
    ex("Мөр бүр долоо, найман үетэй.", "Mör bür doloo, naiman üetei.", "Each line has seven or eight syllables."),
    ex("Ес гэдэг тоо бэлгэдлийн утгатай.", "Yes gedeg too belgedliin utgatai.", "The number nine has a symbolic meaning."),
    ex("Энэ дууны үг маш уянгалаг.", "Ene duunii üg mash uyangalag.", "The lyrics of this song are very melodious."),
  ],
  [
    Q("q1", "Where does traditional Mongolian verse rhyme?", "Монгол уламжлалт шүлэг хаана холбогддог вэ?", ["at the beginning of lines", "only at the end", "in the middle"], 0),
    Q("q2", "“Parallelism” is…", "“Parallelism” гэдэг нь…", ["зэрэгцүүлэл", "сүүл холбоо", "бэлгэдэл"], 0),
    Q("q3", "How many syllables does a line usually have?", "Мөр ихэвчлэн хэдэн үетэй вэ?", ["seven or eight", "two or three", "fifteen"], 0),
    Q("q4", "Which lines show head rhyme?", "Аль мөрүүд толгой холбоотой вэ?", ["Сар … / Салхи … / Сэтгэл …", "Сар … / Гэр … / Мод …", "… гэр / … мод / … тал"], 0),
  ],
);

const novelsRealism = L(
  "c1-twentieth-century-prose",
  "Twentieth-century prose",
  "XX зууны үргэлжилсэн үгийн зохиол",
  "Novels and stories by Rinchen, Lodoidamba and others; describing plot and character.",
  "Ринчен, Лодойдамба нарын роман, өгүүллэг; үйл явдал, дүрийг тайлбарлах.",
  21,
  [
    T(
      "Key works",
      "Гол бүтээлүүд",
      "Бямбын Ринчен (1905–1977), scholar and writer, wrote the historical novel Үүрийн туяа (Rays of Dawn). Чадраабалын Лодойдамба wrote Тунгалаг Тамир (The Clear Tamir), an epic of life before and after the 1921 revolution, later a famous film. Сэнгийн Эрдэнэ is loved for his short stories and novellas about countryside life. Words: роман (novel), тууж (novella), өгүүллэг (short story), үйл явдал (plot), гол дүр (main character), өгүүлэгч (narrator), зөрчил (conflict), төгсгөл (ending).",
      "Эрдэмтэн, зохиолч Бямбын Ринчен (1905–1977) “Үүрийн туяа” түүхэн роман бичсэн. Чадраабалын Лодойдамба 1921 оны хувьсгалын өмнөх, дараах амьдралыг өгүүлсэн “Тунгалаг Тамир” роман бичсэн бөгөөд хожим алдартай кино болсон. Сэнгийн Эрдэнэ хөдөөгийн амьдралын тухай өгүүллэг, туужаараа хайртай. Үгс: роман, тууж, өгүүллэг, үйл явдал, гол дүр, өгүүлэгч, зөрчил, төгсгөл.",
    ),
    T(
      "Retelling a plot",
      "Үйл явдлыг өгүүлэх",
      "Summaries use the present tense or the narrative -жээ: Гол дүр нь хөдөөнөөс хот руу нүүж ирдэг. / Гол дүр хот руу нүүжээ. Sequence: эхэндээ (at first), улмаар (subsequently), гэтэл (but then, suddenly), эцэст нь (in the end). Evaluate: Зохиолч нийгмийн зөрчлийг бодитой харуулсан. (The writer showed social conflict realistically.) Төгсгөл нь гунигтай ч итгэл төрүүлдэг. (The ending is sad but inspires hope.)",
      "Товч агуулгыг одоо цаг эсвэл -жээ нөхцөлөөр өгүүлнэ: Гол дүр нь хөдөөнөөс хот руу нүүж ирдэг. / Гол дүр хот руу нүүжээ. Дараалал: эхэндээ, улмаар, гэтэл, эцэст нь. Үнэлгээ: Зохиолч нийгмийн зөрчлийг бодитой харуулсан. Төгсгөл нь гунигтай ч итгэл төрүүлдэг.",
    ),
  ],
  [
    v("роман", "roman", "novel"),
    v("тууж", "tuuj", "novella"),
    v("өгүүллэг", "ögüülleg", "short story"),
    v("үйл явдал", "üil yavdal", "plot, events"),
    v("гол дүр", "gol dür", "main character"),
    v("өгүүлэгч", "ögüülegch", "narrator"),
    v("гэтэл", "getel", "but then, suddenly"),
    v("бодитой", "boditoi", "realistic"),
  ],
  [
    ex("“Тунгалаг Тамир” романаас алдартай кино хийсэн.", "“Tungalag Tamir” romanaas aldartai kino khiisen.", "A famous film was made from the novel “The Clear Tamir”."),
    ex("Эхэндээ бүх зүйл сайхан байв, гэтэл өвөл зуд болжээ.", "Ekhendee bükh züil saikhan baiv, getel övöl zud boljee.", "At first everything was fine, but then a zud struck in winter."),
    ex("Гол дүр нь залуу малчин бүсгүй.", "Gol dür n' zaluu malchin büsgüi.", "The main character is a young herder woman."),
    ex("Төгсгөл нь гунигтай ч итгэл төрүүлдэг.", "Tögsgöl n' gunigtai ch itgel törüüldeg.", "The ending is sad but inspires hope."),
  ],
  [
    Q("q1", "Who wrote “Тунгалаг Тамир”?", "“Тунгалаг Тамир”-ыг хэн бичсэн бэ?", ["Ч. Лодойдамба", "Д. Нацагдорж", "Ц. Дамдинсүрэн"], 0),
    Q("q2", "“Short story” is…", "“Short story” гэдэг нь…", ["өгүүллэг", "роман", "тууж"], 0),
    Q("q3", "Which word introduces a sudden turn in a plot?", "Үйл явдлын гэнэтийн эргэлтийг аль үгээр оруулах вэ?", ["гэтэл", "эхэндээ", "тиймээс"], 0),
    Q("q4", "“Main character” is…", "“Main character” гэдэг нь…", ["гол дүр", "өгүүлэгч", "зохиолч"], 0),
  ],
);

const criticalReview = L(
  "c1-book-review",
  "Writing a review",
  "Шүүмж бичих",
  "Structure and language of a book or film review.",
  "Ном, киноны шүүмжийн бүтэц, хэл.",
  22,
  [
    T(
      "Structure of a review",
      "Шүүмжийн бүтэц",
      "A Mongolian шүүмж (review) usually has: 1. танилцуулга (introduction: title, author, genre, year); 2. товч агуулга (short summary, without spoilers); 3. дүн шинжилгээ (analysis: characters, style, themes); 4. үнэлгээ (evaluation: strengths and weaknesses); 5. зөвлөмж (recommendation: who should read or watch it).",
      "Монгол шүүмж ихэвчлэн: 1. танилцуулга (нэр, зохиогч, төрөл, он); 2. товч агуулга (төгсгөлийг нь задлахгүйгээр); 3. дүн шинжилгээ (дүр, хэв маяг, сэдэв); 4. үнэлгээ (давуу, сул тал); 5. зөвлөмж (хэн унших, үзэх нь зүйтэй) гэсэн хэсэгтэй.",
    ),
    T(
      "Evaluative language",
      "Үнэлэх хэллэг",
      "Praise: гайхалтай (wonderful), сэтгэл хөдөлгөм (moving), гүн утгатай (profound), уншигчийг татахуйц (gripping), хэл найруулга нь сайхан (well written). Criticism: уйтгартай (boring), хэт урт (too long), дүрүүд нь бүдэг (characters are flat), төгсгөл нь таатай биш (the ending is unsatisfying). Balanced: Хэдийгээр эхний хэсэг удаан ч сүүлийн бүлгүүд нь сэтгэл хөдлөм. Recommend: Түүх сонирхдог хүн бүрт санал болгоё.",
      "Магтаал: гайхалтай, сэтгэл хөдөлгөм, гүн утгатай, уншигчийг татахуйц, хэл найруулга нь сайхан. Шүүмжлэл: уйтгартай, хэт урт, дүрүүд нь бүдэг, төгсгөл нь таатай биш. Тэнцвэртэй: Хэдийгээр эхний хэсэг удаан ч сүүлийн бүлгүүд нь сэтгэл хөдлөм. Зөвлөмж: Түүх сонирхдог хүн бүрт санал болгоё.",
    ),
  ],
  [
    v("шүүмж", "shüümj", "review, critique"),
    v("товч агуулга", "tovch aguulga", "summary"),
    v("дүн шинжилгээ", "dün shinjilgee", "analysis"),
    v("үнэлгээ", "ünelgee", "evaluation"),
    v("сэтгэл хөдөлгөм", "setgel khödölgöm", "moving, touching"),
    v("уйтгартай", "uitgartai", "boring"),
    v("хэл найруулга", "khel nairuulga", "style, use of language"),
    v("бүлэг", "büleg", "chapter"),
  ],
  [
    ex("Энэ роман уншигчийг эхнээс нь татдаг.", "Ene roman unshigchiig ekhnees n' tatdag.", "This novel grips the reader from the start."),
    ex("Киноны төгсгөл надад таатай санагдсангүй.", "Kinonii tögsgöl nadad taatai sanagdsangüi.", "I did not find the ending of the film satisfying."),
    ex("Зохиолчийн хэл найруулга маш баян.", "Zokhiolchiin khel nairuulga mash bayan.", "The writer's style is very rich."),
    ex("Монголын түүх сонирхдог хүн бүрт энэ номыг санал болгоё.", "Mongoliin tüükh sonirkhdog khün bürt ene nomiig sanal bolgoyo.", "I recommend this book to everyone interested in Mongolian history."),
  ],
  [
    Q("q1", "Which part of a review evaluates strengths and weaknesses?", "Шүүмжийн аль хэсэг давуу, сул талыг үнэлдэг вэ?", ["үнэлгээ", "танилцуулга", "товч агуулга"], 0),
    Q("q2", "“Boring” is…", "“Boring” гэдэг нь…", ["уйтгартай", "гүн утгатай", "сэтгэл хөдөлгөм"], 0),
    Q("q3", "“Style, use of language” is…", "“Style” гэдэг нь…", ["хэл найруулга", "бүлэг", "үйл явдал"], 0),
    Q("q4", "A summary in a review should…", "Шүүмжийн товч агуулга…", ["not give away the ending", "retell every detail", "be the longest part"], 0),
  ],
);

const module8 = mod(
  8,
  "classical-literature",
  ["Classical and modern literature", "Сонгодог ба орчин үеийн уран зохиол"],
  ["The Secret History, Natsagdorj, Mongolian verse, twentieth-century prose and writing a review.", "Нууц товчоо, Нацагдорж, монгол шүлэг, XX зууны зохиол, шүүмж бичих."],
  [secretHistory, natsagdorj, alliteration, novelsRealism, criticalReview],
);

/* ───────────── Module 9: Academic and formal writing ───────────── */

const essayStructure = L(
  "c1-essay",
  "The academic essay",
  "Эрдэм шинжилгээний эссэ",
  "Introduction, body and conclusion; paragraph structure and cohesion.",
  "Удиртгал, үндсэн хэсэг, дүгнэлт; догол мөрийн бүтэц, уялдаа холбоо.",
  23,
  [
    T(
      "Three parts",
      "Гурван хэсэг",
      "A Mongolian academic essay (эссэ) has: удиртгал (introduction: context, the question and your thesis), үндсэн хэсэг (body: several paragraphs, each with one main idea, evidence and explanation) and дүгнэлт (conclusion: summary and broader significance). Useful openings: Өнөө үед … асуудал улам бүр хурцаар тавигдаж байна. (Nowadays the issue of … is becoming ever more pressing.) Энэхүү эссэд … -ын талаар авч үзнэ. (This essay considers …)",
      "Монгол эрдэм шинжилгээний эссэ: удиртгал (нөхцөл, асуулт, үндсэн санаа), үндсэн хэсэг (хэд хэдэн догол мөр, тус бүр нэг гол санаа, нотолгоо, тайлбартай), дүгнэлт (хураангуй, өргөн утга). Хэрэгтэй эхлэл: Өнөө үед … асуудал улам бүр хурцаар тавигдаж байна. Энэхүү эссэд … -ын талаар авч үзнэ.",
    ),
    T(
      "Cohesion",
      "Уялдаа холбоо",
      "Link paragraphs with: нэгдүгээрт, хоёрдугаарт, үүнээс гадна (besides), түүнчлэн (likewise, also), нөгөөтэйгүүр (on the other hand), үүний эсрэгээр (conversely), тиймээс, иймээс (therefore), дүгнэн хэлэхэд (in conclusion). Refer back with дээрх (the above), энэхүү (this, formal), тус (the said), уг (the aforementioned): Уг судалгаанаас харахад … (As the aforementioned study shows …)",
      "Догол мөрүүдийг холбох: нэгдүгээрт, хоёрдугаарт, үүнээс гадна, түүнчлэн, нөгөөтэйгүүр, үүний эсрэгээр, тиймээс, иймээс, дүгнэн хэлэхэд. Өмнө дурдсаныг заах: дээрх, энэхүү, тус, уг: Уг судалгаанаас харахад …",
    ),
  ],
  [
    v("эссэ", "esse", "essay"),
    v("удиртгал", "udirtgal", "introduction"),
    v("үндсэн хэсэг", "ündsen kheseg", "main body"),
    v("догол мөр", "dogol mör", "paragraph"),
    v("түүнчлэн", "tüünchlen", "likewise, also"),
    v("нөгөөтэйгүүр", "nögööteigüür", "on the other hand"),
    v("уг", "ug", "the aforementioned"),
    v("энэхүү", "enekhüü", "this (formal)"),
  ],
  [
    ex("Энэхүү эссэд хотжилтын үр дагаврыг авч үзнэ.", "Enekhüü essed khotjiltiin ür dagavriig avch üzne.", "This essay considers the consequences of urbanisation."),
    ex("Түүнчлэн агаарын бохирдол эрүүл мэндэд нөлөөлдөг.", "Tüünchlen agaariin bokhirdol erüül mended nölööldög.", "Likewise, air pollution affects health."),
    ex("Уг судалгаанаас харахад залуучууд илүү их шилжин суурьшдаг.", "Ug sudalgaanaas kharakhad zaluuchuud ilüü ikh shiljin suur'shdag.", "As the aforementioned study shows, young people migrate more."),
    ex("Дүгнэн хэлэхэд, энэ асуудлыг цогцоор нь шийдэх шаардлагатай.", "Dügnen khelekhed, ene asuudliig tsogtsoor n' shiidekh shaardlagatai.", "In conclusion, this problem needs to be solved comprehensively."),
  ],
  [
    Q("q1", "“Introduction” of an essay is…", "Эссэгийн “introduction” гэдэг нь…", ["удиртгал", "дүгнэлт", "үндсэн хэсэг"], 0),
    Q("q2", "Which word means “likewise, also” in formal writing?", "Албан бичигт “likewise” гэсэн үг аль нь вэ?", ["түүнчлэн", "гэтэл", "харин"], 0),
    Q("q3", "уг судалгаа means…", "“Уг судалгаа” гэдэг нь…", ["the aforementioned study", "a new study", "every study"], 0),
    Q("q4", "Each body paragraph should have…", "Үндсэн хэсгийн догол мөр бүр…", ["one main idea with evidence", "several unrelated ideas", "only a quotation"], 0),
  ],
);

const citations = L(
  "c1-sources-citations",
  "Sources, quotations and paraphrase",
  "Эх сурвалж, иш татах, өөрийн үгээр илэрхийлэх",
  "Citing authors and avoiding plagiarism.",
  "Зохиогчоос иш татах, хулгайн бичлэгээс зайлсхийх.",
  21,
  [
    T(
      "Citing others",
      "Иш татах",
      "Introduce a source: … -ын үзэж байгаагаар (in the view of …), … -ын тэмдэглэснээр (as … notes), … -ын бичсэнчлэн (as … wrote), … -ын судалгаагаар (according to the research of …). Ц. Дамдинсүрэнгийн тэмдэглэснээр, Нууц товчоо бол түүх төдийгүй уран зохиолын дурсгал юм. (As Ts. Damdinsüren noted, the Secret History is not only history but also a literary monument.) A direct quotation goes in quotation marks: “…” гэж бичжээ.\n\nWords: иш татах (to cite), ишлэл (quotation), ном зүй (bibliography), зохиогч (author), хулгайн бичлэг, плагиат (plagiarism).",
      "Эх сурвалжийг оруулах: … -ын үзэж байгаагаар, … -ын тэмдэглэснээр, … -ын бичсэнчлэн, … -ын судалгаагаар. Ц. Дамдинсүрэнгийн тэмдэглэснээр, Нууц товчоо бол түүх төдийгүй уран зохиолын дурсгал юм. Шууд ишлэлийг хашилтад бичнэ: “…” гэж бичжээ.\n\nҮгс: иш татах, ишлэл, ном зүй, зохиогч, хулгайн бичлэг, плагиат.",
    ),
    T(
      "Paraphrasing",
      "Өөрийн үгээр илэрхийлэх",
      "To paraphrase, change the structure, not only the words. Original: Агаарын бохирдол хүүхдийн уушгины хөгжилд сөргөөр нөлөөлдөг. Paraphrase: Бохир агаар хүүхдийн уушги зөв хөгжихөд саад болдог гэж судлаачид тогтоожээ. Note төдийгүй (not only … but also): Энэ бол эдийн засгийн төдийгүй нийгмийн асуудал.",
      "Өөрийн үгээр илэрхийлэхдээ зөвхөн үг биш, бүтцийг өөрчил. Эх: Агаарын бохирдол хүүхдийн уушгины хөгжилд сөргөөр нөлөөлдөг. Хувилбар: Бохир агаар хүүхдийн уушги зөв хөгжихөд саад болдог гэж судлаачид тогтоожээ. “Төдийгүй”-г анзаар: Энэ бол эдийн засгийн төдийгүй нийгмийн асуудал.",
    ),
  ],
  [
    v("иш татах", "ish tatakh", "to cite"),
    v("ишлэл", "ishlel", "quotation"),
    v("ном зүй", "nom züi", "bibliography"),
    v("зохиогч", "zokhiogch", "author"),
    v("тэмдэглэх", "temdeglekh", "to note"),
    v("төдийгүй", "tödiigüi", "not only … but also"),
    v("хулгайн бичлэг", "khulgain bichleg", "plagiarism"),
  ],
  [
    ex("Зохиогчийн тэмдэглэснээр, энэ заншил XIII зуунаас уламжлалтай.", "Zokhiogchiin temdeglesneer, ene zanshil XIII zuunaas ulamjlaltai.", "As the author notes, this custom dates back to the thirteenth century."),
    ex("Ишлэлийг хашилтад бичээд эх сурвалжийг заана.", "Ishleliig khashiltad bicheed ekh survaljiig zaana.", "Put the quotation in quotation marks and state the source."),
    ex("Ном зүйд ашигласан бүх бүтээлийг жагсаана.", "Nom züid ashiglasan bükh büteeliig jagsaana.", "List all the works used in the bibliography."),
    ex("Энэ бол хэлний төдийгүй соёлын асуудал.", "Ene bol khelnii tödiigüi soyoliin asuudal.", "This is not only a language issue but also a cultural one."),
  ],
  [
    Q("q1", "“As … notes” is…", "“As … notes” гэдэг нь…", ["… -ын тэмдэглэснээр", "… -ын улмаас", "… -ын эсрэг"], 0),
    Q("q2", "“Bibliography” is…", "“Bibliography” гэдэг нь…", ["ном зүй", "ишлэл", "зохиогч"], 0),
    Q("q3", "A good paraphrase changes…", "Сайн хувилбар…", ["the structure as well as the words", "only one word", "nothing"], 0),
    Q("q4", "“Not only … but also” is…", "“Not only … but also” гэдэг нь…", ["төдийгүй", "түүнчлэн", "харин"], 0),
  ],
);

const officialLetter = L(
  "c1-official-letter",
  "The official letter (албан бичиг)",
  "Албан бичиг",
  "Format, standard phrases and tone of official correspondence.",
  "Албан захидлын хэлбэр, тогтсон хэллэг, өнгө аяс.",
  22,
  [
    T(
      "Format",
      "Хэлбэр",
      "An албан бичиг between organisations follows national standards: the sender's name and details (top left), date and number (огноо, дугаар), the addressee (хаяглал) in the dative, a subject line (гарчиг) such as … -ын тухай (Regarding …), the body, and the signature with position: Захирал Б. Болд. Standard openings: Танай байгууллагын … -ны өдрийн … дугаар албан бичгийг хүлээн авлаа. (We have received your letter no. … of …) Standard closing: Хүндэтгэсэн, (Respectfully,).",
      "Байгууллага хоорондын албан бичиг үндэсний стандартыг дагана: илгээгчийн нэр, хаяг (зүүн дээд), огноо, дугаар, хаяглал (өгөх оролцооны тийнээр), гарчиг (… -ын тухай), үндсэн хэсэг, албан тушаалтай гарын үсэг: Захирал Б. Болд. Тогтсон эхлэл: Танай байгууллагын … -ны өдрийн … дугаар албан бичгийг хүлээн авлаа. Тогтсон төгсгөл: Хүндэтгэсэн,",
    ),
    T(
      "Fixed formal phrases",
      "Тогтсон албан хэллэг",
      "… -ыг үүгээр мэдэгдье (we hereby inform you of …), … -ыг хүсье (we request …), … -д хамтран ажиллахыг санал болгож байна (we propose cooperation in …), … -ыг хүргүүлж байна (we are forwarding …), Хариуг … -ны дотор ирүүлнэ үү (Please reply by …). Use танай (your, organisation) and манай (our). Avoid colloquial particles such as шүү, даа, л.",
      "… -ыг үүгээр мэдэгдье, … -ыг хүсье, … -д хамтран ажиллахыг санал болгож байна, … -ыг хүргүүлж байна, Хариуг … -ны дотор ирүүлнэ үү. Танай, манай гэж хэрэглэ. “Шүү, даа, л” зэрэг ярианы сул үгээс зайлсхий.",
    ),
  ],
  [
    v("албан бичиг", "alban bichig", "official letter"),
    v("хаяглал", "khayaglal", "address, addressee line"),
    v("гарчиг", "garchig", "title, subject line"),
    v("хүргүүлэх", "khürgüülekh", "to forward, send"),
    v("мэдэгдэх", "medegdekh", "to inform"),
    v("хамтран ажиллах", "khamtran ajillakh", "to cooperate"),
    v("Хүндэтгэсэн", "Khündetgesen", "Respectfully (closing)"),
    v("танай", "tanai", "your (organisation)"),
  ],
  [
    ex("Сургалтын хөтөлбөрийг хавсралтаар хүргүүлж байна.", "Surgaltiin khötölböriig khavsraltaar khürgüülj baina.", "We are forwarding the training programme as an attachment."),
    ex("Танай байгууллагатай хамтран ажиллахыг санал болгож байна.", "Tanai baiguullagatai khamtran ajillakhiig sanal bolgoj baina.", "We propose to cooperate with your organisation."),
    ex("Хариуг энэ сарын 20-ны дотор ирүүлнэ үү.", "Khariug ene sariin 20-nii dotor irüülne üü.", "Please send your reply by the 20th of this month."),
    ex("Хурал хойшилсныг үүгээр мэдэгдье.", "Khural khoishilsniig üügeer medegdye.", "We hereby inform you that the meeting has been postponed."),
  ],
  [
    Q("q1", "How does an official letter close?", "Албан бичиг юугаар төгсдөг вэ?", ["Хүндэтгэсэн,", "Баяртай!", "Тэгээд л болоо."], 0),
    Q("q2", "“We are forwarding …” is…", "“We are forwarding …” гэдэг нь…", ["… -ыг хүргүүлж байна", "… -ыг хүлээн авлаа", "… -ыг хүсье"], 0),
    Q("q3", "Which particle should you avoid in an official letter?", "Албан бичигт аль сул үгээс зайлсхийх вэ?", ["шүү", "болон", "буюу"], 0),
    Q("q4", "A subject line “Regarding …” is…", "“Regarding …” гарчиг нь…", ["… -ын тухай", "… -ын дагуу", "… -ын төлөө"], 0),
  ],
);

const cvAndApplication = L(
  "c1-cv-application",
  "CVs, cover letters and job interviews",
  "Ажлын анкет, захидал, ярилцлага",
  "Present your experience and skills in formal Mongolian.",
  "Туршлага, ур чадвараа албан монгол хэлээр танилцуулах.",
  21,
  [
    T(
      "The CV",
      "Намтар, анкет",
      "A Mongolian CV (намтар or анкет) lists: хувийн мэдээлэл (personal details), боловсрол (education), ажлын туршлага (work experience), ур чадвар (skills), гадаад хэлний мэдлэг (foreign language skills), шагнал (awards), тодорхойлолт (references). Verbs for achievements: удирдах (to lead), хэрэгжүүлэх (to implement), нэмэгдүүлэх (to increase), зохион байгуулах (to organise), хариуцах (to be in charge of).",
      "Монгол намтар, анкетад: хувийн мэдээлэл, боловсрол, ажлын туршлага, ур чадвар, гадаад хэлний мэдлэг, шагнал, тодорхойлолт. Амжилтын үйл үгс: удирдах, хэрэгжүүлэх, нэмэгдүүлэх, зохион байгуулах, хариуцах.",
    ),
    T(
      "The interview",
      "Ярилцлага",
      "Typical questions: Өөрийгөө танилцуулна уу. Яагаад манай байгууллагыг сонгосон бэ? Таны давуу ба сул тал юу вэ? Таван жилийн дараа өөрийгөө хаана харж байна? Answer with concrete examples: Би өмнөх ажилдаа таван хүний багийг удирдаж, борлуулалтыг 20 хувиар нэмэгдүүлсэн. Admit a weakness positively: Би заримдаа хэт нарийн ширийн зүйлд анхаардаг ч үүнийгээ цаг төлөвлөлтөөр зохицуулж сурсан.",
      "Түгээмэл асуулт: Өөрийгөө танилцуулна уу. Яагаад манай байгууллагыг сонгосон бэ? Таны давуу ба сул тал юу вэ? Таван жилийн дараа өөрийгөө хаана харж байна? Тодорхой жишээгээр хариул: Би өмнөх ажилдаа таван хүний багийг удирдаж, борлуулалтыг 20 хувиар нэмэгдүүлсэн. Сул талаа эерэгээр хүлээн зөвшөөр: Би заримдаа хэт нарийн ширийн зүйлд анхаардаг ч үүнийгээ цаг төлөвлөлтөөр зохицуулж сурсан.",
    ),
  ],
  [
    v("намтар", "namtar", "CV, biography"),
    v("ажлын туршлага", "ajliin turshlaga", "work experience"),
    v("ур чадвар", "ur chadvar", "skills"),
    v("тодорхойлолт", "todorkhoilolt", "reference, recommendation"),
    v("удирдах", "udirdakh", "to lead, manage"),
    v("хариуцах", "khariutsakh", "to be in charge of"),
    v("борлуулалт", "borluulalt", "sales"),
    v("давуу тал", "davuu tal", "strength, advantage"),
  ],
  [
    ex("Би гурван жил маркетингийн хэлтсийг хариуцаж ажилласан.", "Bi gurvan jil marketingiin kheltsiig khariutsaj ajillasan.", "I was in charge of the marketing department for three years."),
    ex("Миний давуу тал бол багаар ажиллах чадвар.", "Minii davuu tal bol bagaar ajillakh chadvar.", "My strength is the ability to work in a team."),
    ex("Өмнөх ажил олгогчоос тодорхойлолт авсан.", "Ömnökh ajil olgogchoos todorkhoilolt avsan.", "I got a reference from my previous employer."),
    ex("Би англи, орос хэлийг чөлөөтэй эзэмшсэн.", "Bi angli, oros kheliig chölöötei ezemshsen.", "I speak English and Russian fluently."),
  ],
  [
    Q("q1", "“Work experience” is…", "“Work experience” гэдэг нь…", ["ажлын туршлага", "ур чадвар", "боловсрол"], 0),
    Q("q2", "“To be in charge of” is…", "“To be in charge of” гэдэг нь…", ["хариуцах", "хэрэгжүүлэх", "нэмэгдүүлэх"], 0),
    Q("q3", "What makes a strong interview answer?", "Ярилцлагын сайн хариулт юу вэ?", ["a concrete example with results", "a one-word answer", "a joke"], 0),
    Q("q4", "“Reference (letter)” is…", "“Reference” гэдэг нь…", ["тодорхойлолт", "намтар", "шагнал"], 0),
  ],
);

const summaryWriting = L(
  "c1-abstract-summary",
  "Summaries and abstracts",
  "Хураангуй бичих",
  "Condense a long text into a precise formal summary.",
  "Урт бичвэрийг нарийн албан хураангуй болгох.",
  21,
  [
    T(
      "What a хураангуй contains",
      "Хураангуйн агуулга",
      "An abstract (хураангуй) of a paper states in 150–250 words: the aim (зорилго), the method (арга зүй), the main results (гол үр дүн) and the conclusion (дүгнэлт). Typical sentences: Энэхүү судалгааны зорилго нь … -ыг тодорхойлоход оршино. (The aim of this study is to determine …) Судалгаанд … аргыг ашигласан. Судалгааны үр дүнгээс үзэхэд … Судалгааны үр дүнг … -д ашиглах боломжтой.",
      "Өгүүллийн хураангуй 150–250 үгэнд зорилго, арга зүй, гол үр дүн, дүгнэлтийг илэрхийлнэ. Тогтсон өгүүлбэр: Энэхүү судалгааны зорилго нь … -ыг тодорхойлоход оршино. Судалгаанд … аргыг ашигласан. Судалгааны үр дүнгээс үзэхэд … Судалгааны үр дүнг … -д ашиглах боломжтой.",
    ),
    T(
      "Condensing techniques",
      "Товчлох арга",
      "To shorten, turn clauses into nominal phrases (-х, -сан + noun), remove examples and repetitions, and combine sentences with -ж, -аад and -ч. Long: Судлаачид хөдөөгийн 20 сургуульд очсон. Тэд сурагчдаас асуулга авсан. Short: Судлаачид хөдөөгийн 20 сургуулийн сурагчдаас асуулга авсан. The key word оршино (lies in, consists in) is typical in definitions of aims.",
      "Товчлохдоо өгүүлбэрийг нэрлэсэн хэллэг болго (-х, -сан + нэр), жишээ, давталтыг хас, өгүүлбэрийг -ж, -аад, -ч-ээр нийлүүл. Урт: Судлаачид хөдөөгийн 20 сургуульд очсон. Тэд сурагчдаас асуулга авсан. Товч: Судлаачид хөдөөгийн 20 сургуулийн сурагчдаас асуулга авсан. “Оршино” гэдэг үг зорилгыг тодорхойлоход түгээмэл.",
    ),
  ],
  [
    v("хураангуй", "khuraangui", "abstract, summary"),
    v("зорилго", "zorilgo", "aim, purpose"),
    v("оршино", "orshino", "lies in, consists in"),
    v("асуулга", "asuulga", "questionnaire, survey"),
    v("товчлох", "tovchlokh", "to shorten, abbreviate"),
    v("түлхүүр үг", "tülkhüür üg", "keyword"),
    v("өгүүлэл", "ögüülel", "article, paper"),
  ],
  [
    ex("Энэхүү судалгааны зорилго нь хотын залуучуудын унших дадлыг тодорхойлоход оршино.", "Enekhüü sudalgaanii zorilgo n' khotiin zaluuchuudiin unshikh dadliig todorkhoilokhod orshino.", "The aim of this study is to determine the reading habits of urban young people."),
    ex("Судалгаанд 300 оюутнаас асуулга авсан.", "Sudalgaand 300 oyuutnaas asuulga avsan.", "In the study 300 students were surveyed."),
    ex("Өгүүллийн төгсгөлд түлхүүр үгсийг бичнэ.", "Ögüülliin tögsgöld tülkhüür ügsiig bichne.", "Keywords are written at the end of the article."),
    ex("Хураангуй 250 үгээс хэтрэхгүй байх ёстой.", "Khuraangui 250 ügees khetrekhgüi baikh yostoi.", "An abstract must not exceed 250 words."),
  ],
  [
    Q("q1", "Which does an abstract NOT need?", "Хураангуйд аль нь шаардлагагүй вэ?", ["long examples", "the aim", "the main results"], 0),
    Q("q2", "Complete: Судалгааны зорилго нь … -ыг тодорхойлоход ___.", "Нөхөж бич: Судалгааны зорилго нь … -ыг тодорхойлоход ___.", ["оршино", "ирнэ", "байлаа"], 0),
    Q("q3", "“Keyword” is…", "“Keyword” гэдэг нь…", ["түлхүүр үг", "гарчиг", "ишлэл"], 0),
    Q("q4", "A good way to shorten two sentences is to…", "Хоёр өгүүлбэрийг товчлох сайн арга…", ["combine them with a converb or nominal phrase", "add more examples", "repeat the subject"], 0),
  ],
);

const module9 = mod(
  9,
  "academic-and-formal-writing",
  ["Academic and formal writing", "Эрдэм шинжилгээний ба албан бичиг"],
  ["Essays, citation, official letters, CVs and interviews, and abstracts.", "Эссэ, иш татах, албан бичиг, анкет, ярилцлага, хураангуй."],
  [essayStructure, citations, officialLetter, cvAndApplication, summaryWriting],
);

/* ───────────── Module 10: Review and assessment ───────────── */

const reviewGrammar = L(
  "c1-review-grammar",
  "Grammar review: nominal and passive structures",
  "Дүрмийн давтлага: нэрлэсэн ба үйлдэгдэх бүтэц",
  "Consolidate the dense formal grammar of C1.",
  "C1-ийн албан дүрмийг бататгах.",
  22,
  [
    T(
      "What you have learned",
      "Юу сурсан бэ",
      "1. Clauses as nouns: -х нь, -сан нь, -ж буй нь; явдал, асуудал, байдал. 2. Abstract nouns: -л, -лт, -мж, -лага. 3. Passive -гд- and causative -уул-, and chains like хэрэгжих → хэрэгжүүлэх → хэрэгжүүлэгдэх. 4. Written past -в and reported -жээ. 5. Classical forms: ажээ, хэмээх, буй.\n\nCheck yourself: can you turn Бид хэлээ хамгаалах ёстой into a formal noun phrase? → Хэлээ хамгаалах явдал бидний үүрэг.",
      "1. Өгүүлбэрийг нэр болгох: -х нь, -сан нь, -ж буй нь; явдал, асуудал, байдал. 2. Хийсвэр нэр: -л, -лт, -мж, -лага. 3. Үйлдэгдэх -гд-, үйлдүүлэх -уул-, хэрэгжих → хэрэгжүүлэх → хэрэгжүүлэгдэх гинж. 4. Бичгийн өнгөрсөн -в, дамжуулсан -жээ. 5. Сонгодог хэлбэр: ажээ, хэмээх, буй.\n\nӨөрийгөө шалга: “Бид хэлээ хамгаалах ёстой”-г албан нэрлэсэн хэллэг болго. → Хэлээ хамгаалах явдал бидний үүрэг.",
    ),
    T(
      "Transformation practice",
      "Хувиргах дасгал",
      "Rewrite in formal style: 1. Үнэ өсөөд байгаа нь хүмүүсийг санаа зовоож байна. → Үнийн өсөлт иргэдийн санааг зовоож байна. 2. Засгийн газар төслийг хэрэгжүүлсэн. → Төсөл Засгийн газраас хэрэгжүүлэгдсэн / Төслийг Засгийн газар хэрэгжүүлэв. 3. Тэр ирээгүй, бүгд гайхсан. → Түүнийг ирээгүй нь бүгдийг гайхшруулсан.",
      "Албан хэв маягаар дахин бич: 1. Үнэ өсөөд байгаа нь хүмүүсийг санаа зовоож байна. → Үнийн өсөлт иргэдийн санааг зовоож байна. 2. Засгийн газар төслийг хэрэгжүүлсэн. → Төслийг Засгийн газар хэрэгжүүлэв. 3. Тэр ирээгүй, бүгд гайхсан. → Түүнийг ирээгүй нь бүгдийг гайхшруулсан.",
    ),
  ],
  [
    v("давтлага", "davtlaga", "review, revision"),
    v("бататгах", "batatgakh", "to consolidate"),
    v("хувиргах", "khuvirgakh", "to transform"),
    v("өсөлт", "ösölt", "growth, rise"),
    v("гайхшруулах", "gaikhshruulakh", "to surprise"),
    v("хэв маяг", "khev mayag", "style"),
  ],
  [
    ex("Үнийн өсөлт иргэдийн санааг зовоож байна.", "Üniin ösölt irgediin sanaag zovooj baina.", "The rise in prices is worrying citizens."),
    ex("Түүнийг ирээгүй нь бүгдийг гайхшруулсан.", "Tüüniig ireegüi n' bügdiig gaikhshruulsan.", "The fact that he did not come surprised everyone."),
    ex("Хууль 2023 онд батлагдав.", "Khuuli 2023 ond batlagdav.", "The law was passed in 2023."),
    ex("Хэлээ хамгаалах явдал бидний үүрэг.", "Khelee khamgaalakh yavdal bidnii üüreg.", "Protecting our language is our duty."),
  ],
  [
    Q("q1", "The noun from өсөх (to grow) is…", "“Өсөх”-өөс үүсэх нэр…", ["өсөлт", "өсгөх", "өссөн"], 0),
    Q("q2", "Which is the passive of хэрэгжүүлэх?", "“Хэрэгжүүлэх”-ийн үйлдэгдэх хэв аль нь вэ?", ["хэрэгжүүлэгдэх", "хэрэгжих", "хэрэглэх"], 0),
    Q("q3", "What does -в at the end of a sentence suggest?", "Өгүүлбэрийн төгсгөлийн -в юуг илтгэх вэ?", ["formal written past", "a question", "a wish"], 0),
    Q("q4", "Complete: Түүнийг ирээгүй ___ бүгдийг гайхшруулсан.", "Нөхөж бич: Түүнийг ирээгүй ___ бүгдийг гайхшруулсан.", ["нь", "бол", "ч"], 0),
  ],
);

const reviewArgument = L(
  "c1-review-argument",
  "Grammar review: argument, concession and certainty",
  "Дүрмийн давтлага: үндэслэл, буулт, итгэл",
  "Revise the tools of nuanced argument.",
  "Нарийн үндэслэлийн хэрэгслийг давтах.",
  22,
  [
    T(
      "The toolbox",
      "Хэрэгслийн хайрцаг",
      "Concession: хэдийгээр … ч, -сан ч гэсэн, -тал(аа). Cause and result: -сны улмаас, -сны ачаар, -снаас үүдэн, иймд. Certainty: гарцаагүй, … нь тодорхой, … магадлал өндөр, бололтой, магадгүй, -ж болзошгүй, эсэх нь эргэлзээтэй. Obligation: -х ёстой, -х үүрэгтэй, -х шаардлагатай, -вал зохино. Structure: нэг талаас … нөгөө талаас, нэгдүгээрт, үүнээс гадна, дүгнэж хэлэхэд. Purpose: -хын тулд, -х зорилготой.",
      "Буулт: хэдийгээр … ч, -сан ч гэсэн, -тал(аа). Шалтгаан, үр дүн: -сны улмаас, -сны ачаар, -снаас үүдэн, иймд. Итгэл: гарцаагүй, … нь тодорхой, … магадлал өндөр, бололтой, магадгүй, -ж болзошгүй, эсэх нь эргэлзээтэй. Үүрэг: -х ёстой, -х үүрэгтэй, -х шаардлагатай, -вал зохино. Бүтэц: нэг талаас … нөгөө талаас, нэгдүгээрт, үүнээс гадна, дүгнэж хэлэхэд. Зорилго: -хын тулд, -х зорилготой.",
    ),
    T(
      "Speaking task",
      "Ярианы даалгавар",
      "Speak for two minutes on one topic using at least one tool from each group: 1. Should the traditional script replace Cyrillic? 2. Is mining good for Mongolia? 3. Should social media be regulated? Record yourself, then check: did you state a thesis, give two reasons, address a counter-argument with хэдийгээр … ч, hedge at least one claim, and conclude?",
      "Нэг сэдвээр хоёр минут ярьж, бүлэг бүрээс дор хаяж нэг хэрэгсэл хэрэглэ: 1. Монгол бичиг кириллийг орлох ёстой юу? 2. Уул уурхай Монголд ашигтай юу? 3. Олон нийтийн сүлжээг зохицуулах хэрэгтэй юу? Өөрийгөө бичиж аваад шалга: үндсэн санаа, хоёр үндэслэл, “хэдийгээр … ч”-ээр эсрэг санаа, болгоомжтой дүгнэлт, төгсгөл байсан уу?",
    ),
  ],
  [
    v("хэрэгсэл", "kheregsel", "tool"),
    v("даалгавар", "daalgavar", "task, assignment"),
    v("зохицуулах", "zokhitsuulakh", "to regulate"),
    v("орлох", "orlokh", "to replace"),
    v("үндэслэл", "ündeslel", "argument, grounds"),
    v("эсрэг санаа", "esreg sanaa", "counter-argument"),
  ],
  [
    ex("Хэдийгээр уул уурхай ашигтай ч байгальд хор хөнөөлтэй.", "Khediigeer uul uurkhai ashigtai ch baigal'd khor khönööltei.", "Although mining is profitable, it is harmful to nature."),
    ex("Зохицуулалт байхгүйн улмаас хуурамч мэдээ тархаж байна.", "Zokhitsuulalt baikhgüin ulmaas khuuramch medee tarkhaj baina.", "Because there is no regulation, fake news is spreading."),
    ex("Энэ бодлого амжилттай болох эсэх нь эргэлзээтэй.", "Ene bodlogo amjilttai bolokh esekh n' ergelzeetei.", "It is doubtful whether this policy will succeed."),
    ex("Хүүхдүүд хоёр бичгийг сурах нь зүйтэй.", "Khüükhdüüd khoyor bichgiig surakh n' züitei.", "It is right for children to learn both scripts."),
  ],
  [
    Q("q1", "Which pair expresses concession?", "Аль хос буултыг илэрхийлэх вэ?", ["хэдийгээр … ч", "нэгдүгээрт … хоёрдугаарт", "-хын тулд"], 0),
    Q("q2", "Which is a positive cause (“thanks to”)?", "Аль нь эерэг шалтгаан вэ?", ["-сны ачаар", "-сны улмаас", "-ж болзошгүй"], 0),
    Q("q3", "Which shows the weakest certainty?", "Аль нь хамгийн сул итгэлийг илэрхийлэх вэ?", ["эсэх нь эргэлзээтэй", "гарцаагүй", "нь тодорхой"], 0),
    Q("q4", "Which phrase concludes?", "Аль хэллэг дүгнэлт хийх вэ?", ["дүгнэж хэлэхэд", "үүнээс гадна", "нөгөө талаас"], 0),
  ],
);

const reviewVocabulary = L(
  "c1-review-vocabulary",
  "Vocabulary review by topic",
  "Сэдвийн үгсийн давтлага",
  "Law, science, media, economy and literature words side by side.",
  "Хууль, шинжлэх ухаан, хэвлэл, эдийн засаг, уран зохиолын үгс.",
  20,
  [
    T(
      "Topic families",
      "Сэдвийн бүлгүүд",
      "Law: Үндсэн хууль, заалт, эрх, үүрэг, шүүх, гэрээ, маргаан. Science: таамаглал, туршилт, өгөгдөл, дүгнэлт, дээж. Media: эх сурвалж, сэтгүүлч, хараат бус, няцаах. Economy: орд, олборлох, хөрөнгө оруулалт, хувь, дахин, төрөлжүүлэх. Literature: шүлэг, бадаг, толгой холбоо, роман, гол дүр, шүүмж. Belief and values: шүтлэг, цээр, ёс зүй, нэр төр.\n\nTip: group words by the suffix that formed them (-лт, -гч, -лага): хамгаалалт, сэтгүүлч, шаардлага. This helps you guess new words.",
      "Хууль: Үндсэн хууль, заалт, эрх, үүрэг, шүүх, гэрээ, маргаан. Шинжлэх ухаан: таамаглал, туршилт, өгөгдөл, дүгнэлт, дээж. Хэвлэл: эх сурвалж, сэтгүүлч, хараат бус, няцаах. Эдийн засаг: орд, олборлох, хөрөнгө оруулалт, хувь, дахин, төрөлжүүлэх. Уран зохиол: шүлэг, бадаг, толгой холбоо, роман, гол дүр, шүүмж. Шүтлэг, үнэт зүйл: шүтлэг, цээр, ёс зүй, нэр төр.\n\nЗөвлөгөө: үгсийг үүсгэсэн дагавраар нь бүлэглэ (-лт, -гч, -лага): хамгаалалт, сэтгүүлч, шаардлага. Энэ нь шинэ үгийг таахад тусална.",
    ),
    T(
      "C1 proverbs",
      "C1 түвшний зүйр цэцэн үг",
      "Ухаантай хүн зөвлөгөөнд, ус намагт (A wise person is found in council, water in the marsh). Эрдэм сурахад эцэс байхгүй (There is no end to learning). Үг олдвол сав олдохгүй (Words are easy to find, but not the vessel to keep them: be careful what you say). Сурсан эрдэм биеийн чимэг (Learning is an ornament of the body). Use proverbs sparingly in formal speech; one apt proverb at the end of a speech is admired.",
      "Ухаантай хүн зөвлөгөөнд, ус намагт. Эрдэм сурахад эцэс байхгүй. Үг олдвол сав олдохгүй. Сурсан эрдэм биеийн чимэг. Албан үгэнд зүйр цэцэн үгийг хэмнэлттэй хэрэглэ; үгийн төгсгөлд тохирсон нэг зүйр үг хэлбэл үнэлэгдэнэ.",
    ),
  ],
  [
    v("зүйр цэцэн үг", "züir tsetsen üg", "proverb"),
    v("эрдэм", "erdem", "learning, knowledge"),
    v("чимэг", "chimeg", "ornament"),
    v("зөвлөгөө", "zövlögöö", "advice, counsel"),
    v("дагавар", "dagavar", "suffix"),
    v("таах", "taakh", "to guess"),
  ],
  [
    ex("Эрдэм сурахад эцэс байхгүй гэдэг.", "Erdem surakhad etses baikhgüi gedeg.", "They say there is no end to learning."),
    ex("Сурсан эрдэм биеийн чимэг.", "Sursan erdem biyeiin chimeg.", "Learning is an ornament of the body."),
    ex("Шинэ үгийн дагаврыг нь харж утгыг нь таасан.", "Shine ügiin dagavriig n' kharj utgiig n' taasan.", "I guessed the meaning of the new word from its suffix."),
    ex("Ухаантай хүн зөвлөгөөнд, ус намагт.", "Ukhaantai khün zövlögöönd, us namagt.", "A wise person is found in council, water in the marsh."),
  ],
  [
    Q("q1", "Which word belongs to law?", "Аль үг хуулийн сэдэвт хамаарах вэ?", ["заалт", "бадаг", "дээж"], 0),
    Q("q2", "Which word belongs to literature?", "Аль үг уран зохиолд хамаарах вэ?", ["бадаг", "орд", "өгөгдөл"], 0),
    Q("q3", "“Эрдэм сурахад эцэс байхгүй” means…", "“Эрдэм сурахад эцэс байхгүй” гэдэг нь…", ["There is no end to learning.", "Learning is useless.", "Learn quickly."], 0),
    Q("q4", "The suffix -гч in сэтгүүлч / судлаач marks…", "-гч, -ч дагавар юуг заадаг вэ?", ["a person who does something", "a place", "a past action"], 0),
  ],
);

const reviewWriting = L(
  "c1-review-writing",
  "Writing task: a formal opinion essay",
  "Бичгийн даалгавар: албан үзэл бодлын эссэ",
  "Plan and write a 300-word essay with a model answer.",
  "300 үгтэй эссэ төлөвлөж бичих, загвар хариулт.",
  25,
  [
    T(
      "The task",
      "Даалгавар",
      "Write about 300 words: Улаанбаатарын төвлөрлийг сааруулахын тулд юу хийх хэрэгтэй вэ? (What should be done to reduce the over-concentration of Ulaanbaatar?) Plan: introduction with context and thesis; two body paragraphs, each with a reason and evidence (figures, examples); a paragraph that addresses a counter-argument; a conclusion with a recommendation. Use at least three nominal phrases, two hedges, one concession and one quotation or reference.",
      "300 орчим үгтэй бич: Улаанбаатарын төвлөрлийг сааруулахын тулд юу хийх хэрэгтэй вэ? Төлөвлөгөө: нөхцөл, үндсэн санаатай удиртгал; тус бүр үндэслэл, нотолгоотой (тоо, жишээ) хоёр догол мөр; эсрэг санааг хөндсөн догол мөр; зөвлөмжтэй дүгнэлт. Дор хаяж гурван нэрлэсэн хэллэг, хоёр болгоомжтой дүгнэлт, нэг буулт, нэг ишлэл хэрэглэ.",
    ),
    T(
      "Model opening and closing",
      "Загвар эхлэл, төгсгөл",
      "Opening: Өнөө үед нийслэлд улсын хүн амын тал орчим нь төвлөрсөн нь замын түгжрэл, агаарын бохирдол, дэд бүтцийн ачааллыг улам бүр хурцатгаж байна. Энэхүү эссэд төвлөрлийг сааруулах гурван арга замыг авч үзнэ.\nClosing: Дүгнэн хэлэхэд, бүсчилсэн хөгжлийн бодлогыг тууштай хэрэгжүүлэхгүйгээр нийслэлийн асуудлыг шийдэх боломжгүй бололтой. Иймд орон нутагт ажлын байр бий болгох явдлыг нэн тэргүүнд тавих нь зүйтэй.",
      "Эхлэл: Өнөө үед нийслэлд улсын хүн амын тал орчим нь төвлөрсөн нь замын түгжрэл, агаарын бохирдол, дэд бүтцийн ачааллыг улам бүр хурцатгаж байна. Энэхүү эссэд төвлөрлийг сааруулах гурван арга замыг авч үзнэ.\nТөгсгөл: Дүгнэн хэлэхэд, бүсчилсэн хөгжлийн бодлогыг тууштай хэрэгжүүлэхгүйгээр нийслэлийн асуудлыг шийдэх боломжгүй бололтой. Иймд орон нутагт ажлын байр бий болгох явдлыг нэн тэргүүнд тавих нь зүйтэй.",
    ),
    N(
      "If you study with a teacher, ask them to mark your essay for structure, accuracy of suffixes and register.",
      "Багштай суралцдаг бол эссэгээ бүтэц, дагаврын зөв хэрэглээ, хэв маягаар нь үнэлүүлээрэй.",
    ),
  ],
  [
    v("төвлөрөл", "tövlöröl", "concentration, centralisation"),
    v("сааруулах", "saaruulakh", "to reduce, weaken"),
    v("түгжрэл", "tügjrel", "traffic jam"),
    v("нэн тэргүүнд", "nen tergüünd", "as a top priority"),
    v("тууштай", "tuushtai", "consistently, steadfastly"),
    v("зүйтэй", "züitei", "right, advisable"),
  ],
  [
    ex("Нийслэлийн төвлөрлийг сааруулах шаардлагатай.", "Niisleliin tövlörliig saaruulakh shaardlagatai.", "It is necessary to reduce the over-concentration of the capital."),
    ex("Замын түгжрэл жил ирэх тусам нэмэгдэж байна.", "Zamiin tügjrel jil irekh tusam nemegdej baina.", "Traffic jams are increasing year by year."),
    ex("Энэ асуудлыг нэн тэргүүнд шийдэх нь зүйтэй.", "Ene asuudliig nen tergüünd shiidekh n' züitei.", "It is advisable to solve this problem as a top priority."),
    ex("Бодлогыг тууштай хэрэгжүүлэх хэрэгтэй.", "Bodlogiig tuushtai kheregjüülekh kheregtei.", "The policy must be implemented consistently."),
  ],
  [
    Q("q1", "What should the conclusion of the essay contain?", "Эссэгийн дүгнэлтэд юу байх ёстой вэ?", ["a summary and a recommendation", "a new unrelated topic", "only a proverb"], 0),
    Q("q2", "“As a top priority” is…", "“As a top priority” гэдэг нь…", ["нэн тэргүүнд", "эцэст нь", "дараа нь"], 0),
    Q("q3", "Which sentence is hedged?", "Аль өгүүлбэр болгоомжтой вэ?", ["… шийдэх боломжгүй бололтой.", "… шийдэх боломжгүй.", "… гарцаагүй шийдэгдэнэ."], 0),
    Q("q4", "“To reduce, weaken” is…", "“To reduce” гэдэг нь…", ["сааруулах", "нэмэгдүүлэх", "хэрэгжүүлэх"], 0),
  ],
);

const finalAssessment = L(
  "c1-assessment",
  "C1 final assessment",
  "C1 түвшний эцсийн шалгалт",
  "Twelve questions covering the whole C1 course.",
  "C1 хөтөлбөрийн бүх агуулгыг хамарсан 12 асуулт.",
  25,
  [
    T(
      "How to use this assessment",
      "Шалгалтын тухай",
      "This quiz covers the whole C1 course: register and nominalisation, academic and legal language, hedging, concession, media and rhetoric, economic description, classical and modern literature and formal writing. Aim for at least 10 correct answers out of 12. If you miss a question, go back to the module named in the explanation.",
      "Энэ шалгалт C1 хөтөлбөрийн бүх сэдвийг хамарна: хэв маяг, нэршүүлэлт, шинжлэх ухаан ба хуулийн хэл, магадлал, буулт, хэвлэл ба уран илтгэх, эдийн засгийн тайлбар, сонгодог ба орчин үеийн уран зохиол, албан бичиг. 12-оос дор хаяж 10 зөв хариулахыг зорь. Алдсан асуултынхаа тайлбарт заасан бүлгийг дахин үз.",
    ),
  ],
  [
    v("шалгалт", "shalgalt", "exam, test"),
    v("үнэлгээ", "ünelgee", "assessment"),
    v("тэнцэх", "tentsekh", "to pass"),
    v("амжилт", "amjilt", "success"),
    v("гэрчилгээ", "gerchilgee", "certificate"),
  ],
  [
    ex("Монгол хэл сурах нь амаргүй ч сонирхолтой.", "Mongol khel surakh n' amargüi ch sonirkholtoi.", "Learning Mongolian is not easy but interesting."),
    ex("Тэр ирэхгүй бололтой.", "Ter irekhgüi bololtoi.", "It seems he won't come."),
    ex("Хэдийгээр хэцүү ч бид дуусгасан.", "Khediigeer khetsüü ch bid duusgasan.", "Although it was hard, we finished."),
    ex("Амжилт хүсье!", "Amjilt khüsye!", "Good luck!"),
  ],
  [
    Q("q1", "Formal equivalent of “яагаад гэвэл”:", "“Яагаад гэвэл”-ийн албан хэлбэр:", ["учир нь", "тэгээд", "бас"], 0, "Module 1: register.", "1-р бүлэг: хэв маяг."),
    Q("q2", "“The fact that he did not come surprised everyone.”", "“Тэр ирээгүй ___ бүгдийг гайхшруулсан.”", ["нь", "бол", "руу"], 0, "Module 1: clauses as subjects take нь.", "1-р бүлэг: нэр болсон өгүүлбэр “нь” авна."),
    Q("q3", "Academic definition pattern:", "Шинжлэх ухааны тодорхойлолтын загвар:", ["X гэдэг нь Y юм", "X бол Y шүү", "X гээд Y"], 0, "Module 2: definitions.", "2-р бүлэг: тодорхойлолт."),
    Q("q4", "Passive of шинжлэх:", "“Шинжлэх”-ийн үйлдэгдэх хэв:", ["шинжлэгдэх", "шинжлүүлэх", "шинжилцэх"], 0, "Module 2: -гд- marks the passive.", "2-р бүлэг: -гд- үйлдэгдэх хэв."),
    Q("q5", "“In the event that …” in a contract:", "Гэрээнд “in the event that”:", ["-сан тохиолдолд", "-сны ачаар", "-хын тулд"], 0, "Module 3: legal conditions.", "3-р бүлэг: хуулийн нөхцөл."),
    Q("q6", "Which word warns of a negative possibility?", "Сөрөг магадлалыг аль үг сануулах вэ?", ["болзошгүй", "гарцаагүй", "тодорхой"], 0, "Module 4: hedging.", "4-р бүлэг: магадлал."),
    Q("q7", "“Although he is young, he is responsible.”", "“___ тэр залуу ч хариуцлагатай.”", ["Хэдийгээр", "Учир нь", "Иймд"], 0, "Module 5: concession.", "5-р бүлэг: буулт."),
    Q("q8", "Which is a rhetorical question?", "Аль нь уран илтгэлийн асуулт вэ?", ["Энэ бидний үүрэг биш гэж үү?", "Цаг хэд болж байна?", "Та хаанаас ирсэн бэ?"], 0, "Module 6: persuasion.", "6-р бүлэг: ятгах."),
    Q("q9", "“Exports doubled.”", "“Exports doubled”:", ["Экспорт хоёр дахин өссөн.", "Экспорт хоёр хувиар өссөн.", "Экспорт хоёрт хүрсэн."], 0, "Module 7: multiples use дахин.", "7-р бүлэг: дахин."),
    Q("q10", "Traditional Mongolian verse rhymes…", "Монгол уламжлалт шүлэг…", ["at the beginning of lines", "only at the end of lines", "never"], 0, "Module 8: толгой холбоо.", "8-р бүлэг: толгой холбоо."),
    Q("q11", "The closing of an official letter:", "Албан бичгийн төгсгөл:", ["Хүндэтгэсэн,", "Баяртай, найз минь!", "За за"], 0, "Module 9: official letters.", "9-р бүлэг: албан бичиг."),
    Q("q12", "The aim of an abstract “lies in …”:", "Хураангуйд зорилго нь … -д ___:", ["оршино", "ирнэ", "явна"], 0, "Module 9: abstracts.", "9-р бүлэг: хураангуй."),
  ],
);

const module10 = mod(
  10,
  "c1-review-and-assessment",
  ["C1 review and assessment", "C1 давтлага, шалгалт"],
  ["Review of C1 grammar, argument and vocabulary, a writing task and the final assessment.", "C1 дүрэм, үндэслэл, үгсийн давтлага, бичгийн даалгавар, эцсийн шалгалт."],
  [reviewGrammar, reviewArgument, reviewVocabulary, reviewWriting, finalAssessment],
);

export const mongolianC1Part2: Module[] = [module6, module7, module8, module9, module10];
