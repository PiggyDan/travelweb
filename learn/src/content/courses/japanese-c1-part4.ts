import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Advanced C1 (about JLPT N1), modules 7–8, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 7: Idioms, proverbs and set phrases ───────────── */

const m7 = [
  L(
    "jc1-yojijukugo-1",
    ["Four-character idioms (1)", "Дөрвөн ханзат хэлц (1)"],
    ["Yojijukugo for character and effort.", "Зан чанар, хичээл зүтгэлийн дөрвөн ханзат хэлц."],
    16,
    [
      T(
        "四字熟語",
        "Дөрвөн ханзат хэлц",
        "四字熟語 are compact four-kanji expressions, many from Chinese classics. They appear in speeches, newspapers and the N1 exam.\n• 一石二鳥 — two birds with one stone\n• 一期一会 — once in a lifetime encounter (treasure each meeting)\n• 試行錯誤 — trial and error\n• 七転八起 (七転び八起き) — fall seven times, rise eight\n• 有言実行 — do what you say\n• 自業自得 — you reap what you sow\n• 臨機応変 — adapting to circumstances\n• 一生懸命 — with all one's might\n\nUse them sparingly: one well-placed idiom impresses, five sound forced.",
        "四字熟語 нь ихэнхдээ хятадын сонгодог зохиолоос гаралтай, дөрвөн ханзаас бүрдсэн товч хэллэг. Илтгэл, сонин, N1 шалгалтад гардаг.\n• 一石二鳥 — нэг чулуугаар хоёр шувуу\n• 一期一会 — амьдралд ганц удаа тохиох уулзалт (уулзалт бүрийг эрхэмлэ)\n• 試行錯誤 — туршиж алдаж сурах\n• 七転八起 (七転び八起き) — долоо унаад найм босох\n• 有言実行 — хэлснээ хийх\n• 自業自得 — үйлийн үр\n• 臨機応変 — нөхцөл байдалд уян хатан зохицох\n• 一生懸命 — бүх хүчээ дайчлан\n\nХэмжээтэй хэрэглэ: зөв газар нэг хэлц сэтгэгдэл төрүүлнэ, тав нь хиймэл сонсогдоно.",
      ),
      N("Mongolian has close equivalents: 自業自得 ≈ «Үйлийн үр»; 七転八起 ≈ «Унасан газраасаа бос».", "Монгол хэлэнд ойролцоо хэллэг бий: 自業自得 ≈ «Үйлийн үр»; 七転八起 ≈ «Унасан газраасаа бос»."),
    ],
    [
      ["一石二鳥", "иссэки ничёо", "two birds with one stone", "нэг чулуугаар хоёр шувуу"],
      ["一期一会", "ичиго ичиэ", "once-in-a-lifetime encounter", "ганц удаагийн уулзалт"],
      ["試行錯誤", "шикоо сакүго", "trial and error", "туршиж алдах"],
      ["自業自得", "жигоо житокү", "reaping what you sow", "үйлийн үр"],
      ["臨機応変", "ринки оохэн", "flexibly, as the situation demands", "нөхцөлд уян хатан"],
      ["有言実行", "юүгэн жиккоо", "doing what you say", "хэлснээ хийх"],
    ],
    [
      ["試行錯誤を 重ねて、ようやく 完成した。", "шикоо сакүго о касанэтэ, ёоякү кансэй шита.", "Олон удаа туршиж алдсаны эцэст арай гэж дуусгасан."],
      ["旅先での 出会いは 一期一会だ。", "табисаки дэ но дэаи ва ичиго ичиэ да.", "Аялалд тохиох уулзалт амьдралд ганц л удаа."],
      ["トラブルには 臨機応変に 対応して ください。", "торабүрү ни ва ринки оохэн ни тайоо шитэ күдасай.", "Асуудал гарвал уян хатан шийдээрэй."],
    ],
    [
      ["一石二鳥 means…", "一石二鳥 гэдэг нь…", ["two birds with one stone", "one stone, two mountains", "once in a lifetime", "trial and error"], 0],
      ["The Mongolian «Үйлийн үр» is closest to…", "Монгол «Үйлийн үр» нь… -тай хамгийн ойр", ["自業自得", "一期一会", "臨機応変", "有言実行"], 0],
      ["臨機応変 means…", "臨機応変 гэдэг нь…", ["adapting to circumstances", "never changing", "working hard", "keeping promises"], 0],
      ["A good rule for yojijukugo is to…", "Дөрвөн ханзат хэлцийн сайн дүрэм…", ["use them sparingly", "use as many as possible", "avoid them in writing", "only use them with friends"], 0],
    ],
  ),
  L(
    "jc1-yojijukugo-2",
    ["Four-character idioms (2)", "Дөрвөн ханзат хэлц (2)"],
    ["Yojijukugo for situations, society and judgement.", "Нөхцөл байдал, нийгэм, дүгнэлтийн дөрвөн ханзат хэлц."],
    16,
    [
      T(
        "More idioms for the news",
        "Мэдээнд хэрэгтэй бусад хэлц",
        "• 賛否両論 — opinions are divided (for and against)\n• 前代未聞 — unheard of, unprecedented\n• 本末転倒 — putting the cart before the horse\n• 半信半疑 — half believing, half doubting\n• 一進一退 — one step forward, one step back\n• 異口同音 — with one voice\n• 起承転結 — the four-part structure of a story\n• 温故知新 — learn the new by studying the old\n• 弱肉強食 — the law of the jungle\n• 千差万別 — infinite variety\n\nGrammar: many behave like nouns or な-adjectives: 前代未聞の 事件, 本末転倒だ, 一進一退を 続ける.",
        "• 賛否両論 — санал хуваагдсан (дэмжсэн ба эсэргүүцсэн)\n• 前代未聞 — урьд өмнө сонсогдоогүй, жишээгүй\n• 本末転倒 — тэргээ морины өмнө тавих (чухал бус зүйлийг чухалчлах)\n• 半信半疑 — хагас итгэж хагас эргэлзэх\n• 一進一退 — нэг урагшилж нэг ухрах\n• 異口同音 — нэг дуугаар\n• 起承転結 — өгүүллийн дөрвөн хэсэгт бүтэц\n• 温故知新 — хуучныг судалж шинийг мэдэх\n• 弱肉強食 — хүчтэй нь сулыгаа иддэг\n• 千差万別 — мянга өөр, олон янз\n\nДүрэм: ихэнх нь нэр үг эсвэл な-тэмдэг нэр шиг хэрэглэгддэг: 前代未聞の 事件, 本末転倒だ, 一進一退を 続ける.",
      ),
    ],
    [
      ["賛否両論", "сампи рёорон", "divided opinions", "санал хуваагдах"],
      ["前代未聞", "зэндай мимон", "unprecedented", "жишээгүй"],
      ["本末転倒", "хонмацү тэнтоо", "getting priorities backwards", "гол, гаднаа андуурах"],
      ["半信半疑", "ханшин ханги", "half in doubt", "хагас эргэлзэх"],
      ["一進一退", "исшин иттай", "back and forth", "нэг урагшилж нэг ухрах"],
      ["温故知新", "онко чишин", "learning from the old", "хуучнаас шинийг мэдэх"],
    ],
    [
      ["新しい 制度には 賛否両論が ある。", "атарашии сэйдо ни ва сампи рёорон га арү.", "Шинэ тогтолцооны талаар санал хуваагдаж байна."],
      ["健康の ために 無理を するのは 本末転倒だ。", "кэнкоо но тамэ ни мүри о сүрү но ва хонмацү тэнтоо да.", "Эрүүл мэндийн төлөө өөрийгөө хэтэрхий шахах нь утгагүй."],
      ["彼の 話を 半信半疑で 聞いて いた。", "карэ но ханаши о ханшин ханги дэ киитэ ита.", "Түүний яриаг хагас эргэлзэн сонсож байсан."],
    ],
    [
      ["賛否両論 means…", "賛否両論 гэдэг нь…", ["opinions are divided", "everyone agrees", "the vote failed", "a long debate"], 0],
      ["前代未聞 means…", "前代未聞 гэдэг нь…", ["unprecedented", "very old", "forgotten", "rumoured"], 0],
      ["本末転倒 means…", "本末転倒 гэдэг нь…", ["getting priorities backwards", "falling over", "reading backwards", "finishing a book"], 0],
      ["起承転結 describes…", "起承転結 нь… -ыг илэрхийлдэг", ["a four-part story structure", "a tea ceremony", "four seasons", "a sports rule"], 0],
    ],
  ),
  L(
    "jc1-kotowaza",
    ["Proverbs: kotowaza", "Зүйр цэцэн үг"],
    ["Japanese proverbs and their Mongolian cousins.", "Японы зүйр үг ба монгол дүйцэл."],
    16,
    [
      T(
        "ことわざ",
        "Зүйр цэцэн үг",
        "• 石の 上にも 三年 — even a cold stone warms after three years (perseverance)\n• 猿も 木から 落ちる — even monkeys fall from trees (experts make mistakes)\n• 急がば 回れ — if you're in a hurry, take the long way\n• 出る 杭は 打たれる — the nail that sticks out gets hammered down\n• 花より 団子 — dumplings over flowers (practical over aesthetic)\n• 能ある 鷹は 爪を 隠す — the clever hawk hides its claws\n• 雨降って 地 固まる — after rain the ground hardens (trouble strengthens bonds)\n• 郷に 入っては 郷に 従え — when in Rome, do as the Romans do\n\nUse with 〜と いう ように / 〜と 言うが (as the saying goes).",
        "• 石の 上にも 三年 — хүйтэн чулуу ч гурван жилд дулаардаг (тэвчээр)\n• 猿も 木から 落ちる — сармагчин ч модноос унадаг (мэргэжилтэн ч алддаг)\n• 急がば 回れ — яарвал тойруу замаар яв\n• 出る 杭は 打たれる — цухуйсан шонг цохино\n• 花より 団子 — цэцгээс бууз (гоо сайхнаас практик)\n• 能ある 鷹は 爪を 隠す — ухаалаг шонхор хумсаа нууна\n• 雨降って 地 固まる — бороо орсны дараа газар хатуурна (бэрхшээл харилцааг бэхжүүлнэ)\n• 郷に 入っては 郷に 従え — орсон газрынхаа ёсыг дага\n\n〜と いう ように / 〜と 言うが (… гэдэгчлэн) гэж хэрэглэнэ.",
      ),
      N("Mongolian matches: 急がば回れ ≈ «Хурдан явбал удаан явна»; 郷に入っては… ≈ «Нүүдлийн айлд нүүдлийн ёсоор»; 能ある鷹… ≈ «Мэдэх хүн дуугүй, мэдэхгүй хүн чалчаа». Ask a teacher which equivalents sound most natural.", "Монгол дүйцэл: 急がば回れ ≈ «Хурдан явбал удаан явна»; 郷に入っては… ≈ «Орсон газрын ёсыг дага»; 能ある鷹… ≈ «Мэдэх хүн дуугүй». Аль нь хамгийн зохимжтойг багшаасаа асуугаарай."),
    ],
    [
      ["ことわざ", "котоваза", "proverb", "зүйр үг"],
      ["杭", "күй", "stake, post", "шон, гадас"],
      ["鷹", "така", "hawk", "шонхор"],
      ["爪", "цумэ", "claw, nail", "хумс"],
      ["郷", "гоо", "village, place", "нутаг"],
      ["従う", "шитагаү", "to follow, obey", "дагах"],
    ],
    [
      ["石の 上にも 三年と 言うから、もう少し 頑張ろう。", "иши но үэ ни мо саннэн то иү кара, моо сукоши ганбароо.", "«Хүйтэн чулуу ч гурван жилд дулаардаг» гэдэг тул жаахан хичээе."],
      ["日本では 出る 杭は 打たれると よく 言われる。", "нихон дэ ва дэрү күй ва үтарэрү то ёкү иварэрү.", "Японд «Цухуйсан шонг цохино» гэж их ярьдаг."],
      ["郷に 入っては 郷に 従えで、日本の 習慣を 学んだ。", "гоо ни иттэ ва гоо ни шитагаэ дэ, нихон но шюүкан о манда.", "Орсон газрын ёсыг дага гэдгээр японы заншлыг сурсан."],
    ],
    [
      ["猿も 木から 落ちる means…", "猿も 木から 落ちる гэдэг нь…", ["even experts make mistakes", "monkeys are clumsy", "don't climb trees", "pride comes before a fall"], 0],
      ["出る 杭は 打たれる warns against…", "出る 杭は 打たれる… -аас сэрэмжлүүлдэг", ["standing out too much", "building houses", "being late", "spending money"], 0],
      ["急がば 回れ means…", "急がば 回れ гэдэг нь…", ["more haste, less speed", "run in circles", "always hurry", "turn back"], 0],
      ["花より 団子 prefers…", "花より 団子…", ["practical things over beauty", "flowers over food", "spring over autumn", "sweets over meals"], 0],
    ],
  ),
  L(
    "jc1-kanyoku",
    ["Body-part idioms", "Биеийн эрхтэнтэй хэлц"],
    ["Kanyōku with 顔, 手, 腹, 腕 and more.", "顔, 手, 腹, 腕 зэрэгтэй хэлц үгс."],
    15,
    [
      T(
        "慣用句",
        "Хэлц үг",
        "慣用句 are fixed idioms, very often with body parts:\n• 顔が 広い — to know many people (wide face)\n• 手を 貸す — to lend a hand; 手が 足りない — short-handed\n• 腹が 立つ — to get angry; 腹を 割って 話す — to talk frankly\n• 腕が いい — skilful; 腕を 磨く — to polish one's skills\n• 耳が 痛い — it hurts to hear (an uncomfortable truth)\n• 口が 堅い — tight-lipped, discreet\n• 頭が 下がる — to feel deep respect\n• 目が ない — to be crazy about; 目を つぶる — to overlook\n• 足を 引っ張る — to hold someone back\n• 肩を 持つ — to take someone's side",
        "慣用句 бол ихэвчлэн биеийн эрхтэнтэй тогтсон хэлц:\n• 顔が 広い — танил олонтой (нүүр өргөн)\n• 手を 貸す — гар сунгах, туслах; 手が 足りない — гар хүрэлцэхгүй\n• 腹が 立つ — уурлах; 腹を 割って 話す — илэн далангүй ярих\n• 腕が いい — гартай, чадвартай; 腕を 磨く — ур чадвараа сайжруулах\n• 耳が 痛い — сонсоход чих өвдөм (эвгүй үнэн)\n• 口が 堅い — ам бат, нууц хадгалдаг\n• 頭が 下がる — гүнээ хүндэтгэх\n• 目が ない — галзуу дуртай; 目を つぶる — нүдээ аних, үл тоох\n• 足を 引っ張る — хөлөөс татах, саад болох\n• 肩を 持つ — хэн нэгний талд орох",
      ),
      N("Mongolian has similar body idioms: «ам бат» = 口が堅い; «гартай» = 腕がいい; «хөлөөс татах» = 足を引っ張る — the same images in both languages.", "Монгол хэлэнд ижил хэлц бий: «ам бат» = 口が堅い; «гартай» = 腕がいい; «хөлөөс татах» = 足を引っ張る — хоёр хэлэнд ижил дүрслэл."),
    ],
    [
      ["慣用句", "кан'ёокү", "idiom", "хэлц үг"],
      ["顔が 広い", "као га хирой", "to know many people", "танил олонтой"],
      ["腹を 割る", "хара о варү", "to speak frankly", "илэн далангүй ярих"],
      ["腕を 磨く", "удэ о мигакү", "to polish one's skills", "ур чадвараа сайжруулах"],
      ["口が 堅い", "күчи га катай", "discreet, tight-lipped", "ам бат"],
      ["足を 引っ張る", "аши о хиппарү", "to hold back", "хөлөөс татах"],
    ],
    [
      ["彼は 顔が 広いから、誰か 紹介して くれる だろう。", "карэ ва као га хирой кара, дарэ ка шёокай шитэ күрэрү дароо.", "Тэр танил олонтой болохоор хэн нэгнийг танилцуулах байх."],
      ["一度 腹を 割って 話しましょう。", "ичидо хара о ваттэ ханашимашёо.", "Нэг удаа илэн далангүй ярилцъя."],
      ["チームの 足を 引っ張りたく ない。", "чиимү но аши о хиппаритакү най.", "Багийнхаа хөлөөс татмааргүй байна."],
    ],
    [
      ["顔が 広い means…", "顔が 広い гэдэг нь…", ["to know many people", "to have a big face", "to be famous on TV", "to be rude"], 0],
      ["口が 堅い means…", "口が 堅い гэдэг нь…", ["discreet", "a poor speaker", "a picky eater", "rude"], 0],
      ["耳が 痛い is said about…", "耳が 痛い… -ын тухай хэлдэг", ["an uncomfortable truth", "loud music", "an ear infection only", "good news"], 0],
      ["目が ない means…", "目が ない гэдэг нь…", ["to be crazy about", "to be blind", "to be careless", "to sleep"], 0],
    ],
  ),
  L(
    "jc1-kojiseigo",
    ["Idioms from Chinese stories", "Хятад үлгэрээс гаралтай хэлц"],
    ["Kojiseigo and the stories behind them.", "故事成語 ба тэдгээрийн цаадах түүх."],
    16,
    [
      T(
        "故事成語",
        "Түүхээс гаралтай хэлц",
        "故事成語 come from Chinese historical anecdotes:\n• 矛盾 — contradiction: a merchant boasted his spear (矛) pierced any shield and his shield (盾) stopped any spear.\n• 蛇足 — superfluous addition: in a contest to draw a snake, one man added legs and lost.\n• 五十歩百歩 — not much difference: soldiers who fled fifty steps laughed at those who fled a hundred.\n• 漁夫の利 — a third party profits while two others fight.\n• 背水の陣 — fighting with one's back to the river (no retreat).\n• 杞憂 — needless worry: a man of Qi feared the sky would fall.\n• 塞翁が馬 — fortune and misfortune are unpredictable: an old frontiersman's horse ran off to the nomads, then returned with another horse…\n\nThe 塞翁 story is set on China's northern frontier, near the steppe peoples — a Mongolian reader's neighbourhood.",
        "故事成語 нь хятадын түүхэн домгоос гаралтай:\n• 矛盾 — зөрчил: нэг худалдаачин жад (矛) нь ямар ч бамбайг цоолно, бамбай (盾) нь ямар ч жадыг тосно гэж гайхуулсан.\n• 蛇足 — илүүц нэмэлт: могой зурах тэмцээнд нэг хүн хөл нэмж зураад ялагдсан.\n• 五十歩百歩 — ялгаа бага: тавин алхам зугтсан цэрэг зуун алхам зугтсанаа шоолсон.\n• 漁夫の利 — хоёр тал тэмцэлдэж байхад гуравдагч тал ашиг олох.\n• 背水の陣 — голыг ардаа болгон тулалдах (ухрах замгүй).\n• 杞憂 — хэрэггүй санаа зоволт: Ци улсын нэг хүн тэнгэр унах вий гэж айсан.\n• 塞翁が馬 — аз, азгүйтэл урьдчилан мэдэгдэхгүй: хилийн өвгөний морь нүүдэлчид рүү оргоод, өөр морь дагуулж ирсэн…\n\n塞翁-ий түүх Хятадын хойд хил, талын ард түмний ойролцоо өрнөдөг — монгол уншигчийн хөрш нутаг.",
      ),
    ],
    [
      ["矛盾", "мүжюн", "contradiction", "зөрчил"],
      ["蛇足", "дасокү", "superfluous addition", "илүүц зүйл"],
      ["五十歩百歩", "гожиппо хяппо", "six of one, half a dozen of the other", "ялгаагүй"],
      ["漁夫の利", "гёфү но ри", "a third party's gain", "гуравдагчийн ашиг"],
      ["背水の陣", "хайсүй но жин", "a last stand", "ухрах замгүй байдал"],
      ["杞憂", "киюү", "needless worry", "хэрэггүй санаа зоволт"],
    ],
    [
      ["彼の 主張には 矛盾が ある。", "карэ но шючёо ни ва мүжюн га арү.", "Түүний байр суурьд зөрчил бий."],
      ["蛇足ですが、もう 一つ 付け加えます。", "дасокү дэсү га, моо хитоцү цүкэкүваэмасү.", "Илүүц ч гэсэн, нэг зүйл нэмье."],
      ["心配は 杞憂に 終わった。", "шинпай ва киюү ни оватта.", "Санаа зовсон маань хэрэггүй байж."],
    ],
    [
      ["矛盾 comes from a story about…", "矛盾 нь… -ын тухай түүхээс гаралтай", ["a spear and a shield", "a snake with legs", "a falling sky", "a lost horse"], 0],
      ["蛇足 means…", "蛇足 гэдэг нь…", ["something superfluous", "a dangerous snake", "running fast", "a contradiction"], 0],
      ["塞翁が馬 teaches that…", "塞翁が馬… гэж сургадаг", ["fortune and misfortune are unpredictable", "horses are valuable", "old men are wise", "never lend a horse"], 0],
      ["杞憂に 終わる means the worry…", "杞憂に 終わる нь санаа зоволт…", ["turned out to be needless", "came true", "got worse", "was never expressed"], 0],
    ],
  ),
];

/* ───────────── Module 8: Dialects and sociolinguistics ───────────── */

const m8 = [
  L(
    "jc1-kansai-ben",
    ["Kansai dialect", "Кансай аялга"],
    ["Understanding Osaka speech and comedy.", "Осакагийн яриа ба инээдмийг ойлгох."],
    16,
    [
      T(
        "関西弁",
        "Кансай аялга",
        "関西弁 (Osaka, Kyoto, Kobe) is the best-known dialect, heard in 漫才 (manzai comedy) and on TV.\n• だ → や: そうだ → そうや; 本当だ → ほんまや\n• ない → へん / ん: 分からない → 分からへん / 分からん\n• とても → めっちゃ\n• ありがとう → おおきに (traditional)\n• いくら → なんぼ\n• だめ → あかん\n• そうなんだ → せやねん\n• 〜ている → 〜とる / 〜てる\n\nPitch accent also differs: Kansai speakers often stress different syllables than Tokyo speakers. Manzai pairs a ボケ (the silly one) and a ツッコミ (the one who corrects with なんでやねん!).",
        "関西弁 (Осака, Киото, Кобэ) хамгийн алдартай аялга бөгөөд 漫才 (манзай инээдэм), зурагтаар сонсогддог.\n• だ → や: そうだ → そうや; 本当だ → ほんまや\n• ない → へん / ん: 分からない → 分からへん / 分からん\n• とても → めっちゃ\n• ありがとう → おおきに (уламжлалт)\n• いくら → なんぼ\n• だめ → あかん\n• そうなんだ → せやねん\n• 〜ている → 〜とる / 〜てる\n\nӨргөлт ч ялгаатай: Кансайчууд Токиочуудаас өөр үеийг өргөдөг. Манзайд ボケ (тэнэг дүр), ツッコミ (なんでやねん! гэж засагч) хос тоглодог.",
      ),
    ],
    [
      ["ほんま", "хонма", "really (Kansai)", "үнэхээр (Кансай)"],
      ["めっちゃ", "мэччя", "very (Kansai)", "маш (Кансай)"],
      ["あかん", "акан", "no good (Kansai)", "болохгүй (Кансай)"],
      ["なんぼ", "нанбо", "how much (Kansai)", "хэд вэ (Кансай)"],
      ["おおきに", "оокини", "thank you (Kansai)", "баярлалаа (Кансай)"],
      ["漫才", "манзай", "stand-up comedy duo", "хосын инээдэм"],
    ],
    [
      ["これ なんぼ？", "корэ нанбо?", "Энэ хэд вэ?"],
      ["めっちゃ おいしいやん！", "мэччя оишии ян!", "Маш амттай юм аа!"],
      ["そんなん あかんで。", "соннан акан дэ.", "Тийм юм болохгүй шүү."],
    ],
    [
      ["分からない in Kansai is…", "Кансайд 分からない нь…", ["分からへん", "分からないや", "分かりまへんでした only", "分からなか"], 0],
      ["あかん means…", "あかん гэдэг нь…", ["no good", "red", "open", "thank you"], 0],
      ["In manzai, the ツッコミ…", "Манзайд ツッコミ…", ["corrects the silly partner", "plays the fool", "sings", "stays silent"], 0],
      ["なんぼ means…", "なんぼ гэдэг нь…", ["how much", "why", "who", "where"], 0],
    ],
  ),
  L(
    "jc1-regional-dialects",
    ["Dialects across Japan", "Японы бусад аялгууд"],
    ["From Tōhoku to Okinawa.", "Тохокүгээс Окинава хүртэл."],
    15,
    [
      T(
        "方言の 地図",
        "Аялгын газрын зураг",
        "• 東北弁 (Tōhoku): 〜べ (〜だろう / 〜しよう): 行くべ (Let's go); しばれる (freezing cold, Hokkaidō/Tōhoku).\n• 名古屋弁: 〜だがや, でら (very).\n• 広島弁: 〜じゃけえ (because…), 〜けん.\n• 博多弁 (Fukuoka): 〜と? (question), 〜ばい / 〜たい, すいとう (I like you).\n• 沖縄 (Ryūkyū): めんそーれ (welcome), なんくるないさ (it'll work out). The Ryukyuan languages are often counted as separate languages, and UNESCO lists them as endangered.\n\n標準語 / 共通語 (standard Japanese) is based on educated Tokyo speech. Many Japanese are bilingual between dialect and standard, switching by situation.",
        "• 東北弁 (Тохокү): 〜べ (〜だろう / 〜しよう): 行くべ (Явъя); しばれる (тэсгим хүйтэн, Хоккайдо/Тохокү).\n• 名古屋弁: 〜だがや, でら (маш).\n• 広島弁: 〜じゃけえ (… болохоор), 〜けん.\n• 博多弁 (Фүкүока): 〜と? (асуулт), 〜ばい / 〜たい, すいとう (чамд дуртай).\n• 沖縄 (Рюүкюү): めんそーれ (тавтай морил), なんくるないさ (зүгээр болно). Рюүкюү хэлнүүдийг ихэвчлэн тусдаа хэл гэж үздэг бөгөөд ЮНЕСКО устах аюулд орсон хэлний жагсаалтад оруулсан.\n\n標準語 / 共通語 (стандарт япон хэл) нь Токиогийн боловсролтой хүмүүсийн ярианд суурилсан. Олон япончууд аялга, стандарт хэлний хооронд нөхцөл байдлаас хамааран шилждэг.",
      ),
      N("Mongolian also has regional speech — Khalkha (the standard), Oirat in the west, Buryat in the north — so the idea of a standard plus dialects is familiar.", "Монгол хэл ч бүс нутгийн аялгатай — Халх (стандарт), баруунд Ойрад, хойд зүгт Буриад — тиймээс стандарт хэл ба аялгын санаа танил."),
    ],
    [
      ["方言", "хоогэн", "dialect", "аялга"],
      ["標準語", "хёожюнго", "standard language", "стандарт хэл"],
      ["共通語", "кёоцүүго", "common language", "нийтлэг хэл"],
      ["しばれる", "шибарэрү", "freezing cold (Hokkaidō)", "тэсгим хүйтэн (Хоккайдо)"],
      ["なんくるないさ", "нанкүрү найса", "it'll be fine (Okinawa)", "зүгээр болно (Окинава)"],
      ["消滅危機言語", "шёомэцү кики гэнго", "endangered language", "устах аюулд орсон хэл"],
    ],
    [
      ["今朝は しばれるねえ。", "кэса ва шибарэрү нээ.", "Өнөө өглөө тэсгим хүйтэн байна."],
      ["地元では 方言、職場では 標準語を 使う。", "жимото дэ ва хоогэн, шёкүба дэ ва хёожюнго о цүкаү.", "Нутагтаа аялга, ажил дээрээ стандарт хэл хэрэглэдэг."],
      ["琉球諸語は 消滅危機言語に 指定されて いる。", "рюүкюү шого ва шёомэцү кики гэнго ни шитэй сарэтэ ирү.", "Рюүкюү хэлнүүд устах аюулд орсон хэлээр тогтоогдсон."],
    ],
    [
      ["なんくるないさ comes from…", "なんくるないさ… -аас гаралтай", ["Okinawa", "Osaka", "Tōhoku", "Hiroshima"], 0],
      ["標準語 is based on…", "標準語… -д суурилсан", ["educated Tokyo speech", "Kyoto court speech", "Osaka speech", "written Chinese"], 0],
      ["〜べ is typical of…", "〜べ нь… -д түгээмэл", ["Tōhoku", "Kansai", "Kyūshū", "Okinawa"], 0],
      ["The Mongolian standard is based on…", "Монгол стандарт хэл… -д суурилсан", ["Khalkha", "Oirat", "Buryat", "Kalmyk"], 0],
    ],
  ),
  L(
    "jc1-gender-and-age-language",
    ["Language, gender and age", "Хэл, хүйс ба нас"],
    ["Role language, wakamono kotoba and changing norms.", "Дүрийн хэл, залуучуудын хэл, өөрчлөгдөж буй хэм хэмжээ."],
    16,
    [
      T(
        "Who speaks how",
        "Хэн яаж ярьдаг вэ",
        "Japanese has traditionally marked gender in speech: 女性語 used わ, かしら, 〜のよ; 男性語 used ぜ, ぞ, 俺, 〜だろ. Today, these differences are much weaker in real conversation, but remain in fiction as 役割語 (role language): an old professor in manga says わしは 〜じゃ; a refined lady says 〜ですわ.\n\n若者言葉 (youth language) changes fast: ヤバい (terrible → amazing), エモい (emotional, nostalgic), ガチ (serious, for real), 〜すぎる, abbreviations like あけおめ (あけましておめでとう).\n\nFor learners: speak neutral です/ます or plain style; avoid copying exaggerated role language from anime in real life.",
        "Япон хэл уламжлалт ёсоор ярианд хүйсийг ялгадаг байсан: 女性語 (эмэгтэй хэл) わ, かしら, 〜のよ; 男性語 (эрэгтэй хэл) ぜ, ぞ, 俺, 〜だろ. Өнөөдөр бодит ярианд эдгээр ялгаа их суларсан ч уран зохиолд 役割語 (дүрийн хэл) болж үлдсэн: мангад өвгөн профессор わしは 〜じゃ, язгууртан хатагтай 〜ですわ гэдэг.\n\n若者言葉 (залуучуудын хэл) хурдан өөрчлөгддөг: ヤバい (аймаар → гайхалтай), エモい (сэтгэл хөдөлгөм, дурсамжтай), ガチ (үнэхээр, нухацтай), 〜すぎる, あけおめ (あけましておめでとう) гэх мэт товчлол.\n\nСуралцагчдад: төвийг сахисан です/ます эсвэл энгийн хэв маягаар ярь; анимегийн хэтрүүлсэн дүрийн хэлийг бодит амьдралд бүү дуурай.",
      ),
    ],
    [
      ["役割語", "якүвариго", "role language", "дүрийн хэл"],
      ["若者言葉", "вакамоно котоба", "youth language", "залуучуудын хэл"],
      ["女性語", "жёсэйго", "women's language", "эмэгтэй хэл"],
      ["ヤバい", "ябай", "awful / awesome (slang)", "аймаар / гайхалтай"],
      ["エモい", "эмой", "emotional, nostalgic (slang)", "сэтгэл хөдлөм"],
      ["略語", "рякүго", "abbreviation", "товчлол"],
    ],
    [
      ["この ケーキ、ヤバい！", "коно кээки, ябай!", "Энэ бялуу гайхалтай!"],
      ["漫画の 博士は よく 役割語を 話す。", "манга но хакасэ ва ёкү якүвариго о ханасү.", "Мангагийн эрдэмтэн ихэвчлэн дүрийн хэлээр ярьдаг."],
      ["若者言葉は 数年で 古く なる。", "вакамоно котоба ва сүүнэн дэ фүрүкү нарү.", "Залуучуудын хэл хэдхэн жилд хуучирдаг."],
    ],
    [
      ["役割語 is…", "役割語 бол…", ["stereotyped speech used for characters", "keigo", "a dialect", "business language"], 0],
      ["ヤバい among young people can mean…", "Залуучуудын дунд ヤバい нь…", ["amazing", "boring", "polite", "expensive only"], 0],
      ["Learners should…", "Суралцагчид…", ["use neutral speech, not anime role language", "copy anime characters", "only use dialect", "use women's language only"], 0],
      ["あけおめ abbreviates…", "あけおめ нь… -ыг товчилсон", ["あけましておめでとう", "朝ごはん おめでとう", "空けて おめでとう", "おめでとう あけた"], 0],
    ],
  ),
  L(
    "jc1-katakana-and-loanwords",
    ["Loanwords and wasei-eigo", "Харь үг ба япон-англи үг"],
    ["Katakana words that fool English speakers.", "Англиар ярьдаг хүнийг төөрөгдүүлдэг катакана үгс."],
    15,
    [
      T(
        "外来語 and 和製英語",
        "Харь үг ба япон-англи",
        "外来語 (loanwords) make up a large share of modern vocabulary. Older ones came from Portuguese (パン bread, タバコ) and Dutch (ビール, ガラス); most recent ones from English.\n\n和製英語 (Japanese-made English) looks English but isn't:\n• サラリーマン — office worker\n• マンション — apartment (not a mansion)\n• コンセント — power socket\n• ノートパソコン — laptop\n• ペーパードライバー — licensed but never drives\n• アルバイト — part-time job (from German Arbeit)\n\nGovernment and media debate overuse of katakana (e.g. エビデンス, コンセンサス, アジェンダ) — older readers may not understand. Mongolian too borrowed many Russian words (машин, компьютер).",
        "外来語 (харь үг) орчин үеийн үгсийн сангийн томоохон хэсгийг бүрдүүлдэг. Эртнийх нь португал (パン талх, タバコ), голланд (ビール, ガラス) хэлнээс, сүүлийнх нь ихэвчлэн англи хэлнээс орсон.\n\n和製英語 (япон-англи) нь англи мэт харагдавч англи биш:\n• サラリーマン — оффисын ажилтан\n• マンション — орон сууц (харш биш)\n• コンセント — цахилгааны залгуур\n• ノートパソコン — зөөврийн компьютер\n• ペーパードライバー — үнэмлэхтэй ч жолоо барьдаггүй хүн\n• アルバイト — цагийн ажил (герман Arbeit-аас)\n\nЗасгийн газар, хэвлэл мэдээлэл катакана хэт хэрэглэхийг (жишээ нь エビデンス, コンセンサス, アジェンダ) хэлэлцдэг — ахмад уншигчид ойлгохгүй байж болно. Монгол хэл ч орос үг олныг зээлсэн (машин, компьютер).",
      ),
    ],
    [
      ["外来語", "гайрайго", "loanword", "харь үг"],
      ["和製英語", "васэй эйго", "Japanese-made English", "япон-англи үг"],
      ["マンション", "мансён", "apartment building", "орон сууц"],
      ["コンセント", "консэнто", "power socket", "залгуур"],
      ["アルバイト", "арүбайто", "part-time job", "цагийн ажил"],
      ["エビデンス", "эбидэнсү", "evidence", "нотолгоо"],
    ],
    [
      ["コンセントは どこですか。", "консэнто ва доко дэсү ка.", "Залгуур хаана байна вэ?"],
      ["駅の 近くの マンションに 住んで います。", "эки но чикакү но мансён ни сүндэ имасү.", "Буудлын ойролцоох орон сууцанд амьдардаг."],
      ["「エビデンス」は 「根拠」と 言い換えられる。", "эбидэнсү ва конкё то иикаэрарэрү.", "«Эбидэнсү»-г «конкё» гэж сольж хэлж болно."],
    ],
    [
      ["マンション means…", "マンション гэдэг нь…", ["an apartment building", "a mansion", "a hotel", "a shop"], 0],
      ["コンセント means…", "コンセント гэдэг нь…", ["a power socket", "consent", "a concert", "a contract"], 0],
      ["パン came from…", "パン… хэлнээс орсон", ["Portuguese", "English", "Dutch", "German"], 0],
      ["アルバイト comes from…", "アルバイト… хэлнээс", ["German", "French", "English", "Russian"], 0],
    ],
  ),
  L(
    "jc1-politeness-theory",
    ["Politeness and indirectness", "Эелдэг байдал ба шууд бус байдал"],
    ["Uchi/soto, tatemae/honne and reading the air.", "Үчи/сото, татэмаэ/хоннэ ба «агаар унших»."],
    16,
    [
      T(
        "Social concepts behind the language",
        "Хэлний цаадах нийгмийн ойлголтууд",
        "• 内 (うち) / 外 (そと) — in-group / out-group. Keigo shifts depending on who is “inside”: to a client you say 弊社の 田中が 申して おりました, using humble forms even about your boss.\n• 建前 (たてまえ) / 本音 (ほんね) — public stance vs real feelings.\n• 空気を 読む (read the air) — sensing what is expected without words; KY (空気が 読めない) describes someone who can't.\n• 察し (さっし) — inferring others' meaning; the listener does part of the work.\n• 遠慮 (えんりょ) — restraint, holding back.\n\nThese ideas explain why Japanese communication is called 高コンテクスト (high-context).",
        "• 内 (うち) / 外 (そと) — өөрийн бүлэг / гадны бүлэг. Хүндэтгэлийн хэл хэн «дотор» байгаагаас хамааран өөрчлөгддөг: харилцагчид 弊社の 田中が 申して おりました гэж даргынхаа тухай ч даруу хэлбэр хэрэглэнэ.\n• 建前 (たてまえ) / 本音 (ほんね) — олны өмнөх байр суурь ба жинхэнэ сэтгэл.\n• 空気を 読む (агаар унших) — үггүйгээр юу хүлээж буйг мэдрэх; KY (空気が 読めない) нь чадахгүй хүнийг хэлнэ.\n• 察し (さっし) — бусдын санааг таах; сонсогч ажлын нэг хэсгийг хийдэг.\n• 遠慮 (えんりょ) — биеэ барих, татгалзах.\n\nЭдгээр ойлголт нь японы харилцааг яагаад 高コンテクスト (өндөр контекстэй) гэдгийг тайлбарладаг.",
      ),
    ],
    [
      ["内 / 外", "үчи / сото", "in-group / out-group", "өөрийн / гадны"],
      ["建前", "татэмаэ", "public stance", "олны өмнөх байр суурь"],
      ["本音", "хоннэ", "real feelings", "жинхэнэ сэтгэл"],
      ["空気を 読む", "күүки о ёмү", "to read the room", "агаар унших"],
      ["察する", "сассүрү", "to infer, sense", "таах, мэдрэх"],
      ["遠慮", "энрёо", "restraint", "биеэ барих"],
    ],
    [
      ["建前と 本音を 使い分ける。", "татэмаэ то хоннэ о цүкаивакэрү.", "Олны өмнөх үг, жинхэнэ сэтгэлээ ялгаж хэрэглэдэг."],
      ["彼は 空気が 読めない ところが ある。", "карэ ва күүки га ёмэнай токоро га арү.", "Тэр агаар уншиж чаддаггүй тал бий."],
      ["どうぞ ご遠慮なく お召し上がりください。", "доозо гоэнрёо накү омэшиагари күдасай.", "Битгий ичээд идээрэй."],
    ],
    [
      ["When speaking to a client about your boss, you use…", "Харилцагчид даргынхаа тухай ярихдаа…", ["humble forms", "honorific forms", "casual forms", "dialect"], 0],
      ["本音 means…", "本音 гэдэг нь…", ["real feelings", "public stance", "a loud voice", "a book"], 0],
      ["KY describes someone who…", "KY нь… хүнийг хэлнэ", ["can't read the room", "is very polite", "speaks Kansai dialect", "is always late"], 0],
      ["Japanese communication is called…", "Японы харилцааг… гэдэг", ["high-context", "low-context", "no-context", "anti-context"], 0],
    ],
  ),
];

export const japaneseC1Part4: Module[] = [
  mod(7, "idioms-and-proverbs", bi("Idioms, proverbs and set phrases", "Хэлц, зүйр үг, тогтсон хэллэг"), bi("Four-character idioms, kotowaza, body-part idioms and idioms from Chinese stories.", "Дөрвөн ханзат хэлц, зүйр үг, биеийн эрхтэнтэй хэлц, хятад домгоос гаралтай хэлц."), m7),
  mod(8, "dialects-and-society", bi("Dialects and sociolinguistics", "Аялга ба нийгмийн хэл шинжлэл"), bi("Kansai and regional dialects, gender and youth language, loanwords and the concepts behind politeness.", "Кансай болон бусад аялга, хүйс ба залуучуудын хэл, харь үг, эелдэг байдлын цаадах ойлголтууд."), m8),
];
