import type { Module } from "../types";
import { FL, mod, T } from "./french-common";

/* French — Mastery C2, modules 5–6 (advanced speaking; professional and academic fluency). For Mongolian speakers. To be checked by a French teacher. */

const m5 = [
  FL(
    "fc2-eloquence-and-improvisation",
    ["Eloquence and improvisation", "Уран илтгэх ба бэлтгэлгүй ярих"],
    ["Speak fluently on any subject without notes, and gain time gracefully.", "Ямар ч сэдвээр тэмдэглэлгүйгээр чөлөөтэй ярьж, цаг хожих."],
    16,
    [
      T(
        "Parler sans notes",
        "Тэмдэглэлгүй ярих",
        "At C2 you must speak spontaneously and elegantly, even on an unexpected topic.\nGaining time naturally:\n• C'est une question passionnante, et à vrai dire, assez vertigineuse.\n• Permettez-moi de reformuler pour être sûr de bien vous comprendre…\n• Il faudrait d'abord s'entendre sur les termes. Qu'entend-on par « progrès » ?\nA quick structure for improvisation (the « PREP » method in French: Position, Raison, Exemple, Position): Je suis convaincu que… parce que… Prenons l'exemple de… C'est pourquoi je maintiens que…\nElegant transitions: Cela m'amène à un second point. / À cet égard… / Mais n'allons pas trop vite. / Pour le dire autrement…\nVoice: vary speed and volume; pause before key words; don't fear silence.\nFrench « concours d'éloquence » (e.g. at universities and in the documentary À voix haute, 2017) have made public speaking popular among young people.",
        "C2 түвшинд гэнэтийн сэдвээр ч гэсэн аяндаа, гоёмсог ярих ёстой.\нБайгалиар цаг хожих:\n• C'est une question passionnante, et à vrai dire, assez vertigineuse. (Энэ бол сонирхолтой, үнэнийг хэлэхэд толгой эргүүлмээр асуулт.)\n• Permettez-moi de reformuler pour être sûr de bien vous comprendre… (Таныг зөв ойлгосон эсэхээ мэдэхийн тулд дахин томьёолъё…)\n• Il faudrait d'abord s'entendre sur les termes. Qu'entend-on par « progrès » ? (Эхлээд нэр томьёоны талаар тохиролцох хэрэгтэй. « Дэвшил » гэж юуг хэлж байна вэ?)\нБэлтгэлгүй ярихад хурдан бүтэц (франц хэлээр « PREP » арга: Байр суурь, Шалтгаан, Жишээ, Байр суурь): Je suis convaincu que… parce que… Prenons l'exemple de… C'est pourquoi je maintiens que…\нГоёмсог шилжилт: Cela m'amène à un second point. (Энэ намайг хоёр дахь санаа руу хөтөлж байна.) / À cet égard… (Энэ талаар…) / Mais n'allons pas trop vite. (Гэхдээ хэт яаралгүй.) / Pour le dire autrement… (Өөрөөр хэлбэл…)\нДуу хоолой: хурд, чанга сулыг өөрчил; гол үгийн өмнө завсарла; чимээгүй байдлаас бүү ай.\нФранцын « уран илтгэлийн тэмцээн » (жишээ нь их сургуулиудад болон 2017 оны «À voix haute» баримтат кинонд) залуучуудын дунд олон нийтийн өмнө ярихыг алдаршуулсан.",
      ),
    ],
    [
      ["l'éloquence (f)", "лэлоканс", "eloquence", "уран илтгэх чадвар"],
      ["improviser", "эмпровизэ", "to improvise", "бэлтгэлгүй ярих"],
      ["vertigineux / vertigineuse", "вэртижинө / вэртижинөз", "dizzying", "толгой эргүүлэм"],
      ["reformuler", "рөформюлэ", "to rephrase", "дахин томьёолох"],
      ["s'entendre sur", "сантандр сюр", "to agree on", "… -ийн талаар тохиролцох"],
      ["à cet égard", "а сэ тэгар", "in this respect", "энэ талаар"],
    ],
    [
      ["Il faudrait d'abord s'entendre sur les termes.", "иль фудрэ дабор сантандр сюр лэ тэрм", "We should first agree on the terms.", "Эхлээд нэр томьёоны талаар тохиролцох хэрэгтэй."],
      ["Cela m'amène à un second point.", "сөла мамэн а эн сөгон пуэн", "That brings me to a second point.", "Энэ намайг хоёр дахь санаа руу хөтөлж байна."],
      ["Mais n'allons pas trop vite.", "мэ налон па тро вит", "But let's not go too fast.", "Гэхдээ хэт яаралгүй."],
    ],
    [
      ["“Permettez-moi de reformuler…” is used to…", "“Permettez-moi de reformuler…”-г… хэрэглэнэ", [["gain time and check understanding", "цаг хожиж, ойлголтоо шалгах"], ["end the discussion", "ярилцлагыг дуусгах"], ["apologise for a mistake", "алдаагаа уучлалт гуйх"]], 0],
      ["“à cet égard” means…", "“à cet égard” гэдэг нь…", [["in this respect", "энэ талаар"], ["look at this", "үүнийг хар"], ["by the way", "дашрамд"]], 0],
      ["Which is good advice for your voice?", "Дуу хоолойн талаар аль нь сайн зөвлөгөө вэ?", [["pause before key words", "гол үгийн өмнө завсарлах"], ["speak as fast as possible", "аль болох хурдан ярих"], ["avoid any silence", "ямар ч чимээгүй байдлаас зайлсхийх"]], 0],
    ],
  ),
  FL(
    "fc2-persuasion-and-negotiation",
    ["Persuasion and high-level negotiation", "Ятгах ба өндөр түвшний хэлэлцээр"],
    ["Rhetorical strategies, concessions and diplomatic firmness.", "Риторикийн стратеги, буулт ба дипломат тууштай байдал."],
    16,
    [
      T(
        "Convaincre et persuader",
        "Итгүүлэх ба ятгах",
        "French distinguishes convaincre (to convince by reason, logos) and persuader (to persuade by emotion and character, pathos and ethos).\nStrategies:\n• Ethos (credibility): Ayant moi-même dirigé ce type de projet pendant dix ans…\n• Logos: Les chiffres parlent d'eux-mêmes : …\n• Pathos: Pensez aux familles qui, chaque hiver…\n• Pre-empting objections: On m'objectera sans doute que… Je répondrai que…\n• Reframing: Il ne s'agit pas de dépenser plus, mais de dépenser mieux.\nNegotiation at a high level:\n• Firm but courteous: Je comprends parfaitement votre position ; elle n'est cependant pas compatible avec nos contraintes.\n• Conditional offers: Nous pourrions envisager un geste sur le prix, à condition que le délai soit allongé.\n• Leaving the door open: Laissons ce point en suspens et revenons-y après la pause.\n• Closing: Si je résume, nous sommes d'accord sur… Il nous reste à…",
        "Франц хэл convaincre (оюун ухаанаар итгүүлэх, logos) ба persuader (сэтгэл хөдлөл, зан чанараар ятгах, pathos ба ethos)-ийг ялгадаг.\нСтратеги:\n• Ethos (итгэл үнэмшил): Ayant moi-même dirigé ce type de projet pendant dix ans… (Би өөрөө ийм төрлийн төслийг арван жил удирдсан тул…)\n• Logos: Les chiffres parlent d'eux-mêmes : … (Тоо өөрөө ярьж байна: …)\n• Pathos: Pensez aux familles qui, chaque hiver… (Өвөл бүр … гэр бүлүүдийн тухай бодоорой…)\n• Эсэргүүцлийг урьдчилах: On m'objectera sans doute que… Je répondrai que… (Надад … гэж эсэргүүцэх байх. Би … гэж хариулна.)\n• Дахин хүрээлэх: Il ne s'agit pas de dépenser plus, mais de dépenser mieux. (Илүү их зарцуулах биш, илүү зөв зарцуулах тухай юм.)\нӨндөр түвшний хэлэлцээр:\n• Тууштай боловч эелдэг: Je comprends parfaitement votre position ; elle n'est cependant pas compatible avec nos contraintes. (Таны байр суурийг бүрэн ойлгож байна; гэвч энэ нь бидний хязгаарлалттай нийцэхгүй.)\n• Нөхцөлт санал: Nous pourrions envisager un geste sur le prix, à condition que le délai soit allongé. (Хугацааг уртасгах нөхцөлтэйгээр үнийн талаар буулт хийж болох юм.)\n• Хаалгыг нээлттэй үлдээх: Laissons ce point en suspens et revenons-y après la pause. (Энэ асуудлыг түр орхиод завсарлагааны дараа эргэж ярилцъя.)\n• Хаах: Si je résume, nous sommes d'accord sur… Il nous reste à… (Дүгнэвэл, бид … дээр санал нийлсэн. Бидэнд … үлдлээ.)",
      ),
    ],
    [
      ["convaincre", "конвэнкр", "to convince (by reason)", "оюун ухаанаар итгүүлэх"],
      ["persuader", "пэрсюадэ", "to persuade (by emotion)", "ятгах"],
      ["objecter", "обжэктэ", "to object", "эсэргүүцэх"],
      ["le geste", "лө жэст", "gesture, concession", "буулт, дохио"],
      ["en suspens", "ан сюспан", "pending, on hold", "түр орхисон"],
      ["la contrainte", "ла контрэнт", "constraint", "хязгаарлалт"],
    ],
    [
      ["On m'objectera sans doute que c'est trop cher.", "он мобжэктөра сан дут кө сэ тро шэр", "People will no doubt object that it's too expensive.", "Энэ хэт үнэтэй гэж надад эсэргүүцэх нь лавтай."],
      ["Il ne s'agit pas de dépenser plus, mais de dépenser mieux.", "иль нө сажи па дө дэпансэ плюс, мэ дө дэпансэ мьё", "It's not about spending more, but spending better.", "Илүү их зарцуулах биш, илүү зөв зарцуулах тухай юм."],
      ["Laissons ce point en suspens.", "лэсон сө пуэн ан сюспан", "Let's leave this point pending.", "Энэ асуудлыг түр орхицгооё."],
    ],
    [
      ["“Persuader” appeals mainly to…", "“Persuader” голчлон… -д ханддаг", [["emotion and character", "сэтгэл хөдлөл, зан чанарт"], ["statistics", "статистикт"], ["grammar", "дүрэмд"]], 0],
      ["“On m'objectera sans doute que…” is used to…", "“On m'objectera sans doute que…”-г… хэрэглэнэ", [["anticipate an objection", "эсэргүүцлийг урьдчилах"], ["agree with the other side", "нөгөө талтай санал нийлэх"], ["end the debate", "мэтгэлцээнийг дуусгах"]], 0],
      ["“un geste sur le prix” is…", "“un geste sur le prix” бол…", [["a concession on price", "үнийн буулт"], ["a hand signal", "гарын дохио"], ["a price increase", "үнийн өсөлт"]], 0],
    ],
  ),
  FL(
    "fc2-mediation",
    ["Mediation: explaining, summarising, interpreting", "Зуучлал: тайлбарлах, хураах, хөрвүүлэх"],
    ["Relay complex information between people, languages and registers.", "Нарийн мэдээллийг хүмүүс, хэл, түвшний хооронд дамжуулах."],
    16,
    [
      T(
        "La médiation",
        "Зуучлал",
        "The CEFR places mediation at the heart of C2: you help others understand.\n• Summarising a long document orally for a meeting: En substance, le rapport dit trois choses… / Le point essentiel à retenir, c'est que…\n• Simplifying for a non-specialist: Pour faire simple… / Concrètement, cela veut dire que… / C'est un peu comme si…\n• Relaying between two people (informal interpreting): Monsieur Bat demande si… / Elle dit, en gros, que… — use the third person and reported speech; keep the tone; don't add your opinion.\n• Managing a conflict: Si je vous comprends bien, vous reprochez à… / Ce qui semble vous réunir, c'est…\n• Explaining cultural differences: En Mongolie, il est d'usage de… ce qui peut surprendre un Français, car…\nMongolian speakers who master French are often asked to mediate in tourism, mining, diplomacy and NGOs.",
        "ЕХСҮТ (CEFR) зуучлалыг C2-ын гол хэсэгт тавьдаг: та бусдад ойлгоход тусалдаг.\n• Урт баримт бичгийг хурал дээр амаар хураах: En substance, le rapport dit trois choses… (Үндсэндээ тайлан гурван зүйл хэлж байна…) / Le point essentiel à retenir, c'est que… (Санах гол зүйл бол…)\n• Мэргэжлийн бус хүнд хялбарчлах: Pour faire simple… (Энгийнээр хэлбэл…) / Concrètement, cela veut dire que… (Бодитоор бол энэ нь … гэсэн үг) / C'est un peu comme si… (Энэ нь яг л … мэт)\n• Хоёр хүний хооронд дамжуулах (албан бус орчуулга): Monsieur Bat demande si… (Бат гуай … эсэхийг асууж байна) / Elle dit, en gros, que… (Тэр ерөнхийдөө … гэж байна) — гуравдугаар бие, шууд бус яриа хэрэглэ; өнгө аясыг хадгал; өөрийн санаа бүү нэм.\n• Зөрчил зохицуулах: Si je vous comprends bien, vous reprochez à… (Таныг зөв ойлгосон бол та … -г буруутгаж байна) / Ce qui semble vous réunir, c'est… (Таныг нэгтгэж байгаа зүйл бол…)\n• Соёлын ялгааг тайлбарлах: En Mongolie, il est d'usage de… ce qui peut surprendre un Français, car… (Монголд … заншилтай бөгөөд энэ нь франц хүнийг гайхшруулж магадгүй, учир нь…)\нФранц хэл эзэмшсэн монголчуудаас аялал жуулчлал, уул уурхай, дипломат харилцаа, ТББ-д зуучлахыг ихэвчлэн хүсдэг.",
      ),
    ],
    [
      ["la médiation", "ла мэдьясьон", "mediation", "зуучлал"],
      ["en substance", "ан сюбстанс", "in essence", "үндсэндээ"],
      ["en gros", "ан гро", "roughly, basically", "ерөнхийдөө"],
      ["concrètement", "конкрэтман", "concretely, in practice", "бодитоор"],
      ["reprocher", "рөпрошэ", "to reproach", "буруутгах"],
      ["il est d'usage de", "иль э дюзаж дө", "it is customary to", "… заншилтай"],
    ],
    [
      ["En substance, le rapport dit trois choses.", "ан сюбстанс, лө рапор ди труа шоз", "In essence, the report says three things.", "Үндсэндээ тайлан гурван зүйл хэлж байна."],
      ["Monsieur Bat demande si le contrat peut être prolongé.", "мөсьё бат дөманд си лө контра пө тэтр пролонжэ", "Mr Bat is asking whether the contract can be extended.", "Бат гуай гэрээг сунгаж болох эсэхийг асууж байна."],
      ["En Mongolie, il est d'usage d'offrir du thé au lait à l'invité.", "ан монголи, иль э дюзаж дофрир дү тэ о лэ а лэнвитэ", "In Mongolia it is customary to offer milk tea to a guest.", "Монголд зочдод сүүтэй цай барих заншилтай."],
    ],
    [
      ["When relaying between two people, you should…", "Хоёр хүний хооронд дамжуулахдаа та… ёстой", [["use the third person and not add your opinion", "гуравдугаар бие хэрэглэж, өөрийн санаа нэмэхгүй байх"], ["give your own opinion", "өөрийн санаагаа хэлэх"], ["translate word for word", "үгчлэн орчуулах"]], 0],
      ["“Pour faire simple” introduces…", "“Pour faire simple” нь… -ийг оруулдаг", [["a simplified explanation", "хялбаршуулсан тайлбар"], ["a complicated detail", "нарийн дэлгэрэнгүй"], ["a joke", "хошигнол"]], 0],
      ["“en gros” means…", "“en gros” гэдэг нь…", [["roughly, basically", "ерөнхийдөө"], ["in big letters", "том үсгээр"], ["wholesale only", "зөвхөн бөөнөөр"]], 0],
    ],
  ),
  FL(
    "fc2-storytelling",
    ["Storytelling and anecdotes", "Түүх өгүүлэх ба анекдот"],
    ["Tell a captivating story orally: suspense, tenses and rhythm.", "Сонирхолтой түүхийг амаар өгүүлэх: хүлээлт, цаг, хэмнэл."],
    14,
    [
      T(
        "Raconter une histoire",
        "Түүх ярих",
        "Good storytellers are admired in France (at dinner parties, in speeches, on radio).\n• Hook: Je vais vous raconter une histoire qui m'est arrivée il y a dix ans, et que je n'ai jamais osé raconter.\n• Tenses: in speech, the passé composé carries the action; the imparfait the setting; the present of narration (présent de narration) brings the climax closer: Et là, d'un coup, la porte s'ouvre…\n• Suspense: Et c'est à ce moment-là que… / Vous ne devinerez jamais qui… / Je vous le donne en mille ! (You'll never guess!)\n• Dialogue: reproduce voices: Il me regarde et il me fait : « Vous êtes sûr ? »\n• Ending (la chute): a punchline or a lesson: Depuis ce jour, je ne prends plus jamais le train sans ma carte d'identité.\nAvoid: too many details, digressions without return, revealing the end too early.",
        "Францад сайн түүх ярьдаг хүнийг (оройн зоогт, илтгэлд, радиод) биширдэг.\n• Эхлэл: Je vais vous raconter une histoire qui m'est arrivée il y a dix ans, et que je n'ai jamais osé raconter. (Арван жилийн өмнө надад тохиолдсон, хэзээ ч ярьж зүрхлээгүй түүхийг танд ярья.)\n• Цаг: ярианд passé composé үйлдлийг, imparfait орчныг илэрхийлнэ; өгүүлэмжийн одоо цаг (présent de narration) оргил үеийг ойртуулна: Et là, d'un coup, la porte s'ouvre… (Тэгтэл гэнэт хаалга нээгдэнэ…)\n• Хүлээлт: Et c'est à ce moment-là que… (Яг тэр үед…) / Vous ne devinerez jamais qui… (Хэн … гэдгийг та хэзээ ч таахгүй) / Je vous le donne en mille ! (Та таахгүй!)\n• Харилцан яриа: дуу хоолойг дуурай: Il me regarde et il me fait : « Vous êtes sûr ? » (Тэр над руу хараад: « Та итгэлтэй байна уу? » гэнэ.)\n• Төгсгөл (la chute): хурц төгсгөл эсвэл сургамж: Depuis ce jour, je ne prends plus jamais le train sans ma carte d'identité. (Тэр өдрөөс хойш би иргэний үнэмлэхгүйгээр хэзээ ч галт тэргэнд суудаггүй.)\нЗайлсхий: хэт олон дэлгэрэнгүй, буцаж ирэхгүй хазайлт, төгсгөлийг хэт эрт задлах.",
      ),
    ],
    [
      ["l'anecdote (f)", "ланэкдот", "anecdote", "анекдот, явдал"],
      ["oser", "озэ", "to dare", "зүрхлэх"],
      ["le présent de narration", "лө прэзан дө нарасьон", "narrative present", "өгүүлэмжийн одоо цаг"],
      ["le suspense", "лө сюспэнс", "suspense", "хүлээлт"],
      ["deviner", "дөвинэ", "to guess", "таах"],
      ["la digression", "ла дигрэсьон", "digression", "хазайлт"],
    ],
    [
      ["Et là, d'un coup, la porte s'ouvre…", "э ла, дэн ку, ла порт сувр", "And then, suddenly, the door opens…", "Тэгтэл гэнэт хаалга нээгдэнэ…"],
      ["Vous ne devinerez jamais qui était dans le train !", "ву нө дөвинөрэ жамэ ки этэ дан лө трэн", "You'll never guess who was on the train!", "Галт тэргэнд хэн байсныг та хэзээ ч таахгүй!"],
      ["Je vous le donne en mille !", "жө ву лө дон ан мийль", "You'll never guess!", "Та таахгүй!"],
    ],
    [
      ["The “présent de narration” is used to…", "“Présent de narration”-г… хэрэглэнэ", [["make the climax more vivid", "оргил үеийг илүү амьд болгох"], ["talk about the future", "ирээдүйн тухай ярих"], ["give orders", "тушаал өгөх"]], 0],
      ["“Je vous le donne en mille !” means…", "“Je vous le donne en mille !” гэдэг нь…", [["you'll never guess!", "та таахгүй!"], ["I'll give you a thousand euros", "би танд мянган евро өгнө"], ["I'll tell you a thousand times", "би танд мянган удаа хэлнэ"]], 0],
      ["What should you avoid when telling a story?", "Түүх ярихдаа юунаас зайлсхийх вэ?", [["revealing the end too early", "төгсгөлийг хэт эрт задлах"], ["using dialogue", "харилцан яриа хэрэглэх"], ["having a punchline", "хурц төгсгөлтэй байх"]], 0],
    ],
  ),
  FL(
    "fc2-dalf-c2-oral",
    ["The DALF C2 oral exam", "DALF C2 амаар шалгалт"],
    ["From documents to a structured monologue and a debate with the jury.", "Баримт бичгээс бүтэцтэй монолог ба комисстой мэтгэлцээн хүртэл."],
    16,
    [
      T(
        "L'épreuve orale du DALF C2",
        "DALF C2-ын амаар шалгалт",
        "In the DALF C2 oral (production orale), you listen to recorded documents (or read a dossier), take notes, and prepare for one hour. Then:\n1. Compte rendu: you present the content of the documents objectively (about 5–10 minutes).\n2. Développement personnel: you build an argued point of view on the issue raised (about 10 minutes).\n3. Débat with the jury: they challenge you; you defend, nuance and concede.\nTips:\n• Separate clearly the summary (no opinion) and your argument: Après avoir présenté les documents, j'aimerais à présent donner mon point de vue.\n• Use a plan with a problématique, even orally.\n• In the debate, accept objections gracefully: C'est une objection tout à fait pertinente. Je nuancerais néanmoins…\n• Keep a C2 level of precision: avoid vague words (chose, truc, faire).\nThe DALF is valid for life and exempts holders from French language tests for French universities.",
        "DALF C2-ын амаар шалгалтад (production orale) та бичлэг сонсох (эсвэл материал унших), тэмдэглэл хөтөлж, нэг цаг бэлтгэнэ. Дараа нь:\n1. Compte rendu: баримт бичгийн агуулгыг бодитойгоор танилцуулна (5–10 минут орчим).\n2. Développement personnel: хөндсөн асуудлаар үндэслэлтэй байр суурь гаргана (10 минут орчим).\n3. Комисстой мэтгэлцээн: тэд таныг шалгаж; та хамгаалж, нарийвчилж, буулт хийнэ.\нЗөвлөгөө:\n• Хураангуй (санаагүй) ба өөрийн үндэслэлээ тодорхой ялга: Après avoir présenté les documents, j'aimerais à présent donner mon point de vue. (Баримт бичгүүдийг танилцуулсны дараа одоо өөрийн байр суурийг хэлмээр байна.)\n• Амаар ч гэсэн problématique-тэй төлөвлөгөө хэрэглэ.\n• Мэтгэлцээнд эсэргүүцлийг эелдэгээр хүлээн ав: C'est une objection tout à fait pertinente. Je nuancerais néanmoins… (Энэ бол маш оновчтой эсэргүүцэл. Гэсэн хэдий ч би нарийвчилмаар байна…)\n• C2 түвшний нарийвчлалыг хадгал: тодорхойгүй үгнээс (chose, truc, faire) зайлсхий.\nDALF насан туршид хүчинтэй бөгөөд Францын их сургуульд франц хэлний шалгалтаас чөлөөлдөг.",
      ),
    ],
    [
      ["l'épreuve (f)", "лэпрөв", "test, exam paper", "шалгалт"],
      ["le compte rendu", "лө конт рандю", "report, summary", "тайлан, хураангуй"],
      ["le jury", "лө жюри", "examining panel", "комисс"],
      ["pertinent(e)", "пэртинан(т)", "relevant, apt", "оновчтой"],
      ["nuancer", "нюансэ", "to qualify, nuance", "нарийвчлах"],
      ["à présent", "а прэзан", "now", "одоо"],
    ],
    [
      ["J'aimerais à présent donner mon point de vue.", "жэмөрэ а прэзан донэ мон пуэн дө вю", "I would now like to give my point of view.", "Одоо өөрийн байр суурийг хэлмээр байна."],
      ["C'est une objection tout à fait pertinente.", "сэ түн обжэксьон ту та фэ пэртинант", "That's an entirely relevant objection.", "Энэ бол маш оновчтой эсэргүүцэл."],
      ["Je nuancerais néanmoins cette affirmation.", "жө нюансөрэ нэанмуэн сэт афирмасьон", "I would nevertheless qualify that statement.", "Гэсэн хэдий ч би энэ мэдэгдлийг нарийвчилмаар байна."],
    ],
    [
      ["What are the three parts of the DALF C2 oral?", "DALF C2 амаар шалгалтын гурван хэсэг юу вэ?", [["summary of documents, personal argument, debate", "баримт бичгийн хураангуй, хувийн үндэслэл, мэтгэлцээн"], ["reading aloud, dictation, translation", "чанга унших, цээж бичиг, орчуулга"], ["interview, song, poem", "ярилцлага, дуу, шүлэг"]], 0],
      ["In the summary part, you should…", "Хураангуй хэсэгт та… ёстой", [["present the documents objectively", "баримт бичгийг бодитойгоор танилцуулах"], ["give your opinion", "өөрийн санаагаа хэлэх"], ["criticise the jury", "комиссыг шүүмжлэх"]], 0],
      ["“pertinent” means…", "“pertinent” гэдэг нь…", [["relevant, apt", "оновчтой"], ["impertinent, rude", "бүдүүлэг"], ["permanent", "байнгын"]], 0],
    ],
  ),
];

const m6 = [
  FL(
    "fc2-legal-french",
    ["Legal French", "Хуулийн франц хэл"],
    ["Contracts, courts and the language of the law.", "Гэрээ, шүүх ба хуулийн хэл."],
    16,
    [
      T(
        "Le français juridique",
        "Хуулийн франц хэл",
        "French law is codified (le Code civil of 1804, called « le Code Napoléon », inspired many countries). Legal French has its own vocabulary and style:\n• Courts: le tribunal judiciaire (civil and criminal cases), la cour d'appel, la Cour de cassation (supreme court for civil/criminal law), le Conseil d'État (administrative law).\n• People: le juge, l'avocat(e), le procureur (prosecutor), le plaignant (plaintiff), le prévenu / l'accusé (defendant), le notaire.\n• Contracts: les parties, les clauses, le préambule, ci-après dénommé « le Prestataire » (hereinafter called), sous réserve de, nonobstant (notwithstanding), à titre gracieux (free of charge), résilier (to terminate), la mise en demeure (formal notice).\n• Style: present tense with the value of obligation (Le locataire verse le loyer… = must pay), passive, impersonal forms (Il est convenu ce qui suit).\nFalse friends: un délit is an offence (not delight); la juridiction is a court; le crime is only a serious felony.",
        "Францын хууль кодчилогдсон (1804 оны Иргэний хууль буюу « Наполеоны хууль » олон оронд нөлөөлсөн). Хуулийн франц хэл өөрийн үгсийн сан, хэв маягтай:\n• Шүүх: le tribunal judiciaire (иргэний ба эрүүгийн хэрэг), la cour d'appel (давж заалдах шүүх), la Cour de cassation (иргэний/эрүүгийн дээд шүүх), le Conseil d'État (захиргааны хууль).\n• Хүмүүс: le juge (шүүгч), l'avocat(e) (өмгөөлөгч), le procureur (прокурор), le plaignant (нэхэмжлэгч), le prévenu / l'accusé (шүүгдэгч), le notaire (нотариатч).\n• Гэрээ: les parties (талууд), les clauses (заалтууд), le préambule (оршил), ci-après dénommé « le Prestataire » (цаашид « Гүйцэтгэгч » гэх), sous réserve de (… -ийн нөхцөлтэйгээр), nonobstant (үл харгалзан), à titre gracieux (үнэ төлбөргүй), résilier (цуцлах), la mise en demeure (албан шаардлага).\n• Хэв маяг: үүргийн утгатай одоо цаг (Le locataire verse le loyer… = төлөх ёстой), үйлдэгдэх хэв, хүнгүй хэлбэр (Il est convenu ce qui suit — Дараах зүйлийг тохиролцов).\нХуурамч найз: un délit бол зөрчил (баяр баясгалан биш); la juridiction бол шүүх; le crime зөвхөн хүнд гэмт хэрэг.",
      ),
    ],
    [
      ["la clause", "ла клоз", "clause", "заалт"],
      ["résilier", "рэзилье", "to terminate (a contract)", "цуцлах"],
      ["nonobstant", "нонобстан", "notwithstanding", "үл харгалзан"],
      ["la mise en demeure", "ла миз ан дөмөр", "formal notice", "албан шаардлага"],
      ["le délit", "лө дэли", "offence, misdemeanour", "зөрчил, гэмт хэрэг"],
      ["le procureur", "лө прокюрөр", "public prosecutor", "прокурор"],
    ],
    [
      ["Il est convenu ce qui suit.", "иль э конвөню сө ки сюи", "The following has been agreed.", "Дараах зүйлийг тохиролцов."],
      ["Le contrat peut être résilié avec un préavis de trois mois.", "лө контра пө тэтр рэзилье авэк эн прэави дө труа муа", "The contract can be terminated with three months' notice.", "Гэрээг гурван сарын өмнө мэдэгдэж цуцалж болно."],
      ["La société, ci-après dénommée « le Prestataire »…", "ла сосьетэ, си-апрэ дэномэ лө прэстатэр", "The company, hereinafter called “the Provider”…", "Компани, цаашид « Гүйцэтгэгч » гэх…"],
    ],
    [
      ["“résilier un contrat” means…", "“résilier un contrat” гэдэг нь…", [["to terminate a contract", "гэрээ цуцлах"], ["to sign a contract", "гэрээ гарын үсэг зурах"], ["to renew a contract", "гэрээ сунгах"]], 0],
      ["“un délit” is…", "“un délit” бол…", [["an offence", "зөрчил, гэмт хэрэг"], ["a delight", "баяр баясгалан"], ["a delay", "хоцрогдол"]], 0],
      ["In a contract, “Le locataire verse le loyer” expresses…", "Гэрээнд “Le locataire verse le loyer” нь… -ийг илэрхийлдэг", [["an obligation", "үүрэг"], ["a past fact", "өнгөрсөн баримт"], ["a wish", "хүсэл"]], 0],
    ],
  ),
  FL(
    "fc2-economic-and-financial-french",
    ["Economic and financial French", "Эдийн засаг, санхүүгийн франц хэл"],
    ["Markets, public finance and the economic press.", "Зах зээл, улсын санхүү ба эдийн засгийн хэвлэл."],
    16,
    [
      T(
        "Le français économique",
        "Эдийн засгийн франц хэл",
        "To read Les Échos or Le Monde Économie, you need:\n• Macro-economics: le PIB (GDP), la croissance, la récession, l'inflation, le taux de chômage, la dette publique, le déficit budgétaire, la balance commerciale, la politique monétaire (BCE = European Central Bank), les taux d'intérêt.\n• Business: le chiffre d'affaires (turnover), le bénéfice / la perte, la marge, l'actionnaire, le dividende, une fusion-acquisition, une introduction en Bourse (IPO), un plan social (layoffs).\n• Trends (verbs from C1): les prix flambent (soar), le marché dévisse (plunges), l'euro se raffermit, la croissance marque le pas (stalls).\n• Mongolia-related: les matières premières, le cuivre, le charbon, l'exploitation minière (Oyu Tolgoi), la dépendance aux exportations vers la Chine, le fonds souverain.\nStyle of the economic press: heavy nominalisation (la hausse des taux, le ralentissement de l'activité), metaphors of weather and health (l'économie est en convalescence, une embellie).",
        "Les Échos эсвэл Le Monde Économie унших хэрэгтэй:\n• Макро эдийн засаг: le PIB (ДНБ), la croissance (өсөлт), la récession (уналт), l'inflation, le taux de chômage (ажилгүйдлийн түвшин), la dette publique (улсын өр), le déficit budgétaire (төсвийн алдагдал), la balance commerciale (худалдааны тэнцэл), la politique monétaire (мөнгөний бодлого; BCE = Европын төв банк), les taux d'intérêt (хүүгийн түвшин).\n• Бизнес: le chiffre d'affaires (борлуулалтын орлого), le bénéfice / la perte (ашиг / алдагдал), la marge, l'actionnaire (хувьцаа эзэмшигч), le dividende (ногдол ашиг), une fusion-acquisition (нэгдэх, худалдан авах), une introduction en Bourse (хувьцаа анх гаргах), un plan social (бөөнөөр халах).\n• Хандлага (C1-ийн үйл үгс): les prix flambent (үнэ огцом өсөх), le marché dévisse (зах зээл огцом унах), l'euro se raffermit (евро бэхжих), la croissance marque le pas (өсөлт зогсонги).\n• Монголтой холбоотой: les matières premières (түүхий эд), le cuivre (зэс), le charbon (нүүрс), l'exploitation minière (уул уурхай, Оюу толгой), Хятад руу экспортын хамаарал, le fonds souverain (үндэсний баялгийн сан).\нЭдийн засгийн хэвлэлийн хэв маяг: их нэршүүлэлт (la hausse des taux, le ralentissement de l'activité), цаг агаар, эрүүл мэндийн зүйрлэл (l'économie est en convalescence — эдийн засаг эдгэрч байна, une embellie — сайжрал).",
      ),
    ],
    [
      ["le PIB", "лө пэ-и-бэ", "GDP", "ДНБ"],
      ["le chiffre d'affaires", "лө шифр дафэр", "turnover, revenue", "борлуулалтын орлого"],
      ["l'actionnaire (m/f)", "лаксьонэр", "shareholder", "хувьцаа эзэмшигч"],
      ["flamber", "фламбэ", "to soar (prices)", "огцом өсөх"],
      ["les matières premières", "лэ матьер прөмьер", "raw materials, commodities", "түүхий эд"],
      ["une embellie", "үн амбэли", "an improvement, bright spell", "сайжрал"],
    ],
    [
      ["Le PIB a progressé de 5 % l'an dernier.", "лө пэ-и-бэ а прогрэсэ дө сэнк пур сан лан дэрнье", "GDP grew by 5% last year.", "Өнгөрсөн жил ДНБ 5 %-иар өссөн."],
      ["L'économie mongole dépend fortement du cuivre et du charbon.", "лэкономи монголь дэпан фортөман дү куивр э дү шарбон", "The Mongolian economy depends heavily on copper and coal.", "Монголын эдийн засаг зэс, нүүрснээс ихээхэн хамааралтай."],
      ["On observe une légère embellie sur le marché de l'emploi.", "он нобсэрв үн лэжэр амбэли сюр лө маршэ дө ламплуа", "There is a slight improvement in the job market.", "Ажлын байрны зах зээлд бага зэрэг сайжрал ажиглагдаж байна."],
    ],
    [
      ["“le chiffre d'affaires” is…", "“le chiffre d'affaires” бол…", [["turnover, revenue", "борлуулалтын орлого"], ["a business card", "нэрийн хуудас"], ["a secret code", "нууц код"]], 0],
      ["“Les prix flambent” means prices…", "“Les prix flambent” гэдэг нь үнэ…", [["are soaring", "огцом өсч байна"], ["are burning products", "бүтээгдэхүүн шатааж байна"], ["are stable", "тогтвортой"]], 0],
      ["“un plan social” in France usually means…", "Францад “un plan social” ихэвчлэн… гэсэн утгатай", [["a layoff plan", "бөөнөөр халах төлөвлөгөө"], ["a party", "үдэшлэг"], ["a welfare benefit", "халамжийн тэтгэмж"]], 0],
    ],
  ),
  FL(
    "fc2-scientific-writing",
    ["Scientific and research writing", "Эрдэм шинжилгээний бичиг"],
    ["Structure of a research article, precision, caution and the « nous » of modesty.", "Эрдэм шинжилгээний өгүүллийн бүтэц, нарийвчлал, болгоомж ба даруу « nous »."],
    16,
    [
      T(
        "Rédiger un article scientifique",
        "Эрдэм шинжилгээний өгүүлэл бичих",
        "French research articles (and theses: la thèse de doctorat) follow a structure close to the international IMRaD: introduction, méthodologie, résultats, discussion, conclusion, bibliographie.\nStyle:\n• Le « nous » de modestie: Nous avons montré que… (even with a single author) or impersonal forms: Il apparaît que…, On constate que…\n• Precision: quantify (dans 73 % des cas), define terms (Nous entendons par « nomadisme pastoral »…).\n• Caution (scientific modality): Ces résultats suggèrent que… / semblent indiquer… / Il est probable que… / sous réserve de confirmation.\n• Logical links: Il en résulte que…, Dès lors…, En revanche…, Toutefois…, Par conséquent…\n• Limits: Notre étude présente certaines limites : l'échantillon est restreint…\n• Avoid: je pense, absolute claims, emotional language, colloquial words.\nCitations follow norms (APA, ISO 690) and plagiarism is severely sanctioned.",
        "Францын эрдэм шинжилгээний өгүүлэл (болон диссертаци: la thèse de doctorat) олон улсын IMRaD-тэй ойролцоо бүтэцтэй: оршил, арга зүй, үр дүн, хэлэлцүүлэг, дүгнэлт, ном зүй.\нХэв маяг:\n• Даруу « nous »: Nous avons montré que… (ганц зохиогчтой ч гэсэн) эсвэл хүнгүй хэлбэр: Il apparaît que… (… нь харагдаж байна), On constate que… (… ажиглагдаж байна)\n• Нарийвчлал: тоогоор илэрхийл (dans 73 % des cas), нэр томьёог тодорхойл (Nous entendons par « nomadisme pastoral »… — « Бэлчээрийн нүүдэл » гэдэгт бид … -г ойлгоно).\n• Болгоомж (шинжлэх ухааны модаль байдал): Ces résultats suggèrent que… / semblent indiquer… / Il est probable que… / sous réserve de confirmation (батлагдах нөхцөлтэйгээр).\n• Логик холбоос: Il en résulte que…, Dès lors…, En revanche…, Toutefois…, Par conséquent…\n• Хязгаарлалт: Notre étude présente certaines limites : l'échantillon est restreint… (Манай судалгаа зарим хязгаарлалттай: түүвэр бага…)\n• Зайлсхий: je pense, хэт туйлширсан үг, сэтгэл хөдлөл, ярианы үг.\нИшлэл стандартыг (APA, ISO 690) дагадаг бөгөөд хулгайлалтыг хатуу шийтгэдэг.",
      ),
    ],
    [
      ["la thèse de doctorat", "ла тэз дө доктора", "doctoral thesis", "докторын диссертаци"],
      ["l'échantillon (m)", "лэшантийон", "sample", "түүвэр"],
      ["la méthodologie", "ла мэтодоложи", "methodology", "арга зүй"],
      ["il en résulte que", "иль ан рэзюльт кө", "it follows that", "үүнээс … гэж гарна"],
      ["restreint(e)", "рэстрэн(т)", "limited, small", "хязгаарлагдмал"],
      ["le plagiat", "лө плажья", "plagiarism", "хулгайлал"],
    ],
    [
      ["Nous avons montré que le surpâturage réduit la biodiversité.", "ну завон монтрэ кө лө сюрпатюраж рэдюи ла биодивэрситэ", "We have shown that overgrazing reduces biodiversity.", "Хэт бэлчээрлэлт биологийн олон янз байдлыг бууруулдгийг бид харуулсан."],
      ["Ces résultats semblent indiquer une tendance.", "сэ рэзюльта самбль эндикэ үн танданс", "These results seem to indicate a trend.", "Эдгээр үр дүн хандлагыг харуулж байх шиг байна."],
      ["L'échantillon est restreint : 40 familles d'éleveurs.", "лэшантийон э рэстрэн : карант фамий дэлөвөр", "The sample is small: 40 herding families.", "Түүвэр бага: 40 малчин өрх."],
    ],
    [
      ["The “nous de modestie” is used…", "“Nous de modestie”-г… хэрэглэнэ", [["even by a single author", "ганц зохиогч ч гэсэн"], ["only by large teams", "зөвхөн том багууд"], ["to address the reader", "уншигчид хандахад"]], 0],
      ["Which expresses scientific caution?", "Аль нь шинжлэх ухааны болгоомжийг илэрхийлдэг вэ?", ["Ces résultats suggèrent que…", "Il est absolument certain que…", "Tout le monde sait que…"], 0],
      ["“l'échantillon” is…", "“l'échantillon” бол…", [["the sample", "түүвэр"], ["the conclusion", "дүгнэлт"], ["the author", "зохиогч"]], 0],
    ],
  ),
  FL(
    "fc2-diplomatic-language",
    ["Diplomatic and institutional language", "Дипломат ба байгууллагын хэл"],
    ["Communiqués, speeches and the art of saying things without saying them.", "Мэдэгдэл, илтгэл ба шууд хэлэхгүйгээр хэлэх урлаг."],
    16,
    [
      T(
        "La langue de la diplomatie",
        "Дипломат хэл",
        "French was the language of diplomacy for centuries and remains an official language of the UN, the EU, the African Union and the Olympic movement.\nDiplomatic language softens and codes:\n• « Des discussions franches et constructives » = serious disagreements.\n• « Un échange de vues approfondi » = no agreement reached.\n• « Nous prenons note de… » = we don't agree but won't fight.\n• « La France exprime sa vive préoccupation » = strong disapproval; « condamne fermement » = the strongest.\n• « Dans un esprit d'ouverture » / « sur la base du respect mutuel ».\nStructures of a communiqué: Le ministre de l'Europe et des Affaires étrangères s'est entretenu avec son homologue mongol. Les deux ministres ont salué… Ils sont convenus de… (formal: convenir de takes être in careful usage).\nVocabulary: l'homologue (counterpart), l'ambassade, le chargé d'affaires, la lettre de créance (credentials), un accord-cadre, une visite d'État, la coopération bilatérale.\nFrance and Mongolia established diplomatic relations in 1965.",
        "Франц хэл олон зууны турш дипломат харилцааны хэл байсан бөгөөд НҮБ, ЕХ, Африкийн холбоо, Олимпийн хөдөлгөөний албан ёсны хэл хэвээр байна.\нДипломат хэл зөөлрүүлж, кодлодог:\n• « Des discussions franches et constructives » (илэн далангүй, бүтээлч яриа) = ноцтой санал зөрөлдөөн.\n• « Un échange de vues approfondi » (гүнзгий санал солилцоо) = тохиролцоонд хүрээгүй.\n• « Nous prenons note de… » (… -г тэмдэглэж авлаа) = санал нийлэхгүй боловч тэмцэхгүй.\n• « La France exprime sa vive préoccupation » (гүн санаа зовнилоо илэрхийлж байна) = хүчтэй эсэргүүцэл; « condamne fermement » (эрс буруушааж байна) = хамгийн хүчтэй.\n• « Dans un esprit d'ouverture » (нээлттэй байдлын үүднээс) / « sur la base du respect mutuel » (харилцан хүндэтгэлд үндэслэн).\нМэдэгдлийн бүтэц: Le ministre de l'Europe et des Affaires étrangères s'est entretenu avec son homologue mongol. (Европ, гадаад хэргийн сайд Монголын хамтран ажиллагч сайдтайгаа ярилцав.) Les deux ministres ont salué… (Хоёр сайд … -г сайшаав.) Ils sont convenus de… (Тэд … -д тохиролцов; нямбай хэрэглээнд convenir de нь être-тэй.)\нҮгсийн сан: l'homologue (хамтран ажиллагч), l'ambassade (элчин сайдын яам), le chargé d'affaires (хэрэг хамаарагч), la lettre de créance (итгэмжлэх жуух бичиг), un accord-cadre (суурь хэлэлцээр), une visite d'État (төрийн айлчлал), la coopération bilatérale (хоёр талын хамтын ажиллагаа).\нФранц, Монгол 1965 онд дипломат харилцаа тогтоосон.",
      ),
    ],
    [
      ["l'homologue (m/f)", "ломолог", "counterpart", "хамтран ажиллагч"],
      ["s'entretenir avec", "сантрөтөнир авэк", "to hold talks with", "ярилцах"],
      ["la préoccupation", "ла прэокюпасьон", "concern", "санаа зовнил"],
      ["la lettre de créance", "ла лэтр дө крэанс", "credentials (of an ambassador)", "итгэмжлэх жуух бичиг"],
      ["bilatéral(e)", "билатэраль", "bilateral", "хоёр талын"],
      ["l'accord-cadre (m)", "лакор-кадр", "framework agreement", "суурь хэлэлцээр"],
    ],
    [
      ["Le ministre s'est entretenu avec son homologue mongol.", "лө министр сэ тантрөтөню авэк сон номолог монголь", "The minister held talks with his Mongolian counterpart.", "Сайд Монголын хамтран ажиллагч сайдтайгаа ярилцав."],
      ["Les discussions ont été franches et constructives.", "лэ дискюсьон зон этэ франш э конструктив", "The discussions were frank and constructive.", "Яриа хэлэлцээ илэн далангүй, бүтээлч болов."],
      ["La France et la Mongolie ont établi des relations diplomatiques en 1965.", "ла франс э ла монголи он тэтабли дэ рөласьон дипломатик ан мийль нөф сан суасант-сэнк", "France and Mongolia established diplomatic relations in 1965.", "Франц, Монгол 1965 онд дипломат харилцаа тогтоосон."],
    ],
    [
      ["“Des discussions franches et constructives” often means…", "“Des discussions franches et constructives” ихэвчлэн… гэсэн утгатай", [["there were serious disagreements", "ноцтой санал зөрөлдөөн гарсан"], ["everyone agreed completely", "бүгд бүрэн санал нийлсэн"], ["the meeting was cancelled", "уулзалт цуцлагдсан"]], 0],
      ["Which is the strongest expression?", "Аль нь хамгийн хүчтэй илэрхийлэл вэ?", ["condamne fermement", "prend note", "exprime sa préoccupation"], 0],
      ["“l'homologue” is…", "“l'homologue” бол…", [["a counterpart", "хамтран ажиллагч"], ["a homonym", "ижил нэртэй үг"], ["an ambassador's car", "элчин сайдын машин"]], 0],
    ],
  ),
  FL(
    "fc2-translation-techniques",
    ["Translation techniques", "Орчуулгын арга"],
    ["Modulation, transposition, equivalence: translating between French, English and Mongolian.", "Модуляц, транспозиц, дүйцэл: франц, англи, монгол хэлний хооронд орчуулах."],
    16,
    [
      T(
        "Traduire, pas transcoder",
        "Код солих биш, орчуулах",
        "The classic French translation theory (Vinay and Darbelnet, 1958) names procedures you already use intuitively:\n• L'emprunt (borrowing): un ger, le khöömii, le naadam.\n• Le calque: literal structure: gratte-ciel (skyscraper).\n• La transposition: changing grammatical category: « Dès son arrivée » (noun) = As soon as he arrived (verb).\n• La modulation: changing the point of view: « Ce n'est pas difficile » = C'est facile; « Défense de fumer » = No smoking; English « Keep out of reach of children » = « Tenir hors de portée des enfants ».\n• L'équivalence: same situation, different expression: proverbs and idioms (« Il pleut des cordes » = It's raining cats and dogs = Аадар бороо).\n• L'adaptation: changing a cultural reference: a French « baguette » in a children's book might become « боов » in Mongolian.\nFrench tends to use more nouns, English more verbs, Mongolian puts the verb last and uses converbs: translate the meaning and the effect, never the words alone.",
        "Францын сонгодог орчуулгын онол (Винэ ба Дарбельне, 1958) таны зөн совингоор хэрэглэдэг аргуудыг нэрлэдэг:\n• L'emprunt (зээл): un ger, le khöömii, le naadam.\n• Le calque (үгчилсэн): шууд бүтэц: gratte-ciel (тэнгэр шүргэгч).\n• La transposition (транспозиц): үгийн аймгийг өөрчлөх: « Dès son arrivée » (нэр үг) = Тэр ирэнгүүт (үйл үг).\n• La modulation (модуляц): өнцгөө өөрчлөх: « Ce n'est pas difficile » = Амархан; « Défense de fumer » = Тамхи татахыг хориглоно; англи « Keep out of reach of children » = « Tenir hors de portée des enfants » (Хүүхэд хүрэхээргүй газар хадгална уу).\n• L'équivalence (дүйцэл): ижил нөхцөл, өөр илэрхийлэл: зүйр үг, хэлц (« Il pleut des cordes » = It's raining cats and dogs = Аадар бороо).\n• L'adaptation (тохируулга): соёлын ишлэлийг өөрчлөх: хүүхдийн номын францын « baguette » монгол хэлэнд « боов » болж магадгүй.\нФранц хэл илүү олон нэр үг, англи хэл илүү олон үйл үг хэрэглэх хандлагатай; монгол хэл үйл үгээ төгсгөлд тавьж, нөхцөл үйл үг хэрэглэдэг: зөвхөн үгийг биш, утга ба нөлөөг орчуул.",
      ),
    ],
    [
      ["l'emprunt (m)", "лампрэн", "borrowing, loanword", "зээл үг"],
      ["la transposition", "ла транспозисьон", "transposition", "үгийн аймгийг өөрчлөх"],
      ["la modulation", "ла модюласьон", "modulation, change of viewpoint", "өнцөг өөрчлөх"],
      ["l'équivalence (f)", "лэкиваланс", "equivalence", "дүйцэл"],
      ["l'adaptation (f)", "ладаптасьон", "adaptation", "тохируулга"],
      ["hors de portée", "ор дө портэ", "out of reach", "хүрэхээргүй"],
    ],
    [
      ["Dès son arrivée, il a appelé sa mère.", "дэ сон наривэ, иль а апөлэ са мэр", "As soon as he arrived, he called his mother.", "Тэр ирэнгүүтээ ээж рүүгээ залгасан."],
      ["Tenir hors de portée des enfants.", "тэнир ор дө портэ дэ занфан", "Keep out of reach of children.", "Хүүхэд хүрэхээргүй газар хадгална уу."],
      ["Il pleut des cordes !", "иль плө дэ корд", "It's raining cats and dogs!", "Аадар бороо орж байна!"],
    ],
    [
      ["Translating “Dès son arrivée” as “As soon as he arrived” is…", "“Dès son arrivée”-г “As soon as he arrived” гэж орчуулах нь…", ["a transposition", "a borrowing", "a calque"], 0],
      ["Using “ger” in a French text is…", "Франц эхэд “ger” хэрэглэх нь…", ["a borrowing (emprunt)", "a modulation", "an adaptation"], 0],
      ["“Il pleut des cordes” → “It's raining cats and dogs” is…", "“Il pleut des cordes” → “It's raining cats and dogs” нь…", ["an equivalence", "a calque", "a transposition"], 0],
    ],
  ),
];

export const frenchC2Part3: Module[] = [
  mod(5, "advanced-speaking", ["Advanced speaking", "Ахисан түвшний яриа"], ["Eloquence, persuasion and negotiation, mediation, storytelling and the DALF C2 oral.", "Уран илтгэх, ятгах ба хэлэлцээр, зуучлал, түүх өгүүлэх, DALF C2 амаар шалгалт."], m5),
  mod(6, "professional-and-academic-fluency", ["Professional and academic fluency", "Мэргэжлийн ба эрдэм шинжилгээний чадамж"], ["Legal, economic, scientific and diplomatic French, and translation techniques.", "Хуулийн, эдийн засгийн, шинжлэх ухааны, дипломат франц хэл ба орчуулгын арга."], m6),
];
