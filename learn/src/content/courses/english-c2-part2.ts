import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* English — C2 (Mastery), for Mongolian speakers. Modules 4–6. DRAFT, to be checked by an English teacher. */

/* ───────────── Module 4: Politics and power ───────────── */

const m4 = [
  L(
    "c2-politics-vocabulary",
    ["The language of politics and governance", "Улс төр ба засаглалын хэл"],
    ["Discuss political systems, institutions and processes with precise terminology.", "Улс төрийн тогтолцоо, институци, үйл явцыг нарийн нэр томьёогоор ярилцах."],
    25,
    [
      T(
        "Systems and institutions",
        "Тогтолцоо ба институци",
        "Mongolia is a parliamentary republic with a semi-presidential element: the State Great Khural (parliament) is the legislature, the government (cabinet) led by the Prime Minister is the executive, and the courts form the judiciary. The separation of powers and checks and balances prevent any one branch from dominating.\n\nOther key terms: a constituency (an area that elects a representative), a coalition (parties governing together), the opposition, a mandate (authority given by voters), a manifesto (a party's promises), a referendum (a direct vote on one question), a by-election, turnout (the percentage of people who vote), to be sworn in, to table a motion, to pass / veto / repeal a law.",
        "Монгол бол хагас ерөнхийлөгчийн шинжтэй парламентын бүгд найрамдах улс: Улсын Их Хурал бол хууль тогтоох (legislature), Ерөнхий сайдаар ахлуулсан засгийн газар (cabinet) гүйцэтгэх (executive), шүүхүүд шүүх засаглал (judiciary). Separation of powers (эрх мэдлийн хуваарилалт), checks and balances (хяналт, тэнцвэр) нь аль нэг салбар давамгайлахаас сэргийлдэг.\n\nБусад гол нэр томьёо: constituency (төлөөлөгч сонгодог тойрог), coalition (хамтарч засаглах намууд), the opposition (сөрөг хүчин), mandate (сонгогчдын олгосон бүрэн эрх), manifesto (намын мөрийн хөтөлбөр), referendum (нэг асуудлаар шууд санал хураалт), by-election (нөхөн сонгууль), turnout (санал өгсөн хүний хувь), be sworn in (тангараг өргөх), table a motion (санал оруулах), pass / veto / repeal a law (хууль батлах / хориг тавих / хүчингүй болгох).",
      ),
      T(
        "Describing political behaviour",
        "Улс төрийн зан үйлийг тодорхойлох",
        "Politicians may be accused of populism (simplistic appeals to 'the people' against 'the elite'), cronyism (giving jobs to friends), nepotism (favouring relatives) or a U-turn (a sudden reversal of policy). Governments may consolidate power, crack down on dissent, or devolve power to local authorities.\n\nUseful collocations: to hold office, to stand for election (UK) / run for office (US), to win by a landslide, a hung parliament (no majority), to call a snap election, a cabinet reshuffle, grassroots support, a vote of no confidence, to toe the party line.",
        "Улс төрчдийг populism (энгийн 'ард түмэн'-ийг 'элит'-ийн эсрэг уриалах), cronyism (найз нөхөддөө ажил өгөх), nepotism (хамаатнаа ивээх), U-turn (бодлогоо гэнэт эргүүлэх)-д буруутгаж болно. Засгийн газар эрх мэдлээ consolidate (бэхжүүлэх), эсрэг үзлийг crack down on (хэлмэгдүүлэх), орон нутагт эрх мэдлээ devolve (шилжүүлэх) боломжтой.\n\nХэрэгтэй хоршоо үг: hold office (албан тушаал хаших), stand for election (Их Британи) / run for office (АНУ) (сонгуульд нэр дэвших), win by a landslide (үнэмлэхүй ялах), a hung parliament (олонхгүй парламент), call a snap election (ээлжит бус сонгууль зарлах), a cabinet reshuffle (засгийн газрын бүрэлдэхүүнийг шинэчлэх), grassroots support (жирийн иргэдийн дэмжлэг), a vote of no confidence (итгэл үл хүлээлгэх санал), toe the party line (намын шугамыг дагах).",
      ),
    ],
    [
      ["legislature", "лэжислэйчэр", "the body that makes laws", "хууль тогтоох байгууллага"],
      ["coalition", "коуэлишн", "parties joined together to govern", "эвсэл"],
      ["mandate", "мэндэйт", "authority given by voters", "бүрэн эрх, мандат"],
      ["turnout", "тёрнаут", "the number of people who vote", "ирц"],
      ["veto", "вийтоу", "to officially reject a decision", "хориг тавих"],
      ["populism", "попьюлизм", "politics claiming to represent ordinary people against elites", "популизм"],
      ["nepotism", "нэпэтизм", "favouring relatives, especially with jobs", "хамаатан садныг ивээх"],
      ["landslide", "лэндслайд", "an overwhelming election victory", "үнэмлэхүй ялалт"],
    ],
    [
      ["The President vetoed the bill, but parliament overrode the veto.", "зэ прэзидэнт вийтоуд зэ бил, бат парлэмэнт оувэроуд зэ вийтоу", "Ерөнхийлөгч хуулийн төсөлд хориг тавьсан ч парламент хоригийг няцаав."],
      ["Turnout was unusually low in the capital.", "тёрнаут уоз анюжуэли лоу ин зэ кэпитл", "Нийслэлд ирц ер бусын бага байв."],
      ["The party won by a landslide and claimed a clear mandate.", "зэ парти уан бай э лэндслайд энд клэймд э клиэр мэндэйт", "Нам үнэмлэхүй ялж, тодорхой бүрэн эрх авсан гэж мэдэгдэв."],
      ["Critics accused the minister of nepotism.", "критикс экьюзд зэ министэр ов нэпэтизм", "Шүүмжлэгчид сайдыг хамаатнаа ивээсэн гэж буруутгав."],
    ],
    [
      ["The branch of government that makes laws is the…", "Хууль тогтоодог засаглалын салбар бол…", ["executive", "legislature", "judiciary", "cabinet"], 1],
      ["A 'hung parliament' means…", "'Hung parliament' гэдэг нь…", ["no party has a majority", "parliament is closed", "the president dismissed parliament", "one party has all the seats"], 0],
      ["Giving jobs to your relatives is…", "Хамаатан садандаа ажил өгөхийг юу гэдэг вэ?", ["populism", "a mandate", "a reshuffle", "nepotism"], 3],
      ["'Turnout' refers to…", "'Turnout' нь юуг хэлдэг вэ?", ["the winning margin", "a change of policy", "the proportion of people who vote", "a party's promises"], 2],
    ],
  ),
  L(
    "c2-euphemism-doublespeak",
    ["Euphemism and doublespeak", "Эвфемизм ба хоёрдмол хэл"],
    ["Recognise how language softens, hides or distorts unpleasant truths in politics, business and the media.", "Улс төр, бизнес, хэвлэл мэдээлэлд хэл тааламжгүй үнэнийг хэрхэн зөөлрүүлж, нууж, гуйвуулдгийг таних."],
    25,
    [
      T(
        "Euphemism",
        "Эвфемизм",
        "A euphemism is a mild word used instead of one that seems too harsh or direct. Some euphemisms are kind: passed away (died), between jobs (unemployed), economically disadvantaged (poor). Others serve the speaker's interests: companies speak of rightsizing, restructuring or letting people go instead of firing workers; governments speak of revenue enhancement (tax rises) or negative growth (a fall in output).\n\nAt C2 you should recognise euphemism and decide whether it is courteous (appropriate in sensitive contexts such as death or illness) or evasive (used to avoid responsibility).",
        "Эвфемизм бол хэтэрхий хатуу, шууд санагдах үгийн оронд хэрэглэдэг зөөлөн үг. Зарим нь эелдэг: passed away (нас барсан), between jobs (ажилгүй), economically disadvantaged (ядуу). Бусад нь ярьж буй хүний ашиг сонирхолд үйлчилдэг: компаниуд ажилчдаа халахын оронд rightsizing, restructuring, letting people go гэж ярьдаг; засгийн газар татвар нэмэхийг revenue enhancement, үйлдвэрлэл буурахыг negative growth гэдэг.\n\nC2 түвшинд эвфемизмийг таньж, энэ нь эелдэг (нас барах, өвчин зэрэг эмзэг нөхцөлд зохимжтой) эсвэл мултарсан (хариуцлагаас зайлсхийх зорилготой) эсэхийг шийдэх ёстой.",
      ),
      T(
        "Doublespeak and how to spot it",
        "Хоёрдмол хэл ба түүнийг илрүүлэх нь",
        "Doublespeak is language deliberately designed to obscure meaning. Warning signs: the agentless passive (Mistakes were made, which hides who made them); abstract nominalisations (an incident of non-compliance instead of someone broke the rules); jargon that outsiders cannot understand; and vague quantities (a number of concerns have been raised).\n\nIn your own writing, choose clarity: say who did what. In critical reading, translate doublespeak back into plain English: 'The company is reviewing its workforce requirements' = The company may cut jobs.",
        "Doublespeak бол утгыг зориуд бүрхэг болгох зорилготой хэл. Анхааруулах дохио: үйлдэгчгүй идэвхгүй хэв (Mistakes were made = Алдаа гарсан, хэн гаргасныг нуудаг); хийсвэр нэрлэлт (someone broke the rules гэхийн оронд an incident of non-compliance); гаднынхны ойлгохгүй мэргэжлийн хэллэг; тодорхой бус тоо хэмжээ (a number of concerns have been raised).\n\nӨөрийн бичвэрт тодорхой байдлыг сонго: хэн юу хийснийг хэл. Шүүмжлэлтэй уншихдаа хоёрдмол хэлийг энгийн англи руу буцааж орчуул: 'The company is reviewing its workforce requirements' = Компани ажлын байр цомхотгож магадгүй.",
      ),
      N("George Orwell's essay 'Politics and the English Language' (1946) is the classic criticism of political euphemism and still worth reading at this level.", "Жорж Оруэллийн 'Politics and the English Language' (1946) эссэ улс төрийн эвфемизмийн сонгодог шүүмж бөгөөд энэ түвшинд унших үнэ цэнэтэй хэвээр."),
    ],
    [
      ["euphemism", "юфэмизм", "a mild word used instead of a harsh one", "зөөлрүүлсэн үг"],
      ["doublespeak", "дабл-спийк", "language designed to hide the truth", "хоёрдмол хэл"],
      ["evasive", "ивэйсив", "avoiding giving a direct answer", "мултарсан, зайлсхийсэн"],
      ["obscure", "эбскьюэр", "to make difficult to understand", "бүрхэг болгох"],
      ["jargon", "жаргэн", "specialist language difficult for others", "мэргэжлийн хэллэг"],
      ["non-compliance", "нон-кэмплайэнс", "failure to follow rules", "дүрэм зөрчил"],
      ["let go", "лэт гоу", "(euphemism) to dismiss from a job", "ажлаас чөлөөлөх"],
    ],
    [
      ["Mistakes were made, but no one has taken responsibility.", "мистэйкс уёр мэйд, бат ноу уан хэз тэйкэн риспонсэбилити", "Алдаа гарсан ч хэн ч хариуцлага хүлээгээгүй."],
      ["'Restructuring' in this case simply means job cuts.", "рийстракчэринг ин зис кэйс симпли мийнз жоб катс", "Энэ тохиолдолд 'бүтцийн өөрчлөлт' гэдэг нь зүгээр л цомхотгол."],
      ["Her grandmother passed away peacefully last winter.", "хёр грэнмазэр паст эуэй пийсфули ласт уинтэр", "Түүний эмээ өнгөрсөн өвөл тайван бурхан болсон."],
      ["The report is full of jargon that obscures its findings.", "зэ рипорт из фул ов жаргэн зэт эбскьюэз итс файндингз", "Тайлан үр дүнгээ бүрхэг болгосон мэргэжлийн хэллэгээр дүүрэн."],
    ],
    [
      ["'Mistakes were made' is an example of…", "'Mistakes were made' нь юуны жишээ вэ?", ["the agentless passive hiding responsibility", "a polite euphemism for death", "a metaphor", "jargon"], 0],
      ["Which euphemism is generally considered courteous rather than evasive?", "Аль эвфемизм ерөнхийдөө мултарсан биш, эелдэг гэж тооцогддог вэ?", ["revenue enhancement", "rightsizing", "negative growth", "passed away"], 3],
      ["'The firm is reviewing its workforce requirements' most likely means…", "'The firm is reviewing its workforce requirements' хамгийн магадлалтай нь…", ["it will hire more people", "it may cut jobs", "it is moving office", "it is training staff"], 1],
      ["To avoid doublespeak in your own writing, you should…", "Өөрийн бичвэрт хоёрдмол хэлээс зайлсхийхийн тулд…", ["use more nominalisations", "use vague quantities", "say clearly who did what", "add more jargon"], 2],
    ],
  ),
  L(
    "c2-complex-noun-phrases",
    ["Complex noun phrases", "Нийлмэл нэр үгийн хэллэг"],
    ["Build and unpack dense noun phrases typical of political, legal and academic English.", "Улс төр, хууль, эрдэм шинжилгээний англи хэлэнд түгээмэл нягт нэр үгийн хэллэгийг бүтээх, задлах."],
    25,
    [
      T(
        "Pre- and post-modification",
        "Урд ба хойд тодотгол",
        "A noun phrase has a head noun with modifiers before and after it. Pre-modifiers: determiners, adjectives and nouns: the government's controversial new mining tax. Post-modifiers: prepositional phrases, relative clauses, participle clauses, infinitives and appositives: the decision to raise the tax on coal exports, announced last week by the finance minister, which has angered industry leaders.\n\nTo unpack a long noun phrase, find the head noun first. In 'a five-year national strategy for the reduction of air pollution in the capital', the head is strategy: what kind? five-year, national; for what? for the reduction of air pollution; where? in the capital.",
        "Нэр үгийн хэллэг нь урд, хойно нь тодотголтой гол нэр үгтэй. Урд тодотгол: тодотгогч, тэмдэг нэр, нэр үг: the government's controversial new mining tax (засгийн газрын маргаантай шинэ уул уурхайн татвар). Хойд тодотгол: угтвар үгийн хэллэг, харьцангуй өгүүлбэр, үйлт нэрийн хэллэг, инфинитив, тайлбар: the decision to raise the tax on coal exports, announced last week by the finance minister, which has angered industry leaders.\n\nУрт нэр үгийн хэллэгийг задлахдаа эхлээд гол нэр үгийг ол. 'A five-year national strategy for the reduction of air pollution in the capital'-д гол үг нь strategy: ямар? five-year, national; юуны төлөө? for the reduction of air pollution; хаана? in the capital.",
      ),
      T(
        "Apposition and compression",
        "Тайлбар ба шахалт",
        "Apposition places two noun phrases side by side, the second explaining the first: Ulaanbaatar, the coldest capital in the world, …; Natsagdorj, the founder of modern Mongolian literature, …. Appositives allow writers to add information without a new sentence.\n\nNoun + noun compounds compress meaning: a water shortage (a shortage of water), a coal-fired power station, a government spending review. Hyphens join compound adjectives before a noun: a well-known writer, a long-term plan, a three-day visit (note: three-day, not three-days).\n\nDense noun phrases make writing efficient but harder to read. In speech and popular writing, break them up.",
        "Apposition нь хоёр нэр үгийн хэллэгийг зэрэгцүүлж, хоёр дахь нь эхнийхийг тайлбарладаг: Ulaanbaatar, the coldest capital in the world, … (дэлхийн хамгийн хүйтэн нийслэл Улаанбаатар…); Natsagdorj, the founder of modern Mongolian literature, …. Тайлбар нь шинэ өгүүлбэргүйгээр мэдээлэл нэмэх боломж олгоно.\n\nНэр үг + нэр үгийн нийлмэл нь утгыг шахдаг: a water shortage (усны хомсдол), a coal-fired power station (нүүрсээр ажилладаг цахилгаан станц), a government spending review. Нэр үгийн өмнөх нийлмэл тэмдэг нэрийг зураасаар холбоно: a well-known writer, a long-term plan, a three-day visit (анхаар: three-days биш, three-day).\n\nНягт нэр үгийн хэллэг бичвэрийг үр ашигтай болгох ч уншихад хэцүү. Яриа, олон нийтийн бичвэрт задал.",
      ),
    ],
    [
      ["head noun", "хэд наун", "the main noun in a noun phrase", "гол нэр үг"],
      ["modifier", "модифайэр", "a word or phrase that describes another", "тодотгол"],
      ["apposition", "эпэзишн", "placing a phrase next to another to explain it", "тайлбар хэллэг"],
      ["compress", "кэмпрэс", "to make smaller or shorter", "шахах"],
      ["controversial", "контрэвёршл", "causing strong disagreement", "маргаантай"],
      ["coal-fired", "коул-файэд", "using coal as fuel", "нүүрсээр ажилладаг"],
    ],
    [
      ["The government's controversial new mining tax was withdrawn.", "зэ гавэнмэнтс контрэвёршл нью майнинг тэкс уоз уиздрон", "Засгийн газрын маргаантай шинэ уул уурхайн татварыг буцаан татсан."],
      ["Ulaanbaatar, the coldest capital in the world, has a young population.", "улаанбаатар, зэ коулдэст кэпитл ин зэ уорлд, хэз э янг попьюлэйшн", "Дэлхийн хамгийн хүйтэн нийслэл Улаанбаатар залуу хүн амтай."],
      ["The city plans to close its oldest coal-fired power station.", "зэ сити плэнз ту клоуз итс оулдэст коул-файэд пауэр стэйшн", "Хот хамгийн хуучин нүүрсний цахилгаан станцаа хаахаар төлөвлөж байна."],
      ["The minister announced a three-day visit to Japan.", "зэ министэр энаунст э срий-дэй визит ту жэпэн", "Сайд Японд гурван өдрийн айлчлал хийхээ зарлав."],
    ],
    [
      ["What is the head noun in 'the rapid growth of online shopping in rural areas'?", "'The rapid growth of online shopping in rural areas'-ийн гол нэр үг юу вэ?", ["shopping", "areas", "growth", "rapid"], 2],
      ["Which is correct?", "Аль нь зөв бэ?", ["a five-years plan", "a five-year plan", "a five year's plan", "a plan five-year"], 1],
      ["In 'Bold, the team captain, scored twice', 'the team captain' is…", "'Bold, the team captain, scored twice'-д 'the team captain' нь…", ["an appositive", "the head noun", "a relative clause", "a verb phrase"], 0],
      ["Why might you break up a dense noun phrase?", "Нягт нэр үгийн хэллэгийг яагаад задалж болох вэ?", ["To sound more formal", "To make it longer", "To add jargon", "To make it easier to read in speech or popular writing"], 3],
    ],
  ),
  L(
    "c2-analysing-speeches",
    ["Analysing political speeches", "Улс төрийн илтгэлийг задлан шинжлэх"],
    ["Analyse how politicians use structure, rhetoric, pronouns and framing to persuade.", "Улс төрчид бүтэц, уран илтгэл, төлөөний үг, хүрээлэлээр хэрхэн итгүүлдгийг задлан шинжлэх."],
    25,
    [
      T(
        "Framing",
        "Хүрээлэл",
        "Framing means presenting an issue in a way that favours one interpretation. The same policy can be framed as an investment in our future or as a burden on taxpayers; immigration as a labour shortage solution or a threat to jobs. Metaphors frame thought: a war on poverty suggests urgency and an enemy; a tide of migrants suggests danger and lack of control.\n\nTo analyse a speech, ask: What is the problem said to be? Who is responsible? What solution is offered? What is left out? Which metaphors recur?",
        "Framing гэдэг нь асуудлыг нэг тайлбарт ашигтай байдлаар толилуулах явдал. Нэг бодлогыг an investment in our future (ирээдүйдээ хийх хөрөнгө оруулалт) эсвэл a burden on taxpayers (татвар төлөгчдөд ногдох дарамт) гэж; цагаачлалыг ажиллах хүчний хомсдолын шийдэл эсвэл ажлын байранд заналхийлэл гэж хүрээлж болно. Зүйрлэл сэтгэлгээг хүрээлдэг: a war on poverty нь яаралтай байдал, дайсныг илтгэнэ; a tide of migrants нь аюул, хяналтгүй байдлыг илтгэнэ.\n\nИлтгэлийг задлахдаа асуу: Асуудал юу гэж хэлэгдэж байна вэ? Хэн хариуцлагатай вэ? Ямар шийдэл санал болгож байна вэ? Юу орхигдсон бэ? Ямар зүйрлэл давтагдаж байна вэ?",
      ),
      T(
        "Pronouns and positioning",
        "Төлөөний үг ба байрлал",
        "Pronouns position the audience. Inclusive we unites speaker and audience (We will rebuild this country together); exclusive we refers to the speaker's party or government (We have cut taxes). They and them can create an out-group (They want to take away your freedoms). You addresses the listener directly and can create intimacy or pressure.\n\nNotice also modality (we must, we will, we cannot allow), contrast pairs (not words, but deeds), lists of three, and the closing appeal, which usually combines emotion with a call to action: Go out and vote.",
        "Төлөөний үг сонсогчдыг байрлуулдаг. Хамруулсан we илтгэгч ба сонсогчдыг нэгтгэдэг (We will rebuild this country together); хамруулаагүй we илтгэгчийн нам, засгийн газрыг заадаг (We have cut taxes). They, them нь гадны бүлэг бий болгож болно (They want to take away your freedoms). You сонсогчид шууд хандаж, дотно байдал эсвэл дарамт үүсгэж болно.\n\nМөн модаль (we must, we will, we cannot allow), эсрэгцэл хос (not words, but deeds = үг биш, үйлс), гурвын жагсаалт, ихэвчлэн сэтгэл хөдлөлийг үйлдэлд уриалахтай хослуулдаг төгсгөлийн уриалгыг анзаар: Go out and vote.",
      ),
    ],
    [
      ["framing", "фрэйминг", "presenting an issue to favour one view", "хүрээлэл"],
      ["recur", "рикёр", "to happen again", "давтагдах"],
      ["inclusive", "инклүүсив", "including everyone", "хамруулсан"],
      ["out-group", "аут-грүүп", "people seen as not belonging", "гадны бүлэг"],
      ["call to action", "кол ту экшн", "a request for the audience to do something", "үйлдэлд уриалах"],
      ["deeds", "дийдз", "actions", "үйлс"],
    ],
    [
      ["The speech framed the tax as an investment in the future.", "зэ спийч фрэймд зэ тэкс эз эн инвэстмэнт ин зэ фьючэр", "Илтгэл татварыг ирээдүйд хийх хөрөнгө оруулалт хэмээн хүрээлсэн."],
      ["War metaphors recur throughout the address.", "уор мэтэфорз рикёр сруаут зи эдрэс", "Дайны зүйрлэлүүд илтгэлийн турш давтагддаг."],
      ["We need deeds, not words.", "уи нийд дийдз, нот уёрдз", "Бидэнд үг биш, үйлс хэрэгтэй."],
      ["The speech ends with a powerful call to action.", "зэ спийч эндз уиз э пауэфул кол ту экшн", "Илтгэл хүчтэй уриалгаар төгсдөг."],
    ],
    [
      ["Calling a policy 'a burden on taxpayers' is an example of…", "Бодлогыг 'a burden on taxpayers' гэж нэрлэх нь юуны жишээ вэ?", ["neutral description", "framing", "apposition", "a call to action"], 1],
      ["'We have cut taxes', said by a minister, uses…", "Сайдын хэлсэн 'We have cut taxes' нь…", ["inclusive we", "the historic present", "exclusive we", "an out-group"], 2],
      ["Which question is most useful when analysing a speech?", "Илтгэлийг задлахад аль асуулт хамгийн хэрэгтэй вэ?", ["What is left out?", "How long is it?", "What colour was the stage?", "Was it in the evening?"], 0],
      ["'A war on poverty' suggests…", "'A war on poverty' юуг илтгэдэг вэ?", ["calm acceptance", "a small issue", "a historical event", "urgency and an enemy to defeat"], 3],
    ],
  ),
  L(
    "c2-reading-democracy-steppe",
    ["Reading: Democracy on the steppe", "Унших: Тал нутгийн ардчилал"],
    ["Read an analytical article about Mongolia's democratic transition, and evaluate its framing and balance.", "Монголын ардчилсан шилжилтийн тухай шинжилгээний нийтлэл уншиж, хүрээлэл, тэнцвэрийг үнэлэх."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "In the winter of 1989–90, a few hundred young people gathered in the centre of Ulaanbaatar, holding banners and singing. Within months, their peaceful demonstrations, which soon drew tens of thousands, had led to the resignation of the ruling Politburo and the country's first multi-party elections. Not a single life was lost. Mongolia, sandwiched between two powerful authoritarian neighbours, became a democracy.\n\nIt is a story often told with justifiable pride, and international observers have repeatedly praised the country as an 'oasis of democracy'. Elections have been held regularly; power has changed hands peacefully many times; the press, though under pressure, remains comparatively free.\n\nYet the metaphor of the oasis, flattering as it is, risks obscuring real difficulties. Surveys suggest that trust in political parties and in parliament is low, and many citizens associate politics with corruption and with the influence of a small number of wealthy individuals over mining contracts. Turnout, once very high, has fluctuated. Frequent changes of government have made long-term planning difficult.\n\nNone of this is unique to Mongolia; established democracies face similar problems. What is perhaps distinctive is the gap between the extraordinary courage of 1990 and the everyday disillusionment of the present. Closing that gap will require not another revolution but something less dramatic and more demanding: institutions that work, and citizens who believe that they do.",
        "1989–90 оны өвөл хэдэн зуун залуус Улаанбаатарын төвд туг далбаа барин дуулж цугларав. Хэдхэн сарын дотор удалгүй хэдэн арван мянган хүнийг татсан тэдний тайван жагсаал эрх баригч Улс төрийн товчоог огцруулж, улсын анхны олон намын сонгуульд хүргэсэн. Нэг ч хүний амь эрсдээгүй. Хоёр хүчирхэг авторитар хөршийн дунд хавчуулагдсан Монгол ардчилсан улс болов.\n\nЭнэ бол зөвтгөхүйц бахархалтайгаар ихэвчлэн ярьдаг түүх бөгөөд олон улсын ажиглагчид улсыг 'ардчиллын баян бүрд' хэмээн удаа дараа магтсан. Сонгууль тогтмол явагдсан; эрх мэдэл олон удаа тайван замаар шилжсэн; хэвлэл дарамтад байгаа ч харьцангуй чөлөөтэй хэвээр.\n\nГэвч баян бүрдийн зүйрлэл хэдий тааламжтай ч бодит бэрхшээлийг бүрхэх эрсдэлтэй. Судалгаанаас үзэхэд улс төрийн нам, парламентад итгэх итгэл бага бөгөөд олон иргэн улс төрийг авлига, уул уурхайн гэрээнд цөөн баян хүмүүсийн нөлөөтэй холбодог. Нэгэн цагт маш өндөр байсан ирц хэлбэлзэх болсон. Засгийн газар байнга солигдох нь урт хугацааны төлөвлөлтийг хүндрүүлсэн.\n\nЭнэ бүхэн зөвхөн Монголд байдаг зүйл биш; тогтсон ардчилсан улсууд ч ижил асуудалтай тулгардаг. Онцлог нь магадгүй 1990 оны ер бусын зориг ба өнөөгийн өдөр тутмын урам хугаралтын хоорондох зөрүү юм. Энэ зөрүүг арилгахад өөр хувьсгал биш, харин илүү даруу боловч илүү шаардлагатай зүйл хэрэгтэй: ажилладаг институци, мөн тэдгээр ажилладаг гэдэгт итгэдэг иргэд.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "Framing and metaphor: sandwiched between two powerful neighbours; an oasis of democracy, and the writer's critique of that metaphor (flattering as it is, risks obscuring). Concessive inversion: flattering as it is. Balanced evaluation: praise in paragraph 2, problems in paragraph 3, comparison and perspective in paragraph 4. Complex noun phrases: the influence of a small number of wealthy individuals over mining contracts. Closing contrast: not another revolution but something less dramatic and more demanding.",
        "Хүрээлэл ба зүйрлэл: sandwiched between two powerful neighbours; an oasis of democracy, мөн зохиогчийн тэр зүйрлэлийг шүүмжилсэн нь (flattering as it is, risks obscuring). Буултын урвуу эрэмбэ: flattering as it is (хэдий тааламжтай ч). Тэнцвэртэй үнэлгээ: 2-р догол мөрөнд магтаал, 3-р догол мөрөнд асуудал, 4-р догол мөрөнд харьцуулалт, хэтийн төлөв. Нийлмэл нэр үгийн хэллэг: the influence of a small number of wealthy individuals over mining contracts. Төгсгөлийн эсрэгцэл: not another revolution but something less dramatic and more demanding.",
      ),
    ],
    [
      ["banner", "бэнэр", "a long piece of cloth with a message", "туг, далбаа"],
      ["resignation", "рэзигнэйшн", "officially leaving a position", "огцрол"],
      ["authoritarian", "осорэтэриэн", "demanding total obedience to rulers", "авторитар, дарангуйлагч"],
      ["oasis", "оуэйсис", "a fertile place in a desert; a pleasant exception", "баян бүрд"],
      ["flattering", "флэтэринг", "making someone seem better than they are", "магтаалтай, тааламжтай"],
      ["disillusionment", "дисилүүжэнмэнт", "disappointment after discovering the truth", "урам хугарал"],
      ["demanding", "диманддинг", "needing a lot of effort", "шаардлага өндөртэй"],
    ],
    [
      ["The demonstrations led to the resignation of the government.", "зэ дэмэнстрэйшнз лэд ту зэ рэзигнэйшн ов зэ гавэнмэнт", "Жагсаал засгийн газрыг огцроход хүргэсэн."],
      ["Mongolia lies between two authoritarian neighbours.", "монголиэ лайз битвийн тү осорэтэриэн нэйбэз", "Монгол хоёр авторитар хөршийн дунд оршдог."],
      ["Flattering as it is, the comparison is misleading.", "флэтэринг эз ит из, зэ кэмпэрисн из мислийдинг", "Хэдий тааламжтай ч харьцуулалт төөрөгдүүлсэн."],
      ["Many young voters express disillusionment with politics.", "мэни янг воутэз икспрэс дисилүүжэнмэнт уиз политикс", "Олон залуу сонгогч улс төрд урам хугарснаа илэрхийлдэг."],
    ],
    [
      ["What does the writer emphasise about the 1990 revolution?", "Зохиогч 1990 оны хувьсгалын тухай юуг онцолж байна вэ?", ["It was violent.", "It failed.", "It was peaceful and quick.", "It was led by foreigners."], 2],
      ["Why does the writer question the 'oasis of democracy' metaphor?", "Зохиогч яагаад 'ардчиллын баян бүрд' зүйрлэлд эргэлзэж байна вэ?", ["It may hide real problems.", "It is too negative.", "It is historically false.", "It was invented by the government."], 0],
      ["Which problem is NOT mentioned?", "Аль асуудлыг дурдаагүй вэ?", ["Low trust in parties", "Fluctuating turnout", "Frequent changes of government", "A military coup"], 3],
      ["What does the writer think is needed now?", "Зохиогч одоо юу хэрэгтэй гэж үзэж байна вэ?", ["Another revolution", "Working institutions and citizens' trust in them", "Closer ties with one neighbour", "Fewer elections"], 1],
    ],
  ),
];

/* ───────────── Module 5: Environment and climate ───────────── */

const m5 = [
  L(
    "c2-climate-vocabulary",
    ["Climate change: precise terminology", "Уур амьсгалын өөрчлөлт: нарийн нэр томьёо"],
    ["Discuss climate science, impacts and policy with accurate, nuanced vocabulary.", "Уур амьсгалын шинжлэх ухаан, нөлөө, бодлогыг үнэн зөв, нарийн үгсээр ярилцах."],
    25,
    [
      T(
        "Science and impacts",
        "Шинжлэх ухаан ба нөлөө",
        "Greenhouse gases (carbon dioxide, methane) trap heat in the atmosphere. Global warming refers to the rise in average temperatures; climate change includes wider effects: shifting rainfall patterns, more frequent extreme weather events, melting permafrost and glaciers, and desertification (fertile land becoming desert).\n\nMongolia is particularly exposed: average temperatures have risen by over 2°C since the 1940s, roughly twice the global average. Rivers and lakes have dried up, and the dzud, a severe winter disaster in which livestock die in huge numbers, has become more frequent. Scientists speak of feedback loops (warming that causes more warming) and tipping points (thresholds beyond which change becomes irreversible).",
        "Хүлэмжийн хий (нүүрсхүчлийн хий, метан) агаар мандалд дулааныг барьдаг. Global warming нь дундаж температурын өсөлтийг хэлдэг; climate change нь илүү өргөн нөлөөг хамардаг: хур тунадасны хэв маяг өөрчлөгдөх, гамшигт цаг агаарын үзэгдэл олширох, мөнх цэвдэг, мөсөн гол хайлах, desertification (үржил шимтэй газар цөлжих).\n\nМонгол онцгой эмзэг: 1940-өөд оноос хойш дундаж температур 2°C-ээс илүү өссөн нь дэлхийн дунджаас ойролцоогоор хоёр дахин их. Гол, нуурууд ширгэж, мал их хэмжээгээр хорогддог өвлийн хүнд гамшиг болох зуд улам олширсон. Эрдэмтэд feedback loop (дулаарал улам их дулаарал үүсгэх) болон tipping point (өөрчлөлт буцалтгүй болох босго)-ийн тухай ярьдаг.",
      ),
      T(
        "Responses",
        "Хариу арга хэмжээ",
        "Mitigation means reducing the causes (cutting emissions, renewable energy, energy efficiency, carbon capture). Adaptation means adjusting to the effects (drought-resistant crops, early warning systems for dzud, better winter shelters for animals). Climate finance refers to money, often from richer countries, to help poorer ones mitigate and adapt.\n\nPolicy terms: net zero (balancing emissions with removals), a carbon tax, emissions trading, a just transition (protecting workers and communities who depend on fossil fuels), greenwashing (misleading claims that a product or company is environmentally friendly).",
        "Mitigation гэдэг нь шалтгааныг бууруулах (ялгарлыг багасгах, сэргээгдэх эрчим хүч, эрчим хүчний хэмнэлт, нүүрстөрөгч барих). Adaptation гэдэг нь нөлөөнд дасан зохицох (ганд тэсвэртэй тариа, зудын эрт сэрэмжлүүлэх систем, малын өвлийн илүү сайн хашаа хороо). Climate finance нь ядуу орнуудад бууруулах, дасан зохицоход туслах, ихэвчлэн баян орнуудаас ирэх санхүүжилт.\n\nБодлогын нэр томьёо: net zero (ялгарлыг шингээлттэй тэнцүүлэх), carbon tax (нүүрстөрөгчийн татвар), emissions trading (ялгарлын арилжаа), a just transition (чулуужсан түлшнээс хамааралтай ажилчид, иргэдийг хамгаалсан шударга шилжилт), greenwashing (бүтээгдэхүүн, компанийг байгальд ээлтэй мэт төөрөгдүүлэх мэдэгдэл).",
      ),
    ],
    [
      ["permafrost", "пёрмэфрост", "ground that stays frozen all year", "мөнх цэвдэг"],
      ["desertification", "дизёртификэйшн", "fertile land turning into desert", "цөлжилт"],
      ["dzud", "зуд", "a severe Mongolian winter disaster killing livestock", "зуд"],
      ["tipping point", "типинг пойнт", "a point after which change cannot be stopped", "эргэлтийн босго"],
      ["mitigation", "митигэйшн", "reducing the causes or severity of something", "бууруулах арга хэмжээ"],
      ["adaptation", "эдэптэйшн", "adjusting to new conditions", "дасан зохицол"],
      ["greenwashing", "гриин-уошинг", "false claims of being environmentally friendly", "ногоон хуурмаг"],
      ["irreversible", "ирэвёрсэбл", "impossible to change back", "буцалтгүй"],
    ],
    [
      ["Temperatures in Mongolia have risen twice as fast as the global average.", "тэмпричэз ин монголиэ хэв ризн твайс эз фаст эз зэ глоубэл эвэриж", "Монголд температур дэлхийн дунджаас хоёр дахин хурдан өссөн."],
      ["The 2010 dzud killed millions of animals.", "зэ твэнти тэн зуд килд миллиэнз ов энимэлз", "2010 оны зуд сая сая малыг хорогдуулсан."],
      ["Adaptation is as important as mitigation for herders.", "эдэптэйшн из эз импортэнт эз митигэйшн фор хёрдэз", "Малчдын хувьд дасан зохицол бууруулах арга хэмжээтэй адил чухал."],
      ["The advert was criticised as greenwashing.", "зи эдвёрт уоз критисайзд эз гриин-уошинг", "Зар сурталчилгааг ногоон хуурмаг хэмээн шүүмжилсэн."],
    ],
    [
      ["Reducing emissions is an example of…", "Ялгарлыг бууруулах нь юуны жишээ вэ?", ["adaptation", "mitigation", "desertification", "a feedback loop"], 1],
      ["Building better winter shelters for animals is…", "Малын өвлийн илүү сайн хашаа барих нь…", ["adaptation", "greenwashing", "a tipping point", "emissions trading"], 0],
      ["A 'tipping point' is…", "'Tipping point' гэдэг нь…", ["a tax on carbon", "a weather forecast", "a type of greenhouse gas", "a threshold after which change becomes irreversible"], 3],
      ["Misleading claims that a company is eco-friendly are called…", "Компанийг байгальд ээлтэй мэт төөрөгдүүлэх мэдэгдлийг юу гэдэг вэ?", ["a just transition", "net zero", "greenwashing", "climate finance"], 2],
    ],
  ),
  L(
    "c2-epistemic-hedging",
    ["Mastering certainty and doubt", "Итгэлтэй байдал ба эргэлзээг эзэмших"],
    ["Calibrate exactly how certain you are, as scientists and careful writers do.", "Эрдэмтэд, болгоомжтой бичигчид шиг хэр итгэлтэй байгаагаа яг нарийн тохируулах."],
    25,
    [
      T(
        "A scale of certainty",
        "Итгэлтэй байдлын шатлал",
        "Careful writers choose their level of certainty precisely. From strongest to weakest:\nCertain: It is clear that / undoubtedly / without question / the evidence conclusively shows.\nVery likely: It is highly likely / almost certainly / in all probability / there is strong evidence that.\nLikely: It is probable that / is likely to / tends to / it would appear that.\nPossible: may / might / could / it is possible / conceivably / there is some evidence that.\nUnlikely: is unlikely to / it is doubtful whether / there is little evidence that.\n\nClimate scientists use calibrated language deliberately: 'very likely' in IPCC reports means a probability of 90–100%, and 'likely' means 66–100%.",
        "Болгоомжтой бичигчид итгэлтэй байдлынхаа түвшинг нарийн сонгодог. Хамгийн хүчтэйгээс сул руу:\nИтгэлтэй: It is clear that / undoubtedly / without question / the evidence conclusively shows.\nМаш магадлалтай: It is highly likely / almost certainly / in all probability / there is strong evidence that.\nМагадлалтай: It is probable that / is likely to / tends to / it would appear that.\nБоломжтой: may / might / could / it is possible / conceivably / there is some evidence that.\nМагадлал багатай: is unlikely to / it is doubtful whether / there is little evidence that.\n\nУур амьсгалын эрдэмтэд тохируулсан хэлийг зориуд хэрэглэдэг: IPCC-ийн тайланд 'very likely' гэдэг нь 90–100%-ийн магадлал, 'likely' нь 66–100%.",
      ),
      T(
        "Hedging without weakness",
        "Сулралгүй болгоомжлол",
        "Hedging is not a sign of weak English; it is a sign of honest thinking. But over-hedging makes a text vague: It might possibly be suggested that perhaps some warming may occur says almost nothing. Use one hedge per claim, matched to the evidence.\n\nOther hedging tools: limiting the scope (in most cases, in the regions studied, to some extent), attributing the claim (according to…, as X has argued), and approximators (approximately, roughly, of the order of). Boosters, the opposite of hedges, add strength where evidence is strong: clearly, indeed, it is well established that.",
        "Болгоомжлол бол англи хэл сул байгаагийн шинж биш; шударга сэтгэлгээний шинж. Гэвч хэт болгоомжлох нь бичвэрийг тодорхой бус болгоно: It might possibly be suggested that perhaps some warming may occur нь бараг юу ч хэлдэггүй. Нэг мэдэгдэлд нотолгоонд тохирсон нэг болгоомжлол хэрэглэ.\n\nБолгоомжлолын бусад хэрэгсэл: хүрээг хязгаарлах (in most cases, in the regions studied, to some extent), мэдэгдлийг эх сурвалжид хамааруулах (according to…, as X has argued), ойролцоолох үг (approximately, roughly, of the order of). Болгоомжлолын эсрэг booster нь нотолгоо хүчтэй үед хүч нэмдэг: clearly, indeed, it is well established that.",
      ),
    ],
    [
      ["calibrate", "кэлибрэйт", "to adjust something precisely", "тохируулах"],
      ["undoubtedly", "андаутидли", "certainly", "эргэлзээгүй"],
      ["conceivably", "кэнсийвэбли", "possibly", "магадгүй, боломжтой"],
      ["doubtful", "даутфул", "uncertain; unlikely", "эргэлзээтэй"],
      ["approximator", "эпроксимэйтэр", "a word showing a figure is not exact", "ойролцоолох үг"],
      ["booster", "бүүстэр", "a word that strengthens a claim", "хүчжүүлэх үг"],
      ["scope", "скоуп", "the range covered by something", "хүрээ"],
    ],
    [
      ["It is highly likely that dzud events will become more frequent.", "ит из хайли лайкли зэт зуд ивэнтс уил биком мор фрийквэнт", "Зуд улам олширох нь маш магадлалтай."],
      ["There is little evidence that the policy has reduced emissions.", "зэр из литл эвидэнс зэт зэ полиси хэз ридьюст имишнз", "Бодлого ялгарлыг бууруулсан нотолгоо бага байна."],
      ["To some extent, herders have already adapted.", "ту сам икстэнт, хёрдэз хэв олрэди эдэптид", "Малчид тодорхой хэмжээгээр аль хэдийн дасан зохицсон."],
      ["It is well established that greenhouse gases trap heat.", "ит из уэл истэблишт зэт гриинхаус гэсиз трэп хийт", "Хүлэмжийн хий дулаан барьдаг нь бат нотлогдсон."],
    ],
    [
      ["Which expression shows the highest certainty?", "Аль хэллэг хамгийн өндөр итгэлтэй байдлыг харуулдаг вэ?", ["it would appear that", "conceivably", "the evidence conclusively shows", "it is possible that"], 2],
      ["What is the problem with 'It might possibly be suggested that perhaps…'?", "'It might possibly be suggested that perhaps…'-ийн асуудал юу вэ?", ["It is over-hedged and vague.", "It is too certain.", "It is grammatically wrong.", "It is too informal."], 0],
      ["'In the regions studied' is a way of…", "'In the regions studied' нь юуны арга вэ?", ["boosting a claim", "attributing a claim", "giving an exact number", "limiting the scope"], 3],
      ["Which is a booster?", "Аль нь booster вэ?", ["perhaps", "clearly", "roughly", "might"], 1],
    ],
  ),
  L(
    "c2-advanced-passives",
    ["Advanced passive forms", "Ахисан идэвхгүй хэлбэрүүд"],
    ["Use passive infinitives, gerunds, causatives and get-passives with control.", "Идэвхгүй инфинитив, герунд, үйлдүүлэх хэв, get-идэвхгүйг хяналттай хэрэглэх."],
    25,
    [
      T(
        "Passive infinitives and gerunds",
        "Идэвхгүй инфинитив ба герунд",
        "Passive infinitive: (to) be + past participle; perfect: (to) have been + past participle. The forests need to be protected. The data appear to have been altered. The results are yet to be published.\nPassive gerund: being + past participle; perfect: having been + past participle. Nobody likes being ignored. Having been warned twice, the company was fined.\nAfter verbs of need: The roof needs repairing = The roof needs to be repaired (British English often uses the -ing form).\nWith modal verbs: This must be done immediately. The damage could have been prevented.",
        "Идэвхгүй инфинитив: (to) be + past participle; бүрэн хэлбэр: (to) have been + past participle. The forests need to be protected. (Ойг хамгаалах хэрэгтэй.) The data appear to have been altered. (Өгөгдлийг өөрчилсөн бололтой.) The results are yet to be published. (Үр дүн хараахан нийтлэгдээгүй.)\nИдэвхгүй герунд: being + past participle; бүрэн хэлбэр: having been + past participle. Nobody likes being ignored. (Үл тоомсорлогдох хэнд ч таалагддаггүй.) Having been warned twice, the company was fined.\nХэрэгцээний үйл үгийн араас: The roof needs repairing = The roof needs to be repaired (Британи англид -ing хэлбэр түгээмэл).\nМодаль үйл үгтэй: This must be done immediately. The damage could have been prevented.",
      ),
      T(
        "Causatives and get-passives",
        "Үйлдүүлэх хэв ба get-идэвхгүй",
        "Causative have / get: have something done (arrange for someone to do it): We had the ger repaired before winter. Get is more informal: I need to get my visa renewed. Have can also describe an unpleasant experience: They had their car stolen.\nhave someone do / get someone to do: I'll have the assistant send you the file. We got a local guide to show us the way.\nGet-passive: emphasises change, often unexpected or negative, and is informal: He got promoted. Several tourists got lost in the storm. The window got broken.\n\nIn formal writing, prefer be-passives; in speech, get-passives sound natural.",
        "Үйлдүүлэх have / get: have something done (хэн нэгнээр хийлгэх): We had the ger repaired before winter. (Бид өвлөөс өмнө гэрээ засуулсан.) Get нь илүү албан бус: I need to get my visa renewed. Have нь тааламжгүй явдлыг ч илэрхийлж болно: They had their car stolen. (Тэдний машиныг хулгайлсан.)\nhave someone do / get someone to do: I'll have the assistant send you the file. We got a local guide to show us the way.\nGet-идэвхгүй: өөрчлөлтийг, ихэвчлэн санаандгүй эсвэл сөрөг, онцолдог бөгөөд албан бус: He got promoted. Several tourists got lost in the storm. The window got broken.\n\nАлбан бичвэрт be-идэвхгүйг илүүд үз; ярианд get-идэвхгүй байгалийн сонсогдоно.",
      ),
    ],
    [
      ["alter", "олтэр", "to change", "өөрчлөх"],
      ["fine", "файн", "to make someone pay money as a punishment", "торгох"],
      ["renew", "риньюү", "to make valid for a further period", "сунгах"],
      ["promote", "прэмоут", "to give someone a higher position", "дэвшүүлэх"],
      ["causative", "козэтив", "expressing that someone causes something to happen", "үйлдүүлэх"],
      ["prevent", "привэнт", "to stop something from happening", "урьдчилан сэргийлэх"],
    ],
    [
      ["The pasture needs to be protected from overgrazing.", "зэ пасчэр нийдз ту би прэтэктид фром оувэгрэйзинг", "Бэлчээрийг хэт бэлчээрлэлтээс хамгаалах хэрэгтэй."],
      ["Having been rejected twice, the proposal was rewritten.", "хэвинг бийн рижэктид твайс, зэ прэпоузэл уоз рирититэн", "Хоёр удаа татгалзагдсан тул саналыг дахин бичсэн."],
      ["We had our solar panels installed last summer.", "уи хэд ауэр соулэр пэнлз инстолд ласт самэр", "Бид өнгөрсөн зун нарны хавтангаа суулгуулсан."],
      ["Many herders got caught in the blizzard.", "мэни хёрдэз гот кот ин зэ близэд", "Олон малчин цасан шуурганд өртсөн."],
    ],
    [
      ["Choose the correct form: 'The documents appear ___ before the meeting.'", "Зөв хэлбэрийг сонго: 'The documents appear ___ before the meeting.'", ["to have been destroyed", "to destroy", "being destroyed", "have destroyed"], 0],
      ["'I had my hair cut' means…", "'I had my hair cut' гэдэг нь…", ["I cut my own hair", "Someone cut my hair for me", "My hair was cut without my knowledge", "I will cut my hair"], 1],
      ["Which sentence is most appropriate in formal writing?", "Аль өгүүлбэр албан бичвэрт хамгийн тохиромжтой вэ?", ["The minister got sacked.", "The data got changed.", "Loads of trees got cut.", "The measures were implemented in 2022."], 3],
      ["Complete: 'Nobody enjoys ___ in public.'", "Нөхөж бич: 'Nobody enjoys ___ in public.'", ["criticise", "to criticise", "being criticised", "been criticised"], 2],
    ],
  ),
  L(
    "c2-policy-brief",
    ["Writing a policy brief", "Бодлогын товч зөвлөмж бичих"],
    ["Write a concise, evidence-based policy brief that recommends action to decision-makers.", "Шийдвэр гаргагчдад арга хэмжээ санал болгосон товч, нотолгоонд суурилсан бодлогын зөвлөмж бичих."],
    30,
    [
      T(
        "Purpose and structure",
        "Зорилго ба бүтэц",
        "A policy brief (two to four pages) summarises a problem and recommends action to busy decision-makers who will not read a full report. Structure: (1) Title that states the message (Early warning can halve dzud losses); (2) Executive summary: the problem, key findings and main recommendation in a few sentences; (3) Context and scope of the problem with key data; (4) Policy options, each with costs, benefits and risks; (5) Recommendations: specific, actionable, prioritised; (6) Sources.\n\nThe tone is objective but purposeful. Every paragraph should help the reader decide.",
        "Бодлогын товч зөвлөмж (хоёроос дөрвөн хуудас) нь бүтэн тайлан уншихгүй завгүй шийдвэр гаргагчдад асуудлыг нэгтгэн арга хэмжээ санал болгодог. Бүтэц: (1) Мессежийг илэрхийлсэн гарчиг (Early warning can halve dzud losses = Эрт сэрэмжлүүлэг зудын хохирлыг хоёр дахин бууруулж чадна); (2) Хураангуй: асуудал, гол үр дүн, үндсэн зөвлөмжийг хэдхэн өгүүлбэрээр; (3) Асуудлын нөхцөл, хүрээ, гол тоо баримт; (4) Бодлогын хувилбарууд, тус бүр зардал, ашиг, эрсдэлтэй; (5) Зөвлөмж: тодорхой, хэрэгжүүлэх боломжтой, эрэмбэлсэн; (6) Эх сурвалж.\n\nӨнгө аяс нь бодитой боловч зорилготой. Догол мөр бүр уншигчид шийдвэр гаргахад туслах ёстой.",
      ),
      T(
        "Language of recommendation",
        "Зөвлөмжийн хэл",
        "Recommendations use the subjunctive or modal verbs: It is recommended that the Ministry establish a national early warning system. The government should prioritise…. Funding ought to be directed towards….\n\nCompare options with balanced language: Option A would be cheaper in the short term, but its long-term effectiveness is uncertain. Option B, while more costly, offers more durable benefits. Make recommendations SMART: specific, measurable, achievable, relevant and time-bound (by 2027, within two years).\n\nUse headings, short paragraphs and bullet points; decision-makers scan rather than read.",
        "Зөвлөмж subjunctive эсвэл модаль үйл үг хэрэглэдэг: It is recommended that the Ministry establish a national early warning system. (Яам үндэсний эрт сэрэмжлүүлгийн систем байгуулахыг зөвлөж байна.) The government should prioritise…. Funding ought to be directed towards….\n\nХувилбаруудыг тэнцвэртэй хэлээр харьцуул: Option A would be cheaper in the short term, but its long-term effectiveness is uncertain. Option B, while more costly, offers more durable benefits. Зөвлөмжийг SMART болго: specific (тодорхой), measurable (хэмжигдэхүйц), achievable (хүрэх боломжтой), relevant (хамааралтай), time-bound (хугацаатай: by 2027, within two years).\n\nГарчиг, богино догол мөр, жагсаалт ашигла; шийдвэр гаргагчид уншихаас илүү гүйлгэн хардаг.",
      ),
      N("Begin with the answer. Unlike an academic essay, a policy brief puts its main recommendation on the first page, not at the end.", "Хариултаас эхэл. Эрдэм шинжилгээний эссээс ялгаатай нь бодлогын зөвлөмж гол зөвлөмжөө төгсгөлд биш, эхний хуудсанд тавьдаг."),
    ],
    [
      ["policy brief", "полиси брийф", "a short document advising on a policy", "бодлогын товч зөвлөмж"],
      ["executive summary", "игзэкьютив самэри", "a short summary at the start of a report", "хураангуй"],
      ["actionable", "экшнэбл", "able to be acted on", "хэрэгжүүлэх боломжтой"],
      ["prioritise", "прайорэтайз", "to deal with the most important first", "эрэмбэлэх, нэн тэргүүнд тавих"],
      ["durable", "дьюэрэбл", "lasting a long time", "удаан эдэлгээтэй, тогтвортой"],
      ["time-bound", "тайм-баунд", "with a fixed deadline", "хугацаатай"],
      ["decision-maker", "дисижн-мэйкэр", "a person who makes important decisions", "шийдвэр гаргагч"],
    ],
    [
      ["It is recommended that the ministry establish a warning system.", "ит из рэкэмэндид зэт зэ министри истэблиш э уорнинг систэм", "Яам сэрэмжлүүлгийн систем байгуулахыг зөвлөж байна."],
      ["Option B, while more costly, offers more durable benefits.", "опшн бий, уайл мор костли, офэз мор дьюэрэбл бэнифитс", "Б хувилбар илүү үнэтэй ч илүү удаан хугацааны ашигтай."],
      ["Funding should be prioritised for the most vulnerable regions.", "фандинг шуд би прайорэтайзд фор зэ моуст валнэрэбл рийжнз", "Хамгийн эмзэг бүс нутгуудад санхүүжилтийг нэн тэргүүнд олгох ёстой."],
      ["The brief opens with its main recommendation.", "зэ брийф оупэнз уиз итс мэйн рэкэмэндэйшн", "Зөвлөмж үндсэн санал болголтоороо эхэлдэг."],
    ],
    [
      ["Where should the main recommendation of a policy brief appear?", "Бодлогын зөвлөмжийн үндсэн санал хаана байх ёстой вэ?", ["Only in the sources", "In the final paragraph only", "On the first page, in the executive summary", "It should not be stated"], 2],
      ["Which recommendation is most SMART?", "Аль зөвлөмж хамгийн SMART вэ?", ["Do something about the environment.", "Train 500 herders in early warning procedures in five provinces by 2027.", "Try to be greener.", "Improve things soon."], 1],
      ["Complete: 'It is essential that the plan ___ funded.'", "Нөхөж бич: 'It is essential that the plan ___ funded.'", ["be", "is", "will be", "being"], 0],
      ["Why use headings and bullet points in a brief?", "Зөвлөмжид яагаад гарчиг, жагсаалт ашиглах вэ?", ["To make it longer", "To look informal", "To hide information", "Because decision-makers scan rather than read"], 3],
    ],
  ),
  L(
    "c2-reading-dzud",
    ["Reading: Living with dzud", "Унших: Зудтай зэрэгцэн амьдрах нь"],
    ["Read a feature on how herders and scientists are responding to dzud, and analyse its hedging and passives.", "Малчид, эрдэмтэд зудад хэрхэн хариу үйлдэл үзүүлж буй тухай нийтлэл уншиж, болгоомжлол, идэвхгүй хэвийг задлан шинжлэх."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "There is no exact English word for dzud, and perhaps that is fitting: the phenomenon is in many ways uniquely Mongolian. It is not a single storm but a combination of conditions, typically a dry summer that leaves animals too thin to survive the winter, followed by deep snow or ice that prevents them from reaching grass. In the worst years, millions of animals are lost; in 2010, nearly a fifth of the national herd is estimated to have died.\n\nDzud is not new. What appears to have changed is its frequency. Several major dzud have struck since 2000, and climate models suggest that warmer, drier summers are likely to make the summer half of the combination more common. It would be wrong, however, to attribute the problem to climate alone. The national herd has grown far beyond what the pasture can sustainably support, and when too many animals compete for too little grass, even a moderate winter can become a disaster.\n\nResponses are being developed on several fronts. Forecasters now publish risk maps each autumn, allowing herders to sell animals, buy fodder or move before the snow arrives. Index-based insurance pays out automatically when losses in a district exceed a threshold, so herders need not wait for an assessor to visit. Some communities have revived traditional pasture-sharing agreements that had been abandoned in the 1990s.\n\nNone of these measures will prevent dzud. But taken together, they may change what dzud means: from a catastrophe that arrives unannounced to a risk that can be anticipated, insured against and, to some extent, managed.",
        "Зудыг яг илэрхийлэх англи үг байхгүй бөгөөд магадгүй энэ нь зохистой: энэ үзэгдэл олон талаараа зөвхөн Монголд байдаг. Энэ нь ганц шуурга биш, харин нөхцлүүдийн хослол, ихэвчлэн малыг өвөл давахааргүй туранхай болгосон гантай зун, араас нь малыг өвсөнд хүргэхгүй гүн цас эсвэл мөсөн бүрхүүл. Хамгийн хүнд жилүүдэд сая сая мал хорогддог; 2010 онд улсын малын бараг тавны нэг нь хорогдсон гэж тооцоолж байна.\n\nЗуд шинэ зүйл биш. Өөрчлөгдсөн бололтой зүйл нь давтамж. 2000 оноос хойш хэд хэдэн томоохон зуд болсон бөгөөд уур амьсгалын загварууд илүү дулаан, хуурай зун хослолын зуны хагасыг илүү түгээмэл болгох магадлалтай гэж үзэж байна. Гэвч асуудлыг зөвхөн уур амьсгалтай холбох нь буруу. Улсын мал сүрэг бэлчээрийн тогтвортой даацаас хол давсан бөгөөд хэт олон мал хэт бага өвсний төлөө өрсөлдөхөд дунд зэргийн өвөл ч гамшиг болж хувирдаг.\n\nХариу арга хэмжээ хэд хэдэн чиглэлээр боловсруулагдаж байна. Цаг уурчид одоо намар бүр эрсдэлийн зураг нийтэлж, цас орохоос өмнө малчид мал зарах, тэжээл авах, нүүх боломж олгож байна. Индекст суурилсан даатгал нь сумын хохирол босгоос давахад автоматаар нөхөн төлбөр олгодог тул малчид үнэлгээчин ирэхийг хүлээх шаардлагагүй. Зарим иргэд 1990-ээд онд орхигдсон бэлчээр хуваалцах уламжлалт гэрээгээ сэргээсэн.\n\nЭдгээр арга хэмжээний аль нь ч зудаас сэргийлж чадахгүй. Гэвч бүгдийг хамтад нь авч үзвэл зуд гэдгийн утгыг өөрчилж магадгүй: санаандгүй ирдэг сүйрлээс урьдчилан харж, даатгуулж, тодорхой хэмжээгээр удирдаж болох эрсдэл болгон.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "Hedging: perhaps, appears to have changed, suggest, are likely to, may change, to some extent. Advanced passives: is estimated to have died, are being developed, had been abandoned. Modality: need not wait. Balanced causation: It would be wrong to attribute the problem to climate alone. Concluding contrast: from a catastrophe… to a risk that can be anticipated, insured against and… managed (a list of three passive infinitives).",
        "Болгоомжлол: perhaps, appears to have changed, suggest, are likely to, may change, to some extent. Ахисан идэвхгүй хэв: is estimated to have died, are being developed, had been abandoned. Модаль: need not wait. Тэнцвэртэй шалтгаан: It would be wrong to attribute the problem to climate alone. Төгсгөлийн эсрэгцэл: from a catastrophe… to a risk that can be anticipated, insured against and… managed (гурван идэвхгүй инфинитивийн жагсаалт).",
      ),
    ],
    [
      ["phenomenon", "фэномэнэн", "an event or situation that can be observed", "үзэгдэл"],
      ["fodder", "фодэр", "food for farm animals", "тэжээл"],
      ["forecaster", "форкастэр", "a person who predicts weather", "цаг уурч"],
      ["index-based insurance", "индэкс-бэйст иншуэрэнс", "insurance paid automatically when a measure passes a level", "индекст суурилсан даатгал"],
      ["assessor", "эсэсэр", "a person who judges the amount of loss", "үнэлгээчин"],
      ["revive", "ривайв", "to bring back into use", "сэргээх"],
      ["anticipate", "энтисипэйт", "to expect and prepare for", "урьдчилан харах"],
    ],
    [
      ["Nearly a fifth of the herd is estimated to have died.", "ниэли э фифс ов зэ хёрд из эстимэйтид ту хэв дайд", "Мал сүргийн бараг тавны нэг нь хорогдсон гэж тооцоолж байна."],
      ["Herders can now buy fodder before the snow arrives.", "хёрдэз кэн нау бай фодэр бифор зэ сноу эрайвз", "Малчид одоо цас орохоос өмнө тэжээл авч чадна."],
      ["Traditional agreements had been abandoned in the 1990s.", "трэдишнл эгриймэнтс хэд бийн эбэндэнд ин зэ найнтийн найнтиз", "Уламжлалт гэрээнүүд 1990-ээд онд орхигдсон байв."],
      ["Dzud can be anticipated, insured against and managed.", "зуд кэн би энтисипэйтид, иншуэд эгэнст энд мэнэжд", "Зудыг урьдчилан харж, даатгуулж, удирдаж болно."],
    ],
    [
      ["According to the text, a dzud is…", "Эх бичвэрийн дагуу зуд гэдэг нь…", ["a single storm", "a summer drought only", "a combination of a poor summer and a harsh winter", "a disease of animals"], 2],
      ["Why does the writer say climate alone is not to blame?", "Зохиогч яагаад зөвхөн уур амьсгал буруутай биш гэж хэлж байна вэ?", ["Because herds have grown too large for the pasture", "Because winters are milder", "Because dzud is new", "Because insurance is expensive"], 0],
      ["What is the advantage of index-based insurance?", "Индекст суурилсан даатгалын давуу тал юу вэ?", ["It prevents dzud.", "It is free.", "It pays only rich herders.", "It pays out automatically without waiting for an assessor."], 3],
      ["The final paragraph suggests that dzud can become…", "Сүүлийн догол мөр зуд юу болж болно гэж үзэж байна вэ?", ["impossible", "a manageable risk", "more frequent", "unimportant"], 1],
    ],
  ),
];

/* ───────────── Module 6: Business and leadership ───────────── */

const m6 = [
  L(
    "c2-leadership-vocabulary",
    ["Leadership and organisations", "Манлайлал ба байгууллага"],
    ["Discuss leadership styles, organisational culture and strategy with nuanced vocabulary.", "Манлайллын хэв маяг, байгууллагын соёл, стратегийг нарийн үгсээр ярилцах."],
    25,
    [
      T(
        "Styles of leadership",
        "Манлайллын хэв маяг",
        "An autocratic leader makes decisions alone; a democratic or participative leader involves the team; a laissez-faire leader gives people freedom with little direction. A transformational leader inspires people to change; a servant leader puts the needs of the team first. Leaders may be described as visionary, decisive, approachable, hands-on (directly involved), or, negatively, as micromanagers (controlling every detail), aloof or indecisive.\n\nIn organisations, a flat structure has few levels of management; a hierarchical one has many. Organisational culture is the shared values and behaviour of an organisation: it may be open, collaborative, risk-averse, blame-oriented or innovative.",
        "Autocratic (дарангуй) удирдагч ганцаараа шийддэг; democratic эсвэл participative (оролцоот) удирдагч багаа оролцуулдаг; laissez-faire (чөлөөт) удирдагч бага чиглүүлгээр эрх чөлөө олгодог. Transformational (өөрчлөн хувиргагч) удирдагч хүмүүсийг өөрчлөлтөд урамшуулдаг; servant (үйлчлэгч) удирдагч багийнхаа хэрэгцээг тэргүүнд тавьдаг. Удирдагчдыг visionary (алсын хараатай), decisive (шийдэмгий), approachable (ойр дотно), hands-on (шууд оролцдог), эсвэл сөрөг утгаар micromanager (нарийн ширийн бүхнийг хянагч), aloof (хөндий), indecisive (шийдэмгий бус) гэж тодорхойлж болно.\n\nБайгууллагад flat structure цөөн удирдлагын шаттай; hierarchical нь олон шаттай. Organisational culture бол байгууллагын нийтлэг үнэт зүйл, зан үйл: нээлттэй, хамтач, эрсдэлээс зайлсхийдэг, буруутгах хандлагатай эсвэл шинэлэг байж болно.",
      ),
      T(
        "Strategy and change",
        "Стратеги ба өөрчлөлт",
        "Strategic vocabulary: a mission statement, core values, a competitive advantage, market share, to scale up, to diversify, to streamline (make more efficient), to outsource, a merger, an acquisition, a stakeholder (anyone affected by the organisation: staff, customers, investors, the community).\n\nChange management: to secure buy-in (gain support), to address resistance to change, to roll out a new system, to pilot (test on a small scale), to empower staff, a quick win (an early, visible success), change fatigue (exhaustion from too many changes).",
        "Стратегийн үгс: a mission statement (эрхэм зорилгын мэдэгдэл), core values (үндсэн үнэт зүйл), a competitive advantage (өрсөлдөх давуу тал), market share (зах зээлийн эзлэх хувь), scale up (өргөжүүлэх), diversify, streamline (илүү үр ашигтай болгох), outsource (гадны байгууллагад даатгах), a merger (нэгдэл), an acquisition (худалдан авалт), a stakeholder (байгууллагаас хамааралтай хэн бүхэн: ажилтан, үйлчлүүлэгч, хөрөнгө оруулагч, иргэд).\n\nӨөрчлөлтийн удирдлага: secure buy-in (дэмжлэг авах), address resistance to change (өөрчлөлтийн эсэргүүцлийг шийдэх), roll out a new system (шинэ систем нэвтрүүлэх), pilot (жижиг хэмжээнд турших), empower staff (ажилтнуудад эрх мэдэл олгох), a quick win (эрт, харагдахуйц амжилт), change fatigue (хэт олон өөрчлөлтөөс ядрах).",
      ),
    ],
    [
      ["autocratic", "отэкрэтик", "making decisions alone without consulting others", "дарангуй"],
      ["approachable", "эпроучэбл", "friendly and easy to talk to", "ойр дотно"],
      ["micromanage", "майкроумэнэж", "to control every small detail of others' work", "нарийн ширийн бүхнийг хянах"],
      ["hierarchical", "хайэраркикэл", "with many levels of authority", "шатлалтай"],
      ["stakeholder", "стэйкхоулдэр", "a person with an interest in an organisation", "оролцогч тал"],
      ["streamline", "стриймлайн", "to make more efficient", "оновчтой болгох"],
      ["buy-in", "бай-ин", "agreement and support for a plan", "дэмжлэг, хүлээн зөвшөөрөл"],
      ["pilot", "пайлэт", "to test on a small scale", "туршилтаар хэрэгжүүлэх"],
    ],
    [
      ["She is a hands-on leader who knows every member of staff.", "ши из э хэндз-он лийдэр хүү ноуз эври мэмбэр ов стаф", "Тэр ажилтан бүрийг таньдаг, шууд оролцдог удирдагч."],
      ["Nobody likes being micromanaged.", "ноубоди лайкс бийинг майкроумэнэжд", "Нарийн ширийн бүхнийг нь хянуулах хэнд ч таалагддаггүй."],
      ["We need to secure buy-in from all stakeholders.", "уи нийд ту сикьюэр бай-ин фром ол стэйкхоулдэз", "Бид бүх оролцогч талын дэмжлэгийг авах хэрэгтэй."],
      ["The new system will be piloted in two branches.", "зэ нью систэм уил би пайлэтид ин тү бранчиз", "Шинэ системийг хоёр салбарт туршина."],
    ],
    [
      ["A leader who controls every small detail is a…", "Жижиг нарийн бүхнийг хянадаг удирдагчийг юу гэх вэ?", ["servant leader", "micromanager", "visionary", "stakeholder"], 1],
      ["'Stakeholders' include…", "'Stakeholders'-д хэн багтдаг вэ?", ["only shareholders", "only managers", "anyone affected by the organisation", "only customers"], 2],
      ["To 'pilot' a new system means to…", "Шинэ системийг 'pilot' хийх гэдэг нь…", ["test it on a small scale first", "cancel it", "sell it", "outsource it"], 0],
      ["Exhaustion caused by too many changes is called…", "Хэт олон өөрчлөлтөөс үүдэх ядаргааг юу гэдэг вэ?", ["a quick win", "buy-in", "market share", "change fatigue"], 3],
    ],
  ),
  L(
    "c2-delicate-emails",
    ["Delicate messages: bad news, refusals and apologies", "Эмзэг мессеж: муу мэдээ, татгалзал, уучлал"],
    ["Write professional messages that deliver bad news, refuse requests and apologise without damaging relationships.", "Харилцааг гэмтээлгүйгээр муу мэдээ хүргэх, хүсэлтээс татгалзах, уучлал гуйх мэргэжлийн мессеж бичих."],
    25,
    [
      T(
        "Bad news and refusals",
        "Муу мэдээ ба татгалзал",
        "The 'buffer' approach: start with something positive or neutral, explain the reason, give the news clearly, offer an alternative, and end on a constructive note.\n\nExample: Thank you for your detailed proposal, which we read with great interest. After careful consideration, and in view of our current budget constraints, we have decided not to proceed with the project this year. We would, however, very much welcome the opportunity to revisit it in the next financial year, and I will be in touch in March.\n\nAvoid excessive hedging that hides the decision (Perhaps it might not be entirely possible at this stage to…); the reader must understand clearly that the answer is no.",
        "'Буфер' арга: эерэг эсвэл төвийг сахисан зүйлээр эхэлж, шалтгааныг тайлбарлаж, мэдээг тодорхой хэлж, өөр хувилбар санал болгож, бүтээлч байдлаар төгсгө.\n\nЖишээ: Thank you for your detailed proposal, which we read with great interest. After careful consideration, and in view of our current budget constraints, we have decided not to proceed with the project this year. We would, however, very much welcome the opportunity to revisit it in the next financial year, and I will be in touch in March. (Таны дэлгэрэнгүй саналд баярлалаа, бид үүнийг маш сонирхон уншлаа. Сайтар бодож, одоогийн төсвийн хязгаарлалтыг харгалзан энэ жил төслийг үргэлжлүүлэхгүй байхаар шийдлээ. Гэсэн хэдий ч дараагийн санхүүгийн жилд дахин авч үзэх боломжийг маш их хүсэж байгаа бөгөөд 3-р сард тантай холбогдоно.)\n\nШийдвэрийг нуусан хэт болгоомжлолоос зайлсхий (Perhaps it might not be entirely possible at this stage to…); уншигч хариулт нь 'үгүй' гэдгийг тодорхой ойлгох ёстой.",
      ),
      T(
        "Apologising professionally",
        "Мэргэжлийн түвшинд уучлал гуйх",
        "A professional apology has four parts: acknowledge the problem specifically (I am sorry that your order arrived two weeks late), take responsibility without excessive self-blame (This was due to an error in our dispatch system), explain what you are doing to fix it (We have refunded the delivery charge and…), and prevent recurrence (We have since introduced a tracking check to ensure this does not happen again).\n\nAvoid non-apologies such as We apologise for any inconvenience this may have caused (vague) or I'm sorry you feel that way (blames the reader). Sincere, specific language rebuilds trust.",
        "Мэргэжлийн уучлал дөрвөн хэсэгтэй: асуудлыг тодорхой хүлээн зөвшөөрөх (I am sorry that your order arrived two weeks late), хэт өөрийгөө буруутгалгүйгээр хариуцлага хүлээх (This was due to an error in our dispatch system), засах талаар юу хийж буйгаа тайлбарлах (We have refunded the delivery charge and…), давтагдахаас сэргийлэх (We have since introduced a tracking check to ensure this does not happen again).\n\nWe apologise for any inconvenience this may have caused (тодорхой бус) эсвэл I'm sorry you feel that way (уншигчийг буруутгадаг) зэрэг жинхэнэ бус уучлалаас зайлсхий. Чин сэтгэлийн, тодорхой хэл итгэлцлийг сэргээдэг.",
      ),
    ],
    [
      ["buffer", "бафэр", "something that reduces a shock", "зөөлрүүлэгч, дэр"],
      ["constraint", "кэнстрэйнт", "a limit or restriction", "хязгаарлалт"],
      ["proceed", "прэсийд", "to continue with an action", "үргэлжлүүлэх"],
      ["revisit", "рийвизит", "to consider again", "дахин авч үзэх"],
      ["dispatch", "диспэч", "the sending of goods", "илгээлт"],
      ["recurrence", "рикарэнс", "happening again", "давтагдал"],
      ["inconvenience", "инкэнвийниэнс", "trouble or difficulty", "төвөг, саад"],
    ],
    [
      ["In view of budget constraints, we cannot proceed this year.", "ин вью ов бажит кэнстрэйнтс, уи кэнот прэсийд зис йиэр", "Төсвийн хязгаарлалтыг харгалзан бид энэ жил үргэлжлүүлэх боломжгүй."],
      ["We would welcome the opportunity to revisit this next year.", "уи вуд уэлкэм зи опэтьюнити ту рийвизит зис нэкст йиэр", "Үүнийг ирэх жил дахин авч үзэх боломжийг бид таатай хүлээн авна."],
      ["I am sorry that your booking was cancelled without notice.", "ай эм сори зэт ёр букинг уоз кэнсэлд уизаут ноутис", "Таны захиалга мэдэгдэлгүй цуцлагдсанд уучлаарай."],
      ["We have introduced a check to prevent any recurrence.", "уи хэв интрэдьюст э чэк ту привэнт эни рикарэнс", "Давтагдахаас сэргийлэх шалгалт нэвтрүүлсэн."],
    ],
    [
      ["What usually comes first in the 'buffer' approach?", "'Буфер' аргад ихэвчлэн юу эхэлж ирдэг вэ?", ["A positive or neutral opening", "The bad news", "An apology for everything", "A threat"], 0],
      ["Which is a 'non-apology'?", "Аль нь 'жинхэнэ бус уучлал' вэ?", ["I am sorry that we sent the wrong item.", "We have refunded your payment.", "This was our mistake.", "I'm sorry you feel that way."], 3],
      ["What is the danger of excessive hedging in a refusal?", "Татгалзалд хэт болгоомжлохын аюул юу вэ?", ["It is too short.", "The reader may not understand that the answer is no.", "It sounds too direct.", "It is grammatically wrong."], 1],
      ["Which part prevents the problem happening again?", "Аль хэсэг асуудал дахин давтагдахаас сэргийлдэг вэ?", ["acknowledging the problem", "taking responsibility", "describing preventive measures", "the greeting"], 2],
    ],
  ),
  L(
    "c2-phrasal-verbs-register",
    ["Phrasal verbs at mastery level", "Хэллэг үйл үг төгс түвшинд"],
    ["Use idiomatic phrasal verbs in business and know their formal alternatives.", "Бизнест хэвшмэл хэллэг үйл үгийг хэрэглэж, тэдгээрийн албан хувилбарыг мэдэх."],
    25,
    [
      T(
        "Business phrasal verbs",
        "Бизнесийн хэллэг үйл үг",
        "Phrasal verbs are central to natural spoken English, even in professional settings:\nbring forward (move to an earlier date) / put back (postpone), iron out (resolve small problems), weigh up (consider carefully), sound out (find out someone's opinion informally), pull out of (withdraw from), fall through (fail to happen), drum up (gain support or business), carry out (perform), draw up (prepare a document), phase in / phase out (introduce / remove gradually), take on (employ; accept responsibility), wind down (gradually close), step down (resign), stand in for (replace temporarily).",
        "Хэллэг үйл үг мэргэжлийн орчинд ч байгалийн ярианы англи хэлний гол хэсэг:\nbring forward (эрт болгох) / put back (хойшлуулах), iron out (жижиг асуудлыг шийдэх), weigh up (сайтар бодох), sound out (хэн нэгний санааг албан бусаар асуух), pull out of (татгалзах), fall through (бүтэлгүйтэх), drum up (дэмжлэг, захиалга татах), carry out (гүйцэтгэх), draw up (баримт бичиг боловсруулах), phase in / phase out (аажмаар нэвтрүүлэх / халах), take on (ажилд авах; хариуцлага хүлээх), wind down (аажмаар хаах), step down (огцрох), stand in for (түр орлох).",
      ),
      T(
        "Choosing the register",
        "Хэв маягийг сонгох",
        "In formal writing, replace phrasal verbs with single Latin-based verbs: put back → postpone; carry out → conduct / perform; draw up → draft; pull out of → withdraw from; take on → recruit / assume; step down → resign; find out → ascertain.\n\nNotice grammar: separable phrasal verbs take the object in the middle or at the end (We drew up the contract / We drew the contract up), but a pronoun must go in the middle (We drew it up, not We drew up it). Some are inseparable (stand in for her, not stand her in for).",
        "Албан бичвэрт хэллэг үйл үгийг латин гаралтай нэг үгт үйл үгээр соль: put back → postpone; carry out → conduct / perform; draw up → draft; pull out of → withdraw from; take on → recruit / assume; step down → resign; find out → ascertain.\n\nДүрмийг анзаар: салдаг хэллэг үйл үгийн тусагдахуун дунд эсвэл төгсгөлд ирнэ (We drew up the contract / We drew the contract up), харин төлөөний үг заавал дунд байна (We drew it up, We drew up it биш). Зарим нь салдаггүй (stand in for her, stand her in for биш).",
      ),
    ],
    [
      ["iron out", "айэн аут", "to solve small problems", "жижиг асуудлыг шийдэх"],
      ["weigh up", "уэй ап", "to consider carefully", "сайтар бодож жигнэх"],
      ["sound out", "саунд аут", "to ask someone's opinion informally", "санааг нь тандах"],
      ["fall through", "фол срүү", "to fail to happen", "бүтэлгүйтэх"],
      ["drum up", "драм ап", "to gain support or business by effort", "татах, бий болгох"],
      ["phase out", "фэйз аут", "to remove gradually", "аажмаар халах"],
      ["step down", "стэп даун", "to resign from a position", "огцрох"],
      ["stand in for", "стэнд ин фор", "to replace someone temporarily", "түр орлох"],
    ],
    [
      ["We need to iron out a few details before signing.", "уи нийд ту айэн аут э фью дийтэйлз бифор сайнинг", "Гарын үсэг зурахаас өмнө хэдэн нарийн зүйлийг шийдэх хэрэгтэй."],
      ["The deal fell through at the last minute.", "зэ дийл фэл срүү эт зэ ласт минит", "Хэлэлцээр сүүлийн мөчид бүтэлгүйтэв."],
      ["Coal heating will be phased out over ten years.", "коул хийтинг уил би фэйзд аут оувэр тэн йиэз", "Нүүрсээр халаахыг арван жилийн турш аажмаар халах болно."],
      ["Could you stand in for me at Thursday's meeting?", "куд ю стэнд ин фор ми эт сёрздэйз мийтинг", "Пүрэв гарагийн хурал дээр намайг орлож өгөх үү?"],
    ],
    [
      ["Which is the formal equivalent of 'put back the meeting'?", "'Put back the meeting'-ийн албан дүйцэл аль нь вэ?", ["bring forward the meeting", "postpone the meeting", "draw up the meeting", "carry out the meeting"], 1],
      ["Choose the correct sentence.", "Зөв өгүүлбэрийг сонго.", ["We drew up it yesterday.", "We drew it yesterday up.", "We drew it up yesterday.", "We up drew it yesterday."], 2],
      ["'The deal fell through' means…", "'The deal fell through' гэдэг нь…", ["the deal failed to happen", "the deal was signed", "the deal was postponed", "the deal was very good"], 0],
      ["'Weigh up the options' means…", "'Weigh up the options' гэдэг нь…", ["reject the options", "add more options", "choose quickly", "consider the options carefully"], 3],
    ],
  ),
  L(
    "c2-presentations",
    ["Presenting with impact", "Нөлөө бүхий илтгэл тавих"],
    ["Structure and deliver a persuasive presentation, handle questions and use voice and pauses effectively.", "Итгүүлэх илтгэлийн бүтэц гаргаж, тавих, асуултад хариулах, дуу хоолой, завсарлагыг үр дүнтэй ашиглах."],
    25,
    [
      T(
        "Structure and signposting",
        "Бүтэц ба заагч үг",
        "Open with a hook (a striking fact, a question, a short story), then preview: Today I'd like to cover three things…. Signpost transitions: That brings me to my second point. Let's turn now to…. To put this in context…. Summarise before concluding: So, to recap…. End with a clear message or call to action, not with 'That's all' or 'Any questions?' as your final words.\n\nWhen presenting data, tell the audience what to notice: As you can see, the key point here is…. What this graph shows is not the overall rise but the sudden drop in 2020.",
        "Сонирхол татах зүйлээр (гайхмаар баримт, асуулт, богино түүх) эхэлж, дараа нь урьдчилан танилцуул: Today I'd like to cover three things…. Шилжилтийг заагч үгээр тэмдэглэ: That brings me to my second point. Let's turn now to…. To put this in context…. Дүгнэхээсээ өмнө нэгтгэ: So, to recap…. Тодорхой мессеж эсвэл үйлдэлд уриалгаар төгсгө, 'That's all' эсвэл 'Any questions?'-ээр төгсгөл бүү болго.\n\nӨгөгдөл танилцуулахдаа сонсогчид юуг анзаарахыг хэл: As you can see, the key point here is…. What this graph shows is not the overall rise but the sudden drop in 2020.",
      ),
      T(
        "Voice and questions",
        "Дуу хоолой ба асуулт",
        "Delivery: pause before and after key points; stress the important words (We need to act THIS year, not next); vary your pace; look at the audience, not the slides. Short sentences are easier to say and to understand.\n\nHandling questions: welcome them (That's a great question / I'm glad you asked that); clarify if needed (If I understand you correctly, you're asking…); buy time (Let me think about that for a moment); admit uncertainty honestly (I don't have that figure to hand, but I'll send it to you after the session); and deflect hostile or off-topic questions politely (That's slightly outside the scope of today's talk, but I'd be happy to discuss it afterwards).",
        "Илтгэх арга: гол санааны өмнө, хойно завсарла; чухал үгийг онцол (We need to act THIS year, not next); хурдаа хувьсга; слайд руу биш, сонсогчид руу хар. Богино өгүүлбэр хэлэхэд ч, ойлгоход ч хялбар.\n\nАсуулттай ажиллах: таатай хүлээж ав (That's a great question / I'm glad you asked that); шаардлагатай бол тодруул (If I understand you correctly, you're asking…); цаг хожих (Let me think about that for a moment); эргэлзээгээ шударгаар хүлээ (I don't have that figure to hand, but I'll send it to you after the session = Тэр тоо надад одоо алга, гэхдээ хурлын дараа илгээнэ); дайсагнасан эсвэл сэдвээс гадуурх асуултаас эелдэгээр зайлсхий (That's slightly outside the scope of today's talk, but I'd be happy to discuss it afterwards).",
      ),
    ],
    [
      ["hook", "хук", "something that catches attention at the start", "сонирхол татах эхлэл"],
      ["preview", "прийвью", "a short description of what will come", "урьдчилсан танилцуулга"],
      ["recap", "рийкэп", "to repeat the main points", "дахин нэгтгэх"],
      ["delivery", "диливэри", "the way a speech is given", "илтгэх арга"],
      ["to hand", "ту хэнд", "available now", "гарт бэлэн"],
      ["deflect", "дифлэкт", "to turn something aside", "зайлсхийх, хазайлгах"],
      ["hostile", "хостайл", "unfriendly and aggressive", "дайсагнасан"],
    ],
    [
      ["Today I'd like to cover three things.", "тудэй айд лайк ту кавэр срий сингз", "Өнөөдөр би гурван зүйлийн талаар ярихыг хүсэж байна."],
      ["That brings me to my second point.", "зэт брингз ми ту май сэкэнд пойнт", "Энэ намайг хоёр дахь санаа руу хөтөлж байна."],
      ["I don't have that figure to hand, but I'll send it to you.", "ай доунт хэв зэт фигэр ту хэнд, бат айл сэнд ит ту ю", "Тэр тоо надад одоо алга, гэхдээ танд илгээнэ."],
      ["So, to recap, we have two options.", "соу, ту рийкэп, уи хэв тү опшнз", "Тэгэхээр дахин нэгтгэхэд бидэнд хоёр хувилбар бий."],
    ],
    [
      ["Which is the weakest way to end a presentation?", "Илтгэлийг төгсгөх хамгийн сул арга аль нь вэ?", ["A clear call to action", "A summary of key points", "A memorable final message", "'That's all, any questions?'"], 3],
      ["'If I understand you correctly, you're asking…' is used to…", "'If I understand you correctly, you're asking…'-ийг юунд хэрэглэдэг вэ?", ["clarify a question", "deflect a question", "end the talk", "introduce a graph"], 0],
      ["What should you do if you don't know an answer?", "Хариултаа мэдэхгүй бол юу хийх ёстой вэ?", ["Invent a figure", "Admit it and offer to follow up", "Ignore the question", "Change the subject immediately"], 1],
      ["Pausing before a key point helps to…", "Гол санааны өмнө завсарлах нь юунд тусалдаг вэ?", ["save time", "hide nervousness", "emphasise it", "confuse the audience"], 2],
    ],
  ),
  L(
    "c2-reading-case-study",
    ["Reading: Case study, a family company goes global", "Унших: Кейс судалгаа, гэр бүлийн компани дэлхийд гарах нь"],
    ["Read a business case study and evaluate the leadership decisions it describes.", "Бизнесийн кейс судалгаа уншиж, түүнд дурдсан удирдлагын шийдвэрүүдийг үнэлэх."],
    30,
    [
      T(
        "The case",
        "Кейс",
        "When Oyunaa took over her father's small felt-making workshop in 2012, it employed eleven people and sold slippers to tourists in Ulaanbaatar. Ten years later, the company employed over two hundred, exported to eighteen countries and had become one of the best-known Mongolian brands abroad.\n\nThe transformation was not smooth. Her first decision, to phase out cheaper synthetic materials and use only local wool, was met with resistance from long-serving staff, who feared that higher prices would drive customers away. Rather than imposing the change, Oyunaa piloted a premium range in a single shop. When it sold out within a month, the argument was effectively won.\n\nHer second challenge was scale. An attempt to supply a large European retailer in 2016 fell through when the company could not meet the volume required, and the episode nearly bankrupted the firm. Oyunaa has since described it as 'the most expensive lesson of my life'. In response, she drew up a slower growth strategy, took on a production manager with international experience, and set up a network of rural women's cooperatives to supply hand-felted components, which allowed production to expand without a large factory.\n\nCritics point out that the cooperative model makes quality harder to control, and that the company remains vulnerable to changes in tourism and exchange rates. Nonetheless, its combination of traditional craft, a clear brand story and a supply chain that brings income to rural women has been widely cited as a model for Mongolian small businesses.",
        "Оюунаа 2012 онд аавынхаа эсгий хийдэг жижиг цехийг хүлээн авахад тэнд арван нэгэн хүн ажиллаж, Улаанбаатарт жуулчдад шаахай зардаг байв. Арван жилийн дараа компани хоёр зуу гаруй хүн ажиллуулж, арван найман оронд экспортолж, гадаадад хамгийн алдартай монгол брэндүүдийн нэг болжээ.\n\nӨөрчлөлт жигд явагдаагүй. Хямд нийлэг материалыг аажмаар халж, зөвхөн дотоодын ноос хэрэглэх түүний анхны шийдвэр өндөр үнэ үйлчлүүлэгчдийг үргээнэ гэж эмээсэн олон жил ажилласан ажилтнуудын эсэргүүцэлтэй тулгарсан. Оюунаа өөрчлөлтийг тулгахын оронд нэг дэлгүүрт өндөр зэрэглэлийн бүтээгдэхүүнийг туршсан. Нэг сарын дотор дуусахад маргаан бараг шийдэгдсэн.\n\nТүүний хоёр дахь сорилт бол цар хүрээ. 2016 онд Европын томоохон жижиглэн худалдаачинд нийлүүлэх оролдлого компани шаардлагатай хэмжээг хангаж чадаагүйгээс бүтэлгүйтэж, энэ явдал фирмийг дампууруулах шахсан. Оюунаа үүнийг 'амьдралын минь хамгийн үнэтэй сургамж' гэж хожим нь тодорхойлсон. Хариуд нь тэр илүү удаан өсөлтийн стратеги боловсруулж, олон улсын туршлагатай үйлдвэрлэлийн менежер ажилд авч, гараар эсгийдсэн эд анги нийлүүлэх хөдөөгийн эмэгтэйчүүдийн хоршооны сүлжээ байгуулсан нь том үйлдвэргүйгээр үйлдвэрлэлээ өргөжүүлэх боломж олгосон.\n\nШүүмжлэгчид хоршооны загвар чанарыг хянахад хэцүү болгодог, компани аялал жуулчлал, валютын ханшийн өөрчлөлтөд эмзэг хэвээр гэж онцолдог. Гэсэн хэдий ч уламжлалт гар урлал, тодорхой брэндийн түүх, хөдөөгийн эмэгтэйчүүдэд орлого авчирдаг нийлүүлэлтийн сүлжээний хослол нь Монголын жижиг бизнесүүдэд үлгэр жишээ хэмээн өргөнөөр иш татагддаг.",
      ),
      T(
        "Discussion",
        "Хэлэлцүүлэг",
        "Leadership analysis: Oyunaa secured buy-in by piloting rather than imposing (a participative, evidence-based approach); she learned from failure and adapted her strategy; she streamlined growth through partnership rather than heavy investment.\n\nLanguage: phrasal verbs (took over, phase out, fell through, drew up, took on, set up), passives (was met with, has been widely cited), balanced evaluation (Critics point out… Nonetheless…).\n\nQuestions to consider: Was the slower growth strategy the right choice? How could the company reduce its vulnerability? What would you have done differently in 2016?",
        "Удирдлагын шинжилгээ: Оюунаа тулгахын оронд туршиж дэмжлэг авсан (оролцоот, нотолгоонд суурилсан хандлага); бүтэлгүйтлээс суралцаж, стратегиа өөрчилсөн; их хөрөнгө оруулалтын оронд түншлэлээр өсөлтөө оновчтой болгосон.\n\nХэл: хэллэг үйл үг (took over, phase out, fell through, drew up, took on, set up), идэвхгүй хэв (was met with, has been widely cited), тэнцвэртэй үнэлгээ (Critics point out… Nonetheless…).\n\nБодох асуултууд: Удаан өсөлтийн стратеги зөв сонголт байсан уу? Компани эмзэг байдлаа хэрхэн бууруулж болох вэ? 2016 онд та юуг өөрөөр хийх байсан бэ?",
      ),
    ],
    [
      ["workshop", "уёркшоп", "a small place where things are made", "цех, урлан"],
      ["slippers", "слипэз", "soft shoes worn indoors", "шаахай"],
      ["synthetic", "синсэтик", "artificial, not natural", "нийлэг"],
      ["premium", "прийммиэм", "of high quality and price", "өндөр зэрэглэлийн"],
      ["retailer", "рийтэйлэр", "a business that sells to the public", "жижиглэн худалдаачин"],
      ["bankrupt", "бэнкрапт", "to make unable to pay debts", "дампууруулах"],
      ["supply chain", "сэплай чэйн", "the system of producing and delivering goods", "нийлүүлэлтийн сүлжээ"],
    ],
    [
      ["She took over the business from her father in 2012.", "ши тук оувэр зэ бизнэс фром хёр фазэр ин твэнти твэлв", "Тэр 2012 онд аавынхаа бизнесийг хүлээн авсан."],
      ["The order fell through because they could not meet the volume.", "зи ордэр фэл срүү бикоз зэй куд нот мийт зэ волюм", "Тэд хэмжээг хангаж чадаагүй тул захиалга бүтэлгүйтсэн."],
      ["The decision was met with resistance from staff.", "зэ дисижн уоз мэт уиз ризистэнс фром стаф", "Шийдвэр ажилтнуудын эсэргүүцэлтэй тулгарсан."],
      ["The company is still vulnerable to exchange rates.", "зэ кампэни из стил валнэрэбл ту иксчэйнж рэйтс", "Компани валютын ханшид эмзэг хэвээр байна."],
    ],
    [
      ["How did Oyunaa overcome staff resistance to using local wool?", "Оюунаа дотоодын ноос хэрэглэх талаарх ажилтнуудын эсэргүүцлийг хэрхэн даван туулсан бэ?", ["She fired them.", "She imposed the change.", "She piloted a premium range in one shop.", "She lowered prices."], 2],
      ["What happened in 2016?", "2016 онд юу болсон бэ?", ["A large order fell through and nearly bankrupted the firm.", "The company opened a factory in Europe.", "Oyunaa stepped down.", "Sales doubled."], 0],
      ["How did the cooperative network help the company?", "Хоршооны сүлжээ компанид хэрхэн тусалсан бэ?", ["It lowered quality.", "It replaced all staff.", "It increased exchange rates.", "It allowed production to grow without a large factory."], 3],
      ["What weakness do critics point out?", "Шүүмжлэгчид ямар сул талыг онцолдог вэ?", ["The brand is unknown.", "Quality is harder to control.", "Prices are too low.", "There are too many factories."], 1],
    ],
  ),
];

export const englishC2Part2: Module[] = [
  mod(4, "politics-and-power", bi("Politics and power", "Улс төр ба эрх мэдэл"), bi("Political vocabulary, euphemism and doublespeak, complex noun phrases, analysing speeches, and a reading on Mongolian democracy.", "Улс төрийн үгс, эвфемизм ба хоёрдмол хэл, нийлмэл нэр үгийн хэллэг, илтгэлийн шинжилгээ, Монголын ардчиллын тухай уншлага."), m4),
  mod(5, "environment-and-climate", bi("Environment and climate", "Байгаль орчин ба уур амьсгал"), bi("Climate terminology, mastering certainty and doubt, advanced passives, writing a policy brief, and a feature on dzud.", "Уур амьсгалын нэр томьёо, итгэлтэй байдал ба эргэлзээ, ахисан идэвхгүй хэв, бодлогын зөвлөмж бичих, зудын тухай нийтлэл."), m5),
  mod(6, "business-and-leadership", bi("Business and leadership", "Бизнес ба манлайлал"), bi("Leadership and organisations, delicate messages, phrasal verbs and register, presenting with impact, and a business case study.", "Манлайлал ба байгууллага, эмзэг мессеж, хэллэг үйл үг ба хэв маяг, нөлөөтэй илтгэл, бизнесийн кейс судалгаа."), m6),
];
