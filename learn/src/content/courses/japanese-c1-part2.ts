import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Advanced C1 (about JLPT N1), modules 3–4, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 3: Business at a senior level ───────────── */

const m3 = [
  L(
    "jc1-nemawashi-and-ringi",
    ["Decision-making: nemawashi and ringi", "Шийдвэр гаргах: нэмаваши ба рингий"],
    ["How Japanese organisations reach consensus.", "Японы байгууллага хэрхэн зөвшилцөлд хүрдэг вэ."],
    17,
    [
      T(
        "Consensus before the meeting",
        "Хурлаас өмнөх зөвшилцөл",
        "根回し (ねまわし, literally “digging around the roots” before moving a tree) means talking privately with each stakeholder before a formal meeting, so the meeting only confirms an agreement already reached. Surprising people with a new proposal in the meeting itself is seen as poor manners.\n\n稟議 (りんぎ) is the written approval process: a 稟議書 (proposal document) circulates through each level, and each manager stamps it with a 判子 / 印鑑. It's slow, but once approved, everyone is committed.\n\nPhrases: 事前に ご相談したい ことが ありまして (There's something I'd like to discuss in advance); 上に 通して おきます (I'll pass it up the line); 決裁 (final approval).",
        "根回し (ねまわし, шууд утгаараа модыг шилжүүлэхээс өмнө «үндсийг нь тойруулан ухах») нь албан хурлаас өмнө оролцогч бүртэй ганцаарчлан ярилцаж, хурлыг зөвхөн аль хэдийн хүрсэн тохиролцоог батлах болгохыг хэлнэ. Хурал дээр гэнэт шинэ санал гаргаж хүмүүсийг гайхшруулах нь муу ёс гэж тооцогддог.\n\n稟議 (りんぎ) бол бичгээр батлах үйл явц: 稟議書 (санал бичиг) түвшин бүрээр эргэлдэж, менежер бүр 判子 / 印鑑 (тамга)-аар тамгалдаг. Удаан ч батлагдсаны дараа бүгд үүрэг хүлээдэг.\n\nХэллэг: 事前に ご相談したい ことが ありまして (Урьдчилан зөвлөлдмөөр зүйл байна); 上に 通して おきます (Дээш дамжуулчихъя); 決裁 (эцсийн баталгаа).",
      ),
      N("Mongolian organisations often decide faster and more top-down. Knowing nemawashi helps Mongolian partners understand why Japanese answers take time.", "Монгол байгууллагууд ихэвчлэн илүү хурдан, дээрээс доош шийддэг. Нэмавашийг мэдэх нь монгол түншүүдэд японы хариу яагаад удаан байдгийг ойлгоход тусална."),
    ],
    [
      ["根回し", "нэмаваши", "groundwork, prior consultation", "урьдчилсан зөвшилцөл"],
      ["稟議書", "рингишё", "approval document", "батлуулах бичиг"],
      ["判子", "ханко", "personal seal", "тамга"],
      ["決裁", "кэссай", "final approval", "эцсийн баталгаа"],
      ["関係者", "канкэйша", "stakeholders", "холбогдох хүмүүс"],
      ["合意形成", "гоои кэйсэй", "consensus building", "зөвшилцөлд хүрэх"],
    ],
    [
      ["会議の 前に、部長に 根回しを して おいた。", "кайги но маэ ни, бүчёо ни нэмаваши о шитэ оита.", "Хурлын өмнө даргатай урьдчилан ярилцаж бэлдсэн."],
      ["稟議書が まだ 決裁されて いない。", "рингишё га мада кэссай сарэтэ инай.", "Батлуулах бичиг хараахан батлагдаагүй байна."],
      ["関係者の 合意形成には 時間が かかる。", "канкэйша но гоои кэйсэй ни ва жикан га какарү.", "Холбогдох хүмүүсийн зөвшилцөлд хүрэхэд цаг хугацаа шаардагдана."],
    ],
    [
      ["根回し means…", "根回し гэдэг нь…", ["consulting stakeholders before a meeting", "cutting costs", "firing staff", "gardening"], 0],
      ["A 稟議書 is approved with…", "稟議書-ийг… -аар баталдаг", ["each manager's seal", "a single e-mail", "a vote of all staff", "the customer's signature"], 0],
      ["Surprising people with a new proposal in a meeting is…", "Хурал дээр гэнэт шинэ санал гаргах нь…", ["seen as poor manners", "encouraged", "required", "normal"], 0],
      ["決裁 means…", "決裁 гэдэг нь…", ["final approval", "a contract", "a meeting", "a budget"], 0],
    ],
  ),
  L(
    "jc1-leadership-speech",
    ["Speaking as a leader", "Удирдагчийн хувиар үг хэлэх"],
    ["Addressing a team, motivating and announcing change.", "Багтаа хандах, урамшуулах, өөрчлөлт зарлах."],
    16,
    [
      T(
        "Leader's language",
        "Удирдагчийн хэл",
        "A Japanese leader often speaks with humility, crediting the team: 皆さんの おかげで… / 私の 力不足で… (due to my lack of ability…).\n• Vision: 我々が 目指すのは 〜で ある (What we aim for is…).\n• Change: 時代の 変化に 対応すべく、〜する ことと した (In order to respond to the changing times, we have decided to…). すべく = in order to (formal).\n• Appeal: 一丸と なって 取り組んで いきましょう (Let's work on this as one).\n• Thanks: 日頃の ご尽力に 心より 感謝 申し上げます (I sincerely thank you for your daily efforts).",
        "Японы удирдагч ихэвчлэн даруу ярьж, багаа магтдаг: 皆さんの おかげで… (Та бүхний ачаар…) / 私の 力不足で… (Миний чадвар дутсанаас…).\n• Алсын хараа: 我々が 目指すのは 〜で ある (Бидний зорьж буй зүйл бол …).\n• Өөрчлөлт: 時代の 変化に 対応すべく、〜する ことと した (Цаг үеийн өөрчлөлтөд нийцэхийн тулд … хийхээр шийдлээ). すべく = … -ын тулд (албан).\n• Уриалга: 一丸と なって 取り組んで いきましょう (Нэгэн сэтгэлээр хамтран ажиллацгаая).\n• Талархал: 日頃の ご尽力に 心より 感謝 申し上げます (Өдөр тутмын хичээл зүтгэлд чин сэтгэлээсээ талархал илэрхийлье).",
      ),
    ],
    [
      ["我々", "варэварэ", "we (formal)", "бид (албан)"],
      ["目指す", "мэзасү", "to aim for", "зорих"],
      ["〜すべく", "сүбэкү", "in order to (formal)", "… -ын тулд (албан)"],
      ["一丸", "ичиган", "as one, united", "нэгэн сэтгэлээр"],
      ["尽力", "жинриёкү", "effort, endeavour", "хичээл зүтгэл"],
      ["力不足", "чикара бүсокү", "lack of ability", "чадвар дутах"],
    ],
    [
      ["我々が 目指すのは、アジア一の 旅行会社で ある。", "варэварэ га мэзасү но ва, ажиа ичи но рёкоо гайша дэ арү.", "Бидний зорьж буй зүйл бол Азийн шилдэг аяллын компани."],
      ["新市場に 進出すべく、モンゴル支社を 設立した。", "шин шижёо ни шиншюцү сүбэкү, монгору шиша о сэцүрицү шита.", "Шинэ зах зээлд гарахын тулд Монгол дахь салбараа байгуулсан."],
      ["全社 一丸と なって 取り組みましょう。", "зэнша ичиган то наттэ торикүмимашёо.", "Бүх компани нэгэн сэтгэлээр хамтран ажиллацгаая."],
    ],
    [
      ["〜すべく means…", "〜すべく гэдэг нь…", ["in order to (formal)", "must not", "although", "as soon as"], 0],
      ["一丸と なって means…", "一丸と なって гэдэг нь…", ["united as one", "one by one", "alone", "in a circle"], 0],
      ["私の 力不足で… is a way of…", "私の 力不足で… нь… арга", ["humbly taking responsibility", "boasting", "blaming the team", "asking for money"], 0],
      ["尽力 means…", "尽力 гэдэг нь…", ["effort", "profit", "power", "rest"], 0],
    ],
  ),
  L(
    "jc1-press-conference",
    ["Apology press conferences", "Уучлалт гуйх хэвлэлийн бага хурал"],
    ["Analysing the language of public apologies.", "Олон нийтийн өмнө уучлалт гуйх хэлийг шинжлэх."],
    16,
    [
      T(
        "謝罪会見",
        "Уучлалт гуйх хэвлэлийн хурал",
        "When a Japanese company or public figure causes a scandal, a 謝罪会見 is held: executives stand, bow deeply for several seconds, and read carefully chosen phrases:\n• この たびは 多大なる ご迷惑と ご心配を おかけし、深く お詫び 申し上げます.\n• 事実関係を 調査中で ございます (We are investigating the facts).\n• 再発防止に 全力を 尽くして まいります.\n• 責任を 取って 辞任いたします (I will resign to take responsibility).\n\nCritics watch for vague phrases like 誤解を 招いたと すれば (if my words caused misunderstanding) — seen as not a real apology.",
        "Японы компани эсвэл олны танил хүн дуулиан тарьвал 謝罪会見 зохион байгуулдаг: удирдлага босож, хэдэн секунд гүн бөхийж, сайтар сонгосон хэллэгийг уншдаг:\n• この たびは 多大なる ご迷惑と ご心配を おかけし、深く お詫び 申し上げます (Энэ удаа асар их төвөг, санаа зоволт учруулсанд гүнээ хүлцэл өчье).\n• 事実関係を 調査中で ございます (Бодит байдлыг судалж байна).\n• 再発防止に 全力を 尽くして まいります (Давтагдахаас сэргийлэхэд бүх хүчээ дайчилна).\n• 責任を 取って 辞任いたします (Хариуцлага хүлээн огцорно).\n\nШүүмжлэгчид 誤解を 招いたと すれば (Хэрэв миний үг буруу ойлголт төрүүлсэн бол) гэх мэт бүрхэг хэллэгийг анзаардаг — жинхэнэ уучлал биш гэж үздэг.",
      ),
    ],
    [
      ["謝罪", "шязай", "apology", "уучлалт"],
      ["会見", "кайкэн", "press conference", "хэвлэлийн бага хурал"],
      ["多大", "тадай", "great, enormous", "асар их"],
      ["辞任", "житин", "resignation", "огцрох"],
      ["責任", "сэкинин", "responsibility", "хариуцлага"],
      ["誤解", "гокай", "misunderstanding", "буруу ойлголт"],
    ],
    [
      ["社長は 責任を 取って 辞任した。", "шячёо ва сэкинин о оттэ житин шита.", "Захирал хариуцлага хүлээн огцорсон."],
      ["事実関係を 調査中で ございます。", "жижицү канкэй о чёосачюү дэ гозаймасү.", "Бодит байдлыг судалж байна."],
      ["誤解を 招いたと すれば、お詫びします。", "гокай о манэйта то сүрэба, оваби шимасү.", "Хэрэв буруу ойлголт төрүүлсэн бол хүлцэл өчье."],
    ],
    [
      ["誤解を 招いたと すれば is criticised because…", "誤解を 招いたと すれば шүүмжлэгддэг, учир нь…", ["it isn't a real apology", "it's too polite", "it's in English", "it's too short"], 0],
      ["辞任 means…", "辞任 гэдэг нь…", ["resignation", "promotion", "investigation", "apology"], 0],
      ["At a 謝罪会見 executives usually…", "謝罪会見 дээр удирдлага ихэвчлэн…", ["bow deeply for several seconds", "sit and smile", "refuse to speak", "shake hands"], 0],
      ["再発防止 means…", "再発防止 гэдэг нь…", ["preventing recurrence", "responsibility", "compensation", "investigation"], 0],
    ],
  ),
  L(
    "jc1-economy",
    ["The Japanese economy", "Японы эдийн засаг"],
    ["From the bubble to the lost decades and beyond.", "Хөөсөөс «алдагдсан арван жилүүд» ба түүнээс цааш."],
    17,
    [
      T(
        "Economic history in brief",
        "Эдийн засгийн товч түүх",
        "• 高度経済成長 (1955–73): rapid growth, the shinkansen and the 1964 Tokyo Olympics.\n• バブル経済 (late 1980s): land and stock prices soared; the Imperial Palace grounds were said to be worth more than all of California.\n• バブル崩壊 (1991) → 失われた 30年 (the lost decades): deflation, low growth, 就職氷河期 (employment ice age) for young graduates.\n• アベノミクス (2013–): monetary easing, a weaker yen; recent years brought inflation and wage rises again.\n\nVocabulary: 景気 (economic conditions), 不況 / 好況 (recession / boom), 物価 (prices), 円高 / 円安, 金利 (interest rate), 株価 (share prices).",
        "• 高度経済成長 (1955–73): хурдацтай өсөлт, шинкансэн, 1964 оны Токиогийн олимп.\n• バブル経済 (1980-аад оны сүүл): газар, хувьцааны үнэ огцом өссөн; Эзэн хааны ордны талбай бүх Калифорниас илүү үнэтэй гэж ярьдаг байсан.\n• バブル崩壊 (1991) → 失われた 30年 (алдагдсан гучин жил): дефляц, бага өсөлт, залуу төгсөгчдөд 就職氷河期 (ажлын мөстлөгийн үе).\n• アベノミクス (2013–): мөнгөний зөөлрүүлэлт, иен сулрах; сүүлийн жилүүдэд инфляц, цалингийн өсөлт дахин гарсан.\n\nҮгсийн сан: 景気 (эдийн засгийн байдал), 不況 / 好況 (хямрал / өсөлт), 物価 (үнэ), 円高 / 円安 (иен чангарах / сулрах), 金利 (хүү), 株価 (хувьцааны үнэ).",
      ),
      N("Mongolia's economy depends heavily on mining (coal, copper — Oyu Tolgoi) and is sensitive to commodity prices; comparing it with Japan's export-manufacturing model is a good C1 essay topic.", "Монголын эдийн засаг уул уурхайгаас (нүүрс, зэс — Оюу толгой) ихээхэн хамааралтай, түүхий эдийн үнэд мэдрэмтгий; Японы экспортын үйлдвэрлэлийн загвартай харьцуулах нь C1-ийн эссэгийн сайн сэдэв."),
    ],
    [
      ["景気", "кэйки", "economic conditions", "эдийн засгийн байдал"],
      ["不況", "фүкёо", "recession", "хямрал"],
      ["物価", "бүкка", "prices", "үнэ"],
      ["崩壊", "хоокай", "collapse", "нуралт"],
      ["金利", "кинри", "interest rate", "хүү"],
      ["鉱業", "коогёо", "mining", "уул уурхай"],
    ],
    [
      ["バブル崩壊後、日本は 長い 不況に 苦しんだ。", "баббүрү хоокай го, нихон ва нагай фүкёо ни күрүшинда.", "Хөөс хагарсны дараа Япон удаан хугацааны хямралд нэрвэгдсэн."],
      ["最近、物価が 上がり 続けて いる。", "сайкин, бүкка га агари цүзүкэтэ ирү.", "Сүүлийн үед үнэ өссөөр байна."],
      ["モンゴル経済は 鉱業に 大きく 依存して いる。", "монгору кэйзай ва коогёо ни оокикү изон шитэ ирү.", "Монголын эдийн засаг уул уурхайгаас ихээхэн хамааралтай."],
    ],
    [
      ["The bubble burst in…", "Хөөс… онд хагарсан", ["1991", "1964", "2011", "1945"], 0],
      ["就職氷河期 refers to…", "就職氷河期 нь… -ыг хэлнэ", ["a period when graduates struggled to find jobs", "an ice age", "winter holidays", "a cold office"], 0],
      ["不況 means…", "不況 гэдэг нь…", ["recession", "boom", "inflation", "trade"], 0],
      ["Mongolia's economy depends heavily on…", "Монголын эдийн засаг… -аас ихээхэн хамааралтай", ["mining", "fishing", "car manufacturing", "rice"], 0],
    ],
  ),
  L(
    "jc1-cross-cultural-business",
    ["Japan–Mongolia business culture", "Япон-Монголын бизнесийн соёл"],
    ["Bridging differences as a bilingual professional.", "Хоёр хэлтэй мэргэжилтний хувиар ялгааг холбох."],
    15,
    [
      T(
        "Common friction points",
        "Түгээмэл үрэлтийн цэгүүд",
        "• Time: Japanese treat deadlines (納期) and punctuality as absolute; Mongolian business can be more flexible. → Confirm dates in writing and send progress reports.\n• Decisions: nemawashi and ringi make Japan slower; Mongolian partners may see this as lack of interest. → Explain the process.\n• Communication: Japanese indirect “no” vs Mongolian directness. → Read 検討します correctly; soften your own refusals.\n• Relationships: both cultures value personal trust — Japanese through repeated meetings and 接待 (business entertainment), Mongolians through hospitality and shared meals.\n\nAs a bilingual person you are not just a translator but a 橋渡し (bridge).",
        "• Цаг: японууд нийлүүлэх хугацаа (納期), цагтаа байхыг туйлын чухалд тооцдог; монгол бизнес илүү уян хатан байж болно. → Огноог бичгээр баталгаажуулж, явцын тайлан илгээ.\n• Шийдвэр: нэмаваши, рингийгээс болж Япон удаан; монгол түншүүд үүнийг сонирхолгүй байна гэж ойлгож болно. → Үйл явцыг тайлбарла.\n• Харилцаа: японы шууд бус «үгүй» ба монголын шулуун байдал. → 検討します-г зөв ойлго; өөрийн татгалзлаа зөөлрүүл.\n• Харилцаа холбоо: хоёр соёл хувийн итгэлцлийг эрхэмлэдэг — японууд давтан уулзалт, 接待 (бизнесийн хүлээн авалт)-аар, монголчууд зочломтгой байдал, хамтын зоогоор.\n\nХоёр хэлтэй хүний хувьд та зөвхөн орчуулагч бус 橋渡し (гүүр) юм.",
      ),
    ],
    [
      ["納期", "нооки", "delivery deadline", "нийлүүлэх хугацаа"],
      ["接待", "сэттай", "business entertainment", "бизнесийн хүлээн авалт"],
      ["橋渡し", "хашиваташи", "bridging, mediation", "гүүр болох, зуучлах"],
      ["信頼関係", "шинрай канкэй", "relationship of trust", "итгэлцэл"],
      ["文化摩擦", "бүнка масацү", "cultural friction", "соёлын үрэлт"],
      ["進捗", "шинчокү", "progress", "явц"],
    ],
    [
      ["納期は 必ず 守って ください。", "нооки ва канаразү мамоттэ күдасай.", "Нийлүүлэх хугацааг заавал баримтална уу."],
      ["週に 一度、進捗を 報告します。", "шюү ни ичидо, шинчокү о хоококү шимасү.", "Долоо хоногт нэг удаа явцаа тайлагнана."],
      ["両国の 橋渡しに なりたい。", "рёококү но хашиваташи ни наритай.", "Хоёр орны гүүр болохыг хүсэж байна."],
    ],
    [
      ["納期 is…", "納期 бол…", ["a delivery deadline", "a contract", "a payment", "a holiday"], 0],
      ["To bridge the time gap you should…", "Цагийн ялгааг холбохын тулд…", ["confirm dates in writing and report progress", "ignore deadlines", "always say yes", "avoid e-mail"], 0],
      ["接待 means…", "接待 гэдэг нь…", ["business entertainment", "a job interview", "a complaint", "a factory visit"], 0],
      ["橋渡し means…", "橋渡し гэдэг нь…", ["bridging / mediating", "building bridges physically", "crossing a river", "translation software"], 0],
    ],
  ),
];

/* ───────────── Module 4: Politics and law ───────────── */

const m4 = [
  L(
    "jc1-political-system",
    ["Japan's political system", "Японы улс төрийн тогтолцоо"],
    ["The Diet, the cabinet and the emperor.", "Парламент, засгийн газар, эзэн хаан."],
    17,
    [
      T(
        "How Japan is governed",
        "Япон хэрхэн засаглагддаг вэ",
        "Japan is a 立憲君主制 (constitutional monarchy) with a 議院内閣制 (parliamentary cabinet system).\n• 天皇 (the emperor) is the “symbol of the state and of the unity of the people” (象徴) with no political power.\n• 国会 (the Diet) has two houses: 衆議院 (House of Representatives, more powerful) and 参議院 (House of Councillors).\n• 内閣総理大臣 (prime minister) is chosen by the Diet and forms the 内閣 (cabinet).\n• 三権分立 (separation of powers): 立法 (legislative), 行政 (executive), 司法 (judicial).\n\nThe 自民党 (Liberal Democratic Party) has governed for most of the time since 1955.",
        "Япон бол 議院内閣制 (парламентын засгийн газрын тогтолцоо)-тай 立憲君主制 (үндсэн хуульт хаант засаг).\n• 天皇 (эзэн хаан) нь «төр, ард түмний эв нэгдлийн бэлгэдэл» (象徴) бөгөөд улс төрийн эрх мэдэлгүй.\n• 国会 (парламент) хоёр танхимтай: 衆議院 (Төлөөлөгчдийн танхим, илүү эрх мэдэлтэй), 参議院 (Зөвлөхүүдийн танхим).\n• 内閣総理大臣 (ерөнхий сайд)-ийг парламент сонгож, тэрээр 内閣 (засгийн газар)-ыг бүрдүүлдэг.\n• 三権分立 (эрх мэдлийн хуваарилалт): 立法 (хууль тогтоох), 行政 (гүйцэтгэх), 司法 (шүүх).\n\n自民党 (Либерал ардчилсан нам) 1955 оноос хойш ихэнх хугацаанд засаглаж ирсэн.",
      ),
      N("Mongolia has a semi-presidential parliamentary system: the 国家大会議 (State Great Khural) with 126 seats since 2024, a prime minister and a directly elected president.", "Монгол хагас ерөнхийлөгчийн парламентын тогтолцоотой: 2024 оноос 126 суудалтай 国家大会議 (Улсын Их Хурал), ерөнхий сайд, шууд сонгогддог ерөнхийлөгч."),
    ],
    [
      ["国会", "коккай", "the Diet (parliament)", "парламент"],
      ["衆議院", "шюүгиин", "House of Representatives", "Төлөөлөгчдийн танхим"],
      ["首相", "шюшёо", "prime minister", "ерөнхий сайд"],
      ["内閣", "найкакү", "cabinet", "засгийн газар"],
      ["三権分立", "санкэн бүнрицү", "separation of powers", "эрх мэдлийн хуваарилалт"],
      ["象徴", "шёочёо", "symbol", "бэлгэдэл"],
    ],
    [
      ["首相は 国会で 選ばれる。", "шюшёо ва коккай дэ эрабарэрү.", "Ерөнхий сайдыг парламент сонгодог."],
      ["天皇は 日本国の 象徴で ある。", "тэнноо ва нихонкокү но шёочёо дэ арү.", "Эзэн хаан бол Японы төрийн бэлгэдэл."],
      ["モンゴルの 国会は 国家大会議と 呼ばれる。", "монгору но коккай ва кокка дайкайги то ёбарэрү.", "Монголын парламентыг Улсын Их Хурал гэдэг."],
    ],
    [
      ["The Japanese emperor's role is…", "Японы эзэн хааны үүрэг…", ["a symbol with no political power", "head of government", "commander of the army", "chief judge"], 0],
      ["The more powerful house is…", "Илүү эрх мэдэлтэй танхим…", ["衆議院", "参議院", "内閣", "最高裁"], 0],
      ["三権分立 means…", "三権分立 гэдэг нь…", ["separation of powers", "three political parties", "three emperors", "a three-year term"], 0],
      ["The Japanese PM is chosen by…", "Японы ерөнхий сайдыг… сонгодог", ["the Diet", "a direct national vote", "the emperor", "the courts"], 0],
    ],
  ),
  L(
    "jc1-elections",
    ["Elections and political debate", "Сонгууль ба улс төрийн мэтгэлцээн"],
    ["Campaigns, voter turnout and political language.", "Сонгуулийн кампанит ажил, ирц, улс төрийн хэл."],
    16,
    [
      T(
        "Election vocabulary",
        "Сонгуулийн үгс",
        "選挙 (election), 投票 (voting), 投票率 (turnout — often around 50% in Japan, lower among the young), 候補者 (candidate), 公約 (campaign pledge), 与党 / 野党 (ruling / opposition parties), 当選 / 落選 (elected / defeated), 18歳選挙権 (voting age lowered to 18 in 2016).\n\nJapanese campaigns are famous for 選挙カー (cars with loudspeakers repeating the candidate's name) and candidates bowing at stations in the morning.\n\nPolitical language: 〜を 推進する (promote), 〜に 取り組む (tackle), 〜を 見直す (review), 前向きに 検討 (consider positively), 遺憾に 思う (regret — a famously vague diplomatic phrase).",
        "選挙 (сонгууль), 投票 (санал өгөх), 投票率 (ирц — Японд ихэвчлэн 50% орчим, залуучуудын дунд бага), 候補者 (нэр дэвшигч), 公約 (сонгуулийн амлалт), 与党 / 野党 (эрх баригч / сөрөг хүчний нам), 当選 / 落選 (сонгогдох / ялагдах), 18歳選挙権 (2016 онд сонгох насыг 18 болгосон).\n\nЯпоны сонгуулийн кампанит ажил 選挙カー (нэр дэвшигчийн нэрийг давтан чанга яригчаар хэлдэг машин), өглөө буудал дээр бөхийдөг нэр дэвшигчдээрээ алдартай.\n\nУлс төрийн хэл: 〜を 推進する (дэмжих), 〜に 取り組む (шийдвэрлэхээр ажиллах), 〜を 見直す (эргэн харах), 前向きに 検討 (эерэгээр авч үзэх), 遺憾に 思う (харамсаж байна — алдартай бүрхэг дипломат хэллэг).",
      ),
    ],
    [
      ["選挙", "сэнкё", "election", "сонгууль"],
      ["投票率", "тоохёорицү", "voter turnout", "сонгуулийн ирц"],
      ["候補者", "кохоша", "candidate", "нэр дэвшигч"],
      ["公約", "кооякү", "campaign pledge", "сонгуулийн амлалт"],
      ["与党 / 野党", "ётоо / ятоо", "ruling / opposition party", "эрх баригч / сөрөг хүчин"],
      ["遺憾", "икан", "regret (formal)", "харамсал (албан)"],
    ],
    [
      ["若者の 投票率が 低い ことが 問題に なって いる。", "вакамоно но тоохёорицү га хикүй кото га мондай ни наттэ ирү.", "Залуучуудын ирц бага байгаа нь асуудал болж байна."],
      ["候補者は 教育改革を 公約に 掲げた。", "кохоша ва кёоикү кайкакү о кооякү ни какагэта.", "Нэр дэвшигч боловсролын шинэчлэлийг амлалтдаа тусгасан."],
      ["政府は 今回の 事態を 遺憾に 思って いる。", "сэйфү ва конкай но житай о икан ни омоттэ ирү.", "Засгийн газар энэ удаагийн нөхцөл байдалд харамсаж байна."],
    ],
    [
      ["与党 is…", "与党 бол…", ["the ruling party", "the opposition", "a candidate", "a voter"], 0],
      ["The voting age in Japan since 2016 is…", "2016 оноос хойш Японд сонгох нас…", ["18", "20", "16", "21"], 0],
      ["遺憾に 思う is known as…", "遺憾に 思う нь… гэдгээрээ алдартай", ["a vague diplomatic expression of regret", "a strong apology", "a declaration of war", "a thank-you"], 0],
      ["公約 means…", "公約 гэдэг нь…", ["campaign pledge", "election result", "turnout", "party"], 0],
    ],
  ),
  L(
    "jc1-constitution",
    ["The constitution and Article 9", "Үндсэн хууль ба 9-р зүйл"],
    ["Peace, the Self-Defence Forces and the revision debate.", "Энх тайван, Өөрийгөө хамгаалах хүчин, нэмэлт өөрчлөлтийн маргаан."],
    17,
    [
      T(
        "日本国憲法",
        "Японы Үндсэн хууль",
        "The 日本国憲法 took effect in 1947 and has never been amended. Its three principles: 国民主権 (popular sovereignty), 基本的人権の 尊重 (respect for fundamental human rights) and 平和主義 (pacifism).\n\n第9条 (Article 9) renounces war and says land, sea and air forces will not be maintained. Yet Japan has the 自衛隊 (Self-Defence Forces), interpreted as the minimum needed for self-defence. 憲法改正 (constitutional revision) to clarify the SDF's status is one of Japan's longest-running political debates: supporters cite a changing security environment; opponents fear losing the peace principle.",
        "日本国憲法 1947 онд хүчин төгөлдөр болсон бөгөөд хэзээ ч өөрчлөгдөөгүй. Гурван зарчим: 国民主権 (ард түмний бүрэн эрх), 基本的人権の 尊重 (хүний үндсэн эрхийг хүндэтгэх), 平和主義 (энх тайвны үзэл).\n\n第9条 (9-р зүйл) дайнаас татгалзаж, хуурай газар, тэнгис, агаарын хүчин байлгахгүй гэж заасан. Гэвч Япон 自衛隊 (Өөрийгөө хамгаалах хүчин)-тэй бөгөөд үүнийг өөрийгөө хамгаалахад шаардлагатай хамгийн бага хүч гэж тайлбарладаг. Өөрийгөө хамгаалах хүчний статусыг тодорхой болгох 憲法改正 (үндсэн хуулийн нэмэлт өөрчлөлт) нь Японы хамгийн удаан үргэлжилж буй улс төрийн маргааны нэг: дэмжигчид аюулгүй байдлын өөрчлөгдөж буй орчинг иш татдаг; эсэргүүцэгчид энх тайвны зарчмаа алдахаас айдаг.",
      ),
      N("Mongolia's 1992 Constitution established democracy, and Mongolia declared itself a nuclear-weapon-free state, recognised by the UN — a pacifist commitment Japanese audiences find interesting.", "Монголын 1992 оны Үндсэн хууль ардчиллыг тогтоосон бөгөөд Монгол өөрийгөө цөмийн зэвсгээс ангид улс гэж тунхагласныг НҮБ хүлээн зөвшөөрсөн — японы үзэгчдэд сонирхолтой энх тайвны амлалт."),
    ],
    [
      ["憲法", "кэнпоо", "constitution", "үндсэн хууль"],
      ["第9条", "дай кюү жёо", "Article 9", "9-р зүйл"],
      ["自衛隊", "жиэйтай", "Self-Defence Forces", "Өөрийгөө хамгаалах хүчин"],
      ["平和主義", "хэйва шюги", "pacifism", "энх тайвны үзэл"],
      ["改正", "кайсэй", "amendment", "нэмэлт өөрчлөлт"],
      ["人権", "жинкэн", "human rights", "хүний эрх"],
    ],
    [
      ["日本国憲法は 一度も 改正されて いない。", "нихонкокү кэнпоо ва ичидо мо кайсэй сарэтэ инай.", "Японы Үндсэн хуульд нэг ч удаа нэмэлт өөрчлөлт ороогүй."],
      ["第9条を めぐって 議論が 続いて いる。", "дай кюү жёо о мэгүттэ гирон га цүзүитэ ирү.", "9-р зүйлийн талаар маргаан үргэлжилсээр байна."],
      ["モンゴルは 非核兵器地位を 宣言した。", "монгору ва хикакү хэйки чии о сэнгэн шита.", "Монгол цөмийн зэвсгээс ангид статусаа тунхагласан."],
    ],
    [
      ["The Japanese constitution took effect in…", "Японы Үндсэн хууль… онд хүчин төгөлдөр болсон", ["1947", "1889", "1964", "1992"], 0],
      ["Article 9 concerns…", "9-р зүйл… -ын тухай", ["renouncing war", "the emperor's role", "elections", "taxes"], 0],
      ["自衛隊 is…", "自衛隊 бол…", ["the Self-Defence Forces", "the police", "the coast guard only", "a US base"], 0],
      ["〜を めぐって means…", "〜を めぐって гэдэг нь…", ["concerning / over (a dispute)", "around a circle", "instead of", "after"], 0],
    ],
  ),
  L(
    "jc1-courts-and-law",
    ["Courts and legal language", "Шүүх ба хуулийн хэл"],
    ["Lay judges, trials and reading legal text.", "Шүүгч иргэд, шүүх хурал, хуулийн бичиг унших."],
    16,
    [
      T(
        "The judicial system",
        "Шүүхийн тогтолцоо",
        "Courts: 最高裁判所 (Supreme Court), 高等裁判所 (High Court), 地方裁判所 (District Court), 家庭裁判所 (Family Court). Since 2009, the 裁判員制度 (lay judge system) lets citizens join professional judges in serious criminal trials.\n\nKey words: 被告人 (defendant), 原告 (plaintiff), 検察官 (prosecutor), 弁護士 (lawyer), 判決 (verdict), 有罪 / 無罪 (guilty / not guilty), 控訴 (appeal), 民事 / 刑事 (civil / criminal).\n\nLegal Japanese uses fixed forms: 〜ものと する (shall), 〜に 該当する (falls under), 〜を 除く (excluding), 及び (and), 又は (or), 若しくは (or — lower level).",
        "Шүүх: 最高裁判所 (Дээд шүүх), 高等裁判所 (Давж заалдах шүүх), 地方裁判所 (Дүүргийн шүүх), 家庭裁判所 (Гэр бүлийн шүүх). 2009 оноос 裁判員制度 (шүүгч иргэдийн тогтолцоо) нь иргэдийг хүнд гэмт хэргийн шүүх хуралд мэргэжлийн шүүгчидтэй хамт оролцуулдаг.\n\nТүлхүүр үгс: 被告人 (шүүгдэгч), 原告 (нэхэмжлэгч), 検察官 (прокурор), 弁護士 (өмгөөлөгч), 判決 (шийдвэр), 有罪 / 無罪 (гэм буруутай / гэм буруугүй), 控訴 (давж заалдах), 民事 / 刑事 (иргэний / эрүүгийн).\n\nХуулийн япон хэл тогтсон хэлбэр хэрэглэдэг: 〜ものと する (… байна), 〜に 該当する (… -д хамаарна), 〜を 除く (… -аас бусад), 及び (болон), 又は (эсвэл), 若しくは (эсвэл — доод түвшинд).",
      ),
    ],
    [
      ["裁判所", "сайбаншё", "court", "шүүх"],
      ["裁判員", "сайбан'ин", "lay judge", "шүүгч иргэн"],
      ["被告人", "хикокүнин", "defendant", "шүүгдэгч"],
      ["弁護士", "бэнгоши", "lawyer", "өмгөөлөгч"],
      ["判決", "ханкэцү", "verdict, judgement", "шийдвэр"],
      ["該当する", "гайтоо сүрү", "to fall under, apply", "хамаарах"],
    ],
    [
      ["裁判所は 被告人に 無罪の 判決を 言い渡した。", "сайбаншё ва хикокүнин ни мүзай но ханкэцү о иивашита.", "Шүүх шүүгдэгчийг гэм буруугүй гэж шийдвэрлэсэн."],
      ["本規則は 学生及び 教職員に 適用する ものと する。", "хон кисокү ва гакүсэй оёби кёошёкүин ни тэкиёо сүрү моно то сүрү.", "Энэ журмыг оюутан болон багш ажилтанд хэрэглэнэ."],
      ["次の いずれかに 該当する 場合は 対象外と する。", "цүги но изүрэ ка ни гайтоо сүрү баай ва тайшёогай то сүрү.", "Дараах аль нэгэнд хамаарах тохиолдолд хамрахгүй."],
    ],
    [
      ["裁判員制度 lets…", "裁判員制度…", ["citizens join judges in serious trials", "lawyers become judges", "the emperor judge cases", "police decide verdicts"], 0],
      ["被告人 is…", "被告人 бол…", ["the defendant", "the judge", "the prosecutor", "the witness"], 0],
      ["及び means…", "及び гэдэг нь…", ["and", "or", "except", "if"], 0],
      ["控訴 means…", "控訴 гэдэг нь…", ["an appeal", "a verdict", "an arrest", "a fine"], 0],
    ],
  ),
  L(
    "jc1-diplomacy",
    ["Diplomacy and international relations", "Дипломат ба олон улсын харилцаа"],
    ["Japan in Asia and Mongolia's “third neighbour”.", "Ази дахь Япон ба Монголын «гуравдагч хөрш»."],
    16,
    [
      T(
        "Japan's place in the world",
        "Дэлхий дахь Японы байр суурь",
        "Japan's foreign policy rests on the 日米同盟 (Japan–US alliance), membership of the G7 and close economic ties across Asia. Sensitive issues include 領土問題 (territorial disputes) and 歴史認識 (views of history) with neighbours.\n\nMongolia's 第三の 隣国政策 (third-neighbour policy) seeks partners beyond Russia and China — Japan is one of the most important. Japan was Mongolia's largest bilateral aid donor (ODA) for many years, and the two countries describe their ties as a 戦略的パートナーシップ (strategic partnership).\n\nDiplomatic phrasing: 〜に 向けて 協力する (cooperate towards), 〜を 確認した (confirmed), 意見交換を 行った (exchanged views — often means no agreement).",
        "Японы гадаад бодлого 日米同盟 (Япон-АНУ-ын холбоо), G7-ийн гишүүнчлэл, Ази даяарх эдийн засгийн нягт холбоонд тулгуурладаг. Хөршүүдтэйгээ 領土問題 (нутаг дэвсгэрийн маргаан), 歴史認識 (түүхийн үзэл) зэрэг эмзэг асуудалтай.\n\nМонголын 第三の 隣国政策 (гуравдагч хөршийн бодлого) нь Орос, Хятадаас гадна түнш хайдаг — Япон хамгийн чухлын нэг. Япон олон жил Монголд хоёр талын тусламж (ODA) үзүүлэгч хамгийн том орон байсан бөгөөд хоёр улс харилцаагаа 戦略的パートナーシップ (стратегийн түншлэл) гэж тодорхойлдог.\n\nДипломат хэллэг: 〜に 向けて 協力する (… -ын төлөө хамтран ажиллах), 〜を 確認した (баталгаажуулсан), 意見交換を 行った (санал солилцсон — ихэвчлэн тохиролцоонд хүрээгүй гэсэн үг).",
      ),
    ],
    [
      ["外交", "гайкоо", "diplomacy", "дипломат харилцаа"],
      ["同盟", "доомэй", "alliance", "холбоо, эвсэл"],
      ["隣国", "ринкокү", "neighbouring country", "хөрш орон"],
      ["領土", "рёодо", "territory", "нутаг дэвсгэр"],
      ["首脳会談", "шюноо кайдан", "summit meeting", "дээд хэмжээний уулзалт"],
      ["意見交換", "икэн коокан", "exchange of views", "санал солилцоо"],
    ],
    [
      ["モンゴルは 「第三の 隣国」と して 日本を 重視して いる。", "монгору ва дай сан но ринкокү то шитэ нихон о жюүши шитэ ирү.", "Монгол Японыг «гуравдагч хөрш» хэмээн чухалчилдаг."],
      ["両首脳は 経済協力の 強化を 確認した。", "рёо шюноо ва кэйзай кёорёкү но кёока о какүнин шита.", "Хоёр удирдагч эдийн засгийн хамтын ажиллагааг бэхжүүлэхийг баталгаажуулав."],
      ["地域の 安全保障に ついて 意見交換を 行った。", "чиики но анзэн хошёо ни цүитэ икэн коокан о оконатта.", "Бүс нутгийн аюулгүй байдлын талаар санал солилцов."],
    ],
    [
      ["Mongolia's third-neighbour policy seeks partners beyond…", "Монголын гуравдагч хөршийн бодлого… -аас гадна түнш хайдаг", ["Russia and China", "Japan and Korea", "the US and EU", "Kazakhstan"], 0],
      ["意見交換を 行った often implies…", "意見交換を 行った нь ихэвчлэн…", ["no agreement was reached", "a treaty was signed", "war was declared", "full agreement"], 0],
      ["同盟 means…", "同盟 гэдэг нь…", ["alliance", "territory", "summit", "embassy"], 0],
      ["首脳会談 is…", "首脳会談 бол…", ["a summit meeting", "a press conference", "an election", "a trade fair"], 0],
    ],
  ),
];

export const japaneseC1Part2: Module[] = [
  mod(3, "senior-business", bi("Business at a senior level", "Дээд түвшний бизнес"), bi("Nemawashi and ringi, leadership speeches, public apologies, the economy and cross-cultural business.", "Нэмаваши ба рингий, удирдагчийн үг, олон нийтийн өмнөх уучлал, эдийн засаг, соёл хоорондын бизнес."), m3),
  mod(4, "politics-and-law", bi("Politics and law", "Улс төр ба хууль"), bi("The political system, elections, the constitution, courts and diplomacy.", "Улс төрийн тогтолцоо, сонгууль, үндсэн хууль, шүүх, дипломат харилцаа."), m4),
];
