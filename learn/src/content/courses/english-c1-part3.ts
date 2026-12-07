import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* English — C1 (Advanced), for Mongolian speakers. Modules 2–3. DRAFT, to be checked by an English teacher. */

/* ───────────── Module 2: Science and technology ───────────── */

const m2 = [
  L(
    "c1-science-research-vocabulary",
    ["The language of research", "Судалгааны үг хэллэг"],
    ["Talk about how science works: hypotheses, evidence, findings and their limits.", "Шинжлэх ухаан хэрхэн ажилладгийг ярих: таамаглал, нотолгоо, үр дүн, тэдгээрийн хязгаар."],
    25,
    [
      T(
        "From hypothesis to finding",
        "Таамаглалаас үр дүн хүртэл",
        "Research usually begins with a hypothesis (a testable idea). Scientists design a study, collect data and analyse it. If the results support the hypothesis, they publish their findings in a journal after peer review (other experts check the work). Good results can be replicated: another team repeats the study and gets the same result.\n\nEvidence can be conclusive (it settles the question) or inconclusive (it does not). A breakthrough is a sudden, important discovery. Be careful with the verb prove: scientists rarely say a study proves something. They say it shows, suggests, indicates or provides evidence that.",
        "Судалгаа ихэвчлэн hypothesis (шалгаж болох таамаглал)-аас эхэлдэг. Эрдэмтэд судалгаагаа төлөвлөж, өгөгдөл цуглуулж, шинжилнэ. Үр дүн нь таамаглалыг дэмжвэл peer review (бусад мэргэжилтэн ажлыг шалгах)-ийн дараа сэтгүүлд findings (судалгааны үр дүн)-ээ нийтэлнэ. Сайн үр дүнг replicate хийж болдог: өөр баг судалгааг давтаж, ижил үр дүнд хүрнэ.\n\nНотолгоо conclusive (асуудлыг эцэслэн шийддэг) эсвэл inconclusive (шийддэггүй) байж болно. Breakthrough бол гэнэтийн, чухал нээлт. Prove үйл үгийг болгоомжтой хэрэглэ: эрдэмтэд нэг судалгаа ямар нэг зүйлийг prove хийсэн гэж бараг хэлдэггүй. Харин shows, suggests, indicates, provides evidence that гэж хэлдэг.",
      ),
      T(
        "Correlation and cause",
        "Хамаарал ба шалтгаан",
        "One of the most important distinctions in science is between correlation and causation. Two things correlate when they rise or fall together: ice-cream sales and drowning both increase in summer. But ice cream does not cause drowning; a third factor, hot weather, explains both. Careful writers say X is associated with Y or X is linked to Y when they only have a correlation, and X causes / leads to / results in Y only when the cause is established.\n\nOther useful words: a sample (the group studied), a control group (a group that receives no treatment), a variable (something that can change), bias (an unfair influence on results), a margin of error.",
        "Шинжлэх ухааны хамгийн чухал ялгаануудын нэг бол correlation (хамаарал) ба causation (шалтгаант холбоо). Хоёр зүйл зэрэг өсөж буурвал correlate гэнэ: зайрмагны борлуулалт ба усанд живэх тохиолдол хоёулаа зун нэмэгддэг. Гэхдээ зайрмаг живэхэд хүргэдэггүй; гуравдагч хүчин зүйл болох халуун цаг агаар хоёуланг нь тайлбарладаг. Болгоомжтой бичигч зөвхөн хамаарал байвал X is associated with Y, X is linked to Y гэж, шалтгаан тогтоогдсон үед л X causes / leads to / results in Y гэж бичдэг.\n\nБусад хэрэгтэй үг: sample (судалсан бүлэг), control group (эмчилгээ хийлгээгүй харьцуулах бүлэг), variable (өөрчлөгдөж болох хүчин зүйл), bias (үр дүнд нөлөөлөх хазайлт), margin of error (алдааны хязгаар).",
      ),
      N("In English 'data' is often used with a singular verb in everyday speech (the data is clear), but many academic journals still prefer the plural (the data are clear). Both are accepted; be consistent.", "Өдөр тутмын ярианд 'data'-г ганц тооны үйл үгтэй (the data is clear) хэрэглэдэг ч олон эрдэм шинжилгээний сэтгүүл олон тоог (the data are clear) илүүд үздэг. Хоёулаа зөв; нэгийг нь тууштай хэрэглэ."),
    ],
    [
      ["hypothesis", "хайпосэсис", "an idea that can be tested", "таамаглал"],
      ["peer review", "пиэр ривью", "checking of research by other experts", "мэргэжил нэгтний хяналт"],
      ["replicate", "рэпликэйт", "to repeat a study and get the same result", "давтан хийж баталгаажуулах"],
      ["conclusive", "кэнклүүсив", "ending all doubt", "эцсийн, маргаангүй"],
      ["breakthrough", "брэйксрүү", "an important new discovery", "нээлт, ахиц"],
      ["correlation", "корэлэйшн", "a connection between two things that change together", "хамаарал"],
      ["sample", "сампл", "the group of people or things studied", "түүвэр"],
      ["bias", "байэс", "an unfair influence or preference", "хазайлт, нэг талыг барих"],
    ],
    [
      ["The findings have not yet been replicated by an independent team.", "зэ файндингз хэв нот йэт бийн рэпликэйтид бай эн индипэндэнт тийм", "Энэ үр дүнг бие даасан баг хараахан давтан баталгаажуулаагүй байна."],
      ["The evidence is suggestive but far from conclusive.", "зи эвидэнс из сэжэстив бат фар фром кэнклүүсив", "Нотолгоо нь сэжиг төрүүлэхүйц боловч эцсийнх биш."],
      ["Poor sleep is associated with lower exam results.", "пуэр слийп из эсоушиэйтид уиз лоуэр игзэм ризалтс", "Муу нойр шалгалтын доогуур дүнтэй холбоотой."],
      ["The sample was too small to draw firm conclusions.", "зэ сампл уоз тү смол ту дро фёрм кэнклүүжнз", "Түүвэр хэт жижиг байсан тул баттай дүгнэлт хийх боломжгүй."],
    ],
    [
      ["Which verb is most appropriate in a careful scientific report?", "Болгоомжтой шинжлэх ухааны тайланд аль үйл үг хамгийн тохиромжтой вэ?", ["The study proves that coffee is healthy.", "The study suggests that coffee may be beneficial.", "The study knows that coffee is good.", "The study decides that coffee works."], 1],
      ["Two things that rise and fall together show…", "Хамт өсөж буурдаг хоёр зүйл юуг харуулдаг вэ?", ["causation", "a control group", "correlation", "peer review"], 2],
      ["When another team repeats a study and gets the same result, the study has been…", "Өөр баг судалгааг давтаж, ижил үр дүнд хүрвэл судалгаа…", ["replicated", "biased", "published", "rejected"], 0],
      ["'Inconclusive' evidence…", "'Inconclusive' нотолгоо…", ["settles the question", "is always false", "comes from a breakthrough", "does not settle the question"], 3],
    ],
  ),
  L(
    "c1-nominalisation",
    ["Nominalisation: writing like an academic", "Нэрлэлт: эрдэм шинжилгээний хэв маягаар бичих"],
    ["Turn verbs and adjectives into nouns to make your writing more concise, formal and objective.", "Үйл үг, тэмдэг нэрийг нэр үг болгон бичвэрээ илүү товч, албан, бодитой болгох."],
    25,
    [
      T(
        "What nominalisation is",
        "Нэрлэлт гэж юу вэ",
        "Nominalisation means expressing an action or quality as a noun. Compare: Prices rose quickly, so people were worried → The rapid rise in prices caused widespread concern. The second sentence packs the same information into noun phrases (the rapid rise in prices, widespread concern). This is typical of academic, legal and business English.\n\nCommon patterns: verb → noun (analyse → analysis, fail → failure, decide → decision, reduce → reduction, grow → growth); adjective → noun (important → importance, able → ability, possible → possibility, accurate → accuracy). Adverbs usually become adjectives: rose rapidly → a rapid rise; carefully examined → a careful examination.",
        "Nominalisation гэдэг нь үйлдэл эсвэл чанарыг нэр үгээр илэрхийлэх явдал. Харьцуул: Prices rose quickly, so people were worried (Үнэ хурдан өссөн тул хүмүүс санаа зовсон) → The rapid rise in prices caused widespread concern (Үнийн огцом өсөлт өргөн хүрээний түгшүүр төрүүлсэн). Хоёр дахь өгүүлбэр ижил мэдээллийг нэр үгийн хэллэгт (the rapid rise in prices, widespread concern) багтаасан. Энэ нь эрдэм шинжилгээ, хууль, бизнесийн англи хэлний онцлог.\n\nТүгээмэл загвар: үйл үг → нэр үг (analyse → analysis, fail → failure, decide → decision, reduce → reduction, grow → growth); тэмдэг нэр → нэр үг (important → importance, able → ability, possible → possibility, accurate → accuracy). Дайвар үг ихэвчлэн тэмдэг нэр болно: rose rapidly → a rapid rise; carefully examined → a careful examination.",
      ),
      T(
        "Using it well",
        "Зөв хэрэглэх нь",
        "Nominalisation lets you make the process the subject of the sentence, which sounds objective: The introduction of the new system led to a reduction in errors. It also helps cohesion: you can refer back to a whole idea with one noun phrase (This decision…, Such growth…).\n\nBut too much nominalisation makes writing heavy and unclear. 'The implementation of the reduction of the consumption of energy' is hard to read. A good rule: use nouns for the key concepts, and keep strong verbs for the main action: Reducing energy consumption will cut costs. In speech, prefer verbs.",
        "Nominalisation нь үйл явцыг өгүүлбэрийн өгүүлэгдэхүүн болгож, бодитой сонсогдуулдаг: The introduction of the new system led to a reduction in errors (Шинэ системийг нэвтрүүлсэн нь алдааг бууруулсан). Мөн уялдааг сайжруулна: бүхэл санааг нэг нэр үгийн хэллэгээр эргэн заана (This decision…, Such growth…).\n\nГэхдээ хэт их нэрлэлт бичвэрийг хүнд, ойлгомжгүй болгоно. 'The implementation of the reduction of the consumption of energy' уншихад хэцүү. Сайн дүрэм: гол ойлголтод нэр үг, гол үйлдэлд хүчтэй үйл үг хэрэглэ: Reducing energy consumption will cut costs. Ярианд үйл үгийг илүүд үз.",
      ),
      N("Mongolian academic writing also uses many nouns ending in -лт, -лгэ, -ал (хэрэглээ, бууралт, өсөлт). Matching them to English -tion, -ment, -th nouns is a good way to build vocabulary.", "Монгол эрдэм шинжилгээний бичвэрт ч -лт, -лгэ, -ал дагавартай нэр үг олон (хэрэглээ, бууралт, өсөлт). Тэдгээрийг англи -tion, -ment, -th нэр үгтэй харгалзуулах нь үгсийн сангаа баяжуулах сайн арга."),
    ],
    [
      ["nominalisation", "номинэлайзэйшн", "using a noun form for an action or quality", "нэрлэлт, нэр үг болгох"],
      ["concise", "кэнсайс", "short and clear", "товч, тодорхой"],
      ["reduction", "ридакшн", "making something smaller", "бууралт"],
      ["widespread", "уайдспрэд", "happening in many places or among many people", "өргөн тархсан"],
      ["implementation", "имплимэнтэйшн", "putting a plan into action", "хэрэгжүүлэлт"],
      ["consumption", "кэнсампшн", "the amount used", "хэрэглээ"],
      ["objective", "обжэктив", "based on facts, not feelings", "бодитой, хөндлөнгийн"],
    ],
    [
      ["The failure of the talks was a disappointment to both sides.", "зэ фэйлиэр ов зэ токс уоз э дисэпойнтмэнт ту боус сайдз", "Хэлэлцээ бүтэлгүйтсэн нь хоёр талын урмыг хугалсан."],
      ["There has been a steady growth in online learning.", "зэр хэз бийн э стэди гроус ин онлайн лёрнинг", "Цахим сургалт тогтвортой өссөөр байна."],
      ["The accuracy of the data was questioned.", "зи экьюрэси ов зэ дэйтэ уоз квэсчнд", "Өгөгдлийн үнэн зөв байдалд эргэлзээ төрсөн."],
      ["This decision will have far-reaching consequences.", "зис дисижн уил хэв фар-рийчинг консиквэнсиз", "Энэ шийдвэр өргөн хүрээний үр дагавартай байх болно."],
    ],
    [
      ["Choose the nominalised version of 'The company expanded rapidly.'", "'The company expanded rapidly.'-ийн нэрлэсэн хувилбарыг сонго.", ["The company's rapid expansion", "The company rapidly expanding", "The rapidly company expansion", "The expanded rapid company"], 0],
      ["What is the noun form of 'accurate'?", "'Accurate'-ийн нэр үгийн хэлбэр юу вэ?", ["accurately", "accuration", "accurateness", "accuracy"], 3],
      ["Why is nominalisation common in academic writing?", "Яагаад эрдэм шинжилгээний бичвэрт нэрлэлт түгээмэл байдаг вэ?", ["It makes texts longer.", "It sounds concise and objective.", "It avoids all verbs.", "It is more emotional."], 1],
      ["Which sentence overuses nominalisation?", "Аль өгүүлбэрт нэрлэлтийг хэтрүүлсэн бэ?", ["Reducing waste saves money.", "Costs fell sharply last year.", "The implementation of the reduction of the consumption of water is needed.", "This growth surprised analysts."], 2],
    ],
  ),
  L(
    "c1-impersonal-passive",
    ["It is believed that…: the impersonal passive", "It is believed that…: хүн тодорхойгүй идэвхгүй хэв"],
    ["Report what people generally think or say without naming them, a key feature of news and academic English.", "Хэн гэдгийг нэрлэлгүй хүмүүсийн ерөнхий бодол, яриаг дамжуулах нь мэдээ, эрдэм шинжилгээний англи хэлний гол онцлог."],
    25,
    [
      T(
        "Two structures",
        "Хоёр бүтэц",
        "When we want to report a general belief, we can use two passive structures with verbs such as believe, think, say, report, expect, know, consider, estimate.\n\n1) It + passive + that-clause: It is believed that the comet will return in 2061. It has been reported that several people were injured.\n2) Subject + passive + to-infinitive: The comet is believed to return in 2061. Several people are reported to have been injured.\n\nThe second structure is often more elegant because the real topic (the comet, several people) becomes the subject.",
        "Ерөнхий итгэл үнэмшлийг дамжуулахдаа believe, think, say, report, expect, know, consider, estimate зэрэг үйл үгтэй хоёр идэвхгүй бүтэц хэрэглэж болно.\n\n1) It + идэвхгүй хэв + that-өгүүлбэр: It is believed that the comet will return in 2061. (Сүүлт од 2061 онд эргэн ирнэ гэж үздэг.) It has been reported that several people were injured. (Хэд хэдэн хүн гэмтсэн гэж мэдээлсэн.)\n2) Өгүүлэгдэхүүн + идэвхгүй хэв + to-инфинитив: The comet is believed to return in 2061. Several people are reported to have been injured.\n\nХоёр дахь бүтэц ихэвчлэн илүү гоё, учир нь жинхэнэ сэдэв (сүүлт од, хэд хэдэн хүн) өгүүлэгдэхүүн болдог.",
      ),
      T(
        "Choosing the right infinitive",
        "Зөв инфинитивийг сонгох",
        "With structure 2, the infinitive shows time: to + verb for the same time or the future (He is said to live in Paris = people say he lives there now); to be + -ing for an action in progress (She is thought to be working on a new novel); to have + past participle for an earlier action (The painting is believed to have been stolen in 1990).\n\nThese forms let a writer distance themselves from a claim. Compare: The minister lied (a direct accusation) and The minister is alleged to have lied (the writer only reports the claim). Journalists use this to avoid legal problems.",
        "2-р бүтцэд инфинитив цаг хугацааг харуулна: ижил цаг эсвэл ирээдүйд to + үйл үг (He is said to live in Paris = тэр одоо тэнд амьдардаг гэдэг); үргэлжилж буй үйлдэлд to be + -ing (She is thought to be working on a new novel = тэр шинэ роман дээр ажиллаж байгаа гэж үздэг); өмнөх үйлдэлд to have + past participle (The painting is believed to have been stolen in 1990 = уг зургийг 1990 онд хулгайлсан гэж үздэг).\n\nЭдгээр хэлбэр нь зохиогчийг мэдэгдлээс зай барих боломж олгоно. Харьцуул: The minister lied (шууд буруутгал) ба The minister is alleged to have lied (зохиогч зөвхөн мэдэгдлийг дамжуулж байна). Сэтгүүлчид хуулийн асуудлаас зайлсхийхийн тулд үүнийг хэрэглэдэг.",
      ),
      N("Not every verb works in structure 2. 'It is suggested that…' is fine, but 'He is suggested to…' is wrong. Safe verbs: believe, think, say, know, report, expect, consider, estimate, allege, understand.", "Бүх үйл үг 2-р бүтцэд ордоггүй. 'It is suggested that…' зөв, харин 'He is suggested to…' буруу. Найдвартай үйл үг: believe, think, say, know, report, expect, consider, estimate, allege, understand."),
    ],
    [
      ["allege", "элэж", "to claim something without proof", "нотолгоогүйгээр мэдэгдэх, буруутгах"],
      ["estimate", "эстимэйт", "to guess a number or amount carefully", "тооцоолох, ойролцоогоор үнэлэх"],
      ["comet", "комит", "an object of ice and dust that travels around the sun", "сүүлт од"],
      ["injured", "инжэд", "hurt in an accident or attack", "гэмтсэн"],
      ["distance oneself", "дистэнс уансэлф", "to show you are not connected with something", "зай барих"],
      ["accusation", "экьюзэйшн", "a statement that someone has done wrong", "буруутгал"],
      ["widely", "уайдли", "by many people", "өргөнөөр"],
    ],
    [
      ["Genghis Khan is believed to have been buried near the Onon River.", "чингис хаан из билийвд ту хэв бийн бэрид ниэр зи онон ривэр", "Чингис хааныг Онон голын ойролцоо оршуулсан гэж үздэг."],
      ["It is estimated that over a million tourists will visit this year.", "ит из эстимэйтид зэт оувэр э миллиэн туристс уил визит зис йиэр", "Энэ жил сая гаруй жуулчин ирнэ гэж тооцоолж байна."],
      ["The company is said to be planning a merger.", "зэ кампэни из сэд ту би плэнинг э мёржэр", "Компани нэгдэх төлөвлөгөө боловсруулж байгаа гэдэг."],
      ["The suspect is alleged to have entered the building at night.", "зэ саспэкт из элэжд ту хэв энтэд зэ билдинг эт найт", "Сэжигтэн шөнө барилга руу орсон гэж буруутгагдаж байна."],
    ],
    [
      ["Rewrite: 'People say that he is very rich.'", "Дахин бич: 'People say that he is very rich.'", ["He is said being very rich.", "He is said to be very rich.", "He says to be very rich.", "It says he is very rich."], 1],
      ["Choose the correct form: 'The ship is thought ___ in 1912.'", "Зөв хэлбэрийг сонго: 'The ship is thought ___ in 1912.'", ["to sink", "sinking", "to have sunk", "to be sinking"], 2],
      ["Why might a journalist write 'He is alleged to have taken bribes'?", "Сэтгүүлч яагаад 'He is alleged to have taken bribes' гэж бичиж болох вэ?", ["To report the claim without stating it as fact", "To prove he is guilty", "To sound informal", "To show the future"], 0],
      ["Which sentence is NOT correct?", "Аль өгүүлбэр буруу вэ?", ["It is known that the bridge is unsafe.", "The bridge is known to be unsafe.", "It is reported that two people left.", "He is suggested to resign."], 3],
    ],
  ),
  L(
    "c1-describing-data",
    ["Describing data and trends", "Өгөгдөл, чиг хандлагыг тайлбарлах"],
    ["Describe graphs and statistics precisely: change, speed, proportion and comparison.", "График, статистикийг нарийн тайлбарлах: өөрчлөлт, хурд, хувь хэмжээ, харьцуулалт."],
    25,
    [
      T(
        "Verbs and nouns of change",
        "Өөрчлөлтийн үйл үг ба нэр үг",
        "Upward movement: rise, increase, grow, climb, soar (rise very fast), peak (reach the highest point). Downward: fall, decrease, decline, drop, plunge or plummet (fall very fast), bottom out (reach the lowest point). No change: remain stable, level off, plateau. Irregular: fluctuate.\n\nYou can use verb + adverb (Sales rose sharply) or adjective + noun (There was a sharp rise in sales). Adverbs of degree and speed: slightly, moderately, considerably, significantly, dramatically; gradually, steadily, rapidly, abruptly.\n\nPrepositions matter: rose BY 5% (the size of the change), rose TO 20% (the final level), a rise OF 5%, a rise IN sales, peaked AT 80%.",
        "Өсөлт: rise, increase, grow, climb, soar (маш хурдан өсөх), peak (дээд цэгтээ хүрэх). Бууралт: fall, decrease, decline, drop, plunge эсвэл plummet (маш хурдан унах), bottom out (доод цэгтээ хүрэх). Өөрчлөлтгүй: remain stable, level off, plateau. Жигд бус: fluctuate (хэлбэлзэх).\n\nҮйл үг + дайвар үг (Sales rose sharply) эсвэл тэмдэг нэр + нэр үг (There was a sharp rise in sales) хэрэглэж болно. Хэмжээ, хурдны дайвар үг: slightly, moderately, considerably, significantly, dramatically; gradually, steadily, rapidly, abruptly.\n\nУгтвар үг чухал: rose BY 5% (өөрчлөлтийн хэмжээ), rose TO 20% (эцсийн түвшин), a rise OF 5%, a rise IN sales, peaked AT 80%.",
      ),
      T(
        "Proportion and comparison",
        "Хувь хэмжээ ба харьцуулалт",
        "Fractions and proportions: a third of, almost half, the vast majority of (more than about 80%), a small minority of, roughly one in five. Multiples: doubled, tripled, a twofold / threefold increase, ten times as many.\n\nComparison: X was considerably higher than Y; X was twice as high as Y; X accounted for 40% of the total; X, by contrast, remained unchanged; the gap between X and Y narrowed / widened. A strong summary sentence begins with the overall picture: Overall, the number of herders declined steadily, while the urban population more than doubled.",
        "Бутархай ба хувь хэмжээ: a third of (гуравны нэг), almost half (бараг тал), the vast majority of (дийлэнх, ойролцоогоор 80%-аас дээш), a small minority of (цөөхөн хэсэг), roughly one in five (ойролцоогоор тав тутмын нэг). Үржвэр: doubled (хоёр дахин өссөн), tripled (гурав дахин), a twofold / threefold increase, ten times as many.\n\nХарьцуулалт: X was considerably higher than Y; X was twice as high as Y; X accounted for 40% of the total (нийтийн 40%-ийг эзэлсэн); X, by contrast, remained unchanged; the gap between X and Y narrowed / widened (зөрүү багассан / нэмэгдсэн). Хүчтэй дүгнэлт өгүүлбэр ерөнхий дүр зургаас эхэлдэг: Overall, the number of herders declined steadily, while the urban population more than doubled.",
      ),
    ],
    [
      ["soar", "сор", "to rise very quickly to a high level", "огцом өсөх"],
      ["plummet", "пламит", "to fall very quickly", "огцом унах"],
      ["fluctuate", "флакчуэйт", "to go up and down irregularly", "хэлбэлзэх"],
      ["plateau", "плэтоу", "to stay at the same level after rising", "тогтвортой түвшинд хүрэх"],
      ["proportion", "прэпоршн", "a part considered in relation to the whole", "хувь хэмжээ, эзлэх хувь"],
      ["account for", "экаунт фор", "to form a particular amount of a total", "эзлэх"],
      ["twofold", "тү-фоулд", "twice as much or as many", "хоёр дахин"],
      ["the vast majority", "зэ васт мэжорити", "almost all", "дийлэнх олонх"],
    ],
    [
      ["The number of tourists soared to a record 800,000 in 2024.", "зэ намбэр ов туристс сорд ту э рэкорд эйт хандрэд саузэнд ин твэнти твэнти-фор", "Жуулчдын тоо 2024 онд дээд амжилт болох 800,000-д хүрч огцом өссөн."],
      ["Meat prices fluctuated throughout the year.", "мийт прайсиз флакчуэйтид сруаут зэ йиэр", "Махны үнэ жилийн турш хэлбэлзсэн."],
      ["Mining accounts for roughly a quarter of the economy.", "майнинг экаунтс фор рафли э квортэр ов зи иконэми", "Уул уурхай эдийн засгийн ойролцоогоор дөрөвний нэгийг эзэлдэг."],
      ["The gap between rural and urban incomes has widened.", "зэ гэп битвийн рурэл энд ёрбэн инкамз хэз уайдэнд", "Хөдөө, хотын орлогын зөрүү нэмэгдсэн."],
    ],
    [
      ["Which verb means 'to fall very quickly'?", "Аль үйл үг 'маш хурдан унах' гэсэн утгатай вэ?", ["plateau", "plummet", "peak", "climb"], 1],
      ["Choose the correct preposition: 'Unemployment rose ___ 4% to 7%.'", "Зөв угтвар үгийг сонго: 'Unemployment rose ___ 4% to 7%.'", ["from", "by", "at", "of"], 0],
      ["'Sales doubled' means they…", "'Sales doubled' гэдэг нь борлуулалт…", ["fell by half", "stayed the same", "went up and down", "became twice as high"], 3],
      ["Which phrase describes 'more than 80%'?", "Аль хэллэг '80%-аас илүү'-г илэрхийлэх вэ?", ["a small minority", "roughly a third", "the vast majority", "almost half"], 2],
    ],
  ),
  L(
    "c1-reading-ai-in-science",
    ["Reading: Can machines do science?", "Унших: Машин шинжлэх ухаан хийж чадах уу?"],
    ["Read an opinion article about artificial intelligence in research and identify claims, evidence and hedging.", "Хиймэл оюуны судалгаан дахь үүргийн тухай үзэл бодлын нийтлэл уншиж, мэдэгдэл, нотолгоо, болгоомжлолыг ялгах."],
    30,
    [
      T(
        "The text",
        "Эх бичвэр",
        "In 2020 a computer program predicted the three-dimensional shape of proteins with an accuracy that had eluded biologists for half a century. The achievement was widely hailed as a breakthrough, and it is now estimated that the structures of over two hundred million proteins have been predicted in this way. It is tempting to conclude that machines are about to replace scientists. That conclusion, however, would be premature.\n\nWhat such programs do remarkably well is detect patterns in enormous quantities of data. What they cannot yet do is decide which questions are worth asking, design an experiment to test a surprising idea, or recognise when an unexpected result is a discovery rather than an error. These are precisely the judgements on which scientific progress has always depended.\n\nThere are also risks. Models trained on biased data may reproduce that bias, and their reasoning is often opaque, even to their creators. A finding that nobody can explain is difficult to trust and impossible to build on. The most promising future, it seems to me, is neither one in which machines replace researchers nor one in which they are ignored, but one in which the two work in partnership, each compensating for the weaknesses of the other.",
        "2020 онд нэгэн компьютерийн программ уургийн гурван хэмжээст хэлбэрийг биологичдод хагас зуун жилийн турш хүрч чадаагүй нарийвчлалтайгаар таамагласан. Энэ амжилтыг нээлт хэмээн өргөнөөр сайшаасан бөгөөд одоо ийм аргаар хоёр зуун сая гаруй уургийн бүтцийг таамагласан гэж тооцоолж байна. Машин удахгүй эрдэмтдийг орлоно гэж дүгнэх уруу таталт бий. Гэвч энэ дүгнэлт яарсан хэрэг болно.\n\nИйм программууд асар их өгөгдлөөс хэв маягийг гайхалтай сайн илрүүлдэг. Харин аль асуулт асуух нь үнэ цэнэтэй болохыг шийдэх, гэнэтийн санааг шалгах туршилт төлөвлөх, санаандгүй үр дүн алдаа биш нээлт гэдгийг таних чадвар одоохондоо тэдэнд алга. Шинжлэх ухааны дэвшил үргэлж яг эдгээр дүгнэлтээс хамаарч ирсэн.\n\nМөн эрсдэл бий. Хазайлттай өгөгдөл дээр сургасан загвар тэр хазайлтыг давтаж болох бөгөөд тэдний сэтгэлгээ ихэвчлэн бүрхэг, бүтээгчдэд нь хүртэл ойлгомжгүй байдаг. Хэн ч тайлбарлаж чадахгүй үр дүнд итгэхэд хэцүү, түүн дээр тулгуурлан цааш хөгжүүлэх боломжгүй. Миний бодлоор хамгийн ирээдүйтэй хувилбар бол машин судлаачийг орлох ч биш, тоомсорлогдохгүй байх ч биш, харин хоёул хамтран ажиллаж, нэг нь нөгөөгийнхөө сул талыг нөхөх ирээдүй юм.",
      ),
      T(
        "What to notice",
        "Юуг анзаарах вэ",
        "(1) Impersonal passive: was widely hailed as, it is now estimated that. (2) Nominalisation: the achievement, that conclusion, scientific progress. (3) Cleft-like emphasis: What such programs do remarkably well is…, What they cannot yet do is…. (4) Hedging and stance: It is tempting to conclude, would be premature, it seems to me. (5) Balanced conclusion with neither… nor… but….\n\nNotice the structure: a striking fact, a tempting but wrong conclusion, the writer's counter-argument, risks, and a balanced position. This is a classic structure for a C1 opinion essay.",
        "(1) Хүн тодорхойгүй идэвхгүй хэв: was widely hailed as, it is now estimated that. (2) Нэрлэлт: the achievement, that conclusion, scientific progress. (3) Онцлох бүтэц: What such programs do remarkably well is…, What they cannot yet do is…. (4) Болгоомжлол ба байр суурь: It is tempting to conclude, would be premature, it seems to me. (5) neither… nor… but… бүтэцтэй тэнцвэртэй дүгнэлт.\n\nБүтцийг анзаар: гайхмаар баримт, уруу татах боловч буруу дүгнэлт, зохиогчийн эсрэг аргумент, эрсдэл, тэнцвэртэй байр суурь. Энэ бол C1 түвшний үзэл бодлын эссэний сонгодог бүтэц.",
      ),
    ],
    [
      ["elude", "илүүд", "to fail to be achieved or understood by someone", "гараас мултрах, хүрч чадахгүй байх"],
      ["hail as", "хэйл эз", "to praise publicly as", "хэмээн сайшаах"],
      ["premature", "прэмэчуэр", "happening too early", "яарсан, цаг нь болоогүй"],
      ["opaque", "оупэйк", "difficult to understand or see through", "бүрхэг, ойлгомжгүй"],
      ["compensate for", "компэнсэйт фор", "to make up for a weakness", "нөхөх"],
      ["partnership", "партнэршип", "working together as partners", "түншлэл"],
      ["protein", "проутийн", "a substance in living things essential for life", "уураг"],
    ],
    [
      ["The answer eluded researchers for decades.", "зи ансэр илүүдид рисёрчэз фор дэкэйдз", "Хариулт судлаачдын гараас олон арван жил мултарсаар байсан."],
      ["It would be premature to celebrate yet.", "ит вуд би прэмэчуэр ту сэлибрэйт йэт", "Одоохондоо баярлах нь эрт байна."],
      ["The model's reasoning remains opaque.", "зэ модлз рийзнинг римэйнз оупэйк", "Загварын сэтгэлгээ ойлгомжгүй хэвээр байна."],
      ["Good teams compensate for each other's weaknesses.", "гуд тиймз компэнсэйт фор ийч азэрз уийкнэсиз", "Сайн баг бие биеийнхээ сул талыг нөхдөг."],
    ],
    [
      ["What is the writer's main argument?", "Зохиогчийн гол аргумент юу вэ?", ["Machines will soon replace scientists.", "AI is useless in science.", "AI and scientists should work together.", "Proteins are too complex to study."], 2],
      ["According to the text, what can AI programs NOT yet do well?", "Эх бичвэрийн дагуу AI программ юуг одоохондоо сайн хийж чадахгүй вэ?", ["Detect patterns in data", "Decide which questions are worth asking", "Predict protein shapes", "Process large quantities of data"], 1],
      ["Why is an 'opaque' finding a problem?", "'Opaque' үр дүн яагаад асуудал вэ?", ["It is hard to trust and build on.", "It is too expensive.", "It is always wrong.", "It is too short."], 0],
      ["'That conclusion would be premature' means the conclusion is…", "'That conclusion would be premature' гэдэг нь дүгнэлт…", ["correct and final", "boring", "based on peer review", "made too early"], 3],
    ],
  ),
];

/* ───────────── Module 3: Law and rights ───────────── */

const m3 = [
  L(
    "c1-law-vocabulary",
    ["Law, justice and rights", "Хууль, шударга ёс, эрх"],
    ["The core vocabulary of courts, crime, civil disputes and human rights.", "Шүүх, гэмт хэрэг, иргэний маргаан, хүний эрхийн үндсэн үгсийн сан."],
    25,
    [
      T(
        "Criminal and civil law",
        "Эрүүгийн ба иргэний хууль",
        "Criminal law deals with offences against society: theft, fraud, assault. The police arrest a suspect; the prosecution charges them with an offence; in court the defendant pleads guilty or not guilty; the judge or jury reaches a verdict; if convicted, the offender receives a sentence (a fine, community service, imprisonment). If the evidence is weak, the defendant is acquitted.\n\nCivil law deals with disputes between people or organisations: contracts, property, divorce, compensation. One party sues another; the claimant (or plaintiff) asks for damages (money as compensation). Many civil cases are settled out of court.",
        "Эрүүгийн хууль нийгмийн эсрэг гэмт хэргийг авч үздэг: хулгай, залилан, халдлага. Цагдаа сэжигтнийг arrest (баривчлах); prosecution (яллах тал) гэмт хэрэгт charge (ял тулгах); шүүх дээр defendant (шүүгдэгч) гэм буруугаа хүлээх эсвэл үгүйсгэх (plead guilty / not guilty); шүүгч эсвэл тангарагтны шүүх verdict (шийдвэр) гаргах; convicted (гэм буруутай нь тогтоогдвол) гэмт этгээд sentence (ял): торгууль, нийтэд тустай ажил, хорих ял авна. Нотолгоо сул бол шүүгдэгчийг acquit (цагаатгах).\n\nИргэний хууль хүмүүс, байгууллагуудын хоорондох маргааныг авч үздэг: гэрээ, өмч хөрөнгө, гэр бүл цуцлалт, нөхөн төлбөр. Нэг тал нөгөөгөө sue (шүүхэд нэхэмжлэх); claimant эсвэл plaintiff (нэхэмжлэгч) damages (хохирлын нөхөн төлбөр) шаардана. Олон иргэний хэрэг шүүхээс гадуур эвлэрлээр (settled out of court) шийдэгддэг.",
      ),
      T(
        "Rights and their limits",
        "Эрх ба түүний хязгаар",
        "Human rights include freedom of expression, freedom of assembly, the right to a fair trial and the right to privacy. Rights can be upheld (protected), violated or infringed (broken), and restricted (limited, often for reasons of public safety). People can exercise a right (use it) or waive a right (choose not to use it).\n\nUseful collocations: to break / obey / enforce the law; to be above the law (not subject to it); a loophole (a gap in the law that allows people to avoid it); the rule of law (the principle that everyone, including the government, must follow the law); to be held accountable.",
        "Хүний эрхэд үзэл бодлоо чөлөөтэй илэрхийлэх эрх, жагсаал цуглаан хийх эрх, шударга шүүхээр шүүлгэх эрх, хувийн нууцаа хамгаалуулах эрх багтана. Эрхийг uphold (хамгаалах), violate эсвэл infringe (зөрчих), restrict (хязгаарлах, ихэвчлэн нийтийн аюулгүй байдлын үүднээс) гэж болно. Хүн эрхээ exercise (хэрэгжүүлэх) эсвэл waive (эрхээсээ татгалзах) боломжтой.\n\nХэрэгтэй хэллэг: break / obey / enforce the law (хууль зөрчих / дагах / хэрэгжүүлэх); be above the law (хуулиас дээгүүр байх); loophole (хуулийн цоорхой); the rule of law (засгийн газар ч гэсэн хуулийг дагах ёстой гэх зарчим, хууль дээдлэх ёс); be held accountable (хариуцлага хүлээлгэх).",
      ),
      N("'Sentence' has two meanings: a grammatical sentence and a punishment. 'He was sentenced to five years' means he received a five-year prison sentence.", "'Sentence' хоёр утгатай: өгүүлбэр ба ял. 'He was sentenced to five years' гэвэл тэр таван жилийн хорих ял авсан гэсэн үг."),
    ],
    [
      ["defendant", "дифэндэнт", "the person accused in a court case", "шүүгдэгч, хариуцагч"],
      ["verdict", "вёрдикт", "the official decision of a court", "шүүхийн шийдвэр"],
      ["acquit", "эквит", "to decide officially that someone is not guilty", "цагаатгах"],
      ["sue", "сүү", "to take legal action to get money or a decision", "шүүхэд нэхэмжлэх"],
      ["damages", "дэмижиз", "money paid as compensation for harm", "хохирлын нөхөн төлбөр"],
      ["infringe", "инфринж", "to break a law or limit someone's rights", "зөрчих"],
      ["loophole", "лүүпхоул", "a gap in the law that lets people avoid it", "хуулийн цоорхой"],
      ["accountable", "экаунтэбл", "responsible and required to explain your actions", "хариуцлага хүлээх"],
    ],
    [
      ["The jury took three days to reach a verdict.", "зэ жуэри түк срий дэйз ту рийч э вёрдикт", "Тангарагтны шүүх шийдвэр гаргахад гурван өдөр зарцуулсан."],
      ["She sued the company for unfair dismissal.", "ши сүүд зэ кампэни фор анфэр дисмисэл", "Тэр компанийг шударга бусаар ажлаас халсан гэж шүүхэд өгсөн."],
      ["The new law closes a loophole used by tax avoiders.", "зэ нью ло клоузиз э лүүпхоул юзд бай тэкс эвойдэз", "Шинэ хууль татвараас зайлсхийгчдийн ашигладаг цоорхойг хаадаг."],
      ["No one, not even a president, is above the law.", "ноу уан, нот ийвн э прэзидэнт, из эбав зэ ло", "Хэн ч, бүр ерөнхийлөгч ч хуулиас дээгүүр байдаггүй."],
    ],
    [
      ["If a defendant is 'acquitted', they are…", "Шүүгдэгчийг 'acquitted' гэвэл тэр…", ["sent to prison", "found not guilty", "fined", "arrested again"], 1],
      ["In a civil case, the claimant usually asks for…", "Иргэний хэрэгт нэхэмжлэгч ихэвчлэн юу шаарддаг вэ?", ["a prison sentence", "a jury", "damages", "a confession"], 2],
      ["A 'loophole' is…", "'Loophole' гэдэг нь…", ["a gap in the law", "a type of prison", "a court official", "a guilty verdict"], 0],
      ["Which verb means 'to break someone's rights'?", "Аль үйл үг 'хэн нэгний эрхийг зөрчих' гэсэн утгатай вэ?", ["uphold", "exercise", "waive", "infringe"], 3],
    ],
  ),
  L(
    "c1-formal-obligation",
    ["Formal obligation and permission", "Албан ёсны үүрэг ба зөвшөөрөл"],
    ["Use the formal language of rules and contracts: shall, be required to, be entitled to, be prohibited from.", "Дүрэм, гэрээний албан хэл хэрэглэх: shall, be required to, be entitled to, be prohibited from."],
    25,
    [
      T(
        "Beyond must and can",
        "Must, can-аас цааш",
        "Contracts, regulations and official notices rarely use must and can. Instead they use:\nObligation: shall (in legal documents: The tenant shall pay the rent monthly), be required to, be obliged to, be under an obligation to, it is compulsory / mandatory to.\nPermission and rights: may (Visitors may take photographs), be entitled to (You are entitled to a refund), be permitted to, have the right to.\nProhibition: shall not, may not, be prohibited from + -ing, be forbidden to, it is not permitted to.\nNo obligation: be under no obligation to, it is optional / not compulsory.",
        "Гэрээ, журам, албан мэдэгдэлд must, can ховор хэрэглэгддэг. Оронд нь:\nҮүрэг: shall (хуулийн баримт бичигт: The tenant shall pay the rent monthly = Түрээслэгч түрээсийн төлбөрийг сар бүр төлнө), be required to, be obliged to, be under an obligation to, it is compulsory / mandatory to.\nЗөвшөөрөл ба эрх: may (Visitors may take photographs = Зочид зураг авч болно), be entitled to (You are entitled to a refund = Та мөнгөө буцаан авах эрхтэй), be permitted to, have the right to.\nХориглол: shall not, may not, be prohibited from + -ing, be forbidden to, it is not permitted to.\nҮүрэггүй: be under no obligation to, it is optional / not compulsory.",
      ),
      T(
        "Register and tone",
        "Хэв маяг ба өнгө аяс",
        "Compare the same rule in three registers. Informal: You can't smoke here. Neutral: Smoking isn't allowed. Formal: Smoking is strictly prohibited on these premises.\n\nIn formal letters, these structures sound polite but firm: Under the terms of the contract, you are obliged to give one month's notice. I understand that I am entitled to a full refund. Please note that you are under no obligation to reply.\n\nNotice the noun-heavy phrases common in legal English: in accordance with (following), under the terms of (according to the conditions of), with effect from (starting on), notwithstanding (despite), hereby (by this document).",
        "Нэг дүрмийг гурван хэв маягаар харьцуул. Албан бус: You can't smoke here. Төвийг сахисан: Smoking isn't allowed. Албан: Smoking is strictly prohibited on these premises. (Энэ байранд тамхи татахыг хатуу хориглоно.)\n\nАлбан захидалд эдгээр бүтэц эелдэг боловч хатуу сонсогддог: Under the terms of the contract, you are obliged to give one month's notice. (Гэрээний нөхцлийн дагуу та нэг сарын өмнө мэдэгдэх үүрэгтэй.) I understand that I am entitled to a full refund. Please note that you are under no obligation to reply.\n\nХуулийн англи хэлэнд түгээмэл нэр үгийн хэллэгүүдийг анзаар: in accordance with (...-ийн дагуу), under the terms of (нөхцлийн дагуу), with effect from (...-аас эхлэн хүчин төгөлдөр), notwithstanding (үл харгалзан), hereby (үүгээр).",
      ),
      N("'Shall' in everyday British English is mostly used for offers and suggestions (Shall I open the window?). In contracts it expresses a legal duty. Do not use it for duties in ordinary speech.", "Өдөр тутмын Британи англид 'shall' ихэвчлэн санал болгох, санал тавихад хэрэглэгддэг (Shall I open the window?). Гэрээнд хуулийн үүргийг илэрхийлнэ. Энгийн ярианд үүргийг илэрхийлэхэд бүү хэрэглэ."),
    ],
    [
      ["mandatory", "мэндэтэри", "required by a rule or law", "заавал биелүүлэх"],
      ["entitled to", "интайтлд ту", "having the right to something", "...-ийн эрхтэй"],
      ["prohibited", "прэхибитид", "officially not allowed", "хориотой"],
      ["premises", "прэмисиз", "a building and its land", "байр, талбай"],
      ["notice", "ноутис", "a warning that something will end or change", "урьдчилсан мэдэгдэл"],
      ["in accordance with", "ин экордэнс уиз", "following a rule or wish", "...-ийн дагуу"],
      ["notwithstanding", "нотуизстэндинг", "despite", "үл харгалзан"],
    ],
    [
      ["All passengers are required to wear a seat belt.", "ол пэсинжэз ар рикуайэд ту уэр э сийт бэлт", "Бүх зорчигч хамгаалах бүс зүүх шаардлагатай."],
      ["Employees are entitled to 15 days' paid leave per year.", "имплойийз ар интайтлд ту фифтийн дэйз пэйд лийв пёр йиэр", "Ажилтнууд жилд 15 хоногийн цалинтай чөлөө авах эрхтэй."],
      ["Visitors are prohibited from feeding the animals.", "визитэз ар прэхибитид фром фийдинг зи энимэлз", "Зочдод амьтдыг хооллохыг хориглоно."],
      ["You are under no obligation to buy anything.", "ю ар андэр ноу облигэйшн ту бай энисинг", "Та юу ч худалдаж авах үүрэггүй."],
    ],
    [
      ["Choose the formal equivalent of 'You don't have to pay.'", "'You don't have to pay.'-ийн албан хувилбарыг сонго.", ["You are under no obligation to pay.", "You are prohibited from paying.", "You shall pay.", "You are entitled to pay not."], 0],
      ["'Be entitled to' expresses…", "'Be entitled to' юуг илэрхийлдэг вэ?", ["prohibition", "a right", "an obligation", "a suggestion"], 1],
      ["Complete: 'Guests are prohibited from ___ in the rooms.'", "Нөхөж бич: 'Guests are prohibited from ___ in the rooms.'", ["smoke", "to smoke", "smoked", "smoking"], 3],
      ["In a contract, 'The buyer shall pay within 30 days' expresses…", "Гэрээнд 'The buyer shall pay within 30 days' юуг илэрхийлдэг вэ?", ["an offer", "a prediction", "a legal duty", "a possibility"], 2],
    ],
  ),
  L(
    "c1-formal-conditions",
    ["Conditions in formal English", "Албан англи хэл дэх нөхцөл"],
    ["Express conditions precisely with provided that, unless, in the event of, on condition that and otherwise.", "Provided that, unless, in the event of, on condition that, otherwise ашиглан нөхцлийг нарийн илэрхийлэх."],
    25,
    [
      T(
        "Alternatives to if",
        "If-ийн орлуулагчид",
        "Formal texts use a range of conditional links, each with a slightly different meaning:\nprovided (that) / providing / on condition that / as long as = only if (a strict condition): You may borrow the equipment provided that you return it by Friday.\nunless = except if: The offer is not valid unless you register online.\nin the event of + noun / in the event that = if something (usually bad) happens: In the event of fire, use the stairs.\nin case = as a precaution: Keep a copy in case the original is lost. (Not the same as if!)\nsupposing / suppose = imagine that: Supposing the flight is cancelled, what will we do?\notherwise = if not: Book early; otherwise, you may not get a seat.",
        "Албан бичвэрт нөхцлийн олон холбоос хэрэглэдэг, тус бүр арай өөр утгатай:\nprovided (that) / providing / on condition that / as long as = зөвхөн ...бол (хатуу нөхцөл): You may borrow the equipment provided that you return it by Friday. (Баасан гарагт буцааж өгөх нөхцөлтэйгээр та тоног төхөөрөмжийг зээлж болно.)\nunless = ...хэрэв үгүй бол: The offer is not valid unless you register online. (Цахимаар бүртгүүлээгүй бол санал хүчингүй.)\nin the event of + нэр үг / in the event that = (ихэвчлэн муу зүйл) тохиолдвол: In the event of fire, use the stairs.\nin case = урьдчилан сэргийлж: Keep a copy in case the original is lost. (If-тэй адил биш!)\nsupposing / suppose = ...гэж төсөөлье: Supposing the flight is cancelled, what will we do?\notherwise = эс тэгвэл: Book early; otherwise, you may not get a seat.",
      ),
      T(
        "Tense and word order",
        "Цаг ба үгийн дараалал",
        "After these links we use a present tense for future meaning, just as with if: Provided that the weather is good, the ceremony will take place outdoors (not will be).\n\nIn very formal English, should can replace if for an unlikely event, with inversion: Should you require further information, please contact us. = If you require… Similarly: Were the contract to be cancelled, the deposit would be returned. Had the parties agreed earlier, the case would never have reached court.\n\nAvoid a common error: unless already contains 'not'. Say Unless you hurry, you'll miss the bus, not Unless you don't hurry.",
        "Эдгээр холбоосын дараа if-тэй адил ирээдүйн утгад одоогийн цаг хэрэглэнэ: Provided that the weather is good, the ceremony will take place outdoors (will be биш).\n\nМаш албан англид магадлал багатай үйл явдалд if-ийн оронд should-ийг урвуу эрэмбээр хэрэглэж болно: Should you require further information, please contact us. = If you require… Үүнтэй адил: Were the contract to be cancelled, the deposit would be returned. (Гэрээ цуцлагдвал барьцаа буцаагдана.) Had the parties agreed earlier, the case would never have reached court. (Талууд эрт тохиролцсон бол хэрэг шүүхэд хүрэхгүй байсан.)\n\nТүгээмэл алдаанаас зайлсхий: unless дотроо 'not' агуулдаг. Unless you hurry, you'll miss the bus гэ, Unless you don't hurry гэж бүү хэл.",
      ),
      N("'In case' and 'if' are different. 'Take an umbrella in case it rains' = take it now, as a precaution. 'Take an umbrella if it rains' = take it only when it is raining.", "'In case' ба 'if' өөр. 'Take an umbrella in case it rains' = бороо орж магадгүй тул одоо ав. 'Take an umbrella if it rains' = бороо орж байвал л ав."),
    ],
    [
      ["provided that", "прэвайдид зэт", "only if", "...нөхцөлтэйгээр, зөвхөн ...бол"],
      ["in the event of", "ин зи ивэнт ов", "if something happens", "...тохиолдолд"],
      ["precaution", "прикошн", "an action taken to prevent a problem", "урьдчилан сэргийлэх арга хэмжээ"],
      ["deposit", "дипозит", "money paid in advance as security", "барьцаа"],
      ["valid", "вэлид", "officially acceptable", "хүчин төгөлдөр"],
      ["require", "рикуайэ", "to need", "шаардах"],
      ["ceremony", "сэримэни", "a formal public event", "ёслол"],
    ],
    [
      ["You can join the trip on condition that you have travel insurance.", "ю кэн жойн зэ трип он кэндишн зэт ю хэв трэвл иншуэрэнс", "Аяллын даатгалтай бол аялалд нэгдэж болно."],
      ["In the event of a delay, passengers will be informed by text.", "ин зи ивэнт ов э дилэй, пэсинжэз уил би информд бай тэкст", "Саатал гарвал зорчигчдод мессежээр мэдэгдэнэ."],
      ["Should you have any questions, please do not hesitate to call.", "шуд ю хэв эни квэсчнз, плийз ду нот хэзитэйт ту кол", "Асуулт байвал залгахаас бүү эргэлз."],
      ["Save your work often; otherwise, you may lose it.", "сэйв ёр уёрк офн; азэрвайз, ю мэй лүүз ит", "Ажлаа байнга хадгал; эс тэгвэл алдаж магадгүй."],
    ],
    [
      ["Choose the correct sentence.", "Зөв өгүүлбэрийг сонго.", ["Unless you don't book, you won't get a room.", "Unless you book, you won't get a room.", "Unless you will book, you get a room.", "Unless booking, you won't get a room."], 1],
      ["'Should you need help, call this number' means…", "'Should you need help, call this number' гэдэг нь…", ["You must need help.", "You ought to call.", "If you need help, call this number.", "You should not call."], 2],
      ["Which link expresses a precaution?", "Аль холбоос урьдчилан сэргийлэхийг илэрхийлдэг вэ?", ["in case", "unless", "otherwise", "provided that"], 0],
      ["Complete: 'Provided that the funds ___ approved, work will start in May.'", "Нөхөж бич: 'Provided that the funds ___ approved, work will start in May.'", ["will be", "would be", "being", "are"], 3],
    ],
  ),
  L(
    "c1-formal-complaint",
    ["Writing a formal complaint", "Албан гомдол бичих"],
    ["Write a firm, polite complaint letter that states the facts, refers to your rights and requests a clear remedy.", "Баримтаа тодорхой дурдаж, эрхдээ тулгуурлан, тодорхой шийдэл шаардсан хатуу боловч эелдэг гомдлын захидал бичих."],
    30,
    [
      T(
        "Structure of the letter",
        "Захидлын бүтэц",
        "1) Opening: Dear Sir or Madam (if you do not know the name) / Dear Ms Lee. State the purpose at once: I am writing to complain about… / I wish to draw your attention to….\n2) Facts: what you bought or booked, when, the reference number, and what went wrong. Be specific and chronological. Avoid emotional language.\n3) Impact and rights: explain the consequences (As a result, I was forced to…) and refer to the terms (Under the terms of your guarantee, I am entitled to…).\n4) Remedy: say exactly what you want and by when (I would therefore request a full refund within fourteen days).\n5) Closing: I look forward to your prompt reply. Yours faithfully (if you began with Sir or Madam) / Yours sincerely (if you used a name).",
        "1) Эхлэл: Dear Sir or Madam (нэрийг нь мэдэхгүй бол) / Dear Ms Lee. Зорилгоо шууд хэл: I am writing to complain about… / I wish to draw your attention to….\n2) Баримт: юу худалдан авсан эсвэл захиалсан, хэзээ, дугаар, юу болсон. Тодорхой, цаг хугацааны дарааллаар бич. Сэтгэл хөдлөлийн үгнээс зайлсхий.\n3) Үр дагавар ба эрх: үр дагаврыг тайлбарла (As a result, I was forced to… = Үүний улмаас би ...-хад хүрсэн), нөхцөлд иш тат (Under the terms of your guarantee, I am entitled to…).\n4) Шийдэл: яг юу хүсэж байгаа, хэзээ гэдгээ хэл (I would therefore request a full refund within fourteen days).\n5) Төгсгөл: I look forward to your prompt reply. Yours faithfully (Sir or Madam гэж эхэлсэн бол) / Yours sincerely (нэрээр нь хандсан бол).",
      ),
      T(
        "Model paragraph and tone",
        "Жишээ догол мөр ба өнгө аяс",
        "On 3 March I booked a twin room for two nights at your hotel (booking reference KH2291). On arrival, however, we were informed that the room had been given to other guests and were offered a single room at the back of the building. Despite assurances that the matter would be resolved the following morning, no alternative was provided. As a result, we were obliged to find another hotel at considerable extra cost.\n\nTone tips: be firm, not rude. Replace You lied to us with We were given inaccurate information. Replace This is a disgrace with I find this level of service unacceptable. Use the passive to focus on the problem rather than blaming one person: The room had been given to other guests.",
        "3-р сарын 3-нд би танай зочид буудалд хоёр ортой өрөөг хоёр шөнөөр захиалсан (захиалгын дугаар KH2291). Гэвч ирэхэд өрөөг өөр зочдод өгсөн гэж мэдэгдэн, барилгын ар талд нэг ортой өрөө санал болгосон. Маргааш өглөө нь асуудлыг шийднэ гэж баталсан хэдий ч өөр хувилбар олгосонгүй. Үүний улмаас бид нэлээд их нэмэлт зардал гарган өөр зочид буудал хайхаас аргагүй болсон.\n\nӨнгө аясын зөвлөгөө: хатуу бай, бүдүүлэг бүү бай. You lied to us-ийн оронд We were given inaccurate information гэ. This is a disgrace-ийн оронд I find this level of service unacceptable гэ. Нэг хүнийг буруутгахын оронд асуудалд анхаарахын тулд идэвхгүй хэв хэрэглэ: The room had been given to other guests.",
      ),
      N("Never write a complaint while angry. Write a draft, wait an hour, then remove every sentence that expresses feelings rather than facts.", "Уурласан үедээ хэзээ ч гомдол бүү бич. Ноорог бичиж, нэг цаг хүлээгээд, баримт биш харин мэдрэмж илэрхийлсэн өгүүлбэр бүрийг хас."),
    ],
    [
      ["remedy", "рэмэди", "a way of putting a problem right", "шийдэл, засах арга"],
      ["refund", "рийфанд", "money given back", "буцаан олголт"],
      ["assurance", "эшуэрэнс", "a promise that something is true or will happen", "баталгаа, амлалт"],
      ["resolve", "ризолв", "to solve a problem", "шийдвэрлэх"],
      ["inaccurate", "инэкьюрэт", "not correct", "буруу, нарийн биш"],
      ["unacceptable", "анэксэптэбл", "too bad to be allowed", "хүлээн зөвшөөрөх аргагүй"],
      ["prompt", "промпт", "done quickly, without delay", "шуурхай"],
    ],
    [
      ["I am writing to complain about the service I received on 12 May.", "ай эм райтинг ту кэмплэйн эбаут зэ сёрвис ай рисийвд он зэ твэлфс ов мэй", "Би 5-р сарын 12-нд авсан үйлчилгээний талаар гомдол гаргахаар бичиж байна."],
      ["Despite several phone calls, the matter has not been resolved.", "диспайт сэврэл фоун колз, зэ мэтэр хэз нот бийн ризолвд", "Хэд хэдэн удаа утсаар ярьсан ч асуудал шийдэгдээгүй байна."],
      ["I would therefore request a full refund.", "ай вуд зэрфор рикуэст э фул рийфанд", "Тиймээс би бүрэн буцаан олголт хүсч байна."],
      ["I look forward to your prompt reply.", "ай лук форвэд ту ёр промпт риплай", "Таны шуурхай хариуг хүлээж байна."],
    ],
    [
      ["If you begin 'Dear Sir or Madam', you should end with…", "'Dear Sir or Madam' гэж эхэлсэн бол юугаар төгсгөх вэ?", ["Yours sincerely", "Best wishes", "Yours faithfully", "Cheers"], 2],
      ["Which sentence has the most appropriate tone?", "Аль өгүүлбэрийн өнгө аяс хамгийн тохиромжтой вэ?", ["You are liars and cheats.", "I find this level of service unacceptable.", "This hotel is a total joke.", "I hate your company."], 1],
      ["What should the final part of the body state?", "Үндсэн хэсгийн сүүлд юуг тодорхой дурдах ёстой вэ?", ["The remedy you want and a deadline", "Your life story", "Your feelings about the staff", "A threat"], 0],
      ["Why use the passive in 'The room had been given to other guests'?", "'The room had been given to other guests'-д яагаад идэвхгүй хэв хэрэглэсэн бэ?", ["It is shorter.", "It is informal.", "It shows the future.", "It focuses on the problem, not on blaming a person."], 3],
    ],
  ),
  L(
    "c1-legal-advice-dialogue",
    ["Dialogue: Knowing your rights", "Харилцан яриа: Эрхээ мэдэх нь"],
    ["Follow a conversation between a tenant and a legal adviser, and practise formal obligation and conditions in context.", "Түрээслэгч ба хуулийн зөвлөхийн яриаг сонсож, албан үүрэг, нөхцлийн хэлбэрийг нөхцөл байдалд дадлагажуулах."],
    30,
    [
      T(
        "The dialogue",
        "Харилцан яриа",
        "ADVISER: Good morning. How can I help?\nSARNAI: My landlord wants to keep my whole deposit. He says the flat needs repainting, but it was like that when I moved in.\nADVISER: I see. Did you sign a tenancy agreement?\nSARNAI: Yes, a one-year contract. It ended last month.\nADVISER: And was there an inventory, a list of the flat's condition, when you moved in?\nSARNAI: There was, and I took photos too.\nADVISER: That's very helpful. Under most tenancy agreements, a landlord is entitled to deduct money only for damage beyond normal wear and tear. Faded paint after a year would normally count as wear and tear.\nSARNAI: So he can't keep it?\nADVISER: Not unless he can show that you caused the damage. I'd suggest writing to him formally, enclosing the photos and the inventory, and asking for the deposit to be returned within fourteen days.\nSARNAI: And if he refuses?\nADVISER: In that event, you'd be entitled to take the matter to the small claims court. Provided your evidence is as clear as you say, you'd have a strong case. Many landlords settle as soon as they receive a formal letter.\nSARNAI: Should I mention the court in my letter?\nADVISER: You may, but keep it neutral: simply state that, should the deposit not be returned, you will have no option but to pursue the matter further.",
        "ЗӨВЛӨХ: Өглөөний мэнд. Юугаар туслах вэ?\nСАРНАЙ: Байрны эзэн маань миний барьцааг бүхэлд нь авч үлдэхийг хүсэж байна. Байрыг дахин будах шаардлагатай гэх юм, гэхдээ намайг нүүж ороход ийм байсан.\nЗӨВЛӨХ: Ойлголоо. Та түрээсийн гэрээнд гарын үсэг зурсан уу?\nСАРНАЙ: Тийм, нэг жилийн гэрээ. Өнгөрсөн сард дууссан.\nЗӨВЛӨХ: Нүүж ороход тооллого, өөрөөр хэлбэл байрны байдлын жагсаалт байсан уу?\nСАРНАЙ: Байсан, би бас зураг авсан.\nЗӨВЛӨХ: Маш тустай. Ихэнх түрээсийн гэрээний дагуу байрны эзэн зөвхөн хэвийн элэгдлээс илүү гэмтлийн төлөө мөнгө суутгах эрхтэй. Нэг жилийн дараа будаг бүдгэрэх нь ихэвчлэн хэвийн элэгдэлд тооцогдоно.\nСАРНАЙ: Тэгэхээр тэр авч үлдэж чадахгүй гэж үү?\nЗӨВЛӨХ: Та гэмтээсэн гэдгийг харуулж чадахгүй л бол үгүй. Түүнд албан ёсоор захидал бичиж, зураг, тооллогыг хавсаргаад, барьцааг арван дөрөв хоногийн дотор буцааж өгөхийг хүсэхийг зөвлөж байна.\nСАРНАЙ: Тэр татгалзвал яах вэ?\nЗӨВЛӨХ: Тэр тохиолдолд та асуудлыг жижиг нэхэмжлэлийн шүүхэд гаргах эрхтэй. Таны нотолгоо таны хэлж байгаа шиг тодорхой бол таны хэрэг хүчтэй. Олон байрны эзэд албан захидал авмагцаа эвлэрдэг.\nСАРНАЙ: Захидалдаа шүүхийн тухай дурдах уу?\nЗӨВЛӨХ: Болно, гэхдээ төвийг сахисан байлга: зүгээр л барьцааг буцааж өгөхгүй бол асуудлыг цааш нь үргэлжлүүлэхээс өөр аргагүй гэдгээ дурд.",
      ),
      T(
        "Language in use",
        "Хэрэглээн дэх хэл",
        "Find these in the dialogue: be entitled to deduct (a right), not unless he can show (a strict condition), in that event (= if that happens), provided your evidence is… (= only if), should the deposit not be returned (formal inverted condition), have no option but to (= be forced to), pursue the matter further (= take further action).\n\nAlso useful: wear and tear (the normal damage caused by use), an inventory (a detailed list), the small claims court (a simple court for disputes about small amounts of money), settle (agree to end a dispute).",
        "Харилцан ярианаас эдгээрийг ол: be entitled to deduct (эрх), not unless he can show (хатуу нөхцөл), in that event (= тэр тохиолдолд), provided your evidence is… (= зөвхөн ...бол), should the deposit not be returned (албан урвуу нөхцөл), have no option but to (= ...хэхээс өөр аргагүй), pursue the matter further (= цаашид арга хэмжээ авах).\n\nМөн хэрэгтэй: wear and tear (хэрэглээнээс үүдэх хэвийн элэгдэл), inventory (дэлгэрэнгүй жагсаалт, тооллого), the small claims court (бага дүнтэй маргааныг хянадаг энгийн шүүх), settle (маргааныг эвлэрлээр дуусгах).",
      ),
    ],
    [
      ["landlord", "лэндлорд", "a person who rents out property", "байрны эзэн, түрээслүүлэгч"],
      ["tenancy agreement", "тэнэнси эгриймэнт", "a contract for renting a home", "түрээсийн гэрээ"],
      ["inventory", "инвэнтэри", "a detailed list of items and their condition", "тооллого, жагсаалт"],
      ["deduct", "дидакт", "to take an amount away from a total", "суутгах"],
      ["wear and tear", "уэр энд тэр", "normal damage from everyday use", "хэвийн элэгдэл"],
      ["enclose", "инклоуз", "to put something in the same envelope or email", "хавсаргах"],
      ["pursue", "пэсьюү", "to continue trying to achieve something", "үргэлжлүүлэн хөөцөлдөх"],
    ],
    [
      ["The landlord deducted the cost of a broken window.", "зэ лэндлорд дидактид зэ кост ов э броукэн уиндоу", "Байрны эзэн хагарсан цонхны зардлыг суутгасан."],
      ["Please find enclosed a copy of the inventory.", "плийз файнд инклоузд э копи ов зи инвэнтэри", "Тооллогын хуулбарыг хавсаргав."],
      ["Faded paint is usually considered wear and tear.", "фэйдид пэйнт из южуэли кэнсидэд уэр энд тэр", "Бүдгэрсэн будгийг ихэвчлэн хэвийн элэгдэл гэж үздэг."],
      ["I will have no option but to pursue the matter further.", "ай уил хэв ноу опшн бат ту пэсьюү зэ мэтэр фёрзэр", "Асуудлыг цааш нь хөөцөлдөхөөс өөр аргагүй болно."],
    ],
    [
      ["Why does the adviser think Sarnai has a strong case?", "Зөвлөх яагаад Сарнайн хэргийг хүчтэй гэж үзэж байна вэ?", ["The landlord is new.", "She has photos and an inventory.", "The contract is still running.", "She painted the flat."], 1],
      ["'Wear and tear' refers to…", "'Wear and tear' гэдэг нь…", ["deliberate damage", "a type of contract", "normal damage from use", "a court fee"], 2],
      ["What does the adviser suggest as the first step?", "Зөвлөх эхний алхамд юу санал болгож байна вэ?", ["Write a formal letter with evidence", "Go straight to court", "Repaint the flat", "Stop paying rent"], 0],
      ["'Should the deposit not be returned' is equivalent to…", "'Should the deposit not be returned' нь…-тэй дүйнэ.", ["The deposit should be returned.", "The deposit must not be returned.", "Although the deposit is returned", "If the deposit is not returned"], 3],
    ],
  ),
];

export const englishC1Part3: Module[] = [
  mod(2, "science-and-technology", bi("Science and technology", "Шинжлэх ухаан ба технологи"), bi("The language of research, nominalisation, the impersonal passive, describing data, and a reading on AI in science.", "Судалгааны хэл, нэрлэлт, хүн тодорхойгүй идэвхгүй хэв, өгөгдөл тайлбарлах, шинжлэх ухаан дахь хиймэл оюуны тухай уншлага."), m2),
  mod(3, "law-and-rights", bi("Law and rights", "Хууль ба эрх"), bi("Courts and rights, formal obligation and permission, formal conditions, a complaint letter and a dialogue about tenants' rights.", "Шүүх ба эрх, албан үүрэг ба зөвшөөрөл, албан нөхцөл, гомдлын захидал, түрээслэгчийн эрхийн тухай яриа."), m3),
];
