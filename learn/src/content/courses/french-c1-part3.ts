import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Advanced C1, modules 5–6 (presentations; advanced listening). For Mongolian speakers. To be checked by a French teacher. */

const m5 = [
  FL(
    "fc1-structuring-a-talk",
    ["Structuring a talk for a French audience", "Франц сонсогчдод зориулсан илтгэлийн бүтэц"],
    ["Clarity, a visible plan and a strong opening.", "Тодорхой байдал, харагдахуйц төлөвлөгөө, хүчтэй эхлэл."],
    16,
    [
      T(
        "L'exposé à la française",
        "Франц маягийн илтгэл",
        "French audiences expect a visible structure, often in two or three parts, announced at the start and recalled during the talk.\nOpening (l'accroche): a question, a surprising figure, a quotation, an anecdote. « Saviez-vous que la Mongolie compte trois fois plus de chevaux que d'habitants ? »\nAnnounce: Mon intervention s'articulera autour de trois axes. Je commencerai par…, puis j'aborderai…, avant de conclure sur…\nDuring: Comme je l'ai mentionné tout à l'heure… J'y reviendrai. Ouvrons une parenthèse. (Let me digress.) Fermons la parenthèse.\nEnding: Pour conclure, je retiendrai trois idées… Je terminerai par une question… Je vous remercie et je suis prêt(e) à répondre à vos questions.\nTone: more formal than in English-speaking countries; jokes are welcome but should be subtle.",
        "Франц сонсогчид харагдахуйц бүтцийг хүлээдэг, ихэвчлэн хоёр эсвэл гурван хэсэгтэй, эхэнд нь зарлаж, илтгэлийн явцад сануулдаг.\нЭхлэл (l'accroche): асуулт, гайхмаар тоо, ишлэл, явдал. « Saviez-vous que la Mongolie compte trois fois plus de chevaux que d'habitants ? » (Монголд хүнээсээ гурав дахин олон адуу байдгийг та мэдэх үү?)\нЗарлах: Mon intervention s'articulera autour de trois axes. (Миний илтгэл гурван чиглэлтэй.) Je commencerai par…, puis j'aborderai…, avant de conclure sur…\нЯвцад: Comme je l'ai mentionné tout à l'heure… (Сая дурдсанчлан…) J'y reviendrai. (Үүн рүү буцаж орно.) Ouvrons une parenthèse. (Хажуугаар нь нэг зүйл хэлье.) Fermons la parenthèse.\нТөгсгөл: Pour conclure, je retiendrai trois idées… (Дүгнэхэд гурван санааг онцолъё…) Je terminerai par une question… Je vous remercie et je suis prêt(e) à répondre à vos questions.\нӨнгө аяс: англи хэлт орнуудаас илүү албан; хошигнол таатай боловч нарийн байх ёстой.",
      ),
    ],
    [
      ["l'intervention (f)", "лэнтэрвансьон", "talk, contribution", "илтгэл, үг"],
      ["s'articuler autour de", "сартикюлэ отур дө", "to be structured around", "… -ын эргэн тойронд бүтэх"],
      ["l'axe (m)", "лакс", "line, theme (of a talk)", "чиглэл"],
      ["tout à l'heure", "ту та лөр", "earlier / a moment ago", "сая, саяхан"],
      ["ouvrir une parenthèse", "уврир үн парантэз", "to digress briefly", "хажуугаар нь хэлэх"],
      ["retenir", "рөтөнир", "to retain, remember", "санаж үлдэх"],
    ],
    [
      ["Saviez-vous que la Mongolie compte trois fois plus de chevaux que d'habitants ?", "савье-ву кө ла монголи конт труа фуа плюс дө шөво кө дабитан", "Did you know Mongolia has three times more horses than people?", "Монголд хүнээсээ гурав дахин олон адуу байдгийг та мэдэх үү?"],
      ["Mon intervention s'articulera autour de trois axes.", "мон нэнтэрвансьон сартикюлөра отур дө труа закс", "My talk will be structured around three themes.", "Миний илтгэл гурван чиглэлтэй."],
      ["Comme je l'ai mentionné tout à l'heure, le climat change vite.", "ком жө лэ мансьонэ ту та лөр, лө клима шанж вит", "As I mentioned earlier, the climate is changing fast.", "Сая дурдсанчлан уур амьсгал хурдан өөрчлөгдөж байна."],
    ],
    [
      ["“l'accroche” in a talk is…", "Илтгэл дэх “l'accroche” бол…", [["the hook / attention-grabbing opening", "анхаарал татах эхлэл"], ["the slides", "слайд"], ["the conclusion", "дүгнэлт"]], 0],
      ["“J'y reviendrai” means…", "“J'y reviendrai” гэдэг нь…", [["I'll come back to that", "үүн рүү буцаж орно"], ["I'll return there by plane", "тийшээ онгоцоор буцна"], ["I won't mention it again", "дахиж дурдахгүй"]], 0],
      ["“Ouvrons une parenthèse” announces…", "“Ouvrons une parenthèse” нь… зарладаг", [["a brief digression", "богино хажуугийн санаа"], ["the end", "төгсгөл"], ["a break for coffee", "кофены завсарлага"]], 0],
    ],
  ),
  FL(
    "fc1-describing-data-and-trends",
    ["Describing data and trends precisely", "Өгөгдөл, чиг хандлагыг нарийн тайлбарлах"],
    ["Rise, fall, peak, stagnate; proportions and comparisons.", "Өсөх, буурах, оргилд хүрэх, зогсонги; харьцаа ба харьцуулалт."],
    14,
    [
      T(
        "Le langage des chiffres",
        "Тооны хэл",
        "Increase: augmenter, progresser, croître, grimper (to climb), s'envoler (to soar), connaître une hausse de 12 %.\nDecrease: diminuer, baisser, reculer (to fall back), chuter, s'effondrer (to collapse), enregistrer une baisse.\nStability: stagner, se stabiliser, rester stable, plafonner (to level off).\nPeaks: atteindre un pic / un record, culminer à.\nNuance: légèrement (slightly), sensiblement (noticeably), nettement, considérablement, de manière spectaculaire.\nProportions: un tiers, les deux tiers, près de la moitié, une majorité / minorité de, trois sur dix, un sur cinq.\nComparing: deux fois plus que, 30 % de moins que, par rapport à (compared to), contre 15 % en 2010.",
        "Өсөх: augmenter, progresser, croître, grimper (авирах), s'envoler (огцом өсөх), connaître une hausse de 12 % (12 %-иар өсөх).\нБуурах: diminuer, baisser, reculer (ухрах), chuter, s'effondrer (уналтад орох), enregistrer une baisse (бууралт бүртгэх).\нТогтвортой: stagner (зогсонги байх), se stabiliser, rester stable, plafonner (дээд цэгтээ хүрч тогтох).\нОргил: atteindre un pic / un record (оргилд / рекордод хүрэх), culminer à.\нНарийн ялгаа: légèrement (бага зэрэг), sensiblement (мэдэгдэхүйц), nettement, considérablement, de manière spectaculaire (гайхалтай).\нХарьцаа: un tiers, les deux tiers (гуравны хоёр), près de la moitié, une majorité / minorité de, trois sur dix (араваас гурав), un sur cinq.\нХарьцуулах: deux fois plus que (хоёр дахин илүү), 30 % de moins que, par rapport à (… -тай харьцуулахад), contre 15 % en 2010 (2010 онд 15 % байсантай харьцуулахад).",
      ),
    ],
    [
      ["grimper", "грэмпэ", "to climb (figures)", "өсөх"],
      ["s'effondrer", "сэфондрэ", "to collapse", "уналтад орох"],
      ["stagner", "стагнэ", "to stagnate", "зогсонги байх"],
      ["atteindre un pic", "атэндр эн пик", "to peak", "оргилд хүрэх"],
      ["sensiblement", "сансиблөман", "noticeably", "мэдэгдэхүйц"],
      ["par rapport à", "пар рапор а", "compared with", "… -тай харьцуулахад"],
    ],
    [
      ["Le nombre de touristes a grimpé de 40 % par rapport à 2019.", "лө номбр дө турист а грэмпэ дө карант пур сан пар рапор а дө мийль дизнөф", "The number of tourists climbed by 40% compared with 2019.", "Жуулчдын тоо 2019 онтой харьцуулахад 40 %-иар өссөн."],
      ["Les exportations de charbon ont atteint un record en 2023.", "лэ зэкспортасьон дө шарбон зон атэн эн рөкор ан дө мийль вэнт-труа", "Coal exports reached a record in 2023.", "Нүүрсний экспорт 2023 онд рекорд тогтоосон."],
      ["Près des deux tiers des Mongols vivent en ville.", "прэ дэ дө тьер дэ монголь вив ан виль", "Nearly two thirds of Mongolians live in towns.", "Монголчуудын бараг гуравны хоёр нь хотод амьдардаг."],
    ],
    [
      ["“s'effondrer” means…", "“s'effondrer” гэдэг нь…", [["to collapse", "уналтад орох"], ["to rise slowly", "аажмаар өсөх"], ["to stay stable", "тогтвортой байх"]], 0],
      ["“contre 15 % en 2010” means…", "“contre 15 % en 2010” гэдэг нь…", [["compared with 15% in 2010", "2010 онд 15 % байсантай харьцуулахад"], ["against 15% in 2010", "2010 онд 15 %-ийн эсрэг"], ["minus 15% in 2010", "2010 онд хасах 15 %"]], 0],
      ["“plafonner” means…", "“plafonner” гэдэг нь…", [["to level off at a maximum", "дээд цэгтээ хүрч тогтох"], ["to fall to the floor", "шалан дээр унах"], ["to double", "хоёр дахин өсөх"]], 0],
    ],
  ),
  FL(
    "fc1-handling-questions",
    ["Handling questions and objections", "Асуулт, эсэргүүцэлтэй ажиллах"],
    ["Rephrasing, gaining time, admitting you don't know, and polite deflection.", "Дахин найруулах, цаг хожих, мэдэхгүйгээ хүлээх, эелдгээр зайлсхийх."],
    14,
    [
      T(
        "La séance de questions",
        "Асуулт хариултын хэсэг",
        "Welcome the question: C'est une excellente question. Je vous remercie de soulever ce point.\nRephrase to check and gain time: Si je comprends bien, vous me demandez si… Vous faites allusion à (you're referring to)…\nAnswer in steps: Il y a deux éléments de réponse. D'une part…, d'autre part…\nAdmit limits: Je n'ai pas les chiffres exacts en tête, mais je pourrai vous les communiquer. C'est une question qui dépasse le cadre de mon exposé. Je ne voudrais pas m'avancer (I wouldn't want to commit myself).\nHandle an objection: Je comprends votre réserve. Vous avez raison de le souligner ; toutefois…\nRedirect: Pour rester dans le sujet… Si vous le permettez, j'y reviendrai après la séance.",
        "Асуултыг хүлээн авах: C'est une excellente question. (Маш сайн асуулт.) Je vous remercie de soulever ce point. (Энэ асуудлыг хөндсөнд баярлалаа.)\нШалгах, цаг хожихын тулд дахин найруулах: Si je comprends bien, vous me demandez si… (Зөв ойлгосон бол та … эсэхийг асууж байна) Vous faites allusion à… (Та … -ийг хэлж байна)\нАлхамаар хариулах: Il y a deux éléments de réponse. D'une part…, d'autre part… (Хариулт хоёр хэсэгтэй. Нэг талаас…, нөгөө талаас…)\нХязгаараа хүлээх: Je n'ai pas les chiffres exacts en tête, mais je pourrai vous les communiquer. (Яг тоо нь санаанд алга, гэхдээ танд илгээж болно.) C'est une question qui dépasse le cadre de mon exposé. (Энэ асуулт миний илтгэлийн хүрээнээс хэтэрч байна.) Je ne voudrais pas m'avancer. (Яарч дүгнэмээргүй байна.)\нЭсэргүүцэлтэй ажиллах: Je comprends votre réserve. (Таны эргэлзээг ойлгож байна.) Vous avez raison de le souligner ; toutefois…\нЧиглүүлэх: Pour rester dans le sujet… Si vous le permettez, j'y reviendrai après la séance. (Зөвшөөрвөл хурлын дараа энэ талаар ярья.)",
      ),
    ],
    [
      ["faire allusion à", "фэр алюзьон а", "to refer to, allude to", "… -ийг хэлэх, сануулах"],
      ["d'une part… d'autre part", "дүн пар… дотр пар", "on the one hand… on the other", "нэг талаас… нөгөө талаас"],
      ["dépasser le cadre de", "дэпасэ лө кадр дө", "to go beyond the scope of", "… -ын хүрээнээс хэтрэх"],
      ["s'avancer", "савансэ", "to commit oneself (to a claim)", "яарч дүгнэх"],
      ["la réserve", "ла рэзэрв", "reservation, doubt", "эргэлзээ"],
      ["la séance", "ла сэанс", "session", "хурал, хэсэг"],
    ],
    [
      ["Si je comprends bien, vous me demandez si le projet est rentable.", "си жө компран бьен, ву мө дөмандэ си лө прожэ э рантабль", "If I understand correctly, you're asking whether the project is profitable.", "Зөв ойлгосон бол та төсөл ашигтай эсэхийг асууж байна."],
      ["C'est une question qui dépasse le cadre de mon exposé.", "сэ тюн кэстьон ки дэпас лө кадр дө мон нэкспозэ", "That question goes beyond the scope of my talk.", "Энэ асуулт миний илтгэлийн хүрээнээс хэтэрч байна."],
      ["Je ne voudrais pas m'avancer sans les chiffres exacts.", "жө нө вудрэ па мавансэ сан лэ шифр эгза", "I wouldn't want to commit myself without the exact figures.", "Яг тоогүйгээр яарч дүгнэмээргүй байна."],
    ],
    [
      ["Rephrasing a question helps to…", "Асуултыг дахин найруулах нь… тусалдаг", [["check understanding and gain time", "ойлголтыг шалгаж, цаг хожих"], ["avoid answering forever", "хэзээ ч хариулахгүй байх"], ["end the talk", "илтгэлийг дуусгах"]], 0],
      ["“Je ne voudrais pas m'avancer” means…", "“Je ne voudrais pas m'avancer” гэдэг нь…", [["I wouldn't want to commit myself", "яарч дүгнэмээргүй байна"], ["I don't want to come forward", "урагш гармааргүй байна"], ["I don't want to progress", "ахихыг хүсэхгүй байна"]], 0],
      ["“d'une part…, d'autre part…” structures…", "“d'une part…, d'autre part…” нь… бүтэцлэдэг", [["a two-part answer", "хоёр хэсэгтэй хариулт"], ["a farewell", "салах ёс"], ["a joke", "хошигнол"]], 0],
    ],
  ),
  FL(
    "fc1-rhetoric-and-eloquence",
    ["Rhetoric and eloquence", "Уран илтгэх ба уран үг"],
    ["Anaphora, antithesis, rhythm: the tools of great French speeches.", "Анафора, антитез, хэмнэл: францын агуу илтгэлийн хэрэгсэл."],
    16,
    [
      T(
        "Les figures de rhétorique",
        "Уран илтгэлийн дүрслэл",
        "France values l'éloquence: schools and universities hold concours d'éloquence (speaking contests).\n• L'anaphore — repeating the start of sentences: « Moi président de la République, je… » (François Hollande, 2012, repeated fifteen times).\n• L'antithèse — opposing ideas: « Il faut manger pour vivre et non pas vivre pour manger » (Molière, L'Avare).\n• Le rythme ternaire — three elements: « Liberté, Égalité, Fraternité ».\n• La question rhétorique — Que reste-t-il de nos promesses ?\n• La gradation — rising intensity: « Va, cours, vole, et nous venge » (Corneille, Le Cid).\n• Le chiasme — ABBA structure: « Il faut manger pour vivre, et non vivre pour manger. »\nUse one or two figures in a talk: too many sound artificial.",
        "Франц l'éloquence (уран илтгэл)-ийг үнэлдэг: сургууль, их сургуулиуд concours d'éloquence (уран илтгэлийн тэмцээн) зохион байгуулдаг.\n• Анафора — өгүүлбэрийн эхийг давтах: « Moi président de la République, je… » (Франсуа Олланд, 2012, арван тав удаа давтсан).\n• Антитез — санааг эсрэгцүүлэх: « Il faut manger pour vivre et non pas vivre pour manger » (Мольер, «Харамч»: Амьдрахын тулд идэх ёстой, идэхийн тулд амьдрах биш).\n• Гурвалсан хэмнэл: « Liberté, Égalité, Fraternité » (Эрх чөлөө, Тэгш байдал, Ахан дүүс).\n• Риторик асуулт: Que reste-t-il de nos promesses ? (Бидний амлалтаас юу үлдэв?)\n• Градаци — өсөн нэмэгдэх хүч: « Va, cours, vole, et nous venge » (Корнель, «Сид»: Яв, гүй, нис, бидний өшөөг ав).\n• Хиазм — ABBA бүтэц: « Il faut manger pour vivre, et non vivre pour manger. »\нИлтгэлдээ нэг хоёр дүрслэл хэрэглэ: хэт олон бол хиймэл сонсогдоно.",
      ),
    ],
    [
      ["l'éloquence (f)", "лэлоканс", "eloquence", "уран илтгэх"],
      ["l'anaphore (f)", "ланафор", "anaphora (repetition)", "анафора (давталт)"],
      ["l'antithèse (f)", "лантитэз", "antithesis", "антитез"],
      ["le rythme ternaire", "лө ритм тэрнэр", "rule of three", "гурвалсан хэмнэл"],
      ["la gradation", "ла градасьон", "climax, gradation", "градаци"],
      ["le concours d'éloquence", "лө конкур дэлоканс", "public speaking contest", "уран илтгэлийн тэмцээн"],
    ],
    [
      ["Il faut manger pour vivre et non pas vivre pour manger.", "иль фо манжэ пур вивр э нон па вивр пур манжэ", "One must eat to live, not live to eat.", "Амьдрахын тулд идэх ёстой, идэхийн тулд амьдрах биш."],
      ["Liberté, Égalité, Fraternité.", "либэртэ, эгалитэ, фратэрнитэ", "Liberty, Equality, Fraternity.", "Эрх чөлөө, Тэгш байдал, Ахан дүүс."],
      ["Que reste-t-il de nos promesses ?", "кө рэст-тиль дө но промэс", "What remains of our promises?", "Бидний амлалтаас юу үлдэв?"],
    ],
    [
      ["“Liberté, Égalité, Fraternité” is an example of…", "“Liberté, Égalité, Fraternité” бол… -ийн жишээ", [["the rule of three", "гурвалсан хэмнэл"], ["a chiasmus", "хиазм"], ["a euphemism", "эвфемизм"]], 0],
      ["Repeating the beginning of several sentences is…", "Хэд хэдэн өгүүлбэрийн эхийг давтах нь…", ["l'anaphore", "la litote", "l'antithèse"], 0],
      ["“Va, cours, vole” shows…", "“Va, cours, vole” нь… харуулдаг", [["a gradation (rising intensity)", "градаци (өсөн нэмэгдэх хүч)"], ["a question", "асуулт"], ["an understatement", "дутуу илэрхийлэл"]], 0],
    ],
  ),
  FL(
    "fc1-reading-a-speech",
    ["Reading: a speech at a Franco-Mongolian forum", "Уншлага: Франц-Монголын форум дээрх илтгэл"],
    ["Analyse the structure and rhetorical devices of a formal speech.", "Албан илтгэлийн бүтэц, уран илтгэлийн хэрэгслийг задлан шинжлэх."],
    16,
    [
      T(
        "Discours d'ouverture",
        "Нээлтийн үг",
        "Mesdames et Messieurs, chers amis,\nIl y a plus de sept siècles, un moine flamand, Guillaume de Rubrouck, traversait la steppe pour rencontrer le Grand Khan. Il venait en messager ; il repartit en témoin. Témoin d'un empire où l'on priait dans plusieurs religions, où l'on commerçait d'un bout à l'autre du continent, où l'on parlait déjà, pourrait-on dire, la langue de la mondialisation.\nAujourd'hui, ce ne sont plus des moines qui traversent la steppe, mais des ingénieurs, des étudiants, des artistes. Ce qui nous réunit n'est plus la curiosité d'un roi, mais une ambition partagée : inventer une coopération qui respecte la terre autant que ceux qui l'habitent.\nCette ambition, nous la porterons ensemble. Ensemble dans la recherche, ensemble dans l'énergie, ensemble dans la culture.\nJe vous remercie.",
        "Хатагтай, ноёд оо, эрхэм нөхөд өө,\нДолоон зууны өмнө Фламандын лам Гийом де Рубрук Их хаантай уулзахаар тал нутгийг гаталж байлаа. Тэр элч болж ирээд, гэрч болж буцсан. Хэд хэдэн шашинд мөргөдөг, тивийн нэг захаас нөгөө зах хүртэл худалдаа хийдэг, аль хэдийн даяаршлын хэлээр ярьж байсан гэж хэлж болох эзэнт гүрний гэрч.\нӨнөөдөр тал нутгийг лам нар бус, инженер, оюутан, уран бүтээлчид гаталж байна. Биднийг нэгтгэж буй зүйл бол хааны сониуч зан биш, хуваалцсан эрмэлзэл: газар нутгаа ч, тэнд амьдардаг хүмүүсээ ч адил хүндэтгэдэг хамтын ажиллагааг бүтээх.\нЭнэ эрмэлзлийг бид хамтдаа тээнэ. Судалгаанд хамтдаа, эрчим хүчинд хамтдаа, соёлд хамтдаа.\нБаярлалаа.",
      ),
      N(
        "William of Rubruck reached the court of Möngke Khan in 1254; his travel account is one of the earliest European descriptions of the Mongols.",
        "Гийом де Рубрук 1254 онд Мөнх хааны ордонд хүрсэн; түүний аяллын тэмдэглэл бол монголчуудын тухай Европын хамгийн эртний тайлбаруудын нэг.",
      ),
    ],
    [
      ["le moine", "лө муан", "monk", "лам"],
      ["le messager", "лө мэсажэ", "messenger", "элч"],
      ["le témoin", "лө тэмуэн", "witness", "гэрч"],
      ["la mondialisation", "ла мондьялизасьон", "globalisation", "даяаршил"],
      ["l'ambition (f)", "ламбисьон", "ambition", "эрмэлзэл"],
      ["réunir", "рэюнир", "to bring together", "нэгтгэх"],
    ],
    [
      ["Il venait en messager ; il repartit en témoin.", "иль вөнэ ан мэсажэ ; иль рөпарти ан тэмуэн", "He came as a messenger; he left as a witness.", "Тэр элч болж ирээд, гэрч болж буцсан."],
      ["Ce qui nous réunit, c'est une ambition partagée.", "сө ки ну рэюни, сэ тюн амбисьон партажэ", "What brings us together is a shared ambition.", "Биднийг нэгтгэж буй зүйл бол хуваалцсан эрмэлзэл."],
      ["Ensemble dans la recherche, ensemble dans l'énergie, ensemble dans la culture.", "ансамбль дан ла рөшэрш, ансамбль дан лэнэржи, ансамбль дан ла культюр", "Together in research, together in energy, together in culture.", "Судалгаанд хамтдаа, эрчим хүчинд хамтдаа, соёлд хамтдаа."],
    ],
    [
      ["“Il venait en messager ; il repartit en témoin” is…", "“Il venait en messager ; il repartit en témoin” бол…", [["an antithesis", "антитез"], ["a euphemism", "эвфемизм"], ["a rhetorical question", "риторик асуулт"]], 0],
      ["“Ensemble dans…, ensemble dans…, ensemble dans…” combines…", "“Ensemble dans…, ensemble dans…, ensemble dans…” нь… хослуулдаг", [["anaphora and the rule of three", "анафора ба гурвалсан хэмнэл"], ["litotes and irony", "литот ба егөөдөл"], ["a question and a quotation", "асуулт ба ишлэл"]], 0],
      ["Who travelled to meet the Great Khan?", "Их хаантай уулзахаар хэн аялсан бэ?", [["William of Rubruck, a Flemish monk", "Фламандын лам Гийом де Рубрук"], ["Marco Polo", "Марко Поло"], ["a French king", "Францын хаан"]], 0],
      ["“repartit” is in the…", "“repartit” нь… цагт байна", ["passé simple", "présent", "imparfait"], 0],
    ],
  ),
];

const m6 = [
  FL(
    "fc1-understanding-lectures",
    ["Understanding lectures", "Лекц ойлгох"],
    ["Note-taking, abbreviations and the signals of a cours magistral.", "Тэмдэглэл хөтлөх, товчлол, лекцийн дохио."],
    16,
    [
      T(
        "Le cours magistral",
        "Лекц",
        "French lecturers often speak quickly, read less from slides and expect students to take their own notes.\nListen for structure signals: Nous verrons dans un premier temps… Venons-en à… Retenez bien ceci… C'est fondamental. Je vous renvoie à (I refer you to)…\nNote-taking abbreviations used by French students: qqch (quelque chose), qqn (quelqu'un), cad / c-à-d (c'est-à-dire), pb (problème), dvpt (développement), gvt (gouvernement), ds (dans), tjs (toujours), → (entraîne), ≠ (différent / contraire), + / – , ex. , cf. (voir), env. (environ), XVIIIᵉ (siècle).\nIf you miss something: ask a classmate after the lecture (Tu peux me passer tes notes ?) or use the professor's office hours (la permanence).",
        "Францын багш нар ихэвчлэн хурдан ярьж, слайднаас бага уншдаг бөгөөд оюутнуудыг өөрсдөө тэмдэглэл хөтлөхийг хүлээдэг.\нБүтцийн дохиог сонс: Nous verrons dans un premier temps… (Эхлээд … -ийг үзнэ) Venons-en à… (… руу оръё) Retenez bien ceci… (Үүнийг сайн санаарай) C'est fondamental. (Энэ бол суурь.) Je vous renvoie à… (Та … -ийг үзээрэй)\нФранц оюутнуудын товчлол: qqch (quelque chose), qqn (quelqu'un), cad / c-à-d (c'est-à-dire — өөрөөр хэлбэл), pb (problème), dvpt (développement), gvt (gouvernement), ds (dans), tjs (toujours), → (үр дагаварт хүргэнэ), ≠ (ялгаатай / эсрэг), + / –, ex., cf. (харах), env. (environ — орчим), XVIIIᵉ (зуун).\нЮм алдвал: лекцийн дараа ангийнхнаасаа асуу (Tu peux me passer tes notes ? — Тэмдэглэлээ өгөөч) эсвэл багшийн хүлээн авах цагийг (la permanence) ашигла.",
      ),
    ],
    [
      ["le cours magistral", "лө кур мажистраль", "lecture", "лекц"],
      ["prendre des notes", "прандр дэ нот", "to take notes", "тэмдэглэл хөтлөх"],
      ["renvoyer à", "ранвуайе а", "to refer to", "… руу чиглүүлэх"],
      ["c'est-à-dire", "сэ та дир", "that is to say", "өөрөөр хэлбэл"],
      ["fondamental(e)", "фондаманталь", "fundamental", "суурь"],
      ["la permanence", "ла пэрмананс", "office hours", "хүлээн авах цаг"],
    ],
    [
      ["Retenez bien ceci : c'est fondamental pour l'examen.", "рөтөнэ бьен сөси : сэ фондаманталь пур лэгзамэн", "Remember this well: it's fundamental for the exam.", "Үүнийг сайн санаарай: шалгалтад суурь мэдлэг."],
      ["Je vous renvoie au chapitre trois du manuel.", "жө ву ранвуа о шапитр труа дү манюэль", "I refer you to chapter three of the textbook.", "Сурах бичгийн гуравдугаар бүлгийг үзээрэй."],
      ["Tu peux me passer tes notes du cours d'hier ?", "тү пө мө пасэ тэ нот дү кур дийер", "Can you lend me your notes from yesterday's lecture?", "Өчигдрийн лекцийн тэмдэглэлээ надад өгч болох уу?"],
    ],
    [
      ["“qqn” in student notes means…", "Оюутны тэмдэглэлд “qqn” гэдэг нь…", ["quelqu'un", "quelque chose", "quelquefois"], 0],
      ["“Je vous renvoie à…” means…", "“Je vous renvoie à…” гэдэг нь…", [["I refer you to…", "… -ийг үзээрэй"], ["I'm sending you home", "таныг гэрт чинь явуулж байна"], ["I'm firing you", "таныг ажлаас халж байна"]], 0],
      ["“la permanence” of a professor is…", "Профессорын “la permanence” бол…", [["office hours", "хүлээн авах цаг"], ["a permanent contract", "байнгын гэрээ"], ["the exam", "шалгалт"]], 0],
    ],
  ),
  FL(
    "fc1-radio-interview",
    ["Listening: a France Culture-style interview", "Сонсгол: France Culture маягийн ярилцлага"],
    ["A long-form interview with an anthropologist about nomadism today.", "Өнөөгийн нүүдэлчин ёсны тухай антропологичтой хийсэн урт ярилцлага."],
    18,
    [
      T(
        "Entretien",
        "Ярилцлага",
        "Listen to the examples first, then read.\n\nJournaliste : Vous travaillez depuis vingt ans auprès des éleveurs mongols. Le nomadisme est-il condamné ?\nAnthropologue : Je me méfie de ce mot, « condamné ». On annonce la fin du nomadisme depuis un siècle, et pourtant il persiste. Ce qui a changé, ce n'est pas tant le mode de vie que son rapport à la ville. Aujourd'hui, une famille peut avoir un fils chauffeur de taxi à Oulan-Bator et une fille qui garde les chameaux dans le Gobi.\nJournaliste : Une forme d'hybridité, en somme ?\nAnthropologue : Exactement. Le téléphone portable, le panneau solaire, la moto n'ont pas tué le nomadisme ; ils l'ont transformé. Le vrai danger, à mon sens, est ailleurs : dans la dégradation des pâturages et dans la précarité économique des jeunes éleveurs.\nJournaliste : Que faudrait-il faire ?\nAnthropologue : Écouter les éleveurs eux-mêmes, d'abord. Ils savent mieux que quiconque ce dont la steppe a besoin.",
        "Эхлээд жишээнүүдийг сонсоод дараа нь унш.\n\нСэтгүүлч: Та монгол малчидтай хорин жил ажиллаж байна. Нүүдэлчин ёс мөхлөгт хүрсэн үү?\нАнтропологич: Би «мөхлөг» гэдэг үгэнд болгоомжтой ханддаг. Нүүдэлчин ёсны төгсгөлийг зуун жил зарлаж байгаа ч энэ нь оршсоор байна. Өөрчлөгдсөн зүйл бол амьдралын хэв маяг гэхээсээ илүү хоттой харьцах харьцаа. Өнөөдөр нэг айл Улаанбаатарт такси жолоододог хүү, Говьд тэмээ хариулдаг охинтой байж болно.\нСэтгүүлч: Товчхондоо нэг төрлийн эрлийз байдал уу?\нАнтропологич: Яг тийм. Гар утас, нарны хавтан, мотоцикл нүүдэлчин ёсыг устгаагүй; өөрчилсөн. Миний бодлоор жинхэнэ аюул өөр газар байна: бэлчээрийн доройтол, залуу малчдын эдийн засгийн тогтворгүй байдал.\нСэтгүүлч: Юу хийх хэрэгтэй вэ?\нАнтропологич: Юуны өмнө малчдыг өөрсдийг нь сонсох. Талд юу хэрэгтэйг тэд хэнээс ч илүү мэднэ.",
      ),
    ],
    [
      ["se méfier de", "сө мэфье дө", "to be wary of", "… -д болгоомжтой хандах"],
      ["condamné(e)", "кондамнэ", "doomed", "мөхлөгт хүрсэн"],
      ["persister", "пэрсистэ", "to persist", "оршсоор байх"],
      ["l'hybridité (f)", "либридитэ", "hybridity", "эрлийз байдал"],
      ["la précarité", "ла прэкаритэ", "insecurity, precariousness", "тогтворгүй байдал"],
      ["mieux que quiconque", "мьө кө кикон к", "better than anyone", "хэнээс ч илүү"],
    ],
    [
      ["Je me méfie de ce mot, « condamné ».", "жө мө мэфи дө сө мо, кондамнэ", "I'm wary of that word, “doomed”.", "Би «мөхлөг» гэдэг үгэнд болгоомжтой ханддаг."],
      ["Ce qui a changé, ce n'est pas tant le mode de vie que son rapport à la ville.", "сө ки а шанжэ, сө нэ па тан лө мод дө ви кө сон рапор а ла виль", "What has changed is not so much the way of life as its relationship with the city.", "Өөрчлөгдсөн зүйл нь амьдралын хэв маяг гэхээсээ илүү хоттой харьцах харьцаа."],
      ["Ils savent mieux que quiconque ce dont la steppe a besoin.", "иль сав мьө кө киконк сө дон ла стэп а бөзуэн", "They know better than anyone what the steppe needs.", "Талд юу хэрэгтэйг тэд хэнээс ч илүү мэднэ."],
    ],
    [
      ["According to the anthropologist, what has changed most?", "Антропологичийн үзэж буйгаар юу хамгийн их өөрчлөгдсөн бэ?", [["the relationship between nomadic life and the city", "нүүдлийн амьдрал ба хотын харьцаа"], ["the animals herded", "хариулдаг мал"], ["the language", "хэл"]], 0],
      ["What does she see as the real danger?", "Тэр жинхэнэ аюулыг юу гэж үзэж байна вэ?", [["degraded pastures and young herders' economic insecurity", "бэлчээрийн доройтол, залуу малчдын эдийн засгийн тогтворгүй байдал"], ["mobile phones", "гар утас"], ["tourism", "аялал жуулчлал"]], 0],
      ["“pas tant… que…” means…", "“pas tant… que…” гэдэг нь…", [["not so much… as…", "… гэхээсээ илүү…"], ["not as many… as…", "… шиг олон биш"], ["neither… nor…", "… ч биш, … ч биш"]], 0],
      ["What is her attitude to the word “condamné”?", "Тэр “condamné” гэдэг үгэнд ямар хандлагатай вэ?", [["wary / sceptical", "болгоомжтой / эргэлзэнгүй"], ["enthusiastic", "урам зоригтой"], ["indifferent", "хайхрамжгүй"]], 0],
    ],
  ),
  FL(
    "fc1-fast-speech",
    ["Fast natural speech: elision and liaison", "Хурдан байгалийн яриа: гээлт ба холбоо"],
    ["What happens to sounds in rapid French, and how to train your ear.", "Хурдан франц ярианд авиа юу болдог, чихээ хэрхэн дасгалжуулах."],
    14,
    [
      T(
        "Ce qu'on entend vraiment",
        "Бодитоор юу сонсогддог вэ",
        "• The e muet disappears: samedi → « sam'di », je ne sais pas → « j'sais pas » → « chais pas », tout de suite → « tout d'suite », petit → « p'tit ».\n• Groups merge: il y a → « y a », qu'est-ce que tu fais → « kess tu fais », je suis → « chuis », tu as → « t'as », il faut → « faut ».\n• Liaisons: compulsory (les‿amis, vous‿avez, c'est‿important), forbidden (et | ensuite, un héros — h aspiré), and optional (often dropped in speech: pas‿encore / pas encore).\n• Enchaînement: words flow together: Il a une amie → « i-la-y-na-mi ».\nTraining: listen to the same 30 seconds many times; transcribe them (dictée); compare with subtitles; shadow (repeat just after the speaker).",
        "• e muet алга болно: samedi → « sam'di », je ne sais pas → « j'sais pas » → « chais pas », tout de suite → « tout d'suite », petit → « p'tit ».\n• Бүлгүүд нийлнэ: il y a → « y a », qu'est-ce que tu fais → « kess tu fais », je suis → « chuis », tu as → « t'as », il faut → « faut ».\n• Холбоо (liaison): заавал (les‿amis, vous‿avez, c'est‿important), хориотой (et | ensuite, un héros — h aspiré), сонголттой (ярианд ихэвчлэн хасагддаг: pas‿encore / pas encore).\n• Enchaînement: үгс урсан нийлнэ: Il a une amie → « и-ла-ю-на-ми ».\нДасгал: нэг 30 секундыг олон удаа сонс; бичиж ав (диктант); хадмалтай харьцуул; дагаж хэл (илтгэгчийн дараа шууд давтах).",
      ),
    ],
    [
      ["le e muet", "лө ө мюэ", "silent e", "дуудагдахгүй e"],
      ["la liaison", "ла льезон", "liaison (linking sound)", "холбоо"],
      ["l'enchaînement (m)", "ланшэнман", "linking of words", "үгсийн урсгал"],
      ["la dictée", "ла диктэ", "dictation", "диктант"],
      ["répéter en écho", "рэпэтэ ан нэко", "to shadow", "дагаж давтах"],
      ["le h aspiré", "лө аш аспирэ", "aspirated h (no liaison)", "холбоо хийдэггүй h"],
    ],
    [
      ["Chais pas, faut voir.", "шэ па, фо вуар", "Dunno, we'll have to see.", "Мэдэхгүй, харах хэрэгтэй."],
      ["Qu'est-ce que tu fais ce soir ?", "кэс кө тү фэ сө суар", "What are you doing tonight?", "Өнөө орой юу хийх вэ?"],
      ["Les enfants sont allés au parc.", "лэ занфан сон тале о парк", "The children went to the park.", "Хүүхдүүд цэцэрлэгт хүрээлэн явсан."],
    ],
    [
      ["“chuis” is the spoken form of…", "“chuis” бол… -ийн ярианы хэлбэр", ["je suis", "je suivais", "chez lui"], 0],
      ["Which liaison is forbidden?", "Аль холбоо хориотой вэ?", ["et‿ensuite", "les‿amis", "vous‿avez"], 0],
      ["“Shadowing” means…", "“Shadowing” гэдэг нь…", [["repeating just after the speaker", "илтгэгчийн дараа шууд давтах"], ["listening in the dark", "харанхуйд сонсох"], ["reading subtitles only", "зөвхөн хадмал унших"]], 0],
    ],
  ),
  FL(
    "fc1-accents-of-french",
    ["Accents of the French-speaking world", "Франц хэлтэй ертөнцийн аялга"],
    ["Paris, the South, Quebec, Belgium, Switzerland and West Africa.", "Парис, Өмнөд Франц, Квебек, Бельги, Швейцарь, Баруун Африк."],
    14,
    [
      T(
        "Les accents",
        "Аялгууд",
        "• Parisian / standard: the reference for most media; fast, with many dropped e's.\n• The South (Marseille, Toulouse): every e is pronounced (« pe-tit »), nasal vowels sound like « ang » (« demaing » for demain), a singing rhythm; known for warmth.\n• Quebec: diphthongs (« père » → « paère »), t and d before i/u become « ts » / « dz » (« petsit », « dzu »), many old French words and anglicisms in speech.\n• Belgium: septante, nonante; a slower rhythm; « une fois » used as a filler (« Viens une fois ! »).\n• Switzerland: slower, with a slightly singing intonation; septante, huitante (in Vaud), nonante.\n• West Africa: the r is often rolled; very clear syllables; local words from Wolof, Bambara, etc.\nAt C1 you don't need to imitate them, but you should understand them. Watch TV5Monde, Radio-Canada and RFI.",
        "• Парис / стандарт: ихэнх хэвлэл мэдээллийн жишиг; хурдан, олон e гээгддэг.\n• Өмнөд (Марсель, Тулуз): e бүрийг дууддаг (« pe-tit »), хамрын эгшиг « анг » мэт (demain-ийг « demaing »), дуулах мэт хэмнэлтэй; дулаахан гэдгээрээ алдартай.\n• Квебек: хос эгшиг (« père » → « паэр »), i/u-ийн өмнө t, d нь « ц » / « дз » болно (« пэцит », « дзү »), ярианд олон хуучин франц үг ба англи үг.\n• Бельги: septante, nonante; удаан хэмнэл; « une fois »-г дүүргэгч болгон хэрэглэдэг (« Viens une fois ! »).\n• Швейцарь: удаан, бага зэрэг дуулах мэт аялгатай; septante, huitante (Вод кантонд), nonante.\n• Баруун Африк: r ихэвчлэн чичирхийлсэн; үе маш тод; волоф, бамбара зэрэг хэлнээс нутгийн үгс.\nC1 түвшинд тэднийг дууриах шаардлагагүй ч ойлгох хэрэгтэй. TV5Monde, Radio-Canada, RFI үз.",
      ),
    ],
    [
      ["l'accent (m)", "лаксан", "accent", "аялга"],
      ["chantant(e)", "шантан(т)", "sing-song", "дуулах мэт"],
      ["la diphtongue", "ла дифтонг", "diphthong", "хос эгшиг"],
      ["rouler les r", "рулэ лэ зэр", "to roll one's r's", "r-ийг чичирхийлж дуудах"],
      ["le Midi", "лө миди", "the South of France", "Францын өмнөд хэсэг"],
      ["Radio-Canada", "радьо-канада", "Canadian public broadcaster", "Канадын олон нийтийн радио"],
    ],
    [
      ["Dans le Midi, on prononce tous les e.", "дан лө миди, он прононс ту лэ зө", "In the South, people pronounce every e.", "Өмнөд Францад бүх e-г дууддаг."],
      ["L'accent québécois est plein de diphtongues.", "лаксан кэбэкуа э плэн дө дифтонг", "The Quebec accent is full of diphthongs.", "Квебекийн аялга хос эгшгээр дүүрэн."],
      ["Il faut s'habituer à plusieurs accents.", "иль фо сабитюэ а плюзьөр заксан", "You have to get used to several accents.", "Хэд хэдэн аялгад дасах хэрэгтэй."],
    ],
    [
      ["In which region is every e pronounced?", "Аль бүс нутагт e бүрийг дууддаг вэ?", [["the South of France", "Францын өмнөд хэсэг"], ["Paris", "Парис"], ["Quebec", "Квебек"]], 0],
      ["“Viens une fois !” is typical of…", "“Viens une fois !” нь… -д түгээмэл", ["Belgium", "Quebec", "Senegal"], 0],
      ["“le Midi” refers to…", "“le Midi” нь… -ийг заана", [["the South of France", "Францын өмнөд хэсгийг"], ["lunchtime only", "зөвхөн үд дундыг"], ["the Middle East", "Ойрх Дорнодыг"]], 0],
    ],
  ),
  FL(
    "fc1-listening-a-lecture-excerpt",
    ["Listening: a lecture excerpt on the Mongol Empire", "Сонсгол: Монголын эзэнт гүрний тухай лекцийн хэсэг"],
    ["Follow the structure of a history lecture and take notes.", "Түүхийн лекцийн бүтцийг дагаж тэмдэглэл хөтлөх."],
    18,
    [
      T(
        "Cours d'histoire médiévale",
        "Дундад зууны түүхийн лекц",
        "Listen to the examples first, then read.\n\nBien, nous en venons maintenant à la question des échanges sous l'Empire mongol. Retenez bien ceci : ce qu'on appelle la Pax Mongolica, c'est-à-dire la période de relative stabilité du XIIIᵉ et du début du XIVᵉ siècle, a considérablement facilité la circulation des personnes, des marchandises et des idées entre la Chine et l'Europe.\nTrois éléments l'expliquent. D'abord, le réseau de relais de poste, le yam, qui permettait de parcourir de très longues distances. Ensuite, la paiza, une tablette de métal qui servait de laissez-passer. Enfin, une relative tolérance religieuse : à Karakorum, on trouvait des temples bouddhistes, des mosquées et des églises.\nAttention cependant, et c'est fondamental : il ne faut pas idéaliser cette période. Les conquêtes ont été extrêmement violentes. La paix des routes a eu un prix. Je vous renvoie, pour la semaine prochaine, au récit de Guillaume de Rubrouck.",
        "Эхлээд жишээнүүдийг сонсоод дараа нь унш.\n\нЗа, одоо Монголын эзэнт гүрний үеийн харилцааны асуудал руу оръё. Үүнийг сайн санаарай: Pax Mongolica гэж нэрлэдэг XIII болон XIV зууны эхэн үеийн харьцангуй тогтвортой үе нь Хятад, Европын хооронд хүн, бараа, санаа солилцохыг ихээхэн хөнгөвчилсөн.\нҮүнийг гурван зүйл тайлбарладаг. Нэгдүгээрт, маш хол зайг туулах боломж олгосон өртөөний сүлжээ — ям. Хоёрдугаарт, нэвтрэх бичиг болдог төмөр пайз. Эцэст нь харьцангуй шашны хүлцэл: Хархорумд буддын сүм, лалын сүм, христийн сүм байв.\нГэхдээ анхаар, энэ бол суурь зүйл: энэ үеийг идеалчилж болохгүй. Байлдан дагуулалт туйлын хэрцгий байсан. Замын амар амгалан үнэтэй байсан. Ирэх долоо хоногт Гийом де Рубрукийн тэмдэглэлийг уншаарай.",
      ),
    ],
    [
      ["la Pax Mongolica", "ла пакс монголика", "the Mongol peace", "Монголын амар амгалан"],
      ["le relais de poste", "лө рөлэ дө пост", "post relay station", "өртөө"],
      ["le laissez-passer", "лө лэсэ-пасэ", "pass, permit", "нэвтрэх бичиг"],
      ["la tolérance", "ла толэранс", "tolerance", "хүлцэл"],
      ["idéaliser", "идэализэ", "to idealise", "идеалчлах"],
      ["la conquête", "ла конкэт", "conquest", "байлдан дагуулалт"],
    ],
    [
      ["Retenez bien ceci : la Pax Mongolica a facilité les échanges.", "рөтөнэ бьен сөси : ла пакс монголика а фасилитэ лэ зэшанж", "Remember this: the Pax Mongolica facilitated exchanges.", "Үүнийг санаарай: Pax Mongolica солилцоог хөнгөвчилсөн."],
      ["La paiza servait de laissez-passer.", "ла пайза сэрвэ дө лэсэ-пасэ", "The paiza served as a pass.", "Пайз нэвтрэх бичгийн үүрэг гүйцэтгэдэг байв."],
      ["Il ne faut pas idéaliser cette période.", "иль нө фо па идэализэ сэт пэрьод", "This period must not be idealised.", "Энэ үеийг идеалчилж болохгүй."],
    ],
    [
      ["Which three elements explain the exchanges?", "Солилцоог ямар гурван зүйл тайлбарладаг вэ?", [["the yam relays, the paiza and religious tolerance", "ям өртөө, пайз, шашны хүлцэл"], ["ships, banks and newspapers", "хөлөг онгоц, банк, сонин"], ["the Silk Road, horses and gold", "Торгоны зам, адуу, алт"]], 0],
      ["What warning does the lecturer give?", "Багш ямар анхааруулга өгсөн бэ?", [["not to idealise the period, as the conquests were violent", "байлдан дагуулалт хэрцгий байсан тул идеалчилж болохгүй"], ["not to read Rubruck", "Рубрукийг бүү унш"], ["that the Empire had no trade", "эзэнт гүрэнд худалдаа байгаагүй"]], 0],
      ["“Retenez bien ceci” signals…", "“Retenez bien ceci” нь… -ийн дохио", [["an important point to note", "тэмдэглэх чухал санаа"], ["the end of the lecture", "лекцийн төгсгөл"], ["a joke", "хошигнол"]], 0],
      ["What is the homework?", "Гэрийн даалгавар юу вэ?", [["reading William of Rubruck's account", "Гийом де Рубрукийн тэмдэглэлийг унших"], ["writing a dissertation", "диссертаци бичих"], ["visiting Karakorum", "Хархорумд очих"]], 0],
    ],
  ),
];

export const frenchC1Part3: Module[] = [
  mod(5, "presentations", ["Presentations", "Илтгэл"], ["Structure, data, questions, rhetoric and a model speech.", "Бүтэц, өгөгдөл, асуулт, уран илтгэл, загвар илтгэл."], m5),
  mod(6, "advanced-listening", ["Advanced listening", "Ахисан түвшний сонсгол"], ["Lectures, long interviews, fast speech, accents and note-taking.", "Лекц, урт ярилцлага, хурдан яриа, аялга, тэмдэглэл."], m6),
];
