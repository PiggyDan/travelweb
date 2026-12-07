import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* English — C2 (Mastery), for Mongolian speakers. Modules 1–3. DRAFT, to be checked by an English teacher. */

/* ───────────── Module 1: Nuance and register ───────────── */

const m1 = [
  L(
    "c2-connotation",
    ["Connotation: the feeling behind the word", "Далд утга: үгийн цаад мэдрэмж"],
    ["Choose between near-synonyms by their connotation: positive, negative or neutral.", "Ойролцоо утгатай үгсийн далд утгыг (эерэг, сөрөг, төвийг сахисан) ялгаж сонгох."],
    25,
    [
      T(
        "Same meaning, different attitude",
        "Ижил утга, өөр хандлага",
        "At C2, choosing the right word is less about meaning (denotation) than about attitude (connotation). Slim, thin and skinny all describe a person with little fat, but slim is admiring, thin is neutral and skinny is often critical. Similarly: thrifty (positive) / economical (neutral) / stingy (negative); confident / self-assured / arrogant; curious / inquisitive / nosy; firm / determined / obstinate; a regime (negative) vs a government (neutral); a freedom fighter vs a rebel vs an insurgent.\n\nJournalists and politicians choose words with care because connotation shapes the reader's judgement before any argument is made. A tax cut and tax relief describe the same policy, but relief implies that the tax was a burden.",
        "C2 түвшинд зөв үг сонгох нь утга (denotation)-аас илүү хандлага (connotation)-тай холбоотой. Slim, thin, skinny бүгд туранхай хүнийг тодорхойлох боловч slim нь биширсэн, thin нь төвийг сахисан, skinny нь ихэвчлэн шүүмжилсэн. Үүнтэй адил: thrifty (эерэг: хэмнэлттэй) / economical (төвийг сахисан) / stingy (сөрөг: харамч); confident / self-assured / arrogant; curious / inquisitive / nosy (бусдын хэрэгт хошуу дүрдэг); firm / determined / obstinate; a regime (сөрөг: дэглэм) ба a government (төвийг сахисан: засгийн газар); a freedom fighter (эрх чөлөөний төлөө тэмцэгч) ба a rebel (босогч) ба an insurgent (зэвсэгт босогч).\n\nСэтгүүлч, улс төрчид үгээ болгоомжтой сонгодог, учир нь далд утга ямар ч аргумент гарахаас өмнө уншигчийн дүгнэлтийг бүрдүүлдэг. A tax cut ба tax relief нь нэг бодлогыг тодорхойлох ч relief нь татвар нь дарамт байсан гэсэн санааг агуулна.",
      ),
      T(
        "Loaded language and neutrality",
        "Ачаалалтай хэл ба төвийг сахих",
        "Loaded language carries strong connotations designed to influence: a bloated bureaucracy, a radical agenda, a heroic stand, a reckless gamble. When you want to sound neutral, as in academic writing or reporting, replace loaded words with descriptive ones: bloated → large; radical → far-reaching; reckless → high-risk.\n\nConversely, in persuasive writing, a well-chosen connotation can be more effective than a paragraph of argument. The skill at C2 is to notice connotation in what you read and to control it in what you write.",
        "Ачаалалтай хэл (loaded language) нь нөлөөлөх зорилготой хүчтэй далд утгатай: a bloated bureaucracy (хавдсан хүнд суртал), a radical agenda, a heroic stand, a reckless gamble (хайхрамжгүй бооцоо). Эрдэм шинжилгээний бичвэр, мэдээлэл гэх мэт төвийг сахисан сонсогдохыг хүсвэл ачаалалтай үгийг тайлбарлах үгээр соль: bloated → large; radical → far-reaching; reckless → high-risk.\n\nЭсрэгээрээ итгүүлэх бичвэрт сайн сонгосон далд утга нэг догол мөр аргументаас илүү үр дүнтэй байж болно. C2 түвшний ур чадвар бол уншсан зүйлдээ далд утгыг анзаарч, бичсэн зүйлдээ түүнийг удирдах явдал.",
      ),
    ],
    [
      ["connotation", "конэтэйшн", "the feeling or idea suggested by a word", "далд утга"],
      ["denotation", "дийноутэйшн", "the literal meaning of a word", "шууд утга"],
      ["stingy", "стинжи", "unwilling to spend money", "харамч"],
      ["nosy", "ноузи", "too interested in other people's affairs", "бусдын хэрэгт хошуу дүрдэг"],
      ["obstinate", "обстинэт", "refusing to change your opinion", "зөрүүд"],
      ["loaded", "лоудид", "carrying hidden emotional meaning", "ачаалалтай, далд санаатай"],
      ["bloated", "блоутид", "too large and inefficient", "хавдсан, хэт томорсон"],
    ],
    [
      ["Calling it 'tax relief' implies that taxes are a burden.", "колинг ит тэкс рилийф имплайз зэт тэксиз ар э бёрдн", "'Татварын хөнгөлөлт' гэж нэрлэх нь татварыг дарамт гэж далдуур хэлж байна."],
      ["He isn't stingy; he's simply careful with money.", "хи изнт стинжи; хиз симпли кэфул уиз мани", "Тэр харамч биш, зүгээр л мөнгөнд болгоомжтой."],
      ["The report avoids loaded language and sticks to the facts.", "зэ рипорт эвойдз лоудид лэнгуиж энд стикс ту зэ фэктс", "Тайлан ачаалалтай үгнээс зайлсхийж, баримтандаа үнэнч байна."],
      ["My neighbour is a little nosy, but she means well.", "май нэйбэр из э литл ноузи, бат ши мийнз уэл", "Хөрш маань жаахан хошуу дүрэх дуртай ч сайн санаатай."],
    ],
    [
      ["Which word has the most negative connotation?", "Аль үг хамгийн сөрөг далд утгатай вэ?", ["slim", "slender", "skinny", "thin"], 2],
      ["'Denotation' means…", "'Denotation' гэдэг нь…", ["the literal meaning", "the emotional meaning", "a loaded word", "a synonym"], 0],
      ["Which phrase sounds the most neutral?", "Аль хэллэг хамгийн төвийг сахисан сонсогдох вэ?", ["a bloated bureaucracy", "a large administration", "a reckless bureaucracy", "a monstrous bureaucracy"], 1],
      ["'Inquisitive' compared with 'nosy' is…", "'Inquisitive' нь 'nosy'-той харьцуулахад…", ["more negative", "exactly the same", "unrelated", "more positive"], 3],
    ],
  ),
  L(
    "c2-collocation-precision",
    ["Precise collocation", "Нарийн хоршоо үг"],
    ["Sound natural by using the word partnerships that expert speakers use: heavy rain, bitterly cold, deeply regret.", "Мэргэжлийн хэлтнүүдийн хэрэглэдэг үгийн хослолоор байгалийн сонсогдох: heavy rain, bitterly cold, deeply regret."],
    25,
    [
      T(
        "Why collocation matters",
        "Хоршоо үг яагаад чухал вэ",
        "Collocations are words that typically go together. Grammar allows strong rain, but English speakers say heavy rain; we say a strong wind but not a heavy wind. Errors in collocation rarely block understanding, but they immediately mark a speaker as non-native. At C2 the goal is not only correctness but naturalness.\n\nAdverb + adjective: bitterly cold / disappointed, deeply moving / concerned, highly unlikely / successful, painfully slow / aware, utterly ridiculous, fully aware, widely regarded, sorely missed.\nVerb + noun: pose a threat, wage a campaign, harbour doubts, meet a deadline, bear responsibility, strike a balance, draw a distinction, lodge a complaint, run a risk.\nAdjective + noun: a sweeping generalisation, a vested interest, a glaring error, a sharp contrast, a tacit agreement, a hollow victory.",
        "Collocation гэдэг нь ихэвчлэн хамт ирдэг үгс. Дүрмийн хувьд strong rain гэж болох ч англи хэлтнүүд heavy rain гэдэг; a strong wind гэх боловч a heavy wind гэдэггүй. Хоршоо үгийн алдаа ойлголтыг ховор саатуулдаг ч ярьж буй хүнийг тэр дороо төрөлх хэлтэн биш гэдгийг илтгэнэ. C2 түвшний зорилго нь зөвхөн зөв байх биш, байгалийн байх.\n\nДайвар үг + тэмдэг нэр: bitterly cold / disappointed (хахир хүйтэн / ихэд урам хугарсан), deeply moving / concerned, highly unlikely / successful, painfully slow / aware, utterly ridiculous, fully aware, widely regarded, sorely missed (ихэд санагдах).\nҮйл үг + нэр үг: pose a threat (аюул учруулах), wage a campaign (кампанит ажил өрнүүлэх), harbour doubts (эргэлзээ тээх), meet a deadline, bear responsibility, strike a balance (тэнцвэр олох), draw a distinction (ялгаа гаргах), lodge a complaint (гомдол гаргах), run a risk.\nТэмдэг нэр + нэр үг: a sweeping generalisation (хэт ерөнхийлсөн дүгнэлт), a vested interest (хувийн ашиг сонирхол), a glaring error (илт алдаа), a sharp contrast, a tacit agreement (дуугүй зөвшөөрөл), a hollow victory (хоосон ялалт).",
      ),
      T(
        "How to learn them",
        "Хэрхэн сурах вэ",
        "Learn words in chunks, not alone: instead of 'doubt (n.)', record 'harbour / cast / raise / dispel doubts'. Use a collocation dictionary or a corpus to check: if 'make a crime' sounds wrong, search and find 'commit a crime'. Notice that many collocations have a Mongolian equivalent with a different verb: 'алдаа гаргах' is make a mistake, not 'give out a mistake'; 'шийдвэр гаргах' is make / take a decision.\n\nReading widely is the most reliable way to absorb collocations. When a combination catches your eye, write down the whole phrase with an example sentence.",
        "Үгийг дангаар нь биш бүлэгээр нь сур: 'doubt (n.)' гэхийн оронд 'harbour / cast / raise / dispel doubts' гэж тэмдэглэ. Хоршоо үгийн толь эсвэл корпус ашиглан шалга: 'make a crime' буруу сонсогдвол хайж, 'commit a crime'-ийг ол. Олон хоршоо үг монгол хэлэнд өөр үйл үгтэй дүйцэлтэйг анзаар: 'алдаа гаргах' нь make a mistake, 'give out a mistake' биш; 'шийдвэр гаргах' нь make / take a decision.\n\nӨргөн унших нь хоршоо үгийг шингээх хамгийн найдвартай арга. Нэг хослол анхаарал татвал жишээ өгүүлбэртэй нь бүтэн хэллэгээр нь тэмдэглэ.",
      ),
    ],
    [
      ["collocation", "колэкэйшн", "words that are often used together", "хоршоо үг"],
      ["harbour doubts", "харбэр даутс", "to keep doubts in your mind", "эргэлзээ тээх"],
      ["strike a balance", "страйк э бэлэнс", "to find a fair middle position", "тэнцвэр олох"],
      ["sweeping", "свийпинг", "too general, ignoring details", "хэт ерөнхий"],
      ["vested interest", "вэстид интрэст", "a personal reason for wanting something to happen", "хувийн ашиг сонирхол"],
      ["glaring", "глэринг", "very obvious (of something bad)", "илт, тод"],
      ["tacit", "тэсит", "understood without being said", "дуугүй, далд"],
      ["sorely", "сорли", "very much (of need or absence)", "ихэд"],
    ],
    [
      ["It was bitterly cold on the morning of the festival.", "ит уоз битэли коулд он зэ морнинг ов зэ фэстивэл", "Баярын өглөө хахир хүйтэн байв."],
      ["We need to strike a balance between growth and conservation.", "уи нийд ту страйк э бэлэнс битвийн гроус энд консэвэйшн", "Бид өсөлт ба байгаль хамгаалал хоёрын тэнцвэрийг олох хэрэгтэй."],
      ["The report contains several glaring errors.", "зэ рипорт кэнтэйнз сэврэл глэринг эрэз", "Тайланд хэд хэдэн илт алдаа бий."],
      ["Some investors have a vested interest in delaying reform.", "сам инвэстэз хэв э вэстид интрэст ин дилэйинг риформ", "Зарим хөрөнгө оруулагч шинэчлэлийг хойшлуулахад хувийн ашиг сонирхолтой."],
    ],
    [
      ["Which collocation is natural?", "Аль хоршоо үг байгалийн вэ?", ["strong rain", "heavy rain", "big rain", "thick rain"], 1],
      ["Complete: 'The new virus ___ a serious threat.'", "Нөхөж бич: 'The new virus ___ a serious threat.'", ["makes", "does", "gives", "poses"], 3],
      ["A 'tacit agreement' is one that is…", "'Tacit agreement' гэдэг нь…", ["understood without being said", "written in a contract", "broken", "made in public"], 0],
      ["Which adverb best completes 'highly ___'?", "'Highly ___'-ийг аль үг хамгийн сайн нөхөх вэ?", ["cold", "slow", "unlikely", "ridiculous"], 2],
    ],
  ),
  L(
    "c2-irony-understatement",
    ["Irony, understatement and tone", "Ёжлол, дутуу илэрхийлэл, өнгө аяс"],
    ["Recognise and use irony, understatement and litotes, especially in British English.", "Ёжлол, дутуу илэрхийлэл, litotes-ийг таних, ялангуяа Британи англид хэрэглэх."],
    25,
    [
      T(
        "Saying less, meaning more",
        "Бага хэлж, их санаа илэрхийлэх",
        "Understatement presents something as less important than it is, often for humour or politeness. After a disastrous presentation: Well, that could have gone better. In a terrible storm: It's a bit breezy. A British speaker describing a brilliant result: Not bad at all.\n\nLitotes is understatement through a negative: not uncommon (= common), not without its problems (= with many problems), no small achievement (= a great achievement), I wouldn't say no (= yes, please).\n\nVerbal irony means saying the opposite of what you mean, usually with a recognisable tone: Oh, brilliant, another delay. Lovely weather for a picnic (in pouring rain). Irony depends on shared context; in writing, it can easily be misunderstood.",
        "Understatement (дутуу илэрхийлэл) нь ямар нэг зүйлийг байгаагаас нь бага чухал мэт харуулдаг, ихэвчлэн инээдэм эсвэл эелдэг байдлын үүднээс. Гамшигтай илтгэлийн дараа: Well, that could have gone better. (За, илүү сайн болж болох л байсан.) Аймшигтай шуурганд: It's a bit breezy. (Жаахан салхитай байна.) Гайхалтай үр дүнг Британи хүн: Not bad at all. (Огт муугүй.)\n\nLitotes нь үгүйсгэлээр дамжсан дутуу илэрхийлэл: not uncommon (= түгээмэл), not without its problems (= олон асуудалтай), no small achievement (= томоохон амжилт), I wouldn't say no (= тиймээ, баярлалаа).\n\nЯриан дахь ёжлол гэдэг нь хэлэх гэснийхээ эсрэгийг танигдахуйц өнгө аясаар хэлэх: Oh, brilliant, another delay. (Өө, гайхалтай, дахиад нэг саатал.) Lovely weather for a picnic (аадар бороонд). Ёжлол нь нийтлэг нөхцөлөөс хамаардаг; бичгээр амархан буруу ойлгогдож болно.",
      ),
      T(
        "Reading the signals",
        "Дохиог унших",
        "Signals of irony and understatement include exaggerated politeness (With the greatest respect… often means I strongly disagree), quotation marks around a word ('expert' advice), and a mismatch between the words and the situation.\n\nSome common British phrases and what they often mean: I hear what you say (I disagree and won't discuss it further); That's an interesting idea (That's a strange idea); Quite good (only fairly good, not very good); I'll bear it in mind (I probably won't do it).\n\nMongolian speakers also use indirectness, but the forms are different. When in doubt, ask, or look at the speaker's face and tone.",
        "Ёжлол, дутуу илэрхийллийн дохионд хэтэрхий эелдэг байдал (With the greatest respect… нь ихэвчлэн 'Би огт санал нийлэхгүй байна' гэсэн утгатай), үгийг хашилтад хийх ('expert' advice = 'мэргэжилтний' гэх зөвлөгөө), үг ба нөхцөл байдлын үл нийцэл багтана.\n\nБританийн зарим түгээмэл хэллэг ба тэдгээрийн ихэвчлэн илэрхийлдэг утга: I hear what you say (Би санал нийлэхгүй, цаашид ярилцахгүй); That's an interesting idea (Энэ хачин санаа); Quite good (дунд зэрэг, тийм ч сайн биш); I'll bear it in mind (Би үүнийг хийхгүй байх магадлалтай).\n\nМонгол хэлтнүүд ч шууд бусаар ярьдаг ч хэлбэр нь өөр. Эргэлзвэл асуу, эсвэл ярьж буй хүний царай, өнгө аясыг ажигла.",
      ),
      N("Irony is risky in a second language. Use it with people who know you, and avoid it in formal writing, emails to strangers and cross-cultural negotiations.", "Хоёр дахь хэлэнд ёжлол эрсдэлтэй. Таныг таньдаг хүмүүстэй хэрэглэ, албан бичиг, танихгүй хүнд бичих имэйл, соёл хоорондын хэлэлцээрт бүү хэрэглэ."),
    ],
    [
      ["understatement", "андэстэйтмэнт", "describing something as less than it is", "дутуу илэрхийлэл"],
      ["litotes", "лайтэтийз", "understatement using a negative, e.g. not bad", "үгүйсгэлээр дутуу илэрхийлэх"],
      ["irony", "айрэни", "saying the opposite of what you mean", "ёжлол"],
      ["breezy", "брийзи", "slightly windy", "сэвэлзүүр салхитай"],
      ["mismatch", "мисмэч", "a lack of fit between two things", "үл нийцэл"],
      ["bear in mind", "бэр ин майнд", "to remember and consider", "санаандаа байлгах"],
      ["pouring", "поринг", "(of rain) very heavy", "аадар"],
    ],
    [
      ["Winning the national championship was no small achievement.", "уининг зэ нэшнл чэмпиэншип уоз ноу смол эчийвмэнт", "Улсын аварга болсон нь томоохон амжилт байв."],
      ["The plan is not without its problems.", "зэ плэн из нот уизаут итс проблэмз", "Төлөвлөгөө асуудалгүй биш."],
      ["'Oh, perfect,' she said, as the bus drove past without stopping.", "оу пёрфикт, ши сэд, эз зэ бас дроув паст уизаут стопинг", "'Өө, төгс' гэж тэр автобус зогсолгүй өнгөрөхөд хэлэв."],
      ["I'll bear your suggestion in mind.", "айл бэр ёр сэжэсчн ин майнд", "Таны саналыг санаандаа байлгая."],
    ],
    [
      ["'Not uncommon' means…", "'Not uncommon' гэдэг нь…", ["rare", "common", "impossible", "new"], 1],
      ["After a car crash, someone says 'Well, that wasn't ideal.' This is…", "Машины ослын дараа хэн нэгэн 'Well, that wasn't ideal.' гэвэл энэ нь…", ["understatement", "exaggeration", "a metaphor", "a compliment"], 0],
      ["In British English, 'With the greatest respect…' often signals…", "Британи англид 'With the greatest respect…' нь ихэвчлэн юуг илтгэдэг вэ?", ["strong agreement", "a compliment", "an apology", "strong disagreement"], 3],
      ["Why is irony risky in formal writing?", "Албан бичвэрт ёжлол яагаад эрсдэлтэй вэ?", ["It is too long.", "It is grammatically wrong.", "It can easily be misunderstood.", "It is always rude."], 2],
    ],
  ),
  L(
    "c2-register-shifting",
    ["Shifting register with control", "Хэв маягийг хяналттай шилжүүлэх"],
    ["Move confidently between intimate, casual, neutral, formal and frozen registers for different audiences.", "Өөр өөр сонсогчдод дотно, энгийн, төвийг сахисан, албан, хатуу тогтсон хэв маягийн хооронд итгэлтэй шилжих."],
    25,
    [
      T(
        "A scale of formality",
        "Албан байдлын шатлал",
        "Linguists describe registers along a scale. Frozen: fixed texts that never change (legal oaths, prayers, ceremony formulas). Formal: academic writing, official letters, speeches (We regret to inform you that your application has been unsuccessful). Neutral: news, most work emails (Unfortunately, your application wasn't successful this time). Casual: friends and colleagues (Sorry, you didn't get it this time). Intimate: family and close friends, full of shared references.\n\nAt C2 the skill is not just using formal English, but choosing the right point on the scale and staying there consistently. A common error is mixing: Dear Professor, I'm gonna submit my dissertation next week, hope that's cool.",
        "Хэл шинжээчид хэв маягийг шатлалаар тайлбарладаг. Frozen (хатуу тогтсон): хэзээ ч өөрчлөгддөггүй бичвэр (хуулийн тангараг, залбирал, ёслолын томъёо). Formal (албан): эрдэм шинжилгээний бичвэр, албан захидал, илтгэл (We regret to inform you that your application has been unsuccessful). Neutral (төвийг сахисан): мэдээ, ихэнх ажлын имэйл (Unfortunately, your application wasn't successful this time). Casual (энгийн): найз нөхөд, хамт олон (Sorry, you didn't get it this time). Intimate (дотно): гэр бүл, дотны найзууд, нийтлэг ойлголтоор дүүрэн.\n\nC2 түвшний ур чадвар бол зөвхөн албан англи хэл хэрэглэх биш, шатлалын зөв цэгийг сонгож, тууштай байх явдал. Түгээмэл алдаа бол холих: Dear Professor, I'm gonna submit my dissertation next week, hope that's cool.",
      ),
      T(
        "Tools for shifting",
        "Шилжүүлэх хэрэгсэл",
        "To go up the scale: Latin-origin vocabulary (commence, purchase, assist), full forms, passive and impersonal structures, nominalisation, longer sentences with subordinate clauses, hedging, and no ellipsis.\nTo go down the scale: Anglo-Saxon and phrasal verbs (start, buy, help out), contractions, active voice with personal pronouns, ellipsis (Sounds good. Want to come?), discourse markers like anyway, so, right, actually, and sometimes humour.\n\nPractise by rewriting one message for three audiences: your manager, a colleague and a friend. The content stays; the choices change.",
        "Шатлалаар дээш гарахад: латин гаралтай үг (commence, purchase, assist), бүтэн хэлбэр, идэвхгүй ба хүн тодорхойгүй бүтэц, нэрлэлт, туслах өгүүлбэртэй урт өгүүлбэр, болгоомжлол, орхилгүй.\nДоош буухад: англо-саксон, хэллэг үйл үг (start, buy, help out), товчлол, хувийн төлөөний үгтэй идэвхтэй хэв, орхил (Sounds good. Want to come?), anyway, so, right, actually зэрэг холбоос, заримдаа инээдэм.\n\nНэг мессежийг гурван сонсогчид дахин бичиж дадлагажуул: менежер, хамт олон, найз. Агуулга хэвээр; сонголт өөрчлөгдөнө.",
      ),
    ],
    [
      ["register", "рэжистэр", "the level of formality of language", "хэв маяг"],
      ["frozen", "фроузэн", "(of language) fixed and unchanging", "хатуу тогтсон"],
      ["intimate", "интимэт", "very close and personal", "дотно"],
      ["commence", "кэмэнс", "to begin (formal)", "эхлэх (албан)"],
      ["purchase", "пёрчэс", "to buy (formal)", "худалдан авах (албан)"],
      ["consistently", "кэнсистэнтли", "in the same way every time", "тууштай"],
      ["subordinate clause", "сэбординэт клоз", "a clause that depends on a main clause", "туслах өгүүлбэр"],
    ],
    [
      ["We regret to inform you that the event has been postponed.", "уи ригрэт ту информ ю зэт зи ивэнт хэз бийн поустпоунд", "Арга хэмжээ хойшилсныг мэдэгдэхэд харамсаж байна."],
      ["Heads up, the meeting's been moved to Friday.", "хэдз ап, зэ мийтингз бийн мүүвд ту фрайдэй", "Анхааруулахад хурал Баасан гараг руу шилжлээ."],
      ["Construction will commence in early spring.", "кэнстракшн уил кэмэнс ин ёрли спринг", "Барилгын ажил хаврын эхээр эхэлнэ."],
      ["Keep the register consistent throughout the letter.", "кийп зэ рэжистэр кэнсистэнт сруаут зэ лэтэр", "Захидлын турш хэв маягаа тууштай байлга."],
    ],
    [
      ["Which sentence is the most formal?", "Аль өгүүлбэр хамгийн албан вэ?", ["Sorry, you didn't get it.", "We regret to inform you that your application has been unsuccessful.", "Bad news, mate.", "You didn't make it this time, unfortunately."], 1],
      ["What is wrong with 'Dear Professor, I'm gonna submit it next week, hope that's cool'?", "'Dear Professor, I'm gonna submit it next week, hope that's cool' юу нь буруу вэ?", ["It mixes formal and very casual registers.", "It is too formal.", "It has no verb.", "It is in the past tense."], 0],
      ["Which feature moves language DOWN the formality scale?", "Аль онцлог хэлийг албан байдлын шатлалаар ДООШ буулгадаг вэ?", ["nominalisation", "the passive", "hedging", "contractions and ellipsis"], 3],
      ["A legal oath is an example of which register?", "Хуулийн тангараг аль хэв маягийн жишээ вэ?", ["casual", "intimate", "frozen", "neutral"], 2],
    ],
  ),
  L(
    "c2-reading-translating-poetry",
    ["Reading: Translating the untranslatable", "Унших: Орчуулшгүйг орчуулах нь"],
    ["Read an essay on translating Mongolian poetry into English and evaluate the writer's argument.", "Монгол яруу найргийг англи хэлэнд орчуулах тухай эссэ уншиж, зохиогчийн аргументыг үнэлэх."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "Every translator of Mongolian verse eventually confronts the same problem: alliteration. Classical Mongolian poetry binds its lines together not by rhyme at the end but by sound at the beginning; each line in a stanza typically opens with the same letter, so that the poem seems to gallop forward on a single repeated hoofbeat. English, whose poetic tradition has long favoured end-rhyme, has no ready equivalent.\n\nThe translator is thus faced with an unenviable choice. One may preserve the meaning and sacrifice the music, producing an accurate but lifeless prose paraphrase. Or one may attempt to recreate the alliteration in English, in which case the words must be bent, and sometimes broken, to fit the sound. Neither option is wholly satisfactory, and translators who claim otherwise are, I suspect, being less than candid.\n\nThere is, however, a third way, which strikes me as the most honest. Rather than reproducing the device itself, the translator can seek to reproduce its effect: the sense of momentum, of breath, of a voice that is meant to be heard rather than read. This may involve rhythm rather than alliteration, or repetition of a key word, or the careful placing of a pause. The result will not be the original poem; no translation ever is. But it may allow an English reader to feel, if only faintly, what a Mongolian listener feels when the poem is recited aloud beside the stove on a winter night.\n\nIt is often said that poetry is what gets lost in translation. I would put it differently. Poetry is what the translator must lose in order to find something else.",
        "Монгол яруу найргийн орчуулагч бүр эцэст нь нэг асуудалтай тулгардаг: толгой холбоо. Сонгодог монгол яруу найраг мөрүүдээ төгсгөлийн уялгаар бус, эхлэлийн дуугаар холбодог; бадаг дахь мөр бүр ихэвчлэн ижил үсгээр эхэлдэг тул шүлэг нэгэн давтагдах туурайн чимээгээр давхин урагшилж буй мэт санагдана. Удаан хугацаанд төгсгөлийн уялгыг илүүд үзсэн яруу найргийн уламжлалтай англи хэлэнд бэлэн дүйцэл алга.\n\nТиймээс орчуулагч атаархмааргүй сонголттой тулгардаг. Утгыг хадгалж, хэмнэлийг золиослон үнэн зөв боловч амьгүй зохиолын шилжүүлэг гаргаж болно. Эсвэл толгой холбоог англи хэлэнд дахин бүтээхийг оролдож болох бөгөөд тэр тохиолдолд үгсийг дуунд тааруулахын тулд нугалж, заримдаа эвдэх хэрэгтэй болно. Аль нь ч бүрэн сэтгэл ханамжтай биш бөгөөд өөрөөр хэлдэг орчуулагчид бүрэн илэн далангүй биш гэж би сэжиглэдэг.\n\nГэсэн хэдий ч гурав дахь зам бий бөгөөд надад хамгийн шударга санагддаг. Арга өөрийг нь хуулбарлахын оронд орчуулагч түүний нөлөөг дахин бүтээхийг эрэлхийлж болно: урагшлах хүч, амьсгал, уншихаас илүү сонсогдох зорилготой дуу хоолойн мэдрэмж. Үүнд толгой холбооны оронд хэмнэл, гол үгийн давталт, эсвэл завсарлагыг болгоомжтой байрлуулах зэрэг багтаж болно. Үр дүн нь эх шүлэг биш байх болно; ямар ч орчуулга тийм байдаггүй. Гэхдээ өвлийн шөнө зуухны дэргэд шүлгийг чангаар уншихад монгол сонсогчийн мэдэрдэг зүйлийг англи уншигч бүдэгхэн ч гэсэн мэдрэх боломжийг олгож магадгүй.\n\nЯруу найраг бол орчуулгад алдагддаг зүйл гэж ихэвчлэн хэлдэг. Би өөрөөр хэлэх байсан. Яруу найраг бол орчуулагч өөр зүйл олохын тулд алдах ёстой зүйл юм.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "Stance and hedging: I suspect, strikes me as, if only faintly. Litotes: less than candid (= not honest), no ready equivalent, not wholly satisfactory. Precise collocations: confront a problem, an unenviable choice, sacrifice the music, a sense of momentum. Structure: problem → two unsatisfactory options → the writer's preferred third way → a memorable final reversal (chiasmus-like: lost in translation / lose in order to find).",
        "Байр суурь ба болгоомжлол: I suspect, strikes me as, if only faintly. Litotes: less than candid (= шударга биш), no ready equivalent, not wholly satisfactory. Нарийн хоршоо үг: confront a problem, an unenviable choice, sacrifice the music, a sense of momentum. Бүтэц: асуудал → сэтгэл ханамжгүй хоёр хувилбар → зохиогчийн илүүд үзсэн гурав дахь зам → санаанд үлдэх эцсийн эргэлт (lost in translation / lose in order to find).",
      ),
    ],
    [
      ["alliteration", "элитэрэйшн", "repeating the same sound at the start of words", "толгой холбоо"],
      ["stanza", "стэнзэ", "a group of lines in a poem", "бадаг"],
      ["unenviable", "анэнвиэбл", "difficult and unpleasant", "атаархмааргүй, хэцүү"],
      ["candid", "кэндид", "honest and direct", "илэн далангүй"],
      ["momentum", "моумэнтэм", "the force that keeps something moving", "урагшлах хүч"],
      ["recite", "рисайт", "to say a poem aloud from memory", "цээжээр уншиж хэлэх"],
      ["faintly", "фэйнтли", "slightly; weakly", "бүдэгхэн"],
    ],
    [
      ["Each line of the stanza opens with the same sound.", "ийч лайн ов зэ стэнзэ оупэнз уиз зэ сэйм саунд", "Бадгийн мөр бүр ижил авиагаар эхэлдэг."],
      ["The translator faced an unenviable choice.", "зэ транслэйтэр фэйст эн анэнвиэбл чойс", "Орчуулагч хэцүү сонголттой тулгарав."],
      ["To be candid, I'm not sure it works.", "ту би кэндид, айм нот шуэр ит уёркс", "Илэн далангүй хэлэхэд үр дүнтэй эсэхийг сайн мэдэхгүй байна."],
      ["My grandfather could recite long poems from memory.", "май грэндфазэр куд рисайт лонг поуэмз фром мэмэри", "Өвөө маань урт шүлгүүдийг цээжээр уншдаг байсан."],
    ],
    [
      ["What is the main difficulty in translating Mongolian verse, according to the writer?", "Зохиогчийн хэлснээр монгол шүлэг орчуулахын гол бэрхшээл юу вэ?", ["Its length", "Its vocabulary", "Its initial alliteration", "Its end-rhyme"], 2],
      ["'Translators who claim otherwise are less than candid' means they are…", "'Translators who claim otherwise are less than candid' гэдэг нь тэд…", ["not being fully honest", "very honest", "poor translators", "native speakers"], 0],
      ["What is the 'third way' the writer prefers?", "Зохиогчийн илүүд үздэг 'гурав дахь зам' юу вэ?", ["Translating word for word", "Writing a prose summary", "Refusing to translate poetry", "Recreating the effect of the device rather than the device itself"], 3],
      ["The final sentence suggests that translation is…", "Сүүлийн өгүүлбэр орчуулгыг юу гэж үзэж байна вэ?", ["impossible", "a process of loss that also creates something new", "easy for poetry", "always inaccurate"], 1],
    ],
  ),
];

/* ───────────── Module 2: Ideas and ethics ───────────── */

const m2 = [
  L(
    "c2-ethics-vocabulary",
    ["The language of ideas and ethics", "Санаа ба ёс зүйн хэл"],
    ["Discuss moral questions with the vocabulary of philosophy: principles, consequences, dilemmas and rights.", "Ёс суртахууны асуултыг философийн үгсээр ярилцах: зарчим, үр дагавар, бэрхшээл, эрх."],
    25,
    [
      T(
        "Ways of thinking about right and wrong",
        "Зөв, бурууг бодох арга",
        "Consequentialism judges actions by their outcomes: the right action is the one that produces the best results (utilitarianism: the greatest good for the greatest number). Deontology judges actions by duties and principles: some acts are wrong regardless of their consequences (lying, breaking a promise). Virtue ethics asks what a good person, with qualities such as honesty, courage and compassion, would do.\n\nA moral dilemma is a situation in which every choice involves some wrong. A principle is a basic rule of conduct; a value is something we consider important (fairness, loyalty, freedom). To act with integrity means to act according to your principles even when it is costly.",
        "Consequentialism (үр дагаврын ёс зүй) үйлдлийг үр дүнгээр нь дүгнэдэг: зөв үйлдэл бол хамгийн сайн үр дүн гаргадаг нь (utilitarianism: хамгийн олон хүнд хамгийн их сайн сайхан). Deontology (үүргийн ёс зүй) үйлдлийг үүрэг, зарчмаар дүгнэдэг: зарим үйлдэл үр дагавраас үл хамааран буруу (худал хэлэх, амлалтаа зөрчих). Virtue ethics (буянт чанарын ёс зүй) шударга, зоригтой, энэрэнгүй сайн хүн юу хийх байсан бэ гэж асуудаг.\n\nMoral dilemma бол сонголт бүр ямар нэг буруутай холбоотой нөхцөл байдал. Principle бол зан үйлийн үндсэн дүрэм; value бол бидний чухалд тооцдог зүйл (шударга ёс, үнэнч байдал, эрх чөлөө). Integrity-тэй үйлдэх гэдэг нь үнэтэй байсан ч зарчмаа баримтлах явдал.",
      ),
      T(
        "Arguing about ethics",
        "Ёс зүйн тухай маргах",
        "Useful phrases: it is morally justifiable to…, it would be unethical to…, this raises the question of whether…, on what grounds…?, the end does not justify the means, a slippery slope (a small step leading to worse ones), to draw the line at…, to weigh X against Y, to be in a moral grey area.\n\nPhilosophical discussion values precision about terms: before arguing whether something is 'fair', agree what fairness means. Distinguish claims about what is (descriptive) from claims about what ought to be (normative): People often lie on their CVs (descriptive) vs People ought not to lie on their CVs (normative).",
        "Хэрэгтэй хэллэг: it is morally justifiable to… (ёс суртахууны хувьд зөвтгөж болно), it would be unethical to…, this raises the question of whether…, on what grounds…? (ямар үндэслэлээр?), the end does not justify the means (зорилго арга хэрэгслийг зөвтгөдөггүй), a slippery slope (жижиг алхам улам муу алхамд хүргэх), draw the line at… (...-д хил тавих), weigh X against Y, be in a moral grey area (ёс суртахууны бүрхэг бүсэд байх).\n\nФилософийн хэлэлцүүлэг нэр томьёоны нарийвчлалыг эрхэмлэдэг: ямар нэг зүйл 'шударга' эсэх талаар маргахаасаа өмнө шударга гэж юу болохыг тохир. Юу байгаа тухай (descriptive) мэдэгдлийг юу байх ёстой тухай (normative) мэдэгдлээс ялга: People often lie on their CVs (тодорхойлсон) ба People ought not to lie on their CVs (хэм хэмжээ тогтоосон).",
      ),
    ],
    [
      ["dilemma", "дилэмэ", "a situation with a difficult choice between options", "бэрхшээлтэй сонголт"],
      ["consequentialism", "консиквэншэлизм", "judging actions by their results", "үр дагаврын ёс зүй"],
      ["integrity", "интэгрити", "the quality of being honest and having strong principles", "шударга байдал, зарчимч чанар"],
      ["justifiable", "жастифайэбл", "able to be shown to be right", "зөвтгөж болохуйц"],
      ["slippery slope", "слипэри слоуп", "a small step that leads to worse ones", "гулгамтгай налуу"],
      ["normative", "нормэтив", "about what ought to be", "хэм хэмжээ тогтоосон"],
      ["compassion", "кэмпэшн", "sympathy for others' suffering", "энэрэл"],
    ],
    [
      ["Is it ever morally justifiable to lie?", "из ит эвэр морэли жастифайэбл ту лай", "Худал хэлэхийг ёс суртахууны хувьд зөвтгөж болох уу?"],
      ["She resigned rather than compromise her integrity.", "ши ризайнд разэр зэн компрэмайз хёр интэгрити", "Тэр шударга байдлаа золиослохоос илүү огцрохыг сонгосон."],
      ["Critics warn that the policy is a slippery slope.", "критикс уорн зэт зэ полиси из э слипэри слоуп", "Шүүмжлэгчид бодлогыг гулгамтгай налуу гэж анхааруулж байна."],
      ["We must weigh individual freedom against public safety.", "уи маст уэй индивижуэл фриидэм эгэнст паблик сэйфти", "Бид хувь хүний эрх чөлөөг нийтийн аюулгүй байдалтай жигнэх ёстой."],
    ],
    [
      ["Which approach judges actions by their outcomes?", "Аль хандлага үйлдлийг үр дүнгээр нь дүгнэдэг вэ?", ["deontology", "consequentialism", "virtue ethics", "relativism"], 1],
      ["'People ought to recycle more' is a… claim.", "'People ought to recycle more' нь… мэдэгдэл.", ["descriptive", "historical", "normative", "statistical"], 2],
      ["'The end does not justify the means' argues that…", "'The end does not justify the means' нь юуг нотолдог вэ?", ["a good goal does not make wrong methods acceptable", "results are all that matter", "methods are unimportant", "every goal is good"], 0],
      ["To act with 'integrity' means to…", "'Integrity'-тэй үйлдэх гэдэг нь…", ["change your mind often", "follow the majority", "avoid all risks", "act according to your principles even at a cost"], 3],
    ],
  ),
  L(
    "c2-cleft-sentences",
    ["Cleft sentences for focus", "Онцлох (cleft) өгүүлбэр"],
    ["Control emphasis with it-clefts, wh-clefts, all-clefts and reversed clefts.", "It-cleft, wh-cleft, all-cleft, урвуу cleft-ээр онцлолыг удирдах."],
    25,
    [
      T(
        "Types of cleft",
        "Cleft-ийн төрлүүд",
        "A cleft sentence splits one clause into two to focus on a particular element.\nIt-cleft: It was the cost, not the design, that worried investors. It is only recently that scientists have understood this. It wasn't until 1990 that Mongolia became a democracy.\nWh-cleft (pseudo-cleft): What worries me is the lack of evidence. What we need is a clear plan. What she did was (to) resign.\nAll-cleft (= the only thing): All I want is an honest answer. All he did was ask a question.\nReversed wh-cleft: A clear plan is what we need. That is what I mean.\nOther frames: The reason (why) I left was…; The place where…; The thing that annoys me is…; The person who… was….",
        "Cleft өгүүлбэр нь нэг өгүүлбэрийг хоёр хувааж, тодорхой хэсгийг онцолдог.\nIt-cleft: It was the cost, not the design, that worried investors. (Хөрөнгө оруулагчдыг загвар биш, харин өртөг нь түгшээсэн.) It is only recently that scientists have understood this. It wasn't until 1990 that Mongolia became a democracy. (Монгол 1990 онд л ардчилсан улс болсон.)\nWh-cleft: What worries me is the lack of evidence. (Намайг түгшээж буй зүйл бол нотолгооны дутагдал.) What we need is a clear plan. What she did was (to) resign.\nAll-cleft (= цорын ганц зүйл): All I want is an honest answer. All he did was ask a question.\nУрвуу wh-cleft: A clear plan is what we need. That is what I mean.\nБусад загвар: The reason (why) I left was…; The place where…; The thing that annoys me is…; The person who… was….",
      ),
      T(
        "Using clefts in argument",
        "Аргументэд cleft хэрэглэх",
        "Clefts are powerful in argument because they correct, contrast and highlight: People often say the problem is money. What the problem really is, though, is trust. It is not the technology that is dangerous but the way we use it.\n\nIn speech, the focused element carries strong stress: It was BOLD who called, not Dorj. Notice the verb agreement: What we need IS more teachers (singular 'is' even with a plural noun is common in wh-clefts). Avoid overusing clefts; one or two in a paragraph is enough for emphasis.",
        "Cleft нь залруулах, эсрэгцүүлэх, онцлох тул аргументэд хүчтэй: People often say the problem is money. What the problem really is, though, is trust. (Хүмүүс асуудал мөнгө гэж ихэвчлэн хэлдэг. Гэвч асуудал үнэндээ итгэлцэл.) It is not the technology that is dangerous but the way we use it. (Аюултай нь технологи биш, бидний түүнийг хэрэглэх арга.)\n\nЯриандаа онцолсон хэсэгт хүчтэй өргөлт тавина: It was BOLD who called, not Dorj. Үйл үгийн зохицлыг анзаар: What we need IS more teachers (wh-cleft-д олон тооны нэр үгтэй ч ганц тооны 'is' түгээмэл). Cleft-ийг бүү хэтрүүл; нэг догол мөрөнд нэг хоёр нь онцлоход хангалттай.",
      ),
    ],
    [
      ["cleft sentence", "клэфт сэнтэнс", "a sentence split to emphasise one part", "онцлох өгүүлбэр"],
      ["emphasis", "эмфэсис", "special importance given to something", "онцлол"],
      ["highlight", "хайлайт", "to draw attention to", "тодотгох"],
      ["investor", "инвэстэр", "a person who puts money into a business", "хөрөнгө оруулагч"],
      ["resign", "ризайн", "to leave a job officially", "огцрох"],
      ["stress", "стрэс", "extra force on a word when speaking", "өргөлт"],
    ],
    [
      ["It was only after the election that the scandal emerged.", "ит уоз оунли афтэр зи илэкшн зэт зэ скэндл имёржд", "Дуулиан сонгуулийн дараа л ил болсон."],
      ["What surprised me most was how quiet the steppe was.", "уот сэпрайзд ми моуст уоз хау квайэт зэ стэп уоз", "Намайг хамгийн их гайхшруулсан зүйл бол тал нутгийн нам гүм байлаа."],
      ["All we can do now is wait.", "ол уи кэн ду нау из уэйт", "Бидний одоо хийж чадах цорын ганц зүйл бол хүлээх."],
      ["Trust is what this relationship lacks.", "траст из уот зис рилэйшншип лэкс", "Энэ харилцаанд дутагдаж буй зүйл бол итгэлцэл."],
    ],
    [
      ["Rewrite with an it-cleft: 'The noise kept me awake.'", "It-cleft-ээр дахин бич: 'The noise kept me awake.'", ["It kept me awake the noise.", "What kept me awake the noise was.", "It was the noise that kept me awake.", "The noise it was kept me awake."], 2],
      ["Complete: 'What I need ___ a long holiday.'", "Нөхөж бич: 'What I need ___ a long holiday.'", ["is", "are", "be", "being"], 0],
      ["'All he did was complain' means…", "'All he did was complain' гэдэг нь…", ["he did many things including complaining", "he never complained", "he complained about everything", "complaining was the only thing he did"], 3],
      ["Which is a correct it-cleft?", "Аль нь зөв it-cleft вэ?", ["It wasn't until midnight when they arrived.", "It wasn't until midnight that they arrived.", "It wasn't until midnight they arrived it.", "It wasn't midnight until they arrived."], 1],
    ],
  ),
  L(
    "c2-modality-nuance",
    ["Fine shades of modality", "Модаль утгын нарийн өнгө"],
    ["Express certainty, deduction, criticism and unnecessary action precisely with advanced modal forms.", "Итгэлтэй байдал, дүгнэлт, шүүмжлэл, шаардлагагүй үйлдлийг ахисан модаль хэлбэрээр нарийн илэрхийлэх."],
    25,
    [
      T(
        "Deduction and assumption",
        "Дүгнэлт ба таамаглал",
        "Past deduction: must have (almost certain), can't / couldn't have (almost certainly not), may / might / could have (possible). She must have left early; her coat is gone. He can't have read the report; he'd have known.\nAssumption: will / won't for present or past assumptions: That'll be the courier (I assume). You'll have heard the news already (I assume you have).\nExpectation: should / ought to: The parcel should arrive tomorrow. They ought to have finished by now (but I'm not sure they have).\nSurprise or doubt: would have thought: I would have thought that was obvious. (= It seems obvious to me; I'm surprised you don't see it.)",
        "Өнгөрсөн дүгнэлт: must have (бараг итгэлтэй), can't / couldn't have (бараг лавтай үгүй), may / might / could have (магадгүй). She must have left early; her coat is gone. (Тэр эрт явсан байх ёстой; цув нь алга.) He can't have read the report; he'd have known. (Тэр тайланг уншаагүй нь лав; уншсан бол мэдэх байсан.)\nТаамаглал: одоо эсвэл өнгөрсөн таамаглалд will / won't: That'll be the courier (Шуудан зөөгч байх.) You'll have heard the news already (Та мэдээг сонссон байх.)\nХүлээлт: should / ought to: The parcel should arrive tomorrow. They ought to have finished by now (одоохондоо дуусгасан байх ёстой ч итгэлгүй байна).\nГайхал эсвэл эргэлзээ: would have thought: I would have thought that was obvious. (= Энэ илэрхий гэж надад санагдаж байна; та харахгүй байгаад гайхаж байна.)",
      ),
      T(
        "Criticism and necessity in the past",
        "Өнгөрсөн дэх шүүмжлэл ба хэрэгцээ",
        "Criticism of past actions: should have / shouldn't have / ought to have: You should have told me. They ought not to have signed it. Might / could have for annoyance: You might have warned me! (= It would have been nice if you had.)\nNecessity: didn't need to + infinitive (it wasn't necessary, and we don't know or it doesn't matter whether it was done): I didn't need to take a taxi, so I walked. needn't have + past participle (it was done, but it was unnecessary): I needn't have taken a taxi; the station was only five minutes away.\nWas / were to have + past participle for plans that did not happen: The ceremony was to have taken place in June, but it was cancelled.",
        "Өнгөрсөн үйлдлийг шүүмжлэх: should have / shouldn't have / ought to have: You should have told me. (Чи надад хэлэх ёстой байсан.) They ought not to have signed it. Бухимдлыг might / could have-аар: You might have warned me! (= Анхааруулсан бол сайн байсан.)\nХэрэгцээ: didn't need to + инфинитив (шаардлагагүй байсан, хийсэн эсэх нь тодорхойгүй эсвэл хамаагүй): I didn't need to take a taxi, so I walked. needn't have + past participle (хийсэн ч шаардлагагүй байсан): I needn't have taken a taxi; the station was only five minutes away. (Такси барих шаардлагагүй байжээ; буудал таван минутын зайтай байлаа.)\nБиелээгүй төлөвлөгөөнд was / were to have + past participle: The ceremony was to have taken place in June, but it was cancelled.",
      ),
    ],
    [
      ["deduction", "дидакшн", "reaching a conclusion from evidence", "дүгнэлт"],
      ["assumption", "эсампшн", "something accepted as true without proof", "таамаглал"],
      ["courier", "куриэр", "a person who delivers parcels", "шуудан зөөгч"],
      ["parcel", "парсл", "a wrapped package", "илгээмж"],
      ["warn", "уорн", "to tell someone about a danger", "анхааруулах"],
      ["unnecessary", "аннэсэсэри", "not needed", "шаардлагагүй"],
    ],
    [
      ["The road is wet; it must have rained overnight.", "зэ роуд из уэт; ит маст хэв рэйнд оувэрнайт", "Зам нойтон байна; шөнөдөө бороо орсон байх ёстой."],
      ["You'll have noticed that prices have gone up.", "юл хэв ноутист зэт прайсиз хэв гон ап", "Үнэ өссөнийг та анзаарсан байх."],
      ["I needn't have cooked so much; only three people came.", "ай нийднт хэв кукт соу мач; оунли срий пийпл кэйм", "Ийм их хоол хийх шаардлагагүй байж; гурван л хүн ирсэн."],
      ["The bridge was to have opened last year.", "зэ брижд уоз ту хэв оупэнд ласт йиэр", "Гүүр өнгөрсөн жил нээгдэх ёстой байсан."],
    ],
    [
      ["'He can't have seen us' means…", "'He can't have seen us' гэдэг нь…", ["he was not allowed to see us", "he almost certainly didn't see us", "he probably saw us", "he must see us"], 1],
      ["Which sentence means the action was done but was unnecessary?", "Аль өгүүлбэр үйлдлийг хийсэн ч шаардлагагүй байсныг илэрхийлдэг вэ?", ["I didn't need to bring an umbrella.", "I mustn't bring an umbrella.", "I needn't have brought an umbrella.", "I shouldn't bring an umbrella."], 2],
      ["'You might have told me!' expresses…", "'You might have told me!' юуг илэрхийлдэг вэ?", ["annoyance that you weren't told", "a possibility in the future", "permission", "a polite request"], 0],
      ["'The meeting was to have started at nine' suggests that…", "'The meeting was to have started at nine' нь юуг илтгэдэг вэ?", ["it started at nine", "it will start at nine", "nine is the usual time", "the plan did not happen as intended"], 3],
    ],
  ),
  L(
    "c2-debating-skills",
    ["Debating: structure and rebuttal", "Мэтгэлцээн: бүтэц ба няцаалт"],
    ["Build a case, anticipate objections and rebut opposing arguments with precision and courtesy.", "Байр сууриа бүтээж, эсэргүүцлийг урьдчилан харж, эсрэг аргументыг нарийн, эелдэгээр няцаах."],
    25,
    [
      T(
        "Building a case",
        "Байр суурь бүтээх",
        "A strong debating speech has signposts that help the audience follow: I will make three points. First… Second… Finally…. Each point follows the pattern claim → reasoning → evidence → impact: We believe that university should be free (claim), because education benefits society as a whole, not just the individual (reasoning). Countries with free higher education have higher rates of social mobility (evidence). This means that talent, not wealth, decides a young person's future (impact).\n\nDefine the motion (the topic) clearly at the start. If the motion is 'This house would ban private cars from city centres', state what 'ban' and 'city centre' mean in your case. A clear definition prevents the debate from becoming confused.",
        "Хүчтэй мэтгэлцээний үг нь сонсогчдод дагахад туслах заагч үгтэй: I will make three points. First… Second… Finally…. Санаа бүр claim → reasoning → evidence → impact гэсэн загвартай: We believe that university should be free (мэдэгдэл), because education benefits society as a whole, not just the individual (үндэслэл). Countries with free higher education have higher rates of social mobility (нотолгоо). This means that talent, not wealth, decides a young person's future (үр нөлөө: Энэ нь залуучуудын ирээдүйг баялаг биш авьяас тодорхойлно гэсэн үг).\n\nЭхэнд motion (сэдэв)-ийг тодорхой тодорхойл. Хэрэв сэдэв нь 'This house would ban private cars from city centres' бол 'ban', 'city centre' гэж юуг хэлж буйгаа тодорхойл. Тодорхой тодорхойлолт мэтгэлцээнийг будлиантахаас сэргийлнэ.",
      ),
      T(
        "Rebuttal",
        "Няцаалт",
        "To rebut is to answer an opponent's argument. Techniques: challenge the evidence (The figures my opponent cited are ten years out of date); challenge the reasoning (Even if that were true, it does not follow that…); concede and outweigh (I accept that free tuition is costly. However, the cost of wasted talent is far greater); and expose a contradiction (My opponent claims to support equality, yet the proposal would benefit only the wealthy).\n\nCourteous phrases: With respect, I would take issue with… / My opponent makes a fair point, but… / That argument rests on the assumption that…, which I would question. / I'm afraid that simply isn't borne out by the evidence.\n\nAttack the argument, never the person (an ad hominem attack weakens your credibility).",
        "Rebut гэдэг нь өрсөлдөгчийн аргументад хариулах. Арга: нотолгоог эсэргүүцэх (The figures my opponent cited are ten years out of date = Өрсөлдөгчийн иш татсан тоо арван жилийн өмнөх); үндэслэлийг эсэргүүцэх (Even if that were true, it does not follow that… = Тэр үнэн байлаа ч ...гэдэг нь гарахгүй); хүлээн зөвшөөрч давах (I accept that free tuition is costly. However, the cost of wasted talent is far greater); зөрчлийг илчлэх (My opponent claims to support equality, yet the proposal would benefit only the wealthy).\n\nЭелдэг хэллэг: With respect, I would take issue with… / My opponent makes a fair point, but… / That argument rests on the assumption that…, which I would question. / I'm afraid that simply isn't borne out by the evidence. (Харамсалтай нь энэ нь нотолгоогоор батлагдахгүй байна.)\n\nХүнийг биш, аргументыг довтол (ad hominem буюу хувь хүн рүү дайрах нь таны итгэл үнэмшлийг сулруулна).",
      ),
    ],
    [
      ["motion", "моушн", "the topic proposed for a formal debate", "мэтгэлцээний сэдэв"],
      ["rebut", "рибат", "to argue against a claim", "няцаах"],
      ["signpost", "сайнпоуст", "a phrase that shows the structure of a talk", "заагч үг"],
      ["social mobility", "соушл моубилити", "the ability to move to a different social class", "нийгмийн хөдөлгөөн"],
      ["take issue with", "тэйк ишью уиз", "to disagree with", "санал нийлэхгүй байх"],
      ["borne out", "борн аут", "shown to be true", "батлагдсан"],
      ["ad hominem", "эд хомином", "attacking the person rather than the argument", "хувь хүн рүү дайрах"],
    ],
    [
      ["I would take issue with my opponent's figures.", "ай вуд тэйк ишью уиз май эпоунэнтс фигэз", "Өрсөлдөгчийн тоо баримттай би санал нийлэхгүй байна."],
      ["Even if that were true, it does not follow that we should act now.", "ийвн иф зэт уёр трүү, ит даз нот фолоу зэт уи шуд экт нау", "Тэр үнэн байлаа ч бид одоо арга хэмжээ авах ёстой гэдэг нь гарахгүй."],
      ["Her prediction was borne out by later events.", "хёр придикшн уоз борн аут бай лэйтэр ивэнтс", "Түүний таамаг хожмын үйл явдлаар батлагдсан."],
      ["Today's motion concerns free higher education.", "тудэйз моушн кэнсёрнз фрий хайэр эдьюкэйшн", "Өнөөдрийн сэдэв үнэ төлбөргүй дээд боловсролын тухай."],
    ],
    [
      ["What does a 'signpost' do in a speech?", "Илтгэлд 'signpost' юу хийдэг вэ?", ["shows the structure to the audience", "attacks the opponent", "provides statistics", "ends the debate"], 0],
      ["'Even if that were true, it does not follow that…' challenges the…", "'Even if that were true, it does not follow that…' нь юуг эсэргүүцдэг вэ?", ["evidence", "speaker's character", "reasoning", "motion"], 2],
      ["Which is an ad hominem attack?", "Аль нь ad hominem дайралт вэ?", ["Your figures are outdated.", "Your argument ignores rural areas.", "That assumption is questionable.", "You're too young to understand this."], 3],
      ["The order claim → reasoning → evidence → ___ completes a point.", "Claim → reasoning → evidence → ___ дараалал санааг бүрэн болгоно.", ["definition", "impact", "rebuttal", "motion"], 1],
    ],
  ),
  L(
    "c2-reading-ethics-of-ai",
    ["Reading: Who is responsible when a machine decides?", "Унших: Машин шийдэхэд хэн хариуцлага хүлээх вэ?"],
    ["Read a philosophical essay on responsibility and automation, and analyse its argument and use of clefts and modality.", "Хариуцлага ба автоматжуулалтын тухай философийн эссэ уншиж, аргумент, cleft, модаль хэлбэрийн хэрэглээг задлан шинжлэх."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "Suppose a self-driving car, faced with an unavoidable collision, must choose between swerving into a wall, endangering its passenger, and continuing ahead, endangering a pedestrian. Whatever it does, someone may be harmed. The question that has preoccupied philosophers is not what the car should do, difficult though that is, but who should be held responsible for what it does.\n\nIt is tempting to say that the manufacturer must bear the blame. After all, it was the manufacturer that wrote the software. Yet the engineers could not have foreseen every situation; indeed, what makes machine learning powerful is precisely that the system learns behaviour no one explicitly programmed. Nor can we easily blame the passenger, who may have been asleep, nor the machine itself, which, whatever else it may be, is not a moral agent capable of guilt.\n\nWhat emerges is what some have called a 'responsibility gap': a harm for which no one, it seems, can fairly be blamed. Some argue that the gap should simply be accepted as the price of progress; self-driving cars, they point out, may well cause far fewer deaths than human drivers. Others contend that a society which tolerates harms for which nobody answers has abandoned something essential to justice.\n\nThe gap need not be permanent. Law has long assigned responsibility in situations where blame is diffuse: companies are held liable for the acts of their employees, and owners for the damage done by their animals. What we lack is not a principle but the will to apply it. Until we find that will, it is not the machines that should worry us, but our readiness to let them decide in our name.",
        "Өөрөө жолооддог машин зайлшгүй мөргөлдөөнтэй тулгараад зорчигчоо аюулд оруулж хана руу эргэх, эсвэл явган зорчигчийг аюулд оруулж шулуун явах хоёрын аль нэгийг сонгох ёстой гэж бодъё. Юу ч хийсэн хэн нэгэн хохирч магадгүй. Философичдыг зовоосон асуулт бол машин юу хийх ёстой вэ гэдэг биш, хэдий хэцүү ч гэсэн, харин түүний хийсэн зүйлийн төлөө хэн хариуцлага хүлээх ёстой вэ гэдэг юм.\n\nҮйлдвэрлэгч буруутай гэж хэлэх уруу таталт бий. Эцсийн эцэст программыг бичсэн нь үйлдвэрлэгч. Гэвч инженерүүд нөхцөл байдал бүрийг урьдчилан харж чадахгүй байсан; үнэндээ машин сургалтыг хүчирхэг болгодог зүйл нь систем хэн ч шууд программчлаагүй зан үйлийг сурдагт оршдог. Унтаж байсан байж магадгүй зорчигчийг ч, ямар ч байсан гэм буруугаа мэдрэх чадвартай ёс суртахууны субъект биш машиныг ч амархан буруутгаж чадахгүй.\n\nЗарим хүний 'хариуцлагын цоорхой' гэж нэрлэсэн зүйл бий болно: хэнийг ч шударгаар буруутгаж чадахгүй мэт хохирол. Зарим нь энэ цоорхойг дэвшлийн үнэ гэж зүгээр л хүлээн зөвшөөрөх ёстой гэж үздэг; өөрөө жолооддог машин хүн жолоочоос хамаагүй цөөн нас баралт учруулж магадгүй гэж тэд онцолдог. Бусад нь хэн ч хариуцлага хүлээхгүй хохирлыг тэвчдэг нийгэм шударга ёсны чухал зүйлээс татгалзсан гэж маргадаг.\n\nЦоорхой мөнхийн байх албагүй. Хууль буруу нь тархмал байх нөхцөлд эртнээс хариуцлага оноож ирсэн: компаниуд ажилтнуудынхаа үйлдлийн төлөө, эзэд амьтдынхаа учруулсан хохирлын төлөө хариуцлага хүлээдэг. Бидэнд дутагдаж буй нь зарчим биш, харин түүнийг хэрэгжүүлэх хүсэл зориг. Тэр хүсэл зоригийг олох хүртэл биднийг түгшээх ёстой нь машинууд биш, харин тэднийг бидний нэрийн өмнөөс шийдвэр гаргуулахад бэлэн байгаа маань юм.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "Clefts: it was the manufacturer that wrote; what makes machine learning powerful is…; what we lack is not… but…; it is not the machines that should worry us, but…. Modality: must bear, could not have foreseen, may have been asleep, may well cause, need not be. Concessive inversion: difficult though that is. Nor + inversion: Nor can we easily blame. Argument structure: a thought experiment, rejection of three candidates for blame, the 'gap', two opposing views, and the writer's resolution.",
        "Cleft: it was the manufacturer that wrote; what makes machine learning powerful is…; what we lack is not… but…; it is not the machines that should worry us, but…. Модаль: must bear, could not have foreseen, may have been asleep, may well cause, need not be. Буултын урвуу эрэмбэ: difficult though that is (хэдий хэцүү ч). Nor + урвуу эрэмбэ: Nor can we easily blame. Аргументын бүтэц: бодлын туршилт, буруутгах гурван нэр дэвшигчийг үгүйсгэх, 'цоорхой', эсрэг хоёр үзэл, зохиогчийн шийдэл.",
      ),
    ],
    [
      ["swerve", "свёрв", "to change direction suddenly", "огцом эргэх"],
      ["preoccupy", "прийокьюпай", "to fill someone's thoughts", "санааг эзлэх, зовоох"],
      ["foresee", "форсий", "to know something will happen before it does", "урьдчилан харах"],
      ["moral agent", "морэл эйжэнт", "a being able to judge right and wrong", "ёс суртахууны субъект"],
      ["diffuse", "дифьюс", "spread over a wide area; not concentrated", "тархмал"],
      ["liable", "лайэбл", "legally responsible", "хариуцлагатай"],
      ["tolerate", "толэрэйт", "to allow something you dislike", "тэвчих"],
    ],
    [
      ["The driver swerved to avoid a horse on the road.", "зэ драйвэр свёрвд ту эвойд э хорс он зэ роуд", "Жолооч замд гарсан мориноос зайлсхийн огцом эргэв."],
      ["No one could have foreseen such a crisis.", "ноу уан куд хэв форсийн сач э крайсис", "Ийм хямралыг хэн ч урьдчилан харж чадахгүй байсан."],
      ["The company was held liable for the damage.", "зэ кампэни уоз хэлд лайэбл фор зэ дэмиж", "Компанийг хохирлын төлөө хариуцлага хүлээлгэсэн."],
      ["Difficult though the decision was, it was the right one.", "дификэлт зоу зэ дисижн уоз, ит уоз зэ райт уан", "Шийдвэр хэдий хэцүү байсан ч зөв байв."],
    ],
    [
      ["What question does the writer say has 'preoccupied philosophers'?", "Зохиогчийн хэлснээр ямар асуулт 'философичдыг зовоосон' бэ?", ["What the car should do", "Who should be responsible for what it does", "How to build safer cars", "Whether cars should exist"], 1],
      ["Why can't the engineers easily be blamed?", "Инженерүүдийг яагаад амархан буруутгаж чадахгүй вэ?", ["They could not foresee every situation the system learns", "They were asleep", "They are moral agents", "They did not write the software"], 0],
      ["What is the 'responsibility gap'?", "'Хариуцлагын цоорхой' гэж юу вэ?", ["A gap in the road", "A missing law about speed", "A difference between two cars", "A harm for which no one can fairly be blamed"], 3],
      ["How does the writer think the gap could be closed?", "Зохиогч цоорхойг хэрхэн хааж болно гэж үзэж байна вэ?", ["By banning self-driving cars", "By blaming passengers", "By applying existing legal principles of liability", "By teaching machines guilt"], 2],
    ],
  ),
];

/* ───────────── Module 3: History and memory ───────────── */

const m3 = [
  L(
    "c2-history-vocabulary",
    ["Writing about history", "Түүхийн тухай бичих"],
    ["Discuss how history is written and remembered: sources, interpretation, legacy and memory.", "Түүх хэрхэн бичигдэж, дурсагддаг тухай ярилцах: сурвалж, тайлбар, өв, дурсамж."],
    25,
    [
      T(
        "Sources and interpretation",
        "Сурвалж ба тайлбар",
        "Historians distinguish primary sources (created at the time: letters, chronicles, official records, archaeological finds) from secondary sources (later interpretations: textbooks, biographies). The Secret History of the Mongols is a primary source for the 13th century, though its authorship and date remain disputed.\n\nHistoriography is the study of how history has been written. Interpretations change: a revisionist historian challenges the accepted view; a hagiography presents its subject as a saint; a chronicle records events in order of time. Historians assess sources for reliability and bias, and corroborate (confirm) evidence from several sources. Anachronism means judging or describing the past by the standards of the present.",
        "Түүхчид primary source (тухайн үед бүтээгдсэн: захидал, шастир, албан бичиг, археологийн олдвор)-ийг secondary source (хожмын тайлбар: сурах бичиг, намтар)-оос ялгадаг. Монголын нууц товчоо бол 13-р зууны анхдагч сурвалж боловч зохиогч, он цаг нь маргаантай хэвээр.\n\nHistoriography бол түүх хэрхэн бичигдсэнийг судлах ухаан. Тайлбар өөрчлөгддөг: revisionist (шинэчлэн тайлбарлагч) түүхч хүлээн зөвшөөрөгдсөн үзлийг эсэргүүцдэг; hagiography нь сэдвээ гэгээнтэн мэт харуулдаг; chronicle нь үйл явдлыг он цагийн дарааллаар тэмдэглэдэг. Түүхчид сурвалжийн найдвартай байдал, нэг талыг барьсан эсэхийг үнэлж, хэд хэдэн сурвалжаас нотолгоог corroborate (батлах) хийдэг. Anachronism гэдэг нь өнгөрснийг өнөөгийн жишгээр дүгнэх, тайлбарлах явдал.",
      ),
      T(
        "Legacy and collective memory",
        "Өв ба нийтийн дурсамж",
        "A legacy is what a person or period leaves behind. Legacies are often contested: Chinggis Khan is remembered in Mongolia as a founding father and lawgiver, while some other nations remember mainly the destruction of the conquests. Collective memory is how a group remembers its past; it is shaped by monuments, school curricula, festivals and silence (what is not said).\n\nUseful phrases: to rehabilitate a reputation (restore it after it was damaged), to be airbrushed out of history (deliberately removed), to come to terms with the past, a turning point, the dawn / twilight of an era, in hindsight (looking back with knowledge of what happened).",
        "Legacy бол хүн эсвэл үе үлдээсэн зүйл. Өв ихэвчлэн маргаантай байдаг: Чингис хааныг Монголд төрийг үндэслэгч, хууль тогтоогч хэмээн дурсдаг бол бусад зарим улс байлдан дагуулалтын сүйрлийг голчлон санадаг. Collective memory бол бүлэг хүмүүс өнгөрснөө хэрхэн дурсдаг нь; хөшөө дурсгал, сургалтын хөтөлбөр, баяр наадам, чимээгүй байдал (хэлэгдээгүй зүйл)-аар бүрэлддэг.\n\nХэрэгтэй хэллэг: rehabilitate a reputation (гутаагдсан нэр хүндийг сэргээх), be airbrushed out of history (түүхээс зориуд арилгагдах), come to terms with the past (өнгөрсөнтэйгээ эвлэрэх), a turning point, the dawn / twilight of an era (эриний үүр / бүрэнхий), in hindsight (эргээд харахад).",
      ),
      N("In Mongolia, many historical figures were airbrushed out of official history during the socialist period and rehabilitated after 1990. This is a good topic for practising the vocabulary of memory.", "Монголд социализмын үед олон түүхэн зүтгэлтнийг албан ёсны түүхээс арилгаж, 1990 оноос хойш цагаатгасан. Энэ бол дурсамжийн үгсийг дадлагажуулах сайн сэдэв."),
    ],
    [
      ["primary source", "праймэри сорс", "a document or object from the time studied", "анхдагч сурвалж"],
      ["chronicle", "кроникл", "a record of events in time order", "шастир, он дарааллын бичиг"],
      ["revisionist", "ривижэнист", "challenging the accepted view of history", "шинэчлэн тайлбарлагч"],
      ["corroborate", "кэробэрэйт", "to confirm with more evidence", "нотлох, батлах"],
      ["anachronism", "энэкрэнизм", "something placed in the wrong historical period", "цаг үеийн зөрчил"],
      ["contested", "кэнтэстид", "disputed; argued about", "маргаантай"],
      ["rehabilitate", "рийэбилитэйт", "to restore someone's good name", "цагаатгах, нэр хүндийг сэргээх"],
      ["in hindsight", "ин хайндсайт", "looking back after events", "эргээд харахад"],
    ],
    [
      ["The Secret History is a primary source of unique value.", "зэ сийкрит хистэри из э праймэри сорс ов юнийк вэлью", "Нууц товчоо бол давтагдашгүй үнэ цэнэтэй анхдагч сурвалж."],
      ["His account is not corroborated by any other source.", "хиз экаунт из нот кэробэрэйтид бай эни азэр сорс", "Түүний мэдээг өөр ямар ч сурвалж батлаагүй."],
      ["Many victims of the purges were rehabilitated after 1990.", "мэни виктимз ов зэ пёржиз уёр рийэбилитэйтид афтэр найнтийн найнти", "Хэлмэгдүүлэлтийн олон хохирогчийг 1990 оноос хойш цагаатгасан."],
      ["In hindsight, the reform was a turning point.", "ин хайндсайт, зэ риформ уоз э тёрнинг пойнт", "Эргээд харахад шинэчлэл эргэлтийн цэг байжээ."],
    ],
    [
      ["Which is a primary source?", "Аль нь анхдагч сурвалж вэ?", ["A modern textbook", "A 13th-century chronicle", "A 2020 biography", "A documentary film"], 1],
      ["'Corroborate' means…", "'Corroborate' гэдэг нь…", ["to confirm with more evidence", "to destroy evidence", "to write a chronicle", "to criticise"], 0],
      ["Judging the past by today's standards is called…", "Өнгөрснийг өнөөгийн жишгээр дүгнэхийг юу гэдэг вэ?", ["historiography", "a legacy", "rehabilitation", "anachronism"], 3],
      ["A legacy that people argue about is…", "Хүмүүсийн маргадаг өвийг юу гэх вэ?", ["primary", "airbrushed", "contested", "chronological"], 2],
    ],
  ),
  L(
    "c2-hypothetical-past",
    ["Alternative histories: but for, were it not for", "Өөр түүх: but for, were it not for"],
    ["Speculate about how history might have been different with advanced hypothetical structures.", "Ахисан таамаглалын бүтцээр түүх хэрхэн өөр байж болох талаар эргэцүүлэх."],
    25,
    [
      T(
        "Beyond the third conditional",
        "Гуравдугаар нөхцлөөс цааш",
        "Historians and writers often speculate about 'what if'. Beyond If X had happened, Y would have happened, C2 English uses:\nBut for + noun: But for the death of Ögedei Khan in 1241, the Mongol armies might have advanced further into Europe.\nWere it not for / Had it not been for + noun: Had it not been for the support of the herders, the uprising would have failed. Were it not for its harsh climate, Mongolia might be far more densely populated (present result).\nOtherwise / or else: The treaty was signed in time; otherwise, war would have broken out.\nSupposing / What if + past perfect: What if the expedition had turned back?\nMixed time: If the capital had not moved, Ulaanbaatar would look very different today.",
        "Түүхчид, зохиолчид 'хэрэв' гэж ихэвчлэн эргэцүүлдэг. If X had happened, Y would have happened-ээс гадна C2 англи хэл дараахыг хэрэглэдэг:\nBut for + нэр үг: But for the death of Ögedei Khan in 1241, the Mongol armies might have advanced further into Europe. (1241 онд Өгөдэй хаан нас бараагүй бол Монголын цэрэг Европ руу цааш давших байсан байж магадгүй.)\nWere it not for / Had it not been for + нэр үг: Had it not been for the support of the herders, the uprising would have failed. (Малчдын дэмжлэг байгаагүй бол бослого бүтэлгүйтэх байсан.) Were it not for its harsh climate, Mongolia might be far more densely populated (одоогийн үр дүн).\nOtherwise / or else: The treaty was signed in time; otherwise, war would have broken out.\nSupposing / What if + past perfect: What if the expedition had turned back?\nХолимог цаг: If the capital had not moved, Ulaanbaatar would look very different today.",
      ),
      T(
        "Counterfactual reasoning",
        "Эсрэг баримтын сэтгэлгээ",
        "Counterfactual history imagines events that did not happen in order to understand those that did. Used carefully, it shows which causes were decisive. Used carelessly, it becomes pure fantasy. Good counterfactual writing hedges: It is conceivable that…, it seems unlikely that…, one can only speculate whether…, in all probability.\n\nNotice the modal choices: would have (confident result), might / could have (possible result), would surely have (strong conviction), need not have (it was not inevitable): The war need not have lasted so long.",
        "Эсрэг баримтын (counterfactual) түүх нь болсон үйл явдлыг ойлгохын тулд болоогүй үйл явдлыг төсөөлдөг. Болгоомжтой хэрэглэвэл аль шалтгаан шийдвэрлэх байсныг харуулна. Хайхрамжгүй хэрэглэвэл цэвэр уран зөгнөл болно. Сайн эсрэг баримтын бичвэр болгоомжилдог: It is conceivable that… (...байж болох юм), it seems unlikely that…, one can only speculate whether… (...эсэх талаар зөвхөн таамаглах боломжтой), in all probability (бүх магадлалаар).\n\nМодаль сонголтыг анзаар: would have (итгэлтэй үр дүн), might / could have (боломжит үр дүн), would surely have (хүчтэй итгэл), need not have (зайлшгүй биш байсан): The war need not have lasted so long. (Дайн ийм удаан үргэлжлэх албагүй байсан.)",
      ),
    ],
    [
      ["speculate", "спэкьюлэйт", "to guess without full knowledge", "таамаглах, эргэцүүлэх"],
      ["uprising", "апрайзинг", "a rebellion against authority", "бослого"],
      ["treaty", "трийти", "a formal agreement between countries", "гэрээ (улс хоорондын)"],
      ["expedition", "экспэдишн", "an organised journey for a purpose", "экспедиц, аян"],
      ["counterfactual", "каунтэфэкчуэл", "about events that did not happen", "эсрэг баримтын"],
      ["decisive", "дисайсив", "having a very important effect on the result", "шийдвэрлэх"],
      ["conceivable", "кэнсийвэбл", "possible to imagine", "төсөөлж болох"],
    ],
    [
      ["But for the snowstorm, we would have reached the camp by dark.", "бат фор зэ сноустом, уи вуд хэв рийчт зэ кэмп бай дак", "Цасан шуурга байгаагүй бол бид харанхуй болохоос өмнө буудалд хүрэх байлаа."],
      ["Were it not for tourism, the village would be empty.", "уёр ит нот фор туризм, зэ вилиж вуд би эмпти", "Аялал жуулчлал байгаагүй бол тосгон эзгүйрэх байсан."],
      ["Had it not been for her courage, many more would have died.", "хэд ит нот бийн фор хёр карэж, мэни мор вуд хэв дайд", "Түүний зориг байгаагүй бол бүр олон хүн нас барах байсан."],
      ["One can only speculate what might have happened.", "уан кэн оунли спэкьюлэйт уот майт хэв хэпэнд", "Юу болох байсныг зөвхөн таамаглах л боломжтой."],
    ],
    [
      ["'But for the rain, the match would have finished' means…", "'But for the rain, the match would have finished' гэдэг нь…", ["the rain stopped the match from finishing", "the match finished because of rain", "there was no rain", "the match was cancelled before it started"], 0],
      ["Choose the correct form: '___ the bridge, the town would be cut off.'", "Зөв хэлбэрийг сонго: '___ the bridge, the town would be cut off.'", ["Had it not for", "Were it not for", "If not had", "Unless for"], 1],
      ["Which modal expresses that something was not inevitable?", "Аль модаль ямар нэг зүйл зайлшгүй биш байсныг илэрхийлдэг вэ?", ["must have", "would surely have", "need not have", "will have"], 2],
      ["Good counterfactual history should…", "Сайн эсрэг баримтын түүх…", ["avoid all hedging", "be pure fantasy", "ignore real causes", "hedge its claims and focus on decisive causes"], 3],
    ],
  ),
  L(
    "c2-historic-present-narrative",
    ["Narrating history: tense as a tool", "Түүхийг өгүүлэх: цаг бол хэрэгсэл"],
    ["Use the historic present, future in the past and perfect forms to narrate historical events vividly and precisely.", "Түүхэн үйл явдлыг тод, нарийн өгүүлэхэд historic present, өнгөрсөн дэх ирээдүй, perfect хэлбэрийг ашиглах."],
    25,
    [
      T(
        "The historic present",
        "Historic present",
        "In popular history, documentaries and timelines, writers sometimes use the present simple for past events to make them vivid: 1206. Temüjin is proclaimed Chinggis Khan at a great assembly on the Onon River. He now rules a unified Mongol nation. In conversation too: So I'm walking home, and this man comes up to me….\n\nRules: be consistent (don't jump between past and present without reason), and use the present perfect and future forms in relation to that present: By now he has united the tribes; within twenty years his empire will stretch from China to the Caspian Sea.",
        "Түгээмэл түүх, баримтат кино, он цагийн хэлхээнд зохиогчид заримдаа өнгөрсөн үйл явдлыг тод болгохын тулд одоогийн энгийн цагийг хэрэглэдэг: 1206. Temüjin is proclaimed Chinggis Khan at a great assembly on the Onon River. He now rules a unified Mongol nation. (1206 он. Тэмүжинийг Онон голын их хуралдайгаар Чингис хаан өргөмжилнө. Тэр одоо нэгдсэн Монгол улсыг захирна.) Ярианд ч: So I'm walking home, and this man comes up to me….\n\nДүрэм: тууштай бай (шалтгаангүйгээр өнгөрсөн, одоо цагийн хооронд бүү үсэр), тэр одоотой уялдуулан present perfect, ирээдүйн хэлбэр хэрэглэ: By now he has united the tribes; within twenty years his empire will stretch from China to the Caspian Sea.",
      ),
      T(
        "The future in the past and backgrounding",
        "Өнгөрсөн дэх ирээдүй ба дэвсгэр",
        "When narrating in the past, we often look forward from a point in the past: The young man who left his village in 1921 would later become one of the founders of modern Mongolia (= this happened later). The empire was to last for over a century. Little did they know that the city would be destroyed within a year. The reforms were about to begin when the government fell.\n\nPerfect forms provide background: By the time the Russians arrived, the Qing administration had already collapsed. Past perfect continuous shows a long background process: Tensions had been building for years.",
        "Өнгөрсөн цагаар өгүүлэхдээ бид өнгөрсний нэг цэгээс урагш хардаг: The young man who left his village in 1921 would later become one of the founders of modern Mongolia (1921 онд тосгоноо орхисон залуу хожим орчин үеийн Монголыг үндэслэгчдийн нэг болох байлаа). The empire was to last for over a century. Little did they know that the city would be destroyed within a year. (Хот нэг жилийн дотор сүйрнэ гэдгийг тэд огт мэдээгүй.) The reforms were about to begin when the government fell.\n\nPerfect хэлбэрүүд дэвсгэр мэдээлэл өгнө: By the time the Russians arrived, the Qing administration had already collapsed. Past perfect continuous урт дэвсгэр үйл явцыг харуулна: Tensions had been building for years.",
      ),
    ],
    [
      ["proclaim", "прэклэйм", "to announce officially and publicly", "тунхаглах, өргөмжлөх"],
      ["assembly", "эсэмбли", "a large meeting of people", "хурал, хуралдай"],
      ["unified", "юнифайд", "joined together as one", "нэгдсэн"],
      ["tribe", "трайб", "a group of related families with a shared culture", "овог аймаг"],
      ["collapse", "кэлэпс", "to fall down or fail suddenly", "нурах, задрах"],
      ["vivid", "вивид", "very clear and detailed", "тод, амьд"],
      ["tension", "тэншн", "a feeling of hostility between groups", "хурцадмал байдал"],
    ],
    [
      ["In 1911, Mongolia declares its independence from the Qing.", "ин найнтийн илэвн, монголиэ диклэрз итс индипэндэнс фром зэ чин", "1911 онд Монгол Чин улсаас тусгаар тогтнолоо тунхаглана."],
      ["She would later become the country's first female ambassador.", "ши вуд лэйтэр биком зэ кантриз фёрст фиймэйл эмбэсэдэр", "Тэр хожим улсын анхны эмэгтэй элчин сайд болох байлаа."],
      ["Little did they know what lay ahead.", "литл дид зэй ноу уот лэй эхэд", "Өмнө нь юу хүлээж байгааг тэд огт мэдсэнгүй."],
      ["Tensions had been building for months before the uprising.", "тэншнз хэд бийн билдинг фор мансс бифор зи апрайзинг", "Бослогоос өмнө хэдэн сарын турш хурцадмал байдал нэмэгдсээр байв."],
    ],
    [
      ["The 'historic present' uses the present tense to…", "'Historic present' нь одоо цагийг юунд хэрэглэдэг вэ?", ["make past events vivid", "describe the future", "give instructions", "describe habits"], 0],
      ["'He would later become president' expresses…", "'He would later become president' юуг илэрхийлдэг вэ?", ["a present habit", "a polite request", "the future seen from a point in the past", "a condition"], 2],
      ["Choose the correct inversion.", "Зөв урвуу эрэмбийг сонго.", ["Little they knew what would happen.", "Little knew they what would happen.", "Little did know they what would happen.", "Little did they know what would happen."], 3],
      ["Which form best shows a long background process?", "Аль хэлбэр урт дэвсгэр үйл явцыг хамгийн сайн харуулдаг вэ?", ["past simple", "past perfect continuous", "present simple", "future simple"], 1],
    ],
  ),
  L(
    "c2-writing-historical-analysis",
    ["Writing a historical analysis", "Түүхэн дүн шинжилгээ бичих"],
    ["Analyse causes and significance in a balanced historical essay that evaluates evidence and interpretations.", "Нотолгоо, тайлбарыг үнэлсэн тэнцвэртэй түүхийн эссэд шалтгаан, ач холбогдлыг шинжлэх."],
    30,
    [
      T(
        "Causes and significance",
        "Шалтгаан ба ач холбогдол",
        "Historical essays usually ask 'why' (causes) or 'how important' (significance). Distinguish types of cause: long-term (structural: economy, geography, ideology) and short-term (triggers: a specific event); necessary (without it, the event could not have happened) and sufficient (enough on its own). Weigh them: While economic hardship created the conditions for revolution, it was the collapse of the Qing dynasty that provided the opportunity.\n\nSignificance can be judged by criteria: how many people were affected, how deeply, for how long, and whether it changed the direction of events.",
        "Түүхийн эссэ ихэвчлэн 'яагаад' (шалтгаан) эсвэл 'хэр чухал' (ач холбогдол) гэж асуудаг. Шалтгааны төрлийг ялга: урт хугацааны (бүтцийн: эдийн засаг, газар зүй, үзэл суртал) ба богино хугацааны (өдөөгч: тодорхой үйл явдал); зайлшгүй (энэгүйгээр үйл явдал болох боломжгүй) ба хангалттай (дангаараа хүрэлцээтэй). Тэдгээрийг жигнэ: While economic hardship created the conditions for revolution, it was the collapse of the Qing dynasty that provided the opportunity. (Эдийн засгийн хүндрэл хувьсгалын нөхцлийг бүрдүүлсэн ч боломжийг олгосон нь Чин гүрний задрал байв.)\n\nАч холбогдлыг шалгуураар дүгнэж болно: хэчнээн хүнд нөлөөлсөн, хэр гүн, хэр удаан, үйл явдлын чиглэлийг өөрчилсөн эсэх.",
      ),
      T(
        "Evaluating interpretations",
        "Тайлбарыг үнэлэх",
        "At C2, you do not only narrate; you evaluate how historians have interpreted events. Language for this: Traditional accounts portray X as…; More recent scholarship has challenged this view, arguing that…; This interpretation is persuasive insofar as…, but it underestimates…; The evidence for this claim is, at best, circumstantial; Taken together, these sources suggest….\n\nAvoid presentism and moral grandstanding; explain actions in their context before judging them. Signal your own position clearly in the conclusion: On balance, the evidence supports the view that….",
        "C2 түвшинд та зөвхөн өгүүлэхгүй; түүхчид үйл явдлыг хэрхэн тайлбарласныг үнэлнэ. Үүнд хэрэгтэй хэл: Traditional accounts portray X as… (Уламжлалт тайлбар X-ийг ...мэт дүрсэлдэг); More recent scholarship has challenged this view, arguing that…; This interpretation is persuasive insofar as…, but it underestimates… (Энэ тайлбар ...хэмжээгээр итгэл төрүүлэх ч ...-ийг дутуу үнэлдэг); The evidence for this claim is, at best, circumstantial (хамгийн сайндаа шууд бус); Taken together, these sources suggest….\n\nӨнөөгийн жишгээр дүгнэх, ёс суртахууны дэврүүн байдлаас зайлсхий; үйлдлийг дүгнэхээсээ өмнө нөхцөл байдалд нь тайлбарла. Дүгнэлтэд өөрийн байр суурийг тодорхой илэрхийл: On balance, the evidence supports the view that….",
      ),
    ],
    [
      ["structural", "стракчэрэл", "relating to the basic organisation of something", "бүтцийн"],
      ["necessary cause", "нэсэсэри коз", "a cause without which an event could not happen", "зайлшгүй шалтгаан"],
      ["hardship", "хардшип", "difficult living conditions", "хүндрэл, зовлон"],
      ["dynasty", "динэсти", "a series of rulers from the same family", "гүрэн, угсаа"],
      ["scholarship", "сколэршип", "serious academic study", "эрдэм шинжилгээ"],
      ["circumstantial", "сёркэмстэншл", "suggesting but not proving something", "шууд бус"],
      ["insofar as", "инсоуфар эз", "to the extent that", "...хэмжээгээр"],
    ],
    [
      ["Economic hardship was a necessary but not sufficient cause.", "икэномик хардшип уоз э нэсэсэри бат нот сэфишэнт коз", "Эдийн засгийн хүндрэл зайлшгүй боловч хангалттай бус шалтгаан байв."],
      ["Recent scholarship has challenged this interpretation.", "рийсэнт сколэршип хэз чэлинжд зис интёрпритэйшн", "Сүүлийн үеийн судалгаа энэ тайлбарыг эсэргүүцсэн."],
      ["The evidence is, at best, circumstantial.", "зи эвидэнс из, эт бэст, сёркэмстэншл", "Нотолгоо нь хамгийн сайндаа шууд бус."],
      ["On balance, the sources support the traditional view.", "он бэлэнс, зэ сорсиз сэпорт зэ трэдишнл вью", "Бүгдийг харгалзвал сурвалжууд уламжлалт үзлийг дэмжиж байна."],
    ],
    [
      ["A specific event that sets off a change is a…", "Өөрчлөлтийг өдөөдөг тодорхой үйл явдлыг юу гэх вэ?", ["structural cause", "short-term trigger", "secondary source", "legacy"], 1],
      ["'The evidence is, at best, circumstantial' means the evidence is…", "'The evidence is, at best, circumstantial' гэдэг нь нотолгоо…", ["weak and indirect", "very strong", "from a primary source", "recent"], 0],
      ["Before judging historical actions, a good historian should…", "Түүхэн үйлдлийг дүгнэхээсээ өмнө сайн түүхч юу хийх ёстой вэ?", ["apply modern values", "ignore context", "avoid sources", "explain them in their context"], 3],
      ["Where should the writer's own position be clearest?", "Зохиогчийн байр суурь хаана хамгийн тодорхой байх ёстой вэ?", ["In the title only", "In the first sentence only", "In the conclusion", "Nowhere"], 2],
    ],
  ),
  L(
    "c2-reading-chinggis-legacy",
    ["Reading: The many faces of Chinggis Khan", "Унших: Чингис хааны олон дүр төрх"],
    ["Read an essay on how Chinggis Khan has been remembered and evaluate the writer's balance of interpretations.", "Чингис хааныг хэрхэн дурсаж ирсэн тухай эссэ уншиж, зохиогчийн тайлбаруудын тэнцвэрийг үнэлэх."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "Few figures in world history have been remembered in so many contradictory ways as Chinggis Khan. To the chroniclers of the cities his armies overran, he was a scourge sent to punish the world's sins. To later European writers, he became a byword for barbarism. In Mongolia itself, his image has undergone perhaps the most dramatic transformation of all.\n\nFor most of the twentieth century, open veneration of Chinggis was discouraged. The socialist government, wary of nationalism and of offending its Soviet ally, treated him with conspicuous caution; the 800th anniversary of his birth, marked in 1962, was followed by a political backlash and the dismissal of officials involved. Had it not been for the democratic revolution of 1990, his rehabilitation might have been delayed for decades. Instead, within a few years, his face appeared on banknotes, vodka bottles and the main airport, and a vast steel statue rose on the steppe east of the capital.\n\nIt would be easy to dismiss this as mere commercialism, or as nationalism filling the vacuum left by ideology. Both elements are undeniably present. Yet such a reading overlooks what Mongolians themselves most often emphasise: not the conquests, but the creation of a unified state, a written legal code, a postal relay system and religious tolerance across a vast empire. Historians continue to debate how far these achievements can be separated from the violence that made them possible.\n\nWhat the debate reveals, perhaps, is less about the thirteenth century than about the present. Every generation, it seems, finds in Chinggis Khan the hero, or the villain, it needs.",
        "Дэлхийн түүхэнд Чингис хаан шиг ийм олон зөрчилтэй байдлаар дурсагдсан зүтгэлтэн цөөн. Түүний цэргийн эзэлсэн хотуудын шастирчдад тэр дэлхийн нүглийг шийтгэхээр илгээгдсэн гамшиг байв. Хожмын Европын зохиолчдод тэр зэрлэг байдлын бэлгэ тэмдэг болжээ. Монголд өөрт нь түүний дүр төрх магадгүй хамгийн эрс өөрчлөлтийг туулсан.\n\nХорьдугаар зууны ихэнх хугацаанд Чингисийг ил тод хүндэтгэхийг хориглож байв. Үндсэрхэг үзлээс болгоомжилж, Зөвлөлтийн холбоотноо гомдоохоос эмээсэн социалист засгийн газар түүнд илт болгоомжтой хандаж байв; 1962 онд тэмдэглэсэн түүний мэндэлсний 800 жилийн ойн араас улс төрийн эсрэг хариу үйлдэл гарч, оролцсон албан тушаалтнуудыг ажлаас нь халсан. 1990 оны ардчилсан хувьсгал байгаагүй бол түүнийг цагаатгах нь хэдэн арван жилээр хойшилж магадгүй байв. Харин хэдхэн жилийн дотор түүний царай мөнгөн дэвсгэрт, архины шил, төв нисэх онгоцны буудал дээр гарч, нийслэлээс зүүн тийш тал нутагт асар том ган хөшөө сүндэрлэв.\n\nҮүнийг зүгээр л арилжааны үзэгдэл, эсвэл үзэл суртлын үлдээсэн хоосон орон зайг нөхөж буй үндсэрхэг үзэл гэж үл тоомсорлох амархан. Хоёр элемент хоёулаа маргаангүй байгаа. Гэвч ийм тайлбар монголчууд өөрсдөө хамгийн их онцолдог зүйлийг орхигдуулдаг: байлдан дагуулалт биш, харин нэгдсэн төр, бичгийн хууль цааз, өртөөний харилцаа холбооны систем, асар том эзэнт гүрэн даяарх шашны хүлцэл. Эдгээр амжилтыг тэдгээрийг боломжтой болгосон хүчирхийллээс хэр зэрэг салгаж болох талаар түүхчид маргасаар байна.\n\nЭнэ маргаан илчилж буй зүйл нь магадгүй арван гуравдугаар зуунаас илүү өнөөгийн тухай юм. Үе бүр Чингис хаанаас өөрт хэрэгтэй баатар, эсвэл хорон санаатныг олдог бололтой.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "Historical vocabulary: chroniclers, rehabilitation, veneration, backlash, legal code. Hypothetical past: Had it not been for the democratic revolution…, might have been delayed. Concession and evaluation: It would be easy to dismiss this as…; Both elements are undeniably present. Yet such a reading overlooks…. Cleft for the conclusion: What the debate reveals… is less about… than about…. Hedging: perhaps, it seems.",
        "Түүхийн үгс: chroniclers, rehabilitation, veneration (хүндэтгэл), backlash (эсрэг хариу үйлдэл), legal code. Өнгөрсөн таамаглал: Had it not been for the democratic revolution…, might have been delayed. Буулт ба үнэлгээ: It would be easy to dismiss this as…; Both elements are undeniably present. Yet such a reading overlooks…. Дүгнэлтэд cleft: What the debate reveals… is less about… than about…. Болгоомжлол: perhaps, it seems.",
      ),
    ],
    [
      ["overrun", "оувэран", "to occupy a place quickly by force", "эзлэн түрэх"],
      ["scourge", "скёрж", "a cause of great suffering", "гамшиг, тахал"],
      ["byword", "байуёрд", "a person or thing typical of a quality", "бэлгэ тэмдэг, үлгэр жишээ"],
      ["veneration", "вэнэрэйшн", "great respect", "хүндэтгэл, шүтэн бишрэл"],
      ["backlash", "бэклэш", "a strong negative reaction", "эсрэг хариу үйлдэл"],
      ["conspicuous", "кэнспикьюэс", "very noticeable", "илт, анхаарал татахуйц"],
      ["vacuum", "вэкьюэм", "an empty space", "хоосон орон зай"],
      ["tolerance", "толэрэнс", "accepting beliefs different from your own", "хүлцэл"],
    ],
    [
      ["The 1962 anniversary provoked a political backlash.", "зэ найнтийн сиксти-тү энивёрсэри прэвоукт э пэлитикэл бэклэш", "1962 оны ой улс төрийн эсрэг хариу үйлдэл өдөөсөн."],
      ["His name became a byword for cruelty in Europe.", "хиз нэйм бикэйм э байуёрд фор крүүэлти ин юэроп", "Түүний нэр Европт харгислалын бэлгэ тэмдэг болсон."],
      ["The empire was known for its religious tolerance.", "зи эмпайэр уоз ноун фор итс рилижэс толэрэнс", "Эзэнт гүрэн шашны хүлцэлээрээ алдартай байв."],
      ["Every generation finds the hero it needs.", "эври жэнэрэйшн файндз зэ хиэроу ит нийдз", "Үе бүр өөрт хэрэгтэй баатраа олдог."],
    ],
    [
      ["How did the socialist government treat Chinggis Khan's memory?", "Социалист засгийн газар Чингис хааны дурсамжид хэрхэн хандсан бэ?", ["It celebrated him openly.", "It treated him with great caution.", "It built a statue.", "It put him on banknotes."], 1],
      ["What does the writer say Mongolians most often emphasise?", "Зохиогчийн хэлснээр монголчууд юуг хамгийн их онцолдог вэ?", ["State-building, law, communications and tolerance", "The conquests", "European opinions", "Commercial products"], 0],
      ["'It would be easy to dismiss this as mere commercialism' introduces…", "'It would be easy to dismiss this as mere commercialism' юуг танилцуулж байна вэ?", ["the writer's final conclusion", "a primary source", "a historical fact", "a view the writer will partly reject"], 3],
      ["The final paragraph suggests that the debate is really about…", "Сүүлийн догол мөр маргаан үнэндээ юуны тухай гэж үзэж байна вэ?", ["military tactics", "the 13th century only", "the needs of the present", "European history"], 2],
    ],
  ),
];

export const englishC2Part1: Module[] = [
  mod(1, "nuance-and-register", bi("Nuance and register", "Утгын нарийн өнгө ба хэв маяг"), bi("Connotation, precise collocation, irony and understatement, register shifting, and a reading on translating Mongolian poetry.", "Далд утга, нарийн хоршоо үг, ёжлол ба дутуу илэрхийлэл, хэв маяг шилжүүлэх, монгол яруу найраг орчуулах тухай уншлага."), m1),
  mod(2, "ideas-and-ethics", bi("Ideas and ethics", "Санаа ба ёс зүй"), bi("The language of ethics, cleft sentences, fine shades of modality, debating and rebuttal, and an essay on responsibility and AI.", "Ёс зүйн хэл, онцлох өгүүлбэр, модаль утгын нарийн өнгө, мэтгэлцээн ба няцаалт, хариуцлага ба хиймэл оюуны тухай эссэ."), m2),
  mod(3, "history-and-memory", bi("History and memory", "Түүх ба дурсамж"), bi("Writing about history, alternative histories, tense as a narrative tool, historical analysis, and a reading on the legacy of Chinggis Khan.", "Түүхийн тухай бичих, өөр түүх, цаг бол өгүүлэмжийн хэрэгсэл, түүхэн дүн шинжилгээ, Чингис хааны өвийн тухай уншлага."), m3),
];
