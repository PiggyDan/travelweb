import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Spanish — C1, for Mongolian speakers. Module 6. To be checked by a Spanish teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Spanish answer option, the same in both platform languages. */
const s = (x: string): Bi => bi(x, x);

/* ───────────── Module 6 — City and future ───────────── */

const futuroProbabilidad = lesson(
  "c1x-futuro-y-condicional-de-probabilidad",
  bi("Future and conditional of probability", "Магадлалын ирээдүй ба болзол цаг"),
  bi("Guess, deduce and speculate about the present and the past with the future and the conditional.", "Ирээдүй ба condicional ашиглан одоо ба өнгөрсөн тухай таамаглах, дүгнэх."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Probability in the present and the past", "Одоо ба өнгөрсөн цагийн магадлал"),
        bi(
          "At C1 the future and the conditional are not only about time; they express probability.\n\nPresent: futuro simple. Ahora estarán en la reunión (They are probably in the meeting now). ¿Quién será a estas horas? (Who can that be at this hour?)\nPast, completed: futuro perfecto. Habrá perdido el tren (He has probably missed the train).\nPast, in the middle of an action or habit: condicional simple. Serían las nueve cuando llegó (It was probably about nine). Entonces vivirían en el centro (They were probably living downtown then).\nPast before another past: condicional perfecto. Cuando llegamos, ya habrían cerrado (They had probably closed by then).\n\nCompare with deber de + infinitive (see the next lesson) and with adverbs: seguramente, probablemente, quizá(s) + subjunctive or indicative.",
          "C1 түвшинд ирээдүй ба condicional нь зөвхөн цагийг биш, магадлалыг илэрхийлдэг.\n\nОдоо цаг: futuro simple. Ahora estarán en la reunión (Одоо хурал дээр байгаа байх). ¿Quién será a estas horas? (Энэ цагт хэн байж болох вэ?)\nӨнгөрсөн, дууссан үйл: futuro perfecto. Habrá perdido el tren (Галт тэрэгнээсээ хоцорсон байх).\nӨнгөрсөн, үргэлжилж байсан үйл эсвэл зуршил: condicional simple. Serían las nueve cuando llegó (Тэр ирэхэд есөн цаг орчим болсон байсан байх). Entonces vivirían en el centro (Тэр үед тэд төвд амьдарч байсан байх).\nӨөр өнгөрсөн үйлийн өмнөх үйл: condicional perfecto. Cuando llegamos, ya habrían cerrado (Бид очиход тэд аль хэдийн хаасан байсан байх).\n\nДараагийн хичээлд орох deber de + инфинитив болон seguramente, probablemente, quizá(s) гэсэн үгстэй харьцуулж үзээрэй.",
        ),
      ),
      text(
        bi("Concessive future and city examples", "Үл тоох ирээдүй ба хотын жишээ"),
        bi(
          "The future also concedes a fact before objecting: Será muy céntrico, pero el ruido es insoportable (It may well be central, but the noise is unbearable). Habrá muchos parques, pero ninguno cerca de mi barrio.\n\nIn the news this gives hedged reports: El nuevo metro costará unos mil millones (it will probably cost). Use it when you cannot confirm a figure.\n\nWarning: with quizá, tal vez, a lo mejor the mood changes meaning. A lo mejor llueve (always indicative). Quizá llueva (subjunctive, more doubt) / quizá llueve (indicative, more certainty).",
          "Ирээдүй цаг нь эсэргүүцэхийн өмнө баримтыг хүлээн зөвшөөрөхөд бас хэрэглэгдэнэ: Será muy céntrico, pero el ruido es insoportable (Төвд ойрхон байж магадгүй ч дуу чимээ тэсэхийн аргагүй). Habrá muchos parques, pero ninguno cerca de mi barrio (Олон цэцэрлэгт хүрээлэн байгаа байх, гэвч миний хорооллын ойролцоо нэг ч алга).\n\nМэдээнд энэ нь болгоомжтой мэдээлэл өгдөг: El nuevo metro costará unos mil millones (Шинэ метро ойролцоогоор нэг тэрбум зарцуулах байх). Тоог баталж чадахгүй үед хэрэглэнэ.\n\nАнхаар: quizá, tal vez, a lo mejor үгстэй үед хэлбэр утгыг өөрчилнө. A lo mejor llueve (үргэлж indicativo). Quizá llueva (subjuntivo, эргэлзээ их) / quizá llueve (indicativo, итгэл илүү).",
        ),
      ),
      note(bi("The probability future is not used for future events: Mañana lloverá is a prediction, Ahora lloverá is a guess.", "Магадлалын ирээдүй нь ирээдүйн үйл явдалд хэрэглэгддэггүй: Mañana lloverá бол таамаг урьдчилсан мэдээ, Ahora lloverá бол одоогийн таамаг.")),
    ],
    vocabulary: [
      w("seguramente", "сэгурамэнтэ", "most likely", "ихэнхдээ, магадгүй"),
      w("a lo mejor", "а ло мэхор", "maybe, perhaps", "магадгүй"),
      w("supuestamente", "супуэстамэнтэ", "supposedly", "таамагласнаар"),
      w("el presupuesto", "эль прэсупуэсто", "budget", "төсөв"),
      w("las obras", "лас обрас", "roadworks, construction", "барилга, зам засвар"),
      w("el atasco", "эль атаско", "traffic jam", "түгжрэл"),
      w("a estas horas", "а эстас орас", "at this hour", "энэ цагт"),
      w("conceder", "консэдэр", "to concede", "зөвшөөрч өгөх"),
      w("suponer", "супонэр", "to suppose", "таамаглах"),
    ],
    examples: [
      ex("Habrá habido un accidente, porque hay un atasco enorme.", "абра абидо ун аксидэнтэ порко ай ун атаско энормэ", "Ослоо гарсан байх, учир нь асар их түгжрэл байна."),
      ex("¿Qué hora sería cuando se fue la luz?", "кэ ора сэриа куандо сэ фуэ ла лус", "Цахилгаан тасрахад хэдэн цаг болсон байсан бол оо?"),
      ex("Será una buena idea, pero nadie ha calculado el coste.", "сэра уна буэна идэа пэро надиэ а калкулado эль костэ", "Сайн санаа байж магадгүй, гэвч хэн ч зардлыг тооцоогүй."),
      ex("Cuando llegamos, los obreros ya se habrían marchado.", "куандо льегамос лос обрэрос я сэ абриан марчадо", "Бид очиход ажилчид аль хэдийн явсан байсан байх."),
      ex("A lo mejor aprueban el proyecto el mes que viene.", "а ло мэхор апруэбан эль проьэкто эль мэс кэ бьенэ", "Ирэх сард төслийг батлах байх."),
    ],
    quiz: quiz([
      q("q1", s("“Ahora ___ en el tren”: probably they are on the train now."), [s("estarán"), s("estarían"), s("habrán estado"), s("estuvieron")], 0),
      q("q2", s("“Ya ___ el último autobús”: he has probably missed it."), [s("perdería"), s("perderá"), s("habrá perdido"), s("perdió")], 2),
      q("q3", bi("“Serían las tres cuando salimos” means…", "“Serían las tres cuando salimos” гэдэг нь…"), [bi("It will be three when we leave", "Бид гарахад гурав болно"), bi("It must have been about three when we left", "Бид гарахад гурван цаг орчим болсон байсан байх"), bi("It would be three if we left", "Бид гарвал гурав болно"), bi("It was exactly three", "Яг гурван цаг болсон байсан")], 1),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв вэ?"), [s("A lo mejor llueva mañana."), s("Quizá lloviera mañana (future)."), s("A lo mejor se retrasa."), s("A lo mejor se retrase.")], 2, bi("A lo mejor always takes the indicative.", "A lo mejor үргэлж indicativo авна.")),
    ]),
  },
);

const perifrasisObligacion = lesson(
  "c1x-perifrasis-de-obligacion-y-posibilidad",
  bi("Periphrases of obligation and possibility: haber de, deber de", "Үүрэг ба боломжийн перифраз: haber de, deber de"),
  bi("Choose between tener que, deber, deber de, haber de, haber que and cabe + infinitive.", "Tener que, deber, deber de, haber de, haber que, cabe + инфинитивыг ялгах."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Obligation: from neutral to formal", "Үүрэг: энгийнээс албан ёсны хүртэл"),
        bi(
          "tener que + infinitive: everyday, personal obligation. Tengo que presentar el informe.\nhaber que + infinitive: impersonal, only the form hay/había/habrá. Hay que reducir las emisiones.\ndeber + infinitive: moral or formal duty. Debemos proteger los espacios verdes.\nhaber de + infinitive: literary and formal obligation or destiny. He de confesar que me equivoqué. Hemos de actuar ya. Also mild future: Ha de llegar mañana.\nser necesario / preciso / menester + infinitive: Es menester revisar la ley.\nno tener más remedio que, verse obligado a: when there is no choice.\n\nIn the news: Los ayuntamientos habrán de adaptar sus ordenanzas (The councils will have to adapt).",
          "tener que + инфинитив: өдөр тутмын, хувийн үүрэг. Tengo que presentar el informe (Би тайлангаа танилцуулах ёстой).\nhaber que + инфинитив: хүнгүй, зөвхөн hay/había/habrá хэлбэртэй. Hay que reducir las emisiones (Хөдөлгүүрийн хаягдлыг бууруулах хэрэгтэй).\ndeber + инфинитив: ёс суртахууны эсвэл албан ёсны үүрэг. Debemos proteger los espacios verdes (Бид ногоон байгууламжийг хамгаалах ёстой).\nhaber de + инфинитив: уран зохиолын болон албан ёсны үүрэг буюу хувь тавилан. He de confesar que me equivoqué (Би алдсанаа хүлээн зөвшөөрөх ёстой). Hemos de actuar ya (Бид одоо арга хэмжээ авах ёстой). Мөн зөөлөн ирээдүй: Ha de llegar mañana.\nser necesario / preciso / menester + инфинитив: Es menester revisar la ley.\nno tener más remedio que, verse obligado a: өөр сонголтгүй үед.\n\nМэдээнд: Los ayuntamientos habrán de adaptar sus ordenanzas (Хотын захиргаа журмаа өөрчлөх шаардлагатай болно).",
        ),
      ),
      text(
        bi("Deber vs deber de: obligation or probability", "Deber ба deber de: үүрэг эсвэл магадлал"),
        bi(
          "Traditional grammar says: deber + infinitive = obligation (Debes descansar), deber de + infinitive = probability (Debe de estar cansado). Today many speakers use deber for both, but in careful writing, and on the DELE exam, keep the distinction.\n\nOther probability periphrases: puede que + subjunctive, tener que + infinitive in deduction (Tiene que ser verdad), cabe + infinitive (it is possible/appropriate): Cabe destacar, Cabe esperar que, No cabe duda.\n\nNegation changes meaning: No debes fumar (forbidden) / No tienes que fumar (not necessary). No debe de haber llegado (probably has not arrived).",
          "Уламжлалт дүрэм: deber + инфинитив = үүрэг (Debes descansar, Чи амрах ёстой), deber de + инфинитив = магадлал (Debe de estar cansado, Ядарсан байх). Одоо олон хүн хоёуланд нь deber хэрэглэдэг ч болгоомжтой бичих, DELE шалгалтад ялгааг хадгал.\n\nБусад магадлалын перифраз: puede que + subjuntivo, дүгнэлтэд tener que + инфинитив (Tiene que ser verdad, Үнэн байх ёстой), cabe + инфинитив (боломжтой/зохистой): Cabe destacar (онцлох хэрэгтэй), Cabe esperar que (найдаж болно), No cabe duda (эргэлзэх зүйлгүй).\n\nҮгүйсгэл утгыг өөрчилнө: No debes fumar (хориотой) / No tienes que fumar (заавал биш). No debe de haber llegado (магадгүй хараахан ирээгүй).",
        ),
      ),
      note(bi("In an essay, hay que and cabe + infinitive are excellent impersonal tools.", "Эссэд hay que ба cabe + инфинитив нь хүнгүй өгүүлбэр бичихэд маш сайн хэрэгсэл.")),
    ],
    vocabulary: [
      w("haber de", "абэр дэ", "to have to (formal)", "…ёстой (албан ёсны)"),
      w("deber de", "дэбэр дэ", "must (probability)", "…байх (магадлал)"),
      w("cabe + infinitivo", "кабэ", "it is possible/fitting to", "…боломжтой, зохистой"),
      w("es menester", "эс мэнэстэр", "it is necessary", "…шаардлагатай"),
      w("verse obligado a", "бэрсэ облигадо а", "to be forced to", "…хүчирхийлэгдэх, албадагдах"),
      w("no tener más remedio que", "но тэнэр мас рэмэдио кэ", "to have no choice but to", "өөр арга байхгүй"),
      w("la ordenanza", "ла орденанса", "bylaw", "дүрэм журам, захирамж"),
      w("el ayuntamiento", "эль айунтамиэнто", "city council", "хотын захиргаа"),
      w("destacar", "дэстакар", "to highlight", "онцлох"),
    ],
    examples: [
      ex("Cabe destacar que la ciudad ha reducido el tráfico un veinte por ciento.", "кабэ дэстакар кэ ла сиудад а рэдусидо эль трафико ун вэинтэ пор сиэнто", "Хот түгжрэлийг хорин хувиар бууруулсныг онцлох хэрэгтэй."),
      ex("Hemos de replantearnos el modelo de movilidad.", "эмос дэ рэпланьтэарнослос эль модэло дэ мовилидад", "Бид хөдөлгөөний загвараа дахин бодох ёстой."),
      ex("Debe de haber un error en las cifras.", "дэбэ дэ абэр ун эррор эн лас сифрас", "Тоонд алдаа байгаа бололтой."),
      ex("No tienen más remedio que subir el precio del billete.", "но тьэнэн мас рэмэдио кэ субир эль присио дэль бильетэ", "Тэдэнд тасалбарын үнийг өсгөхөөс өөр арга байхгүй."),
      ex("Hay que fomentar el transporte público.", "ай кэ фоментар эль транспортэ публико", "Нийтийн тээврийг дэмжих хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Which means probability?", "Аль нь магадлал илэрхийлэх вэ?"), [s("Debes llamar."), s("Debe de llamar."), s("Tienes que llamar."), s("Hay que llamar.")], 1),
      q("q2", s("“___ destacar que las ayudas han aumentado.”"), [s("Cabe"), s("Hay"), s("Tiene"), s("Debe de")], 0),
      q("q3", bi("“No tienes que ir” means…", "“No tienes que ir” гэдэг нь…"), [bi("You must not go", "Явж болохгүй"), bi("You probably will not go", "Чи явахгүй байх"), bi("You do not have to go", "Чи заавал явах албагүй"), bi("You cannot go", "Чи явж чадахгүй")], 2),
      q("q4", s("Impersonal obligation: “___ reducir el ruido.”"), [s("Habemos de"), s("Tenemos"), s("He de"), s("Hay que")], 3),
    ]),
  },
);

const urbanismo = lesson(
  "c1x-urbanismo-y-sostenibilidad",
  bi("Urban planning and sustainability: vocabulary and collocations", "Хот төлөвлөлт ба тогтвортой байдал: үгсийн сан"),
  bi("The language of cities: housing, mobility, green space and climate.", "Хотын хэл: орон сууц, хөдөлгөөн, ногоон байгууламж, уур амьсгал."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Core vocabulary", "Үндсэн үгсийн сан"),
        bi(
          "el urbanismo (urban planning), el ordenamiento / la ordenación del territorio (land-use planning), el casco antiguo (old town), la periferia, el barrio, la zona verde, la peatonalización (pedestrianization), el carril bici (bike lane), la movilidad sostenible, el transporte público, la huella de carbono (carbon footprint), las emisiones, la energía renovable, la contaminación atmosférica / acústica, el hacinamiento (overcrowding), la gentrificación, la vivienda asequible (affordable housing), el alquiler, el desarrollo sostenible.\n\nCollocations: fomentar la movilidad, reducir la huella, mitigar el cambio climático, rehabilitar edificios, regenerar un barrio, aprobar un plan urbanístico, ampliar la red de metro.",
          "el urbanismo (хот төлөвлөлт), el ordenamiento / la ordenación del territorio (газар ашиглалтын төлөвлөлт), el casco antiguo (хуучин хот), la periferia (захын хэсэг), el barrio (хороолол), la zona verde (ногоон бүс), la peatonalización (явган хүний бүс болгох), el carril bici (дугуйн зам), la movilidad sostenible (тогтвортой хөдөлгөөн), el transporte público (нийтийн тээвэр), la huella de carbono (нүүрсхүчлийн ул мөр), las emisiones (хаягдал хий), la energía renovable (сэргээгдэх эрчим хүч), la contaminación atmosférica / acústica (агаарын / дуу чимээний бохирдол), el hacinamiento (хэт нягтрал), la gentrificación, la vivienda asequible (боломжийн үнэтэй орон сууц), el alquiler (түрээс), el desarrollo sostenible (тогтвортой хөгжил).\n\nХамт хэрэглэгдэх үгс: fomentar la movilidad (хөдөлгөөнийг дэмжих), reducir la huella (ул мөрийг багасгах), mitigar el cambio climático (уур амьсгалын өөрчлөлтийг сааруулах), rehabilitar edificios (барилга сэргээн засах), regenerar un barrio (хорооллыг шинэчлэх), aprobar un plan urbanístico, ampliar la red de metro.",
        ),
      ),
      text(
        bi("A case: Ulaanbaatar and the air", "Жишээ: Улаанбаатар ба агаар"),
        bi(
          "Many cities share Ulaanbaatar's problem: in winter, coal heating in the ger districts raises the pollution (la contaminación del aire). Spanish urban reports would say: La calefacción con carbón en los distritos de yurtas agrava la contaminación invernal. Possible solutions: sustituir el carbón por fuentes limpias, aislar las viviendas (to insulate), conectar los barrios a la red de calefacción central.\n\nTip: use nominalized phrases (la sustitución del carbón, el aislamiento de las viviendas) in your writing; they sound more formal than verbs.",
          "Олон хот Улаанбаатарын асуудалтай тулгардаг: өвөлд гэр хорооллын нүүрсээр халаалт агаарын бохирдлыг ихэсгэдэг. Испани хэл дээрх хотын тайлан иймэрхүү байна: La calefacción con carbón en los distritos de yurtas agrava la contaminación invernal (Гэр хорооллын нүүрсэн халаалт өвлийн бохирдлыг хүндрүүлж байна). Боломжит шийдэл: sustituir el carbón por fuentes limpias (нүүрсийг цэвэр эх үүсвэрээр солих), aislar las viviendas (байшинг дулаалах), conectar los barrios a la red de calefacción central (хорооллыг төвлөрсөн дулааны сүлжээнд холбох).\n\nЗөвлөгөө: бичгийн хэлэнд үйл үгийн оронд нэрлэсэн хэллэг (la sustitución del carbón, el aislamiento de las viviendas) хэрэглэвэл илүү албан ёсны сонсогдоно.",
        ),
      ),
    ],
    vocabulary: [
      w("el urbanismo", "эль урбанисмо", "urban planning", "хот төлөвлөлт"),
      w("la peatonalización", "ла пэатоналисасион", "pedestrianization", "явган бүс болгох"),
      w("el hacinamiento", "эль асинамиэнто", "overcrowding", "хэт нягтрал"),
      w("la vivienda asequible", "ла бивиэнда асэкибльэ", "affordable housing", "боломжийн үнэтэй орон сууц"),
      w("la huella de carbono", "ла уэья дэ карбоно", "carbon footprint", "нүүрсхүчлийн ул мөр"),
      w("rehabilitar", "рэабилитар", "to renovate", "сэргээн засах"),
      w("aislar", "айслар", "to insulate", "дулаалах"),
      w("mitigar", "митигар", "to mitigate", "сааруулах"),
      w("el casco antiguo", "эль каско антигуо", "old town", "хуучин хот"),
      w("la periferia", "ла пэрифэриа", "outskirts", "захын хэсэг"),
    ],
    examples: [
      ex("El ayuntamiento ha peatonalizado todo el casco antiguo.", "эль айунтамиэнто а пэатонализадо тодо эль каско антигуо", "Хотын захиргаа хуучин хотыг бүхэлд нь явган хүний бүс болгосон."),
      ex("La falta de vivienda asequible expulsa a los jóvenes de la ciudad.", "ла фальта дэ бивиэнда асэкибльэ эксплуса а лос хобэнэс дэ ла сиудад", "Боломжийн үнэтэй орон сууц дутагдаж залуучуудыг хотоос гаргаж байна."),
      ex("Para mitigar el cambio climático hay que aislar los edificios.", "пара митигар эль камбио климатико ай кэ айслар лос эдификиос", "Уур амьсгалын өөрчлөлтийг сааруулахын тулд барилгыг дулаалах хэрэгтэй."),
      ex("La periferia carece de zonas verdes y de transporte.", "ла пэрифэриа карэсэ дэ сонас бэрдэс и дэ транспортэ", "Захын хэсэгт ногоон бүс ба тээвэр дутагдаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“El hacinamiento” refers to…", "“El hacinamiento” нь…"), [bi("pollution", "бохирдол"), bi("overcrowding", "хэт нягтрал"), bi("renting", "түрээс"), bi("a park", "цэцэрлэгт хүрээлэн")], 1),
      q("q2", s("“Hay que ___ la huella de carbono.”"), [s("mitigar"), s("reducir"), s("rehabilitar"), s("aprobar")], 1, bi("Reducir la huella is the natural collocation.", "Reducir la huella нь жам ёсны хослол.")),
      q("q3", bi("Which is the nominalized form of “sustituir el carbón”?", "“Sustituir el carbón”-ийн нэрлэсэн хэлбэр аль нь вэ?"), [s("el carbón sustituido"), s("sustituyendo"), s("la sustitución del carbón"), s("sustituirá")], 2),
      q("q4", bi("“Aislar una vivienda” means…", "“Aislar una vivienda” гэдэг нь…"), [bi("to insulate a home", "байшинг дулаалах"), bi("to sell a home", "байшин зарах"), bi("to isolate a person", "хүнийг тусгаарлах"), bi("to rent a flat", "байр түрээслэх")], 0),
    ]),
  },
);

const argumentarPoliticas = lesson(
  "c1x-proponer-politicas-urbanas",
  bi("Proposing urban policies: recommendations and prediction", "Хотын бодлого санал болгох: зөвлөмж ба таамаг"),
  bi("Formal ways of recommending, warning and predicting in reports and proposals.", "Тайлан санал дээр албан ёсоор зөвлөх, анхааруулах, таамаглах аргууд."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Recommending with the conditional", "Condicional-аар зөвлөх"),
        bi(
          "The conditional softens a recommendation and sounds expert: Convendría ampliar el carril bici. Sería deseable que el ayuntamiento invirtiera más. Habría que repensar el modelo de ciudad. Cabría preguntarse si el coste es asumible.\n\nVerbs of recommendation: recomendar, aconsejar, proponer, instar a (to urge): Se insta a las autoridades a reducir las emisiones. Urge + infinitive / urge que + subjunctive: Urge reducir el tráfico. Urge que se tomen medidas.\n\nA complete proposal: Diagnóstico → Objetivo → Medidas → Plazo → Financiación.",
          "Condicional нь зөвлөмжийг зөөлрүүлж, мэргэжлийн өнгө өгдөг: Convendría ampliar el carril bici (Дугуйн замыг өргөжүүлэх нь зүйтэй). Sería deseable que el ayuntamiento invirtiera más (Хотын захиргаа илүү хөрөнгө оруулбал сайн). Habría que repensar el modelo de ciudad (Хотын загварыг дахин бодох хэрэгтэй). Cabría preguntarse si el coste es asumible (Зардлыг даах боломжтой эсэхийг асууж болмоор).\n\nЗөвлөх үйл үгс: recomendar, aconsejar, proponer, instar a (уриалах): Se insta a las autoridades a reducir las emisiones (Эрх баригчдыг хаягдал хийг бууруулахыг уриалж байна). Urge + инфинитив / urge que + subjuntivo (яаралтай): Urge reducir el tráfico. Urge que se tomen medidas.\n\nБүрэн санал: Оношлогоо → Зорилго → Арга хэмжээ → Хугацаа → Санхүүжилт.",
        ),
      ),
      text(
        bi("Predicting and warning", "Таамаглах ба анхааруулах"),
        bi(
          "Predictions use the future and fixed phrases: Todo apunta a que… (everything points to), Es previsible que + subjunctive (it is foreseeable), Cabe esperar que, De no actuar, + future: De no actuar, la contaminación empeorará.\n\nWarnings: Si no se toman medidas a tiempo, el problema se agravará. Corremos el riesgo de + infinitive. Podría darse el caso de que + subjunctive.\n\nPassive se is typical of reports: Se prevé que la población urbana duplique… / Se estima que el 70 % vivirá en ciudades en 2050.",
          "Таамаг нь ирээдүй цаг ба тогтсон хэллэг хэрэглэнэ: Todo apunta a que… (бүх зүйл …гэдгийг заана), Es previsible que + subjuntivo (урьдчилан харж болохоор), Cabe esperar que (найдаж болно), De no actuar, + ирээдүй: De no actuar, la contaminación empeorará (Арга хэмжээ авахгүй бол бохирдол хүндэрнэ).\n\nАнхааруулга: Si no se toman medidas a tiempo, el problema se agravará (Цаг тухайд нь арга хэмжээ аваагүй бол асуудал даамжирна). Corremos el riesgo de + инфинитив (…эрсдэлтэй байна). Podría darse el caso de que + subjuntivo.\n\nPasivо se нь тайланд түгээмэл: Se prevé que la población urbana duplique… (Хотын хүн ам хоёр дахин өснө гэж таамаглаж байна). Se estima que el 70 % vivirá en ciudades en 2050.",
        ),
      ),
    ],
    vocabulary: [
      w("convendría", "комбэндриа", "it would be advisable", "…нь зүйтэй"),
      w("instar a", "инстар а", "to urge", "уриалах"),
      w("urgir", "ургир", "to be urgent", "яаралтай байх"),
      w("es previsible que", "эс прэбисибльэ кэ", "it is foreseeable that", "…гэдгийг урьдчилан харж болно"),
      w("se prevé que", "сэ прэбэ кэ", "it is forecast that", "…гэж урьдчилан таамаглаж байна"),
      w("de no actuar", "дэ но актуар", "if we do not act", "арга хэмжээ авахгүй бол"),
      w("agravarse", "аграбарсэ", "to worsen", "даамжрах"),
      w("asumible", "асумибльэ", "affordable, acceptable", "даах боломжтой"),
      w("invertir en", "инбэртир эн", "to invest in", "…д хөрөнгө оруулах"),
    ],
    examples: [
      ex("Convendría invertir en transporte antes de ampliar las carreteras.", "комбэндриа инбэртир эн транспортэ антэс дэ ампльиар лас каррэтэрас", "Замыг өргөтгөхөөс өмнө тээвэрт хөрөнгө оруулах нь зүйтэй."),
      ex("De no actuar a tiempo, la situación se agravará.", "дэ но актуар а тьэмпо ла ситуасион сэ аграбара", "Цагтаа арга хэмжээ авахгүй бол байдал хүндрэнэ."),
      ex("Es previsible que los precios de la vivienda sigan subiendo.", "эс прэбисибльэ кэ лос прэсиос дэ ла бивиэнда сиган субиэндо", "Орон сууцны үнэ үргэлжлэн өснө гэж урьдчилан харж болно."),
      ex("Urge que se aprueben ayudas para rehabilitar los barrios.", "ургэ кэ сэ апруэбэн айудас пара рэабилитар лос баррьос", "Хорооллыг сэргээн засах тусламжийг яаралтай батлах хэрэгтэй."),
      ex("Se estima que en 2050 el setenta por ciento vivirá en ciudades.", "сэ эстима кэ эн дос миль синкуэнта эль сэтэнта пор сиэнто бибира эн сиудадэс", "2050 онд хүн амын далан хувь хотод амьдарна гэж тооцоолж байна."),
    ],
    quiz: quiz([
      q("q1", s("“Urge que se ___ medidas.”"), [s("tomen"), s("toman"), s("tomarán"), s("tomaron")], 0),
      q("q2", s("“De no ___, la crisis se agravará.”"), [s("actuó"), s("actuando"), s("actúa"), s("actuar")], 3),
      q("q3", bi("Which sentence is a polite recommendation?", "Аль нь эелдэг зөвлөмж вэ?"), [s("Hay que cerrar el centro."), s("Cerrad el centro."), s("Convendría cerrar el centro."), s("Cierra el centro.")], 2),
      q("q4", bi("“Se prevé que” introduces…", "“Se prevé que” нь…"), [bi("a forecast", "таамаглал"), bi("an order", "тушаал"), bi("a question", "асуулт"), bi("a complaint", "гомдол")], 0),
    ]),
  },
);

const lecturaCiudad = lesson(
  "c1x-lectura-una-ciudad-en-transicion",
  bi("Reading: A city in transition", "Унших: Шилжилтийн үеийн хот"),
  bi("A long report-style text with probability, obligation and recommendations.", "Магадлал, үүрэг, зөвлөмж орсон урт тайлан маягийн бичвэр."),
  {
    minutes: 28,
    blocks: [
      text(
        bi("Text: Una ciudad en transición", "Бичвэр: Una ciudad en transición"),
        bi(
          "Durante décadas, la ciudad creció sin plan. Las periferias se extendieron más rápido que los servicios, y hoy el coche sigue siendo el principal protagonista. Los atascos habrán costado a los ciudadanos miles de horas al año, y la calidad del aire, según los datos municipales, supera con frecuencia los límites recomendados.\n\nNo obstante, algo está cambiando. El ayuntamiento ha peatonalizado el casco antiguo, y se prevé que la red de carriles bici se duplique en los próximos cinco años. Cabe destacar, además, que los vecinos participan cada vez más en las decisiones: en los presupuestos participativos eligen dónde invertir.\n\nLos expertos coinciden en que habría que ir más allá. Es preciso garantizar vivienda asequible, pues la gentrificación expulsa a quienes más necesitan el centro. También han de revisarse las ordenanzas de edificación para exigir mayor aislamiento. Si no se actúa con decisión, el cambio será desigual: los barrios ricos serán más verdes y los pobres, más contaminados.\n\nEl reto, concluyen, no es técnico, sino político: ¿estará la ciudadanía dispuesta a renunciar a cierta comodidad a cambio de un aire más limpio?",
          "Durante décadas, la ciudad creció sin plan. Las periferias se extendieron más rápido que los servicios, y hoy el coche sigue siendo el principal protagonista. Los atascos habrán costado a los ciudadanos miles de horas al año, y la calidad del aire, según los datos municipales, supera con frecuencia los límites recomendados.\n\nNo obstante, algo está cambiando. El ayuntamiento ha peatonalizado el casco antiguo, y se prevé que la red de carriles bici se duplique en los próximos cinco años. Cabe destacar, además, que los vecinos participan cada vez más en las decisiones: en los presupuestos participativos eligen dónde invertir.\n\nLos expertos coinciden en que habría que ir más allá. Es preciso garantizar vivienda asequible, pues la gentrificación expulsa a quienes más necesitan el centro. También han de revisarse las ordenanzas de edificación para exigir mayor aislamiento. Si no se actúa con decisión, el cambio será desigual: los barrios ricos serán más verdes y los pobres, más contaminados.\n\nEl reto, concluyen, no es técnico, sino político: ¿estará la ciudadanía dispuesta a renunciar a cierta comodidad a cambio de un aire más limpio?",
        ),
      ),
      text(
        bi("Summary and analysis", "Хураангуй ба шинжилгээ"),
        bi(
          "Summary: The city grew without a plan and is car-dependent; air quality is poor. The council is pedestrianizing the old town and expanding bike lanes, and citizens take part in participatory budgets. Experts say affordable housing and better insulation are needed, or the benefits will be unevenly shared. The main challenge is political.\n\nGrammar to find in the text: habrán costado (probability of the past), se prevé que… se duplique (subjunctive after a forecast verb), cabe destacar, habría que, es preciso, han de revisarse (haber de + passive), si no se actúa… será (real condition), ¿estará dispuesta…? (probability future in a rhetorical question).",
          "Хураангуй: Хот төлөвлөгөөгүй өссөн, машинаас хамааралтай болсон; агаарын чанар муу. Захиргаа хуучин хотыг явган бүс болгож, дугуйн замыг нэмэгдүүлж байна, иргэд оролцоот төсвөөр оролцож байна. Мэргэжилтнүүд боломжийн үнэтэй орон сууц ба сайн дулаалга шаардлагатай, эс тэгвэл ашиг тус тэгш бус хуваарилагдана гэж үзэж байна. Гол сорилт нь улс төрийн шинжтэй.\n\nБичвэрээс олох дүрэм: habrán costado (өнгөрсөн цагийн магадлал), se prevé que… se duplique (таамаглах үйл үгийн дараа subjuntivo), cabe destacar, habría que, es preciso, han de revisarse (haber de + passive), si no se actúa… será (бодит нөхцөл), ¿estará dispuesta…? (риторик асуулт дахь магадлалын ирээдүй).",
        ),
      ),
      note(bi("Read the text twice: first for the gist, then underline every structure from the three previous lessons.", "Бичвэрийг хоёр удаа унш: эхлээд ерөнхий санааг, дараа нь өмнөх гурван хичээлийн бүтэц бүрийг доогуур нь зур.")),
    ],
    vocabulary: [
      w("el protagonista", "эль протагонис та", "main player", "гол дүр"),
      w("superar los límites", "супэрар лос лимитэс", "to exceed the limits", "хязгаараас хэтрэх"),
      w("los presupuestos participativos", "лос прэсупуэстос партисипатибос", "participatory budgets", "оролцоот төсөв"),
      w("coincidir en", "коинсидир эн", "to agree on", "санал нэг байх"),
      w("garantizar", "гарантисар", "to guarantee", "баталгаажуулах"),
      w("expulsar", "эксбульсар", "to expel", "гаргах, шахах"),
      w("el reto", "эль рэто", "challenge", "сорилт"),
      w("renunciar a", "рэнунсиар а", "to give up", "татгалзах"),
      w("a cambio de", "а камбио дэ", "in exchange for", "…-ын оронд"),
      w("la ciudadanía", "ла сиудаданиа", "citizenry", "иргэд"),
    ],
    examples: [
      ex("Los expertos coinciden en que habría que ir más allá.", "лос эксперто с коинсидэн эн кэ абриа кэ ир мас аль я", "Мэргэжилтнүүд цаашаа явах хэрэгтэй гэдэгт санал нэг байна."),
      ex("La gentrificación expulsa a los vecinos de siempre.", "ла хэнтрификасион эксбульса а лос бэсинос дэ сиэмпрэ", "Орон сууцжилт хуучин оршин суугчдыг шахан гаргаж байна."),
      ex("¿Estará la ciudadanía dispuesta a renunciar al coche?", "эстара ла сиудаданиа дисьпуэста а рэнунсиар аль кочэ", "Иргэд машинаасаа татгалзахад бэлэн байх болов уу?"),
      ex("Han de revisarse las ordenanzas de edificación.", "ан дэ рэбисарсэ лас орденансас дэ эдификасион", "Барилгын журмыг эргэн харах шаардлагатай."),
    ],
    quiz: quiz([
      q("q1", bi("According to the text, the main challenge is…", "Бичвэрт гол сорилт нь…"), [bi("technical", "техникийн"), bi("political", "улс төрийн"), bi("legal", "хуулийн"), bi("geographic", "газар зүйн")], 1),
      q("q2", bi("“Habrán costado” expresses…", "“Habrán costado” нь…"), [bi("a future promise", "ирээдүйн амлалт"), bi("a past obligation", "өнгөрсөн үүрэг"), bi("probability about the past", "өнгөрсөн тухай магадлал"), bi("a command", "тушаал")], 2),
      q("q3", s("“Se prevé que la red ___ en cinco años.”"), [s("se duplicó"), s("se duplica"), s("se duplicaba"), s("se duplique")], 3),
      q("q4", bi("What worry do experts express about change?", "Мэргэжилтнүүд өөрчлөлтийн талаар юуг санаа зовж байна вэ?"), [bi("It will be uneven between rich and poor areas", "Баян ядуу хорооллын хооронд тэгш бус болно"), bi("It will be too fast", "Хэт хурдан болно"), bi("It will cost nothing", "Юу ч үнэтэй биш болно"), bi("It will end the bike lanes", "Дугуйн зам дуусна")], 0),
    ]),
  },
);

const modulo6 = mod(
  6,
  "ciudad-y-futuro",
  bi("City and future", "Хот ба ирээдүй"),
  bi("Urban planning and sustainability, with advanced future and conditional of probability and periphrases of obligation.", "Хот төлөвлөлт ба тогтвортой байдал; ирээдүй ба condicional-ын магадлал, үүргийн перифраз."),
  [futuroProbabilidad, perifrasisObligacion, urbanismo, argumentarPoliticas, lecturaCiudad],
);

export const spanishC1Part2: Module[] = [modulo6];
