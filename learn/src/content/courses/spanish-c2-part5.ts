import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Mastery C2, modules 9–10, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 9: Translation ───────────── */

const m9 = [
  L(
    "sc2-traducir-al-mongol",
    ["Translating Spanish into Mongolian", "Испаниас монгол руу орчуулах"],
    ["Word order, articles, the subjunctive and long sentences.", "Үгийн дараалал, тодорхойлох гишүүн, subjuntivo, урт өгүүлбэр."],
    24,
    [
      T(
        "Structural differences",
        "Бүтцийн ялгаа",
        "• Word order: Spanish is mostly subject–verb–object; Mongolian puts the verb at the end. Relative clauses come before the noun in Mongolian: el libro que compré ayer → өчигдөр миний авсан ном.\n• Articles: Mongolian has none; el / un usually disappear, or become тэр / нэгэн when they matter.\n• Gender: Mongolian has no grammatical gender, so los alumnos y las alumnas is simply сурагчид.\n• The subjunctive has no single equivalent: Quiero que vengas → Чамайг ирээсэй гэж хүсэж байна; Ojalá llueva → Бороо ороосой; No creo que sea verdad → Үнэн гэдэгт итгэхгүй байна.\n• Formality: usted → Та; tú → чи.\n• Long Spanish sentences with many subordinate clauses are often better split into two or three Mongolian sentences, using converbs (-аад, -ж) to keep the flow.",
        "• Үгийн дараалал: испани хэл ихэвчлэн эзэн–үйл үг–тусагдахуун; монгол хэл үйл үгийг төгсгөлд тавина. Монгол хэлэнд харьяа өгүүлбэр нэр үгийн өмнө ордог: el libro que compré ayer → өчигдөр миний авсан ном.\n• Тодорхойлох гишүүн: монгол хэлэнд байхгүй; el / un ихэвчлэн алга болох, эсвэл чухал бол тэр / нэгэн болно.\n• Хүйс: монгол хэлэнд хүйсийн ангилал байхгүй тул los alumnos y las alumnas нь зүгээр л сурагчид.\n• Subjuntivo-д нэг дүйцэл байхгүй: Quiero que vengas → Чамайг ирээсэй гэж хүсэж байна; Ojalá llueva → Бороо ороосой; No creo que sea verdad → Үнэн гэдэгт итгэхгүй байна.\n• Хүндэтгэл: usted → Та; tú → чи.\n• Олон харьяа өгүүлбэртэй урт испани өгүүлбэрийг ихэвчлэн хоёр, гурван монгол өгүүлбэрт хувааж, нөхцөл үйл үгээр (-аад, -ж) урсгалыг хадгална.",
      ),
    ],
    [
      ["la traducción", "ла традуксион", "translation", "орчуулга"],
      ["el orden de palabras", "эль ордэн дэ палабрас", "word order", "үгийн дараалал"],
      ["la oración subordinada", "ла орасион субординада", "subordinate clause", "харьяа өгүүлбэр"],
      ["la lengua de llegada", "ла лэнгуа дэ льегада", "target language", "орчуулах хэл"],
      ["la lengua de partida", "ла лэнгуа дэ партида", "source language", "эх хэл"],
      ["la fidelidad", "ла фидэлидад", "faithfulness", "үнэнч байдал"],
    ],
    [
      ["El libro que compré ayer es muy interesante.", "эль либро кэ компрэ айэр эс муй интэрэсантэ", "Өчигдөр миний авсан ном их сонирхолтой."],
      ["Ojalá podamos vernos pronto.", "охала подамос вэрнос пронто", "Удахгүй уулзаж чадаасай."],
      ["La fidelidad al sentido es más importante que a las palabras.", "ла фидэлидад аль сэнтидо эс мас импортантэ кэ а лас палабрас", "Үгэнд бус утгад үнэнч байх нь илүү чухал."],
    ],
    [
      ["In Mongolian, a relative clause usually comes…", "Монгол хэлэнд харьяа өгүүлбэр ихэвчлэн…", ["before the noun", "after the noun", "at the end of the text", "in brackets"], 0],
      ["“Ojalá llueva” in Mongolian is closest to…", "«Ojalá llueva»-гийн монгол дүйцэл…", ["Бороо ороосой", "Бороо орсон", "Бороо орж байна", "Бороо орох уу?"], 0],
      ["Spanish articles in Mongolian translation usually…", "Монгол орчуулгад испани тодорхойлох гишүүн ихэвчлэн…", ["disappear unless they matter", "become suffixes", "are kept in Spanish", "become numbers"], 0],
      ["La lengua de llegada is…", "La lengua de llegada бол…", ["the target language", "the source language", "a dialect", "the author's language"], 0],
    ],
  ),
  L(
    "sc2-traducir-del-mongol",
    ["Translating Mongolian into Spanish", "Монголоос испани руу орчуулах"],
    ["Cases, converbs and culture-bound words: ger, deel, airag.", "Тийн ялгал, нөхцөл үйл үг, соёлын онцлогтой үг: гэр, дээл, айраг."],
    24,
    [
      T(
        "From suffixes to prepositions",
        "Дагавраас угтвар руу",
        "• Mongolian case endings become Spanish prepositions: гэрт → en la ger, гэрээс → de la ger, гэрт рүү → hacia la ger, найзтайгаа → con mi amigo.\n• Converbs (нөхцөл үйл үг) become gerunds, conjunctions or separate verbs: Цай уугаад гарав → Se tomó el té y salió / Después de tomar el té, salió.\n• Evidential particles (гэнэ, юм байна) need words: Тэр ирсэн гэнэ → Dicen que ha venido / Al parecer, ha venido.\n\nCulture-bound words (realia):\n• гэр — la ger or la yurta (yurta is the general Spanish word; ger is used for the Mongolian one).\n• дээл — el deel, el traje tradicional mongol.\n• айраг — el airag, leche de yegua fermentada.\n• хадаг — el jadag / el khadag, el pañuelo ceremonial de seda azul.\n• Цагаан сар — el Tsagaan Sar, el Año Nuevo lunar mongol.\n\nStrategy: keep the Mongolian word and explain it the first time (préstamo + glosa), then use it freely.\n\nNames: Spanish style guides use Ulán Bator (traditional) or Ulaanbaatar, Gengis Kan, Kublai Kan.",
        "• Монгол тийн ялгалын нөхцөл испани угтвар болно: гэрт → en la ger, гэрээс → de la ger, гэр рүү → hacia la ger, найзтайгаа → con mi amigo.\n• Нөхцөл үйл үг gerundio, холбоос эсвэл тусдаа үйл үг болно: Цай уугаад гарав → Se tomó el té y salió / Después de tomar el té, salió.\n• Мэдээллийн эх сурвалжийн сул үг (гэнэ, юм байна) үгээр илэрхийлэгдэнэ: Тэр ирсэн гэнэ → Dicen que ha venido / Al parecer, ha venido.\n\nСоёлын онцлогтой үг (realia):\n• гэр — la ger эсвэл la yurta (yurta бол испани ерөнхий үг; монгол гэрт ger хэрэглэнэ).\n• дээл — el deel, el traje tradicional mongol.\n• айраг — el airag, leche de yegua fermentada (исгэсэн гүүний сүү).\n• хадаг — el jadag / el khadag, el pañuelo ceremonial de seda azul.\n• Цагаан сар — el Tsagaan Sar, el Año Nuevo lunar mongol.\n\nАрга: монгол үгийг үлдээж, анх удаа тайлбарлаад (préstamo + glosa), дараа нь чөлөөтэй хэрэглэ.\n\nНэр: испани гарын авлагууд Ulán Bator (уламжлалт) эсвэл Ulaanbaatar, Gengis Kan, Kublai Kan гэж бичдэг.",
      ),
    ],
    [
      ["la yurta", "ла юрта", "yurt", "гэр (ерөнхий нэр)"],
      ["los realia", "лос рэалиа", "culture-bound words", "соёлын онцлогтой үг"],
      ["la glosa", "ла глоса", "explanatory note", "тайлбар"],
      ["al parecer", "аль парэсэр", "apparently", "бололтой"],
      ["la leche de yegua", "ла лэчэ дэ еэгуа", "mare's milk", "гүүний сүү"],
      ["el Año Nuevo lunar", "эль аньо нуэво лунар", "Lunar New Year", "сар шинэ"],
    ],
    [
      ["En el Tsagaan Sar, el Año Nuevo lunar mongol, se visita a los mayores.", "эн эль цагаан сар, эль аньо нуэво лунар монгол, сэ висита а лос майорэс", "Цагаан сараар ахмадуудад золгодог."],
      ["Nos ofrecieron airag, leche de yegua fermentada.", "нос офрэсиэрон айраг, лэчэ дэ еэгуа фэрмэнтада", "Бидэнд айраг — исгэсэн гүүний сүү дайлсан."],
      ["Al parecer, ya ha llegado a Ulán Bator.", "аль парэсэр, я а льегадо а улан батор", "Тэр Улаанбаатарт хүрчихсэн бололтой."],
    ],
    [
      ["“Тэр ирсэн гэнэ” is best translated as…", "«Тэр ирсэн гэнэ»-г хамгийн сайн орчуулбал…", ["Dicen que ha venido.", "Él viene.", "Él vendrá.", "¿Ha venido él?"], 0],
      ["A good strategy for айраг is…", "Айраг-т тохирох сайн арга…", ["keep the word and explain it the first time", "translate it as cerveza", "omit it", "write “milk” only"], 0],
      ["Mongolian case endings usually become Spanish…", "Монгол тийн ялгалын нөхцөл ихэвчлэн испани… болно", ["prepositions", "articles", "adjectives", "subjunctives"], 0],
      ["The general Spanish word for a yurt is…", "Гэрийн испани ерөнхий үг…", ["la yurta", "la tienda india", "la casa", "la cabaña"], 0],
    ],
  ),
  L(
    "sc2-traduccion-literaria",
    ["Literary translation", "Уран зохиолын орчуулга"],
    ["Traduttore, traditore — translating Machado and Natsagdorj.", "Traduttore, traditore — Мачадо ба Нацагдоржийг орчуулах."],
    23,
    [
      T(
        "Choices, not equivalents",
        "Дүйцэл биш, сонголт",
        "The Italian saying traduttore, traditore (“translator, traitor”) captures the problem: every translation loses something. A literary translator chooses what to keep — sense, rhythm, rhyme, register, sound — and what to sacrifice.\n\nExercise 1: Machado's «Caminante, no hay camino, / se hace camino al andar» (public domain). A Mongolian version should keep the short lines and the repetition; consider whether to keep the address «Аянчин аа» and how to render camino — зам or мөр.\n\nExercise 2: D. Natsagdorj's «Миний нутаг» (public domain; he died in 1937) into Spanish. Mongolian poetry rhymes at the start of lines (толгой холбох, alliteration), which Spanish does not use. You might compensate with internal rhyme or assonance (rima asonante), the traditional rhyme of the Spanish romance.\n\nFamous translators often write a prólogo del traductor explaining their choices — a good habit for your own work.",
        "Италийн traduttore, traditore («орчуулагч бол урвагч») хэллэг асуудлыг товч илэрхийлдэг: орчуулга бүр ямар нэг зүйл алддаг. Уран зохиолын орчуулагч юуг — утга, хэмнэл, холбоц, хэв маяг, авиа — хадгалж, юуг золиослохоо сонгодог.\n\n1-р дасгал: Мачадогийн «Caminante, no hay camino, / se hace camino al andar» (нийтийн өмч). Монгол хувилбар богино мөр, давталтыг хадгалах ёстой; «Аянчин аа» гэсэн хандлагыг хадгалах эсэх, camino-г зам эсвэл мөр гэж орчуулахаа бод.\n\n2-р дасгал: Д. Нацагдоржийн «Миний нутаг» (нийтийн өмч; 1937 онд нас барсан)-ийг испани хэлэнд. Монгол яруу найраг мөрийн эхэнд холбоцтой (толгой холбох), испани хэлэнд энэ байдаггүй. Дотоод холбоц эсвэл испани romance-ийн уламжлалт эгшгийн холбоц (rima asonante)-оор нөхөж болно.\n\nАлдартай орчуулагчид сонголтоо тайлбарласан prólogo del traductor (орчуулагчийн өмнөх үг) бичдэг — өөрийн ажилд сайн дадал.",
      ),
    ],
    [
      ["la rima asonante", "ла рима асонантэ", "assonant rhyme (vowels only)", "эгшгийн холбоц"],
      ["la aliteración", "ла алитэрасион", "alliteration", "толгой холбох"],
      ["sacrificar", "сакрификар", "to sacrifice", "золиослох"],
      ["el prólogo", "эль пролого", "preface", "өмнөх үг"],
      ["el ritmo", "эль ритмо", "rhythm", "хэмнэл"],
      ["la versión", "ла вэрсион", "version, translation", "хувилбар"],
    ],
    [
      ["Toda traducción sacrifica algo.", "тода традуксион сакрифика альго", "Орчуулга бүр ямар нэг зүйлийг золиослодог."],
      ["La poesía mongola usa la aliteración al principio del verso.", "ла поэсиа монгола уса ла алитэрасион аль принсипио дэль вэрсо", "Монгол яруу найраг мөрийн эхэнд толгой холбоо хэрэглэдэг."],
      ["En el prólogo, la traductora explica sus decisiones.", "эн эль пролого, ла традуктора эксплика сус дэсисионэс", "Өмнөх үгэндээ орчуулагч шийдвэрээ тайлбарладаг."],
    ],
    [
      ["Traduttore, traditore means…", "Traduttore, traditore гэдэг нь…", ["translator, traitor", "translate everything", "a good translator", "translation is easy"], 0],
      ["Mongolian poetry traditionally rhymes…", "Монгол яруу найраг уламжлал ёсоор…", ["at the start of lines", "only at the end", "never", "in the middle only"], 0],
      ["Rima asonante means rhyme of…", "Rima asonante гэдэг нь… холбоц", ["vowels only", "consonants only", "whole words", "first letters"], 0],
      ["A prólogo del traductor explains…", "Prólogo del traductor нь… -г тайлбарладаг", ["the translator's choices", "the price", "the author's life only", "the plot"], 0],
    ],
  ),
  L(
    "sc2-doblaje-y-subtitulado",
    ["Dubbing and subtitling in the Spanish-speaking world", "Испани хэлтэн ертөнцийн дуу оруулга ба хадмал"],
    ["Spain dubs, Mexico's neutral Spanish, and subtitle limits.", "Испани дуу оруулдаг, Мексикийн төвийг сахисан испани, хадмалын хязгаар."],
    22,
    [
      T(
        "Two traditions",
        "Хоёр уламжлал",
        "Spain has a long tradition of doblaje: most foreign films and series are dubbed into Castilian, and voice actors are well known. Latin America usually receives a separate dubbing, often recorded in Mexico in a español neutro that avoids strong local features (no vosotros, no strong slang). Cinemas and platforms increasingly offer VOS (versión original subtitulada) too.\n\nSubtitles (subtítulos): generally no more than two lines, often around 35–42 characters per line, timed to reading speed; the translator condenses and chooses the essential. Humour, songs and wordplay are the hardest parts.\n\nThe same film may therefore have three Spanish texts: a Castilian dub, a Latin American dub and subtitles — each with different choices.",
        "Испани doblaje (дуу оруулга)-ийн урт уламжлалтай: гадаадын ихэнх кино, олон ангит кастиль хэлээр дуу оруулагддаг бөгөөд дуу оруулагч жүжигчид алдартай. Латин Америк ихэвчлэн тусдаа дуу оруулга авдаг бөгөөд нутгийн хүчтэй онцлогоос (vosotros, хүчтэй жаргонгүй) зайлсхийсэн español neutro-оор голдуу Мексикт бичигддэг. Кино театр, платформууд улам их VOS (хадмалтай эх хувилбар) санал болгож байна.\n\nХадмал (subtítulos): ерөнхийдөө хоёроос илүүгүй мөр, мөрөнд ихэвчлэн 35–42 орчим тэмдэгт, унших хурдад тааруулсан; орчуулагч товчилж, хамгийн чухлыг сонгоно. Хошигнол, дуу, үгийн тоглоом хамгийн хэцүү.\n\nТиймээс нэг кино испани хэлээр гурван бичвэртэй байж болно: кастиль дуу оруулга, Латин Америкийн дуу оруулга, хадмал — тус бүр өөр сонголттой.",
      ),
    ],
    [
      ["el doblaje", "эль доблахэ", "dubbing", "дуу оруулга"],
      ["el actor de doblaje", "эль актор дэ доблахэ", "voice actor", "дуу оруулагч жүжигчин"],
      ["el español neutro", "эль эспаньоль нэутро", "neutral Spanish", "төвийг сахисан испани"],
      ["los subtítulos", "лос субтитулос", "subtitles", "хадмал"],
      ["condensar", "кондэнсар", "to condense", "товчлох"],
      ["la plataforma", "ла платаформа", "streaming platform", "платформ"],
    ],
    [
      ["En España casi todas las películas extranjeras se doblan.", "эн эспанья каси тодас лас пэликулас экстранхэрас сэ доблан", "Испанид бараг бүх гадаад кинонд дуу оруулдаг."],
      ["El doblaje latinoamericano suele grabarse en México.", "эль доблахэ латиноамэрикано суэлэ грабарсэ эн мэхико", "Латин Америкийн дуу оруулгыг ихэвчлэн Мексикт бичдэг."],
      ["El subtitulador tiene que condensar los diálogos.", "эль субтитуладор тиэнэ кэ кондэнсар лос диалогос", "Хадмал орчуулагч яриаг товчлох ёстой."],
    ],
    [
      ["Latin American dubbing is often recorded in…", "Латин Америкийн дуу оруулгыг ихэвчлэн… бичдэг", ["Mexico", "Spain", "Argentina only", "the United States only"], 0],
      ["Español neutro avoids…", "Español neutro… -аас зайлсхийдэг", ["strong local features such as vosotros", "all verbs", "accents on letters", "formal speech"], 0],
      ["Subtitles usually have no more than…", "Хадмал ихэвчлэн… -аас илүүгүй", ["two lines", "five lines", "one word", "ten lines"], 0],
      ["VOS means…", "VOS гэдэг нь…", ["original version with subtitles", "voice over Spanish", "very old film", "video on sale"], 0],
    ],
  ),
  L(
    "sc2-humor",
    ["Humour and wordplay", "Хошигнол ба үгийн тоглоом"],
    ["El colmo, chistes de Jaimito and translating a joke.", "El colmo, Хаймитогийн хошигнол ба хошигнол орчуулах."],
    21,
    [
      T(
        "Spanish jokes",
        "Испани хошигнол",
        "• ¿Cuál es el colmo de…? — “What is the height of…?” jokes, built on double meanings: ¿Cuál es el colmo de un electricista? Que su mujer se llame Luz y sus hijos le sigan la corriente. (Luz = light / a woman's name; seguir la corriente = follow the current / humour someone.)\n• Chistes de Jaimito — the cheeky schoolboy who answers the teacher.\n• Juegos de palabras with homophones: ¿Qué le dice un techo a otro? Techo de menos (te echo de menos = I miss you).\n• Spanish humour often uses ironía and retranca (Galician sly irony), and Argentina loves wordplay and self-irony.\n\nTranslating jokes: keep the mechanism, not the words — find a Mongolian double meaning that works in the same way, or replace the joke (compensation).",
        "• ¿Cuál es el colmo de…? — «… -ын туйл юу вэ?» хошигнол, давхар утга дээр тулгуурладаг: ¿Cuál es el colmo de un electricista? Que su mujer se llame Luz y sus hijos le sigan la corriente. (Luz = гэрэл / эмэгтэй нэр; seguir la corriente = гүйдлийг дагах / хэн нэгэнд таалагдах гэж зөвшөөрөх.)\n• Chistes de Jaimito — багшид хариулдаг хөгжилтэй сурагч хүү.\n• Ижил дуудлагатай үгийн тоглоом: ¿Qué le dice un techo a otro? Techo de menos (te echo de menos = чамайг санаж байна).\n• Испани хошигнол ихэвчлэн ironía, retranca (галисийн заль ёжлол) хэрэглэдэг бол Аргентинд үгийн тоглоом, өөрийгөө шоолохыг хайрладаг.\n\nХошигнол орчуулах: үгийг биш, механизмыг хадгал — ижил байдлаар ажилладаг монгол давхар утгыг ол, эсвэл хошигнолыг орлуул (нөхөх).",
      ),
    ],
    [
      ["el chiste", "эль чистэ", "joke", "хошигнол"],
      ["el colmo", "эль кольмо", "the height, the limit", "туйл"],
      ["el doble sentido", "эль доблэ сэнтидо", "double meaning", "давхар утга"],
      ["echar de menos", "эчар дэ мэнос", "to miss (someone)", "санах"],
      ["seguir la corriente", "сэгир ла коррьентэ", "to humour someone", "зөвшөөрч дагах"],
      ["la retranca", "ла рэтранка", "sly irony (Galicia)", "заль ёжлол"],
    ],
    [
      ["Te echo de menos.", "тэ эчо дэ мэнос", "Чамайг санаж байна."],
      ["El chiste funciona por el doble sentido de “corriente”.", "эль чистэ фунсиона пор эль доблэ сэнтидо дэ коррьентэ", "Хошигнол «corriente»-ийн давхар утгаар ажилладаг."],
      ["Traducir un chiste es reinventarlo.", "традусир ун чистэ эс рэинвэнтарло", "Хошигнол орчуулах гэдэг нь түүнийг дахин бүтээх."],
    ],
    [
      ["“Techo de menos” is a pun on…", "«Techo de menos» бол… -ын үгийн тоглоом", ["te echo de menos", "techo de casa", "tengo menos", "echar la culpa"], 0],
      ["Seguir la corriente a alguien means…", "Seguir la corriente a alguien гэдэг нь…", ["to humour someone", "to swim in a river", "to follow a fashion", "to pay a bill"], 0],
      ["To translate a joke you should keep…", "Хошигнолыг орчуулахдаа… хадгалах ёстой", ["its mechanism", "every word", "the names only", "the punctuation"], 0],
      ["Jaimito is…", "Хаймито бол…", ["a cheeky schoolboy in jokes", "a famous comedian", "a TV channel", "a type of pun"], 0],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "sc2-el-dele-c2",
    ["The DELE C2 exam", "DELE C2 шалгалт"],
    ["Three papers of integrated skills.", "Нэгдсэн чадварын гурван шалгалт."],
    20,
    [
      T(
        "Structure",
        "Бүтэц",
        "The DELE C2 has three papers:\n1. Uso de la lengua, comprensión de lectura y auditiva.\n2. Destrezas integradas: comprensión auditiva y de lectura y expresión e interacción escritas — you combine several sources into written texts.\n3. Destrezas integradas: comprensión de lectura y expresión e interacción orales — you prepare from material, present, and debate with the examiner.\n\nWhat examiners look for at C2: precision (the right word, not an approximate one), natural collocations, a wide range of structures, adaptation to register, and the ability to synthesise and argue under time pressure. Check the current rules and dates on the Instituto Cervantes website.",
        "DELE C2 гурван шалгалттай:\n1. Uso de la lengua, comprensión de lectura y auditiva (хэлний хэрэглээ, унших, сонсох).\n2. Destrezas integradas: comprensión auditiva y de lectura y expresión e interacción escritas — хэд хэдэн эх сурвалжийг нэгтгэн бичвэр бичнэ.\n3. Destrezas integradas: comprensión de lectura y expresión e interacción orales — материалаас бэлтгэж, илтгэж, шалгагчтай мэтгэлцэнэ.\n\nC2 түвшинд шалгагчдын анхаардаг зүйл: нарийвчлал (ойролцоо биш, яг зөв үг), байгалийн хоршоо үг, бүтцийн өргөн хүрээ, хэв маягт тохируулах, цаг хугацааны дарамт дор нэгтгэн дүгнэж, маргах чадвар. Instituto Cervantes-ийн вэбсайтаас одоогийн журам, огноог шалгаарай.",
      ),
    ],
    [
      ["la precisión", "ла прэсисион", "precision", "нарийвчлал"],
      ["sintetizar", "синтэтисар", "to synthesise", "нэгтгэн дүгнэх"],
      ["la fuente", "ла фуэнтэ", "source", "эх сурвалж"],
      ["el examinador", "эль эксаминадор", "examiner", "шалгагч"],
      ["la presión", "ла прэсион", "pressure", "дарамт"],
      ["el abanico", "эль абанико", "range (literally: fan)", "хүрээ (шууд утга нь сэнс)"],
    ],
    [
      ["En la prueba 2 hay que sintetizar varias fuentes.", "эн ла пруэба дос ай кэ синтэтисар вариас фуэнтэс", "2-р шалгалтад хэд хэдэн эх сурвалжийг нэгтгэн дүгнэх ёстой."],
      ["El examinador valora un amplio abanico de estructuras.", "эль эксаминадор валора ун амплио абанико дэ эструктурас", "Шалгагч бүтцийн өргөн хүрээг үнэлдэг."],
      ["La precisión léxica es clave en el C2.", "ла прэсисион лэксика эс клявэ эн эль сэ дос", "C2-т үгийн нарийвчлал гол."],
    ],
    [
      ["The DELE C2 has…", "DELE C2…", ["three papers", "four papers", "one paper", "six papers"], 0],
      ["Paper 2 asks you to…", "2-р шалгалт… шаарддаг", ["combine several sources into written texts", "only answer grammar questions", "read aloud", "translate a poem"], 0],
      ["At C2, examiners value above all…", "C2-т шалгагчид юуны түрүүнд… үнэлдэг", ["precision and range", "speed only", "a strong accent", "long sentences only"], 0],
      ["Un abanico de estructuras means…", "Un abanico de estructuras гэдэг нь…", ["a range of structures", "a fan", "a building", "a short list"], 0],
    ],
  ),
  L(
    "sc2-sintesis",
    ["Synthesising sources", "Эх сурвалжийг нэгтгэх"],
    ["Combining a lecture, an article and a chart into one text.", "Лекц, нийтлэл, графикийг нэг бичвэрт нэгтгэх."],
    23,
    [
      T(
        "From several sources to one text",
        "Олон эх сурвалжаас нэг бичвэр",
        "A synthesis is not three summaries in a row. Steps:\n1. Identify the common question all sources answer.\n2. Make a table: what each source says, where they agree and disagree.\n3. Organise by ideas, not by source: Tanto el artículo como la conferencia coinciden en que… / Mientras que el informe sostiene…, la entrevista matiza que…\n4. Attribute every idea: según…, de acuerdo con…, tal como señala…\n5. Add your own conclusion only if the task asks for it, and mark it clearly: A mi juicio…\n\nUseful verbs for reporting: sostener, afirmar, matizar (qualify), advertir (warn), poner en duda, coincidir, discrepar, aportar datos.",
        "Нэгтгэл бол дараалсан гурван хураангуй биш. Алхам:\n1. Бүх эх сурвалжийн хариулж буй нийтлэг асуултыг тодорхойл.\n2. Хүснэгт хий: эх сурвалж бүр юу хэлж, хаана санал нийлж, хаана зөрдөг.\n3. Эх сурвалжаар биш, санаагаар цэгцэл: Tanto el artículo como la conferencia coinciden en que… / Mientras que el informe sostiene…, la entrevista matiza que…\n4. Санаа бүрийн эзнийг заа: según…, de acuerdo con…, tal como señala…\n5. Даалгавар шаардсан бол л өөрийн дүгнэлтээ нэмж, тодорхой тэмдэглэ: A mi juicio…\n\nМэдээлэх хэрэгтэй үйл үг: sostener, afirmar, matizar (нарийвчлах), advertir (сэрэмжлүүлэх), poner en duda, coincidir, discrepar, aportar datos (өгөгдөл өгөх).",
      ),
    ],
    [
      ["la síntesis", "ла синтэсис", "synthesis", "нэгтгэл"],
      ["matizar", "матисар", "to qualify, nuance", "нарийвчлах"],
      ["advertir", "адвэртир", "to warn", "сэрэмжлүүлэх"],
      ["atribuir", "атрибуир", "to attribute", "эзнийг заах"],
      ["a mi juicio", "а ми хуисио", "in my judgement", "миний бодлоор"],
      ["aportar", "апортар", "to contribute, provide", "оруулах, өгөх"],
    ],
    [
      ["Tanto el artículo como la conferencia coinciden en el diagnóstico.", "танто эль артикуло комо ла конфэрэнсиа коинсидэн эн эль диагностико", "Нийтлэл, лекц хоёулаа оношлолоор санал нийлж байна."],
      ["Mientras el informe es optimista, la entrevista matiza sus conclusiones.", "миэнтрас эль информэ эс оптимиста, ла энтрэвиста матиса сус конклусионэс", "Тайлан өөдрөг байхад ярилцлага дүгнэлтийг нь нарийвчилж байна."],
      ["A mi juicio, faltan datos sobre las zonas rurales.", "а ми хуисио, фальтан датос собрэ лас сонас руралэс", "Миний бодлоор хөдөө орон нутгийн өгөгдөл дутуу байна."],
    ],
    [
      ["A good synthesis is organised by…", "Сайн нэгтгэл… -ээр цэгцлэгддэг", ["ideas", "source, one after another", "length", "date of publication"], 0],
      ["Matizar means…", "Matizar гэдэг нь…", ["to qualify or nuance", "to paint", "to kill", "to agree completely"], 0],
      ["“A mi juicio” introduces…", "«A mi juicio» нь… -г эхлүүлнэ", ["your own view", "a quotation", "a source", "a statistic"], 0],
      ["Every idea in a synthesis should be…", "Нэгтгэлийн санаа бүр…", ["attributed to its source", "invented", "repeated twice", "in the passive"], 0],
    ],
  ),
  L(
    "sc2-revision-de-textos",
    ["Revising your own writing", "Өөрийн бичвэрийг засах"],
    ["From correct to excellent: a paragraph rewritten.", "Зөвөөс гайхалтай руу: дахин бичсэн догол мөр."],
    23,
    [
      T(
        "Before and after",
        "Өмнө ба дараа",
        "Draft (correct, but B2-like):\n«El turismo es muy importante para Mongolia. Hay muchos turistas que vienen en verano. Esto es bueno para la economía pero también es malo para la naturaleza porque hay mucha basura.»\n\nRevision (C2):\n«El turismo se ha convertido en un pilar de la economía mongola, aunque su marcada estacionalidad —concentrada en los meses de verano— somete a ecosistemas frágiles a una presión que la gestión de residuos aún no logra absorber.»\n\nWhat changed: precise vocabulary (pilar, estacionalidad, residuos instead of basura in a formal text), one complex sentence instead of three simple ones, concession with aunque, an inciso between rayas, a nominal style, and no repetition of muy, mucho, bueno, malo.\n\nChecklist: ¿Repito palabras? ¿Hay verbos vacíos (hacer, tener, haber)? ¿Puedo precisar los adjetivos? ¿Están bien los conectores?",
        "Ноорог (зөв, гэхдээ B2 маягийн):\n«El turismo es muy importante para Mongolia. Hay muchos turistas que vienen en verano. Esto es bueno para la economía pero también es malo para la naturaleza porque hay mucha basura.»\n\nЗасвар (C2):\n«El turismo se ha convertido en un pilar de la economía mongola, aunque su marcada estacionalidad —concentrada en los meses de verano— somete a ecosistemas frágiles a una presión que la gestión de residuos aún no logra absorber.»\n(Аялал жуулчлал Монголын эдийн засгийн тулгуур болсон боловч зуны саруудад төвлөрсөн тод улирлын шинж нь хог хаягдлын менежментийн одоо ч даван туулж чадахгүй байгаа дарамтыг эмзэг экосистемд учруулж байна.)\n\nЮу өөрчлөгдсөн: нарийн үг (pilar, estacionalidad, албан бичигт basura-гийн оронд residuos), гурван энгийн өгүүлбэрийн оронд нэг нийлмэл, aunque-тэй буулт, зураасан доторх тайлбар, нэрлэмжит хэв, muy, mucho, bueno, malo-гийн давталтгүй.\n\nШалгах жагсаалт: ¿Repito palabras? (Үг давтаж байна уу?) ¿Hay verbos vacíos (hacer, tener, haber)? ¿Puedo precisar los adjetivos? ¿Están bien los conectores?",
      ),
    ],
    [
      ["el borrador", "эль боррадор", "draft", "ноорог"],
      ["la estacionalidad", "ла эстасионалидад", "seasonality", "улирлын шинж"],
      ["los residuos", "лос рэсидуос", "waste (formal)", "хог хаягдал (албан)"],
      ["el pilar", "эль пилар", "pillar", "тулгуур"],
      ["someter a", "сомэтэр а", "to subject to", "… -д өртүүлэх"],
      ["precisar", "прэсисар", "to make precise", "нарийвчлах"],
    ],
    [
      ["Revisa el borrador antes de entregarlo.", "рэвиса эль боррадор антэс дэ энтрэгарло", "Ноорогоо өгөхөөсөө өмнө шалга."],
      ["La estacionalidad del turismo es un problema.", "ла эстасионалидад дэль туризмо эс ун проблэма", "Аялал жуулчлалын улирлын шинж асуудал болдог."],
      ["Intenta precisar los adjetivos.", "интэнта прэсисар лос адхэтивос", "Тэмдэг нэрээ нарийвчлахыг хичээ."],
    ],
    [
      ["In a formal text, a better word than basura is…", "Албан бичигт basura-гаас илүү үг…", ["residuos", "cosas", "porquería", "mugre"], 0],
      ["Verbos vacíos are…", "Verbos vacíos бол…", ["general verbs like hacer or tener that could be more precise", "verbs with no subject", "irregular verbs", "passive verbs"], 0],
      ["Estacionalidad means…", "Estacionalidad гэдэг нь…", ["seasonality", "a station", "stability", "a statistic"], 0],
      ["The C2 revision replaced three simple sentences with…", "C2 засвар гурван энгийн өгүүлбэрийг… -ээр орлуулсан", ["one complex sentence", "a list", "a question", "a quotation"], 0],
    ],
  ),
  L(
    "sc2-final-test",
    ["C2 final test", "C2 эцсийн шалгалт"],
    ["Twelve questions across the whole level.", "Бүх түвшнийг хамарсан арван хоёр асуулт."],
    20,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This test covers the history of the language, precision grammar, Golden Age and modern literature, rhetoric, journalism, legal Spanish, variation and translation. Aim for 9 out of 12 or more. Review any module where you miss a question.",
        "Энэ шалгалт хэлний түүх, нарийвчилсан дүрэм, Алтан зууны болон орчин үеийн уран зохиол, уран илтгэл, сэтгүүл зүй, хуулийн испани хэл, хэлний хувилбар, орчуулгыг хамарна. 12-оос 9 буюу түүнээс дээш оноо авахыг зорь. Алдсан асуултынхаа модулийг давт.",
      ),
    ],
    [
      ["el dominio", "эль доминио", "mastery", "эзэмшил"],
      ["la maestría", "ла маэстриа", "mastery, skill", "ур чадвар"],
      ["culminar", "кульминар", "to culminate", "оргилд хүрэх"],
      ["el recorrido", "эль рэкорридо", "journey, path", "аялал, зам"],
      ["la constancia", "ла констансиа", "perseverance", "тууштай байдал"],
      ["el logro", "эль логро", "achievement", "амжилт"],
    ],
    [
      ["Este examen culmina un largo recorrido.", "эстэ эксамэн кульмина ун ларго рэкорридо", "Энэ шалгалт урт замын оргил."],
      ["Alcanzar el C2 es un gran logro.", "альсансар эль сэ дос эс ун гран логро", "C2-т хүрэх бол том амжилт."],
      ["La constancia es la clave del dominio.", "ла констансиа эс ла клявэ дэль доминио", "Тууштай байдал бол эзэмшлийн түлхүүр."],
    ],
    [
      ["Latin filium became…", "Латин filium нь… болсон", ["hijo", "filio", "fijo", "hilo"], 0],
      ["The RAE was founded in…", "RAE… онд байгуулагдсан", ["1713", "1492", "1605", "1898"], 0],
      ["“Se me olvidaron las llaves” expresses…", "«Se me olvidaron las llaves» нь… -г илэрхийлнэ", ["an accidental action", "a deliberate action", "a passive with agent", "a command"], 0],
      ["Which is correct?", "Аль нь зөв бэ?", ["Estoy seguro de que vendrá.", "Pienso de que vendrá.", "Habían muchas personas.", "Hubieron problemas."], 0],
      ["The Lazarillo is the first…", "«Ласарильо» бол анхны…", ["picaresque novel", "sonnet in Spanish", "Spanish dictionary", "modern play"], 0],
      ["“Hombres necios que acusáis…” was written by…", "«Hombres necios que acusáis…»-г… бичсэн", ["Sor Juana Inés de la Cruz", "Quevedo", "Lorca", "Bécquer"], 0],
      ["Modernismo was led by…", "Модернизмыг… тэргүүлсэн", ["Rubén Darío", "Unamuno", "Cervantes", "Borges"], 0],
      ["“Un silencio atronador” is…", "«Un silencio atronador» бол…", ["an oxymoron", "a litotes", "a metonymy", "a chiasmus"], 0],
      ["The inverted pyramid puts first…", "Урвуу пирамид эхэнд нь…", ["the most important facts", "the background", "opinion", "the author's name"], 0],
      ["In a civil case, el demandado is…", "Иргэний хэрэгт el demandado бол…", ["the defendant", "the judge", "the claimant", "the lawyer"], 0],
      ["Guaraní is official in…", "Гуарани… -д албан ёсны", ["Paraguay", "Peru", "Mexico", "Chile"], 0],
      ["“Тэр ирсэн гэнэ” in Spanish is best…", "«Тэр ирсэн гэнэ»-гийн хамгийн сайн испани орчуулга…", ["Dicen que ha venido.", "Él viene ahora.", "Él vendrá.", "¿Viene él?"], 0],
    ],
  ),
  L(
    "sc2-mas-alla-del-c2",
    ["Beyond C2", "C2-оос цааш"],
    ["Teaching, translating and a lifetime with Spanish.", "Багшлах, орчуулах, насан турш испани хэлтэй байх."],
    12,
    [
      T(
        "Where to go next",
        "Дараа нь хаашаа",
        "C2 is the highest level of the Common European Framework. After it, people show their Spanish through work:\n• Teaching Spanish as a foreign language (ELE, español como lengua extranjera) — university masters and Instituto Cervantes training courses.\n• Translation and interpreting — a degree or master's, specialisation (legal, medical, audiovisual), and sworn translation (traducción jurada) in Spain.\n• Becoming a DELE examiner after training.\n• Literature and research — reading in the original and comparing Spanish and Mongolian traditions.\n\nKeep your Spanish alive: one novel a month from a different country, podcasts and radio from Spain and Latin America, writing every week, and translating something Mongolian into Spanish — very few people in the world can.",
        "C2 бол Европын нийтлэг хүрээний хамгийн дээд түвшин. Үүний дараа хүмүүс испани хэлээ ажлаар харуулдаг:\n• Испани хэлийг гадаад хэл болгон заах (ELE, español como lengua extranjera) — их сургуулийн магистр, Instituto Cervantes-ийн сургалт.\n• Бичгийн болон аман орчуулга — бакалавр эсвэл магистр, мэргэшил (хууль, анагаах, аудиовизуал), Испанид тангараг өргөсөн орчуулга (traducción jurada).\n• Сургалтад хамрагдаад DELE шалгагч болох.\n• Уран зохиол, судалгаа — эх хэлээр нь уншиж, испани, монгол уламжлалыг харьцуулах.\n\nИспани хэлээ амьд байлга: сард өөр орны нэг роман, Испани, Латин Америкийн подкаст, радио, долоо хоног бүр бичих, монгол зүйлийг испани хэлэнд орчуулах — дэлхийд үүнийг чаддаг хүн цөөхөн.",
      ),
      N("¡Enhorabuena! You have finished the Spanish course from A1 to C2. Se hace camino al andar.", "¡Enhorabuena! Та испани хэлний A1-ээс C2 хүртэлх сургалтыг дуусгалаа. Алхаж байж зам бий болдог."),
    ],
    [
      ["ELE", "элэ", "Spanish as a foreign language", "испани хэлийг гадаад хэл болгон"],
      ["la traducción jurada", "ла традуксион хурада", "sworn translation", "тангараг өргөсөн орчуулга"],
      ["el intérprete", "эль интэрпрэтэ", "interpreter", "аман орчуулагч"],
      ["audiovisual", "аудиовисуаль", "audiovisual", "аудиовизуал"],
      ["la formación", "ла формасион", "training", "сургалт"],
      ["mantener", "мантэнэр", "to maintain, keep", "хадгалах"],
    ],
    [
      ["Quiero ser profesora de ELE en Ulán Bator.", "киэро сэр профэсора дэ элэ эн улан батор", "Улаанбаатарт испани хэлний багш болмоор байна."],
      ["Para la traducción jurada hace falta una acreditación oficial.", "пара ла традуксион хурада асэ фальта уна акрэдитасион офисиаль", "Тангараг өргөсөн орчуулгад албан ёсны магадлан итгэмжлэл хэрэгтэй."],
      ["Leer cada mes ayuda a mantener el nivel.", "лээр када мэс аюда а мантэнэр эль нивэль", "Сар бүр унших нь түвшингээ хадгалахад тусалдаг."],
    ],
    [
      ["C2 in the Common European Framework is…", "Европын нийтлэг хүрээнд C2 бол…", ["the highest level", "an intermediate level", "a beginner level", "a teaching diploma"], 0],
      ["ELE stands for…", "ELE гэдэг нь…", ["español como lengua extranjera", "español de los Estados Unidos", "escuela de lenguas europeas", "examen de lengua española"], 0],
      ["Traducción jurada is…", "Traducción jurada бол…", ["sworn (official) translation", "a translated oath", "literary translation", "machine translation"], 0],
      ["A good habit to keep your level is…", "Түвшингээ хадгалах сайн дадал…", ["reading a novel each month", "stopping all practice", "only using a dictionary", "speaking only Mongolian"], 0],
    ],
  ),
];

export const spanishC2Part5: Module[] = [
  mod(9, "traduccion", bi("Translation", "Орчуулга"), bi("Spanish into Mongolian, Mongolian into Spanish, literary translation, dubbing and subtitling, and humour.", "Испаниас монгол руу, монголоос испани руу, уран зохиолын орчуулга, дуу оруулга ба хадмал, хошигнол."), m9),
  mod(10, "repaso-y-evaluacion", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("The DELE C2, synthesising sources, revising your writing, the final test and life beyond C2.", "DELE C2, эх сурвалж нэгтгэх, бичвэрээ засах, эцсийн шалгалт, C2-оос цаашх амьдрал."), m10),
];
