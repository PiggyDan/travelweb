import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Upper-intermediate B2 (about JLPT N2), modules 5–6, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 5: Discussion ───────────── */

const m5 = [
  L(
    "jb2-agreeing-disagreeing",
    ["Agreeing and disagreeing politely", "Эелдгээр санал нийлэх, зөрөх"],
    ["Partial agreement, hedging and counter-arguments.", "Хэсэгчлэн зөвшөөрөх, болгоомжлох, эсрэг үндэслэл."],
    16,
    [
      T(
        "A scale of agreement",
        "Санал нийлэлтийн шат",
        "• Full: おっしゃる 通りです / 全く 同感です.\n• Partial: 〜と いう 点では 賛成ですが… / 確かに 一理 ありますね (There's some truth in that).\n• Soft disagreement: そういう 考え方も ありますが、私は 少し 違う 見方を して いて… / 必ずしも そうとは 限らないと 思います (I don't think that's necessarily so).\n• Strong (rare in Japan): それは 違うと 思います.\n\nThe key Japanese strategy: agree first, then add your view with が / けれども. Never say あなたは 間違って います to a superior.",
        "• Бүрэн: おっしゃる 通りです (Яг таны хэлсэн шиг) / 全く 同感です (Бүрэн санал нийлж байна).\n• Хэсэгчлэн: 〜と いう 点では 賛成ですが… (… гэдэг талаар санал нийлэх ч…) / 確かに 一理 ありますね (Үнэний хувь бий).\n• Зөөлөн зөрөх: そういう 考え方も ありますが、私は 少し 違う 見方を して いて… (Ийм үзэл ч бий ч би арай өөрөөр харж байна…) / 必ずしも そうとは 限らないと 思います (Заавал тийм биш байх).\n• Хүчтэй (Японд ховор): それは 違うと 思います (Тэр буруу гэж бодож байна).\n\nЯпоны гол стратеги: эхлээд санал нийл, дараа нь が / けれども-гоор өөрийн үзлээ нэм. Дээд хүнд хэзээ ч あなたは 間違って います (Та буруу байна) гэж бүү хэл.",
      ),
      N("Mongolian discussion is often more direct. In a Japanese meeting, silence after your point is not disagreement — people are thinking.", "Монгол хэлэлцүүлэг ихэвчлэн илүү шууд. Японы хурал дээр таны санааны дараах чимээгүй байдал нь эсэргүүцэл биш — хүмүүс бодож байна."),
    ],
    [
      ["同感", "доокан", "same feeling, agreement", "санал нэг"],
      ["一理", "ичири", "a point, some truth", "үнэний хувь"],
      ["見方", "миката", "way of seeing", "үзэл, харах өнцөг"],
      ["必ずしも", "канаразүшимо", "not necessarily", "заавал биш"],
      ["〜とは 限らない", "то ва кагиранай", "not always", "үргэлж биш"],
      ["反論", "ханрон", "counter-argument", "эсрэг үндэслэл"],
    ],
    [
      ["確かに 一理 ありますが、費用の 問題も ありますよね。", "ташика ни ичири аримасү га, хиёо но мондай мо аримасү ё нэ.", "Үнэний хувь бий ч зардлын асуудал бас байгаа шүү дээ."],
      ["高い 物が 必ずしも いい とは 限らない。", "такай моно га канаразүшимо ии то ва кагиранай.", "Үнэтэй зүйл заавал сайн байдаггүй."],
      ["おっしゃる 通りです。", "оссярү тоори дэсү.", "Яг таны хэлсэн шиг."],
    ],
    [
      ["必ずしも 〜とは 限らない means…", "必ずしも 〜とは 限らない гэдэг нь…", ["not necessarily", "always", "never", "must"], 0],
      ["The Japanese strategy for disagreeing is…", "Японы зөрөх стратеги…", ["agree first, then add your view", "say no immediately", "stay silent always", "change the topic"], 0],
      ["一理 ある means…", "一理 ある гэдэг нь…", ["there's some truth in it", "it's completely wrong", "it's the first reason", "it's logical nonsense"], 0],
      ["全く 同感です means…", "全く 同感です гэдэг нь…", ["I completely agree", "I completely disagree", "I don't know", "I'm sorry"], 0],
    ],
  ),
  L(
    "jb2-hedging",
    ["Hedging and vagueness", "Болгоомжлох ба тодорхой бус байдал"],
    ["ちょっと, 〜とか, 〜みたいな, 〜かなと 思って.", "ちょっと, 〜とか, 〜みたいな, 〜かなと 思って."],
    14,
    [
      T(
        "Why Japanese stays vague",
        "Япон хэл яагаад тодорхой бус байдаг вэ",
        "Vagueness (曖昧さ) protects harmony: by not being too definite, you leave the listener room to disagree without conflict.\n• ちょっと — a little / softens anything: ちょっと 難しい.\n• 〜とか / 〜たり — listing as examples: 映画とか 見たり して.\n• 〜みたいな / 〜って いうか — sort of, like (casual).\n• 〜かなと 思って / 〜かなと 思うんですが — I was thinking maybe…\n• 〜させて いただければと 思います — I would like, if possible, to…\n• 〜の 方向で — in the direction of: 来月 実施の 方向で 調整して います.",
        "Тодорхой бус байдал (曖昧さ) эв найрамдлыг хамгаална: хэт тодорхой бус байснаар сонсогчид зөрчилгүйгээр санал зөрөх зай үлдээнэ.\n• ちょっと — жаахан / юуг ч зөөлрүүлнэ: ちょっと 難しい.\n• 〜とか / 〜たり — жишээ болгон жагсаах: 映画とか 見たり して.\n• 〜みたいな / 〜って いうか — … шиг, тэгээд (энгийн).\n• 〜かなと 思って / 〜かなと 思うんですが — … юм болов уу гэж бодоод…\n• 〜させて いただければと 思います — Болох юм бол … хиймээр байна.\n• 〜の 方向で — … чиглэлээр: 来月 実施の 方向で 調整して います (Ирэх сард хэрэгжүүлэх чиглэлээр зохицуулж байна).",
      ),
      N("At B2, recognising vagueness matters as much as using it: when someone says 〜の 方向で, the decision is not yet final.", "B2-т тодорхой бус байдлыг таних нь хэрэглэхтэй адил чухал: хэн нэгэн 〜の 方向で гэвэл шийдвэр эцсийн биш."),
    ],
    [
      ["曖昧", "аймай", "vague, ambiguous", "бүрхэг, тодорхой бус"],
      ["〜とか", "тока", "things like", "… гэх мэт"],
      ["〜って いうか", "ттэ иү ка", "I mean, or rather", "өөрөөр хэлбэл"],
      ["方向", "хоокоо", "direction", "чиглэл"],
      ["調整", "чёосэй", "adjustment, coordination", "зохицуулалт"],
      ["実施", "жисши", "implementation", "хэрэгжүүлэлт"],
    ],
    [
      ["週末は 映画とか 見たり して いました。", "шюүмацү ва эйга тока митари шитэ имашита.", "Амралтын өдөр кино үзэх гэх мэтээр өнгөрүүлсэн."],
      ["来週 お休みを いただけたらと 思うんですが…。", "райшюү оясүми о итадакэтара то омоүн дэсү га.", "Ирэх долоо хоногт чөлөө авч болох болов уу гэж бодоод л…"],
      ["その 方向で 調整します。", "соно хоокоо дэ чёосэй шимасү.", "Тэр чиглэлээр зохицуулна."],
    ],
    [
      ["Vagueness in Japanese mainly serves to…", "Япон хэлний тодорхой бус байдал гол нь… үйлчилнэ", ["protect harmony", "hide lies", "save time", "sound young"], 0],
      ["〜の 方向で 調整して います means…", "〜の 方向で 調整して います гэдэг нь…", ["we're working towards it, not final", "it's cancelled", "it's finished", "we refuse"], 0],
      ["曖昧 means…", "曖昧 гэдэг нь…", ["vague", "clear", "rude", "fast"], 0],
      ["〜とか lists…", "〜とか… жагсаана", ["examples", "all items exactly", "reasons", "times"], 0],
    ],
  ),
  L(
    "jb2-debate",
    ["A structured debate", "Бүтэцтэй мэтгэлцээн"],
    ["Topic: should Japan accept more immigrants?", "Сэдэв: Япон илүү олон цагаач хүлээн авах ёстой юу?"],
    17,
    [
      T(
        "Debate language",
        "Мэтгэлцээний хэл",
        "• Stating your side: 私たちは 〜に 賛成 / 反対の 立場です.\n• Giving reasons: 理由は 2つ あります。第一に…、第二に….\n• Evidence: 〜の データに よると / 〜が 示す ように.\n• Rebutting: 先ほど 〜と いう 意見が ありましたが、それに 対して…\n• Summarising: 以上の 理由から、〜と 考えます.",
        "• Байр сууриа илэрхийлэх: 私たちは 〜に 賛成 / 反対の 立場です (Бид … -ыг дэмжих / эсэргүүцэх байр суурьтай).\n• Шалтгаан өгөх: 理由は 2つ あります。第一に…、第二に… (Шалтгаан хоёр бий. Нэгдүгээрт…, хоёрдугаарт…).\n• Нотолгоо: 〜の データに よると / 〜が 示す ように (… -ын өгөгдлөөр / … харуулж буйгаар).\n• Няцаах: 先ほど 〜と いう 意見が ありましたが、それに 対して… (Саяхан … гэсэн санал гарсан ч үүний эсрэг…).\n• Дүгнэх: 以上の 理由から、〜と 考えます (Дээрх шалтгаанаар … гэж үзэж байна).",
      ),
      T(
        "Model arguments",
        "Жишээ үндэслэл",
        "賛成側: 第一に、人手不足は 深刻で、外国人なしでは 介護や 農業が 成り立たない。第二に、多様な 人材は 新しい 発想を 生む。\n反対側: 確かに 労働力は 必要だが、言語や 文化の 違いから 地域で 摩擦が 生じる 可能性も ある。まずは AI や ロボットの 活用、女性や 高齢者の 就労促進を 優先す べきだ。",
        "賛成側: 第一に、人手不足は 深刻で、外国人なしでは 介護や 農業が 成り立たない。第二に、多様な 人材は 新しい 発想を 生む。\n反対側: 確かに 労働力は 必要だが、言語や 文化の 違いから 地域で 摩擦が 生じる 可能性も ある。まずは AI や ロボットの 活用、女性や 高齢者の 就労促進を 優先す べきだ。\n(Дэмжигч тал: Нэгдүгээрт, ажиллах хүчний хомсдол ноцтой бөгөөд гадаадынхангүйгээр асаргаа, хөдөө аж ахуй явахгүй. Хоёрдугаарт, олон төрлийн боловсон хүчин шинэ санаа төрүүлдэг. Эсэргүүцэгч тал: Ажиллах хүч хэрэгтэй нь үнэн ч хэл, соёлын ялгаанаас болж орон нутагт зөрчил үүсэх магадлал бий. Эхлээд хиймэл оюун, роботыг ашиглах, эмэгтэйчүүд, ахмадын хөдөлмөр эрхлэлтийг дэмжихийг тэргүүн ээлжинд тавих ёстой.)",
      ),
    ],
    [
      ["立場", "тачиба", "standpoint", "байр суурь"],
      ["第一に", "дай ичи ни", "first(ly)", "нэгдүгээрт"],
      ["示す", "шимэсү", "to show", "харуулах"],
      ["多様", "тайёо", "diverse", "олон янз"],
      ["摩擦", "масацү", "friction", "зөрчил, үрэлт"],
      ["優先", "юүсэн", "priority", "тэргүүн ээлж"],
    ],
    [
      ["私たちは この 案に 反対の 立場です。", "ваташитачи ва коно ан ни хантай но тачиба дэсү.", "Бид энэ саналыг эсэргүүцэх байр суурьтай."],
      ["理由は 2つ あります。第一に、費用が 高すぎます。", "рию ва фүтацү аримасү. дай ичи ни, хиёо га такасүгимасү.", "Шалтгаан хоёр бий. Нэгдүгээрт, зардал хэт өндөр."],
      ["以上の 理由から、導入す べきだと 考えます。", "ижёо но рию кара, доонюү сү бэки да то кангаэмасү.", "Дээрх шалтгаанаар нэвтрүүлэх ёстой гэж үзэж байна."],
    ],
    [
      ["立場 means…", "立場 гэдэг нь…", ["standpoint", "evidence", "summary", "question"], 0],
      ["The opposing side suggests prioritising…", "Эсэргүүцэгч тал… -г тэргүүн ээлжинд тавихыг санал болгосон", ["AI, robots, women's and elderly employment", "more immigration", "closing factories", "raising taxes"], 0],
      ["摩擦 means…", "摩擦 гэдэг нь…", ["friction / conflict", "cooperation", "growth", "diversity"], 0],
      ["To rebut, you might start with…", "Няцаахдаа… гэж эхэлж болно", ["先ほど 〜と いう 意見が ありましたが", "はじめまして", "以上です", "いただきます"], 0],
    ],
  ),
  L(
    "jb2-interviews-and-surveys",
    ["Interviews and surveys", "Ярилцлага ба судалгаа"],
    ["Asking questions politely and reporting results.", "Эелдгээр асуулт тавих ба үр дүнг тайлагнах."],
    15,
    [
      T(
        "Interview questions",
        "Ярилцлагын асуулт",
        "• お時間を いただき、ありがとうございます.\n• 〜に ついて お聞かせ いただけますか (Could you tell us about…?)\n• 具体的には どういう ことでしょうか (What do you mean specifically?)\n• 差し支えなければ、お年を 伺っても よろしいでしょうか.\n\nReporting survey results: 回答者の 約6割が 〜と 答えた / 〜と いう 声が 多く 聞かれた / 〜と いう 傾向が 見られる (a tendency can be seen).",
        "• お時間を いただき、ありがとうございます (Цаг гаргасанд баярлалаа).\n• 〜に ついて お聞かせ いただけますか (… -ын талаар ярьж өгөх үү?)\n• 具体的には どういう ことでしょうか (Тодорхой хэлбэл ямар утгатай вэ?)\n• 差し支えなければ、お年を 伺っても よろしいでしょうか (Болох юм бол насыг тань асууж болох уу?).\n\nСудалгааны үр дүн: 回答者の 約6割が 〜と 答えた (хариулагчдын 60% орчим нь … гэж хариулсан) / 〜と いう 声が 多く 聞かれた (… гэсэн дуу хоолой олон сонсогдсон) / 〜と いう 傾向が 見られる (… хандлага ажиглагдаж байна).",
      ),
    ],
    [
      ["回答者", "кайтоошя", "respondent", "хариулагч"],
      ["傾向", "кэйкоо", "tendency, trend", "хандлага"],
      ["具体的", "гүтайтэки", "concrete, specific", "тодорхой"],
      ["調査", "чёоса", "survey, research", "судалгаа"],
      ["割合", "вариай", "proportion", "хувь, харьцаа"],
      ["伺う", "үкагаү", "to ask (humble)", "асуух (даруу)"],
    ],
    [
      ["日本の 生活に ついて お聞かせ いただけますか。", "нихон но сэйкацү ни цүитэ окикасэ итадакэмасү ка.", "Японы амьдралын талаар ярьж өгөх үү?"],
      ["回答者の 約6割が 満足して いると 答えた。", "кайтоошя но якү рокүвари га манзокү шитэ ирү то котаэта.", "Хариулагчдын 60% орчим нь сэтгэл хангалуун гэж хариулсан."],
      ["若者ほど SNS を 利用する 傾向が 見られる。", "вакамоно ходо эсүэнэсү о рийоо сүрү кэйкоо га мирарэрү.", "Залуу байх тусам сошиал сүлжээ ашиглах хандлага ажиглагдаж байна."],
    ],
    [
      ["傾向が 見られる means…", "傾向が 見られる гэдэг нь…", ["a tendency can be seen", "the trend stopped", "we can't see", "it was invisible"], 0],
      ["約6割 is about…", "約6割 нь ойролцоогоор…", ["60%", "6%", "16%", "600"], 0],
      ["具体的には? asks for…", "具体的には? нь… хүсдэг", ["specifics", "a summary", "a goodbye", "a price"], 0],
      ["回答者 is…", "回答者 бол…", ["a respondent", "an interviewer", "a researcher", "a sponsor"], 0],
    ],
  ),
  L(
    "jb2-storytelling-in-conversation",
    ["Telling stories in conversation", "Ярианд түүх өгүүлэх"],
    ["Narrative grammar, aizuchi and reactions.", "Өгүүлэмжийн дүрэм, айзүчи, хариу үйлдэл."],
    14,
    [
      T(
        "Aizuchi: showing you're listening",
        "Айзүчи: сонсож байгаагаа харуулах",
        "相槌 (あいづち) are the little responses Japanese listeners give constantly: うん / はい / ええ, そうなんだ / そうなんですか, へえ, なるほど, 本当？, まさか！ (no way!), それで？ (and then?). Silence on the phone makes Japanese speakers ask もしもし？ — they think you've gone.\n\nStorytelling grammar: 〜て しまった (unfortunately), 〜ところだった (almost), 〜かけた (started to), 〜たら … (when I did …, I found), 〜んだけど (setting the scene).",
        "相槌 (あいづち) бол японы сонсогчдын байнга өгдөг жижиг хариу: うん / はい / ええ, そうなんだ / そうなんですか (тийм гэж үү), へえ (өө), なるほど (ойлголоо), 本当？ (үнэн үү?), まさか！ (байж боломгүй!), それで？ (тэгээд?). Утсаар чимээгүй байвал япончууд もしもし？ гэж асуудаг — таныг холдсон гэж боддог.\n\nӨгүүлэмжийн дүрэм: 〜て しまった (харамсалтай нь), 〜ところだった (бараг), 〜かけた (… -ж эхэлсэн), 〜たら … (… хийтэл …), 〜んだけど (нөхцөл байдлыг тайлбарлах).",
      ),
      T(
        "A short story",
        "Богино түүх",
        "A: この 前、すごい ことが あったんだけど。\nB: うん、何？\nA: 電車で 寝ちゃって、終点まで 行っちゃったの。\nB: えー、まさか！\nA: しかも 終電だったから、もう 少しで 帰れなく なる ところだった。\nB: それで、どう したの？\nA: 駅員さんが タクシーを 呼んで くれて、なんとか 帰れた。\nB: よかったね！",
        "A: この 前、すごい ことが あったんだけど。(Саяхан нэг гайхалтай юм болсон л доо.)\nB: うん、何？ (Тийм үү, юу?)\nA: 電車で 寝ちゃって、終点まで 行っちゃったの。(Галт тэргэнд унтчихаад эцсийн буудал хүртэл явчихсан.)\nB: えー、まさか！ (Өө, байж боломгүй!)\nA: しかも 終電だったから、もう 少しで 帰れなく なる ところだった。(Тэр нь сүүлийн галт тэрэг байсан тул бараг харьж чадахгүй болох шахсан.)\nB: それで、どう したの？ (Тэгээд яасан бэ?)\nA: 駅員さんが タクシーを 呼んで くれて、なんとか 帰れた。(Буудлын ажилтан такси дуудаж өгөөд арай гэж харьсан.)\nB: よかったね！ (Сайн байна!)",
      ),
    ],
    [
      ["相槌", "айзүчи", "listener responses", "сонсогчийн хариу"],
      ["まさか", "масака", "no way!", "байж боломгүй"],
      ["終点", "шюүтэн", "last stop", "эцсийн буудал"],
      ["終電", "шюүдэн", "last train", "сүүлийн галт тэрэг"],
      ["〜ところだった", "токоро датта", "almost (happened)", "бараг … шахсан"],
      ["なんとか", "нантока", "somehow", "арай гэж"],
    ],
    [
      ["もう 少しで 遅刻する ところだった。", "моо сукоши дэ чикокү сүрү токоро датта.", "Бараг хоцрох шахсан."],
      ["へえ、そうなんですか。", "хээ, соо нан дэсү ка.", "Өө, тийм гэж үү."],
      ["なんとか 間に合いました。", "нантока ма ни аймашита.", "Арай гэж амжсан."],
    ],
    [
      ["相槌 are…", "相槌 бол…", ["small listener responses", "jokes", "greetings", "apologies"], 0],
      ["〜ところだった means…", "〜ところだった гэдэг нь…", ["almost happened", "just happened", "will happen", "always happens"], 0],
      ["Why did the speaker nearly not get home?", "Ярьж буй хүн яагаад бараг харьж чадахгүй шахсан бэ?", ["it was the last train", "she lost her wallet", "it was snowing", "she was ill"], 0],
      ["まさか！ expresses…", "まさか！… илэрхийлнэ", ["disbelief", "agreement", "thanks", "an apology"], 0],
    ],
  ),
];

/* ───────────── Module 6: Society ───────────── */

const m6 = [
  L(
    "jb2-work-life-balance",
    ["Overwork and work-life balance", "Хэт ачаалал ба ажил-амьдралын тэнцвэр"],
    ["Karōshi, work style reform and changing values.", "Кароошы, ажлын хэв маягийн шинэчлэл, өөрчлөгдөж буй үнэт зүйлс."],
    16,
    [
      T(
        "過労死 and 働き方改革",
        "Кароошы ба ажлын хэв маягийн шинэчлэл",
        "過労死 (death from overwork) became an international word. Long hours, unpaid overtime (サービス残業) and pressure not to leave before the boss were common. After several tragic cases, the government launched 働き方改革 (work style reform, 2019): overtime limits (generally 45 hours a month), compulsory 5 days of paid leave, and equal pay for equal work.\n\nAttitudes are changing: young workers value ワークライフバランス, リモートワーク spread after COVID, and ブラック企業 (exploitative companies) are publicly criticised.",
        "過労死 (хэт ачааллаас болсон үхэл) олон улсын үг болсон. Урт ажлын цаг, цалингүй илүү цаг (サービス残業), даргаасаа өмнө явахгүй байх дарамт түгээмэл байсан. Хэд хэдэн эмгэнэлт тохиолдлын дараа засгийн газар 働き方改革 (ажлын хэв маягийн шинэчлэл, 2019)-ийг эхлүүлсэн: илүү цагийн хязгаар (ерөнхийдөө сард 45 цаг), заавал 5 өдрийн цалинтай амралт, ижил ажилд ижил цалин.\n\nХандлага өөрчлөгдөж байна: залуу ажилчид ワークライフバランス-г эрхэмлэж, ковидын дараа リモートワーク тархаж, ブラック企業 (мөлжлөгч компани)-ийг олон нийт шүүмжилдэг.",
      ),
      N("Useful phrase when declining after-work drinks: 今日は ちょっと 用事が ありまして… (I have something on today…).", "Ажлын дараах уулзалтаас татгалзах хэрэгтэй хэллэг: 今日は ちょっと 用事が ありまして… (Өнөөдөр жаахан ажилтай байгаа…)."),
    ],
    [
      ["過労死", "карооши", "death from overwork", "хэт ачааллын үхэл"],
      ["働き方改革", "хатаракиката кайкакү", "work style reform", "ажлын хэв маягийн шинэчлэл"],
      ["ブラック企業", "бүраккү кигёо", "exploitative company", "мөлжлөгч компани"],
      ["上限", "жёогэн", "upper limit", "дээд хязгаар"],
      ["在宅勤務", "зайтакү кинмү", "working from home", "гэрээсээ ажиллах"],
      ["用事", "ёоджи", "errand, something to do", "ажил, хэрэг"],
    ],
    [
      ["残業時間には 上限が 設けられた。", "зангёо жикан ни ва жёогэн га моокэрарэта.", "Илүү цагт дээд хязгаар тогтоогдсон."],
      ["最近は 在宅勤務を する 人が 増えた。", "сайкин ва зайтакү кинмү о сүрү хито га фүэта.", "Сүүлийн үед гэрээсээ ажилладаг хүн нэмэгдсэн."],
      ["今日は ちょっと 用事が ありまして…。", "кёо ва чётто ёоджи га аримашитэ.", "Өнөөдөр жаахан ажилтай байгаа юм…"],
    ],
    [
      ["サービス残業 is…", "サービス残業 бол…", ["unpaid overtime", "customer service", "paid holiday", "a bonus"], 0],
      ["働き方改革 introduced…", "働き方改革… нэвтрүүлсэн", ["overtime limits and paid leave rules", "a four-day week for all", "higher taxes", "longer hours"], 0],
      ["ブラック企業 is…", "ブラック企業 бол…", ["an exploitative company", "a security firm", "a famous brand", "a startup"], 0],
      ["在宅勤務 means…", "在宅勤務 гэдэг нь…", ["working from home", "working at night", "working abroad", "part-time work"], 0],
    ],
  ),
  L(
    "jb2-gender-and-family",
    ["Gender, marriage and family", "Хүйс, гэрлэлт ба гэр бүл"],
    ["Changing roles and debates.", "Өөрчлөгдөж буй үүрэг ба маргаан."],
    16,
    [
      T(
        "Family in transition",
        "Шилжилтийн үеийн гэр бүл",
        "Traditionally the husband worked and the wife was a 専業主婦 (full-time housewife). Today most couples both work (共働き), but women still do most housework and childcare. Japan ranks low on international gender-gap indexes, especially for women in politics and management.\n\nDebates: 夫婦別姓 (letting married couples keep separate surnames — currently one surname is required by law), 育休 (parental leave) for fathers (育メン), and same-sex partnership systems in many cities.",
        "Уламжлал ёсоор нөхөр ажиллаж, эхнэр нь 専業主婦 (бүтэн цагийн гэрийн эзэгтэй) байдаг байсан. Өнөөдөр ихэнх хосууд хоёулаа ажилладаг (共働き) ч гэрийн ажил, хүүхэд асрах ажлын ихэнхийг эмэгтэйчүүд хийсээр байна. Олон улсын жендэрийн ялгааны индексээр Япон доогуур, ялангуяа улс төр, удирдлагад эмэгтэйчүүд цөөн.\n\nМаргаан: 夫婦別姓 (гэрлэсэн хосууд тусдаа овогтой байх — одоогоор хуулиар нэг овог шаардлагатай), аавын 育休 (хүүхэд асрах чөлөө) (育メン), олон хотод ижил хүйстний түншлэлийн тогтолцоо.",
      ),
      N("Mongolia has many women in higher education and professional jobs — Japanese people are often surprised to hear this. It's a good discussion topic.", "Монголд дээд боловсролтой, мэргэжлийн ажилтай эмэгтэйчүүд олон — японууд үүнийг сонсоод ихэвчлэн гайхдаг. Хэлэлцэх сайхан сэдэв."),
    ],
    [
      ["共働き", "томобатараки", "dual-income couple", "хоёулаа ажилладаг"],
      ["専業主婦", "сэнгёо шюфү", "full-time housewife", "гэрийн эзэгтэй"],
      ["育児", "икүжи", "childcare", "хүүхэд асрах"],
      ["育休", "икүкюү", "parental leave", "хүүхэд асрах чөлөө"],
      ["男女平等", "данжё бёодоо", "gender equality", "хүйсийн тэгш байдал"],
      ["夫婦別姓", "фүүфү бэцүсэй", "separate surnames for spouses", "эхнэр нөхөр тусдаа овог"],
    ],
    [
      ["最近は 共働きの 家庭が 多い。", "сайкин ва томобатараки но катэй га ооий.", "Сүүлийн үед хоёулаа ажилладаг гэр бүл олон."],
      ["夫が 育休を 取る ケースが 増えて いる。", "отто га икүкюү о торү кээсү га фүэтэ ирү.", "Нөхөр нь хүүхэд асрах чөлөө авах тохиолдол нэмэгдэж байна."],
      ["モンゴルでは 女性の 大学進学率が 高い。", "монгору дэ ва жёсэй но дайгакү шингакүрицү га такай.", "Монголд эмэгтэйчүүдийн их сургуульд элсэх түвшин өндөр."],
    ],
    [
      ["共働き means…", "共働き гэдэг нь…", ["both partners work", "working together at one company", "unemployed", "part-time"], 0],
      ["夫婦別姓 is about…", "夫婦別姓 нь… -ын тухай", ["spouses keeping separate surnames", "divorce", "wedding costs", "having children"], 0],
      ["育休 is…", "育休 бол…", ["parental leave", "school holidays", "sick leave", "retirement"], 0],
      ["Currently Japanese law requires married couples to…", "Одоогоор Японы хууль гэрлэсэн хосуудаас… шаарддаг", ["share one surname", "keep separate surnames", "live apart", "have two children"], 0],
    ],
  ),
  L(
    "jb2-education-and-youth",
    ["Education and young people", "Боловсрол ба залуучууд"],
    ["Exam pressure, bullying and hikikomori.", "Шалгалтын дарамт, дээрэлхэлт, хикикомори."],
    15,
    [
      T(
        "Pressures on the young",
        "Залуучуудад үзүүлэх дарамт",
        "• 受験戦争 (exam war): many children attend 塾 (cram school) in the evenings to pass entrance exams.\n• いじめ (bullying) and 不登校 (school refusal) are serious issues; record numbers of children don't attend school.\n• 引きこもり (hikikomori): people who withdraw from society and stay home for months or years — estimated at over a million adults.\n• Positive changes: more flexible schools, free high-school tuition support, and growing acceptance of different paths.",
        "• 受験戦争 (шалгалтын дайн): олон хүүхэд элсэлтийн шалгалтад тэнцэхийн тулд орой 塾 (давтлагын сургууль)-д явдаг.\n• いじめ (дээрэлхэлт), 不登校 (сургуульд явахаас татгалзах) нь ноцтой асуудал; сургуульд явахгүй хүүхдийн тоо түүхэн дээд түвшинд.\n• 引きこもり (хикикомори): нийгмээс тусгаарлагдаж, олон сар, жилээр гэрээсээ гардаггүй хүмүүс — сая гаруй насанд хүрэгч гэж тооцоолдог.\n• Эерэг өөрчлөлт: илүү уян хатан сургууль, ахлах сургуулийн төлбөрийн дэмжлэг, өөр замыг хүлээн зөвшөөрөх нь нэмэгдэж байна.",
      ),
    ],
    [
      ["受験", "жюкэн", "taking entrance exams", "элсэлтийн шалгалт өгөх"],
      ["塾", "жюкү", "cram school", "давтлагын сургууль"],
      ["いじめ", "ижимэ", "bullying", "дээрэлхэлт"],
      ["不登校", "фүтоокоо", "school refusal", "сургуульд явахгүй байх"],
      ["引きこもり", "хикикомори", "social withdrawal", "нийгмээс тусгаарлагдах"],
      ["悩み", "наями", "worry, trouble", "зовнил"],
    ],
    [
      ["中学生の 半分 以上が 塾に 通って いる。", "чюүгакүсэй но ханбүн ижёо га жюкү ни каёттэ ирү.", "Дунд сургуулийн сурагчдын талаас илүү нь давтлагын сургуульд явдаг."],
      ["いじめは 絶対に 許されない。", "ижимэ ва зэттай ни юрүсарэнай.", "Дээрэлхэлтийг хэзээ ч уучлах ёсгүй."],
      ["悩みが あったら、誰かに 相談して ください。", "наями га аттара, дарэ ка ни соодан шитэ күдасай.", "Санаа зовсон зүйл байвал хэн нэгэнтэй зөвлөлдөөрэй."],
    ],
    [
      ["塾 is…", "塾 бол…", ["a cram school", "a university", "a kindergarten", "a club"], 0],
      ["引きこもり refers to…", "引きこもり нь… -ыг хэлнэ", ["people who withdraw from society", "people who move abroad", "exam students", "teachers"], 0],
      ["不登校 means…", "不登校 гэдэг нь…", ["not attending school", "graduating", "transferring", "studying abroad"], 0],
      ["受験戦争 describes…", "受験戦争 нь… тодорхойлно", ["intense exam competition", "a real war", "a sports event", "a game"], 0],
    ],
  ),
  L(
    "jb2-ageing-and-welfare",
    ["Ageing society and welfare", "Хөгширч буй нийгэм ба нийгмийн халамж"],
    ["Pensions, healthcare and community.", "Тэтгэвэр, эрүүл мэнд, олон нийт."],
    15,
    [
      T(
        "超高齢社会",
        "Хэт хөгширсөн нийгэм",
        "Japan is a 超高齢社会 (super-aged society): over 21% of people are 65+ (in fact about 29%). Life expectancy is among the world's highest (around 87 for women, 81 for men).\n\nIssues: the pension system (年金制度) depends on fewer young people supporting more elderly; 老老介護 (elderly people caring for elderly partners); 孤独死 (dying alone, unnoticed); and 認知症 (dementia) care. Responses include community centres, care robots, raising the retirement age and 地域包括ケア (community-based integrated care).",
        "Япон бол 超高齢社会 (хэт хөгширсөн нийгэм): хүн амын 21%-иас дээш нь 65+ настай (бодит байдалд 29% орчим). Дундаж наслалт дэлхийд хамгийн өндөрт тооцогдоно (эмэгтэй 87, эрэгтэй 81 орчим).\n\nАсуудал: тэтгэврийн тогтолцоо (年金制度) цөөн залуу олон ахмадыг тэтгэхээс хамаардаг; 老老介護 (ахмад нь ахмад хань ижлээ асрах); 孤独死 (ганцаардаж, анзааралгүй нас барах); 認知症 (сэтгэцийн хомсдол)-ын асаргаа. Хариу арга хэмжээ: олон нийтийн төв, асаргааны робот, тэтгэврийн насыг нэмэх, 地域包括ケア (орон нутгийн нэгдсэн асаргаа).",
      ),
      N("Mongolian families usually care for elders at home with many relatives nearby; in Japan, smaller families make public care essential.", "Монгол гэр бүлүүд ихэвчлэн олон төрөл садангийнхаа дэргэд ахмадаа гэртээ асардаг; Японд жижиг гэр бүлийн улмаас төрийн асаргаа зайлшгүй."),
    ],
    [
      ["超高齢社会", "чёо коорэй шякай", "super-aged society", "хэт хөгширсөн нийгэм"],
      ["平均寿命", "хэйкин жюмёо", "life expectancy", "дундаж наслалт"],
      ["認知症", "нинчишёо", "dementia", "сэтгэцийн хомсдол"],
      ["孤独死", "кодокүши", "dying alone", "ганцаардлын үхэл"],
      ["定年", "тэйнэн", "retirement age", "тэтгэврийн нас"],
      ["福祉", "фүкүши", "welfare", "нийгмийн халамж"],
    ],
    [
      ["日本人の 平均寿命は 世界で トップクラスだ。", "нихонжин но хэйкин жюмёо ва сэкай дэ топпүкүрасү да.", "Японы дундаж наслалт дэлхийд тэргүүлэх түвшинд."],
      ["定年を 65歳に 延ばす 会社が 増えて いる。", "тэйнэн о рокүжюүго сай ни нобасү кайша га фүэтэ ирү.", "Тэтгэврийн насыг 65 болгож сунгах компани нэмэгдэж байна."],
      ["福祉の 充実が 求められて いる。", "фүкүши но жюүжицү га мотомэрарэтэ ирү.", "Нийгмийн халамжийг сайжруулахыг шаардаж байна."],
    ],
    [
      ["超高齢社会 means over … of people are 65+.", "超高齢社会 нь хүн амын… -аас дээш нь 65+ гэсэн үг", ["21%", "7%", "50%", "5%"], 0],
      ["認知症 is…", "認知症 бол…", ["dementia", "diabetes", "a pension", "a hospital"], 0],
      ["老老介護 means…", "老老介護 гэдэг нь…", ["elderly caring for elderly", "young caring for elderly", "robots caring", "hospitals caring"], 0],
      ["定年 is…", "定年 бол…", ["retirement age", "a birthday", "a pension", "a contract"], 0],
    ],
  ),
  L(
    "jb2-diversity-and-minorities",
    ["Diversity in Japan", "Японы олон янз байдал"],
    ["Ainu, Okinawa, foreign residents and “Japaneseness”.", "Айну, Окинава, гадаад иргэд ба «японжил»."],
    15,
    [
      T(
        "More diverse than it seems",
        "Харагдахаас илүү олон янз",
        "Japan is often called 単一民族 (one ethnic group), but this is a myth:\n• アイヌ (Ainu), the indigenous people of Hokkaidō, were officially recognised as indigenous in 2019.\n• 沖縄 (Okinawa) was the independent Ryūkyū Kingdom until 1879 and has its own languages and culture.\n• 在日コリアン (Korean residents) have lived in Japan for generations.\n• Over 3 million foreign residents and many “half” or ミックス people (e.g. famous athletes) are changing the image of who is Japanese.\n\nKeywords: 多文化共生 (multicultural coexistence), 差別 (discrimination), ヘイトスピーチ.",
        "Японыг ихэвчлэн 単一民族 (нэг үндэстэн) гэдэг ч энэ бол домог:\n• アイヌ (Айну), Хоккайдогийн уугуул иргэд 2019 онд албан ёсоор уугуул иргэнээр хүлээн зөвшөөрөгдсөн.\n• 沖縄 (Окинава) 1879 он хүртэл бие даасан Рюүкюү вант улс байсан бөгөөд өөрийн хэл, соёлтой.\n• 在日コリアン (Японд амьдардаг солонгосчууд) олон үеэрээ Японд амьдарч байна.\n• 3 сая гаруй гадаад иргэн, олон «хагас» буюу ミックス хүмүүс (жишээ нь алдартай тамирчид) хэн япон хүн бэ гэх төсөөллийг өөрчилж байна.\n\nТүлхүүр үг: 多文化共生 (олон соёлт зэрэгцэн оршихуй), 差別 (ялгаварлал), ヘイトスピーチ (үзэн ядалтын үг хэллэг).",
      ),
      N("Mongolia, too, has many ethnic groups (Khalkh, Kazakh, Buryat, Dörvöd…). Comparing minority policies is a rich B2 discussion topic.", "Монголд ч олон ястан бий (халх, казах, буриад, дөрвөд…). Цөөнхийн бодлогыг харьцуулах нь B2-ын баялаг хэлэлцүүлгийн сэдэв."),
    ],
    [
      ["民族", "минзокү", "ethnic group", "үндэстэн, ястан"],
      ["先住民", "сэнжюүмин", "indigenous people", "уугуул иргэд"],
      ["差別", "сабэцү", "discrimination", "ялгаварлал"],
      ["多文化共生", "табүнка кёосэй", "multicultural coexistence", "олон соёлт зэрэгцэн оршихуй"],
      ["少数民族", "шёосүү минзокү", "ethnic minority", "цөөнх үндэстэн"],
      ["偏見", "хэнкэн", "prejudice", "өрөөсгөл үзэл"],
    ],
    [
      ["アイヌ民族は 北海道の 先住民です。", "аину минзокү ва хоккайдоо но сэнжюүмин дэсү.", "Айну үндэстэн бол Хоккайдогийн уугуул иргэд."],
      ["差別や 偏見を なくす 努力が 必要だ。", "сабэцү я хэнкэн о накүсү дориёкү га хицүёо да.", "Ялгаварлал, өрөөсгөл үзлийг арилгах хүчин чармайлт хэрэгтэй."],
      ["モンゴルには カザフ人などの 少数民族も いる。", "монгору ни ва казафүжин надо но шёосүү минзокү мо ирү.", "Монголд казах зэрэг цөөнх үндэстэн ч бий."],
    ],
    [
      ["The Ainu are…", "Айнучууд бол…", ["the indigenous people of Hokkaidō", "immigrants from Korea", "people from Okinawa", "a religious group"], 0],
      ["Okinawa was once…", "Окинава нэгэн цагт…", ["the Ryūkyū Kingdom", "part of China", "a US state", "uninhabited"], 0],
      ["差別 means…", "差別 гэдэг нь…", ["discrimination", "diversity", "equality", "tradition"], 0],
      ["単一民族 is described as…", "単一民族 нь… гэж тодорхойлогдсон", ["a myth", "a fact", "a law", "a festival"], 0],
    ],
  ),
];

export const japaneseB2Part3: Module[] = [
  mod(5, "discussion", bi("Discussion", "Хэлэлцүүлэг"), bi("Polite disagreement, hedging, a debate, interviews and storytelling.", "Эелдэг санал зөрөлт, болгоомжлол, мэтгэлцээн, ярилцлага, түүх өгүүлэх."), m5),
  mod(6, "society", bi("Japanese society", "Японы нийгэм"), bi("Overwork, gender and family, education, ageing and diversity.", "Хэт ачаалал, хүйс ба гэр бүл, боловсрол, хөгшрөлт, олон янз байдал."), m6),
];
