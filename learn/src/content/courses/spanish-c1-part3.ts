import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Advanced C1, modules 2–3, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 2: Advanced grammar ───────────── */

const m2 = [
  L(
    "sc1-indicativo-o-subjuntivo",
    ["Indicative or subjunctive? The hard cases", "Indicativo уу, subjuntivo уу? Хэцүү тохиолдлууд"],
    ["Opinion verbs, negation, el hecho de que and a sentence that starts with que.", "Үзэл бодлын үйл үг, үгүйсгэл, el hecho de que, que-ээр эхэлсэн өгүүлбэр."],
    24,
    [
      T(
        "Opinion and perception",
        "Үзэл бодол ба мэдрэмж",
        "Verbs of opinion and perception take the indicative when affirmative and the subjunctive when negated:\n• Creo que tiene razón. → No creo que tenga razón.\n• Me parece que es caro. → No me parece que sea caro.\n• Veo que estás cansado. → No veo que estés cansado.\n\nBut a negative question that expects “yes” keeps the indicative: ¿No crees que tiene razón? (= I think he is right, don't you?).\n\nNo negar / no dudar: “No niego que es verdad” (I accept it as a fact) and “No niego que sea verdad” (I do not rule it out) are both possible — the mood shows how sure you are.",
        "Үзэл бодол, мэдрэмжийн үйл үг батлах хэлбэрт indicativo, үгүйсгэх хэлбэрт subjuntivo авна:\n• Creo que tiene razón. → No creo que tenga razón.\n• Me parece que es caro. → No me parece que sea caro.\n• Veo que estás cansado. → No veo que estés cansado.\n\nГэхдээ «тийм» гэсэн хариулт хүлээсэн үгүйсгэх асуулт indicativo-г хадгална: ¿No crees que tiene razón? (= Тэр зөв гэж бодож байна, чи тэгж бодохгүй байна уу?).\n\nNo negar / no dudar: «No niego que es verdad» (баримт гэж хүлээн зөвшөөрнө), «No niego que sea verdad» (үгүйсгэхгүй) хоёулаа боломжтой — хэр итгэлтэй байгааг хэлбэр нь харуулна.",
      ),
      T(
        "El hecho de que and initial que",
        "El hecho de que ба эхний que",
        "El hecho de que usually takes the subjunctive, because the fact is presented as something to comment on, not as new information: El hecho de que no haya llamado me preocupa.\n\nA clause starting with que used as the subject also takes the subjunctive: Que no venga no me sorprende (That he isn't coming doesn't surprise me). Compare: No me sorprende que no venga.",
        "El hecho de que ихэвчлэн subjuntivo авдаг, учир нь баримтыг шинэ мэдээлэл биш, харин тайлбар хийх зүйл болгон танилцуулдаг: El hecho de que no haya llamado me preocupa (Түүний утасдаагүй нь намайг санаа зовоож байна).\n\nЭзэн болж буй que-ээр эхэлсэн өгүүлбэр ч subjuntivo авна: Que no venga no me sorprende (Түүний ирэхгүй байгаа нь намайг гайхшруулахгүй). Харьцуул: No me sorprende que no venga.",
      ),
      N("Mongolian marks certainty with particles (байх, биз, л дээ); Spanish often marks it with the mood of the verb.", "Монгол хэл итгэлийн түвшинг сул үгээр (байх, биз, л дээ) илэрхийлдэг; испани хэл ихэвчлэн үйл үгийн хэлбэрээр илэрхийлдэг."),
    ],
    [
      ["el modo", "эль модо", "mood (grammar)", "хэлбэр (дүрэм)"],
      ["el indicativo", "эль индикативо", "indicative", "мэдэгдэх хэлбэр"],
      ["el subjuntivo", "эль субхунтиво", "subjunctive", "хүсэх, таамаглах хэлбэр"],
      ["negar", "нэгар", "to deny", "үгүйсгэх"],
      ["el hecho de que", "эль эчо дэ кэ", "the fact that", "… гэсэн баримт"],
      ["sorprender", "сорпрэндэр", "to surprise", "гайхшруулах"],
    ],
    [
      ["No creo que el proyecto termine a tiempo.", "но крэо кэ эль проекто тэрминэ а тиэмпо", "Төсөл цагтаа дуусна гэж би бодохгүй байна."],
      ["El hecho de que estudies dos idiomas es admirable.", "эль эчо дэ кэ эстудиэс дос идиомас эс адмираблэ", "Чи хоёр хэл сурч байгаа нь бахдалтай."],
      ["Que llueva en el desierto de Gobi no es tan raro.", "кэ льюэва эн эль дэсиэрто дэ гоби но эс тан раро", "Говьд бороо орох нь тийм ч ховор биш."],
    ],
    [
      ["No creo que ___ (ser) verdad.", "No creo que ___ (ser) verdad.", ["sea", "es", "será", "era"], 0],
      ["¿No crees que ___ razón? (you expect “yes”)", "¿No crees que ___ razón? («тийм» гэсэн хариулт хүлээж байна)", ["tiene", "tenga", "tuviera", "tenido"], 0],
      ["El hecho de que no ___ (llamar) me preocupa.", "El hecho de que no ___ (llamar) me preocupa.", ["haya llamado", "ha llamado", "llamará", "llamaba"], 0],
      ["“Que no venga no me sorprende” uses the subjunctive because…", "«Que no venga no me sorprende» subjuntivo авсан шалтгаан…", ["the que clause is the subject", "it is past tense", "it is a question", "venir is irregular"], 0],
    ],
  ),
  L(
    "sc1-concesivas",
    ["Concession: aunque, por mucho que, si bien", "Буулт: aunque, por mucho que, si bien"],
    ["Even though, even if, however much.", "Хэдийгээр, байсан ч, хичнээн ч."],
    23,
    [
      T(
        "Aunque with two moods",
        "Хоёр хэлбэртэй aunque",
        "• Aunque + indicative: a real fact that does not change the result. Aunque llueve, salimos (It is raining, but we are going out).\n• Aunque + present subjunctive: a possibility, or a fact you treat as irrelevant. Aunque llueva, saldremos (Even if it rains… / Even though it may rain…).\n• Aunque + imperfect subjunctive: unlikely or unreal. Aunque tuviera dinero, no compraría ese coche.\n\nOther concessive connectors:\n• a pesar de que + ind./subj. — like aunque, more formal.\n• por mucho que / por más que + subjunctive — however much: Por mucho que insistas, no voy a cambiar de opinión.\n• si bien + indicative — formal “although”: Si bien el plan es caro, es necesario.\n• aun cuando + subjunctive — even if (formal).",
        "• Aunque + indicativo: үр дүнг өөрчлөхгүй бодит баримт. Aunque llueve, salimos (Бороо орж байгаа ч бид гарна).\n• Aunque + subjuntivo (одоо цаг): боломж, эсвэл ач холбогдолгүй гэж үзсэн баримт. Aunque llueva, saldremos (Бороо орсон ч гэсэн гарна).\n• Aunque + imperfecto de subjuntivo: магадлал багатай эсвэл бодит бус. Aunque tuviera dinero, no compraría ese coche (Мөнгөтэй байсан ч тэр машиныг авахгүй).\n\nБусад буулт илэрхийлэх холбоос:\n• a pesar de que + ind./subj. — aunque-тэй адил, илүү албан.\n• por mucho que / por más que + subjuntivo — хичнээн ч: Por mucho que insistas, no voy a cambiar de opinión.\n• si bien + indicativo — албан «хэдийгээр»: Si bien el plan es caro, es necesario.\n• aun cuando + subjuntivo — байсан ч гэсэн (албан).",
      ),
    ],
    [
      ["aunque", "аункэ", "although, even if", "хэдийгээр, байсан ч"],
      ["a pesar de que", "а пэсар дэ кэ", "despite the fact that", "… боловч"],
      ["por mucho que", "пор мучо кэ", "however much", "хичнээн ч"],
      ["si bien", "си биэн", "although (formal)", "хэдийгээр (албан)"],
      ["insistir", "инсистир", "to insist", "шаардах, зүтгэх"],
      ["la concesión", "ла консэсион", "concession", "буулт"],
    ],
    [
      ["Aunque hace frío, los niños juegan fuera.", "аункэ асэ фрио, лос ниньос хуэган фуэра", "Хүйтэн байгаа ч хүүхдүүд гадаа тоглож байна."],
      ["Por más que lo intento, no me sale bien.", "пор мас кэ ло интэнто, но мэ салэ биэн", "Хичнээн оролдсон ч сайн болохгүй байна."],
      ["Si bien el viaje fue largo, mereció la pena.", "си биэн эль виахэ фуэ ларго, мэрэсио ла пэна", "Аялал урт байсан ч үнэ цэнэтэй байлаа."],
    ],
    [
      ["Even if it rains tomorrow, we will go: “Aunque ___ mañana…”", "Маргааш бороо орсон ч явна: «Aunque ___ mañana…»", ["llueva", "llueve", "llovió", "lloverá"], 0],
      ["Por mucho que is followed by…", "Por mucho que-ийн дараа…", ["the subjunctive", "the indicative only", "an infinitive", "a noun only"], 0],
      ["Si bien is usually followed by…", "Si bien-ий дараа ихэвчлэн…", ["the indicative", "the subjunctive", "the imperative", "a gerund"], 0],
      ["“Aunque tuviera dinero, no lo compraría” describes…", "«Aunque tuviera dinero, no lo compraría» нь… -ыг илэрхийлнэ", ["an unreal situation", "a past fact", "a command", "a habit"], 0],
    ],
  ),
  L(
    "sc1-condicionales-complejas",
    ["Complex conditions", "Нийлмэл нөхцөл"],
    ["De + infinitive, como + subjunctive, mixed conditionals and a no ser que.", "De + infinitivo, como + subjuntivo, холимог нөхцөл ба a no ser que."],
    24,
    [
      T(
        "Beyond si",
        "Si-ээс цааш",
        "• Mixed conditionals: a past condition with a present result. Si hubiera estudiado medicina, ahora sería médico.\n• De + infinitive replaces si in a compact, slightly formal way: De haberlo sabido, te habría llamado (= Si lo hubiera sabido…). De seguir así, perderemos (= Si seguimos así…).\n• Como + subjunctive at the start of a sentence is a threat or warning: Como no estudies, vas a suspender.\n• a no ser que / a menos que + subjunctive — unless: Iremos a la playa, a no ser que llueva.\n• siempre que / siempre y cuando + subjunctive — provided that: Te lo presto siempre que me lo devuelvas.\n• en caso de que + subjunctive — in case: En caso de que haya problemas, llámame.\n• con que + subjunctive — as long as / all it takes is: Con que me avises, basta.",
        "• Холимог нөхцөл: өнгөрсөн нөхцөл, одоогийн үр дүн. Si hubiera estudiado medicina, ahora sería médico (Анагаах ухаан сурсан бол одоо эмч байх байсан).\n• De + infinitivo нь si-г товч, бага зэрэг албан байдлаар орлоно: De haberlo sabido, te habría llamado (= Si lo hubiera sabido…). De seguir así, perderemos (= Si seguimos así…).\n• Өгүүлбэрийн эхэнд como + subjuntivo нь сүрдүүлэг, сануулга: Como no estudies, vas a suspender (Хэрэв хичээлээ хийхгүй бол уначихна шүү).\n• a no ser que / a menos que + subjuntivo — … -аас бусад тохиолдолд: Iremos a la playa, a no ser que llueva.\n• siempre que / siempre y cuando + subjuntivo — … нөхцөлтэйгээр: Te lo presto siempre que me lo devuelvas.\n• en caso de que + subjuntivo — … тохиолдолд: En caso de que haya problemas, llámame.\n• con que + subjuntivo — зөвхөн … л бол хангалттай: Con que me avises, basta.",
      ),
    ],
    [
      ["la condición", "ла кондисион", "condition", "нөхцөл"],
      ["a no ser que", "а но сэр кэ", "unless", "… -аас бусад тохиолдолд"],
      ["siempre y cuando", "сиэмпрэ и куандо", "provided that", "… нөхцөлтэйгээр"],
      ["en caso de que", "эн касо дэ кэ", "in case", "… тохиолдолд"],
      ["suspender", "суспэндэр", "to fail (an exam)", "(шалгалтад) унах"],
      ["avisar", "ависар", "to let know, warn", "мэдэгдэх"],
    ],
    [
      ["De haber salido antes, no habríamos perdido el tren.", "дэ абэр салидо антэс, но абриамос пэрдидо эль трэн", "Эрт гарсан бол галт тэргэнээс хоцрохгүй байсан."],
      ["Como vuelvas a llegar tarde, hablaré con el director.", "комо вуэльвас а льегар тардэ, абларэ кон эль дирэктор", "Дахиад хоцорвол захиралтай ярина шүү."],
      ["Puedes usar mi coche siempre que tengas cuidado.", "пуэдэс усар ми коче сиэмпрэ кэ тэнгас куидадо", "Болгоомжтой байх нөхцөлтэйгээр миний машиныг хэрэглэж болно."],
    ],
    [
      ["“De haberlo sabido…” means…", "«De haberlo sabido…» гэдэг нь…", ["If I had known it…", "Because I know it…", "Although I knew it…", "When I know it…"], 0],
      ["Como + subjunctive at the start of a sentence usually expresses…", "Өгүүлбэрийн эхэнд como + subjuntivo ихэвчлэн… -ыг илэрхийлнэ", ["a threat or warning", "a comparison", "a reason", "a time"], 0],
      ["Si hubiera estudiado medicina, ahora ___ médico.", "Si hubiera estudiado medicina, ahora ___ médico.", ["sería", "habría sido", "soy", "fuera"], 0],
      ["A no ser que means…", "A no ser que гэдэг нь…", ["unless", "because", "so that", "as soon as"], 0],
    ],
  ),
  L(
    "sc1-relativas-avanzadas",
    ["Advanced relative clauses", "Ахисан шатны харьяа өгүүлбэр"],
    ["El cual, cuyo, lo que and prepositions before que.", "El cual, cuyo, lo que ба que-гийн өмнөх угтвар."],
    23,
    [
      T(
        "Formal relatives",
        "Албан харьцангуй төлөөний үг",
        "• Preposition + article + que: la empresa en la que trabajo, el amigo con el que viajé. Without the article (la empresa en que trabajo) is also correct and common in writing.\n• el cual / la cual / los cuales / las cuales: more formal, preferred after long or compound prepositions: el edificio delante del cual nos vimos; las razones por las cuales dimitió.\n• quien / quienes: only for people: la persona a quien llamé.\n• cuyo / cuya / cuyos / cuyas = whose. It agrees with the thing possessed, not the owner: el escritor cuya novela leí; la ciudad cuyos habitantes…\n• lo que / lo cual refer to a whole idea: Llegó tarde, lo cual (lo que) molestó a todos.\n\nIn speech, “que su” instead of cuyo (el chico que su padre es médico) is heard but is considered incorrect in formal Spanish.",
        "• Угтвар + тодорхойлох гишүүн + que: la empresa en la que trabajo (миний ажилладаг компани), el amigo con el que viajé. Тодорхойлох гишүүнгүй хэлбэр (la empresa en que trabajo) ч зөв бөгөөд бичгийн хэлэнд түгээмэл.\n• el cual / la cual / los cuales / las cuales: илүү албан, урт эсвэл нийлмэл угтварын дараа илүүд үзнэ: el edificio delante del cual nos vimos; las razones por las cuales dimitió.\n• quien / quienes: зөвхөн хүнд: la persona a quien llamé.\n• cuyo / cuya / cuyos / cuyas = хэний. Эзэмшигчтэй биш, эзэмшигдэж буй зүйлтэйгээ тохирно: el escritor cuya novela leí; la ciudad cuyos habitantes…\n• lo que / lo cual нь бүхэл санааг заана: Llegó tarde, lo cual (lo que) molestó a todos.\n\nЯриан дахь cuyo-гийн оронд «que su» (el chico que su padre es médico) сонсогддог ч албан испани хэлэнд буруу гэж үздэг.",
      ),
    ],
    [
      ["cuyo", "куё", "whose", "хэний"],
      ["el cual", "эль куаль", "which, who (formal)", "аль, хэн (албан)"],
      ["lo cual", "ло куаль", "which (whole idea)", "энэ нь (бүхэл санаа)"],
      ["dimitir", "димитир", "to resign", "огцрох"],
      ["el habitante", "эль абитантэ", "inhabitant", "оршин суугч"],
      ["molestar", "молэстар", "to bother", "төвөг удах"],
    ],
    [
      ["Es una ciudad cuyas calles conozco muy bien.", "эс уна сиудад куяс кальес коноско муй биэн", "Энэ бол гудамжийг нь би маш сайн мэддэг хот."],
      ["Estas son las razones por las cuales rechazamos la oferta.", "эстас сон лас разонэс пор лас куалэс рэчасамос ла офэрта", "Бид саналаас татгалзсан шалтгаан нь эдгээр."],
      ["No respondió a mi correo, lo cual me pareció raro.", "но рэспондио а ми корэо, ло куаль мэ парэсио раро", "Тэр миний захидалд хариулаагүй, энэ надад сонин санагдсан."],
    ],
    [
      ["El escritor ___ novela leí es mexicano.", "El escritor ___ novela leí es mexicano.", ["cuya", "cuyo", "que su", "quien"], 0],
      ["Cuyo agrees with…", "Cuyo… -тай тохирно", ["the thing possessed", "the owner", "the verb", "the subject of the sentence"], 0],
      ["Llegó tarde, ___ molestó a todos.", "Llegó tarde, ___ molestó a todos.", ["lo cual", "el cual", "cuyo", "quien"], 0],
      ["Quien can refer to…", "Quien нь… -г заана", ["people only", "things only", "ideas only", "places only"], 0],
    ],
  ),
  L(
    "sc1-perifrasis-y-concordancia",
    ["Verbal periphrases and sequence of tenses", "Үйл үгийн нийлмэл хэллэг ба цагийн зохицол"],
    ["Llevar + gerund, acabar de, volver a — and what happens to the subjunctive after a past verb.", "Llevar + gerundio, acabar de, volver a — өнгөрсөн цагийн дараах subjuntivo."],
    23,
    [
      T(
        "Aspect periphrases",
        "Үйлийн байдлын хэллэг",
        "• llevar + time + gerund — duration up to now: Llevo tres años estudiando español.\n• venir + gerund — gradual repetition: Vengo diciéndolo desde hace meses.\n• acabar de + infinitive — just did: Acabo de llegar.\n• dejar de + infinitive — stop: Dejó de fumar.\n• volver a + infinitive — again: Volvió a llamar.\n• ponerse a + infinitive — suddenly start: Se puso a llorar.\n• estar a punto de + infinitive — be about to: Estaba a punto de salir.\n• llegar a + infinitive — manage to, go as far as: Llegó a ser ministra.",
        "• llevar + хугацаа + gerundio — одоог хүртэлх үргэлжлэх хугацаа: Llevo tres años estudiando español (Би испани хэл гурван жил сурч байна).\n• venir + gerundio — аажмаар давтагдах: Vengo diciéndolo desde hace meses (Хэдэн сарын турш хэлсээр ирсэн).\n• acabar de + infinitivo — саяхан хийсэн: Acabo de llegar.\n• dejar de + infinitivo — болих: Dejó de fumar.\n• volver a + infinitivo — дахин: Volvió a llamar.\n• ponerse a + infinitivo — гэнэт эхлэх: Se puso a llorar.\n• estar a punto de + infinitivo — … гэж байх: Estaba a punto de salir.\n• llegar a + infinitivo — … хүртэл хүрэх: Llegó a ser ministra (Сайд хүртэл болсон).",
      ),
      T(
        "Sequence of tenses",
        "Цагийн зохицол",
        "When the main verb is in a past tense, the subjunctive usually moves to the imperfect subjunctive:\n• Me pide que venga. → Me pidió que viniera.\n• Quiero que lo hagas. → Quería que lo hicieras.\n\nIf the request is still valid now, the present subjunctive is possible: Me pidió que lo llame mañana (the call is still in the future).",
        "Гол үйл үг өнгөрсөн цагт байвал subjuntivo ихэвчлэн imperfecto de subjuntivo болно:\n• Me pide que venga. → Me pidió que viniera.\n• Quiero que lo hagas. → Quería que lo hicieras.\n\nХүсэлт одоо ч хүчинтэй бол одоо цагийн subjuntivo боломжтой: Me pidió que lo llame mañana (утасдах нь ирээдүйд хэвээр).",
      ),
    ],
    [
      ["la perífrasis", "ла пэрифрасис", "periphrasis", "нийлмэл хэллэг"],
      ["el gerundio", "эль хэрундио", "gerund", "үйлийн нэр (-ndo)"],
      ["a punto de", "а пунто дэ", "about to", "… гэж байх"],
      ["dejar de", "дэхар дэ", "to stop (doing)", "болих"],
      ["volver a", "вольвэр а", "to do again", "дахин хийх"],
      ["la concordancia", "ла конкордансиа", "agreement, sequence", "зохицол"],
    ],
    [
      ["Llevo dos horas esperando el autobús.", "льево дос орас эспэрандо эль аутобус", "Автобусыг хоёр цаг хүлээж байна."],
      ["El profesor nos pidió que leyéramos el capítulo.", "эль профэсор нос пидио кэ лэеэрамос эль капитуло", "Багш биднийг бүлгийг уншихыг хүссэн."],
      ["Estábamos a punto de cenar cuando sonó el teléfono.", "эстабамос а пунто дэ сэнар куандо соно эль тэлэфоно", "Бид оройн хоол идэх гэж байтал утас дуугарсан."],
    ],
    [
      ["“I have been studying Spanish for three years.”", "«Би испани хэл гурван жил сурч байна.»", ["Llevo tres años estudiando español.", "Acabo tres años de español.", "Vuelvo a estudiar tres años.", "Dejo tres años estudiando."], 0],
      ["Me pidió que ___ (venir).", "Me pidió que ___ (venir).", ["viniera", "venga", "vino", "vendría"], 0],
      ["Volver a + infinitive means…", "Volver a + infinitivo гэдэг нь…", ["to do again", "to return home", "to stop", "to begin"], 0],
      ["Se puso a llorar means…", "Se puso a llorar гэдэг нь…", ["she suddenly started crying", "she stopped crying", "she cried again", "she was about to cry"], 0],
    ],
  ),
];

/* ───────────── Module 3: Academic and professional Spanish ───────────── */

const m3 = [
  L(
    "sc1-marcadores-discursivos",
    ["Discourse markers", "Ярианы холбоос"],
    ["No obstante, por consiguiente, cabe destacar and friends.", "No obstante, por consiguiente, cabe destacar гэх мэт."],
    22,
    [
      T(
        "Organising a text",
        "Бичвэрийг цэгцлэх",
        "C1 writing is judged on how clearly ideas are connected:\n• Adding: además, asimismo, por otra parte, cabe añadir que.\n• Contrasting: sin embargo, no obstante, en cambio, ahora bien, por el contrario.\n• Cause: puesto que, dado que, ya que, a raíz de.\n• Consequence: por lo tanto, por consiguiente, de ahí que (+ subjunctive), así pues.\n• Reformulating: es decir, o sea, dicho de otro modo, en otras palabras.\n• Highlighting: cabe destacar que, conviene subrayar que, sobre todo.\n• Concluding: en definitiva, en conclusión, en resumen, a modo de conclusión.\n\nDe ahí que always takes the subjunctive: Los precios subieron; de ahí que las ventas bajaran.",
        "C1 бичвэрийг санаагаа хэр тодорхой холбосноор үнэлдэг:\n• Нэмэх: además, asimismo, por otra parte, cabe añadir que.\n• Эсрэгцүүлэх: sin embargo, no obstante, en cambio, ahora bien, por el contrario.\n• Шалтгаан: puesto que, dado que, ya que, a raíz de.\n• Үр дагавар: por lo tanto, por consiguiente, de ahí que (+ subjuntivo), así pues.\n• Дахин томьёолох: es decir, o sea, dicho de otro modo, en otras palabras.\n• Онцлох: cabe destacar que, conviene subrayar que, sobre todo.\n• Дүгнэх: en definitiva, en conclusión, en resumen, a modo de conclusión.\n\nDe ahí que үргэлж subjuntivo авна: Los precios subieron; de ahí que las ventas bajaran (Үнэ өссөн; тиймээс борлуулалт буурсан).",
      ),
    ],
    [
      ["no obstante", "но обстантэ", "nevertheless", "гэсэн хэдий ч"],
      ["por consiguiente", "пор консигиэнтэ", "consequently", "үүний үр дүнд"],
      ["asimismo", "асимисмо", "likewise, also", "мөн адил"],
      ["dado que", "дадо кэ", "given that", "… учраас"],
      ["de ahí que", "дэ аи кэ", "hence", "тиймээс"],
      ["en definitiva", "эн дэфинитива", "in short, ultimately", "эцсийн дүндээ"],
    ],
    [
      ["El plan es ambicioso; no obstante, es viable.", "эль план эс амбисиосо; но обстантэ, эс виаблэ", "Төлөвлөгөө өндөр зорилготой; гэсэн хэдий ч хэрэгжих боломжтой."],
      ["Dado que el plazo termina hoy, debemos decidir ya.", "дадо кэ эль ласо тэрмина ой, дэбэмос дэсидир я", "Хугацаа өнөөдөр дуусах тул одоо шийдэх ёстой."],
      ["Cabe destacar que la participación fue muy alta.", "кабэ дэстакар кэ ла партисипасион фуэ муй альта", "Оролцоо маш өндөр байсныг онцлох хэрэгтэй."],
    ],
    [
      ["Which marker shows contrast?", "Аль холбоос эсрэгцүүлэлтийг илэрхийлэх вэ?", ["no obstante", "por consiguiente", "asimismo", "es decir"], 0],
      ["De ahí que is followed by…", "De ahí que-ийн дараа…", ["the subjunctive", "the indicative", "an infinitive", "a noun"], 0],
      ["Dicho de otro modo is used to…", "Dicho de otro modo-г… хэрэглэнэ", ["reformulate", "conclude", "add a new point", "show cause"], 0],
      ["En definitiva introduces…", "En definitiva нь… -г эхлүүлнэ", ["a conclusion", "an example", "a contrast", "a question"], 0],
    ],
  ),
  L(
    "sc1-estilo-academico",
    ["Academic style and nominalisation", "Эрдэм шинжилгээний хэв ба нэрлэмжлэл"],
    ["Turning verbs into nouns and writing impersonally.", "Үйл үгийг нэр үг болгох, хувь хүнгүй бичих."],
    23,
    [
      T(
        "Nouns instead of verbs",
        "Үйл үгийн оронд нэр үг",
        "Academic Spanish packs information into nouns (nominalización):\n• Se decidió construir un hospital. → La decisión de construir un hospital…\n• Los precios aumentaron rápidamente. → El rápido aumento de los precios…\n• Analizamos los datos. → El análisis de los datos…\n\nImpersonal and modest forms:\n• se + verb: Se observa que…, Se ha demostrado que…\n• cabe + infinitive: Cabe señalar que…\n• plural de modestia — “we” for a single author: En este trabajo analizamos…\n• Avoid yo, colloquial words (cosa, muy bueno) and exclamations.\n\nUse precise verbs: en lugar de “hacer un estudio” → realizar / llevar a cabo; en lugar de “decir” → afirmar, señalar, sostener, plantear.",
        "Эрдэм шинжилгээний испани хэл мэдээллийг нэр үгэнд шингээдэг (nominalización):\n• Se decidió construir un hospital. → La decisión de construir un hospital…\n• Los precios aumentaron rápidamente. → El rápido aumento de los precios…\n• Analizamos los datos. → El análisis de los datos…\n\nХувь хүнгүй, даруу хэлбэр:\n• se + үйл үг: Se observa que…, Se ha demostrado que…\n• cabe + infinitivo: Cabe señalar que…\n• plural de modestia — ганц зохиогч «бид» гэх: En este trabajo analizamos…\n• yo, ярианы үг (cosa, muy bueno), анхаарлын тэмдэгтэй өгүүлбэрээс зайлсхий.\n\nНарийн үйл үг хэрэглэ: «hacer un estudio»-гийн оронд realizar / llevar a cabo; «decir»-ийн оронд afirmar, señalar, sostener, plantear.",
      ),
    ],
    [
      ["la nominalización", "ла номиналисасион", "nominalisation", "нэрлэмжлэл"],
      ["llevar a cabo", "льевар а кабо", "to carry out", "гүйцэтгэх"],
      ["sostener", "сосэнэр", "to maintain, argue", "баримтлах, нотлох"],
      ["señalar", "сэньялар", "to point out", "заах, тэмдэглэх"],
      ["el análisis", "эль аналисис", "analysis", "шинжилгээ"],
      ["el aumento", "эль аумэнто", "increase", "өсөлт"],
    ],
    [
      ["Se ha demostrado que el ejercicio mejora la memoria.", "сэ а дэмострадо кэ эль эхэрсисио мэхора ла мэмориа", "Дасгал хөдөлгөөн ой санамжийг сайжруулдаг нь батлагдсан."],
      ["En este trabajo analizamos la migración interna en Mongolia.", "эн эстэ трабахо анализамос ла миграсион интэрна эн монголиа", "Энэ ажилд бид Монголын дотоод шилжилт хөдөлгөөнийг шинжилнэ."],
      ["El rápido crecimiento de Ulán Bator plantea nuevos retos.", "эль рапидо крэсимиэнто дэ улан батор плантэа нуэвос рэтос", "Улаанбаатарын хурдацтай өсөлт шинэ сорилт дэвшүүлж байна."],
    ],
    [
      ["The nominalised form of “Los precios aumentaron” is…", "«Los precios aumentaron»-ын нэрлэмжилсэн хэлбэр…", ["el aumento de los precios", "aumentando los precios", "los precios aumentan", "que aumenten los precios"], 0],
      ["A more formal verb than “hacer un estudio” is…", "«hacer un estudio»-гоос илүү албан үйл үг…", ["llevar a cabo", "poner", "dar", "tener"], 0],
      ["Plural de modestia means…", "Plural de modestia гэдэг нь…", ["a single author writing “we”", "using many examples", "using only plurals", "avoiding numbers"], 0],
      ["Sostener in academic writing means…", "Эрдэм шинжилгээний бичигт sostener гэдэг нь…", ["to argue, maintain", "to hold a cup", "to stop", "to sustain a family"], 0],
    ],
  ),
  L(
    "sc1-carta-formal",
    ["Formal letters and complaints", "Албан захидал ба гомдол"],
    ["Estimados señores, por la presente, quedo a la espera.", "Estimados señores, por la presente, quedo a la espera."],
    22,
    [
      T(
        "Structure",
        "Бүтэц",
        "• Greeting: Estimado/a señor/a + surname: / Estimados señores: (note the colon, not a comma). Muy señor mío: is old-fashioned but still seen.\n• Opening: Me dirijo a ustedes para… / Por la presente les comunico que… / En relación con su anuncio publicado en…\n• Complaint: Lamento informarles de que… / Me veo en la obligación de presentar una reclamación por… / Pese a mis reiteradas llamadas…\n• Request: Les ruego que… (+ subjunctive) / Les agradecería que… (+ imperfect subjunctive).\n• Closing: Quedo a la espera de su respuesta. / Sin otro particular, les saluda atentamente,\n• Sign-off: Atentamente, / Un cordial saludo, (less formal).\n\nIn Spain a formal complaint can be made with the official hoja de reclamaciones that shops must have.",
        "• Мэндчилгээ: Estimado/a señor/a + овог: / Estimados señores: (таслал биш, хоёр цэг тавина). Muy señor mío: хуучирсан ч одоо ч харагддаг.\n• Эхлэл: Me dirijo a ustedes para… / Por la presente les comunico que… / En relación con su anuncio publicado en…\n• Гомдол: Lamento informarles de que… / Me veo en la obligación de presentar una reclamación por… / Pese a mis reiteradas llamadas…\n• Хүсэлт: Les ruego que… (+ subjuntivo) / Les agradecería que… (+ imperfecto de subjuntivo).\n• Төгсгөл: Quedo a la espera de su respuesta. / Sin otro particular, les saluda atentamente,\n• Гарын үсгийн өмнө: Atentamente, / Un cordial saludo, (бага албан).\n\nИспанид дэлгүүрүүдэд заавал байх ёстой албан ёсны hoja de reclamaciones (гомдлын хуудас)-аар гомдол гаргаж болно.",
      ),
    ],
    [
      ["la reclamación", "ла рэкламасион", "complaint, claim", "гомдол, нэхэмжлэл"],
      ["por la presente", "пор ла прэсэнтэ", "hereby", "үүгээр"],
      ["rogar", "рогар", "to request, beg", "хүсэх, гуйх"],
      ["reiterado", "рэйтэрадо", "repeated", "давтан"],
      ["atentamente", "атэнтамэнтэ", "sincerely, yours faithfully", "хүндэтгэсэн"],
      ["el reembolso", "эль рээмбольсо", "refund", "буцаан олголт"],
    ],
    [
      ["Les agradecería que me enviaran el reembolso cuanto antes.", "лэс аградэсэриа кэ мэ энвиаран эль рээмбольсо куанто антэс", "Буцаан олголтыг аль болох хурдан илгээвэл талархах болно."],
      ["Me dirijo a ustedes para presentar una reclamación.", "мэ дирихо а устэдэс пара прэсэнтар уна рэкламасион", "Гомдол гаргахаар танд хандаж байна."],
      ["Quedo a la espera de su respuesta.", "кэдо а ла эспэра дэ су рэспуэста", "Таны хариуг хүлээж байна."],
    ],
    [
      ["In a formal Spanish letter, the greeting ends with…", "Испани албан захидлын мэндчилгээ… -ээр төгсөнө", ["a colon (:)", "a comma (,)", "an exclamation mark", "nothing"], 0],
      ["Les agradecería que ___ (enviar)…", "Les agradecería que ___ (enviar)…", ["enviaran", "envían", "enviarán", "enviar"], 0],
      ["Por la presente means…", "Por la presente гэдэг нь…", ["hereby", "presently", "the present day", "a gift"], 0],
      ["El reembolso is…", "El reembolso бол…", ["a refund", "a receipt", "a discount", "a bill"], 0],
    ],
  ),
  L(
    "sc1-resena-e-informe",
    ["Reviews and reports", "Шүүмж ба тайлан"],
    ["Writing a reseña and an informe, DELE C1 style.", "DELE C1 маягаар reseña ба informe бичих."],
    24,
    [
      T(
        "The review (reseña)",
        "Шүүмж (reseña)",
        "A reseña of a book, film or exhibition has four moves: (1) basic data (title, author or director, year, genre); (2) a short summary without spoilers — sin desvelar el final; (3) evaluation with arguments — Lo más logrado es…, Flaquea en…, El ritmo decae en la segunda mitad; (4) a recommendation — Se la recomiendo a quien…\n\nUseful evaluative vocabulary: conmovedor, previsible, logrado, desigual, sugerente, imprescindible.",
        "Ном, кино, үзэсгэлэнгийн reseña дөрвөн алхамтай: (1) үндсэн мэдээлэл (нэр, зохиолч эсвэл найруулагч, он, төрөл); (2) төгсгөлийг нь задлахгүйгээр товч агуулга — sin desvelar el final; (3) үндэслэлтэй үнэлгээ — Lo más logrado es…, Flaquea en…, El ritmo decae en la segunda mitad; (4) зөвлөмж — Se la recomiendo a quien…\n\nҮнэлгээний хэрэгтэй үгс: conmovedor (сэтгэл хөдөлгөм), previsible (урьдчилан таамаглахуйц), logrado (амжилттай), desigual (жигд бус), sugerente (сэтгэл татам), imprescindible (заавал үзэх).",
      ),
      T(
        "The report (informe)",
        "Тайлан (informe)",
        "In the DELE C1 writing paper one task asks you to write a text (for example an article or report) using information from a recording. A report has a title, an introduction stating its purpose (El presente informe tiene como objetivo…), sections with data (Según los datos…, Como se desprende de…), and conclusions or recommendations (Se recomienda…, Sería conveniente que… + subjunctive).",
        "DELE C1-ийн бичгийн шалгалтын нэг даалгавар нь бичлэгээс авсан мэдээлэлд тулгуурлан бичвэр (жишээ нь нийтлэл, тайлан) бичихийг шаарддаг. Тайлан гарчиг, зорилгыг заасан оршил (El presente informe tiene como objetivo…), өгөгдөлтэй хэсгүүд (Según los datos…, Como se desprende de…), дүгнэлт, зөвлөмж (Se recomienda…, Sería conveniente que… + subjuntivo)-тэй байна.",
      ),
    ],
    [
      ["la reseña", "ла рэсэнья", "review", "шүүмж"],
      ["el informe", "эль информэ", "report", "тайлан"],
      ["desvelar", "дэсвэлар", "to reveal", "задлах, илчлэх"],
      ["previsible", "прэвисиблэ", "predictable", "урьдчилан таамаглахуйц"],
      ["conmovedor", "конмовэдор", "moving", "сэтгэл хөдөлгөм"],
      ["desprenderse de", "дэспрэндэрсэ дэ", "to follow from", "… -аас үүдэх"],
    ],
    [
      ["La película es conmovedora, aunque el final resulta previsible.", "ла пэликула эс конмовэдора, аункэ эль финаль рэсульта прэвисиблэ", "Кино сэтгэл хөдөлгөм боловч төгсгөл нь урьдчилан таамаглахуйц."],
      ["El presente informe tiene como objetivo evaluar el programa.", "эль прэсэнтэ информэ тиэнэ комо обхэтиво эвалуар эль програма", "Энэ тайлан хөтөлбөрийг үнэлэх зорилготой."],
      ["Como se desprende de los datos, el turismo ha crecido.", "комо сэ дэспрэндэ дэ лос датос, эль туризмо а крэсидо", "Өгөгдлөөс харахад аялал жуулчлал өссөн."],
    ],
    [
      ["Sin desvelar el final means…", "Sin desvelar el final гэдэг нь…", ["without revealing the ending", "without reading the end", "without a final exam", "with a surprise ending"], 0],
      ["Sería conveniente que… is followed by…", "Sería conveniente que…-ийн дараа…", ["the imperfect subjunctive", "the present indicative", "the future", "an infinitive"], 0],
      ["Previsible means…", "Previsible гэдэг нь…", ["predictable", "visible", "previous", "preventable"], 0],
      ["A report usually begins by stating…", "Тайлан ихэвчлэн… -ыг дурдаж эхэлнэ", ["its purpose", "a joke", "the conclusion only", "the author's age"], 0],
    ],
  ),
  L(
    "sc1-presentacion-oral",
    ["Giving a presentation", "Илтгэл тавих"],
    ["Structure, signposting and handling questions.", "Бүтэц, чиглүүлэх хэллэг, асуултад хариулах."],
    22,
    [
      T(
        "Signposting",
        "Чиглүүлэх хэллэг",
        "• Opening: Buenos días. Hoy me gustaría hablarles de… / El tema de mi exposición es…\n• Outline: En primer lugar…, a continuación…, por último…\n• Moving on: Pasemos ahora a… / Esto me lleva al siguiente punto.\n• Data: Como pueden ver en este gráfico… / Según un estudio reciente…\n• Concluding: Para terminar… / En resumen… / Muchas gracias por su atención.\n• Questions: Es una pregunta muy interesante. / Si le he entendido bien, usted pregunta si… / No tengo los datos exactos, pero…\n\nIn the DELE C1 speaking test you prepare from written material, then give a short presentation and discuss it with the examiner. Speak to the listener, not to your notes.",
        "• Эхлэл: Buenos días. Hoy me gustaría hablarles de… / El tema de mi exposición es…\n• Төлөвлөгөө: En primer lugar…, a continuación…, por último…\n• Шилжих: Pasemos ahora a… / Esto me lleva al siguiente punto.\n• Өгөгдөл: Como pueden ver en este gráfico… / Según un estudio reciente…\n• Дүгнэх: Para terminar… / En resumen… / Muchas gracias por su atención.\n• Асуулт: Es una pregunta muy interesante. / Si le he entendido bien, usted pregunta si… / No tengo los datos exactos, pero…\n\nDELE C1-ийн ярианы шалгалтад бичгийн материалаас бэлтгэж, богино илтгэл тавиад шалгагчтай хэлэлцдэг. Тэмдэглэл рүүгээ биш, сонсогч руу хандаж ярь.",
      ),
    ],
    [
      ["la exposición", "ла экспосисион", "presentation, talk", "илтгэл"],
      ["a continuación", "а континуасион", "next", "дараа нь"],
      ["el gráfico", "эль графико", "chart", "график"],
      ["por último", "пор ультимо", "finally", "эцэст нь"],
      ["la atención", "ла атэнсион", "attention", "анхаарал"],
      ["el punto", "эль пунто", "point", "цэг, санаа"],
    ],
    [
      ["Hoy me gustaría hablarles del turismo sostenible en Mongolia.", "ой мэ густариа абларлэс дэль туризмо сосэниблэ эн монголиа", "Өнөөдөр Монголын тогтвортой аялал жуулчлалын талаар ярихыг хүсэж байна."],
      ["Pasemos ahora al segundo punto.", "пасэмос аора аль сэгундо пунто", "Одоо хоёрдугаар асуудал руу шилжье."],
      ["Si le he entendido bien, usted pregunta por los costes.", "си лэ э энтэндидо биэн, устэд прэгунта пор лос костэс", "Хэрэв би зөв ойлгосон бол та зардлын талаар асууж байна."],
    ],
    [
      ["A continuación means…", "A continuación гэдэг нь…", ["next", "finally", "continuously", "in conclusion"], 0],
      ["A good way to gain time with a question is…", "Асуултад хугацаа хожих сайн арга…", ["Es una pregunta muy interesante.", "No sé.", "¡Qué pregunta!", "Siguiente."], 0],
      ["Pasemos ahora a… is used to…", "Pasemos ahora a…-г… хэрэглэнэ", ["move to the next point", "end the talk", "greet the audience", "show a chart"], 0],
      ["La exposición here means…", "Энд la exposición гэдэг нь…", ["a presentation", "an art show only", "an exposure", "an exhibit hall"], 0],
    ],
  ),
];

export const spanishC1Part3: Module[] = [
  mod(2, "gramatica-avanzada", bi("Advanced grammar", "Ахисан шатны дүрэм"), bi("Indicative or subjunctive, concession, complex conditions, formal relatives and periphrases.", "Indicativo эсвэл subjuntivo, буулт, нийлмэл нөхцөл, албан харьцангуй үг, нийлмэл хэллэг."), m2),
  mod(3, "espanol-academico-y-profesional", bi("Academic and professional Spanish", "Эрдэм шинжилгээ, мэргэжлийн испани хэл"), bi("Discourse markers, academic style, formal letters, reviews and reports, and presentations.", "Ярианы холбоос, эрдэм шинжилгээний хэв, албан захидал, шүүмж ба тайлан, илтгэл."), m3),
];
