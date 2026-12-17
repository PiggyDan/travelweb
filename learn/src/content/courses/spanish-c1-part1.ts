import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Spanish — C1 (Advanced, DELE C1), for Mongolian speakers. Module 1. To be checked by a Spanish teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Spanish answer option, the same in both platform languages. */
const s = (x: string): Bi => bi(x, x);

/* ───────────── Module 1 — Language and communication ───────────── */

const variedades = lesson(
  "c1-variedades-del-espanol",
  bi("Varieties of Spanish: Spain and Latin America", "Испани хэлний хувилбарууд: Испани ба Латин Америк"),
  bi("Pronunciation, vocabulary and grammar differences between the main varieties.", "Үндсэн хувилбаруудын дуудлага, үгсийн сан, дүрмийн ялгаа."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("One language, many norms", "Нэг хэл, олон хэм хэмжээ"),
        bi(
          "Spanish is spoken by more than 480 million native speakers, and no single variety is the “correct” one. The Real Academia Española and the Asociación de Academias de la Lengua Española (ASALE) accept a pluricentric norm: Madrid, Mexico City, Buenos Aires, Bogotá or Santiago all produce educated Spanish. At C1 you are expected to understand all of them and to produce a neutral, widely understood register.\n\nThe best-known phonetic split is seseo vs. distinción. In most of Spain the letters z and c (before e, i) are pronounced /θ/ (cielo, zapato), distinct from s. In Latin America, the Canary Islands and parts of Andalusia, all of them are pronounced /s/ (seseo). Other features: yeísmo (ll = y, almost universal), the aspiration or loss of final -s in the Caribbean, Chile and Andalusia (¿cómo estáh?), and the rioplatense pronunciation of ll/y as /ʃ/ or /ʒ/ (“calle” → “cashe”).",
          "Испани хэлээр 480 гаруй сая хүн төрөлх хэлээрээ ярьдаг бөгөөд аль нэг хувилбар нь “цорын ганц зөв” биш. Real Academia Española болон ASALE нь олон төвт хэм хэмжээг хүлээн зөвшөөрдөг: Мадрид, Мехико, Буэнос-Айрес, Богота, Сантьяго хотуудын боловсролтой хүмүүсийн яриа бүгд зөв. C1 түвшинд та бүгдийг ойлгож, өргөн ойлгогдох төвийг сахисан хэлбэрээр ярьж чаддаг байх ёстой.\n\nХамгийн алдартай дуудлагын ялгаа нь seseo ба distinción. Испанийн ихэнх нутагт z болон c (e, i-ийн өмнө) нь /θ/ (Монгол хэлний “с”-ээс ялгаатай, гэлийн завсар гарсан дуу) гэж дуудагддаг (cielo, zapato). Латин Америк, Канарын арлууд, Андалусийн зарим хэсэгт бүгд /s/ гэж дуудагдана (seseo). Бусад онцлог: yeísmo (ll = y, бараг бүх газар), Карибын тэнгис, Чили, Андалусид үгийн төгсгөлийн -s сулрах эсвэл алдагдах, мөн Рио-де-ла-Платагийн ll/y-г /ʃ/ гэж дуудах (“calle” → “каше”).",
        ),
      ),
      text(
        bi("Vocabulary and grammar differences", "Үгсийн сан ба дүрмийн ялгаа"),
        bi(
          "Vocabulary: coche (Spain) / carro (Mexico, Colombia, Caribbean) / auto (Río de la Plata, Chile); ordenador (Spain) / computadora (Latin America); móvil (Spain) / celular (Latin America); piso / departamento; zumo / jugo; patata / papa; conducir / manejar; coger (neutral in Spain, vulgar in much of Latin America; use tomar, agarrar).\n\nGrammar: (1) vosotros in Spain, ustedes for everyone in Latin America (and in the Canaries and western Andalusia). (2) Use of the pretérito perfecto: in Spain, “Hoy he trabajado mucho”; in much of Latin America, “Hoy trabajé mucho”. (3) Leísmo and laísmo in northern Spain: “Le vi ayer” (to a man), accepted by the RAE only for masculine persons. (4) Diminutives: very productive in Mexico and Colombia (ahorita, un cafecito), less so in Spain.\n\nAt C1 the task is not to choose a side but to recognise the variation and, when you write formally, to avoid regionalisms that a reader elsewhere may not understand.",
          "Үгсийн сан: coche (Испани) / carro (Мексик, Колумб, Карибын тэнгис) / auto (Рио-де-ла-Плата, Чили); ordenador (Испани) / computadora (Латин Америк); móvil (Испани) / celular (Латин Америк); piso / departamento (орон сууц); zumo / jugo (шүүс); patata / papa; conducir / manejar (жолоодох); coger (Испанид энгийн, харин Латин Америкийн ихэнх оронд бүдүүлэг; tomar, agarrar гэж хэлнэ).\n\nДүрэм: (1) Испанид vosotros, Латин Америкт бүх хүнд ustedes (мөн Канарын арлууд, баруун Андалусид). (2) pretérito perfecto-ийн хэрэглээ: Испанид “Hoy he trabajado mucho”, Латин Америкийн ихэнх нутагт “Hoy trabajé mucho”. (3) Хойд Испанид leísmo, laísmo: “Le vi ayer” (эрэгтэй хүнийг), RAE зөвхөн эрэгтэй хүний хувьд зөвшөөрдөг. (4) Багасгах дагавар: Мексик, Колумбад маш өргөн (ahorita, un cafecito), Испанид арай бага.\n\nC1 түвшинд зорилго нь тал сонгох биш, харин хувилбарын ялгааг таньж, албан бичигт өөр газрын уншигчид ойлгохгүй байж болох нутгийн үгсээс зайлсхийх явдал юм.",
        ),
      ),
      note(bi("“Coger” is the classic trap: perfectly normal in Madrid (coger el autobús), but avoid it with Latin American speakers.", "“Coger” бол сонгодог занга: Мадридад хэвийн (coger el autobús), харин Латин Америкийн хүмүүстэй ярихдаа зайлсхий.")),
    ],
    vocabulary: [
      w("la variedad", "ла бариэдад", "variety (of a language)", "хэлний хувилбар"),
      w("el seseo", "эль сэсэо", "pronouncing z/c as s", "z/c-г s гэж дуудах үзэгдэл"),
      w("el yeísmo", "эль йэисмо", "pronouncing ll as y", "ll-г y гэж дуудах үзэгдэл"),
      w("el léxico", "эль лэксико", "vocabulary, lexicon", "үгсийн сан"),
      w("el regionalismo", "эль рэхионализмо", "regionalism", "нутгийн хэллэг"),
      w("pluricéntrico", "плурисэнтрико", "pluricentric", "олон төвт"),
      w("el préstamo", "эль прэстамо", "loanword", "зээлэгдсэн үг"),
      w("el hablante nativo", "эль аблантэ нативо", "native speaker", "төрөлх хэлээрээ ярьдаг хүн"),
      w("la norma culta", "ла норма культа", "educated standard", "боловсролтой хүмүүсийн хэм хэмжээ"),
      w("neutro", "нэутро", "neutral (register)", "төвийг сахисан"),
    ],
    examples: [
      ex("En España se dice «ordenador», pero en América se prefiere «computadora».", "эн эспанья сэ дисэ ордэнадор, пэро эн амэрика сэ прэфиэрэ компутадора", "Испанид «ordenador» гэдэг боловч Америкт «computadora»-г илүүд үздэг."),
      ex("Los hablantes de Buenos Aires pronuncian «calle» con un sonido parecido a «sh».", "лос аблантэс дэ буэнос айрэс проунунсиан калье кон ун сонидо парэсидо а ше", "Буэнос-Айресийн хүмүүс «calle»-г «ш»-тэй төстэй дуугаар дууддаг."),
      ex("La RAE reconoce que el español es una lengua pluricéntrica.", "ла рэал аэ рэконосэ кэ эль эспаньол эс уна лэнгуа плурисэнтрика", "RAE испани хэл олон төвт хэл гэдгийг хүлээн зөвшөөрдөг."),
      ex("En una carta formal conviene evitar los regionalismos.", "эн уна карта формал комбиэнэ эбитар лос рэхионализмос", "Албан захидалд нутгийн хэллэгээс зайлсхийх нь зүйтэй."),
      ex("Aquí decimos «móvil», pero en México dicen «celular».", "аки дэсимос мобил, пэро эн мэхико дисэн сэлулар", "Бид энд «móvil» гэдэг, Мексикт «celular» гэж хэлдэг."),
    ],
    quiz: quiz([
      q("q1", bi("What is “seseo”?", "“Seseo” гэж юу вэ?"), [bi("Pronouncing z and c (before e, i) as /s/", "z, c (e, i-ийн өмнө) үсгийг /s/ гэж дуудах"), bi("Dropping the final -s", "Төгсгөлийн -s-г хаях"), bi("Using vosotros", "Vosotros хэрэглэх"), bi("Pronouncing ll as y", "ll-г y гэж дуудах")], 0),
      q("q2", bi("Which word is the Latin American equivalent of “ordenador”?", "“Ordenador”-ын Латин Америк дахь хувилбар аль нь вэ?"), [s("el celular"), s("la computadora"), s("el jugo"), s("el departamento")], 1),
      q("q3", bi("In which register should you avoid “coger” with Latin Americans?", "Латин Америкийн хүнтэй яриагаар “coger”-ээс яагаад зайлсхийх вэ?"), [bi("It is archaic", "Хуучирсан"), bi("It is too formal", "Хэтэрхий албан"), bi("It can be vulgar in many countries", "Олон оронд бүдүүлэг утгатай"), bi("It does not exist there", "Тэнд байдаггүй")], 2),
      q("q4", bi("Which pronoun is used by everyone in Latin America as the plural “you”?", "Латин Америкт олонлог “та нар” гэдэгт хэн хүнгүй ямар төлөөний үг хэрэглэдэг вэ?"), [s("vosotros"), s("vos"), s("tú"), s("ustedes")], 3),
    ]),
  },
);

const voseo = lesson(
  "c1-voseo-y-tratamiento",
  bi("Voseo and forms of address", "Voseo ба хандах хэлбэрүүд"),
  bi("Tú, vos, usted, vosotros and ustedes: who uses what, and how vos is conjugated.", "Tú, vos, usted, vosotros, ustedes: хэн юуг хэрэглэх ба vos хэрхэн нөхцөлдөх."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("What is voseo?", "Voseo гэж юу вэ?"),
        bi(
          "Voseo is the use of vos instead of (or alongside) tú for the informal singular “you”. It is the norm in Argentina, Uruguay, Paraguay, much of Central America (Costa Rica, Nicaragua, Honduras, Guatemala, El Salvador) and parts of Colombia, Chile, Bolivia and Venezuela. It is not a mistake or a rural dialect: it is used by presidents, writers and the media in these countries.\n\nThe rioplatense verb forms: the present indicative takes the stressed ending of the vosotros form without the -i-: tú hablas → vos hablás; tú comes → vos comés; tú vives → vos vivís; tú tienes → vos tenés; tú eres → vos sos. The affirmative imperative drops the final -d of vosotros: hablá, comé, viví, vení, decí, poné.\n\nThe present subjunctive in rioplatense usually keeps the tú form (que vos hables, que vos tengas), although the voseo form (hablés, tengás) is common in Central America. The object and possessive pronouns are those of tú: vos te lavás, tu casa, con vos, a vos te gusta.",
          "Voseo гэдэг нь ганц тоон “чи” гэдэг утгаар tú-ийн оронд (эсвэл хамт) vos хэрэглэх явдал. Аргентин, Уругвай, Парагвай, Төв Америкийн ихэнх орнууд (Коста-Рика, Никарагуа, Гондурас, Гватемала, Сальвадор), мөн Колумб, Чили, Боливи, Венесуэлийн зарим хэсэгт хэм хэмжээ болдог. Энэ нь алдаа ч биш, хөдөөгийн аялга ч биш: тэдгээр оронд ерөнхийлөгчид, зохиолчид, хэвлэл мэдээлэл хэрэглэдэг.\n\nРио-де-ла-Платагийн үйл үгийн хэлбэр: одоо цагийн илэрхий хэлбэр нь vosotros-ийн хэлбэрийн -i--гүй, өргөлттэй төгсгөлийг авна: tú hablas → vos hablás; tú comes → vos comés; tú vives → vos vivís; tú tienes → vos tenés; tú eres → vos sos. Тушаах хэлбэрт vosotros-ийн төгсгөлийн -d хасагдана: hablá, comé, viví, vení, decí, poné.\n\nРио-де-ла-Платад одоо цагийн subjuntivo ихэвчлэн tú-ийн хэлбэрээ хадгалдаг (que vos hables, que vos tengas), харин Төв Америкт voseo хэлбэр (hablés, tengás) түгээмэл. Обьект ба эзэмшлийн төлөөний үг tú-гийнх хэвээр: vos te lavás, tu casa, con vos, a vos te gusta.",
        ),
      ),
      text(
        bi("Choosing the form of address", "Хандах хэлбэрээ сонгох"),
        bi(
          "Tú / vos: informal, among friends, family, peers, young people, and nowadays in many workplaces. Usted: formal or respectful, with strangers, older people, clients, officials. In Colombia, Costa Rica and parts of Ecuador, usted is also used between family members and even in romantic relationships (the “ustedeo”), so it does not always mean distance.\n\nPlural: Spain distinguishes vosotros (informal) and ustedes (formal); in the whole of Latin America ustedes covers both. A learner who says vosotros in Mexico is understood, but sounds like a Spaniard or a textbook.\n\nA useful tactic: let the other person set the form. If they say tú or vos to you, you may answer in kind; if you are unsure, begin with usted, and wait for “Tratame de vos” / “Tutéame, por favor” (“Please use tú with me”). Verbs for this: tutear, ustedear, vosear, tratar de tú / de usted.",
          "Tú / vos: найз нөхөд, гэр бүл, үеэл тэнгэр, залуучуудын дунд, одоо олон ажлын байранд албан бус хэлбэр. Usted: албан эсвэл хүндэтгэсэн хэлбэр, танихгүй хүн, ахмад хүн, үйлчлүүлэгч, албан тушаалтантай. Колумб, Коста-Рика, Эквадорын зарим хэсэгт usted-ийг гэр бүлийн гишүүд, бүр хайрын харилцаанд ч хэрэглэдэг (“ustedeo”), тиймээс энэ нь үргэлж зай барих утгагүй.\n\nОлонлог: Испани vosotros (албан бус), ustedes (албан) гэж ялгадаг; Латин Америк даяар ustedes хоёуланг нь хамарна. Мексикт vosotros гэвэл ойлгогдоно, гэхдээ испаничууд эсвэл сурах бичгийн хэл шиг сонсогдоно.\n\nХэрэгтэй тактик: харилцагчид хэлбэрийг тогтоолгох. Хэрэв тэд танд tú эсвэл vos гэвэл ижлээр хариулж болно; эргэлзвэл usted-ээр эхэлж, “Tratame de vos” / “Tutéame, por favor” (“Надтай tú-гээр ярь”) гэхийг хүлээ. Холбогдох үйл үгс: tutear, ustedear, vosear, tratar de tú / de usted.",
        ),
      ),
      note(bi("Voseo verb endings are stressed on the last syllable: sos, tenés, querés, hablá. Do not mix paradigms (“vos tienes”) in one sentence.", "Voseo-гийн үйл үгс сүүлийн үе дээр өргөлттэй: sos, tenés, querés, hablá. Нэг өгүүлбэрт хоёр парадигмыг хольж болохгүй (“vos tienes”).")),
    ],
    vocabulary: [
      w("el voseo", "эль босэо", "use of vos", "vos хэрэглэх явдал"),
      w("tutear", "тутэар", "to address as tú", "tú гэж хандах"),
      w("tratar de usted", "тратар дэ устэд", "to address formally", "usted гэж хүндэтгэн хандах"),
      w("el tratamiento", "эль тратамиэнто", "form of address", "хандах хэлбэр"),
      w("rioplatense", "риопластэнсэ", "of the Río de la Plata", "Рио-де-ла-Платагийн"),
      w("el imperativo", "эль импэративо", "imperative", "тушаах хэлбэр"),
      w("la conjugación", "ла конхугасион", "conjugation", "үйл үгийн нөхцөл"),
      w("el pronombre", "эль прономбрэ", "pronoun", "төлөөний үг"),
      w("el trato de cortesía", "эль трато дэ кортэсиа", "polite treatment", "хүндэтгэсэн харилцаа"),
    ],
    examples: [
      ex("Vos sos de Rosario, ¿no? ¿Y qué hacés acá?", "бос сос дэ росарио, но? и кэ асэс ака", "Чи Росариогийн хүн биз дээ? Энд юу хийж байгаа юм?"),
      ex("Vení a casa y contame todo.", "бэни а каса и контамэ тодо", "Манайд ир, бүгдийг надад ярьж өг."),
      ex("¿Prefiere usted que le llame mañana?", "прэфиэрэ устэд кэ лэ льяме маньяна", "Таныг маргааш залгахыг илүүд үзэж байна уу?"),
      ex("En Colombia hay familias que tratan de usted a sus padres.", "эн колумбиа ай фамилиас кэ тратан дэ устэд а сус падрэс", "Колумбад эцэг эхээ usted гэж хүндэтгэн хандаг айл байдаг."),
      ex("Si no le importa, tutéeme; me siento más cómodo.", "си но лэ импорта, тутээмэ; мэ сиэнто мас комодо", "Хэрэв дургүйцэхгүй бол надтай tú-гээр ярь; тэгвэл би илүү тухтай."),
    ],
    quiz: quiz([
      q("q1", s("Vos ___ muy amable."), [s("eres"), s("sos"), s("sois"), s("son")], 1, bi("Voseo form of ser: vos sos.", "Ser-ийн voseo хэлбэр: vos sos.")),
      q("q2", bi("What is the voseo imperative of “venir”?", "“Venir”-ийн voseo тушаах хэлбэр юу вэ?"), [s("ven"), s("viene"), s("vengan"), s("vení")], 3),
      q("q3", bi("In Latin America, “ustedes” is used…", "Латин Америкт “ustedes”…"), [bi("only formally", "зөвхөн албан ёсоор хэрэглэгддэг"), bi("for both formal and informal plural", "албан ба албан бус хоёр олонлогт хэрэглэгддэг"), bi("only in the north", "зөвхөн хойд хэсэгт хэрэглэгддэг"), bi("only with elders", "зөвхөн ахмадад хэрэглэгддэг")], 1),
      q("q4", s("¿Y vos qué ___?"), [s("querés"), s("quieres"), s("quiere"), s("quieren")], 0),
    ]),
  },
);

const registro = lesson(
  "c1-registro-y-cortesia",
  bi("Register and politeness", "Албан ба албан бус хэв маяг, эелдэг байдал"),
  bi("Choose the register that fits the situation and the relationship.", "Нөхцөл байдал, харилцаанд тохирсон хэв маягийг сонгох."),
  {
    minutes: 26,
    blocks: [
      text(
        bi("Three registers", "Гурван хэв маяг"),
        bi(
          "Registro formal (a letter to an official, a job interview, an academic text), registro neutro or estándar (everyday work, news), registro coloquial (friends, family, social media), and the vulgar or slang end of it. Moving between them is a C1 skill. Compare the same request:\n\nFormal: Le agradecería que me enviara la documentación a la mayor brevedad posible.\nNeutral: ¿Podría enviarme los documentos cuanto antes?\nColloquial: Mándame los papeles ya, anda.\n\nMarkers of formality: usted, the conditional and imperfect subjunctive of courtesy (quisiera, desearía, ¿podría...?), passive and impersonal structures (se ruega, le informamos de que), nominalization (la presentación de la solicitud rather than presentar), and set formulas (Estimado señor / Muy señor mío, Atentamente, Reciba un cordial saludo).",
          "Албан (албан тушаалтанд бичих захидал, ажлын ярилцлага, эрдэм шинжилгээний текст), төвийг сахисан буюу стандарт (өдөр тутмын ажил, мэдээ), ярианы (найз нөхөд, гэр бүл, олон нийтийн сүлжээ), мөн бүдүүлэг буюу жаргал үг. Тэдгээрийн хооронд шилжих нь C1-ийн ур чадвар. Нэг хүсэлтийг харьцуул:\n\nАлбан: Le agradecería que me enviara la documentación a la mayor brevedad posible (Баримт бичгийг аль болох түргэн илгээвэл талархах болно).\nТөвийг сахисан: ¿Podría enviarme los documentos cuanto antes? (Баримтуудыг аль болох түргэн илгээж болох уу?)\nЯрианы: Mándame los papeles ya, anda (Цаасуудыг одоо явуулаач дээ).\n\nАлбан байдлын шинж: usted, эелдэг байдлын condicional ба imperfecto de subjuntivo (quisiera, desearía, ¿podría...?), нэгдмэл ба хүн хэлбэргүй бүтэц (se ruega, le informamos de que), нэрлэлт (la presentación de la solicitud, presentar-ийн оронд), тогтсон хэллэг (Estimado señor / Muy señor mío, Atentamente, Reciba un cordial saludo).",
        ),
      ),
      text(
        bi("Polite requests and the conditional of courtesy", "Эелдэг хүсэлт ба эелдгийн condicional"),
        bi(
          "The more indirect the form, the more polite the request. A ladder from direct to very polite: Dame el informe. → ¿Me das el informe? → ¿Me puedes dar el informe? → ¿Podrías darme el informe? → ¿Sería tan amable de darme el informe? → Le agradecería mucho que me facilitara el informe.\n\nCourtesy forms of querer: quiero (direct, almost a demand), quisiera (polite, = I would like), querría (polite), me gustaría (polite). Poder: ¿puedes?, ¿podrías?, ¿podría usted?, ¿le importaría + infinitive? (¿Le importaría esperar un momento?), ¿tendría inconveniente en...? (¿Tendría inconveniente en repetirlo?).\n\nWhen refusing or disagreeing formally, soften: Lamentablemente no nos es posible…, Sintiéndolo mucho, no podemos…, Me temo que no podré asistir.\n\nFinally, the imperfecto de cortesía: Quería pedirle un favor / Venía a preguntarle por el precio (the imperfect distances the request in time, so it sounds less direct).",
          "Хэлбэр шууд бус байх тусам хүсэлт илүү эелдэг. Шууд хэлбэрээс маш эелдэг хэлбэр хүртэлх шатлал: Dame el informe (Тайланг өгөөч). → ¿Me das el informe? → ¿Me puedes dar el informe? → ¿Podrías darme el informe? → ¿Sería tan amable de darme el informe? (Тайланг надад өгөх сайхан сэтгэлтэй байх уу?) → Le agradecería mucho que me facilitara el informe (Тайланг надад олгосонд маш их талархах болно).\n\nQuerer-ийн эелдэг хэлбэр: quiero (шууд, бараг шаардлага шиг), quisiera (эелдэг, = хүсэх байсан), querría (эелдэг), me gustaría (эелдэг). Poder: ¿puedes?, ¿podrías?, ¿podría usted?, ¿le importaría + инфинитив? (¿Le importaría esperar un momento?), ¿tendría inconveniente en...? (¿Tendría inconveniente en repetirlo?).\n\nАлбан ёсоор татгалзах эсвэл эсэргүүцэх үед зөөлрүүл: Lamentablemente no nos es posible… (Харамсалтай нь бидэнд боломжгүй…), Sintiéndolo mucho, no podemos…, Me temo que no podré asistir (Оролцож чадахгүй байх вий гэж айж байна).\n\nСүүлд нь imperfecto de cortesía: Quería pedirle un favor (Танаас нэг юм гуйх гэсэн юм) / Venía a preguntarle por el precio (Үнийг нь асуух гэж ирсэн юм). Imperfecto нь хүсэлтийг цагийн хувьд холдуулж, шууд бус сонсогдуулдаг.",
        ),
      ),
      note(bi("Politeness is cultural: a Spanish “¿Puedes pasarme la sal?” is polite; an over-long formula in a bar may sound sarcastic.", "Эелдэг байдал соёлоос хамаарна: “¿Puedes pasarme la sal?” бол Испанид эелдэг; бааранд хэт урт хэллэг хэрэглэвэл ёжтой сонсогдож болно.")),
    ],
    vocabulary: [
      w("el registro", "эль рэхистро", "register (style level)", "хэв маягийн түвшин"),
      w("coloquial", "колокиал", "colloquial", "ярианы"),
      w("a la mayor brevedad", "а ла майор брэбэдад", "as soon as possible (formal)", "аль болох түргэн (албан)"),
      w("agradecer", "аградэсэр", "to be grateful for", "талархах"),
      w("facilitar", "фасилитар", "to provide (formal)", "олгох, хангах (албан)"),
      w("sintiéndolo mucho", "синтиэндоло муч0", "I am very sorry (formal)", "маш их харамсаж байна (албан)"),
      w("tener inconveniente", "тэнэр инконбэниэнтэ", "to mind, to object", "саад болох, дургүйцэх"),
      w("reciba un cordial saludo", "рэсиба ун кордиал салудо", "kind regards (closing)", "эелдэг мэндчилгээ (төгсгөл)"),
      w("la fórmula de cortesía", "ла формула дэ кортэсиа", "polite formula", "эелдэг хэллэг"),
    ],
    examples: [
      ex("Quisiera hablar con el responsable del departamento.", "кисиэра аблар кон эль рэспонсабле дэль дэпартаменто", "Хэлтсийн хариуцсан хүнтэй ярихыг хүсэж байна."),
      ex("¿Le importaría esperar un momento, por favor?", "лэ импортариа эспэрар ун момэнто, пор фабор", "Түр хүлээж өгөхгүй юу?"),
      ex("Le agradeceríamos que nos confirmara su asistencia.", "лэ аградэсэриамос кэ нос конфирмара су асистэнсиа", "Таныг оролцохоо баталгаажуулбал бид талархах болно."),
      ex("Me temo que no podré asistir a la reunión.", "мэ тэмо кэ но подрэ асистир а ла рэунион", "Уулзалтад оролцож чадахгүй байх вий гэж айж байна."),
      ex("Venía a preguntarle si ya tiene una respuesta.", "бэниа а прэгунтарлэ си я тиэнэ уна рэспуэста", "Танаас хариулт гарсан эсэхийг асуух гэж ирсэн юм."),
    ],
    quiz: quiz([
      q("q1", bi("Which request is the most formal?", "Аль хүсэлт хамгийн албан вэ?"), [s("Dame el documento."), s("¿Me das el documento?"), s("¿Podrías darme el documento?"), s("Le agradecería que me facilitara el documento.")], 3),
      q("q2", s("Le agradeceríamos que nos ___ su respuesta antes del viernes."), [s("envía"), s("enviara"), s("enviará"), s("envió")], 1, bi("Agradecer in the conditional + imperfect subjunctive.", "Агradecer-ийн condicional + imperfecto de subjuntivo.")),
      q("q3", bi("“Quería pedirle un favor” uses the imperfect to…", "“Quería pedirle un favor”-т imperfecto…"), [bi("describe a habit", "дадал зуршлыг тайлбарлахад хэрэглэгдсэн"), bi("make the request less direct", "хүсэлтийг шууд бус болгохын тулд хэрэглэгдсэн"), bi("talk about the past", "өнгөрсөн тухай ярихад хэрэглэгдсэн"), bi("show anger", "уур бухимдлыг илэрхийлэхэд хэрэглэгдсэн")], 1),
      q("q4", bi("Which closing is formal?", "Аль төгсгөл албан вэ?"), [s("Un abrazo"), s("Chao, nos vemos"), s("Reciba un cordial saludo"), s("Besitos")], 2),
    ]),
  },
);

const atenuacion = lesson(
  "c1-atenuacion",
  bi("Attenuation: softening what you say", "Атенуация: хэлсэн зүйлээ зөөлрүүлэх"),
  bi("Hedging, diminutives and mitigation strategies in Spanish.", "Испани хэлний зөөлрүүлэх арга хэрэгслүүд: хэджинг, багасгах дагавар."),
  {
    minutes: 26,
    blocks: [
      text(
        bi("What is atenuación?", "Атенуация гэж юу вэ?"),
        bi(
          "Atenuación (mitigation, hedging) is a pragmatic strategy: the speaker reduces the force of a statement, a criticism, a refusal or a request to protect their own face and the listener’s. In Spanish, especially in conversation, direct disagreement can sound aggressive, so speakers soften.\n\nThe main resources: (1) Verbal tense: conditional and imperfect (Yo diría que no es tan sencillo; Me gustaba más el otro). (2) Modal verbs and adverbs: quizá, tal vez, probablemente, a lo mejor (+ indicative!), parece que, más bien. (3) Quantifiers and approximators: un poco, algo, bastante, como, casi, en cierto modo (Es un poco complicado; Es como difícil). (4) Opinion frames: me parece que, a mi modo de ver, desde mi punto de vista, yo creo que, supongo que. (5) Tag questions and fillers: ¿no?, ¿verdad?, o sea, bueno, pues, es que.",
          "Атенуация (зөөлрүүлэх, хэджинг) бол прагматик стратеги: ярьж буй хүн мэдэгдэл, шүүмжлэл, татгалзал, хүсэлтийнхээ хүчийг сулруулж, өөрийн болон сонсогчийн нэр хүндийг хамгаалдаг. Испани хэлний яриан дунд шууд зөрчилдөх нь довтолгоо шиг сонсогдож болдог тул хүмүүс зөөлрүүлдэг.\n\nҮндсэн хэрэгслүүд: (1) Цаг: condicional ба imperfecto (Yo diría que no es tan sencillo — Тийм ч амар биш гэж хэлэх байсан; Me gustaba más el otro). (2) Модаль үйл үг ба дайвар үгс: quizá, tal vez, probablemente, a lo mejor (+ indicativo!), parece que, más bien. (3) Хэмжээ ба ойролцоолох үгс: un poco, algo, bastante, como, casi, en cierto modo (Es un poco complicado; Es como difícil). (4) Үзэл бодлын хүрээ: me parece que, a mi modo de ver, desde mi punto de vista, yo creo que, supongo que. (5) Лавлах асуулт ба дүүргэгч үгс: ¿no?, ¿verdad?, o sea, bueno, pues, es que.",
        ),
      ),
      text(
        bi("Diminutives, “es que”, and what NOT to do", "Багасгах дагавар, “es que” ба хийж болохгүй зүйл"),
        bi(
          "The diminutive does not always mean small: it softens and creates closeness. Un momentito, ¿me ayudas un poquito? (request), Solo un cafecito (invitation), Es un problemilla (minimising a problem). In Mexico and the Andes the effect is stronger than in Spain.\n\nEs que introduces an excuse or an explanation and softens a refusal: ¿Vienes a la cena? — Es que tengo mucho trabajo. Compare the blunt No puedo.\n\nSoftening a criticism: instead of Tu informe está mal, say Quizá habría que revisar algunos datos del informe, or Hay un par de cosillas que se podrían mejorar. Softening a disagreement: Sí, pero… / Puede ser, aunque yo lo veo de otra manera / No sé, a mí me parece que…\n\nCareful: attenuation must be matched to context. In a formal academic text use hedges like cabe pensar que, parece indicar que, podría afirmarse que, not colloquial fillers. And remember: “a lo mejor” takes the indicative (A lo mejor llega tarde), unlike quizá/tal vez, which allow both.",
          "Багасгах дагавар үргэлж жижиг гэсэн утгатай биш: зөөлрүүлж, ойр дотно байдал үүсгэдэг. Un momentito, ¿me ayudas un poquito? (хүсэлт), Solo un cafecito (урилга), Es un problemilla (асуудлыг багасгах). Мексик, Андын орнуудад нөлөө нь Испаниас хүчтэй.\n\nEs que нь шалтаг эсвэл тайлбарыг оруулж, татгалзлыг зөөлрүүлдэг: ¿Vienes a la cena? — Es que tengo mucho trabajo (Оройн хоолонд ирэх үү? — Ажил их байгаад л даа). Шууд No puedo-той харьцуул.\n\nШүүмжлэлийг зөөлрүүлэх: Tu informe está mal (Таны тайлан муу байна) гэхийн оронд Quizá habría que revisar algunos datos del informe, эсвэл Hay un par de cosillas que se podrían mejorar гэж хэл. Эсэргүүцлийг зөөлрүүлэх: Sí, pero… / Puede ser, aunque yo lo veo de otra manera / No sé, a mí me parece que…\n\nАнхаар: зөөлрүүлэлт нөхцөл байдалд нийцэх ёстой. Албан эрдэм шинжилгээний текстэд cabe pensar que, parece indicar que, podría afirmarse que гэх мэт хэджийг хэрэглэнэ, ярианы дүүргэгч үгийг биш. Мөн “a lo mejor” нь indicativo авна (A lo mejor llega tarde), харин quizá/tal vez хоёр хэлбэрийг зөвшөөрнө.",
        ),
      ),
    ],
    vocabulary: [
      w("la atenuación", "ла атэнуасион", "mitigation, hedging", "зөөлрүүлэлт"),
      w("matizar", "матисар", "to nuance, qualify", "нарийвчилж зөөлрүүлэх"),
      w("a lo mejor", "а ло мэхор", "maybe, perhaps", "магадгүй"),
      w("más bien", "мас биэн", "rather", "харин"),
      w("o sea", "о сэа", "I mean, that is", "өөрөөр хэлбэл"),
      w("el diminutivo", "эль диминутибо", "diminutive", "багасгах дагавар"),
      w("en cierto modo", "эн сиэрто модо", "in a way", "тодорхой утгаараа"),
      w("a mi modo de ver", "а ми модо дэ бэр", "in my view", "миний харж байгаагаар"),
      w("cabe pensar que", "кабэ пэнсар кэ", "one may think that", "гэж бодож болно"),
      w("rechazar con tacto", "рэчасар кон такто", "to refuse tactfully", "тактайгаар татгалзах"),
    ],
    examples: [
      ex("Yo diría que el proyecto es un poco ambicioso.", "йо дириа кэ эль проектo эс ун по амбисиосо", "Төсөл бол жаахан хэтэрхий хүсэл тэмүүлэлтэй гэж хэлэх байсан."),
      ex("¿Vienes a cenar? — Es que tengo mucho trabajo.", "биэнэс а сэнар? эс кэ тэнго мучо трабахо", "Оройн хоолонд ирэх үү? — Ажил их байгаад л даа."),
      ex("A lo mejor llega tarde; el tráfico está fatal.", "а ло мэхор льега тарде; эль трафико эста фатал", "Магадгүй хоцорч ирнэ; түгжрэл аймаар байна."),
      ex("Hay un par de cosillas que se podrían mejorar.", "ай ун пар дэ косильяс кэ сэ подриан мэхорар", "Сайжруулж болох хэдэн жижиг зүйл байна."),
      ex("Desde mi punto de vista, la propuesta es poco realista.", "дэсдэ ми пунто дэ биста, ла пропуэста эс поко рэалиста", "Миний үзэж байгаагаар санал бол бодит бус."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is the most softened?", "Аль өгүүлбэр хамгийн зөөлрүүлсэн бэ?"), [s("Estás equivocado."), s("Yo diría que quizá estés un poco equivocado."), s("No tienes razón."), s("Eso es falso.")], 1),
      q("q2", s("A lo mejor ___ mañana."), [s("venga"), s("viniera"), s("vendrá"), s("hubiera venido")], 2, bi("A lo mejor always takes the indicative.", "A lo mejor үргэлж indicativo авна.")),
      q("q3", bi("“Es que…” is used to…", "“Es que…” нь…"), [bi("introduce an explanation or excuse", "тайлбар эсвэл шалтаг оруулдаг"), bi("start a question", "асуулт эхэлдэг"), bi("express certainty", "итгэлтэй байдлыг илэрхийлдэг"), bi("give an order", "тушаал өгдөг")], 0),
      q("q4", bi("In a formal academic text, a good hedge is…", "Албан эрдэм шинжилгээний текстэд сайн хэдж нь…"), [s("o sea"), s("¿verdad?"), s("cabe pensar que"), s("es que")], 2),
    ]),
  },
);

const lecturaIntercultural = lesson(
  "c1-lectura-conversacion-intercultural",
  bi("Reading: a conversation between two Spanish speakers", "Унших: Испани хэлээр ярьдаг хоёр хүний яриа"),
  bi("A dialogue between a speaker from Madrid and one from Buenos Aires, with commentary on register and variety.", "Мадрид болон Буэнос-Айресийн хоёр хүний яриа, хэв маяг ба хувилбарын тухай тайлбартай."),
  {
    minutes: 28,
    blocks: [
      text(
        bi("The text: a congress coffee break", "Текст: чуулганы кофены завсарлага"),
        bi(
          "Lucía (Madrid) and Mateo (Buenos Aires) meet at a linguistics congress in Salamanca.\n\nLUCÍA: Perdone, ¿es usted Mateo Ferrari? Su ponencia de ayer me pareció fascinante.\nMATEO: Gracias, sos muy amable. Perdón, te hablo de vos, ¿no te molesta?\nLUCÍA: Para nada, y tutéame tú también. Es que aquí en el congreso el ambiente es bastante informal.\nMATEO: Qué alivio. Contame: ¿vos sos de Madrid? Por el «vale» lo imagino.\nLUCÍA: Pillado. Y tú, por el «che», supongo que de Buenos Aires.\nMATEO: Bueno, es que no puedo evitarlo. Mirá, quería preguntarte algo sobre tu trabajo: ¿tendrías un rato para tomar un café después de la sesión?\nLUCÍA: Claro. A lo mejor llego un poco tarde, es que me toca moderar la mesa de las cuatro.\nMATEO: No hay problema. Yo tengo el celular encendido, avisame si necesitás.\nLUCÍA: ¿El «celular»? Nosotros decimos «móvil». Pero te entiendo perfectamente.\nMATEO: Y nosotros decimos «auto», no «coche». Vamos a necesitar un diccionario entre los dos.\nLUCÍA: Ni hablar. Con un café bastará.\n\nGlosses: ponencia = conference paper; pillado = caught (Spain, colloquial); mirá, contame, avisame = voseo imperatives; vale = OK (Spain only); che = interjection, typical of the Río de la Plata.",
          "Лусия (Мадрид) ба Матео (Буэнос-Айрес) Саламанка дахь хэл шинжлэлийн чуулганд уулзав.\n\nLUCÍA: Perdone, ¿es usted Mateo Ferrari? Su ponencia de ayer me pareció fascinante.\nMATEO: Gracias, sos muy amable. Perdón, te hablo de vos, ¿no te molesta?\nLUCÍA: Para nada, y tutéame tú también. Es que aquí en el congreso el ambiente es bastante informal.\nMATEO: Qué alivio. Contame: ¿vos sos de Madrid? Por el «vale» lo imagino.\nLUCÍA: Pillado. Y tú, por el «che», supongo que de Buenos Aires.\nMATEO: Bueno, es que no puedo evitarlo. Mirá, quería preguntarte algo sobre tu trabajo: ¿tendrías un rato para tomar un café después de la sesión?\nLUCÍA: Claro. A lo mejor llego un poco tarde, es que me toca moderar la mesa de las cuatro.\nMATEO: No hay problema. Yo tengo el celular encendido, avisame si necesitás.\nLUCÍA: ¿El «celular»? Nosotros decimos «móvil». Pero te entiendo perfectamente.\nMATEO: Y nosotros decimos «auto», no «coche». Vamos a necesitar un diccionario entre los dos.\nLUCÍA: Ni hablar. Con un café bastará.\n\nТайлбар: ponencia = илтгэл; pillado = баригдлаа (Испани, ярианы); mirá, contame, avisame = voseo тушаах хэлбэр; vale = за (зөвхөн Испанид); che = Рио-де-ла-Платагийн ердийн дуудлагын үг.",
        ),
      ),
      text(
        bi("Commentary: what do the speakers do?", "Тайлбар: ярьж буй хүмүүс юу хийж байна вэ?"),
        bi(
          "1. Register shift. Lucía begins with usted (Perdone, ¿es usted…?) because they have not met. She then offers “tutéame”. Mateo uses vos from the start and asks permission with a mitigated question (¿no te molesta?). Note the soft opening “Perdón, te hablo de vos”: the speaker names the form to avoid friction.\n\n2. Attenuation. Es que me toca moderar…; A lo mejor llego un poco tarde; ¿tendrías un rato…? (conditional of courtesy); quería preguntarte (imperfect of courtesy). None of these is a command or a blunt statement.\n\n3. Varieties. Mateo uses voseo forms (sos, contame, mirá, necesitás, avisame) and the loanword celular; Lucía uses vale, móvil and tú. They notice the differences and make a joke of it: this is the right attitude, because differences between varieties rarely block understanding.\n\n4. Grammar to notice. Por el «vale» lo imagino: the neuter lo anticipates the idea. Me pareció fascinante: parecer + adjective, impression in the past. Me toca + infinitive: it is my turn (to).",
          "1. Хэв маягийн шилжилт. Лусия танилцаагүй тул usted-ээр эхэлнэ (Perdone, ¿es usted…?). Дараа нь “tutéame” гэж санал болгоно. Матео эхнээсээ vos хэрэглэж, зөөлрүүлсэн асуултаар (¿no te molesta?) зөвшөөрөл асууна. “Perdón, te hablo de vos” гэх зөөлөн эхлэлд анхаар: ярьж буй хүн зөрчил гарахаас сэргийлж хандах хэлбэрээ нэрлэж байна.\n\n2. Атенуация. Es que me toca moderar…; A lo mejor llego un poco tarde; ¿tendrías un rato…? (эелдгийн condicional); quería preguntarte (эелдгийн imperfecto). Тэдгээрийн аль нь ч тушаал эсвэл шууд мэдэгдэл биш.\n\n3. Хувилбарууд. Матео voseo хэлбэр (sos, contame, mirá, necesitás, avisame) ба celular зээлийг хэрэглэнэ; Лусия vale, móvil, tú хэрэглэнэ. Тэд ялгааг анзаарч, онигоо болгоно: энэ бол зөв хандлага, учир нь хувилбаруудын ялгаа ойлголцолд ховор саад болдог.\n\n4. Анхаарах дүрэм. Por el «vale» lo imagino: бүтэн санааг lo гэсэн төлөөний үг урьдчилна. Me pareció fascinante: parecer + тэмдэг нэр, өнгөрсөн дэх сэтгэгдэл. Me toca + инфинитив: миний ээлж (…х).",
        ),
      ),
      note(bi("Try the dialogue aloud twice: once as Lucía with seseo-free distinción (/θ/), once as Mateo with rioplatense “sh” for ll.", "Харилцан яриаг хоёр удаа чангаар унш: нэг удаа Лусиагийн дүрээр /θ/ дуудлагатай, нэг удаа Матеогийн дүрээр ll-г “ш” гэж дуудан.")),
    ],
    vocabulary: [
      w("la ponencia", "ла понэнсиа", "conference paper, talk", "илтгэл"),
      w("el congreso", "эль конгрэсо", "congress, conference", "чуулган"),
      w("moderar", "модэрар", "to chair, moderate", "удирдан явуулах"),
      w("la mesa redonda", "ла мэса рэдонда", "panel, round table", "дугуй ширээний ярилцлага"),
      w("molestar", "молэстар", "to bother", "төвөг учруулах"),
      w("evitar", "эбитар", "to avoid", "зайлсхийх"),
      w("tocarle a uno", "токарлэ а уно", "to be one’s turn", "ээлж нь ирэх"),
      w("pillar", "пильяр", "to catch (colloquial, Spain)", "барих (ярианы, Испани)"),
      w("el alivio", "эль алибио", "relief", "тайвширал"),
    ],
    examples: [
      ex("Su ponencia me pareció fascinante.", "су понэнсиа мэ парэсио фасинантэ", "Таны илтгэл надад үнэхээр сонирхолтой санагдсан."),
      ex("Perdón, te hablo de vos, ¿no te molesta?", "пэрдон, тэ абло дэ бос, но тэ молэста", "Уучлаарай, чамтай vos-оор ярьж байна, дургүйцэхгүй биз?"),
      ex("Me toca moderar la mesa de las cuatro.", "мэ ток а модэрар ла мэса дэ лас куатро", "Дөрвөн цагийн ширээний ярилцлагыг удирдах ээлж минь."),
      ex("¿Tendrías un rato para tomar un café?", "тэндриас ун рато пара томар ун кафэ", "Кофе уух хэсэг зав гарах уу?"),
      ex("Por el «che» supongo que eres de Buenos Aires.", "пор эль че супонго кэ эрэс дэ буэнос айрэс", "«Че» гэснээс чинь чамайг Буэнос-Айресийн хүн байх гэж таамаглаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Why does Lucía start with “usted”?", "Лусия яагаад “usted”-ээр эхэлсэн бэ?"), [bi("She is angry", "Тэр уурлаж байна"), bi("They have just met", "Тэд дөнгөж танилцаж байна"), bi("Mateo is older", "Матео ахмад хүн"), bi("It is a rule of Spain", "Энэ Испанийн дүрэм")], 1),
      q("q2", bi("Which form in the text is voseo?", "Текстэд аль хэлбэр нь voseo вэ?"), [s("tutéame"), s("tendrías"), s("moderar"), s("contame")], 3),
      q("q3", s("A lo mejor ___ un poco tarde."), [s("llegue"), s("llego"), s("llegara"), s("llegaría")], 1),
      q("q4", bi("“Me toca moderar” means…", "“Me toca moderar” гэдэг нь…"), [bi("I do not like to chair", "Удирдах дургүй"), bi("I must refuse to chair", "Удирдахаас татгалзах ёстой"), bi("I am too tired to chair", "Удирдахад хэтэрхий ядарсан"), bi("It is my turn to chair", "Удирдах миний ээлж")], 3),
    ]),
  },
);

const modulo1 = mod(
  1,
  "lengua-y-comunicacion",
  bi("Language and communication", "Хэл ба харилцаа"),
  bi("Varieties of Spanish, voseo, register, politeness and attenuation.", "Испани хэлний хувилбарууд, voseo, хэв маяг, эелдэг байдал, атенуация."),
  [variedades, voseo, registro, atenuacion, lecturaIntercultural],
);

export const spanishC1Part1: Module[] = [modulo1];
