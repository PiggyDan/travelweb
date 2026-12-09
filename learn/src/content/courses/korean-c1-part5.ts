import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Korean — C1 (Advanced, about TOPIK II level 5), modules 7–8, for Mongolian speakers. DRAFT until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide.
   Poems quoted (Hwang Jini, Kim Sowol 1925, Yun Dongju 1941) are in the public domain. */

/* ───────────── Module 7: Literature ───────────── */

const m7 = [
  L(
    "kc1-sijo",
    ["Sijo: Korea's three-line poem", "Сижо: Солонгосын гурван мөрт шүлэг"],
    ["Read a classical sijo by Hwang Jini and learn its structure.", "Хван Жинийн сонгодог сижо уншиж, бүтцийг нь сурах."],
    25,
    [
      T(
        "The form",
        "Хэлбэр",
        "시조 (sijo) is a Korean poem of three lines, popular from the 14th century. Each line has about 14–16 syllables in four groups. The first line sets the scene, the second develops it, and the third begins with a twist: its first group is always exactly three syllables.\n\nA famous sijo by the 16th-century poet 황진이 (Hwang Jini):\n청산리 벽계수야 수이 감을 자랑 마라\n일도창해하면 다시 오기 어려우니\n명월이 만공산하니 쉬어 간들 어떠리\n\n“Blue stream in the green hills, do not boast of flowing away so fast. / Once you reach the wide sea, it is hard to come back. / The bright moon fills the empty hills — why not rest a while?”",
        "시조 (сижо) бол XIV зуунаас дэлгэрсэн гурван мөрт солонгос шүлэг. Мөр бүр дөрвөн хэсэгт хуваагдсан 14–16 орчим үетэй. Эхний мөр нөхцөлийг тавьж, хоёр дахь нь хөгжүүлж, гурав дахь нь эргэлтээр эхэлнэ: түүний эхний хэсэг үргэлж яг гурван үетэй.\n\nXVI зууны яруу найрагч 황진이 (Хван Жини)-ийн алдартай сижо:\n청산리 벽계수야 수이 감을 자랑 마라\n일도창해하면 다시 오기 어려우니\n명월이 만공산하니 쉬어 간들 어떠리\n\n«Ногоон уулын цэнхэр горхи минь, хурдан урсахаараа бүү сайрх. / Өргөн далайд нэгэнт хүрвэл эргэж ирэхэд бэрх. / Тод сар хоосон уулсыг дүүргэжээ — жаахан амраад явбал яадаг юм?»",
      ),
      T(
        "Double meaning",
        "Давхар утга",
        "The poem plays on words. 벽계수 (blue stream) was also the pen name of a nobleman who boasted he could resist Hwang Jini; 명월 (bright moon) was Hwang Jini's own professional name. So the poem also says: “Lord Byeokgyesu, don't rush past — life is short, why not stay with Myeongwol?”\n\nThe language mixes Sino-Korean (청산, 창해, 만공산) with native endings: -야 (calling), 마라 (do not), -니 (because), -ㄴ들 어떠리 (what harm if…?). The last is an old rhetorical question = 쉬어 간다고 해서 어떻겠느냐.",
        "Шүлэг үгээр тоглодог. 벽계수 (цэнхэр горхи) нь Хван Жинид татагдахгүй гэж сайрхсан нэгэн язгууртны нэр байжээ; 명월 (тод сар) бол Хван Жинийн өөрийн уран бүтээлийн нэр. Тиймээс шүлэг «Бёккесү ноён, яаран бүү өнгөр — амьдрал богино, Мёнволтой хамт байгаад явбал яадаг вэ?» гэсэн утгыг ч агуулна.\n\nХэл нь ханз гаралтай үг (청산, 창해, 만공산)-ийг уугуул нөхцөлтэй хольдог: -야 (дуудах), 마라 (бүү), -니 (тул), -ㄴ들 어떠리 (…бол яадаг юм). Сүүлийнх нь эртний уран асуулт = 쉬어 간다고 해서 어떻겠느냐.",
      ),
      N("Mongolian poetry has its own short forms (e.g. дөрвөн мөрт шүлэг with head rhyme). Sijo rhythm is based on syllable count, not rhyme.", "Монгол яруу найраг өөрийн богино хэлбэртэй (толгой холбоцтой дөрвөн мөрт шүлэг гэх мэт). Сижогийн хэмнэл холбоц биш, үеийн тоонд суурилдаг."),
    ],
    [
      ["시조", "щиджо", "sijo (three-line poem)", "сижо, гурван мөрт шүлэг"],
      ["청산", "чхонсан", "green mountains", "ногоон уул"],
      ["벽계수", "пёккесу", "clear blue stream", "цэнхэр горхи"],
      ["창해", "чханхэ", "the wide sea", "өргөн далай"],
      ["명월", "мёнволь", "bright moon", "тод сар"],
      ["자랑", "чаран", "boasting, pride", "сайрхал, бахархал"],
    ],
    [
      ["청산리 벽계수야 수이 감을 자랑 마라.", "чхонсанни пёккесуя суи камыль чаран мара", "Ногоон уулын цэнхэр горхи минь, хурдан урсахаараа бүү сайрх."],
      ["명월이 만공산하니 쉬어 간들 어떠리.", "мёнвори манъгонсанхани шуио канъдыль оттори", "Тод сар хоосон уулсыг дүүргэжээ, амраад явбал яадаг юм."],
      ["시조의 셋째 줄 첫 부분은 세 음절이다.", "щиджое сетчэ чуль чхот пубунын се ымчжорида", "Сижогийн гурав дахь мөрийн эхний хэсэг гурван үетэй."],
    ],
    [
      ["How many lines does a sijo have?", "Сижо хэдэн мөртэй вэ?", ["two", "three", "four", "eight"], 1],
      ["The first group of the third line always has…", "Гурав дахь мөрийн эхний хэсэг үргэлж…", ["one syllable", "three syllables", "seven syllables", "a rhyme"], 1],
      ["명월 is also…", "명월 нь бас…", ["Hwang Jini's professional name", "a king's name", "a river in Mongolia", "a modern singer"], 0],
      ["쉬어 간들 어떠리 means…", "쉬어 간들 어떠리 гэдэг нь…", ["Don't rest.", "What harm if you rest a while?", "You rested too long.", "Where will you rest?"], 1],
    ],
  ),
  L(
    "kc1-literary-endings",
    ["Old and literary endings: -노라, -도다, -(으)리라, -(으)랴", "Эртний, уран зохиолын нөхцөл: -노라, -도다, -(으)리라, -(으)랴"],
    ["Recognise the endings of poems, proverbs, speeches and historical dramas.", "Шүлэг, зүйр үг, илтгэл, түүхэн киноны нөхцөлийг таних."],
    25,
    [
      T(
        "Declaratives and exclamations",
        "Хүүрнэх ба анхаарал татах нөхцөл",
        "• -노라 = I (solemnly) declare: 나는 이 나라를 지키겠노라 (I shall defend this country). Common in declarations and historical dramas.\n• -도다 / -로다 = exclamation of wonder: 아름답도다! 장하도다! 이것이 진정한 자유로다.\n• -(으)리라 = will surely, firm intention or prediction: 반드시 돌아오리라 (I will surely return). 봄은 다시 오리라.\n• -(으)ㄹ지어다 = let it be, you shall: 너희는 서로 사랑할지어다.\nYou will meet these in 사극 (historical dramas), the Bible, national documents and modern writers imitating an old style.",
        "• -노라 = (ёслол төгөлдөр) тунхаглах: 나는 이 나라를 지키겠노라 (Би энэ улсыг хамгаална). Тунхаглал, түүхэн кинонд түгээмэл.\n• -도다 / -로다 = гайхсан анхаарал: 아름답도다! 장하도다! 이것이 진정한 자유로다 (Энэ бол жинхэнэ эрх чөлөө юм!).\n• -(으)리라 = заавал …на, хатуу зорилго, таамаг: 반드시 돌아오리라 (Би заавал эргэн ирнэ). 봄은 다시 오리라.\n• -(으)ㄹ지어다 = …болтугай, …ёстой: 너희는 서로 사랑할지어다.\nЭдгээрийг 사극 (түүхэн жүжиг), Библи, үндэсний баримт бичиг, хуучин хэв маягийг дуурайсан орчин үеийн зохиолчдоос олно.",
      ),
      T(
        "Rhetorical questions",
        "Уран асуулт",
        "• -(으)랴 = how could…? (expects “no”): 이 기쁨을 어찌 말로 다 하랴 (How could I express this joy in words?).\n• -(으)ㄴ들 = even if (with a rhetorical question): 후회한들 무슨 소용이 있으랴 (Even if you regret it, what use is it?).\n• -(으)리오 = old “how could”: 누가 알리오.\n• Proverbs keep old forms: 아니 땐 굴뚝에 연기 나랴 (Would smoke rise from a chimney with no fire? = no smoke without fire).",
        "• -(으)랴 = яаж …х билээ? («үгүй» гэсэн хариу хүлээнэ): 이 기쁨을 어찌 말로 다 하랴 (Энэ баяр баясгаланг яаж үгээр илэрхийлэх билээ).\n• -(으)ㄴ들 = …ч гэсэн (уран асуулттай): 후회한들 무슨 소용이 있으랴 (Харамсаад ч ямар нэмэр билээ).\n• -(으)리오 = эртний «яаж…»: 누가 알리오 (Хэн мэдэх билээ).\n• Зүйр үгс хуучин хэлбэрээ хадгалдаг: 아니 땐 굴뚝에 연기 나랴 (Гал түлээгүй яндангаас утаа гарах уу? = Гал байхгүй бол утаа гарахгүй).",
      ),
      N("You only need to recognise these. Using -노라 in a chat would sound like a king in a drama — funny, not natural.", "Эдгээрийг таньж мэдэхэд л хангалттай. Чатад -노라 хэрэглэвэл кинон дахь хаан шиг инээдтэй сонсогдоно."),
    ],
    [
      ["장하다", "чанхада", "to be admirable, splendid", "гайхамшигтай, бахдам"],
      ["진정한", "чинджонхан", "true, genuine", "жинхэнэ"],
      ["어찌", "оччи", "how (literary)", "яаж (уран)"],
      ["소용", "соён", "use, point", "нэмэр, ашиг"],
      ["굴뚝", "культтук", "chimney", "яндан"],
      ["사극", "сагык", "historical drama", "түүхэн жүжиг"],
    ],
    [
      ["나는 반드시 돌아오리라.", "нанын пандыши тораорира", "Би заавал эргэн ирнэ."],
      ["이 기쁨을 어찌 말로 다 하랴.", "и киппымыль оччи мальло та харя", "Энэ баяр баясгаланг яаж үгээр илэрхийлэх билээ."],
      ["후회한들 무슨 소용이 있으랴.", "хухвехандыль мусын соёни иссырья", "Харамсаад ч ямар нэмэр билээ."],
      ["아니 땐 굴뚝에 연기 나랴.", "ани ттэн культтуге ёнги нарья", "Гал түлээгүй яндангаас утаа гарах уу."],
    ],
    [
      ["Which ending is a solemn declaration?", "Аль нөхцөл ёслол төгөлдөр тунхаглал вэ?", ["-노라", "-니?", "-지요", "-네요"], 0],
      ["아름답도다 expresses…", "아름답도다 юуг илэрхийлэх вэ?", ["a question", "exclamation of wonder", "a command", "doubt"], 1],
      ["어찌 말로 다 하랴 expects the answer…", "어찌 말로 다 하랴 ямар хариу хүлээдэг вэ?", ["yes, easily", "no, it is impossible", "tomorrow", "it is a request"], 1],
      ["Where are these endings common today?", "Эдгээр нөхцөл өнөөдөр хаана түгээмэл вэ?", ["text messages to friends", "historical dramas and proverbs", "shopping apps", "weather forecasts"], 1],
    ],
  ),
  L(
    "kc1-kim-sowol",
    ["Kim Sowol: Azaleas", "Ким Сово: Азалиа цэцэг"],
    ["Read Korea's most beloved poem and its art of sorrow.", "Солонгосын хамгийн хайртай шүлэг, түүний гунигийн урлагийг унших."],
    30,
    [
      T(
        "The poem (1925)",
        "Шүлэг (1925)",
        "진달래꽃 — 김소월\n\n나 보기가 역겨워\n가실 때에는\n말없이 고이 보내 드리우리다\n\n영변에 약산\n진달래꽃\n아름 따다 가실 길에 뿌리우리다\n\n가시는 걸음걸음\n놓인 그 꽃을\n사뿐히 즈려밟고 가시옵소서\n\n나 보기가 역겨워\n가실 때에는\n죽어도 아니 눈물 흘리우리다",
        "Азалиа цэцэг — Ким Сово (орчуулга)\n\nНамайг харахаас залхаж\nЯвах болохдоо тань\nДуугүй, зөөлөн үдэж өгье\n\nЁнбёны Яксан уулын\nАзалиа цэцгийг\nТэвэр дүүрэн түүж явах замд тань цацъя\n\nАлхам алхмын тань доор\nДэвссэн тэр цэцгийг\nЗөөлөн гишгэн явагтун\n\nНамайг харахаас залхаж\nЯвах болохдоо тань\nҮхсэн ч нулимс унагаахгүй",
      ),
      T(
        "Why Koreans love it",
        "Солонгосчууд яагаад хайрладаг вэ",
        "김소월 (1902–1934) wrote in the rhythm of folk songs (민요조), three short lines per stanza. The speaker is abandoned, yet promises to see the lover off with flowers and no tears. This restrained sorrow is called 한 (恨): deep grief held quietly inside, often seen as a key Korean emotion.\n\nNotice the language: 드리우리다 / 뿌리우리다 / 흘리우리다 are old humble future forms (“I shall…”); 가시옵소서 is an archaic, very respectful command (“please go”). The famous last line 죽어도 아니 눈물 흘리우리다 can be read two ways: a firm promise, or the opposite — words of someone who is already crying.",
        "김소월 (1902–1934) ардын дууны хэмнэлээр (민요조) бадаг бүрийг гурван богино мөрөөр бичжээ. Уянгын баатар хаягдсан ч хайртаа цэцгээр, нулимсгүй үдэхээ амладаг. Энэ тэвчсэн гунигийг 한 (恨) гэдэг: дотроо чимээгүй тээсэн гүн гуниг, солонгосын онцлог сэтгэл хөдлөл гэж үздэг.\n\nХэлийг анзаар: 드리우리다 / 뿌리우리다 / 흘리우리다 нь эртний даруу ирээдүйн хэлбэр («…ье, …на»); 가시옵소서 бол эртний, маш хүндэтгэлтэй тушаал («явагтун»). Алдарт сүүлчийн мөр 죽어도 아니 눈물 흘리우리다-г хоёр янзаар уншиж болно: хатуу амлалт, эсвэл эсрэгээрээ аль хэдийн уйлж буй хүний үг.",
      ),
      N("Mongolian has its own word for a sorrow carried inside: «шаналал», «сэтгэлийн шарх». Compare how a Mongolian folk song of parting (e.g. on a lover leaving) expresses grief.", "Монголд дотроо тээдэг гунигийг «шаналал», «сэтгэлийн шарх» гэдэг. Салах тухай монгол ардын дуу гунигийг хэрхэн илэрхийлдэгтэй харьцуулаарай."),
    ],
    [
      ["진달래꽃", "чиндаллэккот", "azalea", "азалиа цэцэг"],
      ["역겹다", "ёккёптта", "to be disgusted, sick of", "жигшин зэвүүцэх"],
      ["고이", "кои", "gently, carefully", "зөөлөн, нандигнан"],
      ["뿌리다", "ппурида", "to scatter, to sprinkle", "цацах"],
      ["사뿐히", "саппуни", "lightly, softly (steps)", "зөөлөн (алхам)"],
      ["한", "хан", "han, deep inner sorrow", "шаналал, дотоод гуниг"],
    ],
    [
      ["말없이 고이 보내 드리우리다.", "марыбщи кои понэ тыриурида", "Дуугүй, зөөлөн үдэж өгье."],
      ["사뿐히 즈려밟고 가시옵소서.", "саппуни чырёбалькко кашиопсосо", "Зөөлөн гишгэн явагтун."],
      ["죽어도 아니 눈물 흘리우리다.", "чугодо ани нунмуль хыллиурида", "Үхсэн ч нулимс унагаахгүй."],
    ],
    [
      ["What does the speaker promise to do when the lover leaves?", "Хайрт нь явахад уянгын баатар юу хийхээ амладаг вэ?", ["chase them", "scatter azaleas on their path", "call the police", "leave first"], 1],
      ["What is 한 (恨)?", "한 (恨) гэж юу вэ?", ["loud anger", "deep sorrow held quietly inside", "happiness", "a type of flower"], 1],
      ["가시옵소서 is…", "가시옵소서 бол…", ["a casual question", "an archaic, very respectful command", "a past tense", "a noun"], 1],
      ["The last line can be read as…", "Сүүлчийн мөрийг юу гэж уншиж болох вэ?", ["only a joke", "a firm promise, or hidden tears", "a weather report", "an invitation"], 1],
    ],
  ),
  L(
    "kc1-yun-dongju",
    ["Yun Dongju: Prologue (서시)", "Юн Дунжү: Өмнөх үг (서시)"],
    ["Read the poem of a young poet who died in prison in 1945.", "1945 онд шоронд нас барсан залуу яруу найрагчийн шүлгийг унших."],
    30,
    [
      T(
        "The poem (1941)",
        "Шүлэг (1941)",
        "서시 — 윤동주\n\n죽는 날까지 하늘을 우러러\n한 점 부끄럼이 없기를,\n잎새에 이는 바람에도\n나는 괴로워했다.\n별을 노래하는 마음으로\n모든 죽어 가는 것을 사랑해야지\n그리고 나한테 주어진 길을\n걸어가야겠다.\n\n오늘 밤에도 별이 바람에 스치운다.",
        "Өмнөх үг — Юн Дунжү (орчуулга)\n\nҮхэх өдрөө хүртэл тэнгэр өөд харахад\nНэг ч ичгүүргүй байхыг хүсэн,\nНавчис дээр сэвэлзэх салхинаас ч\nБи шаналан зовсон.\nОдыг дуулах сэтгэлээр\nҮхэж буй бүхнийг хайрлах ёстой\nБас надад заяасан замаар\nАлхах болно.\n\nӨнөө шөнө ч од салхинд илбэгдэнэ.",
      ),
      T(
        "The poet and the grammar",
        "Яруу найрагч ба дүрэм",
        "윤동주 (1917–1945) wrote in Korean when Japanese colonial rule tried to ban it. He was arrested as a student in Japan and died in Fukuoka prison at 27, months before liberation. His collection 하늘과 바람과 별과 시 (Sky, Wind, Stars and Poems) was published after his death. Today his poems are taught in every Korean school.\n\nGrammar to notice:\n• -기를 at the end of a line = a wish or prayer (“may there be…”): 부끄럼이 없기를.\n• -아/어야지 = self-resolution (“I must…”): 사랑해야지.\n• -아/어야겠다 = decision (“I will have to…”): 걸어가야겠다.\n• 스치운다 = an old poetic form of 스친다 (brushes past).",
        "윤동주 (1917–1945) Японы колоничлол солонгос хэлийг хориглохыг оролдож байх үед солонгосоор бичжээ. Японд оюутан байхдаа баривчлагдаж, чөлөөлөгдөхөөс хэдхэн сарын өмнө 27 настайдаа Фукуокагийн шоронд нас баржээ. Түүний 하늘과 바람과 별과 시 (Тэнгэр, салхи, од ба шүлэг) түүвэр нас барсны дараа хэвлэгдсэн. Өнөөдөр түүний шүлгийг Солонгосын сургууль бүрт заадаг.\n\nАнзаарах дүрэм:\n• Мөрийн төгсгөлийн -기를 = хүсэл, залбирал («…болох болтугай»): 부끄럼이 없기를.\n• -아/어야지 = өөртөө шийдэх («…ёстой»): 사랑해야지.\n• -아/어야겠다 = шийдвэр («…хэрэгтэй болно»): 걸어가야겠다.\n• 스치운다 = 스친다-ийн эртний яруу найргийн хэлбэр (илбэн өнгөрөх).",
      ),
      N("Many Mongolian readers find a parallel with poets who wrote under censorship in the 20th century: keeping one's own language and conscience was itself an act of courage.", "Олон монгол уншигч XX зуунд цензурын дор бичсэн яруу найрагчидтай зүйрлэдэг: өөрийн хэл, ухамсраа хадгалах нь өөрөө зоригтой үйлс байсан."),
    ],
    [
      ["우러르다", "уророда", "to look up to (the sky), to revere", "өөд харах, хүндлэх"],
      ["부끄럼", "пуккыром", "shame", "ичгүүр"],
      ["잎새", "ипсэ", "leaf (poetic)", "навч (яруу)"],
      ["괴로워하다", "кверовохада", "to suffer, to be troubled", "шаналах, зовох"],
      ["스치다", "сычхида", "to brush past", "илбэн өнгөрөх"],
      ["식민지", "щингминджи", "colony", "колони"],
    ],
    [
      ["죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를.", "чуннын налькаджи ханырыль уроро хан чом пуккыроми опкирыль", "Үхэх өдрөө хүртэл тэнгэр өөд харахад нэг ч ичгүүргүй байхыг хүсье."],
      ["모든 죽어 가는 것을 사랑해야지.", "модын чуго канын косыль саранхэяджи", "Үхэж буй бүхнийг хайрлах ёстой."],
      ["나한테 주어진 길을 걸어가야겠다.", "нахантхе чуоджин кирыль корогаяготта", "Надад заяасан замаар алхах болно."],
    ],
    [
      ["Where and when did Yun Dongju die?", "Юн Дунжү хаана, хэзээ нас барсан бэ?", ["Seoul, 1960", "Fukuoka prison, 1945", "Busan, 1950", "Tokyo, 1919"], 1],
      ["-기를 at the end of a line expresses…", "Мөрийн төгсгөлийн -기를 юуг илэрхийлэх вэ?", ["a wish or prayer", "a past fact", "a command to others", "a question"], 0],
      ["사랑해야지 expresses…", "사랑해야지 юуг илэрхийлэх вэ?", ["self-resolution", "a guess", "regret", "a complaint"], 0],
      ["What makes the poet's writing courageous?", "Яруу найрагчийн бүтээлийг юу зоригтой болгодог вэ?", ["He wrote in Korean under colonial rule.", "He wrote in English.", "He was a king.", "He wrote only songs."], 0],
    ],
  ),
  L(
    "kc1-reading-chunhyang",
    ["Reading: The Tale of Chunhyang", "Уншлага: Чүнхяны домог"],
    ["Read a retelling of Korea's most famous classical love story.", "Солонгосын хамгийн алдартай сонгодог хайрын түүхийн дахин өгүүлэмжийг унших."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "조선 시대 전라도 남원에 춘향이라는 아름다운 여인이 살았다. 춘향은 기생의 딸이었으나 행실이 바르고 학식이 깊었다. 어느 단오날, 그네를 타는 춘향을 본 사또의 아들 이몽룡은 한눈에 반하고 말았다. 두 사람은 신분의 차이에도 불구하고 몰래 혼인을 약속했다.\n\n그러나 몽룡은 아버지를 따라 한양으로 떠나야 했다. 새로 부임한 변학도는 춘향에게 수청을 들라고 강요했으나, 춘향은 “죽을지언정 두 남편을 섬길 수 없다”며 끝까지 거절했다. 결국 춘향은 옥에 갇히고 처형될 날만 기다리게 되었다.\n\n한편 과거에 급제한 몽룡은 암행어사가 되어 거지 차림으로 남원에 돌아왔다. 변학도의 생일 잔치가 한창인 가운데 “암행어사 출두야!”라는 외침과 함께 몽룡이 정체를 드러냈다. 탐관오리는 벌을 받고, 춘향과 몽룡은 마침내 다시 만나 행복하게 살았다고 한다.\n\n이 이야기는 판소리, 소설, 영화로 수없이 다시 만들어졌다. 사랑과 정절의 이야기이자 신분 제도와 부패한 권력을 비판한 작품으로 평가받는다.",
        "Орчуулга:\nЧосон улсын үед Жолла мужийн Намвонд Чүнхян хэмээх үзэсгэлэнт бүсгүй амьдарч байв. Чүнхян кисэн (хөгжимчин, бүжигчин бүсгүй)-ий охин байсан ч ёс суртахуунтай, мэдлэг гүнтэй байжээ. Нэгэн Тано баярын өдөр дүүжин дээр савлаж буй Чүнхяныг харсан захирагчийн хүү И Мунрён анх хараад л дурлажээ. Хоёулаа язгуурын ялгааг үл харгалзан нууцаар гэрлэхээр амлалцав.\n\nГэвч Мунрён эцгээ дагаж Ханян (Сөүл) руу явах ёстой болов. Шинээр томилогдсон захирагч Бён Хакдо Чүнхяныг өөрт нь үйлчлэхийг шахсан ч Чүнхян «Үхсэн ч хоёр нөхөрт зүтгэж чадахгүй» хэмээн эцэс хүртэл татгалзав. Эцэст нь Чүнхяныг шоронд хорьж, цаазлах өдрийг л хүлээх болжээ.\n\nҮүний зэрэгцээ төрийн шалгалтад тэнцсэн Мунрён нууц байцаагч болж, гуйлгачны дүрээр Намвонд буцаж ирэв. Бён Хакдогийн төрсөн өдрийн найр ид өрнөж байх үед «Нууц байцаагч ирлээ!» гэсэн хашгирааны хамт Мунрён жинхэнэ дүрээ илчлэв. Авилгач түшмэл шийтгэл хүлээж, Чүнхян, Мунрён хоёр эцэст нь дахин уулзаж аз жаргалтай амьдарсан гэдэг.\n\nЭнэ түүхийг пансори, роман, кино болгон тоо томшгүй дахин бүтээсэн. Хайр ба үнэнч байдлын түүх төдийгүй язгуурын тогтолцоо, авилгад автсан эрх мэдлийг шүүмжилсэн бүтээл гэж үнэлэгддэг.",
      ),
      N("This module's grammar returns: -(으)ㄹ지언정 (module 3), -(으)ㄴ/는 가운데 (module 4) and -고 말다 (end up doing).", "Энэ модульд өмнөх дүрэм дахин гарна: -(으)ㄹ지언정 (3-р модуль), -(으)ㄴ/는 가운데 (4-р модуль), -고 말다 (эцэст нь …чих)."),
    ],
    [
      ["기생", "кисэн", "gisaeng (female entertainer)", "кисэн (хөгжимчин бүсгүй)"],
      ["신분", "шинбун", "social status, rank", "язгуур, нийгмийн байр"],
      ["강요하다", "канёхада", "to force", "шахах, албадах"],
      ["암행어사", "амхэноса", "secret royal inspector", "нууц байцаагч"],
      ["탐관오리", "тхамгваноре", "corrupt official", "авилгач түшмэл"],
      ["정절", "чончжоль", "fidelity", "үнэнч байдал"],
      ["부패하다", "пупхэхада", "to be corrupt", "авилгад автах"],
    ],
    [
      ["이몽룡은 그네를 타는 춘향에게 한눈에 반하고 말았다.", "имоннёнын кынерыль тханын чхунхянъеге ханнуне панхаго маратта", "И Мунрён дүүжин дээр савлаж буй Чүнхянд анх хараад л дурлачихав."],
      ["춘향은 죽을지언정 변학도의 요구를 거절했다.", "чхунхянын чугыльджиончжон пёнхакдоые ёгурыль кочжорэтта", "Чүнхян үхсэн ч Бён Хакдогийн шаардлагаас татгалзав."],
      ["잔치가 한창인 가운데 암행어사가 나타났다.", "чанчхига ханчханъин каундэ амхэносага натанатта", "Найр ид өрнөж байх үед нууц байцаагч гарч ирэв."],
    ],
    [
      ["Why was the marriage promise made secretly?", "Гэрлэх амлалтыг яагаад нууцаар өгсөн бэ?", ["because of the difference in social status", "because Chunhyang was sick", "because it was winter", "because Mongryong was poor"], 0],
      ["What did Byeon Hakdo demand?", "Бён Хакдо юу шаардсан бэ?", ["money", "that Chunhyang serve him", "a poem", "a horse"], 1],
      ["How did Mongryong return to Namwon?", "Мунрён Намвонд хэрхэн буцаж ирсэн бэ?", ["as a king", "disguised as a beggar, as a secret inspector", "as a merchant", "he never returned"], 1],
      ["Besides love, what does the story criticise?", "Хайраас гадна түүх юуг шүүмжилдэг вэ?", ["the status system and corrupt power", "modern technology", "foreign trade", "music"], 0],
    ],
  ),
];

/* ───────────── Module 8: Health and psychology ───────────── */

const m8 = [
  L(
    "kc1-gi-maryeonida",
    ["General truths: -기 마련이다 and -는 법이다", "Ерөнхий үнэн: -기 마련이다, -는 법이다"],
    ["State what naturally or inevitably happens.", "Байгалиасаа эсвэл зайлшгүй болдог зүйлийг хэлэх."],
    25,
    [
      T(
        "-기 마련이다",
        "-기 마련이다",
        "-기 마련이다 = “it is natural / bound to happen that…”. It states a general truth, often to comfort someone.\n• 누구나 실수하기 마련이다 (Everyone is bound to make mistakes).\n• 시간이 지나면 잊혀지기 마련이에요 (With time, things get forgotten).\n• 스트레스가 쌓이면 몸이 아프기 마련이다.\nIt is used for natural, expected results, not for one-time personal events: 오늘 나는 늦게 일어나기 마련이다 is wrong.",
        "-기 마련이다 = «…нь жамаараа, зайлшгүй». Ерөнхий үнэнийг хэлэх, ихэвчлэн хэн нэгнийг тайвшруулахад хэрэглэнэ.\n• 누구나 실수하기 마련이다 (Хүн бүр алдах нь жам).\n• 시간이 지나면 잊혀지기 마련이에요 (Цаг хугацаа өнгөрөхөөр мартагддаг л юм).\n• 스트레스가 쌓이면 몸이 아프기 마련이다.\nБайгалийн, хүлээгдэж буй үр дүнд хэрэглэнэ, нэг удаагийн хувийн үйл явдалд биш: 오늘 나는 늦게 일어나기 마련이다 буруу.",
      ),
      T(
        "-는 법이다",
        "-는 법이다",
        "-는 법이다 (adjectives: -(으)ㄴ 법이다) = “it is the rule / way of things that…”. It sounds wiser, a little like a proverb or advice from an elder.\n• 뿌린 대로 거두는 법이다 (You reap what you sow).\n• 급할수록 실수가 많은 법이다.\n• 좋은 약은 입에 쓴 법이다 (Good medicine tastes bitter).\nDifference: -기 마련이다 is more neutral; -는 법이다 carries a moral or teaching tone. Do not confuse with -(으)ㄹ 법하다 (module 1), which means “it would be likely”.",
        "-는 법이다 (тэмдэг нэрт: -(으)ㄴ 법이다) = «…нь ёс, жам». Арай мэргэн, зүйр үг эсвэл ахмадын зөвлөгөө шиг сонсогдоно.\n• 뿌린 대로 거두는 법이다 (Тарьсан ёсоороо хураана).\n• 급할수록 실수가 많은 법이다 (Яарах тусам алдаа олон).\n• 좋은 약은 입에 쓴 법이다 (Сайн эм амтанд гашуун).\nЯлгаа: -기 마련이다 илүү төвийг сахисан; -는 법이다 ёс суртахуун, сургамжийн өнгөтэй. 1-р модулийн -(으)ㄹ 법하다 («…байх магадлалтай»)-тай бүү андуур.",
      ),
      N("Mongolian equivalents: «…нь жам», «…л байдаг юм». Proverb: «Сайн үг сэтгэлд, гашуун эм биед» is close to 좋은 약은 입에 쓴 법이다.", "Монгол дүйцэл: «…нь жам», «…л байдаг юм». «Сайн үг сэтгэлд, гашуун эм биед» зүйр үг 좋은 약은 입에 쓴 법이다-тай ойр."),
    ],
    [
      ["실수", "щильсу", "mistake", "алдаа"],
      ["쌓이다", "ссаида", "to pile up", "хуримтлагдах"],
      ["거두다", "кодуда", "to harvest, to reap", "хураах"],
      ["급하다", "кыпхада", "to be hasty, urgent", "яарах, яаралтай"],
      ["쓰다", "ссыда", "to be bitter", "гашуун"],
      ["위로하다", "вирохада", "to comfort", "тайвшруулах"],
    ],
    [
      ["처음에는 누구나 실수하기 마련이에요.", "чхоымэнын нугуна щильсухаги марёниэё", "Эхэндээ хэн ч алдах нь жам."],
      ["스트레스가 쌓이면 몸이 아프기 마련이다.", "сытхырэсыга ссаимён моми апхыги марёнида", "Стресс хуримтлагдвал бие өвдөх нь жам."],
      ["뿌린 대로 거두는 법이다.", "ппурин тэро кодунын побида", "Тарьсан ёсоороо хураадаг жамтай."],
      ["좋은 약은 입에 쓴 법이다.", "чоын ягын ибе ссын побида", "Сайн эм амтанд гашуун байдаг."],
    ],
    [
      ["누구나 실수하기 마련이다 means…", "누구나 실수하기 마련이다 гэдэг нь…", ["Nobody makes mistakes.", "Everyone is bound to make mistakes.", "I made a mistake today.", "Mistakes are forbidden."], 1],
      ["Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?", ["시간이 지나면 잊혀지기 마련이다", "오늘 나는 7시에 일어나기 마련이다", "급할수록 실수가 많은 법이다", "봄이 오면 꽃이 피기 마련이다"], 1],
      ["-는 법이다 has a tone of…", "-는 법이다 ямар өнгө аястай вэ?", ["teaching or wisdom", "surprise", "a casual plan", "doubt"], 0],
      ["뿌린 대로 거두는 법이다 means…", "뿌린 대로 거두는 법이다 гэдэг нь…", ["You reap what you sow.", "Plant more trees.", "The harvest is late.", "Do not plant."], 0],
    ],
  ),
  L(
    "kc1-gi-sipsangida",
    ["Easily happens: -기 십상이다 and -기 일쑤이다", "Амархан болдог: -기 십상이다, -기 일쑤이다"],
    ["Warn about likely bad results and describe bad habits.", "Магадлал өндөр муу үр дүнг анхааруулах, муу зуршлыг дүрслэх."],
    25,
    [
      T(
        "-기 십상이다: a warning",
        "-기 십상이다: анхааруулга",
        "-기 십상이다 = “it is very likely that (something bad)…”. It warns about a probable negative result.\n• 밤늦게 먹으면 살찌기 십상이다 (If you eat late at night, you will very likely gain weight).\n• 준비 없이 시작하면 실패하기 십상이에요.\n• 무리하게 운동하면 다치기 십상이다.\n십상 comes from 십상팔구 (eight or nine out of ten). It is not used for good results: 열심히 하면 합격하기 십상이다 sounds odd.",
        "-기 십상이다 = «(муу зүйл) болох магадлал маш өндөр». Магадлалтай сөрөг үр дүнг анхааруулна.\n• 밤늦게 먹으면 살찌기 십상이다 (Шөнө орой идвэл таргалах нь гарцаагүй шахам).\n• 준비 없이 시작하면 실패하기 십상이에요.\n• 무리하게 운동하면 다치기 십상이다 (Хэт ачаалалтай дасгал хийвэл гэмтэх магадлал өндөр).\n십상 нь 십상팔구 (аравт найм, есөн)-өөс гаралтай. Сайн үр дүнд хэрэглэдэггүй: 열심히 하면 합격하기 십상이다 хачин сонсогдоно.",
      ),
      T(
        "-기 일쑤이다: a bad habit",
        "-기 일쑤이다: муу зуршил",
        "-기 일쑤이다 = “(someone) often / habitually does (something undesirable)”. It describes a repeated bad pattern, often in the past.\n• 그는 늦잠을 자서 지각하기 일쑤였다 (He was always oversleeping and being late).\n• 요즘 스트레스 때문에 잠을 설치기 일쑤예요.\n• 바쁘다 보면 아침을 거르기 일쑤다.\nCompare: -기 십상이다 = likely in the future (warning); -기 일쑤이다 = happens often (habit).",
        "-기 일쑤이다 = «(хүсээгүй зүйлийг) байнга хийдэг». Давтагддаг муу хэв маягийг, ихэвчлэн өнгөрсөнд дүрсэлнэ.\n• 그는 늦잠을 자서 지각하기 일쑤였다 (Тэр байнга унтаж хэтрээд хоцордог байв).\n• 요즘 스트레스 때문에 잠을 설치기 일쑤예요 (Сүүлийн үед стрессээс болж нойр муу хүрдэг).\n• 바쁘다 보면 아침을 거르기 일쑤다 (Завгүй байхад өглөөний цайгаа алгасах нь элбэг).\nХарьцуул: -기 십상이다 = ирээдүйд болох магадлалтай (анхааруулга); -기 일쑤이다 = байнга болдог (зуршил).",
      ),
      N("Mongolian «…нь гарцаагүй шахам», «…х нь элбэг» match these well.", "Монгол «…нь гарцаагүй шахам», «…х нь элбэг» эдгээртэй сайн дүйнэ."),
    ],
    [
      ["살찌다", "сальччида", "to gain weight", "таргалах"],
      ["무리하다", "мурихада", "to overdo, to strain", "хэтрүүлэх"],
      ["다치다", "тачхида", "to get hurt", "гэмтэх"],
      ["지각하다", "чигакхада", "to be late", "хоцрох"],
      ["설치다", "сольчхида", "to sleep badly (잠을 설치다)", "нойр муудах"],
      ["거르다", "корыда", "to skip (a meal)", "алгасах"],
    ],
    [
      ["밤늦게 먹으면 살찌기 십상이다.", "памныкке могымён сальччиги щипсанъида", "Шөнө орой идвэл таргалах магадлал өндөр."],
      ["준비 없이 시작하면 실패하기 십상이에요.", "чунби опщи щиджакхамён щильпхэхаги щипсанъиэё", "Бэлтгэлгүй эхэлбэл бүтэлгүйтэх нь гарцаагүй шахам."],
      ["학생 때 그는 지각하기 일쑤였다.", "хаксэн ттэ кынын чигакхаги ильссуёотта", "Оюутан байхдаа тэр байнга хоцордог байв."],
      ["바쁘다 보면 아침을 거르기 일쑤다.", "паппыда побмён ачхимыль корыги ильссуда", "Завгүй байхад өглөөний цайгаа алгасах нь элбэг."],
    ],
    [
      ["-기 십상이다 is used for…", "-기 십상이다-г юунд хэрэглэдэг вэ?", ["likely bad results", "certain good results", "past habits only", "polite requests"], 0],
      ["-기 일쑤이다 describes…", "-기 일쑤이다 юуг дүрсэлдэг вэ?", ["a repeated undesirable habit", "a one-time success", "a future plan", "a guess about weather"], 0],
      ["Which sentence sounds odd?", "Аль өгүүлбэр хачин сонсогдох вэ?", ["무리하면 다치기 십상이다", "열심히 하면 합격하기 십상이다", "준비 없이 하면 실패하기 십상이다", "늦게 자면 피곤하기 십상이다"], 1],
      ["잠을 설치다 means…", "잠을 설치다 гэдэг нь…", ["to sleep well", "to sleep badly", "to buy a bed", "to wake someone"], 1],
    ],
  ),
  L(
    "kc1-no-choice",
    ["No other choice: -(으)ㄹ 수밖에 없다, -지 않을 수 없다, -(으)ㄹ 따름이다", "Өөр арга байхгүй: -(으)ㄹ 수밖에 없다, -지 않을 수 없다, -(으)ㄹ 따름이다"],
    ["Express inevitability, strong obligation and modest statements.", "Зайлшгүй байдал, хүчтэй үүрэг, даруу мэдэгдэл илэрхийлэх."],
    25,
    [
      T(
        "Inevitability",
        "Зайлшгүй байдал",
        "• -(으)ㄹ 수밖에 없다 = can't help but, have no choice but: 매일 야근하니 피곤할 수밖에 없다 (Working overtime every day, you can't help being tired).\n• -지 않을 수 없다 = cannot not do = must (double negative, strong): 이런 결과를 보면 걱정하지 않을 수 없다 (Seeing this result, I can't help worrying).\n• -지 않으면 안 되다 (module 6) is about obligation; -지 않을 수 없다 is more about feeling forced by the situation.",
        "• -(으)ㄹ 수밖에 없다 = …хээс өөр аргагүй: 매일 야근하니 피곤할 수밖에 없다 (Өдөр бүр илүү цагаар ажиллавал ядрахаас өөр аргагүй).\n• -지 않을 수 없다 = …хгүй байж чадахгүй = заавал (давхар үгүйсгэл, хүчтэй): 이런 결과를 보면 걱정하지 않을 수 없다 (Ийм үр дүнг хараад санаа зовохгүй байж чадахгүй).\n• -지 않으면 안 되다 (6-р модуль) нь үүргийн тухай; -지 않을 수 없다 нь нөхцөл байдалд албадагдах мэдрэмжийн тухай.",
      ),
      T(
        "-(으)ㄹ 따름이다: only, merely",
        "-(으)ㄹ 따름이다: зөвхөн, ердөө",
        "-(으)ㄹ 따름이다 = “it is only that…, I merely…”. It is a humble, formal way to limit what you say, common in speeches and interviews.\n• 저는 제 할 일을 했을 따름입니다 (I merely did my job).\n• 그저 감사할 따름입니다 (I can only be grateful).\n• 최선을 다할 따름입니다 (All I can do is my best).\nIt is a polite cousin of -(으)ㄹ 뿐이다.",
        "-(으)ㄹ 따름이다 = «зөвхөн …, ердөө л …». Хэлэх зүйлээ хязгаарлах даруу, албан арга, илтгэл, ярилцлагад түгээмэл.\n• 저는 제 할 일을 했을 따름입니다 (Би ердөө өөрийн ажлаа хийсэн).\n• 그저 감사할 따름입니다 (Зөвхөн талархахаас өөр юу байх вэ).\n• 최선을 다할 따름입니다 (Чадах бүхнээ хийх л үлдлээ).\n-(으)ㄹ 뿐이다-ийн эелдэг хувилбар.",
      ),
      N("Athletes and award winners on Korean TV say 감사할 따름입니다 constantly. Mongolian: «Зөвхөн талархаж байна».", "Солонгос ТВ-д тамирчид, шагналтнууд 감사할 따름입니다 гэж байнга хэлдэг. Монголоор: «Зөвхөн талархаж байна»."),
    ],
    [
      ["야근", "ягын", "overtime at night", "илүү цагийн шөнийн ажил"],
      ["피곤하다", "пхигонхада", "to be tired", "ядрах"],
      ["최선", "чхвесон", "one's best", "чадах бүхэн"],
      ["그저", "кыджо", "just, simply", "зөвхөн, ердөө"],
      ["면역력", "мёнённёк", "immunity", "дархлаа"],
      ["떨어지다", "тторёджида", "to fall, to drop", "унах, буурах"],
    ],
    [
      ["잠을 못 자면 면역력이 떨어질 수밖에 없다.", "чамыль мот чамён мёнённёги тторёджиль супакке опта", "Нойр хүрэхгүй бол дархлаа буурахаас өөр аргагүй."],
      ["이런 통계를 보면 걱정하지 않을 수 없다.", "ирон тхонгерыль помён коккчонхаджи аныль су опта", "Ийм статистик харвал санаа зовохгүй байж чадахгүй."],
      ["저는 제 할 일을 했을 따름입니다.", "чонын че халь ирыль хэссыль ттарымимнида", "Би ердөө өөрийн ажлаа хийсэн."],
    ],
    [
      ["피곤할 수밖에 없다 means…", "피곤할 수밖에 없다 гэдэг нь…", ["can't help being tired", "can't be tired", "is outside and tired", "tired only outside"], 0],
      ["-지 않을 수 없다 is…", "-지 않을 수 없다 бол…", ["a weak negative", "a double negative = must, can't help", "a question", "past tense"], 1],
      ["감사할 따름입니다 means…", "감사할 따름입니다 гэдэг нь…", ["I am only grateful / I can only be grateful", "I am not grateful", "Thank you later", "Please thank me"], 0],
      ["-(으)ㄹ 따름이다 is a polite form of…", "-(으)ㄹ 따름이다 нь юуны эелдэг хэлбэр вэ?", ["-(으)ㄹ 뿐이다", "-기 십상이다", "-는 한", "-거니와"], 0],
    ],
  ),
  L(
    "kc1-mental-health-talk",
    ["Talking about mental health and showing empathy", "Сэтгэцийн эрүүл мэнд, ойлгож хүлээн авах тухай ярих"],
    ["Describe stress, burnout and anxiety, and respond with care.", "Стресс, ядаргаа, түгшүүрийг дүрсэлж, халамжтай хариулах."],
    25,
    [
      T(
        "Describing how you feel",
        "Сэтгэл санаагаа дүрслэх",
        "Useful words: 우울하다 (depressed, low), 불안하다 (anxious), 무기력하다 (lethargic, no energy), 번아웃 (burnout), 공황 장애 (panic disorder), 불면증 (insomnia), 의욕이 없다 (no motivation).\n• 요즘 아무것도 하기 싫고 무기력해요.\n• 마음이 답답하다 = I feel heavy / stifled inside.\n• 지치다 = to be worn out: 일에 완전히 지쳤어요.\nIn Korea, seeking help is becoming more common: 정신건강의학과 (psychiatry clinic), 상담 센터 (counselling centre), 상담을 받다 (get counselling). The national crisis line is 109 (24 hours).",
        "Хэрэгтэй үгс: 우울하다 (сэтгэл гутрах), 불안하다 (түгшүүртэй), 무기력하다 (хүч тэнхээгүй), 번아웃 (сэтгэл-бие ядрах), 공황 장애 (сандралын эмгэг), 불면증 (нойргүйдэл), 의욕이 없다 (хүсэл эрмэлзэлгүй).\n• 요즘 아무것도 하기 싫고 무기력해요 (Сүүлийн үед юу ч хиймээргүй, хүч тэнхээгүй байна).\n• 마음이 답답하다 = дотор бачуу байна.\n• 지치다 = туйлдах: 일에 완전히 지쳤어요.\nСолонгост тусламж хүсэх нь улам түгээмэл болж байна: 정신건강의학과 (сэтгэц-эрүүл мэндийн эмнэлэг), 상담 센터 (зөвлөгөөний төв), 상담을 받다 (зөвлөгөө авах). Үндэсний хямралын утас 109 (24 цаг).",
      ),
      T(
        "Responding with empathy",
        "Ойлгож хүлээн авч хариулах",
        "• -(으)ㄹ 만도 하다 = it is understandable that: 그렇게 일했으니 지칠 만도 하지요 (After working like that, it's understandable you're exhausted).\n• 그럴 수 있어요 / 충분히 그럴 수 있죠 = that's completely possible / natural.\n• 많이 힘들었겠어요 = It must have been really hard (-았/었겠다 = guessing someone's feeling).\n• 혼자 너무 애쓰지 마세요 = Don't struggle too hard alone.\nAvoid quick advice like 힘내! or 다들 그래 at first — listening (경청) comes before solutions.",
        "• -(으)ㄹ 만도 하다 = …нь ойлгомжтой: 그렇게 일했으니 지칠 만도 하지요 (Тэгж ажилласан болохоор туйлдах нь ойлгомжтой).\n• 그럴 수 있어요 / 충분히 그럴 수 있죠 = тийм байж болно, жам ёсны.\n• 많이 힘들었겠어요 = Их хэцүү байсан байх даа (-았/었겠다 = бусдын мэдрэмжийг таах).\n• 혼자 너무 애쓰지 마세요 = Ганцаараа хэт их зовох хэрэггүй.\nЭхэндээ 힘내! эсвэл 다들 그래 гэх мэт хурдан зөвлөгөөнөөс зайлсхий — шийдлээс өмнө анхааралтай сонсох (경청) хэрэгтэй.",
      ),
      N("If you or someone in Mongolia needs help: the Mongolian child and family helpline is 108; for emergencies call 103. In Korea: 109 (crisis line), 119 (emergency).", "Хэрэв та эсвэл Монголд хэн нэгэнд тусламж хэрэгтэй бол: Хүүхэд, гэр бүлийн тусламжийн утас 108; яаралтай үед 103. Солонгост: 109 (хямралын утас), 119 (яаралтай тусламж)."),
    ],
    [
      ["우울하다", "уурхада", "to be depressed, low", "сэтгэл гутрах"],
      ["불안하다", "пуранхада", "to be anxious", "түгшүүртэй"],
      ["무기력하다", "мугирёкхада", "to be lethargic", "хүч тэнхээгүй"],
      ["지치다", "чичхида", "to be exhausted", "туйлдах"],
      ["상담", "санъдам", "counselling", "зөвлөгөө"],
      ["경청", "кёнъчхон", "attentive listening", "анхааралтай сонсох"],
      ["공감", "конъгам", "empathy", "ойлгож хүлээн авах"],
    ],
    [
      ["요즘 아무것도 하기 싫고 무기력해요.", "ёджым амуготто хаги щильго мугирёккхэё", "Сүүлийн үед юу ч хиймээргүй, хүч тэнхээгүй байна."],
      ["그렇게 일했으니 지칠 만도 하지요.", "кыроккхе ирэссыни чичхиль мандо хаджиё", "Тэгж ажилласан болохоор туйлдах нь ойлгомжтой."],
      ["많이 힘들었겠어요. 혼자 너무 애쓰지 마세요.", "мани химдыроткессоё. хонджа ному эссыджи масеё", "Их хэцүү байсан байх даа. Ганцаараа хэт их зовох хэрэггүй."],
      ["전문가에게 상담을 받아 보는 것도 방법이에요.", "чонмунгаеге санъдамыль пада понын котто панъбобиэё", "Мэргэжилтнээс зөвлөгөө авч үзэх нь ч бас нэг арга."],
    ],
    [
      ["무기력하다 means…", "무기력하다 гэдэг нь…", ["to be full of energy", "to be lethargic, without energy", "to be angry", "to be hungry"], 1],
      ["지칠 만도 하다 means…", "지칠 만도 하다 гэдэг нь…", ["it is understandable to be exhausted", "you must not be tired", "you will be tired tomorrow", "only tired people"], 0],
      ["Which response shows empathy best?", "Аль хариу хамгийн сайн ойлгож хүлээн авч буйг харуулах вэ?", ["다들 그래.", "많이 힘들었겠어요.", "그건 네 잘못이야.", "빨리 잊어."], 1],
      ["경청 is…", "경청 бол…", ["attentive listening", "a medicine", "a hospital", "a complaint"], 0],
    ],
  ),
  L(
    "kc1-reading-burnout",
    ["Reading: burnout in a fast society", "Уншлага: хурдан нийгэм дэх сэтгэл-бие ядрал"],
    ["Read a column on why young Koreans burn out and what helps.", "Залуу солонгосчууд яагаад туйлддаг, юу тусалдаг тухай нийтлэл унших."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "‘빨리빨리’는 한국 사회의 빠른 성장을 상징하는 말이다. 그러나 그 속도의 대가로 많은 사람이 지쳐 가고 있다. 최근 한 조사에서 20~30대 직장인의 절반 이상이 번아웃을 경험한 적이 있다고 답했다. 끊임없는 경쟁 속에서 쉬는 것조차 뒤처지는 것처럼 느껴지기 마련이다.\n\n번아웃은 하루아침에 찾아오지 않는다. 처음에는 피로가 쌓이고, 잠을 설치기 일쑤이며, 좋아하던 일에도 의욕이 사라진다. 이 신호를 무시하고 무리하게 버티면 우울증이나 공황 장애로 이어지기 십상이다.\n\n전문가들은 무엇보다 ‘쉼’을 게으름이 아닌 회복으로 받아들여야 한다고 조언한다. 하루 30분이라도 일과 상관없는 시간을 갖고, 힘들 때는 주변 사람이나 전문가에게 도움을 청하는 것이 중요하다. 다행히 정신건강의학과를 찾는 것에 대한 편견은 점점 줄어들고 있다. 마음이 아픈 것도 몸이 아픈 것과 마찬가지로 치료가 필요한 법이다.",
        "Орчуулга:\n«Ппалли-ппалли» (хурдан-хурдан) бол Солонгосын нийгмийн хурдацтай өсөлтийг бэлгэдсэн үг. Гэвч тэр хурдны төлөөс болж олон хүн туйлдаж байна. Саяхны нэгэн судалгаагаар 20–30 насны ажилчдын тал гаруй нь сэтгэл-бие ядралыг мэдэрч байсан гэж хариулжээ. Тасралтгүй өрсөлдөөний дунд амрах нь хүртэл хоцрох мэт санагдах нь жам.\n\nСэтгэл-бие ядрал нэг өглөөний дотор ирдэггүй. Эхлээд ядаргаа хуримтлагдаж, нойр муу хүрэх нь элбэг болж, дуртай байсан ажилдаа ч хүсэл эрмэлзэл алга болно. Энэ дохиог үл тоож, хүчээр тэсвэл сэтгэл гутрал, сандралын эмгэг рүү шилжих нь гарцаагүй шахам.\n\nМэргэжилтнүүд юуны өмнө «амралт»-ыг залхуурал биш, сэргэлт гэж хүлээн авах хэрэгтэй гэж зөвлөдөг. Өдөрт 30 минут ч болов ажилтай холбоогүй цаг гаргаж, хэцүү үед ойр дотныхон эсвэл мэргэжилтнээс тусламж хүсэх нь чухал. Аз болоход сэтгэц-эрүүл мэндийн эмнэлэгт хандахыг буруушаах өрөөсгөл үзэл аажмаар багасч байна. Сэтгэл өвдөх нь бие өвдөхтэй адил эмчилгээ шаарддаг жамтай.",
      ),
      N("All four grammar points of this module appear in the text: -기 마련이다, -기 일쑤이다, -기 십상이다, -는 법이다.", "Энэ модулийн дүрмийн дөрвөн хэлбэр бүгд бичвэрт бий: -기 마련이다, -기 일쑤이다, -기 십상이다, -는 법이다."),
    ],
    [
      ["상징하다", "санъджинхада", "to symbolise", "бэлгэдэх"],
      ["끊임없다", "ккыниммопта", "to be ceaseless", "тасралтгүй"],
      ["버티다", "потхида", "to endure, to hold out", "тэсэх"],
      ["회복", "хвебок", "recovery", "сэргэлт"],
      ["게으름", "кеырым", "laziness", "залхуурал"],
      ["편견", "пхёнгён", "prejudice", "өрөөсгөл үзэл"],
    ],
    [
      ["쉬는 것조차 뒤처지는 것처럼 느껴지기 마련이다.", "шуинын котчочха твичходжинын котчхором ныккёджиги марёнида", "Амрах нь хүртэл хоцрох мэт санагдах нь жам."],
      ["신호를 무시하고 버티면 우울증으로 이어지기 십상이다.", "шинхорыль мушихаго потхимён уульччынъыро иоджиги щипсанъида", "Дохиог үл тоож тэсвэл сэтгэл гутрал руу шилжих магадлал өндөр."],
      ["쉼은 게으름이 아니라 회복이다.", "шуимын кеырыми анира хвебогида", "Амралт бол залхуурал биш, сэргэлт."],
    ],
    [
      ["What does 빨리빨리 symbolise?", "빨리빨리 юуг бэлгэддэг вэ?", ["Korea's fast growth", "slow living", "traditional music", "a famous food"], 0],
      ["How many young workers had experienced burnout?", "Хэчнээн залуу ажилчин ядралыг мэдэрсэн бэ?", ["almost none", "more than half", "exactly 10%", "only managers"], 1],
      ["What happens if you ignore the signals?", "Дохиог үл тоовол юу болох вэ?", ["It very likely leads to depression or panic disorder.", "You get promoted.", "Nothing changes.", "You sleep better."], 0],
      ["How should rest be seen, according to experts?", "Мэргэжилтнүүдийн үзэж буйгаар амралтыг юу гэж харах ёстой вэ?", ["as laziness", "as recovery", "as a waste of money", "as a punishment"], 1],
    ],
  ),
];

export const koreanC1Part5: Module[] = [
  mod(7, "literature", bi("Literature", "Уран зохиол"), bi("Sijo, literary endings, Kim Sowol's Azaleas, Yun Dongju's Prologue and the Tale of Chunhyang.", "Сижо, уран зохиолын нөхцөл, Ким Совогийн «Азалиа цэцэг», Юн Дунжүгийн «Өмнөх үг», Чүнхяны домог."), m7),
  mod(8, "health-and-psychology", bi("Health and psychology", "Эрүүл мэнд ба сэтгэл зүй"), bi("-기 마련이다, -는 법이다, -기 십상이다, -기 일쑤이다, -(으)ㄹ 수밖에 없다, empathy and a reading on burnout.", "-기 마련이다, -는 법이다, -기 십상이다, -기 일쑤이다, -(으)ㄹ 수밖에 없다, ойлгож хүлээн авах, ядралын тухай уншлага."), m8),
];
