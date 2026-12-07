import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* English — C1 (Advanced), for Mongolian speakers. Modules 4–5. DRAFT, to be checked by an English teacher. */

/* ───────────── Module 4: Health and society ───────────── */

const m4 = [
  L(
    "c1-public-health-vocabulary",
    ["Public health and well-being", "Нийгмийн эрүүл мэнд ба сайн сайхан байдал"],
    ["Discuss health at the level of society: prevention, lifestyle, health systems and inequality.", "Эрүүл мэндийг нийгмийн түвшинд ярилцах: урьдчилан сэргийлэлт, амьдралын хэв маяг, эрүүл мэндийн тогтолцоо, тэгш бус байдал."],
    25,
    [
      T(
        "Health beyond the individual",
        "Хувь хүнээс цаашх эрүүл мэнд",
        "Public health looks at the health of whole populations. Key ideas: life expectancy (how long people live on average), infant mortality (deaths of babies), prevalence (how common a condition is), an outbreak (a sudden start of disease), an epidemic (a disease spreading widely in one area) and a pandemic (worldwide). Chronic diseases (heart disease, diabetes) last a long time; acute illnesses (flu) are sudden and short.\n\nPrevention is better than cure: preventive measures include vaccination, screening (testing people for a disease before symptoms appear), and campaigns against risk factors such as smoking, a sedentary lifestyle (sitting most of the day) and air pollution, a serious issue in Ulaanbaatar in winter.",
        "Нийгмийн эрүүл мэнд бүхэл хүн амын эрүүл мэндийг авч үздэг. Гол ойлголтууд: life expectancy (дундаж наслалт), infant mortality (нялхсын эндэгдэл), prevalence (өвчний тархалт), outbreak (өвчний гэнэтийн дэгдэлт), epidemic (нэг бүсэд өргөн тархсан тахал), pandemic (дэлхий даяарх тахал). Chronic (архаг) өвчин (зүрх, чихрийн шижин) удаан үргэлжилдэг; acute (цочмог) өвчин (томуу) гэнэт, богино хугацаанд.\n\nУрьдчилан сэргийлэх нь эмчлэхээс дээр: урьдчилан сэргийлэх арга хэмжээнд вакцинжуулалт, screening (шинж тэмдэг илрэхээс өмнө илрүүлэх шинжилгээ), тамхи, sedentary lifestyle (өдрийн ихэнхийг суугаад өнгөрөөх хэв маяг), агаарын бохирдол (Улаанбаатарт өвлийн улиралд ноцтой асуудал) зэрэг эрсдэлт хүчин зүйлийн эсрэг кампанит ажил багтана.",
      ),
      T(
        "Health and inequality",
        "Эрүүл мэнд ба тэгш бус байдал",
        "Health is closely linked to income, education and place. People in deprived areas tend to have a lower life expectancy; rural communities may have limited access to healthcare. Discussions often mention the burden on the health system (the pressure of demand), waiting lists, underfunding, and the shortage of doctors and nurses.\n\nUseful phrases for discussion: to place a strain on, to address the root causes, to take a holistic approach (considering the whole person and their situation), to raise awareness of, to have a knock-on effect (an indirect result).",
        "Эрүүл мэнд орлого, боловсрол, амьдарч буй газартай нягт холбоотой. Хомсдолтой бүс нутгийн хүмүүсийн дундаж наслалт ихэвчлэн бага; хөдөөгийн иргэдэд эмнэлгийн тусламж хүртэх боломж хязгаарлагдмал байж болно. Хэлэлцүүлэгт эрүүл мэндийн тогтолцооны burden (ачаалал), waiting lists (хүлээлгийн жагсаалт), underfunding (санхүүжилтийн дутагдал), эмч, сувилагчийн хомсдол зэрэг ихэвчлэн дурдагддаг.\n\nХэлэлцүүлэгт хэрэгтэй хэллэг: place a strain on (ачаалал үүсгэх), address the root causes (үндсэн шалтгааныг шийдэх), take a holistic approach (хүнийг бүхэлд нь, нөхцөл байдлыг нь харгалзах), raise awareness of (мэдлэг, ойлголтыг нэмэгдүүлэх), have a knock-on effect (шууд бус үр дагавартай байх).",
      ),
    ],
    [
      ["life expectancy", "лайф икспэктэнси", "the average number of years people live", "дундаж наслалт"],
      ["prevalence", "прэвэлэнс", "how common something is", "тархалт"],
      ["chronic", "кроник", "lasting a long time", "архаг"],
      ["screening", "скрийнинг", "testing people for a disease before symptoms", "илрүүлэг шинжилгээ"],
      ["sedentary", "сэдэнтэри", "involving a lot of sitting", "хөдөлгөөн багатай, суурин"],
      ["strain", "стрэйн", "pressure that makes something difficult", "ачаалал, дарамт"],
      ["holistic", "хоулистик", "considering the whole of something", "цогц, бүхэлд нь"],
      ["knock-on effect", "нок-он ифэкт", "an indirect result of something", "шууд бус үр дагавар"],
    ],
    [
      ["Life expectancy in Mongolia has risen considerably since 1990.", "лайф икспэктэнси ин монголиэ хэз ризн кэнсидэрэбли синс найнтийн найнти", "1990 оноос хойш Монголын дундаж наслалт нэлээд өссөн."],
      ["Winter air pollution places a huge strain on hospitals.", "уинтэр эр пэлүүшн плэйсиз э хьюж стрэйн он хоспитлз", "Өвлийн агаарын бохирдол эмнэлгүүдэд асар их ачаалал үүсгэдэг."],
      ["Free screening could detect the disease much earlier.", "фрий скрийнинг куд дитэкт зэ дизийз мач ёрлиэр", "Үнэгүй илрүүлэг шинжилгээ өвчнийг хамаагүй эрт илрүүлж чадна."],
      ["Closing rural clinics had a knock-on effect on city hospitals.", "клоузинг рурэл клиникс хэд э нок-он ифэкт он сити хоспитлз", "Хөдөөгийн эмнэлгүүдийг хаасан нь хотын эмнэлгүүдэд шууд бус нөлөө үзүүлсэн."],
    ],
    [
      ["A disease that spreads worldwide is a…", "Дэлхий даяар тархсан өвчнийг юу гэх вэ?", ["outbreak", "pandemic", "chronic illness", "screening"], 1],
      ["'Sedentary lifestyle' means…", "'Sedentary lifestyle' гэдэг нь…", ["a life with a lot of sitting", "a healthy diet", "a rural lifestyle", "frequent travel"], 0],
      ["Which phrase means 'considering the whole person and situation'?", "Аль хэллэг 'хүнийг бүхэлд нь, нөхцөл байдлыг нь харгалзах' гэсэн утгатай вэ?", ["a knock-on effect", "a waiting list", "a holistic approach", "an acute illness"], 2],
      ["Diabetes is usually described as…", "Чихрийн шижинг ихэвчлэн юу гэж тодорхойлдог вэ?", ["acute", "an outbreak", "infectious", "chronic"], 3],
    ],
  ),
  L(
    "c1-advanced-relative-clauses",
    ["Advanced relative clauses", "Ахисан түвшний харьцангуй өгүүлбэр"],
    ["Use whom, whose, preposition + which, whereby and quantifier + of which to connect ideas elegantly.", "Whom, whose, угтвар үг + which, whereby, тоо хэмжээ + of which ашиглан санааг гоё холбох."],
    25,
    [
      T(
        "Formal relative structures",
        "Албан харьцангуй бүтэц",
        "In formal English, a preposition often comes before which or whom: the policy to which I referred (informal: the policy I referred to); the doctor with whom I spoke (informal: the doctor I spoke with). Never use that after a preposition: the house in which she was born, not in that.\n\nwhose shows possession, for people and things: a patient whose condition improved; a country whose economy depends on mining.\n\nwhereby means 'by which / through which' and is common for systems: a scheme whereby patients can book online.",
        "Албан англид угтвар үг ихэвчлэн which эсвэл whom-ийн өмнө ирдэг: the policy to which I referred (албан бус: the policy I referred to); the doctor with whom I spoke (албан бус: the doctor I spoke with). Угтвар үгийн дараа that хэзээ ч бүү хэрэглэ: the house in which she was born гэ, in that гэж болохгүй.\n\nwhose нь хүн, юманд хамаарлыг илэрхийлнэ: a patient whose condition improved (биеийн байдал нь сайжирсан өвчтөн); a country whose economy depends on mining (эдийн засаг нь уул уурхайгаас хамаардаг улс).\n\nwhereby нь 'үүгээр / үүний тусламжтайгаар' гэсэн утгатай бөгөөд тогтолцоог тайлбарлахад түгээмэл: a scheme whereby patients can book online (өвчтөнүүд цахимаар цаг захиалах боломжтой тогтолцоо).",
      ),
      T(
        "Quantifiers and whole-clause reference",
        "Тоо хэмжээ ба бүхэл өгүүлбэрийг заах",
        "Quantifier + of + whom/which: The study included 500 adults, most of whom were over sixty. She wrote three novels, none of which was translated. Others: all of, some of, many of, half of, neither of, both of, the majority of, a few of.\n\nwhich can refer to a whole clause, after a comma: The clinic closed early, which annoyed many patients. Also: as a result of which, by which time, in which case: The test may be positive, in which case further checks will be needed.\n\nThese are non-defining clauses (extra information), so they need commas.",
        "Тоо хэмжээ + of + whom/which: The study included 500 adults, most of whom were over sixty. (Судалгаанд 500 насанд хүрэгч хамрагдсан бөгөөд тэдний ихэнх нь жаран наснаас дээш байв.) She wrote three novels, none of which was translated. (Тэр гурван роман бичсэн, нэг нь ч орчуулагдаагүй.) Бусад: all of, some of, many of, half of, neither of, both of, the majority of, a few of.\n\nwhich нь таслалын дараа бүхэл өгүүлбэрийг заадаг: The clinic closed early, which annoyed many patients. (Эмнэлэг эрт хаагдсан нь олон өвчтөнийг бухимдуулсан.) Мөн: as a result of which, by which time, in which case: The test may be positive, in which case further checks will be needed. (Шинжилгээ эерэг гарч магадгүй, тэр тохиолдолд нэмэлт шинжилгээ шаардлагатай.)\n\nЭдгээр нь тодорхойлох бус өгүүлбэр (нэмэлт мэдээлэл) тул таслал шаардана.",
      ),
      N("Whom is used only for objects: 'the man whom I met' (I met him). For subjects use who: 'the man who met me'. In speech, most people simply say 'the man I met'.", "Whom-ийг зөвхөн тусагдахуунд хэрэглэнэ: 'the man whom I met' (I met him). Өгүүлэгдэхүүнд who: 'the man who met me'. Ярианд ихэнх хүн зүгээр л 'the man I met' гэдэг."),
    ],
    [
      ["whereby", "уэрбай", "by which; through which", "үүгээр, үүний тусламжтайгаар"],
      ["refer to", "рифёр ту", "to mention", "дурдах, иш татах"],
      ["condition", "кэндишн", "the state of someone's health", "биеийн байдал"],
      ["scheme", "скийм", "an official plan or system", "хөтөлбөр, тогтолцоо"],
      ["participant", "партисипэнт", "a person who takes part", "оролцогч"],
      ["further", "фёрзэр", "more; additional", "нэмэлт, цаашдын"],
    ],
    [
      ["The nurse to whom I spoke was very helpful.", "зэ нёрс ту хүүм ай споук уоз вэри хэлпфул", "Миний ярьсан сувилагч маш их тусалсан."],
      ["They introduced a system whereby families pay according to income.", "зэй интрэдьюст э систэм уэрбай фэмилиз пэй экординг ту инкам", "Тэд гэр бүлүүд орлогынхоо хэмжээгээр төлөх тогтолцоог нэвтрүүлсэн."],
      ["Forty people applied, half of whom had no experience.", "форти пийпл эплайд, хаф ов хүүм хэд ноу икспиэриэнс", "Дөчин хүн өргөдөл гаргасны тал нь туршлагагүй байв."],
      ["The vaccine may cause a mild fever, in which case you should rest.", "зэ вэксийн мэй коз э майлд фийвэр, ин уич кэйс ю шуд рэст", "Вакцин бага зэргийн халууралт үүсгэж болох бөгөөд тэр тохиолдолд амар."],
    ],
    [
      ["Choose the correct formal sentence.", "Зөв албан өгүүлбэрийг сонго.", ["The topic about that we talked is important.", "The topic about which we talked is important.", "The topic about who we talked is important.", "The topic which about we talked is important."], 1],
      ["Complete: 'I have two brothers, both of ___ are doctors.'", "Нөхөж бич: 'I have two brothers, both of ___ are doctors.'", ["who", "them", "whom", "which"], 2],
      ["'The flight was delayed, which meant we missed the meeting.' What does 'which' refer to?", "'The flight was delayed, which meant we missed the meeting.' Энд 'which' юуг заасан бэ?", ["the whole fact that the flight was delayed", "the meeting", "the flight only", "we"], 0],
      ["'Whereby' is closest in meaning to…", "'Whereby' утгаараа юутай хамгийн ойр вэ?", ["whereas", "wherever", "however", "by which"], 3],
    ],
  ),
  L(
    "c1-participle-clauses",
    ["Participle clauses", "Үйлт нэрийн хэллэг"],
    ["Make your writing tighter with clauses beginning with -ing, -ed and having + past participle.", "-ing, -ed, having + past participle-аар эхэлсэн хэллэгээр бичвэрээ илүү нягт болгох."],
    25,
    [
      T(
        "Three types",
        "Гурван төрөл",
        "Participle clauses replace a subject + verb, usually when the subject is the same as in the main clause.\n-ing (active, same time or reason): Feeling unwell, she left early. (= Because she felt unwell…) Walking home, I saw an accident. (= While I was walking…)\n-ed (passive): Built in 1586, Erdene Zuu is Mongolia's oldest surviving monastery. (= It was built…) Asked about the delay, the minister refused to comment.\nhaving + past participle (an earlier action): Having finished the report, he went home. (= After he had finished…) Having been warned, they took precautions.",
        "Үйлт нэрийн хэллэг нь өгүүлэгдэхүүн + үйл үгийг орлодог, ихэвчлэн өгүүлэгдэхүүн нь гол өгүүлбэрийнхтэй ижил үед.\n-ing (идэвхтэй, ижил цаг эсвэл шалтгаан): Feeling unwell, she left early. (= Бие нь муу байсан тул тэр эрт явсан.) Walking home, I saw an accident. (= Гэр лүүгээ алхаж явахдаа би осол харсан.)\n-ed (идэвхгүй): Built in 1586, Erdene Zuu is Mongolia's oldest surviving monastery. (= 1586 онд баригдсан Эрдэнэ Зуу бол Монголын хадгалагдан үлдсэн хамгийн эртний хийд.) Asked about the delay, the minister refused to comment.\nhaving + past participle (өмнөх үйлдэл): Having finished the report, he went home. (= Тайлангаа дуусгасны дараа тэр гэртээ харьсан.) Having been warned, they took precautions.",
      ),
      T(
        "The dangling participle",
        "Унжсан үйлт нэр",
        "The subject of the participle must be the subject of the main clause. Otherwise the sentence becomes illogical or funny: Walking into the room, the lights went on automatically. (The lights were not walking!) Correct: Walking into the room, I noticed the lights went on automatically. / As I walked into the room, the lights went on.\n\nParticiple clauses can also follow nouns, like shortened relative clauses: Patients waiting more than an hour will be compensated (= who are waiting). The money raised will go to charity (= which has been raised).\n\nConjunction + participle is also possible: Before leaving, check the windows. When asked, she denied everything. Since arriving in London, he has changed.",
        "Үйлт нэрийн өгүүлэгдэхүүн гол өгүүлбэрийн өгүүлэгдэхүүнтэй ижил байх ёстой. Эс бөгөөс өгүүлбэр логикгүй эсвэл инээдтэй болно: Walking into the room, the lights went on automatically. (Гэрэл алхаагүй шүү дээ!) Зөв: Walking into the room, I noticed the lights went on automatically. / As I walked into the room, the lights went on.\n\nҮйлт нэрийн хэллэг нэр үгийн араас товчилсон харьцангуй өгүүлбэр мэт ирж болно: Patients waiting more than an hour will be compensated (= who are waiting = нэг цагаас илүү хүлээсэн өвчтөнүүдэд нөхөн олговор олгоно). The money raised will go to charity (= which has been raised = цуглуулсан мөнгийг буяны ажилд зарцуулна).\n\nХолбоос + үйлт нэр ч бас болно: Before leaving, check the windows. When asked, she denied everything. Since arriving in London, he has changed.",
      ),
    ],
    [
      ["unwell", "анвэл", "ill", "бие муутай"],
      ["surviving", "сёвайвинг", "still existing", "хадгалагдан үлдсэн"],
      ["comment", "комэнт", "to give an opinion", "тайлбар өгөх"],
      ["dangling", "дэнглинг", "hanging loosely; (grammar) not connected correctly", "унжсан, буруу холбогдсон"],
      ["compensate", "компэнсэйт", "to pay someone for loss or trouble", "нөхөн олгох"],
      ["raise money", "рэйз мани", "to collect money for a purpose", "мөнгө цуглуулах"],
      ["deny", "динай", "to say something is not true", "үгүйсгэх"],
    ],
    [
      ["Having lived abroad for ten years, she found Ulaanbaatar very different.", "хэвинг ливд эброод фор тэн йиэз, ши фаунд улаанбаатар вэри дифрэнт", "Гадаадад арван жил амьдарсан тул тэр Улаанбаатарыг их өөр болсон гэж үзэв."],
      ["Written in the 13th century, the Secret History is a unique source.", "ритн ин зэ сёртийнс сэнчэри, зэ сийкрит хистэри из э юнийк сорс", "13-р зуунд бичигдсэн Нууц товчоо бол давтагдашгүй сурвалж."],
      ["Not knowing the way, we asked a herder for directions.", "нот ноуинг зэ уэй, уи аскт э хёрдэр фор дайрэкшнз", "Зам мэдэхгүй байсан тул бид малчнаас зам асуусан."],
      ["Anyone wishing to attend must register by Friday.", "эниуан уишинг ту этэнд маст рэжистэр бай фрайдэй", "Оролцохыг хүссэн хэн ч Баасан гараг гэхэд бүртгүүлэх ёстой."],
    ],
    [
      ["Choose the correct participle clause: 'Because he had lost his keys, he couldn't get in.'", "Зөв хэллэгийг сонго: 'Because he had lost his keys, he couldn't get in.'", ["Losing his keys, he had couldn't get in.", "Lost his keys, he couldn't get in.", "Having lost his keys, he couldn't get in.", "Having losing his keys, he couldn't get in."], 2],
      ["Which sentence contains a dangling participle?", "Аль өгүүлбэрт унжсан үйлт нэр байна вэ?", ["Arriving late, I missed the start.", "Having eaten, we left.", "Opened in 2020, the museum is popular.", "Driving to work, the sun was in my eyes."], 3],
      ["'Built in 1586, Erdene Zuu…' uses a(n)… participle.", "'Built in 1586, Erdene Zuu…' нь… үйлт нэр хэрэглэсэн.", ["passive (-ed)", "active (-ing)", "perfect active", "future"], 0],
      ["'The money raised will go to charity' means the money…", "'The money raised will go to charity' гэдэг нь мөнгө…", ["is raising itself", "that has been collected", "is rising in value", "will be raised later"], 1],
    ],
  ),
  L(
    "c1-cause-effect-risk",
    ["Cause, effect and risk", "Шалтгаан, үр дагавар, эрсдэл"],
    ["Express cause and effect with precision and talk about risk responsibly.", "Шалтгаан, үр дагаврыг нарийн илэрхийлж, эрсдэлийн тухай хариуцлагатай ярих."],
    25,
    [
      T(
        "A range of cause-and-effect language",
        "Шалтгаан, үр дагаврын олон хэлбэр",
        "Verbs (cause → effect): cause, lead to, result in, give rise to, bring about, trigger (start suddenly), contribute to (be one of several causes), fuel (make stronger).\nVerbs (effect → cause): result from, stem from, arise from, be attributed to, be due to.\nNouns and linkers: as a consequence of, owing to, on account of, the main factor behind, consequently, hence, thereby.\n\nCompare: Smoking contributes to heart disease (one cause among several). Smoking causes lung cancer (direct cause). Many health problems stem from poverty. The outbreak was attributed to contaminated water.",
        "Үйл үг (шалтгаан → үр дагавар): cause, lead to, result in, give rise to, bring about, trigger (гэнэт эхлүүлэх), contribute to (олон шалтгааны нэг болох), fuel (хүчжүүлэх).\nҮйл үг (үр дагавар → шалтгаан): result from, stem from, arise from, be attributed to, be due to.\nНэр үг ба холбоос: as a consequence of, owing to, on account of, the main factor behind, consequently, hence, thereby.\n\nХарьцуул: Smoking contributes to heart disease (олон шалтгааны нэг). Smoking causes lung cancer (шууд шалтгаан). Many health problems stem from poverty (Олон эрүүл мэндийн асуудал ядуурлаас үүдэлтэй). The outbreak was attributed to contaminated water (Дэгдэлтийг бохирдсон устай холбон тайлбарласан).",
      ),
      T(
        "Talking about risk",
        "Эрсдэлийн тухай ярих",
        "Risk language must be careful: overstating a danger causes panic; understating it causes harm. Useful forms: X increases / reduces the risk of Y; people who… are twice as likely to…; X is a risk factor for Y; there is a small but significant risk; the risk is negligible (so small it doesn't matter).\n\nRelative vs absolute risk: if a risk rises from 1 in 10,000 to 2 in 10,000, the relative risk has doubled (a frightening headline), but the absolute risk is still tiny. Good communicators give both: This doubles the risk, but it remains very low, about two in ten thousand.",
        "Эрсдэлийн хэл болгоомжтой байх ёстой: аюулыг хэтрүүлбэл сандрал үүсгэнэ; дутуу үнэлбэл хор хохирол учруулна. Хэрэгтэй хэлбэрүүд: X increases / reduces the risk of Y; people who… are twice as likely to… (...хүмүүс ...хоёр дахин илүү магадлалтай); X is a risk factor for Y; there is a small but significant risk; the risk is negligible (тоомсоргүй бага).\n\nХарьцангуй ба үнэмлэхүй эрсдэл: эрсдэл 10,000-д 1-ээс 10,000-д 2 болж өсвөл харьцангуй эрсдэл хоёр дахин өссөн (айдас төрүүлэх гарчиг), харин үнэмлэхүй эрсдэл маш бага хэвээр. Сайн мэдээлэгч хоёуланг нь хэлдэг: This doubles the risk, but it remains very low, about two in ten thousand.",
      ),
      N("'Due to' and 'owing to' are followed by a noun, not a clause: 'due to the rain', not 'due to it rained'. Use 'because' before a clause.", "'Due to', 'owing to'-гийн араас өгүүлбэр биш нэр үг ирнэ: 'due to the rain' гэ, 'due to it rained' гэж болохгүй. Өгүүлбэрийн өмнө 'because' хэрэглэ."),
    ],
    [
      ["trigger", "тригэр", "to cause something to start suddenly", "өдөөх, эхлүүлэх"],
      ["contribute to", "кэнтрибьют ту", "to be one of the causes of", "нөлөөлөх, хувь нэмэр оруулах"],
      ["stem from", "стэм фром", "to be caused by", "...-аас үүдэлтэй байх"],
      ["attribute to", "этрибьют ту", "to say something is caused by", "...-тай холбон тайлбарлах"],
      ["contaminated", "кэнтэминэйтид", "made dirty or poisonous", "бохирдсон"],
      ["negligible", "нэглижэбл", "so small it is not important", "тоомсоргүй бага"],
      ["overstate", "оувэрстэйт", "to make something seem bigger than it is", "хэтрүүлэх"],
    ],
    [
      ["The protests were triggered by a sudden rise in fuel prices.", "зэ проутэстс уёр тригэд бай э садн райз ин фьюэл прайсиз", "Жагсаалыг шатахууны үнийн гэнэтийн өсөлт өдөөсөн."],
      ["Poor diet contributes to many chronic diseases.", "пуэр дайэт кэнтрибьютс ту мэни кроник дизийзиз", "Буруу хооллолт олон архаг өвчинд нөлөөлдөг."],
      ["The problem stems from a lack of investment.", "зэ проблэм стэмз фром э лэк ов инвэстмэнт", "Асуудал хөрөнгө оруулалтын дутагдлаас үүдэлтэй."],
      ["Smokers are twice as likely to develop the condition.", "смоукэз ар твайс эз лайкли ту дивэлэп зэ кэндишн", "Тамхи татдаг хүмүүст энэ өвчин хоёр дахин илүү тусах магадлалтай."],
    ],
    [
      ["Which verb goes from effect to cause?", "Аль үйл үг үр дагавараас шалтгаан руу чиглэдэг вэ?", ["lead to", "result in", "stem from", "bring about"], 2],
      ["Choose the correct sentence.", "Зөв өгүүлбэрийг сонго.", ["The match was cancelled due to it rained.", "The match was cancelled due to heavy rain.", "The match was cancelled due heavy rain.", "The match was cancelled owing it rained."], 1],
      ["If a risk goes from 1 in 10,000 to 2 in 10,000, the relative risk…", "Эрсдэл 10,000-д 1-ээс 2 болбол харьцангуй эрсдэл…", ["has doubled", "is unchanged", "has halved", "is negligible"], 0],
      ["'Contribute to' suggests…", "'Contribute to' юуг илтгэдэг вэ?", ["the only cause", "no connection", "a future effect", "one cause among several"], 3],
    ],
  ),
  L(
    "c1-reading-sitting",
    ["Reading: Is sitting the new smoking?", "Унших: Суух нь шинэ тамхи мөн үү?"],
    ["Read a feature article that evaluates a popular health claim, and practise identifying cause, effect and hedging.", "Түгээмэл эрүүл мэндийн мэдэгдлийг үнэлсэн нийтлэл уншиж, шалтгаан, үр дагавар, болгоомжлолыг ялгах."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "A few years ago a striking slogan began to appear in newspapers and on social media: sitting is the new smoking. The message was simple and alarming. Office workers, having spent eight hours at their desks, were told that they were damaging their health as surely as if they had lit a cigarette.\n\nThe slogan was based on genuine research. Large studies have found that people who sit for most of the day are more likely to develop heart disease and diabetes, and to die earlier, than those who move more. Prolonged sitting is thought to slow the body's ability to process fat and sugar. However, the comparison with smoking, while memorable, is misleading. The increased risk associated with sitting, though real, is far smaller than the risk from tobacco, which remains the leading preventable cause of death in many countries.\n\nWhat is more, several studies suggest that the harm stems less from sitting itself than from a lack of overall activity. People who sit at work but exercise regularly appear to face little or no additional risk. The practical message, therefore, is not that chairs are dangerous, but that movement matters: standing up every half hour, walking during phone calls, or taking the stairs. Exaggerated slogans may attract attention, but they can also cause people to dismiss genuine advice once they discover the exaggeration.",
        "Хэдэн жилийн өмнө сонин хэвлэл, олон нийтийн сүлжээнд нэгэн гайхмаар уриа гарч эхэлсэн: суух нь шинэ тамхи. Мессеж энгийн бөгөөд түгшүүртэй байв. Ширээндээ найман цаг суусан оффисын ажилтнуудад тэд тамхи асаасантай адил эрүүл мэнддээ хор учруулж байна гэж хэлсэн.\n\nУриа нь бодит судалгаанд үндэслэсэн. Томоохон судалгаанууд өдрийн ихэнхийг суугаад өнгөрөөдөг хүмүүс илүү их хөдөлдөг хүмүүсээс зүрхний өвчин, чихрийн шижин тусах, эрт нас барах магадлал өндөр болохыг тогтоосон. Удаан суух нь бие махбодын өөх тос, сахарыг боловсруулах чадварыг удаашруулдаг гэж үздэг. Гэсэн хэдий ч тамхитай харьцуулсан нь санаанд үлдэхүйц ч төөрөгдүүлсэн. Суухтай холбоотой эрсдэл бодит ч тамхинаас үүдэх эрсдэлээс хамаагүй бага бөгөөд тамхи олон оронд урьдчилан сэргийлж болох нас баралтын тэргүүлэх шалтгаан хэвээр байна.\n\nҮүнээс гадна хэд хэдэн судалгаагаар хор хөнөөл суухаас өөрөөс нь гэхээсээ илүү ерөнхий хөдөлгөөний дутагдлаас үүдэлтэй болохыг харуулж байна. Ажил дээрээ суудаг ч тогтмол дасгал хийдэг хүмүүст нэмэлт эрсдэл бараг байхгүй бололтой. Тиймээс практик мессеж нь сандал аюултай гэдэг биш, харин хөдөлгөөн чухал гэдэг: хагас цаг тутам босох, утсаар ярихдаа алхах, шат ашиглах. Хэтрүүлсэн уриа анхаарал татаж болох ч хүмүүс хэтрүүлгийг мэдсэн хойноо жинхэнэ зөвлөгөөг ч үл тоомсорлоход хүргэж болно.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "(1) Participle clause: having spent eight hours at their desks. (2) Impersonal passive: is thought to slow. (3) Cause and effect: associated with, stems less from… than from…, cause people to dismiss. (4) Concession: while memorable, though real. (5) Comparison of risk: far smaller than. (6) Hedging: several studies suggest, appear to face.\n\nThe structure is typical of a critical feature: a popular claim, the evidence behind it, the problem with it, a more accurate interpretation, and a practical conclusion.",
        "(1) Үйлт нэрийн хэллэг: having spent eight hours at their desks. (2) Хүн тодорхойгүй идэвхгүй хэв: is thought to slow. (3) Шалтгаан, үр дагавар: associated with, stems less from… than from…, cause people to dismiss. (4) Буулт: while memorable, though real. (5) Эрсдэлийн харьцуулалт: far smaller than. (6) Болгоомжлол: several studies suggest, appear to face.\n\nБүтэц нь шүүмжлэлт нийтлэлийн онцлог: түгээмэл мэдэгдэл, түүний ард буй нотолгоо, түүний асуудал, илүү үнэн зөв тайлбар, практик дүгнэлт.",
      ),
    ],
    [
      ["slogan", "слоугэн", "a short memorable phrase used in advertising or politics", "уриа"],
      ["alarming", "эламинг", "causing worry or fear", "түгшүүр төрүүлсэн"],
      ["prolonged", "прэлонгд", "continuing for a long time", "удаан үргэлжилсэн"],
      ["misleading", "мислийдинг", "giving a wrong idea", "төөрөгдүүлсэн"],
      ["preventable", "привэнтэбл", "able to be stopped from happening", "урьдчилан сэргийлж болох"],
      ["exaggeration", "игзэжэрэйшн", "making something seem bigger than it is", "хэтрүүлэг"],
      ["dismiss", "дисмис", "to decide something is not worth considering", "үл тоомсорлох, няцаах"],
    ],
    [
      ["The headline was memorable but misleading.", "зэ хэдлайн уоз мэмэрэбл бат мислийдинг", "Гарчиг санаанд үлдэхүйц боловч төөрөгдүүлсэн байв."],
      ["Prolonged exposure to smoke damages the lungs.", "прэлонгд икспоужэр ту смоук дэмижиз зэ лангз", "Утаанд удаан өртөх нь уушгийг гэмтээдэг."],
      ["Tobacco remains the leading preventable cause of death.", "тэбэкоу римэйнз зэ лийдинг привэнтэбл коз ов дэс", "Тамхи урьдчилан сэргийлж болох нас баралтын тэргүүлэх шалтгаан хэвээр байна."],
      ["People may dismiss good advice if it is exaggerated.", "пийпл мэй дисмис гуд эдвайс иф ит из игзэжэрэйтид", "Хэтрүүлсэн бол хүмүүс сайн зөвлөгөөг ч үл тоомсорлож магадгүй."],
    ],
    [
      ["What is the writer's view of the slogan 'sitting is the new smoking'?", "Зохиогч 'sitting is the new smoking' уриаг хэрхэн үнэлж байна вэ?", ["It is completely false.", "It is based on real research but misleading.", "It is accurate and helpful.", "It was invented by tobacco companies."], 1],
      ["According to the text, the harm mainly stems from…", "Эх бичвэрийн дагуу хор хөнөөл гол төлөв юунаас үүдэлтэй вэ?", ["chairs themselves", "office work", "tobacco", "a lack of overall activity"], 3],
      ["What practical advice does the writer give?", "Зохиогч ямар практик зөвлөгөө өгч байна вэ?", ["Move regularly during the day", "Never sit down", "Stop working in offices", "Smoke less at work"], 0],
      ["Which phrase from the text is an example of concession?", "Эх бичвэрийн аль хэллэг буултын жишээ вэ?", ["is thought to slow", "having spent eight hours", "though real", "the leading cause"], 2],
    ],
  ),
];

/* ───────────── Module 5: Media and persuasion ───────────── */

const m5 = [
  L(
    "c1-media-vocabulary",
    ["News, media and misinformation", "Мэдээ, хэвлэл мэдээлэл, худал мэдээлэл"],
    ["Discuss how news is made and spread, and how to judge sources critically.", "Мэдээ хэрхэн бүтэж тархдаг, эх сурвалжийг шүүмжлэлтэй хэрхэн үнэлэх талаар ярилцах."],
    25,
    [
      T(
        "The news business",
        "Мэдээний салбар",
        "Traditional media (newspapers, TV, radio) and digital media now compete for attention. A story can be broken (reported first) by a journalist, covered by other outlets (media organisations), and go viral on social media. An editorial expresses the opinion of the newspaper; a column is a regular opinion piece by one writer; a feature is a longer article that explores a topic in depth.\n\nThe pressure for clicks has encouraged clickbait (headlines designed to make you click) and sensationalism (presenting news in a shocking way). Responsible outlets check facts, cite sources, and publish corrections when they get things wrong.",
        "Уламжлалт хэвлэл мэдээлэл (сонин, телевиз, радио) ба цахим хэвлэл мэдээлэл одоо анхаарлын төлөө өрсөлдөж байна. Мэдээг сэтгүүлч анх break (анх мэдээлэх), бусад outlet (хэвлэл мэдээллийн байгууллага) cover (сурвалжлах), олон нийтийн сүлжээнд go viral (хурдан тархах) болдог. Editorial нь сонины байр суурийг илэрхийлдэг; column нь нэг зохиогчийн тогтмол үзэл бодлын нийтлэл; feature нь сэдвийг гүнзгий судалсан урт нийтлэл.\n\nДарах тоог нэмэгдүүлэх дарамт clickbait (дарахыг өдөөх зорилготой гарчиг), sensationalism (мэдээг цочирдуулахуйц байдлаар толилуулах)-ыг өдөөсөн. Хариуцлагатай хэвлэл баримт шалгаж, эх сурвалжаа иш татаж, алдаа гаргавал залруулга нийтэлдэг.",
      ),
      T(
        "Truth and falsehood",
        "Үнэн ба худал",
        "Misinformation is false information spread without intent to deceive; disinformation is false information spread deliberately. Propaganda is biased information used to promote a political cause. A claim can be unfounded (without evidence), unsubstantiated (not proven), or debunked (shown to be false).\n\nTo judge a source, ask: Who is behind it? What evidence is offered? Is it reported elsewhere by reliable outlets? Is the language neutral or emotive (designed to create strong feelings)? An echo chamber is an environment where people only hear opinions that match their own, which can reinforce bias.",
        "Misinformation нь хууран мэхлэх зорилгогүйгээр тархсан худал мэдээлэл; disinformation нь зориуд тараасан худал мэдээлэл. Propaganda нь улс төрийн зорилгыг сурталчлахад ашигладаг нэг талыг барьсан мэдээлэл. Мэдэгдэл unfounded (үндэслэлгүй), unsubstantiated (нотлогдоогүй), debunked (худал нь нотлогдсон) байж болно.\n\nЭх сурвалжийг үнэлэхдээ асуу: Ард нь хэн байна? Ямар нотолгоо өгсөн бэ? Найдвартай бусад хэвлэлд мэдээлсэн үү? Хэл нь төвийг сахисан уу эсвэл emotive (хүчтэй сэтгэл хөдлөл төрүүлэх зорилготой) юу? Echo chamber бол хүмүүс зөвхөн өөрийнхтэй нь таарах үзэл бодлыг сонсдог орчин бөгөөд энэ нь нэг талыг барихыг бэхжүүлдэг.",
      ),
    ],
    [
      ["outlet", "аутлэт", "an organisation that publishes news", "хэвлэл мэдээллийн байгууллага"],
      ["editorial", "эдиториэл", "an article giving the newspaper's opinion", "редакцийн нийтлэл"],
      ["clickbait", "клик-бэйт", "content designed to make people click", "дарахыг өдөөх гарчиг"],
      ["disinformation", "дисинфэмэйшн", "false information spread deliberately", "зориуд тараасан худал мэдээлэл"],
      ["unfounded", "анфаундид", "not based on facts", "үндэслэлгүй"],
      ["debunk", "дибанк", "to show that a claim is false", "худлыг нь илчлэх"],
      ["emotive", "имоутив", "causing strong feelings", "сэтгэл хөдлөл өдөөсөн"],
      ["echo chamber", "экоу чэймбэр", "a place where people only hear views like their own", "цуурай өрөө, нэг талын орчин"],
    ],
    [
      ["The story was broken by a local journalist.", "зэ стори уоз броукэн бай э лоукэл жёрнэлист", "Энэ мэдээг орон нутгийн сэтгүүлч анх мэдээлсэн."],
      ["The rumour was quickly debunked by fact-checkers.", "зэ румэр уоз квикли дибанкт бай фэкт-чэкэз", "Цуу яриаг баримт шалгагчид хурдан няцаасан."],
      ["The claims are completely unfounded.", "зэ клэймз ар кэмплийтли анфаундид", "Эдгээр мэдэгдэл огт үндэслэлгүй."],
      ["Social media can become an echo chamber.", "соушл мийдиэ кэн биком эн экоу чэймбэр", "Олон нийтийн сүлжээ цуурай өрөө болж хувирч болно."],
    ],
    [
      ["False information spread deliberately is called…", "Зориуд тараасан худал мэдээллийг юу гэх вэ?", ["misinformation", "an editorial", "disinformation", "a feature"], 2],
      ["A claim that has been shown to be false has been…", "Худал нь нотлогдсон мэдэгдлийг…", ["debunked", "broken", "covered", "cited"], 0],
      ["Which describes language designed to create strong feelings?", "Хүчтэй сэтгэл хөдлөл төрүүлэх зорилготой хэлийг юу гэх вэ?", ["neutral", "emotive", "objective", "concise"], 1],
      ["An 'editorial' is…", "'Editorial' гэдэг нь…", ["a correction", "a TV programme", "an advertisement", "an article giving the newspaper's opinion"], 3],
    ],
  ),
  L(
    "c1-reporting-verbs-stance",
    ["Reporting verbs that show stance", "Байр суурь илэрхийлэх дамжуулах үйл үг"],
    ["Choose reporting verbs that show how strong or doubtful a claim is: claim, concede, contend, dismiss, acknowledge.", "Мэдэгдэл хэр хүчтэй, эргэлзээтэй болохыг харуулах дамжуулах үйл үг сонгох: claim, concede, contend, dismiss, acknowledge."],
    25,
    [
      T(
        "Said is not enough",
        "Said хангалтгүй",
        "Reporting verbs show your attitude to what someone said. Neutral: state, report, note, observe, explain. Strong belief: argue, contend, maintain, insist, assert. Doubt about the claim: claim, allege (the writer suggests it may not be true). Agreement after resistance: concede, admit, acknowledge. Rejection: deny, dismiss, reject, refute (prove wrong). Suggestion: propose, recommend, urge.\n\nCompare: The minister stated that unemployment had fallen (neutral). The minister claimed that unemployment had fallen (the writer doubts it). The minister conceded that unemployment had risen (the minister accepted it reluctantly).",
        "Дамжуулах үйл үг нь хэн нэгний хэлсэн зүйлд хандах таны хандлагыг харуулна. Төвийг сахисан: state, report, note, observe, explain. Хүчтэй итгэл: argue, contend, maintain, insist, assert. Мэдэгдэлд эргэлзэх: claim, allege (зохиогч үнэн биш байж магадгүй гэж санаа өгнө). Эсэргүүцлийн дараа зөвшөөрөх: concede, admit, acknowledge. Татгалзах: deny, dismiss, reject, refute (буруу гэдгийг нотлох). Санал: propose, recommend, urge.\n\nХарьцуул: The minister stated that unemployment had fallen (төвийг сахисан). The minister claimed that unemployment had fallen (зохиогч эргэлзэж байна). The minister conceded that unemployment had risen (сайд дурамжхан хүлээн зөвшөөрсөн).",
      ),
      T(
        "Patterns",
        "Хэв загвар",
        "Reporting verbs follow different patterns:\nverb + that: argue, claim, concede, insist, acknowledge, deny, admit (He insisted that he was innocent).\nverb + -ing: deny, admit, recommend, suggest (She denied taking the money).\nverb + object + to-infinitive: urge, advise, warn, encourage, persuade (They urged the government to act).\nverb + to-infinitive: refuse, agree, threaten, promise, offer (He refused to comment).\nverb + object + preposition: accuse someone of, blame someone for, praise someone for, criticise someone for (The report blamed the council for the delay).\nverb + noun: dismiss the claim, reject the proposal, acknowledge the problem.",
        "Дамжуулах үйл үг өөр өөр хэв загвартай:\nүйл үг + that: argue, claim, concede, insist, acknowledge, deny, admit (He insisted that he was innocent).\nүйл үг + -ing: deny, admit, recommend, suggest (She denied taking the money).\nүйл үг + тусагдахуун + to-инфинитив: urge, advise, warn, encourage, persuade (They urged the government to act).\nүйл үг + to-инфинитив: refuse, agree, threaten, promise, offer (He refused to comment).\nүйл үг + тусагдахуун + угтвар үг: accuse someone of, blame someone for, praise someone for, criticise someone for (The report blamed the council for the delay).\nүйл үг + нэр үг: dismiss the claim, reject the proposal, acknowledge the problem.",
      ),
      N("'Suggest' never takes object + to-infinitive. Say 'She suggested that we leave' or 'She suggested leaving', not 'She suggested us to leave'.", "'Suggest'-ийн араас тусагдахуун + to-инфинитив хэзээ ч ирдэггүй. 'She suggested that we leave' эсвэл 'She suggested leaving' гэ, 'She suggested us to leave' гэж болохгүй."),
    ],
    [
      ["contend", "кэнтэнд", "to argue that something is true", "нотлон маргах"],
      ["concede", "кэнсийд", "to admit something, often unwillingly", "хүлээн зөвшөөрөх, буулт хийх"],
      ["acknowledge", "экнолиж", "to accept that something exists or is true", "хүлээн зөвшөөрөх"],
      ["refute", "рифьют", "to prove that something is wrong", "няцаах, буруу гэдгийг нотлох"],
      ["urge", "ёрж", "to strongly advise", "уриалах, шаардах"],
      ["reluctantly", "рилактэнтли", "unwillingly", "дурамжхан"],
      ["innocent", "инэсэнт", "not guilty", "гэм буруугүй"],
    ],
    [
      ["The company acknowledged that mistakes had been made.", "зэ кампэни экнолиджд зэт мистэйкс хэд бийн мэйд", "Компани алдаа гарсныг хүлээн зөвшөөрсөн."],
      ["Critics contend that the plan will benefit only the rich.", "критикс кэнтэнд зэт зэ плэн уил бэнифит оунли зэ рич", "Шүүмжлэгчид төлөвлөгөө зөвхөн баячуудад ашигтай гэж нотлон маргаж байна."],
      ["The scientist refuted the theory with new data.", "зэ сайэнтист рифьютид зэ сиэри уиз нью дэйтэ", "Эрдэмтэн онолыг шинэ өгөгдлөөр няцаасан."],
      ["Doctors urged the public to get vaccinated.", "доктэз ёржд зэ паблик ту гэт вэксинэйтид", "Эмч нар олон нийтийг вакцин хийлгэхийг уриалсан."],
    ],
    [
      ["Which verb suggests the writer doubts the claim?", "Аль үйл үг зохиогч мэдэгдэлд эргэлзэж буйг харуулдаг вэ?", ["state", "note", "explain", "claim"], 3],
      ["Choose the correct sentence.", "Зөв өгүүлбэрийг сонго.", ["He denied to steal the car.", "He denied stealing the car.", "He denied that to steal the car.", "He denied him stealing the car."], 1],
      ["'She conceded that the plan had flaws' means she…", "'She conceded that the plan had flaws' гэдэг нь тэр…", ["accepted it, perhaps unwillingly", "proved it was false", "invented the plan", "attacked the critics"], 0],
      ["Complete: 'The report blamed the manager ___ the losses.'", "Нөхөж бич: 'The report blamed the manager ___ the losses.'", ["of", "on", "for", "to"], 2],
    ],
  ),
  L(
    "c1-discourse-markers",
    ["Discourse markers for argument", "Аргументийн холбоос үгс"],
    ["Guide your reader through an argument with markers of concession, contrast, addition and conclusion.", "Буулт, эсрэгцэл, нэмэлт, дүгнэлтийн холбоос үгсээр уншигчийг аргументаар хөтлөх."],
    25,
    [
      T(
        "Concession and contrast",
        "Буулт ба эсрэгцэл",
        "Concession means accepting part of the other side's argument before making your own point. Advanced writers use: admittedly, granted, it is true that…, while it may be the case that…, to be fair. Then they turn with: nevertheless, nonetheless, even so, that said, all the same, be that as it may.\n\nExample: Admittedly, social media has helped many small businesses reach customers. That said, it has also made it easier to spread falsehoods at great speed.\n\nContrast between two facts: whereas, while, by contrast, on the other hand, conversely. Television news is regulated, whereas online content largely is not.",
        "Буулт гэдэг нь өөрийн санааг хэлэхээсээ өмнө эсрэг талын аргументийн нэг хэсгийг хүлээн зөвшөөрөх явдал. Ахисан түвшний бичигчид: admittedly, granted, it is true that…, while it may be the case that…, to be fair гэж хэрэглэдэг. Дараа нь: nevertheless, nonetheless, even so, that said, all the same, be that as it may гэж эргүүлнэ.\n\nЖишээ: Admittedly, social media has helped many small businesses reach customers. That said, it has also made it easier to spread falsehoods at great speed. (Олон нийтийн сүлжээ олон жижиг бизнест хэрэглэгчдэд хүрэхэд тусалсан нь үнэн. Гэсэн хэдий ч худал мэдээллийг асар хурдан тараахыг хялбар болгосон.)\n\nХоёр баримтын эсрэгцэл: whereas, while, by contrast, on the other hand, conversely. Television news is regulated, whereas online content largely is not.",
      ),
      T(
        "Addition, emphasis and conclusion",
        "Нэмэлт, онцлол, дүгнэлт",
        "Addition: moreover, furthermore, what is more, in addition, not only… but also. Emphasis: indeed, in fact, above all, crucially, notably. Example and clarification: for instance, notably, namely, that is to say, in other words. Conclusion: in conclusion, on balance, all things considered, ultimately, to sum up.\n\nPunctuation matters: sentence adverbs such as however, nevertheless and moreover usually start a new sentence or follow a semicolon, and are followed by a comma: The plan is expensive; however, it is necessary. Do not join two sentences with a comma + however.",
        "Нэмэлт: moreover, furthermore, what is more, in addition, not only… but also. Онцлол: indeed, in fact, above all, crucially, notably. Жишээ ба тодруулга: for instance, notably, namely, that is to say, in other words. Дүгнэлт: in conclusion, on balance, all things considered, ultimately, to sum up.\n\nЦэг таслал чухал: however, nevertheless, moreover зэрэг өгүүлбэрийн дайвар үг ихэвчлэн шинэ өгүүлбэр эхлүүлэх эсвэл цэг таслалын (;) дараа ирж, араасаа таслал авдаг: The plan is expensive; however, it is necessary. Хоёр өгүүлбэрийг таслал + however-ээр бүү холбо.",
      ),
      N("Don't overuse markers. One per two or three sentences is plenty. Too many make writing sound mechanical.", "Холбоос үгийг бүү хэтрүүл. Хоёр гурван өгүүлбэрт нэг нь хангалттай. Хэт олон байвал бичвэр механик сонсогдоно."),
    ],
    [
      ["admittedly", "эдмитидли", "used to accept that something is true", "үнэнийг хэлэхэд, хүлээн зөвшөөрөхөд"],
      ["granted", "грантид", "it is accepted that", "зөвшөөрье"],
      ["nonetheless", "нанзэлэс", "despite this", "гэсэн хэдий ч"],
      ["conversely", "кэнвёрсли", "in an opposite way", "эсрэгээрээ"],
      ["on balance", "он бэлэнс", "after considering all the facts", "бүгдийг харгалзвал"],
      ["crucially", "крүүшэли", "in a very important way", "хамгийн чухал нь"],
      ["falsehood", "фолсхуд", "a statement that is not true", "худал"],
    ],
    [
      ["Granted, the course is expensive. Even so, it is worth it.", "грантид, зэ корс из икспэнсив. ийвн соу, ит из вёс ит", "Сургалт үнэтэй нь үнэн. Тэгсэн ч үнэ цэнэтэй."],
      ["Urban incomes rose, whereas rural incomes fell.", "ёрбэн инкамз роуз, уэрэз рурэл инкамз фэл", "Хотын орлого өссөн бол хөдөөгийнх буурсан."],
      ["On balance, the benefits outweigh the risks.", "он бэлэнс, зэ бэнифитс аутуэй зэ рискс", "Бүгдийг харгалзвал ашиг нь эрсдэлээсээ давна."],
      ["Crucially, the data were collected independently.", "крүүшэли, зэ дэйтэ уёр кэлэктид индипэндэнтли", "Хамгийн чухал нь өгөгдлийг бие даан цуглуулсан."],
    ],
    [
      ["Which marker introduces a concession?", "Аль холбоос буултыг илэрхийлдэг вэ?", ["Admittedly", "Moreover", "Namely", "Consequently"], 0],
      ["Choose the correctly punctuated sentence.", "Зөв цэглэсэн өгүүлбэрийг сонго.", ["It is cheap, however it is slow.", "It is cheap however, it is slow.", "It is cheap; however, it is slow.", "It is cheap however it is slow."], 2],
      ["'On balance' is used to…", "'On balance'-ийг юунд хэрэглэдэг вэ?", ["give an example", "add a point", "show contrast between two facts", "give a conclusion after weighing both sides"], 3],
      ["Which word shows contrast between two facts?", "Аль үг хоёр баримтын эсрэгцлийг харуулдаг вэ?", ["furthermore", "whereas", "indeed", "namely"], 1],
    ],
  ),
  L(
    "c1-rhetoric-persuasion",
    ["The art of persuasion", "Итгүүлэх ур чадвар"],
    ["Recognise and use rhetorical devices: the rule of three, rhetorical questions, contrast, repetition and appeals to logic and emotion.", "Уран илтгэлийн аргуудыг таньж хэрэглэх: гурвын дүрэм, риторик асуулт, эсрэгцэл, давталт, логик ба сэтгэл хөдлөлд хандах."],
    25,
    [
      T(
        "Three classic appeals",
        "Гурван сонгодог хандлага",
        "Since Aristotle, persuasion has been described in terms of three appeals. Ethos is the speaker's credibility (As a doctor with twenty years' experience…). Logos is logic and evidence (Figures show that…; it follows that…). Pathos is emotion (Imagine a child breathing this air every winter…).\n\nGood persuasive writing combines all three. Relying on pathos alone can feel manipulative; relying on logos alone can feel cold. Readers are persuaded when they trust the speaker, follow the reasoning and care about the outcome.",
        "Аристотелиэс хойш итгүүлэх ур чадварыг гурван хандлагаар тайлбарлаж ирсэн. Ethos бол илтгэгчийн итгэл үнэмшил (As a doctor with twenty years' experience… = Хорин жилийн туршлагатай эмчийн хувьд…). Logos бол логик ба нотолгоо (Figures show that…; it follows that… = Тоо баримт харуулж байна…; эндээс ...гэдэг нь гарна). Pathos бол сэтгэл хөдлөл (Imagine a child breathing this air every winter… = Өвөл бүр энэ агаараар амьсгалж буй хүүхдийг төсөөлөөд үз…).\n\nСайн итгүүлэх бичвэр гурвууланг нь хослуулдаг. Зөвхөн pathos-д найдвал заль мэх мэт санагдана; зөвхөн logos-д найдвал хүйтэн санагдана. Уншигч илтгэгчид итгэж, сэтгэлгээг дагаж, үр дүнд санаа тавьж байж итгэнэ.",
      ),
      T(
        "Rhetorical devices",
        "Уран илтгэлийн аргууд",
        "The rule of three (tricolon): lists of three sound complete and memorable: We need cleaner air, safer streets and better schools.\nRhetorical questions: questions that do not need an answer but make the audience think: Can we really afford to wait another ten years?\nAntithesis (contrast): Ask not what your country can do for you; ask what you can do for your country.\nAnaphora (repetition at the start of clauses): We will build… We will train… We will protect…\nInclusive pronouns: we, us, our create a sense of shared purpose.\nUnderstatement and irony can also persuade, but use them carefully in a second language.",
        "Гурвын дүрэм (tricolon): гурван зүйлийн жагсаалт бүрэн, санаанд үлдэхүйц сонсогддог: We need cleaner air, safer streets and better schools. (Бидэнд цэвэр агаар, аюулгүй гудамж, илүү сайн сургууль хэрэгтэй.)\nРиторик асуулт: хариулт шаардахгүй ч сонсогчдыг бодуулах асуулт: Can we really afford to wait another ten years? (Бид дахиад арван жил хүлээх боломжтой гэж үү?)\nAntithesis (эсрэгцэл): Ask not what your country can do for you; ask what you can do for your country. (Улс чинь чамд юу хийж чадахыг бүү асуу; чи улсдаа юу хийж чадахаа асуу.)\nAnaphora (өгүүлбэрийн эхэнд давтах): We will build… We will train… We will protect…\nХамруулсан төлөөний үг: we, us, our нь нийтлэг зорилгын мэдрэмж төрүүлнэ.\nДутуу хэлэх, ёжлол ч итгүүлж болно, гэхдээ хоёр дахь хэлэндээ болгоомжтой хэрэглэ.",
      ),
    ],
    [
      ["credibility", "крэдибилити", "the quality of being trusted", "итгэл үнэмшил, найдвартай байдал"],
      ["manipulative", "мэнипьюлэтив", "controlling people unfairly", "заль мэхтэй, удирдах гэсэн"],
      ["rhetorical question", "риторикэл квэсчн", "a question asked for effect, not for an answer", "риторик асуулт"],
      ["memorable", "мэмэрэбл", "easy to remember", "санаанд үлдэхүйц"],
      ["outcome", "аутсам", "a result", "үр дүн"],
      ["shared purpose", "шэрд пёрпэс", "a goal that a group has in common", "нийтлэг зорилго"],
      ["appeal", "эпийл", "an attempt to persuade by using logic or feeling", "хандлага, уриалга"],
    ],
    [
      ["Can we really afford to ignore this problem any longer?", "кэн уи риэли эфорд ту игнор зис проблэм эни лонгэр", "Бид энэ асуудлыг цаашид үл тоомсорлох боломжтой гэж үү?"],
      ["Our city deserves cleaner air, safer streets and better schools.", "ауэр сити дизёрвз клийнэр эр, сэйфэр стрийтс энд бэтэр скүүлз", "Манай хот илүү цэвэр агаар, аюулгүй гудамж, сайн сургуулийг хүртэх ёстой."],
      ["The speech relied too heavily on emotion.", "зэ спийч рилайд тү хэвили он имоушн", "Илтгэл сэтгэл хөдлөлд хэт их тулгуурласан."],
      ["Her credibility as an expert made the argument convincing.", "хёр крэдибилити эз эн экспёрт мэйд зи агьюмэнт кэнвинсинг", "Түүний шинжээчийн итгэл үнэмшил аргументийг итгэл төрүүлэхүйц болгосон."],
    ],
    [
      ["'Figures show that pollution has doubled' is mainly an appeal to…", "'Figures show that pollution has doubled' нь голчлон юунд хандсан бэ?", ["logos (logic)", "pathos (emotion)", "ethos (credibility)", "irony"], 0],
      ["'We need jobs, homes and hope' is an example of…", "'We need jobs, homes and hope' нь юуны жишээ вэ?", ["a rhetorical question", "antithesis", "understatement", "the rule of three"], 3],
      ["Why might relying only on emotion be a problem?", "Зөвхөн сэтгэл хөдлөлд найдах нь яагаад асуудал байж болох вэ?", ["It is too logical.", "It can feel manipulative.", "It is too short.", "It always bores people."], 1],
      ["Inclusive pronouns like 'we' and 'our' help to…", "'We', 'our' зэрэг хамруулсан төлөөний үг юунд тусалдаг вэ?", ["sound neutral", "show the past", "create a sense of shared purpose", "avoid emotion"], 2],
    ],
  ),
  L(
    "c1-reading-fact-checking",
    ["Reading: How a fake photo went viral", "Унших: Хуурамч зураг хэрхэн тархсан бэ"],
    ["Read a report on how a false story spread and was debunked, and analyse the reporting verbs and discourse markers.", "Худал мэдээ хэрхэн тархаж, няцаагдсан тухай тайлан уншиж, дамжуулах үйл үг, холбоос үгсийг задлан шинжлэх."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "Last winter, a dramatic photograph of a frozen waterfall began circulating online, accompanied by the caption 'Khövsgöl yesterday: minus 58 degrees'. Within hours it had been shared more than forty thousand times. Several news outlets reproduced it, and one popular account claimed that the region was 'facing a disaster'.\n\nThe photograph, however, was not what it seemed. A team of fact-checkers noticed that the image contained no metadata and ran a reverse image search. They established that it had first been published six years earlier and showed a waterfall in Canada. The temperature, moreover, was unfounded: the national weather agency confirmed that the lowest reading in Khövsgöl that day was minus 34.\n\nWhen contacted, the owner of the original account acknowledged that he had not checked the source but insisted that he had 'only wanted to raise awareness of harsh winters'. Two of the outlets published corrections; a third has yet to do so.\n\nThe episode illustrates a familiar pattern. Admittedly, the photograph caused no direct harm. Nonetheless, experts warn that each unchallenged falsehood makes audiences more sceptical of genuine warnings. Above all, it shows how easily emotion overtakes verification: a striking image, an alarming caption and a sense of urgency proved more persuasive than any evidence.",
        "Өнгөрсөн өвөл хөлдсөн хүрхрээний гайхалтай зураг 'Хөвсгөл өчигдөр: хасах 58 хэм' гэсэн тайлбартайгаар цахим орчинд тархаж эхэлсэн. Хэдхэн цагийн дотор дөчин мянга гаруй удаа хуваалцагдсан. Хэд хэдэн хэвлэл мэдээллийн байгууллага үүнийг дахин нийтэлж, нэгэн алдартай хаяг тэр бүс нутгийг 'гамшигт нэрвэгдэж байна' гэж мэдэгдсэн.\n\nГэвч зураг нь харагдаж байгаа шиг биш байв. Баримт шалгагчдын баг зурагт мета өгөгдөл байхгүйг анзаарч, урвуу зургийн хайлт хийжээ. Тэд зураг зургаан жилийн өмнө анх нийтлэгдсэн бөгөөд Канадын хүрхрээг харуулсан болохыг тогтоосон. Түүнчлэн температур үндэслэлгүй байсан: үндэсний цаг уурын газар тэр өдөр Хөвсгөлд хамгийн бага нь хасах 34 хэм байсныг баталсан.\n\nХолбогдоход анхны хаягийн эзэн эх сурвалжийг шалгаагүйгээ хүлээн зөвшөөрсөн ч 'зөвхөн хатуу ширүүн өвлийн талаар олон нийтийн анхаарлыг татахыг хүссэн' гэж зүтгэсэн. Хоёр хэвлэл залруулга нийтэлсэн; гурав дахь нь хараахан нийтлээгүй байна.\n\nЭнэ явдал танил хэв маягийг харуулж байна. Зураг шууд хор хөнөөл учруулаагүй нь үнэн. Гэсэн хэдий ч эсэргүүцэлгүй үлдсэн худал бүр олон нийтийг жинхэнэ сэрэмжлүүлэгт илүү эргэлзэх болгодог гэж шинжээчид анхааруулж байна. Хамгийн гол нь сэтгэл хөдлөл баталгаажуулалтыг хэр амархан давж гардгийг харуулж байна: гайхалтай зураг, түгшүүртэй тайлбар, яаралтай мэдрэмж нь ямар ч нотолгооноос илүү итгүүлэх чадвартай болж таарсан.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "Reporting verbs: claimed (doubt), established, confirmed (fact), acknowledged (reluctant admission), insisted (strong, defensive), warn. Discourse markers: however, moreover, admittedly, nonetheless, above all. Past perfect for earlier events: had been shared, had first been published, had not checked. Also: has yet to (= has not yet), proved more persuasive than.",
        "Дамжуулах үйл үг: claimed (эргэлзээ), established, confirmed (баримт), acknowledged (дурамжхан хүлээн зөвшөөрөх), insisted (хүчтэй, өмгөөлсөн), warn. Холбоос үгс: however, moreover, admittedly, nonetheless, above all. Өмнөх үйл явдалд past perfect: had been shared, had first been published, had not checked. Мөн: has yet to (= хараахан ...аагүй), proved more persuasive than (...-аас илүү итгүүлэх чадвартай болж таарсан).",
      ),
    ],
    [
      ["circulate", "сёркьюлэйт", "to pass from person to person", "тархах, дамжих"],
      ["caption", "кэпшн", "words under a picture", "зургийн тайлбар"],
      ["reverse image search", "ривёрс имиж сёрч", "searching the internet using a picture", "урвуу зургийн хайлт"],
      ["metadata", "мэтэдэйтэ", "hidden information about a file", "мета өгөгдөл"],
      ["sceptical", "скэптикэл", "doubting that something is true", "эргэлзэгч, итгэл муутай"],
      ["verification", "вэрификэйшн", "checking that something is true", "баталгаажуулалт"],
      ["has yet to", "хэз йэт ту", "has not done something so far", "хараахан ...аагүй"],
    ],
    [
      ["The rumour circulated for days before anyone checked it.", "зэ румэр сёркьюлэйтид фор дэйз бифор эниуан чэкт ит", "Цуу яриа хэн нэгэн шалгахаас өмнө хэдэн өдөр тархсан."],
      ["The newspaper has yet to publish a correction.", "зэ ньюзпэйпэр хэз йэт ту паблиш э кэрэкшн", "Сонин хараахан залруулга нийтлээгүй байна."],
      ["Readers are becoming more sceptical of viral stories.", "рийдэз ар бикаминг мор скэптикэл ов вайрэл сторийз", "Уншигчид хурдан тархдаг мэдээнд илүү эргэлзэх болж байна."],
      ["Emotion often overtakes verification.", "имоушн офн оувэртэйкс вэрификэйшн", "Сэтгэл хөдлөл ихэвчлэн баталгаажуулалтыг давж гардаг."],
    ],
    [
      ["Where was the photograph actually taken?", "Зургийг үнэндээ хаана авсан бэ?", ["Khövsgöl", "Canada", "Ulaanbaatar", "It is not known"], 1],
      ["How did the fact-checkers find the original?", "Баримт шалгагчид эх хувийг хэрхэн олсон бэ?", ["They phoned the account owner.", "They visited Khövsgöl.", "They ran a reverse image search.", "They asked the weather agency."], 2],
      ["The verb 'insisted' suggests the account owner was…", "'Insisted' үйл үг хаягийн эзэн… байсныг илтгэнэ.", ["defending himself strongly", "admitting everything", "uncertain", "joking"], 0],
      ["What is the writer's main point in the last paragraph?", "Сүүлийн догол мөрөнд зохиогчийн гол санаа юу вэ?", ["The photo caused a disaster.", "Fact-checkers are too slow.", "Winters in Khövsgöl are mild.", "Emotion can spread falsehoods faster than evidence can stop them."], 3],
    ],
  ),
];

export const englishC1Part4: Module[] = [
  mod(4, "health-and-society", bi("Health and society", "Эрүүл мэнд ба нийгэм"), bi("Public health vocabulary, advanced relative clauses, participle clauses, cause, effect and risk, and a reading on sitting and health.", "Нийгмийн эрүүл мэндийн үг хэллэг, ахисан харьцангуй өгүүлбэр, үйлт нэрийн хэллэг, шалтгаан, үр дагавар, эрсдэл, суух ба эрүүл мэндийн тухай уншлага."), m4),
  mod(5, "media-and-persuasion", bi("Media and persuasion", "Хэвлэл мэдээлэл ба итгүүлэх ур"), bi("News and misinformation, reporting verbs that show stance, discourse markers, rhetoric, and a reading on fact-checking.", "Мэдээ ба худал мэдээлэл, байр суурь илэрхийлэх дамжуулах үйл үг, холбоос үгс, уран илтгэл, баримт шалгалтын тухай уншлага."), m5),
];
