import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Mastery C2, modules 1–2, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 1: The history of written Japanese ───────────── */

const m1 = [
  L(
    "jc2-kanji-arrives",
    ["Kanji arrives in Japan", "Ханз Японд ирсэн нь"],
    ["Chinese writing, kanbun and kundoku.", "Хятад бичиг, канбүн ба күндокү."],
    17,
    [
      T(
        "Writing in a foreign script",
        "Харь бичгээр бичих",
        "Japanese had no writing system of its own. Chinese characters came via Korea from around the 4th–5th centuries, with Buddhist texts and Confucian classics. Early Japanese wrote in 漢文 (classical Chinese) — and then invented 訓読 (kundoku), a way of reading Chinese as Japanese: small marks (返り点 such as レ, 一・二) show the order to read characters in, and 送り仮名 add Japanese endings.\n\n学而時習之 → 学びて 時に 之を 習ふ (Learn and practise it at the right times — the opening of the Analects).\n\nThis is why kanji have 音読み (Chinese-derived readings) and 訓読み (native Japanese readings): 山 = サン / やま.",
        "Япон хэл өөрийн бичиггүй байсан. Хятад ханз 4–5-р зууны орчимд Солонгосоор дамжин буддын судар, Күнзийн сонгодог зохиолын хамт ирсэн. Эртний японууд 漢文 (сонгодог хятад хэл)-ээр бичдэг байсан — дараа нь 訓読 (күндокү) буюу хятад бичвэрийг японоор унших аргыг зохиосон: жижиг тэмдэг (返り点, жишээ нь レ, 一・二) ханзыг унших дарааллыг заадаг, 送り仮名 япон нөхцөл нэмдэг.\n\n学而時習之 → 学びて 時に 之を 習ふ (Сурч, зохих цагт нь давтах — «Шүүмжлэл ярианы» эхлэл).\n\nИймээс ханз 音読み (хятадаас гаралтай дуудлага), 訓読み (уугуул япон дуудлага)-тай: 山 = サン / やま.",
      ),
      N("Mongolian has its own parallel: Uyghur-based Mongolian script came from outside too, and Buddhist translation shaped the written language — compare how kundoku domesticated Chinese.", "Монголд ч ижил төстэй түүх бий: уйгаржин монгол бичиг гаднаас орж ирсэн бөгөөд буддын орчуулга бичгийн хэлийг хэлбэржүүлсэн — күндокү хятад бичгийг хэрхэн өөриймсүүлснийг харьцуулаарай."),
    ],
    [
      ["漢文", "канбүн", "classical Chinese text", "сонгодог хятад бичвэр"],
      ["訓読", "күндокү", "reading Chinese as Japanese", "хятадыг японоор унших"],
      ["返り点", "каэритэн", "reading-order marks", "унших дарааллын тэмдэг"],
      ["送り仮名", "окүригана", "kana endings after kanji", "ханзын араас нэмэх кана"],
      ["音読み", "он'ёми", "Chinese-derived reading", "хятад дуудлага"],
      ["訓読み", "күн'ёми", "native Japanese reading", "япон дуудлага"],
    ],
    [
      ["漢字は 朝鮮半島を 経て 日本に 伝わった。", "канжи ва чёосэн хантоо о хэтэ нихон ни цүтаватта.", "Ханз Солонгосын хойгоор дамжин Японд дэлгэрсэн."],
      ["返り点に 従って 漢文を 読む。", "каэритэн ни шитагаттэ канбүн о ёмү.", "Унших дарааллын тэмдгийн дагуу хятад бичвэр уншина."],
      ["「山」の 音読みは サン、訓読みは やまで ある。", "яма но он'ёми ва сан, күн'ёми ва яма дэ арү.", "«山»-ын хятад дуудлага нь сан, япон дуудлага нь яма."],
    ],
    [
      ["訓読 is…", "訓読 бол…", ["a method of reading Chinese as Japanese", "a Japanese alphabet", "a type of poem", "a dictionary"], 0],
      ["返り点 show…", "返り点 нь… -ыг заадаг", ["the order to read characters", "the tone", "the speaker", "the date"], 0],
      ["訓読み of 山 is…", "山-ийн 訓読み нь…", ["やま", "サン", "セン", "ザン"], 0],
      ["Kanji reached Japan mainly via…", "Ханз Японд голчлон… -аар дамжин ирсэн", ["the Korean peninsula", "Mongolia", "India directly", "Russia"], 0],
    ],
  ),
  L(
    "jc2-manyogana",
    ["Man'yōgana", "Маньёогана"],
    ["Kanji used for sound in the Man'yōshū.", "«Маньёошюү»-д дуудлагаар хэрэглэсэн ханз."],
    16,
    [
      T(
        "Kanji as phonetic letters",
        "Ханзыг авиа тэмдэглэх үсэг болгох",
        "To write Japanese words and names, scribes used kanji purely for their sound, ignoring the meaning: 夜麻 = やま (mountain), 波流 = はる (spring). This is 万葉仮名, named after the 万葉集 (Man'yōshū, compiled c. 759), Japan's oldest poetry anthology of about 4,500 poems by emperors, soldiers and farmers.\n\nMan'yōgana also preserves sounds lost later: scholars found that Old Japanese distinguished two kinds of some syllables (上代特殊仮名遣い), suggesting eight vowels rather than five — a debated topic.",
        "Япон үг, нэрийг бичихийн тулд бичээчид ханзыг утгыг нь үл хайхран зөвхөн дуудлагаар нь хэрэглэдэг байв: 夜麻 = やま (уул), 波流 = はる (хавар). Үүнийг 万葉集 (Маньёошюү, 759 оны орчим эмхэтгэсэн, эзэн хаад, цэрэг, тариачдын 4,500 орчим шүлэгтэй Японы хамгийн эртний шүлгийн түүвэр)-ын нэрээр 万葉仮名 гэдэг.\n\nМаньёогана хожим алдагдсан авиаг ч хадгалсан: эрдэмтэд эртний япон хэл зарим үеийг хоёр төрлөөр ялгадаг байсныг (上代特殊仮名遣い) олж, таван биш найман эгшиг байсан байж магадгүй гэж үздэг — маргаантай сэдэв.",
      ),
    ],
    [
      ["万葉集", "маньёошюү", "the Man'yōshū anthology", "«Маньёошюү» түүвэр"],
      ["万葉仮名", "маньёогана", "kanji used phonetically", "дуудлагын ханз"],
      ["表音", "хёоон", "phonetic", "авиа тэмдэглэх"],
      ["表意", "хёои", "ideographic", "утга тэмдэглэх"],
      ["歌集", "кашюү", "poetry anthology", "шүлгийн түүвэр"],
      ["編纂", "хэнсан", "compilation", "эмхэтгэл"],
    ],
    [
      ["万葉集は 8世紀に 編纂された。", "маньёошюү ва хасэйки ни хэнсан сарэта.", "«Маньёошюү»-г 8-р зуунд эмхэтгэсэн."],
      ["万葉仮名では 漢字を 表音的に 用いた。", "маньёогана дэ ва канжи о хёоонтэки ни мочиита.", "Маньёоганад ханзыг авиа тэмдэглэх зорилгоор хэрэглэсэн."],
      ["万葉集には 防人の 歌も 収められて いる。", "маньёошюү ни ва сакимори но ута мо осамэрарэтэ ирү.", "«Маньёошюү»-д хилийн цэргийн дуу ч багтсан."],
    ],
    [
      ["In man'yōgana, 波流 is read…", "Маньёоганад 波流-г… гэж уншина", ["はる", "なみ", "ながれ", "はりゅう"], 0],
      ["The Man'yōshū is…", "«Маньёошюү» бол…", ["Japan's oldest poetry anthology", "a history of Japan", "a Buddhist sutra", "a novel"], 0],
      ["表音 means…", "表音 гэдэг нь…", ["phonetic", "ideographic", "a poem", "a sound effect"], 0],
      ["Old Japanese may have had…", "Эртний япон хэл… байсан байж магадгүй", ["eight vowels", "three vowels", "tones", "no consonants"], 0],
    ],
  ),
  L(
    "jc2-birth-of-kana",
    ["The birth of hiragana and katakana", "Хирагана, катакана үүссэн нь"],
    ["From cursive kanji and Buddhist margins.", "Ханзын бичмэл хэлбэр ба буддын тайлбараас."],
    16,
    [
      T(
        "Two syllabaries",
        "Хоёр үеийн цагаан толгой",
        "• ひらがな developed from cursive (草書) forms of man'yōgana in the 9th century: 安 → あ, 以 → い, 宇 → う. It was associated with women's writing (女手) and poetry, and made the Heian prose classics possible.\n• カタカナ developed from parts of kanji, used by Buddhist monks to annotate Chinese texts: 阿 → ア (left part), 伊 → イ, 江 → エ.\n\nThe いろは歌 (Iroha poem) uses every kana exactly once and was the traditional ordering:\nいろはにほへと ちりぬるを わかよたれそ つねならむ… (Though the colours are fragrant, they scatter — who in our world lasts forever?) — a Buddhist reflection on impermanence.",
        "• ひらがな 9-р зуунд маньёоганын бичмэл (草書) хэлбэрээс үүссэн: 安 → あ, 以 → い, 宇 → う. Эмэгтэйчүүдийн бичиг (女手), яруу найрагтай холбоотой байсан бөгөөд Хэйаны үеийн сонгодог зохиолыг боломжтой болгосон.\n• カタカナ буддын лам нар хятад бичвэрт тайлбар хийхэд хэрэглэж байсан ханзын хэсгээс үүссэн: 阿 → ア (зүүн хэсэг), 伊 → イ, 江 → エ.\n\nいろは歌 (Ироха шүлэг) кана бүрийг яг нэг удаа хэрэглэдэг бөгөөд уламжлалт дараалал байсан:\nいろはにほへと ちりぬるを わかよたれそ つねならむ… (Өнгө үнэртэй ч цэцэг унана — энэ хорвоод хэн мөнх оршино?) — мөнх бусын тухай буддын эргэцүүлэл.",
      ),
    ],
    [
      ["草書", "соошо", "cursive script", "бичмэл (шаргуу) бичиг"],
      ["女手", "оннадэ", "women's hand (hiragana)", "эмэгтэйчүүдийн бичиг"],
      ["いろは歌", "ироха ута", "the Iroha poem", "Ироха шүлэг"],
      ["字源", "жигэн", "origin of a character", "үсгийн гарал"],
      ["注釈", "чюүшякү", "annotation", "тайлбар"],
      ["僧侶", "соорё", "Buddhist monk", "лам"],
    ],
    [
      ["「あ」の 字源は 「安」で ある。", "а но жигэн ва ан дэ арү.", "«あ»-гийн гарал нь «安»."],
      ["カタカナは 僧侶が 注釈に 用いた ことから 生まれた。", "катакана ва соорё га чюүшякү ни мочиита кото кара үмарэта.", "Катакана лам нар тайлбарт хэрэглэснээс үүссэн."],
      ["いろは歌は 仮名を 一度ずつ 使って いる。", "ироха ута ва кана о ичидо зүцү цүкаттэ ирү.", "Ироха шүлэг кана бүрийг нэг нэг удаа хэрэглэдэг."],
    ],
    [
      ["Hiragana developed from…", "Хирагана… -аас үүссэн", ["cursive man'yōgana", "parts of kanji only", "Korean hangul", "Sanskrit"], 0],
      ["Katakana was first used by…", "Катаканаг анх… хэрэглэсэн", ["monks annotating texts", "court ladies writing novels", "merchants", "samurai"], 0],
      ["The kanji origin of あ is…", "あ-гийн ханзан гарал…", ["安", "阿", "亜", "愛"], 0],
      ["The Iroha poem is famous because…", "Ироха шүлэг алдартай, учир нь…", ["it uses every kana once", "it is the longest poem", "it was written by Bashō", "it has no kana"], 0],
    ],
  ),
  L(
    "jc2-script-reform",
    ["Script reform and kanji policy", "Бичгийн шинэчлэл ба ханзын бодлого"],
    ["From old to new kanji, and the jōyō list.", "Хуучин ханзаас шинэ ханз, жёоёо жагсаалт хүртэл."],
    16,
    [
      T(
        "Modern standardisation",
        "Орчин үеийн стандартчилал",
        "• 1900: hentaigana (variant kana) dropped from schools; one form per sound.\n• 1946: 当用漢字 (1,850 kanji for general use), 新字体 (simplified forms: 國 → 国, 學 → 学, 體 → 体) and 現代仮名遣い (spelling by modern pronunciation: いふ → いう).\n• 1981: 常用漢字 (1,945), revised in 2010 to 2,136 characters.\n\nThere were even proposals after the war to abolish kanji or switch to rōmaji — they failed. Old forms (旧字体) survive in names and shop signs: 櫻, 澤, 髙.",
        "• 1900: сургуулиас хэнтайгана (хувилбар кана)-г хасаж, нэг авианд нэг хэлбэр.\n• 1946: 当用漢字 (ерөнхий хэрэглээний 1,850 ханз), 新字体 (хялбаршуулсан хэлбэр: 國 → 国, 學 → 学, 體 → 体), 現代仮名遣い (орчин үеийн дуудлагаар бичих: いふ → いう).\n• 1981: 常用漢字 (1,945), 2010 онд 2,136 болгон шинэчилсэн.\n\nДайны дараа ханзыг устгах, ромажид шилжих санал хүртэл гарч байсан — бүтэлгүйтсэн. Хуучин хэлбэр (旧字体) нэр, дэлгүүрийн хаяг дээр үлдсэн: 櫻, 澤, 髙.",
      ),
      N("Mongolia switched from the traditional script to Cyrillic in the 1940s and has a government programme to bring the traditional script back into official use — script policy is a national-identity question in both countries.", "Монгол 1940-өөд онд уламжлалт бичгээсээ кирилл рүү шилжсэн бөгөөд уламжлалт бичгийг албан хэрэглээнд эргүүлэн оруулах төрийн хөтөлбөртэй — бичгийн бодлого хоёр оронд үндэсний онцлогийн асуудал."),
    ],
    [
      ["常用漢字", "жёоёо канжи", "jōyō (common-use) kanji", "түгээмэл хэрэглээний ханз"],
      ["新字体", "шинжитай", "new (simplified) forms", "шинэ хэлбэр"],
      ["旧字体", "кюүжитай", "old (traditional) forms", "хуучин хэлбэр"],
      ["国語改革", "кокүго кайкакү", "national language reform", "үндэсний хэлний шинэчлэл"],
      ["廃止論", "хайширон", "abolitionist argument", "устгах санал"],
      ["表記", "хёоки", "written notation", "бичлэг"],
    ],
    [
      ["常用漢字は 2010年に 2136字と なった。", "жёоёо канжи ва ни сэн жюү нэн ни нисэн хякү санжюү рокүжи то натта.", "Түгээмэл хэрэглээний ханз 2010 онд 2,136 болсон."],
      ["「國」は 「国」の 旧字体で ある。", "күни ва күни но кюүжитай дэ арү.", "«國» бол «国»-ийн хуучин хэлбэр."],
      ["戦後、漢字廃止論も 唱えられた。", "сэнго, канжи хайширон мо тонаэрарэта.", "Дайны дараа ханзыг устгах санал ч гарч байсан."],
    ],
    [
      ["The 2010 jōyō list has…", "2010 оны жёоёо жагсаалтад…", ["2,136 kanji", "1,850 kanji", "1,000 kanji", "5,000 kanji"], 0],
      ["学 is the new form of…", "学 нь… -ын шинэ хэлбэр", ["學", "斈", "覺", "孝"], 0],
      ["現代仮名遣い spells words…", "現代仮名遣い үгийг…", ["by modern pronunciation", "by Heian spelling", "in rōmaji", "in kanji only"], 0],
      ["Post-war proposals to abolish kanji…", "Дайны дараах ханзыг устгах санал…", ["failed", "succeeded", "were never made", "led to Cyrillic"], 0],
    ],
  ),
  L(
    "jc2-japanese-and-altaic",
    ["Where does Japanese come from?", "Япон хэл хаанаас гаралтай вэ?"],
    ["Language family debates and Mongolian similarities.", "Хэлний бүлгийн маргаан ба монгол хэлтэй төстэй тал."],
    16,
    [
      T(
        "An open question",
        "Нээлттэй асуулт",
        "Japanese and the Ryukyuan languages form the 日琉語族 (Japonic family). Their wider relationships are unproven. The old アルタイ語族説 (Altaic hypothesis) grouped Japanese with Mongolic, Turkic, Tungusic and Korean, citing shared features:\n• SOV word order and postpositions\n• agglutination (suffixes stacked on a stem)\n• no grammatical gender or articles\n• (in some languages) vowel harmony — strong in Mongolian, traces debated in Old Japanese\n\nMost linguists today regard these as 類型的 (typological) similarities or the result of contact, not proof of common descent (系統). For Mongolian learners, the practical result is the same: Japanese sentence structure feels familiar.",
        "Япон, Рюүкюү хэлнүүд 日琉語族 (Япон хэлний бүлэг)-ийг бүрдүүлдэг. Илүү өргөн холбоо нь батлагдаагүй. Хуучин アルタイ語族説 (Алтай хэлний бүлгийн таамаглал) япон хэлийг монгол, түрэг, тунгус, солонгос хэлтэй нэг бүлэгт хамааруулж, нийтлэг шинжийг иш татдаг байв:\n• SOV дараалал, дагавар үг\n• залгамал байдал (язгуур дээр дагавар залгах)\n• хүйс, тэмдгийн үггүй\n• (зарим хэлэнд) эгшиг зохицох ёс — монгол хэлэнд хүчтэй, эртний япон хэлэнд ул мөр нь маргаантай\n\nӨнөөгийн ихэнх хэл шинжээчид эдгээрийг удам угсааны (系統) нотолгоо биш, 類型的 (хэв шинжийн) төстэй байдал эсвэл харилцааны үр дүн гэж үздэг. Монгол суралцагчдын хувьд практик үр дүн нь ижил: япон өгүүлбэрийн бүтэц танил санагддаг.",
      ),
    ],
    [
      ["語族", "гозокү", "language family", "хэлний бүлэг"],
      ["膠着語", "коочякүго", "agglutinative language", "залгамал хэл"],
      ["母音調和", "боин чёова", "vowel harmony", "эгшиг зохицох ёс"],
      ["系統", "кэйтоо", "genealogical lineage", "удам угсаа"],
      ["類型", "рюйкэй", "type, typology", "хэв шинж"],
      ["仮説", "касэцү", "hypothesis", "таамаглал"],
    ],
    [
      ["日本語も モンゴル語も 膠着語で ある。", "нихонго мо монгору го мо коочякүго дэ арү.", "Япон хэл ч, монгол хэл ч залгамал хэл."],
      ["アルタイ語族説は 現在 支持が 少ない。", "арүтай гозокү сэцү ва гэнзай шижи га сүкүнай.", "Алтай хэлний бүлгийн таамаглалыг одоо цөөхөн хүн дэмждэг."],
      ["類似点が あっても、系統関係が 証明された わけでは ない。", "рюйжитэн га аттэ мо, кэйтоо канкэй га шёомэй сарэта вакэ дэ ва най.", "Төстэй тал байлаа ч удам угсааны холбоо нотлогдсон гэсэн үг биш."],
    ],
    [
      ["膠着語 means…", "膠着語 гэдэг нь…", ["agglutinative language", "tonal language", "isolating language", "dead language"], 0],
      ["Most linguists today view Japanese–Mongolian similarities as…", "Өнөөгийн ихэнх хэл шинжээчид япон-монгол төстэй байдлыг…", ["typological or contact, not proven descent", "proof of a common ancestor", "pure coincidence with no pattern", "borrowings from English"], 0],
      ["母音調和 is strong in…", "母音調和 нь… -д хүчтэй", ["Mongolian", "English", "modern Japanese", "Chinese"], 0],
      ["The Japonic family includes…", "Япон хэлний бүлэгт… багтана", ["Japanese and Ryukyuan", "Japanese and Korean", "Japanese and Chinese", "Japanese and Ainu"], 0],
    ],
  ),
];

/* ───────────── Module 2: Classical grammar in depth ───────────── */

const m2 = [
  L(
    "jc2-classical-verbs",
    ["Classical verb conjugation", "Сонгодог үйл үгийн хувирал"],
    ["The six forms and the main conjugation types.", "Зургаан хэлбэр ба үндсэн хувирлын төрлүүд."],
    18,
    [
      T(
        "活用表",
        "Хувирлын хүснэгт",
        "Classical verbs have six forms (活用形): 未然形 (irrealis), 連用形 (continuative), 終止形 (conclusive), 連体形 (attributive), 已然形 (realis), 命令形 (imperative).\n\nExample 書く (四段 / yodan type):\n書か(ず) · 書き(けり) · 書く。 · 書く(とき) · 書け(ども) · 書け\n\nNote the 已然形 + ば: 書けば in classical means “since/because I wrote” (already happened), while 未然形 + ば (書かば) means “if I write”. Modern Japanese merged these into 書けば = “if”.\n\nOther types: 上二段 (起く → 起きず), 下二段 (受く → 受けず), ナ変 (死ぬ, 往ぬ), ラ変 (あり, をり), カ変 (来), サ変 (す).",
        "Сонгодог үйл үг зургаан хэлбэртэй (活用形): 未然形 (биелээгүй), 連用形 (үргэлжлэх), 終止形 (төгсгөх), 連体形 (тодотгох), 已然形 (биелсэн), 命令形 (захирах).\n\nЖишээ 書く (四段 төрөл):\n書か(ず) · 書き(けり) · 書く。 · 書く(とき) · 書け(ども) · 書け\n\n已然形 + ば-д анхаар: сонгодог хэлэнд 書けば нь «бичсэн тул» (аль хэдийн болсон) гэсэн утгатай, харин 未然形 + ば (書かば) нь «хэрэв бичвэл». Орчин үеийн хэл эдгээрийг нэгтгэж 書けば = «хэрэв» болгосон.\n\nБусад төрөл: 上二段 (起く → 起きず), 下二段 (受く → 受けず), ナ変 (死ぬ, 往ぬ), ラ変 (あり, をり), カ変 (来), サ変 (す).",
      ),
    ],
    [
      ["活用形", "кацүёокэй", "conjugation form", "хувирлын хэлбэр"],
      ["未然形", "мизэнкэй", "irrealis form", "биелээгүй хэлбэр"],
      ["連体形", "рэнтайкэй", "attributive form", "тодотгох хэлбэр"],
      ["已然形", "изэнкэй", "realis form", "биелсэн хэлбэр"],
      ["四段活用", "ёдан кацүёо", "yodan (four-grade) conjugation", "дөрвөн шатлалт хувирал"],
      ["ラ変", "рахэн", "irregular r-verb (あり)", "р-гийн гажуу хувирал"],
    ],
    [
      ["雨 降らば 行かじ。", "амэ фураба юкажи.", "Хэрэв бороо орвол явахгүй. (сонгодог)"],
      ["雨 降れば 行かず。", "амэ фурэба юказү.", "Бороо орсон тул явсангүй. (сонгодог)"],
      ["「あり」は ラ変動詞で ある。", "ари ва рахэн дооши дэ арү.", "«あり» бол р-гийн гажуу үйл үг."],
    ],
    [
      ["In classical Japanese, 未然形 + ば means…", "Сонгодог хэлэнд 未然形 + ば нь…", ["if (hypothetical)", "because (already true)", "although", "when"], 0],
      ["已然形 + ば means…", "已然形 + ば нь…", ["since / because", "if", "even if", "must"], 0],
      ["The 連体形 is used…", "連体形-ийг… хэрэглэдэг", ["before nouns", "only at sentence end", "for commands", "for negation"], 0],
      ["あり belongs to…", "あり нь… -д хамаарна", ["ラ変", "四段", "下二段", "サ変"], 0],
    ],
  ),
  L(
    "jc2-kakari-musubi",
    ["Kakari-musubi", "Какари-мүсүби"],
    ["Emphasis particles that change the sentence ending.", "Өгүүлбэрийн төгсгөлийг өөрчилдөг тодотгох сул үг."],
    16,
    [
      T(
        "係り結び",
        "Холбоо-уялдаа",
        "In classical Japanese certain particles (係助詞) force the sentence ending into a specific form (結び):\n• ぞ / なむ / や / か → 連体形\n• こそ → 已然形\n\n花 咲く。 (Flowers bloom.)\n花ぞ 咲く。 (It is flowers that bloom.) — 連体形 咲く\n花こそ 咲け。 (Flowers indeed bloom!) — 已然形 咲け\n山や 高き。 (Is the mountain high?) — 連体形 of 高し\n\nや and か mark questions or rhetorical questions (反語: “how could it be…? = it isn't”). Kakari-musubi disappeared from speech by the Muromachi period, but こそ remains in modern emphasis: これこそ 本物だ.",
        "Сонгодог япон хэлэнд зарим сул үг (係助詞) өгүүлбэрийн төгсгөлийг тодорхой хэлбэрт оруулдаг (結び):\n• ぞ / なむ / や / か → 連体形\n• こそ → 已然形\n\n花 咲く。 (Цэцэг дэлгэрнэ.)\n花ぞ 咲く。 (Цэцэг л дэлгэрнэ.) — 連体形 咲く\n花こそ 咲け。 (Цэцэг үнэхээр дэлгэрнэ!) — 已然形 咲け\n山や 高き。 (Уул өндөр үү?) — 高し-гийн 連体形\n\nや, か нь асуулт эсвэл уран асуултыг (反語: «яаж … байх билээ? = байхгүй») тэмдэглэдэг. Какари-мүсүби Мүромачийн үе гэхэд ярианаас алга болсон ч こそ орчин үеийн онцлохад үлдсэн: これこそ 本物だ (Энэ л жинхэнэ нь).",
      ),
    ],
    [
      ["係助詞", "какарижёши", "binding particle", "холбох сул үг"],
      ["結び", "мүсүби", "the bound ending", "уялдах төгсгөл"],
      ["強調", "кёочёо", "emphasis", "онцлох"],
      ["反語", "ханго", "rhetorical question", "уран асуулт"],
      ["疑問", "гимон", "question, doubt", "асуулт, эргэлзээ"],
      ["こそ", "косо", "indeed, precisely", "яг, үнэхээр"],
    ],
    [
      ["これこそ 本物だ。", "корэ косо хонмоно да.", "Энэ л жинхэнэ нь."],
      ["「こそ」の 結びは 已然形に なる。", "косо но мүсүби ва изэнкэй ни нарү.", "«こそ»-ийн уялдах төгсгөл 已然形 болно."],
      ["誰か 知らむ。", "дарэ ка шираму.", "Хэн мэдэх билээ (хэн ч мэдэхгүй)."],
    ],
    [
      ["After ぞ, the sentence ends in…", "ぞ-гийн дараа өгүүлбэр… -ээр төгсдөг", ["連体形", "已然形", "命令形", "未然形"], 0],
      ["After こそ, the sentence ends in…", "こそ-гийн дараа өгүүлбэр… -ээр төгсдөг", ["已然形", "連体形", "終止形", "連用形"], 0],
      ["反語 is…", "反語 бол…", ["a rhetorical question implying the opposite", "a polite request", "a past tense", "a poem form"], 0],
      ["Which particle survives as emphasis in modern Japanese?", "Аль сул үг орчин үед онцлох утгаар үлдсэн бэ?", ["こそ", "なむ", "ぞ", "や"], 0],
    ],
  ),
  L(
    "jc2-classical-keigo",
    ["Keigo in classical texts", "Сонгодог бичвэр дэх хүндэтгэлийн хэл"],
    ["Who is speaking to whom? Reading the honorifics.", "Хэн хэнд хандаж байна вэ? Хүндэтгэлийн хэлийг унших."],
    16,
    [
      T(
        "Subjects hidden in honorifics",
        "Хүндэтгэлд нуугдсан өгүүлэгдэхүүн",
        "Classical texts rarely state subjects. Keigo tells you who did what:\n• 尊敬語 (respect for the doer): のたまふ (say), おはす (be), 給ふ (helper: do respectfully)\n• 謙譲語 (humble, respect for the receiver): 申す (say), 奉る (offer), 参る (go to a superior)\n• 丁寧語 (polite to the listener): 侍り, 候ふ (be)\n\n二方面への 敬語 (double-direction keigo): 大納言、帝に 申し給ふ — 申す honours the emperor (receiver), 給ふ honours the 大納言 (doer).\n\n最高敬語 (highest honorifics) like せ給ふ are used only for emperors and empresses — a quick clue to identifying them in The Tale of Genji.",
        "Сонгодог бичвэрт өгүүлэгдэхүүн бараг гардаггүй. Хүндэтгэлийн хэл хэн юу хийснийг хэлдэг:\n• 尊敬語 (үйлдэгчийг хүндэтгэх): のたまふ (хэлэх), おはす (байх), 給ふ (туслах: хүндэтгэлтэй хийх)\n• 謙譲語 (даруу, хүлээн авагчийг хүндэтгэх): 申す (хэлэх), 奉る (өргөх), 参る (дээд хүн рүү явах)\n• 丁寧語 (сонсогчид эелдэг): 侍り, 候ふ (байх)\n\n二方面への 敬語 (хоёр чиглэлийн хүндэтгэл): 大納言、帝に 申し給ふ — 申す хаанд (хүлээн авагч), 給ふ 大納言-д (үйлдэгч) хүндэтгэл үзүүлнэ.\n\n最高敬語 (дээд хүндэтгэл), жишээ нь せ給ふ нь зөвхөн эзэн хаан, хатан хаанд хэрэглэгддэг — «Гэнжийн тууж»-д тэднийг танихад шууд тусалдаг.",
      ),
    ],
    [
      ["のたまふ", "нотамаү", "to say (respectful, classical)", "айлдах"],
      ["給ふ", "тамаү", "to do (respectful helper)", "… -ж соёрхох"],
      ["奉る", "татэмацүрү", "to offer (humble)", "өргөх"],
      ["侍り", "хабэри", "to be (polite)", "байх (эелдэг)"],
      ["最高敬語", "сайкоо кэйго", "highest honorifics", "дээд хүндэтгэл"],
      ["帝", "микадо", "emperor (classical)", "хаан (сонгодог)"],
    ],
    [
      ["帝、のたまはく…", "микадо, нотамаваку…", "Хаан айлдахдаа…"],
      ["「せ給ふ」は 最高敬語で、帝に 用いる。", "сэ тамаү ва сайкоо кэйго дэ, микадо ни мочиирү.", "«せ給ふ» бол дээд хүндэтгэл бөгөөд хаанд хэрэглэнэ."],
      ["敬語を 手がかりに 主語を 補う。", "кэйго о тэгакари ни шюго о огинаү.", "Хүндэтгэлийн хэлийг сэжүүр болгон өгүүлэгдэхүүнийг нөхнө."],
    ],
    [
      ["のたまふ is…", "のたまふ бол…", ["a respectful verb for ‘say’", "a humble verb for ‘say’", "a polite ‘be’", "a noun"], 0],
      ["In 申し給ふ, 申す honours…", "申し給ふ-д 申す нь… -г хүндэтгэнэ", ["the receiver", "the doer", "the reader", "nobody"], 0],
      ["最高敬語 is used for…", "最高敬語-г… -д хэрэглэдэг", ["emperors and empresses", "servants", "children", "animals"], 0],
      ["In classical texts, keigo helps you…", "Сонгодог бичвэрт хүндэтгэлийн хэл… -д тусалдаг", ["identify the hidden subject", "count syllables", "find the season", "read kanji"], 0],
    ],
  ),
  L(
    "jc2-genji-opening",
    ["Reading Genji: the opening", "«Гэнжийн тууж»-ийн эхлэлийг унших"],
    ["いづれの 御時にか — the most famous first line.", "いづれの 御時にか — хамгийн алдартай эхний мөр."],
    18,
    [
      T(
        "源氏物語 桐壺",
        "Гэнжийн тууж, «Кирицүбо»",
        "源氏物語 (The Tale of Genji, early 11th century) by 紫式部 (Murasaki Shikibu) opens:\n\nいづれの 御時にか、女御、更衣 あまた さぶらひ 給ひける 中に、いと やむごとなき 際には あらぬが、すぐれて 時めき 給ふ ありけり。\n\nGloss: In whose reign was it? Among the many consorts serving (the emperor), there was one who, though not of the highest rank, enjoyed exceptional favour.\n\nNotes: いづれ = どれ; 御時 = reign; にか (〜であったろうか) is kakari-musubi with the ending omitted; あまた = many; さぶらふ = serve (humble); 給ひ = respectful; やむごとなし = noble; 時めく = to be in favour; ありけり = there was (narrative past).",
        "紫式部 (Мүрасаки Шикибү)-ийн 源氏物語 (Гэнжийн тууж, 11-р зууны эхэн) ингэж эхэлдэг:\n\nいづれの 御時にか、女御、更衣 あまた さぶらひ 給ひける 中に、いと やむごとなき 際には あらぬが、すぐれて 時めき 給ふ ありけり。\n\nУтга: Аль хааны үед байсан билээ? Хаанд үйлчилж байсан олон хатан, татвар эмсийн дунд хамгийн дээд зэрэглэлийнх биш боловч онцгой энэрэлд хүртсэн нэгэн байжээ.\n\nТайлбар: いづれ = どれ (аль); 御時 = хаанчлал; にか (〜であったろうか) нь төгсгөл нь орхигдсон какари-мүсүби; あまた = олон; さぶらふ = үйлчлэх (даруу); 給ひ = хүндэтгэл; やむごとなし = язгууртан; 時めく = энэрэлд хүртэх; ありけり = байжээ (өгүүлэмжийн өнгөрсөн).",
      ),
      N("Genji was written about 200 years before the Secret History of the Mongols (13th c.) — both are foundational prose works of their cultures.", "«Гэнжийн тууж» «Монголын нууц товчоо»-ноос (13-р зуун) 200 орчим жилийн өмнө бичигдсэн — хоёулаа өөрийн соёлын суурь зохиол."),
    ],
    [
      ["いづれ", "идзүрэ", "which (classical)", "аль (сонгодог)"],
      ["あまた", "амата", "many (classical)", "олон (сонгодог)"],
      ["さぶらふ", "сабураү", "to serve (humble)", "үйлчлэх (даруу)"],
      ["やむごとなし", "ямүгото наши", "noble, of high rank", "язгууртан"],
      ["時めく", "токимэкү", "to be in favour", "энэрэлд хүртэх"],
      ["女御", "ньёого", "imperial consort", "хатан"],
    ],
    [
      ["いづれの 御時にか。", "идзүрэ но онтоки ни ка.", "Аль хааны үед байсан билээ."],
      ["女御、更衣 あまた さぶらひ 給ひける。", "ньёого, коои амата сабураи тамаикэрү.", "Олон хатан, татвар эм үйлчилж байжээ."],
      ["すぐれて 時めき 給ふ ありけり。", "сүгүрэтэ токимэки тамаү арикэри.", "Онцгой энэрэлд хүртсэн нэгэн байжээ."],
    ],
    [
      ["The Tale of Genji was written by…", "«Гэнжийн тууж»-ийг… бичсэн", ["Murasaki Shikibu", "Sei Shōnagon", "Kenkō", "Bashō"], 0],
      ["あまた means…", "あまた гэдэг нь…", ["many", "again", "head", "rain"], 0],
      ["時めく means…", "時めく гэдэг нь…", ["to be in favour", "to be on time", "to tick like a clock", "to be excited"], 0],
      ["にか at the start shows…", "Эхэн дэх にか нь…", ["kakari-musubi with the ending omitted", "a command", "a negative", "a place"], 0],
    ],
  ),
  L(
    "jc2-kanbun-reading",
    ["Reading kanbun", "Канбүн унших"],
    ["Classical Chinese the Japanese way, with set patterns.", "Сонгодог хятад бичвэрийг япон аргаар, тогтсон хэвүүдтэй."],
    17,
    [
      T(
        "句法",
        "Хэвүүд",
        "Japanese high schoolers read 漢文 with kundoku. Key patterns:\n• 不 → ず (not): 不知 → 知らず\n• 可 → べし (can, should): 可読 → 読むべし\n• 使A B → AをしてBしむ (make A do B)\n• 未 → いまだ〜ず (not yet) — a 再読文字 (character read twice)\n• 将 → まさに〜んとす (about to)\n• 豈 → あに〜んや (how could… — rhetorical)\n\nFamous lines: 温故而知新 (故きを 温めて 新しきを 知る — the source of 温故知新), 過猶不及 (過ぎたるは 猶 及ばざるが ごとし — too much is as bad as too little).",
        "Японы ахлах сургуулийн сурагчид 漢文-ийг күндокүгээр уншдаг. Гол хэвүүд:\n• 不 → ず (үгүй): 不知 → 知らず\n• 可 → べし (болно, ёстой): 可読 → 読むべし\n• 使A B → AをしてBしむ (А-г Б хийлгэх)\n• 未 → いまだ〜ず (хараахан … үгүй) — 再読文字 (хоёр удаа уншдаг ханз)\n• 将 → まさに〜んとす (… гэж байна)\n• 豈 → あに〜んや (яаж … билээ — уран асуулт)\n\nАлдартай мөрүүд: 温故而知新 (故きを 温めて 新しきを 知る — 温故知新-ийн эх сурвалж), 過猶不及 (過ぎたるは 猶 及ばざるが ごとし — хэтэрсэн нь дутсантай адил).",
      ),
    ],
    [
      ["句法", "кохоо", "sentence pattern", "өгүүлбэрийн хэв"],
      ["再読文字", "сайдокү можи", "character read twice", "хоёр уншдаг ханз"],
      ["書き下し文", "какикүдашибүн", "kundoku rendering in Japanese", "япон уншлагын бичвэр"],
      ["白文", "хакүбүн", "unmarked Chinese text", "тэмдэггүй хятад бичвэр"],
      ["論語", "ронго", "the Analects", "«Шүүмжлэл яриа»"],
      ["及ぶ", "оёбү", "to reach, match", "хүрэх"],
    ],
    [
      ["過ぎたるは 猶 及ばざるが ごとし。", "сүгитарү ва нао оёбазарү га готоши.", "Хэтэрсэн нь дутсантай адил."],
      ["「未」は 再読文字で、「いまだ〜ず」と 読む。", "ими ва сайдокү можи дэ, имада зү то ёмү.", "«未» бол хоёр уншдаг ханз бөгөөд «имада … зү» гэж уншина."],
      ["白文を 書き下し文に 直す。", "хакүбүн о какикүдашибүн ни наосү.", "Тэмдэггүй хятад бичвэрийг япон уншлагын бичвэр болгоно."],
    ],
    [
      ["不知 in kundoku is…", "不知-г күндокүгээр…", ["知らず", "知るべし", "知らしむ", "知りて"], 0],
      ["未 is read…", "未-г… гэж уншина", ["いまだ〜ず", "まさに〜んとす", "べし", "あに〜んや"], 0],
      ["温故知新 comes from…", "温故知新… -аас гаралтай", ["the Analects", "the Man'yōshū", "Genji", "the Heike"], 0],
      ["使A B means…", "使A B гэдэг нь…", ["make A do B", "A uses B", "A and B", "A is not B"], 0],
    ],
  ),
];

export const japaneseC2Part1: Module[] = [
  mod(1, "history-of-the-script", bi("The history of written Japanese", "Япон бичгийн түүх"), bi("Kanbun and kundoku, man'yōgana, the birth of kana, script reform and the origins of Japanese.", "Канбүн ба күндокү, маньёогана, кана үүссэн нь, бичгийн шинэчлэл, япон хэлний гарал."), m1),
  mod(2, "classical-grammar", bi("Classical grammar in depth", "Сонгодог дүрэм гүнзгий"), bi("Verb conjugation, kakari-musubi, classical keigo, the opening of Genji and reading kanbun.", "Үйл үгийн хувирал, какари-мүсүби, сонгодог хүндэтгэлийн хэл, «Гэнжийн тууж»-ийн эхлэл, канбүн унших."), m2),
];
