import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Korean — C2 (Mastery, TOPIK II level 6 and beyond), modules 1–2, for Mongolian speakers. DRAFT until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide.
   The Hunminjeongeum preface (1446) and classical texts quoted are in the public domain. */

/* ───────────── Module 1: Hanja and Sino-Korean in depth ───────────── */

const m1 = [
  L(
    "kc2-hanja-roots",
    ["Hanja roots: reading words you have never seen", "Ханз язгуур: хэзээ ч хараагүй үгийг ойлгох"],
    ["Use 20 productive Hanja to decode thousands of Sino-Korean words.", "Бүтээмж өндөр 20 ханзаар мянга мянган ханз гаралтай үгийг тайлах."],
    30,
    [
      T(
        "Why Hanja still matters",
        "Ханз яагаад чухал хэвээр байна вэ",
        "About 60% of Korean vocabulary, and over 80% of academic, legal and news vocabulary, is Sino-Korean (한자어). Koreans rarely write Hanja today, but each syllable usually carries a fixed meaning. If you know that 학 (學) = study and 자 (者) = person, then 학자 = scholar, 과학자 = scientist, 학회 = academic society.\n\nTwenty very productive roots:\n• 인 (人) person · 대 (大) big · 소 (小) small · 국 (國) country · 민 (民) people\n• 생 (生) life, birth · 사 (死) death · 수 (水) water · 화 (火) fire / (化) change\n• 전 (電) electricity / (前) before / (戰) war · 기 (機) machine / (氣) energy\n• 정 (政) politics / (情) feeling · 경 (經) pass through / (競) compete\n• 문 (文) writing / (門) gate / (問) ask · 동 (東) east / (同) same / (動) move\n• 공 (公) public / (工) craft / (空) empty",
        "Солонгос үгсийн сангийн 60 орчим хувь, эрдэм шинжилгээ, хууль, мэдээний үгсийн 80 гаруй хувь нь ханз гаралтай (한자어). Өнөөдөр солонгосчууд ханз бараг бичдэггүй ч үе бүр ихэвчлэн тогтсон утгатай. 학 (學) = суралцах, 자 (者) = хүн гэдгийг мэдвэл 학자 = эрдэмтэн, 과학자 = шинжлэх ухаанч, 학회 = эрдэм шинжилгээний нийгэмлэг.\n\nБүтээмж өндөр хорин язгуур:\n• 인 (人) хүн · 대 (大) том · 소 (小) жижиг · 국 (國) улс · 민 (民) ард\n• 생 (生) амьдрал, төрөх · 사 (死) үхэл · 수 (水) ус · 화 (火) гал / (化) өөрчлөгдөх\n• 전 (電) цахилгаан / (前) өмнө / (戰) дайн · 기 (機) машин / (氣) хий, эрч\n• 정 (政) төр / (情) сэтгэл · 경 (經) дамжих / (競) өрсөлдөх\n• 문 (文) бичиг / (門) хаалга / (問) асуух · 동 (東) зүүн / (同) ижил / (動) хөдлөх\n• 공 (公) нийтийн / (工) урлал / (空) хоосон",
      ),
      T(
        "One sound, many characters",
        "Нэг дуудлага, олон ханз",
        "The difficulty: one Korean syllable may stand for several characters. 전 can be 電 (전기 electricity), 前 (전날 the day before), 戰 (전쟁 war), 全 (전국 whole country), 展 (전시 exhibition). Context and the partner syllable decide.\n\nStrategy at C2:\n1. Split the word: 무인도 = 무 (無 without) + 인 (人 person) + 도 (島 island) = uninhabited island.\n2. Find a known word with each syllable: 도 as in 제주도, 독도.\n3. Check the meaning in context.\nThis is exactly how educated Koreans read new terms like 탈탄소화 (脫 escape + 炭素 carbon + 化 -isation = decarbonisation).",
        "Хүндрэл нь: нэг солонгос үе хэд хэдэн ханзыг төлөөлж болно. 전 нь 電 (전기 цахилгаан), 前 (전날 өмнөх өдөр), 戰 (전쟁 дайн), 全 (전국 бүх улс), 展 (전시 үзэсгэлэн) байж болно. Утга агуулга, хамт орсон үе шийднэ.\n\nC2 түвшний стратеги:\n1. Үгийг задал: 무인도 = 무 (無 -гүй) + 인 (人 хүн) + 도 (島 арал) = хүнгүй арал.\n2. Үе бүрийг агуулсан мэдэх үгээ ол: 도 — 제주도, 독도.\n3. Утга агуулгаар шалга.\nБоловсролтой солонгосчууд 탈탄소화 (脫 гарах + 炭素 нүүрстөрөгч + 化 -жилт = нүүрстөрөгчөөс татгалзах) зэрэг шинэ нэр томьёог яг ингэж уншдаг.",
      ),
      N("Mongolian learners who studied Chinese or Japanese have a big advantage here. Others can learn about 300 basic Hanja (교육용 기초 한자 has 1,800) gradually.", "Хятад эсвэл япон хэл сурсан монгол суралцагчид энд том давуу талтай. Бусад нь 300 орчим үндсэн ханзыг (교육용 기초 한자 нь 1800) аажмаар сурч болно."),
    ],
    [
      ["한자어", "ханджао", "Sino-Korean word", "ханз гаралтай үг"],
      ["학자", "хакчжа", "scholar", "эрдэмтэн"],
      ["무인도", "муиндо", "uninhabited island", "хүнгүй арал"],
      ["전시", "чонши", "exhibition", "үзэсгэлэн"],
      ["탈탄소화", "тхальтхансохва", "decarbonisation", "нүүрстөрөгчөөс татгалзах"],
      ["어원", "овон", "etymology", "үгийн гарал"],
    ],
    [
      ["무인도는 ‘사람이 살지 않는 섬’이라는 뜻이다.", "муидонын сарами сальджи аннын сомиранын ттысида", "Муиндо гэдэг «хүн амьдардаггүй арал» гэсэн утгатай."],
      ["전시와 전쟁의 ‘전’은 서로 다른 한자이다.", "чоншива чонджэне чонын сородарын ханджаида", "Чонши ба чонжэн-ий «чон» өөр өөр ханз."],
      ["한자를 알면 처음 보는 단어도 뜻을 짐작할 수 있다.", "ханджарыль альмён чхоым понын танодо ттысыль чимджакхаль су итта", "Ханз мэдвэл анх харж буй үгийн утгыг ч тааж болно."],
    ],
    [
      ["학회 most likely means…", "학회 хамгийн магадлалтай нь юу гэсэн утгатай вэ?", ["an academic society", "a school bus", "a study desk", "a student fee"], 0],
      ["In 전쟁, 전 is…", "전쟁-д 전 нь…", ["電 electricity", "前 before", "戰 war", "全 whole"], 2],
      ["무인도 =", "무인도 =", ["無 + 人 + 島: uninhabited island", "武 + 人 + 道: martial way", "無 + 引 + 導: no guidance", "舞 + 人 + 圖: dancer's picture"], 0],
      ["About what share of academic and legal vocabulary is Sino-Korean?", "Эрдэм шинжилгээ, хуулийн үгсийн хэдэн хувь нь ханз гаралтай вэ?", ["about 10%", "about 30%", "over 80%", "none"], 2],
    ],
  ),
  L(
    "kc2-native-vs-sino",
    ["Native words vs Sino-Korean: choosing the register", "Уугуул үг ба ханз гаралтай үг: хэв маяг сонгох"],
    ["Choose between pairs like 집/가옥, 나라/국가, 생각/사고 for the right tone.", "집/가옥, 나라/국가, 생각/사고 зэрэг хосоос зөв өнгөөр сонгох."],
    25,
    [
      T(
        "Three layers",
        "Гурван давхарга",
        "Korean often has three words for one idea: a native word (고유어), a Sino-Korean word (한자어) and a loanword (외래어).\n• 잔치 – 연회 – 파티 (feast / banquet / party)\n• 집 – 가옥/주택 – 하우스\n• 생각 – 사고 – (none)\n• 빛깔 – 색채 – 컬러\nNative words feel warm, concrete and spoken; Sino-Korean words feel formal, abstract and precise; loanwords feel modern or commercial. 아이들이 뛰어노는 집 sounds like a home; 노후 주택 정비 사업 sounds like a city policy.",
        "Солонгос хэлэнд нэг санааг гурван үгээр илэрхийлэх нь элбэг: уугуул үг (고유어), ханз гаралтай үг (한자어), харь үг (외래어).\n• 잔치 – 연회 – 파티 (найр / хүлээн авалт / үдэшлэг)\n• 집 – 가옥/주택 – 하우스\n• 생각 – 사고 – (байхгүй)\n• 빛깔 – 색채 – 컬러\nУугуул үг дулаан, тодорхой, ярианы; ханз гаралтай үг албан, хийсвэр, нарийн; харь үг орчин үеийн эсвэл худалдааны мэдрэмж төрүүлнэ. 아이들이 뛰어노는 집 гэр мэт сонсогдоно; 노후 주택 정비 사업 хотын бодлого мэт.",
      ),
      T(
        "Collocations decide",
        "Хамсаа үг шийднэ",
        "At C2 the choice is often fixed by collocation, not only register:\n• 나라를 사랑하다 (love one's country) but 국가 경쟁력 (national competitiveness), not 나라 경쟁력.\n• 이를 닦다 (brush teeth) but 치아 건강 (dental health).\n• 머리가 아프다 but 두통약 (headache pill).\n• 말 / 언어: 말을 하다, but 언어학 (linguistics), 언어 장벽.\nA C2 writer moves between layers on purpose: a native word in a conclusion can make an abstract essay suddenly feel human (결국 중요한 것은 사람의 마음이다).",
        "C2 түвшинд сонголтыг зөвхөн хэв маяг бус, хамсаа үг шийдэх нь олон:\n• 나라를 사랑하다 (эх орноо хайрлах) харин 국가 경쟁력 (үндэсний өрсөлдөх чадвар), 나라 경쟁력 биш.\n• 이를 닦다 (шүд угаах) харин 치아 건강 (шүдний эрүүл мэнд).\n• 머리가 아프다 харин 두통약 (толгой өвчний эм).\n• 말 / 언어: 말을 하다, харин 언어학 (хэл шинжлэл), 언어 장벽.\nC2 зохиогч давхаргуудын хооронд зориуд шилждэг: хийсвэр эсээний дүгнэлтэд уугуул үг хэрэглэвэл гэнэт хүнлэг сонсогдоно (결국 중요한 것은 사람의 마음이다).",
      ),
      N("Mongolian has a similar contrast between everyday words and learned terms: «гэр» vs «орон сууц», «бодол» vs «сэтгэлгээ».", "Монгол хэлэнд ч өдөр тутмын үг ба эрдмийн нэр томьёоны ижил ялгаа бий: «гэр» ба «орон сууц», «бодол» ба «сэтгэлгээ»."),
    ],
    [
      ["고유어", "коюо", "native Korean word", "уугуул үг"],
      ["외래어", "верэо", "loanword", "харь үг"],
      ["주택", "чутхэк", "housing, residence", "орон сууц"],
      ["사고", "саго", "thinking, thought (formal)", "сэтгэлгээ"],
      ["치아", "чхиа", "teeth (formal)", "шүд (албан)"],
      ["연어", "ёно", "collocation", "хамсаа үг"],
    ],
    [
      ["정부는 노후 주택 정비 사업을 추진하고 있다.", "чонбунын нохху чутхэк чонби саобыль чхуджинхаго итта", "Засгийн газар хуучирсан орон сууцны шинэчлэлийн төслийг хэрэгжүүлж байна."],
      ["창의적 사고는 질문에서 시작된다.", "чхангыйчжок сагонын чильмунесо щиджактвенда", "Бүтээлч сэтгэлгээ асуултаас эхэлдэг."],
      ["결국 중요한 것은 사람의 마음이다.", "кёльгук чунъёхан косын сараме маымида", "Эцэст нь чухал нь хүний сэтгэл."],
    ],
    [
      ["Which word sounds most like a city policy?", "Аль үг хотын бодлого мэт сонсогдох вэ?", ["집", "주택", "우리 집", "하우스"], 1],
      ["Which collocation is correct?", "Аль хамсаа зөв вэ?", ["나라 경쟁력", "국가 경쟁력", "나라학", "국가를 닦다"], 1],
      ["Native words generally feel…", "Уугуул үгс ерөнхийдөө ямар мэдрэмж төрүүлдэг вэ?", ["warm and concrete", "technical", "commercial", "foreign"], 0],
      ["두통약 is…", "두통약 гэж…", ["a headache pill", "a dentist", "a hat", "a hospital"], 0],
    ],
  ),
  L(
    "kc2-homonyms",
    ["Homonyms and wordplay", "Ижил дуудлагатай үг ба үгийн тоглоом"],
    ["Tell apart words that sound the same, and enjoy puns in ads and headlines.", "Ижил сонсогддог үгсийг ялгаж, сурталчилгаа, гарчгийн үгийн тоглоомыг ойлгох."],
    25,
    [
      T(
        "Common homonyms",
        "Түгээмэл ижил дуудлагатай үгс",
        "• 배: pear / ship / belly / times (두 배 = double).\n• 눈: eye / snow (in standard Seoul speech the vowel of “snow” was traditionally long: 눈ː).\n• 말: word / horse / end (월말 = end of the month).\n• 사과: apple / apology.\n• 차: car / tea / difference (차이).\n• 쓰다: write / use / wear (a hat) / be bitter.\n• 다리: leg / bridge.\nSino-Korean homonyms are even more numerous: 사기 (詐欺 fraud / 士氣 morale / 史記 historical record), 의사 (醫師 doctor / 意思 intention / 義士 patriot).",
        "• 배: лийр / усан онгоц / гэдэс / дахин (두 배 = хоёр дахин).\n• 눈: нүд / цас (Сөүлийн стандарт дуудлагаар «цас»-ны эгшиг уламжлалт ёсоор урт: 눈ː).\n• 말: үг / морь / төгсгөл (월말 = сарын эцэс).\n• 사과: алим / уучлалт.\n• 차: машин / цай / ялгаа (차이).\n• 쓰다: бичих / хэрэглэх / (малгай) өмсөх / гашуун.\n• 다리: хөл / гүүр.\nХанз гаралтай ижил дуудлагатай үг бүр ч олон: 사기 (詐欺 луйвар / 士氣 сэтгэлийн тэнхээ / 史記 түүхэн тэмдэглэл), 의사 (醫師 эмч / 意思 санаа зорилго / 義士 эх оронч баатар).",
      ),
      T(
        "Puns (언어유희) in real life",
        "Бодит амьдрал дахь үгийн тоглоом (언어유희)",
        "Koreans love puns, especially in ads, headlines and 아재 개그 (“uncle jokes”):\n• A fruit shop: 사과드립니다 = “We apologise” / “We give you apples”.\n• 아재 개그: 세상에서 가장 가난한 왕은? — 최저임금 (minimum wage; 임금 also means king).\n• Headlines play on homonyms: 배 아픈 배 시장 (a pear market with a stomach-ache = jealous pear growers; 배가 아프다 also means to be jealous).\nUnderstanding puns is a classic C2 skill: you need the vocabulary, the idiom and the culture at once.",
        "Солонгосчууд үгийн тоглоомд дуртай, ялангуяа сурталчилгаа, гарчиг, 아재 개그 («авгын хошигнол»)-нд:\n• Жимсний дэлгүүр: 사과드립니다 = «Уучлал гуйж байна» / «Алим өгч байна».\n• 아재 개그: 세상에서 가장 가난한 왕은? — 최저임금 (хөдөлмөрийн хөлсний доод хэмжээ; 임금 нь бас «хаан» гэсэн утгатай).\n• Гарчиг ижил дуудлагатай үгээр тоглоно: 배 아픈 배 시장 (гэдэс өвдсөн лийрийн зах = атаархсан лийр тариалагчид; 배가 아프다 нь бас «атаархах»).\nҮгийн тоглоомыг ойлгох нь C2-ийн сонгодог чадвар: үгсийн сан, хэлц, соёлыг нэгэн зэрэг мэдэх хэрэгтэй.",
      ),
      N("Mongolian puns work the same way (e.g. «ам» mouth / household member counter). Try to find one Korean and one Mongolian pun each week.", "Монгол үгийн тоглоом ч адилхан ажилладаг («ам» — ам / ам бүл). Долоо хоног бүр нэг солонгос, нэг монгол үгийн тоглоом олж үзээрэй."),
    ],
    [
      ["동음이의어", "тонымиыйо", "homonym", "ижил дуудлагатай үг"],
      ["언어유희", "ононюхи", "wordplay, pun", "үгийн тоглоом"],
      ["아재 개그", "аджэ кэгы", "dad joke", "авгын хошигнол"],
      ["임금", "имгым", "wage / king", "цалин / хаан"],
      ["사기", "саги", "fraud / morale", "луйвар / сэтгэлийн тэнхээ"],
      ["배가 아프다", "пэга апхыда", "to be jealous (lit. belly aches)", "атаархах"],
    ],
    [
      ["사과 가게 앞에 ‘사과드립니다’라고 쓰여 있었다.", "сагва каге апхе сагвадыримнидарадо ссыё иссотта", "Алимны дэлгүүрийн өмнө «Алим / уучлал өгч байна» гэж бичсэн байв."],
      ["친구가 차를 사니 배가 아프다.", "чхингуга чхарыль сани пэга апхыда", "Найз маань машин авсанд атаархаж байна."],
      ["선수들의 사기가 크게 올랐다.", "сонсудыре сагига кхыге оллатта", "Тамирчдын сэтгэлийн тэнхээ ихээр өссөн."],
    ],
    [
      ["In 사기가 올랐다, 사기 means…", "사기가 올랐다-д 사기 нь…", ["fraud", "morale", "a history book", "a porcelain bowl"], 1],
      ["Why is 최저임금 the “poorest king”?", "최저임금 яагаад «хамгийн ядуу хаан» вэ?", ["임금 also means king", "it is a real king", "it is a kind of tax", "it is a place name"], 0],
      ["배가 아프다 can also mean…", "배가 아프다 бас юу гэсэн утгатай вэ?", ["to be jealous", "to be on a ship", "to buy pears", "to be double"], 0],
      ["의사 can mean…", "의사 юу гэсэн утгатай байж болох вэ?", ["doctor, intention or patriot", "only doctor", "only chair", "a type of rice"], 0],
    ],
  ),
  L(
    "kc2-idioms-body",
    ["Idioms with the body (관용 표현)", "Биеийн эрхтэнтэй хэлц (관용 표현)"],
    ["Master 20 idioms with 손, 발, 눈, 입, 귀, 얼굴, 간 and 속.", "손, 발, 눈, 입, 귀, 얼굴, 간, 속-тэй 20 хэлцийг эзэмших."],
    25,
    [
      T(
        "Hands, feet, eyes",
        "Гар, хөл, нүд",
        "• 손이 크다 — to be generous (big hand); 손이 모자라다 — be short of hands (staff); 손을 떼다 — quit, wash one's hands of; 손을 보다 — to fix / to discipline.\n• 발이 넓다 — to know many people (wide feet); 발을 끊다 — to stop visiting; 발 벗고 나서다 — to throw oneself into helping.\n• 눈이 높다 — to have high standards; 눈 밖에 나다 — to fall out of favour; 눈코 뜰 새 없다 — to be extremely busy (no time to open eyes and nose); 눈에 밟히다 — to keep coming to mind (someone you worry about).",
        "• 손이 크다 — өгөөмөр (том гар); 손이 모자라다 — гар дутах (ажилтан); 손을 떼다 — гараа татах; 손을 보다 — засах / сахилгажуулах.\n• 발이 넓다 — таньдаг хүн олон (өргөн хөл); 발을 끊다 — очихоо болих; 발 벗고 나서다 — туслахаар бүх хүчээ дайчлах.\n• 눈이 높다 — шаардлага өндөр; 눈 밖에 나다 — нүднээс унах; 눈코 뜰 새 없다 — нүд, хамраа нээх зав ч үгүй завгүй; 눈에 밟히다 — (санаа зовсон хүн) нүдэнд харагдсаар байх.",
      ),
      T(
        "Mouth, ears, face and the inside",
        "Ам, чих, нүүр, дотор",
        "• 입이 무겁다 — to keep secrets (heavy mouth); 입이 짧다 — to be a picky eater; 입을 모으다 — to say with one voice.\n• 귀가 얇다 — to be easily persuaded (thin ears); 귀가 따갑다 — to be sick of hearing something.\n• 얼굴이 두껍다 — to be shameless (thick face); 얼굴을 내밀다 — to show up briefly.\n• 간이 크다 — to be bold (big liver); 간이 콩알만 해지다 — to be scared stiff.\n• 속이 타다 — to be anxious (insides burn); 속이 시원하다 — to feel relieved; 속을 썩이다 — to cause someone worry.",
        "• 입이 무겁다 — нууц хадгалдаг (хүнд ам); 입이 짧다 — хоол сонгодог; 입을 모으다 — нэг дуугаар хэлэх.\n• 귀가 얇다 — амархан итгэдэг (нимгэн чих); 귀가 따갑다 — сонсохоос залхах.\n• 얼굴이 두껍다 — ичгүүргүй (зузаан нүүр); 얼굴을 내밀다 — түр ирж нүүрээ харуулах.\n• 간이 크다 — зоригтой (том элэг); 간이 콩알만 해지다 — айснаас элэг нь буурцаг шиг болох.\n• 속이 타다 — сэтгэл түгшиж шатах; 속이 시원하다 — сэтгэл онгойх; 속을 썩이다 — бусдын сэтгэлийг зовоох.",
      ),
      N("Mongolian body idioms overlap in surprising ways: «Гар томтой» = 손이 크다, «Нүүр зузаан» = 얼굴이 두껍다, «Элэг муутай» ≈ 간이 작다, «Ам хатуу» = 입이 무겁다.", "Монгол биеийн хэлцүүд гайхалтай давхцдаг: «Гар томтой» = 손이 크다, «Нүүр зузаан» = 얼굴이 두껍다, «Элэг муутай» ≈ 간이 작다, «Ам хатуу» = 입이 무겁다."),
    ],
    [
      ["관용 표현", "кванъён пхёхён", "idiom", "хэлц"],
      ["발이 넓다", "пари нольтта", "to know many people", "танил талтай"],
      ["눈코 뜰 새 없다", "нункхо ттыль сэ опта", "to be extremely busy", "амьсгаа авах зав үгүй"],
      ["귀가 얇다", "квига яльтта", "to be easily persuaded", "амархан итгэдэг"],
      ["입이 무겁다", "иби мугоптта", "to keep secrets", "ам хатуу"],
      ["속이 타다", "соги тхада", "to be very anxious", "сэтгэл шатах"],
    ],
    [
      ["우리 할머니는 손이 커서 음식을 늘 넉넉하게 하신다.", "ури хальмонинын сони кхосо ымщигыль ныль нонноккхаге хашинда", "Манай эмээ гар томтой тул хоолоо үргэлж элбэг хийдэг."],
      ["연말이라 눈코 뜰 새 없이 바쁘다.", "ёнмарира нункхо ттыль сэ опщи паппыда", "Жилийн эцэс болохоор амьсгаа авах зав ч үгүй завгүй байна."],
      ["그는 입이 무거워서 비밀을 털어놓아도 된다.", "кынын иби мугововосо пимирыль тхороноадо твенда", "Тэр ам хатуу тул нууцаа хэлж болно."],
      ["전문가들은 입을 모아 개혁이 필요하다고 말한다.", "чонмунгадырын ибыль моа кэхёги пхирёхадаго мальханда", "Мэргэжилтнүүд шинэчлэл хэрэгтэй гэж нэг дуугаар хэлж байна."],
    ],
    [
      ["발이 넓다 means…", "발이 넓다 гэдэг нь…", ["to have big feet", "to know many people", "to walk fast", "to travel abroad"], 1],
      ["Someone who is easily persuaded has…", "Амархан итгэдэг хүнийг юу гэдэг вэ?", ["귀가 얇다", "입이 무겁다", "간이 크다", "손이 크다"], 0],
      ["입을 모아 말하다 means…", "입을 모아 말하다 гэдэг нь…", ["to say with one voice", "to whisper", "to eat together", "to stop talking"], 0],
      ["속이 시원하다 means…", "속이 시원하다 гэдэг нь…", ["to have a cold stomach", "to feel relieved", "to be hungry", "to be anxious"], 1],
    ],
  ),
  L(
    "kc2-reading-hangeul-day",
    ["Reading: Hangeul Day and the purity of language", "Уншлага: Хангылийн өдөр ба хэлний цэвэр байдал"],
    ["Read an editorial on loanwords, Hanja and protecting Korean.", "Харь үг, ханз, солонгос хэлийг хамгаалах тухай редакцийн нийтлэл унших."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "10월 9일 한글날이 돌아올 때마다 우리말 오염에 대한 걱정이 되풀이된다. 거리의 간판은 영어로 뒤덮이고, 공공기관의 보도 자료에도 ‘케어’, ‘거버넌스’, ‘인프라’ 같은 외래어가 넘쳐난다. 노년층이나 외국인 주민이 이해하지 못하는 행정 용어는 단순한 취향의 문제가 아니라 정보 접근권의 문제이다.\n\n그렇다고 외래어를 무조건 배척하자는 것은 아니다. 언어는 살아 있는 생명체와 같아서 다른 언어와 만나며 변하기 마련이다. 한자어 역시 한때는 외래어였으나 지금은 우리말의 일부로 자리 잡았다. 문제는 대체할 쉬운 말이 있는데도 습관적으로 외국어를 쓰는 데 있다.\n\n국립국어원은 해마다 어려운 외래어를 쉬운 우리말로 바꾸는 ‘다듬은 말’을 발표하고 있다. ‘스크린 도어’ 대신 ‘안전문’, ‘굿즈’ 대신 ‘기획 상품’이 그 예이다. 세종대왕이 백성을 위해 쉬운 글자를 만들었듯이, 오늘날 우리에게 필요한 것은 모든 사람이 알아들을 수 있는 쉬운 말을 쓰려는 노력이다.",
        "Орчуулга:\n10-р сарын 9-ний Хангылийн өдөр ирэх бүрд эх хэлний бохирдлын тухай санаа зовнил давтагддаг. Гудамжны хаяг англи үгээр бүрхэгдэж, төрийн байгууллагын хэвлэлийн мэдээнд ч «кэа», «гавернанс», «инфра» гэх мэт харь үг халиж байна. Өндөр настан, гадаад иргэдийн ойлгодоггүй захиргааны нэр томьёо бол зөвхөн амтын асуудал бус мэдээлэл авах эрхийн асуудал.\n\nТэгэхдээ харь үгийг шууд үгүйсгэе гэсэн хэрэг биш. Хэл амьд биет шиг бусад хэлтэй учирч өөрчлөгдөх нь жам. Ханз гаралтай үг ч нэгэн цагт харь үг байсан боловч одоо эх хэлний нэг хэсэг болон тогтжээ. Асуудал нь орлох энгийн үг байхад зуршлаараа гадаад үг хэрэглэдэгт оршино.\n\nҮндэсний Солонгос хэлний хүрээлэн жил бүр хүнд харь үгийг энгийн солонгос үгээр солих «засварласан үг»-ийг зарладаг. «Скрийн доор»-ын оронд «안전문» (аюулгүйн хаалга), «гүдз»-ийн оронд «기획 상품» (тусгай бүтээгдэхүүн) нь жишээ. Сэжун хаан ард түмэндээ зориулж энгийн үсэг бүтээсэн шиг өнөөдөр бидэнд хэрэгтэй зүйл бол хүн бүрийн ойлгох энгийн үгийг хэрэглэх хичээл зүтгэл юм.",
      ),
      N("Mongolia has the same debate about Russian and English loanwords and about Cyrillic vs the traditional script (Монгол бичиг). Compare the arguments.", "Монголд ч орос, англи харь үг, кирилл ба уламжлалт монгол бичгийн тухай ижил маргаан бий. Үндэслэлүүдийг харьцуулаарай."),
    ],
    [
      ["오염", "оём", "pollution, contamination", "бохирдол"],
      ["간판", "канпхан", "signboard", "хаяг самбар"],
      ["행정 용어", "хэнджон ёнъо", "administrative term", "захиргааны нэр томьёо"],
      ["접근권", "чопкынквон", "right of access", "хүртэх эрх"],
      ["배척하다", "пэчхокхада", "to reject, to exclude", "үгүйсгэх, гадуурхах"],
      ["대체하다", "тэчхехада", "to replace", "орлуулах"],
      ["국립국어원", "куннипкугововон", "National Institute of Korean Language", "Үндэсний солонгос хэлний хүрээлэн"],
    ],
    [
      ["행정 용어는 정보 접근권의 문제이다.", "хэнджон ёнъонын чонбо чопкынквоне мунчжеида", "Захиргааны нэр томьёо бол мэдээлэл авах эрхийн асуудал."],
      ["대체할 쉬운 말이 있는데도 외국어를 쓴다.", "тэчхехаль шуиун мари иннындедо вегугорыль ссында", "Орлох энгийн үг байхад гадаад үг хэрэглэдэг."],
      ["‘스크린 도어’ 대신 ‘안전문’이라고 하자.", "сыкхырин тоо тэшин анджонмунирадо хаджа", "«Скрийн доор»-ын оронд «аюулгүйн хаалга» гэе."],
    ],
    [
      ["Why are hard administrative terms a serious problem?", "Хүнд захиргааны нэр томьёо яагаад ноцтой асуудал вэ?", ["They limit people's access to information.", "They are too short.", "They are in Hanja.", "They are funny."], 0],
      ["Does the author want to ban all loanwords?", "Зохиогч бүх харь үгийг хориглохыг хүсэж байна уу?", ["Yes, all of them.", "No — only to avoid them when an easy Korean word exists.", "Yes, but only English.", "The author likes loanwords more."], 1],
      ["What is 안전문?", "안전문 гэж юу вэ?", ["the Korean word proposed for “screen door”", "a bank", "a festival", "a Hanja character"], 0],
      ["What does the author compare today's effort to?", "Зохиогч өнөөгийн хичээл зүтгэлийг юутай харьцуулсан бэ?", ["King Sejong creating easy letters for the people", "building the subway", "the Olympic Games", "K-pop"], 0],
    ],
  ),
];

/* ───────────── Module 2: Classical texts ───────────── */

const m2 = [
  L(
    "kc2-hunminjeongeum",
    ["The Hunminjeongeum preface (1446)", "«Хүнминжонъым»-ий өмнөх үг (1446)"],
    ["Read King Sejong's preface in Middle Korean and modern Korean.", "Сэжун хааны өмнөх үгийг дундад үеийн ба орчин үеийн солонгосоор унших."],
    30,
    [
      T(
        "The text",
        "Бичвэр",
        "The 언해본 (Korean translation edition) of the preface begins:\n\n나랏말ᄊᆞ미 듕귁에 달아 문ᄍᆞᆼ와로 서르 ᄉᆞᄆᆞᆺ디 아니ᄒᆞᆯᄊᆡ …\n\nIn modern Korean:\n우리나라의 말이 중국과 달라 한자와 서로 통하지 아니하므로, 어리석은 백성이 말하고자 하는 바가 있어도 마침내 제 뜻을 펴지 못하는 사람이 많다. 내가 이를 불쌍히 여겨 새로 스물여덟 글자를 만드니, 사람마다 쉽게 익혀 날마다 쓰는 데 편하게 하고자 할 따름이다.",
        "Өмнөх үгийн 언해본 (солонгос орчуулгын хэвлэл) ийн эхэлнэ:\n\n나랏말ᄊᆞ미 듕귁에 달아 문ᄍᆞᆼ와로 서르 ᄉᆞᄆᆞᆺ디 아니ᄒᆞᆯᄊᆡ …\n\nОрчин үеийн солонгосоор:\n«Манай улсын хэл Хятадынхаас өөр тул ханзтай нийцэхгүй байна. Иймд мунхаг ард түмэн хэлэх юм байсан ч эцэстээ санаагаа илэрхийлж чадахгүй хүн олон. Үүнийг өрөвдөж шинээр хорин найман үсэг зохиов. Хүн бүр амархан сурч, өдөр бүр хэрэглэхэд хялбар болгохыг л зорьсон юм.»",
      ),
      T(
        "What to notice",
        "Анзаарах зүйл",
        "• Old letters: ᆞ (arae-a, a vowel now lost), ㅿ, ㆁ and ㆆ are no longer used.\n• 듕귁 = 중국: old spelling before palatalisation (ㄷ → ㅈ before i/y).\n• Endings you know from C1: -므로 (because), -고자 하다 (intend), -(으)ㄹ 따름이다 (merely). The modern translation uses exactly the formal grammar you learned.\n• The message: writing is a right of ordinary people (백성), not only of scholars. This is why 한글날 (9 October) is a national holiday and UNESCO lists the Hunminjeongeum Haerye as Memory of the World (1997).",
        "• Хуучин үсгүүд: ᆞ (арэ-а, одоо алга болсон эгшиг), ㅿ, ㆁ, ㆆ одоо хэрэглэгддэггүй.\n• 듕귁 = 중국: зөөлрөлтөөс (i/y-ийн өмнө ㄷ → ㅈ) өмнөх хуучин бичлэг.\n• C1-ээс мэдэх нөхцөлүүд: -므로 (…тул), -고자 하다 (…хэмээн зорих), -(으)ㄹ 따름이다 (…л). Орчин үеийн орчуулга яг таны сурсан албан дүрмийг хэрэглэжээ.\n• Санаа: бичиг бол зөвхөн эрдэмтдийн бус энгийн ард түмний (백성) эрх. Тиймээс 한글날 (10-р сарын 9) үндэсний баяр бөгөөд ЮНЕСКО «Хүнминжонъым Хэрье»-г Дэлхийн санах ой (1997)-д бүртгэсэн.",
      ),
      N("Mongolian parallel: the ’Phags-pa script (дөрвөлжин бичиг) was created for the Yuan empire in 1269; scholars have long discussed whether it influenced the shapes of some Hangeul letters.", "Монгол дахь зүйрлэл: Юань гүрэнд 1269 онд дөрвөлжин бичиг (Пагва бичиг) зохиосон; энэ нь зарим Хангыль үсгийн хэлбэрт нөлөөлсөн эсэхийг эрдэмтэд удаан хэлэлцсээр ирсэн."),
    ],
    [
      ["훈민정음", "хунминджонъым", "Hunminjeongeum (“correct sounds to teach the people”)", "Хүнминжонъым"],
      ["백성", "пэксон", "the common people (historical)", "ард түмэн"],
      ["어리석다", "ориссокта", "to be foolish, ignorant", "мунхаг"],
      ["불쌍히 여기다", "пульссанхи ёгида", "to take pity on", "өрөвдөх"],
      ["익히다", "икхида", "to learn, to master", "сурч эзэмших"],
      ["중세 국어", "чунсе кугово", "Middle Korean", "дундад үеийн солонгос хэл"],
    ],
    [
      ["나라의 말이 중국과 달라 한자와 서로 통하지 아니하므로…", "нарае мари чунгукква таля ханджава соро тхонхаджи анихамыро", "Улсын хэл Хятадынхаас өөр тул ханзтай нийцэхгүй байна…"],
      ["새로 스물여덟 글자를 만드니…", "сэро сымуллёдоль кыльчжарыль мандыни", "Шинээр хорин найман үсэг зохиов…"],
      ["날마다 쓰는 데 편하게 하고자 할 따름이다.", "нальмада ссынын те пхёнхаге хагоджа халь ттарымида", "Өдөр бүр хэрэглэхэд хялбар болгохыг л зорьсон юм."],
    ],
    [
      ["How many letters did King Sejong create?", "Сэжун хаан хэдэн үсэг зохиосон бэ?", ["24", "28", "40", "14"], 1],
      ["Why were the letters created?", "Үсгийг яагаад зохиосон бэ?", ["so ordinary people could express themselves", "to replace Chinese in China", "for scholars only", "for trade with Mongolia"], 0],
      ["듕귁 is the old spelling of…", "듕귁 нь юуны хуучин бичлэг вэ?", ["중국", "한국", "몽골", "일본"], 0],
      ["Which C1 ending appears in the modern translation?", "Орчин үеийн орчуулгад аль C1 нөхцөл гарсан бэ?", ["-(으)ㄹ 따름이다", "-더라고요", "-네요", "-ㄹ게요"], 0],
    ],
  ),
  L(
    "kc2-hanmun-quotes",
    ["Classical Chinese in Korean: quotations from the Analects", "Солонгос дахь сонгодог хятад: «Лүнь юй»-гаас ишлэл"],
    ["Read famous 한문 sayings with their Korean readings and use them in writing.", "Алдарт 한문 ишлэлийг солонгос уншлагатай нь уншиж, бичигт хэрэглэх."],
    25,
    [
      T(
        "Five sayings every educated Korean knows",
        "Боловсролтой солонгос хүн бүрийн мэдэх таван ишлэл",
        "Korean scholars read Chinese classics with Korean pronunciation and grammar markers (토). Sayings from 논어 (the Analects) are still quoted in speeches and essays:\n• 學而時習之 不亦說乎 — 학이시습지 불역열호: “To learn and practise it in time — is that not a joy?”\n• 溫故知新 — 온고지신: review the old to learn the new.\n• 過猶不及 — 과유불급: too much is as bad as too little.\n• 三人行 必有我師 — 삼인행 필유아사: among three people walking, one will be my teacher.\n• 己所不欲 勿施於人 — 기소불욕 물시어인: do not do to others what you do not want for yourself.",
        "Солонгос эрдэмтэд хятад сонгодгийг солонгос дуудлага, дүрмийн тэмдэглэгээ (토)-тэй уншдаг. 논어 («Лүнь юй»)-гийн ишлэлийг илтгэл, эсээнд одоо ч иш татдаг:\n• 學而時習之 不亦說乎 — 학이시습지 불역열호: «Сурч, цаг тухайд нь давтах — баяр биш гэж үү?»\n• 溫故知新 — 온고지신: хуучнаа давтаж шинийг мэдэх.\n• 過猶不及 — 과유불급: хэтэрсэн нь дутсантай адил.\n• 三人行 必有我師 — 삼인행 필유아사: гурван хүн явахад нэг нь миний багш байх нь гарцаагүй.\n• 己所不欲 勿施於人 — 기소불욕 물시어인: өөрийн хүсэхгүй зүйлийг бусдад бүү үйлд.",
      ),
      T(
        "Using them in modern Korean",
        "Орчин үеийн солонгос хэлэнд хэрэглэх",
        "These quotations usually appear as nouns:\n• 과유불급이라는 말처럼 운동도 지나치면 해롭다.\n• 온고지신의 자세로 전통을 새롭게 해석해야 한다.\n• 공자는 “기소불욕 물시어인”이라고 하였다.\nNote the formal citation verb 하였다 (= 했다) and -(이)라는 말처럼 (as the saying goes). One well-chosen classical quotation gives an essay authority; explaining it in plain Korean right after shows real mastery.",
        "Эдгээр ишлэл ихэвчлэн нэр үг болж гардаг:\n• 과유불급이라는 말처럼 운동도 지나치면 해롭다 (Хэтэрсэн нь дутсантай адил гэдэгчлэн дасгал ч хэтэрвэл хортой).\n• 온고지신의 자세로 전통을 새롭게 해석해야 한다.\n• 공자는 “기소불욕 물시어인”이라고 하였다.\nАлбан ишлэлийн үйл үг 하였다 (= 했다), -(이)라는 말처럼 (…гэдэгчлэн)-г анзаар. Сайн сонгосон нэг сонгодог ишлэл эсээнд эрх мэдэл өгнө; дараа нь энгийн солонгосоор тайлбарлах нь жинхэнэ эзэмшлийг харуулна.",
      ),
      N("Mongolian readers may know some of these from Chinese or from Mongolian translations of Confucius («Хэтэрсэн нь дутсантай адил»).", "Монгол уншигчид эдгээрийн заримыг хятад хэлнээс эсвэл Күнзийн монгол орчуулгаас («Хэтэрсэн нь дутсантай адил») мэдэж магадгүй."),
    ],
    [
      ["한문", "ханмун", "Classical Chinese (as written in Korea)", "сонгодог хятад бичиг"],
      ["논어", "ноно", "the Analects", "«Лүнь юй»"],
      ["공자", "конджа", "Confucius", "Күнз"],
      ["온고지신", "онгоджишин", "learn the new by reviewing the old", "хуучнаа давтаж шинийг мэдэх"],
      ["과유불급", "квауюбульгып", "too much is as bad as too little", "хэтэрсэн нь дутсантай адил"],
      ["인용하다", "инёнхада", "to quote", "иш татах"],
    ],
    [
      ["과유불급이라는 말처럼 운동도 지나치면 해롭다.", "квауюбульгыбиранын мальчхором ундондо чиначхимён хэропта", "Хэтэрсэн нь дутсантай адил гэдэгчлэн дасгал ч хэтэрвэл хортой."],
      ["온고지신의 자세로 전통을 새롭게 해석해야 한다.", "онгоджишине часеро чонтхоныль сэропке хэсокхэя ханда", "Хуучнаа давтаж шинийг мэдэх хандлагаар уламжлалыг шинээр тайлбарлах ёстой."],
      ["공자는 ‘기소불욕 물시어인’이라고 하였다.", "конджанын кисобульёк мульшиоинирадо хаёотта", "Күнз «Өөрийн хүсэхгүйг бусдад бүү үйлд» гэжээ."],
    ],
    [
      ["과유불급 means…", "과유불급 гэдэг нь…", ["too much is as bad as too little", "the more the better", "study every day", "respect teachers"], 0],
      ["Which saying is the “golden rule”?", "Аль ишлэл «алтан дүрэм» вэ?", ["기소불욕 물시어인", "온고지신", "삼인행 필유아사", "학이시습지"], 0],
      ["하였다 is…", "하였다 нь…", ["a formal written form of 했다", "a question", "a future tense", "a Hanja character"], 0],
      ["What shows real mastery when quoting?", "Ишлэл хийхэд юу жинхэнэ эзэмшлийг харуулдаг вэ?", ["explaining it in plain Korean right after", "quoting five in a row", "writing it only in Hanja", "never quoting"], 0],
    ],
  ),
  L(
    "kc2-middle-korean-grammar",
    ["How Korean changed: from Middle to modern Korean", "Солонгос хэл хэрхэн өөрчлөгдсөн бэ: дундадаас орчин үе хүртэл"],
    ["Understand sound changes and old endings you meet in dramas, songs and place names.", "Драм, дуу, газрын нэрэнд тааралддаг авиа өөрчлөлт, хуучин нөхцөлийг ойлгох."],
    25,
    [
      T(
        "Sound changes",
        "Авианы өөрчлөлт",
        "• 구개음화 (palatalisation): 디 → 지, 티 → 치. 텬디 (天地) → 천지; 듕귁 → 중국. This is why 굳이 is still pronounced [구지].\n• 두음 법칙 (initial-sound rule): Sino-Korean ㄹ and ㄴ at the start of a word change: 력사 → 역사, 녀자 → 여자, 로동 → 노동. North Korea keeps the old forms (력사, 녀자, 로동) — useful for module 5.\n• 원순모음화 (rounding): 블 → 불, 믈 → 물 after ㅁ, ㅂ, ㅍ.\n• Loss of ᆞ: ᄒᆞᄂᆞᆯ → 하늘 (sky).",
        "• 구개음화 (зөөлрөлт): 디 → 지, 티 → 치. 텬디 (天地) → 천지; 듕귁 → 중국. Тиймээс 굳이-г одоо ч [구지] гэж дууддаг.\n• 두음 법칙 (эхний авианы дүрэм): ханз гаралтай үгийн эхэнд ㄹ, ㄴ өөрчлөгдөнө: 력사 → 역사, 녀자 → 여자, 로동 → 노동. Хойд Солонгос хуучин хэлбэрээ (력사, 녀자, 로동) хадгалдаг — 5-р модульд хэрэгтэй.\n• 원순모음화 (уруулжилт): ㅁ, ㅂ, ㅍ-ийн дараа 블 → 불, 믈 → 물.\n• ᆞ алга болсон: ᄒᆞᄂᆞᆯ → 하늘 (тэнгэр).",
      ),
      T(
        "Old grammar that survives",
        "Амьд үлдсэн хуучин дүрэм",
        "• -사옵니다, -나이다, -소서: very humble old endings used in historical dramas, prayers and petitions: 전하, 통촉하여 주시옵소서 (Your Majesty, please consider this carefully).\n• -(으)ㄹ진대 = since, if (literary): 사정이 이러할진대 어찌 가만히 있겠는가.\n• -(으)ㄴ즉 = as for, since: 듣건대 / 들은즉 (according to what I heard).\n• 이옵니다 / 하옵니다 in old-style letters.\nYou do not need to produce these, but recognising them lets you enjoy 사극 and understand old documents, temple signs and memorials.",
        "• -사옵니다, -나이다, -소서: түүхэн драм, залбирал, өргөдөлд хэрэглэдэг маш даруу хуучин нөхцөл: 전하, 통촉하여 주시옵소서 (Эзэн хаан минь, анхааралтай авч үзнэ үү).\n• -(으)ㄹ진대 = …тул, …бол (уран): 사정이 이러할진대 어찌 가만히 있겠는가 (Байдал ийм байхад яаж тайван суух билээ).\n• -(으)ㄴ즉 = …-ын хувьд, …тул: 듣건대 / 들은즉 (сонссоноор).\n• Хуучин хэв маягийн захидалд 이옵니다 / 하옵니다.\nЭдгээрийг хэрэглэх шаардлагагүй ч таньж мэдвэл 사극-ийг таашааж, хуучин баримт бичиг, сүмийн бичээс, дурсгалын бичвэрийг ойлгоно.",
      ),
      N("Mongolian also changed: Classical Mongolian script still writes older forms («ᠠᠭᠤᠯᠠ» agula) while speech says «уул». Both languages show how spelling preserves history.", "Монгол хэл ч өөрчлөгдсөн: уламжлалт бичиг хуучин хэлбэрийг («agula») бичдэг бол ярианд «уул» гэдэг. Хоёр хэл хоёулаа бичлэг түүхийг хадгалдгийг харуулна."),
    ],
    [
      ["구개음화", "кугэымхва", "palatalisation", "зөөлрөлт"],
      ["두음 법칙", "туым попчхик", "initial-sound rule", "эхний авианы дүрэм"],
      ["역사", "ёкса", "history", "түүх"],
      ["전하", "чонха", "Your Majesty", "эзэн хаан минь"],
      ["통촉하다", "тхончхокхада", "to consider carefully (to a king)", "анхааралтай авч үзэх"],
      ["사극", "сагык", "historical drama", "түүхэн жүжиг"],
    ],
    [
      ["남한에서는 ‘역사’, 북한에서는 ‘력사’라고 쓴다.", "намханесонын ёкса, пукханесонын рёксарадо ссында", "Өмнөд Солонгост «ёкса», Хойд Солонгост «рёкса» гэж бичнэ."],
      ["전하, 통촉하여 주시옵소서.", "чонха, тхончхокхаё чушиопсосо", "Эзэн хаан минь, анхааралтай авч үзнэ үү."],
      ["사정이 이러할진대 어찌 가만히 있겠는가.", "саджони иророхальджиндэ оччи каманхи иккеннынга", "Байдал ийм байхад яаж тайван суух билээ."],
    ],
    [
      ["Why is 굳이 pronounced [구지]?", "굳이 яагаад [구지] гэж дуудагддаг вэ?", ["palatalisation", "the initial-sound rule", "a spelling mistake", "loss of ᆞ"], 0],
      ["South 노동 = North…", "Өмнөд 노동 = Хойд…", ["로동", "노둥", "누동", "로둥"], 0],
      ["통촉하여 주시옵소서 is said to…", "통촉하여 주시옵소서-г хэнд хэлдэг вэ?", ["a king", "a child", "a waiter", "a friend"], 0],
      ["ᄒᆞᄂᆞᆯ became…", "ᄒᆞᄂᆞᆯ юу болсон бэ?", ["하늘", "한울", "하나", "한글"], 0],
    ],
  ),
  L(
    "kc2-sijo-and-gasa",
    ["Classical poetry: sijo masters and gasa", "Сонгодог яруу найраг: сижогийн мастерууд ба гаса"],
    ["Compare sijo by Jeong Mongju and Yi Bangwon, and meet the long gasa form.", "Чон Монжү, И Банвоны сижог харьцуулж, гаса хэмээх урт хэлбэртэй танилцах."],
    30,
    [
      T(
        "A famous exchange (1392)",
        "Алдарт харилцан шүлэг (1392)",
        "At the end of Goryeo, Yi Bangwon (later King Taejong) tested the loyal minister Jeong Mongju with a sijo:\n\n이런들 어떠하며 저런들 어떠하리\n만수산 드렁칡이 얽혀진들 어떠하리\n우리도 이같이 얽혀져 백 년까지 누리리라 (하여가)\n\nJeong Mongju answered:\n\n이 몸이 죽고 죽어 일백 번 고쳐 죽어\n백골이 진토되어 넋이라도 있고 없고\n임 향한 일편단심이야 가실 줄이 있으랴 (단심가)\n\nSoon after, Jeong Mongju was killed at Seonjuk Bridge in Kaesong. The two poems are still taught as a contrast between flexibility and loyalty.",
        "Горёогийн төгсгөлд И Банвон (хожмын Тэжун хаан) үнэнч сайд Чон Монжүг сижогоор шалгажээ:\n\n«Ингэсэн ч яадаг, тэгсэн ч яадаг билээ\nМансү уулын зэрлэг ороонго орооцолдсон ч яадаг билээ\nБид ч ингэж орооцолдон зуун жил жаргая» (하여가)\n\nЧон Монжү хариулав:\n\n«Энэ бие үхэж үхэж, зуун удаа дахин үхэж\nЦагаан яс шороо болж, сүнс байх эсэх нь хамаагүй\nЭзэндээ зориулсан ганц чин сэтгэл минь хувирах уу» (단심가)\n\nУдалгүй Чон Монжүг Кэсоны Сонжүк гүүрэн дээр алжээ. Хоёр шүлгийг уян хатан байдал ба үнэнч байдлын эсрэгцэл болгон одоо ч заадаг.",
      ),
      T(
        "Reading the language; gasa",
        "Хэлийг унших; гаса",
        "Grammar: -(으)ㄴ들 어떠하리 (what harm if…?) and -(으)랴 (how could…?) from C1 module 7; 일편단심 (一片丹心) = a single red heart = total loyalty, now a common 사자성어; -고 -고 repetition (죽고 죽어) for emphasis.\n\n가사 (gasa) is a longer form in 4-4 rhythm with no fixed length, popular in the Joseon dynasty. 정철 (Jeong Cheol)'s 관동별곡 (1580) describes a journey through the Diamond Mountains (금강산). Gasa mix travel writing, philosophy and praise of nature, a little like Mongolian 'магтаал' (praise songs) of mountains.",
        "Дүрэм: C1-ийн 7-р модулийн -(으)ㄴ들 어떠하리 (…бол яадаг юм) ба -(으)랴 (яаж … билээ); 일편단심 (一片丹心) = ганц улаан зүрх = бүрэн үнэнч байдал, одоо түгээмэл 사자성어; онцлох зорилгоор -고 -고 давтах (죽고 죽어).\n\n가사 (гаса) нь 4-4 хэмнэлтэй, тогтсон урт хэмжээгүй урт хэлбэр, Чосон улсын үед дэлгэрсэн. 정철 (Чон Чол)-ийн 관동별곡 (1580) нь Алмаазан уулс (금강산)-аар аялсан тухай. Гаса нь аяллын тэмдэглэл, гүн ухаан, байгалийн магтаалыг хольдог нь монгол уулсын магтаалтай төстэй.",
      ),
      N("Discussion: Mongolian history has its own stories of loyalty to a fallen dynasty. How would a Mongolian poet express 일편단심?", "Хэлэлцүүлэг: Монголын түүхэнд ч унасан улс гүрэнд үнэнч байсан түүх бий. Монгол яруу найрагч 일편단심-г хэрхэн илэрхийлэх бол?"),
    ],
    [
      ["얽히다", "ольккхида", "to be entangled", "орооцолдох"],
      ["백골", "пэкголь", "white bones, skeleton", "цагаан яс"],
      ["넋", "нок", "soul, spirit", "сүнс"],
      ["일편단심", "ильпхёндансим", "single-hearted loyalty", "ганц чин сэтгэл"],
      ["충신", "чхуншин", "loyal subject", "үнэнч түшмэл"],
      ["가사", "каса", "gasa (long classical verse)", "гаса (урт шүлэг)"],
    ],
    [
      ["이런들 어떠하며 저런들 어떠하리.", "ирондыль оттохамё чорондыль оттохари", "Ингэсэн ч яадаг, тэгсэн ч яадаг билээ."],
      ["임 향한 일편단심이야 가실 줄이 있으랴.", "им хянхан ильпхёндансимия кашиль чури иссырья", "Эзэндээ зориулсан ганц чин сэтгэл минь хувирах уу."],
      ["정몽주는 고려의 마지막 충신으로 불린다.", "чонмонджунын корёе маджимак чхуншиныро пуллинда", "Чон Монжүг Горёогийн сүүлчийн үнэнч түшмэл гэдэг."],
    ],
    [
      ["What is Yi Bangwon's poem asking?", "И Банвоны шүлэг юу асууж байна вэ?", ["Why not join us, like tangled vines?", "Where is the king?", "Can you lend me money?", "Will it rain?"], 0],
      ["Jeong Mongju's answer expresses…", "Чон Монжүгийн хариу юуг илэрхийлсэн бэ?", ["unchanging loyalty", "agreement", "fear", "love of nature"], 0],
      ["일편단심 means…", "일편단심 гэдэг нь…", ["single-hearted loyalty", "one piece of paper", "a broken heart", "a red flag"], 0],
      ["A 가사 differs from a sijo in that it is…", "가사 нь сижогоос юугаараа ялгаатай вэ?", ["much longer, with no fixed length", "only three syllables", "always in Hanja", "a modern rap form"], 0],
    ],
  ),
  L(
    "kc2-reading-tripitaka",
    ["Reading: the Tripitaka Koreana and the Mongol invasions", "Уншлага: Солонгосын Гурван аймаг судар ба Монголын довтолгоо"],
    ["Read a museum-style text about the 팔만대장경 and its historical context.", "팔만대장경 ба түүний түүхэн нөхцөлийн тухай музейн маягийн бичвэр унших."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "합천 해인사에 보관된 팔만대장경은 고려 시대인 1236년부터 1251년까지 16년에 걸쳐 제작된 불교 경전 목판이다. 경판의 수가 8만 1천여 장에 달해 ‘팔만’대장경이라는 이름이 붙었다.\n\n당시 고려는 몽골의 거듭된 침입으로 국토가 황폐해진 상황이었다. 앞서 만든 초조대장경마저 몽골군에 의해 불타 버리자, 고려 조정은 부처의 힘으로 나라를 지키고자 하는 염원을 담아 다시 대장경을 새겼다. 수만 개의 글자가 마치 한 사람이 쓴 듯 고르고, 오자가 거의 없다는 점은 오늘날에도 경이로움을 자아낸다.\n\n대장경을 보관하는 장경판전은 자연 환기와 습도 조절이 가능하도록 설계되어, 750여 년 동안 경판이 썩지 않고 보존될 수 있었다. 장경판전은 1995년 유네스코 세계문화유산으로, 팔만대장경은 2007년 세계기록유산으로 지정되었다. 전쟁의 고통 속에서 피어난 이 문화유산은 역설적으로 오늘날 두 나라의 역사를 함께 되돌아보게 하는 계기가 되기도 한다.",
        "Орчуулга:\nХапчхоны Хэин сүмд хадгалагдаж буй «Палман тэжангёон» (Наян мянган ширхэг модон бар бүхий судар) бол Горёогийн үед 1236–1251 онд 16 жилийн турш бүтээсэн буддын судрын модон бар юм. Бар нь 81 мянга гаруй ширхэгт хүрдэг тул «наян мянган» судар гэж нэрлэгджээ.\n\nТэр үед Горёо Монголын удаа дараагийн довтолгооны улмаас газар нутаг нь сүйрсэн байдалтай байв. Өмнө нь бүтээсэн анхны судар хүртэл Монголын цэргийн гарт шатсаны дараа Горёогийн ордон Бурханы хүчээр улсаа хамгаалах хүслээ шингээж, сударыг дахин сийлжээ. Хэдэн арван мянган үсэг нэг хүн бичсэн мэт жигд, алдаа бараг байхгүй нь өнөөдөр ч гайхшрал төрүүлдэг.\n\nСударыг хадгалдаг Жангёнпанжон нь байгалийн агаар сэлгэлт, чийгшлийн зохицуулалттай байхаар төлөвлөгдсөн тул 750 гаруй жилийн турш бар ялзралгүй хадгалагдаж чаджээ. Жангёнпанжон 1995 онд ЮНЕСКО-гийн Дэлхийн соёлын өв, «Палман тэжангёон» 2007 онд Дэлхийн баримтат өвд бүртгэгдсэн. Дайны зовлонгийн дунд цэцэглэсэн энэ соёлын өв парадокс байдлаар өнөөдөр хоёр улсын түүхийг хамтдаа эргэн харах шалтгаан болдог.",
      ),
      N("Grammar in context: -에 걸쳐 (over a period), -에 달하다 (to reach), -마저 (even), -(으)자 (as soon as), 마치 …듯 (as if), 역설적으로 (paradoxically).", "Агуулга дахь дүрэм: -에 걸쳐 (…турш), -에 달하다 (…-д хүрэх), -마저 (…хүртэл), -(으)자 (…мөдөө), 마치 …듯 (яг … мэт), 역설적으로 (парадокс байдлаар)."),
    ],
    [
      ["대장경", "тэджангён", "Buddhist canon (Tripitaka)", "Ганжуур, буддын судрын цоморлиг"],
      ["목판", "мокпхан", "woodblock", "модон бар"],
      ["황폐하다", "хванпхехада", "to be devastated", "сүйрэх, эзгүйрэх"],
      ["염원", "ёмвон", "earnest wish", "чин хүсэл"],
      ["오자", "оджа", "typo, misprint", "алдаатай үсэг"],
      ["환기", "хванги", "ventilation", "агаар сэлгэлт"],
      ["역설적으로", "ёксольчжогыро", "paradoxically", "парадокс байдлаар"],
    ],
    [
      ["대장경은 16년에 걸쳐 제작되었다.", "тэджангёнын щимнюкнёне кольчхё чеджактвеотта", "Сударыг 16 жилийн турш бүтээсэн."],
      ["경판의 수가 8만 1천여 장에 달한다.", "кёнпхане суга пхальман ильчхонъё чанъе тарханда", "Барын тоо 81 мянга гаруйд хүрдэг."],
      ["수만 개의 글자가 마치 한 사람이 쓴 듯 고르다.", "суман кэе кыльчжага мачхи хан сарами ссын тыт корыда", "Хэдэн арван мянган үсэг яг нэг хүн бичсэн мэт жигд."],
    ],
    [
      ["Why is it called 팔만대장경?", "Яагаад 팔만대장경 гэж нэрлэсэн бэ?", ["it has over 80,000 woodblocks", "it was made in 8 years", "it cost 80,000 coins", "it has 8 volumes"], 0],
      ["Why was it carved again?", "Яагаад дахин сийлсэн бэ?", ["the first one was burned during the Mongol invasions", "the king wanted a bigger one", "the monks lost it at sea", "it was sold to China"], 0],
      ["How did the blocks survive 750 years?", "Бар 750 жил яаж хадгалагдсан бэ?", ["the hall's natural ventilation and humidity control", "they were kept in a freezer", "they were repainted every year", "they were hidden underground"], 0],
      ["What does 역설적으로 add to the last sentence?", "Сүүлийн өгүүлбэрт 역설적으로 юу нэмдэг вэ?", ["a paradox: war's suffering now brings the two nations to reflect together", "a number", "an apology", "a question"], 0],
    ],
  ),
];

export const koreanC2Part1: Module[] = [
  mod(1, "hanja-in-depth", bi("Hanja and Sino-Korean in depth", "Ханз ба ханз гаралтай үгс гүнзгий"), bi("Hanja roots, native vs Sino-Korean registers, homonyms and puns, body idioms and a reading on Hangeul Day.", "Ханз язгуур, уугуул ба ханз гаралтай үгийн хэв маяг, ижил дуудлагатай үг, үгийн тоглоом, биеийн хэлц, Хангылийн өдрийн уншлага."), m1),
  mod(2, "classical-texts", bi("Classical texts", "Сонгодог бичвэрүүд"), bi("The Hunminjeongeum preface, the Analects in Korea, Middle Korean, classical sijo and gasa, and the Tripitaka Koreana.", "«Хүнминжонъым»-ий өмнөх үг, Солонгос дахь «Лүнь юй», дундад үеийн солонгос хэл, сонгодог сижо, гаса, «Палман тэжангёон»."), m2),
];
