import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C2 (Mastery), modules 3–4, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 3: Academic Chinese ───────────── */

const m3 = [
  L(
    "zc2-thesis-structure",
    ["The structure of an academic paper", "Эрдэм шинжилгээний өгүүллийн бүтэц"],
    ["论文, 摘要, 关键词, 引言, 结论: the parts of a Chinese research paper.", "论文, 摘要, 关键词, 引言, 结论: хятад судалгааны өгүүллийн хэсгүүд."],
    25,
    [
      T(
        "The parts",
        "Хэсгүүд",
        "A Chinese 论文 (thesis, research paper) has: 题目 (title), 摘要 (abstract), 关键词 (keywords), 引言 / 绪论 (introduction), 文献综述 (literature review), 研究方法 (methodology), 研究结果 (results), 讨论 (discussion), 结论 (conclusion), 参考文献 (references) and sometimes 致谢 (acknowledgements).\n\nTypical phrases: 本文旨在… (this paper aims to…), 本研究以…为对象 (this study takes… as its subject), 采用…的方法 (adopts the method of…), 研究发现… (the study finds…), 由此可见 (it can thus be seen), 有待进一步研究 (needs further research).",
        "Хятад 论文 (дипломын ажил, судалгааны өгүүлэл) дараах хэсэгтэй: 题目 (гарчиг), 摘要 (хураангуй), 关键词 (түлхүүр үг), 引言 / 绪论 (удиртгал), 文献综述 (ном зүйн тойм), 研究方法 (судалгааны арга зүй), 研究结果 (үр дүн), 讨论 (хэлэлцүүлэг), 结论 (дүгнэлт), 参考文献 (ашигласан эх сурвалж), заримдаа 致谢 (талархал).\n\nТүгээмэл хэллэг: 本文旨在… (энэхүү өгүүлэл … зорилготой), 本研究以…为对象 (энэ судалгаа …-г судлагдахуун болгосон), 采用…的方法 (… аргыг ашигласан), 研究发现… (судалгаагаар … нь илэрсэн), 由此可见 (үүнээс үзэхэд), 有待进一步研究 (цаашид судлах шаардлагатай).",
      ),
      T(
        "Academic voice",
        "Эрдэм шинжилгээний өнгө",
        "Chinese academic writing avoids 我 and prefers 本文 (this paper), 笔者 (the author) or 本研究. Sentences are long, nominal and precise: 本文以乌兰巴托市三所大学的学生为研究对象，采用问卷调查的方法，探讨了社交媒体使用对学习效率的影响 (Taking students at three universities in Ulaanbaatar as its subjects and using a questionnaire survey, this paper explores the impact of social media use on study efficiency).\n\n探讨 (explore), 分析 (analyse), 论证 (argue, demonstrate), 阐述 (expound), 揭示 (reveal) are the key academic verbs.",
        "Хятад эрдэм шинжилгээний бичиг 我 (би)-ээс зайлсхийж, 本文 (энэ өгүүлэл), 笔者 (зохиогч), 本研究 (энэ судалгаа)-г илүүд үздэг. Өгүүлбэр урт, нэрлэсэн, нарийн: 本文以乌兰巴托市三所大学的学生为研究对象，采用问卷调查的方法，探讨了社交媒体使用对学习效率的影响 (Энэхүү өгүүлэлд Улаанбаатар хотын гурван их сургуулийн оюутнуудыг судлагдахуун болгон, асуулгын аргаар нийгмийн сүлжээний хэрэглээ сурлагын үр бүтээмжид үзүүлэх нөлөөг судлав).\n\n探讨 (судлах, хэлэлцэх), 分析 (задлан шинжлэх), 论证 (нотлох), 阐述 (тайлбарлан өгүүлэх), 揭示 (илрүүлэх) бол эрдэм шинжилгээний гол үйл үгс.",
      ),
      N("Mongolian students writing a thesis in China follow this exact structure; many universities also require an English abstract.", "Хятадад дипломын ажил бичдэг монгол оюутнууд яг энэ бүтцийг дагадаг; олон их сургууль англи хураангуй мөн шаарддаг."),
    ],
    [
      ["论文", "lùnwén", "thesis, research paper", "өгүүлэл, дипломын ажил"],
      ["摘要", "zhāiyào", "abstract", "хураангуй"],
      ["文献综述", "wénxiàn zōngshù", "literature review", "ном зүйн тойм"],
      ["本文旨在", "běnwén zhǐzài", "this paper aims to", "энэхүү өгүүлэл … зорилготой"],
      ["探讨", "tàntǎo", "to explore, to discuss", "судлах, хэлэлцэх"],
      ["笔者", "bǐzhě", "the author (of this text)", "зохиогч"],
      ["参考文献", "cānkǎo wénxiàn", "references", "ашигласан эх сурвалж"],
    ],
    [
      ["本文旨在探讨游牧文化对现代蒙古社会的影响。", "Běnwén zhǐzài tàntǎo yóumù wénhuà duì xiàndài Měnggǔ shèhuì de yǐngxiǎng.", "Энэхүү өгүүлэл нүүдлийн соёл орчин үеийн Монголын нийгэмд үзүүлэх нөлөөг судлах зорилготой."],
      ["本研究采用了问卷调查和访谈的方法。", "Běn yánjiū cǎiyòng le wènjuàn diàochá hé fǎngtán de fāngfǎ.", "Энэ судалгаанд асуулга, ярилцлагын аргыг ашигласан."],
      ["这一问题有待进一步研究。", "Zhè yī wèntí yǒudài jìn yí bù yánjiū.", "Энэ асуудлыг цаашид судлах шаардлагатай."],
    ],
    [
      ["What is 摘要?", "摘要 гэж юу вэ?", ["references", "abstract", "conclusion", "title"], 1],
      ["How does academic Chinese usually refer to the author?", "Эрдэм шинжилгээний хятад хэлэнд зохиогчийг ихэвчлэн хэрхэн нэрлэдэг вэ?", ["我", "笔者", "咱们", "人家"], 1],
      ["Which phrase means 'needs further research'?", "Аль хэллэг «цаашид судлах шаардлагатай» гэсэн утгатай вэ?", ["本文旨在", "由此可见", "有待进一步研究", "研究发现"], 2],
      ["Which section reviews previous research?", "Аль хэсэг өмнөх судалгааг тоймлодог вэ?", ["致谢", "结论", "关键词", "文献综述"], 3],
    ],
  ),
  L(
    "zc2-hedging",
    ["Hedging and precision", "Болгоомжлол ба нарийвчлал"],
    ["在一定程度上, 一般而言, 似乎: make careful academic claims.", "在一定程度上, 一般而言, 似乎: болгоомжтой эрдэм шинжилгээний дүгнэлт хийх."],
    25,
    [
      T(
        "Softening claims",
        "Дүгнэлтийг зөөлрүүлэх",
        "Academic writers avoid absolute claims. Hedges: 在一定程度上 (to a certain extent), 一般而言 / 一般来说 (generally speaking), 往往 (tend to), 可能 / 或许 (perhaps), 似乎 (seem to), 大致 (roughly), 在很大程度上 (to a large extent), 相对而言 (relatively speaking).\n\nCompare a strong claim, 社交媒体降低了学习效率, with a hedged one, 社交媒体在一定程度上可能降低了部分学生的学习效率. The second is more convincing to academic readers because it shows awareness of limits.",
        "Эрдэмтэд туйлын дүгнэлтээс зайлсхийдэг. Болгоомжлох хэллэг: 在一定程度上 (тодорхой хэмжээгээр), 一般而言 / 一般来说 (ерөнхийдөө), 往往 (… хандлагатай), 可能 / 或许 (магадгүй), 似乎 (… бололтой), 大致 (ойролцоогоор), 在很大程度上 (ихээхэн хэмжээгээр), 相对而言 (харьцангуй).\n\nХүчтэй дүгнэлт 社交媒体降低了学习效率 (нийгмийн сүлжээ сурлагын үр бүтээмжийг бууруулсан)-ийг болгоомжилсон 社交媒体在一定程度上可能降低了部分学生的学习效率 (нийгмийн сүлжээ зарим оюутны сурлагын үр бүтээмжийг тодорхой хэмжээгээр бууруулсан байж магадгүй)-тэй харьцуул. Хоёр дахь нь хязгаарлалтаа ухамсарлаж буйг харуулдаг тул эрдэм шинжилгээний уншигчдад илүү үнэмшилтэй.",
      ),
      T(
        "Being precise",
        "Нарийн байх",
        "Hedging is not vagueness. Combine hedges with exact data: 约68%的受访者表示… (about 68% of respondents said…), 显著 (significant, statistically), 呈正相关 / 呈负相关 (shows a positive / negative correlation), 样本 (sample), 变量 (variable).\n\nAnd state limitations honestly: 本研究的局限性在于样本数量较少 (the limitation of this study is the small sample size).",
        "Болгоомжлол нь бүрхэг байдал биш. Болгоомжлолыг нарийн тоо баримттай хослуул: 约68%的受访者表示… (санал асуулгад оролцогчдын 68% орчим нь … гэжээ), 显著 (статистикийн хувьд мэдэгдэхүйц), 呈正相关 / 呈负相关 (эерэг / сөрөг хамааралтай), 样本 (түүвэр), 变量 (хувьсагч).\n\nХязгаарлалтаа шударгаар илэрхийл: 本研究的局限性在于样本数量较少 (энэ судалгааны хязгаарлалт нь түүврийн тоо цөөн байгаад оршино).",
      ),
      N("较 + adjective (较少, 较高, 较大) is the formal 'rather, relatively' of academic writing.", "较 + тэмдэг үг (较少, 较高, 较大) нь эрдэм шинжилгээний бичгийн албан «харьцангуй» юм."),
    ],
    [
      ["在一定程度上", "zài yídìng chéngdù shang", "to a certain extent", "тодорхой хэмжээгээр"],
      ["似乎", "sìhū", "seem to", "… бололтой"],
      ["相对而言", "xiāngduì ér yán", "relatively speaking", "харьцангуй"],
      ["受访者", "shòufǎngzhě", "respondent, interviewee", "оролцогч"],
      ["显著", "xiǎnzhù", "significant, notable", "мэдэгдэхүйц"],
      ["局限性", "júxiànxìng", "limitation", "хязгаарлалт"],
      ["样本", "yàngběn", "sample", "түүвэр"],
    ],
    [
      ["一般而言，城市居民的收入相对较高。", "Yìbān ér yán, chéngshì jūmín de shōurù xiāngduì jiào gāo.", "Ерөнхийдөө хотын оршин суугчдын орлого харьцангуй өндөр."],
      ["约68%的受访者表示每天使用社交媒体超过三小时。", "Yuē bǎi fēn zhī liùshíbā de shòufǎngzhě biǎoshì měitiān shǐyòng shèjiāo méitǐ chāoguò sān xiǎoshí.", "Оролцогчдын 68% орчим нь өдөрт гурван цагаас илүү нийгмийн сүлжээ хэрэглэдэг гэжээ."],
      ["本研究的局限性在于样本数量较少。", "Běn yánjiū de júxiànxìng zàiyú yàngběn shùliàng jiào shǎo.", "Энэ судалгааны хязгаарлалт нь түүврийн тоо цөөн байгаад оршино."],
    ],
    [
      ["Which sentence is most academic?", "Аль өгүүлбэр хамгийн эрдэм шинжилгээний вэ?", ["手机肯定让学生变笨了。", "手机在一定程度上可能影响了部分学生的注意力。", "手机太坏了嘛。", "大家都知道手机不好。"], 1],
      ["What does 局限性 mean?", "局限性 юу гэсэн утгатай вэ?", ["result", "limitation", "sample", "method"], 1],
      ["呈正相关 means…", "呈正相关 гэдэг нь…", ["shows a negative correlation", "shows no relation", "shows a positive correlation", "is significant"], 2],
      ["Which is the formal 'relatively' before adjectives?", "Тэмдэг үгийн өмнөх албан «харьцангуй» аль вэ?", ["很", "太", "挺", "较"], 3],
    ],
  ),
  L(
    "zc2-citation",
    ["Citing and referring to sources", "Эх сурвалжаас иш татах"],
    ["Quote, paraphrase and argue with other scholars in Chinese.", "Хятад хэлээр бусад эрдэмтдээс иш татах, дахин найруулах, маргах."],
    25,
    [
      T(
        "Reporting other scholars",
        "Бусад эрдэмтдийн санааг илэрхийлэх",
        "Verbs to report research: 指出 (point out), 认为 (hold, believe), 提出 (put forward), 强调 (emphasise), 发现 (find), 证明 (prove), 质疑 (question, challenge). Frames: 正如王教授所指出的那样… (as Professor Wang has pointed out…), 李明（2020）认为… (Li Ming (2020) argues…), 有学者提出… (some scholars have proposed…), 根据…的观点 (according to…'s view).\n\n引用 means 'to quote', 转引 'to quote second-hand', 出处 'source'. Direct quotations use Chinese quotation marks “ ” and the source in brackets or a footnote (脚注).",
        "Судалгааг илэрхийлэх үйл үгс: 指出 (онцлох), 认为 (үзэх), 提出 (дэвшүүлэх), 强调 (онцлон тэмдэглэх), 发现 (илрүүлэх), 证明 (нотлох), 质疑 (эргэлзэх, сорих). Хэв маяг: 正如王教授所指出的那样… (Ван профессорын онцолсончлон…), 李明（2020）认为… (Ли Мин (2020) … гэж үздэг), 有学者提出… (зарим эрдэмтэн … гэж дэвшүүлсэн), 根据…的观点 (…-ийн үзэл бодлоор).\n\n引用 «иш татах», 转引 «дам иш татах», 出处 «эх сурвалж». Шууд ишлэлд хятад хашилт “ ” хэрэглэж, эх сурвалжийг хаалтад эсвэл зүүлтэд (脚注) бичнэ.",
      ),
      T(
        "Agreeing and disagreeing with sources",
        "Эх сурвалжтай санал нийлэх, зөрөх",
        "To build on a source: 在此基础上 (on this basis), 本文进一步认为… (this paper further argues…). To challenge it politely: 然而，这一观点忽视了… (however, this view overlooks…), 笔者对此持不同看法 (the author holds a different view), 这一结论有待商榷 (this conclusion is open to debate). 有待商榷 is the classic polite academic disagreement.\n\nPlagiarism is 抄袭; academic integrity 学术诚信.",
        "Эх сурвалж дээр үндэслэх: 在此基础上 (үүний үндсэн дээр), 本文进一步认为… (энэ өгүүлэл цааш нь … гэж үзнэ). Эелдэгээр сорих: 然而，这一观点忽视了… (гэвч энэ үзэл бодол …-г үл анхаарсан), 笔者对此持不同看法 (зохиогч үүнд өөр байр суурьтай), 这一结论有待商榷 (энэ дүгнэлт эргэцүүлэх шаардлагатай). 有待商榷 бол сонгодог эелдэг эрдэм шинжилгээний санал зөрөлт.\n\nХуулбарлах нь 抄袭; эрдэм шинжилгээний ёс зүй 学术诚信.",
      ),
      N("In Chinese references, Chinese authors are listed with full names (王明), foreign authors with surname first in their own script or pinyin.", "Хятад ном зүйд хятад зохиогчийг бүтэн нэрээр (王明), гадаад зохиогчийг овгийг нь эхэнд нь өөрийн бичгээр эсвэл пиньинээр жагсаадаг."),
    ],
    [
      ["引用", "yǐnyòng", "to quote, to cite", "иш татах"],
      ["指出", "zhǐchū", "to point out", "онцлох"],
      ["质疑", "zhìyí", "to question, to challenge", "эргэлзэх, сорих"],
      ["有待商榷", "yǒudài shāngquè", "open to debate", "эргэцүүлэх шаардлагатай"],
      ["抄袭", "chāoxí", "to plagiarise", "хуулбарлах"],
      ["脚注", "jiǎozhù", "footnote", "зүүлт"],
    ],
    [
      ["正如许多学者所指出的那样，游牧经济正在发生变化。", "Zhèngrú xǔduō xuézhě suǒ zhǐchū de nàyàng, yóumù jīngjì zhèngzài fāshēng biànhuà.", "Олон эрдэмтний онцолсончлон нүүдлийн эдийн засаг өөрчлөгдөж байна."],
      ["这一结论有待商榷。", "Zhè yī jiélùn yǒudài shāngquè.", "Энэ дүгнэлт эргэцүүлэх шаардлагатай."],
      ["在此基础上，本文提出了三点建议。", "Zài cǐ jīchǔ shang, běnwén tíchū le sān diǎn jiànyì.", "Үүний үндсэн дээр энэхүү өгүүлэл гурван санал дэвшүүлэв."],
    ],
    [
      ["Which phrase disagrees politely with a source?", "Аль хэллэг эх сурвалжтай эелдэгээр санал зөрдөг вэ?", ["正如…所指出的", "这一结论有待商榷", "在此基础上", "李明认为"], 1],
      ["What is 抄袭?", "抄袭 гэж юу вэ?", ["a footnote", "plagiarism", "a reference list", "a quotation"], 1],
      ["Which verb means 'to point out'?", "Аль үйл үг «онцлох» гэсэн утгатай вэ?", ["质疑", "指出", "抄袭", "转引"], 1],
      ["转引 means…", "转引 гэдэг нь…", ["to translate", "to delete", "to quote second-hand", "to publish"], 2],
    ],
  ),
  L(
    "zc2-abstract-writing",
    ["Writing an abstract (摘要)", "Хураангуй (摘要) бичих"],
    ["Write a 200-character abstract in four moves.", "Дөрвөн алхмаар 200 ханзтай хураангуй бичих."],
    25,
    [
      T(
        "Four moves",
        "Дөрвөн алхам",
        "An abstract answers four questions in one paragraph: 1. 目的 (purpose): 本文旨在… 2. 方法 (method): 采用…方法，以…为对象 3. 结果 (results): 研究发现 / 结果表明… 4. 结论 (conclusion / significance): 研究结果对…具有一定的参考价值 (the results have some reference value for…).\n\nAbstracts are written in the third person, in the past or neutral tense, with no examples, no citations and no abbreviations unexplained. 200–300 characters is typical in Chinese journals.",
        "Хураангуй нэг догол мөрөнд дөрвөн асуултад хариулна: 1. 目的 (зорилго): 本文旨在… 2. 方法 (арга): 采用…方法，以…为对象 3. 结果 (үр дүн): 研究发现 / 结果表明… 4. 结论 (дүгнэлт / ач холбогдол): 研究结果对…具有一定的参考价值 (судалгааны үр дүн …-д тодорхой ач холбогдолтой).\n\nХураангуйг гуравдагч биеэр, өнгөрсөн эсвэл саармаг цагаар, жишээ, иш татах, тайлбаргүй товчлолгүйгээр бичнэ. Хятад сэтгүүлд 200–300 ханз түгээмэл.",
      ),
      T(
        "A model abstract",
        "Хураангуйн жишээ",
        "摘要：本文旨在探讨中蒙两国大学生的汉语学习动机。研究以乌兰巴托两所大学的120名汉语专业学生为对象，采用问卷调查与深度访谈相结合的方法。研究发现，工具型动机（如就业、经商）明显强于融入型动机，且高年级学生的文化兴趣显著提高。本研究对改进蒙古国的汉语教学具有一定的参考价值。\n\n关键词：汉语学习；学习动机；蒙古国；大学生",
        "Орчуулга: «Хураангуй: Энэхүү өгүүлэл Монгол оюутнуудын хятад хэл сурах сэдлийг судлах зорилготой. Судалгаанд Улаанбаатарын хоёр их сургуулийн хятад хэлний мэргэжлийн 120 оюутныг хамруулж, асуулга ба гүнзгийрүүлсэн ярилцлагыг хослуулсан аргыг ашигласан. Судалгаагаар хэрэглээний сэдэл (ажил эрхлэх, бизнес хийх гэх мэт) нийгэмшлийн сэдлээс илт давамгай, мөн дээд курсын оюутнуудын соёлын сонирхол мэдэгдэхүйц өссөн нь тогтоогдов. Энэ судалгаа Монгол Улс дахь хятад хэлний сургалтыг сайжруулахад тодорхой ач холбогдолтой. Түлхүүр үг: хятад хэл сурах; сурах сэдэл; Монгол Улс; оюутан.»\n\nАнхаар: түлхүүр үгсийг хятад цэг таслал «；»-аар тусгаарладаг.",
      ),
      N("Write the abstract last, after the paper is finished, even though it appears first.", "Хураангуй хамгийн эхэнд байрлах ч өгүүллээ дуусгасны дараа хамгийн сүүлд бич."),
    ],
    [
      ["目的", "mùdì", "purpose", "зорилго"],
      ["动机", "dòngjī", "motivation, motive", "сэдэл"],
      ["深度访谈", "shēndù fǎngtán", "in-depth interview", "гүнзгийрүүлсэн ярилцлага"],
      ["表明", "biǎomíng", "to indicate, show", "харуулах"],
      ["参考价值", "cānkǎo jiàzhí", "reference value", "ач холбогдол"],
      ["关键词", "guānjiàncí", "keyword", "түлхүүр үг"],
    ],
    [
      ["结果表明，两组学生的成绩没有显著差异。", "Jiéguǒ biǎomíng, liǎng zǔ xuéshēng de chéngjì méiyǒu xiǎnzhù chāyì.", "Үр дүнгээс харахад хоёр бүлгийн оюутнуудын дүнд мэдэгдэхүйц ялгаа байхгүй."],
      ["本研究对汉语教学具有一定的参考价值。", "Běn yánjiū duì Hànyǔ jiàoxué jùyǒu yídìng de cānkǎo jiàzhí.", "Энэ судалгаа хятад хэлний сургалтад тодорхой ач холбогдолтой."],
      ["摘要最好最后写。", "Zhāiyào zuìhǎo zuìhòu xiě.", "Хураангуйг хамгийн сүүлд бичсэн нь дээр."],
    ],
    [
      ["What are the four moves of an abstract?", "Хураангуйн дөрвөн алхам юу вэ?", ["title, author, date, keywords", "purpose, method, results, conclusion", "story, dialogue, quiz, review", "question, answer, example, joke"], 1],
      ["In the model abstract, which motivation was stronger?", "Жишээ хураангуйд аль сэдэл илүү хүчтэй байсан бэ?", ["integrative (culture)", "instrumental (jobs, business)", "neither", "both equal"], 1],
      ["How are keywords separated in Chinese?", "Хятадад түлхүүр үгсийг юугаар тусгаарладаг вэ?", ["with commas only", "with full stops", "with ；", "with spaces"], 2],
      ["When should you write the abstract?", "Хураангуйг хэзээ бичих вэ?", ["first", "in the middle", "never", "last"], 3],
    ],
  ),
  L(
    "zc2-thesis-defence",
    ["Dialogue: a thesis defence (答辩)", "Харилцан яриа: дипломын ажил хамгаалах (答辩)"],
    ["Answer examiners' questions clearly and modestly.", "Шалгагчдын асуултад тодорхой, даруухан хариулах."],
    30,
    [
      T(
        "In the defence room",
        "Хамгаалалтын танхимд",
        "主席：请你用五分钟介绍一下你的论文。\n苏和：各位老师好。我的论文题目是《蒙古语借词在内蒙古汉语方言中的使用研究》。本文以呼和浩特市的200名居民为调查对象，采用问卷和录音相结合的方法……研究发现，蒙古语借词主要集中在饮食和畜牧方面。\n王教授：你的样本只有200人，是否具有代表性？\n苏和：谢谢王教授的提问。这确实是本研究的局限性之一。由于时间和经费有限，样本数量相对较少。今后我打算扩大调查范围，进一步验证这一结论。\n李教授：你提到“胡同”一词来自蒙古语，有什么依据？\n苏和：这一说法学界目前还存在争议。笔者参考了几位学者的观点，倾向于认为它与蒙古语的“井”（худаг）有关，但这一观点仍有待商榷。\n主席：好，回答得很清楚。谢谢。",
        "Орчуулга:\nДарга: Дипломын ажлаа таван минутад танилцуулна уу.\nСүхээ: Багш нар аа, сайн байна уу. Миний дипломын ажлын сэдэв «Өвөр Монголын хятад аялгуунд монгол үгийн зээлдэцийн хэрэглээний судалгаа». Энэхүү ажилд Хөх хотын 200 оршин суугчийг судалгаанд хамруулж, асуулга ба дуу бичлэгийг хослуулсан аргыг ашигласан… Судалгаагаар монгол зээлдэц үгс голчлон хоол хүнс, мал аж ахуйн салбарт төвлөрч байгаа нь тогтоогдсон.\nВан профессор: Таны түүвэр ердөө 200 хүн, төлөөлөх чадвартай юу?\nСүхээ: Ван профессорт асуултад баярлалаа. Энэ үнэхээр энэ судалгааны хязгаарлалтын нэг. Цаг хугацаа, санхүүжилт хязгаарлагдмал байсан тул түүврийн тоо харьцангуй цөөн. Цаашид судалгааны хүрээгээ тэлж, энэ дүгнэлтийг дахин баталгаажуулахаар төлөвлөж байна.\nЛи профессор: Та «胡同» (гудамж) гэдэг үг монгол хэлнээс гаралтай гэсэн, ямар үндэслэл байна вэ?\nСүхээ: Энэ талаар эрдэмтдийн дунд одоо болтол маргаантай байна. Зохиогч хэд хэдэн эрдэмтний үзэл бодлыг судалж, энэ нь монгол «худаг» гэдэг үгтэй холбоотой гэж үзэх хандлагатай байгаа ч энэ үзэл бодол эргэцүүлэх шаардлагатай хэвээр байна.\nДарга: За, тодорхой хариуллаа. Баярлалаа.",
      ),
      T(
        "Defence strategies",
        "Хамгаалалтын стратеги",
        "Sükhee does three things well: he thanks the examiner (谢谢…的提问), admits a limitation honestly (这确实是…的局限性之一) and offers a plan (今后我打算…). When the question touches a debated point, he presents the evidence carefully with hedges (学界目前还存在争议, 倾向于认为, 有待商榷).\n\nThis is the ideal C2 behaviour in academic speech: confident in structure, modest in claims.",
        "Сүхээ гурван зүйлийг сайн хийсэн: шалгагчид талархсан (谢谢…的提问), хязгаарлалтаа шударгаар хүлээн зөвшөөрсөн (这确实是…的局限性之一), төлөвлөгөө санал болгосон (今后我打算…). Асуулт маргаантай асуудалд хүрэхэд тэр нотолгоогоо болгоомжлох хэллэгээр (学界目前还存在争议, 倾向于认为, 有待商榷) анхааралтай танилцуулсан.\n\nЭнэ бол эрдэм шинжилгээний ярианд C2 түвшний хамгийн зөв зан төлөв: бүтцэдээ итгэлтэй, дүгнэлтдээ даруухан.",
      ),
      N("The origin of 胡同 is genuinely debated; a Mongolian origin (from худаг or гудамж) is one popular theory.", "胡同-ийн гарал үнэхээр маргаантай; монгол гаралтай (худаг эсвэл гудамжаас) гэсэн нь түгээмэл онолын нэг."),
    ],
    [
      ["答辩", "dábiàn", "thesis defence", "дипломын ажил хамгаалах"],
      ["借词", "jiècí", "loanword", "зээлдэц үг"],
      ["代表性", "dàibiǎoxìng", "representativeness", "төлөөлөх чадвар"],
      ["经费", "jīngfèi", "funding", "санхүүжилт"],
      ["验证", "yànzhèng", "to verify", "баталгаажуулах"],
      ["争议", "zhēngyì", "controversy, dispute", "маргаан"],
      ["倾向于", "qīngxiàng yú", "to tend towards (a view)", "… гэж үзэх хандлагатай"],
    ],
    [
      ["谢谢王教授的提问。", "Xièxie Wáng jiàoshòu de tíwèn.", "Ван профессорт асуултад баярлалаа."],
      ["这确实是本研究的局限性之一。", "Zhè quèshí shì běn yánjiū de júxiànxìng zhī yī.", "Энэ үнэхээр энэ судалгааны хязгаарлалтын нэг."],
      ["笔者倾向于认为这个词来自蒙古语。", "Bǐzhě qīngxiàng yú rènwéi zhège cí láizì Měnggǔyǔ.", "Зохиогч энэ үгийг монгол хэлнээс гаралтай гэж үзэх хандлагатай."],
    ],
    [
      ["What is Sükhee's thesis about?", "Сүхээгийн дипломын ажил юуны тухай вэ?", ["Chinese poetry", "Mongolian loanwords in Inner Mongolian Chinese dialects", "Business in Erenhot", "Desertification"], 1],
      ["Which fields are the loanwords concentrated in?", "Зээлдэц үгс аль салбарт төвлөрсөн бэ?", ["technology and law", "food and herding", "music and art", "sport"], 1],
      ["How does Sükhee answer the question about sample size?", "Сүхээ түүврийн хэмжээний асуултад хэрхэн хариулсан бэ?", ["He denies the problem.", "He gets angry.", "He admits the limitation and offers a plan.", "He changes the subject."], 2],
      ["How does he present the origin of 胡同?", "Тэр 胡同-ийн гарлыг хэрхэн танилцуулсан бэ?", ["As a proven fact", "As a joke", "He refuses to answer", "Carefully, as a debated view"], 3],
    ],
  ),
];

/* ───────────── Module 4: Media and internet language ───────────── */

const m4 = [
  L(
    "zc2-editorials",
    ["Reading editorials and commentary", "Редакцийн нийтлэл, тойм унших"],
    ["Recognise the stance and rhetoric of Chinese opinion pieces.", "Хятад санал бодлын нийтлэлийн байр суурь, уран илэрхийллийг таних."],
    25,
    [
      T(
        "News versus opinion",
        "Мэдээ ба санал бодол",
        "A 新闻 (news report) reports facts; a 社论 (editorial, the newspaper's own view) or 评论 (commentary) argues. Signals of opinion: 应当 / 必须 (should / must), 值得肯定 (deserves recognition), 不容忽视 (cannot be ignored), 令人担忧 (worrying), 无疑 (undoubtedly), 显然 (obviously), 归根结底 (in the final analysis), 说到底 (when all is said and done).\n\nChinese commentary often uses balanced four-character phrases and 排比 for rhythm: 既要…也要…，既不能…也不能….",
        "新闻 (мэдээ) баримтыг мэдээлдэг; 社论 (редакцийн нийтлэл, сонины өөрийн байр суурь) эсвэл 评论 (тойм) маргадаг. Санал бодлын дохио: 应当 / 必须 (… ёстой), 值得肯定 (үнэлэх ёстой), 不容忽视 (үл тоож болохгүй), 令人担忧 (санаа зовоосон), 无疑 (эргэлзээгүй), 显然 (илэрхий), 归根结底 (эцсийн дүндээ), 说到底 (үнэндээ бол).\n\nХятад тойм ихэвчлэн хэмнэлийн тулд тэнцвэртэй дөрвөн ханзтай хэллэг болон 排比 хэрэглэдэг: 既要…也要…，既不能…也不能… (… ч хэрэгтэй, … ч хэрэгтэй; … ч болохгүй, … ч болохгүй).",
      ),
      T(
        "Reading critically",
        "Шүүмжлэлтэй унших",
        "A C2 reader asks: who is speaking (谁在说), for whom (为谁说), with what evidence (依据是什么), and what is left out (忽略了什么)? Compare how different outlets frame the same event: 媒体立场 (media stance), 舆论 (public opinion), 导向 (guidance, orientation), 标题党 (clickbait headlines).\n\nCritical reading is a skill you already use in Mongolian; at C2 you transfer it to Chinese.",
        "C2 уншигч асууна: хэн ярьж байна (谁在说), хэний төлөө (为谁说), ямар нотолгоотой (依据是什么), юуг орхисон (忽略了什么)? Нэг үйл явдлыг өөр өөр хэвлэл хэрхэн толилуулж буйг харьцуул: 媒体立场 (хэвлэлийн байр суурь), 舆论 (олон нийтийн санаа бодол), 导向 (чиг баримжаа), 标题党 (анхаарал татах гэсэн хуурамч гарчиг).\n\nШүүмжлэлтэй унших нь та монголоор аль хэдийн хэрэглэдэг ур чадвар; C2 түвшинд үүнийгээ хятад хэлэнд шилжүүлнэ.",
      ),
      N("标题党 literally 'the headline party': people who write misleading headlines for clicks.", "标题党 шууд утгаараа «гарчгийн нам»: дарагдах тоо авахын тулд төөрөгдүүлсэн гарчиг бичдэг хүмүүс."),
    ],
    [
      ["社论", "shèlùn", "editorial", "редакцийн нийтлэл"],
      ["评论", "pínglùn", "commentary; to comment", "тойм; сэтгэгдэл"],
      ["不容忽视", "bùróng hūshì", "cannot be ignored", "үл тоож болохгүй"],
      ["归根结底", "guī gēn jié dǐ", "in the final analysis", "эцсийн дүндээ"],
      ["舆论", "yúlùn", "public opinion", "олон нийтийн санаа бодол"],
      ["标题党", "biāotídǎng", "clickbait", "хуурамч гарчиг"],
    ],
    [
      ["空气污染问题不容忽视。", "Kōngqì wūrǎn wèntí bùróng hūshì.", "Агаарын бохирдлын асуудлыг үл тоож болохгүй."],
      ["归根结底，教育才是解决问题的关键。", "Guī gēn jié dǐ, jiàoyù cái shì jiějué wèntí de guānjiàn.", "Эцсийн дүндээ боловсрол л асуудлыг шийдэх түлхүүр."],
      ["这篇文章是典型的标题党。", "Zhè piān wénzhāng shì diǎnxíng de biāotídǎng.", "Энэ нийтлэл бол хуурамч гарчгийн ердийн жишээ."],
    ],
    [
      ["What is a 社论?", "社论 гэж юу вэ?", ["a news report", "an editorial", "an advertisement", "a weather report"], 1],
      ["Which phrase signals opinion, not fact?", "Аль хэллэг баримт биш, санал бодлыг илтгэдэг вэ?", ["据报道", "不容忽视", "昨天下午", "据统计"], 1],
      ["What is 标题党?", "标题党 гэж юу вэ?", ["a political party", "clickbait headlines", "an editor", "a newspaper"], 1],
      ["归根结底 means…", "归根结底 гэдэг нь…", ["at the beginning", "by chance", "in the final analysis", "from the root"], 2],
    ],
  ),
  L(
    "zc2-internet-slang",
    ["Internet language: 内卷, 躺平, 破防", "Интернетийн хэл: 内卷, 躺平, 破防"],
    ["Understand the buzzwords of Chinese social media.", "Хятадын нийгмийн сүлжээний түгээмэл үгсийг ойлгох."],
    25,
    [
      T(
        "Words that describe a generation",
        "Нэг үеийнхнийг тодорхойлох үгс",
        "网络流行语 (internet buzzwords) change fast, but some have entered serious newspapers. 内卷 (involution): endless, pointless competition where everyone works harder but nobody gains. 躺平 (lying flat): refusing to join the rat race, doing the minimum. 打工人 (working person, self-mocking). 破防 (one's defences are broken): being deeply moved or hurt. 凡尔赛 (Versailles): humble-bragging. 摆烂 (letting things rot): giving up on purpose. 社恐 (social anxiety, short for 社交恐惧).\n\nAt C2 you should understand these when reading Weibo or Douyin, but use them carefully: in formal writing put them in quotation marks.",
        "网络流行语 (интернетийн түгээмэл үг) хурдан өөрчлөгддөг ч зарим нь ноцтой сонинд орсон. 内卷 (дотогш эргэх): бүгд илүү их хөдөлмөрлөсөн ч хэн ч ашиг хүртэхгүй төгсгөлгүй, утгагүй өрсөлдөөн. 躺平 (хэвтэх): уралдаанд оролцохоос татгалзаж, хамгийн бага зүйлийг хийх. 打工人 (ажилчин хүн, өөрийгөө шоолсон). 破防 (хамгаалалт нь эвдрэх): гүнзгий сэтгэл хөдлөх эсвэл гомдох. 凡尔赛 (Версаль): даруу мэт дүр эсгэн гайхуулах. 摆烂 (ялзруулах): зориуд бууж өгөх. 社恐 (нийгмийн айдас, 社交恐惧-ийн товчлол).\n\nC2 түвшинд Weibo, Douyin уншихдаа эдгээрийг ойлгох ёстой ч болгоомжтой хэрэглэ: албан бичигт хашилтад хий.",
      ),
      T(
        "Abbreviations and numbers",
        "Товчлол ба тоо",
        "Chinese netizens (网民) use pinyin initials and numbers: yyds (永远的神, 'eternal god' = the GOAT), xswl (笑死我了, 'I'm dying of laughter'), 666 (= 溜, 'awesome, skilful'), 520 (sounds like 我爱你, I love you; 20 May is an unofficial Valentine's Day), 88 (= 拜拜, bye-bye).\n\nMongolian social media has its own slang; comparing the two is a fun topic with Chinese friends.",
        "Хятад интернет хэрэглэгчид (网民) пиньинь эхний үсэг, тоо хэрэглэдэг: yyds (永远的神, «мөнхийн бурхан» = хамгийн шилдэг), xswl (笑死我了, «инээгээд үхэх нь»), 666 (= 溜, «гайхалтай, чадварлаг»), 520 (我爱你 «чамд хайртай»-тай төстэй дуудлагатай; 5-р сарын 20 албан бус Гэгээн Валентины өдөр), 88 (= 拜拜, баяртай).\n\nМонголын нийгмийн сүлжээ өөрийн хар ярианы үгтэй; хоёуланг харьцуулах нь хятад найзуудтайгаа ярих хөгжилтэй сэдэв.",
      ),
      N("Buzzwords age quickly; a word that is cool this year may sound old-fashioned next year.", "Түгээмэл үгс хурдан хуучирдаг; энэ жил загварлаг үг дараа жил хуучинсаг сонсогдож мэднэ."),
    ],
    [
      ["网络流行语", "wǎngluò liúxíngyǔ", "internet buzzword", "интернетийн түгээмэл үг"],
      ["内卷", "nèijuǎn", "involution, pointless competition", "утгагүй өрсөлдөөн"],
      ["躺平", "tǎngpíng", "lying flat, opting out", "хэвтэх, бууж өгөх"],
      ["破防", "pòfáng", "to be deeply moved or hurt", "сэтгэл догдлох"],
      ["凡尔赛", "Fán'ěrsài", "humble-bragging", "даруу мэт гайхуулах"],
      ["网民", "wǎngmín", "netizen", "интернет хэрэглэгч"],
    ],
    [
      ["现在的年轻人压力大，很多人说自己想躺平。", "Xiànzài de niánqīngrén yālì dà, hěn duō rén shuō zìjǐ xiǎng tǎngpíng.", "Өнөөгийн залуучууд их дарамттай, олон хүн «хэвтмээр байна» гэдэг."],
      ["这部电影的结尾让我瞬间破防了。", "Zhè bù diànyǐng de jiéwěi ràng wǒ shùnjiān pòfáng le.", "Энэ киноны төгсгөл намайг агшин зуурт уяруулав."],
      ["教育内卷已经成为一个社会问题。", "Jiàoyù nèijuǎn yǐjīng chéngwéi yí ge shèhuì wèntí.", "Боловсролын утгагүй өрсөлдөөн нийгмийн асуудал болжээ."],
    ],
    [
      ["What does 躺平 describe?", "躺平 юуг тодорхойлдог вэ?", ["working very hard", "opting out of the rat race", "travelling", "sleeping well"], 1],
      ["What does 520 mean online?", "Интернетэд 520 юу гэсэн утгатай вэ?", ["goodbye", "I love you", "awesome", "laughing"], 1],
      ["凡尔赛 refers to…", "凡尔赛 юуг хэлдэг вэ?", ["French history", "a palace tour", "humble-bragging", "luxury shopping"], 2],
      ["How should you use buzzwords in formal writing?", "Албан бичигт түгээмэл үгийг хэрхэн хэрэглэх вэ?", ["freely", "never explain them", "only in titles", "in quotation marks, carefully"], 3],
    ],
  ),
  L(
    "zc2-film-language",
    ["Talking about film and TV", "Кино, телевизийн тухай ярих"],
    ["Vocabulary for genres, acting, directing and criticism.", "Төрөл, жүжиглэлт, найруулга, шүүмжийн үгс."],
    25,
    [
      T(
        "The language of cinema",
        "Киноны хэл",
        "Genres: 剧情片 (drama), 喜剧片 (comedy), 动作片 (action), 纪录片 (documentary), 动画片 (animation), 武侠片 (martial-arts film), 历史剧 (historical drama). People: 导演 (director), 编剧 (screenwriter), 主演 (lead actor), 配角 (supporting role), 观众 (audience). Craft: 剧本 (script), 镜头 (shot, camera), 配乐 (soundtrack), 特效 (special effects), 剪辑 (editing), 情节 (plot), 结局 (ending).\n\nEvaluation: 演技精湛 (superb acting), 剧情拖沓 (the plot drags), 节奏紧凑 (tight pacing), 画面唯美 (beautiful visuals), 引人入胜 (captivating), 烂片 (a bad film, colloquial), 口碑 (word of mouth, reputation), 票房 (box office).",
        "Төрөл: 剧情片 (драм), 喜剧片 (инээдмийн), 动作片 (тулаант), 纪录片 (баримтат), 动画片 (хүүхэлдэйн), 武侠片 (тулааны урлагийн кино), 历史剧 (түүхэн цуврал). Хүмүүс: 导演 (найруулагч), 编剧 (зохиолч), 主演 (гол дүрийн жүжигчин), 配角 (туслах дүр), 观众 (үзэгч). Ур чадвар: 剧本 (зохиол), 镜头 (кадр, камер), 配乐 (хөгжим), 特效 (тусгай эффект), 剪辑 (эвлүүлэг), 情节 (үйл явдал), 结局 (төгсгөл).\n\nҮнэлгээ: 演技精湛 (гайхалтай жүжиглэлт), 剧情拖沓 (үйл явдал сунжирсан), 节奏紧凑 (хэмнэл нягт), 画面唯美 (дүрслэл үзэсгэлэнтэй), 引人入胜 (татагдам), 烂片 (муу кино, ярианы), 口碑 (нэр хүнд, хүмүүсийн яриа), 票房 (кассын орлого).",
      ),
      T(
        "Mongolia on Chinese screens",
        "Хятад дэлгэц дээрх Монгол",
        "Grassland themes are popular in Chinese film and TV. 狼图腾 (Wolf Totem, 2015), filmed in Inner Mongolia, sparked debate about ecology and nomadic culture. Chinese historical dramas often portray the Yuan dynasty and Mongol khans; viewers in Mongolia sometimes criticise inaccuracies in costume or history (服装和历史细节不够准确).\n\nTalking about these works lets you combine film vocabulary with cultural commentary.",
        "Тал нутгийн сэдэв хятад кино, телевизэд алдартай. Өвөр Монголд зураг авалтаа хийсэн 狼图腾 («Чонын сүлд», 2015) экологи, нүүдлийн соёлын тухай маргаан дэгдээсэн. Хятад түүхэн цувралууд Юань гүрэн, монгол хаадыг ихэвчлэн дүрсэлдэг; Монголын үзэгчид заримдаа хувцас, түүхийн алдааг шүүмжилдэг (服装和历史细节不够准确).\n\nЭдгээр бүтээлийн тухай ярих нь киноны үгсийг соёлын тоймтой хослуулах боломж олгоно.",
      ),
      N("口碑 is decisive in China: a film with poor 口碑 on Douban (豆瓣) can fail at the 票房 within days.", "Хятадад 口碑 шийдвэрлэх үүрэгтэй: Douban (豆瓣) дээр нэр хүнд муутай кино хэдхэн хоногт кассын хувьд бүтэлгүйтэж мэднэ."),
    ],
    [
      ["导演", "dǎoyǎn", "director", "найруулагч"],
      ["纪录片", "jìlùpiàn", "documentary", "баримтат кино"],
      ["演技", "yǎnjì", "acting skill", "жүжиглэлт"],
      ["拖沓", "tuōtà", "dragging, sluggish", "сунжирсан"],
      ["引人入胜", "yǐn rén rù shèng", "captivating", "татагдам"],
      ["口碑", "kǒubēi", "reputation, word of mouth", "нэр хүнд"],
      ["票房", "piàofáng", "box office", "кассын орлого"],
    ],
    [
      ["这部纪录片画面唯美，配乐也很动人。", "Zhè bù jìlùpiàn huàmiàn wéiměi, pèiyuè yě hěn dòngrén.", "Энэ баримтат киноны дүрслэл үзэсгэлэнтэй, хөгжим нь ч сэтгэл хөдөлгөм."],
      ["主演的演技精湛，可惜剧情有点拖沓。", "Zhǔyǎn de yǎnjì jīngzhàn, kěxī jùqíng yǒudiǎn tuōtà.", "Гол дүрийн жүжигчний жүжиглэлт гайхалтай, харамсалтай нь үйл явдал арай сунжирсан."],
      ["这部电影口碑很好，票房也不错。", "Zhè bù diànyǐng kǒubēi hěn hǎo, piàofáng yě búcuò.", "Энэ кино нэр хүнд сайтай, кассын орлого ч сайн."],
    ],
    [
      ["What is 票房?", "票房 гэж юу вэ?", ["ticket price", "box office", "cinema seat", "film critic"], 1],
      ["剧情拖沓 means…", "剧情拖沓 гэдэг нь…", ["the plot is exciting", "the plot drags", "the plot is short", "there is no plot"], 1],
      ["Which word means 'director'?", "Аль үг «найруулагч» гэсэн утгатай вэ?", ["编剧", "主演", "导演", "配角"], 2],
      ["What is 口碑?", "口碑 гэж юу вэ?", ["a stone monument", "the soundtrack", "special effects", "word of mouth, reputation"], 3],
    ],
  ),
  L(
    "zc2-advertising",
    ["Slogans and advertising language", "Уриа ба зар сурталчилгааны хэл"],
    ["Analyse the wordplay, rhythm and persuasion of Chinese slogans.", "Хятад уриан дахь үгийн тоглоом, хэмнэл, ятгалгыг задлан шинжлэх."],
    25,
    [
      T(
        "How slogans work",
        "Уриа хэрхэн ажилладаг вэ",
        "Chinese slogans (广告语 / 口号) love rhythm and parallelism: four-character phrases, rhyme and repetition. Wordplay with homophones (谐音) is very common: a tea ad might say 有茶有心 instead of 有茶有新. Famous patterns: …，你值得拥有 (…, you deserve it), 不是所有的…都叫… (not every… can be called…), 只为… (just for…).\n\nNotice the persuasion techniques: 诉诸情感 (appeal to emotion), 权威 (authority), 从众心理 (bandwagon effect: 千万人的选择 'the choice of millions').",
        "Хятад уриа (广告语 / 口号) хэмнэл, зэрэгцүүлэлд дуртай: дөрвөн ханзтай хэллэг, холбоц, давталт. Ижил дуудлагатай үгээр тоглох (谐音) маш түгээмэл: цайны зар 有茶有新-ийн оронд 有茶有心 гэж бичиж болно. Алдартай загварууд: …，你值得拥有 (…, чи үүнийг хүртэх ёстой), 不是所有的…都叫… (бүх … -г … гэж нэрлэдэггүй), 只为… (зөвхөн … төлөө).\n\nЯтгалгын аргуудыг анзаар: 诉诸情感 (сэтгэл хөдлөлд хандах), 权威 (эрх мэдэл, шинжээч), 从众心理 (олныг дагах: 千万人的选择 «сая сая хүний сонголт»).",
      ),
      T(
        "Writing your own slogan",
        "Өөрийн уриа бичих",
        "Try a slogan for a Mongolian product in China. For cashmere: 草原的温暖，穿在身上 (The warmth of the steppe, worn on your body). For a tour: 蓝天之下，自由之旅 (Under the blue sky, a journey of freedom). For airag (马奶酒): 一口草原味 (One sip, the taste of the grassland).\n\nGood slogans are short (8–12 characters), concrete and rhythmic. Read them aloud and listen to the tones.",
        "Хятадад монгол бүтээгдэхүүний уриа бичиж үзээрэй. Ноолуурт: 草原的温暖，穿在身上 (Тал нутгийн дулааныг биедээ өмс). Аялалд: 蓝天之下，自由之旅 (Хөх тэнгэр дор, эрх чөлөөний аялал). Айрагт (马奶酒): 一口草原味 (Нэг балгахад тал нутгийн амт).\n\nСайн уриа богино (8–12 ханз), тодорхой, хэмнэлтэй. Чангаар уншиж, аялгуугаа сонс.",
      ),
      N("谐音 (homophone puns) also explain many Chinese customs: 鱼 yú sounds like 余 (surplus), so fish is eaten at New Year.", "谐音 (ижил дуудлагатай үгийн тоглоом) олон хятад заншлыг тайлбарладаг: 鱼 yú нь 余 (илүүдэл)-тэй адил дуудлагатай тул шинэ жилээр загас иддэг."),
    ],
    [
      ["广告语", "guǎnggàoyǔ", "advertising slogan", "зар сурталчилгааны уриа"],
      ["口号", "kǒuhào", "slogan", "уриа"],
      ["谐音", "xiéyīn", "homophone, pun", "ижил дуудлагатай үг"],
      ["拥有", "yōngyǒu", "to possess, to have", "эзэмших"],
      ["诉诸情感", "sùzhū qínggǎn", "appeal to emotion", "сэтгэл хөдлөлд хандах"],
      ["从众心理", "cóngzhòng xīnlǐ", "herd mentality", "олныг дагах сэтгэлгээ"],
    ],
    [
      ["这个广告利用了谐音，让人印象深刻。", "Zhège guǎnggào lìyòng le xiéyīn, ràng rén yìnxiàng shēnkè.", "Энэ зар ижил дуудлагатай үгээр тоглож, хүмүүст гүн сэтгэгдэл үлдээв."],
      ["草原的温暖，穿在身上。", "Cǎoyuán de wēnnuǎn, chuān zài shēnshang.", "Тал нутгийн дулааныг биедээ өмс."],
      ["“千万人的选择”利用了从众心理。", "“Qiān wàn rén de xuǎnzé” lìyòng le cóngzhòng xīnlǐ.", "«Сая сая хүний сонголт» нь олныг дагах сэтгэлгээг ашигласан."],
    ],
    [
      ["What is 谐音?", "谐音 гэж юу вэ?", ["a rhyme scheme", "a homophone pun", "a jingle", "a logo"], 1],
      ["Why is fish eaten at Chinese New Year?", "Хятад шинэ жилээр яагаад загас иддэг вэ?", ["It's cheap.", "鱼 sounds like 余 (surplus).", "It's red.", "Fish is lucky in Mongolia."], 1],
      ["Which technique does 千万人的选择 use?", "千万人的选择 ямар аргыг ашигладаг вэ?", ["authority", "humour", "herd mentality", "fear"], 2],
      ["What makes a good slogan?", "Сайн уриа ямар байх вэ?", ["long and detailed", "full of numbers", "written in English", "short, concrete, rhythmic"], 3],
    ],
  ),
  L(
    "zc2-reading-involution-debate",
    ["Reading: 'involution' and 'lying flat'", "Уншлага: «内卷» ба «躺平»"],
    ["Read a commentary on young people, work and meaning.", "Залуучууд, ажил, амьдралын утгын тухай тойм унших."],
    30,
    [
      T(
        "The commentary",
        "Тойм",
        "从“内卷”到“躺平”：年轻人在想什么？\n\n近年来，“内卷”和“躺平”成为中国网络上最热门的词语。前者描述的是一种无休止的竞争：大家越来越努力，回报却越来越少；后者则是对这种竞争的消极回应——既然拼不赢，不如不拼。\n有评论认为，“躺平”是年轻人缺乏奋斗精神的表现，令人担忧。然而，这种看法未免过于简单。说到底，“躺平”与其说是懒惰，不如说是一种无声的抗议：抗议过长的工作时间，抗议房价过高，抗议单一的成功标准。\n值得注意的是，这些词语也传到了蒙古国的年轻人中间。乌兰巴托的一位大学生说：“我们这里也有同样的感觉，只是没有这么好的词来形容。”\n归根结底，社会需要的不是批评年轻人，而是倾听他们的声音，为他们创造更公平的环境。",
        "Орчуулга: «“Утгагүй өрсөлдөөн”-өөс “хэвтэх” хүртэл: залуучууд юу бодож байна? Сүүлийн жилүүдэд «内卷», «躺平» хятад интернетийн хамгийн халуун үгс болов. Эхнийх нь төгсгөлгүй өрсөлдөөнийг тодорхойлдог: бүгд улам бүр хичээх ч өгөөж нь улам багасна; сүүлийнх нь энэ өрсөлдөөнд үзүүлсэн идэвхгүй хариу — ялж чадахгүй юм бол тэмцэхгүй байсан нь дээр. Зарим тоймд «躺平» бол залуучуудын тэмцэх эрмэлзэл дутмагийн илрэл, санаа зовоосон зүйл гэж үздэг. Гэвч энэ үзэл бодол хэт энгийн байх шиг. Үнэндээ «躺平» залхуурал гэхээсээ илүү нэг төрлийн дуугүй эсэргүүцэл юм: хэт урт ажлын цаг, хэт өндөр орон сууцны үнэ, амжилтын нэг хэвшмэл шалгуурыг эсэргүүцсэн. Анхаарал татах зүйл нь эдгээр үг Монголын залуучуудын дунд ч түгсэн. Улаанбаатарын нэгэн оюутан: «Бидэнд ч ийм мэдрэмж бий, зөвхөн үүнийг тодорхойлох ийм сайхан үг байхгүй л байсан» гэв. Эцсийн дүндээ нийгэмд хэрэгтэй нь залуучуудыг шүүмжлэх биш, тэдний дуу хоолойг сонсож, илүү шударга орчин бүрдүүлэх юм.»",
      ),
      T(
        "Language and stance",
        "Хэл ба байр суурь",
        "The writer's stance is clear: sympathetic to young people. Find the techniques: a question in the title, definitions (前者…后者…), presenting the opposite view (有评论认为…令人担忧), rejecting it politely (然而，这种看法未免过于简单), reframing (与其说…不如说…), 排比 (抗议…抗议…抗议…), a local quote, and a strong conclusion (归根结底…不是…而是…).\n\n未免 means 'rather, a bit too' and softens criticism: 未免过于简单 (rather too simple).",
        "Зохиогчийн байр суурь тодорхой: залуучуудыг өрөвдсөн. Аргуудыг ол: гарчиг дахь асуулт, тодорхойлолт (前者…后者… — эхнийх нь… сүүлийнх нь…), эсрэг үзэл бодлыг танилцуулах (有评论认为…令人担忧), түүнийг эелдэгээр няцаах (然而，这种看法未免过于简单), дахин тодорхойлох (与其说…不如说…), 排比 (抗议…抗议…抗议…), орон нутгийн ишлэл, хүчтэй дүгнэлт (归根结底…不是…而是…).\n\n未免 «арай, хэтэрхий» гэсэн утгатай, шүүмжлэлийг зөөлрүүлнэ: 未免过于简单 (арай хэт энгийн).",
      ),
      N("前者 / 后者 (the former / the latter) are essential for comparing two ideas in formal writing.", "前者 / 后者 (эхнийх / сүүлийнх) нь албан бичигт хоёр санааг харьцуулахад зайлшгүй хэрэгтэй."),
    ],
    [
      ["前者 / 后者", "qiánzhě / hòuzhě", "the former / the latter", "эхнийх / сүүлийнх"],
      ["无休止", "wú xiūzhǐ", "endless", "төгсгөлгүй"],
      ["消极", "xiāojí", "passive, negative", "идэвхгүй, сөрөг"],
      ["未免", "wèimiǎn", "rather, a bit too", "арай, хэтэрхий"],
      ["抗议", "kàngyì", "to protest", "эсэргүүцэх"],
      ["倾听", "qīngtīng", "to listen attentively", "анхааралтай сонсох"],
    ],
    [
      ["前者描述竞争，后者描述放弃。", "Qiánzhě miáoshù jìngzhēng, hòuzhě miáoshù fàngqì.", "Эхнийх нь өрсөлдөөнийг, сүүлийнх нь бууж өгөхийг тодорхойлдог."],
      ["这种看法未免过于简单。", "Zhè zhǒng kànfǎ wèimiǎn guòyú jiǎndān.", "Энэ үзэл бодол арай хэт энгийн байх шиг."],
      ["社会需要倾听年轻人的声音。", "Shèhuì xūyào qīngtīng niánqīngrén de shēngyīn.", "Нийгэм залуучуудын дуу хоолойг анхааралтай сонсох хэрэгтэй."],
    ],
    [
      ["What is the writer's stance?", "Зохиогчийн байр суурь юу вэ?", ["Young people are lazy.", "Sympathetic to young people.", "Neutral, no opinion.", "Against social media."], 1],
      ["How does the writer reframe 躺平?", "Зохиогч 躺平-г хэрхэн дахин тодорхойлсон бэ?", ["as laziness", "as a silent protest", "as a fashion", "as a sport"], 1],
      ["What does the Ulaanbaatar student say?", "Улаанбаатарын оюутан юу гэсэн бэ?", ["Mongolia has no such problem.", "They feel the same but lacked a word for it.", "They prefer to work harder.", "They don't use the internet."], 1],
      ["未免过于简单 means…", "未免过于简单 гэдэг нь…", ["very clever", "absolutely right", "simple and good", "rather too simple"], 3],
    ],
  ),
];

export const chineseC2Part2: Module[] = [
  mod(3, "academic-chinese", bi("Academic Chinese", "Эрдэм шинжилгээний хятад хэл"), bi("Paper structure, hedging, citation, writing an abstract, and a thesis defence on Mongolian loanwords.", "Өгүүллийн бүтэц, болгоомжлол, иш татах, хураангуй бичих, монгол зээлдэц үгийн тухай дипломын ажлын хамгаалалт."), m3),
  mod(4, "media-and-internet-language", bi("Media and internet language", "Хэвлэл мэдээлэл ба интернетийн хэл"), bi("Editorials, internet buzzwords, film and TV, slogans, and a commentary on 'involution' and 'lying flat'.", "Редакцийн нийтлэл, интернетийн түгээмэл үг, кино ба телевиз, уриа, «内卷», «躺平»-ийн тухай тойм."), m4),
];
