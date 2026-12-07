import type { Lesson, LessonBlock, Module, QuizQuestion, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — C1 (Advanced), modules 1–5.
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

/* ───────────── Module 1: Language and identity ───────────── */

const languageAndNation = L(
  "c1-language-and-nation",
  "Language and national identity",
  "Хэл ба үндэсний онцлог",
  "Discuss the role of the mother tongue, language policy and identity.",
  "Эх хэл, хэлний бодлого, үндэсний онцлогийн тухай ярилцах.",
  22,
  [
    T(
      "Talking about language itself",
      "Хэлний тухай ярих үгс",
      "At C1 you talk not only in Mongolian but about Mongolian. Key words: эх хэл (mother tongue), төрөлх хэл (native language), албан ёсны хэл (official language), хэлний бодлого (language policy), үндэсний онцлог (national character, identity), өв соёл (heritage), хэлний цэвэр байдал (purity of the language). The Law on the Mongolian Language (Монгол хэлний тухай хууль, 2015) makes Mongolian the state language and requires official documents to be written in it.\n\nUseful verbs: хамгаалах (to protect), хадгалан үлдээх (to preserve), хөгжүүлэх (to develop), сулрах (to weaken), алдагдах (to be lost), шингээх (to absorb, assimilate).",
      "C1 түвшинд та монголоор ярихаас гадна монгол хэлний тухай ярина. Гол үгс: эх хэл, төрөлх хэл, албан ёсны хэл, хэлний бодлого, үндэсний онцлог, өв соёл, хэлний цэвэр байдал. 2015 онд батлагдсан “Монгол хэлний тухай хууль” монгол хэлийг төрийн хэл гэж тогтоож, албан бичгийг монгол хэлээр хөтлөхийг шаарддаг.\n\nҮйл үгс: хамгаалах, хадгалан үлдээх, хөгжүүлэх, сулрах, алдагдах, шингээх.",
    ),
    T(
      "Abstract nouns with -лт, -л, -мж",
      "Хийсвэр нэр: -лт, -л, -мж",
      "Formal Mongolian turns verbs into abstract nouns. -лт/-лт is the most productive: хөгжих (to develop) → хөгжил (development), хамгаалах → хамгаалалт (protection), алдагдах → алдагдал (loss), өөрчлөх → өөрчлөлт (change). -мж builds results or qualities: боломж (possibility, from болох), шаардлага comes from шаардах with -лага (requirement). Learning the verb together with its noun doubles your formal vocabulary: Хэлний хамгаалалт бол төрийн үүрэг. (Protecting the language is the duty of the state.)",
      "Албан хэлэнд үйл үгийг хийсвэр нэр болгодог. -л, -лт хамгийн өргөн: хөгжих → хөгжил, хамгаалах → хамгаалалт, алдагдах → алдагдал, өөрчлөх → өөрчлөлт. -мж, -лага дагавар үр дүн, шинжийг заана: болох → боломж, шаардах → шаардлага. Үйл үгийг нэртэй нь хамт цээжлэх нь албан үгсийн санг хоёр дахин нэмнэ: Хэлний хамгаалалт бол төрийн үүрэг.",
    ),
    N(
      "Mongolians are proud of their language; in discussion, phrases like эх хэлээ хайрлах (to cherish one's mother tongue) carry real emotional weight.",
      "“Эх хэлээ хайрлах” гэх мэт хэллэг монголчуудын хувьд сэтгэлийн гүн утгатай.",
    ),
  ],
  [
    v("эх хэл", "ekh khel", "mother tongue"),
    v("төрийн хэл", "töriin khel", "state language"),
    v("хэлний бодлого", "khelnii bodlogo", "language policy"),
    v("үндэсний онцлог", "ündesnii ontslog", "national identity, character"),
    v("хадгалан үлдээх", "khadgalan üldeekh", "to preserve"),
    v("хамгаалалт", "khamgaalalt", "protection"),
    v("алдагдал", "aldagdal", "loss"),
    v("шингээх", "shingeekh", "to absorb, assimilate"),
  ],
  [
    ex("Эх хэлээ хадгалан үлдээх нь үндэсний онцлогоо хадгалах явдал юм.", "Ekh khelee khadgalan üldeekh n' ündesnii ontslogoo khadgalakh yavdal yum.", "Preserving one's mother tongue means preserving one's national identity."),
    ex("Монгол хэл бол Монгол Улсын төрийн хэл.", "Mongol khel bol Mongol Ulsiin töriin khel.", "Mongolian is the state language of Mongolia."),
    ex("Хэлний бодлого боловсролын салбартай нягт холбоотой.", "Khelnii bodlogo bolovsroliin salbartai nyagt kholbootoi.", "Language policy is closely linked to education."),
    ex("Гадаад үгийг хэт их шингээх нь хэлийг сулруулна гэж зарим хүн үздэг.", "Gadaad ügiig khet ikh shingeekh n' kheliig sulruulna gej zarim khün üzdeg.", "Some people think that absorbing too many foreign words weakens the language."),
  ],
  [
    Q("q1", "What is the noun from хөгжих (to develop)?", "“Хөгжих” үйл үгээс ямар нэр үүсэх вэ?", ["хөгжил", "хөгжүүлэх", "хөгжлийн"], 0),
    Q("q2", "Which phrase means “state language”?", "“State language” гэсэн хэллэг аль нь вэ?", ["эх хэл", "төрийн хэл", "гадаад хэл"], 1),
    Q("q3", "“To preserve” in a formal text is…", "Албан бичвэрт “to preserve” гэдэг нь…", ["хадгалан үлдээх", "алдагдах", "сулрах"], 0),
    Q("q4", "Which noun means “loss”?", "“Loss” гэсэн нэр аль нь вэ?", ["өөрчлөлт", "алдагдал", "боломж"], 1),
  ],
);

const registerShift = L(
  "c1-register-shift",
  "Literary, formal and colloquial Mongolian",
  "Утга зохиолын, албан ба ярианы хэл",
  "Recognise register and move between written and spoken styles.",
  "Хэлний хэв маягийг таньж, бичгийн ба ярианы хэлний хооронд шилжих.",
  21,
  [
    T(
      "Three registers",
      "Гурван хэв маяг",
      "Mongolian has a clear gap between written and spoken style. The colloquial style shortens endings and uses particles: Явчихъя! (Let's just go!), Ирчихсэн үү? (Has he come already?), Мэдэхгүй ээ. The formal written style prefers full forms and nominalised phrases: Хуралдааныг хойшлуулах шийдвэр гаргав. (A decision was made to postpone the meeting.) The literary style, in novels and speeches, adds imagery, older words and parallel structures.\n\nTypical swaps: юм (spoken) → зүйл (written, thing); бас (also) → мөн; тэгээд (and then) → улмаар, үүний дараа; яагаад гэвэл (because) → учир нь; гэхдээ (but) → гэвч, хэдий ч.",
      "Монгол хэлэнд бичгийн ба ярианы хэв маягийн ялгаа тод. Ярианы хэлэнд нөхцөлийг товчилж, сул үг их хэрэглэнэ: Явчихъя! Ирчихсэн үү? Мэдэхгүй ээ. Албан бичгийн хэлэнд бүтэн хэлбэр, нэршсэн хэллэг давамгайлна: Хуралдааныг хойшлуулах шийдвэр гаргав. Уран зохиолын хэлэнд дүрслэл, хуучин үг, зэрэгцээ бүтэц нэмэгдэнэ.\n\nСолих жишээ: юм → зүйл; бас → мөн; тэгээд → улмаар, үүний дараа; яагаад гэвэл → учир нь; гэхдээ → гэвч, хэдий ч.",
    ),
    T(
      "The past in -в for written narration",
      "Бичгийн хэлний -в нөхцөл",
      "News reports and formal minutes often close a sentence with the past -в (-ав, -ов, -эв, -өв): Ерөнхий сайд айлчлалаа дуусгав. (The Prime Minister completed his visit.) In speech the same idea is usually -сан or -лаа: Ерөнхий сайд айлчлалаа дуусгалаа. Recognising -в tells you that a text is written, impersonal and finished. Do not overuse it in conversation; it sounds like reading the news aloud.",
      "Мэдээ, хурлын тэмдэглэлд өгүүлбэрийг ихэвчлэн өнгөрсөн цагийн -в (-ав, -ов, -эв, -өв) нөхцөлөөр төгсгөнө: Ерөнхий сайд айлчлалаа дуусгав. Ярианд үүнийг -сан, -лаа-гаар хэлнэ: айлчлалаа дуусгалаа. -в нөхцөл бичвэр албан, хөндлөнгийн болохыг заана. Ярианд хэт хэрэглэвэл мэдээ уншиж байгаа мэт сонсогдоно.",
    ),
  ],
  [
    v("хэв маяг", "khev mayag", "style, register"),
    v("ярианы хэл", "yarianii khel", "spoken language"),
    v("бичгийн хэл", "bichgiin khel", "written language"),
    v("утга зохиол", "utga zokhiol", "literature"),
    v("учир нь", "uchir n'", "because (formal)"),
    v("хэдий ч", "khedii ch", "however, although"),
    v("улмаар", "ulmaar", "subsequently, and then (formal)"),
    v("зүйл", "züil", "thing, matter (formal)"),
  ],
  [
    ex("Тэгээд бид гэртээ харьсан. → Үүний дараа бид гэртээ буцав.", "Tegeed bid gertee khar'san. → Üünii daraa bid gertee butsav.", "And then we went home. → After that we returned home."),
    ex("Хурал хойшлогдов, учир нь сайд ирж амжаагүй.", "Khural khoishlogdov, uchir n' said irj amjaagüi.", "The meeting was postponed because the minister did not arrive in time."),
    ex("Хэдий ч энэ асуудал шийдэгдээгүй хэвээр байна.", "Khedii ch ene asuudal shiidegdeegüi kheveer baina.", "However, this issue remains unresolved."),
    ex("Чи ирчихсэн үү? Ирчихлээ, ирчихлээ!", "Chi irchikhsen üü? Irchikhlee, irchikhlee!", "Have you got here already? Yes, I'm here, I'm here!"),
  ],
  [
    Q("q1", "Which is the formal equivalent of “яагаад гэвэл”?", "“Яагаад гэвэл”-ийн албан хэлбэр аль нь вэ?", ["учир нь", "тэгээд", "бас"], 0),
    Q("q2", "“Айлчлалаа дуусгав” is typical of…", "“Айлчлалаа дуусгав” аль хэв маягт түгээмэл вэ?", ["casual speech", "news and formal writing", "poetry only"], 1),
    Q("q3", "Which word is colloquial?", "Аль нь ярианы хэлбэр вэ?", ["явчихъя", "улмаар", "хэдий ч"], 0),
    Q("q4", "The formal written word for “thing” is…", "“Юм”-ыг албан бичигт ямар үгээр солих вэ?", ["зүйл", "бас", "мөн"], 0),
  ],
);

const loanwords = L(
  "c1-loanwords",
  "Loanwords and new terms",
  "Гадаад үг ба шинэ нэр томьёо",
  "Russian, English and Tibetan loans, and how new terms are coined.",
  "Орос, англи, төвд үгийн зээллэг, шинэ нэр томьёо бүтээх арга.",
  20,
  [
    T(
      "Layers of borrowing",
      "Зээллэгийн давхарга",
      "Mongolian has borrowed in waves. From Sanskrit and Tibetan through Buddhism: ном (book, teaching), лам (lama), хийд (monastery), сүм (temple), эрдэм (learning). From Chinese through trade: цай (tea), луу (dragon), лааз (tin can). From Russian in the twentieth century: машин, автобус, институт, компьютер, телевиз, үйлдвэр is native, but завод and цех are Russian. From English since 1990: интернэт, менежер, бизнес, маркетинг, онлайн.\n\nLoans follow vowel harmony when they take endings: автобусаар (by bus), компьютерт (on the computer), интернэтээр (over the internet).",
      "Монгол хэл үе үеийн давлагаагаар үг зээлсэн. Бурхны шашнаар санскрит, төвдөөс: ном, лам, хийд, сүм, эрдэм. Худалдаагаар хятадаас: цай, луу, лааз. XX зуунд оросоос: машин, автобус, институт, завод, цех. 1990 оноос англиас: интернэт, менежер, бизнес, маркетинг, онлайн.\n\nЗээлсэн үг нөхцөл авахдаа эгшгийн зохицлыг дагана: автобусаар, компьютерт, интернэтээр.",
    ),
    T(
      "Coining Mongolian terms",
      "Монгол нэр томьёо бүтээх",
      "The State Language Council (Төрийн хэлний зөвлөл) and terminology committees propose native words for new ideas. Successful examples: утас (phone, literally “thread, wire”), гар утас (mobile phone, “hand phone”), цахим (electronic, from цахилгаан), цахим шуудан (e-mail), хиймэл оюун ухаан (artificial intelligence), сүлжээ (network). Some coinings compete with loans: компьютер is still more common than тооны машин. In formal writing, prefer the official Mongolian term when one exists.",
      "Төрийн хэлний зөвлөл, нэр томьёоны комисс шинэ ойлголтод монгол үг санал болгодог. Амжилттай жишээ: утас, гар утас, цахим, цахим шуудан, хиймэл оюун ухаан, сүлжээ. Зарим нь гадаад үгтэй өрсөлддөг: “компьютер” нь “тооны машин”-аас түгээмэл хэвээр. Албан бичигт монгол нэр томьёо байвал түүнийг илүүд үз.",
    ),
  ],
  [
    v("зээлсэн үг", "zeelsen üg", "loanword"),
    v("нэр томьёо", "ner tom'yoo", "term, terminology"),
    v("цахим", "tsakhim", "electronic, digital"),
    v("цахим шуудан", "tsakhim shuudan", "e-mail"),
    v("хиймэл оюун ухаан", "khiimel oyuun ukhaan", "artificial intelligence"),
    v("сүлжээ", "süljee", "network"),
    v("үг бүтээх", "üg büteekh", "to coin a word"),
    v("зөвлөл", "zövlöl", "council"),
  ],
  [
    ex("Энэ үг орос хэлнээс орж ирсэн.", "Ene üg oros khelnees orj irsen.", "This word came from Russian."),
    ex("Цахим шуудангаар хариу илгээнэ үү.", "Tsakhim shuudangaar khariu ilgeene üü.", "Please send your reply by e-mail."),
    ex("Хиймэл оюун ухаан олон салбарыг өөрчилж байна.", "Khiimel oyuun ukhaan olon salbariig öörchilj baina.", "Artificial intelligence is changing many sectors."),
    ex("Албан бичигт монгол нэр томьёог илүүд үздэг.", "Alban bichigt mongol ner tom'yoog ilüüd üzdeg.", "In official writing the Mongolian term is preferred."),
  ],
  [
    Q("q1", "Which word came into Mongolian through Buddhism?", "Аль үг бурхны шашнаар орж ирсэн бэ?", ["ном", "машин", "интернэт"], 0),
    Q("q2", "“E-mail” in official Mongolian is…", "Албан ёсоор “e-mail” гэдгийг юу гэх вэ?", ["цахим шуудан", "гар утас", "сүлжээ"], 0),
    Q("q3", "Choose the correct form: “by bus”.", "“By bus” зөв хэлбэрийг сонго.", ["автобусээр", "автобусаар", "автобусоор"], 1),
    Q("q4", "Which word is a 1990s English loan?", "Аль нь 1990-ээд оноос англиас орсон үг вэ?", ["цай", "менежер", "хийд"], 1),
  ],
);

const scriptsDebate = L(
  "c1-scripts-debate",
  "Cyrillic and the traditional script",
  "Кирилл ба монгол бичиг",
  "Follow and join the debate about Mongolia's two scripts.",
  "Монголын хоёр бичгийн тухай мэтгэлцээнд оролцох.",
  21,
  [
    T(
      "Two scripts, one language",
      "Нэг хэл, хоёр бичиг",
      "Mongolia has written in Cyrillic since the 1940s, while the traditional vertical script (монгол бичиг, худам монгол бичиг) remained in use in Inner Mongolia. Under the National Programme for the Mongolian Script, the state has planned to use both scripts in official documents from 2025. Words for the debate: босоо бичиг (vertical script), үсэг (letter), цагаан толгой (alphabet), галиглах (to transliterate), хос бичиг (dual script), шилжих (to switch over).\n\nArguments heard: монгол бичиг бол өв соёлын үнэт зүйл (the script is a treasure of our heritage); кирилл үсэг дуудлагад ойр (Cyrillic is closer to pronunciation); хоёуланг нь эзэмших нь давуу тал (mastering both is an advantage).",
      "Монгол Улс 1940-өөд оноос кирилл үсгээр бичиж ирсэн бол уламжлалт босоо монгол бичиг Өвөр Монголд хэрэглэгдсээр байна. Үндэсний хөтөлбөрийн дагуу 2025 оноос албан бичигт хоёр бичгийг зэрэг хэрэглэхээр төлөвлөсөн. Мэтгэлцээний үгс: босоо бичиг, үсэг, цагаан толгой, галиглах, хос бичиг, шилжих.\n\nСонсогддог үндэслэлүүд: монгол бичиг бол өв соёлын үнэт зүйл; кирилл үсэг дуудлагад ойр; хоёуланг нь эзэмших нь давуу тал.",
    ),
    T(
      "Weighing arguments: нэг талаас … нөгөө талаас",
      "Үндэслэлийг жинлэх",
      "To present both sides use нэг талаас … нөгөө талаас (on the one hand … on the other). To concede a point: Энэ нь үнэн боловч … (That is true, but …), Зөвшөөрч байна, гэхдээ … To state your own view formally: Миний бодлоор …, Миний үзэж байгаагаар … (As I see it …), Би … гэдэгтэй санал нийлэхгүй байна (I do not agree that …).",
      "Хоёр талыг харуулахдаа “нэг талаас … нөгөө талаас” хэрэглэнэ. Санал хүлээн зөвшөөрөхдөө: Энэ нь үнэн боловч …, Зөвшөөрч байна, гэхдээ … Өөрийн байр суурийг албан хэлбэрээр: Миний бодлоор …, Миний үзэж байгаагаар …, Би … гэдэгтэй санал нийлэхгүй байна.",
    ),
  ],
  [
    v("монгол бичиг", "mongol bichig", "traditional Mongolian script"),
    v("кирилл үсэг", "kirill üseg", "Cyrillic letters"),
    v("цагаан толгой", "tsagaan tolgoi", "alphabet"),
    v("галиглах", "galiglakh", "to transliterate"),
    v("хос бичиг", "khos bichig", "dual script"),
    v("нэг талаас", "neg talaas", "on the one hand"),
    v("нөгөө талаас", "nögöö talaas", "on the other hand"),
    v("санал нийлэх", "sanal niilekh", "to agree"),
  ],
  [
    ex("Нэг талаас кирилл үсэг хялбар, нөгөө талаас монгол бичиг бол бидний өв.", "Neg talaas kirill üseg khyalbar, nögöö talaas mongol bichig bol bidnii öv.", "On the one hand Cyrillic is easy; on the other, the Mongolian script is our heritage."),
    ex("Миний үзэж байгаагаар хүүхдүүд хоёр бичгийг хоёуланг нь сурах ёстой.", "Minii üzej baigaagaar khüükhdüüd khoyor bichgiig khoyuulang n' surakh yostoi.", "As I see it, children should learn both scripts."),
    ex("Энэ нь үнэн боловч шилжилт их зардалтай.", "Ene n' ünen bolovch shiljilt ikh zardaltai.", "That is true, but the transition is expensive."),
    ex("Нэрээ латинаар галиглаж бичнэ үү.", "Neree latinaar galiglaj bichne üü.", "Please write your name transliterated into Latin letters."),
  ],
  [
    Q("q1", "Which phrase introduces the other side of an argument?", "Үндэслэлийн нөгөө талыг аль хэллэгээр оруулах вэ?", ["нөгөө талаас", "учир нь", "эцэст нь"], 0),
    Q("q2", "“To transliterate” is…", "“To transliterate” гэдэг нь…", ["галиглах", "орчуулах", "шилжих"], 0),
    Q("q3", "Which is a formal way to disagree?", "Албан хэлбэрээр санал зөрөхийг аль нь илэрхийлэх вэ?", ["Би … гэдэгтэй санал нийлэхгүй байна.", "Ойлголоо.", "Тийм шүү."], 0),
    Q("q4", "Where has the traditional script stayed in everyday use?", "Уламжлалт монгол бичиг хаана өдөр тутам хэрэглэгдсээр байна вэ?", ["Inner Mongolia", "Buryatia only", "Nowhere"], 0),
  ],
);

const nominalisation = L(
  "c1-nominalisation",
  "Complex nominal phrases",
  "Нийлмэл нэрлэсэн хэллэг",
  "Pack ideas into dense formal phrases with -х нь, -сан нь and явдал.",
  "-х нь, -сан нь, явдал ашиглан санааг нягт албан хэллэгт багтаах.",
  23,
  [
    T(
      "Clauses as subjects",
      "Өгүүлбэр өгүүлэгдэхүүн болох нь",
      "Formal Mongolian turns whole clauses into nouns with participles plus нь: Монгол хэл сурах нь амаргүй. (Learning Mongolian is not easy.) Тэр ирээгүй нь гайхалтай. (It is surprising that he did not come.) -х нь looks at an action in general or in the future; -сан нь at a completed fact; -ж буй нь at something ongoing: Үнэ өсөж буй нь иргэдийг түгшээж байна. (The fact that prices are rising worries citizens.)",
      "Албан хэлэнд бүхэл өгүүлбэрийг үйлт нэр ба “нь”-ээр нэр болгоно: Монгол хэл сурах нь амаргүй. Тэр ирээгүй нь гайхалтай. -х нь ерөнхий, ирээдүйн үйлдэл; -сан нь болсон баримт; -ж буй нь үргэлжилж буй үйлийг заана: Үнэ өсөж буй нь иргэдийг түгшээж байна.",
    ),
    T(
      "явдал, асуудал, байдал",
      "явдал, асуудал, байдал",
      "Three nouns wrap clauses in formal style. явдал (the act, the fact): Хүүхдийн эрхийг хамгаалах явдал бол нийгмийн үүрэг. асуудал (the issue): Агаарын бохирдлын асуудал. байдал (the state, situation): Эдийн засгийн байдал хүндэрсэн. With case endings these phrases fill any slot: Хэлээ хамгаалах явдлыг дэмжинэ. (We support protecting the language.) Too many of them make writing heavy, so at C1 you also learn to unpack them in speech.",
      "Албан хэлэнд гурван нэр өгүүлбэрийг ороож өгнө. явдал: Хүүхдийн эрхийг хамгаалах явдал бол нийгмийн үүрэг. асуудал: Агаарын бохирдлын асуудал. байдал: Эдийн засгийн байдал хүндэрсэн. Тийн ялгал залгаж хаана ч хэрэглэж болно: Хэлээ хамгаалах явдлыг дэмжинэ. Хэт олон хэрэглэвэл бичвэр хүндэрнэ, тиймээс ярианд задлан хэлж сур.",
    ),
  ],
  [
    v("явдал", "yavdal", "the act, the fact (formal)"),
    v("асуудал", "asuudal", "issue, problem"),
    v("байдал", "baidal", "situation, state"),
    v("түгшээх", "tügsheekh", "to worry, alarm"),
    v("дэмжих", "demjikh", "to support"),
    v("нийгмийн үүрэг", "niigmiin üüreg", "social duty"),
    v("хүндрэх", "khündrekh", "to become difficult"),
  ],
  [
    ex("Монгол хэл сурах нь амаргүй ч сонирхолтой.", "Mongol khel surakh n' amargüi ch sonirkholtoi.", "Learning Mongolian is not easy but it is interesting."),
    ex("Тэр хурлаас эрт гарсан нь бүгдийг гайхшруулсан.", "Ter khurlaas ert garsan n' bügdiig gaikhshruulsan.", "The fact that he left the meeting early surprised everyone."),
    ex("Байгалиа хамгаалах явдал хүн бүрийн үүрэг.", "Baigalia khamgaalakh yavdal khün büriin üüreg.", "Protecting nature is everyone's duty."),
    ex("Эдийн засгийн байдал сүүлийн жилд хүндэрсэн.", "Ediin zasgiin baidal süüliin jild khündersen.", "The economic situation has become difficult in the last year."),
  ],
  [
    Q("q1", "Which form presents a completed fact as a subject?", "Болсон баримтыг өгүүлэгдэхүүн болгох хэлбэр аль нь вэ?", ["-сан нь", "-х нь", "-ж буй нь"], 0),
    Q("q2", "Complete: Монгол хэл сурах ___ амаргүй.", "Нөхөж бич: Монгол хэл сурах ___ амаргүй.", ["нь", "нээ", "руу"], 0),
    Q("q3", "Which noun means “situation, state”?", "“Situation” гэсэн нэр аль нь вэ?", ["явдал", "байдал", "асуудал"], 1),
    Q("q4", "“We support protecting the language” uses…", "“Хэлээ хамгаалах ___ дэмжинэ.” Зөв хэлбэр?", ["явдлыг", "явдал", "явдлаас"], 0),
  ],
);

const module1 = mod(
  1,
  "language-and-identity",
  ["Language and identity", "Хэл ба өвөрмөц байдал"],
  ["Language policy, register, loanwords, the script debate and dense nominal phrases.", "Хэлний бодлого, хэв маяг, гадаад үг, бичгийн мэтгэлцээн, нийлмэл нэрлэсэн хэллэг."],
  [languageAndNation, registerShift, loanwords, scriptsDebate, nominalisation],
);

/* ───────────── Module 2: Science and technology ───────────── */

const definitions = L(
  "c1-definitions",
  "Defining and classifying",
  "Тодорхойлох ба ангилах",
  "The language of definitions, categories and academic explanation.",
  "Тодорхойлолт, ангилал, шинжлэх ухааны тайлбарын хэл.",
  21,
  [
    T(
      "… гэдэг нь … юм",
      "… гэдэг нь … юм",
      "The standard academic definition is X гэдэг нь Y юм (X is Y): Экосистем гэдэг нь амьд организм ба тэдний орчны харилцан үйлчлэлийн нэгдэл юм. Variants: X нь Y-г хэлнэ (X refers to Y), X-ийг Y гэж нэрлэдэг (X is called Y). To classify: … хэд хэдэн төрөлд хуваагддаг (is divided into several types), … бүрэлдэхүүн хэсгээс тогтдог (consists of components), … -д хамаардаг (belongs to).",
      "Шинжлэх ухааны тодорхойлолтын үндсэн хэлбэр нь “X гэдэг нь Y юм”: Экосистем гэдэг нь амьд организм ба тэдний орчны харилцан үйлчлэлийн нэгдэл юм. Бусад хэлбэр: X нь Y-г хэлнэ; X-ийг Y гэж нэрлэдэг. Ангилахдаа: хэд хэдэн төрөлд хуваагддаг; бүрэлдэхүүн хэсгээс тогтдог; -д хамаардаг.",
    ),
    T(
      "Academic connectors",
      "Шинжлэх ухааны холбоос үгс",
      "Explanations need precise links: жишээлбэл (for example), тухайлбал (namely, in particular), өөрөөр хэлбэл (in other words), үүний үр дүнд (as a result of this), иймд (therefore), харин (whereas). Тухайлбал is very common in formal texts and introduces a specific case: Олон төрлийн эрчим хүч бий, тухайлбал нар, салхи, усны эрчим хүч.",
      "Тайлбарт нарийн холбоос хэрэгтэй: жишээлбэл, тухайлбал, өөрөөр хэлбэл, үүний үр дүнд, иймд, харин. “Тухайлбал” албан бичвэрт маш түгээмэл бөгөөд тодорхой жишээг оруулна: Олон төрлийн эрчим хүч бий, тухайлбал нар, салхи, усны эрчим хүч.",
    ),
  ],
  [
    v("тодорхойлолт", "todorkhoilolt", "definition"),
    v("ангилал", "angilal", "classification"),
    v("хуваагдах", "khuvaagdakh", "to be divided"),
    v("бүрэлдэхүүн", "büreldekhüün", "composition, components"),
    v("тухайлбал", "tukhailbal", "namely, in particular"),
    v("өөрөөр хэлбэл", "ööröör khelbel", "in other words"),
    v("иймд", "iimd", "therefore"),
    v("хамаарах", "khamaarakh", "to belong to, relate to"),
  ],
  [
    ex("Уур амьсгал гэдэг нь тухайн нутгийн олон жилийн цаг агаарын горим юм.", "Uur am'sgal gedeg n' tukhain nutgiin olon jiliin tsag agaariin gorim yum.", "Climate is the long-term weather pattern of a given area."),
    ex("Хөрсийг хэд хэдэн төрөлд хуваадаг.", "Khörsiig khed kheden töröld khuvaadag.", "Soil is divided into several types."),
    ex("Сэргээгдэх эрчим хүч, тухайлбал нарны эрчим хүч хурдан хөгжиж байна.", "Sergeegdekh erchim khüch, tukhailbal narnii erchim khüch khurdan khögjij baina.", "Renewable energy, in particular solar energy, is developing quickly."),
    ex("Өөрөөр хэлбэл, энэ арга илүү үр ашигтай.", "Ööröör khelbel, ene arga ilüü ür ashigtai.", "In other words, this method is more efficient."),
  ],
  [
    Q("q1", "Complete the definition: Экосистем ___ … юм.", "Тодорхойлолтыг нөхөж бич: Экосистем ___ … юм.", ["гэдэг нь", "гэвэл", "гэж байна"], 0),
    Q("q2", "Which connector means “in other words”?", "“In other words” аль нь вэ?", ["тухайлбал", "өөрөөр хэлбэл", "иймд"], 1),
    Q("q3", "“Is divided into several types” is…", "“Is divided into several types” гэдэг нь…", ["хэд хэдэн төрөлд хуваагддаг", "хэд хэдэн хэсэгтэй болсон", "олон төрөл бий болно"], 0),
    Q("q4", "Which word introduces a specific example in formal text?", "Албан бичвэрт тодорхой жишээг аль үгээр оруулах вэ?", ["тухайлбал", "гэхдээ", "тэгээд"], 0),
  ],
);

const researchProcess = L(
  "c1-research-process",
  "Describing research",
  "Судалгааг тайлбарлах",
  "Hypotheses, methods, results and conclusions in Mongolian.",
  "Таамаглал, арга зүй, үр дүн, дүгнэлтийг монголоор илэрхийлэх.",
  22,
  [
    T(
      "The vocabulary of a study",
      "Судалгааны үгс",
      "судалгаа (research, study), судлаач (researcher), таамаглал (hypothesis), арга зүй (methodology), туршилт (experiment), түүвэр (sample), өгөгдөл (data), үр дүн (result), дүгнэлт (conclusion), нотлох (to prove), батлах (to confirm), үгүйсгэх (to refute).\n\nResearch reports use the impersonal passive and plural forms: Судалгаанд 500 оролцогч хамрагдсан. (500 participants took part in the study.) Өгөгдлийг тусгай программаар боловсруулсан. (The data were processed with special software.)",
      "Судалгаа, судлаач, таамаглал, арга зүй, туршилт, түүвэр, өгөгдөл, үр дүн, дүгнэлт, нотлох, батлах, үгүйсгэх.\n\nСудалгааны тайланд хувь хүнгүй, үйлдэгдэх хэв давамгайлна: Судалгаанд 500 оролцогч хамрагдсан. Өгөгдлийг тусгай программаар боловсруулсан.",
    ),
    T(
      "Cautious claims",
      "Болгоомжтой дүгнэлт",
      "Scientists avoid absolute statements. Use: … гэж үзэх үндэслэлтэй (there are grounds to think that …), … байх магадлалтай (it is likely that …), … харагдаж байна (it appears that …), … гэдгийг харуулж байна (shows that …). Compare a strong and a careful claim: Энэ эм ханиадыг эмчилнэ. → Энэ эм ханиадын шинж тэмдгийг бууруулах магадлалтай.",
      "Эрдэмтэд туйлын дүгнэлтээс зайлсхийдэг. Хэрэглэх хэллэг: … гэж үзэх үндэслэлтэй; … байх магадлалтай; … харагдаж байна; … гэдгийг харуулж байна. Харьцуул: Энэ эм ханиадыг эмчилнэ. → Энэ эм ханиадын шинж тэмдгийг бууруулах магадлалтай.",
    ),
  ],
  [
    v("судлаач", "sudlaach", "researcher"),
    v("таамаглал", "taamaglal", "hypothesis"),
    v("арга зүй", "arga züi", "methodology"),
    v("туршилт", "turshilt", "experiment"),
    v("өгөгдөл", "ögögdöl", "data"),
    v("дүгнэлт", "dügnelt", "conclusion"),
    v("үгүйсгэх", "ügüisgekh", "to refute, deny"),
    v("магадлалтай", "magadlaltai", "likely, probable"),
  ],
  [
    ex("Судлаачид шинэ таамаглал дэвшүүлжээ.", "Sudlaachid shine taamaglal devshüüljee.", "The researchers have put forward a new hypothesis."),
    ex("Туршилтын үр дүн таамаглалыг баталсан.", "Turshiltiin ür dün taamaglaliig batalsan.", "The results of the experiment confirmed the hypothesis."),
    ex("Өгөгдлөөс харахад хотын агаарын чанар сайжирч байна.", "Ögögdlöös kharakhad khotiin agaariin chanar saijirch baina.", "Judging from the data, the city's air quality is improving."),
    ex("Энэ нь цаг уурын өөрчлөлттэй холбоотой байх магадлалтай.", "Ene n' tsag uuriin öörchlölttei kholbootoi baikh magadlaltai.", "This is likely to be connected with climate change."),
  ],
  [
    Q("q1", "“Hypothesis” is…", "“Hypothesis” гэдэг нь…", ["таамаглал", "дүгнэлт", "туршилт"], 0),
    Q("q2", "Which phrase makes a cautious claim?", "Аль хэллэг болгоомжтой дүгнэлт илэрхийлэх вэ?", ["… байх магадлалтай", "… нь гарцаагүй", "… нь үнэмлэхүй"], 0),
    Q("q3", "“To refute” is…", "“To refute” гэдэг нь…", ["батлах", "үгүйсгэх", "нотлох"], 1),
    Q("q4", "“500 participants took part in the study”: which verb?", "“Судалгаанд 500 оролцогч ___.”", ["хамрагдсан", "хамгаалсан", "хамаарсан"], 0),
  ],
);

const digitalLife = L(
  "c1-digital-life",
  "Digital society",
  "Цахим нийгэм",
  "E-government, social media, privacy and cyber security.",
  "Цахим засаглал, олон нийтийн сүлжээ, хувийн нууц, кибер аюулгүй байдал.",
  20,
  [
    T(
      "E-Mongolia and online life",
      "И-Монголиа ба цахим амьдрал",
      "Mongolia's e-government platform E-Mongolia lets citizens obtain hundreds of public services online: лавлагаа авах (to get a certificate), өргөдөл гаргах (to submit an application), төлбөр төлөх. Vocabulary: цахим засаглал (e-government), цахим үйлчилгээ (online service), олон нийтийн сүлжээ (social media), хэрэглэгч (user), нууц үг (password), хувийн мэдээлэл (personal data), кибер халдлага (cyber attack), хуурамч мэдээ (fake news).",
      "“И-Монголиа” цахим засаглалын систем иргэдэд олон зуун төрийн үйлчилгээг онлайнаар авах боломж олгодог: лавлагаа авах, өргөдөл гаргах, төлбөр төлөх. Үгс: цахим засаглал, цахим үйлчилгээ, олон нийтийн сүлжээ, хэрэглэгч, нууц үг, хувийн мэдээлэл, кибер халдлага, хуурамч мэдээ.",
    ),
    T(
      "Warnings and advice",
      "Сэрэмжлүүлэг ба зөвлөмж",
      "Official advice uses the imperative-like -х хэрэгтэй (it is necessary), -хгүй байх (to not do), and the formal prohibition -хыг хориглоно. Хувийн мэдээллээ бусдад дамжуулахгүй байх. (Do not pass your personal data to others.) Нууц үгээ тогтмол солих хэрэгтэй. Сэжигтэй холбоос дээр дарахаас зайлсхий. (Avoid clicking suspicious links.) The verb зайлсхийх takes -аас: аюулаас зайлсхийх.",
      "Албан зөвлөмжид -х хэрэгтэй, -хгүй байх, -хыг хориглоно хэлбэр хэрэглэнэ: Хувийн мэдээллээ бусдад дамжуулахгүй байх. Нууц үгээ тогтмол солих хэрэгтэй. Сэжигтэй холбоос дээр дарахаас зайлсхий. “Зайлсхийх” үйл -аас нөхцөл шаардана: аюулаас зайлсхийх.",
    ),
  ],
  [
    v("цахим засаглал", "tsakhim zasaglal", "e-government"),
    v("олон нийтийн сүлжээ", "olon niitiin süljee", "social media"),
    v("хэрэглэгч", "khereglegch", "user"),
    v("хувийн мэдээлэл", "khuviin medeelel", "personal data"),
    v("хуурамч мэдээ", "khuuramch medee", "fake news"),
    v("халдлага", "khaldlaga", "attack"),
    v("зайлсхийх", "zailskhiikh", "to avoid"),
    v("лавлагаа", "lavlagaa", "official certificate, reference"),
  ],
  [
    ex("Би оршин суугаа газрын лавлагааг цахимаар авсан.", "Bi orshin suugaa gazriin lavlagaag tsakhimaar avsan.", "I got my residence certificate online."),
    ex("Олон нийтийн сүлжээгээр хуурамч мэдээ хурдан тархдаг.", "Olon niitiin süljeegeer khuuramch medee khurdan tarkhdag.", "Fake news spreads quickly on social media."),
    ex("Нууц үгээ хэнд ч бүү хэл.", "Nuuts ügee khend ch büü khel.", "Don't tell your password to anyone."),
    ex("Сэжигтэй холбоос дээр дарахаас зайлсхийх хэрэгтэй.", "Sejigtei kholboos deer darakhaas zailskhiikh kheregtei.", "You should avoid clicking suspicious links."),
  ],
  [
    Q("q1", "“Personal data” is…", "“Personal data” гэдэг нь…", ["хувийн мэдээлэл", "хуурамч мэдээ", "нууц үг"], 0),
    Q("q2", "зайлсхийх takes which case?", "“Зайлсхийх” ямар тийн ялгал шаардах вэ?", ["-аас (ablative)", "-ыг (accusative)", "-д (dative)"], 0),
    Q("q3", "“Fake news” is…", "“Fake news” гэдэг нь…", ["хуурамч мэдээ", "шуурхай мэдээ", "албан мэдээ"], 0),
    Q("q4", "Which form is an official prohibition?", "Албан хоригийг аль хэлбэр илэрхийлэх вэ?", ["-хыг хориглоно", "-х хэрэгтэй", "-аарай"], 0),
  ],
);

const space = L(
  "c1-science-history",
  "Mongolia and science",
  "Монгол ба шинжлэх ухаан",
  "Dinosaurs, astronomy and Mongolian scientists; reading a popular-science text.",
  "Үлэг гүрвэл, одон орон, монгол эрдэмтэд; шинжлэх ухааны алдартай бичвэр унших.",
  21,
  [
    T(
      "Fossils of the Gobi",
      "Говийн олдворууд",
      "The Gobi is one of the richest fossil sites on Earth. Flaming Cliffs (Баянзаг) gave the world the first dinosaur eggs found by scientists in the 1920s. Mongolian palaeontologist Ринчений Барсболд described many new species. The famous Tarbosaurus bataar skeleton, illegally exported and sold, was returned to Mongolia in 2013. Words: үлэг гүрвэл (dinosaur), чулуужсан яс (fossil bone), олдвор (find), малтлага (excavation), палеонтологич, хууль бусаар (illegally), эх оронд нь буцаах (to repatriate).",
      "Говь бол дэлхийн хамгийн баялаг чулуужсан олдворын бүсийн нэг. Баянзагаас 1920-иод онд эрдэмтэд үлэг гүрвэлийн өндгийг анх олсон. Монголын палеонтологич Ринчений Барсболд олон шинэ зүйлийг нээсэн. Хууль бусаар гадагш гаргаж зарсан тарбозаврын араг ясыг 2013 онд эх оронд нь буцаасан. Үгс: үлэг гүрвэл, чулуужсан яс, олдвор, малтлага, палеонтологич, хууль бусаар, эх оронд нь буцаах.",
    ),
    T(
      "Reading strategy: the topic sentence",
      "Унших арга: гол санааны өгүүлбэр",
      "Popular-science paragraphs in Mongolian usually open with the main claim and close with a conclusion introduced by ийнхүү (thus), тиймээс (therefore) or товчхондоо (in short). Read the first and last sentence first, then the details. Watch for -жээ, a past form used in reports of things the writer learned rather than witnessed: Эрдэмтэд шинэ зүйл илрүүлжээ. (Scientists have discovered a new species, it is reported.)",
      "Шинжлэх ухааны алдартай бичвэрийн догол мөр ихэвчлэн гол санаагаар эхэлж, “ийнхүү”, “тиймээс”, “товчхондоо” гэх үгээр дүгнэлтээр төгсдөг. Эхлээд эхний, сүүлийн өгүүлбэрийг уншаад дараа нь дэлгэрэнгүйг унш. -жээ нөхцөлд анхаар: зохиогч өөрөө хараагүй, сонссон, мэдсэн зүйлийг илэрхийлнэ: Эрдэмтэд шинэ зүйл илрүүлжээ.",
    ),
  ],
  [
    v("үлэг гүрвэл", "üleg gürvel", "dinosaur"),
    v("чулуужсан", "chuluujsan", "fossilised"),
    v("олдвор", "oldvor", "find, discovery"),
    v("малтлага", "maltlaga", "excavation"),
    v("илрүүлэх", "ilrüülekh", "to discover, detect"),
    v("хууль бусаар", "khuuli busaar", "illegally"),
    v("одон орон", "odon oron", "astronomy"),
    v("ийнхүү", "iinkhüü", "thus, in this way"),
  ],
  [
    ex("Баянзагаас үлэг гүрвэлийн өндөг олджээ.", "Bayanzagaas üleg gürveliin öndög oldjee.", "Dinosaur eggs were found at Bayanzag."),
    ex("Малтлагын ажил зун бүр үргэлжилдэг.", "Maltlagiin ajil zun bür ürgeljildeg.", "Excavation work continues every summer."),
    ex("Чулуужсан ясыг хууль бусаар гаргахыг хориглоно.", "Chuluujsan yasiig khuuli busaar gargakhiig khoriglono.", "It is forbidden to take fossil bones out illegally."),
    ex("Ийнхүү Говь дэлхийн шинжлэх ухаанд чухал байр эзэлдэг.", "Iinkhüü Gov' delkhiin shinjlekh ukhaand chukhal bair ezeldeg.", "Thus the Gobi holds an important place in world science."),
  ],
  [
    Q("q1", "Where were the first scientifically found dinosaur eggs discovered?", "Үлэг гүрвэлийн өндгийг анх хаанаас олсон бэ?", ["Bayanzag (Flaming Cliffs)", "Khövsgöl", "Terelj"], 0),
    Q("q2", "What does -жээ usually signal?", "-жээ нөхцөл юуг ихэвчлэн заадаг вэ?", ["a past fact the writer learned, not witnessed", "a command", "the future"], 0),
    Q("q3", "“Excavation” is…", "“Excavation” гэдэг нь…", ["малтлага", "олдвор", "одон орон"], 0),
    Q("q4", "Which word introduces a conclusion?", "Аль үг дүгнэлтийг оруулдаг вэ?", ["ийнхүү", "жишээлбэл", "харин"], 0),
  ],
);

const passiveAcademic = L(
  "c1-academic-passive",
  "The impersonal passive in academic writing",
  "Шинжлэх ухааны бичвэр дэх үйлдэгдэх хэв",
  "-гд-, -уул- and impersonal constructions for objective writing.",
  "Хөндлөнгийн бичвэрт -гд-, -уул- болон хувь хүнгүй бүтэц хэрэглэх.",
  22,
  [
    T(
      "Removing the doer",
      "Үйлдэгчийг нуух",
      "Academic Mongolian hides the researcher: Дээжийг лабораторид шинжилсэн (The samples were analysed in the laboratory; literally “analysed” with no subject). When the object becomes the subject, use the passive -гд- (-агд-, -огд-, -эгд-): Дээж лабораторид шинжлэгдсэн. Both are correct; the first is more common in modern writing. The doer, if needed, takes -аар: Энэ аргыг олон эрдэмтдээр туршсан is unusual; prefer Энэ аргыг олон эрдэмтэн туршсан.",
      "Шинжлэх ухааны монгол бичвэрт судлаачийг нуудаг: Дээжийг лабораторид шинжилсэн. Тусагдахууныг өгүүлэгдэхүүн болговол -гд- хэвийг хэрэглэнэ: Дээж лабораторид шинжлэгдсэн. Хоёулаа зөв, эхнийх нь орчин үеийн бичвэрт түгээмэл. Үйлдэгчийг дурдах шаардлагатай бол энгийн хэлбэрийг илүүд үз: Энэ аргыг олон эрдэмтэн туршсан.",
    ),
    T(
      "Causative and passive together",
      "Үйлдүүлэх ба үйлдэгдэх хэв",
      "-уул-/-үүл- (causative) and -гд- (passive) often appear in formal reports: сайжрах (to improve, intr.) → сайжруулах (to improve, tr.) → сайжруулагдах (to be improved). Үйлчилгээний чанар сайжруулагдсан. (The quality of service has been improved.) Recognise these chains to decode long technical words: хэрэгжих → хэрэгжүүлэх → хэрэгжүүлэгдэх (to be implemented).",
      "-уул-, -үүл- (үйлдүүлэх) ба -гд- (үйлдэгдэх) албан тайланд хамт гардаг: сайжрах → сайжруулах → сайжруулагдах. Үйлчилгээний чанар сайжруулагдсан. Урт техникийн үгийг задлахдаа эдгээр гинжийг тань: хэрэгжих → хэрэгжүүлэх → хэрэгжүүлэгдэх.",
    ),
  ],
  [
    v("дээж", "deej", "sample, specimen"),
    v("шинжлэх", "shinjlekh", "to analyse, examine"),
    v("турших", "turshikh", "to test, try out"),
    v("хэрэгжүүлэх", "kheregjüülekh", "to implement"),
    v("сайжруулах", "saijruulakh", "to improve (something)"),
    v("тайлан", "tailan", "report"),
    v("хөндлөнгийн", "khöndlöngiin", "objective, impartial"),
  ],
  [
    ex("Дээжийг гурван удаа шинжилсэн.", "Deejiig gurvan udaa shinjilsen.", "The samples were analysed three times."),
    ex("Төсөл 2024 онд хэрэгжүүлэгдсэн.", "Tösöl 2024 ond kheregjüülegdsen.", "The project was implemented in 2024."),
    ex("Шинэ аргыг хөдөөгийн сургуулиудад туршив.", "Shine argiig khödöögiin surguuliudad turshiv.", "The new method was tested in rural schools."),
    ex("Тайланд үр дүнг хөндлөнгийн байдлаар тусгах ёстой.", "Tailand ür düng khöndlöngiin baidlaar tusgakh yostoi.", "Results must be presented objectively in a report."),
  ],
  [
    Q("q1", "Which form is passive?", "Аль нь үйлдэгдэх хэв вэ?", ["шинжлэгдсэн", "шинжилсэн", "шинжлүүлсэн"], 0),
    Q("q2", "сайжрах → сайжруулах adds the…", "сайжрах → сайжруулах ямар хэв нэмсэн бэ?", ["causative", "passive", "reciprocal"], 0),
    Q("q3", "“To implement” is…", "“To implement” гэдэг нь…", ["хэрэгжүүлэх", "хэрэгжих", "хэрэглэх"], 0),
    Q("q4", "“Sample” in a laboratory is…", "Лабораторийн “sample” гэдэг нь…", ["дээж", "тайлан", "туршилт"], 0),
  ],
);

const module2 = mod(
  2,
  "science-and-technology",
  ["Science and technology", "Шинжлэх ухаан, технологи"],
  ["Definitions, research language, digital society, Mongolian science and the academic passive.", "Тодорхойлолт, судалгааны хэл, цахим нийгэм, монголын шинжлэх ухаан, үйлдэгдэх хэв."],
  [definitions, researchProcess, digitalLife, space, passiveAcademic],
);

/* ───────────── Module 3: Law and rights ───────────── */

const constitution = L(
  "c1-constitution",
  "The Constitution and the state",
  "Үндсэн хууль ба төр",
  "Read and discuss the structure of the Mongolian state.",
  "Монгол Улсын төрийн байгууламжийн тухай уншиж, ярилцах.",
  22,
  [
    T(
      "The 1992 Constitution",
      "1992 оны Үндсэн хууль",
      "Mongolia's Constitution (Монгол Улсын Үндсэн хууль) was adopted on 13 January 1992 and amended several times, most recently in 2019 and 2023. It establishes a parliamentary republic. The Улсын Их Хурал (State Great Khural) is the parliament; the Ерөнхийлөгч (President) is head of state, elected for one six-year term; the Засгийн газар (Government), led by the Ерөнхий сайд (Prime Minister), holds executive power; the Үндсэн хуулийн цэц (Constitutional Court) guards the Constitution.\n\nLegal texts are organised in зүйл (article), заалт (provision, clause), бүлэг (chapter).",
      "Монгол Улсын Үндсэн хуулийг 1992 оны 1-р сарын 13-нд баталж, хэд хэдэн удаа, хамгийн сүүлд 2019, 2023 онд нэмэлт өөрчлөлт оруулсан. Тэрээр парламентын засаглалтай бүгд найрамдах улсыг тогтоосон. Улсын Их Хурал бол парламент; Ерөнхийлөгч бол төрийн тэргүүн, нэг удаа зургаан жилийн хугацаагаар сонгогдоно; Ерөнхий сайдаар ахлуулсан Засгийн газар гүйцэтгэх эрх мэдлийг хэрэгжүүлнэ; Үндсэн хуулийн цэц Үндсэн хуулийг сахиулна.\n\nХуулийн бичвэр бүлэг, зүйл, заалтаар зохион байгуулагдана.",
    ),
    T(
      "Legal formulae",
      "Хуулийн хэллэг",
      "Laws state rules in the present-future: Монгол Улсын иргэн … эрхтэй (A citizen of Mongolia has the right to …), … үүрэгтэй (has the duty to …), … -ыг хориглоно (… is prohibited), … хуулиар тогтооно (… shall be established by law). Note -тай/-тэй with эрх and үүрэг: сонгох эрхтэй (has the right to vote), татвар төлөх үүрэгтэй (has the duty to pay tax).",
      "Хуульд дүрмийг одоо-ирээдүй цагаар илэрхийлнэ: Монгол Улсын иргэн … эрхтэй; … үүрэгтэй; … -ыг хориглоно; … хуулиар тогтооно. “Эрх”, “үүрэг” -тэй дагавар авна: сонгох эрхтэй, татвар төлөх үүрэгтэй.",
    ),
  ],
  [
    v("Үндсэн хууль", "Ündsen khuuli", "constitution"),
    v("Улсын Их Хурал", "Ulsiin Ikh Khural", "State Great Khural (parliament)"),
    v("Засгийн газар", "Zasgiin gazar", "government"),
    v("Үндсэн хуулийн цэц", "Ündsen khuuliin tsets", "Constitutional Court"),
    v("эрх мэдэл", "erkh medel", "power, authority"),
    v("зүйл", "züil", "article (of a law)"),
    v("заалт", "zaalt", "provision, clause"),
    v("нэмэлт өөрчлөлт", "nemelt öörchlölt", "amendment"),
  ],
  [
    ex("Монгол Улсын иргэн сонгох, сонгогдох эрхтэй.", "Mongol Ulsiin irgen songokh, songogdokh erkhtei.", "A citizen of Mongolia has the right to vote and to be elected."),
    ex("Ерөнхийлөгчийг зургаан жилийн хугацаагаар сонгоно.", "Yerönkhiilögchiig zurgaan jiliin khugatsaagaar songono.", "The President is elected for a term of six years."),
    ex("Үндсэн хуульд 2019 онд нэмэлт өөрчлөлт оруулсан.", "Ündsen khuul'd 2019 ond nemelt öörchlölt oruulsan.", "The Constitution was amended in 2019."),
    ex("Энэ асуудлыг хуулиар тогтооно.", "Ene asuudliig khuuliar togtoono.", "This matter shall be established by law."),
  ],
  [
    Q("q1", "What is the Mongolian parliament called?", "Монголын парламентыг юу гэж нэрлэдэг вэ?", ["Улсын Их Хурал", "Засгийн газар", "Үндсэн хуулийн цэц"], 0),
    Q("q2", "“Has the right to vote” is…", "“Has the right to vote” гэдэг нь…", ["сонгох эрхтэй", "сонгох үүрэгтэй", "сонгохыг хориглоно"], 0),
    Q("q3", "How long is the President's term since 2019?", "2019 оноос хойш Ерөнхийлөгчийн бүрэн эрхийн хугацаа хэд вэ?", ["one six-year term", "two four-year terms", "five years"], 0),
    Q("q4", "“Amendment” is…", "“Amendment” гэдэг нь…", ["нэмэлт өөрчлөлт", "заалт", "зүйл"], 0),
  ],
);

const humanRights = L(
  "c1-human-rights",
  "Rights and freedoms",
  "Эрх ба эрх чөлөө",
  "Human rights vocabulary and expressing obligation and permission formally.",
  "Хүний эрхийн үгс, албан хэлбэрээр үүрэг, зөвшөөрлийг илэрхийлэх.",
  21,
  [
    T(
      "The vocabulary of rights",
      "Эрхийн үгс",
      "хүний эрх (human rights), эрх чөлөө (freedom), үг хэлэх эрх чөлөө (freedom of speech), шашин шүтэх эрх чөлөө (freedom of religion), тэгш эрх (equal rights), ялгаварлан гадуурхах (to discriminate), хүчирхийлэл (violence), хамгаалах (to protect), зөрчих (to violate), хохирогч (victim). The Үндэсний Хүний Эрхийн Комисс (National Human Rights Commission) monitors rights in Mongolia.",
      "Хүний эрх, эрх чөлөө, үг хэлэх эрх чөлөө, шашин шүтэх эрх чөлөө, тэгш эрх, ялгаварлан гадуурхах, хүчирхийлэл, хамгаалах, зөрчих, хохирогч. Монголд Хүний эрхийн Үндэсний Комисс хүний эрхийн хэрэгжилтэд хяналт тавьдаг.",
    ),
    T(
      "Degrees of obligation",
      "Үүргийн зэрэг",
      "From strongest to weakest: -х ёстой (must, it is required), -х үүрэгтэй (is obliged to, legal), -х шаардлагатай (it is necessary), -х хэрэгтэй (one needs to), -вал зохино (it would be proper), -ж болно (may, is permitted), -ж болохгүй (may not). Formal permission: … -хыг зөвшөөрнө (… is permitted). Хүүхдийг хөдөлмөрийн хүнд нөхцөлд ажиллуулахыг хориглоно. (It is prohibited to make children work in hard conditions.)",
      "Хүчтэйгээс сул руу: -х ёстой, -х үүрэгтэй, -х шаардлагатай, -х хэрэгтэй, -вал зохино, -ж болно, -ж болохгүй. Албан зөвшөөрөл: … -хыг зөвшөөрнө. Хүүхдийг хөдөлмөрийн хүнд нөхцөлд ажиллуулахыг хориглоно.",
    ),
  ],
  [
    v("хүний эрх", "khünii erkh", "human rights"),
    v("эрх чөлөө", "erkh chölöö", "freedom"),
    v("тэгш эрх", "tegsh erkh", "equal rights"),
    v("ялгаварлан гадуурхах", "yalgavarlan gaduurkhakh", "to discriminate"),
    v("зөрчих", "zörchikh", "to violate"),
    v("хохирогч", "khokhirogch", "victim"),
    v("хүчирхийлэл", "khüchirkhiilel", "violence"),
    v("зөвшөөрөх", "zövshöörökh", "to permit"),
  ],
  [
    ex("Хүн бүр үг хэлэх эрх чөлөөтэй.", "Khün bür üg khelekh erkh chölöötei.", "Everyone has freedom of speech."),
    ex("Хүйсээр нь ялгаварлан гадуурхахыг хориглоно.", "Khüiseer n' yalgavarlan gaduurkhakhiig khoriglono.", "Discrimination on the basis of sex is prohibited."),
    ex("Хохирогчийг хамгаалах шаардлагатай.", "Khokhirogchiig khamgaalakh shaardlagatai.", "It is necessary to protect the victim."),
    ex("Ажил олгогч гэрээний нөхцөлийг зөрчиж болохгүй.", "Ajil olgogch gereenii nökhtsöliig zörchij bolokhgüi.", "An employer may not violate the terms of the contract."),
  ],
  [
    Q("q1", "Which expresses the strongest obligation?", "Аль нь хамгийн хүчтэй үүргийг илэрхийлэх вэ?", ["-х ёстой", "-вал зохино", "-ж болно"], 0),
    Q("q2", "“To violate (a right)” is…", "“To violate” гэдэг нь…", ["зөрчих", "хамгаалах", "зөвшөөрөх"], 0),
    Q("q3", "“Freedom of speech” is…", "“Freedom of speech” гэдэг нь…", ["үг хэлэх эрх чөлөө", "шашин шүтэх эрх чөлөө", "тэгш эрх"], 0),
    Q("q4", "Which means “may not”?", "“May not” гэдэг нь…", ["-ж болохгүй", "-ж болно", "-х хэрэгтэй"], 0),
  ],
);

const courtroom = L(
  "c1-courts",
  "Courts and justice",
  "Шүүх ба шударга ёс",
  "Follow news about trials, crimes and legal procedures.",
  "Шүүх хурал, гэмт хэрэг, хуулийн журмын тухай мэдээг ойлгох.",
  21,
  [
    T(
      "People and steps in a case",
      "Хэргийн оролцогч ба шат",
      "шүүх (court), шүүгч (judge), прокурор (prosecutor), өмгөөлөгч (defence lawyer), яллагдагч (the accused), гэрч (witness), нэхэмжлэгч (plaintiff), хариуцагч (defendant in a civil case). Steps: хэрэг үүсгэх (to open a case), мөрдөн шалгах (to investigate), яллах (to charge), шүүх хурал (trial, hearing), шийтгэх (to sentence), цагаатгах (to acquit), давж заалдах (to appeal).\n\nCrimes: хулгай (theft), луйвар (fraud), авлига (corruption), хээл хахууль (bribery).",
      "Шүүх, шүүгч, прокурор, өмгөөлөгч, яллагдагч, гэрч, нэхэмжлэгч, хариуцагч. Шатууд: хэрэг үүсгэх, мөрдөн шалгах, яллах, шүүх хурал, шийтгэх, цагаатгах, давж заалдах.\n\nГэмт хэрэг: хулгай, луйвар, авлига, хээл хахууль.",
    ),
    T(
      "Reporting allegations safely",
      "Сэжиг, буруутгалыг зөв мэдээлэх",
      "News must not declare someone guilty before the court does. Journalists use сэжигтэн (suspect), … гэх (alleged, “said to be”), … хэрэгт холбогдсон (involved in the case), … гэж буруутгагдаж байгаа (is accused of …). Compare: Тэр луйварчин. (He is a fraudster: a claim) → Тэр луйврын хэрэгт холбогдон шалгагдаж байна. (He is being investigated in connection with a fraud case.)",
      "Шүүх шийдвэр гаргахаас өмнө мэдээнд хүнийг гэм буруутай гэж зарлаж болохгүй. Сэтгүүлчид “сэжигтэн”, “… гэх”, “… хэрэгт холбогдсон”, “… гэж буруутгагдаж байгаа” хэллэг хэрэглэнэ. Харьцуул: Тэр луйварчин. → Тэр луйврын хэрэгт холбогдон шалгагдаж байна.",
    ),
  ],
  [
    v("шүүгч", "shüügch", "judge"),
    v("өмгөөлөгч", "ömgöölögch", "defence lawyer"),
    v("гэрч", "gerch", "witness"),
    v("сэжигтэн", "sejigten", "suspect"),
    v("авлига", "avliga", "corruption"),
    v("цагаатгах", "tsagaatgakh", "to acquit"),
    v("давж заалдах", "davj zaaldakh", "to appeal"),
    v("мөрдөн шалгах", "mördön shalgakh", "to investigate"),
  ],
  [
    ex("Шүүх яллагдагчийг цагаатгав.", "Shüükh yallagdagchiig tsagaatgav.", "The court acquitted the accused."),
    ex("Өмгөөлөгч шийдвэрийг давж заалдахаа мэдэгдлээ.", "Ömgöölögch shiidveriig davj zaaldakhaa medegdlee.", "The lawyer announced that she would appeal the decision."),
    ex("Сэжигтэн авлигын хэрэгт холбогдон шалгагдаж байна.", "Sejigten avligiin khergt kholbogdon shalgagdaj baina.", "The suspect is being investigated in connection with a corruption case."),
    ex("Гэрч шүүх хуралд мэдүүлэг өгсөн.", "Gerch shüükh khurald medüüleg ögsön.", "The witness gave testimony at the trial."),
  ],
  [
    Q("q1", "“To acquit” is…", "“To acquit” гэдэг нь…", ["цагаатгах", "шийтгэх", "яллах"], 0),
    Q("q2", "Which word should news use before a verdict?", "Шүүхийн шийдвэрээс өмнө мэдээнд аль үгийг хэрэглэх вэ?", ["сэжигтэн", "гэмт этгээд", "луйварчин"], 0),
    Q("q3", "“Corruption” is…", "“Corruption” гэдэг нь…", ["авлига", "хулгай", "гэрч"], 0),
    Q("q4", "“To appeal” a verdict is…", "Шийдвэрийг “to appeal” гэдэг нь…", ["давж заалдах", "мөрдөн шалгах", "хэрэг үүсгэх"], 0),
  ],
);

const contracts = L(
  "c1-contracts",
  "Contracts and official agreements",
  "Гэрээ ба албан тохиролцоо",
  "Read the structure and wording of a contract.",
  "Гэрээний бүтэц, хэллэгийг унших.",
  22,
  [
    T(
      "Parts of a contract",
      "Гэрээний бүтэц",
      "A Mongolian contract (гэрээ) usually has: нийтлэг үндэслэл (general provisions), талуудын эрх, үүрэг (rights and duties of the parties), төлбөрийн нөхцөл (payment terms), гэрээний хугацаа (term), хариуцлага (liability), маргаан шийдвэрлэх (dispute resolution), бусад (other). The parties are called нэг тал / нөгөө тал or by role: ажил олгогч (employer), ажилтан (employee), түрээслүүлэгч (lessor), түрээслэгч (tenant), худалдагч (seller), худалдан авагч (buyer).",
      "Монгол гэрээ ихэвчлэн: нийтлэг үндэслэл, талуудын эрх, үүрэг, төлбөрийн нөхцөл, гэрээний хугацаа, хариуцлага, маргаан шийдвэрлэх, бусад гэсэн хэсэгтэй. Талуудыг “нэг тал”, “нөгөө тал” эсвэл үүргээр нь нэрлэнэ: ажил олгогч, ажилтан, түрээслүүлэгч, түрээслэгч, худалдагч, худалдан авагч.",
    ),
    T(
      "Conditional clauses in legal style",
      "Хуулийн хэв маягийн нөхцөл",
      "Contracts love the conditional -сан тохиолдолд (in the event that) and -вал: Түрээслэгч төлбөрөө хугацаанд нь төлөөгүй тохиолдолд торгууль төлнө. (In the event that the tenant does not pay on time, he shall pay a penalty.) Also: … -аас бусад тохиолдолд (except in cases of …), … -ын дагуу (in accordance with …), … үндэслэн (on the basis of …). Talking to a lawyer: Энэ заалтыг тайлбарлаж өгнө үү? (Could you explain this clause?)",
      "Гэрээнд “-сан тохиолдолд”, “-вал” нөхцөл түгээмэл: Түрээслэгч төлбөрөө хугацаанд нь төлөөгүй тохиолдолд торгууль төлнө. Мөн: … -аас бусад тохиолдолд; … -ын дагуу; … үндэслэн. Хуульчаас асуухдаа: Энэ заалтыг тайлбарлаж өгнө үү?",
    ),
  ],
  [
    v("гэрээ", "geree", "contract"),
    v("тал", "tal", "party (to a contract)"),
    v("хариуцлага", "khariutslaga", "liability, responsibility"),
    v("маргаан", "margaan", "dispute"),
    v("торгууль", "torguuli", "fine, penalty"),
    v("тохиолдолд", "tokhioldold", "in the event (that)"),
    v("дагуу", "daguu", "in accordance with"),
    v("түрээслэгч", "türeeslegch", "tenant"),
  ],
  [
    ex("Талууд гэрээг харилцан тохиролцож байгуулав.", "Taluud gereeg khariltsan tokhiroltsoj baiguulav.", "The parties concluded the contract by mutual agreement."),
    ex("Гэрээний хугацаа нэг жил байна.", "Gereenii khugatsaa neg jil baina.", "The term of the contract is one year."),
    ex("Маргаан гарсан тохиолдолд шүүхээр шийдвэрлэнэ.", "Margaan garsan tokhioldold shüükheer shiidverlene.", "In the event of a dispute, it shall be settled in court."),
    ex("Хуулийн дагуу ажилтан жилд ээлжийн амралт авна.", "Khuuliin daguu ajiltan jild eeljiin amralt avna.", "In accordance with the law, an employee takes annual leave every year."),
  ],
  [
    Q("q1", "“In the event that the tenant does not pay” uses…", "“Түрээслэгч төлөөгүй ___ торгууль төлнө.”", ["тохиолдолд", "болохоор", "байтал"], 0),
    Q("q2", "“Dispute” is…", "“Dispute” гэдэг нь…", ["маргаан", "гэрээ", "хариуцлага"], 0),
    Q("q3", "“In accordance with the law” is…", "“In accordance with the law” гэдэг нь…", ["хуулийн дагуу", "хуулиас гадна", "хуулийн өмнө"], 0),
    Q("q4", "Which word means “tenant”?", "“Tenant” гэсэн үг аль нь вэ?", ["түрээслэгч", "түрээслүүлэгч", "худалдагч"], 0),
  ],
);

const officialRequests = L(
  "c1-official-requests",
  "Official requests and complaints",
  "Албан хүсэлт ба гомдол",
  "Write an application or complaint to an organisation.",
  "Байгууллагад өргөдөл, гомдол бичих.",
  22,
  [
    T(
      "The шаардлагатай parts of an өргөдөл",
      "Өргөдлийн бүрэлдэхүүн",
      "An application (өргөдөл) or complaint (гомдол) follows a fixed pattern. At the top: who it is addressed to, in the dative or with нь: Нийслэлийн Засаг даргын Тамгын газарт. Then the title (ӨРГӨДӨЛ). The body begins with self-identification: Би, Баянзүрх дүүргийн 5-р хорооны оршин суугч Б. Сарантуяа, … and then the request or problem. It ends with Иймд … -ыг хүсье (I therefore request …) or шийдвэрлэж өгнө үү (please resolve), the date and signature (гарын үсэг).",
      "Өргөдөл, гомдол тогтсон бүтэцтэй. Дээд хэсэгт хаягласан байгууллагыг өгөх оролцооны тийнээр бичнэ: Нийслэлийн Засаг даргын Тамгын газарт. Дараа нь гарчиг (ӨРГӨДӨЛ). Үндсэн хэсэг өөрийгөө танилцуулахаар эхэлнэ: Би, Баянзүрх дүүргийн 5-р хорооны оршин суугч Б. Сарантуяа, … дараа нь хүсэлт, асуудлаа бичнэ. Төгсгөлд “Иймд … -ыг хүсье”, “шийдвэрлэж өгнө үү” гэж бичээд огноо, гарын үсэг зурна.",
    ),
    T(
      "Polite but firm",
      "Эелдэг боловч тууштай",
      "Formal requests use -на уу/-нэ үү (please), -хыг хүсье (I request), and the humble хүсэлт гаргаж байна (I am submitting a request). For a complaint, state facts with dates and avoid emotional words: Тус оны 3-р сарын 5-ны өдрөөс хойш халаалт ажиллахгүй байна. (Since 5 March this year the heating has not been working.) тус (the said, this) is a typical formal pointer: тус байгууллага (the said organisation).",
      "Албан хүсэлтэд -на уу, -нэ үү, -хыг хүсье, “хүсэлт гаргаж байна” хэллэг хэрэглэнэ. Гомдолд баримтыг огноотой нь тодорхой бичиж, сэтгэл хөдлөлийн үгээс зайлсхий: Тус оны 3-р сарын 5-ны өдрөөс хойш халаалт ажиллахгүй байна. “Тус” нь албан бичгийн заах үг: тус байгууллага.",
    ),
  ],
  [
    v("өргөдөл", "örgödöl", "application, petition"),
    v("гомдол", "gomdol", "complaint"),
    v("хүсэлт", "khüselt", "request"),
    v("оршин суугч", "orshin suugch", "resident"),
    v("гарын үсэг", "gariin üseg", "signature"),
    v("шийдвэрлэх", "shiidverlekh", "to resolve, decide"),
    v("тус", "tus", "the said, this (formal)"),
    v("Тамгын газар", "Tamgiin gazar", "administrative office"),
  ],
  [
    ex("Иймд миний хүсэлтийг шийдвэрлэж өгнө үү.", "Iimd minii khüseltiig shiidverlej ögnö üü.", "I therefore ask you to resolve my request."),
    ex("Би ажлаас чөлөө авахыг хүсье.", "Bi ajlaas chölöö avakhiig khüsye.", "I request leave from work."),
    ex("Тус байгууллагын үйлчилгээний талаар гомдол гаргаж байна.", "Tus baiguullagiin üilchilgeenii talaar gomdol gargaj baina.", "I am submitting a complaint about the service of the said organisation."),
    ex("Өргөдлийн доор гарын үсэг зурж, огноо бичнэ.", "Örgödliin door gariin üseg zurj, ognoo bichne.", "At the bottom of the application you sign and write the date."),
  ],
  [
    Q("q1", "Which phrase closes a formal request?", "Аль хэллэг албан хүсэлтийг төгсгөх вэ?", ["Иймд … -ыг хүсье.", "Za, bayartai.", "Тэгээд л болоо."], 0),
    Q("q2", "“Complaint” is…", "“Complaint” гэдэг нь…", ["гомдол", "өргөдөл", "хүсэлт"], 0),
    Q("q3", "The addressee of an application is written in the…", "Өргөдлийн хаягийг ямар тийнээр бичих вэ?", ["dative (-д/-т)", "ablative (-аас)", "instrumental (-аар)"], 0),
    Q("q4", "A good complaint should…", "Сайн гомдол…", ["state facts and dates calmly", "use strong emotional words", "avoid giving details"], 0),
  ],
);

const module3 = mod(
  3,
  "law-and-rights",
  ["Law and rights", "Хууль ба эрх"],
  ["The Constitution, human rights, courts, contracts and official requests; legal obligation and conditions.", "Үндсэн хууль, хүний эрх, шүүх, гэрээ, албан хүсэлт; хуулийн үүрэг ба нөхцөл."],
  [constitution, humanRights, courtroom, contracts, officialRequests],
);

/* ───────────── Module 4: Health and society ───────────── */

const publicHealth = L(
  "c1-public-health",
  "Public health",
  "Нийгмийн эрүүл мэнд",
  "Discuss health policy, prevention and the health system.",
  "Эрүүл мэндийн бодлого, урьдчилан сэргийлэлт, эрүүл мэндийн тогтолцооны тухай ярилцах.",
  21,
  [
    T(
      "The health system",
      "Эрүүл мэндийн тогтолцоо",
      "Mongolia's health care has three levels: өрх, сумын эрүүл мэндийн төв (family and soum health centres), дүүрэг, аймгийн нэгдсэн эмнэлэг (district and provincial general hospitals), and the төв эмнэлэг, тусгай мэргэжлийн төв (central and specialised hospitals) in Ulaanbaatar. Citizens pay эрүүл мэндийн даатгал (health insurance). Words: урьдчилан сэргийлэх (to prevent), вакцинжуулалт (vaccination), халдварт өвчин (infectious disease), архаг өвчин (chronic disease), өвчлөл (morbidity, incidence), нас баралт (mortality), дундаж наслалт (life expectancy).",
      "Монголын эрүүл мэндийн тусламж гурван шатлалтай: өрх, сумын эрүүл мэндийн төв; дүүрэг, аймгийн нэгдсэн эмнэлэг; Улаанбаатар дахь төв эмнэлэг, тусгай мэргэжлийн төв. Иргэд эрүүл мэндийн даатгал төлдөг. Үгс: урьдчилан сэргийлэх, вакцинжуулалт, халдварт өвчин, архаг өвчин, өвчлөл, нас баралт, дундаж наслалт.",
    ),
    T(
      "Describing trends",
      "Хандлагыг тайлбарлах",
      "Health reports describe change with verbs of increase and decrease: нэмэгдэх, өсөх (to rise), буурах (to fall), тогтвортой байх (to remain stable), эрс (sharply), аажмаар (gradually). Зүрх судасны өвчлөл сүүлийн арван жилд эрс нэмэгджээ. (Cardiovascular disease has risen sharply over the past decade.) Also: … -ын шалтгаан болж байна (is becoming a cause of …), … -тай шууд холбоотой (is directly linked to …).",
      "Эрүүл мэндийн тайланд өөрчлөлтийг өсөх, буурах үйлээр илэрхийлнэ: нэмэгдэх, өсөх, буурах, тогтвортой байх, эрс, аажмаар. Зүрх судасны өвчлөл сүүлийн арван жилд эрс нэмэгджээ. Мөн: … -ын шалтгаан болж байна; … -тай шууд холбоотой.",
    ),
  ],
  [
    v("урьдчилан сэргийлэх", "ur'dchilan sergiilekh", "to prevent"),
    v("эрүүл мэндийн даатгал", "erüül mendiin daatgal", "health insurance"),
    v("халдварт өвчин", "khaldvart övchin", "infectious disease"),
    v("архаг өвчин", "arkhag övchin", "chronic disease"),
    v("дундаж наслалт", "dundaj naslalt", "life expectancy"),
    v("нас баралт", "nas baralt", "mortality"),
    v("эрс", "ers", "sharply"),
    v("аажмаар", "aajmaar", "gradually"),
  ],
  [
    ex("Урьдчилан сэргийлэх нь эмчлэхээс хямд.", "Ur'dchilan sergiilekh n' emchlekhees khyamd.", "Prevention is cheaper than cure."),
    ex("Дундаж наслалт аажмаар нэмэгдэж байна.", "Dundaj naslalt aajmaar nemegdej baina.", "Life expectancy is gradually increasing."),
    ex("Утаа амьсгалын замын өвчний гол шалтгаан болж байна.", "Utaa am'sgaliin zamiin övchnii gol shaltgaan bolj baina.", "Smog is becoming a main cause of respiratory disease."),
    ex("Иргэн бүр эрүүл мэндийн даатгалд хамрагдах ёстой.", "Irgen bür erüül mendiin daatgald khamragdakh yostoi.", "Every citizen must be covered by health insurance."),
  ],
  [
    Q("q1", "“Chronic disease” is…", "“Chronic disease” гэдэг нь…", ["архаг өвчин", "халдварт өвчин", "нас баралт"], 0),
    Q("q2", "Which adverb means “sharply”?", "“Sharply” гэсэн дайвар аль нь вэ?", ["эрс", "аажмаар", "тогтвортой"], 0),
    Q("q3", "“Life expectancy” is…", "“Life expectancy” гэдэг нь…", ["дундаж наслалт", "өвчлөл", "даатгал"], 0),
    Q("q4", "Complete: Prevention is cheaper ___ cure. → эмчлэх___ хямд", "Нөхөж бич: Урьдчилан сэргийлэх нь эмчлэх___ хямд.", ["-ээс", "-тэй", "-д"], 0),
  ],
);

const mentalHealth = L(
  "c1-mental-health",
  "Mental health and wellbeing",
  "Сэтгэцийн эрүүл мэнд",
  "Talk sensitively about stress, depression and support.",
  "Стресс, сэтгэл гутрал, дэмжлэгийн тухай эмзэг сэдвийг зөв ярих.",
  21,
  [
    T(
      "Words for the inner life",
      "Дотоод сэтгэлийн үгс",
      "сэтгэцийн эрүүл мэнд (mental health), сэтгэл зүй (psychology), сэтгэл зүйч (psychologist), сэтгэл гутрал (depression), түгшүүр (anxiety), стресс, ядаргаа (exhaustion), ганцаардал (loneliness), сэтгэл санааны дэмжлэг (emotional support), зөвлөгөө өгөх (to counsel). Feelings: сэтгэл тавгүй (uneasy), санаа зовох (to worry), гутрах (to be depressed), тайвшрах (to calm down).\n\nTraditionally many Mongolians kept problems to themselves (дотроо хадгалах), but open talk about mental health has grown, especially among young people.",
      "Сэтгэцийн эрүүл мэнд, сэтгэл зүй, сэтгэл зүйч, сэтгэл гутрал, түгшүүр, стресс, ядаргаа, ганцаардал, сэтгэл санааны дэмжлэг, зөвлөгөө өгөх. Мэдрэмж: сэтгэл тавгүй, санаа зовох, гутрах, тайвшрах.\n\nУламжлалт байдлаар олон монгол хүн асуудлаа дотроо хадгалдаг байсан ч сэтгэцийн эрүүл мэндийн тухай нээлттэй яриа, ялангуяа залуучуудын дунд нэмэгдсэн.",
    ),
    T(
      "Supportive language",
      "Дэмжих хэллэг",
      "To show empathy: Чамайг ойлгож байна. (I understand you.) Энэ чамд хэцүү байгаа байх. (This must be hard for you.) Ганцаараа биш шүү. (You are not alone.) To encourage help-seeking: Мэргэжлийн хүнтэй ярилцвал ямар вэ? (How about talking to a professional?) The particle шүү adds warm insistence; байх after a verb softens a guess about someone's feelings.",
      "Ойлголцлоо илэрхийлэх: Чамайг ойлгож байна. Энэ чамд хэцүү байгаа байх. Ганцаараа биш шүү. Тусламж хүсэхийг уриалах: Мэргэжлийн хүнтэй ярилцвал ямар вэ? “Шүү” сул үг дулаан, итгэлтэй өнгө нэмнэ; үйлийн дараах “байх” бусдын мэдрэмжийн талаарх таамаглалыг зөөлрүүлнэ.",
    ),
    N(
      "In Mongolia, the free 24-hour psychological helpline is 1800-2000. Always check current numbers before sharing them.",
      "Монголд сэтгэл зүйн 24 цагийн үнэгүй утас 1800-2000. Дугаарыг хуваалцахын өмнө шинэчлэгдсэн эсэхийг шалгаарай.",
    ),
  ],
  [
    v("сэтгэцийн эрүүл мэнд", "setgetsiin erüül mend", "mental health"),
    v("сэтгэл гутрал", "setgel gutral", "depression"),
    v("түгшүүр", "tügshüür", "anxiety"),
    v("ганцаардал", "gantsaardal", "loneliness"),
    v("сэтгэл зүйч", "setgel züich", "psychologist"),
    v("дэмжлэг", "demjleg", "support"),
    v("санаа зовох", "sanaa zovokh", "to worry"),
    v("тайвшрах", "taivshrakh", "to calm down"),
  ],
  [
    ex("Сүүлийн үед би их ядарч, сэтгэл тавгүй байна.", "Süüliin üed bi ikh yadarch, setgel tavgüi baina.", "Lately I have been very tired and uneasy."),
    ex("Энэ чамд хэцүү байгаа байх.", "Ene chamd khetsüü baigaa baikh.", "This must be hard for you."),
    ex("Ганцаараа биш шүү, бид чамтай хамт байна.", "Gantsaaraa bish shüü, bid chamtai khamt baina.", "You are not alone; we are with you."),
    ex("Мэргэжлийн сэтгэл зүйчтэй ярилцвал ямар вэ?", "Mergejliin setgel züichtei yariltsval yamar ve?", "How about talking to a professional psychologist?"),
  ],
  [
    Q("q1", "“Anxiety” is…", "“Anxiety” гэдэг нь…", ["түгшүүр", "ганцаардал", "дэмжлэг"], 0),
    Q("q2", "Which sentence shows empathy?", "Аль өгүүлбэр ойлголцлыг илэрхийлэх вэ?", ["Энэ чамд хэцүү байгаа байх.", "Чи буруу байна.", "Энэ чухал биш."], 0),
    Q("q3", "What does байх add in “хэцүү байгаа байх”?", "“Хэцүү байгаа байх”-д “байх” юу нэмэх вэ?", ["a softened guess", "a command", "the past tense"], 0),
    Q("q4", "“Loneliness” is…", "“Loneliness” гэдэг нь…", ["ганцаардал", "ядаргаа", "гутрах"], 0),
  ],
);

const traditionalMedicine = L(
  "c1-traditional-medicine",
  "Traditional medicine",
  "Уламжлалт анагаах ухаан",
  "Mongolian traditional medicine, its ideas and its place today.",
  "Монголын уламжлалт анагаах ухаан, түүний үзэл санаа, өнөөгийн байр суурь.",
  20,
  [
    T(
      "Ideas and practices",
      "Үзэл санаа ба арга",
      "Mongolian traditional medicine (монгол уламжлалт анагаах ухаан) grew from local nomadic knowledge and the Tibetan medical tradition. It explains health by the balance of three forces: хий (wind), шар (bile) and бадган (phlegm). Treatments include ургамлын эм (herbal medicine), зүү төөнө (acupuncture and moxibustion), бариа засал (bone-setting and massage), рашаан (mineral springs) and айраг, хоол засал (diet therapy). Bone-setters (бариач) are famous in the countryside.",
      "Монгол уламжлалт анагаах ухаан нь нүүдэлчдийн уламжлалт мэдлэг ба Төвдийн анагаах ухааны уламжлалаас үүсэлтэй. Эрүүл мэндийг хий, шар, бадган гэсэн гурван махбодын тэнцвэрээр тайлбарладаг. Эмчилгээнд ургамлын эм, зүү төөнө, бариа засал, рашаан, хоол засал ордог. Хөдөө нутагт бариач нар алдартай.",
    ),
    T(
      "Comparing approaches",
      "Аргыг харьцуулах",
      "To compare two systems use … -аас ялгаатай нь (unlike …), … -тай адилаар (like …), харин (whereas), хоёуланд нь (in both). Барууны анагаах ухаанаас ялгаатай нь уламжлалт анагаах ухаан бүх биеийг нэг цогц гэж үздэг. (Unlike Western medicine, traditional medicine sees the whole body as one system.) Use цогц (whole, holistic) and нотолгоонд суурилсан (evidence-based).",
      "Хоёр тогтолцоог харьцуулахдаа: … -аас ялгаатай нь, … -тай адилаар, харин, хоёуланд нь. Барууны анагаах ухаанаас ялгаатай нь уламжлалт анагаах ухаан бүх биеийг нэг цогц гэж үздэг. “Цогц”, “нотолгоонд суурилсан” гэх үгсийг хэрэглэ.",
    ),
  ],
  [
    v("анагаах ухаан", "anagaakh ukhaan", "medicine (science)"),
    v("ургамлын эм", "urgamliin em", "herbal medicine"),
    v("зүү төөнө", "züü töönö", "acupuncture and moxibustion"),
    v("бариач", "bariach", "bone-setter"),
    v("рашаан", "rashaan", "mineral spring"),
    v("тэнцвэр", "tentsver", "balance"),
    v("цогц", "tsogts", "whole, holistic"),
    v("ялгаатай нь", "yalgaatai n'", "unlike, in contrast to"),
  ],
  [
    ex("Эмээ маань ургамлын эмэнд их итгэдэг.", "Emee maan' urgamliin emend ikh itgedeg.", "My grandmother really believes in herbal medicine."),
    ex("Бариач түүний мултарсан гарыг засчээ.", "Bariach tüünii multarsan gariig zaschee.", "The bone-setter put his dislocated arm back."),
    ex("Зун олон хүн рашаанд сувилуулдаг.", "Zun olon khün rashaand suviluuldag.", "In summer many people take treatment at mineral springs."),
    ex("Нотолгоонд суурилсан судалгаа хоёр аргыг хослуулахыг дэмждэг.", "Notolgoond suurilsan sudalgaa khoyor argiig khosluulakhiig demjdeg.", "Evidence-based research supports combining both approaches."),
  ],
  [
    Q("q1", "Which are the three forces in Mongolian traditional medicine?", "Уламжлалт анагаах ухааны гурван махбод аль нь вэ?", ["хий, шар, бадган", "ус, гал, мод", "нар, сар, од"], 0),
    Q("q2", "“Bone-setter” is…", "“Bone-setter” гэдэг нь…", ["бариач", "эмч", "сувилагч"], 0),
    Q("q3", "Which phrase means “unlike …”?", "“Unlike …” аль нь вэ?", ["… -аас ялгаатай нь", "… -тай адилаар", "хоёуланд нь"], 0),
    Q("q4", "“Mineral spring” is…", "“Mineral spring” гэдэг нь…", ["рашаан", "булаг шанд", "нуур"], 0),
  ],
);

const hedging = L(
  "c1-hedging",
  "Hedging and degrees of certainty",
  "Итгэл төгс байдлын зэрэг",
  "Express probability precisely with бололтой, болзошгүй, магадгүй and more.",
  "бололтой, болзошгүй, магадгүй зэргээр магадлалыг нарийн илэрхийлэх.",
  22,
  [
    T(
      "A scale of certainty",
      "Итгэлийн шатлал",
      "From certain to doubtful: гарцаагүй, лавтай (certainly) → … нь тодорхой (it is clear that) → … байх магадлал өндөр (very likely) → … бололтой (apparently, it seems) → магадгүй (perhaps) → … -ж болзошгүй (there is a risk that, may possibly) → … эсэх нь эргэлзээтэй (it is doubtful whether). Ханиад томуу болж хүндрэх болзошгүй. (A cold may possibly develop into flu.) болзошгүй usually warns of something negative.",
      "Итгэлтэйгээс эргэлзээтэй рүү: гарцаагүй, лавтай → … нь тодорхой → … байх магадлал өндөр → … бололтой → магадгүй → … -ж болзошгүй → … эсэх нь эргэлзээтэй. Ханиад томуу болж хүндрэх болзошгүй. “Болзошгүй” ихэвчлэн сөрөг үр дагаврыг сануулна.",
    ),
    T(
      "Evidence-based guesses: бололтой and юм шиг",
      "Нотолгоонд үндэслэсэн таамаг",
      "бололтой marks a conclusion from evidence: Гадаа бороо орсон бололтой, газар нойтон байна. (It seems it has rained; the ground is wet.) юм шиг (it looks like) is softer and more colloquial: Тэр ядарсан юм шиг байна. байх (probably) after a participle is the everyday guess: Тэр гэртээ байгаа байх. Use these to avoid sounding overconfident in discussion.",
      "“Бололтой” нь нотолгоонд үндэслэсэн дүгнэлт: Гадаа бороо орсон бололтой, газар нойтон байна. “Юм шиг” илүү зөөлөн, ярианы хэлбэр: Тэр ядарсан юм шиг байна. Үйлт нэрийн дараах “байх” өдөр тутмын таамаг: Тэр гэртээ байгаа байх. Ярилцлагад хэт итгэлтэй сонсогдохгүйн тулд эдгээрийг хэрэглэ.",
    ),
  ],
  [
    v("гарцаагүй", "gartsaagüi", "certainly, inevitably"),
    v("магадгүй", "magadgüi", "perhaps"),
    v("бололтой", "bololtoi", "apparently, it seems"),
    v("болзошгүй", "bolzoshgüi", "possibly (risk)"),
    v("эргэлзээтэй", "ergelzeetei", "doubtful"),
    v("магадлал", "magadlal", "probability"),
    v("юм шиг", "yum shig", "it looks like"),
  ],
  [
    ex("Тэр өнөөдөр ирэхгүй бололтой.", "Ter önöödör irekhgüi bololtoi.", "It seems he won't come today."),
    ex("Эмийг буруу хэрэглэвэл гаж нөлөө үзүүлэх болзошгүй.", "Emiig buruu kheregleval gaj nölöö üzüülekh bolzoshgüi.", "If the medicine is misused, it may cause side effects."),
    ex("Төсөл хугацаандаа дуусах эсэх нь эргэлзээтэй.", "Tösöl khugatsaandaa duusakh esekh n' ergelzeetei.", "It is doubtful whether the project will finish on time."),
    ex("Маргааш цас орох магадлал өндөр байна.", "Margaash tsas orokh magadlal öndör baina.", "There is a high probability of snow tomorrow."),
  ],
  [
    Q("q1", "Which word usually warns of a negative possibility?", "Аль үг сөрөг магадлалыг ихэвчлэн сануулах вэ?", ["болзошгүй", "гарцаагүй", "тодорхой"], 0),
    Q("q2", "“The ground is wet; it seems it has rained.” Which word?", "“Газар нойтон байна, бороо орсон ___.”", ["бололтой", "гарцаагүй", "эсэх"], 0),
    Q("q3", "Which is the most certain?", "Аль нь хамгийн итгэлтэй вэ?", ["гарцаагүй", "магадгүй", "эргэлзээтэй"], 0),
    Q("q4", "“It is doubtful whether …” is…", "“It is doubtful whether …” гэдэг нь…", ["… эсэх нь эргэлзээтэй", "… нь тодорхой", "… бололтой"], 0),
  ],
);

const ageingFamily = L(
  "c1-society-change",
  "Demography and social change",
  "Хүн ам зүй ба нийгмийн өөрчлөлт",
  "Population, urbanisation, families and generations.",
  "Хүн ам, хотжилт, гэр бүл, үе үеийн харилцаа.",
  21,
  [
    T(
      "A young country that is changing",
      "Залуу боловч өөрчлөгдөж буй улс",
      "Mongolia has about 3.5 million people, and roughly half live in Ulaanbaatar. The population is young, but birth rates (төрөлт) and family patterns are changing. Words: хүн ам зүй (demography), хүн амын өсөлт (population growth), хотжилт (urbanisation), шилжин суурьших (to migrate and settle), өрх (household), өрх толгойлсон эх (single mother, head of household), ахмад настан (senior citizen), тэтгэвэр (pension), үе (generation), үе хоорондын ялгаа (generation gap).",
      "Монгол Улс 3.5 сая орчим хүн амтай, тэдний тал орчим нь Улаанбаатарт амьдардаг. Хүн ам залуу боловч төрөлт, гэр бүлийн хэв маяг өөрчлөгдөж байна. Үгс: хүн ам зүй, хүн амын өсөлт, хотжилт, шилжин суурьших, өрх, өрх толгойлсон эх, ахмад настан, тэтгэвэр, үе, үе хоорондын ялгаа.",
    ),
    T(
      "Cause and consequence in long sentences",
      "Урт өгүүлбэрт шалтгаан, үр дагавар",
      "Chain causes with -снаас үүдэн (stemming from), -сны улмаас (as a result of, often negative), -сны ачаар (thanks to, positive), … -д хүргэж байна (is leading to). Хөдөөнөөс хот руу шилжих хөдөлгөөн нэмэгдсэний улмаас нийслэлийн дэд бүтэц ачааллаа даахгүй болжээ. (As a result of increased migration to the city, the capital's infrastructure can no longer cope.)",
      "Шалтгааныг холбохдоо: -снаас үүдэн, -сны улмаас (ихэвчлэн сөрөг), -сны ачаар (эерэг), … -д хүргэж байна. Хөдөөнөөс хот руу шилжих хөдөлгөөн нэмэгдсэний улмаас нийслэлийн дэд бүтэц ачааллаа даахгүй болжээ.",
    ),
  ],
  [
    v("хүн ам зүй", "khün am züi", "demography"),
    v("хотжилт", "khotjilt", "urbanisation"),
    v("шилжин суурьших", "shiljin suur'shikh", "to migrate and settle"),
    v("ахмад настан", "akhmad nastan", "senior citizen"),
    v("тэтгэвэр", "tetgever", "pension"),
    v("үе хоорондын", "üe khoorondiin", "intergenerational"),
    v("улмаас", "ulmaas", "as a result of"),
    v("ачаар", "achaar", "thanks to"),
  ],
  [
    ex("Хотжилт хурдацтай явагдаж байна.", "Khotjilt khurdatstai yavagdaj baina.", "Urbanisation is proceeding rapidly."),
    ex("Ахмад настнууд тэтгэврээ сар бүр авдаг.", "Akhmad nastnuud tetgevree sar bür avdag.", "Senior citizens receive their pension every month."),
    ex("Эмнэлгийн тусламж сайжирсны ачаар хүүхдийн эндэгдэл буурсан.", "Emnelgiin tuslamj saijirsnii achaar khüükhdiin endegdel buursan.", "Thanks to better medical care, child mortality has fallen."),
    ex("Үе хоорондын ялгаа гэр бүлд маргаан үүсгэх нь бий.", "Üe khoorondiin yalgaa ger büld margaan üüsgekh n' bii.", "The generation gap sometimes causes arguments in families."),
  ],
  [
    Q("q1", "Which connector is positive (“thanks to”)?", "Аль нь эерэг “thanks to” вэ?", ["-сны ачаар", "-сны улмаас", "-снаас үүдэн"], 0),
    Q("q2", "“Urbanisation” is…", "“Urbanisation” гэдэг нь…", ["хотжилт", "хүн ам зүй", "шилжих"], 0),
    Q("q3", "Roughly what share of Mongolians live in Ulaanbaatar?", "Монголчуудын хэдэн хувь нь Улаанбаатарт амьдардаг вэ?", ["about half", "about 10%", "about 90%"], 0),
    Q("q4", "“Pension” is…", "“Pension” гэдэг нь…", ["тэтгэвэр", "тэтгэлэг", "цалин"], 0),
  ],
);

const module4 = mod(
  4,
  "health-and-society",
  ["Health and society", "Эрүүл мэнд ба нийгэм"],
  ["Public and mental health, traditional medicine, hedging and social change.", "Нийгмийн болон сэтгэцийн эрүүл мэнд, уламжлалт анагаах ухаан, магадлал, нийгмийн өөрчлөлт."],
  [publicHealth, mentalHealth, traditionalMedicine, hedging, ageingFamily],
);

/* ───────────── Module 5: Thought and belief ───────────── */

const buddhism = L(
  "c1-buddhism",
  "Buddhism in Mongolia",
  "Монгол дахь Бурхны шашин",
  "History, monasteries and Buddhist vocabulary.",
  "Түүх, хийд, бурхны шашны үгс.",
  22,
  [
    T(
      "Revival after repression",
      "Хэлмэгдлээс сэргэлт хүртэл",
      "Tibetan Buddhism became the main religion of the Mongols in the sixteenth century, after Altan Khan met the Third Dalai Lama in 1578. The first Bogd, Zanabazar (Өндөр гэгээн Занабазар, 1635–1723), was a great sculptor and created the Soyombo script. In the 1930s most monasteries were destroyed and thousands of lamas killed during the political repression (улс төрийн хэлмэгдүүлэлт). Since 1990 Buddhism has revived: Гандантэгчэнлин хийд in Ulaanbaatar is the centre.\n\nWords: бурхан (Buddha, deity), лам (monk), хийд (monastery), сүм (temple), ном унших (to recite scriptures), мөргөх (to pray, bow), буян (merit), үйлийн үр (karma).",
      "Төвдийн бурхны шашин XVI зуунд, 1578 онд Алтан хаан III Далай ламтай уулзсаны дараа Монголд дэлгэрсэн. Анхны Богд Өндөр гэгээн Занабазар (1635–1723) нь агуу урлаач байсан бөгөөд Соёмбо үсгийг зохиосон. 1930-аад онд улс төрийн хэлмэгдүүлэлтийн үеэр ихэнх хийдийг устгаж, олон мянган ламыг хороосон. 1990 оноос бурхны шашин сэргэж, Гандантэгчэнлин хийд төв нь болжээ.\n\nҮгс: бурхан, лам, хийд, сүм, ном унших, мөргөх, буян, үйлийн үр.",
    ),
    T(
      "Talking about belief respectfully",
      "Шүтлэгийн тухай хүндэтгэлтэй ярих",
      "Use neutral verbs: шүтэх (to worship, follow), итгэх (to believe), сүсэгтэн (believer), сүсэг бишрэл (faith, devotion). In a temple: малгайгаа авах (take off your hat), цагийн зүүний дагуу эргэх (walk clockwise), хүрд эргүүлэх (turn the prayer wheel). Ask politely: Энд зураг авч болох уу? (May I take photos here?)",
      "Төвийг сахисан үг хэрэглэ: шүтэх, итгэх, сүсэгтэн, сүсэг бишрэл. Сүмд: малгайгаа авах, цагийн зүүний дагуу эргэх, хүрд эргүүлэх. Эелдэг асуух: Энд зураг авч болох уу?",
    ),
  ],
  [
    v("хийд", "khiid", "monastery"),
    v("лам", "lam", "lama, monk"),
    v("мөргөх", "mörgökh", "to pray, bow"),
    v("сүсэгтэн", "süsegten", "believer"),
    v("буян", "buyan", "merit, good deeds"),
    v("үйлийн үр", "üiliin ür", "karma"),
    v("хэлмэгдүүлэлт", "khelmegdüülelt", "political repression"),
    v("хүрд", "khürd", "prayer wheel"),
  ],
  [
    ex("Тэр сар шинэ бүр хийдэд очиж мөргөдөг.", "Ter sar shine bür khiided ochij mörgödög.", "She goes to the monastery to pray at every new moon."),
    ex("Хэлмэгдүүлэлтийн үеэр олон хийд устгагдсан.", "Khelmegdüüleltiin üeer olon khiid ustgagdsan.", "Many monasteries were destroyed during the repression."),
    ex("Буян үйлдвэл сайн үйлийн үр авчирна гэж үздэг.", "Buyan üildvel sain üiliin ür avchirna gej üzdeg.", "It is believed that doing good deeds brings good karma."),
    ex("Сүмд цагийн зүүний дагуу эргэдэг.", "Sümd tsagiin züünii daguu ergedeg.", "In a temple you walk clockwise."),
  ],
  [
    Q("q1", "Who created the Soyombo script?", "Соёмбо үсгийг хэн зохиосон бэ?", ["Zanabazar", "Chinggis Khaan", "Natsagdorj"], 0),
    Q("q2", "“Karma” is…", "“Karma” гэдэг нь…", ["үйлийн үр", "буян", "сүсэг"], 0),
    Q("q3", "In which direction do you walk in a temple?", "Сүмд ямар чиглэлд эргэдэг вэ?", ["clockwise", "anticlockwise", "it does not matter"], 0),
    Q("q4", "“Political repression” is…", "“Political repression” гэдэг нь…", ["хэлмэгдүүлэлт", "хувьсгал", "сэргэлт"], 0),
  ],
);

const shamanism = L(
  "c1-shamanism-tengri",
  "Shamanism and Tengri belief",
  "Бөө мөргөл ба тэнгэр шүтлэг",
  "The older beliefs: Eternal Blue Sky, ovoo and nature spirits.",
  "Эртний шүтлэг: Мөнх хөх тэнгэр, овоо, байгалийн эзэд.",
  21,
  [
    T(
      "Sky, earth and spirits",
      "Тэнгэр, газар, эзэд",
      "Before Buddhism the Mongols worshipped Мөнх хөх тэнгэр (the Eternal Blue Sky) and Этүгэн эх (Mother Earth). Chinggis Khaan's decrees begin Мөнх тэнгэрийн хүчин дор (Under the power of the Eternal Sky). Shamans (бөө, female удган) mediate with spirits (онгод) and with the masters of places (газрын эзэн, усны эзэн). The овоо, a cairn on a pass or hill, is circled three times clockwise while adding a stone; people offer milk (сүү өргөх) and blue silk scarves (хадаг).\n\nMany Mongolians today combine Buddhism, shamanic custom and modern life without contradiction.",
      "Бурхны шашнаас өмнө монголчууд Мөнх хөх тэнгэр, Этүгэн эхийг шүтэж байжээ. Чингис хааны зарлиг “Мөнх тэнгэрийн хүчин дор” гэж эхэлдэг. Бөө, удган онгодтой холбогдож, газар усны эздэд тахил өргөдөг. Даваа, толгойн овоог цагийн зүүний дагуу гурав тойрч, чулуу нэмж, сүү өргөж, хадаг уядаг.\n\nӨнөөдөр олон монгол хүн бурхны шашин, бөөгийн заншил, орчин үеийн амьдралыг зөрчилгүй хослуулдаг.",
    ),
    T(
      "Reported belief: гэдэг, гэж үздэг, гэлцдэг",
      "Итгэл үнэмшлийг дамжуулах",
      "When describing beliefs you do not necessarily share, use reporting forms: … гэдэг (it is said), … гэж үздэг (it is held that), … гэлцдэг (people say among themselves), … гэх домог бий (there is a legend that). Овоог тойрвол аян замд саад гарахгүй гэдэг. (It is said that if you circle the ovoo your journey will go smoothly.) This keeps your own voice neutral.",
      "Өөрийн хуваалцдаггүй итгэл үнэмшлийг тайлбарлахдаа: … гэдэг, … гэж үздэг, … гэлцдэг, … гэх домог бий. Овоог тойрвол аян замд саад гарахгүй гэдэг. Ингэснээр өөрийн байр суурийг төвийг сахисан байлгана.",
    ),
  ],
  [
    v("Мөнх хөх тэнгэр", "Mönkh khökh tenger", "Eternal Blue Sky"),
    v("бөө", "böö", "shaman"),
    v("удган", "udgan", "female shaman"),
    v("онгод", "ongod", "spirits"),
    v("овоо", "ovoo", "sacred cairn"),
    v("хадаг", "khadag", "ceremonial silk scarf"),
    v("тахил", "takhil", "offering, sacrifice"),
    v("гэлцдэг", "geltsdeg", "people say"),
  ],
  [
    ex("Аянд гарахын өмнө овоог гурав тойрдог.", "Ayand garakhiin ömnö ovoog gurav toirdog.", "Before setting out on a journey people circle the ovoo three times."),
    ex("Монголчууд эрт дээр үеэс тэнгэрийг шүтэж ирсэн.", "Mongolchuud ert deer üees tengeriig shütej irsen.", "Mongols have worshipped the sky since ancient times."),
    ex("Уулын эзэн уурлавал цас шуурга болно гэлцдэг.", "Uuliin ezen uurlaval tsas shuurga bolno geltsdeg.", "People say that if the master of the mountain is angry, there will be a snowstorm."),
    ex("Хүндэтгэлийн тэмдэг болгож хөх хадаг барьдаг.", "Khündetgeliin temdeg bolgoj khökh khadag baridag.", "A blue khadag is offered as a sign of respect."),
  ],
  [
    Q("q1", "How many times do people circle an ovoo?", "Овоог хэдэн удаа тойрдог вэ?", ["three", "one", "nine"], 0),
    Q("q2", "A female shaman is called…", "Эмэгтэй бөөг юу гэдэг вэ?", ["удган", "лам", "бариач"], 0),
    Q("q3", "Which form reports a belief neutrally?", "Аль хэлбэр итгэл үнэмшлийг төвийг сахин дамжуулах вэ?", ["… гэж үздэг", "… гарцаагүй", "… ёстой"], 0),
    Q("q4", "How do Chinggis Khaan's decrees begin?", "Чингис хааны зарлиг юугаар эхэлдэг вэ?", ["Мөнх тэнгэрийн хүчин дор", "Эрхэм хүндэт", "Сайн байна уу"], 0),
  ],
);

const ethicsDebate = L(
  "c1-ethics",
  "Ethics and values",
  "Ёс зүй ба үнэт зүйл",
  "Debate moral questions using abstract vocabulary.",
  "Хийсвэр үгсээр ёс суртахууны асуудлыг хэлэлцэх.",
  21,
  [
    T(
      "Abstract nouns of value",
      "Үнэт зүйлийн хийсвэр нэр",
      "ёс зүй (ethics), ёс суртахуун (morality), үнэт зүйл (value), шударга ёс (justice), эрх чөлөө (freedom), хариуцлага (responsibility), хүлээцтэй байдал (tolerance), энэрэл (compassion), нэр төр (dignity, honour), ичгүүр (shame), ухамсар (conscience). Traditional Mongolian values stress respect for elders (ахмадаа хүндлэх), hospitality (зочломтгой зан) and keeping one's word (амласандаа хүрэх).",
      "Ёс зүй, ёс суртахуун, үнэт зүйл, шударга ёс, эрх чөлөө, хариуцлага, хүлээцтэй байдал, энэрэл, нэр төр, ичгүүр, ухамсар. Монголын уламжлалт үнэт зүйл нь ахмадаа хүндлэх, зочломтгой зан, амласандаа хүрэхийг эрхэмлэдэг.",
    ),
    T(
      "Concession: -сан ч гэсэн, -тал, хэдийгээр … ч",
      "Буулт: -сан ч гэсэн, хэдийгээр … ч",
      "Strong concessive structures make arguments subtle: хэдийгээр … ч (although): Хэдийгээр энэ шийдвэр хатуу ч шударга. (Although this decision is harsh, it is fair.) -сан ч гэсэн (even if, even though): Хохирол бага байсан ч гэсэн хариуцлага хүлээх ёстой. (Even though the damage was small, one must take responsibility.) -тал(аа) (while, despite): Мэдсээр байтлаа юу ч хэлээгүй. (Despite knowing, he said nothing.)",
      "Буултын хүчтэй бүтэц маргааныг нарийн болгоно: хэдийгээр … ч: Хэдийгээр энэ шийдвэр хатуу ч шударга. -сан ч гэсэн: Хохирол бага байсан ч гэсэн хариуцлага хүлээх ёстой. -тал(аа): Мэдсээр байтлаа юу ч хэлээгүй.",
    ),
  ],
  [
    v("ёс зүй", "yos züi", "ethics"),
    v("ёс суртахуун", "yos surtakhuun", "morality"),
    v("үнэт зүйл", "ünet züil", "value"),
    v("шударга ёс", "shudarga yos", "justice"),
    v("нэр төр", "ner tör", "dignity, honour"),
    v("ухамсар", "ukhamsar", "conscience, awareness"),
    v("хэдийгээр … ч", "khediigeer … ch", "although"),
    v("энэрэл", "enerel", "compassion"),
  ],
  [
    ex("Хэдийгээр тэр залуу ч их хариуцлагатай.", "Khediigeer ter zaluu ch ikh khariutslagatai.", "Although he is young, he is very responsible."),
    ex("Алдаа гаргасан ч гэсэн нэр төрөө хадгалах хэрэгтэй.", "Aldaa gargasan ch gesen ner töröö khadgalakh kheregtei.", "Even if you make a mistake, you should keep your dignity."),
    ex("Тэр үнэнийг мэдсээр байтлаа чимээгүй байсан.", "Ter üneniig medseer baitlaa chimeegüi baisan.", "Despite knowing the truth, he stayed silent."),
    ex("Амласандаа хүрэх нь монголчуудын эрхэмлэдэг үнэт зүйл.", "Amlasandaa khürekh n' mongolchuudiin erkhemledeg ünet züil.", "Keeping one's word is a value Mongolians hold dear."),
  ],
  [
    Q("q1", "Complete: ___ энэ шийдвэр хатуу ч шударга.", "Нөхөж бич: ___ энэ шийдвэр хатуу ч шударга.", ["Хэдийгээр", "Учир нь", "Тиймээс"], 0),
    Q("q2", "“Dignity, honour” is…", "“Dignity” гэдэг нь…", ["нэр төр", "ичгүүр", "ухамсар"], 0),
    Q("q3", "мэдсээр байтлаа means…", "“Мэдсээр байтлаа” гэдэг нь…", ["despite knowing", "because he knew", "after he knew"], 0),
    Q("q4", "“Justice” is…", "“Justice” гэдэг нь…", ["шударга ёс", "энэрэл", "эрх чөлөө"], 0),
  ],
);

const nomadicWorldview = L(
  "c1-nomadic-worldview",
  "The nomadic worldview",
  "Нүүдэлчний ертөнцийг үзэх үзэл",
  "Harmony with nature, taboos (цээр) and the philosophy of mobility.",
  "Байгальтай зохицох, цээр, нүүдлийн гүн ухаан.",
  20,
  [
    T(
      "Living with nature",
      "Байгальтай зохицон амьдрах",
      "Nomadic thought sees people as part of nature, not its masters. Many traditional taboos (цээр) protect the environment: do not pollute water (усыг бохирдуулахгүй), do not dig the earth without reason (газар ухахгүй), do not cut green trees (ногоон мод огтлохгүй), do not kill young animals in spring. Mobility (нүүдэл) lets pasture recover. Scholars describe this as an эко соёл (ecological culture). The phrase Эх байгаль (Mother Nature) shows the respectful attitude.",
      "Нүүдэлчний сэтгэлгээ хүнийг байгалийн эзэн бус, нэг хэсэг гэж үздэг. Олон уламжлалт цээр байгаль орчныг хамгаалдаг: усыг бохирдуулахгүй, газар дэмий ухахгүй, ногоон мод огтлохгүй, хаврын төлийг алахгүй. Нүүдэл бэлчээрийг сэргэх боломж олгоно. Эрдэмтэд үүнийг эко соёл гэж тодорхойлдог. “Эх байгаль” гэдэг хэллэг хүндэтгэлтэй хандлагыг харуулна.",
    ),
    T(
      "Generalising: -даг, ихэвчлэн, ерөнхийдөө",
      "Ерөнхийлөн хэлэх",
      "When talking about a culture, avoid stereotypes by hedging generalisations: ихэвчлэн (usually), ерөнхийдөө (generally), дийлэнх нь (the majority), зарим (some), уламжлалт байдлаар (traditionally). Compare: Монголчууд байгалиа хайрладаг. (a sweeping claim) → Уламжлалт байдлаар монголчууд байгальд хүндэтгэлтэй ханддаг. (Traditionally, Mongolians treat nature with respect.)",
      "Соёлын тухай ярихдаа хэвшмэл ойлголтоос зайлсхийн ерөнхийлөлтийг зөөлрүүл: ихэвчлэн, ерөнхийдөө, дийлэнх нь, зарим, уламжлалт байдлаар. Харьцуул: Монголчууд байгалиа хайрладаг. → Уламжлалт байдлаар монголчууд байгальд хүндэтгэлтэй ханддаг.",
    ),
  ],
  [
    v("цээр", "tseer", "taboo"),
    v("нүүдэл", "nüüdel", "nomadic migration"),
    v("бэлчээр", "belcheer", "pasture"),
    v("Эх байгаль", "Ekh baigal'", "Mother Nature"),
    v("зохицох", "zokhitsokh", "to be in harmony"),
    v("ертөнцийг үзэх үзэл", "yertöntsiig üzekh üzel", "worldview"),
    v("ерөнхийдөө", "yerönkhiidöö", "generally"),
    v("дийлэнх", "diilenkh", "majority"),
  ],
  [
    ex("Усанд бохир юм хаяхыг цээрлэдэг.", "Usand bokhir yum khayakhiig tseerledeg.", "Throwing dirty things into water is taboo."),
    ex("Нүүдэл бэлчээрийг сэргээх боломж олгодог.", "Nüüdel belcheeriig sergeekh bolomj olgodog.", "Migration gives pasture a chance to recover."),
    ex("Ерөнхийдөө малчид цаг агаарыг сайн мэддэг.", "Yerönkhiidöö malchid tsag agaariig sain meddeg.", "Generally, herders know the weather well."),
    ex("Нүүдэлчид байгальтай зохицон амьдарч ирсэн.", "Nüüdelchid baigal'tai zokhitson am'darch irsen.", "Nomads have lived in harmony with nature."),
  ],
  [
    Q("q1", "“Taboo” in Mongolian is…", "“Taboo” гэдэг нь…", ["цээр", "ёс", "заншил"], 0),
    Q("q2", "Which phrase hedges a generalisation?", "Аль хэллэг ерөнхийлөлтийг зөөлрүүлэх вэ?", ["уламжлалт байдлаар", "үргэлж, бүгд", "гарцаагүй"], 0),
    Q("q3", "Which is a traditional taboo?", "Аль нь уламжлалт цээр вэ?", ["polluting water", "drinking tea", "riding a horse"], 0),
    Q("q4", "“Worldview” is…", "“Worldview” гэдэг нь…", ["ертөнцийг үзэх үзэл", "Эх байгаль", "бэлчээр"], 0),
  ],
);

const philosophyArgument = L(
  "c1-structured-argument",
  "Building a structured argument",
  "Бүтэцтэй үндэслэл гаргах",
  "Thesis, reasons, counter-argument and conclusion in spoken Mongolian.",
  "Үндсэн санаа, үндэслэл, эсрэг санаа, дүгнэлтийг амаар илэрхийлэх.",
  23,
  [
    T(
      "The four steps",
      "Дөрвөн алхам",
      "A C1 speaker can hold the floor for two minutes with a clear structure. 1. Thesis: Би … гэж үзэж байна. 2. Reasons: Нэгдүгээрт … Хоёрдугаарт … Үүнээс гадна … 3. Counter-argument: Мэдээж, зарим хүн … гэж маргаж магадгүй. Гэвч … 4. Conclusion: Дүгнэж хэлэхэд … / Тиймээс би … гэсэн байр суурьтай байна.\n\nThis pattern works for debates, interviews and the final assessment of this course.",
      "C1 түвшний хүн хоёр минут тодорхой бүтэцтэй ярьж чадна. 1. Үндсэн санаа: Би … гэж үзэж байна. 2. Үндэслэл: Нэгдүгээрт … Хоёрдугаарт … Үүнээс гадна … 3. Эсрэг санаа: Мэдээж, зарим хүн … гэж маргаж магадгүй. Гэвч … 4. Дүгнэлт: Дүгнэж хэлэхэд … / Тиймээс би … гэсэн байр суурьтай байна.\n\nЭнэ загвар мэтгэлцээн, ярилцлага, энэ курсийн эцсийн шалгалтад тохирно.",
    ),
    T(
      "Sample: should tourism in sacred places be limited?",
      "Жишээ: Тахилгат газарт аялал жуулчлалыг хязгаарлах уу?",
      "Би тахилгат газарт аялал жуулчлалыг хязгаарлах хэрэгтэй гэж үзэж байна. Нэгдүгээрт, жуулчдын тоо хэт өсвөл байгаль сүйдэх болзошгүй. Хоёрдугаарт, эдгээр газар бол сүсэгтнүүдийн ариун газар. Мэдээж, аялал жуулчлал орон нутагт орлого авчирдаг гэж маргаж болно. Гэвч зохистой хязгаарлалт урт хугацаанд илүү ашигтай. Тиймээс би хязгаарлах талд байна.",
      "Энэ жишээ бичвэрийг чангаар уншиж, дараа нь өөр сэдвээр ижил бүтэцтэй үг хэлж дасгал хий. Тахилгат газар, хотын тээвэр, хүүхдийн гар утас зэрэг сэдэв сонгож болно.",
    ),
  ],
  [
    v("байр суурь", "bair suur'", "position, stance"),
    v("нэгдүгээрт", "negdügeert", "firstly"),
    v("үүнээс гадна", "üünees gadna", "besides this"),
    v("маргах", "margakh", "to argue"),
    v("гэвч", "gevch", "however, but (formal)"),
    v("дүгнэж хэлэхэд", "dügnej khelekhed", "to conclude"),
    v("тахилгат газар", "takhilgat gazar", "sacred site"),
    v("зохистой", "zokhistoi", "appropriate, reasonable"),
  ],
  [
    ex("Би энэ саналыг дэмжих талд байна.", "Bi ene sanaliig demjikh tald baina.", "I am in favour of this proposal."),
    ex("Мэдээж, зарим хүн өөрөөр бодож магадгүй.", "Medeej, zarim khün ööröör bodoj magadgüi.", "Of course, some people may think differently."),
    ex("Дүгнэж хэлэхэд, давуу тал нь сул талаасаа илүү.", "Dügnej khelekhed, davuu tal n' sul talaasaa ilüü.", "To conclude, the advantages outweigh the disadvantages."),
    ex("Үүнээс гадна, зардал ч бага.", "Üünees gadna, zardal ch baga.", "Besides this, the cost is also low."),
  ],
  [
    Q("q1", "Which phrase introduces a counter-argument?", "Аль хэллэг эсрэг санааг оруулах вэ?", ["Мэдээж, зарим хүн … гэж маргаж магадгүй.", "Нэгдүгээрт", "Дүгнэж хэлэхэд"], 0),
    Q("q2", "“Position, stance” is…", "“Stance” гэдэг нь…", ["байр суурь", "үндэслэл", "дүгнэлт"], 0),
    Q("q3", "What comes last in the four-step structure?", "Дөрвөн алхамын хамгийн сүүлд юу ирэх вэ?", ["conclusion", "thesis", "reasons"], 0),
    Q("q4", "“I am in favour” is…", "“I am in favour” гэдэг нь…", ["Би … талд байна.", "Би … эсрэг байна.", "Би мэдэхгүй."], 0),
  ],
);

const module5 = mod(
  5,
  "thought-and-belief",
  ["Thought and belief", "Сэтгэлгээ ба шүтлэг"],
  ["Buddhism, shamanism and Tengri belief, ethics, the nomadic worldview and structured argument.", "Бурхны шашин, бөө мөргөл, тэнгэр шүтлэг, ёс зүй, нүүдэлчний үзэл, бүтэцтэй үндэслэл."],
  [buddhism, shamanism, ethicsDebate, nomadicWorldview, philosophyArgument],
);

export const mongolianC1Part1: Module[] = [module1, module2, module3, module4, module5];
